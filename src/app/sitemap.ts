import type { MetadataRoute } from "next";
import { BLOG_ARTICLES } from "@/lib/blog-content";
import { SITE_CONFIG } from "@/lib/config";
import { FLEET_PAGES } from "@/lib/fleet-pages";
import { LOCALES } from "@/lib/i18n";
import { ROUTE_GUIDES } from "@/lib/routes-content";
import { SERVICE_PAGES } from "@/lib/service-pages";

const HOME_LAST_MOD = new Date("2026-12-22T00:00:00Z");
const FLEET_LAST_MOD = new Date("2026-12-13T00:00:00Z");
const BLOG_LAST_MOD = new Date("2026-12-15T00:00:00Z");
const ABOUT_LAST_MOD = new Date("2026-12-01T00:00:00Z");
const LEGAL_LAST_MOD = new Date("2026-11-29T00:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl;

  const homeEntries: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: `${base}/${locale}`,
    lastModified: HOME_LAST_MOD,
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

  const servicePaths = [
    { path: "fleet", lastModified: HOME_LAST_MOD },
    ...SERVICE_PAGES.map((page) => ({
      path: page.slug,
      lastModified: new Date(page.lastModified),
    })),
  ];
  const serviceEntries: MetadataRoute.Sitemap = servicePaths.flatMap(({ path, lastModified }) =>
    LOCALES.map((locale) => ({
      url: `${base}/${locale}/${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      alternates: {
        languages: {
          en: `${base}/en/${path}`,
          ru: `${base}/ru/${path}`,
          ka: `${base}/ka/${path}`,
          "x-default": `${base}/en/${path}`,
        },
      },
    })),
  );

  const routeEntries: MetadataRoute.Sitemap = ROUTE_GUIDES.flatMap((guide) =>
    LOCALES.map((locale) => ({
      url: `${base}/${locale}/routes/${guide.slug}`,
      lastModified: new Date(guide.lastModified || "2026-12-01T00:00:00Z"),
      changeFrequency: "monthly" as const,
      priority: 0.85,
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

  const fleetEntries: MetadataRoute.Sitemap = FLEET_PAGES.flatMap(({ slug }) =>
    LOCALES.map((locale) => ({
      url: `${base}/${locale}/fleet/${slug}`,
      lastModified: FLEET_LAST_MOD,
      changeFrequency: "monthly" as const,
      priority: 0.85,
      alternates: {
        languages: {
          en: `${base}/en/fleet/${slug}`,
          ru: `${base}/ru/fleet/${slug}`,
          ka: `${base}/ka/fleet/${slug}`,
          "x-default": `${base}/en/fleet/${slug}`,
        },
      },
    })),
  );

  const aboutEntries: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: `${base}/${locale}/about`,
    lastModified: ABOUT_LAST_MOD,
    changeFrequency: "monthly" as const,
    priority: 0.7,
    alternates: {
      languages: {
        en: `${base}/en/about`,
        ru: `${base}/ru/about`,
        ka: `${base}/ka/about`,
        "x-default": `${base}/en/about`,
      },
    },
  }));

  const legalPages = ["contact", "privacy", "terms"] as const;
  const legalEntries: MetadataRoute.Sitemap = legalPages.flatMap((slug) =>
    LOCALES.map((locale) => ({
      url: `${base}/${locale}/${slug}`,
      lastModified: slug === "contact" ? HOME_LAST_MOD : LEGAL_LAST_MOD,
      changeFrequency: slug === "contact" ? ("monthly" as const) : ("yearly" as const),
      priority: slug === "contact" ? 0.6 : 0.3,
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

  const blogIndexEntries: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: `${base}/${locale}/blog`,
    lastModified: BLOG_LAST_MOD,
    changeFrequency: "weekly" as const,
    priority: 0.8,
    alternates: {
      languages: {
        en: `${base}/en/blog`,
        ru: `${base}/ru/blog`,
        ka: `${base}/ka/blog`,
        "x-default": `${base}/en/blog`,
      },
    },
  }));

  const blogArticleEntries: MetadataRoute.Sitemap = BLOG_ARTICLES.flatMap((article) =>
    LOCALES.map((locale) => ({
      url: `${base}/${locale}/blog/${article.slug}`,
      lastModified: new Date(article.dateModified),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: {
          en: `${base}/en/blog/${article.slug}`,
          ru: `${base}/ru/blog/${article.slug}`,
          ka: `${base}/ka/blog/${article.slug}`,
          "x-default": `${base}/en/blog/${article.slug}`,
        },
      },
    })),
  );

  return [
    ...homeEntries,
    ...serviceEntries,
    ...routeEntries,
    ...fleetEntries,
    ...blogIndexEntries,
    ...blogArticleEntries,
    ...aboutEntries,
    ...legalEntries,
  ];
}
