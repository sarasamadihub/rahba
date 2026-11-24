import { Compass, HandHeart, Sprout, TrendingDown } from "lucide-react";
import type { Dictionary } from "@/lib/dictionaries";
import { Badge, Container } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";

export function ProblemSolution({ dict }: { dict: Dictionary }) {
  const p = dict.problem;
  const tags = [...dict.hero.bullets, dict.features[1].points[0]];
  const icons = [Compass, TrendingDown, HandHeart];

  return (
    <section id="about" className="bg-canvas py-20 sm:py-28 lg:py-32">
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Badge className="mb-5">{p.eyebrow}</Badge>
            <h2 className="text-[2rem] font-semibold leading-[1.15] text-ink sm:text-[2.6rem] lg:text-5xl">
              {p.title1} <span className="text-brand">{p.title2}</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-[17px]">{p.sub}</p>
            <ul className="mt-8 flex max-w-md flex-wrap gap-2">
              {tags.map((t) => (
                <li key={t} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] text-ink-soft">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <ol className="relative space-y-4">
          {p.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <Reveal as="li" key={item.title} delay={i * 0.1} className="relative ps-7">
                {/* thin accent line */}
                <span className="absolute inset-y-0 start-0 w-px bg-line" aria-hidden />
                <span className="absolute start-0 top-0 h-16 w-[2px] -translate-x-[0.5px] rounded-full bg-gradient-to-b from-brand to-brand/0 rtl:translate-x-[0.5px]" aria-hidden />

                <div className="rounded-[var(--radius-card)] bg-white p-6 shadow-[0_1px_2px_rgb(20_20_20/0.03)] ring-1 ring-line/70 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-surface text-ink-soft">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
                    </span>
                    <span className="text-[12px] font-medium text-muted">
                      <span dir="ltr">0{i + 1}</span> · {p.obstacleLabel}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-ink sm:text-xl">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.text}</p>

                  <div className="mt-5 flex gap-3 rounded-2xl bg-brand-soft/70 p-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-brand shadow-sm">
                      <Sprout className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[12px] font-semibold text-brand-deep">{p.answerLabel}</p>
                      <p className="mt-0.5 text-[15px] font-medium leading-relaxed text-ink">{item.answer}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
