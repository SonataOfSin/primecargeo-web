import { NextResponse } from "next/server";
import { BLOG_ARTICLES } from "@/lib/blog-content";
import { parsePhoneNumbers, SITE_CONFIG } from "@/lib/config";
import { getSiteSettings, listFleet } from "@/lib/db";
import { getDictionary } from "@/lib/i18n";
import { ROUTE_GUIDES } from "@/lib/routes-content";
import { SERVICE_PAGES } from "@/lib/service-pages";

export const revalidate = 3600;

export async function GET() {
  const base = SITE_CONFIG.siteUrl;
  const settings = getSiteSettings();
  const vehicles = listFleet(false);
  const dict = getDictionary("en");
  const phones = parsePhoneNumbers(settings.phone_display)
    .map((p) => p.display)
    .join(" / ");

  const fleetDetails = vehicles
    .map((v) => {
      const highlights = v.highlights_en.map((h) => `  - ${h}`).join("\n");
      return `### ${v.year} ${v.name} (${v.category_en})
- **Capacity:** Up to ${v.passengers} passengers, ${v.luggage} suitcases
- **Fixed Tariffs (GEL):** TBS Airport Transfer: ${v.airport_gel} GEL · Hourly Hire: ${v.hourly_gel} GEL/h · Full Day: ${v.day_gel} GEL · Extra Hour: +${v.extra_hour_gel} GEL/h
- **Description:** ${v.description_en}
- **Highlights:**
${highlights}`;
    })
    .join("\n\n");

  const routeDetails = ROUTE_GUIDES.map((g) => {
    const c = g.content.en;
    const facts = c.facts.map((f) => `- **${f.label}:** ${f.value}`).join("\n");
    const sections = c.sections.map((s) => `#### ${s.heading}\n${s.body}`).join("\n\n");
    return `### ${c.title}
- **URL:** ${base}/en/routes/${g.slug}
- **Georgian:** ${base}/ka/routes/${g.slug}
- **Russian:** ${base}/ru/routes/${g.slug}
- **Overview:** ${c.lede}
${facts}

${sections}`;
  }).join("\n\n---\n\n");

  const faqDetails = dict.faq.items
    .map((item) => `### ${item.q}\n${item.a}`)
    .join("\n\n");

  const blogDetails = BLOG_ARTICLES.map((a) => {
    const c = a.content.en;
    const sections = c.sections
      .map((s) => `#### ${s.heading}\n${s.paragraphs.join("\n\n")}`)
      .join("\n\n");
    return `### ${c.headline}
- **URL:** ${base}/en/blog/${a.slug}
- **Georgian:** ${base}/ka/blog/${a.slug}
- **Russian:** ${base}/ru/blog/${a.slug}
- **Key Takeaway:** ${c.answerFirst}

${sections}`;
  }).join("\n\n---\n\n");

  const serviceDetails = SERVICE_PAGES.map(({ slug, content }) => {
    const c = content.en;
    const groups = c.groups
      .map((g) => `- **${g.title}:** ${g.summary} ${g.points.join("; ")}.`)
      .join("\n");
    const faqs = c.faqs.map((f) => `**Q: ${f.q}**\nA: ${f.a}`).join("\n\n");
    return `### ${c.title}\n**URL:** ${base}/en/${slug}\n\n${c.lede}\n\n${groups}\n\n${c.note.body}\n\n${faqs}`;
  }).join("\n\n");

  const markdown = `# ${SITE_CONFIG.brandName} — Complete Chauffeur Fleet, Tariffs, Routes & FAQ

> Private black Mercedes-Benz chauffeur service based in Tbilisi (${SITE_CONFIG.address.streetAddress}, ${SITE_CONFIG.address.postalCode}), operating 24/7 across Georgia. All prices are fixed per vehicle in Georgian Lari (GEL) and confirmed in writing before dispatch.

## Dispatch & Contact
- **Website:** ${base}/en
- **Georgian Edition:** ${base}/ka
- **Russian Edition:** ${base}/ru
- **About & Safety Standards:** ${base}/en/about
- **Fleet Model Pages:** ${base}/en/fleet/mercedes-maybach-s-class · ${base}/en/fleet/mercedes-maybach-eqs-680-suv · ${base}/en/fleet/mercedes-s-class · ${base}/en/fleet/mercedes-v-class · ${base}/en/fleet/toyota-camry
- **Phone:** ${phones}
- **WhatsApp:** https://wa.me/${settings.whatsapp_number || SITE_CONFIG.whatsappNumber}
- **Email:** ${settings.contact_email}
- **Payment Methods:** ${settings.payment_methods}
- **Cancellation Policy:** Free cancellation up to ${settings.cancellation_hours} hours before pickup
- **Instagram:** ${settings.instagram_url || "N/A"}
- **Facebook:** ${settings.facebook_url || "N/A"}

---

## Delegations, Aviation & Wellness (priced per request)

${serviceDetails}

---

## Active Mercedes-Benz Fleet

${fleetDetails}

---

## Route & Destination Guides

${routeDetails}

---

## Editorial Guides, Comparisons & Sourced Georgia Tourism Statistics

${blogDetails}

---

## Frequently Asked Questions

${faqDetails}
`;

  return new NextResponse(markdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
