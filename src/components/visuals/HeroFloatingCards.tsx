import clsx from "clsx";
import { CalendarDays, Scissors } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { getTraining } from "@/lib/trainings";
import { Float } from "@/components/motion/Reveal";
import { IconTile } from "@/components/ui";

const card = "rounded-2xl border border-white/70 bg-white/90 shadow-[var(--shadow-float)] backdrop-blur-md";

/* ---------- cards ---------- */

function ProgramCard({ lang, dict, className }: { lang: Locale; dict: Dictionary; className?: string }) {
  const t = getTraining("modern-traditional-sewing")!;
  return (
    <div className={clsx(card, "p-3.5", className)}>
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10.5px] font-medium text-brand-deep">{dict.hero.cardTag}</span>
        <Scissors className="h-3.5 w-3.5 text-brand" />
      </div>
      <p className="mt-2.5 text-[13px] font-semibold leading-snug text-ink">{t.title[lang]}</p>
      <p className="mt-0.5 text-[11px] text-muted">{t.duration[lang]}</p>
      {/* progress through the program modules (illustrative) */}
      <div className="mt-3 flex gap-1" aria-hidden>
        {t.modules.map((m, i) => (
          <span key={m.title.en} className={clsx("h-1.5 flex-1 rounded-full", i < 2 ? "bg-brand" : "bg-surface")} />
        ))}
      </div>
      <p className="mt-1.5 text-[10.5px] text-muted">
        {t.modules[0].title[lang]} · {t.modules[1].title[lang]}
      </p>
    </div>
  );
}

function ScheduleChip({ lang, className }: { lang: Locale; className?: string }) {
  const t = getTraining("modern-traditional-sewing")!;
  return (
    <div className={clsx(card, "flex items-center gap-2.5 p-2.5 pe-3.5", className)}>
      <IconTile className="h-8 w-8 rounded-lg">
        <CalendarDays className="h-4 w-4" />
      </IconTile>
      <span className="text-[11.5px] font-medium leading-tight text-ink">{t.schedule[lang]}</span>
    </div>
  );
}

/* ---------- compositions ---------- */

/** Two cards floating around the hero video (≥1280px). */
export function HeroVideoCards({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
      <Float delay={0.45} rotate={-3} className="absolute -bottom-14 -start-10 z-10">
        <ProgramCard lang={lang} dict={dict} className="w-[218px]" />
      </Float>
      <Float delay={0.7} duration={7} rotate={2} className="absolute -end-8 -top-7 z-10 w-fit">
        <ScheduleChip lang={lang} />
      </Float>
    </div>
  );
}
