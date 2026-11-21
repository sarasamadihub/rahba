import Image from "next/image";
import clsx from "clsx";
import {
  BookOpen,
  Brush,
  Briefcase,
  Flower2,
  Languages,
  Laptop,
  Ruler,
  Scissors,
  Shirt,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { categories, type Training } from "@/lib/trainings";
import { photos } from "@/lib/photos";
import { Sprig } from "./ui";

const icons = {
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

export const toneClasses: Record<string, { bg: string; fg: string; soft: string }> = {
  clay: { bg: "bg-[#ead9c6]", fg: "text-clay", soft: "bg-[#f4ebe0]" },
  rose: { bg: "bg-[#f0e1d6]", fg: "text-[#8c5a45]", soft: "bg-[#f7eee8]" },
  sage: { bg: "bg-[#e0e2d1]", fg: "text-sage", soft: "bg-sage-soft" },
  gold: { bg: "bg-[#efe0c4]", fg: "text-[#86632d]", soft: "bg-gold-soft" },
  ink: { bg: "bg-[#e2d7cc]", fg: "text-ink", soft: "bg-[#efe8e1]" },
};

export const toneOf = (t: Training) => categories.find((c) => c.id === t.category)?.tone ?? "clay";

/**
 * Visual for a training: the real photo when the training has one (`photo` in trainings.ts),
 * otherwise an illustrated placeholder in the category colour.
 */
export function TrainingVisual({
  training,
  className,
  large,
  lang = "en",
  sizes = "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw",
  priority,
}: {
  training: Training;
  className?: string;
  large?: boolean;
  lang?: "en" | "ar";
  sizes?: string;
  priority?: boolean;
}) {
  const tone = toneClasses[toneOf(training)];
  const Icon = icons[training.icon];

  if (training.photo) {
    const photo = photos[training.photo];
    return (
      <div className={clsx("relative overflow-hidden bg-line", className)}>
        <Image
          src={photo.src}
          alt={photo.alt[lang]}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-[50%_25%] transition duration-500 group-hover:scale-[1.03]"
        />
        <span
          className={clsx(
            "absolute start-4 top-4 grid place-items-center rounded-full bg-paper/90 shadow-soft backdrop-blur",
            large ? "h-12 w-12" : "h-10 w-10",
          )}
        >
          <Icon className={clsx(tone.fg, large ? "h-6 w-6" : "h-5 w-5")} strokeWidth={1.75} />
        </span>
      </div>
    );
  }

  return (
    <div className={clsx("relative isolate overflow-hidden", tone.bg, className)}>
      <Sprig className={clsx("absolute -bottom-4 start-4 -z-10 h-[85%] opacity-30", tone.fg)} />
      <Sprig flip className={clsx("absolute -top-6 end-2 -z-10 h-[70%] rotate-180 opacity-20", tone.fg)} />
      <div className="absolute -bottom-10 -end-10 -z-10 h-40 w-40 rounded-full bg-white/40 blur-2xl" />
      <div className="flex h-full items-center justify-center">
        <div
          className={clsx(
            "grid place-items-center rounded-full bg-paper/80 shadow-soft backdrop-blur",
            large ? "h-28 w-28" : "h-20 w-20",
          )}
        >
          <Icon className={clsx(tone.fg, large ? "h-12 w-12" : "h-9 w-9")} strokeWidth={1.5} />
        </div>
      </div>
    </div>
  );
}
