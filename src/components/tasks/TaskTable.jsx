import { StatusBadge } from '../ui/StatusBadge';
import { formatDate, formatRelativeDue } from '../../lib/format';
import { TASK_STATUS_OPTIONS } from '../../constants/taskStatus';
import { Button } from '../ui/Button';

export function TaskTable({
  tasks,
  isAdmin,
  onStatusChange,
  onDelete,
  updatingId,
}) {
  return (
    <div className="glass-panel overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-muted/80 text-xs font-semibold uppercase tracking-wider text-content-faint">
              <th className="px-4 py-3.5">Task</th>
              <th className="px-4 py-3.5">Project</th>
              {isAdmin ? <th className="px-4 py-3.5">Assignee</th> : null}
              <th className="px-4 py-3.5">Due</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {tasks.map((task) => (
              <tr
                key={task._id}
                className="group transition-colors duration-200 hover:bg-surface-muted/60"
              >
                <td className="px-4 py-4">
                  <p className="font-medium text-content">{task.title}</p>
                  {task.isOverdue ? (
                    <span className="mt-1 inline-flex text-xs font-semibold text-rose-600 dark:text-rose-400">
                      Overdue
                    </span>
                  ) : null}
                </td>
                <td className="px-4 py-4 text-content-muted">
                  {task.project?.name || '—'}
                </td>
                {isAdmin ? (
                  <td className="px-4 py-4 text-content-muted">
                    {task.assignee?.name || '—'}
                  </td>
                ) : null}
                <td className="px-4 py-4">
                  <p className="text-content">{formatDate(task.dueDate)}</p>
                  <p className="text-xs text-content-faint">{formatRelativeDue(task.dueDate)}</p>
                </td>
                <td className="px-4 py-4">
                  <StatusBadge status={task.status} />
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <select
                      value={task.status}
                      disabled={updatingId === task._id}
                      onChange={(e) => onStatusChange(task._id, e.target.value)}
                      className="rounded-lg border border-border bg-surface-elevated px-2 py-1.5 text-xs font-medium text-content opacity-0 transition group-hover:opacity-100 focus:opacity-100 disabled:opacity-50 sm:opacity-100"
                    >
                      {TASK_STATUS_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                    {isAdmin && onDelete ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-rose-600 hover:text-rose-700"
                        onClick={() => onDelete(task)}
                      >
                        Delete
                      </Button>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
