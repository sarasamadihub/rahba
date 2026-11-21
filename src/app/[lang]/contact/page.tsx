import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { hasLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { site, whatsappLink } from "@/lib/site";
import { ButtonLink, Container, Eyebrow, InstagramIcon, WhatsAppIcon } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: dict.nav.contact,
    description: dict.contactPage.sub,
    alternates: { languages: { en: "/en/contact", ar: "/ar/contact" } },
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
    <section className="pb-24 pt-12">
      <Container>
        <div className="mb-12 max-w-2xl">
          <Eyebrow>{dict.nav.contact}</Eyebrow>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{c.title}</h1>
          <p className="mt-4 text-lg text-muted">{c.sub}</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            {rows.map((r) => (
              <div key={r.label} className="flex gap-4 rounded-[var(--radius-card)] border border-line bg-paper p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-rose text-clay">
                  <r.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm text-muted">{r.label}</p>
                  {r.href ? (
                    <a href={r.href} dir={r.ltr ? "ltr" : undefined} className="text-lg font-semibold hover:text-clay">{r.value}</a>
                  ) : (
                    <p className="text-lg font-semibold">{r.value}</p>
                  )}
                </div>
              </div>
            ))}
            <div className="flex flex-wrap gap-3 pt-2">
              <ButtonLink href={whatsappLink(dict.register.waIntro)} variant="whatsapp" external>
                <WhatsAppIcon /> WhatsApp
              </ButtonLink>
              <ButtonLink href={site.instagram} variant="secondary" external>
                <InstagramIcon /> {site.instagramHandle}
              </ButtonLink>
            </div>
          </div>
          <div className="min-h-[420px] overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper">
            <iframe
              title={c.address}
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              className="h-full min-h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
