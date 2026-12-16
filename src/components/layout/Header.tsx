"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { Globe, Menu, X } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { Arrow, Container, LogoMark } from "@/components/ui";

type Nav = {
  home: string;
  pathway: string;
  trainings: string;
  about: string;
  contact: string;
  register: string;
  menu: string;
  switchTo: string;
};

export function Header({ lang, nav }: { lang: Locale; nav: Nav }) {
  const pathname = usePathname();
  // The menu remembers the path it was opened on, so it closes itself on navigation.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenAt(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const other: Locale = lang === "en" ? "ar" : "en";
  const switchHref = pathname.replace(/^\/(en|ar)(?=\/|$)/, `/${other}`) || `/${other}`;

  const links = [
    { href: `/${lang}`, label: nav.home },
    { href: `/${lang}/trainings`, label: nav.trainings },
    { href: `/${lang}#pathway`, label: nav.pathway },
    { href: `/${lang}#about`, label: nav.about },
    { href: `/${lang}/contact`, label: nav.contact },
  ];
  const isActive = (href: string) =>
    href === `/${lang}` ? pathname === href : !href.includes("#") && pathname.startsWith(href);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,border-color] duration-300",
        scrolled || open
          ? "border-b border-line/70 bg-white/80 shadow-[0_1px_0_rgb(20_20_20/0.02)] backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <Link href={`/${lang}`} className="flex items-center gap-2.5" aria-label={lang === "ar" ? "مركز رحبة — الرئيسية" : "Rahba Center — Home"}>
          <LogoMark priority className="h-9 w-9" />
          {/* Arabic glyphs (Alexandria) are taller than the Latin ones: give them a real line height so nothing is clipped */}
          <span className={lang === "ar" ? "leading-[1.45]" : "leading-none"}>
            <span className="block text-[17px] font-semibold tracking-tight text-ink">{lang === "ar" ? "رحبة" : "Rahba"}</span>
            <span className={clsx("block text-[10.5px] font-medium text-muted", lang === "ar" ? "mt-0" : "mt-1")}>
              {lang === "ar" ? "مركز التكوين والإدماج" : "Training & Integration"}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label={lang === "ar" ? "القائمة الرئيسية" : "Main"}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={clsx(
                "rounded-lg px-3 py-2 text-sm transition hover:text-ink",
                isActive(l.href) ? "font-medium text-ink" : "text-muted",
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
            className="hidden h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-ink-soft transition hover:bg-surface sm:inline-flex"
          >
            <Globe className="h-4 w-4" />
            {nav.switchTo}
          </Link>
          <Link
            href={`/${lang}/register`}
            className="group hidden h-10 items-center gap-2 rounded-xl border border-line bg-white px-4 text-sm font-medium text-ink shadow-[0_1px_2px_rgb(20_20_20/0.05)] transition hover:border-ink/20 sm:inline-flex"
          >
            {nav.register}
            <Arrow className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-white lg:hidden"
            aria-label={nav.menu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenAt(open ? null : pathname)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 0.7, 0.2, 1] }}
            className="overflow-hidden border-t border-line bg-white lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {links.map((l, i) => (
                <motion.div key={l.href} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}>
                  <Link
                    href={l.href}
                    onClick={() => setOpenAt(null)}
                    className="flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium text-ink hover:bg-surface"
                  >
                    {l.label}
                    <Arrow className="h-4 w-4 text-muted" />
                  </Link>
                </motion.div>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Link
                  href={switchHref}
                  hrefLang={other}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-line text-sm font-medium"
                >
                  <Globe className="h-4 w-4" /> {nav.switchTo}
                </Link>
                <Link
                  href={`/${lang}/register`}
                  className="inline-flex h-12 items-center justify-center rounded-xl bg-ink text-sm font-medium text-white"
                >
                  {nav.register}
                </Link>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
