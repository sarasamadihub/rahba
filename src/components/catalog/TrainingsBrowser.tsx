"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";

type Item = { slug: string; category: string; node: ReactNode };
type Cat = { id: string; label: string; count: number };

/** Category filter for the catalogue; the active filter lives in ?category= so it can be linked to. */
export function TrainingsBrowser({ items, cats, allLabel, countLabel }: { items: Item[]; cats: Cat[]; allLabel: string; countLabel: string }) {
  const router = useRouter();
  const params = useSearchParams();
  const requested = params.get("category") ?? "all";
  const active = cats.some((c) => c.id === requested) ? requested : "all";
  const visible = active === "all" ? items : items.filter((i) => i.category === active);

  const select = (id: string) => router.replace(id === "all" ? "?" : `?category=${id}`, { scroll: false });
  const chips = [{ id: "all", label: allLabel, count: items.length }, ...cats];

  return (
    <>
      <div className="sticky top-[72px] z-30 -mx-5 mb-10 bg-white/85 px-5 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8">
        <div className="flex items-center gap-3">
          <div className="fade-x -mx-1 flex flex-1 gap-1.5 overflow-x-auto px-1 py-0.5 [scrollbar-width:none]" role="group" aria-label={allLabel}>
            {chips.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={active === c.id}
                onClick={() => select(c.id)}
                className={clsx(
                  "inline-flex h-10 shrink-0 items-center gap-2 rounded-xl px-4 text-sm font-medium transition",
                  active === c.id ? "bg-ink text-white" : "bg-surface text-ink-soft hover:bg-line/70",
                )}
              >
                {c.label}
                <span className={clsx("rounded-md px-1.5 text-[11px]", active === c.id ? "bg-white/15" : "bg-white")}>{c.count}</span>
              </button>
            ))}
          </div>
          <span className="hidden shrink-0 text-sm text-muted sm:block" aria-live="polite">
            {visible.length} {countLabel}
          </span>
        </div>
      </div>
      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((i) => (
            <motion.div
              key={i.slug}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {i.node}
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
