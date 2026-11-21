import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cormorant_Garamond, El_Messiri, IBM_Plex_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";
import "../globals.css";
import { dirOf, hasLocale, locales } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});
// Elegant Arabic display face for headings, pairs with the Latin serif
const arabicDisplay = El_Messiri({
  subsets: ["arabic"],
  weight: ["500", "600", "700"],
  variable: "--font-arabic-display",
  display: "swap",
});
// Elegant serif close to the "RAHBA" wordmark on the brand posters
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: { default: dict.meta.title, template: `%s · ${lang === "ar" ? "مركز رحبة" : "Rahba Center"}` },
    description: dict.meta.description,
    alternates: { languages: { en: "/en", ar: "/ar" } },
    openGraph: { title: dict.meta.title, description: dict.meta.description, locale: lang === "ar" ? "ar_MA" : "en_US" },
  };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html lang={lang} dir={dirOf(lang)} data-scroll-behavior="smooth" className={`${jakarta.variable} ${arabic.variable} ${serif.variable} ${arabicDisplay.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          {lang === "ar" ? "انتقلي إلى المحتوى" : "Skip to content"}
        </a>
        <Header lang={lang} nav={dict.nav} />
        <main id="main" className="flex-1">{children}</main>
        <Footer lang={lang} dict={dict} />
        <WhatsAppFloat text={dict.register.waIntro} label={dict.common.whatsapp} />
      </body>
    </html>
  );
}
