import { StatusBadge } from '../ui/StatusBadge';
import { formatDate, formatRelativeDue } from '../../lib/format';
import { TASK_STATUS_OPTIONS } from '../../constants/taskStatus';

/** Mobile-friendly task cards */
export function TaskCardGrid({ tasks, isAdmin, onStatusChange, updatingId }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:hidden">
      {tasks.map((task) => (
        <article
          key={task._id}
          className={`glass-panel p-5 transition-all duration-300 hover:-translate-y-0.5 ${
            task.isOverdue ? 'ring-1 ring-rose-500/40' : ''
          }`}
        >
          <div className="mb-3 flex items-start justify-between gap-2">
            <h3 className="font-medium text-content">{task.title}</h3>
            <StatusBadge status={task.status} size="md" />
          </div>
          <p className="text-xs text-content-muted">{task.project?.name}</p>
          {isAdmin && task.assignee ? (
            <p className="mt-1 text-xs text-content-faint">{task.assignee.name}</p>
          ) : null}
          <p
            className={`mt-3 text-sm ${task.isOverdue ? 'font-semibold text-rose-600 dark:text-rose-400' : 'text-content-muted'}`}
          >
            {formatRelativeDue(task.dueDate)} · {formatDate(task.dueDate)}
          </p>
          <select
            value={task.status}
            disabled={updatingId === task._id}
            onChange={(e) => onStatusChange(task._id, e.target.value)}
            className="mt-4 w-full rounded-xl border border-border bg-surface-elevated px-3 py-2 text-sm"
          >
            {TASK_STATUS_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </article>
      ))}
    </div>
  );
}
