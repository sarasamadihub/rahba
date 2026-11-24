import type { Dictionary } from "@/lib/dictionaries";
import { Badge, Container } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { RahbaJourneyTimeline } from "@/components/visuals/RahbaJourneyTimeline";

export function Journey({ dict }: { dict: Dictionary }) {
  return (
    <section id="pathway" className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <Badge className="mb-5">{dict.pathway.title}</Badge>
          <h2 className="text-[2rem] font-semibold leading-[1.15] text-ink sm:text-[2.6rem] lg:text-5xl">
            {dict.solution.title} <span className="text-brand">{dict.solution.accent}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-[17px]">{dict.solution.text}</p>
          <p className="mt-4 text-sm font-medium text-ink-soft">{dict.pathway.sub}</p>
        </Reveal>

        <div className="mt-16 rounded-[2rem] border border-line/70 bg-gradient-to-b from-canvas to-white px-5 py-10 sm:px-10 lg:mt-20 lg:px-8 lg:py-14">
          <RahbaJourneyTimeline steps={dict.pathway.steps} />
        </div>
      </Container>
    </section>
  );
}
