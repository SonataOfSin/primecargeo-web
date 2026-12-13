import type { Locale } from "./i18n";

export interface FleetPageLocalized {
  metaTitle: string;
  metaDescription: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  lede: string;
  specs: Array<{ label: string; value: string }>;
  sections: Array<{ heading: string; body: string }>;
  idealForHeading: string;
  idealFor: string[];
  faqs: Array<{ q: string; a: string }>;
  ctaLabel: string;
}

export interface FleetGalleryItem {
  src: string;
  caption: Record<Locale, string>;
  alt: Record<Locale, string>;
}

export interface FleetPageSpec {
  slug: string;
  vehicleName: string;
  image: string;
  galleryHeading: Record<Locale, string>;
  gallery: FleetGalleryItem[];
  passengers: number;
  luggage: number;
  airportGel: number;
  hourlyGel: number;
  dayGel: number;
  extraHourGel: number;
  content: Record<Locale, FleetPageLocalized>;
}

export const FLEET_PAGES: FleetPageSpec[] = [
  {
    slug: "mercedes-maybach-s-class",
    vehicleName: "Mercedes-Maybach S-Class",
    image: "/images/fleet/maybach-s-class/showcase-v2.jpg",
    galleryHeading: {
      en: "Inside the Maybach",
      ru: "Салон Maybach",
      ka: "Maybach-ის სალონი",
    },
    gallery: [
      {
        src: "/images/fleet/maybach-s-class/rear-lounge.jpg",
        caption: {
          en: "Reclining rear lounge seat with power leg rest",
          ru: "Откидное заднее кресло с электроподножкой",
          ka: "გადასაწევი უკანა სავარძელი ელექტრო ფეხის საყრდენით",
        },
        alt: {
          en: "Reclining cream leather rear lounge seat with extended leg rest inside Mercedes-Maybach S-Class",
          ru: "Откидное заднее кресло из светлой кожи с подножкой в салоне Mercedes-Maybach S-Class",
          ka: "გადასაწევი ღია ტყავის უკანა სავარძელი ფეხის საყრდენით Mercedes-Maybach S-Class-ში",
        },
      },
      {
        src: "/images/fleet/maybach-s-class/rear-cabin-night.jpg",
        caption: {
          en: "Rear executive seats and rear entertainment screens",
          ru: "Два задних кресла с индивидуальными экранами",
          ka: "უკანა ინდივიდუალური სავარძლები და ეკრანები",
        },
        alt: {
          en: "Dual reclining cream leather rear seats and seatback screens inside Mercedes-Maybach S-Class",
          ru: "Два задних кресла из светлой кожи и экраны в салоне Mercedes-Maybach S-Class",
          ka: "ორი უკანა ტყავის სავარძელი და ეკრანები Mercedes-Maybach S-Class-ის სალონში",
        },
      },
      {
        src: "/images/fleet/maybach-s-class/rear-cabin-day.jpg",
        caption: {
          en: "Extended rear legroom in daylight",
          ru: "Увеличенное пространство для ног при дневном свете",
          ka: "გაფართოებული უკანა სივრცე დღის შუქზე",
        },
        alt: {
          en: "Daylight view of cream leather rear seating and extended legroom in Mercedes-Maybach S-Class",
          ru: "Дневной вид на задние кресла из светлой кожи и простор для ног в Mercedes-Maybach S-Class",
          ka: "Mercedes-Maybach S-Class-ის უკანა სალონი და გაზრდილი სივრცე დღის შუქზე",
        },
      },
      {
        src: "/images/fleet/maybach-s-class/airport-tarmac.jpg",
        caption: {
          en: "Tbilisi International Airport (TBS) tarmac arrival",
          ru: "Подача к терминалу аэропорта Тбилиси (TBS)",
          ka: "თბილისის საერთაშორისო აეროპორტში (TBS) დახვედრა",
        },
        alt: {
          en: "Black Mercedes-Maybach S-Class rear three-quarter exterior view",
          ru: "Чёрный Mercedes-Maybach S-Class, вид сзади в три четверти",
          ka: "შავი Mercedes-Maybach S-Class, უკანა ხედი",
        },
      },
      {
        src: "/images/fleet/maybach-s-class/hotel-arrival.jpg",
        caption: {
          en: "Central Tbilisi hotel arrival",
          ru: "Подача ко входу отеля в центре Тбилиси",
          ka: "სასტუმროსთან მომსახურება თბილისის ცენტრში",
        },
        alt: {
          en: "Black Mercedes-Maybach S-Class exterior view outside a building entrance",
          ru: "Чёрный Mercedes-Maybach S-Class у входа в здание",
          ka: "შავი Mercedes-Maybach S-Class შენობის შესასვლელთან",
        },
      },
    ],
    passengers: 3,
    luggage: 3,
    airportGel: 800,
    hourlyGel: 300,
    dayGel: 2500,
    extraHourGel: 250,
    content: {
      en: {
        metaTitle: "Mercedes-Maybach S-Class Chauffeur Tbilisi | PrimeCarGeo",
        metaDescription:
          "Hire a black Mercedes-Maybach S-Class with private chauffeur in Tbilisi & Georgia. TBS airport transfer 800 GEL, hourly & full-day VIP charter.",
        imageAlt: "Black 2026 Mercedes-Maybach S-Class sedan exterior",
        eyebrow: "Extended-Wheelbase Sedan · 2026",
        title: "Mercedes-Maybach S-Class with private chauffeur in Tbilisi & Georgia.",
        lede: "Extended-wheelbase 2026 Mercedes-Maybach S-Class with reclining rear seats, calf rests, and 24/7 dispatch for Tbilisi airport pickups, official visits, and full-day charters in Georgia.",
        specs: [
          { label: "Cabin capacity", value: "Up to 3 passengers · 3 standard suitcases" },
          { label: "TBS Airport transfer", value: "800 ₾ fixed per vehicle (60-min free wait)" },
          { label: "Hourly / Full day", value: "300 ₾/h (3h min) · 2,500 ₾/day (up to 9h)" },
        ],
        sections: [
          {
            heading: "Extended rear lounge seating and quiet cabin",
            body: "Built on a longer wheelbase than the standard S-Class, the Mercedes-Maybach S-Class gives rear passengers extra legroom, reclining backrests with power calf rests, multi-zone climate control, and acoustic insulation. Two-hour drives to Kakheti wineries or between Tbilisi meetings pass without road fatigue.",
          },
          {
            heading: "TBS airport pickups, diplomatic visits, and five-star hotel arrivals",
            body: "Often booked for visiting executives, embassy delegations, and hotel guests arriving at Tbilisi International Airport (TBS). Your driver tracks the flight, waits inside arrivals past customs with a name board, handles luggage, and drives straight to Paragraph Freedom Square, Biltmore, Stamba, or Tsinandali Estate.",
          },
        ],
        idealForHeading: "Common bookings for the Maybach S-Class",
        idealFor: [
          "Tbilisi International Airport (TBS) meet-and-greet transfers (800 ₾)",
          "Executive schedules and embassy protocol in Tbilisi (300 ₾/h)",
          "Full-day Kakheti wine estate and Borjomi charters (2,500 ₾/day)",
          "Private evening pickups for weddings, dinners, and formal events",
        ],
        faqs: [
          {
            q: "How many passengers and suitcases fit comfortably in the Maybach S-Class?",
            a: "Up to 3 passengers with 3 standard suitcases. For 4–7 guests or oversized luggage, we recommend our black Mercedes-Benz V-Class.",
          },
          {
            q: "What is the minimum hourly booking for the Mercedes-Maybach S-Class?",
            a: "Hourly chauffeur hire requires a 3-hour minimum (900 ₾). Full Day charter covers up to 9 hours for 2,500 ₾.",
          },
          {
            q: "Are fuel and chauffeur waiting time included in the Maybach rate?",
            a: "Yes. Fuel, uniformed multilingual driver, bottled water, Wi-Fi, and 60 minutes of airport waiting time at TBS after touchdown are included.",
          },
        ],
        ctaLabel: "Reserve Maybach S-Class",
      },
      ru: {
        metaTitle: "Аренда Mercedes-Maybach S-Class Тбилиси | PrimeCarGeo",
        metaDescription:
          "Заказ чёрного Mercedes-Maybach S-Class с водителем в Тбилиси и Грузии. Трансфер аэропорт TBS 800 GEL, почасовая и суточная аренда с шофёром.",
        imageAlt: "Чёрный седан Mercedes-Maybach S-Class 2026 года",
        eyebrow: "Удлинённый седан · 2026",
        title: "Mercedes-Maybach S-Class с личным водителем в Тбилиси и Грузии.",
        lede: "Удлинённый чёрный Mercedes-Maybach S-Class 2026 года с откидными задними креслами, подножками и круглосуточной подачей для встреч в аэропорту TBS, деловых визитов и поездок по Грузии.",
        specs: [
          { label: "Вместимость", value: "До 3 пассажиров · 3 стандартных чемодана" },
          { label: "Аэропорт TBS", value: "800 ₾ за авто (60 мин бесплатного ожидания)" },
          { label: "Почасово / Полный день", value: "300 ₾/ч (от 3 ч) · 2 500 ₾/день (до 9 ч)" },
        ],
        sections: [
          {
            heading: "Увеличенный задний салон и шумоизоляция",
            body: "За счёт удлинённой колёсной базы в задней части Mercedes-Maybach S-Class больше места для ног, установлены откидные кресла с выдвижными подножками, раздельный климат-контроль и усиленная шумоизоляция. В салоне удобно работать или отдыхать даже на двухчасовом переезде в Кахетию.",
          },
          {
            heading: "Встречи в аэропорту TBS, посольства и отели Тбилиси",
            body: "Эту модель чаще всего заказывают для руководителей компаний, официальных делегаций и гостей отелей Paragraph Freedom Square, Biltmore, Stamba и Tsinandali Estate. Водитель отслеживает рейс, встречает с табличкой после таможни и помогает с багажом.",
          },
        ],
        idealForHeading: "Основные задачи для Maybach S-Class",
        idealFor: [
          "Встреча с табличкой и трансфер из аэропорта Тбилиси (TBS) — 800 ₾",
          "Почасовая работа на встречах и дипломатических визитах — 300 ₾/ч",
          "Дневные выезды на винодельни Кахетии и в Боржоми — 2 500 ₾/день",
          "Подача на приёмы, гала-ужины и частные мероприятия",
        ],
        faqs: [
          {
            q: "Сколько гостей и чемоданов помещается в Maybach S-Class?",
            a: "До 3 пассажиров и 3 стандартных чемодана. Для групп от 4 до 7 человек подойдёт чёрный V-Class.",
          },
          {
            q: "Каков минимальный заказ по часам?",
            a: "Минимум 3 часа (900 ₾) или тариф «Полный день» до 9 часов за 2 500 ₾.",
          },
          {
            q: "Включены ли топливо и ожидание в аэропорту?",
            a: "Да, топливо, работа водителя, вода, Wi-Fi и 60 минут ожидания в TBS после посадки уже включены в цену.",
          },
        ],
        ctaLabel: "Заказать Maybach S-Class",
      },
      ka: {
        metaTitle: "Mercedes-Maybach S-Class მძღოლით თბილისი | PrimeCarGeo",
        metaDescription:
          "დაიქირავეთ შავი Mercedes-Maybach S-Class პერსონალური მძღოლით თბილისსა და საქართველოში. TBS აეროპორტის ტრანსფერი 800 ₾, საათობრივი და დღიური სერვისი.",
        imageAlt: "შავი 2026 წლის Mercedes-Maybach S-Class სედანი",
        eyebrow: "გრძელი ბაზის სედანი · 2026",
        title: "Mercedes-Maybach S-Class პერსონალური მძღოლით თბილისსა და საქართველოში.",
        lede: "2026 წლის გაფართოებული Mercedes-Maybach S-Class უკანა გადასაწევი სავარძლებით, ფეხის საყრდენით და 24/7 მიწოდებით თბილისის აეროპორტისა და საქალაქთაშორისო მგზავრობისთვის.",
        specs: [
          { label: "ტევადობა", value: "3 მგზავრამდე · 3 სტანდარტული ჩემოდანი" },
          { label: "TBS აეროპორტი", value: "800 ₾ ფიქსირებული (60 წთ უფასო ლოდინი)" },
          { label: "საათობრივი / სრული დღე", value: "300 ₾/სთ (მინ. 3 სთ) · 2,500 ₾/დღე (9 სთ)" },
        ],
        sections: [
          {
            heading: "გაფართოებული უკანა სალონი და ხმის იზოლაცია",
            body: "სტანდარტულ S-Class-ზე გრძელი ბაზა უკანა მგზავრებს აძლევს მეტ სივრცეს ფეხებისთვის, გადასაწევ სავარძლებს ფეხის საყრდენით, მრავალზონიან კლიმატკონტროლს და მშვიდ მგზავრობას ქალაქსა და კახეთის გზაზე.",
          },
          {
            heading: "TBS აეროპორტში დახვედრა, საელჩოები და სასტუმროები",
            body: "ხშირად ირჩევენ კომპანიების ხელმძღვანელებისთვის, დიპლომატიური დელეგაციებისთვის და Paragraph Freedom Square-ის, Biltmore-ის, Stamba-სა და წინანდლის სტუმრებისთვის. მძღოლი აკონტროლებს რეისს და ჩამოსვლის დარბაზში სახელობითი აბრით გხვდებათ.",
          },
        ],
        idealForHeading: "ძირითადი მიმართულებები Maybach S-Class-ით",
        idealFor: [
          "TBS აეროპორტში სახელობითი აბრით დახვედრა — 800 ₾",
          "საქმიანი შეხვედრები და საელჩოების პროტოკოლი — 300 ₾/სთ",
          "კერძო მგზავრობები კახეთსა და ბორჯომში — 2,500 ₾/დღე",
          "ოფიციალური მიღებები და საღამოს ღონისძიებები",
        ],
        faqs: [
          {
            q: "რამდენი მგზავრი და ჩემოდანი ეტევა Maybach S-Class-ში?",
            a: "3 მგზავრი და 3 სტანდარტული ჩემოდანი. 4–7 სტუმრისთვის გირჩევთ შავ V-Class-ს.",
          },
          {
            q: "რა არის მინიმალური საათობრივი ჯავშანი?",
            a: "მინიმუმ 3 საათი (900 ₾) ან სრული 9-საათიანი დღე — 2,500 ₾.",
          },
          {
            q: "შედის თუ არა საწვავი და აეროპორტში ლოდინი?",
            a: "დიახ, საწვავი, მძღოლი, წყალი, Wi-Fi და 60-წუთიანი ლოდინი TBS-ში დაშვების შემდეგ შედის ფასში.",
          },
        ],
        ctaLabel: "Maybach S-Class-ის დაჯავშნა",
      },
    },
  },
  {
    slug: "mercedes-maybach-eqs-680-suv",
    vehicleName: "Mercedes-Maybach EQS 680 SUV",
    image: "/images/fleet/maybach-eqs/exterior-front-v2.jpg",
    galleryHeading: {
      en: "Inside the Maybach EQS",
      ru: "Салон Maybach EQS",
      ka: "Maybach EQS-ის სალონი",
    },
    gallery: [
      {
        src: "/images/fleet/maybach-eqs/rear-lounge-left.jpg",
        caption: {
          en: "Reclining rear lounge seat with pillow headrest",
          ru: "Заднее кресло Maybach с откидной спинкой и подушкой",
          ka: "Maybach-ის უკანა გადასაწევი სავარძელი ბალიშით",
        },
        alt: {
          en: "Cream quilted leather rear lounge seat with pillow and screen inside Mercedes-Maybach EQS 680 SUV",
          ru: "Заднее стеганое кожаное кресло с подушкой и экраном в салоне Mercedes-Maybach EQS 680 SUV",
          ka: "ღია ტყავის უკანა სავარძელი ბალიშით და ეკრანით Mercedes-Maybach EQS 680 SUV-ის სალონში",
        },
      },
      {
        src: "/images/fleet/maybach-eqs/rear-lounge-right.jpg",
        caption: {
          en: "Right-side executive entry and center console",
          ru: "Правое заднее место и центральная консоль",
          ka: "მარჯვენა უკანა სავარძელი და ცენტრალური კონსოლი",
        },
        alt: {
          en: "Open rear passenger door showing center console and leather lounge seating in Maybach EQS 680 SUV",
          ru: "Открытая задняя дверь, центральная консоль и кожаный салон Maybach EQS 680 SUV",
          ka: "გაღებული უკანა კარი და ცენტრალური კონსოლი Maybach EQS 680 SUV-ში",
        },
      },
      {
        src: "/images/fleet/maybach-eqs/cabin-center.jpg",
        caption: {
          en: "Rear entertainment screens and front Hyperscreen cockpit",
          ru: "Два задних экрана и передняя панель Hyperscreen",
          ka: "უკანა ეკრანები და წინა Hyperscreen პანელი",
        },
        alt: {
          en: "View from rear seats toward dual rear displays and MBUX Hyperscreen inside Maybach EQS 680 SUV",
          ru: "Вид с задних мест на экраны и переднюю панель Hyperscreen в Maybach EQS 680 SUV",
          ka: "ხედი უკანა სავარძლებიდან ეკრანებსა და Hyperscreen პანელზე Maybach EQS 680 SUV-ში",
        },
      },
      {
        src: "/images/fleet/maybach-eqs/exterior-profile.jpg",
        caption: {
          en: "Side profile with Maybach monoblock wheels in Tbilisi",
          ru: "Чёрный силуэт с дисками Maybach в Тбилиси",
          ka: "გვერდითი პროფილი Maybach-ის დისკებით თბილისში",
        },
        alt: {
          en: "Black Mercedes-Maybach EQS 680 SUV side profile with forged monoblock wheels",
          ru: "Чёрный Mercedes-Maybach EQS 680 SUV, вид сбоку",
          ka: "შავი Mercedes-Maybach EQS 680 SUV, გვერდითი ხედი",
        },
      },
      {
        src: "/images/fleet/maybach-eqs/exterior-rear-v2.jpg",
        caption: {
          en: "All-electric Maybach EQS 680 rear stance in Tbilisi",
          ru: "Задняя часть электрического Maybach EQS 680 в Тбилиси",
          ka: "ელექტრო Maybach EQS 680 უკანა ხედით თბილისში",
        },
        alt: {
          en: "Black Mercedes-Maybach EQS 680 SUV rear view with illuminated light bar",
          ru: "Чёрный Mercedes-Maybach EQS 680 SUV, вид сзади",
          ka: "შავი Mercedes-Maybach EQS 680 SUV, უკანა ხედი",
        },
      },
    ],
    passengers: 3,
    luggage: 3,
    airportGel: 800,
    hourlyGel: 300,
    dayGel: 2500,
    extraHourGel: 250,
    content: {
      en: {
        metaTitle: "Maybach EQS 680 SUV Chauffeur Georgia | PrimeCarGeo",
        metaDescription:
          "All-electric black Mercedes-Maybach EQS 680 SUV with private chauffeur in Tbilisi & Georgia. No engine noise, TBS transfer 800 GEL 24/7.",
        imageAlt: "Black 2026 Mercedes-Maybach EQS 680 SUV exterior",
        eyebrow: "All-Electric SUV · 2026",
        title: "Mercedes-Maybach EQS 680 SUV with private chauffeur in Tbilisi & Georgia.",
        lede: "2026 all-electric Mercedes-Maybach EQS 680 SUV in black for up to 3 guests and 3 suitcases. Higher SUV seating position with no engine noise for TBS pickups and Tbilisi meetings.",
        specs: [
          { label: "Cabin capacity", value: "Up to 3 passengers · 3 standard suitcases" },
          { label: "TBS Airport transfer", value: "800 ₾ fixed per vehicle (60-min free wait)" },
          { label: "Hourly / Full day", value: "300 ₾/h (3h min) · 2,500 ₾/day (up to 9h)" },
        ],
        sections: [
          {
            heading: "Electric drive and higher SUV seating position",
            body: "With no engine vibration or gear changes, the all-electric Maybach EQS 680 SUV stays quiet in stop-and-go Tbilisi traffic. Its higher step-in height suits guests who prefer an SUV over a low sedan.",
          },
          {
            heading: "Pre-charged readiness and ESG corporate standards",
            body: "International organizations, embassies, and corporate travel desks often specify zero-emission vehicles. Our dispatch charges and pre-conditions the cabin between bookings so the car arrives fully charged.",
          },
        ],
        idealForHeading: "Common bookings for the Maybach EQS 680 SUV",
        idealFor: [
          "All-electric Tbilisi Airport (TBS) pickups (800 ₾)",
          "Tbilisi city schedules with easier SUV entry height (300 ₾/h)",
          "Corporate summits and international agency delegations with EV requirements",
          "Quiet day trips to Mtskheta and Kakheti (2,500 ₾/day)",
        ],
        faqs: [
          {
            q: "Does the electric range cover regional day trips from Tbilisi?",
            a: "Yes. Tbilisi city schedules, TBS airport pickups, Mtskheta, and Kakheti loops run comfortably on a single overnight depot charge.",
          },
          {
            q: "How does the EQS 680 SUV tariff compare to the Maybach S-Class?",
            a: "Both Maybach models share the same rates: 800 ₾ TBS Airport, 300 ₾/h hourly (3h min), and 2,500 ₾ Full Day.",
          },
          {
            q: "What amenities are inside the rear cabin?",
            a: "Rear leather lounge seats, climate air filtration, USB-C charging, onboard Wi-Fi, and bottled water.",
          },
        ],
        ctaLabel: "Reserve Maybach EQS 680 SUV",
      },
      ru: {
        metaTitle: "Mercedes-Maybach EQS 680 SUV с водителем | PrimeCarGeo",
        metaDescription:
          "Полностью электрический чёрный Mercedes-Maybach EQS 680 SUV с водителем в Тбилиси и Грузии. Салон без шума двигателя, трансфер из аэропорта TBS 800 ₾.",
        imageAlt: "Чёрный электрический внедорожник Mercedes-Maybach EQS 680 SUV 2026 года",
        eyebrow: "Электрический SUV · 2026",
        title: "Mercedes-Maybach EQS 680 SUV с водителем в Тбилиси и Грузии.",
        lede: "Полностью электрический чёрный Mercedes-Maybach EQS 680 SUV 2026 года до 3 пассажиров и 3 чемоданов. Высокая посадка и ход без шума двигателя для встреч в аэропорту TBS и поездок по Тбилиси.",
        specs: [
          { label: "Вместимость", value: "До 3 пассажиров · 3 стандартных чемодана" },
          { label: "Аэропорт TBS", value: "800 ₾ за авто (60 мин ожидания)" },
          { label: "Почасово / Полный день", value: "300 ₾/ч (от 3 ч) · 2 500 ₾/день (до 9 ч)" },
        ],
        sections: [
          {
            heading: "Тишина электропривода и удобная высокая посадка",
            body: "Без вибраций двигателя и переключений передач машина движется плавно даже в плотном трафике Тбилиси, а высокий кузов SUV удобнее при посадке, чем низкий седан.",
          },
          {
            heading: "ESG-требования и полная зарядка перед подачей",
            body: "Международные миссии и компании всё чаще заказывают электротранспорт. Мы полностью заряжаем и прогреваем или охлаждаем салон перед каждым выездом.",
          },
        ],
        idealForHeading: "Основные задачи для Maybach EQS 680 SUV",
        idealFor: [
          "Тихие трансферы из аэропорта Тбилиси TBS без выхлопа — 800 ₾",
          "Деловые поездки по Тбилиси с высокой посадкой SUV — 300 ₾/ч",
          "Международные форумы и компании с требованиями по ESG",
          "Дневные выезды в Мцхету и Кахетию — 2 500 ₾/день",
        ],
        faqs: [
          {
            q: "Хватает ли запаса хода для выездов за город?",
            a: "Да, поездки по Тбилиси, в аэропорт TBS, Мцхету и Кахетию выполняются на одном полном заряде.",
          },
          {
            q: "Отличается ли цена от Maybach S-Class?",
            a: "Нет, оба автомобиля Maybach работают по единым тарифам: 800 ₾ TBS, 300 ₾/ч и 2 500 ₾ полный день.",
          },
          {
            q: "Что предусмотрено в салоне?",
            a: "Кожаные задние кресла Maybach, климат-контроль, Wi-Fi, вода и разъёмы USB-C.",
          },
        ],
        ctaLabel: "Заказать Maybach EQS 680 SUV",
      },
      ka: {
        metaTitle: "Maybach EQS 680 SUV მძღოლით საქართველოში | PrimeCarGeo",
        metaDescription:
          "სრულად ელექტრო შავი Mercedes-Maybach EQS 680 SUV პერსონალური მძღოლით თბილისსა და საქართველოში. VIP სალონი ძრავის ხმაურის გარეშე, TBS აეროპორტის ტრანსფერი 800 ₾.",
        imageAlt: "შავი 2026 წლის ელექტრო Mercedes-Maybach EQS 680 SUV",
        eyebrow: "ელექტრო SUV · 2026",
        title: "Mercedes-Maybach EQS 680 SUV მძღოლით თბილისსა და საქართველოში.",
        lede: "2026 წლის სრულად ელექტრო შავი Mercedes-Maybach EQS 680 SUV 3 მგზავრამდე და 3 ჩემოდანზე. მაღალი პოზიცია და ძრავის ხმაურის გარეშე გადაადგილება თბილისში და TBS აეროპორტიდან.",
        specs: [
          { label: "ტევადობა", value: "3 მგზავრამდე · 3 სტანდარტული ჩემოდანი" },
          { label: "TBS აეროპორტი", value: "800 ₾ ფიქსირებული (60 წთ ლოდინი)" },
          { label: "საათობრივი / სრული დღე", value: "300 ₾/სთ (მინ. 3 სთ) · 2,500 ₾/დღე (9 სთ)" },
        ],
        sections: [
          {
            heading: "ელექტრო სვლა ძრავის ხმაურის გარეშე და მაღალი SUV პოზიცია",
            body: "ძრავის ვიბრაციის გარეშე მგზავრობა თბილისის მოძრაობაში მშვიდია, ხოლო მაღალი კორპუსი ბევრ სტუმარს სედანზე მეტად ეკომფორტულება ჩასხდომისას.",
          },
          {
            heading: "სრული დამუხტვა ყოველი რეისის წინ",
            body: "საერთაშორისო ორგანიზაციებისთვის და ESG სტანდარტის მქონე კომპანიებისთვის ელექტრო ავტომობილი ყოველი გასვლის წინ სრულად იტენება და კლიმატიზდება ჩვენს ბაზაზე.",
          },
        ],
        idealForHeading: "ძირითადი მიმართულებები Maybach EQS 680 SUV-ით",
        idealFor: [
          "ელექტრო ტრანსფერები TBS აეროპორტიდან (ძრავის ხმაურის გარეშე) — 800 ₾",
          "საქმიანი შეხვედრები თბილისში მაღალი SUV ჩასხდომით — 300 ₾/სთ",
          "საერთაშორისო დელეგაციები და ESG მოთხოვნების მქონე კომპანიები",
          "დღიური გასვლები მცხეთასა და კახეთში — 2,500 ₾/დღე",
        ],
        faqs: [
          {
            q: "ჰყოფნის თუ არა სვლის მარაგი ქალაქგარეთ ტურებს?",
            a: "დიახ, თბილისი, TBS აეროპორტი, მცხეთა და კახეთის მარშრუტები ერთ სრულ დამუხტვაზე სრულდება.",
          },
          {
            q: "განსხვავდება თუ არა ფასი Maybach S-Class-ისგან?",
            a: "არა, ორივე Maybach ერთიანი ტარიფით მუშაობს: 800 ₾ TBS, 300 ₾/სთ, 2,500 ₾ სრული დღე.",
          },
          {
            q: "რა სერვისებია სალონში?",
            a: "Maybach-ის უკანა სავარძლები, კლიმატკონტროლი, Wi-Fi, წყალი და USB-C დამტენები.",
          },
        ],
        ctaLabel: "Maybach EQS 680 SUV-ის დაჯავშნა",
      },
    },
  },
  {
    slug: "mercedes-s-class",
    vehicleName: "Mercedes-Benz S-Class",
    image: "/images/fleet/s-class/showcase-v2.jpg",
    galleryHeading: {
      en: "Inside the S-Class",
      ru: "Салон S-Class",
      ka: "S-Class-ის სალონი",
    },
    gallery: [
      {
        src: "/images/fleet/s-class/rear-cabin-recline.jpg",
        caption: {
          en: "Rear lounge seat with fold-out leg rest",
          ru: "Заднее кресло с подножкой для ног",
          ka: "უკანა სავარძელი ფეხის საყრდენით",
        },
        alt: {
          en: "Reclining cognac leather rear lounge seat with extended leg rest in Mercedes-Benz S-Class",
          ru: "Откидное заднее кресло из коньячной кожи с подножкой в салоне Mercedes-Benz S-Class",
          ka: "გადასაწევი უკანა სავარძელი ფეხის საყრდენით Mercedes-Benz S-Class-ის სალონში",
        },
      },
      {
        src: "/images/fleet/s-class/rear-seats.jpg",
        caption: {
          en: "Three-seat rear bench with folding armrest",
          ru: "Задний ряд и центральный подлокотник",
          ka: "უკანა რიგი და დასაკეცი იდაყვის საყრდენი",
        },
        alt: {
          en: "Quilted cognac leather rear seats and central armrest inside Mercedes-Benz S-Class",
          ru: "Задний кожаный диван с центральным подлокотником в салоне Mercedes-Benz S-Class",
          ka: "ტყავის უკანა სავარძლები და ცენტრალური საყრდენი Mercedes-Benz S-Class-ის სალონში",
        },
      },
      {
        src: "/images/fleet/s-class/cockpit.jpg",
        caption: {
          en: "Front cabin and dual-screen cockpit",
          ru: "Передний ряд и панель управления",
          ka: "წინა სალონი და მართვის პანელი",
        },
        alt: {
          en: "Front cognac leather cabin and digital driver cockpit of Mercedes-Benz S-Class",
          ru: "Передняя панель и салон водителя Mercedes-Benz S-Class",
          ka: "Mercedes-Benz S-Class-ის წინა სალონი და მძღოლის ციფრული პანელი",
        },
      },
      {
        src: "/images/fleet/s-class/showcase-v2.jpg",
        caption: {
          en: "Black W223 exterior in Tbilisi",
          ru: "Чёрный седан W223 в Тбилиси",
          ka: "შავი W223 სედანი თბილისში",
        },
        alt: {
          en: "Black Mercedes-Benz S-Class W223 sedan front three-quarter view",
          ru: "Чёрный седан Mercedes-Benz S-Class W223, вид спереди",
          ka: "შავი Mercedes-Benz S-Class W223 სედანი, წინა ხედი",
        },
      },
      {
        src: "/images/fleet/s-class/exterior-rear-v2.jpg",
        caption: {
          en: "Rear profile on Tbilisi service",
          ru: "Вид сзади на подаче в Тбилиси",
          ka: "უკანა ხედი თბილისში",
        },
        alt: {
          en: "Black Mercedes-Benz S-Class W223 sedan rear three-quarter view",
          ru: "Чёрный седан Mercedes-Benz S-Class W223, вид сзади",
          ka: "შავი Mercedes-Benz S-Class W223 სედანი, უკანა ხედი",
        },
      },
    ],
    passengers: 3,
    luggage: 3,
    airportGel: 500,
    hourlyGel: 200,
    dayGel: 1500,
    extraHourGel: 150,
    content: {
      en: {
        metaTitle: "Mercedes-Benz S-Class Chauffeur Tbilisi | PrimeCarGeo",
        metaDescription:
          "Executive black Mercedes-Benz S-Class with private chauffeur in Tbilisi & Georgia. Ideal for diplomats & business travel, TBS transfer 500 GEL.",
        imageAlt: "Black 2026 Mercedes-Benz S-Class sedan exterior",
        eyebrow: "Executive Sedan · 2026",
        title: "Mercedes-Benz S-Class with private chauffeur in Tbilisi & Georgia.",
        lede: "2026 black Mercedes-Benz S-Class for up to 3 passengers and 3 suitcases. Air suspension, quiet rear cabin, and 24/7 fixed-rate dispatch in Tbilisi and across Georgia.",
        specs: [
          { label: "Cabin capacity", value: "Up to 3 passengers · 3 standard suitcases" },
          { label: "TBS Airport transfer", value: "500 ₾ fixed per vehicle (60-min free wait)" },
          { label: "Hourly / Full day", value: "200 ₾/h (3h min) · 1,500 ₾/day (up to 9h)" },
        ],
        sections: [
          {
            heading: "Quiet rear cabin for Tbilisi business and diplomatic travel",
            body: "With air suspension tuned for Tbilisi streets and Old Town cobblestones, the 2026 Mercedes-Benz S-Class lets passengers take calls or rest between meetings on Rustaveli Avenue, Vake, and Sololaki.",
          },
          {
            heading: "Fixed-rate TBS airport arrivals and regional transfers",
            body: "Book the S-Class for a flat 500 ₾ Tbilisi Airport (TBS) pickup with live flight tracking and 60 minutes free waiting. Full-day 9-hour regional charters to Kakheti, Borjomi, or Kazbegi are 1,500 ₾.",
          },
        ],
        idealForHeading: "Common bookings for the Mercedes-Benz S-Class",
        idealFor: [
          "Executive and diplomatic TBS Airport transfers (500 ₾)",
          "Full-day corporate schedules and embassy visits (200 ₾/h or 1,500 ₾/day)",
          "Private sedan transfers for two to Kakheti or Borjomi",
          "Hotel-to-dinner and formal evening pickups in Tbilisi",
        ],
        faqs: [
          {
            q: "What is the price of a Mercedes-Benz S-Class from Tbilisi Airport (TBS) to city center?",
            a: "500 ₾ fixed per car to any Tbilisi hotel or address, with zero night or delay surcharges.",
          },
          {
            q: "How does the S-Class differ from the Maybach S-Class?",
            a: "The S-Class is our core executive sedan (500 ₾ TBS / 1,500 ₾ day). The Maybach S-Class adds an extended rear wheelbase and reclining calf rests (800 ₾ TBS / 2,500 ₾ day).",
          },
          {
            q: "Can we book the S-Class for a Tbilisi to Kazbegi or Batumi trip?",
            a: "Yes. Full-day regional charters are 1,500 ₾ (up to 9h, +150 ₾/h overtime), and Batumi one-way transfers are quoted fixed in writing.",
          },
        ],
        ctaLabel: "Reserve S-Class",
      },
      ru: {
        metaTitle: "Аренда Mercedes-Benz S-Class с водителем | PrimeCarGeo",
        metaDescription:
          "Представительский чёрный Mercedes-Benz S-Class с водителем в Тбилиси и Грузии для деловых встреч и дипломатов. Трансфер аэропорт TBS — 500 GEL.",
        imageAlt: "Чёрный седан Mercedes-Benz S-Class 2026 года",
        eyebrow: "Представительский седан · 2026",
        title: "Mercedes-Benz S-Class с водителем в Тбилиси и по всей Грузии.",
        lede: "Чёрный Mercedes-Benz S-Class 2026 года до 3 пассажиров и 3 чемоданов. Пневмоподвеска, тихий задний салон и фиксированные тарифы 24/7 в Тбилиси и по Грузии.",
        specs: [
          { label: "Вместимость", value: "До 3 пассажиров · 3 стандартных чемодана" },
          { label: "Аэропорт TBS", value: "500 ₾ за авто (60 мин бесплатного ожидания)" },
          { label: "Почасово / Полный день", value: "200 ₾/ч (от 3 ч) · 1 500 ₾/день (до 9 ч)" },
        ],
        sections: [
          {
            heading: "Тихий задний салон для деловых поездок по Тбилиси",
            body: "Пневмоподвеска, тонированные стёкла и тишина в салоне позволяют спокойно созвониться или отдохнуть между встречами на проспекте Руставели, в Ваке и Старом городе.",
          },
          {
            heading: "Фиксированные трансферы из аэропорта и выезды в регионы",
            body: "Трансфер из аэропорта Тбилиси (TBS) стоит ровно 500 ₾ в любой район. Полный день до 9 часов в Кахетию, Боржоми или Казбеги составляет 1 500 ₾.",
          },
        ],
        idealForHeading: "Когда выбирают Mercedes-Benz S-Class",
        idealFor: [
          "Деловые и дипломатические трансферы из аэропорта TBS — 500 ₾",
          "Почасовая работа на встречах и конференциях — 200 ₾/ч",
          "Поездки вдвоём в Кахетию и Боржоми — 1 500 ₾/день",
          "Вечерние подачи к ресторанам и официальным приёмам",
        ],
        faqs: [
          {
            q: "Сколько стоит S-Class из аэропорта Тбилиси (TBS) в центр?",
            a: "Фиксированно 500 ₾ за весь автомобиль в любой отель Тбилиси без ночных доплат.",
          },
          {
            q: "В чём разница между S-Class и Maybach S-Class?",
            a: "S-Class — классический представительский седан (500 ₾ TBS / 1 500 ₾ день). У Maybach удлинённая база и откидные задние кресла с подножками (800 ₾ TBS / 2 500 ₾ день).",
          },
          {
            q: "Подходит ли S-Class для поездки в Казбеги или Батуми?",
            a: "Да, S-Class регулярно выполняет междугородние и горные рейсы по фиксированным тарифам.",
          },
        ],
        ctaLabel: "Заказать S-Class",
      },
      ka: {
        metaTitle: "Mercedes-Benz S-Class მძღოლით თბილისში | PrimeCarGeo",
        metaDescription:
          "წარმომადგენლობითი შავი Mercedes-Benz S-Class პერსონალური მძღოლით თბილისსა და საქართველოში. დიპლომატიური და ბიზნეს მგზავრობები, TBS ტრანსფერი 500 ₾.",
        imageAlt: "შავი 2026 წლის Mercedes-Benz S-Class სედანი",
        eyebrow: "ბიზნეს-კლასის სედანი · 2026",
        title: "Mercedes-Benz S-Class პერსონალური მძღოლით თბილისსა და საქართველოში.",
        lede: "2026 წლის შავი Mercedes-Benz S-Class 3 მგზავრამდე და 3 ჩემოდანზე. პნევმოდაკიდება, მშვიდი უკანა სალონი და 24/7 ფიქსირებული ტარიფები თბილისსა და საქართველოში.",
        specs: [
          { label: "ტევადობა", value: "3 მგზავრამდე · 3 სტანდარტული ჩემოდანი" },
          { label: "TBS აეროპორტი", value: "500 ₾ ფიქსირებული (60 წთ ლოდინი)" },
          { label: "საათობრივი / სრული დღე", value: "200 ₾/სთ (მინ. 3 სთ) · 1,500 ₾/დღე (9 სთ)" },
        ],
        sections: [
          {
            heading: "მშვიდი უკანა სალონი თბილისის შეხვედრებს შორის",
            body: "2026 წლის S-Class რბილი პნევმოდაკიდებითა და ხმის იზოლაციით გაძლევთ საშუალებას ისაუბროთ ტელეფონზე ან დაისვენოთ რუსთაველზე, ვაკესა და სოლოლაკში გადაადგილებისას.",
          },
          {
            heading: "აეროპორტის და რეგიონული ტრანსფერები",
            body: "TBS აეროპორტიდან თბილისის ნებისმიერ მისამართზე ფასი 500 ₾-ია, ხოლო სრული 9-საათიანი დღე რეგიონებში — 1,500 ₾.",
          },
        ],
        idealForHeading: "რისთვის ირჩევენ Mercedes-Benz S-Class-ს",
        idealFor: [
          "ბიზნეს და დიპლომატიური TBS ტრანსფერები — 500 ₾",
          "საათობრივი მომსახურება შეხვედრებისთვის — 200 ₾/სთ",
          "კახეთისა და ბორჯომის კერძო მგზავრობები — 1,500 ₾/დღე",
          "ოფიციალური მიღებები და სასტუმროს ტრანსფერები",
        ],
        faqs: [
          {
            q: "რა ღირს S-Class TBS აეროპორტიდან ცენტრამდე?",
            a: "ფიქსირებული 500 ₾ მთელ ავტომობილზე ღამის დანამატის გარეშე.",
          },
          {
            q: "რით განსხვავდება S-Class Maybach S-Class-ისგან?",
            a: "S-Class არის ბიზნეს-სედანი (500 ₾ TBS), ხოლო Maybach გთავაზობთ გაფართოებულ ლაუნჯ-სალონს ფეხის საყრდენით (800 ₾ TBS).",
          },
          {
            q: "შეიძლება თუ არა S-Class-ით ყაზბეგში ან ბათუმში მგზავრობა?",
            a: "დიახ, სედანი ასრულებს როგორც მთის, ისე საქალაქთაშორისო რეისებს.",
          },
        ],
        ctaLabel: "S-Class-ის დაჯავშნა",
      },
    },
  },
  {
    slug: "mercedes-v-class",
    vehicleName: "Mercedes-Benz V-Class",
    image: "/images/fleet/v-class-2026/showcase-v2.jpg",
    galleryHeading: {
      en: "Inside the V-Class",
      ru: "Салон V-Class",
      ka: "V-Class-ის სალონი",
    },
    gallery: [
      {
        src: "/images/fleet/v-class-2026/captain-seats.jpg",
        caption: {
          en: "Individual second-row captain seats",
          ru: "Раздельные капитанские кресла второго ряда",
          ka: "მეორე რიგის ინდივიდუალური სავარძლები",
        },
        alt: {
          en: "Two individual leather captain seats in the second row of Mercedes-Benz V-Class",
          ru: "Два раздельных кожаных кресла во втором ряду Mercedes-Benz V-Class",
          ka: "ორი ინდივიდუალური ტყავის სავარძელი Mercedes-Benz V-Class-ის მეორე რიგში",
        },
      },
      {
        src: "/images/fleet/v-class-2026/conference-table.jpg",
        caption: {
          en: "Face-to-face seating with folding table",
          ru: "Конференц-посадка и складной столик",
          ka: "პირისპირ განლაგება და დასაკეცი მაგიდა",
        },
        alt: {
          en: "Face-to-face conference seating with deployed central table in Mercedes-Benz V-Class",
          ru: "Посадка лицом к лицу со складным столиком в салоне Mercedes-Benz V-Class",
          ka: "პირისპირ სავარძლები გაშლილი მაგიდით Mercedes-Benz V-Class-ის სალონში",
        },
      },
      {
        src: "/images/fleet/v-class-2026/cockpit.jpg",
        caption: {
          en: "2026 widescreen MBUX cockpit",
          ru: "Обновлённая панель MBUX 2026",
          ka: "2026 წლის MBUX წინა პანელი",
        },
        alt: {
          en: "Refreshed dual-screen MBUX cockpit in Mercedes-Benz V-Class",
          ru: "Обновлённая передняя панель MBUX в Mercedes-Benz V-Class",
          ka: "განახლებული MBUX პანელი Mercedes-Benz V-Class-ში",
        },
      },
      {
        src: "/images/fleet/v-class-2026/luggage-bay.jpg",
        caption: {
          en: "Full-width rear cargo access",
          ru: "Багажный отсек за третьим рядом",
          ka: "უკანა საბარგული მესამე რიგის უკან",
        },
        alt: {
          en: "Open rear tailgate showing luggage bay and third-row seats in Mercedes-Benz V-Class",
          ru: "Открытая задняя дверь и багажный отсек Mercedes-Benz V-Class",
          ka: "გაღებული უკანა კარი და საბარგული Mercedes-Benz V-Class-ში",
        },
      },
      {
        src: "/images/fleet/v-class-2026/exterior-profile-v2.jpg",
        caption: {
          en: "Black 2026 V 300 d Exclusive in Tbilisi",
          ru: "Чёрный V 300 d Exclusive 2026 в Тбилиси",
          ka: "შავი 2026 წლის V 300 d Exclusive თბილისში",
        },
        alt: {
          en: "Black 2026 Mercedes-Benz V 300 d Exclusive side profile",
          ru: "Чёрный минивэн Mercedes-Benz V 300 d Exclusive 2026, вид сбоку",
          ka: "შავი 2026 წლის Mercedes-Benz V 300 d Exclusive, გვერდითი ხედი",
        },
      },
    ],
    passengers: 7,
    luggage: 7,
    airportGel: 350,
    hourlyGel: 200,
    dayGel: 1350,
    extraHourGel: 135,
    content: {
      en: {
        metaTitle: "Mercedes-Benz V-Class Chauffeur Georgia | PrimeCarGeo",
        metaDescription:
          "Private black 7-seat Mercedes-Benz V-Class (2025 & 2026) with chauffeur in Tbilisi & Georgia. TBS transfer from 350 GEL (400 GEL for 2026), Kazbegi & Kakheti tours.",
        imageAlt: "Black 2026 Mercedes-Benz V-Class minivan exterior",
        eyebrow: "2026 Facelift & 2025 Classic · Up to 7 Guests",
        title: "Mercedes-Benz V-Class (2025 & 2026) with chauffeur in Tbilisi & Georgia.",
        lede: "Two black 7-seat long-wheelbase V-Class vans (2026 facelift and 2025) for families, ski groups, wine tours, and delegations of up to 14 passengers.",
        specs: [
          { label: "Cabin capacity", value: "Up to 7 passengers · 7 large suitcases" },
          { label: "TBS Airport transfer", value: "350 ₾ (2025) · 400 ₾ (2026) fixed per van (60-min free wait)" },
          { label: "Hourly / Full day", value: "200 ₾/h (3h min) · 1,350 ₾/day (up to 9h)" },
        ],
        sections: [
          {
            heading: "Two matching black V-Class units: 2026 facelift and 2025",
            body: "We run a 2026 facelift V-Class (MBUX dual-screen cockpit and ambient lighting; 400 ₾ TBS) alongside a 2025 V-Class (350 ₾ TBS), both at 1,350 ₾ Full Day. Two units improve peak-date availability and let groups of 8 to 14 guests book both vans together.",
          },
          {
            heading: "Built for Gudauri ski gear, Kakheti wineries, and family travel",
            body: "Standing cabin headroom, dual sliding doors, conference seating, ISOFIX child seat anchors, and space for 7 full-size suitcases fit TBS airport pickups, Cross Pass in winter, and Alazani Valley day trips.",
          },
        ],
        idealForHeading: "Common bookings for the Mercedes-Benz V-Class",
        idealFor: [
          "Family and group Tbilisi Airport (TBS) transfers up to 7 pax (350 ₾ 2025 / 400 ₾ 2026)",
          "Winter ski transfers to Gudauri and Bakuriani with ski equipment",
          "Full-day Kazbegi, Kakheti wine, and Borjomi private group trips (1,350 ₾)",
          "Two-van corporate or wedding groups up to 14 passengers",
        ],
        faqs: [
          {
            q: "Can we request the 2026 facelift V-Class specifically?",
            a: "Yes. You can select either the 2026 facelift (400 ₾ TBS) or 2025 classic (350 ₾ TBS) directly in our booking form; hourly (200 ₾/h) and full-day (1,350 ₾) rates are identical.",
          },
          {
            q: "Will 7 passengers with 7 big suitcases fit in one V-Class?",
            a: "Yes. Our long-wheelbase V-Class cabins accommodate up to 7 passengers with 7 full-size suitcases. For ski bags, 5–6 guests fit most comfortably.",
          },
          {
            q: "Do you supply child seats in the V-Class?",
            a: "Yes, complimentary ISOFIX child and booster seats are available upon request when booking.",
          },
        ],
        ctaLabel: "Reserve V-Class",
      },
      ru: {
        metaTitle: "Аренда Mercedes-Benz V-Class с водителем | PrimeCarGeo",
        metaDescription:
          "Чёрный 7-местный Mercedes-Benz V-Class (2025 и 2026) с водителем в Тбилиси и Грузии. Трансфер аэропорт TBS 350–400 GEL, туры в Казбеги и Кахетию.",
        imageAlt: "Чёрный минивэн Mercedes-Benz V-Class 2026 года",
        eyebrow: "Рестайлинг 2026 и Классика 2025 · До 7 мест",
        title: "Mercedes-Benz V-Class (2025 и 2026) с водителем в Тбилиси и Грузии.",
        lede: "Два чёрных длиннобазных минивэна V-Class (рестайлинг 2026 и модель 2025) — для семей, горнолыжников, винных туров и делегаций до 14 гостей.",
        specs: [
          { label: "Вместимость", value: "До 7 пассажиров · 7 больших чемоданов" },
          { label: "Аэропорт TBS", value: "350 ₾ (2025) · 400 ₾ (2026) за авто (60 мин бесплатного ожидания)" },
          { label: "Почасово / Полный день", value: "200 ₾/ч (от 3 ч) · 1 350 ₾/день (до 9 ч)" },
        ],
        sections: [
          {
            heading: "Два чёрных борта — рестайлинг 2026 и классика 2025",
            body: "В парке два собственных чёрных V-Class: модель 2025 (350 ₾ аэропорт TBS) и рестайлинг 2026 (400 ₾ аэропорт TBS), полный день — 1 350 ₾ для обеих моделей. Это повышает шансы наличия машины в пиковые даты и позволяет обслуживать группы до 14 гостей двумя минивэнами.",
          },
          {
            heading: "Для поездок в Гудаури, Казбеги, Кахетию и с детьми",
            body: "Две сдвижные двери, просторный кожаный салон с креплениями ISOFIX и вместительный багажник подходят для трансферов из аэропорта TBS и горных маршрутов.",
          },
        ],
        idealForHeading: "Для каких поездок выбирают V-Class",
        idealFor: [
          "Трансферы из аэропорта Тбилиси (TBS) для семей и групп — 350 ₾ (2025) / 400 ₾ (2026)",
          "Зимние горнолыжные поездки в Гудаури и Бакуриани со снаряжением",
          "Однодневные туры в Казбеги, Кахетию и Боржоми — 1 350 ₾/день",
          "Корпоративные и свадебные группы до 14 человек на двух авто",
        ],
        faqs: [
          {
            q: "Можно ли выбрать конкретно рестайлинг 2026 года?",
            a: "Да, при бронировании на сайте вы можете выбрать именно V-Class 2026 (400 ₾ TBS) или V-Class 2025 (350 ₾ TBS); почасовая (200 ₾/ч) и суточная (1 350 ₾) ставки одинаковы.",
          },
          {
            q: "Поместятся ли 7 человек и 7 больших чемоданов?",
            a: "Да, длиннобазный кузов рассчитан на 7 гостей и 7 крупных чемоданов (или 5–6 человек с лыжами).",
          },
          {
            q: "Есть ли детские кресла?",
            a: "Да, предоставляются бесплатно по предварительному запросу.",
          },
        ],
        ctaLabel: "Заказать V-Class",
      },
      ka: {
        metaTitle: "Mercedes-Benz V-Class მძღოლით საქართველოში | PrimeCarGeo",
        metaDescription:
          "7-ადგილიანი შავი Mercedes-Benz V-Class (2025 და 2026) მძღოლით თბილისსა და საქართველოში. TBS ტრანსფერი 350–400 ₾, ყაზბეგისა და კახეთის ტურები.",
        imageAlt: "შავი 2026 წლის Mercedes-Benz V-Class მინივენი",
        eyebrow: "2026 რესტაილინგი და 2025 კლასიკა · 7 ადგილამდე",
        title: "Mercedes-Benz V-Class (2025 & 2026) მძღოლით თბილისსა და საქართველოში.",
        lede: "ორი შავი 7-ადგილიანი V-Class ერთეული (2026 რესტაილინგი და 2025 მოდელი) — ოჯახებისთვის, სათხილამურო ტურებისა და 14 სტუმრამდე დელეგაციებისთვის.",
        specs: [
          { label: "ტევადობა", value: "7 მგზავრამდე · 7 დიდი ჩემოდანი" },
          { label: "TBS აეროპორტი", value: "350 ₾ (2025) · 400 ₾ (2026) ფიქსირებული (60 წთ ლოდინი)" },
          { label: "საათობრივი / სრული დღე", value: "200 ₾/სთ (მინ. 3 სთ) · 1,350 ₾/დღე (9 სთ)" },
        ],
        sections: [
          {
            heading: "ორი შავი V-Class — 2026 რესტაილინგი და 2025 კლასიკა",
            body: "ავტოპარკშია 2025 წლის V-Class (350 ₾ TBS) და 2026 წლის განახლებული V-Class (400 ₾ TBS), ორივეს სრული დღის ტარიფია 1,350 ₾ — რაც უზრუნველყოფს მაღალ ხელმისაწვდომობასა და 14 სტუმრამდე ჯგუფების მომსახურებას.",
          },
          {
            heading: "გუდაურის, ყაზბეგის, კახეთისა და საოჯახო მგზავრობებისთვის",
            body: "ფართო ტყავის სალონი, ISOFIX სამაგრები და დიდი საბარგული მორგებულია საოჯახო და სათხილამურო მგზავრობებს.",
          },
        ],
        idealForHeading: "რისთვის ირჩევენ V-Class-ს",
        idealFor: [
          "საოჯახო და ჯგუფური TBS აეროპორტის ტრანსფერები — 350 ₾ (2025) / 400 ₾ (2026)",
          "ზამთრის მგზავრობები გუდაურსა და ბაკურიანში თხილამურებით",
          "დღიური ტურები ყაზბეგში, კახეთსა და ბორჯომში — 1,350 ₾",
          "ორ-მანქანიანი კორპორაციული კორტეჟი 14 სტუმრამდე",
        ],
        faqs: [
          {
            q: "შემიძლია თუ არა კონკრეტულად 2026 წლის მოდელის არჩევა?",
            a: "დიახ, ჯავშნის ფორმაში შეგიძლიათ მიუთითოთ 2026 ან 2025 წლის V-Class.",
          },
          {
            q: "ეტევა თუ არა 7 მგზავრი და 7 დიდი ჩემოდანი?",
            a: "დიახ, გრძელი ბაზის სალონი თავისუფლად იტევს 7 სტუმარსა და 7 დიდ ჩემოდანს.",
          },
          {
            q: "გაქვთ თუ არა საბავშვო სავარძლები?",
            a: "დიახ, ISOFIX საბავშვო სავარძლები უფასოა წინასწარი მოთხოვნით.",
          },
        ],
        ctaLabel: "V-Class-ის დაჯავშნა",
      },
    },
  },
  {
    slug: "toyota-camry",
    vehicleName: "Toyota Camry Hybrid AWD",
    image: "/images/fleet/toyota-camry/showcase.jpg",
    galleryHeading: {
      en: "Inside & around the 2026 Camry Hybrid AWD",
      ru: "Салон и внешний вид Toyota Camry Hybrid AWD 2026",
      ka: "2026 წლის Toyota Camry Hybrid AWD-ის სალონი და ექსტერიერი",
    },
    gallery: [
      {
        src: "/images/fleet/toyota-camry/showcase.jpg",
        alt: {
          en: "Black 2026 Toyota Camry SE Hybrid AWD three-quarter exterior view",
          ru: "Чёрный Toyota Camry SE Hybrid AWD 2026 года — внешний вид",
          ka: "შავი 2026 წლის Toyota Camry SE Hybrid AWD ექსტერიერი",
        },
        caption: {
          en: "2026 Black Toyota Camry SE Hybrid AWD — Business Sedan",
          ru: "Toyota Camry SE Hybrid AWD 2026 — бизнес-седан с полным приводом",
          ka: "2026 წლის შავი Toyota Camry SE Hybrid AWD — ბიზნეს-სედანი",
        },
      },
      {
        src: "/images/fleet/toyota-camry/exterior-front.jpg",
        alt: {
          en: "Black 2026 Toyota Camry SE Hybrid AWD front view with LED headlights",
          ru: "Toyota Camry SE Hybrid AWD 2026 — вид спереди",
          ka: "2026 წლის Toyota Camry SE Hybrid AWD წინა ხედი",
        },
        caption: {
          en: "2026 SE front design with LED headlamps",
          ru: "Обновлённый передний дизайн SE со светодиодной оптикой",
          ka: "2026 წლის SE წინა დიზაინი და LED ფარები",
        },
      },
      {
        src: "/images/fleet/toyota-camry/exterior-rear.jpg",
        alt: {
          en: "Black 2026 Toyota Camry SE AWD HEV rear view",
          ru: "Toyota Camry SE AWD HEV 2026 — вид сзади",
          ka: "2026 წლის Toyota Camry SE AWD HEV უკანა ხედი",
        },
        caption: {
          en: "All-wheel drive Hybrid (HEV) for city and mountain weather",
          ru: "Полный привод AWD Hybrid для города и горных дорог",
          ka: "სრული ამძრაობა AWD ჰიბრიდი ქალაქისა და მთის გზებისთვის",
        },
      },
      {
        src: "/images/fleet/toyota-camry/rear-cabin.jpg",
        alt: {
          en: "2026 Toyota Camry light-gray leather rear passenger seats with bottled water",
          ru: "Задний кожаный салон Toyota Camry 2026 с питьевой водой",
          ka: "2026 წლის Toyota Camry-ის უკანა ტყავის სალონი სასმელი წყლით",
        },
        caption: {
          en: "Clean rear leather seating with chilled water and Wi-Fi",
          ru: "Просторный задний салон с питьевой водой и Wi-Fi",
          ka: "კომფორტული უკანა სალონი სასმელი წყლითა და Wi-Fi-ით",
        },
      },
      {
        src: "/images/fleet/toyota-camry/cockpit.jpg",
        alt: {
          en: "2026 Toyota Camry modern front cockpit and infotainment display",
          ru: "Передняя панель и мультимедиа Toyota Camry 2026",
          ka: "2026 წლის Toyota Camry-ის წინა პანელი და ეკრანი",
        },
        caption: {
          en: "2026 digital cockpit and quiet hybrid drivetrain",
          ru: "Цифровая приборная панель 2026 и тихий гибридный ход",
          ka: "2026 წლის ციფრული კოკპიტი და მშვიდი ჰიბრიდული სვლა",
        },
      },
    ],
    passengers: 3,
    luggage: 3,
    airportGel: 100,
    hourlyGel: 70,
    dayGel: 350,
    extraHourGel: 35,
    content: {
      en: {
        metaTitle: "Toyota Camry Hybrid AWD Chauffeur Tbilisi | PrimeCarGeo",
        metaDescription:
          "Private black 2026 Toyota Camry SE Hybrid AWD with chauffeur in Tbilisi & Georgia. TBS airport transfer 100 GEL, hourly 70 GEL, full day 350 GEL.",
        imageAlt: "Black 2026 Toyota Camry SE Hybrid AWD exterior",
        eyebrow: "Business Sedan · 2026 AWD Hybrid · Up to 3 Guests",
        title: "Toyota Camry Hybrid AWD with private chauffeur in Tbilisi & Georgia.",
        lede: "Black 2026 Toyota Camry SE Hybrid AWD with a quiet cabin, all-wheel drive traction, and fixed-rate 24/7 dispatch for Tbilisi airport transfers (100 ₾) and full-day charters (350 ₾).",
        specs: [
          { label: "Cabin capacity", value: "Up to 3 passengers · 3 suitcases" },
          { label: "TBS Airport transfer", value: "100 ₾ fixed per vehicle (60-min free wait)" },
          { label: "Hourly / Full day", value: "70 ₾/h (3h min) · 350 ₾/day (up to 9h)" },
        ],
        sections: [
          {
            heading: "Fixed-rate TBS airport transfers and daily city travel",
            body: "At 100 ₾ fixed per vehicle from Tbilisi International Airport (TBS) to any Tbilisi address, the 2026 Toyota Camry Hybrid AWD includes live flight tracking, arrivals-hall meet-and-greet, 60 minutes of complimentary post-landing waiting, chilled water, and Wi-Fi.",
          },
          {
            heading: "All-wheel drive hybrid efficiency for Georgia day trips",
            body: "The 2026 AWD Hybrid (HEV) drivetrain pairs quiet electric-assisted city driving with confident traction on wet or hilly roads to Mtskheta, Kakheti, Borjomi, or Kazbegi — booked at 350 ₾ for up to 9 hours (+35 ₾/h overtime).",
          },
        ],
        idealForHeading: "Common bookings for the Toyota Camry Hybrid AWD",
        idealFor: [
          "Tbilisi International Airport (TBS) fixed-rate pickups (100 ₾)",
          "Daily business meetings and hotel transfers across Tbilisi (70 ₾/h, 3h min)",
          "Full-day private excursions to Kakheti, Mtskheta, or Borjomi (350 ₾)",
          "Solo travelers and couples with up to 3 standard suitcases",
        ],
        faqs: [
          {
            q: "What is included in the 100 ₾ TBS airport transfer?",
            a: "The 100 ₾ fixed per-vehicle fare covers airport parking, live flight tracking, 60 minutes of free waiting after landing, meet-and-greet with a name sign, luggage assistance, and drop-off at any Tbilisi address.",
          },
          {
            q: "How many passengers and bags fit in the 2026 Toyota Camry?",
            a: "Up to 3 passengers with 3 standard suitcases fit comfortably. For 4–7 guests or ski equipment, choose our Mercedes-Benz V-Class.",
          },
          {
            q: "Is the 350 ₾ full-day rate valid for out-of-town trips?",
            a: "Yes. The 350 ₾ rate covers up to 9 hours of private chauffeur service for Tbilisi or regional day trips, with overtime billed at +35 ₾/h.",
          },
        ],
        ctaLabel: "Reserve Toyota Camry",
      },
      ru: {
        metaTitle: "Аренда Toyota Camry 2026 с водителем Тбилиси | PrimeCarGeo",
        metaDescription:
          "Чёрный Toyota Camry SE Hybrid AWD 2026 с личным водителем в Тбилиси и Грузии. Трансфер аэропорт TBS 100 GEL, почасово 70 GEL, полный день 350 GEL.",
        imageAlt: "Чёрный седан Toyota Camry SE Hybrid AWD 2026 года",
        eyebrow: "Бизнес-седан · 2026 AWD Hybrid · До 3 гостей",
        title: "Toyota Camry Hybrid AWD с личным водителем в Тбилиси и Грузии.",
        lede: "Чёрный Toyota Camry SE Hybrid AWD 2026 года с тихим гибридным салоном, полным приводом и фиксированными тарифами 24/7: аэропорт TBS — 100 ₾, полный день — 350 ₾.",
        specs: [
          { label: "Вместимость", value: "До 3 пассажиров · 3 чемодана" },
          { label: "Аэропорт TBS", value: "100 ₾ за авто (60 мин бесплатного ожидания)" },
          { label: "Почасово / Полный день", value: "70 ₾/ч (от 3 ч) · 350 ₾/день (до 9 ч)" },
        ],
        sections: [
          {
            heading: "Фиксированный трансфер из аэропорта TBS и поездки по городу",
            body: "Фиксированный тариф 100 ₾ за автомобиль из аэропорта Тбилиси (TBS) до любого адреса включает отслеживание рейса, встречу с табличкой в зале прилёта, 60 минут бесплатного ожидания, воду и Wi-Fi.",
          },
          {
            heading: "Полный привод AWD Hybrid для однодневных маршрутов",
            body: "Гибридная установка с полным приводом AWD 2026 года обеспечивает тихий ход в городе и уверенное сцепление на маршрутах в Мцхету, Кахетию, Боржоми и горы — 350 ₾ за полный день до 9 часов (+35 ₾/ч сверхурочно).",
          },
        ],
        idealForHeading: "Для каких поездок выбирают Toyota Camry Hybrid AWD",
        idealFor: [
          "Фиксированный трансфер из аэропорта Тбилиси (TBS) — 100 ₾",
          "Деловые встречи и поездки по Тбилиси — 70 ₾/ч (от 3 часов)",
          "Однодневные выезды в Кахетию, Мцхету и Боржоми — 350 ₾/день",
          "Поездки для 1–3 гостей с 3 стандартными чемоданами",
        ],
        faqs: [
          {
            q: "Что входит в тариф 100 ₾ из аэропорта TBS?",
            a: "Парковка у терминала, отслеживание рейса, 60 минут бесплатного ожидания после посадки, встреча с именной табличкой, помощь с багажом и доставка по любому адресу в Тбилиси.",
          },
          {
            q: "Сколько пассажиров и чемоданов помещается в Toyota Camry?",
            a: "Комфортно размещаются до 3 пассажиров и 3 стандартных чемодана. Для 4–7 гостей рекомендуем Mercedes-Benz V-Class.",
          },
          {
            q: "Действует ли тариф 350 ₾ на поездки за пределы Тбилиси?",
            a: "Да, 350 ₾ покрывают до 9 часов работы водителя по Тбилиси и однодневным региональным маршрутам, дополнительный час — +35 ₾/ч.",
          },
        ],
        ctaLabel: "Заказать Toyota Camry",
      },
      ka: {
        metaTitle: "Toyota Camry 2026 მძღოლით თბილისში | PrimeCarGeo",
        metaDescription:
          "შავი 2026 წლის Toyota Camry SE Hybrid AWD პერსონალური მძღოლით თბილისსა და საქართველოში. TBS აეროპორტის ტრანსფერი 100 ₾, საათობრივი 70 ₾, სრული დღე 350 ₾.",
        imageAlt: "შავი 2026 წლის Toyota Camry SE Hybrid AWD სედანი",
        eyebrow: "ბიზნეს-სედანი · 2026 AWD ჰიბრიდი · 3 სტუმრამდე",
        title: "Toyota Camry Hybrid AWD პერსონალური მძღოლით თბილისსა და საქართველოში.",
        lede: "2026 წლის შავი Toyota Camry SE Hybrid AWD მშვიდი ჰიბრიდული სალონით, სრული ამძრაობითა და 24/7 ფიქსირებული ტარიფებით: TBS აეროპორტი — 100 ₾, სრული დღე — 350 ₾.",
        specs: [
          { label: "ტევადობა", value: "3 მგზავრამდე · 3 ჩემოდანი" },
          { label: "TBS აეროპორტი", value: "100 ₾ ფიქსირებული (60 წთ უფასო ლოდინი)" },
          { label: "საათობრივი / სრული დღე", value: "70 ₾/სთ (მინ. 3 სთ) · 350 ₾/დღე (9 სთ)" },
        ],
        sections: [
          {
            heading: "ფიქსირებული TBS აეროპორტის ტრანსფერი და ქალაქის მგზავრობა",
            body: "100 ₾ ფიქსირებული ტარიფი თბილისის აეროპორტიდან (TBS) ქალაქის ნებისმიერ მისამართზე მოიცავს რეისის მონიტორინგს, დარბაზში სახელობითი აბრით დახვედრას, 60-წუთიან უფასო ლოდინს, წყალსა და Wi-Fi-ს.",
          },
          {
            heading: "სრული ამძრაობა AWD ჰიბრიდი რეგიონული ტურებისთვის",
            body: "2026 წლის AWD ჰიბრიდული სისტემა უზრუნველყოფს მშვიდ გადაადგილებას თბილისში და საიმედო მართვას მცხეთის, კახეთის, ბორჯომისა და მთის მარშრუტებზე — 350 ₾ სრული დღე (9 საათამდე), დამატებითი საათი +35 ₾.",
          },
        ],
        idealForHeading: "რისთვის ირჩევენ Toyota Camry Hybrid AWD-ს",
        idealFor: [
          "TBS აეროპორტის ფიქსირებული ტრანსფერები — 100 ₾",
          "საქმიანი შეხვედრები და გადაადგილება თბილისში — 70 ₾/სთ (მინ. 3 სთ)",
          "ერთდღიანი ტურები კახეთში, მცხეთასა და ბორჯომში — 350 ₾/დღე",
          "1–3 სტუმარი 3 სტანდარტულ ჩემოდანთან ერთად",
        ],
        faqs: [
          {
            q: "რა შედის 100 ₾ TBS აეროპორტის ტრანსფერში?",
            a: "აეროპორტის პარკინგი, რეისის მონიტორინგი, 60-წუთიანი უფასო ლოდინი დაშვების შემდეგ, სახელობითი აბრით დახვედრა, ბარგში დახმარება და მიყვანა თბილისის ნებისმიერ მისამართზე.",
          },
          {
            q: "რამდენი მგზავრი და ჩემოდანი ეტევა Toyota Camry-ში?",
            a: "კომფორტულად თავსდება 3 მგზავრი და 3 სტანდარტული ჩემოდანი. 4–7 სტუმრისთვის გირჩევთ Mercedes-Benz V-Class-ს.",
          },
          {
            q: "მოქმედებს თუ არა 350 ₾ ტარიფი ქალაქგარეთ ტურებზე?",
            a: "დიახ, 350 ₾ მოიცავს 9 საათამდე მომსახურებას თბილისში ან რეგიონულ ტურებზე, 9 საათის შემდეგ კი +35 ₾/სთ.",
          },
        ],
        ctaLabel: "Toyota Camry-ის დაჯავშნა",
      },
    },
  },
];

export function getFleetPage(slug: string): FleetPageSpec | undefined {
  return FLEET_PAGES.find((f) => f.slug === slug);
}
