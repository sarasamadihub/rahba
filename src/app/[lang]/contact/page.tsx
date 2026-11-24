import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { hasLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { site, whatsappLink } from "@/lib/site";
import { Button, Container, InstagramIcon, WhatsAppIcon } from "@/components/ui";
import { PageHero } from "@/components/layout/PageHero";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: dict.nav.contact,
    description: dict.contactPage.sub,
    alternates: { canonical: `/${lang}/contact`, languages: { en: "/en/contact", ar: "/ar/contact" } },
  };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const c = dict.contactPage;

  const rows = [
    { icon: MapPin, label: c.address, value: site.address[lang] },
    { icon: Phone, label: c.phone, value: site.phoneDisplay, href: `tel:${site.phoneTel}`, ltr: true },
    { icon: Mail, label: c.email, value: site.email, href: `mailto:${site.email}` },
    { icon: Clock, label: c.hours, value: c.hoursValue },
  ];

  return (
    <>
      <PageHero badge={dict.nav.contact} title={c.title} sub={c.sub} />
      <section className="pb-24">
        <Container className="grid gap-5 lg:grid-cols-[1fr_1.15fr]">
          <div className="min-w-0 space-y-3">
            {rows.map((r) => (
              <div key={r.label} className="flex gap-4 rounded-[var(--radius-card)] bg-surface p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-brand shadow-sm">
                  <r.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] text-muted">{r.label}</p>
                  {r.href ? (
                    <a href={r.href} dir={r.ltr ? "ltr" : undefined} className="text-[16px] font-semibold text-ink [overflow-wrap:anywhere] hover:text-brand sm:text-[17px]">
                      {r.value}
                    </a>
                  ) : (
                    <p className="text-[16px] font-semibold text-ink sm:text-[17px]">{r.value}</p>
                  )}
                </div>
              </div>
            ))}
            <div className="flex flex-wrap gap-3 pt-3">
              <Button href={whatsappLink(dict.register.waIntro)} variant="whatsapp" size="lg" external>
                <WhatsAppIcon /> WhatsApp
              </Button>
              <Button href={site.instagram} variant="secondary" size="lg" external>
                <InstagramIcon className="h-[18px] w-[18px] text-brand" /> <span dir="ltr">{site.instagramHandle}</span>
              </Button>
              <Button href={`/${lang}/register`} size="lg" arrow>
                {dict.nav.register}
              </Button>
            </div>
          </div>
          <div className="min-h-[420px] overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface">
            <iframe
              title={c.address}
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              className="h-full min-h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
