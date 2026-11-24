import Image from "next/image";
import clsx from "clsx";
import { BookOpen, Brush, Briefcase, Flower2, Languages, Laptop, Ruler, Scissors, Shirt, ShoppingBag, Sparkles } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Training } from "@/lib/trainings";
import { photos } from "@/lib/photos";

export const trainingIcons = {
  scissors: Scissors,
  shirt: Shirt,
  ruler: Ruler,
  sparkles: Sparkles,
  brush: Brush,
  flower: Flower2,
  bag: ShoppingBag,
  languages: Languages,
  book: BookOpen,
  briefcase: Briefcase,
  laptop: Laptop,
};

/**
 * Cover for a training: its real Rahba photo when one exists (`photo` in trainings.ts),
 * otherwise a branded illustration — never a stock photo.
 */
export function TrainingVisual({
  training,
  lang,
  className,
  sizes = "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw",
  priority,
}: {
  training: Training;
  lang: Locale;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const Icon = trainingIcons[training.icon];
  if (training.photo) {
    const p = photos[training.photo];
    return (
      <div className={clsx("relative overflow-hidden bg-surface", className)}>
        <Image
          src={p.src}
          alt={p.alt[lang]}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-[50%_30%] transition duration-700 group-hover:scale-[1.04]"
        />
      </div>
    );
  }
  return (
    <div className={clsx("relative isolate overflow-hidden bg-gradient-to-br from-brand-soft via-[#f7f1ea] to-surface", className)} aria-hidden>
      <div className="absolute inset-0 dot-grid opacity-70" />
      <div className="absolute -end-10 -top-10 h-40 w-40 rounded-full bg-brand-glow/40 blur-2xl" />
      <svg viewBox="0 0 200 120" className="absolute inset-0 h-full w-full text-brand/25" preserveAspectRatio="xMidYMid slice">
        <circle cx="100" cy="60" r="34" fill="none" stroke="currentColor" />
        <circle cx="100" cy="60" r="52" fill="none" stroke="currentColor" strokeDasharray="2 4" />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white text-brand shadow-[var(--shadow-float)] transition duration-500 group-hover:-translate-y-1 group-hover:rotate-[-4deg]">
          <Icon className="h-7 w-7" strokeWidth={1.6} />
        </span>
      </div>
    </div>
  );
}
