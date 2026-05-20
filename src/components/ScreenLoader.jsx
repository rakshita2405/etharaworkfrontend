export function ScreenLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-6 py-4 shadow-soft">
        <span
          className="h-5 w-5 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent"
          aria-hidden
        />
        <p className="text-sm font-medium text-slate-600">Loading workspace…</p>
      </div>
    </div>
  );
}
