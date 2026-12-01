import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PrimeCarSite } from "@/components/PrimeCarSite";
import { SITE_CONFIG } from "@/lib/config";
import { getSiteSettings, listFleet } from "@/lib/db";
import { getDictionary, isValidLocale, LOCALE_META, LOCALES } from "@/lib/i18n";
import { buildHomeGraph, serializeJsonLd } from "@/lib/schema";

export const revalidate = 3600;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  const meta = LOCALE_META[locale];
  const url = `${SITE_CONFIG.siteUrl}/${locale}`;

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_CONFIG.siteUrl}/en`,
        ru: `${SITE_CONFIG.siteUrl}/ru`,
        ka: `${SITE_CONFIG.siteUrl}/ka`,
        "x-default": `${SITE_CONFIG.siteUrl}/en`,
      },
    },
    openGraph: {
      type: "website",
      locale: meta.ogLocale,
      url,
      siteName: SITE_CONFIG.brandName,
      title: dict.meta.title,
      description: dict.meta.description,
      images: [
        {
          url: `${SITE_CONFIG.siteUrl}/images/hero-vclass.jpg`,
          width: 1920,
          height: 1080,
          alt: dict.hero.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [`${SITE_CONFIG.siteUrl}/images/hero-vclass.jpg`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const vehicles = listFleet(false);
  const settings = getSiteSettings();
  const homeGraph = buildHomeGraph(locale, dict, settings, vehicles);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(homeGraph),
        }}
      />
      <PrimeCarSite locale={locale} dict={dict} initialVehicles={vehicles} settings={settings} />
    </>
  );
}
