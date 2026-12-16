import Image from "next/image";
import { BadgeCheck, HandCoins, ShoppingBag } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { photos } from "@/lib/photos";
import { whatsappLink } from "@/lib/site";
import { Badge, Button, Container } from "@/components/ui";
import { Float, Reveal } from "@/components/motion/Reveal";
import { AmbientGradient } from "@/components/visuals/AmbientGradient";
import { SocialImpactCycle } from "@/components/visuals/SocialImpactCycle";

export function SocialImpact({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const p = dict.products;
  return (
    <section id="products" className="relative isolate overflow-hidden bg-canvas py-20 sm:py-28 lg:py-32">
      <AmbientGradient intensity={0.55} className="h-[560px]" />
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <Reveal>
            <Badge className="mb-5">{p.eyebrow}</Badge>
            <h2 className="text-[2rem] font-semibold leading-[1.18] text-ink sm:text-[2.6rem] lg:text-[2.9rem]">{p.title}</h2>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-[17px]">{p.text}</p>
            <p className="mt-9 text-sm font-semibold text-ink">{p.representsTitle}</p>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {p.represents.map((r) => (
                <li key={r} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-[14.5px] font-medium text-ink ring-1 ring-line">
                  <BadgeCheck className="h-[18px] w-[18px] shrink-0 text-brand" /> {r}
                </li>
              ))}
            </ul>
            <Button href={whatsappLink(p.waText)} variant="brand" size="lg" external className="mt-9">
              <ShoppingBag className="h-[18px] w-[18px]" /> {p.cta}
            </Button>
          </Reveal>

          <Reveal delay={0.1} className="relative">
            <div className="grid grid-cols-[1.25fr_1fr] gap-3">
              <div className="relative row-span-2 aspect-[3/4] overflow-hidden rounded-[1.75rem]">
                <Image src={photos.cuttingTable.src} alt={photos.cuttingTable.alt[lang]} fill sizes="(min-width: 1024px) 320px, 55vw" className="object-cover" />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
                <Image src={photos.fabricMeasuring.src} alt={photos.fabricMeasuring.alt[lang]} fill sizes="(min-width: 1024px) 240px, 40vw" className="object-cover" />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
                <Image src={photos.fashionStudio.src} alt={photos.fashionStudio.alt[lang]} fill sizes="(min-width: 1024px) 240px, 40vw" className="object-cover object-top" />
              </div>
            </div>
            <Float className="absolute -bottom-6 start-4 sm:start-8" delay={0.3} distance={6}>
              <div className="flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[var(--shadow-float)] backdrop-blur">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-white">
                  <HandCoins className="h-5 w-5" />
                </span>
                <p className="max-w-[220px] text-[13px] font-semibold leading-snug text-ink">
                  {p.cycle[4]} {lang === "ar" ? "←" : "→"} {p.cycle[5]}
                </p>
              </div>
            </Float>
          </Reveal>
        </div>

        <div className="mt-24 rounded-[2rem] border border-line/70 bg-white px-5 py-12 sm:px-10 lg:mt-28 lg:py-16">
          <Reveal className="mx-auto max-w-xl text-center">
            <Badge className="mb-4">{p.cycleTitle}</Badge>
          </Reveal>
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
            <SocialImpactCycle steps={p.cycle} title={p.cycleTitle} />
            <Reveal>
              <p className="text-xl font-medium leading-relaxed text-ink sm:text-2xl">{p.closing}</p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
