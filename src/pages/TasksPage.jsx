import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { fetchTasks, updateTaskStatus, deleteTask } from '../api/tasks.api';
import { useAuth } from '../context/AuthContext';
import { PageHeader } from '../components/ui/PageHeader';
import { TaskFilters } from '../components/tasks/TaskFilters';
import { TaskTable } from '../components/tasks/TaskTable';
import { TaskCardGrid } from '../components/tasks/TaskCardGrid';
import { EmptyState } from '../components/ui/EmptyState';
import { IconTasks } from '../components/icons/Icons';
import { TableRowSkeleton, TaskCardSkeleton } from '../components/ui/Skeleton';
import { getApiErrorMessage } from '../lib/apiError';

export default function TasksPage() {
  const { isAdmin } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');
  const [overdue, setOverdue] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (status) params.status = status;
      if (overdue) params.overdue = 'true';
      const list = await fetchTasks(params);
      setTasks(list);
    } catch (err) {
      toast.error(getApiErrorMessage(err));
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }, [status, overdue]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  async function handleStatusChange(taskId, newStatus) {
    setUpdatingId(taskId);
    try {
      const updated = await updateTaskStatus(taskId, newStatus);
      setTasks((prev) => prev.map((t) => (t._id === taskId ? updated : t)));
      toast.success('Status updated');
    } catch (err) {
      toast.error(getApiErrorMessage(err, 'Could not update status'));
      loadTasks();
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleDelete(task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try {
      await deleteTask(task._id);
      setTasks((prev) => prev.filter((t) => t._id !== task._id));
      toast.success('Task deleted');
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  }

  return (
    <div>
      <PageHeader
        title={isAdmin ? 'All tasks' : 'My tasks'}
        subtitle={
          isAdmin
            ? 'Manage and track work across the workspace.'
            : 'Update status on tasks assigned to you.'
        }
      />

      <div className="mb-6">
        <TaskFilters
          status={status}
          overdue={overdue}
          onStatusChange={setStatus}
          onOverdueChange={setOverdue}
        />
      </div>

      {loading ? (
        <>
          <div className="hidden xl:block glass-panel overflow-hidden">
            <table className="w-full">
              <tbody>
                <TableRowSkeleton cols={isAdmin ? 6 : 5} />
                <TableRowSkeleton cols={isAdmin ? 6 : 5} />
                <TableRowSkeleton cols={isAdmin ? 6 : 5} />
              </tbody>
            </table>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:hidden">
            <TaskCardSkeleton />
            <TaskCardSkeleton />
          </div>
        </>
      ) : tasks.length === 0 ? (
        <EmptyState
          icon={IconTasks}
          title="No tasks found"
          description={
            overdue
              ? 'No overdue tasks match your filters.'
              : isAdmin
                ? 'Create tasks from a project page.'
                : 'You have no assigned tasks yet.'
          }
        />
      ) : (
        <>
          <div className="hidden xl:block">
            <TaskTable
              tasks={tasks}
              isAdmin={isAdmin}
              onStatusChange={handleStatusChange}
              onDelete={isAdmin ? handleDelete : undefined}
              updatingId={updatingId}
            />
          </div>
          <TaskCardGrid
            tasks={tasks}
            isAdmin={isAdmin}
            onStatusChange={handleStatusChange}
            updatingId={updatingId}
          />
        </>
      )}
    </div>
  );
}
