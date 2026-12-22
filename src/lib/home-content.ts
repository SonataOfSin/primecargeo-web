import type { Locale } from "./i18n";

export interface HomeContent {
  hero: {
    /** The last part of the headline is set in the serif accent style. */
    titleLead: string;
    titleAccent: string;
    lede: string;
    imageAlt: string;
    requestLabel: string;
    bookLabel: string;
  };
  services: {
    title: string;
    items: Array<{ href: string; title: string; description: string }>;
    toursPrompt: string;
    toursLink: string;
  };
  about: {
    title: string;
    lede: string;
    audienceTitle: string;
    audience: string[];
    reasons: Array<{ title: string; description: string }>;
  };
  process: { title: string; steps: Array<{ title: string; detail: string }> };
  fares: {
    title: string;
    lede: string;
    vehicle: string;
    guests: string;
    airport: string;
    day: string;
    link: string;
  };
  /** Prefilled WhatsApp message for homepage visitors. */
  whatsappText: string;
}

/** Copy for the cars page (/fleet), which carries the original chauffeur homepage. */
export interface FleetPageContent {
  metaTitle: string;
  metaDescription: string;
  extrasTitle: string;
  extras: Array<{ title: string; description: string }>;
}

export const HOME_CONTENT: Record<Locale, HomeContent> = {
  en: {
    hero: {
      titleLead: "Ground services for delegations, summits and VIP visits ",
      titleAccent: "in Georgia",
      lede: "Cars with drivers, motorcades, hotels, flights and interpreters, arranged through one coordinator in Tbilisi. For governments, companies and private guests.",
      imageAlt: "Black Mercedes-Maybach S-Class waiting at a hotel entrance",
      requestLabel: "Request a proposal",
      bookLabel: "Book a car",
    },
    services: {
      title: "What we arrange",
      items: [
        {
          href: "/delegations#visits",
          title: "Official delegations",
          description: "Airport reception, hotel rooms and venue contacts for state, ministerial, diplomatic and company visits.",
        },
        {
          href: "/delegations#summits",
          title: "Summits and conferences",
          description: "Transport plans for several delegations, shuttles between airport, hotels and venue, and rooming lists.",
        },
        {
          href: "/aviation",
          title: "Private jets and helicopters",
          description: "Charter flights to and from Georgia and helicopter flights inside the country, priced per request.",
        },
        {
          href: "/delegations#motorcades",
          title: "Motorcades",
          description: "Lead, main and support cars on one schedule, with routes agreed with your protocol or security team.",
        },
        {
          href: "/fleet#airport",
          title: "Airport transfers and cars with drivers",
          description: "Fixed fares from Tbilisi Airport, plus hourly and full-day hire. Drivers meet you with a name sign.",
        },
        {
          href: "/delegations#protocol",
          title: "Protocol and hospitality",
          description: "Interpreters, meeting rooms, official dinners, gifts and personal requests.",
        },
        {
          href: "/wellness",
          title: "Wellness",
          description: "Spa resorts, mineral springs and mountain hotels, for delegates between sessions or as a private stay.",
        },
      ],
      toursPrompt: "Planning a day trip instead?",
      toursLink: "See routes from Tbilisi",
    },
    about: {
      title: "One team for the whole visit",
      lede: "You deal with one coordinator. They book the cars, request the hotels and flights, and stay in contact until your guests leave.",
      audienceTitle: "Who this is for",
      audience: [
        "Governments and ministries",
        "Embassies and diplomatic missions",
        "International organisations",
        "Company boards and investors",
        "Conference and event organisers",
        "Aviation brokers and travel agencies",
      ],
      reasons: [
        {
          title: "Confidential on request",
          description: "We can sign a non-disclosure agreement before you share a programme or guest list.",
        },
        {
          title: "The full cost in writing",
          description: "You see vehicles, timings and prices before you confirm anything.",
        },
        {
          title: "Dispatch day and night",
          description: "We answer in English, Russian and Georgian, including changes on the day.",
        },
      ],
    },
    process: {
      title: "How a visit is organised",
      steps: [
        { title: "Brief", detail: "Send the dates, programme and number of guests by form, email or WhatsApp." },
        { title: "Plan", detail: "You receive a written plan with vehicles, timings, hotels, contacts and costs." },
        { title: "Visit", detail: "Your coordinator follows the schedule and tells your team when something changes." },
        { title: "Invoice", detail: "One invoice after departure. A short written summary is available on request." },
      ],
    },
    fares: {
      title: "Our cars and published fares",
      lede: "Prices are per vehicle with a driver. Hotels, flights and events are quoted per request.",
      vehicle: "Vehicle",
      guests: "Guests",
      airport: "Tbilisi Airport, one way",
      day: "Full day, up to 9 h",
      link: "See all rates, photos and routes",
    },
    whatsappText: "Hello PrimeCarGeo, I'd like to ask about a visit to Georgia.",
  },
  ru: {
    hero: {
      titleLead: "Наземное обслуживание делегаций, саммитов и VIP-визитов ",
      titleAccent: "в Грузии",
      lede: "Автомобили с водителем, кортежи, отели, перелёты и переводчики через одного координатора в Тбилиси. Для государственных структур, компаний и частных гостей.",
      imageAlt: "Чёрный Mercedes-Maybach S-Class у входа в отель",
      requestLabel: "Запросить предложение",
      bookLabel: "Заказать автомобиль",
    },
    services: {
      title: "Что мы организуем",
      items: [
        {
          href: "/delegations#visits",
          title: "Официальные делегации",
          description: "Встреча в аэропорту, номера в отелях и связь с площадками для государственных, дипломатических и корпоративных визитов.",
        },
        {
          href: "/delegations#summits",
          title: "Саммиты и конференции",
          description: "Транспортные планы для нескольких делегаций, шаттлы между аэропортом, отелями и площадкой, списки размещения.",
        },
        {
          href: "/aviation",
          title: "Частные самолёты и вертолёты",
          description: "Чартеры в Грузию и из Грузии, вертолёты внутри страны. Цена рассчитывается по запросу.",
        },
        {
          href: "/delegations#motorcades",
          title: "Кортежи",
          description: "Головной, основной и сопровождающие автомобили по единому графику. Маршруты согласуются с вашей службой протокола или безопасности.",
        },
        {
          href: "/fleet#airport",
          title: "Трансферы и автомобили с водителем",
          description: "Фиксированные тарифы из аэропорта Тбилиси, почасовая аренда и полный день. Водитель встречает с табличкой.",
        },
        {
          href: "/delegations#protocol",
          title: "Протокол и приём гостей",
          description: "Переводчики, переговорные, официальные ужины, подарки и личные просьбы.",
        },
        {
          href: "/wellness",
          title: "Велнес",
          description: "Спа-курорты, минеральные источники и горные отели: между заседаниями или как частный отдых.",
        },
      ],
      toursPrompt: "Планируете поездку на день?",
      toursLink: "Маршруты из Тбилиси",
    },
    about: {
      title: "Одна команда на весь визит",
      lede: "Вы общаетесь с одним координатором. Он бронирует автомобили, запрашивает отели и перелёты и остаётся на связи до отъезда гостей.",
      audienceTitle: "Для кого это",
      audience: [
        "Правительства и министерства",
        "Посольства и дипломатические миссии",
        "Международные организации",
        "Руководство компаний и инвесторы",
        "Организаторы конференций и мероприятий",
        "Авиационные брокеры и турагентства",
      ],
      reasons: [
        {
          title: "Конфиденциально по запросу",
          description: "Можем подписать соглашение о неразглашении до того, как вы отправите программу или список гостей.",
        },
        {
          title: "Полная стоимость письменно",
          description: "Вы видите автомобили, время и цены до подтверждения.",
        },
        {
          title: "Диспетчерская днём и ночью",
          description: "Отвечаем на английском, русском и грузинском, в том числе при изменениях в день визита.",
        },
      ],
    },
    process: {
      title: "Как организуется визит",
      steps: [
        { title: "Вводные", detail: "Пришлите даты, программу и число гостей через форму, email или WhatsApp." },
        { title: "План", detail: "Вы получаете письменный план: автомобили, время, отели, контакты и стоимость." },
        { title: "Визит", detail: "Координатор следит за графиком и сообщает вашей команде об изменениях." },
        { title: "Счёт", detail: "Один счёт после отъезда. Краткий письменный отчёт по запросу." },
      ],
    },
    fares: {
      title: "Наши автомобили и тарифы",
      lede: "Цены указаны за автомобиль с водителем. Отели, перелёты и мероприятия рассчитываются по запросу.",
      vehicle: "Автомобиль",
      guests: "Гости",
      airport: "Аэропорт Тбилиси, в одну сторону",
      day: "Полный день, до 9 ч",
      link: "Все тарифы, фото и маршруты",
    },
    whatsappText: "Здравствуйте, PrimeCarGeo! Хочу узнать об организации визита в Грузию.",
  },
  ka: {
    hero: {
      titleLead: "დელეგაციების, სამიტებისა და VIP ვიზიტების მომსახურება ",
      titleAccent: "საქართველოში",
      lede: "ავტომობილები მძღოლით, კორტეჟი, სასტუმროები, ფრენები და თარჯიმნები ერთი კოორდინატორის მეშვეობით თბილისში. სახელმწიფო უწყებებისთვის, კომპანიებისა და კერძო სტუმრებისთვის.",
      imageAlt: "შავი Mercedes-Maybach S-Class სასტუმროს შესასვლელთან",
      requestLabel: "შეთავაზების მოთხოვნა",
      bookLabel: "ავტომობილის დაჯავშნა",
    },
    services: {
      title: "რას ვაწყობთ",
      items: [
        {
          href: "/delegations#visits",
          title: "ოფიციალური დელეგაციები",
          description: "აეროპორტში დახვედრა, სასტუმროს ნომრები და კომუნიკაცია შეხვედრის ადგილებთან სახელმწიფო, დიპლომატიური და კორპორაციული ვიზიტებისთვის.",
        },
        {
          href: "/delegations#summits",
          title: "სამიტები და კონფერენციები",
          description: "სატრანსპორტო გეგმა რამდენიმე დელეგაციისთვის, შატლები აეროპორტს, სასტუმროებსა და ღონისძიების ადგილს შორის, განთავსების სიები.",
        },
        {
          href: "/aviation",
          title: "კერძო თვითმფრინავები და ვერტმფრენები",
          description: "ჩარტერი საქართველოში და საქართველოდან, ვერტმფრენი ქვეყნის შიგნით. ფასი მოთხოვნით.",
        },
        {
          href: "/delegations#motorcades",
          title: "კორტეჟი",
          description: "წამყვანი, ძირითადი და თანმხლები ავტომობილები ერთი განრიგით. მარშრუტი თანხმდება თქვენს პროტოკოლის ან უსაფრთხოების გუნდთან.",
        },
        {
          href: "/fleet#airport",
          title: "აეროპორტის ტრანსფერი და ავტომობილი მძღოლით",
          description: "ფიქსირებული ტარიფი თბილისის აეროპორტიდან, საათობრივი და სრული დღის მომსახურება. მძღოლი სახელობითი აბრით გხვდებათ.",
        },
        {
          href: "/delegations#protocol",
          title: "პროტოკოლი და სტუმართმიღება",
          description: "თარჯიმნები, შეხვედრების ოთახები, ოფიციალური ვახშმები, საჩუქრები და პირადი თხოვნები.",
        },
        {
          href: "/wellness",
          title: "ველნესი",
          description: "სპა კურორტები, მინერალური წყლები და მთის სასტუმროები სხდომებს შორის ან კერძო დასვენებისთვის.",
        },
      ],
      toursPrompt: "ერთდღიან მგზავრობას გეგმავთ?",
      toursLink: "მარშრუტები თბილისიდან",
    },
    about: {
      title: "ერთი გუნდი მთელი ვიზიტისთვის",
      lede: "თქვენ ერთ კოორდინატორთან გაქვთ კავშირი. ის ჯავშნის ავტომობილებს, ითხოვს სასტუმროსა და ფრენას და კავშირზე რჩება სტუმრების გამგზავრებამდე.",
      audienceTitle: "ვისთვის არის",
      audience: [
        "მთავრობები და სამინისტროები",
        "საელჩოები და დიპლომატიური მისიები",
        "საერთაშორისო ორგანიზაციები",
        "კომპანიების ხელმძღვანელობა და ინვესტორები",
        "კონფერენციებისა და ღონისძიებების ორგანიზატორები",
        "ავიაბროკერები და ტურისტული სააგენტოები",
      ],
      reasons: [
        {
          title: "კონფიდენციალურად, მოთხოვნით",
          description: "შეგვიძლია კონფიდენციალურობის შეთანხმების გაფორმება პროგრამის ან სტუმრების სიის გამოგზავნამდე.",
        },
        {
          title: "სრული ღირებულება წერილობით",
          description: "ავტომობილებს, დროსა და ფასებს დადასტურებამდე ხედავთ.",
        },
        {
          title: "დისპეტჩერი დღე და ღამე",
          description: "გპასუხობთ ინგლისურად, რუსულად და ქართულად, ვიზიტის დღის ცვლილებებზეც.",
        },
      ],
    },
    process: {
      title: "როგორ იგეგმება ვიზიტი",
      steps: [
        { title: "მოთხოვნა", detail: "გამოგვიგზავნეთ თარიღები, პროგრამა და სტუმრების რაოდენობა ფორმით, ელ. ფოსტით ან WhatsApp-ით." },
        { title: "გეგმა", detail: "იღებთ წერილობით გეგმას: ავტომობილები, დრო, სასტუმროები, კონტაქტები და ღირებულება." },
        { title: "ვიზიტი", detail: "კოორდინატორი თვალს ადევნებს განრიგს და ცვლილებებს თქვენს გუნდს ატყობინებს." },
        { title: "ინვოისი", detail: "ერთი ინვოისი გამგზავრების შემდეგ. მოკლე წერილობითი ანგარიში მოთხოვნით." },
      ],
    },
    fares: {
      title: "ჩვენი ავტომობილები და ტარიფები",
      lede: "ფასი მოცემულია ავტომობილზე მძღოლით. სასტუმროს, ფრენისა და ღონისძიების ღირებულება მოთხოვნით გამოითვლება.",
      vehicle: "ავტომობილი",
      guests: "სტუმრები",
      airport: "თბილისის აეროპორტი, ერთი მიმართულებით",
      day: "სრული დღე, 9 სთ-მდე",
      link: "ყველა ტარიფი, ფოტო და მარშრუტი",
    },
    whatsappText: "გამარჯობა, PrimeCarGeo! მაინტერესებს ვიზიტის ორგანიზება საქართველოში.",
  },
};

/** Titles and descriptions below are the ones the homepage used before the services redesign. */
export const FLEET_PAGE_CONTENT: Record<Locale, FleetPageContent> = {
  en: {
    metaTitle: "Mercedes-Benz Chauffeur Tbilisi & Georgia | PrimeCarGeo",
    metaDescription:
      "Private black Mercedes-Benz chauffeur service in Tbilisi & Georgia. Fixed-rate TBS airport transfers, Maybach, S-Class & V-Class. Book 24/7.",
    extrasTitle: "Also available on request",
    extras: [
      {
        title: "Groups of more than seven",
        description: "Two V-Class cars take up to 14 guests. A Mercedes-Benz Sprinter is confirmed on request, with seats and price in writing.",
      },
      {
        title: "Airport VIP lounge and fast-track",
        description: "Tell us your flight number and we request the service at Tbilisi, Batumi or Kutaisi airport.",
      },
      {
        title: "One driver for the whole trip",
        description: "The same car and driver can stay with you across Georgia. Multi-day prices are confirmed before you travel.",
      },
    ],
  },
  ru: {
    metaTitle: "Аренда Mercedes-Benz с водителем в Тбилиси | PrimeCarGeo",
    metaDescription:
      "Чёрные Mercedes-Benz с личным водителем в Тбилиси и Грузии. Фиксированные трансферы аэропорт TBS, Maybach, S-Class и V-Class. Заказ 24/7.",
    extrasTitle: "Также по запросу",
    extras: [
      {
        title: "Группы больше семи человек",
        description: "Два V-Class вмещают до 14 гостей. Mercedes-Benz Sprinter подтверждаем по запросу, места и цену сообщаем письменно.",
      },
      {
        title: "VIP-зал и fast-track в аэропорту",
        description: "Сообщите номер рейса, и мы запросим услугу в аэропорту Тбилиси, Батуми или Кутаиси.",
      },
      {
        title: "Один водитель на всю поездку",
        description: "Тот же автомобиль и водитель могут сопровождать вас по всей Грузии. Цену за несколько дней подтверждаем до поездки.",
      },
    ],
  },
  ka: {
    metaTitle: "Mercedes-Benz მძღოლის სერვისი თბილისში | PrimeCarGeo",
    metaDescription:
      "შავი Mercedes-Benz ავტომობილები პერსონალური მძღოლით თბილისსა და საქართველოში. ფიქსირებული ტრანსფერი TBS აეროპორტიდან, Maybach, S-Class, V-Class 24/7.",
    extrasTitle: "ასევე მოთხოვნით",
    extras: [
      {
        title: "შვიდზე მეტი სტუმარი",
        description: "ორ V-Class-ში 14 სტუმრამდე ეტევა. Mercedes-Benz Sprinter-ს მოთხოვნით ვადასტურებთ, ადგილებსა და ფასს წერილობით გატყობინებთ.",
      },
      {
        title: "აეროპორტის VIP დარბაზი და fast-track",
        description: "გვითხარით რეისის ნომერი და მომსახურებას მოვითხოვთ თბილისის, ბათუმის ან ქუთაისის აეროპორტში.",
      },
      {
        title: "ერთი მძღოლი მთელი მგზავრობისთვის",
        description: "იგივე ავტომობილი და მძღოლი შეიძლება მთელ საქართველოში გახლდეთ. რამდენიმე დღის ფასს მგზავრობამდე ვადასტურებთ.",
      },
    ],
  },
};
