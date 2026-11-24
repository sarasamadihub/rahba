import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { site } from "@/lib/site";
import { trainings } from "@/lib/trainings";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/trainings", "/register", "/contact", ...trainings.map((t) => `/trainings/${t.slug}`)];
  return paths.flatMap((p) =>
    locales.map((lang) => ({
      url: `${site.url}/${lang}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : p.startsWith("/trainings/") ? 0.8 : 0.6,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${p}`])) },
    })),
  );
}
