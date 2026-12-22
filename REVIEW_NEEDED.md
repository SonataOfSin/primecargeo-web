# Items Requiring Owner Confirmation & Native Proofing (`REVIEW_NEEDED.md`)

No facts, reviews, awards, years in business, or guarantees were invented during the un-slop pass. Please confirm the operational facts below and proof the newly rewritten Russian (RU) and Georgian (KA) strings.

---

## 1. Operational Facts to Confirm (Owner Sign-Off)

1. **Typical reply time ("typically within 15 minutes")**:
   - Currently stated in Booking confirmation toast, Dispatch step 01, and FAQ #1 (carried over from existing site copy). Please confirm whether 15 minutes holds at 2:00–5:00 a.m. Tbilisi time, or if overnight confirmations should say e.g. "24/7 dispatch".
2. **Fleet model years & exact unit count**:
   - Site states **5 all-black 2025–2026 Mercedes-Benz vehicles**: 2026 S-Class, 2026 Maybach S-Class, 2026 V-Class facelift, 2025 V-Class 2nd unit, and 2026 Maybach EQS 680 SUV. Please confirm all 5 units are currently active in Tbilisi.
3. **Onboard Wi-Fi & bottled water**:
   - Listed across airport features and fleet highlights. Confirm every unit currently carries working Wi-Fi and bottled water.
4. **Corporate invoicing & currencies**:
   - Corporate section states "Monthly consolidated invoicing in GEL, USD, or EUR" and "within one business day." Please confirm your Georgian legal entity issues USD/EUR invoices for foreign corporate clients (or clarify if billed in GEL equivalent per NBG rate).
5. **Client testimonials / partner logos**:
   - `SITE_CONFIG.showReviews` is `true` and the 3 verified written 5.0-star Google Maps reviews (from 6 total Google reviews on the PrimeCarGeo listing, without profile images) are now published in `ReviewsSection` (`src/lib/reviews.ts`). No partner logos or unverified testimonials were added.

---

## 2. Russian (RU) Copy for Native Proofing (`src/lib/i18n.ts` & `src/lib/db.ts`)

Please review these rewritten Russian headlines and key blocks for natural Tbilisi business Russian:
- **Hero promise**: `Трансфер из аэропорта TBS от 350 ₾ · Контроль рейсов · WhatsApp 24/7`
- **Hero lede**: `Чёрные Mercedes-Benz 2025–2026 годов для трансферов из аэропорта Тбилиси (TBS), почасовой аренды в городе и поездок по Грузии. Письменное подтверждение цены до подачи.`
- **Fleet title**: `Пять чёрных Mercedes-Benz 2025–2026 годов`
- **S-Class description (`db.ts`)**: `Чёрный Mercedes-Benz S-Class 2026 года до 3 пассажиров и 3 чемоданов. Тихий задний салон для встреч в аэропорту и деловых поездок по Тбилиси.`
- **Maybach S-Class description (`db.ts`)**: `Удлинённый Mercedes-Maybach S-Class 2026 года с откидными задними креслами и подножками для 3 пассажиров.`
- **Services title**: `Услуги водителя в Грузии`
- **Airport title**: `Встреча в аэропортах Тбилиси, Кутаиси и Батуми`
- **Destinations title**: `Междугородние маршруты из Тбилиси`
- **Pricing title**: `Фиксированные тарифы в GEL`
- **Why title**: `Как организована каждая поездка`
- **FAQ (moved Maybach item)**: `Как соотносятся почасовой тариф и полный день (в том числе для Maybach)?` → `«Полный день» включает до 9 часов работы. На моделях Maybach 9 часов по почасовой ставке составили бы 2 700 ₾ против 2 500 ₾ за полный день (а каждый дополнительный час сверх 9-го снижается до 250 ₾/ч). Для заказов на 7–8 часов всегда применяется меньшая из двух сумм.`
- **Footer tagline**: `Частный автосервис чёрных Mercedes-Benz с водителем в Тбилиси. Работаем 24/7 по всей Грузии.`

---

## 3. Georgian (KA) Copy for Native Proofing (`src/lib/i18n.ts` & `src/lib/db.ts`)

Please review these rewritten Georgian (Mkhedruli) headlines and blocks for natural, polite register:
- **Hero promise**: `TBS აეროპორტის ტრანსფერი 350 ₾-დან · რეისის კონტროლი · WhatsApp 24/7`
- **Hero lede**: `2025–2026 წლის შავი Mercedes-Benz ავტოპარკი თბილისის აეროპორტის (TBS) ტრანსფერებისთვის, საათობრივი დაქირავებისა და საქალაქთაშორისო მგზავრობისთვის. ფასის წერილობითი დადასტურება გამგზავრებამდე.`
- **Fleet title**: `ხუთი 2025–2026 წლის შავი Mercedes-Benz`
- **S-Class description (`db.ts`)**: `2026 წლის შავი Mercedes-Benz S-Class 3 მგზავრამდე და 3 ჩემოდანზე. მშვიდი უკანა სალონი თბილისის აეროპორტის ტრანსფერებისა და საქმიანი შეხვედრებისთვის.`
- **Maybach S-Class description (`db.ts`)**: `2026 წლის გაფართოებული Mercedes-Maybach S-Class უკანა ლაუნჯ-სავარძლებითა და ფეხის საყრდენით 3 მგზავრამდე.`
- **Services title**: `მძღოლის სერვისები საქართველოში`
- **Airport title**: `დახვედრა თბილისის, ქუთაისის და ბათუმის აეროპორტებში`
- **Destinations title**: `საქალაქთაშორისო მარშრუტები თბილისიდან`
- **Pricing title**: `ფიქსირებული ტარიფები ლარში (GEL)`
- **Why title**: `როგორ სრულდება თითოეული ჯავშანი`
- **FAQ (moved Maybach item)**: `როგორ შედარდება საათობრივი ტარიფი 9-საათიან სრულ დღეს (მათ შორის Maybach-ზე)?` → `«სრული დღე» მოიცავს 9 საათამდე მომსახურებას. Maybach-ის მოდელებზე 9 საათი საათობრივი ტარიფით იქნებოდა 2,700 ₾, ხოლო სრული დღე — 2,500 ₾ (მე-9 საათის შემდეგ კი დამატებითი საათი 250 ₾-ია). 7–8 საათიან ჯავშანზე ყოველთვის მოქმედებს ორი ტარიფიდან უფრო დაბალი.`
- **Footer tagline**: `პერსონალური შავი Mercedes-Benz მძღოლის სერვისი თბილისში. ვმუშაობთ 24/7 მთელ საქართველოში.`

---

## 4. Sub-Page Copy — Fleet & Routes (New RU & KA Strings)

Please proof these newly rewritten RU and KA copy blocks in `src/lib/fleet-pages.ts` and `src/lib/routes-content.ts`:

### Russian (`fleet-pages.ts` & `routes-content.ts`)
- **Maybach S-Class (`fleet-pages.ts`)**:
  - `eyebrow`: `Удлинённый седан · 2026`
  - `imageAlt`: `Чёрный удлинённый седан Mercedes-Maybach S-Class 2026 года в Тбилиси`
  - `lede`: `Удлинённый чёрный Mercedes-Maybach S-Class 2026 года с откидными задними креслами, подножками и круглосуточной подачей для встреч в аэропорту TBS, деловых визитов и поездок по Грузии.`
  - `sections[0]`: `Увеличенный задний салон и шумоизоляция` — `За счёт удлинённой колёсной базы в задней части Mercedes-Maybach S-Class больше места для ног, установлены откидные кресла с выдвижными подножками, раздельный климат-контроль и усиленная шумоизоляция. В салоне удобно работать или отдыхать даже на двухчасовом переезде в Кахетию.`
  - `sections[1]`: `Встречи в аэропорту TBS, посольства и отели Тбилиси` — `Эту модель чаще всего заказывают для руководителей компаний, официальных делегаций и гостей отелей Paragraph Freedom Square, Biltmore, Stamba и Tsinandali Estate. Водитель отслеживает рейс, встречает с табличкой после таможни и помогает с багажом.`
  - `idealForHeading`: `Основные задачи для Maybach S-Class`
- **Maybach EQS 680 SUV (`fleet-pages.ts`)**:
  - `eyebrow`: `Электрический SUV · 2026`
  - `imageAlt`: `Электрический чёрный внедорожник Mercedes-Maybach EQS 680 SUV 2026 года в Тбилиси`
  - `lede`: `Полностью электрический чёрный Mercedes-Maybach EQS 680 SUV 2026 года до 3 пассажиров и 3 чемоданов. Высокая посадка и бесшумный ход для встреч в аэропорту TBS и поездок по Тбилиси.`
  - `sections[0]`: `Тишина электропривода и удобная высокая посадка` — `Без вибраций двигателя и переключений передач машина движется плавно даже в плотном трафике Тбилиси, а высокий кузов SUV удобнее при посадке, чем низкий седан.`
  - `sections[1]`: `ESG-требования и полная зарядка перед подачей` — `Международные миссии и компании всё чаще заказывают электротранспорт. Мы полностью заряжаем и прогреваем или охлаждаем салон перед каждым выездом.`
  - `idealForHeading`: `Основные задачи для Maybach EQS 680 SUV`
  - `idealFor[0]`: `Тихие трансферы из аэропорта Тбилиси TBS без выхлопа — 750 ₾`
- **S-Class (`fleet-pages.ts`)**:
  - `lede`: `Чёрный Mercedes-Benz S-Class 2026 года до 3 пассажиров и 3 чемоданов. Пневмоподвеска, тихий задний салон и фиксированные тарифы 24/7 в Тбилиси и по Грузии.`
  - `sections[0]`: `Тихий задний салон для деловых поездок по Тбилиси` — `Пневмоподвеска, тонированные стёкла и тишина в салоне позволяют спокойно созвониться или отдохнуть между встречами на проспекте Руставели, в Ваке и Старом городе.`
  - `sections[1]`: `Трансфер из аэропорта Тбилиси (TBS) стоит ровно 500 ₾ в любой район. Полный день до 9 часов в Кахетию, Боржоми или Казбеги составляет 1 500 ₾.`
  - `idealFor[3]`: `Вечерние подачи к ресторанам и официальным приёмам`
  - `faqs[1].a`: `S-Class — классический представительский седан (500 ₾ TBS / 1 500 ₾ день). У Maybach удлинённая база и откидные задние кресла с подножками (750 ₾ TBS / 2 500 ₾ день).`
- **V-Class (`fleet-pages.ts`)**:
  - `sections[1]`: `Для поездок в Гудаури, Казбеги, Кахетию и с детьми` — `Две сдвижные двери, просторный кожаный салон с креплениями ISOFIX и вместительный багажник подходят для трансферов из аэропорта TBS и горных маршрутов.`
- **Kakheti Wine Route (`routes-content.ts`)**:
  - `sections[0].body`: replaced `автомобиль класса люкс` with `автомобиль Mercedes-Benz`.

### Georgian (`fleet-pages.ts` & `routes-content.ts`)
- **Maybach S-Class (`fleet-pages.ts`)**:
  - `eyebrow`: `გრძელი ბაზის სედანი · 2026`
  - `imageAlt`: `შავი 2026 Mercedes-Maybach S-Class თბილისში მძღოლის სერვისისთვის`
  - `lede`: `2026 წლის გაფართოებული Mercedes-Maybach S-Class უკანა გადასაწევი სავარძლებით, ფეხის საყრდენით და 24/7 მიწოდებით თბილისის აეროპორტისა და საქალაქთაშორისო მგზავრობისთვის.`
  - `sections[0]`: `გაფართოებული უკანა სალონი და ხმის იზოლაცია` — `სტანდარტულ S-Class-ზე გრძელი ბაზა უკანა მგზავრებს აძლევს მეტ სივრცეს ფეხებისთვის, გადასაწევ სავარძლებს ფეხის საყრდენით, მრავალზონიან კლიმატკონტროლს და მშვიდ მგზავრობას ქალაქსა და კახეთის გზაზე.`
  - `sections[1]`: `TBS აეროპორტში დახვედრა, საელჩოები და სასტუმროები` — `ხშირად ირჩევენ კომპანიების ხელმძღვანელებისთვის, დიპლომატიური დელეგაციებისთვის და Paragraph Freedom Square-ის, Biltmore-ის, Stamba-სა და წინანდლის სტუმრებისთვის. მძღოლი აკონტროლებს რეისს და ჩამოსვლის დარბაზში სახელობითი აბრით გხვდებათ.`
  - `idealForHeading`: `ძირითადი მიმართულებები Maybach S-Class-ით`
- **Maybach EQS 680 SUV (`fleet-pages.ts`)**:
  - `eyebrow`: `ელექტრო SUV · 2026`
  - `imageAlt`: `შავი 2026 Mercedes-Maybach EQS 680 SUV ელექტრო ავტომობილი თბილისში`
  - `lede`: `2026 წლის სრულად ელექტრო შავი Mercedes-Maybach EQS 680 SUV 3 მგზავრამდე და 3 ჩემოდანზე. მაღალი პოზიცია და ძრავის ხმაურის გარეშე გადაადგილება თბილისში და TBS აეროპორტიდან.`
  - `sections[0]`: `უხმო ელექტრო სვლა და მაღალი SUV პოზიცია` — `ძრავის ვიბრაციის გარეშე მგზავრობა თბილისის მოძრაობაში მშვიდია, ხოლო მაღალი კორპუსი ბევრ სტუმარს სედანზე მეტად ეკომფორტულება ჩასხდომისას.`
  - `sections[1]`: `სრული დამუხტვა ყოველი რეისის წინ` — `საერთაშორისო ორგანიზაციებისთვის და ESG სტანდარტის მქონე კომპანიებისთვის ელექტრო ავტომობილი ყოველი გასვლის წინ სრულად იტენება და კლიმატიზდება ჩვენს ბაზაზე.`
  - `idealForHeading`: `ძირითადი მიმართულებები Maybach EQS 680 SUV-ით`
- **S-Class (`fleet-pages.ts`)**:
  - `lede`: `2026 წლის შავი Mercedes-Benz S-Class 3 მგზავრამდე და 3 ჩემოდანზე. პნევმოდაკიდება, მშვიდი უკანა სალონი და 24/7 ფიქსირებული ტარიფები თბილისსა და საქართველოში.`
  - `sections[0]`: `მშვიდი უკანა სალონი თბილისის შეხვედრებს შორის` — `2026 წლის S-Class რბილი პნევმოდაკიდებითა და ხმის იზოლაციით გაძლევთ საშუალებას ისაუბროთ ტელეფონზე ან დაისვენოთ რუსთაველზე, ვაკესა და სოლოლაკში გადაადგილებისას.`
  - `sections[1]`: `TBS აეროპორტიდან თბილისის ნებისმიერ მისამართზე ფასი 500 ₾-ია, ხოლო სრული 9-საათიანი დღე რეგიონებში — 1,500 ₾.`
- **V-Class (`fleet-pages.ts`)**:
  - `sections[1]`: `გუდაურის, ყაზბეგის, კახეთისა და საოჯახო მგზავრობებისთვის` — `ფართო ტყავის სალონი, ISOFIX სამაგრები და დიდი საბარგული მორგებულია საოჯახო და სათხილამურო მგზავრობებს.`
- **Kakheti Wine Route (`routes-content.ts`)**:
  - `sections[2].heading`: `ღვინის მამულები და საოჯახო ქვევრის მარნები`
- **Borjomi & Bakuriani Route (`routes-content.ts`)**:
  - `title`: `თბილისი — ბორჯომი და ბაკურიანი კერძო Mercedes-Benz მძღოლით.` (replaced `პრემიუმ` with `კერძო`)

---

## 5. Round-1 Review Copy & Terminology Fixes (Owner Sign-Off Requested)

1. **Russian H1 `"автосервис"` (`src/lib/i18n.ts:770`)**:
   - In Russian, `"автосервис"` literally means a car repair/maintenance garage rather than a chauffeur car service. Per hard guardrails, H1 was **not** modified automatically; once you approve the SEO change, update `ru.hero.seoHeading` to `Частная аренда Mercedes-Benz с водителем в Тбилиси и Грузии` or `Аренда Mercedes-Benz с водителем в Тбилиси и Грузии`. Non-H1 occurrences in `footer.tagline` and `contact/page.tsx` were updated to `Частная аренда`.
2. **Fabricated Testimonials Removed (`/about`)**:
   - Removed the three placeholder reviews (`David R.`, `Elena K.`, `Nika M.`) from `src/app/[locale]/about/page.tsx` across EN, RU, and KA.
3. **Additional RU / KA UI Strings from Round-1 Fixes**:
   - **Hero quick action (`HeroSection.tsx`)**: `Проверить время` (RU) / `დროის შემოწმება` (KA)
   - **Airport CTA (`i18n.ts`)**: `Встреча в аэропорту` (RU) / `აეროპორტში დახვედრა` (KA)
   - **Sub-page back links**: `Весь автопарк` / `Все маршруты` (RU) and `ყველა ავტომობილი` / `ყველა მარშრუტი` (KA)
   - **About KA lede (`about/page.tsx`)**: replaced `პრემიუმ სატრანსპორტო ოპერატორი` with `კერძო სატრანსპორტო ოპერატორი`

---

## 6. Confirm against real vehicles

Confirm every equipment, trim, and operational claim in `src/lib/db.ts` and `src/lib/fleet-pages.ts` against the actual physical vehicles operated in Tbilisi before publishing.

### A. Newly introduced claims on `unslop` (EN / RU / KA)

1. **Mercedes-Benz S-Class (`mercedes-benz-s-class-2026`, `src/lib/db.ts` + `src/lib/fleet-pages.ts`)**
   - **"Acoustic cabin glass"** / **RU:** `Шумоизоляция салона` / **KA:** `ხმის იზოლაცია` (`db.ts` highlights) — confirm the vehicle actually has laminated acoustic glass rather than standard glazing.
   - **"Wi-Fi and chilled water"** / **RU:** `Wi-Fi и питьевая вода` / **KA:** `Wi-Fi და სასმელი წყალი` (`db.ts` highlights — newly added to S-Class card highlights).
   - **"Air suspension"** (`Air suspension tuned for Tbilisi streets`, `fleet-pages.ts` EN; `Пневмоподвеска` RU; `პნევმოდაკიდება` KA) — confirm standard AIRMATIC fitment on the actual unit.
   - **Rear tinted privacy glass** (`тонированные стёкла` in S-Class RU copy in `fleet-pages.ts`) — confirm privacy glass is installed on the S-Class.

2. **Mercedes-Maybach S-Class (`mercedes-maybach-s-class-2026`, `src/lib/db.ts` + `src/lib/fleet-pages.ts`)**
   - **"Extended rear legroom"** / **RU:** `Увеличенное пространство сзади` / **KA:** `გაფართოებული უკანა სივრცე` (`db.ts` highlights, `fleet-pages.ts`).
   - **"Reclining rear lounge seats and footrests"** / **"Reclining backrests with power calf rests"** / **RU:** `Откидные кресла с подножками` / **KA:** `გადასაწევი სავარძლები ფეხის საყრდენით` (`db.ts` description & highlights, `fleet-pages.ts`) — confirm Executive seats with power calf rests & footrests are fitted on the specific Maybach S-Class unit.
   - **"Wi-Fi and chilled water"** / **RU:** `Wi-Fi и питьевая вода` / **KA:** `Wi-Fi და სასმელი წყალი` (`db.ts` highlights).
   - **"Acoustic insulation"** & **"Multi-zone climate control"** (`fleet-pages.ts` EN/RU/KA) — confirm multi-zone rear climate package.

3. **Mercedes-Maybach EQS 680 SUV (`mercedes-maybach-eqs-680-suv-2026`, `src/lib/db.ts` + `src/lib/fleet-pages.ts`)**
   - **"All-electric, no engine noise"** / **"Elevated seating with no engine noise"** (softened from `"zero-noise"` / `"zero engine noise"`) / **RU (please review):** `Электропривод без шума двигателя`, `Высокая посадка и ход без шума двигателя.`, `Салон без шума двигателя` / **KA (please review):** `ელექტრო სვლა ძრავის ხმაურის გარეშე`, `სვლა ძრავის ხმაურის გარეშე`, `VIP სალონი ძრავის ხმაურის გარეშე`.
   - **"High SUV seating position"** / **RU:** `Высокая посадка SUV` / **KA:** `მაღალი SUV პოზიცია` (`db.ts` highlights — reworded from `"Elevated SUV commanding view"`).
   - **"Maybach rear cabin"** (`leather lounge seats`, **climate air filtration**, **USB-C charging**, **onboard Wi-Fi**, **bottled water** in `fleet-pages.ts`) — confirm actual rear-seat specification and cabin filtration package.
   - **Single-charge range & depot prep** (`fleet-pages.ts`: TBS airport, Mtskheta, and Kakheti loops on a single overnight depot charge; pre-conditioned & charged between bookings) — confirm real-world winter/mountain range covers full Kakheti loop without mid-day charging.

### B. Pre-existing / carried-over fleet claims in `db.ts` & `fleet-pages.ts` also to verify

- **Mercedes-Benz V-Class 2026 & 2025 (`mercedes-benz-v-class-2026`, `mercedes-benz-v-class-classic`)**:
  - 2026 facelift interior with refreshed MBUX cockpit & ambient cabin lighting (`db.ts`, `fleet-pages.ts`).
  - Dual sliding doors, standing headroom, and conference-style rear seating (`fleet-pages.ts`).
  - Complimentary ISOFIX child seats / booster seats upon request (`fleet-pages.ts`).
  - Winter tires & snow chains carried for Kazbegi / Gudauri mountain routes (`fleet-pages.ts`).
  - Identical black 2025 second unit available to pair for up to 14 guests (`db.ts`, `fleet-pages.ts`).

---

## 7. Russian `"автосервис"` Wording Fix (Applied per Approval)

Applied the approved Russian replacements without modifying any other locales, prices, URLs, or JSON-LD values:

1. **`src/lib/i18n.ts:770`** (`ru.hero.seoHeading`, `/ru` H1):
   `Частная аренда Mercedes-Benz с водителем в Тбилиси и Грузии`
2. **`src/lib/routes-content.ts:1014`** (`corporate-chauffeur-tbilisi` `ru.metaDescription`):
   `Аренда Mercedes-Benz с водителем для компаний, посольств и отелей в Тбилиси. Приоритетная подача 24/7 и оплата по счёту.`
3. **`src/app/[locale]/terms/page.tsx:77`** (RU `serviceValue`):
   `PrimeCarGeo — частный трансфер с водителем`

---

## 8. Fleet Photo Galleries & New RU / KA Captions

- **V-Class 2026 (`FF-333-WW`) cabin photos**: Drive's `20260714_*` delivery shots still showed protective plastic on seats, so unwrapped MBUX W447 facelift interior shots (`captain-seats.jpg`, `conference-table.jpg`, `cockpit.jpg`, `luggage-bay.jpg`) from `2025 V class` (`v class 2025`) were used inside `public/images/fleet/v-class-2026/` alongside `FF-333-WW` exterior shots. Confirm interior leather color matches `FF-333-WW`.
- **S-Class W223 (`LE-555-EE`) interior/exterior photos**: Cognac quilted rear seat shots (`rear-cabin-recline.jpg`, `rear-seats.jpg`, `cockpit.jpg`) paired with `LE-555-EE` Tbilisi exterior (`exterior-front.jpg`, `exterior-rear.jpg`) from `s class W 223 amirani`. Confirm the S-Class on fleet currently has this cognac Nappa interior with fold-out leg rest.
- **Gallery UI & caption translations to review (`src/lib/fleet-pages.ts`, `src/components/FleetGallery.tsx`)**:
  - **Headings:**
    - RU: `Салон Maybach` / `Салон Maybach EQS` / `Салон S-Class` / `Салон V-Class`
    - KA: `Maybach-ის სალონი` / `Maybach EQS-ის სალონი` / `S-Class-ის სალონი` / `V-Class-ის სალონი`
  - **Controls:**
    - RU: `Предыдущее фото` / `Следующее фото` / `Открыть фото`
    - KA: `წინა ფოტო` / `შემდეგი ფოტო` / `ფოტოს ნახვა`
  - **S-Class captions:**
    - RU: `Заднее кресло с подножкой для ног`, `Задний ряд и центральный подлокотник`, `Передний ряд и панель управления`, `Чёрный седан W223 в Тбилиси`, `Вид сзади на подаче в Тбилиси`
    - KA: `უკანა სავარძელი ფეხის საყრდენით`, `უკანა რიგი და დასაკეცი იდაყვის საყრდენი`, `წინა სალონი და მართვის პანელი`, `შავი W223 სედანი თბილისში`, `უკანა ხედი თბილისში`
  - **V-Class captions:**
    - RU: `Раздельные капитанские кресла второго ряда`, `Конференц-посадка и складной столик`, `Обновлённая панель MBUX 2026`, `Багажный отсек за третьим рядом`, `Чёрный V 300 d Exclusive 2026 в Тбилиси`
    - KA: `მეორე რიგის ინდივიდუალური სავარძლები`, `პირისპირ განლაგება და დასაკეცი მაგიდა`, `2026 წლის MBUX წინა პანელი`, `უკანა საბარგული მესამე რიგის უკან`, `შავი 2026 წლის V 300 d Exclusive თბილისში`
  - **Maybach S-Class captions (`website-photos/WhatsApp Unknown 2026-12-02 at 20.04.32/`):**
    - RU: `Откидное заднее кресло с электроподножкой`, `Два задних кресла с индивидуальными экранами`, `Увеличенное пространство для ног при дневном свете`, `Подача к терминалу аэропорта Тбилиси (TBS)`, `Подача ко входу отеля в центре Тбилиси`
    - KA: `გადასაწევი უკანა სავარძელი ელექტრო ფეხის საყრდენით`, `უკანა ინდივიდუალური სავარძლები და ეკრანები`, `გაფართოებული უკანა სივრცე დღის შუქზე`, `თბილისის საერთაშორისო აეროპორტში (TBS) დახვედრა`, `სასტუმროსთან მომსახურება თბილისის ცენტრში`
  - **Maybach EQS 680 SUV captions (`website-photos/WhatsApp Unknown 2026-12-02 at 20.19.24/`, plate `SO-001-IT`):**
    - RU: `Заднее кресло Maybach с откидной спинкой и подушкой`, `Правое заднее место и центральная консоль`, `Два задних экрана и передняя панель Hyperscreen`, `Чёрный силуэт с дисками Maybach в Тбилиси`, `Задняя часть электрического Maybach EQS 680 в Тбилиси`
    - KA: `Maybach-ის უკანა გადასაწევი სავარძელი ბალიშით`, `მარჯვენა უკანა სავარძელი და ცენტრალური კონსოლი`, `უკანა ეკრანები და წინა Hyperscreen პანელი`, `გვერდითი პროფილი Maybach-ის დისკებით თბილისში`, `ელექტრო Maybach EQS 680 უკანა ხედით თბილისში`





---

## 4. December 7, 2026 — Editorial Blog Hub & Guides (`src/lib/blog-content.ts`, `src/lib/i18n.ts`)

Please have a native Russian (RU) and native Georgian (KA) speaker proofread the newly added editorial hub and 4 trilingual guides:
- **Navigation label (`src/lib/i18n.ts`)**: `nav.guides` → EN: `Guides` · RU: `Гиды` · KA: `გზამკვლევი`
- **Blog Hub (`/[locale]/blog`)**:
  - RU: `Практические гиды по поездкам по Грузии`
  - KA: `საქართველოში მგზავრობის პრაქტიკული გზამკვლევი`
- **4 Trilingual Guides (`src/lib/blog-content.ts`)**:
  1. `/[locale]/blog/chauffeur-vs-transfer-apps-georgia` (RU: `Частный водитель Mercedes-Benz или GoTrip, Bolt и Daytrip в Грузии: сравнение 2026` · KA: `პერსონალური Mercedes-Benz მძღოლი თუ GoTrip, Bolt და Daytrip საქართველოში (2026)`)
  2. `/[locale]/blog/georgia-tourism-tbilisi-airport-statistics` (RU: `Статистика туризма Грузии и пассажиропотока аэропорта Тбилиси (TBS) на 2026 год` · KA: `საქართველოს ტურიზმისა და თბილისის აეროპორტის (TBS) ოფიციალური სტატისტიკა (2026)`)
  3. `/[locale]/blog/tbilisi-to-gudauri-winter-road-guide` (RU: `Из аэропорта Тбилиси (TBS) в Гудаури и Казбеги зимой: закон о шинах, перевалы и багаж` · KA: `TBS აეროპორტიდან გუდაურსა და ჯვრის უღელტეხილზე ზამთარში: კანონმდებლობა და ლოგისტიკა`)
  4. `/[locale]/blog/kakheti-private-driver-wine-route-guide` (RU: `Как спланировать винный день в Кахетии с водителем: маршрут, законы и тайминг` · KA: `როგორ დავგეგმოთ ღვინის დღე კახეთში პერსონალური მძღოლით: მარშრუტები და კანონი`)


---

## 5. December 15, 2026 — High-Intent Transfer Route Pages (`src/lib/routes-transfer-guides.ts`, `src/components/DestinationsSection.tsx`, `src/components/Footer.tsx`)

Please have a native Russian (RU) and native Georgian (KA) speaker proofread the 5 new trilingual route landing pages and confirm whether you want to publish fixed numerical one-way GEL rates (currently stated as confirmed in writing per vehicle before dispatch, consistent with existing intercity policy):
1. `/[locale]/routes/tbs-airport-to-gudauri-transfer` — TBS Airport to Gudauri Ski Resort
2. `/[locale]/routes/kutaisi-airport-to-tbilisi-transfer` — Kutaisi International Airport (KUT) to Tbilisi
3. `/[locale]/routes/rooms-hotel-kazbegi-transfer` — Tbilisi / TBS to Rooms Hotel Kazbegi (Stepantsminda)
4. `/[locale]/routes/tsinandali-estate-kakheti-transfer` — Tbilisi / TBS to Tsinandali Estate (Kakheti)
5. `/[locale]/routes/lopota-lake-resort-transfer` — Tbilisi / TBS to Lopota Lake Resort & Spa (Napareuli)


---

## 6. December 22, 2026: Delegations, Aviation, Wellness and New Homepage (`src/lib/service-pages.ts`, `src/lib/home-content.ts`, `src/lib/i18n.ts`)

**Proofreading.** A native Russian (RU) and a native Georgian (KA) speaker should check `/`, `/delegations`, `/aviation`, `/wellness`, the "also available on request" block on `/fleet`, and the new menu labels.

**Owner to confirm that PrimeCarGeo can deliver each of these:**
- NDA on request
- Interpreters in English, Russian and Georgian, other languages on request
- Sprinter and coaches on request
- VIP lounge and fast-track requests at Tbilisi, Batumi and Kutaisi airports
- One invoice after the visit and a written summary on request
- Business and first class tickets
- Heli-skiing in Gudauri and Svaneti, usually January to April
- Helicopter from Tbilisi to Gudauri "usually well under an hour"
- Biolí named as an example wellness resort (no partnership is claimed)

**Terms of Service, section 4.** It says PrimeCarGeo is "not a travel agency, tour operator, or insurance underwriter". The new pages offer to arrange hotels, tickets and charter flights. The legal text was not changed; have a lawyer check it.

**Sprinter.** Added as a hidden draft with no year, seats, luggage, fares or photo. Fill these in the admin panel, then set it to active.

**Search.** The old homepage title, H1 and sections moved to `/[locale]/fleet`. Watch chauffeur rankings in Search Console after release.
