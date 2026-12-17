import Link from "next/link";
import { CalendarClock, Clock } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { categories, type Training } from "@/lib/trainings";
import { Arrow } from "@/components/ui";
import { TrainingVisual } from "./TrainingVisual";

export function Price({ training, dict, className, big }: { training: Training; dict: Dictionary; className?: string; big?: boolean }) {
  if (training.priceFrom == null) return <span className={className}>{dict.common.onRequest}</span>;
  const unit = { month: dict.common.perMonth, total: dict.common.currency, session: dict.common.perSession }[training.priceUnit ?? "month"];
  return (
    <span className={className}>
      <span className="text-muted">{dict.common.from} </span>
      <strong className={big ? "text-4xl font-semibold tracking-tight text-ink" : "font-semibold text-ink"}>
        {training.priceFrom.toLocaleString("en-US")}
      </strong>{" "}
      <span className="text-muted">{unit}</span>
    </span>
  );
}

export function TrainingCard({ training, lang, dict }: { training: Training; lang: Locale; dict: Dictionary }) {
  const category = categories.find((c) => c.id === training.category)!;
  const href = `/${lang}/trainings/${training.slug}`;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line/80 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-float)]">
      <div className="relative p-2 pb-0">
        <TrainingVisual training={training} lang={lang} className="aspect-[16/10] rounded-[1.1rem]" />
        <span className="absolute start-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[11.5px] font-medium text-ink shadow-sm backdrop-blur">
          {category.label[lang]}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 pt-5 sm:p-6 sm:pt-5">
        <h3 className="text-lg font-semibold leading-snug text-ink">
          {/* whole card is clickable through this link */}
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {training.title[lang]}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[14.5px] leading-relaxed text-muted">{training.short[lang]}</p>
        <dl className="mt-4 space-y-1.5 text-[13px] text-ink-soft">
          <div className="flex items-center gap-2">
            <dt className="sr-only">{dict.common.duration}</dt>
            <Clock className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden />
            <dd>{training.duration[lang]}</dd>
          </div>
          <div className="flex items-center gap-2">
            <dt className="sr-only">{dict.common.schedule}</dt>
            <CalendarClock className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden />
            <dd>{training.schedule[lang]}</dd>
          </div>
        </dl>
        <div className="min-h-5 flex-1" />
        <div className="border-t border-line pt-4">
          <Price training={training} dict={dict} className="block text-[13.5px]" />
          <div className="relative z-10 mt-4 grid grid-cols-2 gap-2">
            <Link
              href={`/${lang}/register?training=${training.slug}`}
              className="group/reg inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-btn)] bg-ink px-3 text-[14px] font-medium text-white shadow-[0_8px_18px_-10px_rgb(20_20_20/0.6)] transition hover:bg-brand active:scale-[0.98]"
            >
              {dict.common.registerNow}
              <Arrow className="h-3.5 w-3.5 transition group-hover/reg:translate-x-0.5 rtl:group-hover/reg:-translate-x-0.5" />
            </Link>
            <Link
              href={href}
              tabIndex={-1}
              className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-btn)] border border-line bg-white px-3 text-[14px] font-medium text-ink transition hover:border-ink/25 active:scale-[0.98]"
            >
              {dict.common.viewDetails}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
