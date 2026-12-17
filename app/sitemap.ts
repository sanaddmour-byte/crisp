import type { MetadataRoute } from "next";
import { locales, siteUrl } from "@/lib/i18n";
import { verticals } from "@/content/expertise";
import { insights } from "@/content/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/expertise",
    ...verticals.en.map((v) => `/expertise/${v.slug}`),
    "/red-flag-audit",
    "/track-record",
    "/insights",
    ...insights.en.map((i) => `/insights/${i.slug}`),
    "/about",
    "/contact",
  ];
  return paths.flatMap((p) =>
    locales.map((l) => ({
      url: `${siteUrl}/${l}${p}`,
      alternates: { languages: { en: `${siteUrl}/en${p}`, ar: `${siteUrl}/ar${p}` } },
    })),
  );
}
