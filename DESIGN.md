# PrimeCarGeo Design System (`DESIGN.md`)

Design tokens and visual rationale for `primecargeo.com`.
Direction: **Private-bank / boutique-hotel calm** — the clarity and restraint of an established Tbilisi operator you trust at a 2:00 a.m. airport arrival. Never nightclub, never generic black-and-gold luxury template.

---

## 1. Colour Palette (Warm Near-Black + Limestone Off-White + 1 Sampled Accent)

The previous `#c49b54` default gold is retired. The single accent hue (**Caucasus Cypress**, ~152° muted green-slate) is sampled directly from the site's own photography: courtyard foliage in `fleet-maybach.jpg`, the Mtkvari hillside in `dest-tbilisi.jpg`, and highland slopes in `dest-kazbegi.jpg`.

All foreground/background pairs are verified for **WCAG 2.1 AA** (≥ 4.5:1 normal text, ≥ 3:1 large text/UI):

| Token | Value | Role | Verified Contrast |
|---|---|---|---|
| `--color-ink` | `#11100E` | Primary dark canvas (warm obsidian asphalt) | — |
| `--color-ink-elevated` | `#191714` | Elevated dark surface (panels, booking bar) | — |
| `--color-ink-surface` | `#221F1B` | Interactive surface / hover fill on dark | — |
| `--color-paper` | `#F5F2EB` | Warm off-white canvas (Tbilisi limestone) | `17.01:1` vs `--color-ink` |
| `--color-paper-muted` | `#EBE6DC` | Secondary light surface / table stripe | — |
| `--color-accent` | `#2C4A3E` | Primary accent on light; primary button fill on dark/light (Caucasus Cypress Deep) | `8.71:1` vs `--color-paper` |
| `--color-accent-hover` | `#243E34` | Accent hover state | `10.36:1` vs `--color-paper` |
| `--color-accent-light` | `#8EA99A` | Accent text, active tabs, and focus ring on dark surfaces (Caucasus Cypress Mist) | `7.51:1` vs `--color-ink`, `7.06:1` vs `--color-ink-elevated` |
| `--color-text-light` | `#F5F2EB` | Primary text on dark | `17.01:1` on `--color-ink` |
| `--color-text-light-secondary` | `#DDD8CE` | Body copy on dark | `13.39:1` on `--color-ink` |
| `--color-text-light-muted` | `#A6A096` | Secondary labels/captions on dark | `7.33:1` on `--color-ink` |
| `--color-text-light-dim` | `#969086` | Tertiary metadata on dark | `5.65:1` on `--color-ink-elevated` |
| `--color-text-dark` | `#11100E` | Primary text on light | `17.01:1` on `--color-paper` |
| `--color-text-dark-muted` | `#4A4640` | Secondary copy/captions on light | `8.38:1` on `--color-paper` |
| `--color-border-dark` | `rgba(245, 242, 235, 0.14)` | Crisp 1px hairline rule on dark | — |
| `--color-border-light` | `rgba(17, 16, 14, 0.14)` | Crisp 1px hairline rule on light | — |
| `--color-error` | `#B82B2B` | Form validation error on light | `5.9:1` on `--color-paper` |
| `--color-error-text` | `#F59B9B` | Form validation error on dark | `8.4:1` on `--color-ink` |

**Rules:**
- Zero gradients as decoration, zero glows, zero glassmorphism, zero neon borders.
- Surface alternation creates section rhythm: dark hero & fleet → light off-white pricing/routes → dark dispatch/corporate → light FAQ/contact.

---

## 2. Typography (2 Typeface Families, Full Latin + Cyrillic + Georgian Mkhedruli)

Previously the site loaded 3 families including `Inter` (banned default-AI font) and `JetBrains Mono` (3rd typeface). We consolidate to **2 unified families** with native, optically matched **Latin + Cyrillic + Georgian (Mkhedruli)** coverage via `next/font/google`:

1. **Display / Editorial Headings (`--font-display`)**:
   - `Noto Serif` (Latin + Cyrillic, weights `400`, `500`, `600`) + `Noto Serif Georgian` (Mkhedruli, weights `400`, `500`, `600`).
   - Rationale: Authoritative, calm serif with identical x-height, stroke modulation, and proportions across EN, RU, and KA — no jarring script-fallback jump in Georgian, and far more grounded than high-contrast fashion serifs.
   - Tracking: `-0.025em` for Latin/Cyrillic display headings; `0em` for Georgian (`[lang="ka"]`) so Mkhedruli ascenders/descenders never crowd.
2. **Body / UI / Tabular Numbers (`--font-body`)**:
   - `Noto Sans` (Latin + Cyrillic, weights `400`, `500`, `600`) + `Noto Sans Georgian` (Mkhedruli, weights `400`, `500`, `600`).
   - Rationale: Clean humanist sans-serif with native OpenType `tabular-nums` (`font-variant-numeric: tabular-nums`) for prices, times, and passenger counts — removing the need for a 3rd monospace font.
   - Line-height: `1.55` for EN/RU body; `1.65` for KA (`[lang="ka"]`) to accommodate Mkhedruli tall ascenders/descenders.

### Type Scale
| Role | Mobile (390px) | Desktop (1440px) | Weight | Line-Height |
|---|---|---|---|---|
| Hero Display (`h1` / headline) | `2rem` (32px) | `3.25rem` (52px) | 500 | 1.12 (KA: 1.22) |
| Section Heading (`h2`) | `1.625rem` (26px) | `2.375rem` (38px) | 500 | 1.18 (KA: 1.28) |
| Subsection (`h3`) | `1.125rem` (18px) | `1.375rem` (22px) | 500 | 1.3 |
| Body Lede | `1rem` (16px) | `1.0625rem` (17px) | 400 | 1.6 (KA: 1.7) |
| Body | `0.9375rem` (15px) | `1rem` (16px) | 400 | 1.55 (KA: 1.65) |
| Meta / Table Label | `0.8125rem` (13px) | `0.8125rem` (13px) | 500 | 1.4 |

*Note:* Avoid tracked-out ALL-CAPS eyebrow labels above every heading; use sentence-case section labels only where they aid navigation.

---

## 3. Spacing, Layout & Radii
- **8px spacing grid**: `--space-1: 8px`, `--space-2: 16px`, `--space-3: 24px`, `--space-4: 32px`, `--space-6: 48px`, `--space-8: 64px`, `--space-12: 96px`.
- **Container max-width**: `1200px` (`max-w-[75rem]`) with `20px` mobile / `32px` desktop horizontal padding.
- **Radii**: `--radius-none: 0px` for editorial imagery and architectural rules; `--radius-sm: 2px` for interactive controls (inputs, buttons) so touch targets read cleanly without SaaS pill/rounded-card bloat.
- **Touch targets**: Minimum `44px × 44px` on all mobile buttons, links, inputs, and selectors.
- **Section rhythm** (at most 2 card-based sections on the entire homepage; zero walls of identical cards):
  1. Hero: Asymmetric full-bleed dark photograph + left-aligned headline/promise + inline compact booking widget + equal-weight WhatsApp action.
  2. Fleet: Single large editorial vehicle stage + compact 5-vehicle selector bar + plain spec list (prices shown once).
  3. Pricing & Airport Tariffs: Clean structured table (stacked cards on 390px mobile) with ONE primary CTA beneath.
  4. Services: Two-column plain text list with hairline dividers (no cards, no icons in boxes).
  5. Destinations / Intercity Routes: Editorial asymmetric feature + compact route list with travel time and starting GEL fare (no 5-card grid).
  6. Why PrimeCarGeo & Dispatch Protocol: 3 concrete proof points + 4-step horizontal/vertical dispatch timeline.
  7. Corporate & FAQ: Split layout for corporate accounts; clean accordion for FAQ (including the Maybach hourly-vs-full-day explanation).
  8. Direct Contact & Minimal Footer (no slogan line).

---

## 4. Motion
- **Functional only**: Transitions confirm user actions (button hover/active, tab/vehicle switch, FAQ expand, form step transition).
- **Removed**: Hero Ken Burns `.hero-zoom` (3.6s), `.hero-enter` load fade, scroll-triggered `<Reveal>` slide-ups across sections.
- **Durations**: `--duration-fast: 150ms`, `--duration-base: 200ms`, `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`.
- Always respect `prefers-reduced-motion: reduce`.
