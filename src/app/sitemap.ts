import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/config";
import { LOCALES } from "@/lib/i18n";
import { ROUTE_GUIDES } from "@/lib/routes-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl;
  const now = new Date();

  const homeEntries: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: `${base}/${locale}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: locale === "en" ? 1 : 0.9,
    alternates: {
      languages: {
        en: `${base}/en`,
        ru: `${base}/ru`,
        ka: `${base}/ka`,
        "x-default": `${base}/en`,
      },
    },
  }));

  const routeEntries: MetadataRoute.Sitemap = ROUTE_GUIDES.flatMap((guide) =>
    LOCALES.map((locale) => ({
      url: `${base}/${locale}/routes/${guide.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: {
          en: `${base}/en/routes/${guide.slug}`,
          ru: `${base}/ru/routes/${guide.slug}`,
          ka: `${base}/ka/routes/${guide.slug}`,
          "x-default": `${base}/en/routes/${guide.slug}`,
        },
      },
    })),
  );

  const legalPages = ["privacy", "terms", "contact"];
  const legalEntries: MetadataRoute.Sitemap = legalPages.flatMap((slug) =>
    LOCALES.map((locale) => ({
      url: `${base}/${locale}/${slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.3,
      alternates: {
        languages: {
          en: `${base}/en/${slug}`,
          ru: `${base}/ru/${slug}`,
          ka: `${base}/ka/${slug}`,
          "x-default": `${base}/en/${slug}`,
        },
      },
    })),
  );

  const aiDiscoveryEntries: MetadataRoute.Sitemap = [
    {
      url: `${base}/llms.txt`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  return [...homeEntries, ...routeEntries, ...legalEntries, ...aiDiscoveryEntries];
}
