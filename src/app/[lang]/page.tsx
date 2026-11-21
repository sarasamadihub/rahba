import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Briefcase,
  Check,
  GraduationCap,
  HandCoins,
  ShoppingBag,
  Compass,
  HandHeart,
  HeartHandshake,
  Languages,
  PenLine,
  Rocket,
  Scissors,
  Shirt,
  Sparkles,
  Sprout,
  Sun,
  TrendingDown,
  Trophy,
  Users,
  UsersRound,
  X,
} from "lucide-react";
import { hasLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { categories, trainers, trainings } from "@/lib/trainings";
import { site, whatsappLink } from "@/lib/site";
import { photos } from "@/lib/photos";
import { ButtonLink, Container, Eyebrow, InstagramIcon, SectionHeading, Sprig, WhatsAppIcon } from "@/components/ui";
import { HeroVisual } from "@/components/HeroVisual";
import { TrainingCard } from "@/components/TrainingCard";
import { toneClasses } from "@/components/TrainingVisual";
import { Reveal } from "@/components/Reveal";
import { Faq } from "@/components/Faq";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const featured = trainings.filter((t) => t.featured).slice(0, 6);
  const arrow = <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />;

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden pb-16 pt-10 sm:pt-14">
        <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(60%_60%_at_80%_20%,#efe3d5_0%,transparent_70%)]" />
        <Sprig className="absolute -start-6 top-24 -z-10 hidden h-72 text-clay opacity-25 xl:block" />
        <Container className="grid items-center gap-14 lg:grid-cols-[1.08fr_1fr]">
          <div>
            <Eyebrow>{dict.hero.eyebrow}</Eyebrow>
            <h1 className="text-[2.9rem] leading-[1.02] text-ink sm:text-7xl">
              {dict.hero.title1}
              <br />
              {dict.hero.title2} <span className="accent text-clay">{dict.hero.accent}</span>
              <br />
              {dict.hero.title3}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{dict.hero.sub}</p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {dict.hero.bullets.map((b) => (
                <li key={b} className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/70 px-3.5 py-2 text-sm font-medium text-ink-soft">
                  <Check className="h-4 w-4 text-sage" strokeWidth={2.5} />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={`/${lang}/trainings`}>
                {dict.hero.cta} {arrow}
              </ButtonLink>
              <ButtonLink href={whatsappLink(dict.register.waIntro)} variant="secondary" external>
                <WhatsAppIcon className="h-5 w-5 text-whatsapp" /> {dict.hero.cta2}
              </ButtonLink>
            </div>
            <p className="mt-4 text-sm text-muted">{dict.hero.micro}</p>

            <dl className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-line border-t border-line pt-6 rtl:divide-x-reverse">
              {dict.stats.slice(0, 3).map((st) => (
                <div key={st.label} className="px-4 first:ps-0">
                  <dt className="sr-only">{st.label}</dt>
                  <dd className="font-display text-3xl text-ink sm:text-4xl" dir="ltr">{st.value}</dd>
                  <dd className="mt-1 text-xs leading-snug text-muted">{st.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <HeroVisual lang={lang} dict={dict} />
        </Container>
      </section>

      {/* PROGRAMS MARQUEE */}
      {/* dir=ltr keeps the loop geometry identical in Arabic; the Arabic words still render right-to-left */}
      <div dir="ltr" className="overflow-hidden border-y border-ink/10 bg-ink py-4 text-cream" aria-hidden>
        <div className="marquee flex w-max whitespace-nowrap">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center gap-10 pe-10">
              {trainings.map((t) => (
                <span key={t.slug} className="flex items-center gap-10 font-display text-xl text-cream/90">
                  {t.title[lang].split(" — ")[0]}
                  <Sprig className="h-6 rotate-90 text-rose-deep" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* PROBLEM → RAHBA'S ANSWER */}
      <section className="py-24">
        <Container>
          <div className="grid items-end gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            <div>
              <Eyebrow>{dict.problem.eyebrow}</Eyebrow>
              {/* Always exactly two lines: the font shrinks with the screen width on phones */}
              <h2 className="text-[min(1.9rem,6.6vw)] leading-[1.2] text-ink sm:text-5xl lg:text-[3.4rem]">
                <span className="block whitespace-nowrap">{dict.problem.title1}</span>
                <span className="accent block whitespace-nowrap text-clay">{dict.problem.title2}</span>
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-muted lg:pb-2">{dict.problem.sub}</p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {dict.problem.items.map((item, i) => {
              const Icon = [Compass, TrendingDown, HandHeart][i];
              return (
                <Reveal key={item.title} delay={i * 100} className="h-full">
                  <article className="flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-paper p-2 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                    <div className="flex-1 p-5 pb-6">
                      <div className="flex items-center justify-between">
                        <span className="grid h-12 w-12 place-items-center rounded-full bg-cream text-clay">
                          <Icon className="h-6 w-6" strokeWidth={1.6} />
                        </span>
                        <span className="font-display text-4xl leading-none text-clay/30" dir="ltr">0{i + 1}</span>
                      </div>
                      <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted [html[lang=ar]_&]:text-xs [html[lang=ar]_&]:tracking-normal">
                        {dict.problem.obstacleLabel}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl leading-snug">{item.title}</h3>
                      <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
                    </div>
                    <div className="rounded-[1.1rem] bg-rose p-5">
                      <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-clay [html[lang=ar]_&]:text-xs [html[lang=ar]_&]:tracking-normal">
                        <Check className="h-4 w-4" strokeWidth={2.5} /> {dict.problem.answerLabel}
                      </p>
                      <p className="mt-2 font-medium leading-relaxed text-ink">{item.answer}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* SOLUTION + PATHWAY */}
      <section id="about" className="relative isolate overflow-hidden bg-ink py-24 text-cream">
        <Sprig className="absolute -end-4 -top-6 -z-10 h-80 rotate-12 text-rose-deep opacity-20" />
        <Sprig flip className="absolute -bottom-16 start-10 -z-10 h-72 text-rose-deep opacity-10" />
        <Container>
          <div className="grid items-end gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            <div>
              <Eyebrow className="text-rose-deep">{dict.solution.eyebrow}</Eyebrow>
              {/* Exactly two lines on every screen */}
              <h2 className="text-[min(1.9rem,6.6vw)] leading-[1.2] sm:text-5xl lg:text-[3.4rem]">
                <span className="block whitespace-nowrap">{dict.solution.title}</span>
                <span className="accent block whitespace-nowrap text-rose-deep">{dict.solution.accent}</span>
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-cream/75 lg:pb-2">{dict.solution.text}</p>
          </div>

          <div className="mt-16 flex flex-wrap items-baseline justify-between gap-3 border-t border-white/10 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-deep [html[lang=ar]_&]:text-sm [html[lang=ar]_&]:tracking-normal">
              {dict.pathway.title}
            </p>
            <p className="text-sm text-cream/55">{dict.pathway.sub}</p>
          </div>

          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {dict.pathway.steps.map((step, i) => {
              const Icon = [GraduationCap, HandHeart, Shirt, Rocket, Trophy, Sun][i];
              return (
                <Reveal key={step.title} delay={(i % 3) * 90} className="h-full">
                  <li className="group relative flex h-full gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:border-rose-deep/50 hover:bg-white/[0.06]">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-rose-deep/15 text-rose-deep transition group-hover:bg-rose-deep group-hover:text-ink">
                      <Icon className="h-7 w-7" strokeWidth={1.5} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-cream/45" dir="ltr">
                        {String(i + 1).padStart(2, "0")} / 06
                      </p>
                      <h3 className="mt-1 font-display text-2xl text-cream">{step.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-cream/65">{step.text}</p>
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* GALLERY */}
      <section className="py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow={dict.gallery.eyebrow} title={dict.gallery.title} sub={dict.gallery.sub} />
            <ButtonLink href={site.instagram} variant="secondary" external className="mb-12">
              <InstagramIcon className="h-5 w-5 text-clay" /> {site.instagramHandle}
            </ButtonLink>
          </div>
          <div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4 md:gap-4">
            {(
              [
                [photos.patternClass, "col-span-2 row-span-2"],
                [photos.fabricMeasuring, "row-span-2"],
                [photos.workshopTalk, "row-span-2"],
                [photos.cuttingTable, "col-span-2"],
                [photos.teamMeeting, ""],
                [photos.fashionStudio, ""],
              ] as const
            ).map(([p, span], i) => (
              <Reveal key={p.src} delay={(i % 4) * 80} className={span}>
                <figure className="group relative h-full overflow-hidden rounded-3xl bg-line">
                  <Image
                    src={p.src}
                    alt={p.alt[lang]}
                    fill
                    sizes={span.includes("col-span-2") ? "(min-width: 768px) 600px, 100vw" : "(min-width: 768px) 300px, 50vw"}
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-4 pt-10 text-sm font-medium text-white opacity-0 transition group-hover:opacity-100">
                    {p.alt[lang]}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="bg-paper py-24">
        <Container>
          <SectionHeading eyebrow={dict.how.eyebrow} title={dict.how.title} center />
          <div className="grid gap-6 md:grid-cols-3">
            {dict.how.steps.map((step, i) => {
              const Icon = [Compass, PenLine, Shirt][i];
              return (
                <Reveal key={step.title} delay={i * 120}>
                  <div className="relative h-full rounded-[var(--radius-card)] bg-cream p-8 text-center">
                    <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full border border-clay/40 bg-paper text-clay">
                      <Icon className="h-7 w-7" strokeWidth={1.5} />
                      <span className="absolute -end-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-clay text-xs font-bold text-white" dir="ltr">
                        {i + 1}
                      </span>
                    </span>
                    <h3 className="mt-6 font-display text-2xl">{step.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{step.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CATEGORIES */}
      <section className="pt-24">
        <Container>
          <SectionHeading eyebrow={dict.categories.eyebrow} title={dict.categories.title} />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {categories.map((c) => {
              const tone = toneClasses[c.tone];
              const count = trainings.filter((t) => t.category === c.id).length;
              const Icon = { fashion: Scissors, beauty: Sparkles, languages: Languages, academic: BookOpen, development: Briefcase }[c.id];
              return (
                <Link
                  key={c.id}
                  href={`/${lang}/trainings?category=${c.id}`}
                  className="group flex flex-col rounded-[var(--radius-card)] border border-line bg-paper p-6 transition duration-300 hover:-translate-y-1 hover:border-clay/40 hover:shadow-lift"
                >
                  <span className={`grid h-12 w-12 place-items-center rounded-full ${tone.soft} ${tone.fg} transition group-hover:scale-110`}>
                    <Icon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <p className="mt-8 font-display text-xl leading-tight text-ink">{c.label[lang]}</p>
                  <span className="mt-3 flex items-center justify-between text-sm text-muted">
                    {count} {count === 1 ? (lang === "ar" ? "تكوين" : "training") : dict.trainingsPage.count}
                    <span className="text-clay transition group-hover:translate-x-1 rtl:group-hover:-translate-x-1">{arrow}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* FEATURED */}
      <section className="py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow={dict.featured.eyebrow} title={dict.featured.title} />
            <ButtonLink href={`/${lang}/trainings`} variant="secondary" className="mb-12">
              {dict.featured.cta} {arrow}
            </ButtonLink>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((t, i) => (
              <Reveal key={t.slug} delay={(i % 3) * 100}>
                <TrainingCard training={t} lang={lang} dict={dict} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ZIG-ZAG FEATURES */}
      <section className="bg-paper py-24">
        <Container className="space-y-24">
          {dict.features.map((f, i) => {
            const Icon = [Shirt, HeartHandshake, Rocket][i];
            const tone = toneClasses[["clay", "sage", "gold"][i]];
            const photo = [photos.cuttingTable, photos.patternClass, photos.teamMeeting][i];
            return (
              <Reveal key={f.title}>
                <div className="grid items-center gap-12 md:grid-cols-2">
                  <div className={i % 2 ? "md:order-2" : ""}>
                    <div className="relative">
                      <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-line">
                        <Image
                          src={photo.src}
                          alt={photo.alt[lang]}
                          fill
                          sizes="(min-width: 768px) 560px, 100vw"
                          className="object-cover"
                        />
                      </div>
                      <div className="absolute -bottom-6 end-4 w-[62%] max-w-[280px] rounded-3xl bg-paper p-5 shadow-lift sm:end-6">
                        <span className={`grid h-10 w-10 place-items-center rounded-2xl ${tone.soft} ${tone.fg}`}>
                          <Icon className="h-5 w-5" />
                        </span>
                        <ul className="mt-4 space-y-2.5">
                          {f.points.map((p) => (
                            <li key={p} className="flex items-center gap-2.5 text-sm font-semibold">
                              <Check className={`h-4 w-4 shrink-0 ${tone.fg}`} strokeWidth={3} /> {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div>
                    <Eyebrow>{f.eyebrow}</Eyebrow>
                    <h3 className="text-3xl font-bold tracking-tight">{f.title}</h3>
                    <p className="mt-5 text-lg text-muted">{f.text}</p>
                    <ButtonLink href={`/${lang}/register`} variant="ghost" className="mt-6 px-0">
                      {dict.common.registerNow} {arrow}
                    </ButtonLink>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </Container>
      </section>

      {/* RAHBA PRODUCTS + IMPACT CYCLE */}
      <section id="products" className="bg-rose py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <Eyebrow>{dict.products.eyebrow}</Eyebrow>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{dict.products.title}</h2>
              <p className="mt-5 text-lg text-muted">{dict.products.text}</p>
              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-clay [html[lang=ar]_&]:tracking-normal">
                {dict.products.representsTitle}
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {dict.products.represents.map((r) => (
                  <li key={r} className="flex items-center gap-3 rounded-2xl bg-paper px-4 py-3 font-medium">
                    <BadgeCheck className="h-5 w-5 shrink-0 text-clay" /> {r}
                  </li>
                ))}
              </ul>
              <ButtonLink href={whatsappLink(dict.products.waText)} external className="mt-8">
                <ShoppingBag className="h-5 w-5" /> {dict.products.cta}
              </ButtonLink>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-line shadow-lift">
                <Image
                  src={photos.fabricMeasuring.src}
                  alt={photos.fabricMeasuring.alt[lang]}
                  fill
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 start-6 flex items-center gap-3 rounded-2xl bg-paper px-4 py-3 shadow-lift">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-clay text-white"><HandCoins className="h-5 w-5" /></span>
                <p className="max-w-[200px] text-sm font-semibold leading-snug">{dict.products.cycle[4]} → {dict.products.cycle[5]}</p>
              </div>
            </div>
          </div>

          <div className="mt-20">
            <p className="mb-8 text-center text-sm font-semibold uppercase tracking-[0.2em] text-ink-soft [html[lang=ar]_&]:tracking-normal">
              {dict.products.cycleTitle}
            </p>
            <ol className="grid grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
              {dict.products.cycle.map((step, i) => {
                const Icon = [GraduationCap, UsersRound, Shirt, ShoppingBag, HandCoins, HeartHandshake][i];
                return (
                  <li key={step} className="relative flex flex-col items-center text-center">
                    <span className="grid h-16 w-16 place-items-center rounded-full border border-clay/40 bg-paper text-clay">
                      <Icon className="h-7 w-7" strokeWidth={1.5} />
                    </span>
                    {i < dict.products.cycle.length - 1 && (
                      <ArrowRight
                        className="absolute top-6 hidden h-4 w-4 text-clay/60 lg:block ltr:-right-2 rtl:-left-2 rtl:-scale-x-100"
                        aria-hidden
                      />
                    )}
                    <span className="mt-3 max-w-[140px] text-sm font-semibold text-ink">{step}</span>
                  </li>
                );
              })}
            </ol>
            <p className="mx-auto mt-12 max-w-2xl rounded-2xl bg-paper px-6 py-5 text-center text-ink-soft">
              {dict.products.closing}
            </p>
          </div>
        </Container>
      </section>

      {/* TRAINERS */}
      <section className="py-24">
        <Container>
          <SectionHeading eyebrow={dict.trainers.eyebrow} title={dict.trainers.title} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Object.values(trainers).map((tr, i) => (
              <Reveal key={tr.initials} delay={i * 100}>
                <article className="group h-full overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper">
                  <div className="relative aspect-[4/5] mx-5 mt-5 overflow-hidden rounded-3xl bg-rose">
                    <Image
                      src={tr.photo}
                      alt={tr.name[lang]}
                      fill
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
                      className="object-cover object-top transition duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="relative isolate p-6 pt-5">
                    <Sprig className="absolute -bottom-4 end-2 -z-10 h-28 text-clay opacity-15" />
                    <h3 className="font-display text-2xl leading-tight">{tr.name[lang]}</h3>
                    <p className="mt-1 text-sm font-semibold text-clay">{tr.role[lang]}</p>
                    <p className="mt-4 border-s-2 border-clay/30 ps-4 text-[15px] leading-relaxed text-muted">{tr.bio[lang]}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* COMPARE */}
      <section className="pb-24">
        <Container>
          <SectionHeading eyebrow={dict.compare.eyebrow} title={dict.compare.title} center />
          <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
            <div className="rounded-[var(--radius-card)] border-2 border-clay bg-paper p-8 shadow-lift">
              <h3 className="flex items-center gap-2 text-xl font-bold"><Sprout className="h-5 w-5 text-clay" /> {dict.compare.us}</h3>
              <ul className="mt-6 space-y-4">
                {dict.compare.usItems.map((x) => (
                  <li key={x} className="flex gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-sage" strokeWidth={2.5} /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[var(--radius-card)] border border-line bg-cream p-8">
              <h3 className="flex items-center gap-2 text-xl font-bold text-muted"><Users className="h-5 w-5" /> {dict.compare.them}</h3>
              <ul className="mt-6 space-y-4 text-muted">
                {dict.compare.themItems.map((x) => (
                  <li key={x} className="flex gap-3">
                    <X className="mt-0.5 h-5 w-5 shrink-0 text-rose-deep" /> {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* PRICING */}
      <section className="bg-paper py-24">
        <Container>
          <SectionHeading eyebrow={dict.pricing.eyebrow} title={dict.pricing.title} sub={dict.pricing.sub} center />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {dict.pricing.items.map((p, i) => (
              <div
                key={p.name}
                className={`relative rounded-[var(--radius-card)] border p-7 ${i === 0 ? "border-ink bg-ink text-cream" : "border-line bg-cream"}`}
              >
                {i === 0 && (
                  <span className="absolute -top-3 start-6 rounded-full bg-clay px-3 py-1 text-xs font-semibold text-white">
                    {dict.pricing.popular}
                  </span>
                )}
                <h3 className="font-bold">{p.name}</h3>
                <p className={`mt-6 text-sm ${i === 0 ? "text-cream/60" : "text-muted"}`}>{dict.common.from}</p>
                <p className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-5xl font-extrabold tracking-tight">{p.price}</span>
                  <span className={`text-sm ${i === 0 ? "text-cream/60" : "text-muted"}`}>{dict.common.perMonth}</span>
                </p>
                <p className={`mt-4 text-sm ${i === 0 ? "text-cream/70" : "text-muted"}`}>{p.note}</p>
                <ButtonLink
                  href={`/${lang}/register`}
                  variant={i === 0 ? "primary" : "secondary"}
                  className="mt-7 w-full"
                >
                  {dict.common.registerNow}
                </ButtonLink>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow={dict.faq.eyebrow} title={dict.faq.title} />
          <Faq items={dict.faq.items} />
        </Container>
      </section>

      {/* CLOSING CTA */}
      <section className="pb-24">
        <Container>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-clay px-6 py-16 text-center text-white sm:px-16">
            <Sprig className="absolute -bottom-8 start-6 -z-10 h-56 text-white opacity-20" />
            <Sprig flip className="absolute -top-8 end-6 -z-10 h-56 rotate-180 text-white opacity-20" />
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">{dict.cta.title}</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">{dict.cta.text}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <ButtonLink href={`/${lang}/register`} variant="secondary" className="border-transparent">
                {dict.cta.button} {arrow}
              </ButtonLink>
              <ButtonLink href={whatsappLink(dict.register.waIntro)} variant="whatsapp" external>
                <WhatsAppIcon /> {dict.cta.button2}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
