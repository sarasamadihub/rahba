import Link from "next/link";
import { ArrowUpRight, CalendarClock, Clock } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { categories, type Training } from "@/lib/trainings";
import type { Dictionary } from "@/lib/dictionaries";
import { TrainingVisual } from "./TrainingVisual";

export function Price({ training, dict, className }: { training: Training; dict: Dictionary; className?: string }) {
  if (training.priceFrom == null) return <span className={className}>{dict.common.onRequest}</span>;
  return (
    <span className={className}>
      <span className="text-muted">{dict.common.from} </span>
      <strong className="text-ink">{training.priceFrom}</strong>{" "}
      <span className="text-muted">{dict.common.perMonth}</span>
    </span>
  );
}

export function TrainingCard({ training, lang, dict }: { training: Training; lang: Locale; dict: Dictionary }) {
  const category = categories.find((c) => c.id === training.category)!;
  return (
    <Link
      href={`/${lang}/trainings/${training.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <TrainingVisual training={training} lang={lang} className="aspect-[16/10]" />
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-clay">{category.label[lang]}</p>
        <h3 className="mt-2 font-display text-[1.35rem] leading-snug text-ink">{training.title[lang]}</h3>
        <p className="mt-2 line-clamp-2 text-[15px] text-muted">{training.short[lang]}</p>
        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink-soft">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-muted" /> {training.duration[lang]}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarClock className="h-4 w-4 text-muted" /> {training.schedule[lang]}
          </span>
        </div>
        <div className="min-h-6 flex-1" />
        <div className="flex items-center justify-between border-t border-line pt-5">
          <Price training={training} dict={dict} className="text-sm" />
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-clay">
            {dict.common.viewDetails}
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
          </span>
        </div>
      </div>
    </Link>
  );
}
