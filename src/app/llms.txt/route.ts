import { NextResponse } from "next/server";
import { parsePhoneNumbers, SITE_CONFIG } from "@/lib/config";
import { getSiteSettings, listFleet } from "@/lib/db";
import { ROUTE_GUIDES } from "@/lib/routes-content";

export const dynamic = "force-dynamic";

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

  const markdown = `# ${SITE_CONFIG.brandName}

> Private black Mercedes-Benz chauffeur service in Tbilisi and nationwide across Georgia — 24/7 fixed-rate airport transfers (TBS, KUT, BUS), hourly executive hire, corporate delegations, and private Caucasus tours.

## Key Verified Facts
- **Base & Coverage:** Tbilisi, Georgia (serving all regions nationwide: Kazbegi, Gudauri, Kakheti, Borjomi, Bakuriani, Batumi, Kutaisi, and Sarpi border)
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

## Route & Service Guides
${routeLinks}

## Pages & Multilingual Editions
- [English Home](${base}/en)
- [Georgian Home (ქართული)](${base}/ka)
- [Russian Home (Русский)](${base}/ru)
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
