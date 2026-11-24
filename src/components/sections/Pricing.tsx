import clsx from "clsx";
import { BookOpen, Check, Languages, Scissors, Sparkles } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { Button, Container, SectionHeader } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";

const icons = [Scissors, Sparkles, Languages, BookOpen];

export function Pricing({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const p = dict.pricing;
  // Shared benefits that hold for every category (from the original site copy).
  const shared = [dict.detail.payment, dict.detail.practice];
  return (
    <section id="pricing" className="py-20 sm:py-28 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeader badge={p.eyebrow} title={p.title} sub={p.sub} />
        </Reveal>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {p.items.map((item, i) => {
            const Icon = icons[i];
            const featured = i === 0;
            return (
              <Reveal key={item.name} delay={i * 0.08} className="h-full">
                <div
                  className={clsx(
                    "relative isolate flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] p-6 sm:p-7",
                    featured ? "bg-ink text-white shadow-[0_30px_60px_-30px_rgb(20_20_20/0.6)]" : "bg-surface",
                  )}
                >
                  {featured && (
                    <>
                      <div className="absolute -end-10 -top-10 h-40 w-40 rounded-full bg-brand/50 blur-3xl" aria-hidden />
                      <span className="absolute end-5 top-5 rounded-full bg-brand px-2.5 py-1 text-[11px] font-medium text-white">{p.popular}</span>
                    </>
                  )}
                  <span className={clsx("relative grid h-10 w-10 place-items-center rounded-xl", featured ? "bg-white/10 text-brand-glow" : "bg-white text-brand shadow-sm")}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="relative mt-5 text-[17px] font-semibold">{item.name}</h3>
                  <p className={clsx("relative mt-6 text-[13px]", featured ? "text-white/60" : "text-muted")}>{dict.common.from}</p>
                  <p className="relative mt-1 flex items-baseline gap-1.5">
                    <span className="text-5xl font-semibold tracking-tight">{item.price}</span>
                    <span className={clsx("text-[13px]", featured ? "text-white/60" : "text-muted")}>{dict.common.perMonth}</span>
                  </p>
                  <ul className={clsx("relative mt-6 space-y-2.5 border-t pt-6 text-[14px]", featured ? "border-white/10 text-white/85" : "border-line text-ink-soft")}>
                    {[item.note, ...shared].map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <Check className={clsx("mt-1 h-3.5 w-3.5 shrink-0", featured ? "text-brand-glow" : "text-brand")} strokeWidth={3} />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="flex-1" />
                  <Button
                    href={`/${lang}/register`}
                    variant={featured ? "brand" : "secondary"}
                    className="relative mt-8 w-full"
                  >
                    {dict.common.registerNow}
                  </Button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
