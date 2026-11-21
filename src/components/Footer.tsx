import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { site, whatsappLink } from "@/lib/site";
import { Container, InstagramIcon, Sprig, WhatsAppIcon } from "./ui";

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const year = 2026;
  return (
    <footer className="relative isolate overflow-hidden bg-ink text-cream">
      <Sprig className="absolute -bottom-6 end-6 -z-10 h-64 text-rose-deep opacity-20" />
      <Sprig flip className="absolute -top-10 start-[38%] -z-10 hidden h-48 rotate-180 text-rose-deep opacity-10 md:block" />
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1.3fr_1fr]">
        <div>
          <Image
            src="/brand/rahba-logo.png"
            alt={lang === "ar" ? "رحبة" : "Rahba"}
            width={261}
            height={454}
            className="h-24 w-auto rounded-2xl bg-cream p-3"
          />
          <p className="mt-5 max-w-xs text-cream/70">{dict.footer.tagline}</p>
          <p className="mt-2 max-w-xs text-xs uppercase tracking-[0.18em] text-rose-deep">
            {lang === "ar" ? "تكوين · عمل · مواكبة · تمكين" : "Train · Work · Support · Empower"}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-cream/50">{dict.footer.explore}</h3>
          <ul className="mt-4 space-y-3">
            <li><Link className="hover:text-white text-cream/80" href={`/${lang}/trainings`}>{dict.nav.trainings}</Link></li>
            <li><Link className="hover:text-white text-cream/80" href={`/${lang}#about`}>{dict.nav.about}</Link></li>
            <li><Link className="hover:text-white text-cream/80" href={`/${lang}/register`}>{dict.nav.register}</Link></li>
            <li><Link className="hover:text-white text-cream/80" href={`/${lang}/contact`}>{dict.nav.contact}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-cream/50">{dict.footer.contact}</h3>
          <ul className="mt-4 space-y-3 text-cream/80">
            <li className="flex gap-3"><MapPin className="mt-1 h-4 w-4 shrink-0 text-rose-deep" />{site.address[lang]}</li>
            <li className="flex gap-3"><Phone className="mt-1 h-4 w-4 shrink-0 text-rose-deep" /><a dir="ltr" href={`tel:${site.phoneTel}`} className="hover:text-white">{site.phoneDisplay}</a></li>
            <li className="flex gap-3"><Mail className="mt-1 h-4 w-4 shrink-0 text-rose-deep" /><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-cream/50">{dict.footer.follow}</h3>
          <div className="mt-4 flex gap-3">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"><InstagramIcon /></a>
            <a href={whatsappLink(dict.register.waIntro)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"><WhatsAppIcon /></a>
          </div>
          <p className="mt-4 text-sm text-cream/60" dir="ltr">{site.instagramHandle}</p>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col justify-between gap-2 py-6 text-sm text-cream/50 sm:flex-row">
          <p>© {year} Rahba Center · {dict.footer.rights}</p>
          <p>{lang === "ar" ? "طنجة، المغرب" : "Tangier, Morocco"}</p>
        </Container>
      </div>
    </footer>
  );
}
