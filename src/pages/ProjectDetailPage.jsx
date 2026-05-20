import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  assignProjectMembers,
  fetchProject,
  fetchProjectTasks,
} from '../api/projects.api';
import { createTask, deleteTask, updateTaskStatus } from '../api/tasks.api';
import { fetchUsers } from '../api/users.api';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { TaskTable } from '../components/tasks/TaskTable';
import { TaskCardGrid } from '../components/tasks/TaskCardGrid';
import { TaskFilters } from '../components/tasks/TaskFilters';
import { EmptyState } from '../components/ui/EmptyState';
import { Skeleton, TableRowSkeleton } from '../components/ui/Skeleton';
import { IconPlus, IconTasks } from '../components/icons/Icons';
import { getApiErrorMessage } from '../lib/apiError';
import { ROUTES } from '../constants/routes';

export default function ProjectDetailPage() {
  const { projectId } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [taskModal, setTaskModal] = useState(false);
  const [memberModal, setMemberModal] = useState(false);
  const [status, setStatus] = useState('');
  const [overdue, setOverdue] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [taskForm, setTaskForm] = useState({
    title: '',
    description: '',
    assigneeId: '',
    dueDate: '',
    priority: 'MEDIUM',
  });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (status) params.status = status;
      if (overdue) params.overdue = 'true';
      const [p, t, u] = await Promise.all([
        fetchProject(projectId),
        fetchProjectTasks(projectId, params),
        fetchUsers(),
      ]);
      setProject(p);
      setTasks(t);
      setUsers(u);
      setSelectedMembers((p.members || []).map((m) => m._id || m));
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [projectId, status, overdue]);

  useEffect(() => {
    load();
  }, [load]);

  const memberOptions = [
    ...(project?.owner ? [project.owner] : []),
    ...(project?.members || []),
  ].filter(
    (u, i, arr) => u && arr.findIndex((x) => (x._id || x) === (u._id || u)) === i,
  );

  async function handleCreateTask(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const task = await createTask({
        ...taskForm,
        projectId,
        dueDate: new Date(taskForm.dueDate).toISOString(),
      });
      setTasks((prev) => [task, ...prev]);
      setTaskModal(false);
      setTaskForm({
        title: '',
        description: '',
        assigneeId: '',
        dueDate: '',
        priority: 'MEDIUM',
      });
      toast.success('Task created');
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleAssignMembers(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await assignProjectMembers(projectId, selectedMembers);
      setProject(updated);
      setMemberModal(false);
      toast.success('Members updated');
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleStatusChange(taskId, newStatus) {
    setUpdatingId(taskId);
    try {
      const updated = await updateTaskStatus(taskId, newStatus);
      setTasks((prev) => prev.map((t) => (t._id === taskId ? updated : t)));
      toast.success('Status updated');
    } catch (err) {
      toast.error(getApiErrorMessage(err));
      load();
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

  if (loading && !project) {
    return (
      <div>
        <Skeleton className="mb-4 h-8 w-48" />
        <Skeleton className="h-24 w-full rounded-2xl" />
      </div>
    );
  }

  if (!project) {
    return (
      <EmptyState
        title="Project not found"
        description="This project may have been removed."
        action={
          <Link to={ROUTES.projects}>
            <Button>Back to projects</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div>
      <PageHeader
        title={project.name}
        subtitle={project.description || 'Project workspace'}
        actions={
          <>
            <Button variant="secondary" onClick={() => setMemberModal(true)}>
              Assign members
            </Button>
            <Button onClick={() => setTaskModal(true)}>
              <IconPlus className="h-4 w-4" />
              Add task
            </Button>
          </>
        }
      />

      <div className="mb-6 flex flex-wrap gap-2">
        <Link
          to={ROUTES.projects}
          className="text-sm font-medium text-accent hover:underline"
        >
          ← All projects
        </Link>
      </div>

      <div className="mb-8">
        <TaskFilters
          status={status}
          overdue={overdue}
          onStatusChange={setStatus}
          onOverdueChange={setOverdue}
        />
      </div>

      {loading ? (
        <div className="glass-panel overflow-hidden">
          <table className="w-full">
            <tbody>
              <TableRowSkeleton cols={6} />
              <TableRowSkeleton cols={6} />
            </tbody>
          </table>
        </div>
      ) : tasks.length === 0 ? (
        <EmptyState
          icon={IconTasks}
          title="No tasks in this project"
          description="Add a task and assign it to a team member."
          action={
            <Button onClick={() => setTaskModal(true)}>
              <IconPlus className="h-4 w-4" />
              Add task
            </Button>
          }
        />
      ) : (
        <>
          <div className="hidden xl:block">
            <TaskTable
              tasks={tasks}
              isAdmin
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
              updatingId={updatingId}
            />
          </div>
          <TaskCardGrid
            tasks={tasks}
            isAdmin
            onStatusChange={handleStatusChange}
            updatingId={updatingId}
          />
        </>
      )}

      <Modal open={taskModal} onClose={() => setTaskModal(false)} title="New task" size="lg">
        <form onSubmit={handleCreateTask} className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium text-content">Title</label>
            <input
              required
              value={taskForm.title}
              onChange={(e) => setTaskForm((f) => ({ ...f, title: e.target.value }))}
              className="w-full rounded-xl border border-border bg-surface-muted px-4 py-2.5 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium text-content">Description</label>
            <textarea
              rows={2}
              value={taskForm.description}
              onChange={(e) => setTaskForm((f) => ({ ...f, description: e.target.value }))}
              className="w-full rounded-xl border border-border bg-surface-muted px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-content">Assignee</label>
            <select
              required
              value={taskForm.assigneeId}
              onChange={(e) => setTaskForm((f) => ({ ...f, assigneeId: e.target.value }))}
              className="w-full rounded-xl border border-border bg-surface-muted px-4 py-2.5 text-sm"
            >
              <option value="">Select member</option>
              {memberOptions.map((u) => (
                <option key={u._id} value={u._id}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-content">Due date</label>
            <input
              type="datetime-local"
              required
              value={taskForm.dueDate}
              onChange={(e) => setTaskForm((f) => ({ ...f, dueDate: e.target.value }))}
              className="w-full rounded-xl border border-border bg-surface-muted px-4 py-2.5 text-sm"
            />
          </div>
          <div className="sm:col-span-2 flex justify-end gap-2">
            <Button variant="secondary" type="button" onClick={() => setTaskModal(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={saving}>
              Create task
            </Button>
          </div>
        </form>
      </Modal>

      <Modal open={memberModal} onClose={() => setMemberModal(false)} title="Assign members">
        <form onSubmit={handleAssignMembers} className="space-y-4">
          <div className="max-h-48 space-y-2 overflow-y-auto rounded-xl border border-border p-3">
            {users
              .filter((u) => u.role === 'MEMBER')
              .map((u) => (
                <label
                  key={u._id}
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-surface-muted"
                >
                  <input
                    type="checkbox"
                    checked={selectedMembers.includes(u._id)}
                    onChange={() =>
                      setSelectedMembers((ids) =>
                        ids.includes(u._id)
                          ? ids.filter((id) => id !== u._id)
                          : [...ids, u._id],
                      )
                    }
                    className="rounded text-accent"
                  />
                  {u.name}
                </label>
              ))}
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" type="button" onClick={() => setMemberModal(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={saving}>
              Save
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
