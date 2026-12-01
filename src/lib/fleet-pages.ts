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

export interface FleetPageSpec {
  slug: string;
  vehicleName: string;
  image: string;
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
    image: "/images/fleet-maybach.jpg",
    passengers: 3,
    luggage: 3,
    airportGel: 750,
    hourlyGel: 300,
    dayGel: 2500,
    extraHourGel: 250,
    content: {
      en: {
        metaTitle: "Mercedes-Maybach S-Class Chauffeur Tbilisi | PrimeCarGeo",
        metaDescription:
          "Hire a black Mercedes-Maybach S-Class with private chauffeur in Tbilisi & Georgia. TBS airport transfer 750 GEL, hourly & full-day VIP charter.",
        imageAlt: "Obsidian black 2026 Mercedes-Maybach S-Class parked in Tbilisi for private VIP chauffeur service",
        eyebrow: "Flagship First-Class Sedan · 2026",
        title: "Mercedes-Maybach S-Class with private chauffeur in Tbilisi & Georgia.",
        lede: "Our flagship extended-wheelbase Mercedes-Maybach S-Class combines reclining executive rear lounge seating, acoustic isolation, and discreet 24/7 diplomatic-grade chauffeur service across Tbilisi, Kakheti, and Georgia.",
        specs: [
          { label: "Cabin capacity", value: "Up to 3 passengers · 3 standard suitcases" },
          { label: "TBS Airport transfer", value: "750 ₾ fixed per vehicle (60-min free wait)" },
          { label: "Hourly / Full day", value: "300 ₾/h (3h min) · 2,500 ₾/day (up to 9h)" },
        ],
        sections: [
          {
            heading: "Extended rear executive suite & acoustic serenity",
            body: "Built on an extended wheelbase beyond the standard S-Class, the Mercedes-Maybach S-Class turns the rear cabin into a private first-class lounge. Reclining executive seats with power calf rests, multi-zone climate control, active road-noise cancellation, and Burmester surround audio make cross-town transfers or two-hour Kakheti vineyard drives effortless.",
          },
          {
            heading: "Diplomatic arrivals, five-star hotels & Kakheti vineyard charters",
            body: "Preferred by visiting CEOs, heads of delegation, embassy guests, and milestone celebration travelers arriving at Tbilisi International Airport (TBS). Your chauffeur handles terminal meet-and-greet, luggage, and direct arrival at Paragraph Freedom Square, Biltmore, Stamba, or Tsinandali Estate.",
          },
        ],
        idealForHeading: "Ideal Missions for the Maybach S-Class",
        idealFor: [
          "VIP Tbilisi International Airport (TBS) meet-and-greet transfers (750 ₾)",
          "Executive boardroom roadshows & diplomatic protocol in Tbilisi (300 ₾/h)",
          "Private luxury Kakheti wine estate & Borjomi resort charters (2,500 ₾/day)",
          "Weddings, gala arrivals, and confidential high-profile guest hosting",
        ],
        faqs: [
          {
            q: "How many passengers and suitcases fit comfortably in the Maybach S-Class?",
            a: "Up to 3 passengers with 3 standard suitcases. For 4–7 guests or oversized luggage, we recommend pairing or booking our black Mercedes-Benz V-Class.",
          },
          {
            q: "What is the minimum hourly booking for the Mercedes-Maybach S-Class?",
            a: "Hourly chauffeur disposal requires a 3-hour minimum (900 ₾), while Full Day charter covers up to 9 hours for 2,500 ₾.",
          },
          {
            q: "Are fuel and chauffeur waiting time included in the Maybach rate?",
            a: "Yes. Fuel, uniformed multilingual chauffeur, bottled water, Wi-Fi, and 60 minutes of airport waiting time at TBS are all included.",
          },
        ],
        ctaLabel: "Reserve Maybach S-Class",
      },
      ru: {
        metaTitle: "Аренда Mercedes-Maybach S-Class Тбилиси | PrimeCarGeo",
        metaDescription:
          "Заказ чёрного Mercedes-Maybach S-Class с водителем в Тбилиси и Грузии. Трансфер аэропорт TBS 750 GEL, почасовая и суточная аренда с шофёром.",
        imageAlt: "Чёрный флагманский седан Mercedes-Maybach S-Class 2026 года в Тбилиси",
        eyebrow: "Флагман первого класса · 2026",
        title: "Mercedes-Maybach S-Class с личным водителем в Тбилиси и Грузии.",
        lede: "Удлинённый флагманский седан с задними креслами-оттоманками, эталонной шумоизоляцией и конфиденциальным обслуживанием 24/7 для деловых визитов, дипломатов и особых поводов.",
        specs: [
          { label: "Вместимость", value: "До 3 пассажиров · 3 стандартных чемодана" },
          { label: "Аэропорт TBS", value: "750 ₾ за авто (60 мин бесплатного ожидания)" },
          { label: "Почасово / Полный день", value: "300 ₾/ч (от 3 ч) · 2 500 ₾/день (до 9 ч)" },
        ],
        sections: [
          {
            heading: "Салон первого класса и абсолютная тишина в движении",
            body: "Благодаря увеличенной колёсной базе задняя часть Mercedes-Maybach S-Class предлагает пространство для полноценного отдыха или работы: откидные кресла с поддержкой ног, многозонный климат-контроль и система активного шумоподавления.",
          },
          {
            heading: "Дипломатические визиты, отели 5* и винные маршруты в Кахетию",
            body: "Автомобиль выбирают первые лица компаний, официальные делегации и гости отелей Paragraph Freedom Square, Biltmore, Stamba и Tsinandali Estate.",
          },
        ],
        idealForHeading: "Для каких задач выбирают Maybach S-Class",
        idealFor: [
          "VIP-встреча и трансфер из аэропорта Тбилиси (TBS) — 750 ₾",
          "Деловые переговоры и дипломатический протокол — 300 ₾/ч",
          "Индивидуальные поездки в Кахетию и Боржоми — 2 500 ₾/день",
          "Свадебные кортежи, гала-приёмы и частные мероприятия",
        ],
        faqs: [
          {
            q: "Сколько гостей и чемоданов помещается в Maybach S-Class?",
            a: "До 3 пассажиров и 3 стандартных чемоданов. Для компаний от 4 до 7 гостей предлагаем чёрный V-Class.",
          },
          {
            q: "Каков минимальный заказ по часам?",
            a: "Минимум 3 часа (900 ₾) или формат «Полный день» до 9 часов за 2 500 ₾.",
          },
          {
            q: "Включены ли топливо и ожидание в аэропорту?",
            a: "Да, топливо, работа водителя, вода, Wi-Fi и 60 минут ожидания в TBS уже в тарифе.",
          },
        ],
        ctaLabel: "Заказать Maybach S-Class",
      },
      ka: {
        metaTitle: "Mercedes-Maybach S-Class მძღოლით თბილისი | PrimeCarGeo",
        metaDescription:
          "დაიქირავეთ შავი Mercedes-Maybach S-Class პერსონალური მძღოლით თბილისსა და საქართველოში. TBS აეროპორტის ტრანსფერი 750 ₾, საათობრივი და დღიური სერვისი.",
        imageAlt: "შავი 2026 Mercedes-Maybach S-Class თბილისში VIP მძღოლის სერვისისთვის",
        eyebrow: "პირველი კლასის ფლაგმანი · 2026",
        title: "Mercedes-Maybach S-Class პერსონალური მძღოლით თბილისსა და საქართველოში.",
        lede: "გაფართოებული უკანა ლაუნჯ-სალონი, სრული აკუსტიკური იზოლაცია და 24/7 კონფიდენციალური VIP მომსახურება თბილისსა და მთელ საქართველოში.",
        specs: [
          { label: "ტევადობა", value: "3 მგზავრამდე · 3 სტანდარტული ჩემოდანი" },
          { label: "TBS აეროპორტი", value: "750 ₾ ფიქსირებული (60 წთ უფასო ლოდინი)" },
          { label: "საათობრივი / სრული დღე", value: "300 ₾/სთ (მინ. 3 სთ) · 2,500 ₾/დღე (9 სთ)" },
        ],
        sections: [
          {
            heading: "პირველი კლასის უკანა სალონი",
            body: "Mercedes-Maybach S-Class გთავაზობთ გაშლად სავარძლებს ფეხის საყრდენით, მრავალზონიან კლიმატკონტროლსა და სრულ სიმშვიდეს როგორც ქალაქში, ისე რეგიონულ მგზავრობებზე.",
          },
          {
            heading: "დიპლომატიური ვიზიტები და კახეთის მარშრუტები",
            body: "იდეალური არჩევანია ხელმძღვანელებისთვის, საელჩოების სტუმრებისთვის და წინანდლის ან ბორჯომის VIP ვიზიტებისთვის.",
          },
        ],
        idealForHeading: "რისთვის ირჩევენ Maybach S-Class-ს",
        idealFor: [
          "VIP დახვედრა TBS აეროპორტში — 750 ₾",
          "საქმიანი შეხვედრები და დიპლომატიური პროტოკოლი — 300 ₾/სთ",
          "კერძო ტურები კახეთსა და ბორჯომში — 2,500 ₾/დღე",
          "განსაკუთრებული ღონისძიებები და კონფიდენციალური ვიზიტები",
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
            a: "დიახ, საწვავი, მძღოლი, წყალი, Wi-Fi და 60-წუთიანი ლოდინი TBS-ში შედის ფასში.",
          },
        ],
        ctaLabel: "Maybach S-Class-ის დაჯავშნა",
      },
    },
  },
  {
    slug: "mercedes-maybach-eqs-680-suv",
    vehicleName: "Mercedes-Maybach EQS 680 SUV",
    image: "/images/fleet-maybach-eqs.jpg",
    passengers: 3,
    luggage: 3,
    airportGel: 750,
    hourlyGel: 300,
    dayGel: 2500,
    extraHourGel: 250,
    content: {
      en: {
        metaTitle: "Maybach EQS 680 SUV Chauffeur Georgia | PrimeCarGeo",
        metaDescription:
          "All-electric black Mercedes-Maybach EQS 680 SUV with private chauffeur in Tbilisi & Georgia. Zero-emission silence, TBS transfer 750 GEL 24/7.",
        imageAlt: "All-electric black 2026 Mercedes-Maybach EQS 680 SUV executive vehicle ready in Tbilisi",
        eyebrow: "All-Electric Flagship SUV · 2026",
        title: "Mercedes-Maybach EQS 680 SUV with private chauffeur in Tbilisi & Georgia.",
        lede: "Zero-emission electric silence meets Maybach craftsmanship and elevated SUV ride comfort — ideal for Tbilisi executive travel, TBS airport arrivals, and eco-conscious diplomatic delegations.",
        specs: [
          { label: "Cabin capacity", value: "Up to 3 passengers · 3 standard suitcases" },
          { label: "TBS Airport transfer", value: "750 ₾ fixed per vehicle (60-min free wait)" },
          { label: "Hourly / Full day", value: "300 ₾/h (3h min) · 2,500 ₾/day (up to 9h)" },
        ],
        sections: [
          {
            heading: "Zero-vibration electric propulsion & commanding SUV vantage",
            body: "Without engine idle or transmission shifts, the all-electric Mercedes-Maybach EQS 680 SUV delivers unmatched low-speed smoothness in Tbilisi traffic and elevated entry height preferred by guests who favor an SUV posture over a low sedan.",
          },
          {
            heading: "ESG corporate mandates & seamless Tbilisi charging logistics",
            body: "International organizations, embassies, and ESG-committed corporations increasingly specify zero-emission executive transport. Our dispatch manages full battery pre-conditioning and charging between assignments so your chauffeur arrives at 100% readiness.",
          },
        ],
        idealForHeading: "Ideal Missions for the Maybach EQS 680 SUV",
        idealFor: [
          "Zero-emission TBS Airport (TBS) VIP transfers (750 ₾)",
          "Executive & diplomatic city itineraries with elevated SUV entry (300 ₾/h)",
          "ESG-compliant corporate summits & international delegation hosting",
          "Quiet Tbilisi–Mtskheta–Kakheti full-day luxury charters (2,500 ₾/day)",
        ],
        faqs: [
          {
            q: "Does the electric range cover regional day trips from Tbilisi?",
            a: "Yes. Tbilisi city charters, TBS airport transfers, Mtskheta, and Kakheti loops run comfortably on a single full charge managed overnight by our depot.",
          },
          {
            q: "How does the EQS 680 SUV tariff compare to the Maybach S-Class?",
            a: "Both Maybach flagships share the exact same transparent rates: 750 ₾ TBS Airport, 300 ₾/h hourly (3h min), and 2,500 ₾ Full Day.",
          },
          {
            q: "What amenities are inside the rear cabin?",
            a: "Executive leather lounge seating, multi-zone climate filtration, USB-C fast charging, onboard Wi-Fi, and complimentary chilled water.",
          },
        ],
        ctaLabel: "Reserve Maybach EQS 680 SUV",
      },
      ru: {
        metaTitle: "Mercedes-Maybach EQS 680 SUV с водителем | PrimeCarGeo",
        metaDescription:
          "Полностью электрический чёрный Mercedes-Maybach EQS 680 SUV с водителем в Тбилиси и Грузии. Бесшумный VIP-салон, трансфер из аэропорта TBS 750 ₾.",
        imageAlt: "Электрический внедорожник Mercedes-Maybach EQS 680 SUV 2026 года в чёрном цвете в Тбилиси",
        eyebrow: "Электрический флагман SUV · 2026",
        title: "Mercedes-Maybach EQS 680 SUV с водителем в Тбилиси и Грузии.",
        lede: "Абсолютная тишина электропривода, высокая посадка внедорожника и отделка Maybach — выбор для деловых поездок, встреч в аэропорту TBS и экологичного корпоративного стандарта.",
        specs: [
          { label: "Вместимость", value: "До 3 пассажиров · 3 стандартных чемодана" },
          { label: "Аэропорт TBS", value: "750 ₾ за авто (60 мин ожидания)" },
          { label: "Почасово / Полный день", value: "300 ₾/ч (от 3 ч) · 2 500 ₾/день (до 9 ч)" },
        ],
        sections: [
          {
            heading: "Бесшумность электротяги и комфорт высокой посадки",
            body: "Отсутствие вибраций двигателя и переключений передач делает движение по центру Тбилиси предельно плавным, а кузов SUV обеспечивает удобную посадку и отличный обзор.",
          },
          {
            heading: "Соответствие ESG-стандартам и полная готовность к выезду",
            body: "Зарядка и подготовка климата в салоне полностью контролируются нашей базой перед каждой подачей.",
          },
        ],
        idealForHeading: "Для каких поездок выбирают Maybach EQS 680 SUV",
        idealFor: [
          "Бесшумные VIP-трансферы из аэропорта Тбилиси TBS — 750 ₾",
          "Деловые поездки по Тбилиси с высокой посадкой SUV — 300 ₾/ч",
          "Международные форумы и компании с ESG-стандартами",
          "Дневные выезды в Мцхету и Кахетию — 2 500 ₾/день",
        ],
        faqs: [
          {
            q: "Хватает ли запаса хода для выездов за город?",
            a: "Да, поездки по Тбилиси, в аэропорт TBS, Мцхету и Кахетию легко выполняются на одном заряде.",
          },
          {
            q: "Отличается ли цена от Maybach S-Class?",
            a: "Нет, оба флагмана Maybach предлагаются по единым тарифам: 750 ₾ TBS, 300 ₾/ч и 2 500 ₾ полный день.",
          },
          {
            q: "Что предусмотрено в салоне?",
            a: "Кожаные кресла уровня Maybach, климат-контроль, Wi-Fi, вода и разъёмы USB-C.",
          },
        ],
        ctaLabel: "Заказать Maybach EQS 680 SUV",
      },
      ka: {
        metaTitle: "Maybach EQS 680 SUV მძღოლით საქართველოში | PrimeCarGeo",
        metaDescription:
          "სრულად ელექტრო შავი Mercedes-Maybach EQS 680 SUV პერსონალური მძღოლით თბილისსა და საქართველოში. უხმო VIP სალონი, TBS აეროპორტის ტრანსფერი 750 ₾.",
        imageAlt: "შავი 2026 Mercedes-Maybach EQS 680 SUV ელექტრო ფლაგმანი თბილისში",
        eyebrow: "ელექტრო ფლაგმანი SUV · 2026",
        title: "Mercedes-Maybach EQS 680 SUV მძღოლით თბილისსა და საქართველოში.",
        lede: "სრულიად უხმო ელექტრო სვლა, მაღალი SUV კომფორტი და Maybach-ის ფუფუნება თბილისის ბიზნეს შეხვედრებისთვის და TBS აეროპორტის VIP ტრანსფერებისთვის.",
        specs: [
          { label: "ტევადობა", value: "3 მგზავრამდე · 3 სტანდარტული ჩემოდანი" },
          { label: "TBS აეროპორტი", value: "750 ₾ ფიქსირებული (60 წთ ლოდინი)" },
          { label: "საათობრივი / სრული დღე", value: "300 ₾/სთ (მინ. 3 სთ) · 2,500 ₾/დღე (9 სთ)" },
        ],
        sections: [
          {
            heading: "უხმო ელექტრო სვლა და მაღალი ხილვადობა",
            body: "ძრავის ვიბრაციის გარეშე გადაადგილება თბილისის ქუჩებში სრულ სიმშვიდეს ქმნის, ხოლო SUV-ის ფორმატი კომფორტულ ჩასხდომას უზრუნველყოფს.",
          },
          {
            heading: "ეკოლოგიური ბიზნეს სტანდარტი",
            body: "ჩვენი გუნდი წინასწარ უზრუნველყოფს ბატარეის სრულ დამუხტვასა და სალონის კლიმატიზაციას ყოველი მგზავრობის წინ.",
          },
        ],
        idealForHeading: "Maybach EQS 680 SUV-ის უპირატესობები",
        idealFor: [
          "უხმო VIP ტრანსფერები TBS აეროპორტიდან — 750 ₾",
          "საქმიანი შეხვედრები თბილისში მაღალი SUV კომფორტით — 300 ₾/სთ",
          "საერთაშორისო დელეგაციები და ESG ორგანიზაციები",
          "დღიური ტურები მცხეთასა და კახეთში — 2,500 ₾/დღე",
        ],
        faqs: [
          {
            q: "ჰყოფნის თუ არა სვლის მარაგი ქალაქგარეთ ტურებს?",
            a: "დიახ, თბილისი, TBS აეროპორტი, მცხეთა და კახეთის მარშრუტები ერთ დამუხტვაზე სრულდება.",
          },
          {
            q: "განსხვავდება თუ არა ფასი Maybach S-Class-ისგან?",
            a: "არა, ორივე Maybach ერთიანი ტარიფით მუშაობს: 750 ₾ TBS, 300 ₾/სთ, 2,500 ₾ სრული დღე.",
          },
          {
            q: "რა სერვისებია სალონში?",
            a: "ლაუნჯ-სავარძლები, კლიმატკონტროლი, Wi-Fi, წყალი და USB-C დამტენები.",
          },
        ],
        ctaLabel: "Maybach EQS 680 SUV-ის დაჯავშნა",
      },
    },
  },
  {
    slug: "mercedes-s-class",
    vehicleName: "Mercedes-Benz S-Class",
    image: "/images/fleet-sclass.jpg",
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
        imageAlt: "Obsidian black 2026 Mercedes-Benz S-Class executive sedan for Tbilisi chauffeur service",
        eyebrow: "Executive Sedan · 2026",
        title: "Mercedes-Benz S-Class with private chauffeur in Tbilisi & Georgia.",
        lede: "The global benchmark for executive ground mobility — obsidian black 2026 Mercedes-Benz S-Class with composed air suspension, rear privacy, and 24/7 fixed-rate dispatch across Tbilisi and Georgia.",
        specs: [
          { label: "Cabin capacity", value: "Up to 3 passengers · 3 standard suitcases" },
          { label: "TBS Airport transfer", value: "500 ₾ fixed per vehicle (60-min free wait)" },
          { label: "Hourly / Full day", value: "200 ₾/h (3h min) · 1,500 ₾/day (up to 9h)" },
        ],
        sections: [
          {
            heading: "Boardroom-ready silence for Tbilisi business & diplomatic travel",
            body: "With air suspension tuned for Tbilisi's varied avenues and cobblestone Old Town approaches, the 2026 Mercedes-Benz S-Class lets executives take calls, review briefings, or rest in complete discretion between meetings along Rustaveli Avenue, Vake, and Sololaki.",
          },
          {
            heading: "Fixed-rate TBS airport arrivals & intercity executive transfers",
            body: "Book the S-Class for a flat 500 ₾ Tbilisi Airport (TBS) pickup—including live flight tracking and 60 minutes complimentary waiting—or reserve it for full-day 9-hour regional charters to Kakheti, Borjomi, or Kazbegi at 1,500 ₾.",
          },
        ],
        idealForHeading: "Ideal Missions for the Mercedes-Benz S-Class",
        idealFor: [
          "Executive & diplomatic TBS Airport (TBS) transfers (500 ₾)",
          "Full-day corporate roadshows & embassy schedules (200 ₾/h or 1,500 ₾/day)",
          "Couples & solo travelers seeking sedan elegance in Kakheti or Borjomi",
          "Discreet hotel-to-dinner and private event transfers across Tbilisi",
        ],
        faqs: [
          {
            q: "What is the price of a Mercedes-Benz S-Class from Tbilisi Airport (TBS) to city center?",
            a: "500 ₾ fixed per car to any Tbilisi hotel or address, with zero night or delay surcharges.",
          },
          {
            q: "How does the S-Class differ from the Maybach S-Class?",
            a: "The S-Class is our core executive sedan (500 ₾ TBS / 1,500 ₾ day), while the Maybach S-Class offers an extended rear lounge wheelbase and upgraded first-class amenities (750 ₾ TBS / 2,500 ₾ day).",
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
        imageAlt: "Чёрный представительский седан Mercedes-Benz S-Class 2026 года в Тбилиси",
        eyebrow: "Представительский седан · 2026",
        title: "Mercedes-Benz S-Class с водителем в Тбилиси и по всей Грузии.",
        lede: "Мировой стандарт делового автомобиля: чёрный Mercedes-Benz S-Class 2026 года с пневмоподвеской, тихим задним салоном и фиксированными тарифами 24/7.",
        specs: [
          { label: "Вместимость", value: "До 3 пассажиров · 3 стандартных чемодана" },
          { label: "Аэропорт TBS", value: "500 ₾ за авто (60 мин бесплатного ожидания)" },
          { label: "Почасово / Полный день", value: "200 ₾/ч (от 3 ч) · 1 500 ₾/день (до 9 ч)" },
        ],
        sections: [
          {
            heading: "Мобильный кабинет для деловых поездок по Тбилиси",
            body: "Пневмоподвеска, тонированная приватность и тишина салона позволяют спокойно проводить созвоны и работать между встречами на проспекте Руставели, в Ваке и Старом городе.",
          },
          {
            heading: "Фиксированные трансферы из аэропорта и выезды в регионы",
            body: "Трансфер из аэропорта Тбилиси (TBS) стоит ровно 500 ₾ в любой район. Полный день до 9 часов в Кахетию, Боржоми или Казбеги — 1 500 ₾.",
          },
        ],
        idealForHeading: "Когда выбирают Mercedes-Benz S-Class",
        idealFor: [
          "Деловые и дипломатические трансферы аэропорт TBS — 500 ₾",
          "Почасовая работа на встречах и конференциях — 200 ₾/ч",
          "Комфортные поездки вдвоём в Кахетию и Боржоми — 1 500 ₾/день",
          "Деликатные вечерние подачи к ресторанам и приёмам",
        ],
        faqs: [
          {
            q: "Сколько стоит S-Class из аэропорта Тбилиси (TBS) в центр?",
            a: "Фиксированно 500 ₾ за весь автомобиль в любой отель Тбилиси без ночных доплат.",
          },
          {
            q: "В чём разница между S-Class и Maybach S-Class?",
            a: "Обычный S-Class — классический представительский седан (500 ₾ TBS / 1 500 ₾ день), а Maybach имеет удлинённый задний салон первого класса (750 ₾ TBS / 2 500 ₾ день).",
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
        imageAlt: "შავი 2026 Mercedes-Benz S-Class სედანი თბილისში ბიზნეს მგზავრობისთვის",
        eyebrow: "ბიზნეს-კლასის სედანი · 2026",
        title: "Mercedes-Benz S-Class პერსონალური მძღოლით თბილისსა და საქართველოში.",
        lede: "ბიზნეს-გადაადგილების საერთაშორისო სტანდარტი — შავი 2026 წლის Mercedes-Benz S-Class პნევმოდაკიდებით, აკუსტიკური სიმშვიდით და 24/7 ფიქსირებული ტარიფებით.",
        specs: [
          { label: "ტევადობა", value: "3 მგზავრამდე · 3 სტანდარტული ჩემოდანი" },
          { label: "TBS აეროპორტი", value: "500 ₾ ფიქსირებული (60 წთ ლოდინი)" },
          { label: "საათობრივი / სრული დღე", value: "200 ₾/სთ (მინ. 3 სთ) · 1,500 ₾/დღე (9 სთ)" },
        ],
        sections: [
          {
            heading: "საქმიანი სიმშვიდე თბილისის შეხვედრებს შორის",
            body: "2026 წლის S-Class შექმნილია კომფორტული მოლაპარაკებებისა და მშვიდი გადაადგილებისთვის რუსთაველზე, ვაკეში და სოლოლაკში.",
          },
          {
            heading: "აეროპორტის და რეგიონული ტრანსფერები",
            body: "TBS აეროპორტიდან თბილისის ნებისმიერ მისამართზე ფასი შეადგენს 500 ₾-ს, ხოლო სრული დღე რეგიონებში — 1,500 ₾-ს.",
          },
        ],
        idealForHeading: "რისთვის ირჩევენ Mercedes-Benz S-Class-ს",
        idealFor: [
          "ბიზნეს და დიპლომატიური TBS ტრანსფერები — 500 ₾",
          "საათობრივი მომსახურება შეხვედრებისთვის — 200 ₾/სთ",
          "კახეთისა და ბორჯომის კერძო ტურები — 1,500 ₾/დღე",
          "ოფიციალური მიღებები და სასტუმროს ტრანსფერები",
        ],
        faqs: [
          {
            q: "რა ღირს S-Class TBS აეროპორტიდან ცენტრამდე?",
            a: "ფიქსირებული 500 ₾ მთელ ავტომობილზე ღამის დანამატის გარეშე.",
          },
          {
            q: "რით განსხვავდება S-Class Maybach S-Class-ისგან?",
            a: "S-Class არის ბიზნეს-სედანი (500 ₾ TBS), ხოლო Maybach გთავაზობთ გაფართოებულ ლაუნჯ-სალონს (750 ₾ TBS).",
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
    image: "/images/fleet-vclass-2026.jpg",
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
          "Private black 7-seat Mercedes-Benz V-Class (2025 & 2026) with chauffeur in Tbilisi & Georgia. TBS transfer 350 GEL, Kazbegi & Kakheti tours.",
        imageAlt: "Black 2026 facelift Mercedes-Benz V-Class 7-seat luxury van for Tbilisi airport and mountain transfers",
        eyebrow: "2026 Facelift & 2025 Classic · Up to 7 Guests",
        title: "Mercedes-Benz V-Class (2025 & 2026) with chauffeur in Tbilisi & Georgia.",
        lede: "Two matching obsidian black 7-seat long-wheelbase V-Class units (2026 facelift and 2025 classic) built for families, ski groups, wine tours, and corporate delegations of up to 14 passengers.",
        specs: [
          { label: "Cabin capacity", value: "Up to 7 passengers · 7 large suitcases" },
          { label: "TBS Airport transfer", value: "350 ₾ fixed per van (60-min free wait)" },
          { label: "Hourly / Full day", value: "200 ₾/h (3h min) · 1,350 ₾/day (up to 9h)" },
        ],
        sections: [
          {
            heading: "Two identical black V-Class units — 2026 facelift & 2025 classic",
            body: "Because we operate both a 2026 facelift V-Class (refreshed MBUX dual-screen cockpit and ambient lighting) and a 2025 V-Class at the exact same tariff (350 ₾ TBS / 1,350 ₾ Full Day), groups get higher dispatch availability—and larger parties of 8 to 14 guests can travel together in a synchronized two-van black Mercedes convoy.",
          },
          {
            heading: "Built for Gudauri ski luggage, Kakheti wine tours & family travel",
            body: "With generous standing headroom, sliding doors on both sides, conference-style seating, ISOFIX child seat mounts, and room for 7 large suitcases or ski bags, the V-Class is Georgia's most versatile luxury chauffeur vehicle—equally at home at TBS Airport, Cross Pass in winter, and Alazani Valley wineries.",
          },
        ],
        idealForHeading: "Ideal Missions for the Mercedes-Benz V-Class",
        idealFor: [
          "Family & group Tbilisi Airport (TBS) transfers up to 7 pax (350 ₾)",
          "Winter ski transfers to Gudauri & Bakuriani with ski equipment",
          "Full-day Kazbegi, Kakheti wine, and Borjomi private group tours (1,350 ₾)",
          "Two-van corporate or wedding convoys for up to 14 passengers",
        ],
        faqs: [
          {
            q: "Can we request the 2026 facelift V-Class specifically?",
            a: "Yes. Both the 2026 facelift and 2025 classic units share the same fixed rates, and you can select your preferred model year directly in our booking form.",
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
          "Чёрный 7-местный Mercedes-Benz V-Class (2025 и 2026) с водителем в Тбилиси и Грузии. Трансфер аэропорт TBS 350 GEL, туры в Казбеги и Кахетию.",
        imageAlt: "Чёрный минивэн Mercedes-Benz V-Class 2026 рестайлинг для поездок по Грузии",
        eyebrow: "Рестайлинг 2026 и Классика 2025 · До 7 мест",
        title: "Mercedes-Benz V-Class (2025 и 2026) с водителем в Тбилиси и Грузии.",
        lede: "Два чёрных длиннобазных минивэна V-Class (рестайлинг 2026 и модель 2025) по единому тарифу — для семей, горнолыжников, винных туров и делегаций до 14 гостей.",
        specs: [
          { label: "Вместимость", value: "До 7 пассажиров · 7 больших чемоданов" },
          { label: "Аэропорт TBS", value: "350 ₾ за авто (60 мин бесплатного ожидания)" },
          { label: "Почасово / Полный день", value: "200 ₾/ч (от 3 ч) · 1 350 ₾/день (до 9 ч)" },
        ],
        sections: [
          {
            heading: "Два чёрных борта — рестайлинг 2026 и классика 2025 по одной цене",
            body: "В парке два собственных чёрных V-Class по идентичным тарифам (350 ₾ аэропорт TBS / 1 350 ₾ полный день). Это повышает шансы наличия машины в пиковые даты и позволяет обслуживать группы до 14 гостей двумя минивэнами.",
          },
          {
            heading: "Идеален для Гудаури, Казбеги, Кахетии и семей с детьми",
            body: "Две сдвижные двери, просторный кожаный салон с креплениями ISOFIX и огромный багажник делают V-Class лучшим выбором для трансферов из аэропорта TBS и горных маршрутов.",
          },
        ],
        idealForHeading: "Для каких поездок выбирают V-Class",
        idealFor: [
          "Трансферы из аэропорта Тбилиси (TBS) для семей и групп — 350 ₾",
          "Зимние горнолыжные поездки в Гудаури и Бакуриани со снаряжением",
          "Однодневные туры в Казбеги, Кахетию и Боржоми — 1 350 ₾/день",
          "Корпоративные и свадебные группы до 14 человек на двух авто",
        ],
        faqs: [
          {
            q: "Можно ли выбрать конкретно рестайлинг 2026 года?",
            a: "Да, при бронировании на сайте вы можете выбрать именно V-Class 2026 или V-Class 2025 по одной цене.",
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
          "7-ადგილიანი შავი Mercedes-Benz V-Class (2025 და 2026) მძღოლით თბილისსა და საქართველოში. TBS ტრანსფერი 350 ₾, ყაზბეგისა და კახეთის ტურები.",
        imageAlt: "შავი 2026 წლის განახლებული Mercedes-Benz V-Class 7-ადგილიანი მინივენი თბილისში",
        eyebrow: "2026 რესტაილინგი და 2025 კლასიკა · 7 ადგილამდე",
        title: "Mercedes-Benz V-Class (2025 & 2026) მძღოლით თბილისსა და საქართველოში.",
        lede: "ორი იდენტური შავი 7-ადგილიანი V-Class ერთეული (2026 რესტაილინგი და 2025 მოდელი) ერთიან ტარიფად — ოჯახებისთვის, სათხილამურო ტურებისა და 14 სტუმრამდე დელეგაციებისთვის.",
        specs: [
          { label: "ტევადობა", value: "7 მგზავრამდე · 7 დიდი ჩემოდანი" },
          { label: "TBS აეროპორტი", value: "350 ₾ ფიქსირებული (60 წთ ლოდინი)" },
          { label: "საათობრივი / სრული დღე", value: "200 ₾/სთ (მინ. 3 სთ) · 1,350 ₾/დღე (9 სთ)" },
        ],
        sections: [
          {
            heading: "ორი შავი V-Class ერთიანი ფასით",
            body: "2026 წლის განახლებული V-Class და 2025 წლის მოდელი ხელმისაწვდომია ერთსა და იმავე ფიქსირებულ ტარიფად (350 ₾ TBS / 1,350 ₾ დღე), რაც უზრუნველყოფს მაღალ ხელმისაწვდომობასა და 14 სტუმრამდე ჯგუფების მომსახურებას.",
          },
          {
            heading: "საუკეთესო არჩევანი გუდაურის, ყაზბეგისა და კახეთისთვის",
            body: "ფართო ტყავის სალონი, ISOFIX სამაგრები და დიდი საბარგული იდეალურია საოჯახო და სათხილამურო მგზავრობებისთვის.",
          },
        ],
        idealForHeading: "რისთვის ირჩევენ V-Class-ს",
        idealFor: [
          "საოჯახო და ჯგუფური TBS აეროპორტის ტრანსფერები — 350 ₾",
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
];

export function getFleetPage(slug: string): FleetPageSpec | undefined {
  return FLEET_PAGES.find((f) => f.slug === slug);
}
