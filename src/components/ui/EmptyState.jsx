export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface-muted/50 px-6 py-16 text-center animate-fade-in">
      {Icon ? (
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-muted text-accent">
          <Icon className="h-7 w-7" />
        </div>
      ) : null}
      <h3 className="font-display text-lg font-semibold text-content">{title}</h3>
      {description ? (
        <p className="mt-2 max-w-sm text-sm text-content-muted">{description}</p>
      ) : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
