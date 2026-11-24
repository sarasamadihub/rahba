import Image from "next/image";
import clsx from "clsx";
import { BookOpen, Briefcase, CalendarDays, GraduationCap, Languages, Scissors, Shirt, Sparkles } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { categories, getTraining, trainings } from "@/lib/trainings";
import { photos } from "@/lib/photos";
import { site } from "@/lib/site";
import { Float } from "@/components/motion/Reveal";
import { IconTile, InstagramIcon } from "@/components/ui";

const catIcon = { fashion: Scissors, beauty: Sparkles, languages: Languages, academic: BookOpen, development: Briefcase } as const;

const card = "rounded-2xl border border-white/70 bg-white/90 shadow-[var(--shadow-float)] backdrop-blur-md";

/* ---------- individual cards (re-used by the desktop & mobile layouts) ---------- */

function PhotoCard({ lang, className }: { lang: Locale; className?: string }) {
  const p = photos.fashionStudio;
  return (
    <div className={clsx(card, "p-1.5", className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface">
        <Image src={p.src} alt={p.alt[lang]} fill priority sizes="220px" className="object-cover" />
      </div>
    </div>
  );
}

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

function CommunityCard({ dict, className }: { dict: Dictionary; className?: string }) {
  const followers = dict.stats[0];
  return (
    <div className={clsx(card, "p-4", className)}>
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium text-muted">{followers.label}</span>
        <span className="grid h-6 w-6 place-items-center rounded-md bg-brand-soft text-brand">
          <InstagramIcon className="h-3.5 w-3.5" />
        </span>
      </div>
      <p className="mt-1 text-[28px] font-semibold leading-none tracking-tight text-ink" dir="ltr">
        {followers.value}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-2" aria-hidden>
        {categories.map((c) => {
          const Icon = catIcon[c.id];
          return (
            <span key={c.id} className="grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-surface text-brand -ms-1.5 first:ms-0">
              <Icon className="h-3.5 w-3.5" />
            </span>
          );
        })}
        <span className="ms-1 text-[11px] font-medium text-muted" dir="ltr">
          {site.instagramHandle}
        </span>
      </div>
    </div>
  );
}

function ProgramsCard({ lang, dict, className }: { lang: Locale; dict: Dictionary; className?: string }) {
  const programs = dict.stats[1];
  const top = categories.slice(0, 2).map((c) => ({ c, n: trainings.filter((t) => t.category === c.id).length }));
  return (
    <div className={clsx(card, "p-4", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[11px] font-medium text-muted">{programs.label}</span>
        <span className="text-xl font-semibold text-ink">{programs.value}</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {top.map(({ c, n }) => {
          const Icon = catIcon[c.id];
          return (
            <div key={c.id} className="rounded-xl bg-surface p-2.5">
              <p className="flex items-center gap-1 text-[10.5px] text-muted">
                <Icon className="h-3 w-3 text-brand" /> {c.label[lang]}
              </p>
              <p className="mt-1 text-lg font-semibold leading-none text-ink">{n}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LearnToProduce({ dict, className }: { dict: Dictionary; className?: string }) {
  const [learn, , produce] = dict.pathway.steps;
  return (
    <div className={clsx(card, "flex items-center gap-2 p-2.5", className)}>
      <span className="flex items-center gap-1.5 rounded-lg bg-surface px-2 py-1.5 text-[11px] font-medium text-ink">
        <GraduationCap className="h-3.5 w-3.5 text-brand" /> {learn.title}
      </span>
      <svg viewBox="0 0 40 8" className="h-2 w-8 text-brand rtl:-scale-x-100" aria-hidden>
        <path d="M0 4h34" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
        <path d="M33 1l4 3-4 3" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <span className="flex items-center gap-1.5 rounded-lg bg-brand px-2 py-1.5 text-[11px] font-medium text-white">
        <Shirt className="h-3.5 w-3.5" /> {produce.title}
      </span>
    </div>
  );
}

/* ---------- compositions ---------- */

/** Floating cards on both sides of the hero headline (≥1280px). Positions are physical, like the reference. */
export function HeroFloatingCards({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
      {/* right side: workshop photo + program card + schedule */}
      <div className="absolute right-0 top-[92px] w-[250px]">
        <Float delay={0.35} rotate={3}>
          <PhotoCard lang={lang} className="ms-auto w-[168px]" />
        </Float>
        <Float delay={0.55} duration={8} className="-mt-24 me-24 w-[218px]" rotate={-2}>
          <ProgramCard lang={lang} dict={dict} />
        </Float>
        <Float delay={0.75} duration={6} className="ms-16 mt-3 w-fit">
          <ScheduleChip lang={lang} />
        </Float>
      </div>

      {/* left side: community + programs + learn → produce */}
      <div className="absolute left-0 top-[110px] w-[250px]">
        <Float delay={0.45} rotate={-3}>
          <CommunityCard dict={dict} className="w-[226px]" />
        </Float>
        <Float delay={0.65} duration={8} className="ms-10 mt-4" rotate={2}>
          <ProgramsCard lang={lang} dict={dict} className="w-[232px]" />
        </Float>
        <Float delay={0.85} duration={6} className="mt-4 w-fit">
          <LearnToProduce dict={dict} />
        </Float>
      </div>
    </div>
  );
}

/** Same story, re-composed under the text for phones, tablets and small laptops. */
export function HeroCompactCards({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <div className="relative mx-auto mt-14 grid max-w-[560px] grid-cols-2 items-start gap-3 xl:hidden" aria-hidden>
      <div className="min-w-0 space-y-3">
        <PhotoCard lang={lang} className="rotate-[-2deg]" />
        <ScheduleChip lang={lang} className="w-fit" />
      </div>
      <div className="min-w-0 space-y-3 pt-6">
        <CommunityCard dict={dict} />
        <ProgramCard lang={lang} dict={dict} />
        <LearnToProduce dict={dict} className="w-fit max-w-full flex-wrap" />
      </div>
    </div>
  );
}
