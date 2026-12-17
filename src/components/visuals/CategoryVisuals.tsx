import clsx from "clsx";
import {
  BookOpen,
  Brush,
  CalendarCheck2,
  Check,
  Heart,
  Lightbulb,
  Megaphone,
  MessageCircle,
  Palette,
  ShoppingBag,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { getTraining } from "@/lib/trainings";
import { InstagramIcon } from "@/components/ui";

/*
 * Illustrated compositions for the five training categories (bento grid).
 * Built from HTML + inline SVG; every label comes from the training data.
 */

const panel = "rounded-2xl border border-line/80 bg-white shadow-[var(--shadow-card)]";

/* ------------------------------------------------------------------ */
/* 1 · Sewing & fashion                                                */
/* ------------------------------------------------------------------ */

function SewingMachine({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 120" className={className} fill="none" aria-hidden>
      <rect x="10" y="98" width="140" height="12" rx="4" fill="#ece3da" />
      {/* body */}
      <path
        d="M26 98V44c0-9 7-16 16-16h82c9 0 16 7 16 16v20c0 5-4 9-9 9H70c-5 0-9 4-9 9v16H26Z"
        fill="#fff"
        stroke="#141414"
        strokeOpacity=".12"
      />
      <path d="M42 28h82c9 0 16 7 16 16v4H26v-4c0-9 7-16 16-16Z" fill="var(--color-brand)" />
      {/* wheel */}
      <circle cx="132" cy="58" r="11" fill="#f5f5f3" stroke="#141414" strokeOpacity=".12" />
      <circle cx="132" cy="58" r="3" fill="var(--color-brand)" />
      {/* needle bar */}
      <rect x="44" y="73" width="8" height="14" rx="2" fill="#d9d4cf" />
      <path d="M48 87v9" stroke="#141414" strokeWidth="1.4" />
      {/* thread spool */}
      <rect x="96" y="14" width="12" height="14" rx="2" fill="#c4905f" />
      <path d="M102 14c-14 6-46 14-52 59" stroke="var(--color-brand)" strokeWidth="1" strokeDasharray="2 2" />
      {/* stitch line on fabric */}
      <path d="M14 104h132" stroke="#fff" strokeWidth="1.4" strokeDasharray="4 3" />
      <circle cx="62" cy="58" r="3" fill="#fff" opacity=".8" />
      <circle cx="74" cy="58" r="3" fill="#fff" opacity=".5" />
    </svg>
  );
}

function Garment({ kind }: { kind: "dress" | "caftan" | "hoodie" }) {
  const d = {
    dress: "M17 6h10l2 7-3 2 9 27H9l9-27-3-2 2-7Z",
    caftan: "M14 5h16l9 9-5 5-2-3v27H12V16l-2 3-5-5 9-9Z",
    hoodie: "M15 6c2-3 12-3 14 0l10 7-5 8-3-2v24H13V19l-3 2-5-8 10-7Z",
  }[kind];
  return (
    <svg viewBox="0 0 44 48" className="h-11 w-11" aria-hidden>
      <path d={d} fill="var(--color-brand-tint)" stroke="var(--color-brand)" strokeWidth="1.2" strokeLinejoin="round" />
      {kind === "caftan" && <path d="M22 6v37" stroke="var(--color-brand)" strokeWidth="1" strokeDasharray="1.5 2" />}
    </svg>
  );
}

export function FashionTrainingVisual({ lang }: { lang: Locale }) {
  const sewing = getTraining("modern-traditional-sewing")!;
  return (
    <div className="relative h-full min-h-[230px]">
      {/* fabric swatches */}
      <div className="absolute bottom-5 start-4 flex -space-x-5 rtl:space-x-reverse" aria-hidden>
        <span className="h-20 w-14 -rotate-12 rounded-lg bg-[repeating-linear-gradient(45deg,#e7d3bf_0_6px,#f4e9de_6px_12px)] shadow-sm" />
        <span className="h-20 w-14 -rotate-3 rounded-lg bg-[radial-gradient(#98694a_1.2px,#f6eee6_1.2px)] bg-[length:9px_9px] shadow-sm" />
        <span className="h-20 w-14 rotate-6 rounded-lg bg-[#4b4a40] shadow-sm" />
      </div>

      {/* machine */}
      <div className={clsx(panel, "absolute end-4 top-2 w-[62%] p-3")}>
        <SewingMachine className="w-full" />
      </div>

      {/* collection preview */}
      <div className={clsx(panel, "absolute bottom-3 end-6 w-[60%] p-3")}>
        <p className="text-[11px] font-semibold text-ink">{sewing.modules[3].title[lang]}</p>
        <div className="mt-2 flex items-center justify-between">
          <Garment kind="caftan" />
          <Garment kind="dress" />
          <Garment kind="hoodie" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2 · Beauty & hair                                                   */
/* ------------------------------------------------------------------ */

function Lipstick() {
  return (
    <svg viewBox="0 0 24 60" className="h-16 w-6" aria-hidden>
      <path d="M7 8c0-4 10-8 10-3v11H7V8Z" fill="#b5654f" />
      <rect x="5" y="16" width="14" height="8" rx="1.5" fill="#d9b48f" />
      <rect x="4" y="24" width="16" height="34" rx="3" fill="#141414" />
    </svg>
  );
}

function Palette6() {
  const tones = ["#f1d6c3", "#e3b597", "#c98a6b", "#a5674d", "#7a4a36", "#d49a8a"];
  return (
    <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#1d1d1b] p-2" aria-hidden>
      {tones.map((c) => (
        <span key={c} className="h-5 w-5 rounded-full" style={{ background: c }} />
      ))}
    </div>
  );
}

export function BeautyTrainingVisual({ lang }: { lang: Locale }) {
  const makeup = getTraining("beauty-professional-makeup")!;
  const hair = getTraining("hairdressing-hairstyling")!;
  return (
    <div className="relative h-full min-h-[230px]">
      <div className={clsx(panel, "absolute start-4 top-2 w-[58%] p-3.5")}>
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-soft text-brand">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <p className="text-[11.5px] font-semibold leading-tight text-ink">{makeup.modules[1].title[lang]}</p>
        </div>
        <ul className="mt-3 space-y-1.5">
          {makeup.modules.map((m, i) => (
            <li key={m.title.en} className="flex items-center gap-2 text-[10.5px] text-muted">
              <span className={clsx("grid h-3.5 w-3.5 place-items-center rounded-full", i < 2 ? "bg-brand text-white" : "border border-line")}>
                {i < 2 && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
              </span>
              {m.title[lang]}
            </li>
          ))}
        </ul>
      </div>

      <div className="absolute end-5 top-4 flex items-end gap-2" aria-hidden>
        <Lipstick />
        <Palette6 />
      </div>

      <div className={clsx(panel, "absolute bottom-3 end-4 flex w-[66%] items-center gap-3 p-3")}>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-surface text-ink">
          <Brush className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[11.5px] font-semibold text-ink">{hair.title[lang]}</p>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {hair.modules.map((m) => (
              <span key={m.title.en} className="whitespace-nowrap rounded-full bg-surface px-2 py-0.5 text-[9.5px] text-muted">
                {m.title[lang]}
              </span>
            ))}
          </div>
        </div>
      </div>
      <Palette className="absolute bottom-24 start-6 h-5 w-5 text-brand/40" aria-hidden />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3 · Languages                                                       */
/* ------------------------------------------------------------------ */

export function LanguageLearningVisual({ lang }: { lang: Locale }) {
  const academy = getTraining("language-academy")!;
  const bubbles = [
    { code: "EN", text: "Hello! How are you?", side: "start" },
    { code: "FR", text: "Bonjour, ça va ?", side: "end" },
    { code: "ES", text: "¡Hola! Muy bien.", side: "start" },
  ] as const;
  return (
    <div className="relative h-full min-h-[230px] px-4 pt-2">
      <div className={clsx(panel, "p-3.5")}>
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-ink">
            <MessageCircle className="h-3.5 w-3.5 text-brand" /> {academy.modules[1].title[lang]}
          </p>
          <div className="flex gap-1" dir="ltr">
            {["EN", "FR", "ES"].map((c) => (
              <span key={c} className="rounded-md bg-surface px-1.5 py-0.5 text-[9.5px] font-semibold text-ink-soft">
                {c}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-3 space-y-2" dir="ltr">
          {bubbles.map((b) => (
            <div key={b.code} className={clsx("flex items-center gap-1.5", b.side === "end" && "flex-row-reverse")}>
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-soft text-[8.5px] font-semibold text-brand-deep">
                {b.code}
              </span>
              <span
                className={clsx(
                  "rounded-xl px-2.5 py-1.5 text-[10.5px]",
                  b.side === "end" ? "rounded-br-sm bg-brand text-white" : "rounded-bl-sm bg-surface text-ink",
                )}
              >
                {b.text}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* level progression A1 → B2 */}
      <div className={clsx(panel, "absolute bottom-3 end-8 start-10 flex items-center gap-2 p-2.5")} dir="ltr">
        {["A1", "A2", "B1", "B2"].map((lvl, i) => (
          <div key={lvl} className="flex flex-1 items-center gap-1.5">
            <span
              className={clsx(
                "grid h-6 w-6 shrink-0 place-items-center rounded-full text-[9.5px] font-semibold",
                i < 2 ? "bg-brand text-white" : "bg-surface text-muted",
              )}
            >
              {lvl}
            </span>
            {i < 3 && <span className={clsx("h-0.5 flex-1 rounded-full", i < 1 ? "bg-brand" : "bg-line")} />}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4 · Academic support                                                */
/* ------------------------------------------------------------------ */

function Books() {
  return (
    <svg viewBox="0 0 90 70" className="h-20 w-24" aria-hidden>
      <rect x="6" y="52" width="78" height="12" rx="2" fill="#4b4a40" />
      <rect x="12" y="40" width="68" height="12" rx="2" fill="var(--color-brand)" />
      <rect x="8" y="28" width="72" height="12" rx="2" fill="#e7d3bf" />
      <path d="M14 34h40M18 46h30M12 58h46" stroke="#fff" strokeOpacity=".55" strokeWidth="1.5" />
      <path d="M60 4l14 22H46L60 4Z" fill="#c4905f" opacity=".9" />
      <circle cx="60" cy="4" r="2" fill="#141414" />
    </svg>
  );
}

export function EducationVisual({ lang }: { lang: Locale }) {
  const t = getTraining("academic-support")!;
  const days = lang === "ar" ? ["الإثنين", "الأربعاء", "السبت"] : ["Mon", "Wed", "Sat"];
  const subjects = lang === "ar" ? ["الرياضيات", "العلوم", "اللغات"] : ["Maths", "Sciences", "Languages"];
  return (
    <div className="relative grid h-full min-h-[230px] grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-3 px-4 pt-2">
      {/* timetable */}
      <div className={clsx(panel, "self-start p-3.5")}>
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-ink">
            <CalendarCheck2 className="h-3.5 w-3.5 text-brand" /> {t.schedule[lang]}
          </p>
          <span className="text-[10px] text-muted">{t.level[lang]}</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {days.map((d, i) => (
            <div key={d} className="space-y-1.5">
              <p className="text-center text-[9.5px] text-muted">{d}</p>
              {subjects.map((s, j) => (
                <div
                  key={s}
                  className={clsx(
                    "truncate rounded-md px-1.5 py-1 text-center text-[9.5px] font-medium",
                    (i + j) % 3 === 0 ? "bg-brand text-white" : (i + j) % 3 === 1 ? "bg-brand-soft text-brand-deep" : "bg-surface text-ink-soft",
                  )}
                >
                  {s}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center justify-start gap-3">
        <Books />
        {/* learning progress (diagnosis → weekly → exam) */}
        <div className={clsx(panel, "w-full p-3")}>
          <svg viewBox="0 0 120 40" className="h-10 w-full rtl:-scale-x-100" aria-hidden>
            <path d="M4 34C30 32 36 20 60 18s40-12 56-14" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinecap="round" />
            <path d="M4 34C30 32 36 20 60 18s40-12 56-14V40H4Z" fill="url(#edu-grad)" opacity=".5" />
            <defs>
              <linearGradient id="edu-grad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#e9b98b" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[4, 60, 116].map((x, i) => (
              <circle key={x} cx={x} cy={[34, 18, 4][i]} r="3" fill="#fff" stroke="var(--color-brand)" strokeWidth="1.6" />
            ))}
          </svg>
          <div className="mt-1 flex justify-between gap-1 text-[9px] leading-tight text-muted">
            {t.modules.map((m) => (
              <span key={m.title.en}>{m.title[lang]}</span>
            ))}
          </div>
        </div>
      </div>
      <BookOpen className="absolute bottom-4 start-6 h-4 w-4 text-brand/40" aria-hidden />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5 · Personal growth & entrepreneurship                              */
/* ------------------------------------------------------------------ */

export function EntrepreneurshipVisual({ lang }: { lang: Locale }) {
  const t = getTraining("entrepreneurship-coaching")!;
  const icons = [Lightbulb, Megaphone, TrendingUp];
  return (
    <div className="relative grid h-full min-h-[230px] grid-cols-1 gap-3 px-4 pt-2 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      {/* planning board */}
      <div className={clsx(panel, "self-start p-3.5")}>
        <p className="text-[11px] font-semibold text-ink">{t.title[lang]}</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {t.modules.map((m, i) => {
            const Icon = icons[i];
            return (
              <div key={m.title.en} className="rounded-xl bg-surface p-2">
                <span className={clsx("grid h-6 w-6 place-items-center rounded-md", i === 0 ? "bg-brand text-white" : "bg-white text-brand")}>
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <p className="mt-2 text-[10.5px] font-semibold leading-tight text-ink">{m.title[lang]}</p>
                <p className="mt-1 text-[9.5px] leading-snug text-muted">{m.text[lang]}</p>
                <div className="mt-2 h-1 rounded-full bg-white">
                  <div className="h-1 rounded-full bg-brand" style={{ width: `${[90, 55, 25][i]}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* social post mock (marketing) — hidden on phones to keep the board readable */}
      <div className="hidden space-y-3 sm:block">
        <div className={clsx(panel, "p-2.5")}>
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-tr from-brand to-[#e9b98b] text-white">
              <InstagramIcon className="h-3.5 w-3.5" />
            </span>
            <span className="h-1.5 w-14 rounded-full bg-line" />
          </div>
          <div className="mt-2 grid aspect-[4/3] place-items-center rounded-lg bg-brand-soft">
            <ShoppingBag className="h-7 w-7 text-brand" strokeWidth={1.5} />
          </div>
          <div className="mt-2 flex items-center gap-2 text-brand">
            <Heart className="h-3.5 w-3.5 fill-current" />
            <MessageCircle className="h-3.5 w-3.5" />
            <span className="ms-auto h-1.5 w-10 rounded-full bg-line" />
          </div>
        </div>
        <svg viewBox="0 0 120 30" className="h-7 w-full text-brand rtl:-scale-x-100" aria-hidden>
          <path d="M4 24c20 0 24-16 44-16s26 14 46 10 18-12 22-14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="4" cy="24" r="3" fill="currentColor" />
          <circle cx="116" cy="4" r="3.5" fill="#fff" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
}
