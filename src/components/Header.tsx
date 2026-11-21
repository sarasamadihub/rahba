"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Globe, Menu, X } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { Container, LogoMark } from "./ui";

type Nav = {
  trainings: string;
  about: string;
  how: string;
  faq: string;
  contact: string;
  register: string;
  menu: string;
  switchTo: string;
};

export function Header({ lang, nav }: { lang: Locale; nav: Nav }) {
  const pathname = usePathname();
  // Menu remembers the path it was opened on, so it closes itself on navigation.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const other: Locale = lang === "en" ? "ar" : "en";
  const switchHref = pathname.replace(/^\/(en|ar)(?=\/|$)/, `/${other}`) || `/${other}`;

  const links = [
    { href: `/${lang}/trainings`, label: nav.trainings },
    { href: `/${lang}#about`, label: nav.about },
    { href: `/${lang}#how`, label: nav.how },
    { href: `/${lang}#faq`, label: nav.faq },
    { href: `/${lang}/contact`, label: nav.contact },
  ];

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled ? "border-b border-line/80 bg-cream/85 backdrop-blur-md" : "border-b border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Link href={`/${lang}`} className="flex items-center gap-2.5" aria-label="Rahba Center">
          <LogoMark />
          <span className="leading-none">
            <span className={clsx("block text-ink", lang === "ar" ? "text-lg font-bold" : "font-display text-xl font-semibold tracking-[0.12em]")}>
              {lang === "ar" ? "رحبة" : "RAHBA"}
            </span>
            <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
              {lang === "ar" ? "مركز التكوين والإدماج" : "Training & Integration"}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={clsx(
                "rounded-full px-3.5 py-2 text-[15px] font-medium transition hover:bg-ink/5",
                pathname === l.href ? "text-clay" : "text-ink-soft",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={switchHref}
            hrefLang={other}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3.5 py-2 text-sm font-semibold text-ink transition hover:border-ink/30"
          >
            <Globe className="h-4 w-4" />
            {nav.switchTo}
          </Link>
          <Link
            href={`/${lang}/register`}
            className="hidden rounded-full bg-clay px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-clay-dark sm:inline-flex"
          >
            {nav.register}
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-paper lg:hidden"
            aria-label={nav.menu}
            aria-expanded={open}
            onClick={() => setOpenAt(open ? null : pathname)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {open && (
        <div className="border-t border-line bg-cream lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-xl px-3 py-3 text-base font-medium text-ink hover:bg-ink/5">
                {l.label}
              </Link>
            ))}
            <Link
              href={`/${lang}/register`}
              className="mt-2 rounded-full bg-clay px-5 py-3 text-center font-semibold text-white"
            >
              {nav.register}
            </Link>
          </Container>
        </div>
      )}
    </header>
  );
}
