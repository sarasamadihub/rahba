/** Status labels and colours, shared by the dashboard (server) and the status picker (client). */

export const statusLabels = {
  new: "New",
  contacted: "Contacted",
  enrolled: "Enrolled",
  cancelled: "Cancelled",
} as const;

export const statusStyles = {
  new: "bg-brand-soft text-brand-deep ring-brand/25",
  contacted: "bg-sky-50 text-sky-700 ring-sky-200",
  enrolled: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  cancelled: "bg-zinc-100 text-zinc-500 ring-zinc-200",
} as const;
