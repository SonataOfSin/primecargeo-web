# Design reference: Prism Lux (goprismlux.com)

Purpose: a style reference for restyling PrimeCarGeo. Reference only. Do NOT reuse Prism Lux text, images, logo, or code.

Status legend: `[VERIFIED]` measured directly in a real browser via DOM/DevTools (`getComputedStyle`, `getBoundingClientRect`, stylesheets, interactive testing) or verified against Google Fonts metadata. `[UNVERIFIED]` inferred. `not determined` could not be measured directly (reason stated).

---

## 1. Source and technology

- `[VERIFIED]` Built in Framer (page generator tag reads "Framer"); the Framer gallery lists designer Ricardo Kruger, published Oct 2026, tags Hospitality and Elegant.
- `[VERIFIED]` Google Tag Manager is installed. Privacy Policy and Terms pages exist.
- `[VERIFIED]` Single-page layout with anchor navigation: `#services`, `#trust`, `#location`, `#txjhm4` (How It Works), `#rates`, `#booking`.
- `[VERIFIED]` Goal of the site: get a quote/booking request quickly; Rates calculator shows deposit vs. day-of balance, while the booking form submits a manual-confirmation quote request.
- `[VERIFIED]` Interactive Rates calculator and Booking form are custom Framer/React code components (`.plx-form` inside `#booking` is a `<div>`, not a native `<form>`, and dropdowns are custom `<button type="button">` menus rather than native `<select>` elements).
- `[VERIFIED]` Captured in a live headless Chromium browser at `1440×900` (desktop), `1024px`/`810px` (tablet), and `390×844` (mobile).

### Reference screenshots captured
*(Note: `fullPage` capture in the sandboxed webview clips to the active viewport, so full-page coverage is recorded via viewport top captures plus complete section-by-section captures at both `1440×900` and `390×844`.)*

- **Desktop (`1440×900`)**:
  - Top / Hero + Nav: `/home/sonata/.gemini/antigravity/brain/5e5919a3-cc43-421b-a1c9-864136a2a40b/browser_sandbox/screenshots/step_55_shot_1.png`
  - Hero: `/home/sonata/.gemini/antigravity/brain/5e5919a3-cc43-421b-a1c9-864136a2a40b/browser_sandbox/screenshots/step_17_shot_1.png`
  - Services (`#services`): `/home/sonata/.gemini/antigravity/brain/5e5919a3-cc43-421b-a1c9-864136a2a40b/browser_sandbox/screenshots/step_17_shot_2.png`
  - Client Trust (`#trust`): `/home/sonata/.gemini/antigravity/brain/5e5919a3-cc43-421b-a1c9-864136a2a40b/browser_sandbox/screenshots/step_17_shot_3.png`
  - Service Area (`#location`): `/home/sonata/.gemini/antigravity/brain/5e5919a3-cc43-421b-a1c9-864136a2a40b/browser_sandbox/screenshots/step_17_shot_4.png`
  - How It Works (`#txjhm4`): `/home/sonata/.gemini/antigravity/brain/5e5919a3-cc43-421b-a1c9-864136a2a40b/browser_sandbox/screenshots/step_17_shot_5.png`
  - Rates (`#rates`): `/home/sonata/.gemini/antigravity/brain/5e5919a3-cc43-421b-a1c9-864136a2a40b/browser_sandbox/screenshots/step_17_shot_6.png`
  - Booking Form (top / bottom): `/home/sonata/.gemini/antigravity/brain/5e5919a3-cc43-421b-a1c9-864136a2a40b/browser_sandbox/screenshots/step_17_shot_7.png`, `/home/sonata/.gemini/antigravity/brain/5e5919a3-cc43-421b-a1c9-864136a2a40b/browser_sandbox/screenshots/step_17_shot_8.png`
  - Footer: `/home/sonata/.gemini/antigravity/brain/5e5919a3-cc43-421b-a1c9-864136a2a40b/browser_sandbox/screenshots/step_17_shot_9.png`
- **Mobile (`390×844`)**:
  - Hero (`step_81_shot_1.png`), Services (`step_81_shot_2.png`), Trust (`step_81_shot_3.png`), Service Area (`step_81_shot_4.png`), How It Works (`step_81_shot_5.png`), Rates (`step_81_shot_6.png`), Booking (`step_81_shot_7.png`), Footer (`step_81_shot_8.png`) under `/home/sonata/.gemini/antigravity/brain/5e5919a3-cc43-421b-a1c9-864136a2a40b/browser_sandbox/screenshots/`.

---

## 2. Section order (top to bottom)

1. **Nav**: logo wordmark on the left, anchor links, one highlighted primary CTA button. `[VERIFIED]` **Not sticky/fixed** — positioned `position: absolute; top: 0; left: 0; right: 0; z-index: 5` (`77px` desktop height, `72.12px` mobile height), scrolls off-screen with the page and does not change background or blur on scroll.
2. **Hero**: small rating eyebrow/badge, stacked multi-line headline (mixing regular serif and italic gold serif), one short supporting sentence, two CTAs (solid primary + outlined secondary), full-bleed `100vh` background image with left-to-right dark gradient scrim. `[VERIFIED]` Contains a single `<img>` (`1672×941`); no crossfade or scroll parallax observed.
3. **Our Services (`#services`, light cream bg)**: five portrait-oriented photo cards in a 5-column row on desktop (1-column stack on tablet/mobile), each with uppercase micro-label, gold hairline rule, and short description.
4. **Client Trust (`#trust`, dark bg)**: 2-column split with a two-photo collage + frosted-glass `5.0` rating badge on the left, and heading, lead paragraph, and two left-bordered testimonial quotes on the right.
5. **Service Area (`#location`, light cream bg)**: 2-column split with a landscape photo + floating bottom-left location badge on the left, and a vertical list of six zone rows on the right. `[VERIFIED]` Five distinct zone images cycle/swap on interaction and timer; clicking the 6th zone row did not trigger a 6th image swap.
6. **How It Works (`#txjhm4`, light cream bg)**: three numbered step cards (`1`, `2`, `3` circular badges joined by a horizontal gold gradient connector line on desktop), followed by a dark-green CTA button.
7. **Rates (`#rates`, dark bg)**: 2-column split — left column holds custom dropdown selectors (service mode, pickup region, destination or duration) revealing a highlighted flat-fare summary card with CTA; right column holds a "Good to know" policy summary.
8. **Booking form (`#booking`, dark bg)**: 2-column split — left column (`525px`) holds the 14-control quote request form (trip details + contact details + submit + response-time note); right column holds a tall sticky portrait photo (`525×680px`) with bottom vignette.
9. **Footer (`dark bg`)**: 4-column flex row (brand wordmark + short sentence, Explore links, Legal links, Contact block) with hairline top border and bottom copyright bar.

---

## 3. Image specs seen in the source

- `[VERIFIED]` Hero: `1672 × 941` (`16:9`), rendered full-bleed inside `100vh` (`900.31px` at 1440px desktop, `844.31px` at 390px mobile).
- `[VERIFIED]` Service cards: portrait `4:5` source images (e.g., `1122 × 1402`, `3648 × 4560`), rendered at `249.85 × 478px` inside `580px` tall cards on 1440px desktop.
- `[VERIFIED]` Service-area images: landscape (`1400 × 911`, `1400 × 787`, `1400 × 933`, `1400 × 1120`).
- `[VERIFIED]` Trust section: two portrait images (`800 × 1000` and `600 × 700`) arranged in a `525 × 540px` collage container.
- `[VERIFIED]` Booking sticky image: portrait frame rendered at `525 × 680px` with `16px` border radius.

---

## 4. Copy and tone patterns (describe, don't copy)

- Short, confident headline fragments stacked on separate lines, with the final/key phrase set in italic accent serif.
- One concise benefit sentence under each section heading.
- Reassurance microcopy near every action (response time, upfront pricing, free cancellation window).
- Personal voice emphasizing accountability and direct confirmation.

---

## 5. Captured in a real browser

### Colors (`[VERIFIED]` via `:root`/`body` CSS custom properties & `getComputedStyle`)

| Token | Hex / Value | Where used |
|---|---|---|
| Page wrapper background | `#ffffff` (`#fff`) | Outer Framer wrapper (`.framer-nuD26`), covered full-bleed by alternating dark/light sections |
| Primary dark background | `#0a140e` | Nav, Hero scrim base, Client Trust, Rates, Booking, Footer (`--token-fa648394...`) |
| Light section background (alt) | `#faf5ee` | Our Services, Service Area, How It Works (`--token-323c9e61...`) |
| Dark input / surface bg | `#14241d` | Rates dropdowns & Booking form inputs (`--token-ed8b26a3...`) |
| Secondary dark surface bg | `#1a2e26` | How It Works CTA button (`--token-ef3fa097...`) |
| Light card translucent bg | `rgba(255, 255, 255, 0.55)` | How It Works step cards on `#faf5ee` |
| Primary text (on dark) | `#ffffff` | Headings & primary copy on `#0a140e` sections |
| Primary text (on light) | `#1a1208` | Headings & primary copy on `#faf5ee` sections (`--token-fa2c5148...`) |
| Secondary / muted text (on dark) | `rgba(255, 255, 255, 0.75)` (`#ffffffbf`), `0.55` (`#ffffff8c`), `0.45`, `0.35` | Lead copy, body, footer links, subtle captions on dark sections |
| Secondary / muted text (on light) | `#4a4238` (and `#4a423899` / `#4a42388c`) | Body copy & zone descriptions on `#faf5ee` sections |
| Accent (primary gold) | `#c9944a` (hover `#b8833a`) | Italic serif highlights, form labels, step circles, dots, star ratings, active borders |
| Accent (bronze on light) | `#8c6228` (also `#76593a`) | Eyebrows & uppercase service card labels on `#faf5ee` |
| Button primary bg / text | `#c9944a` / `#0a140e` (hover bg `#b8833a`) | Nav CTA, Hero primary CTA, Rates CTA, Booking submit |
| Button secondary border / text | `0.8px solid rgba(255, 255, 255, 0.2)` / `#b8833a` (transparent bg) | Hero secondary CTA |
| Borders / dividers (dark bg) | `0.8px–1px solid rgba(255, 255, 255, 0.10–0.22)` | Footer top border (`0.1`), photo frames (`0.1`), form dividers (`0.12`), inputs (`0.22`) |
| Borders / dividers (light bg) | `0.8px solid rgba(26, 46, 38, 0.10)` | Service Area photo/list rows, How It Works cards |
| Gold gradient hairline dividers | `linear-gradient(90deg, #c9944a00 0%, #c9944a 50%, #c9944a00 100%)` | `1px` section dividers (`opacity: 0.6`) and How It Works connector (`#c9944a33 → #c9944a99 → #c9944a33`) |
| Overlay gradient on Hero image | `linear-gradient(90deg, #0a140e 2%, #0a140e9e 47.41%, #0a140e0d 73.28%)` (desktop); `21.98% / 59.48% / 73.71%` (tablet) | Full-bleed hero readability scrim |
| Overlay gradient on Booking photo | `linear-gradient(#0a140e00 50%, #0a140e80 100%)` | Bottom vignette on sticky booking image |
| Validation error border | `#e05c5c` (`rgb(224, 92, 92)`) | Empty required fields in Booking form |

### Typography (`[VERIFIED]` via `@font-face` & CSS presets at 1440px and 390px)

| Role | Font family | Weight | Size (desktop / mobile) | Line height | Letter spacing |
|---|---|---|---|---|---|
| Hero headline (regular) | `Fraunces Variable`, serif (`wght 200`, `opsz 9`, `WONK 1`) | 400 (var 200) | `95px` / `32px` (tablet `76px`) | `95px` / `32px` (`1.0`) | `-4.8px` / `-0.8px` |
| Hero headline (italic accent) | `Fraunces`, serif (`italic`) | 300 | `95px` / `32px` (tablet `76px`) | `95px` / `32px` (`1.0`) | `-1.5px` |
| Section heading (large: Services, Area, How It Works) | `Fraunces`, serif | 300 | `60px` / `38px` (tablet `48px`) | `1.15em` | `-0.01em` |
| Section heading (medium: Trust, Rates, Booking) | `Fraunces`, serif (normal + italic) | 300 | `54px` / `35px` (tablet `43px`) | `1.1em` | `-0.01em` |
| Step heading (`h3`) | `Fraunces`, serif | 300 | `28px` / `28px` | `1.2em` | `-0.01em` |
| Eyebrow / small label | `Manrope Variable`, sans-serif (`wght 300`, uppercase) | 400 (var 300) | `10px` / `12px` | `15px` / `18px` (`1.5`) | `2px` |
| Service card label | `Manrope`, sans-serif (uppercase) | 700 | `10px` / `11px` | `1.4em` | `1.5px` |
| Form field label | `Manrope`, sans-serif (uppercase) | 600 | `12px` / `12px` | `not determined` (inline) | `0.06em` |
| Body (Hero / Service cards) | `Manrope`, sans-serif | 300 | `17px` / `16px` | `27px` | `0em` |
| Body (Sections / Quotes) | `Manrope`, sans-serif | 400 | `15px` / `15px` (zone/author `13px` mobile) | `26px` / `1.6em` | `0em` |
| Button (CTA) | `Manrope`, sans-serif (uppercase) | 500 (form submit `700`) | `13px` / `13px` (tablet `10px`; submit `14px`) | `13px` (`1.0`) | `1px` (submit `0.12em`) |
| Nav links | `Manrope`, sans-serif | 400 | `13px` / `13px` | `20px` | `0px` |

#### Georgian & Cyrillic script support (`[VERIFIED]` against Google Fonts)

| Reference font | Latin | Cyrillic | Georgian (Mkhedruli) | Closest Google Fonts / PrimeCarGeo alternative |
|---|---|---|---|---|
| `Fraunces` / `Fraunces Variable` | Yes | **No** | **No** | **Keep `Noto Serif` (`latin`, `cyrillic`, add `300`/`400`/`500` + `italic`) + `Noto Serif Georgian` (`georgian`)** already in `src/lib/fonts.ts` for seamless 3-script parity; optionally evaluate `Cormorant Garamond` (`latin`, `cyrillic`, `300`/`400` italic) for EN/RU paired with `Noto Serif Georgian` for KA if softer editorial contrast is desired. |
| `Manrope` / `Manrope Variable` | Yes | Yes | **No** | **Option A (recommended, zero mismatch):** Keep `Noto Sans` (`latin`, `cyrillic`) + `Noto Sans Georgian` (`georgian`) already in `src/lib/fonts.ts` (adding weight `300` & `600`). **Option B:** `Manrope` (EN/RU) + `Noto Sans Georgian` (KA) or `FiraGO` (single family covering Latin + Cyrillic + Georgian). |
| `Bodoni Moda` (loaded, secondary) | Yes | **No** | **No** | Do not adopt; covered by the display serif choice above. |
| `Inter` (Framer fallback) | Yes | Yes | **No** | Do not adopt (explicitly disallowed by PrimeCarGeo rules). |

*(Note: PrimeCarGeo also preserves its self-hosted `noto-sans-lari.woff2` (`U+20BE`) for crisp `₾` rendering across all scripts.)*

### Layout and spacing (`[VERIFIED]`)

- **Breakpoints in stylesheets**:
  - Desktop: `>= 1440px` (and `>= 1200px` for secondary presets)
  - Tablet: `810px – 1439.98px` (and `810px – 1199px`)
  - Mobile: `<= 809.98px`
- **Max content widths**:
  - Nav & Hero outer: `1440px` (Hero text stack `1200px`)
  - Main section inner containers (Services, Trust, Service Area, How It Works, Rates, Booking, Dividers): `1360px`
  - Rates intro copy: `720px`
  - Footer inner: `1201px` (`800px` tablet)
- **Side padding**:
  - Desktop (`1440px`) & Tablet (`1024px`, `810px`): `40px` left/right (Hero inner stack adds `40px` = `80px` total text inset)
  - Mobile (`390px`): `24px` left/right on Hero, Trust, Service Area, How It Works, Rates, Booking, Footer (`40px` on Services card wrapper)
- **Vertical section padding**:
  - Desktop (`1440px`): Hero `96px` top/bottom (`100vh`); all main sections `112px` top/bottom; Footer `80px` top/bottom (copyright bar `20px`)
  - Mobile (`390px`): Hero `0 24px 64px` (bottom-aligned `100vh`); main sections `112px 24px` (Services inner `64px 0`); Footer `64px 24px 40px`
- **Grid columns & gaps**:
  - Services: 5-column flex row (`gap: 24px`, card internal `gap: 16px`) → 1 column (`gap: 100px`) on tablet/mobile
  - Trust: 2-column flex (`gap: 80px`, `525px` collage + `525px` quotes) → stacked (`gap: 40px`)
  - Service Area: 2-column flex (`gap: 100px` desktop, `24px` tablet/mobile; right list `406px`)
  - How It Works: 3-column horizontal row (`justify-content: space-between`) → stacked (`gap: 60px`)
  - Rates: 2-column split (`648.62px` each on 1440px, `56px` vertical header gap) → stacked
  - Booking: 2-column split (`525px` form + `525×680px` sticky image) → stacked (`gap: 48px`)
  - Footer: 4-column flex (`justify-content: space-between`) → wraps at `800px` → stacked (`gap: 40px`)
- **Border radii**:
  - Primary/secondary CTA buttons: `4px`
  - Rates & Booking submit buttons: `6px`
  - Form inputs, textareas, dropdown triggers: `8px`
  - Rates calculator & Good to Know cards: `10px`
  - Trust `5.0` glass badge & Service Area image badge: `12px`
  - Service cards/images, Trust photos, Service Area photo, How It Works cards, Booking photo: `16px`
  - Step circle badges & zone indicator dots: full circle (`9999px` / `26843500px`)

### Motion (`[VERIFIED]` observed behavior; compiled Framer Motion internal curves marked `not determined`)

| Element | Trigger | What moves | Duration | Easing | Delay / stagger |
|---|---|---|---|---|---|
| Hero headline & stack | Load | Opacity / transform reveal (`will-change: transform`, settles to `opacity: 1; transform: none`) | `not determined` (compiled Framer Motion bundle) | `not determined` | `not determined` |
| Hero image | Scroll / Load | Static (`1` image, no crossfade, no scroll parallax observed at `450px` scroll) | N/A | N/A | N/A |
| Nav on scroll | Scroll | None — `position: absolute`, scrolls out of view; no bg/blur/height change | N/A | N/A | N/A |
| Service cards | Hover | Inner image scales to `scale(1.10044)` inside `overflow: clip` | `not determined` (Framer Motion spring/tween) | `not determined` | `0ms` |
| Trust exterior photo | Scroll / Hover | Image scales to `scale(1.10032)` (`will-change: transform`) | `not determined` | `not determined` | `0ms` |
| Service-area list & image | Click / Timer | Swaps landscape photo & floating badge across 5 zones (6th row did not swap image) | `not determined` | `not determined` | Timer/interactive |
| Primary buttons | Hover | Background `#c9944a → #b8833a` (`transition: background 0.2s` on form/rates buttons) | `200ms` | default `ease` | `0ms` |
| Secondary button & nav links | Hover | No background/border mutation observed | N/A | N/A | N/A |
| Form inputs & dropdowns | Focus / Open | Border color (`0.2s`), background (`0.2s`), dropdown caret `transform` (`0.2s`) | `200ms` | default `ease` | `0ms` |
| Section reveals (`#location`, `#txjhm4`, `#booking`) | Scroll into view | Lazy hydration + opacity/transform reveal (`will-change: transform`) | `not determined` (compiled Framer Motion) | `not determined` | `not determined` |

- `[VERIFIED]` **Smooth scrolling / inertia (Lenis)**: None (`html`/`body` have no Lenis or `scroll-behavior` inertia rules).
- `[VERIFIED]` **Preloader**: None.
- `[VERIFIED]` **Custom cursor**: None active (only Framer's unused `.framer-cursor-none` utility class in CSS).
- `[VERIFIED]` **Parallax**: None observed on hero background image on scroll.
- `[VERIFIED]` **`prefers-reduced-motion`**: **Not respected** (`0` `@media (prefers-reduced-motion)` rules in page stylesheets). PrimeCarGeo **must** add proper `prefers-reduced-motion` support.

### Form & Rates behavior (`[VERIFIED]`)

- **Rates calculator (`#rates`)**:
  - Built with custom `<button type="button">` dropdowns + absolute `<div>` option menus (`bg: #14241d`, `border: 1px solid rgba(255,255,255,0.22)`, `border-radius: 8px`).
  - Three modes: Transfer (reveals 2-column Pickup Region + Destination dropdowns), City point-to-point (immediate flat fare), and Chauffeur as directed (reveals Duration dropdown: 2/4/6/8 hours).
  - Selecting a route/mode reveals a highlighted result box (`rgba(201, 148, 74, 0.06)` bg, `1px solid rgba(255,255,255,0.12)` border, `10px` radius) showing total price, deposit/day-of split, and a full-width `#c9944a` CTA button.
- **Booking form (`.plx-form` inside `#booking`)**:
  - 14 controls: `Date *` (`<input type="date">`, `color-scheme: dark`), `Time *` split into 3 custom dropdown buttons (`Hr`, `Min` in 5-min steps, `AM/PM`), `Pickup Location *` (`text`), `Drop-off Location *` (`text`), `Service Type *` (custom dropdown), `Passengers *` (custom dropdown), `Luggage` (optional custom dropdown), `Special Requests` (`<textarea>`, `min-height: 72px`), `Full Name *` (`text`), `Email *` (`email`), `Phone *` (`tel`), and full-width submit `<button>`.
  - **Focus style**: border transitions (`0.2s`) from `rgba(255, 255, 255, 0.22)` to `#c9944a` with `outline: none` *(for PrimeCarGeo, retain a visible `:focus-visible` ring for WCAG AA keyboard accessibility)*.
  - **Validation style**: submitting with empty required fields prevents submission, sets `border: 1px solid #e05c5c` on empty required controls, and renders a single red summary message above the submit button. Email format was not rejected while other fields were empty (non-empty check only on that pass).
  - **Success state**: `not determined` (intentionally did not submit a live production quote request to avoid sending spam to a third-party business).

---

## 6. PrimeCarGeo constraints (these override the reference)

- Languages: EN / KA / RU. Currencies: GEL / EUR / USD (live conversion via Frankfurter only).
- Keep the previous color palette (black-based), not the cypress-green one.
- Fleet: five black Mercedes entries; single-vehicle showroom; "Request this vehicle" must preselect the vehicle in booking.
- Real photos only, no AI-generated images, no invented prices or specs, fixed GEL prices unchanged.
- Booking is a request with manual confirmation.
- Work on a new branch; no merging without review.
