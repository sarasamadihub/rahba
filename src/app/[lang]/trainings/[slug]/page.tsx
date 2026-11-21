import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Award, CalendarClock, Check, ChevronRight, Clock, Hammer, Signal, Users, Wallet } from "lucide-react";
import { hasLocale, locales } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { categories, getTraining, trainers, trainings } from "@/lib/trainings";
import { whatsappLink } from "@/lib/site";
import { ButtonLink, Container, WhatsAppIcon } from "@/components/ui";
import { TrainingVisual } from "@/components/TrainingVisual";
import { Price, TrainingCard } from "@/components/TrainingCard";

// Every training page is fully prerendered from generateStaticParams, so the
// generic (unknown-slug) shell is allowed to block instead of streaming.
export const instant = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => trainings.map((t) => ({ lang, slug: t.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/trainings/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const t = getTraining(slug);
  if (!hasLocale(lang) || !t) return {};
  return {
    title: t.title[lang],
    description: t.short[lang],
    alternates: { languages: { en: `/en/trainings/${slug}`, ar: `/ar/trainings/${slug}` } },
  };
}

export default async function TrainingDetail({ params }: PageProps<"/[lang]/trainings/[slug]">) {
  const { lang, slug } = await params;
  const t = getTraining(slug);
  if (!hasLocale(lang) || !t) notFound();
  const dict = getDictionary(lang);
  const category = categories.find((c) => c.id === t.category)!;
  const team = (t.trainers ?? []).map((id) => trainers[id]);
  const related = trainings.filter((x) => x.slug !== t.slug && x.category === t.category).concat(
    trainings.filter((x) => x.slug !== t.slug && x.category !== t.category),
  ).slice(0, 3);

  const facts = [
    { icon: Clock, label: dict.common.duration, value: t.duration[lang] },
    { icon: CalendarClock, label: dict.common.schedule, value: t.schedule[lang] },
    { icon: Signal, label: dict.common.level, value: t.level[lang] },
    { icon: Users, label: dict.common.limited, value: lang === "ar" ? "مجموعات صغيرة" : "Small groups" },
  ];

  const waText = `${dict.register.waIntro}\n${t.title[lang]}`;

  return (
    <>
      <section className="pb-16 pt-8">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1.5 text-sm text-muted">
            <Link href={`/${lang}`} className="hover:text-ink">{dict.common.home}</Link>
            <ChevronRight className="h-4 w-4 rtl:-scale-x-100" />
            <Link href={`/${lang}/trainings`} className="hover:text-ink">{dict.nav.trainings}</Link>
            <ChevronRight className="h-4 w-4 rtl:-scale-x-100" />
            <span className="truncate text-ink">{t.title[lang]}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
            {/* MAIN */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-clay">{category.label[lang]}</p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{t.title[lang]}</h1>
              <p className="mt-5 max-w-2xl text-lg text-muted">{t.short[lang]}</p>

              <TrainingVisual training={t} lang={lang} large priority sizes="(min-width: 1024px) 760px, 100vw" className="mt-8 aspect-[16/8] rounded-[2rem]" />

              <dl className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
                {facts.map((f) => (
                  <div key={f.label} className="rounded-2xl border border-line bg-paper p-4">
                    <f.icon className="h-5 w-5 text-clay" />
                    <dt className="mt-3 text-xs text-muted">{f.label}</dt>
                    <dd className="mt-0.5 text-sm font-semibold">{f.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-12 space-y-12">
                <p className="text-lg leading-relaxed text-ink-soft">{t.description[lang]}</p>

                <div>
                  <h2 className="text-2xl font-bold">{dict.detail.learn}</h2>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {t.learn.map((x) => (
                      <li key={x.en} className="flex gap-3 rounded-2xl bg-paper p-4">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sage-soft text-sage">
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </span>
                        {x[lang]}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold">{dict.detail.program}</h2>
                  <ol className="mt-6 space-y-3">
                    {t.modules.map((m, i) => (
                      <li key={m.title.en} className="flex gap-5 rounded-2xl border border-line bg-paper p-5">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cream font-bold text-clay" dir="ltr">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h3 className="font-bold">{m.title[lang]}</h3>
                          <p className="text-muted">{m.text[lang]}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h2 className="text-2xl font-bold">{dict.detail.forWho}</h2>
                  <ul className="mt-6 space-y-3">
                    {t.forWho.map((x) => (
                      <li key={x.en} className="flex items-center gap-3">
                        <span className="h-2 w-2 rounded-full bg-clay" /> {x[lang]}
                      </li>
                    ))}
                  </ul>
                </div>

                {team.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold">
                      {team.length > 1 ? (lang === "ar" ? "مكوّناتك" : "Your trainers") : dict.detail.trainer}
                    </h2>
                    <div className="mt-6 space-y-4">
                      {team.map((tr) => (
                        <div key={tr.initials} className="flex items-center gap-5 rounded-[var(--radius-card)] border border-line bg-paper p-5">
                          <Image
                            src={tr.photo}
                            alt={tr.name[lang]}
                            width={96}
                            height={120}
                            className="h-24 w-20 shrink-0 rounded-2xl object-cover object-top"
                          />
                          <div>
                            <h3 className="font-display text-xl">{tr.name[lang]}</h3>
                            <p className="text-sm font-semibold text-clay">{tr.role[lang]}</p>
                            <p className="mt-2 text-muted">{tr.bio[lang]}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* SIDEBAR */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-[var(--radius-card)] border border-line bg-paper p-7 shadow-lift">
                <p className="text-sm font-semibold text-sage">{dict.detail.sideTitle}</p>
                <Price training={t} dict={dict} className="mt-3 block text-2xl [&_strong]:text-4xl [&_strong]:font-extrabold" />
                <ul className="mt-6 space-y-3 text-sm">
                  <li className="flex items-center gap-3"><Hammer className="h-4 w-4 text-clay" />{dict.detail.practice}</li>
                  <li className="flex items-center gap-3"><Wallet className="h-4 w-4 text-clay" />{dict.detail.payment}</li>
                  <li className="flex items-center gap-3"><Award className="h-4 w-4 text-clay" />{dict.detail.certificate}</li>
                  <li className="flex items-center gap-3"><Users className="h-4 w-4 text-clay" />{dict.common.limited}</li>
                </ul>
                <ButtonLink href={`/${lang}/register?training=${t.slug}`} className="mt-7 w-full">
                  {dict.common.registerNow}
                </ButtonLink>
                <ButtonLink href={whatsappLink(waText)} variant="secondary" external className="mt-3 w-full">
                  <WhatsAppIcon className="h-5 w-5 text-whatsapp" /> {dict.common.whatsapp}
                </ButtonLink>
                <p className="mt-4 text-center text-xs text-muted">{dict.detail.sideNote}</p>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-20">
        <Container>
          <h2 className="mb-10 text-3xl font-bold tracking-tight">{dict.detail.related}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <TrainingCard key={r.slug} training={r} lang={lang} dict={dict} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
