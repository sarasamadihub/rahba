import { Check } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { whatsappLink } from "@/lib/site";
import { Button, Container, WhatsAppIcon } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { AmbientGradient } from "@/components/visuals/AmbientGradient";
import { HeroVideoCards } from "@/components/visuals/HeroFloatingCards";
import { VslVideo } from "@/components/visuals/VslVideo";

export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const h = dict.hero;
  // Hero social proof: the three original key figures.
  const stats = dict.stats.slice(0, 3);
  return (
    <section className="relative isolate overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28">
      <AmbientGradient />
      <Container className="relative">
        {/* Mobile: headline → video → text. Desktop (lg+): text column at the start; the video sits at the end,
            its top edge aligned with the headline. */}
        <div className="grid gap-y-7 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-12 xl:gap-x-16">
          <div className="text-center lg:col-start-1 lg:row-start-1 lg:text-start">
            <Reveal delay={0.08}>
              {/* Always two lines: the size follows the screen width so line 1 never wraps or overflows its column */}
              <h1 className="text-[clamp(1.2rem,5.8vw,3.25rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-ink lg:text-[clamp(1.6rem,2.95vw,2.65rem)] [html[lang=ar]_&]:leading-[1.35]">
                <span className="block whitespace-nowrap">
                  {h.title1} {h.title2}{" "}
                  <span className="bg-gradient-to-l from-brand-deep via-brand to-[#c4905f] bg-clip-text text-transparent">{h.accent}</span>
                </span>
                <span className="block whitespace-nowrap">{h.title3}</span>
              </h1>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="relative mt-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-start">
            <HeroVideoCards lang={lang} dict={dict} />
            <VslVideo lang={lang} className="mx-auto w-full max-w-[680px]" />
          </Reveal>

          <div className="text-center lg:col-start-1 lg:row-start-2 lg:text-start">
            <Reveal delay={0.16}>
              <p className="mx-auto max-w-[540px] text-base leading-relaxed text-muted sm:text-[17px] lg:mx-0">{h.sub}</p>
            </Reveal>

            <Reveal delay={0.22}>
              <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 lg:justify-start">
                {h.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-[13.5px] text-ink-soft">
                    <span className="grid h-[18px] w-[18px] place-items-center rounded-full bg-brand-soft text-brand ring-1 ring-brand/20">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <Button href={`/${lang}/trainings`} size="lg" arrow>
                  {h.cta}
                </Button>
                <Button href={whatsappLink(dict.register.waIntro)} variant="secondary" size="lg" external>
                  <WhatsAppIcon className="h-[18px] w-[18px] text-whatsapp" /> {h.cta2}
                </Button>
              </div>
              <p className="mt-4 text-[13px] text-muted">{h.micro}</p>
            </Reveal>

            <Reveal delay={0.36}>
              <dl className="mx-auto mt-12 flex max-w-[600px] items-stretch justify-center lg:mx-0 lg:justify-start">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="flex min-w-0 flex-1 flex-col items-center px-2 sm:px-4 lg:items-start lg:first:ps-0 [&+&]:border-s [&+&]:border-line"
                  >
                    <dd className="order-1 flex items-baseline gap-1.5 text-2xl font-semibold leading-none tracking-tight text-ink sm:text-[1.9rem]">
                      {"prefix" in s && s.prefix && (
                        <span className="whitespace-nowrap text-[11.5px] font-medium tracking-normal text-muted sm:text-[12.5px]">{s.prefix}</span>
                      )}
                      <span dir="ltr">{s.value}</span>
                    </dd>
                    <dt className="order-2 mt-2 text-center text-[11.5px] leading-snug text-muted sm:text-[12.5px] lg:text-start">{s.label}</dt>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

      </Container>
    </section>
  );
}
