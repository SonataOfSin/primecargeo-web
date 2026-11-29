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

## 3. Photography & Media Assets (`public/images/`) — ACTION REQUIRED BEFORE LAUNCH

Per `PrimeCarGeo Wix Website Brief.docx`, the bundled starter photographs in `public/images/` were carried over from the prototype archive without recorded commercial licenses and **must be replaced or licensed prior to public launch**:

| File | Audit Finding | Pre-Launch Action |
| :--- | :--- | :--- |
| `public/images/dest-tbilisi.jpg` | Contains EXIF `Copyright: Vyacheslav Argenberg` (commonly distributed under CC BY 4.0 / CC BY-SA via Wikimedia Commons, `vasiliev-photo`). | Either replace with owned/licensed photography OR verify exact CC license and display visible creator credit + license link. |
| `public/images/fleet-maybach.jpg` | Unrecorded license; foreign street signage; camera GPS/EXIF metadata stripped during audit; currently reused as placeholder for Maybach EQS 680 SUV. | Replace via `/admin` → **Fleet Manager** with owned photography of your black Maybach S-Class & EQS 680 SUV. |
| `public/images/fleet-sclass.jpg` | Unrecorded license; foreign street signage. | Replace via `/admin` → **Fleet Manager** with owned photography of your black S-Class. |
| `public/images/fleet-vclass.jpg` | Unrecorded license; dark grey vehicle with German plate. | Replace via `/admin` → **Fleet Manager** with owned photography of your black 2026 V-Class. |
| `public/images/hero-vclass.jpg` | Flagged in brief as possibly AI-generated / older generation; reused on 2025 V-Class. | Replace with real Tbilisi night photography of your black V-Class. |
| `public/images/dest-kazbegi.jpg`, `dest-kakheti.jpg`, `dest-borjomi.jpg`, `dest-batumi.jpg` | Unrecorded source/license. | Replace with owned Georgia photography or licensed Unsplash/Pexels/stock imagery with recorded URLs here. |

---

## 4. Trademarks

Mercedes-Benz®, Mercedes-Maybach®, S-Class®, V-Class®, and EQS® are registered trademarks of Mercedes-Benz Group AG and are used strictly as nominative fair-use descriptions of actual vehicles operated in the fleet. WhatsApp® is a registered trademark of WhatsApp LLC / Meta Platforms, Inc.
