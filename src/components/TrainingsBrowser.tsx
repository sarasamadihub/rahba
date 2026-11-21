"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import clsx from "clsx";

type Item = { slug: string; category: string; node: ReactNode };
type Cat = { id: string; label: string; count: number };

export function TrainingsBrowser({
  items,
  cats,
  allLabel,
  countLabel,
}: {
  items: Item[];
  cats: Cat[];
  allLabel: string;
  countLabel: string;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const active = params.get("category") ?? "all";
  const visible = active === "all" ? items : items.filter((i) => i.category === active);

  const select = (id: string) => {
    const url = id === "all" ? "?" : `?category=${id}`;
    router.replace(url, { scroll: false });
  };

  const chips = [{ id: "all", label: allLabel, count: items.length }, ...cats];

  return (
    <>
      <div className="mb-10 flex flex-wrap items-center gap-2" role="tablist">
        {chips.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={active === c.id}
            onClick={() => select(c.id)}
            className={clsx(
              "rounded-full border px-4 py-2 text-sm font-semibold transition",
              active === c.id ? "border-ink bg-ink text-cream" : "border-line bg-paper text-ink-soft hover:border-ink/30",
            )}
          >
            {c.label} <span className="opacity-60">{c.count}</span>
          </button>
        ))}
        <span className="ms-auto text-sm text-muted">
          {visible.length} {countLabel}
        </span>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((i) => (
          <div key={i.slug}>{i.node}</div>
        ))}
      </div>
    </>
  );
}
