import Image from "next/image";
import clsx from "clsx";
import { CheckCircle2, Phone, Search, Shirt, User } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { getTraining } from "@/lib/trainings";
import { photos } from "@/lib/photos";

const panel = "rounded-2xl border border-line/80 bg-white shadow-[var(--shadow-card)]";

/** Step 1 — choosing a training. */
export function CourseSelectionPreview({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const options = ["modern-traditional-sewing", "beauty-professional-makeup", "language-academy"].map((s) => getTraining(s)!);
  return (
    <div className={clsx(panel, "p-3")}>
      <div className="flex items-center gap-2 rounded-xl bg-surface px-3 py-2 text-[11px] text-muted">
        <Search className="h-3.5 w-3.5" /> {dict.common.allTrainings}
      </div>
      <ul className="mt-2 space-y-1.5">
        {options.map((t, i) => (
          <li
            key={t.slug}
            className={clsx("flex items-center gap-2.5 rounded-xl px-2.5 py-2", i === 0 ? "bg-brand-soft ring-1 ring-brand/25" : "")}
          >
            <span className={clsx("grid h-4 w-4 shrink-0 place-items-center rounded-full border", i === 0 ? "border-brand" : "border-line")}>
              {i === 0 && <span className="h-2 w-2 rounded-full bg-brand" />}
            </span>
            <span className="min-w-0 flex-1 truncate text-[11.5px] font-medium text-ink">{t.title[lang].split(" — ")[0]}</span>
            <span className="shrink-0 text-[10.5px] text-muted">
              {t.priceFrom} {lang === "ar" ? "د" : "MAD"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Step 2 — the short form and its confirmation. */
export function RegistrationConfirmPreview({ dict }: { dict: Dictionary }) {
  return (
    <div className="relative">
      <div className={clsx(panel, "space-y-2 p-3")}>
        {[
          { icon: User, label: dict.register.name },
          { icon: Phone, label: dict.register.phone },
        ].map((f) => (
          <div key={f.label} className="flex items-center gap-2 rounded-xl border border-line px-3 py-2">
            <f.icon className="h-3.5 w-3.5 text-muted" />
            <span className="text-[11px] text-muted">{f.label}</span>
          </div>
        ))}
        <div className="flex gap-1.5">
          {dict.register.schedules.map((s, i) => (
            <span key={s} className={clsx("rounded-full px-2.5 py-1 text-[10px]", i === 0 ? "bg-ink text-white" : "border border-line text-muted")}>
              {s}
            </span>
          ))}
        </div>
        <div className="rounded-xl bg-ink py-2 text-center text-[11px] font-medium text-white">{dict.register.submit}</div>
      </div>
      <div className={clsx(panel, "absolute -bottom-9 end-3 flex items-center gap-2 px-3 py-2")}>
        <CheckCircle2 className="h-5 w-5 text-emerald-500" />
        <div>
          <p className="text-[11px] font-semibold leading-tight text-ink">{dict.hero.toastTitle}</p>
          <p className="text-[10px] text-muted">{dict.hero.toastText}</p>
        </div>
      </div>
    </div>
  );
}

/** Step 3 — learning & producing in the real workshop. */
export function WorkshopPreview({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const p = photos.cuttingTable;
  return (
    <div className="relative">
      <div className={clsx(panel, "p-1.5")}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
          <Image src={p.src} alt={p.alt[lang]} fill sizes="(min-width: 768px) 360px, 90vw" className="object-cover" />
        </div>
      </div>
      <div className={clsx(panel, "absolute -bottom-4 start-3 flex items-center gap-2 px-3 py-2")}>
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand text-white">
          <Shirt className="h-3.5 w-3.5" />
        </span>
        <span className="text-[11px] font-semibold text-ink">{dict.features[0].eyebrow}</span>
      </div>
    </div>
  );
}
