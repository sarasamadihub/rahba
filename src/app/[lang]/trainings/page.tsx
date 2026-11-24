import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { categories, trainings } from "@/lib/trainings";
import { Container } from "@/components/ui";
import { PageHero } from "@/components/layout/PageHero";
import { TrainingCard } from "@/components/catalog/TrainingCard";
import { TrainingsBrowser } from "@/components/catalog/TrainingsBrowser";
import { FinalCta } from "@/components/sections/FinalCta";

export async function generateMetadata({ params }: PageProps<"/[lang]/trainings">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: dict.trainingsPage.title,
    description: dict.trainingsPage.sub,
    alternates: { canonical: `/${lang}/trainings`, languages: { en: "/en/trainings", ar: "/ar/trainings" } },
  };
}

export default async function TrainingsPage({ params }: PageProps<"/[lang]/trainings">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  const items = trainings.map((t) => ({
    slug: t.slug,
    category: t.category,
    node: <TrainingCard training={t} lang={lang} dict={dict} />,
  }));
  const cats = categories.map((c) => ({
    id: c.id,
    label: c.label[lang],
    count: trainings.filter((t) => t.category === c.id).length,
  }));

  // Static fallback (all trainings) while the filter reads ?category= from the URL.
  const grid = (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <div key={i.slug}>{i.node}</div>
      ))}
    </div>
  );

  return (
    <>
      <PageHero badge={`${trainings.length} ${dict.trainingsPage.count}`} title={dict.trainingsPage.title} sub={dict.trainingsPage.sub} />
      <section className="pb-24">
        <Container>
          <Suspense fallback={grid}>
            <TrainingsBrowser items={items} cats={cats} allLabel={dict.trainingsPage.all} countLabel={dict.trainingsPage.count} />
          </Suspense>
        </Container>
      </section>
      <FinalCta lang={lang} dict={dict} />
    </>
  );
}
