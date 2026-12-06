# PrimeCarGeo — Third-Party Licenses & Asset Attributions

Last audited: November 29, 2026

---

## 1. Software Dependencies (`package.json`)

All direct runtime and build dependencies use permissive open-source licenses. **Zero GPL / AGPL / copyleft packages** are declared in `package.json`:

| Package | License | Usage |
| :--- | :--- | :--- |
| `next` | MIT | Web framework & App Router |
| `react`, `react-dom` | MIT | UI runtime |
| `lucide-react` | ISC | Interface icons |
| `nodemailer` | MIT-0 | Optional SMTP email transport |
| `tailwindcss`, `@tailwindcss/postcss` | MIT | Styling engine |
| `typescript` | Apache-2.0 | Static type checking |
| `@types/node`, `@types/react`, `@types/react-dom`, `@types/nodemailer` | MIT | TypeScript definitions |

---

## 2. Self-Hosted Fonts (`src/app/fonts/` & `next/font/google`)

All fonts are served locally via `next/font` so zero visitor IP addresses are transmitted to external font CDNs:

| Font Family | License | Copyright / Designer |
| :--- | :--- | :--- |
| **Noto Serif** & **Noto Sans** (EN/RU via `next/font/google`) | SIL Open Font License 1.1 (OFL-1.1) | Google LLC |
| **Noto Serif Georgian** & **Noto Sans Georgian** (KA via `next/font/google`) | SIL Open Font License 1.1 (OFL-1.1) | Google LLC |
| **`src/app/fonts/noto-sans-lari.woff2`** (`U+20BE` Lari `₾` subset of Noto Sans) | SIL Open Font License 1.1 (OFL-1.1) | Google LLC |

---

## 3. Photography & Media Assets (`public/images/`)

| File | Source & License Status | Notes |
| :--- | :--- | :--- |
| `public/images/fleet-sclass.jpg` | AI-generated bespoke asset (PrimeCarGeo) | Bespoke 3:2 Tbilisi executive courtyard S-Class W223 visual. |
| `public/images/fleet-maybach.jpg` | AI-generated bespoke asset (PrimeCarGeo) | Bespoke 3:2 Tbilisi heritage mansion Maybach S-Class Z223 visual. |
| `public/images/fleet-vclass-2026.jpg` | AI-generated bespoke asset (PrimeCarGeo) | Bespoke 3:2 Georgian mountain highway 2026 V-Class visual. |
| `public/images/fleet-vclass-2025.jpg` | AI-generated bespoke asset (PrimeCarGeo) | Bespoke 3:2 Tbilisi airport arrivals 2025 V-Class visual. |
| `public/images/fleet-maybach-eqs.jpg` | AI-generated bespoke asset (PrimeCarGeo) | Generated specifically for the 2026 Mercedes-Maybach EQS 680 SUV listing until owner photos are uploaded. |
| `public/images/hero-vclass.jpg` | Owner photography (PrimeCarGeo) | Real photograph outside Tbilisi International Airport (TBS) Arrivals/Departures showing V-Class & S-Class (license plates blurred). |
| `public/images/dest-tbilisi.jpg` | Contains EXIF `Copyright: Vyacheslav Argenberg` (commonly distributed under CC BY 4.0 / CC BY-SA via Wikimedia Commons, `vasiliev-photo`). | Either replace with owned/licensed photography OR verify exact CC license and display visible creator credit + license link before launch. |
| `public/images/dest-kazbegi.jpg`, `dest-kakheti.jpg`, `dest-borjomi.jpg`, `dest-batumi.jpg` | Unrecorded source/license from initial brief archive. | Replace with owned Georgia photography or licensed Unsplash/Pexels/stock imagery with recorded URLs here before launch. |

---

## 4. Trademarks

Mercedes-Benz®, Mercedes-Maybach®, S-Class®, V-Class®, and EQS® are registered trademarks of Mercedes-Benz Group AG and are used strictly as nominative fair-use descriptions of actual vehicles operated in the fleet. WhatsApp® is a registered trademark of WhatsApp LLC / Meta Platforms, Inc.
