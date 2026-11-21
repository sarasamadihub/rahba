import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock, MessageCircle, ShieldCheck } from "lucide-react";
import { hasLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { categories, trainings } from "@/lib/trainings";
import { site } from "@/lib/site";
import { Container, Eyebrow } from "@/components/ui";
import { RegisterForm } from "@/components/RegisterForm";

export async function generateMetadata({ params }: PageProps<"/[lang]/register">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: dict.register.title,
    description: dict.register.sub,
    alternates: { languages: { en: "/en/register", ar: "/ar/register" } },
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
    { icon: MessageCircle, text: lang === "ar" ? `أو اتصلي: ${site.phoneDisplay}` : `Or call: ${site.phoneDisplay}` },
  ];

  return (
    <section className="pb-24 pt-12">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:pt-6">
          <Eyebrow>{dict.nav.register}</Eyebrow>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{dict.register.title}</h1>
          <p className="mt-5 text-lg text-muted">{dict.register.sub}</p>
          <ul className="mt-10 space-y-4">
            {reassurance.map((r) => (
              <li key={r.text} className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-paper text-clay shadow-soft">
                  <r.icon className="h-5 w-5" />
                </span>
                <span className="font-medium">{r.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <RegisterForm lang={lang} copy={dict.register} options={options} />
      </Container>
    </section>
  );
}
