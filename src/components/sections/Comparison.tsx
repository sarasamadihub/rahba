import Image from "next/image";
import clsx from "clsx";
import { Check, Minus, Building2 } from "lucide-react";
import type { Dictionary } from "@/lib/dictionaries";
import { Container, SectionHeader } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";

function ComparisonCard({ title, items, highlight }: { title: string; items: string[]; highlight?: boolean }) {
  return (
    <div
      className={clsx(
        "relative h-full overflow-hidden rounded-[var(--radius-card)] p-7 sm:p-9",
        highlight ? "bg-gradient-to-b from-brand-soft via-white to-white ring-1 ring-brand/25 shadow-[var(--shadow-float)]" : "bg-surface",
      )}
    >
      {highlight && <div className="absolute -end-16 -top-16 h-48 w-48 rounded-full bg-brand-glow/40 blur-3xl" aria-hidden />}
      <div className="relative flex items-center gap-3">
        {highlight ? (
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-white shadow-sm ring-1 ring-line">
            <Image src="/brand/rahba-mark.png" alt="" width={258} height={282} className="h-7 w-auto" />
          </span>
        ) : (
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-muted ring-1 ring-line">
            <Building2 className="h-5 w-5" />
          </span>
        )}
        <h3 className={clsx("text-lg font-semibold sm:text-xl", highlight ? "text-ink" : "text-muted")}>{title}</h3>
      </div>
      <ul className="relative mt-8 divide-y divide-line/80">
        {items.map((x) => (
          <li key={x} className="flex items-start gap-3 py-3.5 text-[15px]">
            {highlight ? (
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
            ) : (
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white text-muted ring-1 ring-line">
                <Minus className="h-3 w-3" strokeWidth={3} />
              </span>
            )}
            <span className={highlight ? "font-medium text-ink" : "text-muted"}>{x}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Comparison({ dict }: { dict: Dictionary }) {
  const c = dict.compare;
  return (
    <section className="bg-canvas py-20 sm:py-28 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeader badge={c.eyebrow} title={c.title} />
        </Reveal>
        <div className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-2">
          <Reveal className="h-full">
            <ComparisonCard title={c.us} items={c.usItems} highlight />
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <ComparisonCard title={c.them} items={c.themItems} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
