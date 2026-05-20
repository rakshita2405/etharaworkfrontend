import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { fetchDashboardSummary } from '../api/dashboard.api';
import { useAuth } from '../context/AuthContext';
import { PageHeader } from '../components/ui/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { StatCardSkeleton } from '../components/ui/Skeleton';
import { StatusBadge } from '../components/ui/StatusBadge';
import { EmptyState } from '../components/ui/EmptyState';
import { IconAlert, IconTasks } from '../components/icons/Icons';
import { getApiErrorMessage } from '../lib/apiError';
import { formatDate } from '../lib/format';
import { ROUTES } from '../constants/routes';

export default function DashboardPage() {
  const { user, isAdmin } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await fetchDashboardSummary();
        if (!cancelled) setSummary(data);
      } catch (err) {
        if (!cancelled) toast.error(getApiErrorMessage(err));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const firstName = user?.name?.split(' ')[0] || 'there';

  return (
    <div>
      <PageHeader
        title={`Good ${getGreeting()}, ${firstName}`}
        subtitle={
          isAdmin
            ? 'Workspace-wide metrics and overdue work at a glance.'
            : 'Your assigned tasks and deadlines.'
        }
        actions={
          <Link
            to={ROUTES.tasks}
            className="rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-hover"
          >
            View tasks
          </Link>
        }
      />

      <div className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {loading ? (
          <>
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
          </>
        ) : (
          <>
            <StatCard
              label={isAdmin ? 'Projects' : 'My projects'}
              value={summary?.projects?.total ?? 0}
              hint="Active workspaces"
              accent="indigo"
            />
            <StatCard
              label="Total tasks"
              value={summary?.tasks?.total ?? 0}
              hint={`${summary?.tasks?.open ?? 0} open`}
              accent="emerald"
            />
            <StatCard
              label="Completed"
              value={summary?.tasks?.completed ?? 0}
              hint="Marked done"
              accent="amber"
            />
            <StatCard
              label="Overdue"
              value={summary?.tasks?.overdue ?? 0}
              hint="Needs attention"
              accent="rose"
              trend={summary?.tasks?.overdue > 0 ? '!' : undefined}
            />
          </>
        )}
      </div>

      <section className="glass-panel p-6 sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-content">Overdue tasks</h2>
            <p className="text-sm text-content-muted">Past due and not completed</p>
          </div>
          <IconAlert className="h-5 w-5 text-rose-500" />
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton-shimmer h-14 rounded-xl" />
            ))}
          </div>
        ) : summary?.overduePreview?.length ? (
          <ul className="divide-y divide-border-subtle">
            {summary.overduePreview.map((task) => (
              <li
                key={task.id}
                className="flex flex-col gap-2 py-4 transition hover:bg-surface-muted/50 sm:flex-row sm:items-center sm:justify-between sm:px-2 sm:rounded-xl"
              >
                <div>
                  <p className="font-medium text-content">{task.title}</p>
                  <p className="text-xs text-content-muted">
                    {task.project?.name} · Due {formatDate(task.dueDate)}
                  </p>
                </div>
                <StatusBadge status={task.status} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            icon={IconTasks}
            title="No overdue tasks"
            description="You're on track — nothing past due right now."
          />
        )}
      </section>
    </div>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
}
