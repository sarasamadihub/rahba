import Image from "next/image";
import { Building2, Check, X } from "lucide-react";
import type { Dictionary } from "@/lib/dictionaries";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";

/** Rahba: the raised white card, with bronze checks. */
function RahbaCard({ title, tag, items }: { title: string; tag: string; items: string[] }) {
  return (
    <div className="relative h-full overflow-hidden rounded-[1.6rem] bg-white p-6 text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.65)] sm:p-8 md:-translate-y-4">
      <div className="absolute -end-20 -top-20 h-56 w-56 rounded-full bg-brand-glow/35 blur-3xl" aria-hidden />
      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft ring-1 ring-brand/20">
            <Image src="/brand/rahba-mark.png" alt="" width={264} height={316} className="h-7 w-auto" />
          </span>
          <h3 className="text-xl font-semibold">{title}</h3>
        </div>
        <span className="rounded-full bg-brand px-3 py-1 text-[12px] font-medium text-white shadow-[var(--shadow-brand)]">{tag}</span>
      </div>
      <ul className="relative mt-7 space-y-1">
        {items.map((x) => (
          <li key={x} className="flex min-h-12 items-center gap-3.5 rounded-xl px-3 py-2.5 text-[15px] font-medium odd:bg-brand-soft/60">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-white shadow-[var(--shadow-brand)]">
              <Check className="h-3.5 w-3.5" strokeWidth={3} />
            </span>
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Traditional center: the muted card on the dark panel, with red crosses. */
function TraditionalCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="relative h-full rounded-[1.6rem] bg-white/[0.04] p-6 ring-1 ring-white/10 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/5 text-white/50 ring-1 ring-white/10">
          <Building2 className="h-5 w-5" />
        </span>
        <h3 className="text-xl font-semibold text-white/70">{title}</h3>
      </div>
      <ul className="mt-7 space-y-1">
        {items.map((x) => (
          <li key={x} className="flex min-h-12 items-center gap-3.5 rounded-xl px-3 py-2.5 text-[15px] text-white/60 odd:bg-white/[0.03]">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-red-500/15 text-red-400 ring-1 ring-red-500/35">
              <X className="h-3.5 w-3.5" strokeWidth={3} />
            </span>
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Comparison({ dict }: { dict: Dictionary }) {
  const c = dict.compare;
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink px-5 py-16 text-white shadow-[0_40px_80px_-40px_rgb(20_20_20/0.7)] sm:px-10 sm:py-20 lg:px-16">
          {/* bronze glows + dot texture, like the final call to action */}
          <div className="absolute -start-32 -top-40 -z-10 h-96 w-[28rem] rounded-full bg-brand/45 blur-[110px]" aria-hidden />
          <div className="absolute -bottom-40 -end-32 -z-10 h-96 w-[28rem] rounded-full bg-brand-deep/50 blur-[110px]" aria-hidden />
          <div
            className="absolute inset-0 -z-10 opacity-[0.1] [background-image:radial-gradient(rgb(255_255_255/0.6)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(closest-side,black,transparent)]"
            aria-hidden
          />

          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[13px] font-medium text-white/80 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-glow" aria-hidden />
              {c.eyebrow}
            </span>
            <h2 className="mt-5 text-[2rem] font-semibold leading-[1.15] sm:text-[2.6rem] lg:text-5xl">{c.title}</h2>
          </Reveal>

          <div className="relative mx-auto mt-14 grid max-w-5xl items-stretch gap-5 md:mt-20 md:grid-cols-2 md:gap-8">
            <Reveal className="h-full">
              <RahbaCard title={c.us} tag={c.usTag} items={c.usItems} />
            </Reveal>
            {/* "VS" seal: between the stacked cards on phones, centered between the columns on desktop */}
            <span
              className="relative z-10 mx-auto -my-12 grid h-14 w-14 place-items-center rounded-full bg-ink text-[13px] font-semibold tracking-wider text-white ring-4 ring-white/10 md:absolute md:left-1/2 md:top-1/2 md:my-0 md:h-16 md:w-16 md:-translate-x-1/2 md:-translate-y-1/2"
              aria-hidden
            >
              VS
            </span>
            <Reveal delay={0.1} className="h-full">
              <TraditionalCard title={c.them} items={c.themItems} />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
