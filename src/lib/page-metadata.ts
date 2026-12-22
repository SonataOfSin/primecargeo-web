import type { Metadata } from "next";
import { SITE_CONFIG } from "./config";
import { LOCALE_META, type Locale } from "./i18n";

/** Metadata for a localized page at `/{locale}{path}`, with hreflang and social cards. */
export function buildPageMetadata(opts: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}): Metadata {
  const base = SITE_CONFIG.siteUrl;
  const url = `${base}/${opts.locale}${opts.path}`;
  const imageUrl = `${base}${opts.image}`;

  return {
    title: opts.title,
    description: opts.description,
    alternates: {
      canonical: url,
      languages: {
        en: `${base}/en${opts.path}`,
        ru: `${base}/ru${opts.path}`,
        ka: `${base}/ka${opts.path}`,
        "x-default": `${base}/en${opts.path}`,
      },
    },
    openGraph: {
      type: "website",
      locale: LOCALE_META[opts.locale].ogLocale,
      url,
      siteName: SITE_CONFIG.brandName,
      title: opts.title,
      description: opts.description,
      images: [{ url: imageUrl, alt: opts.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [imageUrl],
    },
  };
}
