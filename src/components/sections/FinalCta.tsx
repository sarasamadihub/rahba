import Image from "next/image";
import Link from "next/link";
import { Users } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { photos } from "@/lib/photos";
import { Button, Container } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";

/** Closing CTA — dark ink panel with bronze glows, same treatment as the featured pricing card. */
export function FinalCta({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink px-6 py-16 text-center text-white shadow-[0_40px_80px_-40px_rgb(20_20_20/0.7)] sm:px-14 sm:py-20">
            {/* bronze glows */}
            <div className="absolute -start-24 -top-32 -z-10 h-80 w-96 rounded-full bg-brand/55 blur-[90px]" aria-hidden />
            <div className="absolute -bottom-32 -end-24 -z-10 h-80 w-96 rounded-full bg-brand-deep/60 blur-[90px]" aria-hidden />
            <div
              className="absolute inset-0 -z-10 opacity-[0.12] [background-image:radial-gradient(rgb(255_255_255/0.6)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(closest-side,black,transparent)]"
              aria-hidden
            />

            {/* layered workshop photos */}
            <div className="mx-auto mb-10 flex w-fit items-center" aria-hidden>
              {[photos.patternClass, photos.fabricMeasuring, photos.teamMeeting].map((p, i) => (
                <div
                  key={p.src}
                  className="relative h-16 w-16 overflow-hidden rounded-2xl border-4 border-ink shadow-[0_12px_30px_-10px_rgb(0_0_0/0.6)] ring-1 ring-white/10 -ms-3 first:ms-0 sm:h-20 sm:w-20"
                  style={{ rotate: `${[-6, 0, 6][i]}deg`, zIndex: i === 1 ? 2 : 1 }}
                >
                  <Image src={p.src} alt="" fill sizes="80px" className="object-cover" />
                </div>
              ))}
            </div>

            <h2 className="mx-auto max-w-2xl text-[2.1rem] font-semibold leading-[1.15] text-white sm:text-5xl lg:text-[3.4rem]">
              {dict.cta.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/65 sm:text-[17px]">{dict.cta.text}</p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button href={`/${lang}/register`} variant="brand" size="lg" arrow>
                {dict.cta.button}
              </Button>
              <Link
                href={`/${lang}/contact`}
                className="inline-flex h-12 items-center justify-center rounded-[var(--radius-btn)] border border-white/15 bg-white/5 px-5 text-[15px] font-medium text-white transition hover:bg-white/10 active:scale-[0.98]"
              >
                {dict.cta.button2}
              </Link>
            </div>
            <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[13px] text-white/75">
              <Users className="h-3.5 w-3.5 text-brand-glow" /> {dict.common.limited}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
