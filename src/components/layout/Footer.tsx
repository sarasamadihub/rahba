import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { site, whatsappLink } from "@/lib/site";
import { Container, InstagramIcon, WhatsAppIcon } from "@/components/ui";

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const year = 2026;
  const nav = [
    { href: `/${lang}`, label: dict.nav.home },
    { href: `/${lang}/trainings`, label: dict.nav.trainings },
    { href: `/${lang}#pathway`, label: dict.nav.pathway },
    { href: `/${lang}#about`, label: dict.nav.about },
    { href: `/${lang}/register`, label: dict.nav.register },
    { href: `/${lang}/contact`, label: dict.nav.contact },
  ];
  return (
    <footer className="border-t border-line bg-canvas">
      <Container className="grid grid-flow-row-dense grid-cols-2 gap-x-6 gap-y-10 py-14 md:gap-12 lg:grid-cols-[1.4fr_1fr_1.4fr_1fr] lg:py-20">
        <div className="col-span-2 md:col-span-1">
          <Image
            src="/brand/rahba-logo.png"
            alt={lang === "ar" ? "شعار رحبة" : "Rahba logo"}
            width={261}
            height={454}
            className="h-20 w-auto"
          />
          <p className="mt-5 max-w-xs text-[15px] text-ink-soft">{dict.footer.tagline}</p>
          <p className="mt-2 text-xs text-muted">
            {lang === "ar" ? "تكوين · عمل · مواكبة · تمكين" : "Train · Work · Support · Empower"}
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-ink">{dict.footer.explore}</h2>
          <ul className="mt-4 space-y-1 text-[15px]">
            {nav.map((l) => (
              <li key={l.href}>
                <Link className="inline-block py-1.5 text-muted transition hover:text-ink" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 md:col-span-1">
          <h2 className="text-sm font-semibold text-ink">{dict.footer.contact}</h2>
          <ul className="mt-5 space-y-4 text-[15px] text-muted">
            <li className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-brand" />
              {site.address[lang]}
            </li>
            <li className="flex gap-3">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-brand" />
              <a dir="ltr" href={`tel:${site.phoneTel}`} className="inline-block py-1 hover:text-ink">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-brand" />
              <a href={`mailto:${site.email}`} className="inline-block py-1 [overflow-wrap:anywhere] hover:text-ink">
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-ink">{dict.footer.follow}</h2>
          <div className="mt-5 flex gap-2">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white text-ink transition hover:border-ink/20"
            >
              <InstagramIcon />
            </a>
            <a
              href={whatsappLink(dict.register.waIntro)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white text-whatsapp transition hover:border-ink/20"
            >
              <WhatsAppIcon />
            </a>
          </div>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block py-1.5 text-sm text-muted hover:text-ink" dir="ltr">
            {site.instagramHandle}
          </a>
        </div>
      </Container>
      <div className="border-t border-line">
        <Container className="flex flex-col justify-between gap-2 pb-24 pt-6 text-[13px] text-muted sm:flex-row sm:pb-6 sm:pe-24">
          <p>
            © {year} Rahba Center · {dict.footer.rights}
          </p>
          <p>{lang === "ar" ? "طنجة، المغرب" : "Tangier, Morocco"}</p>
        </Container>
      </div>
    </footer>
  );
}
