import { parsePhoneNumbers, SITE_CONFIG } from "./config";
import type { FleetVehicle, SiteSettings } from "./db";
import type { Dictionary, Locale } from "./i18n";
import { GOOGLE_REVIEWS_URL } from "./reviews";
import type { RouteGuide } from "./routes-content";
import type { ServicePage } from "./service-pages";

const BASE_URL = SITE_CONFIG.siteUrl;
export const ORG_ID = `${BASE_URL}/#organization`;
export const SERVICE_ID = `${BASE_URL}/#service`;
export const WEBSITE_ID = `${BASE_URL}/#website`;

const ORG_CANONICAL_DESCRIPTION =
  "Private black Mercedes-Benz chauffeur service in Tbilisi and across Georgia — 24/7 fixed-rate airport transfers, corporate hire, and private tours.";

/** Serialize JSON-LD safely for inline HTML script tags. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function getVerifiedSameAs(settings: SiteSettings): string[] {
  return [settings.instagram_url, settings.facebook_url, settings.tiktok_url]
    .map((u) => u.trim())
    .filter((u) => u.startsWith("http://") || u.startsWith("https://"));
}

function getAllTelephones(settings: SiteSettings): string[] {
  const parsed = parsePhoneNumbers(settings.phone_display).map((p) => p.display);
  return parsed.length > 0 ? parsed : [settings.phone_display];
}

function getPrimaryTelephone(settings: SiteSettings): string {
  return getAllTelephones(settings)[0] || settings.phone_display;
}

/** Build the canonical LocalBusiness / AutomotiveBusiness JSON-LD entity (identical on every page). */
export function buildOrganizationSchema(settings: SiteSettings, vehicles?: FleetVehicle[]) {
  const telephones = getAllTelephones(settings);
  const telephone = telephones[0];
  const sameAs = getVerifiedSameAs(settings);

  return {
    "@type": ["LocalBusiness", "AutomotiveBusiness"],
    "@id": ORG_ID,
    name: SITE_CONFIG.brandName,
    alternateName: ["PrimeCarGeo", "Prime Car Service Georgia"],
    description: ORG_CANONICAL_DESCRIPTION,
    knowsAbout: [
      "Limousine Service",
      "Private Chauffeur Service",
      "Airport Transfer Service",
      "Corporate Ground Transportation",
      "Delegation & VIP Ground Services",
    ],
    url: BASE_URL,
    hasMap: GOOGLE_REVIEWS_URL,
    logo: {
      "@type": "ImageObject",
      url: `${BASE_URL}/images/primecargeo-logo.jpg`,
      width: 1290,
      height: 1290,
    },
    image: [
      `${BASE_URL}/images/hero-vclass.jpg`,
      `${BASE_URL}/images/fleet-maybach.jpg`,
      `${BASE_URL}/images/fleet-sclass.jpg`,
    ],
    telephone,
    email: settings.contact_email,
    priceRange: "$$$",
    ...(sameAs.length > 0 ? { sameAs } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.streetAddress,
      addressLocality: SITE_CONFIG.address.addressLocality,
      addressRegion: SITE_CONFIG.address.addressRegion,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.geo.latitude,
      longitude: SITE_CONFIG.geo.longitude,
    },
    areaServed: [
      { "@type": "Country", name: "Georgia" },
      { "@type": "City", name: "Tbilisi" },
      { "@type": "City", name: "Batumi" },
      { "@type": "City", name: "Kutaisi" },
      { "@type": "City", name: "Stepantsminda (Kazbegi)" },
      { "@type": "Place", name: "Tbilisi International Airport (TBS)" },
      { "@type": "Place", name: "Kutaisi International Airport (KUT)" },
      { "@type": "Place", name: "Batumi International Airport (BUS)" },
    ],
    contactPoint: telephones.map((phone) => ({
      "@type": "ContactPoint",
      contactType: "reservations",
      telephone: phone,
      email: settings.contact_email,
      availableLanguage: ["English", "Georgian", "Russian"],
      areaServed: "GE",
      hoursAvailable: {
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
    })),
    openingHours: "Mo-Su 00:00-24:00",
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
    paymentAccepted: settings.payment_methods,
    currenciesAccepted: "GEL, USD, EUR",
    ...(vehicles && vehicles.length > 0
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Mercedes-Benz Chauffeur Fleet & Fixed Tariffs",
            itemListElement: vehicles.map((v) => ({
              "@type": "Offer",
              name: `${v.year} ${v.name} — Tbilisi Airport (TBS) Transfer`,
              description: `${v.category_en} (${v.passengers} pax, ${v.luggage} bags). Full day: ${v.day_gel} GEL; Hourly: ${v.hourly_gel} GEL/h.`,
              priceCurrency: "GEL",
              price: v.airport_gel,
              availability: "https://schema.org/InStock",
              url: `${BASE_URL}/en/fleet`,
            })),
          },
        }
      : {}),
  };
}

/** Build the primary Service entity linked to #organization. */
export function buildPrimaryServiceSchema() {
  return {
    "@type": "Service",
    "@id": SERVICE_ID,
    name: "PrimeCarGeo Chauffeur & Airport Transfer Service",
    serviceType: "LimousineService",
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Georgia" },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${BASE_URL}/en#book`,
    },
  };
}

/** Build a FAQPage entity matching visible page Q&A items. */
export function buildFaqPageSchema(
  pageUrl: string,
  locale: Locale,
  faqs: Array<{ q: string; a: string }>,
) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    url: pageUrl,
    inLanguage: locale,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

/** Build the WebSite entity linked to the Organization. */
export function buildWebsiteSchema(locale: Locale) {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${BASE_URL}/${locale}`,
    name: SITE_CONFIG.brandName,
    inLanguage: ["en", "ka", "ru"],
    publisher: { "@id": ORG_ID },
  };
}

/** Build a WebPage entity for page-specific metadata. */
export function buildWebPageSchema(opts: {
  url: string;
  name: string;
  description: string;
  locale: Locale;
  type?: string;
}) {
  return {
    "@type": opts.type || "WebPage",
    "@id": `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    inLanguage: opts.locale,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    mainEntity: { "@id": ORG_ID },
  };
}

/** Build a BreadcrumbList entity from ordered page items. */
export function buildBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** Build the connected homepage @graph (Organization, Service, WebSite, WebPage). */
export function buildHomeGraph(
  locale: Locale,
  dict: Dictionary,
  settings: SiteSettings,
  vehicles: FleetVehicle[],
) {
  const pageUrl = `${BASE_URL}/${locale}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(settings, vehicles),
      buildPrimaryServiceSchema(),
      buildWebsiteSchema(locale),
      buildWebPageSchema({
        url: pageUrl,
        name: dict.meta.title,
        description: dict.meta.description,
        locale,
      }),
    ],
  };
}

/** Build a connected @graph for the cars and fares page (/fleet). */
export function buildFleetIndexGraph(
  locale: Locale,
  settings: SiteSettings,
  vehicles: FleetVehicle[],
  title: string,
  description: string,
  breadcrumbLabel: string,
) {
  const pageUrl = `${BASE_URL}/${locale}/fleet`;
  const homeLabel = locale === "ru" ? "Главная" : locale === "ka" ? "მთავარი" : "Home";
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(settings, vehicles),
      buildPrimaryServiceSchema(),
      buildWebsiteSchema(locale),
      buildWebPageSchema({ url: pageUrl, name: title, description, locale }),
      buildBreadcrumbSchema([
        { name: homeLabel, url: `${BASE_URL}/${locale}` },
        { name: breadcrumbLabel, url: pageUrl },
      ]),
    ],
  };
}

/** Build a connected @graph for quote-based service pages. These have no published price, so no Offer. */
export function buildServicePageSchema(locale: Locale, page: ServicePage, settings: SiteSettings) {
  const copy = page.content[locale];
  const pageUrl = `${BASE_URL}/${locale}/${page.slug}`;
  const homeLabel = locale === "ru" ? "Главная" : locale === "ka" ? "მთავარი" : "Home";
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(settings),
      buildWebsiteSchema(locale),
      buildWebPageSchema({
        url: pageUrl,
        name: copy.metaTitle,
        description: copy.metaDescription,
        locale,
      }),
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: copy.title,
        description: copy.metaDescription,
        url: pageUrl,
        image: `${BASE_URL}${page.image}`,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "Country", name: "Georgia" },
      },
      buildFaqPageSchema(pageUrl, locale, copy.faqs),
      buildBreadcrumbSchema([
        { name: homeLabel, url: `${BASE_URL}/${locale}` },
        { name: copy.topic, url: pageUrl },
      ]),
    ],
  };
}

/** Build a connected @graph for localized route guide pages. */
export function buildRouteServiceSchema(
  locale: Locale,
  guide: RouteGuide,
  settings: SiteSettings,
  vehicles: FleetVehicle[],
) {
  const copy = guide.content[locale];
  const pageUrl = `${BASE_URL}/${locale}/routes/${guide.slug}`;
  const homeLabel = locale === "ru" ? "Главная" : locale === "ka" ? "მთავარი" : "Home";
  const routesLabel = locale === "ru" ? "Маршруты" : locale === "ka" ? "მარშრუტები" : "Routes";

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(settings),
      buildPrimaryServiceSchema(),
      buildWebsiteSchema(locale),
      buildWebPageSchema({
        url: pageUrl,
        name: copy.metaTitle,
        description: copy.metaDescription,
        locale,
      }),
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: copy.title,
        serviceType: "LimousineService",
        description: copy.metaDescription,
        url: pageUrl,
        image: `${BASE_URL}${guide.image}`,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "Country", name: "Georgia" },
        offers: vehicles.map((v) => ({
          "@type": "Offer",
          name: `${v.year} ${v.name} — TBS Airport Transfer`,
          description: `TBS Airport: ${v.airport_gel} GEL · Full Day (up to 9h): ${v.day_gel} GEL · Hourly: ${v.hourly_gel} GEL/h (${v.passengers} pax, ${v.luggage} bags)`,
          priceCurrency: "GEL",
          price: v.airport_gel,
          availability: "https://schema.org/InStock",
          url: `${BASE_URL}/${locale}#book`,
        })),
      },
      ...(copy.faqs.length > 0 ? [buildFaqPageSchema(pageUrl, locale, copy.faqs)] : []),
      buildBreadcrumbSchema([
        { name: homeLabel, url: `${BASE_URL}/${locale}` },
        { name: routesLabel, url: `${BASE_URL}/${locale}/fleet#destinations` },
        { name: copy.title, url: pageUrl },
      ]),
    ],
  };
}

/** Build a connected @graph for localized fleet model pages. */
export function buildFleetVehicleSchema(opts: {
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  image: string;
  settings: SiteSettings;
  vehicleName: string;
  airportGel: number;
  hourlyGel?: number;
  dayGel?: number;
  faqs?: Array<{ q: string; a: string }>;
}) {
  const pageUrl = `${BASE_URL}/${opts.locale}/fleet/${opts.slug}`;
  const homeLabel = opts.locale === "ru" ? "Главная" : opts.locale === "ka" ? "მთავარი" : "Home";
  const fleetLabel =
    opts.locale === "ru" ? "Автопарк" : opts.locale === "ka" ? "ავტოპარკი" : "Fleet";

  const offers = [
    {
      "@type": "Offer",
      name: `${opts.vehicleName} — TBS Airport Transfer`,
      priceCurrency: "GEL",
      price: opts.airportGel,
      availability: "https://schema.org/InStock",
      url: pageUrl,
    },
    ...(opts.hourlyGel
      ? [
          {
            "@type": "Offer",
            name: `${opts.vehicleName} — Hourly Chauffeur Hire`,
            priceCurrency: "GEL",
            price: opts.hourlyGel,
            availability: "https://schema.org/InStock",
            url: pageUrl,
          },
        ]
      : []),
    ...(opts.dayGel
      ? [
          {
            "@type": "Offer",
            name: `${opts.vehicleName} — Full-Day Chauffeur Charter (up to 9h)`,
            priceCurrency: "GEL",
            price: opts.dayGel,
            availability: "https://schema.org/InStock",
            url: pageUrl,
          },
        ]
      : []),
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(opts.settings),
      buildPrimaryServiceSchema(),
      buildWebsiteSchema(opts.locale),
      buildWebPageSchema({
        url: pageUrl,
        name: opts.title,
        description: opts.description,
        locale: opts.locale,
      }),
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: opts.vehicleName,
        serviceType: "LimousineService",
        description: opts.description,
        url: pageUrl,
        image: `${BASE_URL}${opts.image}`,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "Country", name: "Georgia" },
        offers,
      },
      ...(opts.faqs && opts.faqs.length > 0
        ? [buildFaqPageSchema(pageUrl, opts.locale, opts.faqs)]
        : []),
      buildBreadcrumbSchema([
        { name: homeLabel, url: `${BASE_URL}/${opts.locale}` },
        { name: fleetLabel, url: `${BASE_URL}/${opts.locale}/fleet` },
        { name: opts.vehicleName, url: pageUrl },
      ]),
    ],
  };
}

/** Build a connected @graph for the localized About page. */
export function buildAboutPageSchema(
  locale: Locale,
  settings: SiteSettings,
  title: string,
  description: string,
) {
  const pageUrl = `${BASE_URL}/${locale}/about`;
  const homeLabel = locale === "ru" ? "Главная" : locale === "ka" ? "მთავარი" : "Home";
  const aboutLabel = locale === "ru" ? "О нас" : locale === "ka" ? "ჩვენ შესახებ" : "About";

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(settings),
      buildPrimaryServiceSchema(),
      buildWebsiteSchema(locale),
      buildWebPageSchema({
        url: pageUrl,
        name: title,
        description,
        locale,
        type: "AboutPage",
      }),
      buildBreadcrumbSchema([
        { name: homeLabel, url: `${BASE_URL}/${locale}` },
        { name: aboutLabel, url: pageUrl },
      ]),
    ],
  };
}

/** Build a connected @graph for the localized contact page. */
export function buildContactPageSchema(
  locale: Locale,
  settings: SiteSettings,
  title: string,
  description: string,
) {
  const pageUrl = `${BASE_URL}/${locale}/contact`;
  const homeLabel = locale === "ru" ? "Главная" : locale === "ka" ? "მთავარი" : "Home";
  const contactLabel = locale === "ru" ? "Контакты" : locale === "ka" ? "კონტაქტი" : "Contact";

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(settings),
      buildPrimaryServiceSchema(),
      buildWebsiteSchema(locale),
      buildWebPageSchema({
        url: pageUrl,
        name: title,
        description,
        locale,
        type: "ContactPage",
      }),
      buildBreadcrumbSchema([
        { name: homeLabel, url: `${BASE_URL}/${locale}` },
        { name: contactLabel, url: pageUrl },
      ]),
    ],
  };
}

/** Build a connected @graph for the localized Blog index page. */
export function buildBlogIndexSchema(
  locale: Locale,
  settings: SiteSettings,
  title: string,
  description: string,
) {
  const pageUrl = `${BASE_URL}/${locale}/blog`;
  const homeLabel = locale === "ru" ? "Главная" : locale === "ka" ? "მთავარი" : "Home";
  const blogLabel = locale === "ru" ? "Гиды и блог" : locale === "ka" ? "გზამკვლევი" : "Guides";

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(settings),
      buildPrimaryServiceSchema(),
      buildWebsiteSchema(locale),
      buildWebPageSchema({
        url: pageUrl,
        name: title,
        description,
        locale,
        type: "CollectionPage",
      }),
      buildBreadcrumbSchema([
        { name: homeLabel, url: `${BASE_URL}/${locale}` },
        { name: blogLabel, url: pageUrl },
      ]),
    ],
  };
}

/** Build a connected @graph for a localized Blog Article page. */
export function buildBlogArticleSchema(opts: {
  locale: Locale;
  slug: string;
  title: string;
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified: string;
  settings: SiteSettings;
  keywords?: string[];
  faqs?: Array<{ q: string; a: string }>;
}) {
  const pageUrl = `${BASE_URL}/${opts.locale}/blog/${opts.slug}`;
  const homeLabel = opts.locale === "ru" ? "Главная" : opts.locale === "ka" ? "მთავარი" : "Home";
  const blogLabel =
    opts.locale === "ru" ? "Гиды и блог" : opts.locale === "ka" ? "გზამკვლევი" : "Guides";

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(opts.settings),
      buildPrimaryServiceSchema(),
      buildWebsiteSchema(opts.locale),
      buildWebPageSchema({
        url: pageUrl,
        name: opts.title,
        description: opts.description,
        locale: opts.locale,
      }),
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: opts.headline,
        description: opts.description,
        image: `${BASE_URL}${opts.image}`,
        datePublished: opts.datePublished,
        dateModified: opts.dateModified,
        inLanguage: opts.locale,
        ...(opts.keywords && opts.keywords.length > 0 ? { keywords: opts.keywords.join(", ") } : {}),
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
      },
      ...(opts.faqs && opts.faqs.length > 0
        ? [buildFaqPageSchema(pageUrl, opts.locale, opts.faqs)]
        : []),
      buildBreadcrumbSchema([
        { name: homeLabel, url: `${BASE_URL}/${opts.locale}` },
        { name: blogLabel, url: `${BASE_URL}/${opts.locale}/blog` },
        { name: opts.headline, url: pageUrl },
      ]),
    ],
  };
}

/** Build a connected @graph for localized Legal / Policy pages (Privacy & Terms). */
export function buildLegalPageSchema(opts: {
  locale: Locale;
  slug: "privacy" | "terms";
  settings: SiteSettings;
  title: string;
  description: string;
  breadcrumbLabel: string;
}) {
  const pageUrl = `${BASE_URL}/${opts.locale}/${opts.slug}`;
  const homeLabel = opts.locale === "ru" ? "Главная" : opts.locale === "ka" ? "მთავარი" : "Home";

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(opts.settings),
      buildPrimaryServiceSchema(),
      buildWebsiteSchema(opts.locale),
      buildWebPageSchema({
        url: pageUrl,
        name: opts.title,
        description: opts.description,
        locale: opts.locale,
      }),
      buildBreadcrumbSchema([
        { name: homeLabel, url: `${BASE_URL}/${opts.locale}` },
        { name: opts.breadcrumbLabel, url: pageUrl },
      ]),
    ],
  };
}
