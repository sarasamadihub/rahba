import Image from "next/image";
import { CalendarClock, Check, MapPin, Users } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { getTraining, trainers } from "@/lib/trainings";
import { photos } from "@/lib/photos";

/** Rounded photo of the center + a floating training card and a "registration received" toast. */
export function HeroVisual({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const main = getTraining("fashion-design-pattern-making")!;
  const trainer = trainers[main.trainers![0]];
  const photo = photos.fashionStudio;

  return (
    <div className="relative mx-auto w-full max-w-[480px] pb-10">
      {/* photo */}
      <div className="relative ms-auto aspect-[4/5] w-[88%] overflow-hidden rounded-[2rem] bg-line shadow-lift">
        <Image
          src={photo.src}
          alt={photo.alt[lang]}
          fill
          priority
          sizes="(min-width: 1024px) 420px, 88vw"
          className="object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/40 to-transparent" />
      </div>

      {/* floating training card */}
      <div className="animate-float absolute bottom-0 start-0 w-[66%] max-w-[300px] rounded-3xl border border-line bg-paper p-5 shadow-lift">
        <span className="inline-flex rounded-full bg-sage-soft px-2.5 py-1 text-xs font-semibold text-sage">
          {dict.hero.cardTag} · {dict.hero.cardStart}
        </span>
        <h3 className="mt-3 font-bold leading-snug">{main.title[lang]}</h3>
        <div className="mt-2 flex items-center gap-2 text-sm text-muted">
          <Image src={trainer.photo} alt="" width={28} height={28} className="h-7 w-7 rounded-full object-cover object-top" />
          {trainer.name[lang]}
        </div>
        <div className="mt-3 flex flex-wrap gap-2 text-xs text-ink-soft">
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-cream px-2.5 py-1.5"><CalendarClock className="h-3.5 w-3.5" />{main.duration[lang]}</span>
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-cream px-2.5 py-1.5"><Users className="h-3.5 w-3.5" />{dict.hero.cardSeats}</span>
        </div>
        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="text-sm"><strong className="text-lg">{main.priceFrom}</strong> <span className="text-muted">{dict.common.perMonth}</span></span>
          <span className="rounded-full bg-clay px-3.5 py-2 text-xs font-semibold text-white">{dict.common.registerNow}</span>
        </div>
      </div>

      {/* toast */}
      <div className="animate-pop absolute end-0 top-8 flex items-center gap-3 rounded-2xl border border-line bg-paper/95 px-4 py-3 shadow-lift backdrop-blur sm:-end-4">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-sage text-white"><Check className="h-5 w-5" /></span>
        <div>
          <p className="text-sm font-semibold">{dict.hero.toastTitle}</p>
          <p className="text-xs text-muted">{dict.hero.toastText}</p>
        </div>
      </div>

      {/* location chip */}
      <div className="absolute bottom-24 end-3 inline-flex items-center gap-1.5 rounded-full bg-paper/95 px-3 py-2 text-xs font-semibold shadow-soft">
        <MapPin className="h-3.5 w-3.5 text-clay" /> {lang === "ar" ? "طنجة" : "Tangier"}
      </div>
    </div>
  );
}
