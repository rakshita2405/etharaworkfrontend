import { TASK_STATUS_OPTIONS } from '../../constants/taskStatus';

export function TaskFilters({ status, overdue, onStatusChange, onOverdueChange }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className="rounded-xl border border-border bg-surface-elevated px-3 py-2 text-sm text-content shadow-sm transition hover:border-border focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
      >
        <option value="">All statuses</option>
        {TASK_STATUS_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-surface-elevated px-3 py-2 text-sm text-content-muted transition hover:bg-surface-muted">
        <input
          type="checkbox"
          checked={overdue}
          onChange={(e) => onOverdueChange(e.target.checked)}
          className="rounded border-border text-accent focus:ring-accent"
        />
        Overdue only
      </label>
    </div>
  );
}
