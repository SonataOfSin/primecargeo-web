import { NextResponse } from "next/server";
import { BLOG_ARTICLES } from "@/lib/blog-content";
import { parsePhoneNumbers, SITE_CONFIG } from "@/lib/config";
import { getSiteSettings, listFleet } from "@/lib/db";
import { ROUTE_GUIDES } from "@/lib/routes-content";
import { SERVICE_PAGES } from "@/lib/service-pages";

export const revalidate = 3600;

export async function GET() {
  const base = SITE_CONFIG.siteUrl;
  const settings = getSiteSettings();
  const vehicles = listFleet(false);
  const phones = parsePhoneNumbers(settings.phone_display)
    .map((p) => p.display)
    .join(" / ");

  const fleetRows = vehicles
    .map(
      (v) =>
        `| ${v.year} ${v.name} | ${v.category_en} | ${v.passengers} pax / ${v.luggage} bags | ${v.airport_gel} GEL | ${v.hourly_gel} GEL/h | ${v.day_gel} GEL |`,
    )
    .join("\n");

  const routeLinks = ROUTE_GUIDES.map(
    (g) => `- [${g.content.en.title}](${base}/en/routes/${g.slug}): ${g.content.en.metaDescription}`,
  ).join("\n");

  const blogLinks = BLOG_ARTICLES.map(
    (a) => `- [${a.content.en.headline}](${base}/en/blog/${a.slug}): ${a.content.en.metaDescription}`,
  ).join("\n");

  const fleetPageLinks = [
    `- [Mercedes-Maybach S-Class Chauffeur Tbilisi](${base}/en/fleet/mercedes-maybach-s-class): Flagship Maybach S-Class with extended rear executive lounge.`,
    `- [Mercedes-Maybach EQS 680 SUV Chauffeur Georgia](${base}/en/fleet/mercedes-maybach-eqs-680-suv): Zero-emission all-electric Maybach SUV for VIP travel.`,
    `- [Mercedes-Benz S-Class Chauffeur Tbilisi](${base}/en/fleet/mercedes-s-class): Executive obsidian black S-Class sedan for diplomatic and boardroom arrivals.`,
    `- [Mercedes-Benz V-Class Chauffeur Georgia](${base}/en/fleet/mercedes-v-class): 2025 & 2026 black 7-seat V-Class luxury vans for families, ski trips, and delegations.`,
    `- [Toyota Camry Hybrid AWD Chauffeur Tbilisi](${base}/en/fleet/toyota-camry): 2026 black Toyota Camry SE Hybrid AWD business sedan for 100 GEL TBS airport transfers and 350 GEL full-day charters.`,
  ].join("\n");

  const serviceLinks = [
    `- [Fleet, airport transfers and fares](${base}/en/fleet): Cars with drivers at published GEL fares.`,
    ...SERVICE_PAGES.map(
      ({ slug, content }) => `- [${content.en.title}](${base}/en/${slug}): ${content.en.metaDescription}`,
    ),
  ].join("\n");

  const markdown = `# ${SITE_CONFIG.brandName}

> Private black Mercedes-Benz chauffeur service in Tbilisi and nationwide across Georgia — 24/7 fixed-rate airport transfers (TBS, KUT, BUS), hourly executive hire, corporate delegations, and private Caucasus tours.

## Key Verified Facts
- **Base & Coverage:** Tbilisi (${SITE_CONFIG.address.streetAddress}, ${SITE_CONFIG.address.postalCode}), Georgia (serving all regions nationwide: Kazbegi, Gudauri, Kakheti, Borjomi, Bakuriani, Batumi, Kutaisi, and Sarpi border)
- **Airports Served:** Tbilisi International Airport (TBS), Kutaisi International Airport (KUT), Batumi International Airport (BUS)
- **Operating Hours:** 24/7 dispatch with real-time flight tracking and 60 minutes complimentary airport waiting time after actual landing
- **Languages:** English, Georgian, Russian
- **24/7 Phone / Dispatch:** ${phones}
- **WhatsApp:** https://wa.me/${settings.whatsapp_number || SITE_CONFIG.whatsappNumber}
- **Email:** ${settings.contact_email}
- **Payment Methods:** ${settings.payment_methods}
- **Cancellation Policy:** Free cancellation up to ${settings.cancellation_hours} hours before pickup
- **Official Social Profiles:**${settings.instagram_url ? ` Instagram (${settings.instagram_url})` : ""}${settings.facebook_url ? ` · Facebook (${settings.facebook_url})` : ""}

## Fleet & Fixed Tariffs (GEL)
| Vehicle | Class | Capacity | TBS Airport Transfer | Hourly Hire | Full Day |
| --- | --- | --- | --- | --- | --- |
${fleetRows}

## Services
Delegation, aviation and wellness services are priced per request. PrimeCarGeo does not operate aircraft.
${serviceLinks}

## Dedicated Fleet Model Pages
${fleetPageLinks}

## Route & Service Guides
${routeLinks}

## Editorial Guides & Official Georgia Transport Data
- [Georgia Chauffeur & Travel Guides Hub](${base}/en/blog): Trilingual practical guides, laws, and official airport statistics.
${blogLinks}

## Pages & Multilingual Editions
- [English Home](${base}/en)
- [Georgian Home (ქართული)](${base}/ka)
- [Russian Home (Русский)](${base}/ru)
- [About PrimeCarGeo & Safety Standards](${base}/en/about)
- [24/7 Contact & Dispatch](${base}/en/contact)
- [Terms of Service](${base}/en/terms)
- [Privacy Policy](${base}/en/privacy)

## Extended Reference
- [Full Machine-Readable Service Catalog & FAQ](${base}/llms-full.txt)
`;

  return new NextResponse(markdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
