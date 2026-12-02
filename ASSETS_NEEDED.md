# Real Photography & Fleet Galleries (`ASSETS_NEEDED.md`)

## Implemented from Google Drive (`public/images/fleet/`)

Real Tbilisi vehicle photography extracted from Google Drive (`მანქანების სურათები`) and local `website-photos/WhatsApp Unknown 2026-12-02 at 20.04.32/`, watermark-cropped and standardized to `1600×1000` (`16:10`):

- **`public/images/fleet/maybach-s-class/` (Mercedes-Maybach S-Class Z223)**:
  - `exterior-front.jpg`, `rear-lounge.jpg`, `rear-cabin-night.jpg`, `rear-cabin-day.jpg`, `airport-tarmac.jpg`, `hotel-arrival.jpg` (5-photo `"Inside the Maybach"` gallery + primary fleet stage).
- **`public/images/fleet/s-class/` (`LE-555-EE`, Mercedes-Benz S-Class W223)**:
  - `exterior-front.jpg`, `exterior-rear.jpg`, `rear-cabin-recline.jpg`, `rear-seats.jpg`, `cockpit.jpg` (5-photo `"Inside the S-Class"` gallery + primary fleet stage).
- **`public/images/fleet/v-class-2026/` (`FF-333-WW`, 2026 V 300 d Exclusive)**:
  - `exterior-front.jpg`, `exterior-profile.jpg` (from `FF-333-WW`), plus `captain-seats.jpg`, `conference-table.jpg`, `cockpit.jpg`, `luggage-bay.jpg` (unwrapped W447 MBUX facelift interior from `2025 V class` — replace with `FF-333-WW` cabin shots if interior trim differs).
- **`public/images/fleet/v-class-2025/` (`FF-010-WW`, 2025 V-Class 2nd Unit)**:
  - `exterior-front.jpg`.

## Pending Real Photos Needed

| # | Shot Description | Target Directory / File | Notes / Source Status |
|---|---|---|---|
| 1 | **Mercedes-Maybach EQS 680 SUV Exterior + 4–5 `"Inside the Maybach EQS"` Photos** | `public/images/fleet/maybach-eqs/` | `0` photos in Google Drive and `0` in `website-photos/` (the `WhatsApp Unknown 2026-12-02 at 20.04.32/` drop held Maybach S-Class Z223 and a black-interior S-Class W223); WhatsApp Business catalog (`wa.me/c/995555125588`) is blocked in headless browsers (`"WhatsApp works with Google Chrome 100+"`). Gallery stays empty (`gallery: []`) until EQS SUV photos are provided. |
| 2 | **2026 V-Class (`FF-333-WW`) Unwrapped Cabin Shots (Optional)** | `public/images/fleet/v-class-2026/` | Drive's `20260714_*` delivery photos still had protective plastic on seats, so unwrapped MBUX W447 facelift interior photos from `v class 2025` are used meanwhile. |
| 3 | **TBS Arrivals Meet & Greet** | `public/images/hero-vclass.jpg` | Uniformed chauffeur holding name sign outside Tbilisi International Airport arrivals (`16:10`, min `1800×1125`). |
| 4 | **Regional Route Locations with Fleet Vehicles** | `dest-kazbegi.jpg`, `dest-kakheti.jpg`, `dest-borjomi.jpg`, `dest-batumi.jpg` | Real black S-Class or V-Class parked cleanly in Kazbegi, Kakheti, Borjomi, and Batumi (`4:3`, min `1400×1050`). |

## Technical Delivery Spec
- Deliver as JPEG or WebP, `16:10` landscape (`1600×1000` minimum) for hero, fleet stage, and cabin gallery slots.
- Keep original clean shots free of phone corner watermarks (`Galaxy S24` / `S25 Ultra`).
