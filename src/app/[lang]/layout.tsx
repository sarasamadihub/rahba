import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Alexandria, Urbanist } from "next/font/google";
import "../globals.css";
import { dirOf, hasLocale, locales } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { site } from "@/lib/site";
import { trainings } from "@/lib/trainings";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";

// Geometric Latin face close to the reference, paired with a geometric Arabic face.
const latin = Urbanist({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-latin", display: "swap" });
const arabic = Alexandria({ subsets: ["arabic"], weight: ["400", "500", "600"], variable: "--font-arabic", display: "swap" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#ffffff" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: dict.meta.title, template: `%s · ${lang === "ar" ? "مركز رحبة" : "Rahba Center"}` },
    description: dict.meta.description,
    alternates: { canonical: `/${lang}`, languages: { en: "/en", ar: "/ar", "x-default": "/ar" } },
    openGraph: {
      type: "website",
      siteName: lang === "ar" ? "مركز رحبة" : "Rahba Center",
      title: dict.meta.title,
      description: dict.meta.description,
      locale: lang === "ar" ? "ar_MA" : "en_US",
      url: `/${lang}`,
      // Link preview (WhatsApp, Facebook…): JPEG 1200×630, the format every app shows. A new file name forces apps to refresh.
      images: [{ url: "/images/rahba/share-rahba.jpg", width: 1200, height: 630, type: "image/jpeg", alt: dict.meta.title }],
    },
    twitter: { card: "summary_large_image", title: dict.meta.title, description: dict.meta.description },
    icons: { icon: "/brand/rahba-mark.png" },
  };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: lang === "ar" ? "مركز رحبة" : "Rahba Center",
    alternateName: "Rahba Center",
    url: `${site.url}/${lang}`,
    logo: `${site.url}/brand/rahba-logo.png`,
    description: dict.meta.description,
    email: site.email,
    telephone: site.phoneTel,
    sameAs: [site.instagram],
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address[lang],
      addressLocality: lang === "ar" ? "طنجة" : "Tangier",
      addressCountry: "MA",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: dict.trainingsPage.title,
      itemListElement: trainings.map((t) => ({
        "@type": "Course",
        name: t.title[lang],
        description: t.short[lang],
        url: `${site.url}/${lang}/trainings/${t.slug}`,
        provider: { "@type": "EducationalOrganization", name: "Rahba Center" },
      })),
    },
  };

  return (
    <html lang={lang} dir={dirOf(lang)} data-scroll-behavior="smooth" className={`${latin.variable} ${arabic.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          {lang === "ar" ? "انتقلي إلى المحتوى" : "Skip to content"}
        </a>
        <Header lang={lang} nav={dict.nav} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer lang={lang} dict={dict} />
        <WhatsAppFloat text={dict.register.waIntro} label={dict.common.whatsapp} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
