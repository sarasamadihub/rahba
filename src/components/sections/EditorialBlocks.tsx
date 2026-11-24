import clsx from "clsx";
import { Check } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { Badge, Button, Container } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { GuidanceVisual, ProductionWorkflow, SkillToMarketVisual } from "@/components/visuals/EditorialVisuals";

/** Production line · Guidance & support · Entrepreneurship — alternating text / visual. */
export function EditorialBlocks({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const visuals = [
    <ProductionWorkflow key="p" lang={lang} dict={dict} />,
    <GuidanceVisual key="g" lang={lang} dict={dict} />,
    <SkillToMarketVisual key="e" lang={lang} dict={dict} />,
  ];
  return (
    <section className="py-20 sm:py-28 lg:py-32">
      <Container className="space-y-24 lg:space-y-32">
        {dict.features.map((f, i) => (
          <div key={f.title} className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className={clsx(i % 2 === 1 && "lg:order-2")}>{visuals[i]}</Reveal>
            <Reveal delay={0.1}>
              <Badge className="mb-5">{f.eyebrow}</Badge>
              <h2 className="text-[1.9rem] font-semibold leading-[1.2] text-ink sm:text-4xl lg:text-[2.6rem]">{f.title}</h2>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-[17px]">{f.text}</p>
              <ul className="mt-7 space-y-3">
                {f.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-[15px] text-ink">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-soft text-brand ring-1 ring-brand/20">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <Button href={`/${lang}/register`} className="mt-9" arrow>
                {dict.common.registerNow}
              </Button>
            </Reveal>
          </div>
        ))}
      </Container>
    </section>
  );
}
