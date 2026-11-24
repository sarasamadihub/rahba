import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { trainings } from "@/lib/trainings";
import { Button, Container, SectionHeader } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { TrainingCard } from "@/components/catalog/TrainingCard";

export function FeaturedTrainings({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const featured = trainings.filter((t) => t.featured).slice(0, 6);
  return (
    <section className="bg-canvas py-20 sm:py-28 lg:py-32">
      <Container>
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader align="start" badge={dict.featured.eyebrow} title={dict.featured.title} />
          <Button href={`/${lang}/trainings`} variant="secondary" arrow className="shrink-0">
            {dict.featured.cta} ({trainings.length})
          </Button>
        </Reveal>
        <div className="swipe-row mt-12 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 sm:[&>*]:min-w-0">
          {featured.map((t, i) => (
            <Reveal key={t.slug} delay={(i % 3) * 0.08} className="h-full min-w-0">
              <TrainingCard training={t} lang={lang} dict={dict} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
