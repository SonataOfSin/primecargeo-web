---
name: primecargeo-voice
description: Editorial copywriting and trilingual (EN/RU/KA) voice guide for PrimeCarGeo. Use whenever writing, editing, or reviewing any customer-facing text on primecargeo.com.
---

# PrimeCarGeo Voice & Copy Guide

Write like a calm, experienced hotel concierge in Tbilisi at 1:00 a.m. A guest just landed or an executive assistant is booking a delegation for tomorrow morning. They do not want mood poetry — they want to know the car, the price, what happens at arrivals, and how fast you confirm.

## 1. Audience
- **Tourists & private travelers** arriving at Tbilisi (TBS), Kutaisi (KUT), or Batumi (BUS) — often booking on a phone late at night, comparing fixed-rate reliability against airport taxis or ride-hailing apps.
- **Executives & personal assistants** arranging airport transfers, hourly city disposal, or multi-day intercity itineraries.
- **Hotels, embassies, and event agencies** looking for a single reliable operator with written rates, consistent vehicles, and consolidated invoicing.
- **Languages**: English (EN), Russian (RU), Georgian (KA). Every edit MUST ship in all three languages in the same commit.

## 2. Tone
- Calm, direct, and operational.
- Specific facts (minutes, GEL rates, passenger/bag counts, what happens next) instead of adjectives.
- Understated confidence: state what you do and what is included; never boast or hype.
- Never invent reviews, awards, years in business, partner logos, or guarantees. If a fact needs confirmation from the owner, log it in `REVIEW_NEEDED.md`.

## 3. Banned Words & AI-Slop Patterns
Never use any of these in EN (or their cliché equivalents in RU/KA):
- **Banned adjectives/verbs**: `elevate`, `seamless`, `curated`, `crafted`, `bespoke`, `tailored`, `concierge-grade`, `discerning`, `unparalleled`, `prestige/prestigious`, `composed comfort`, `unhurried`.
- **Banned structures**:
  - Three-fragment slogans: `"X. Y. Z."` (e.g. `"Fixed rates. Flights tracked. Nothing to chase."`)
  - `"Not just X — it's Y"` / `"Beyond the transfer."`
  - `"For those who notice details"` / `"Crafted for..."`
  - Em-dash-heavy rhythm (maximum one em dash per paragraph; prefer periods).
  - ALL-CAPS eyebrow labels above every heading or generic trust-word badge rows.
  - Repeated CTA wording (`Book Now` repeated on every row). One primary button per section; secondary actions are plain text links.

## 4. Sentence Rules
- **One idea per sentence.** Keep sentences under 20 words where possible.
- **Lead with the concrete fact**: time, price, location, or next step.
- **Use active voice and plain verbs**: "Your driver meets you in arrivals" instead of "Seamless meet-and-greet arrival experience."
- **Name CTAs by what happens next**: "Check availability", "Message on WhatsApp", "Request corporate rate card" — not generic "Submit" or repeated "Book Now".

## 5. Ten Before / After Rewrites (Real Lines from primecargeo.com)

| # | Before (AI slop currently on site) | After (PrimeCarGeo voice) | Why it works |
|---|---|---|---|
| 1 | `Arrive quietly. Travel beautifully.` | `Private Mercedes-Benz chauffeur in Tbilisi. Fixed rates, flights tracked.` | Replaces empty mood slogan with concrete promise. |
| 2 | `Black Mercedes-Benz chauffeur service for Tbilisi airport transfers, executive travel, and bespoke journeys across Georgia — from the capital to the Caucasus.` | `2025–2026 black Mercedes-Benz fleet for TBS airport pickups, hourly hire in Tbilisi, and intercity routes across Georgia. Fixed GEL tariffs, 60 minutes free airport wait.` | Cuts "bespoke" and "from the capital to the Caucasus"; gives verifiable facts. |
| 3 | `A black garage curated for arrival` | `Five 2025–2026 black Mercedes-Benz vehicles` | Cuts "curated"; tells the visitor the actual fleet size and model years. |
| 4 | `A chairman's office on wheels in obsidian black. Designed for boardrooms, diplomats, and discreet arrivals across Tbilisi.` | `2026 Mercedes-Benz S-Class for up to 3 passengers and 3 suitcases. Quiet rear cabin for Tbilisi airport pickups and city meetings.` | Cuts "chairman's office on wheels"; states exact capacity and use case. |
| 5 | `Beyond the transfer.` | `Chauffeur services in Georgia` | Cuts "Beyond the X" AI cliché; says plainly what the section lists. |
| 6 | `Curated Kakheti routes featuring heritage estates, qvevri cellars, and private tastings.` | `Full-day Kakheti wine routes to Sighnaghi, Telavi, and Kvareli wineries with a dedicated driver.` | Cuts "curated" and "heritage"; names actual towns and format. |
| 7 | `Fixed rates. Flights tracked. Nothing to chase.` | `Tbilisi, Kutaisi, and Batumi airport pickups` | Cuts three-fragment "X. Y. Z." rhythm; states exact airport coverage. |
| 8 | `Georgia curated, chauffeured end to end.` | `Intercity routes from Tbilisi` | Cuts "curated" and "end to end"; matches what the user is choosing. |
| 9 | `The difference is in what never goes wrong.` | `How every booking is handled` | Cuts vague slogan; introduces the concrete operational proof points. |
| 10 | `Luxury black Mercedes-Benz chauffeur service and airport transfers across Georgia. Concierge-grade detail.` + `Crafted for those who notice details.` | `Private black Mercedes-Benz chauffeur service based in Tbilisi, operating 24/7 across Georgia.` (slogan line deleted) | Cuts "concierge-grade" and "Crafted for those who notice details." |

## 6. Per-Language Notes

### Russian (RU)
- Write natural, contemporary business Russian — direct and polite (`Вы` / `ваш`), never stiff Soviet officialese and never word-for-word English calques.
- Avoid translated marketing clichés: `безупречный`, `изысканный`, `курируемый`, `премиальный уровень`, `для тех, кто ценит детали`, `больше, чем просто...`.
- Prefer concrete terms: `фиксированный тариф`, `отслеживание рейса`, `60 минут бесплатного ожидания`, `встреча с табличкой в зале прилёта`, `подтверждение в WhatsApp`.
- Watch text length: Russian strings run 15–25% longer than English. Keep button labels and table headers tight so they never wrap awkwardly at 390px.

### Georgian (KA)
- Write natural, polite Georgian (Mkhedruli) as a real Tbilisi hospitality or transport operator would speak — never literal word-for-word translation from English.
- Avoid awkward calques like `პრესტიჟული ჩამოსვლა`, `მეტი, ვიდრე მხოლოდ ტრანსფერი`, `დეტალების დამფასებლებისთვის`.
- Use natural local phrasing: `ფიქსირებული ტარიფი`, `რეისის კონტროლი`, `60 წუთი უფასო ლოდინი`, `დახვედრა აეროპორტში სახელობითი აბრით`, `დადასტურება WhatsApp-ზე`.
- Always mark newly rewritten RU and KA strings in `REVIEW_NEEDED.md` for native-speaker sign-off by the owner.
