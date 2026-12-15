# SEO & Make.com Content Automation (`primecargeo.com`)

Operational reference for automated IndexNow pings (Bing & Yandex), GitHub PR blog publishing (`content/blog/{en,ru,ka}/<slug>.mdx`), and RSS-triggered social / Google Business Profile distribution.

---

## 1. IndexNow Instant Indexing (Bing & Yandex)

- **Host:** `primecargeo.com`
- **IndexNow Key:** `e8a9c4b7d2f14e6a9c3b8d1f5e7a2c4d`
- **Verification File (in `public/`):** `public/e8a9c4b7d2f14e6a9c3b8d1f5e7a2c4d.txt`
- **Live Key Location:** `https://primecargeo.com/e8a9c4b7d2f14e6a9c3b8d1f5e7a2c4d.txt`
- **API Endpoint:** `https://api.indexnow.org/indexnow`

### Make.com HTTP Module (`POST` Batch Submission)

Trigger this request after a Vercel production deployment succeeds (`deployment.succeeded` webhook or RSS poll). Always submit final `200 OK` canonical URLs without trailing slashes (never root `/`).

- **Method:** `POST`
- **URL:** `https://api.indexnow.org/indexnow`
- **Headers:** `Content-Type: application/json; charset=utf-8`
- **Body:**

```json
{
  "host": "primecargeo.com",
  "key": "e8a9c4b7d2f14e6a9c3b8d1f5e7a2c4d",
  "keyLocation": "https://primecargeo.com/e8a9c4b7d2f14e6a9c3b8d1f5e7a2c4d.txt",
  "urlList": [
    "https://primecargeo.com/en/blog/your-new-article-slug",
    "https://primecargeo.com/ru/blog/your-new-article-slug",
    "https://primecargeo.com/ka/blog/your-new-article-slug"
  ]
}
```

Expected responses: `200 OK` or `202 Accepted`.

---

## 2. Trilingual Blog File Contract (`content/blog/{en,ru,ka}/<slug>.mdx`)

All `/en/blog`, `/ru/blog`, and `/ka/blog` pages load automatically at build/ISR time from:

```text
content/blog/
├── en/<slug>.mdx
├── ru/<slug>.mdx
└── ka/<slug>.mdx
```

No TypeScript edits are needed when adding a new article. Committing the three `<slug>.mdx` files via a Make.com GitHub PR automatically updates:
- `/en/blog/<slug>`, `/ru/blog/<slug>`, `/ka/blog/<slug>` (with self-referencing canonicals & reciprocal `hreflang`)
- `/en/blog`, `/ru/blog`, `/ka/blog` index pages
- `Article` + `FAQPage` + `BreadcrumbList` JSON-LD
- `/sitemap.xml`
- `/rss.xml`, `/en/rss.xml`, `/ru/rss.xml`, `/ka/rss.xml`
- `/llms.txt` and `/llms-full.txt`

### Required & Optional Frontmatter Template

```mdx
---
title: "SEO Meta Title Under 60 Chars | PrimeCarGeo"
description: "140–160 char meta description with concrete Georgia route or tariff facts."
slug: "example-georgia-route-guide"
date: "2026-12-15T00:00:00Z"
dateModified: "2026-12-15T00:00:00Z"
locale: "en"
headline: "H1 Article Headline Displayed on the Page"
category: "Route Guide"
readingTime: "5 min read"
image: "/images/dest-kazbegi.jpg"
imageAlt: "Descriptive alt text matching the actual photograph"
answerFirst: "2–3 sentence direct summary shown in the Key Takeaway box at the top of the article."
ctaLabel: "Check Fleet Availability"
ctaHref: "/#book"
keywords:
  - "primary keyword"
  - "secondary route keyword"
relatedRoutes:
  - "tbs-airport-to-gudauri-transfer"
  - "tbilisi-airport-transfer"
faq:
  - q: "First route-specific question?"
    a: "Direct factual answer matching PrimeCarGeo tariffs and policies."
  - q: "Second question?"
    a: "Direct factual answer."
sources:
  - "Roads Department of Georgia (georoad.ge)"
---

## First Section Heading

First paragraph with concrete distances, travel times, and verified GEL vehicle tariffs.

Second paragraph keeping sentences direct and operational.

## Second Section Heading

Additional paragraphs or a standard Markdown pipe table (`| Col A | Col B |`).
```

### Guardrails for Automated Copy Prompts
- Keep every article trilingual (`en`, `ru`, `ka`) using the same `<slug>.mdx`.
- Reference only existing images under `public/images/` (never external hotlinks or stock URLs).
- Use verified published tariffs only (`100 ₾` Camry Hybrid TBS / `350–400 ₾` V-Class TBS / `500 ₾` S-Class TBS / `800 ₾` Maybach TBS; `350 ₾` / `1,350 ₾` / `1,500 ₾` / `2,500 ₾` Full Day up to 9h; intercity one-way quotes confirmed in writing).
- Never invent customer reviews, star ratings, awards, or unverified guarantees.

---

## 3. RSS & Sitemap Endpoints for Make.com Triggers

- **Primary / English RSS 2.0:** `https://primecargeo.com/rss.xml` (alias: `https://primecargeo.com/en/rss.xml`)
- **Russian RSS 2.0:** `https://primecargeo.com/ru/rss.xml`
- **Georgian RSS 2.0:** `https://primecargeo.com/ka/rss.xml`
- **Canonical XML Sitemap:** `https://primecargeo.com/sitemap.xml`
