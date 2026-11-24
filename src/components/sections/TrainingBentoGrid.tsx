import Link from "next/link";
import clsx from "clsx";
import { BookOpen, Briefcase, Languages, Scissors, Sparkles } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { categories, trainings, type CategoryId } from "@/lib/trainings";
import { Arrow, Container, IconTile, SectionHeader } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import {
  BeautyTrainingVisual,
  EducationVisual,
  EntrepreneurshipVisual,
  FashionTrainingVisual,
  LanguageLearningVisual,
} from "@/components/visuals/CategoryVisuals";

const config: Record<CategoryId, { icon: typeof Scissors; Visual: (p: { lang: Locale }) => React.ReactNode; span: string }> = {
  fashion: { icon: Scissors, Visual: FashionTrainingVisual, span: "lg:col-span-2" },
  beauty: { icon: Sparkles, Visual: BeautyTrainingVisual, span: "lg:col-span-2" },
  languages: { icon: Languages, Visual: LanguageLearningVisual, span: "lg:col-span-2" },
  academic: { icon: BookOpen, Visual: EducationVisual, span: "lg:col-span-3" },
  development: { icon: Briefcase, Visual: EntrepreneurshipVisual, span: "lg:col-span-3" },
};

export function TrainingBentoGrid({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section className="py-20 sm:py-28 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeader badge={dict.categories.eyebrow} title={dict.categories.title} sub={dict.trainingsPage.sub} />
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {categories.map((c, i) => {
            const { icon: Icon, Visual, span } = config[c.id];
            const list = trainings.filter((t) => t.category === c.id);
            const wide = i >= 3;
            return (
              <Reveal key={c.id} delay={(i % 3) * 0.08} className={clsx("min-w-0", span, wide && "sm:col-span-2 lg:col-span-3", i === 2 && "sm:col-span-2 lg:col-span-2")}>
                <Link
                  href={`/${lang}/trainings?category=${c.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line/60 bg-surface transition duration-300 hover:-translate-y-1 hover:border-line hover:bg-[#f2f1ee] hover:shadow-[var(--shadow-card)]"
                >
                  <div className="flex items-start justify-between gap-4 p-6 pb-4 sm:p-7 sm:pb-4">
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">{c.label[lang]}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {list.map((t) => t.title[lang].split(" — ")[0]).join(" · ")}
                      </p>
                    </div>
                    <IconTile>
                      <Icon className="h-4 w-4" />
                    </IconTile>
                  </div>
                  <div className="relative flex-1 overflow-hidden">
                    <div className="absolute inset-0 dot-grid opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
                    <div className="relative h-full transition duration-500 group-hover:-translate-y-1">
                      <Visual lang={lang} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-line/70 px-6 py-3.5 text-[13px] sm:px-7">
                    <span className="text-muted">
                      {list.length} {list.length === 1 ? (lang === "ar" ? "تكوين" : "training") : dict.trainingsPage.count}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-ink transition group-hover:text-brand">
                      {dict.common.viewDetails} <Arrow className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
