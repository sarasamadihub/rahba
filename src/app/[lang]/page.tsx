import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { whatsappLink } from "@/lib/site";
import { Button, Container, SectionHeader, WhatsAppIcon } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { Hero } from "@/components/sections/Hero";
import { TrainingBentoGrid } from "@/components/sections/TrainingBentoGrid";
import { ProblemSolution } from "@/components/sections/ProblemSolution";
import { Journey } from "@/components/sections/Journey";
import { Gallery } from "@/components/sections/Gallery";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FeaturedTrainings } from "@/components/sections/FeaturedTrainings";
import { EditorialBlocks } from "@/components/sections/EditorialBlocks";
import { SocialImpact } from "@/components/sections/SocialImpact";
import { Trainers } from "@/components/sections/Trainers";
import { Comparison } from "@/components/sections/Comparison";
import { Pricing } from "@/components/sections/Pricing";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FinalCta } from "@/components/sections/FinalCta";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { alternates: { canonical: `/${lang}`, languages: { en: "/en", ar: "/ar", "x-default": "/ar" } } };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dict.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <Hero lang={lang} dict={dict} />
      <TrainingBentoGrid lang={lang} dict={dict} />
      <ProblemSolution dict={dict} />
      <Journey dict={dict} />
      <Gallery lang={lang} dict={dict} />
      <HowItWorks lang={lang} dict={dict} />
      <FeaturedTrainings lang={lang} dict={dict} />
      <EditorialBlocks lang={lang} dict={dict} />
      <SocialImpact lang={lang} dict={dict} />
      <Trainers lang={lang} dict={dict} />
      <Comparison dict={dict} />
      <Pricing lang={lang} dict={dict} />

      <section id="faq" className="bg-canvas py-20 sm:py-28 lg:py-32">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeader align="start" badge={dict.faq.eyebrow} title={dict.faq.title} />
            <Button href={whatsappLink(dict.register.waIntro)} variant="secondary" external className="mt-8">
              <WhatsAppIcon className="h-[18px] w-[18px] text-whatsapp" /> {dict.common.whatsapp}
            </Button>
          </Reveal>
          <Reveal delay={0.1}>
            <FaqAccordion items={dict.faq.items} />
          </Reveal>
        </Container>
      </section>

      <div className="pt-20 sm:pt-28">
        <FinalCta lang={lang} dict={dict} />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
