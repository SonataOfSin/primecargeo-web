import type { Locale } from "./i18n";

export interface RouteGuideLocalized {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lede: string;
  facts: Array<{ label: string; value: string }>;
  sections: Array<{ heading: string; body: string }>;
  ctaLabel: string;
}

export interface RouteGuide {
  slug: string;
  image: string;
  content: Record<Locale, RouteGuideLocalized>;
}

export const ROUTE_GUIDES: RouteGuide[] = [
  {
    slug: "tbilisi-airport-transfer",
    image: "/images/dest-tbilisi.jpg",
    content: {
      en: {
        metaTitle: "Tbilisi Airport (TBS) Chauffeur Transfer | Fixed Mercedes-Benz Fares | PrimeCarGeo",
        metaDescription:
          "Fixed-rate private Mercedes-Benz transfers from Tbilisi International Airport (TBS) to any Tbilisi hotel or residence. Flight tracking, 60-min free wait, meet & greet.",
        eyebrow: "Tbilisi International Airport · TBS",
        title: "Fixed-rate Tbilisi Airport transfers in black Mercedes-Benz.",
        lede: "Door-to-door private transfers between TBS and any address in Tbilisi — priced per car, never per seat, and confirmed in writing before your flight departs.",
        facts: [
          { label: "Transfer time", value: "25–35 min to central Tbilisi" },
          { label: "Complimentary wait", value: "60 minutes after actual landing" },
          { label: "Pricing model", value: "Fixed per vehicle · No night surcharge" },
        ],
        sections: [
          {
            heading: "Real-time flight tracking & arrivals meet-and-greet",
            body: "Whether your flight arrives ahead of schedule or lands at 03:00 AM after a delay, your chauffeur tracks your flight number live and waits inside the arrivals hall with a clean personalised name sign.",
          },
          {
            heading: "Transparent fixed fares to every Tbilisi district",
            body: "Old Town, Rustaveli Avenue, Vake, Saburtalo, Sololaki, or any five-star hotel and private residence — every Tbilisi address shares the same fixed tariff: 350 ₾ in V-Class (up to 7 guests), 500 ₾ in S-Class, and 750 ₾ in Maybach S-Class or Maybach EQS 680 SUV.",
          },
          {
            heading: "Direct onwards transfers from TBS",
            body: "Flying straight into Tbilisi for Kazbegi, Gudauri, or Kakheti? Your chauffeur can take you directly from the airport terminal to your mountain lodge or vineyard estate without stopping in the city.",
          },
        ],
        ctaLabel: "Reserve TBS Airport Transfer",
      },
      ru: {
        metaTitle: "Трансфер из аэропорта Тбилиси (TBS) на Mercedes-Benz | Фиксированные тарифы | PrimeCarGeo",
        metaDescription:
          "Частный трансфер на чёрных Mercedes-Benz из аэропорта Тбилиси (TBS) в любой отель. Отслеживание рейса, 60 минут бесплатного ожидания, встреча с табличкой.",
        eyebrow: "Международный аэропорт Тбилиси · TBS",
        title: "Фиксированные трансферы из аэропорта Тбилиси на чёрных Mercedes-Benz.",
        lede: "Подача от терминала до любого адреса в Тбилиси — цена за автомобиль целиком, без ночных наценок и с письменным подтверждением до вылета.",
        facts: [
          { label: "Время в пути", value: "25–35 мин до центра Тбилиси" },
          { label: "Бесплатное ожидание", value: "60 минут после посадки рейса" },
          { label: "Тариф", value: "За автомобиль · Без ночных доплат" },
        ],
        sections: [
          {
            heading: "Отслеживание рейса и встреча в зале прилёта",
            body: "Даже если рейс прибывает в 3 часа ночи или задерживается, водитель отслеживает посадку в реальном времени и встречает вас в зоне прилёта с именной табличкой.",
          },
          {
            heading: "Единый тариф для любого района Тбилиси",
            body: "Старый город, проспект Руставели, Ваке, Сабуртало, Сололаки или любой пятизвёздочный отель и резиденция — фиксированная цена за машину: 350 ₾ (V-Class до 7 гостей), 500 ₾ (S-Class) и 750 ₾ (Maybach S-Class / EQS 680 SUV).",
          },
          {
            heading: "Прямой выезд из аэропорта в регионы",
            body: "Планируете сразу отправиться в Гудаури, Казбеги или Кахетию? Водитель доставит вас прямо из терминала TBS до горного отеля или винодельни.",
          },
        ],
        ctaLabel: "Заказать трансфер TBS",
      },
      ka: {
        metaTitle: "თბილისის აეროპორტის (TBS) ტრანსფერი Mercedes-Benz-ით | ფიქსირებული ტარიფები | PrimeCarGeo",
        metaDescription:
          "ფიქსირებული ფასის პრემიუმ Mercedes-Benz ტრანსფერი თბილისის აეროპორტიდან (TBS) ნებისმიერ მისამართზე. რეისის კონტროლი, 60 წუთი უფასო ლოდინი.",
        eyebrow: "თბილისის საერთაშორისო აეროპორტი · TBS",
        title: "ფიქსირებული ტარიფის აეროპორტის ტრანსფერი შავი Mercedes-Benz-ით.",
        lede: "კარიდან კარამდე მომსახურება TBS ტერმინალიდან თბილისის ნებისმიერ მისამართზე — ფასი მთელ ავტომობილზე, ღამის დანამატების გარეშე.",
        facts: [
          { label: "მგზავრობის დრო", value: "25–35 წთ ცენტრამდე" },
          { label: "უფასო ლოდინი", value: "60 წუთი ჩამოფრენის შემდეგ" },
          { label: "ტარიფი", value: "მთლიან ავტომობილზე · ფიქსირებული" },
        ],
        sections: [
          {
            heading: "რეისის რეალურ დროში მონიტორინგი და დახვედრა",
            body: "რეისის დაგვიანების ან ღამის საათებში ჩამოფრენის შემთხვევაში მძღოლი ავტომატურად ითვალისწინებს დროს და სახელობითი აბრით გხვდებათ ჩამოსვლის დარბაზში.",
          },
          {
            heading: "ერთიანი ტარიფი თბილისის ნებისმიერ უბანში",
            body: "ძველი თბილისი, რუსთაველის გამზირი, ვაკე, საბურთალო, სოლოლაკი ან ნებისმიერი 5-ვარსკვლავიანი სასტუმრო — ერთი ფიქსირებული ფასი: 350 ₾ (V-Class), 500 ₾ (S-Class) და 750 ₾ (Maybach S-Class / EQS 680 SUV).",
          },
          {
            heading: "პირდაპირი ტრანსფერი აეროპორტიდან რეგიონებში",
            body: "თუ ჩამოფრენისთანავე მიემგზავრებით ყაზბეგში, გუდაურში ან კახეთში, მძღოლი პირდაპირ აეროპორტიდან მიგიყვანთ დანიშნულების ადგილზე.",
          },
        ],
        ctaLabel: "TBS ტრანსფერის დაჯავშნა",
      },
    },
  },
  {
    slug: "kazbegi-gudauri-chauffeur",
    image: "/images/dest-kazbegi.jpg",
    content: {
      en: {
        metaTitle: "Tbilisi to Kazbegi & Gudauri Private Chauffeur | Mercedes-Benz | PrimeCarGeo",
        metaDescription:
          "Private black Mercedes-Benz chauffeur from Tbilisi to Kazbegi (Stepantsminda) and Gudauri ski resort along the Georgian Military Highway.",
        eyebrow: "Georgian Military Highway · Greater Caucasus",
        title: "Tbilisi to Kazbegi & Gudauri — chauffeured across the Cross Pass.",
        lede: "Travel north past Zhinvali Reservoir, Ananuri Fortress, and Gudauri (2,200 m) to Stepantsminda in a composed, winter-ready Mercedes-Benz cabin.",
        facts: [
          { label: "Drive time", value: "2.5–3.5 h each way (weather & stops)" },
          { label: "Recommended format", value: "Full-day charter (8–9 h) or overnight" },
          { label: "Best vehicle", value: "V-Class (families/skis) or Maybach EQS SUV" },
        ],
        sections: [
          {
            heading: "Day charter vs. overnight stay — honest logistics",
            body: "A same-day return from Tbilisi to Kazbegi entails 6 to 7 hours on mountain roads. For a relaxed itinerary including alpine terrace dining and Gergeti views, many clients book a one-way drop-off with a next-day pickup or a multi-day dedicated chauffeur.",
          },
          {
            heading: "Gudauri ski transfers & luggage room",
            body: "Our 2026 & 2025 V-Class fleet easily accommodates up to 7 guests with winter coats and luggage, while our chauffeurs monitor Cross Pass road conditions ahead of every departure.",
          },
          {
            heading: "Curated stops along the route",
            body: "Because the car is exclusively yours, stop at your own pace at Zhinvali viewpoint, Ananuri Fortress, or Pasanauri for lunch — with zero rush.",
          },
        ],
        ctaLabel: "Request Kazbegi / Gudauri Transfer",
      },
      ru: {
        metaTitle: "Трансфер Тбилиси — Казбеги и Гудаури на Mercedes-Benz с водителем | PrimeCarGeo",
        metaDescription:
          "Частный водитель на чёрном Mercedes-Benz из Тбилиси в Казбеги (Степанцминда) и Гудаури по Военно-Грузинской дороге.",
        eyebrow: "Военно-Грузинская дорога · Большой Кавказ",
        title: "Тбилиси — Казбеги и Гудаури в комфорте Mercedes-Benz.",
        lede: "Путешествуйте вдоль Жинвальского водохранилища, крепости Ананури и перевала Гудаури (2 200 м) с опытным водителем.",
        facts: [
          { label: "В пути", value: "2,5–3,5 ч в одну сторону" },
          { label: "Формат", value: "Полный день (8–9 ч) или с ночёвкой" },
          { label: "Рекомендация", value: "V-Class (семья/лыжи) или Maybach EQS SUV" },
        ],
        sections: [
          {
            heading: "Один день или поездка с ночёвкой",
            body: "Поездка туда-обратно за один день занимает 6–7 часов в дороге по горному серпантину. Для спокойного отдыха в горных отелях Степанцминды многие гости выбирают трансфер в одну сторону или сопровождение на 2 дня.",
          },
          {
            heading: "Зимние трансферы в Гудаури",
            body: "Чёрные V-Class 2025 и 2026 годов вмещают до 7 пассажиров с зимним багажом, а диспетчерская заранее отслеживает ситуацию на Крестовом перевале.",
          },
          {
            heading: "Остановки в вашем ритме",
            body: "Автомобиль полностью в вашем распоряжении: остановитесь у Жинвальского водохранилища, крепости Ананури или на обед в Пасанаури без спешки.",
          },
        ],
        ctaLabel: "Запросить маршрут в Казбеги / Гудаури",
      },
      ka: {
        metaTitle: "თბილისი — ყაზბეგი და გუდაური პერსონალური მძღოლით | Mercedes-Benz | PrimeCarGeo",
        metaDescription:
          "პრემიუმ შავი Mercedes-Benz ტრანსფერი და ტური თბილისიდან ყაზბეგსა და გუდაურში გამოცდილი მძღოლით.",
        eyebrow: "კავკასიონი · ყაზბეგი და გუდაური",
        title: "თბილისი — ყაზბეგი და გუდაური პირველი კლასის კომფორტით.",
        lede: "იმგზავრეთ ჟინვალის წყალსაცავის, ანანურის ციხისა და გუდაურის უღელტეხილის (2 200 მ) გავლით სრული სიმშვიდით.",
        facts: [
          { label: "მგზავრობის დრო", value: "2.5–3.5 სთ ერთი მიმართულებით" },
          { label: "რეკომენდებული ფორმატი", value: "სრული დღე (8–9 სთ) ან ღამისთევით" },
          { label: "ავტომობილი", value: "V-Class (ოჯახებისთვის) ან Maybach EQS SUV" },
        ],
        sections: [
          {
            heading: "ერთდღიანი ტური თუ ღამისთევით მოგზაურობა",
            body: "ერთ დღეში თბილისი–ყაზბეგი–თბილისი 6–7 საათს მოითხოვს მთის გზაზე. მაქსიმალური სიამოვნებისთვის ბევრი სტუმარი ირჩევს ერთმხრივ ტრანსფერს ყაზბეგის სასტუმროში ან ორდღიან მომსახურებას.",
          },
          {
            heading: "გუდაურის ზამთრის ტრანსფერები",
            body: "ჩვენი 2025 და 2026 წლის V-Class მოდელები იდეალურია 7 სტუმრამდე და ზამთრის აღჭურვილობისთვის; გამგზავრებამდე ვაკონტროლებთ უღელტეხილის მდგომარეობას.",
          },
          {
            heading: "გაჩერებები თქვენი სურვილით",
            body: "ავტომობილი სრულად თქვენს განკარგულებაშია — შეგიძლიათ გაჩერდეთ ანანურში, ჟინვალის პანორამაზე ან ფასანაურში სადილისთვის.",
          },
        ],
        ctaLabel: "ყაზბეგი / გუდაურის მოთხოვნა",
      },
    },
  },
  {
    slug: "kakheti-wine-tour-chauffeur",
    image: "/images/dest-kakheti.jpg",
    content: {
      en: {
        metaTitle: "Kakheti Private Wine Tour Chauffeur | Sighnaghi & Telavi | PrimeCarGeo",
        metaDescription:
          "Private Mercedes-Benz chauffeur for Kakheti wine country day charters — Sighnaghi, Telavi, Tsinandali, and private qvevri cellars.",
        eyebrow: "Kakheti · Georgian Wine Country",
        title: "Private Kakheti wine excursions — nobody in your party drives.",
        lede: "Enjoy unhurried private tastings across Sighnaghi, Tsinandali, and Telavi while your dedicated Mercedes-Benz chauffeur handles the timing and return to Tbilisi.",
        facts: [
          { label: "Drive time", value: "≈ 2–2.5 h from Tbilisi" },
          { label: "Recommended format", value: "Full-day charter (8–9 h)" },
          { label: "Key stops", value: "Sighnaghi · Tsinandali · Telavi · Kvareli" },
        ],
        sections: [
          {
            heading: "Designed for genuine wine tastings",
            body: "Wine days operate under one simple rule: no guest should have to hold back to drive. With a dedicated chauffeur waiting outside each cellar, your afternoon unfolds at your pace.",
          },
          {
            heading: "Heritage estates & family qvevri cellars",
            body: "Pair iconic estates like Tsinandali and Vazisubani with intimate family-run qvevri wineries and long lunch tables overlooking the Alazani Valley.",
          },
          {
            heading: "Fixed full-day clarity",
            body: "Full-day 8–9 hour charters start at 1,350 ₾ in V-Class, 1,500 ₾ in S-Class, and 2,500 ₾ in Maybach — confirmed in writing before departure.",
          },
        ],
        ctaLabel: "Plan Kakheti Wine Day",
      },
      ru: {
        metaTitle: "Винный тур в Кахетию с личным водителем Mercedes-Benz | PrimeCarGeo",
        metaDescription:
          "Частный водитель на Mercedes-Benz для винных маршрутов по Кахетии: Сигнахи, Цинандали, Телави и закрытые квеври-погреба.",
        eyebrow: "Кахетия · Винный край Грузии",
        title: "Частные винные маршруты по Кахетии без забот о дороге.",
        lede: "Наслаждайтесь дегустациями в Сигнахи, Цинандали и Телави, пока персональный водитель Mercedes-Benz заботится о расписании и возвращении в Тбилиси.",
        facts: [
          { label: "В пути", value: "≈ 2–2,5 ч из Тбилиси" },
          { label: "Формат", value: "Полный день (8–9 ч)" },
          { label: "Локации", value: "Сигнахи · Цинандали · Телави · Кварели" },
        ],
        sections: [
          {
            heading: "Главное правило винного дня",
            body: "На дегустации никто из гостей не должен думать о руле. Личный водитель ожидает вас у каждой винодельни и подстраивается под ваш темп.",
          },
          {
            heading: "Исторические шато и семейные марани",
            body: "Объедините усадьбу Цинандали и известные винодельни с камерными семейными квеври-погребами и обедом с видом на Алазанскую долину.",
          },
          {
            heading: "Понятный дневной тариф",
            body: "Аренда на полный день (8–9 часов): 1 350 ₾ за V-Class, 1 500 ₾ за S-Class и 2 500 ₾ за Maybach — фиксируется до выезда.",
          },
        ],
        ctaLabel: "Запланировать винный день",
      },
      ka: {
        metaTitle: "კახეთის კერძო ღვინის ტური Mercedes-Benz-ით | სიღნაღი და თელავი | PrimeCarGeo",
        metaDescription:
          "პერსონალური მძღოლი კახეთის ღვინის ტურებისთვის — სიღნაღი, წინანდალი, თელავი და ქვევრის მარნები.",
        eyebrow: "კახეთი · ღვინის მხარე",
        title: "კახეთის კერძო ღვინის ტურები — სრული თავისუფლება დეგუსტაციაზე.",
        lede: "ისიამოვნეთ სიღნაღის, წინანდლისა და თელავის მარნებით, სანამ თქვენი პერსონალური მძღოლი უზრუნველყოფს უსაფრთხო და კომფორტულ მგზავრობას.",
        facts: [
          { label: "მგზავრობის დრო", value: "≈ 2–2.5 სთ თბილისიდან" },
          { label: "ფორმატი", value: "სრული დღე (8–9 სთ)" },
          { label: "მარშრუტი", value: "სიღნაღი · წინანდალი · თელავი · ყვარელი" },
        ],
        sections: [
          {
            heading: "ღვინის დღის მთავარი კომფორტი",
            body: "დეგუსტაციისას სტუმრებიდან არავის უწევს საჭესთან ჯდომა — მძღოლი გელოდებათ თითოეულ მარანთან და ზუსტად მიჰყვება თქვენს გრაფიკს.",
          },
          {
            heading: "ისტორიული შატოები და საოჯახო ქვევრის მარნები",
            body: "გააერთიანეთ წინანდლის მამული და პრესტიჟული შატოები ავთენტურ საოჯახო მარნებთან და ალაზნის ველის ხედებთან.",
          },
          {
            heading: "გამჭვირვალე დღიური ტარიფი",
            body: "სრული დღის (8–9 სთ) მომსახურება: 1,350 ₾ V-Class, 1,500 ₾ S-Class და 2,500 ₾ Maybach — წერილობით დადასტურებული.",
          },
        ],
        ctaLabel: "კახეთის ტურის დაჯავშნა",
      },
    },
  },
  {
    slug: "batumi-multi-day-tours",
    image: "/images/dest-batumi.jpg",
    content: {
      en: {
        metaTitle: "Tbilisi to Batumi & Multi-Day Georgia Chauffeur Tours | PrimeCarGeo",
        metaDescription:
          "Private cross-country Mercedes-Benz transfers from Tbilisi to Batumi and bespoke multi-day itineraries across Borjomi, Kutaisi, and Svaneti.",
        eyebrow: "Black Sea & Cross-Country Georgia",
        title: "Tbilisi to Batumi & bespoke multi-day journeys across Georgia.",
        lede: "Seamless cross-country chauffeur travel connecting Tbilisi, Borjomi, Kutaisi, Batumi, and Svaneti with one dedicated vehicle and driver throughout.",
        facts: [
          { label: "Tbilisi → Batumi", value: "≈ 5 hours door-to-door" },
          { label: "Coverage", value: "Tbilisi · Borjomi · Kutaisi · Batumi · Svaneti" },
          { label: "Quoting", value: "Custom itinerary quote confirmed in writing" },
        ],
        sections: [
          {
            heading: "Cross-country comfort without domestic flight friction",
            body: "Leave your hotel in Tbilisi at your preferred hour, stop in Borjomi or Kutaisi for lunch, and arrive directly at your Black Sea residence or hotel in Batumi.",
          },
          {
            heading: "Multi-day dedicated chauffeur logistics",
            body: "For 3- to 10-day itineraries, we coordinate driver overnight logistics, weather-adaptive schedules, and luggage transfers so your trip runs effortlessly.",
          },
        ],
        ctaLabel: "Request Cross-Country Quote",
      },
      ru: {
        metaTitle: "Трансфер Тбилиси — Батуми и многодневные туры по Грузии | PrimeCarGeo",
        metaDescription:
          "Междугородние поездки на Mercedes-Benz из Тбилиси в Батуми, Боржоми, Кутаиси и Сванетию с персональным водителем.",
        eyebrow: "Чёрное море и маршруты по всей Грузии",
        title: "Тбилиси — Батуми и индивидуальные многодневные путешествия.",
        lede: "Прямые междугородние поездки и многодневные маршруты через Боржоми, Кутаиси, Батуми и Сванетию с одним выделенным водителем.",
        facts: [
          { label: "Тбилиси → Батуми", value: "≈ 5 часов от двери до двери" },
          { label: "География", value: "Тбилиси · Боржоми · Кутаиси · Батуми · Сванетия" },
          { label: "Расчёт", value: "Индивидуальная смета письменно до выезда" },
        ],
        sections: [
          {
            heading: "Комфортный переезд без пересадок",
            body: "Выезжайте из отеля в Тбилиси в удобное время, сделайте остановку на обед в Боржоми или Кутаиси и прибывайте прямо к вашему отелю в Батуми.",
          },
          {
            heading: "Логистика многодневных туров под ключ",
            body: "Для поездок от 3 до 10 дней мы заранее организуем проживание водителя, гибкий график и сопровождение на всём маршруте.",
          },
        ],
        ctaLabel: "Запросить расчёт маршрута",
      },
      ka: {
        metaTitle: "თბილისი — ბათუმი და მრავალდღიანი ტურები Mercedes-Benz-ით | PrimeCarGeo",
        metaDescription:
          "საქალაქთაშორისო პრემიუმ ტრანსფერი თბილისიდან ბათუმში, ბორჯომში, ქუთაისსა და სვანეთში პერსონალური მძღოლით.",
        eyebrow: "შავი ზღვა და მთელი საქართველო",
        title: "თბილისი — ბათუმი და მრავალდღიანი კერძო მოგზაურობები.",
        lede: "კომფორტული საქალაქთაშორისო გადაადგილება თბილისს, ბორჯომს, ქუთაისს, ბათუმსა და სვანეთს შორის ერთი პერსონალური მძღოლით.",
        facts: [
          { label: "თბილისი → ბათუმი", value: "≈ 5 საათი კარიდან კარამდე" },
          { label: "დაფარვა", value: "თბილისი · ბორჯომი · ქუთაისი · ბათუმი · სვანეთი" },
          { label: "ტარიფი", value: "ინდივიდუალური შეთავაზება წერილობით" },
        ],
        sections: [
          {
            heading: "მგზავრობა ზედმეტი შეფერხებების გარეშე",
            body: "გამოდით სასტუმროდან თქვენთვის სასურველ დროს, შეისვენეთ ბორჯომში ან ქუთაისში და პირდაპირ ბათუმის სასტუმროში ჩაბრძანდით.",
          },
          {
            heading: "მრავალდღიანი ტურების სრული ლოგისტიკა",
            body: "3-დან 10-დღიანი ტურებისთვის ჩვენ ვაორგანიზებთ მძღოლის განთავსებას, მოქნილ განრიგსა და სრულ კოორდინაციას.",
          },
        ],
        ctaLabel: "მოითხოვეთ ტარიფი",
      },
    },
  },
  {
    slug: "corporate-chauffeur-tbilisi",
    image: "/images/fleet-sclass.jpg",
    content: {
      en: {
        metaTitle: "Corporate & Diplomatic Chauffeur Service in Tbilisi | PrimeCarGeo",
        metaDescription:
          "Executive ground transport in Tbilisi for companies, embassies, executive assistants, and 5-star hotel concierges. Monthly invoicing in GEL, USD, or EUR.",
        eyebrow: "Executive & Diplomatic Mobility",
        title: "Built for executive assistants, embassies, and 5-star concierges.",
        lede: "Standing corporate accounts with priority dispatch, direct WhatsApp coordination, and consolidated monthly invoicing in GEL, USD, or EUR.",
        facts: [
          { label: "Billing", value: "Monthly invoice in GEL, USD, or EUR" },
          { label: "Fleet standard", value: "All-black 2025–2026 Mercedes-Benz" },
          { label: "Dispatch", value: "Named coordinator · 24/7 WhatsApp" },
        ],
        sections: [
          {
            heading: "Booking on behalf of executives & visiting delegations",
            body: "Use our 'Booking on behalf of a guest' option or message your dedicated coordinator directly. We share chauffeur name, plate number, and live arrival confirmations proactively.",
          },
          {
            heading: "Roadshows, conferences & multi-car standby",
            body: "Whether coordinating a single board member in a Maybach S-Class or a delegation across multiple V-Class vehicles, schedules adapt seamlessly as meetings shift.",
          },
        ],
        ctaLabel: "Request Corporate Account",
      },
      ru: {
        metaTitle: "Корпоративный сервис с водителем в Тбилиси | PrimeCarGeo",
        metaDescription:
          "Деловой и дипломатический автосервис в Тбилиси для компаний, посольств, ассистентов руководителей и отелей. Безналичный расчёт в GEL, USD, EUR.",
        eyebrow: "Корпоративная и дипломатическая мобильность",
        title: "Для ассистентов руководителей, посольств и консьержей отелей.",
        lede: "Корпоративные договоры с приоритетной подачей, прямой линией координатора в WhatsApp и ежемесячным счётом в GEL, USD или EUR.",
        facts: [
          { label: "Оплата", value: "Ежемесячный счёт в GEL, USD или EUR" },
          { label: "Стандарт парка", value: "Только чёрные Mercedes-Benz 2025–2026" },
          { label: "Координация", value: "Выделенный менеджер 24/7" },
        ],
        sections: [
          {
            heading: "Бронирование для гостей и руководителей",
            body: "Укажите данные пассажира при заказе или напишите личному координатору. Мы заранее направляем данные водителя, номер авто и подтверждение подачи.",
          },
          {
            heading: "Форумы, делегации и гибкий график",
            body: "От одного Maybach S-Class для члена совета директоров до колонны V-Class для делегации — расписание гибко подстраивается под переносы встреч.",
          },
        ],
        ctaLabel: "Открыть корпоративный счёт",
      },
      ka: {
        metaTitle: "კორპორაციული და დიპლომატიური მძღოლის სერვისი თბილისში | PrimeCarGeo",
        metaDescription:
          "ბიზნეს-კლასის ტრანსპორტი თბილისში კომპანიებისთვის, საელჩოებისა და 5-ვარსკვლავიანი სასტუმროებისთვის. ყოველთვიური ინვოისირება GEL, USD, EUR.",
        eyebrow: "კორპორაციული და დიპლომატიური სერვისი",
        title: "ასისტენტებისთვის, საელჩოებისა და 5-ვარსკვლავიანი სასტუმროებისთვის.",
        lede: "კორპორაციული ანგარიშები პრიორიტეტული მომსახურებით, პერსონალური კოორდინატორით და ყოველთვიური ინვოისით GEL, USD ან EUR-ში.",
        facts: [
          { label: "ანგარიშსწორება", value: "ყოველთვიური ინვოისი GEL, USD, EUR" },
          { label: "ავტოპარკი", value: "მხოლოდ შავი Mercedes-Benz 2025–2026" },
          { label: "მხარდაჭერა", value: "პერსონალური კოორდინატორი 24/7" },
        ],
        sections: [
          {
            heading: "ჯავშანი ხელმძღვანელის ან სტუმრის სახელით",
            body: "გამოიყენეთ სტუმრის სახელით დაჯავშნის ველი ან მოგვწერეთ პირდაპირ. წინასწარ გიგზავნით მძღოლისა და ავტომობილის მონაცემებს.",
          },
          {
            heading: "კონფერენციები და დელეგაციები",
            body: "იქნება ეს ერთი Maybach S-Class თუ რამდენიმე V-Class დელეგაციისთვის — ჩვენი გუნდი მოქნილად ერგება შეხვედრების ცვალებად განრიგს.",
          },
        ],
        ctaLabel: "კორპორაციული ანგარიშის მოთხოვნა",
      },
    },
  },
];

export function getRouteGuide(slug: string): RouteGuide | undefined {
  return ROUTE_GUIDES.find((g) => g.slug === slug);
}
