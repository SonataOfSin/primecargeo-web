import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PrimeCarSite } from "@/components/PrimeCarSite";
import { parsePhoneNumbers, SITE_CONFIG } from "@/lib/config";
import { getSiteSettings, listFleet } from "@/lib/db";
import { getDictionary, isValidLocale, LOCALE_META } from "@/lib/i18n";

export const dynamic = "force-dynamic";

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

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LimousineService",
    name: SITE_CONFIG.brandName,
    description: dict.meta.description,
    url: `${SITE_CONFIG.siteUrl}/${locale}`,
    telephone: parsePhoneNumbers(settings.phone_display)[0]?.display || settings.phone_display,
    email: settings.contact_email,
    priceRange: "$$$",
    image: `${SITE_CONFIG.siteUrl}/images/hero-vclass.jpg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tbilisi",
      addressCountry: "GE",
    },
    areaServed: {
      "@type": "Country",
      name: "Georgia",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Mercedes-Benz Chauffeur Fleet",
      itemListElement: vehicles.map((v) => ({
        "@type": "Offer",
        name: `${v.year} ${v.name} — Tbilisi Airport Transfer`,
        priceCurrency: "GEL",
        price: v.airport_gel,
        availability: "https://schema.org/InStock",
      })),
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dict.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([localBusinessSchema, faqSchema]).replace(/</g, "\\u003c"),
        }}
      />
      <PrimeCarSite locale={locale} dict={dict} initialVehicles={vehicles} settings={settings} />
    </>
  );
}
