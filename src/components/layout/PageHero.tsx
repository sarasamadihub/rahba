import type { ReactNode } from "react";
import { Container, SectionHeader } from "@/components/ui";
import { AmbientGradient } from "@/components/visuals/AmbientGradient";

/** Top of inner pages: same luminous glow as the homepage hero, smaller. */
export function PageHero({ badge, title, sub, children }: { badge?: string; title: ReactNode; sub?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden pb-12 pt-32 sm:pb-16 sm:pt-40">
      <AmbientGradient intensity={0.7} className="h-[520px]" />
      <Container>
        <SectionHeader as="h1" badge={badge} title={title} sub={sub} />
        {children}
      </Container>
    </section>
  );
}
