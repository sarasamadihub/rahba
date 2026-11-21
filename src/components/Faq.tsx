import { Plus } from "lucide-react";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-start text-[17px] font-semibold text-ink transition hover:bg-cream/60">
            {item.q}
            <Plus className="h-5 w-5 shrink-0 text-clay transition group-open:rotate-45" />
          </summary>
          <p className="px-6 pb-6 text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
