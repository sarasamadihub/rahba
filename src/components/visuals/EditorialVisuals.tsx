import Image from "next/image";
import clsx from "clsx";
import { Check, HeartHandshake, Lightbulb, Megaphone, PackageCheck, Ruler, Scissors, Shirt, Store, TrendingUp, Users } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { getTraining } from "@/lib/trainings";
import { photos, type PhotoId } from "@/lib/photos";
import { Float } from "@/components/motion/Reveal";

const panel = "rounded-2xl border border-white/80 bg-white/95 shadow-[var(--shadow-float)] backdrop-blur";

function Photo({ id, lang, className }: { id: PhotoId; lang: Locale; className?: string }) {
  const p = photos[id];
  return (
    <div className={clsx("relative overflow-hidden rounded-[1.75rem] bg-surface", className)}>
      <Image src={p.src} alt={p.alt[lang]} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
    </div>
  );
}

/** Production line: real workshop photo + production workflow + what is produced. */
export function ProductionWorkflow({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = getTraining("sportswear-production")!;
  const icons = [Ruler, Scissors, Users, PackageCheck];
  return (
    <div className="relative pb-10 ps-0 sm:pb-12 sm:pe-10">
      <Photo id="fabricMeasuring" lang={lang} className="aspect-[5/4]" />
      <Float className="absolute -bottom-2 end-0 w-[78%] max-w-[330px] sm:-end-2" delay={0.2} distance={6}>
        <div className={clsx(panel, "p-4")}>
          <p className="flex items-center justify-between text-[12px] font-semibold text-ink">
            {t.title[lang]}
            <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-medium text-brand-deep">{t.duration[lang]}</span>
          </p>
          <ol className="mt-3 grid grid-cols-4 gap-1.5">
            {t.modules.map((m, i) => {
              const Icon = icons[i];
              return (
                <li key={m.title.en} className="flex flex-col items-center gap-1.5 text-center">
                  <span className={clsx("grid h-8 w-8 place-items-center rounded-lg", i < 3 ? "bg-brand text-white" : "bg-surface text-brand")}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-[9.5px] leading-tight text-muted">{m.title[lang]}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </Float>
      <Float className="absolute start-4 top-4" delay={0.35} distance={8} duration={8}>
        <div className={clsx(panel, "space-y-1.5 p-3")}>
          {dict.features[0].points.map((p) => (
            <p key={p} className="flex items-center gap-2 text-[11.5px] font-medium text-ink">
              <Shirt className="h-3.5 w-3.5 text-brand" /> {p}
            </p>
          ))}
        </div>
      </Float>
    </div>
  );
}

/** Guidance & support: authentic photo + support checklist. */
export function GuidanceVisual({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <div className="relative pb-10 sm:pb-12 sm:ps-10">
      <Photo id="teamMeeting" lang={lang} className="aspect-[5/4] [&_img]:object-[50%_35%]" />
      <Float className="absolute -bottom-2 start-0 w-[72%] max-w-[300px] sm:-start-2" delay={0.2} distance={6}>
        <div className={clsx(panel, "p-4")}>
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white">
              <HeartHandshake className="h-[18px] w-[18px]" />
            </span>
            <p className="text-[12px] font-semibold text-ink">{dict.features[1].eyebrow}</p>
          </div>
          <ul className="mt-3 space-y-2">
            {dict.features[1].points.map((p) => (
              <li key={p} className="flex items-center gap-2 text-[12px] text-ink-soft">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                  <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Float>
    </div>
  );
}

/** Entrepreneurship: from a skill to a product, marketing and customers. */
export function SkillToMarketVisual({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = getTraining("entrepreneurship-coaching")!;
  const nodes = [
    { icon: Lightbulb, label: t.modules[0].title[lang] },
    { icon: Megaphone, label: t.modules[1].title[lang] },
    { icon: TrendingUp, label: t.modules[2].title[lang] },
    { icon: Store, label: dict.features[2].points[2] },
  ];
  return (
    <div className="relative pb-10 sm:pb-12 sm:pe-10">
      <Photo id="workshopTalk" lang={lang} className="aspect-[5/4] [&_img]:object-[50%_30%]" />
      <Float className="absolute -bottom-2 end-0 w-[88%] max-w-[380px] sm:-end-2" delay={0.2} distance={6}>
        <div className={clsx(panel, "p-4")}>
          <ol className="relative grid grid-cols-4 gap-2">
            <span className="absolute inset-x-[12%] top-4 h-px border-t border-dashed border-brand/40" aria-hidden />
            {nodes.map((n, i) => (
              <li key={n.label} className="relative flex flex-col items-center gap-2 text-center">
                <span
                  className={clsx(
                    "grid h-8 w-8 place-items-center rounded-full ring-4 ring-white",
                    i === nodes.length - 1 ? "bg-brand text-white" : "bg-brand-soft text-brand",
                  )}
                >
                  <n.icon className="h-4 w-4" />
                </span>
                <span className="text-[10px] font-medium leading-tight text-ink-soft">{n.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </Float>
    </div>
  );
}
