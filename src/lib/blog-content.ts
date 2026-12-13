import type { Locale } from "./i18n";

export interface BlogTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface BlogRelatedLink {
  href: string; // path after /{locale}, e.g. "/routes/tbilisi-airport-transfer"
  label: string;
}

export interface BlogArticleLocalized {
  metaTitle: string;
  metaDescription: string;
  imageAlt: string;
  category: string;
  readingTime: string;
  headline: string;
  answerFirst: string;
  table?: BlogTable;
  sections: Array<{ heading: string; paragraphs: string[] }>;
  faqs: Array<{ q: string; a: string }>;
  sources?: string[];
  pillarLinks: BlogRelatedLink[];
  ctaLabel: string;
  ctaHref: string;
}

export interface BlogArticle {
  slug: string;
  image: string;
  datePublished: string;
  dateModified: string;
  content: Record<Locale, BlogArticleLocalized>;
}

export const BLOG_INDEX_META: Record<
  Locale,
  {
    metaTitle: string;
    metaDescription: string;
    heading: string;
    lede: string;
    readArticleLabel: string;
  }
> = {
  en: {
    metaTitle: "Georgia Chauffeur & Travel Guides Blog | PrimeCarGeo",
    metaDescription:
      "Practical guides on Tbilisi Airport (TBS) transfers, winter driving laws to Gudauri, Kakheti wine routes, and official Georgia travel statistics.",
    heading: "Georgia Ground Transport & Route Guides",
    lede: "Operational guides on Tbilisi Airport pickups, winter road regulations on Cross Pass, Kakheti wine day timing, and sourced Georgian tourism data.",
    readArticleLabel: "Read full guide",
  },
  ru: {
    metaTitle: "Блог и гиды по поездкам по всей Грузии | PrimeCarGeo",
    metaDescription:
      "Практические разборы: сравнение сервиса с водителем и такси, зимние законы на Крестовом перевале, винные маршруты Кахетии и статистика TBS.",
    heading: "Практические гиды по дорогам и трансферам Грузии",
    lede: "Разборы поездок из аэропорта Тбилиси, зимние правила на Крестовом перевале, планирование винного дня в Кахетии и официальная статистика туризма.",
    readArticleLabel: "Читать материал",
  },
  ka: {
    metaTitle: "საქართველოს მგზავრობის გზამკვლევი და ბლოგი | PrimeCarGeo",
    metaDescription:
      "პრაქტიკული გზამკვლევები თბილისის აეროპორტის (TBS) ტრანსფერებზე, გუდაურის ზამთრის რეგულაციებზე, კახეთის მარშრუტებსა და ტურიზმის სტატისტიკაზე.",
    heading: "საქართველოს გზებისა და მგზავრობის პრაქტიკული გზამკვლევი",
    lede: "დეტალური ინფორმაცია TBS აეროპორტის ტრანსფერებზე, ჯვრის უღელტეხილის ზამთრის რეგულაციებზე, კახეთის ღვინის ტურებსა და ოფიციალურ სტატისტიკაზე.",
    readArticleLabel: "სტატიის წაკითხვა",
  },
};

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "chauffeur-vs-transfer-apps-georgia",
    image: "/images/fleet-sclass.jpg",
    datePublished: "2026-12-07T00:00:00Z",
    dateModified: "2026-12-07T00:00:00Z",
    content: {
      en: {
        metaTitle: "Chauffeur vs GoTrip & Bolt in Georgia | PrimeCarGeo",
        metaDescription:
          "Compare private Mercedes-Benz chauffeur service in Tbilisi against GoTrip, Bolt, and Daytrip on vehicle age, airport wait time, and GEL pricing.",
        imageAlt: "Black 2026 Mercedes-Benz S-Class parked in central Tbilisi for private chauffeur comparison",
        category: "Service Comparison",
        readingTime: "6 min read",
        headline: "Private Mercedes-Benz Chauffeur vs. GoTrip, Bolt, and Daytrip in Georgia",
        answerFirst:
          "Bolt works well for short 15 to 25 GEL rides inside central Tbilisi, and peer-to-peer marketplaces like GoTrip or Daytrip serve budget intercity sightseeing in older private cars. A dedicated 2025 to 2026 Mercedes-Benz chauffeur operator fits travelers who require guaranteed model years, 60-minute airport meet-and-greet at TBS, commercial passenger insurance, and corporate invoicing.",
        table: {
          caption: "Side-by-side ground transport comparison in Tbilisi and Georgia",
          headers: ["Feature", "PrimeCarGeo Chauffeur", "GoTrip / Peer-to-Peer", "Ride-Hailing (Bolt)"],
          rows: [
            ["Fleet model years", "2025 to 2026 black Mercedes-Benz only", "Mixed owner cars (often 2010 to 2018)", "Mixed economy & comfort sedans"],
            ["TBS Airport meet & greet", "Inside arrivals with name sign + 60 min wait", "Varies by individual driver", "Curbside pickup after landing"],
            ["TBS to central Tbilisi fare", "350–400 GEL (V-Class) to 800 GEL (Maybach)", "Approx. 60 to 120 GEL depending on car", "Approx. 25 to 55 GEL (dynamic surge)"],
            ["Full-day intercity charter", "1,350 GEL (V-Class, up to 9h) to 2,500 GEL", "Approx. 250 to 550 GEL depending on route", "Not designed for multi-stop day tours"],
            ["Corporate & embassy billing", "Monthly invoice in GEL, USD, or EUR", "Cash to driver or card per trip", "In-app card receipt per ride"],
          ],
        },
        sections: [
          {
            heading: "When should you use Bolt or a peer-to-peer driver platform?",
            paragraphs: [
              "If you are traveling solo with one carry-on bag and taking a 10-minute hop from Rustaveli Avenue to Vake, opening Bolt on your phone is fast and inexpensive. Similarly, independent backpackers or budget couples planning a flexible daytime drive to Kazbegi often use GoTrip.ge to pick an owner-driver in a Toyota Prius or older minivan with free photo stops.",
              "The trade-off on peer-to-peer marketplaces is vehicle variance and corporate accountability. Each car is owned and maintained by an individual driver, vehicle ages span over a decade, and multi-car delegation logistics or consolidated monthly invoices are not part of the model.",
            ],
          },
          {
            heading: "When does a dedicated 2025 to 2026 Mercedes-Benz fleet make sense?",
            paragraphs: [
              "Overnight flights into Tbilisi International Airport (TBS) frequently land between 01:30 and 05:00 AM. Families arriving with 6 suitcases or ski bags, visiting executives, and embassy guests need a confirmed vehicle waiting at customs exit regardless of flight delays. Every PrimeCarGeo pickup tracks your flight live and includes 60 minutes of complimentary waiting time after touchdown.",
              "You also know the exact vehicle before you board your flight: a 2025 (350 GEL) or 2026 (400 GEL) 7-seat black Mercedes-Benz V-Class, a 2026 Mercedes-Benz S-Class (500 GEL), or a 2026 Mercedes-Maybach S-Class or all-electric Maybach EQS 680 SUV (800 GEL).",
            ],
          },
          {
            heading: "How luggage capacity and winter mountain tires differ on long routes",
            paragraphs: [
              "Standard ride-hailing sedans and compact hybrids struggle when 4 to 7 passengers carry full-size winter suitcases or snowboards toward Gudauri and Bakuriani. Splitting a family or executive group across two random cars removes half the convenience of private travel.",
              "Our two matching long-wheelbase black V-Class vans carry up to 7 passengers with 7 large bags in a single cabin, or up to 14 passengers across a two-van convoy. From December through March, every vehicle runs three-peak mountain snowflake (3PMSF) winter tires compliant with Georgian Government Decree No. 526.",
            ],
          },
        ],
        faqs: [
          {
            q: "Why does a Mercedes-Benz V-Class airport transfer cost 350 GEL compared to a 30 GEL app taxi?",
            a: "The 350 GEL (2025) / 400 GEL (2026) fixed rate covers a 7-passenger black Mercedes-Benz V-Class, airport terminal parking, arrivals hall meet-and-greet with a name sign, live flight monitoring, 60 minutes of free post-landing wait time, and luggage handling for up to 7 large suitcases.",
          },
          {
            q: "Can we book two identical black vans for a 12-person group?",
            a: "Yes. We operate both a 2026 facelift black V-Class (400 GEL TBS airport) and a 2025 black V-Class (350 GEL TBS airport); both share the same 1,350 GEL full-day rate (up to 9 hours).",
          },
          {
            q: "Do you offer written fare confirmation before dispatch?",
            a: "Yes. Every reservation receives written confirmation via WhatsApp or email listing the exact Mercedes-Benz model, license plate, chauffeur contact, and total GEL tariff before pickup.",
          },
        ],
        pillarLinks: [
          { href: "/routes/tbilisi-airport-transfer", label: "Tbilisi Airport (TBS) fixed-rate transfer guide" },
          { href: "/fleet/mercedes-v-class", label: "2025 & 2026 Mercedes-Benz V-Class specs & GEL tariffs" },
          { href: "/routes/corporate-chauffeur-tbilisi", label: "Corporate & diplomatic monthly account details" },
        ],
        ctaLabel: "Check Fleet Availability",
        ctaHref: "/#book",
      },
      ru: {
        metaTitle: "Водитель Mercedes или GoTrip и Bolt в Грузии | PrimeCarGeo",
        metaDescription:
          "Честное сравнение частного сервиса Mercedes-Benz с GoTrip, Bolt и Daytrip в Грузии: класс авто, ожидание в аэропорту TBS, оплата и тарифы в GEL.",
        imageAlt: "Чёрный седан Mercedes-Benz S-Class 2026 года в центре Тбилиси",
        category: "Сравнение сервисов",
        readingTime: "6 мин чтения",
        headline: "Частный водитель на Mercedes-Benz или GoTrip, Bolt и Daytrip в Грузии",
        answerFirst:
          "Приложение Bolt удобно для коротких поездок по центру Тбилиси за 15-25 лари, а маркетплейсы частных водителей вроде GoTrip и Daytrip подходят для бюджетных загородных маршрутов на личных автомобилях разных лет. Выделенный автопарк чёрных Mercedes-Benz 2025-2026 годов выбирают, когда важны точный год выпуска машины, встреча в зале прилёта TBS с 60 минутами ожидания и безналичный корпоративный счёт.",
        table: {
          caption: "Сравнение форматов поездок с водителем в Тбилиси и по Грузии",
          headers: ["Параметр", "PrimeCarGeo (шофёр-сервис)", "GoTrip / частники", "Городское такси (Bolt)"],
          rows: [
            ["Автопарк и год выпуска", "Только чёрные Mercedes-Benz 2025-2026", "Личные авто водителей (часто 2010-2018)", "Седаны эконом и комфорт класса"],
            ["Встреча в аэропорту TBS", "В зале прилёта с табличкой + 60 мин ожидания", "Зависит от конкретного водителя", "Подача к выходу после вызова"],
            ["Тариф TBS → центр Тбилиси", "350–800 GEL (V-Class – Maybach)", "Около 60-120 GEL в зависимости от авто", "Около 25-55 GEL (динамический спрос)"],
            ["Полный день по регионам", "1 350–2 500 GEL (до 9 часов)", "Около 250-550 GEL по маршруту", "Не рассчитано на дневные туры"],
            ["Оплата для компаний", "Ежемесячный счёт в GEL, USD или EUR", "Наличными водителю или картой за рейс", "Чек в приложении за поездку"],
          ],
        },
        sections: [
          {
            heading: "В каких случаях удобнее вызвать Bolt или заказать авто на маркетплейсе?",
            paragraphs: [
              "Для одиночной поездки без багажа на 10 минут от проспекта Руставели до Ваке проще всего открыть Bolt. Туристам с ограниченным бюджетом, которые хотят проехать по Грузии на обычном легковом гибриде или компактном минивэне с остановками для фото, хорошо подходит платформа GoTrip.ge.",
              "Главное ограничение маркетплейсов связано с тем, что каждый автомобиль принадлежит частному владельцу. Возраст машин, состояние подвески и объём багажника сильно различаются, а организовать синхронную подачу нескольких одинаковых автомобилей с единым корпоративным договором невозможно.",
            ],
          },
          {
            heading: "Когда оправдан собственный автопарк чёрных Mercedes-Benz 2025-2026 годов?",
            paragraphs: [
              "Большинство международных рейсов прилетают в аэропорт Тбилиси (TBS) ночью между 01:30 и 05:00. Семьям с детьми и чемоданами, руководителям компаний и дипломатическим гостям нужна гарантированная машина у выхода из таможенной зоны даже при двухчасовой задержке самолёта. Диспетчерская PrimeCarGeo отслеживает посадку онлайн и включает 60 минут бесплатного ожидания.",
              "Модель и тариф фиксируются письменно до вылета: 7-местный Mercedes-Benz V-Class 2025 (350 GEL) или 2026 года (400 GEL из TBS), представительский S-Class 2026 года (500 GEL) либо флагманские Maybach S-Class и электрический Maybach EQS 680 SUV (800 GEL).",
            ],
          },
          {
            heading: "Вместимость багажа и зимняя подготовка на горных трассах",
            paragraphs: [
              "Обычные городские седаны не вмещают 5-7 пассажиров с крупными зимними чемоданами и лыжными чехлами по дороге в Гудаури или Бакуриани. Длиннобазный V-Class принимает до 7 гостей и 7 больших чемоданов в одном салоне, а пара наших V-Class перевозит делегации до 14 человек.",
              "С декабря по март весь автопарк эксплуатируется на зимних шинах с маркировкой 3PMSF в полном соответствии с постановлением правительства Грузии №526.",
            ],
          },
        ],
        faqs: [
          {
            q: "Почему трансфер из аэропорта на V-Class стоит 350 GEL против 30-40 GEL в такси?",
            a: "В фиксированные 350 GEL (2025) / 400 GEL (2026) входят чёрный 7-местный Mercedes-Benz V-Class, парковка у терминала, встреча с именной табличкой в зале прилёта, отслеживание рейса, 60 минут ожидания после приземления и помощь с 7 чемоданами.",
          },
          {
            q: "Можно ли заказать сразу два одинаковых чёрных минивэна?",
            a: "Да. В парке работают два собственных чёрных V-Class: модель 2025 (350 GEL аэропорт TBS) и рестайлинг 2026 (400 GEL аэропорт TBS); полный день до 9 часов — 1 350 GEL для обеих моделей.",
          },
          {
            q: "Как подтверждается бронь перед вылетом?",
            a: "Координатор направляет письменное подтверждение в WhatsApp или по email с точным классом авто, госномером, контактом водителя и итоговой суммой в лари.",
          },
        ],
        pillarLinks: [
          { href: "/routes/tbilisi-airport-transfer", label: "Гид по фиксированному трансферу из аэропорта Тбилиси (TBS)" },
          { href: "/fleet/mercedes-v-class", label: "Характеристики и тарифы Mercedes-Benz V-Class 2025 и 2026" },
          { href: "/routes/corporate-chauffeur-tbilisi", label: "Корпоративное и дипломатическое обслуживание в Тбилиси" },
        ],
        ctaLabel: "Проверить наличие авто",
        ctaHref: "/#book",
      },
      ka: {
        metaTitle: "პერსონალური მძღოლი თუ ტაქსის აპლიკაციები | PrimeCarGeo",
        metaDescription:
          "შეადარეთ 2025-2026 წლების Mercedes-Benz მძღოლის სერვისი GoTrip-ს, Bolt-სა და Daytrip-ს საქართველოში: ავტოპარკი, TBS ლოდინის დრო და GEL ტარიფები.",
        imageAlt: "შავი 2026 წლის Mercedes-Benz S-Class თბილისის ცენტრში",
        category: "სერვისების შედარება",
        readingTime: "6 წთ წასაკითხი",
        headline: "პერსონალური Mercedes-Benz მძღოლი თუ GoTrip, Bolt და Daytrip საქართველოში",
        answerFirst:
          "Bolt მოსახერხებელია თბილისის ცენტრში მოკლე 15-25 ლარიანი გადაადგილებისთვის, ხოლო GoTrip და Daytrip ბიუჯეტურ მოგზაურებს სთავაზობს კერძო მძღოლების პირად ავტომობილებს რეგიონულ გზებზე. 2025-2026 წლების შავი Mercedes-Benz-ის ავტოპარკი განკუთვნილია მათთვის, ვისაც სჭირდება გარანტირებული მოდელი, TBS აეროპორტში აბრით დახვედრა 60-წუთიანი უფასო ლოდინით და კორპორაციული ინვოისირება.",
        table: {
          caption: "ტრანსპორტის ფორმატების შედარება თბილისსა და საქართველოში",
          headers: ["მახასიათებელი", "PrimeCarGeo მძღოლით", "GoTrip / კერძო პლატფორმა", "ტაქსის აპლიკაცია (Bolt)"],
          rows: [
            ["ავტოპარკი და წელი", "მხოლოდ 2025-2026 შავი Mercedes-Benz", "მძღოლების პირადი მანქანები (ხშირად 2010-2018)", "ეკონომ და კომფორტ კლასის სედანები"],
            ["TBS აეროპორტში დახვედრა", "ჩამოსვლის დარბაზში აბრით + 60 წთ ლოდინი", "დამოკიდებულია კონკრეტულ მძღოლზე", "გამოძახება ტერმინალიდან გამოსვლისას"],
            ["TBS → თბილისის ცენტრი", "350–800 GEL (V-Class – Maybach)", "დაახლ. 60-120 GEL მანქანის მიხედვით", "დაახლ. 25-55 GEL (ცვალებადი ტარიფი)"],
            ["სრული დღე რეგიონებში", "1,350–2,500 GEL (9 საათამდე)", "დაახლ. 250-550 GEL მარშრუტის მიხედვით", "არ არის გათვლილი დღიურ ტურებზე"],
            ["კორპორაციული გადახდა", "ყოველთვიური ინვოისი GEL, USD ან EUR-ში", "ნაღდი ანგარიშსწორება ან ბარათი", "აპლიკაციის ქვითარი თითო მგზავრობაზე"],
          ],
        },
        sections: [
          {
            heading: "როდის ჯობია Bolt-ის ან კერძო მძღოლების პლატფორმის გამოყენება?",
            paragraphs: [
              "თუ მარტო მგზავრობთ ხელბარგით და რუსთაველის გამზირიდან ვაკეში 10 წუთში გსურთ გასვლა, Bolt სწრაფი და ეკონომიური არჩევანია. ასევე, ბიუჯეტური ტურისტებისთვის, რომლებსაც სურთ ყაზბეგში ან კახეთში სტანდარტული ჰიბრიდით მგზავრობა, GoTrip.ge პრაქტიკული პლატფორმაა.",
              "მარკეტპლეისების მთავარი შეზღუდვა ავტომობილების არაერთგვაროვანი მდგომარეობა და ასაკია. თითოეული მანქანა ინდივიდუალურ მფლობელს ეკუთვნის, ამიტომ დელეგაციებისთვის ერთნაირი ახალი ავტოპარკისა და ერთიანი კორპორაციული ანგარიშსწორების მიღება რთულია.",
            ],
          },
          {
            heading: "როდის არის საჭირო 2025-2026 წლების Mercedes-Benz-ის სერვისი?",
            paragraphs: [
              "თბილისის საერთაშორისო აეროპორტში (TBS) რეისების დიდი ნაწილი ღამის 01:30-დან 05:00 საათამდე ეშვება. ოჯახებს დიდი ბარგით, ბიზნეს სტუმრებსა და დიპლომატიურ დელეგაციებს სჭირდებათ წინასწარ დადასტურებული ავტომობილი, რომელიც რეისის დაგვიანების შემთხვევაშიც დარბაზში ელოდებათ. PrimeCarGeo-ს ტარიფში შედის რეისის ლაივ კონტროლი და 60 წუთი უფასო ლოდინი დაშვების შემდეგ.",
              "გაფრენამდე ზუსტად იცით მოდელი და ფიქსირებული ფასი: 7-ადგილიანი შავი Mercedes-Benz V-Class 2025 (350 GEL) ან 2026 (400 GEL), 2026 წლის S-Class (500 GEL) ან ფლაგმანური Maybach S-Class და ელექტრო Maybach EQS 680 SUV (800 GEL).",
            ],
          },
          {
            heading: "ბარგის მოცულობა და ზამთრის საბურავების სტანდარტი მთის გზებზე",
            paragraphs: [
              "სტანდარტულ სედანებში რთულია 5-7 მგზავრისა და სათხილამურო აღჭურვილობის განთავსება გუდაურის ან ბაკურიანის მიმართულებით. ჩვენი გრძელბაზიანი V-Class იტევს 7 მგზავრსა და 7 დიდ ჩემოდანს, ხოლო ორი იდენტური V-Class ემსახურება 14-კაციან ჯგუფებს.",
              "დეკემბრიდან მარტის ჩათვლით ყველა ავტომობილი აღჭურვილია 3PMSF სტანდარტის ზამთრის საბურავებით საქართველოს მთავრობის №526 დადგენილების შესაბამისად.",
            ],
          },
        ],
        faqs: [
          {
            q: "რატომ ღირს V-Class აეროპორტის ტრანსფერი 350 GEL ჩვეულებრივ ტაქსთან შედარებით?",
            a: "350 GEL (2025) / 400 GEL (2026) მოიცავს 7-ადგილიან შავ Mercedes-Benz V-Class-ს, აეროპორტის პარკინგს, დარბაზში სახელობითი აბრით დახვედრას, რეისის მონიტორინგს, 60-წუთიან უფასო ლოდინსა და 7 დიდი ჩემოდნის ტრანსპორტირებას.",
          },
          {
            q: "შესაძლებელია ორი ერთნაირი შავი V-Class-ის დაჯავშნა ერთდროულად?",
            a: "დიახ. ავტოპარკშია 2025 წლის V-Class (350 GEL აეროპორტი) და 2026 წლის განახლებული V-Class (400 GEL აეროპორტი); ორივეს სრული დღის ტარიფია 1,350 GEL (9 საათამდე).",
          },
          {
            q: "როგორ ხდება ჯავშნის წინასწარი დადასტურება?",
            a: "კოორდინატორი წერილობით გიგზავნით დასტურს WhatsApp-ზე ან ელ. ფოსტაზე ავტომობილის ნომრის, მძღოლის კონტაქტისა და საბოლოო GEL ტარიფის მითითებით.",
          },
        ],
        pillarLinks: [
          { href: "/routes/tbilisi-airport-transfer", label: "თბილისის აეროპორტის (TBS) ფიქსირებული ტრანსფერის გიდი" },
          { href: "/fleet/mercedes-v-class", label: "2025 და 2026 Mercedes-Benz V-Class დეტალები და ფასები" },
          { href: "/routes/corporate-chauffeur-tbilisi", label: "კორპორაციული და დიპლომატიური მომსახურება თბილისში" },
        ],
        ctaLabel: "ავტომობილის ხელმისაწვდომობის შემოწმება",
        ctaHref: "/#book",
      },
    },
  },
  {
    slug: "georgia-tourism-tbilisi-airport-statistics",
    image: "/images/dest-tbilisi.jpg",
    datePublished: "2026-12-07T00:00:00Z",
    dateModified: "2026-12-07T00:00:00Z",
    content: {
      en: {
        metaTitle: "Georgia Tourism & TBS Airport Stats 2026 | PrimeCarGeo",
        metaDescription:
          "Official GNTA, Geostat, and GCAA figures on Georgia's 7.8M traveler trips, $4.69B travel revenue, and Tbilisi Airport's 5M+ annual passengers.",
        imageAlt: "Aerial evening view of central Tbilisi and Mtkvari River corridor connecting to Tbilisi International Airport",
        category: "Data & Aviation Benchmarks",
        readingTime: "7 min read",
        headline: "Georgia Tourism & Tbilisi International Airport (TBS) Statistics You Need to Know in 2026",
        answerFirst:
          "According to official 2025 figures from the Georgian National Tourism Administration (GNTA), Geostat, and the Georgian Civil Aviation Agency (GCAA), Georgia recorded 7,803,239 international traveler trips (+5.9% YoY), 5,521,866 overnight tourist visits (+8.4% YoY), and USD 4.69 billion in international travel receipts, while Tbilisi International Airport (TBS) surpassed 5 million annual passengers for the first time.",
        table: {
          caption: "Official Georgia tourism and airport benchmarks (GNTA, Geostat, GCAA, TAV Georgia)",
          headers: ["Metric", "2024 Official Figure", "2025 Official Figure", "YoY Change / Share"],
          rows: [
            ["Total international traveler trips", "~7.37 million", "7,803,239", "+5.9% YoY"],
            ["International visitor trips", "~6.46 million", "6,856,809", "+6.2% YoY"],
            ["Overnight tourist trips", "~5.09 million", "5,521,866", "+8.4% YoY (80.5% of visits)"],
            ["Same-day international trips", "~1.36 million", "1,334,943", "-2.2% YoY"],
            ["International travel revenue (USD)", "USD 4.40 billion", "USD 4.69 billion", "7.4% of Georgia GDP"],
            ["Tbilisi Airport (TBS) total passengers", "4,750,425", "5.2M+ (4,981,865 Jan-Nov)", "+13% YoY (record high)"],
            ["All Georgian airports combined", "7.45 million", "8.48 million", "+14% YoY nationwide"],
          ],
        },
        sections: [
          {
            heading: "How many international visitors enter Georgia through Tbilisi Airport vs. land borders?",
            paragraphs: [
              "Shota Rustaveli Tbilisi International Airport (TBS) is Georgia's number-one international entry port. In 2025, GNTA border data recorded 1,867,086 international visitor entries directly through TBS (+16.7% year-over-year), placing air arrivals at the capital well ahead of every overland crossing.",
              "The second-busiest entry point was the Sarpi coastal border with Turkiye on the Black Sea near Batumi at 1,212,743 entries, followed closely by the Kazbegi (Dariali / Larsi) mountain border on the Georgian Military Highway at 1,141,820 entries.",
            ],
          },
          {
            heading: "How fast is passenger traffic growing at Tbilisi International Airport (TBS)?",
            paragraphs: [
              "Data from the Georgian Civil Aviation Agency (GCAA) and operator TAV Georgia show TBS handled 4,750,425 passengers in 2024 (+29% over 2023 and +25% above pre-pandemic 2019 levels). Across January to November 2025 alone, TBS processed 4,981,865 passengers (+13% YoY), crossing the 5-million annual passenger mark in December 2025 for the first time in the airport's history.",
              "Peak summer load hit an all-time single-day record on August 12, 2025, when TAV Georgia logged 21,959 passengers and 97 flights in 24 hours. Combined with Kutaisi (KUT) and Batumi (BUS), Georgian airports handled approximately 8.48 million passengers in 2025 across 61 airlines and 67 destinations.",
            ],
          },
          {
            heading: "Which countries drive Georgia's tourism volume and USD 4.69B travel spend?",
            paragraphs: [
              "In 2025, overnight tourist visits accounted for 80.5% (5,521,866 trips) of all 6,856,809 visitor trips, showing a clear shift toward multi-day stays rather than short border hops. Top volume source markets by total trips remained Russia (1.58 million), Turkiye (1.25 million), and Armenia (0.95 million), while high-spend air-arrival growth surged from China (+44% YoY), Israel (+29% YoY), Gulf states, and European hubs.",
              "Geostat and National Bank frameworks report that tourism generated 6.8 billion GEL in added value (7.4% of national GDP) and 56.4% of Georgia's total service exports. Foreign bank card transactions inside Georgia reached 5.2 billion GEL in 2025, an 18.9% annual jump.",
            ],
          },
          {
            heading: "What these numbers mean for ground transport and airport pickup planning",
            paragraphs: [
              "With TBS averaging over 14,000 to 21,900 passengers per day in peak months and multi-wave overnight flight banks landing between 01:00 and 05:30 AM, baggage claim and passport queues regularly take 35 to 50 minutes. Pre-booking a fixed-rate transfer with 60 minutes of post-landing waiting time prevents terminal taxi surcharges and dispatch shortages during peak summer and winter ski weeks.",
            ],
          },
        ],
        faqs: [
          {
            q: "How many passengers use Tbilisi International Airport (TBS) per year?",
            a: "TBS handled 4,750,425 passengers in 2024 and crossed 5 million annual passengers in 2025 (4,981,865 recorded from January through November 2025 alone, up 13% year-over-year according to GCAA and TAV Georgia).",
          },
          {
            q: "What percentage of Georgia's GDP comes from tourism?",
            a: "According to 2025 Geostat and GNTA figures, tourism generated 6.8 billion GEL in added value, representing 7.4% of Georgia's GDP and 56.4% of total service exports.",
          },
          {
            q: "How far is Tbilisi International Airport (TBS) from central Tbilisi?",
            a: "TBS sits 17 to 22 kilometers east of central Tbilisi along the Kakheti Highway, taking 25 to 35 minutes by private car to Freedom Square, Rustaveli Avenue, or Old Tbilisi.",
          },
        ],
        sources: [
          "Georgian National Tourism Administration (GNTA): 2024 & 2025 International Visitor Arrivals & Border Crossing Reports (gnta.ge)",
          "National Statistics Office of Georgia (Geostat) & National Bank of Georgia: Tourism Value Added, Service Exports & Foreign Card Spend 2025 (geostat.ge)",
          "Georgian Civil Aviation Agency (GCAA) & TAV Georgia: Airport Passenger Traffic Statistics 2024–2025 (gcaa.ge / airports.ge)",
        ],
        pillarLinks: [
          { href: "/routes/tbilisi-airport-transfer", label: "Tbilisi Airport (TBS) 24/7 meet-and-greet transfer rates" },
          { href: "/routes/batumi-multi-day-tours", label: "Tbilisi, Kutaisi (KUT), Batumi (BUS) & Sarpi intercity transfers" },
          { href: "/about", label: "About PrimeCarGeo Tbilisi fleet & safety standards" },
        ],
        ctaLabel: "Reserve TBS Airport Pickup",
        ctaHref: "/#book",
      },
      ru: {
        metaTitle: "Статистика туризма Грузии и аэропорта TBS | PrimeCarGeo",
        metaDescription:
          "Официальные данные GNTA, Geostat и GCAA: 7,8 млн поездок в Грузию, 4,69 млрд долларов доходов от туризма и более 5 млн пассажиров аэропорта TBS.",
        imageAlt: "Панорама вечернего Тбилиси и реки Куры по направлению к международному аэропорту TBS",
        category: "Статистика и авиация",
        readingTime: "7 мин чтения",
        headline: "Статистика туризма Грузии и аэропорта Тбилиси (TBS): официальные цифры к 2026 году",
        answerFirst:
          "По официальным данным Национальной администрации туризма Грузии (GNTA), Geostat и Агентства гражданской авиации (GCAA), в 2025 году Грузия приняла 7 803 239 международных поездок (+5,9% за год) и 5 521 866 многодневных туристических визитов (+8,4%), доходы от международного туризма достигли 4,69 млрд долларов США, а аэропорт Тбилиси (TBS) впервые превысил отметку 5 млн пассажиров в год.",
        table: {
          caption: "Ключевые показатели туризма и аэропортов Грузии (GNTA, Geostat, GCAA, TAV Georgia)",
          headers: ["Показатель", "2024 (официально)", "2025 (официально)", "Динамика / Доля"],
          rows: [
            ["Всего поездок иностранных путешественников", "~7,37 млн", "7 803 239", "+5,9% год к году"],
            ["Визиты международных посетителей", "~6,46 млн", "6 856 809", "+6,2% год к году"],
            ["Туристические поездки с ночёвкой", "~5,09 млн", "5 521 866", "+8,4% (80,5% всех визитов)"],
            ["Однодневные пересечения границы", "~1,36 млн", "1 334 943", "-2,2% год к году"],
            ["Доходы от международного туризма", "4,40 млрд USD", "4,69 млрд USD", "7,4% ВВП Грузии"],
            ["Пассажиропоток аэропорта Тбилиси (TBS)", "4 750 425", "5,2+ млн (4 981 865 янв-ноя)", "+13% за год (рекорд)"],
            ["Все аэропорты Грузии суммарно", "7,45 млн", "8,48 млн", "+14% по стране"],
          ],
        },
        sections: [
          {
            heading: "Через какие границы и аэропорты прибывает больше всего гостей?",
            paragraphs: [
              "Международный аэропорт Тбилиси имени Шота Руставели (TBS) остаётся главным пунктом въезда в страну. В 2025 году через TBS зафиксировано 1 867 086 въездов иностранных посетителей (+16,7% к предыдущему году), что значительно превышает показатели любого сухопутного КПП.",
              "На втором месте находится черноморский пограничный переход Сарпи на границе с Турцией близ Батуми (1 212 743 въезда), а на третьем месте расположен горный КПП Казбеги / Верхний Ларс на Военно-Грузинской дороге (1 141 820 въездов).",
            ],
          },
          {
            heading: "Рекордная загрузка аэропорта Тбилиси (TBS) в 2024-2025 годах",
            paragraphs: [
              "По отчётам GCAA и оператора TAV Georgia, в 2024 году аэропорт Тбилиси обслужил 4 750 425 пассажиров (+29% к 2023 году и +25% к допандемийному 2019 году). Только за 11 месяцев 2025 года (январь-ноябрь) трафик составил 4 981 865 человек (+13%), а по итогам полного года впервые преодолел рубеж 5 миллионов пассажиров.",
              "Суточный исторический максимум зафиксирован 12 августа 2025 года: 21 959 пассажиров и 97 рейсов за 24 часа. Все аэропорты Грузии (Тбилиси, Кутаиси и Батуми) суммарно приняли около 8,48 млн пассажиров рейсами 61 авиакомпании по 67 направлениям.",
            ],
          },
          {
            heading: "Вклад туризма в экономику и структура потока",
            paragraphs: [
              "Доля многодневных туристических визитов выросла до 80,5% (5 521 866 поездок). По общему числу визитов лидируют Россия (1,58 млн), Турция (1,25 млн) и Армения (0,95 млн), а самый быстрый прирост авиапотока показали Китай (+44%), Израиль (+29%), страны Персидского залива и ЕС.",
              "Добавленная стоимость сектора туризма составила 6,8 млрд лари (7,4% ВВП Грузии) и обеспечила 56,4% всего экспорта услуг страны. Оплаты иностранными банковскими картами внутри Грузии выросли на 18,9% до 5,2 млрд лари.",
            ],
          },
          {
            heading: "Практический вывод для планирования трансфера из аэропорта TBS",
            paragraphs: [
              "В высокий летний и горнолыжный сезон ночная волна прилётов с 01:00 до 05:30 создаёт очереди на паспортном контроле и выдаче багажа на 35-50 минут. Предварительное бронирование автомобиля с отслеживанием рейса и 60 минутами бесплатного ожидания избавляет от поиска свободной машины у терминала.",
            ],
          },
        ],
        faqs: [
          {
            q: "Сколько пассажиров в год обслуживает аэропорт Тбилиси (TBS)?",
            a: "В 2024 году аэропорт обслужил 4 750 425 пассажиров, а в 2025 году впервые превысил 5 миллионов пассажиров в год (+13% год к году по данным GCAA и TAV Georgia).",
          },
          {
            q: "Какую долю ВВП Грузии формирует туризм?",
            a: "По данным Geostat и GNTA за 2025 год, добавленная стоимость туризма достигла 6,8 млрд лари (7,4% ВВП Грузии) и 56,4% экспорта услуг.",
          },
          {
            q: "Сколько ехать от аэропорта TBS до центра Тбилиси?",
            a: "Расстояние по Кахетинскому шоссе составляет 17-22 км, поездка на автомобиле до площади Свободы или Старого города занимает 25-35 минут.",
          },
        ],
        sources: [
          "Национальная администрация туризма Грузии (GNTA): годовые отчёты о международных визитах и КПП 2024–2025 (gnta.ge)",
          "Национальная служба статистики Грузии (Geostat) и Национальный банк Грузии: доля туризма в ВВП и доходы 2025 (geostat.ge)",
          "Агентство гражданской авиации Грузии (GCAA) и TAV Georgia: пассажиропоток аэропортов 2024–2025 (gcaa.ge / airports.ge)",
        ],
        pillarLinks: [
          { href: "/routes/tbilisi-airport-transfer", label: "Трансфер из аэропорта Тбилиси (TBS) с фиксированным тарифом" },
          { href: "/routes/batumi-multi-day-tours", label: "Междугородние поездки Тбилиси, Кутаиси (KUT), Батуми (BUS) и Сарпи" },
          { href: "/about", label: "О стандартах и автопарке PrimeCarGeo в Тбилиси" },
        ],
        ctaLabel: "Заказать встречу в аэропорту TBS",
        ctaHref: "/#book",
      },
      ka: {
        metaTitle: "საქართველოს ტურიზმის და TBS სტატისტიკა | PrimeCarGeo",
        metaDescription:
          "GNTA, საქსტატისა და GCAA-ს ოფიციალური მონაცემები: 7.8 მილიონი ვიზიტი, 4.69 მილიარდი დოლარის შემოსავალი და თბილისის აეროპორტის 5 მილიონზე მეტი მგზავრი.",
        imageAlt: "თბილისის ცენტრისა და მტკვრის სანაპიროს საღამოს ხედი TBS აეროპორტის მიმართულებით",
        category: "სტატისტიკა და ავიაცია",
        readingTime: "7 წთ წასაკითხი",
        headline: "საქართველოს ტურიზმისა და თბილისის აეროპორტის (TBS) ოფიციალური სტატისტიკა 2026",
        answerFirst:
          "საქართველოს ტურიზმის ეროვნული ადმინისტრაციის (GNTA), საქსტატისა და სამოქალაქო ავიაციის სააგენტოს (GCAA) 2025 წლის ოფიციალური მონაცემებით, საქართველოში დაფიქსირდა საერთაშორისო მოგზაურთა 7,803,239 ვიზიტი (+5.9%), მათ შორის 5,521,866 ტურისტული (ღამისთევით) ვიზიტი (+8.4%) და 4.69 მილიარდი აშშ დოლარის შემოსავალი, ხოლო თბილისის აეროპორტმა (TBS) პირველად გადააჭარბა 5 მილიონ მგზავრს.",
        table: {
          caption: "საქართველოს ტურიზმისა და აეროპორტების ოფიციალური მაჩვენებლები (GNTA, საქსტატი, GCAA)",
          headers: ["მაჩვენებელი", "2024 წელი", "2025 წელი", "ზრდა / წილი"],
          rows: [
            ["საერთაშორისო მოგზაურთა ვიზიტები", "~7.37 მლნ", "7,803,239", "+5.9% წლიურად"],
            ["საერთაშორისო ვიზიტორთა ვიზიტები", "~6.46 მლნ", "6,856,809", "+6.2% წლიურად"],
            ["ტურისტული ვიზიტები (ღამისთევით)", "~5.09 მლნ", "5,521,866", "+8.4% (ვიზიტების 80.5%)"],
            ["ერთდღიანი ვიზიტები", "~1.36 მლნ", "1,334,943", "-2.2% წლიურად"],
            ["საერთაშორისო მოგზაურობიდან შემოსავალი", "4.40 მლრდ USD", "4.69 მლრდ USD", "საქართველოს მშპ-ის 7.4%"],
            ["თბილისის აეროპორტის (TBS) მგზავრები", "4,750,425", "5.2+ მლნ (4,981,865 იან-ნოე)", "+13% (ისტორიული რეკორდი)"],
            ["საქართველოს ყველა აეროპორტი ჯამურად", "7.45 მლნ", "8.48 მლნ", "+14% ქვეყნის მასშტაბით"],
          ],
        },
        sections: [
          {
            heading: "რომელი სასაზღვრო გამშვები პუნქტებით შემოდის ყველაზე მეტი სტუმარი?",
            paragraphs: [
              "შოთა რუსთაველის სახელობის თბილისის საერთაშორისო აეროპორტი (TBS) ქვეყნის მთავარი საერთაშორისო კარიბჭეა. 2025 წელს TBS-ის გავლით საქართველოში შემოვიდა 1,867,086 საერთაშორისო ვიზიტორი (+16.7% წლიური ზრდა), რაც ყველა სახმელეთო საზღვარს უსწრებს.",
              "მეორე ადგილზეა სარფის საბაჟო-გამშვები პუნქტი თურქეთის საზღვარზე (1,212,743 შემოსვლა), ხოლო მესამე ადგილს იკავებს ყაზბეგის (დარიალის) სასაზღვრო პუნქტი (1,141,820 შემოსვლა).",
            ],
          },
          {
            heading: "თბილისის აეროპორტის (TBS) მგზავრთნაკადის ზრდა 2024-2025 წლებში",
            paragraphs: [
              "GCAA-სა და TAV Georgia-ს მონაცემებით, 2024 წელს თბილისის აეროპორტი მოემსახურა 4,750,425 მგზავრს (+29% 2023 წელთან შედარებით). 2025 წლის იანვარ-ნოემბერში მაჩვენებელმა 4,981,865 მგზავრს მიაღწია (+13%) და წლის ბოლოს ისტორიაში პირველად გადალახა 5-მილიონიანი ნიშნული.",
              "დღიური რეკორდი დაფიქსირდა 2025 წლის 12 აგვისტოს: 21,959 მგზავრი და 97 რეისი 24 საათში. თბილისის, ქუთაისისა და ბათუმის აეროპორტებმა ჯამურად 8.48 მილიონ მგზავრს უმასპინძლეს 61 ავიაკომპანიის 67 მიმართულებით.",
            ],
          },
          {
            heading: "ტურიზმის წილი ეკონომიკასა და მრავალდღიან მოგზაურობებში",
            paragraphs: [
              "ღამისთევით ტურისტული ვიზიტების წილი 80.5%-მდე გაიზარდა (5,521,866 ვიზიტი). რაოდენობრივად პირველ სამეულშია რუსეთი (1.58 მლნ), თურქეთი (1.25 მლნ) და სომხეთი (0.95 მლნ), ხოლო ყველაზე სწრაფი საჰაერო ზრდა დაფიქსირდა ჩინეთიდან (+44%), ისრაელიდან (+29%), ყურის ქვეყნებიდან და ევროპიდან.",
              "ტურიზმის დამატებულმა ღირებულებამ შეადგინა 6.8 მილიარდი ლარი (მშპ-ის 7.4%) და მომსახურების ექსპორტის 56.4%. უცხოური საბანკო ბარათებით განხორციელებულმა გადახდებმა 5.2 მილიარდ ლარს მიაღწია (+18.9%).",
            ],
          },
          {
            heading: "რას ნიშნავს ეს მონაცემები აეროპორტის ტრანსფერის დაგეგმვისას",
            paragraphs: [
              "ღამის 01:00-დან 05:30 საათამდე რეისების პიკურ ტალღაზე საპასპორტო კონტროლსა და ბარგის მიღებას ხშირად 35-50 წუთი სჭირდება. წინასწარ დაჯავშნილი ავტომობილი რეისის კონტროლითა და 60-წუთიანი უფასო ლოდინით გაძლევთ მშვიდ დახვედრას დამატებითი ხარჯის გარეშე.",
            ],
          },
        ],
        faqs: [
          {
            q: "რამდენ მგზავრს ემსახურება თბილისის საერთაშორისო აეროპორტი (TBS) წელიწადში?",
            a: "2024 წელს აეროპორტი მოემსახურა 4,750,425 მგზავრს, ხოლო 2025 წელს პირველად გადააჭარბა 5 მილიონ წლიურ მგზავრს (+13% ზრდა GCAA-სა და TAV Georgia-ს მონაცემებით).",
          },
          {
            q: "საქართველოს მშპ-ის რა ნაწილს ქმნის ტურიზმი?",
            a: "საქსტატისა და GNTA-ს 2025 წლის მონაცემებით, ტურიზმის სექტორმა შექმნა 6.8 მილიარდი ლარის დამატებული ღირებულება, რაც მშპ-ის 7.4%-ს შეადგენს.",
          },
          {
            q: "რა დრო სჭირდება TBS აეროპორტიდან თბილისის ცენტრამდე მისვლას?",
            a: "მანძილი 17-22 კილომეტრია და კერძო ავტომობილით თავისუფლების მოედნამდე ან ძველ თბილისამდე მგზავრობას 25-35 წუთი სჭირდება.",
          },
        ],
        sources: [
          "საქართველოს ტურიზმის ეროვნული ადმინისტრაცია (GNTA): 2024-2025 წლების საერთაშორისო ვიზიტორთა სტატისტიკა (gnta.ge)",
          "საქართველოს სტატისტიკის ეროვნული სამსახური (საქსტატი) და ეროვნული ბანკი: ტურიზმის წილი მშპ-ში 2025 (geostat.ge)",
          "სამოქალაქო ავიაციის სააგენტო (GCAA) და TAV Georgia: აეროპორტების მგზავრთნაკადი 2024-2025 (gcaa.ge / airports.ge)",
        ],
        pillarLinks: [
          { href: "/routes/tbilisi-airport-transfer", label: "თბილისის აეროპორტის (TBS) 24/7 ფიქსირებული ტრანსფერი" },
          { href: "/routes/batumi-multi-day-tours", label: "თბილისი, ქუთაისი (KUT), ბათუმი (BUS) და სარფის ტრანსფერები" },
          { href: "/about", label: "PrimeCarGeo-ს ავტოპარკი და უსაფრთხოების სტანდარტები" },
        ],
        ctaLabel: "TBS აეროპორტის ტრანსფერის დაჯავშნა",
        ctaHref: "/#book",
      },
    },
  },
  {
    slug: "tbilisi-to-gudauri-winter-road-guide",
    image: "/images/dest-kazbegi.jpg",
    datePublished: "2026-12-07T00:00:00Z",
    dateModified: "2026-12-07T00:00:00Z",
    content: {
      en: {
        metaTitle: "TBS Airport to Gudauri Winter Road Guide | PrimeCarGeo",
        metaDescription:
          "What to know before traveling from Tbilisi Airport to Gudauri and Kazbegi in winter: Decree 526 3PMSF tire rules, Cross Pass closures, and ski vans.",
        imageAlt: "Snow-covered Greater Caucasus peaks along the S-3 Georgian Military Highway toward Gudauri and Stepantsminda",
        category: "Winter Mountain Logistics",
        readingTime: "6 min read",
        headline: "TBS Airport to Gudauri & Cross Pass Winter Road Guide: Tire Laws, Closures & Ski Vans",
        answerFirst:
          "From December 1 to March 1, Georgian Government Decree No. 526 requires three-peak mountain snowflake (3PMSF) winter tires with at least 3 mm tread depth on all four wheels along the Mleta-Kobi mountain corridor to Gudauri and Kazbegi. Direct private transfers from Tbilisi Airport (TBS) to Gudauri cover 135 km in 2 to 2.5 hours by bypassing central Tbilisi.",
        table: {
          caption: "Winter road rules & transfer benchmarks: Tbilisi / TBS to Gudauri & Stepantsminda",
          headers: ["Segment / Rule", "Official Requirement or Distance", "Operational Detail"],
          rows: [
            ["TBS Airport to Gudauri (2,200 m)", "135 km · 2 to 2.5 hours", "Uses Tbilisi northern bypass straight onto S-3 highway"],
            ["TBS Airport to Stepantsminda (Kazbegi)", "170 km · 3 to 3.5 hours", "Crosses Jvari (Cross) Pass at 2,379 m elevation"],
            ["Mandatory winter tire window", "December 1 to March 1 (Decree No. 526)", "3PMSF symbol required; M+S marking alone is not compliant"],
            ["Minimum tire tread & max age", "3 mm cars / 4 mm vans · under 10 years", "Checked by Patrol Police at Pasanauri / Mleta checkpoints"],
            ["Non-compliance penalty", "100 GEL fine + 5 license points", "Police bar non-compliant cars from ascending Mleta-Kobi"],
          ],
        },
        sections: [
          {
            heading: "What does Georgian Government Decree No. 526 require on the Gudauri highway?",
            paragraphs: [
              "Travelers renting self-drive cars in Tbilisi are often surprised at Patrol Police checkpoints near Pasanauri or Mleta. Between December 1 and March 1, Decree No. 526 mandates proper winter tires bearing the alpine three-peak mountain snowflake (3PMSF) icon on all four wheels across designated mountain zones, including the S-3 Mtskheta-Stepantsminda-Larsi highway.",
              "Tires carrying only an all-season M+S stamp do not satisfy the mountain requirement. During heavy snowfall or black ice, Patrol Police also require factory-made snow chains on drive axles before allowing vehicles up the switchbacks between Mleta and Gudauri.",
            ],
          },
          {
            heading: "When does Cross Pass (Jvari Pass) close between Gudauri and Kazbegi?",
            paragraphs: [
              "Gudauri resort (2,000 to 2,200 m) sits south of the highest summit on the route, so the road from Tbilisi to Gudauri stays open on the vast majority of winter days. Closures happen primarily on the 35-kilometer stretch north of Gudauri over Jvari Pass (Cross Pass, 2,379 m) to Kobi and Stepantsminda when the Roads Department clears avalanche hazards.",
              "Before every morning or overnight airport dispatch, our Tbilisi coordinators check live Georgian Roads Department bulletins. If Jvari Pass is temporarily closed for snow clearing, we notify Kazbegi guests prior to departure so schedules or hotel holds can adjust cleanly.",
            ],
          },
          {
            heading: "How many skiers and snowboard bags fit in a Mercedes-Benz V-Class?",
            paragraphs: [
              "Four skiers carrying 175 cm ski bags, boot packs, helmets, and winter suitcases will quickly run out of trunk room in a standard SUV or sedan. Our long-wheelbase 2025 and 2026 black Mercedes-Benz V-Class cabins fit 5 to 6 skiers with ski and snowboard bags loaded safely inside the warm interior, or up to 7 passengers with standard luggage.",
            ],
          },
        ],
        faqs: [
          {
            q: "Can we go straight from Tbilisi International Airport (TBS) to Gudauri after a night flight?",
            a: "Yes. Your chauffeur meets you inside TBS arrivals 24/7, loads your ski bags, and takes the outer Tbilisi bypass directly north onto the S-3 highway without entering city traffic.",
          },
          {
            q: "Is the road to Gudauri open when Cross Pass to Kazbegi is closed?",
            a: "Frequently yes. Avalanche closures most often affect the Gudauri-to-Kobi summit segment (Jvari Pass at 2,379 m), while the Tbilisi-to-Gudauri ski resort climb remains open to 3PMSF-equipped vehicles.",
          },
          {
            q: "What is the full-day vs. one-way rate for Kazbegi and Gudauri?",
            a: "Same-day return charters up to 9 hours are 1,350 GEL (V-Class), 1,500 GEL (S-Class), and 2,500 GEL (Maybach). One-way resort drop-offs to Gudauri or Stepantsminda are quoted fixed in writing per vehicle.",
          },
        ],
        pillarLinks: [
          { href: "/routes/kazbegi-gudauri-chauffeur", label: "Tbilisi to Kazbegi & Gudauri chauffeur tariffs & stops" },
          { href: "/fleet/mercedes-v-class", label: "7-seat Mercedes-Benz V-Class ski & luggage specifications" },
          { href: "/routes/borjomi-bakuriani-chauffeur", label: "Alternative family ski route: Tbilisi to Borjomi & Bakuriani" },
        ],
        ctaLabel: "Request Winter Transfer Quote",
        ctaHref: "/#book",
      },
      ru: {
        metaTitle: "Зимняя дорога Тбилиси и TBS в Гудаури | PrimeCarGeo",
        metaDescription:
          "Правила зимней поездки из аэропорта Тбилиси в Гудаури и Казбеги: закон №526 о шинах 3PMSF, посты полиции в Пасанаури и перевозка лыж в V-Class.",
        imageAlt: "Заснеженные вершины Большого Кавказа вдоль Военно-Грузинской дороги по пути в Гудаури и Казбеги",
        category: "Зимние горные маршруты",
        readingTime: "6 мин чтения",
        headline: "Из аэропорта Тбилиси (TBS) в Гудаури и Казбеги зимой: закон о шинах, перевалы и багаж",
        answerFirst:
          "С 1 декабря по 1 марта постановление правительства Грузии №526 обязывает использовать зимние шины с альпийской маркировкой 3PMSF и остатком протектора не менее 3 мм на участке Млета-Коби по дороге в Гудаури и Казбеги. Прямой трансфер из аэропорта Тбилиси (TBS) до Гудаури (135 км) занимает 2-2,5 часа по объездной трассе без заезда в центр города.",
        table: {
          caption: "Зимние требования и хронометраж трассы Тбилиси / TBS → Гудаури и Степанцминда",
          headers: ["Участок / Норма", "Официальный параметр", "Практическая деталь"],
          rows: [
            ["Аэропорт TBS → Гудаури (2 200 м)", "135 км · 2–2,5 часа", "Выезд по северному обходу Тбилиси сразу на трассу S-3"],
            ["Аэропорт TBS → Степанцминда (Казбеги)", "170 км · 3–3,5 часа", "Проходит через Крестовый перевал (2 379 м)"],
            ["Сезон обязательных зимних шин", "1 декабря – 1 марта (Постановление №526)", "Нужен знак снежинки 3PMSF; одной метки M+S недостаточно"],
            ["Глубина протектора и возраст шин", "От 3 мм (легковые) / 4 мм · до 10 лет", "Проверка патрульной полицией на постах в Пасанаури и Млета"],
            ["Штраф за нарушение", "100 GEL + списание 5 баллов", "Полиция разворачивает неподготовленные авто перед подъёмом"],
          ],
        },
        sections: [
          {
            heading: "Что проверяет патрульная полиция по постановлению №526?",
            paragraphs: [
              "Туристы на арендованных машинах без водителя нередко сталкиваются с разворотом на полицейском посту в Пасанаури. С 1 декабря по 1 марта на горных участках трассы S-3 Мцхета-Степанцминда-Ларс обязательны зимние шины со знаком трёхглавой вершины и снежинки (3PMSF) на всех четырёх колёсах.",
              "Всесезонная маркировка M+S без символа снежинки по закону зимней не считается. В сильный снегопад патруль также требует наличие заводских цепей противоскольжения перед серпантином от Млета к Гудаури.",
            ],
          },
          {
            heading: "Когда закрывают Крестовый перевал между Гудаури и Казбеги?",
            paragraphs: [
              "Горнолыжный курорт Гудаури (2 000–2 200 м) расположен до самой высокой точки маршрута, поэтому подъём из Тбилиси в Гудаури открыт почти всю зиму. Временные ограничения чаще всего касаются 35-километрового участка выше Гудаури через Крестовый перевал (2 379 м) до Коби при лавинной профилактике.",
              "Диспетчерская PrimeCarGeo проверяет сводки Департамента автомобильных дорог Грузии перед каждым утренним и ночным выездом и заранее предупреждает гостей, направляющихся в Степанцминду.",
            ],
          },
          {
            heading: "Сколько комплектов лыж и сноубордов вмещает Mercedes-Benz V-Class?",
            paragraphs: [
              "Четыре пассажира с чехлами для лыж длиной 175 см, ботинками и зимними чемоданами не помещаются в стандартный кроссовер. Удлинённый салон чёрных Mercedes-Benz V-Class 2025 и 2026 годов спокойно принимает компанию из 5-6 лыжников со снаряжением внутри тёплого кузова либо до 7 пассажиров с обычными чемоданами.",
            ],
          },
        ],
        faqs: [
          {
            q: "Можно ли уехать в Гудаури прямо с ночного рейса из аэропорта TBS?",
            a: "Да. Водитель круглосуточно встречает вас в зале прилёта TBS, загружает лыжные чехлы и выезжает на Военно-Грузинскую дорогу по объездной магистрали, минуя центр Тбилиси.",
          },
          {
            q: "Можно ли доехать до Гудаури, если Крестовый перевал на Казбеги закрыт?",
            a: "В большинстве случаев да: лавинные ограничения вводятся на участке Гудаури – Коби выше курорта, тогда как дорога Тбилиси – Гудаури остаётся открытой для машин с шинами 3PMSF.",
          },
          {
            q: "Сколько стоит поездка на полный день и трансфер в одну сторону?",
            a: "Однодневный выезд до 9 часов стоит 1 350 GEL (V-Class), 1 500 GEL (S-Class) и 2 500 GEL (Maybach). Фиксированный тариф на заброску в отель в одну сторону подтверждается письменно до выезда.",
          },
        ],
        pillarLinks: [
          { href: "/routes/kazbegi-gudauri-chauffeur", label: "Тарифы и остановки на маршруте Тбилиси – Казбеги и Гудаури" },
          { href: "/fleet/mercedes-v-class", label: "Обзор 7-местного Mercedes-Benz V-Class для горных поездок" },
          { href: "/routes/borjomi-bakuriani-chauffeur", label: "Семейный зимний маршрут Тбилиси – Боржоми и Бакуриани" },
        ],
        ctaLabel: "Рассчитать зимний трансфер",
        ctaHref: "/#book",
      },
      ka: {
        metaTitle: "თბილისიდან გუდაურში ზამთრის გზის გზამკვლევი | PrimeCarGeo",
        metaDescription:
          "ყველაფერი TBS აეროპორტიდან გუდაურსა და ყაზბეგში ზამთრის მგზავრობაზე: 526-ე დადგენილება ზამთრის საბურავებზე, ჯვრის უღელტეხილი და თხილამურების გადატანა.",
        imageAlt: "დათოვლილი კავკასიონის მწვერვალები საქართველოს სამხედრო გზაზე გუდაურისა და ყაზბეგისკენ",
        category: "ზამთრის მთის ლოგისტიკა",
        readingTime: "6 წთ წასაკითხი",
        headline: "TBS აეროპორტიდან გუდაურსა და ჯვრის უღელტეხილზე ზამთარში: კანონმდებლობა და ლოგისტიკა",
        answerFirst:
          "1 დეკემბრიდან 1 მარტის ჩათვლით საქართველოს მთავრობის №526 დადგენილება მლეთა-კობის მონაკვეთზე სავალდებულოს ხდის 3PMSF სიმბოლოს მქონე ზამთრის საბურავებს მინიმუმ 3 მმ პროტექტორით ოთხივე თვალზე. თბილისის აეროპორტიდან (TBS) გუდაურამდე პირდაპირი ტრანსფერი (135 კმ) თბილისის შემოვლითი გზით 2-2.5 საათს მოითხოვს.",
        table: {
          caption: "ზამთრის რეგულაციები და მანძილები: TBS / თბილისი → გუდაური და სტეფანწმინდა",
          headers: ["მონაკვეთი / წესი", "ოფიციალური მოთხოვნა", "პრაქტიკული დეტალი"],
          rows: [
            ["TBS აეროპორტი → გუდაური (2,200 მ)", "135 კმ · 2–2.5 საათი", "გადის თბილისის შემოვლით გზაზე ქალაქის ცენტრის გარეშე"],
            ["TBS აეროპორტი → სტეფანწმინდა", "170 კმ · 3–3.5 საათი", "კვეთს ჯვრის უღელტეხილს (2,379 მ სიმაღლეზე)"],
            ["ზამთრის საბურავების პერიოდი", "1 დეკემბერი – 1 მარტი (დადგენილება №526)", "აუცილებელია ფიფქის 3PMSF ნიშანი (მხოლოდ M+S არ კმარა)"],
            ["პროტექტორის სიღრმე და ასაკი", "მინ. 3 მმ · 10 წელზე ახალი", "მოწმდება საპატრულო პოლიციის მიერ ფასანაურსა და მლეთაში"],
            ["სანქცია დარღვევაზე", "100 GEL ჯარიმა + 5 ქულის ჩამოკლება", "შეუსაბამო ავტომობილი არ დაიშვება მთის მონაკვეთზე"],
          ],
        },
        sections: [
          {
            heading: "რას ითვალისწინებს მთავრობის №526 დადგენილება გუდაურის გზაზე?",
            paragraphs: [
              "დაქირავებული ავტომობილით დამოუკიდებლად მიმავალი მგზავრები ხშირად ყოვნდებიან ფასანაურის ან მლეთის საპოლიციო საგუშაგოზე. 1 დეკემბრიდან 1 მარტამდე S-3 მცხეთა-სტეფანწმინდა-ლარსის მაგისტრალის მთიან მონაკვეთებზე სავალდებულოა ოთხივე საბურავზე 3PMSF (სამწვერა მთა და ფიფქი) სტანდარტის ზამთრის საბურავი.",
              "მხოლოდ M+S წარწერა კანონის მოთხოვნას არ აკმაყოფილებს. ძლიერი თოვლის ან მოყინვის დროს პოლიცია ასევე ითხოვს ქარხნულ მოცურების საწინააღმდეგო ჯაჭვებს მლეთა-გუდაურის აღმართზე.",
            ],
          },
          {
            heading: "როდის იკეტება ჯვრის უღელტეხილი გუდაურსა და ყაზბეგს შორის?",
            paragraphs: [
              "გუდაურის კურორტი (2,000–2,200 მ) მდებარეობს უღელტეხილის უმაღლეს ნიშნულამდე, ამიტომ თბილისი-გუდაურის მონაკვეთი ზამთრის უმეტეს დღეებში ღიაა. ზვავსაშიშროების გამო შეზღუდვა ძირითადად ეხება გუდაური-კობის 35-კილომეტრიან მონაკვეთს ჯვრის უღელტეხილზე (2,379 მ).",
              "ყოველი გასვლის წინ PrimeCarGeo-ს დისპეტჩერი ამოწმებს საავტომობილო გზების დეპარტამენტის ოფიციალურ ცნობებს და ყაზბეგის სტუმრებს წინასწარ აწვდის ზუსტ სტატუსს.",
            ],
          },
          {
            heading: "რამდენი მოთხილამურე და თხილამურის ჩანთა ეტევა Mercedes-Benz V-Class-ში?",
            paragraphs: [
              "სტანდარტულ ჯიპში 4 მოთხილამურის ჩემოდნები და 175 სმ სიგრძის თხილამურის შალითები რთულად თავსდება. ჩვენი 2025 და 2026 წლების გრძელბაზიანი V-Class-ის თბილ სალონში კომფორტულად მგზავრობს 5-6 მოთხილამურე სრული ეკიპირებით, ან 7 მგზავრი სტანდარტული ბარგით.",
            ],
          },
        ],
        faqs: [
          {
            q: "შესაძლებელია ღამის რეისის შემდეგ TBS აეროპორტიდან პირდაპირ გუდაურში წასვლა?",
            a: "დიახ. მძღოლი 24/7 გხვდებათ TBS ჩამოსვლის დარბაზში და თბილისის შემოვლითი გზით პირდაპირ გადის სამხედრო გზაზე ქალაქის საცობების გარეშე.",
          },
          {
            q: "ღიაა თუ არა გუდაურის გზა, როცა კობი-ყაზბეგის მონაკვეთი დაკეტილია?",
            a: "უმეტეს შემთხვევაში დიახ, რადგან შეზღუდვა წესდება გუდაურის ზემოთ, ჯვრის უღელტეხილზე (2,379 მ), ხოლო თბილისი-გუდაური ღია რჩება ზამთრის საბურავებიანი ტრანსპორტისთვის.",
          },
          {
            q: "რა ღირს ერთდღიანი და ერთმხრივი მგზავრობა გუდაურსა და ყაზბეგში?",
            a: "9-საათიანი სრული დღის ტარიფია 1,350 GEL (V-Class), 1,500 GEL (S-Class) და 2,500 GEL (Maybach). ერთმხრივი ტრანსფერის ფასი წინასწარ ფიქსირდება წერილობით.",
          },
        ],
        pillarLinks: [
          { href: "/routes/kazbegi-gudauri-chauffeur", label: "თბილისი – ყაზბეგი და გუდაური: ტარიფები და გაჩერებები" },
          { href: "/fleet/mercedes-v-class", label: "7-ადგილიანი Mercedes-Benz V-Class მახასიათებლები" },
          { href: "/routes/borjomi-bakuriani-chauffeur", label: "ალტერნატიული სათხილამურო გზა: ბორჯომი და ბაკურიანი" },
        ],
        ctaLabel: "ზამთრის ტრანსფერის მოთხოვნა",
        ctaHref: "/#book",
      },
    },
  },
  {
    slug: "kakheti-private-driver-wine-route-guide",
    image: "/images/dest-kakheti.jpg",
    datePublished: "2026-12-07T00:00:00Z",
    dateModified: "2026-12-07T00:00:00Z",
    content: {
      en: {
        metaTitle: "Kakheti Wine Day Private Driver Guide | PrimeCarGeo",
        metaDescription:
          "Plan a 9-hour private driver wine route from Tbilisi to Kakheti: Gombori Pass vs Sighnaghi timing, Georgia's 0.03% BAC law, and GEL vehicle rates.",
        imageAlt: "Rows of Kakheti grapevines across the Alazani Valley with Greater Caucasus mountains behind",
        category: "Kakheti Wine Routes",
        readingTime: "6 min read",
        headline: "How to Plan a Private Driver Kakheti Wine Day from Tbilisi: Routes, Laws & Timing",
        answerFirst:
          "Georgia enforces a strict 0.03% (0.3 per mille) blood alcohol limit carrying a 6-month license suspension, making self-drive wine tours impractical. A 9-hour private chauffeur loop leaving Tbilisi at 09:00 over Gombori Pass to Telavi and Tsinandali and returning via Sighnaghi covers 260 to 290 km comfortably with two cellar tastings and a vineyard lunch.",
        table: {
          caption: "Comparing the two primary Kakheti wine loops from Tbilisi",
          headers: ["Route Option", "Round-Trip Distance & Drive Time", "Best Wineries & Stops"],
          rows: [
            ["Gombori Pass → Telavi → Sighnaghi Loop", "275 km · ~4.5 hours total driving", "Tsinandali Estate, Shumi, Vazisubani, Sighnaghi walls"],
            ["Telavi & Kvareli Deep Wine Corridor", "310 km · ~5 hours total driving", "Tsinandali, Khareba Wine Tunnel, boutique family maranis"],
            ["Sighnaghi & Bodbe Express Day", "225 km · ~3.5 hours total driving", "Bodbe Monastery, Sighnaghi old town, Pheasant's Tears"],
          ],
        },
        sections: [
          {
            heading: "Why self-driving in Kakheti fails Georgia's 0.03% BAC rule",
            paragraphs: [
              "Under Georgian traffic law, the maximum permitted blood alcohol concentration is 0.3 per mille (0.03%), equivalent to roughly half a small glass of wine. Patrol checks along the Kakheti Highway approaching Tbilisi are frequent in late afternoons, and exceeding 0.3 per mille triggers an immediate 6-month driving suspension.",
              "Traditional qvevri cellars pour 4 to 6 varietals per tasting alongside chacha pomace brandy. Hiring a dedicated chauffeur removes every designated-driver compromise while keeping purchased wine cases cool in the trunk between stops.",
            ],
          },
          {
            heading: "Should you take Gombori Pass or the Sagarejo Highway first?",
            paragraphs: [
              "Driving out and back on the same highway wastes an hour of scenery. On clear days, ask your chauffeur to leave Tbilisi at 09:00 or 09:30 AM via the forested Gombori Pass (1,620 m), reaching Telavi and Tsinandali Estate by 11:15 AM while palates are fresh.",
              "After a long vineyard lunch overlooking the Alazani Valley, head south to hilltop Sighnaghi for late-afternoon views over the Caucasus wall and return to Tbilisi along the flatter Sagarejo-Kakheti highway after sunset.",
            ],
          },
          {
            heading: "How many wineries fit into a 9-hour full-day charter?",
            paragraphs: [
              "Two winery tastings plus one 90-minute lunch stop (or three cellars if one includes lunch) is the realistic ceiling for an enjoyable day. Squeezing four or five tastings into one afternoon turns a relaxed wine excursion into rushed 25-minute tasting room visits.",
              "Our 9-hour Full Day tariff is fixed per vehicle at 1,350 GEL in a 7-seat Mercedes-Benz V-Class, 1,500 GEL in a Mercedes-Benz S-Class, and 2,500 GEL in a Mercedes-Maybach S-Class or EQS 680 SUV. If dinner in Sighnaghi or Telavi extends the trip to 10 or 11 hours, overtime is billed transparently at +135 GEL, +150 GEL, or +250 GEL per additional hour.",
            ],
          },
        ],
        faqs: [
          {
            q: "Do we need to book Kakheti wineries in advance?",
            a: "Large estates like Tsinandali, Shumi, and Khareba accept same-day or 24-hour bookings, while small family qvevri maranis require advance notice so the winemaker prepares tasting bottles and lunch.",
          },
          {
            q: "Are winery tasting tickets included in the vehicle charter price?",
            a: "No. Vehicle tariffs cover the private Mercedes-Benz, chauffeur, and fuel for up to 9 hours. You pay wineries directly at face value with zero agency markup.",
          },
          {
            q: "Can we start in Tbilisi and get dropped off overnight at Lopota Lake or Tsinandali?",
            a: "Yes. Many guests tour two wineries en route and finish at Radisson Collection Tsinandali, Lopota Lake Resort, or Vazisubani Estate, then book a separate return transfer two days later.",
          },
        ],
        pillarLinks: [
          { href: "/routes/kakheti-wine-tour-chauffeur", label: "Kakheti private wine tour chauffeur page & itinerary" },
          { href: "/fleet/mercedes-maybach-s-class", label: "Mercedes-Maybach S-Class full-day Kakheti VIP charter" },
          { href: "/fleet/mercedes-s-class", label: "Mercedes-Benz S-Class executive day charter rates" },
        ],
        ctaLabel: "Plan Your Kakheti Wine Charter",
        ctaHref: "/#book",
      },
      ru: {
        metaTitle: "Гид по винному дню в Кахетии с водителем | PrimeCarGeo",
        metaDescription:
          "Как спланировать 9-часовой винный маршрут из Тбилиси в Кахетию с водителем: кольцо через Гомбори и Сигнахи, лимит 0,3 промилле и тарифы в лари.",
        imageAlt: "Ряды виноградников в Алазанской долине Кахетии на фоне Большого Кавказа",
        category: "Винные маршруты Кахетии",
        readingTime: "6 мин чтения",
        headline: "Как спланировать винный день в Кахетии с водителем: маршрут, законы и тайминг",
        answerFirst:
          "В Грузии действует жёсткий порог алкоголя в крови 0,3 промилле (0,03%) с лишением прав на 6 месяцев, что исключает самостоятельное вождение на дегустациях. Кольцевой 9-часовой маршрут с выездом из Тбилиси в 09:00 через Гомборский перевал в Телави и Цинандали и возвращением через Сигнахи охватывает 275 км, две дегустации и обед на винодельне без спешки.",
        table: {
          caption: "Сравнение трёх вариантов винного дня в Кахетии из Тбилиси",
          headers: ["Вариант маршрута", "Пробег и время в дороге", "Ключевые локации"],
          rows: [
            ["Кольцо Гомбори → Телави → Сигнахи", "275 км · ~4,5 ч чистого пути", "Усадьба Цинандали, Шуми, Вазисубани, крепость Сигнахи"],
            ["Телави и Кварели (глубокий винный день)", "310 км · ~5 ч чистого пути", "Цинандали, тоннель Хареба, семейные квеври-погреба"],
            ["Сигнахи и Бодбе (лёгкий маршрут)", "225 км · ~3,5 ч чистого пути", "Монастырь Бодбе, старый Сигнахи, Pheasant's Tears"],
          ],
        },
        sections: [
          {
            heading: "Почему закон о 0,3 промилле исключает аренду авто без водителя в Кахетии",
            paragraphs: [
              "По законодательству Грузии допустимый предел алкоголя за рулём составляет всего 0,3 промилле (половина небольшого бокала вина), а превышение грозит лишением водительского удостоверения на 6 месяцев. Вечерние патрульные проверки на Кахетинском шоссе у въезда в Тбилиси проводятся регулярно.",
              "Стандартный сет на кахетинской винодельне включает 4-6 образцов ркацители и саперави из квеври, а также чачу. Поездка с персональным водителем позволяет всей компании полноценно участвовать в дегустации и безопасно разместить купленные коробки вина в багажнике.",
            ],
          },
          {
            heading: "Почему лучше ехать кольцом через Гомборский перевал и Сигнахи?",
            paragraphs: [
              "Возвращаться той же дорогой утомительно. В ясную погоду оптимально выехать из отеля в Тбилиси в 09:00-09:30 через живописный лесной Гомборский перевал (1 620 м), чтобы к 11:15 прибыть в Телави и парк усадьбы Цинандали.",
              "После обеда с видом на Алазанскую долину маршрут продолжается на юг к крепостным стенам Сигнахи на закате, а обратная дорога в Тбилиси проходит уже по ровной трассе через Сагареджо.",
            ],
          },
          {
            heading: "Сколько виноделен комфортно посетить за 9 часов?",
            paragraphs: [
              "Практический оптимум составляет две отдельные дегустации плюс спокойный обед на третьей винодельне. Попытка вместить 4-5 хозяйств за один день превращает отдых в гонку по 25 минут на каждую точку.",
              "Тариф «Полный день» (до 9 часов) фиксирован за весь автомобиль: 1 350 GEL за 7-местный Mercedes-Benz V-Class, 1 500 GEL за S-Class и 2 500 GEL за Maybach S-Class или EQS 680 SUV. Если ужин затянулся до 10-11 часов, доплата рассчитывается строго по часовой ставке (+135 / +150 / +250 GEL в час).",
            ],
          },
        ],
        faqs: [
          {
            q: "Нужно ли бронировать винодельни в Кахетии заранее?",
            a: "Крупные усадьбы (Цинандали, Шуми, Хареба) принимают бронь за сутки или в день визита, а небольшие семейные марани лучше согласовать за 1-2 дня, чтобы хозяин подготовил дегустацию и обед.",
          },
          {
            q: "Включены ли билеты на дегустацию в стоимость аренды автомобиля?",
            a: "Нет. Тариф включает Mercedes-Benz, работу водителя и топливо на 9 часов. Дегустации и ресторан вы оплачиваете напрямую на винодельне без комиссий посредников.",
          },
          {
            q: "Можно ли завершить винный тур заселением в отель Лопота или Цинандали?",
            a: "Да. Многие гости посещают две винодельни по дороге и остаются на ночь в Radisson Collection Tsinandali, Lopota Lake Resort или Vazisubani Estate, заказывая обратный трансфер через несколько дней.",
          },
        ],
        pillarLinks: [
          { href: "/routes/kakheti-wine-tour-chauffeur", label: "Страница маршрута: винный тур в Кахетию с водителем" },
          { href: "/fleet/mercedes-maybach-s-class", label: "Mercedes-Maybach S-Class для VIP-выезда в Кахетию" },
          { href: "/fleet/mercedes-s-class", label: "Тарифы на представительский седан Mercedes-Benz S-Class" },
        ],
        ctaLabel: "Запланировать винный выезд",
        ctaHref: "/#book",
      },
      ka: {
        metaTitle: "კახეთის ღვინის დღის გზამკვლევი მძღოლით | PrimeCarGeo",
        metaDescription:
          "როგორ დავგეგმოთ 9-საათიანი ღვინის მარშრუტი თბილისიდან კახეთში მძღოლით: გომბორისა და სიღნაღის წრიული გზა, 0.3 პრომილე კანონი და ფიქსირებული GEL ფასები.",
        imageAlt: "კახეთის ვენახები ალაზნის ველზე კავკასიონის ქედის ფონზე",
        category: "კახეთის ღვინის მარშრუტები",
        readingTime: "6 წთ წასაკითხი",
        headline: "როგორ დავგეგმოთ კახეთის ღვინის დღე პერსონალური მძღოლით: გზები, კანონი და დრო",
        answerFirst:
          "საქართველოში მოქმედებს ალკოჰოლის მკაცრი ზღვარი: 0.3 პრომილე (0.03%), რომლის გადაჭარბებაც მართვის უფლების 6 თვით შეჩერებას იწვევს. თბილისიდან დილის 09:00 საათზე გომბორის უღელტეხილით თელავსა და წინანდალში გასვლა და სიღნაღის გავლით დაბრუნება (275 კმ) იდეალურად ეტევა 9-საათიან გრაფიკში ორი დეგუსტაციითა და სადილით.",
        table: {
          caption: "თბილისიდან კახეთის სამი ძირითადი ღვინის მარშრუტის შედარება",
          headers: ["მარშრუტის ვარიანტი", "მანძილი და მგზავრობის დრო", "მთავარი მარნები და ლოკაციები"],
          rows: [
            ["გომბორი → თელავი → სიღნაღის წრე", "275 კმ · ~4.5 სთ სუფთა გზა", "წინანდლის მამული, შუმი, ვაზისუბანი, სიღნაღის გალავანი"],
            ["თელავი და ყვარელი (ღრმა ენო-ტური)", "310 კმ · ~5 სთ სუფთა გზა", "წინანდალი, ხარებას გვირაბი, საოჯახო ქვევრის მარნები"],
            ["სიღნაღი და ბოდბე (მსუბუქი დღე)", "225 კმ · ~3.5 სთ სუფთა გზა", "ბოდბის მონასტერი, ძველი სიღნაღი, ხოხბის ცრემლები"],
          ],
        },
        sections: [
          {
            heading: "რატომ გამორიცხავს 0.3 პრომილეს კანონი საკუთარი საჭით ღვინის ტურს",
            paragraphs: [
              "საქართველოს საგზაო კანონმდებლობით სისხლში ალკოჰოლის დასაშვები ნორმა მხოლოდ 0.3 პრომილეა, ხოლო გადაჭარბება იწვევს მართვის მოწმობის 6 თვით ჩამორთმევას. საღამოს საათებში კახეთის გზატკეცილზე საპატრულო კონტროლი რეგულარულია.",
              "ქვევრის მარნებში სტანდარტული დეგუსტაცია 4-6 სახეობის ღვინოს მოიცავს. პერსონალური მძღოლით მგზავრობისას ჯგუფის ყველა წევრი თავისუფლად მონაწილეობს დეგუსტაციაში, შეძენილი ღვინის ყუთები კი გრილ საბარგულში უსაფრთხოდ ინახება.",
            ],
          },
          {
            heading: "რატომ ჯობია წრიული მარშრუტი გომბორისა და სიღნაღის გავლით?",
            paragraphs: [
              "ერთი და იმავე გზით წასვლა-წამოსვლა დროს გაკარგვინებთ. კარგ ამინდში სასურველია თბილისიდან 09:00-09:30-ზე გასვლა გომბორის უღელტეხილით (1,620 მ), რათა 11:15-ისთვის უკვე თელავსა და წინანდლის მამულში იყოთ.",
              "ალაზნის ველზე სადილის შემდეგ მარშრუტი გრძელდება სიღნაღისკენ მზის ჩასვლის ხედებზე, ხოლო თბილისში დაბრუნება ხდება საგარეჯოს სწორი გზატკეცილით.",
            ],
          },
          {
            heading: "რამდენი მარნის მონახულებაა ოპტიმალური 9 საათში?",
            paragraphs: [
              "საუკეთესო ბალანსია ორი მარნის დეგუსტაცია და მესამე ლოკაციაზე მშვიდი სადილი. ერთ დღეში 4-5 მარნის ჩასმა მგზავრობას გადატვირთულ გრაფიკად აქცევს.",
              "9-საათიანი «სრული დღის» ტარიფი ფიქსირებულია მთელ ავტომობილზე: 1,350 GEL (7-ადგილიანი V-Class), 1,500 GEL (S-Class) და 2,500 GEL (Maybach S-Class ან EQS 680 SUV). 9 საათის გადაჭარბებისას თითო დამატებითი საათი ანგარიშდება +135 / +150 / +250 GEL ტარიფით.",
            ],
          },
        ],
        faqs: [
          {
            q: "საჭიროა თუ არა კახეთის მარნების წინასწარ დაჯავშნა?",
            a: "დიდი მამულები (წინანდალი, შუმი, ხარება) ჯავშანს წინა დღესაც იღებენ, ხოლო მცირე საოჯახო მარნები უმჯობესია 1-2 დღით ადრე შეათანხმოთ.",
          },
          {
            q: "შედის თუ არა დეგუსტაციის საფასური მანქანის ტარიფში?",
            a: "არა. ტარიფი მოიცავს Mercedes-Benz-ს, მძღოლსა და საწვავს 9 საათის განმავლობაში. მარნებში ანგარიშსწორებას თავად აწარმოებთ ყოველგვარი საკომისიოს გარეშე.",
          },
          {
            q: "შეიძლება თუ არა ტურის დასრულება ლოპოტას ან წინანდლის სასტუმროში?",
            a: "დიახ. სტუმრები ხშირად სტუმრობენ ორ მარანს გზად და რჩებიან Radisson Collection Tsinandali-ში ან Lopota Lake Resort-ში.",
          },
        ],
        pillarLinks: [
          { href: "/routes/kakheti-wine-tour-chauffeur", label: "კახეთის ღვინის ტურის მთავარი გვერდი და ტარიფები" },
          { href: "/fleet/mercedes-maybach-s-class", label: "Mercedes-Maybach S-Class კახეთის VIP ტურისთვის" },
          { href: "/fleet/mercedes-s-class", label: "Mercedes-Benz S-Class დღიური დაქირავების პირობები" },
        ],
        ctaLabel: "კახეთის მარშრუტის დაჯავშნა",
        ctaHref: "/#book",
      },
    },
  },
];

export function getBlogArticle(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
