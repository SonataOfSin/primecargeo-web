import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { SITE_CONFIG } from "./config";

export type RequestStatus = "new" | "contacted" | "confirmed" | "completed" | "cancelled";

export interface FleetVehicle {
  id: number;
  slug: string;
  name: string;
  year: number;
  category_en: string;
  category_ru: string;
  category_ka: string;
  passengers: number;
  luggage: number;
  airport_gel: number;
  hourly_gel: number;
  day_gel: number;
  extra_hour_gel: number;
  image_url: string;
  description_en: string;
  description_ru: string;
  description_ka: string;
  highlights_en: string[];
  highlights_ru: string[];
  highlights_ka: string[];
  is_active: boolean;
  sort_order: number;
  created_at: string;
}

export interface BookingRecord {
  id: number;
  service_type: string;
  pickup: string;
  dropoff: string;
  pickup_datetime: string;
  vehicle_id: number | null;
  vehicle_name: string;
  passengers: number;
  luggage: number;
  flight_number: string;
  meet_and_greet: boolean;
  full_name: string;
  phone: string;
  email: string;
  notes: string;
  locale: string;
  currency: string;
  status: RequestStatus;
  created_at: string;
}

export interface CorporateEnquiryRecord {
  id: number;
  company: string;
  contact_name: string;
  work_email: string;
  phone: string;
  monthly_rides: string;
  requirements: string;
  locale: string;
  status: RequestStatus;
  created_at: string;
}

export interface ContactMessageRecord {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  journey: string;
  locale: string;
  status: RequestStatus;
  created_at: string;
}

export interface SiteSettings {
  phone_display: string;
  whatsapp_number: string;
  contact_email: string;
  instagram_url: string;
  tiktok_url: string;
  facebook_url: string;
  cancellation_hours: string;
  payment_methods: string;
  announcement_enabled: boolean;
  announcement_text: string;
}

let dbInstance: DatabaseSync | null = null;

function getDatabasePath(): string {
  const configured = process.env.DATABASE_PATH;
  if (configured && path.isAbsolute(configured)) return configured;
  const fileName = configured ? path.basename(configured) : "primecargeo.db";
  return path.join(/*turbopackIgnore: true*/ process.cwd(), "data", fileName);
}

export function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;

  const dbPath = getDatabasePath();
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });

  const db = new DatabaseSync(dbPath);
  db.exec("PRAGMA busy_timeout = 5000;");
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA foreign_keys = ON;");

  db.exec(`
    CREATE TABLE IF NOT EXISTS fleet (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      year INTEGER NOT NULL,
      category_en TEXT NOT NULL,
      category_ru TEXT NOT NULL,
      category_ka TEXT NOT NULL,
      passengers INTEGER NOT NULL DEFAULT 3,
      luggage INTEGER NOT NULL DEFAULT 3,
      airport_gel INTEGER NOT NULL,
      hourly_gel INTEGER NOT NULL,
      day_gel INTEGER NOT NULL,
      extra_hour_gel INTEGER NOT NULL,
      image_url TEXT NOT NULL,
      description_en TEXT NOT NULL,
      description_ru TEXT NOT NULL,
      description_ka TEXT NOT NULL,
      highlights_en TEXT NOT NULL DEFAULT '[]',
      highlights_ru TEXT NOT NULL DEFAULT '[]',
      highlights_ka TEXT NOT NULL DEFAULT '[]',
      is_active INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      service_type TEXT NOT NULL,
      pickup TEXT NOT NULL,
      dropoff TEXT NOT NULL,
      pickup_datetime TEXT NOT NULL,
      vehicle_id INTEGER,
      vehicle_name TEXT NOT NULL,
      passengers INTEGER NOT NULL DEFAULT 2,
      luggage INTEGER NOT NULL DEFAULT 2,
      flight_number TEXT NOT NULL DEFAULT '',
      meet_and_greet INTEGER NOT NULL DEFAULT 1,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL DEFAULT '',
      notes TEXT NOT NULL DEFAULT '',
      locale TEXT NOT NULL DEFAULT 'en',
      currency TEXT NOT NULL DEFAULT 'GEL',
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS corporate_enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      company TEXT NOT NULL,
      contact_name TEXT NOT NULL,
      work_email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      monthly_rides TEXT NOT NULL DEFAULT '',
      requirements TEXT NOT NULL DEFAULT '',
      locale TEXT NOT NULL DEFAULT 'en',
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      journey TEXT NOT NULL,
      locale TEXT NOT NULL DEFAULT 'en',
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);

  seedFleetIfEmpty(db);
  migrateDefaultVClassDifferentiation(db);
  migrateLegacyFleetCopy(db);
  migrateDefaultAirportTariffs(db);
  migrateEnsureCamryVehicle(db);
  migrateAddSprinterDraft(db);
  dbInstance = db;
  return db;
}

function migrateLegacyFleetCopy(db: DatabaseSync) {
  // Exact equality guards ensure admin-edited fleet descriptions are never overwritten.
  db.prepare(
    `UPDATE fleet SET
      description_en = '2026 black Mercedes-Benz S-Class for up to 3 guests and 3 suitcases. Quiet rear cabin for Tbilisi Airport pickups and city meetings.',
      description_ru = 'Чёрный Mercedes-Benz S-Class 2026 года до 3 пассажиров и 3 чемоданов. Тихий задний салон для встреч в аэропорту и деловых поездок по Тбилиси.',
      description_ka = '2026 წლის შავი Mercedes-Benz S-Class 3 მგზავრამდე და 3 ჩემოდანზე. მშვიდი უკანა სალონი თბილისის აეროპორტის ტრანსფერებისა და საქმიანი შეხვედრებისთვის.',
      highlights_en = '["Rear executive seating","Acoustic cabin glass","Wi-Fi and chilled water"]',
      highlights_ru = '["Задний салон бизнес-класса","Шумоизоляция салона","Wi-Fi и питьевая вода"]',
      highlights_ka = '["ბიზნეს-კლასის უკანა სალონი","ხმის იზოლაცია","Wi-Fi და სასმელი წყალი"]'
    WHERE slug = 'mercedes-benz-s-class-2026'
      AND description_en = 'A chairman''s office on wheels in obsidian black. Designed for boardrooms, diplomats, and discreet arrivals across Tbilisi.'`,
  ).run();

  db.prepare(
    `UPDATE fleet SET
      description_en = 'Extended-wheelbase 2026 Mercedes-Maybach S-Class with reclining rear lounge seats and footrests for up to 3 guests.',
      description_ru = 'Удлинённый Mercedes-Maybach S-Class 2026 года с откидными задними креслами и подножками для 3 пассажиров.',
      description_ka = '2026 წლის გაფართოებული Mercedes-Maybach S-Class უკანა ლაუნჯ-სავარძლებითა და ფეხის საყრდენით 3 მგზავრამდე.',
      highlights_en = '["Extended rear legroom","Reclining seats with footrests","Wi-Fi and chilled water"]',
      highlights_ru = '["Увеличенное пространство сзади","Откидные кресла с подножками","Wi-Fi и питьевая вода"]',
      highlights_ka = '["გაფართოებული უკანა სივრცე","გადასაწევი სავარძლები ფეხის საყრდენით","Wi-Fi და სასმელი წყალი"]'
    WHERE slug = 'mercedes-maybach-s-class-2026'
      AND description_en = 'The pinnacle of Mercedes-Benz chauffeur luxury — extended rear legroom, executive lounge seating, and whisper-quiet composure.'`,
  ).run();

  db.prepare(
    `UPDATE fleet SET
      description_en = '2026 all-electric Mercedes-Maybach EQS 680 SUV in black for up to 3 guests and 3 suitcases. Elevated seating with no engine noise.',
      description_ru = 'Полностью электрический чёрный Mercedes-Maybach EQS 680 SUV 2026 года до 3 пассажиров и 3 чемоданов. Высокая посадка и ход без шума двигателя.',
      description_ka = '2026 წლის სრულად ელექტრო შავი Mercedes-Maybach EQS 680 SUV 3 მგზავრამდე და 3 ჩემოდანზე. მაღალი პოზიცია და სვლა ძრავის ხმაურის გარეშე.',
      highlights_en = '["All-electric, no engine noise","High SUV seating position","Maybach rear cabin"]',
      highlights_ru = '["Электропривод без шума двигателя","Высокая посадка SUV","Задний салон Maybach"]',
      highlights_ka = '["ელექტრო სვლა ძრავის ხმაურის გარეშე","მაღალი SUV პოზიცია","Maybach-ის უკანა სალონი"]'
    WHERE slug = 'mercedes-maybach-eqs-680-suv-2026'
      AND (
        description_en = 'All-electric Maybach flagship SUV in black — commanding ride height, zero-emission cabin silence, and flagship chauffeur service.'
        OR description_en = '2026 all-electric Mercedes-Maybach EQS 680 SUV in black for up to 3 guests and 3 suitcases. Elevated seating with zero engine noise.'
      )`,
  ).run();

  // Swap default seed images to real vehicle showcase photos without overwriting custom admin uploads.
  db.prepare(
    `UPDATE fleet SET image_url = '/images/fleet/maybach-s-class/showcase-v2.jpg'
     WHERE slug = 'mercedes-maybach-s-class-2026'
       AND image_url IN ('/images/fleet-maybach.jpg', '/images/fleet/maybach-s-class/exterior-front.jpg', '/images/fleet/maybach-s-class/showcase.jpg')`,
  ).run();
  db.prepare(
    `UPDATE fleet SET image_url = '/images/fleet/s-class/showcase-v2.jpg'
     WHERE slug = 'mercedes-benz-s-class-2026'
       AND image_url IN ('/images/fleet-sclass.jpg', '/images/fleet/s-class/exterior-front.jpg', '/images/fleet/s-class/showcase.jpg')`,
  ).run();
  db.prepare(
    `UPDATE fleet SET image_url = '/images/fleet/v-class-2026/showcase-v2.jpg'
     WHERE slug = 'mercedes-benz-v-class-2026'
       AND image_url IN ('/images/fleet-vclass-2026.jpg', '/images/fleet/v-class-2026/exterior-front.jpg', '/images/fleet/v-class-2026/showcase.jpg')`,
  ).run();
  db.prepare(
    `UPDATE fleet SET image_url = '/images/fleet/v-class-2025/showcase-v2.jpg'
     WHERE slug = 'mercedes-benz-v-class-2025'
       AND image_url IN ('/images/fleet-vclass-2025.jpg', '/images/fleet/v-class-2025/exterior-front.jpg', '/images/fleet/v-class-2025/showcase.jpg')`,
  ).run();
  db.prepare(
    `UPDATE fleet SET image_url = '/images/fleet/maybach-eqs/exterior-front-v2.jpg'
     WHERE slug = 'mercedes-maybach-eqs-680-suv-2026'
       AND image_url IN ('/images/fleet-maybach-eqs.jpg', '/images/fleet/maybach-eqs/exterior-front.jpg')`,
  ).run();
}

function migrateDefaultAirportTariffs(db: DatabaseSync) {
  db.prepare(
    `UPDATE fleet SET airport_gel = 800
     WHERE slug IN ('mercedes-maybach-s-class-2026', 'mercedes-maybach-eqs-680-suv-2026')
       AND airport_gel = 750`,
  ).run();
  db.prepare(
    `UPDATE fleet SET airport_gel = 400
     WHERE slug = 'mercedes-benz-v-class-2026'
       AND airport_gel = 350`,
  ).run();
}

function migrateEnsureCamryVehicle(db: DatabaseSync) {
  db.prepare(
    `INSERT OR IGNORE INTO fleet (
      slug, name, year, category_en, category_ru, category_ka,
      passengers, luggage, airport_gel, hourly_gel, day_gel, extra_hour_gel,
      image_url, description_en, description_ru, description_ka,
      highlights_en, highlights_ru, highlights_ka, is_active, sort_order
    ) VALUES (
      'toyota-camry-hybrid-2026',
      'Toyota Camry Hybrid AWD',
      2026,
      'Business Sedan',
      'Бизнес-седан',
      'ბიზნეს-სედანი',
      3,
      3,
      100,
      70,
      350,
      35,
      '/images/fleet/toyota-camry/showcase.jpg',
      '2026 black Toyota Camry SE Hybrid AWD for up to 3 guests and 3 suitcases. Quiet hybrid cabin with all-wheel drive for Tbilisi airport transfers, city meetings, and day trips.',
      'Чёрный Toyota Camry SE Hybrid AWD 2026 года до 3 пассажиров и 3 чемоданов. Тихий гибридный салон и полный привод для трансферов из аэропорта TBS, поездок по Тбилиси и экскурсий.',
      '2026 წლის შავი Toyota Camry SE Hybrid AWD 3 მგზავრამდე და 3 ჩემოდანზე. მშვიდი ჰიბრიდული სალონი და სრული ამძრაობა TBS აეროპორტის ტრანსფერებისა და დღიური მგზავრობებისთვის.',
      '["2026 AWD Hybrid (HEV)","Quiet cabin · Wi-Fi & chilled water","TBS airport & all-weather day trips"]',
      '["Полный привод Hybrid AWD 2026","Тихий салон · Wi-Fi и вода","Аэропорт TBS и поездки по Грузии"]',
      '["2026 AWD ჰიბრიდი (HEV)","მშვიდი სალონი · Wi-Fi და წყალი","TBS აეროპორტი და დღიური ტურები"]',
      1,
      6
    )`,
  ).run();
}

/**
 * Adds the Sprinter once as a hidden draft. Year, seats, fares and photo are left empty on purpose:
 * the owner fills them in the admin panel before showing it (see `getMissingForShowroom`).
 */
function migrateAddSprinterDraft(db: DatabaseSync) {
  const flag = "migration_sprinter_draft";
  // Several build workers can open the database at once; only the one that sets the flag inserts.
  const claimed = db
    .prepare("INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, '1')")
    .run(flag);
  if (claimed.changes === 0) return;

  db.prepare(
    `INSERT OR IGNORE INTO fleet (
      slug, name, year, category_en, category_ru, category_ka,
      passengers, luggage, airport_gel, hourly_gel, day_gel, extra_hour_gel,
      image_url, description_en, description_ru, description_ka, is_active, sort_order
    ) VALUES (
      'mercedes-benz-sprinter',
      'Mercedes-Benz Sprinter',
      0,
      'Group minibus',
      'Микроавтобус для групп',
      'მიკროავტობუსი ჯგუფებისთვის',
      0, 0, 0, 0, 0, 0,
      '',
      'Mercedes-Benz Sprinter with a driver for larger groups, delegations and events.',
      'Mercedes-Benz Sprinter с водителем для больших групп, делегаций и мероприятий.',
      'Mercedes-Benz Sprinter მძღოლით დიდი ჯგუფებისთვის, დელეგაციებისა და ღონისძიებებისთვის.',
      0,
      7
    )`,
  ).run();
}

/** Details a vehicle still needs before it can be shown to visitors. */
export function getMissingForShowroom(v: Omit<FleetVehicle, "id" | "created_at">): string[] {
  const missing: string[] = [];
  if (!(v.year > 0)) missing.push("year");
  if (!(v.passengers > 0)) missing.push("guests");
  if (!(v.airport_gel > 0)) missing.push("airport fare");
  if (!(v.hourly_gel > 0)) missing.push("hourly fare");
  if (!(v.day_gel > 0)) missing.push("full-day fare");
  if (!(v.extra_hour_gel > 0)) missing.push("extra-hour fare");
  if (!v.image_url) missing.push("photo");
  return missing;
}

function migrateDefaultVClassDifferentiation(db: DatabaseSync) {
  // Only updates untouched legacy seed copy; leaves any admin-edited descriptions intact.
  db.prepare(
    `UPDATE fleet SET
      category_en = '2026 Facelift',
      category_ru = 'Рестайлинг 2026',
      category_ka = '2026 რესტაილინგი',
      description_en = 'Our newest 2026 facelift black V-Class with refreshed MBUX cockpit, ambient cabin lighting, and generous luggage bay — built for families, delegations, and mountain tours.',
      description_ru = 'Обновлённый чёрный V-Class 2026 года с новым салоном MBUX, атмосферной подсветкой и вместительным багажником — для семей, делегаций и горных маршрутов.',
      description_ka = 'განახლებული 2026 წლის შავი V-Class ახალი MBUX სალონით, ატმოსფერული განათებითა და ტევადი საბარგულით — იდეალურია ოჯახებისა და დელეგაციებისთვის.',
      highlights_en = '["2026 facelift cabin & MBUX","Up to 7 guests · 7 large bags","Ideal for Caucasus & wine routes"]',
      highlights_ru = '["Обновлённый салон 2026 и MBUX","До 7 гостей · 7 чемоданов","Комфорт на горных маршрутах"]',
      highlights_ka = '["2026 წლის განახლებული MBUX სალონი","7 სტუმრამდე · 7 ჩემოდანი","საუკეთესო კავკასიონის მარშრუტებზე"]'
    WHERE slug = 'mercedes-benz-v-class-2026'
      AND category_en = 'Signature'`,
  ).run();

  db.prepare(
    `UPDATE fleet SET
      category_en = '2025 Classic · 2nd Unit',
      category_ru = 'Классика 2025 · 2-й борт',
      category_ka = '2025 კლასიკა · მე-2 ერთეული',
      description_en = 'Our second black 7-seat V-Class (2025 model year) offered at the exact same tariff — giving groups higher availability and allowing two-van convoys for delegations up to 14 guests.',
      description_ru = 'Второй чёрный 7-местный V-Class (2025 модельного года) по тому же тарифу — обеспечивает высокую доступность и позволяет подавать два минивэна для групп до 14 гостей.',
      description_ka = 'მეორე შავი 7-ადგილიანი V-Class (2025 წლის მოდელი) იმავე ტარიფით — მეტი ხელმისაწვდომობისა და 14 სტუმრამდე დელეგაციების ორი ავტომობილით მომსახურებისთვის.',
      highlights_en = '["Second 7-seat unit · same fixed tariff","Pair with 2026 V-Class for up to 14 guests","Wi-Fi, chilled water & airport meet-and-greet"]',
      highlights_ru = '["Второй 7-местный борт · единый тариф","В паре с V-Class 2026 — до 14 гостей","Wi-Fi, вода и встреча в аэропорту"]',
      highlights_ka = '["მეორე 7-ადგილიანი ერთეული · იგივე ტარიფი","2026 V-Class-თან ერთად — 14 სტუმრამდე","Wi-Fi, წყალი და აეროპორტში დახვედრა"]'
    WHERE slug = 'mercedes-benz-v-class-2025'
      AND category_en = 'Signature'`,
  ).run();
}

function seedFleetIfEmpty(db: DatabaseSync) {
  const row = db.prepare("SELECT COUNT(*) as count FROM fleet").get() as { count: number };
  if (row.count > 0) return;

  const initialFleet = [
    {
      slug: "mercedes-benz-s-class-2026",
      name: "Mercedes-Benz S-Class",
      year: 2026,
      category_en: "Executive",
      category_ru: "Представительский",
      category_ka: "აღმასრულებელი",
      passengers: 3,
      luggage: 3,
      airport_gel: 500,
      hourly_gel: 200,
      day_gel: 1500,
      extra_hour_gel: 150,
      image_url: "/images/fleet/s-class/showcase-v2.jpg",
      description_en:
        "2026 black Mercedes-Benz S-Class for up to 3 guests and 3 suitcases. Quiet rear cabin for Tbilisi Airport pickups and city meetings.",
      description_ru:
        "Чёрный Mercedes-Benz S-Class 2026 года до 3 пассажиров и 3 чемоданов. Тихий задний салон для встреч в аэропорту и деловых поездок по Тбилиси.",
      description_ka:
        "2026 წლის შავი Mercedes-Benz S-Class 3 მგზავრამდე და 3 ჩემოდანზე. მშვიდი უკანა სალონი თბილისის აეროპორტის ტრანსფერებისა და საქმიანი შეხვედრებისთვის.",
      highlights_en: ["Rear executive seating", "Acoustic cabin glass", "Wi-Fi and chilled water"],
      highlights_ru: ["Задний салон бизнес-класса", "Шумоизоляция салона", "Wi-Fi и питьевая вода"],
      highlights_ka: ["ბიზნეს-კლასის უკანა სალონი", "ხმის იზოლაცია", "Wi-Fi და სასმელი წყალი"],
      sort_order: 1,
    },
    {
      slug: "mercedes-maybach-s-class-2026",
      name: "Mercedes-Maybach S-Class",
      year: 2026,
      category_en: "Maybach",
      category_ru: "Майбах",
      category_ka: "მაიბახი",
      passengers: 3,
      luggage: 3,
      airport_gel: 800,
      hourly_gel: 300,
      day_gel: 2500,
      extra_hour_gel: 250,
      image_url: "/images/fleet/maybach-s-class/showcase-v2.jpg",
      description_en:
        "Extended-wheelbase 2026 Mercedes-Maybach S-Class with reclining rear lounge seats and footrests for up to 3 guests.",
      description_ru:
        "Удлинённый Mercedes-Maybach S-Class 2026 года с откидными задними креслами и подножками для 3 пассажиров.",
      description_ka:
        "2026 წლის გაფართოებული Mercedes-Maybach S-Class უკანა ლაუნჯ-სავარძლებითა და ფეხის საყრდენით 3 მგზავრამდე.",
      highlights_en: ["Extended rear legroom", "Reclining seats with footrests", "Wi-Fi and chilled water"],
      highlights_ru: ["Увеличенное пространство сзади", "Откидные кресла с подножками", "Wi-Fi и питьевая вода"],
      highlights_ka: ["გაფართოებული უკანა სივრცე", "გადასაწევი სავარძლები ფეხის საყრდენით", "Wi-Fi და სასმელი წყალი"],
      sort_order: 2,
    },
    {
      slug: "mercedes-benz-v-class-2026",
      name: "Mercedes-Benz V-Class",
      year: 2026,
      category_en: "2026 Facelift",
      category_ru: "Рестайлинг 2026",
      category_ka: "2026 რესტაილინგი",
      passengers: 7,
      luggage: 7,
      airport_gel: 400,
      hourly_gel: 200,
      day_gel: 1350,
      extra_hour_gel: 135,
      image_url: "/images/fleet/v-class-2026/showcase-v2.jpg",
      description_en:
        "Our newest 2026 facelift black V-Class with refreshed MBUX cockpit, ambient cabin lighting, and generous luggage bay — built for families, delegations, and mountain tours.",
      description_ru:
        "Обновлённый чёрный V-Class 2026 года с новым салоном MBUX, атмосферной подсветкой и вместительным багажником — для семей, делегаций и горных маршрутов.",
      description_ka:
        "განახლებული 2026 წლის შავი V-Class ახალი MBUX სალონით, ატმოსფერული განათებითა და ტევადი საბარგულით — იდეალურია ოჯახებისა და დელეგაციებისთვის.",
      highlights_en: ["2026 facelift cabin & MBUX", "Up to 7 guests · 7 large bags", "Ideal for Caucasus & wine routes"],
      highlights_ru: ["Обновлённый салон 2026 и MBUX", "До 7 гостей · 7 чемоданов", "Комфорт на горных маршрутах"],
      highlights_ka: ["2026 წლის განახლებული MBUX სალონი", "7 სტუმრამდე · 7 ჩემოდანი", "საუკეთესო კავკასიონის მარშრუტებზე"],
      sort_order: 3,
    },
    {
      slug: "mercedes-benz-v-class-2025",
      name: "Mercedes-Benz V-Class",
      year: 2025,
      category_en: "2025 Classic · 2nd Unit",
      category_ru: "Классика 2025 · 2-й борт",
      category_ka: "2025 კლასიკა · მე-2 ერთეული",
      passengers: 7,
      luggage: 7,
      airport_gel: 350,
      hourly_gel: 200,
      day_gel: 1350,
      extra_hour_gel: 135,
      image_url: "/images/fleet/v-class-2025/showcase-v2.jpg",
      description_en:
        "Our second black 7-seat V-Class (2025 model year) offered at the exact same tariff — giving groups higher availability and allowing two-van convoys for delegations up to 14 guests.",
      description_ru:
        "Второй чёрный 7-местный V-Class (2025 модельного года) по тому же тарифу — обеспечивает высокую доступность и позволяет подавать два минивэна для групп до 14 гостей.",
      description_ka:
        "მეორე შავი 7-ადგილიანი V-Class (2025 წლის მოდელი) იმავე ტარიფით — მეტი ხელმისაწვდომობისა და 14 სტუმრამდე დელეგაციების ორი ავტომობილით მომსახურებისთვის.",
      highlights_en: [
        "Second 7-seat unit · same fixed tariff",
        "Pair with 2026 V-Class for up to 14 guests",
        "Wi-Fi, chilled water & airport meet-and-greet",
      ],
      highlights_ru: [
        "Второй 7-местный борт · единый тариф",
        "В паре с V-Class 2026 — до 14 гостей",
        "Wi-Fi, вода и встреча в аэропорту",
      ],
      highlights_ka: [
        "მეორე 7-ადგილიანი ერთეული · იგივე ტარიფი",
        "2026 V-Class-თან ერთად — 14 სტუმრამდე",
        "Wi-Fi, წყალი და აეროპორტში დახვედრა",
      ],
      sort_order: 4,
    },
    {
      slug: "mercedes-maybach-eqs-680-suv-2026",
      name: "Mercedes-Maybach EQS 680 SUV",
      year: 2026,
      category_en: "Electric Flagship",
      category_ru: "Электрический флагман",
      category_ka: "ელექტრო ფლაგმანი",
      passengers: 3,
      luggage: 3,
      airport_gel: 800,
      hourly_gel: 300,
      day_gel: 2500,
      extra_hour_gel: 250,
      image_url: "/images/fleet/maybach-eqs/exterior-front-v2.jpg",
      description_en:
        "2026 all-electric Mercedes-Maybach EQS 680 SUV in black for up to 3 guests and 3 suitcases. Elevated seating with no engine noise.",
      description_ru:
        "Полностью электрический чёрный Mercedes-Maybach EQS 680 SUV 2026 года до 3 пассажиров и 3 чемоданов. Высокая посадка и ход без шума двигателя.",
      description_ka:
        "2026 წლის სრულად ელექტრო შავი Mercedes-Maybach EQS 680 SUV 3 მგზავრამდე და 3 ჩემოდანზე. მაღალი პოზიცია და სვლა ძრავის ხმაურის გარეშე.",
      highlights_en: ["All-electric, no engine noise", "High SUV seating position", "Maybach rear cabin"],
      highlights_ru: ["Электропривод без шума двигателя", "Высокая посадка SUV", "Задний салон Maybach"],
      highlights_ka: ["ელექტრო სვლა ძრავის ხმაურის გარეშე", "მაღალი SUV პოზიცია", "Maybach-ის უკანა სალონი"],
      sort_order: 5,
    },
    {
      slug: "toyota-camry-hybrid-2026",
      name: "Toyota Camry Hybrid AWD",
      year: 2026,
      category_en: "Business Sedan",
      category_ru: "Бизнес-седан",
      category_ka: "ბიზნეს-სედანი",
      passengers: 3,
      luggage: 3,
      airport_gel: 100,
      hourly_gel: 70,
      day_gel: 350,
      extra_hour_gel: 35,
      image_url: "/images/fleet/toyota-camry/showcase.jpg",
      description_en:
        "2026 black Toyota Camry SE Hybrid AWD for up to 3 guests and 3 suitcases. Quiet hybrid cabin with all-wheel drive for Tbilisi airport transfers, city meetings, and day trips.",
      description_ru:
        "Чёрный Toyota Camry SE Hybrid AWD 2026 года до 3 пассажиров и 3 чемоданов. Тихий гибридный салон и полный привод для трансферов из аэропорта TBS, поездок по Тбилиси и экскурсий.",
      description_ka:
        "2026 წლის შავი Toyota Camry SE Hybrid AWD 3 მგზავრამდე და 3 ჩემოდანზე. მშვიდი ჰიბრიდული სალონი და სრული ამძრაობა TBS აეროპორტის ტრანსფერებისა და დღიური მგზავრობებისთვის.",
      highlights_en: ["2026 AWD Hybrid (HEV)", "Quiet cabin · Wi-Fi & chilled water", "TBS airport & all-weather day trips"],
      highlights_ru: ["Полный привод Hybrid AWD 2026", "Тихий салон · Wi-Fi и вода", "Аэропорт TBS и поездки по Грузии"],
      highlights_ka: ["2026 AWD ჰიბრიდი (HEV)", "მშვიდი სალონი · Wi-Fi და წყალი", "TBS აეროპორტი და დღიური ტურები"],
      sort_order: 6,
    },
  ];

  const stmt = db.prepare(`
    INSERT INTO fleet (
      slug, name, year, category_en, category_ru, category_ka,
      passengers, luggage, airport_gel, hourly_gel, day_gel, extra_hour_gel,
      image_url, description_en, description_ru, description_ka,
      highlights_en, highlights_ru, highlights_ka, is_active, sort_order
    ) VALUES (
      @slug, @name, @year, @category_en, @category_ru, @category_ka,
      @passengers, @luggage, @airport_gel, @hourly_gel, @day_gel, @extra_hour_gel,
      @image_url, @description_en, @description_ru, @description_ka,
      @highlights_en, @highlights_ru, @highlights_ka, 1, @sort_order
    )
  `);

  for (const item of initialFleet) {
    stmt.run({
      ...item,
      highlights_en: JSON.stringify(item.highlights_en),
      highlights_ru: JSON.stringify(item.highlights_ru),
      highlights_ka: JSON.stringify(item.highlights_ka),
    });
  }
}

function parseJsonArray(raw: unknown): string[] {
  if (typeof raw !== "string") return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

function mapFleetRow(row: Record<string, unknown>): FleetVehicle {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    name: String(row.name),
    year: Number(row.year),
    category_en: String(row.category_en),
    category_ru: String(row.category_ru),
    category_ka: String(row.category_ka),
    passengers: Number(row.passengers),
    luggage: Number(row.luggage),
    airport_gel: Number(row.airport_gel),
    hourly_gel: Number(row.hourly_gel),
    day_gel: Number(row.day_gel),
    extra_hour_gel: Number(row.extra_hour_gel),
    image_url: String(row.image_url),
    description_en: String(row.description_en),
    description_ru: String(row.description_ru),
    description_ka: String(row.description_ka),
    highlights_en: parseJsonArray(row.highlights_en),
    highlights_ru: parseJsonArray(row.highlights_ru),
    highlights_ka: parseJsonArray(row.highlights_ka),
    is_active: Boolean(row.is_active),
    sort_order: Number(row.sort_order),
    created_at: String(row.created_at),
  };
}

export function listFleet(includeInactive = false): FleetVehicle[] {
  const db = getDb();
  const query = includeInactive
    ? "SELECT * FROM fleet ORDER BY sort_order ASC, id ASC"
    : "SELECT * FROM fleet WHERE is_active = 1 ORDER BY sort_order ASC, id ASC";
  const rows = db.prepare(query).all() as Record<string, unknown>[];
  return rows.map(mapFleetRow);
}

export function getFleetById(id: number): FleetVehicle | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM fleet WHERE id = ?").get(id) as Record<string, unknown> | undefined;
  return row ? mapFleetRow(row) : null;
}

export function createFleetVehicle(input: Omit<FleetVehicle, "id" | "created_at">): FleetVehicle {
  const db = getDb();
  const info = db
    .prepare(`
      INSERT INTO fleet (
        slug, name, year, category_en, category_ru, category_ka,
        passengers, luggage, airport_gel, hourly_gel, day_gel, extra_hour_gel,
        image_url, description_en, description_ru, description_ka,
        highlights_en, highlights_ru, highlights_ka, is_active, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
    .run(
      input.slug,
      input.name,
      input.year,
      input.category_en,
      input.category_ru,
      input.category_ka,
      input.passengers,
      input.luggage,
      input.airport_gel,
      input.hourly_gel,
      input.day_gel,
      input.extra_hour_gel,
      input.image_url,
      input.description_en,
      input.description_ru,
      input.description_ka,
      JSON.stringify(input.highlights_en),
      JSON.stringify(input.highlights_ru),
      JSON.stringify(input.highlights_ka),
      input.is_active ? 1 : 0,
      input.sort_order,
    );
  return getFleetById(Number(info.lastInsertRowid))!;
}

export function updateFleetVehicle(id: number, patch: Partial<Omit<FleetVehicle, "id" | "created_at">>): FleetVehicle | null {
  const existing = getFleetById(id);
  if (!existing) return null;

  const merged = { ...existing, ...patch };
  const db = getDb();
  db.prepare(`
    UPDATE fleet SET
      slug = ?, name = ?, year = ?, category_en = ?, category_ru = ?, category_ka = ?,
      passengers = ?, luggage = ?, airport_gel = ?, hourly_gel = ?, day_gel = ?, extra_hour_gel = ?,
      image_url = ?, description_en = ?, description_ru = ?, description_ka = ?,
      highlights_en = ?, highlights_ru = ?, highlights_ka = ?, is_active = ?, sort_order = ?
    WHERE id = ?
  `).run(
    merged.slug,
    merged.name,
    merged.year,
    merged.category_en,
    merged.category_ru,
    merged.category_ka,
    merged.passengers,
    merged.luggage,
    merged.airport_gel,
    merged.hourly_gel,
    merged.day_gel,
    merged.extra_hour_gel,
    merged.image_url,
    merged.description_en,
    merged.description_ru,
    merged.description_ka,
    JSON.stringify(merged.highlights_en),
    JSON.stringify(merged.highlights_ru),
    JSON.stringify(merged.highlights_ka),
    merged.is_active ? 1 : 0,
    merged.sort_order,
    id,
  );
  return getFleetById(id);
}

export function deleteFleetVehicle(id: number): boolean {
  const db = getDb();
  const info = db.prepare("DELETE FROM fleet WHERE id = ?").run(id);
  return info.changes > 0;
}

export function createBooking(input: Omit<BookingRecord, "id" | "status" | "created_at">): BookingRecord {
  const db = getDb();
  const info = db
    .prepare(`
      INSERT INTO bookings (
        service_type, pickup, dropoff, pickup_datetime, vehicle_id, vehicle_name,
        passengers, luggage, flight_number, meet_and_greet, full_name, phone, email,
        notes, locale, currency, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')
    `)
    .run(
      input.service_type,
      input.pickup,
      input.dropoff,
      input.pickup_datetime,
      input.vehicle_id,
      input.vehicle_name,
      input.passengers,
      input.luggage,
      input.flight_number,
      input.meet_and_greet ? 1 : 0,
      input.full_name,
      input.phone,
      input.email,
      input.notes,
      input.locale,
      input.currency,
    );
  const row = db.prepare("SELECT * FROM bookings WHERE id = ?").get(Number(info.lastInsertRowid)) as Record<string, unknown>;
  return { ...row, meet_and_greet: Boolean(row.meet_and_greet) } as unknown as BookingRecord;
}

export function listBookings(): BookingRecord[] {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM bookings ORDER BY id DESC").all() as Record<string, unknown>[];
  return rows.map((r) => ({ ...r, meet_and_greet: Boolean(r.meet_and_greet) }) as unknown as BookingRecord);
}

export function updateBookingStatus(id: number, status: RequestStatus): boolean {
  const db = getDb();
  const info = db.prepare("UPDATE bookings SET status = ? WHERE id = ?").run(status, id);
  return info.changes > 0;
}

export function deleteBooking(id: number): boolean {
  const db = getDb();
  const info = db.prepare("DELETE FROM bookings WHERE id = ?").run(id);
  return info.changes > 0;
}

export function createCorporateEnquiry(input: Omit<CorporateEnquiryRecord, "id" | "status" | "created_at">): CorporateEnquiryRecord {
  const db = getDb();
  const info = db
    .prepare(`
      INSERT INTO corporate_enquiries (company, contact_name, work_email, phone, monthly_rides, requirements, locale, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'new')
    `)
    .run(input.company, input.contact_name, input.work_email, input.phone, input.monthly_rides, input.requirements, input.locale);
  return db.prepare("SELECT * FROM corporate_enquiries WHERE id = ?").get(Number(info.lastInsertRowid)) as unknown as CorporateEnquiryRecord;
}

export function listCorporateEnquiries(): CorporateEnquiryRecord[] {
  const db = getDb();
  return db.prepare("SELECT * FROM corporate_enquiries ORDER BY id DESC").all() as unknown as CorporateEnquiryRecord[];
}

export function updateCorporateStatus(id: number, status: RequestStatus): boolean {
  const db = getDb();
  const info = db.prepare("UPDATE corporate_enquiries SET status = ? WHERE id = ?").run(status, id);
  return info.changes > 0;
}

export function createContactMessage(input: Omit<ContactMessageRecord, "id" | "status" | "created_at">): ContactMessageRecord {
  const db = getDb();
  const info = db
    .prepare(`
      INSERT INTO contact_messages (full_name, email, phone, journey, locale, status)
      VALUES (?, ?, ?, ?, ?, 'new')
    `)
    .run(input.full_name, input.email, input.phone, input.journey, input.locale);
  return db.prepare("SELECT * FROM contact_messages WHERE id = ?").get(Number(info.lastInsertRowid)) as unknown as ContactMessageRecord;
}

export function listContactMessages(): ContactMessageRecord[] {
  const db = getDb();
  return db.prepare("SELECT * FROM contact_messages ORDER BY id DESC").all() as unknown as ContactMessageRecord[];
}

export function updateContactStatus(id: number, status: RequestStatus): boolean {
  const db = getDb();
  const info = db.prepare("UPDATE contact_messages SET status = ? WHERE id = ?").run(status, id);
  return info.changes > 0;
}

const DEFAULT_SETTINGS: SiteSettings = {
  phone_display: SITE_CONFIG.phoneDisplay,
  whatsapp_number: SITE_CONFIG.whatsappNumber,
  contact_email: SITE_CONFIG.contactEmail,
  instagram_url: SITE_CONFIG.socials.instagram,
  tiktok_url: SITE_CONFIG.socials.tiktok,
  facebook_url: SITE_CONFIG.socials.facebook,
  cancellation_hours: "24",
  payment_methods: "Cash (GEL / USD / EUR), Card, Corporate Invoice",
  announcement_enabled: false,
  announcement_text: "",
};

export function getSiteSettings(): SiteSettings {
  const db = getDb();
  const rows = db.prepare("SELECT key, value FROM site_settings").all() as Array<{
    key: string;
    value: string;
  }>;
  const map = new Map(rows.map((r) => [r.key, r.value]));
  const storedEmail = map.get("contact_email")?.trim();
  const storedFacebook = map.get("facebook_url")?.trim();
  const resolvedEmail =
    !storedEmail || storedEmail === "n.chigladze112@gmail.com"
      ? DEFAULT_SETTINGS.contact_email
      : storedEmail;
  const resolvedFacebook =
    !storedFacebook || storedFacebook.includes("profile.php?id=61596893708630")
      ? DEFAULT_SETTINGS.facebook_url
      : storedFacebook;

  return {
    phone_display: map.get("phone_display") ?? DEFAULT_SETTINGS.phone_display,
    whatsapp_number: map.get("whatsapp_number") ?? DEFAULT_SETTINGS.whatsapp_number,
    contact_email: resolvedEmail,
    instagram_url: map.get("instagram_url")?.trim() || DEFAULT_SETTINGS.instagram_url,
    tiktok_url: map.get("tiktok_url") ?? DEFAULT_SETTINGS.tiktok_url,
    facebook_url: resolvedFacebook,
    cancellation_hours: map.get("cancellation_hours") ?? DEFAULT_SETTINGS.cancellation_hours,
    payment_methods: map.get("payment_methods") ?? DEFAULT_SETTINGS.payment_methods,
    announcement_enabled:
      map.has("announcement_enabled")
        ? map.get("announcement_enabled") === "1"
        : DEFAULT_SETTINGS.announcement_enabled,
    announcement_text: map.get("announcement_text") ?? DEFAULT_SETTINGS.announcement_text,
  };
}

export function updateSiteSettings(patch: Partial<SiteSettings>): SiteSettings {
  const db = getDb();
  const upsert = db.prepare(
    "INSERT INTO site_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
  );
  const entries: Array<[string, string]> = [];
  if (patch.phone_display !== undefined) entries.push(["phone_display", patch.phone_display.trim()]);
  if (patch.whatsapp_number !== undefined) {
    entries.push(["whatsapp_number", patch.whatsapp_number.replace(/[^\d]/g, "")]);
  }
  if (patch.contact_email !== undefined) entries.push(["contact_email", patch.contact_email.trim()]);
  if (patch.instagram_url !== undefined) entries.push(["instagram_url", patch.instagram_url.trim()]);
  if (patch.tiktok_url !== undefined) entries.push(["tiktok_url", patch.tiktok_url.trim()]);
  if (patch.facebook_url !== undefined) entries.push(["facebook_url", patch.facebook_url.trim()]);
  if (patch.cancellation_hours !== undefined) {
    entries.push(["cancellation_hours", String(patch.cancellation_hours).trim()]);
  }
  if (patch.payment_methods !== undefined) {
    entries.push(["payment_methods", patch.payment_methods.trim()]);
  }
  if (patch.announcement_enabled !== undefined) {
    entries.push(["announcement_enabled", patch.announcement_enabled ? "1" : "0"]);
  }
  if (patch.announcement_text !== undefined) {
    entries.push(["announcement_text", patch.announcement_text.trim()]);
  }
  for (const [k, v] of entries) {
    upsert.run(k, v);
  }
  return getSiteSettings();
}
