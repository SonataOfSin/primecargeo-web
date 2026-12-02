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
   - `SITE_CONFIG.showReviews` is `false` and no reviews/logos were added (per guardrails). If you later collect 3–5 verified Google/TripAdvisor reviews or hotel partner permissions, they can be added to the Operations section.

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
