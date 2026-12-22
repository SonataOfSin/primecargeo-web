# Real Photography & Fleet Galleries (`ASSETS_NEEDED.md`)

## Implemented from Google Drive (`public/images/fleet/`)

Real Tbilisi vehicle photography extracted from Google Drive (`მანქანების სურათები`) and local `website-photos/`, watermark-cropped and standardized to `1600×1000` (`16:10`):

- **`public/images/fleet/maybach-s-class/` (Mercedes-Maybach S-Class Z223)**:
  - `exterior-front.jpg`, `rear-lounge.jpg`, `rear-cabin-night.jpg`, `rear-cabin-day.jpg`, `airport-tarmac.jpg`, `hotel-arrival.jpg` (5-photo `"Inside the Maybach"` gallery + primary fleet stage).
- **`public/images/fleet/maybach-eqs/` (`SO-001-IT`, Mercedes-Maybach EQS 680 SUV)**:
  - `exterior-front.jpg`, `rear-lounge-left.jpg`, `rear-lounge-right.jpg`, `cabin-center.jpg`, `exterior-profile.jpg`, `exterior-rear.jpg` (5-photo `"Inside the Maybach EQS"` gallery + primary fleet stage).
- **`public/images/fleet/s-class/` (`LE-555-EE`, Mercedes-Benz S-Class W223)**:
  - `exterior-front.jpg`, `exterior-rear.jpg`, `rear-cabin-recline.jpg`, `rear-seats.jpg`, `cockpit.jpg` (5-photo `"Inside the S-Class"` gallery + primary fleet stage).
- **`public/images/fleet/v-class-2026/` (`FF-333-WW`, 2026 V 300 d Exclusive)**:
  - `exterior-front.jpg`, `exterior-profile.jpg` (from `FF-333-WW`), plus `captain-seats.jpg`, `conference-table.jpg`, `cockpit.jpg`, `luggage-bay.jpg` (unwrapped W447 MBUX facelift interior from `2025 V class` — replace with `FF-333-WW` cabin shots if interior trim differs).
- **`public/images/fleet/v-class-2025/` (`FF-010-WW`, 2025 V-Class 2nd Unit)**:
  - `exterior-front.jpg`.

## Pending Real Photos Needed

| # | Shot Description | Target Directory / File | Notes / Source Status |
|---|---|---|---|
| 1 | **2026 V-Class (`FF-333-WW`) Unwrapped Cabin Shots (Optional)** | `public/images/fleet/v-class-2026/` | Drive's `20260714_*` delivery photos still had protective plastic on seats, so unwrapped MBUX W447 facelift interior photos from `v class 2025` are used meanwhile. |
| 2 | **Hero Airport Fleet Arrival Photo** | `public/images/hero-vclass.jpg` | **Installed:** Real owner photograph (`813×633`, V-Class & S-Class at Tbilisi Airport). Optionally supply a higher-resolution `>= 1600px` wide landscape original later for sharper desktop rendering. |
| 3 | **Regional Route & Destination Locations** | `dest-tbilisi.jpg`, `dest-kazbegi.jpg`, `dest-kakheti.jpg`, `dest-borjomi.jpg`, `dest-batumi.jpg` | Real Tbilisi, Kazbegi, Kakheti, Borjomi, and Batumi location/vehicle photos (`3:2` `>= 1600×1067` or `1440×960` center-safe for `4:3`/`16:10`, or `4:3` `>= 1400×1050` with OG height updated). **Note:** `dest-kazbegi.jpg` and `dest-kakheti.jpg` also appear in the homepage Services section (`src/components/ServicesSection.tsx`), and all five appear in Destinations and `/[locale]/routes/[slug]`. |
| 4 | **Resort & Airport Arrival Photos (Optional)** | `public/images/routes/` | Optional owner photos of black V-Class / S-Class / Maybach outside Gudauri ski lifts, Kutaisi Airport (KUT) arrivals, Rooms Hotel Kazbegi driveway, Tsinandali Estate gate, and Lopota Lake Resort entrance (`16:10` or `16:8`, `>= 1600×1000`). Until supplied, these 5 route pages use verified existing fleet and destination photographs. |
| 5 | **Mercedes-Benz Sprinter** | `public/images/fleet/sprinter/` | Exterior and cabin photos. The vehicle exists as a hidden draft in the admin panel and cannot be shown without a photo. |
| 6 | **Delegation, Motorcade and Summit Photos** | `public/images/services/` | Real motorcade, conference or VIP terminal photos. `/delegations` uses the V-Class conference table meanwhile. |
| 7 | **Jet and Helicopter Photos** | `public/images/services/` | Photos from real flights, with the operator's permission. `/aviation` uses the Maybach at the airport meanwhile. |
| 8 | **Wellness Photos** | `public/images/services/` | Photos of a resort, spa or spring, with the property's permission. `/wellness` uses `dest-kazbegi.jpg` meanwhile. |

## Technical Delivery Spec
- Deliver as JPEG or WebP, `16:10` landscape (`1600×1000` minimum) for hero, fleet stage, and cabin gallery slots.
- Keep original clean shots free of phone corner watermarks (`Galaxy S24` / `S25 Ultra`).
