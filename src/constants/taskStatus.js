export const TASK_STATUS = {
  TODO: 'TODO',
  IN_PROGRESS: 'IN_PROGRESS',
  IN_REVIEW: 'IN_REVIEW',
  DONE: 'DONE',
};

export const TASK_STATUS_OPTIONS = [
  { value: TASK_STATUS.TODO, label: 'To do' },
  { value: TASK_STATUS.IN_PROGRESS, label: 'In progress' },
  { value: TASK_STATUS.IN_REVIEW, label: 'In review' },
  { value: TASK_STATUS.DONE, label: 'Done' },
];

export const STATUS_STYLES = {
  TODO: {
    badge:
      'bg-slate-100 text-slate-700 ring-slate-200/80 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-600',
    dot: 'bg-slate-400',
  },
  IN_PROGRESS: {
    badge:
      'bg-sky-50 text-sky-800 ring-sky-200/80 dark:bg-sky-950/50 dark:text-sky-300 dark:ring-sky-800',
    dot: 'bg-sky-500',
  },
  IN_REVIEW: {
    badge:
      'bg-amber-50 text-amber-800 ring-amber-200/80 dark:bg-amber-950/40 dark:text-amber-300 dark:ring-amber-800',
    dot: 'bg-amber-500',
  },
  DONE: {
    badge:
      'bg-emerald-50 text-emerald-800 ring-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-800',
    dot: 'bg-emerald-500',
  },
};
