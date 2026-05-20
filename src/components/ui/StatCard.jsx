export function StatCard({ label, value, hint, trend, accent = 'indigo', loading }) {
  const accents = {
    indigo: 'from-indigo-500/10 to-transparent text-indigo-600 dark:text-indigo-400',
    rose: 'from-rose-500/10 to-transparent text-rose-600 dark:text-rose-400',
    emerald: 'from-emerald-500/10 to-transparent text-emerald-600 dark:text-emerald-400',
    amber: 'from-amber-500/10 to-transparent text-amber-600 dark:text-amber-400',
  };

  if (loading) return null;

  return (
    <div className="group glass-panel relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow">
      <div
        className={`pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${accents[accent]}`}
      />
      <p className="text-sm font-medium text-content-muted">{label}</p>
      <p className="mt-2 font-display text-3xl font-bold tracking-tight text-content">{value}</p>
      {(hint || trend) && (
        <p className="mt-2 text-xs text-content-faint">
          {trend && <span className="mr-2 font-medium text-content-muted">{trend}</span>}
          {hint}
        </p>
      )}
    </div>
  );
}
