import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { categories, trainings } from "@/lib/trainings";
import { Container, Eyebrow } from "@/components/ui";
import { TrainingCard } from "@/components/TrainingCard";
import { TrainingsBrowser } from "@/components/TrainingsBrowser";

export async function generateMetadata({ params }: PageProps<"/[lang]/trainings">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: dict.trainingsPage.title,
    description: dict.trainingsPage.sub,
    alternates: { languages: { en: "/en/trainings", ar: "/ar/trainings" } },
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

  const grid = (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <div key={i.slug}>{i.node}</div>
      ))}
    </div>
  );

  return (
    <section className="pb-24 pt-12">
      <Container>
        <div className="mb-12 max-w-2xl">
          <Eyebrow>{dict.common.allTrainings}</Eyebrow>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{dict.trainingsPage.title}</h1>
          <p className="mt-4 text-lg text-muted">{dict.trainingsPage.sub}</p>
        </div>
        {/* Suspense: the filter reads ?category= from the URL; the full grid is the static fallback */}
        <Suspense fallback={grid}>
          <TrainingsBrowser items={items} cats={cats} allLabel={dict.trainingsPage.all} countLabel={dict.trainingsPage.count} />
        </Suspense>
      </Container>
    </section>
  );
}
