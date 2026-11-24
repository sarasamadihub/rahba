import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock, Phone, ShieldCheck } from "lucide-react";
import { hasLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { categories, trainings } from "@/lib/trainings";
import { site, whatsappLink } from "@/lib/site";
import { Badge, Button, Container, WhatsAppIcon } from "@/components/ui";
import { AmbientGradient } from "@/components/visuals/AmbientGradient";
import { RegisterForm } from "@/components/forms/RegisterForm";

export async function generateMetadata({ params }: PageProps<"/[lang]/register">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: dict.register.title,
    description: dict.register.sub,
    alternates: { canonical: `/${lang}/register`, languages: { en: "/en/register", ar: "/ar/register" } },
  };
}

export default async function RegisterPage({ params }: PageProps<"/[lang]/register">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const options = trainings.map((t) => ({
    slug: t.slug,
    label: t.title[lang],
    group: categories.find((c) => c.id === t.category)!.label[lang],
  }));

  const reassurance = [
    { icon: Clock, text: lang === "ar" ? "نتصل بك خلال 24 ساعة" : "We call you back within 24h" },
    { icon: ShieldCheck, text: lang === "ar" ? "لا أداء عند التسجيل" : "No payment to register" },
    { icon: Phone, text: lang === "ar" ? `أو اتصلي: ${site.phoneDisplay}` : `Or call: ${site.phoneDisplay}` },
  ];

  return (
    <section className="relative isolate overflow-hidden pb-24 pt-32 sm:pt-40">
      <AmbientGradient intensity={0.65} className="h-[560px]" />
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Badge className="mb-5">{dict.nav.register}</Badge>
          <h1 className="text-[2.1rem] font-semibold leading-[1.15] text-ink sm:text-5xl">{dict.register.title}</h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-[17px]">{dict.register.sub}</p>
          <ul className="mt-10 space-y-3">
            {reassurance.map((r) => (
              <li key={r.text} className="flex items-center gap-4 rounded-2xl bg-surface p-3 pe-5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-brand shadow-sm">
                  <r.icon className="h-[18px] w-[18px]" />
                </span>
                <span className="text-[15px] font-medium text-ink">{r.text}</span>
              </li>
            ))}
          </ul>
          <Button href={whatsappLink(dict.register.waIntro)} variant="secondary" external className="mt-8">
            <WhatsAppIcon className="h-[18px] w-[18px] text-whatsapp" /> {dict.hero.cta2}
          </Button>
        </div>
        <RegisterForm lang={lang} copy={dict.register} options={options} />
      </Container>
    </section>
  );
}
