---
trigger: always_on
---

# PrimeCarGeo — rules for every agent run

## HARD GUARDRAILS (never violate)
- Do NOT change: prices, currencies/conversion logic, phone numbers, WhatsApp links,
  email addresses, URLs/routes/slugs, canonical tags, hreflang, sitemap, robots, structured
  data VALUES, or the primary H1 keywords on any page.
- Do NOT invent testimonials, reviews, stats, awards, certifications, partner logos,
  years in business, fleet details, or guarantees. If something is missing, write it to
  REVIEW_NEEDED.md instead.
- Do NOT use stock photos, AI-generated photos, or fake imagery. Use existing site images
  only; art-direct them (crop, focal point, sizing). List needed real photos in ASSETS_NEEDED.md.
- Every copy change is made in EN, RU and KA together. No language left stale.
- Do NOT add dependencies beyond fonts, unless essential and justified in the commit message.
- Do NOT break the booking form, concierge form, corporate form, or currency switcher.

## DON'T (AI-slop patterns)
- No gradient blobs, glows, glassmorphism, neon borders, or grain-for-grain's-sake.
- No emoji. No icon-in-a-rounded-square cards.
- No wall of identical cards. At most TWO card-based sections on the whole homepage.
- No "badge/pill" rows of generic trust words as decoration.
- No decorative or scroll-jacking animation. Motion must explain or confirm something.
- No more than 1 accent colour and 2 typefaces.
- No default-AI font picks (Inter, Playfair Display, Montserrat, Space Grotesk, Poppins)
  unless you justify it in writing.
- No repeated CTA wording. One PRIMARY button per section; the rest are text links.
- Banned copy: elevate, seamless, curated, crafted, bespoke, tailored, concierge-grade,
  discerning, unparalleled, "for those who notice details", "X. Y. Z." three-fragment slogans,
  em-dash-heavy rhythm, "not just X — it's Y".

## DO
- Write like a calm, precise hotel concierge: concrete facts (times, prices, routes,
  what happens next) instead of adjectives.
- Design mobile (390px) first. Thumb-reachable booking + WhatsApp at all times.
- One job and one headline per section. Vary section rhythm (full-bleed image, split layout,
  table, plain list, timeline) so the page doesn't feel stamped from one template.
- Choose fonts that support Latin + Cyrillic + Georgian (Mkhedruli) properly, with correct
  weights and line-height for each script.
- Keep WCAG AA contrast, visible focus states, real alt text, semantic headings.
- Keep Core Web Vitals healthy: sized images, priority on LCP image, no layout shift.
- Prefer deleting over adding. If a section doesn't earn its place, cut or merge it.
