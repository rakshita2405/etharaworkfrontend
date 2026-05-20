export function Skeleton({ className = 'h-4 w-full' }) {
  return <div className={`skeleton-shimmer ${className}`} aria-hidden />;
}

export function StatCardSkeleton() {
  return (
    <div className="glass-panel p-6">
      <Skeleton className="mb-4 h-3 w-24" />
      <Skeleton className="mb-2 h-9 w-16" />
      <Skeleton className="h-3 w-32" />
    </div>
  );
}

export function TableRowSkeleton({ cols = 5 }) {
  return (
    <tr className="border-b border-border-subtle">
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="px-4 py-4">
          <Skeleton className="h-4 w-full max-w-[8rem]" />
        </td>
      ))}
    </tr>
  );
}

export function TaskCardSkeleton() {
  return (
    <div className="glass-panel space-y-4 p-5">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-1/2" />
      <div className="flex gap-2">
        <Skeleton className="h-6 w-20 rounded-full" />
        <Skeleton className="h-6 w-24 rounded-full" />
      </div>
    </div>
  );
}
