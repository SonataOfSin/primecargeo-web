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

## 2. Self-Hosted Fonts (`public/fonts/`)

All fonts are self-hosted locally in `public/fonts/` so zero visitor IP addresses are transmitted to external font CDNs:

| Font Family | License | Copyright / Designer |
| :--- | :--- | :--- |
| **Cormorant Garamond** | SIL Open Font License 1.1 (OFL-1.1) | Christian Thalmann (Catharsis Fonts) |
| **Inter** | SIL Open Font License 1.1 (OFL-1.1) | Rasmus Andersson (The Inter Project Authors) |
| **JetBrains Mono** | SIL Open Font License 1.1 (OFL-1.1) | JetBrains s.r.o. |
| **Noto Serif Georgian** | SIL Open Font License 1.1 (OFL-1.1) | Google LLC |
| **Noto Sans Georgian** | SIL Open Font License 1.1 (OFL-1.1) | Google LLC |

---

## 3. Photography & Media Assets (`public/images/`)

| File | Source & License Status | Notes |
| :--- | :--- | :--- |
| `public/images/fleet-sclass.jpg` | Owner-provided Google Drive (`მანქანების სურათები`) | Real black Mercedes-Benz S-Class W223 exterior; EXIF metadata stripped. |
| `public/images/fleet-maybach.jpg` | Owner-provided Google Drive (`მანქანების სურათები`) | Real black Mercedes-Maybach S-Class Z223 exterior; EXIF metadata stripped. |
| `public/images/fleet-vclass-2026.jpg` | Owner-provided Google Drive (`მანქანების სურათები`) | Real black 2026 Mercedes-Benz V-Class side profile; EXIF metadata stripped. |
| `public/images/fleet-vclass-2025.jpg` | Owner-provided Google Drive (`მანქანების სურათები`) | Real black 2025 Mercedes-Benz V-Class exterior (`FF-010-WW`); EXIF metadata stripped. |
| `public/images/fleet-maybach-eqs.jpg` | AI-generated bespoke asset (PrimeCarGeo) | Generated specifically for the 2026 Mercedes-Maybach EQS 680 SUV listing until owner photos are uploaded. |
| `public/images/hero-vclass.jpg` | AI-generated bespoke asset (PrimeCarGeo) | Generated specifically for the Tbilisi dusk hero banner until owner night photos are uploaded. |
| `public/images/dest-tbilisi.jpg` | Contains EXIF `Copyright: Vyacheslav Argenberg` (commonly distributed under CC BY 4.0 / CC BY-SA via Wikimedia Commons, `vasiliev-photo`). | Either replace with owned/licensed photography OR verify exact CC license and display visible creator credit + license link before launch. |
| `public/images/dest-kazbegi.jpg`, `dest-kakheti.jpg`, `dest-borjomi.jpg`, `dest-batumi.jpg` | Unrecorded source/license from initial brief archive. | Replace with owned Georgia photography or licensed Unsplash/Pexels/stock imagery with recorded URLs here before launch. |

---

## 4. Trademarks

Mercedes-Benz®, Mercedes-Maybach®, S-Class®, V-Class®, and EQS® are registered trademarks of Mercedes-Benz Group AG and are used strictly as nominative fair-use descriptions of actual vehicles operated in the fleet. WhatsApp® is a registered trademark of WhatsApp LLC / Meta Platforms, Inc.
