import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Award, CalendarClock, Check, ChevronRight, Clock, Hammer, Signal, Users, Wallet } from "lucide-react";
import { hasLocale, locales } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { categories, getTraining, trainers, trainings } from "@/lib/trainings";
import { site, whatsappLink } from "@/lib/site";
import { photos } from "@/lib/photos";
import { Badge, Button, Container, WhatsAppIcon } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { AmbientGradient } from "@/components/visuals/AmbientGradient";
import { TrainingVisual } from "@/components/catalog/TrainingVisual";
import { Price, TrainingCard } from "@/components/catalog/TrainingCard";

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
    alternates: {
      canonical: `/${lang}/trainings/${slug}`,
      languages: { en: `/en/trainings/${slug}`, ar: `/ar/trainings/${slug}` },
    },
    openGraph: t.photo ? { images: [{ url: photos[t.photo].src }] } : undefined,
  };
}

export default async function TrainingDetail({ params }: PageProps<"/[lang]/trainings/[slug]">) {
  const { lang, slug } = await params;
  const t = getTraining(slug);
  if (!hasLocale(lang) || !t) notFound();
  const dict = getDictionary(lang);
  const category = categories.find((c) => c.id === t.category)!;
  const team = (t.trainers ?? []).map((id) => trainers[id]);
  const related = trainings
    .filter((x) => x.slug !== t.slug && x.category === t.category)
    .concat(trainings.filter((x) => x.slug !== t.slug && x.category !== t.category))
    .slice(0, 3);

  const facts = [
    { icon: Clock, label: dict.common.duration, value: t.duration[lang] },
    { icon: CalendarClock, label: dict.common.schedule, value: t.schedule[lang] },
    { icon: Signal, label: dict.common.level, value: t.level[lang] },
    { icon: Users, label: dict.common.limited, value: lang === "ar" ? "مجموعات صغيرة" : "Small groups" },
  ];
  const waText = `${dict.register.waIntro}\n${t.title[lang]}`;

  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: t.title[lang],
    description: t.description[lang],
    inLanguage: lang,
    url: `${site.url}/${lang}/trainings/${t.slug}`,
    provider: { "@type": "EducationalOrganization", name: "Rahba Center", url: site.url },
    ...(t.priceFrom != null && {
      offers: {
        "@type": "Offer",
        price: t.priceFrom,
        priceCurrency: "MAD",
        ...((t.priceUnit ?? "month") === "month" && { category: lang === "ar" ? "شهري" : "Monthly" }),
      },
    }),
  };

  return (
    <>
      <section className="relative isolate overflow-hidden pb-16 pt-28 sm:pt-32">
        <AmbientGradient intensity={0.55} className="h-[480px]" />
        <Container>
          <nav aria-label={lang === "ar" ? "مسار التنقل" : "Breadcrumb"} className="mb-8 flex items-center gap-1.5 text-[13px] text-muted">
            <Link href={`/${lang}`} className="hover:text-ink">
              {dict.common.home}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
            <Link href={`/${lang}/trainings`} className="hover:text-ink">
              {dict.nav.trainings}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
            <span className="truncate text-ink" aria-current="page">
              {t.title[lang]}
            </span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14">
            <div className="min-w-0">
              <Badge>{category.label[lang]}</Badge>
              <h1 className="mt-5 text-[2.1rem] font-semibold leading-[1.15] text-ink sm:text-5xl">{t.title[lang]}</h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{t.short[lang]}</p>

              <TrainingVisual
                training={t}
                lang={lang}
                priority
                sizes="(min-width: 1024px) 760px, 100vw"
                className="mt-9 aspect-[16/9] rounded-[1.75rem]"
              />

              <dl className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
                {facts.map((f) => (
                  <div key={f.label} className="rounded-2xl bg-surface p-4">
                    <f.icon className="h-[18px] w-[18px] text-brand" />
                    <dt className="mt-3 text-[12px] text-muted">{f.label}</dt>
                    <dd className="mt-0.5 text-[14px] font-semibold text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-14 space-y-14">
                <Reveal>
                  <p className="text-lg leading-relaxed text-ink-soft">{t.description[lang]}</p>
                </Reveal>

                <Reveal>
                  <h2 className="text-2xl font-semibold text-ink">{dict.detail.learn}</h2>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {t.learn.map((x) => (
                      <li key={x.en} className="flex gap-3 rounded-2xl border border-line p-4 text-[15px]">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {x[lang]}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal>
                  <h2 className="text-2xl font-semibold text-ink">{dict.detail.program}</h2>
                  <ol className="relative mt-6 space-y-3 ps-5">
                    <span className="absolute bottom-6 start-0 top-6 w-px bg-line" aria-hidden />
                    {t.modules.map((m, i) => (
                      <li key={m.title.en} className="relative flex gap-4 rounded-2xl bg-surface p-5">
                        <span className="absolute -start-[25px] top-7 h-2.5 w-2.5 rounded-full bg-brand ring-4 ring-white" aria-hidden />
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-sm font-semibold text-brand" dir="ltr">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h3 className="font-semibold text-ink">{m.title[lang]}</h3>
                          <p className="mt-0.5 text-[15px] text-muted">{m.text[lang]}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </Reveal>

                <Reveal>
                  <h2 className="text-2xl font-semibold text-ink">{dict.detail.forWho}</h2>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {t.forWho.map((x) => (
                      <li key={x.en} className="rounded-full border border-line bg-white px-4 py-2 text-[14.5px] text-ink-soft">
                        {x[lang]}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                {team.length > 0 && (
                  <Reveal>
                    <h2 className="text-2xl font-semibold text-ink">
                      {team.length > 1 ? (lang === "ar" ? "مكوّناتك" : "Your trainers") : dict.detail.trainer}
                    </h2>
                    <div className="mt-6 space-y-3">
                      {team.map((tr) => (
                        <div key={tr.initials} className="flex items-center gap-5 rounded-[var(--radius-card)] bg-surface p-3 pe-5">
                          <Image src={tr.photo} alt={tr.name[lang]} width={96} height={120} className="h-28 w-24 shrink-0 rounded-2xl object-cover object-top" />
                          <div>
                            <h3 className="text-lg font-semibold text-ink">{tr.name[lang]}</h3>
                            <p className="text-[13px] font-medium text-brand">{tr.role[lang]}</p>
                            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{tr.bio[lang]}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Reveal>
                )}
              </div>
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-line bg-white p-7 shadow-[var(--shadow-float)]">
                <div className="absolute -end-16 -top-16 h-40 w-40 rounded-full bg-brand-glow/35 blur-3xl" aria-hidden />
                <p className="relative text-[13px] font-medium text-brand">{dict.detail.sideTitle}</p>
                <Price training={t} dict={dict} big className="relative mt-3 block text-[15px]" />
                {t.offers && t.offers.length > 0 && (
                  <div className="relative mt-6 border-t border-line pt-6">
                    <h2 className="text-[13px] font-medium text-brand">{dict.detail.offersTitle}</h2>
                    <ul className="mt-3 space-y-2.5">
                      {t.offers.map((o) => (
                        <li key={o.name.en} className="rounded-2xl bg-surface p-3.5">
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="text-[14px] font-medium text-ink">{o.name[lang]}</span>
                            <span className="shrink-0 text-[14px] font-semibold text-ink">{o.price[lang]}</span>
                          </div>
                          {o.note && <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{o.note[lang]}</p>}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <ul className="relative mt-6 space-y-3 border-t border-line pt-6 text-[14px] text-ink-soft">
                  <li className="flex items-center gap-3"><Hammer className="h-4 w-4 text-brand" />{dict.detail.practice}</li>
                  <li className="flex items-center gap-3"><Wallet className="h-4 w-4 text-brand" />{dict.detail.payment}</li>
                  <li className="flex items-center gap-3"><Award className="h-4 w-4 text-brand" />{dict.detail.certificate}</li>
                  <li className="flex items-center gap-3"><Users className="h-4 w-4 text-brand" />{dict.common.limited}</li>
                </ul>
                <Button href={`/${lang}/register?training=${t.slug}`} size="lg" arrow className="relative mt-7 w-full">
                  {dict.common.registerNow}
                </Button>
                <Button href={whatsappLink(waText)} variant="secondary" size="lg" external className="relative mt-2.5 w-full">
                  <WhatsAppIcon className="h-[18px] w-[18px] text-whatsapp" /> {dict.common.whatsapp}
                </Button>
                <p className="relative mt-4 text-center text-[12px] text-muted">{dict.detail.sideNote}</p>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-canvas py-20 sm:py-24">
        <Container>
          <h2 className="mb-10 text-3xl font-semibold text-ink">{dict.detail.related}</h2>
          <div className="swipe-row sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 sm:[&>*]:min-w-0">
            {related.map((r) => (
              <TrainingCard key={r.slug} training={r} lang={lang} dict={dict} />
            ))}
          </div>
        </Container>
      </section>
      {/* phones & tablets: register bar always in reach (leaves room for the WhatsApp button) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/90 px-4 py-3 pe-[88px] backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-3">
          <Price training={t} dict={dict} className="min-w-0 flex-1 text-[12.5px] leading-tight [&_strong]:text-[15px]" />
          <Button href={`/${lang}/register?training=${t.slug}`} arrow className="shrink-0">
            {dict.common.registerNow}
          </Button>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
