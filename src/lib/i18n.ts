export type Locale = "en" | "ru" | "ka";

export const LOCALES: Locale[] = ["en", "ru", "ka"];

export const LOCALE_META: Record<Locale, { label: string; short: string; htmlLang: string; ogLocale: string }> = {
  en: { label: "English", short: "EN", htmlLang: "en", ogLocale: "en_US" },
  ru: { label: "Русский", short: "RU", htmlLang: "ru", ogLocale: "ru_RU" },
  ka: { label: "ქართული", short: "KA", htmlLang: "ka", ogLocale: "ka_GE" },
};

export function isValidLocale(val: string): val is Locale {
  return val === "en" || val === "ru" || val === "ka";
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    fleet: string;
    airport: string;
    destinations: string;
    services: string;
    pricing: string;
    corporate: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
    bookNow: string;
    reserveRide: string;
    whatsappConcierge: string;
    currencyNote: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleQuietly: string;
    titleLine2: string;
    titleBeautifully: string;
    lede: string;
    imageAlt: string;
    pillars: {
      flight: string;
      meet: string;
      price: string;
      support: string;
    };
  };
  booking: {
    eyebrow: string;
    title: string;
    lede: string;
    steps: {
      journey: string;
      vehicle: string;
      details: string;
    };
    services: {
      city: string;
      airport: string;
      hourly: string;
      tour: string;
      corporate: string;
    };
    fields: {
      service: string;
      from: string;
      fromDefault: string;
      to: string;
      toDefault: string;
      date: string;
      vehicle: string;
      passengers: string;
      luggage: string;
      flight: string;
      flightPh: string;
      meetGreet: string;
      fullName: string;
      phone: string;
      email: string;
      notes: string;
      notesPh: string;
    };
    summary: {
      title: string;
      route: string;
      when: string;
      vehicle: string;
      party: string;
      paxUnit: string;
      bagsUnit: string;
      estimatedRate: string;
      onRequest: string;
    };
    buttons: {
      back: string;
      continue: string;
      send: string;
      sending: string;
      whatsapp: string;
      continueWhatsapp: string;
      newRequest: string;
    };
    errors: {
      pickupRequired: string;
      dropoffRequired: string;
      dateRequired: string;
      nameRequired: string;
      phoneRequired: string;
      invalidEmail: string;
      fallbackWhatsapp: string;
    };
    success: {
      title: string;
      thankYou: string;
      body: string;
      toast: string;
    };
    whatsappTemplate: {
      intro: string;
      vehicle: string;
      pickup: string;
      dropoff: string;
      when: string;
      passengers: string;
      closing: string;
      quickAsk: string;
    };
  };
  fleet: {
    eyebrow: string;
    title: string;
    lede: string;
    pax: string;
    bags: string;
    airportLabel: string;
    hourlyLabel: string;
    hourlyMin: string;
    dayLabel: string;
    dayHours: string;
    extraHourLabel: string;
    requestVehicle: string;
    indicativeNote: string;
    selectModel: string;
  };
  services: {
    eyebrow: string;
    title: string;
    items: Array<{ id: string; title: string; description: string }>;
  };
  airport: {
    eyebrow: string;
    title: string;
    lede: string;
    features: string[];
    cta: string;
    rateCardTitle: string;
    rateCardSubtitle: string;
    oneWay: string;
    upToGuests: string;
  };
  destinations: {
    eyebrow: string;
    title: string;
    cta: string;
    items: Array<{
      id: string;
      name: string;
      tag: string;
      description: string;
      duration: string;
      routeFrom: string;
      routeTo: string;
      image: string;
    }>;
  };
  pricing: {
    eyebrow: string;
    title: string;
    lede: string;
    note: string;
    liveRatePrefix: string;
    fallbackRateNote: string;
    columns: {
      vehicle: string;
      guests: string;
      airport: string;
      hourly: string;
      fullDay: string;
      extraHour: string;
      action: string;
    };
    intercityTitle: string;
    intercitySubtitle: string;
    intercityRoutes: Array<{
      from: string;
      to: string;
      duration: string;
      note: string;
    }>;
    requestQuote: string;
    customQuoteLabel: string;
  };
  why: {
    eyebrow: string;
    title: string;
    items: Array<{ title: string; description: string }>;
  };
  corporate: {
    eyebrow: string;
    title: string;
    lede: string;
    points: string[];
    fields: {
      company: string;
      contactName: string;
      workEmail: string;
      phone: string;
      monthlyRides: string;
      requirements: string;
      requirementsPh: string;
    };
    submit: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    errorText: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: Array<{ q: string; a: string }>;
  };
  contact: {
    eyebrow: string;
    title: string;
    label247: string;
    labelEmail: string;
    labelBased: string;
    basedValue: string;
    fields: {
      name: string;
      email: string;
      phone: string;
      journey: string;
      journeyPh: string;
    };
    send: string;
    sending: string;
    success: string;
    error: string;
  };
  footer: {
    tagline: string;
    explore: string;
    contact: string;
    legal: string;
    privacy: string;
    based: string;
    rights: string;
    crafted: string;
  };
  privacy: {
    title: string;
    updated: string;
    backHome: string;
    sections: Array<{ heading: string; body: string }>;
  };
  notFound: {
    code: string;
    title: string;
    cta: string;
  };
}

const en: Dictionary = {
  meta: {
    title: "PrimeCarGeo | Luxury Mercedes-Benz Chauffeur & Airport Transfers in Georgia",
    description:
      "Private black Mercedes-Benz chauffeur service in Tbilisi and across Georgia. Fixed-rate TBS airport transfers, Maybach S-Class, Maybach EQS SUV, S-Class & V-Class. Book 24/7.",
  },
  nav: {
    fleet: "Fleet",
    airport: "Airport",
    destinations: "Destinations",
    services: "Services",
    pricing: "Rates",
    corporate: "Corporate",
    contact: "Contact",
    menuOpen: "Open navigation menu",
    menuClose: "Close navigation menu",
    bookNow: "Book Now",
    reserveRide: "Reserve a Ride",
    whatsappConcierge: "WhatsApp Concierge",
    currencyNote: "Currency",
  },
  hero: {
    eyebrow: "Private chauffeur · Georgia",
    titleLine1: "Arrive",
    titleQuietly: "quietly.",
    titleLine2: "Travel",
    titleBeautifully: "beautifully.",
    lede: "Black Mercedes-Benz chauffeur service for Tbilisi airport transfers, executive travel, and bespoke journeys across Georgia — from the capital to the Caucasus.",
    imageAlt: "Black Mercedes-Benz V-Class ready for private chauffeur service in Tbilisi",
    pillars: {
      flight: "Flight tracking",
      meet: "Meet & greet",
      price: "Fixed pricing",
      support: "24/7 support",
    },
  },
  booking: {
    eyebrow: "Reserve",
    title: "Book your chauffeur",
    lede: "Send a reservation request in under a minute. A chauffeur coordinator confirms the vehicle, route, and final rate personally — no surge pricing, no surprises.",
    steps: {
      journey: "Journey",
      vehicle: "Vehicle",
      details: "Details",
    },
    services: {
      city: "City transfer",
      airport: "Airport transfer",
      hourly: "Hourly / at disposal",
      tour: "Private tour",
      corporate: "Corporate",
    },
    fields: {
      service: "Service",
      from: "From",
      fromDefault: "Tbilisi Airport (TBS)",
      to: "To",
      toDefault: "Tbilisi city center",
      date: "Date & time",
      vehicle: "Vehicle",
      passengers: "Passengers",
      luggage: "Luggage",
      flight: "Flight number",
      flightPh: "e.g. LH 2556 (optional)",
      meetGreet: "Meet & greet in arrivals with a personalised name sign",
      fullName: "Full name",
      phone: "Phone / WhatsApp",
      email: "Email (optional)",
      notes: "Notes",
      notesPh: "Child seat, extra stops, language preference…",
    },
    summary: {
      title: "Journey summary",
      route: "Route",
      when: "When",
      vehicle: "Vehicle",
      party: "Party",
      paxUnit: "passengers",
      bagsUnit: "bags",
      estimatedRate: "Reference tariff",
      onRequest: "Confirmed on booking",
    },
    buttons: {
      back: "Back",
      continue: "Continue",
      send: "Send request",
      sending: "Sending…",
      whatsapp: "Book on WhatsApp",
      continueWhatsapp: "Continue on WhatsApp",
      newRequest: "New request",
    },
    errors: {
      pickupRequired: "Pickup location is required",
      dropoffRequired: "Drop-off location is required",
      dateRequired: "Date & time is required",
      nameRequired: "Full name is required",
      phoneRequired: "Phone or WhatsApp number is required",
      invalidEmail: "Please enter a valid email address",
      fallbackWhatsapp: "Could not save right now — continuing on WhatsApp.",
    },
    success: {
      title: "Request received",
      thankYou: "Thank you,",
      body: "We have your journey details and will confirm availability and final fare by phone or WhatsApp shortly.",
      toast: "Reservation request received. We typically reply within 15 minutes.",
    },
    whatsappTemplate: {
      intro: "Hello PrimeCarGeo, I'd like to book a chauffeur:",
      vehicle: "Vehicle",
      pickup: "Pickup",
      dropoff: "Drop-off",
      when: "When",
      passengers: "Passengers",
      closing: "Please confirm availability and rate. Thank you.",
      quickAsk: "Hello PrimeCarGeo, I'd like to ask about a chauffeur booking.",
    },
  },
  fleet: {
    eyebrow: "The Fleet",
    title: "A black garage curated for arrival",
    lede: "Five all-black Mercedes-Benz vehicles — recent model years, maintained for executive comfort, and driven by English-speaking chauffeurs in tailored attire.",
    pax: "guests",
    bags: "bags",
    airportLabel: "TBS Airport (one-way)",
    hourlyLabel: "Hourly hire",
    hourlyMin: "min. 3 h",
    dayLabel: "Full day",
    dayHours: "8–9 h",
    extraHourLabel: "Extra hour",
    requestVehicle: "Request this vehicle",
    indicativeNote: "Confirmed in writing prior to dispatch. No surge or night surcharge.",
    selectModel: "Select vehicle",
  },
  services: {
    eyebrow: "Services",
    title: "Beyond the transfer.",
    items: [
      {
        id: "airport",
        title: "Airport transfers",
        description: "Door-to-door arrivals and departures at TBS, KUT, and BUS with live flight tracking and fixed rates.",
      },
      {
        id: "executive",
        title: "Executive travel",
        description: "Hourly and full-day chauffeur at your disposal for meetings, roadshows, and diplomatic visits.",
      },
      {
        id: "tours",
        title: "Private tours",
        description: "Caucasus, Kazbegi, Vardzia, and Svaneti — bespoke multi-day itineraries with a dedicated driver.",
      },
      {
        id: "wine",
        title: "Wine excursions",
        description: "Curated Kakheti routes featuring heritage estates, qvevri cellars, and private tastings.",
      },
      {
        id: "events",
        title: "Events & weddings",
        description: "Bridal flagships, guest shuttles, and coordinated VIP arrivals for private celebrations.",
      },
      {
        id: "concierge",
        title: "Concierge",
        description: "Restaurant reservations, private aviation, and hotel coordination — one direct contact.",
      },
    ],
  },
  airport: {
    eyebrow: "Airport transfers",
    title: "Fixed rates. Flights tracked. Nothing to chase.",
    lede: "Your chauffeur monitors your flight in real time, waits up to 60 minutes after landing at no extra charge, and meets you in arrivals with a personalised sign.",
    features: [
      "60 min complimentary waiting after landing",
      "Meet & greet in arrivals with name sign",
      "Child seats available on request",
      "Chilled bottled water & onboard Wi-Fi",
    ],
    cta: "Reserve airport transfer",
    rateCardTitle: "Tbilisi Airport (TBS) Fixed Fares",
    rateCardSubtitle: "One-way transfer between TBS and any Tbilisi address",
    oneWay: "each way",
    upToGuests: "up to {n} guests",
  },
  destinations: {
    eyebrow: "Destinations",
    title: "Georgia curated, chauffeured end to end.",
    cta: "Request this route",
    items: [
      {
        id: "tbilisi",
        name: "Tbilisi",
        tag: "The capital",
        description: "Old Town, sulfur baths, Rustaveli Avenue — seamless airport arrivals and evening city disposal.",
        duration: "In-city from TBS Airport",
        routeFrom: "Tbilisi Airport (TBS)",
        routeTo: "Tbilisi city center",
        image: "/images/dest-tbilisi.jpg",
      },
      {
        id: "kazbegi",
        name: "Kazbegi",
        tag: "The Caucasus",
        description: "Gergeti Trinity Church, Dariali Gorge, and Gudauri mountain pass in composed comfort.",
        duration: "≈ 2.5 h from Tbilisi",
        routeFrom: "Tbilisi",
        routeTo: "Kazbegi (Stepantsminda)",
        image: "/images/dest-kazbegi.jpg",
      },
      {
        id: "kakheti",
        name: "Kakheti",
        tag: "Wine country",
        description: "Sighnaghi, Telavi, historic qvevri cellars, and unhurried private vineyard tastings.",
        duration: "≈ 2.5 h from Tbilisi",
        routeFrom: "Tbilisi",
        routeTo: "Kakheti Wine Region",
        image: "/images/dest-kakheti.jpg",
      },
      {
        id: "borjomi",
        name: "Borjomi",
        tag: "Mineral springs",
        description: "Borjomi-Kharagauli national park, Bakuriani alpine slopes, and Likani heritage retreats.",
        duration: "≈ 2 h from Tbilisi",
        routeFrom: "Tbilisi",
        routeTo: "Borjomi",
        image: "/images/dest-borjomi.jpg",
      },
      {
        id: "batumi",
        name: "Batumi",
        tag: "Black Sea",
        description: "Black Sea Boulevard, coastal resorts, and private cross-country transfers from Tbilisi.",
        duration: "≈ 5 h from Tbilisi",
        routeFrom: "Tbilisi",
        routeTo: "Batumi",
        image: "/images/dest-batumi.jpg",
      },
    ],
  },
  pricing: {
    eyebrow: "Tariffs & Routes",
    title: "Transparent rates. Confirmed before dispatch.",
    lede: "All tariffs are published in Georgian Lari (GEL) per vehicle with chauffeur included. Switch currency for live reference equivalents.",
    note: "Intercity transfers (Batumi, Kazbegi, Kakheti) and multi-day itineraries are quoted individually prior to confirmation.",
    liveRatePrefix: "Live reference rate via Frankfurter",
    fallbackRateNote: "Indicative currency conversion — billed or confirmed in GEL",
    columns: {
      vehicle: "Vehicle",
      guests: "Guests",
      airport: "Airport (TBS)",
      hourly: "Hour (min. 3)",
      fullDay: "Day (8–9 h)",
      extraHour: "Extra hour",
      action: "Reserve",
    },
    intercityTitle: "Intercity & Multi-Day Journeys",
    intercitySubtitle: "Door-to-door across Georgia — tailored to your schedule and confirmed in writing.",
    intercityRoutes: [
      { from: "Tbilisi", to: "Kazbegi", duration: "≈ 2.5 h", note: "Day charter or one-way" },
      { from: "Tbilisi", to: "Kakheti Wine Region", duration: "≈ 2.5 h", note: "Private cellar circuit" },
      { from: "Tbilisi", to: "Batumi", duration: "≈ 5 h", note: "Cross-country transfer" },
      { from: "Multi-day", to: "Private Georgia Tour", duration: "Custom", note: "Dedicated chauffeur" },
    ],
    requestQuote: "Request quote",
    customQuoteLabel: "Custom quote",
  },
  why: {
    eyebrow: "Why PrimeCarGeo",
    title: "The difference is in what never goes wrong.",
    items: [
      {
        title: "Punctual by design",
        description: "Flights tracked in real time, 60 minutes of complimentary waiting, and a chauffeur on site before you land.",
      },
      {
        title: "Experienced chauffeurs",
        description: "Professional chauffeurs in tailored attire — never an ordinary app-based ride-share.",
      },
      {
        title: "Fixed, clear pricing",
        description: "The rate confirmed in writing at booking is the rate you pay. No surge, no night surcharge, no detour billing.",
      },
      {
        title: "English & Russian spoken",
        description: "Clear communication from first WhatsApp message to final drop-off, 24 hours a day.",
      },
      {
        title: "Georgia end to end",
        description: "Tbilisi, Kutaisi, Batumi, Kazbegi, Kakheti, and Svaneti — one trusted operator for the whole itinerary.",
      },
      {
        title: "One point of contact",
        description: "A dedicated coordinator who knows your flight, preferences, and schedule directly on WhatsApp.",
      },
    ],
  },
  corporate: {
    eyebrow: "Corporate",
    title: "Ground transport your executives never have to think about.",
    lede: "Structured for companies, hotels, diplomatic missions, and event agencies seeking standing executive mobility across Georgia. One account, one invoice, one standard.",
    points: [
      "Monthly consolidated invoicing in GEL, USD, or EUR",
      "Priority dispatch for board members and delegations",
      "Named account coordinator with a direct WhatsApp line",
      "Hotel, conference, and roadshow logistics handled end to end",
    ],
    fields: {
      company: "Company",
      contactName: "Contact name",
      workEmail: "Work email",
      phone: "Phone / WhatsApp",
      monthlyRides: "Estimated rides per month",
      requirements: "Requirements",
      requirementsPh: "Routes, vehicle preferences, billing entity…",
    },
    submit: "Request corporate account",
    submitting: "Sending…",
    successTitle: "Enquiry received",
    successBody: "We will send corporate account terms and a rate card within one business day.",
    errorText: "Could not send right now. Please contact us directly.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Everything you might want to know.",
    items: [
      {
        q: "How do I book a ride?",
        a: "Submit the 3-step booking request above, message us on WhatsApp, or use the concierge contact form. Our coordinator confirms vehicle availability and final fare personally, 24/7.",
      },
      {
        q: "Are prices really fixed?",
        a: "Yes. Airport transfers in Tbilisi, hourly hire, and full-day charters follow our published tariffs, and intercity quotes are confirmed in writing before dispatch — no surge or night surcharges.",
      },
      {
        q: "Do you track my flight?",
        a: "Every airport transfer is monitored in real time. If your flight lands early or late, your chauffeur adjusts automatically — 60 minutes of complimentary wait time are included.",
      },
      {
        q: "Which vehicles do you operate?",
        a: "An all-black, recent-model Mercedes-Benz fleet: 2026 & 2025 V-Class, 2026 S-Class, 2026 Maybach S-Class, and 2026 Maybach EQS 680 SUV. Every vehicle is fully insured and immaculately prepared.",
      },
      {
        q: "Do your chauffeurs speak English?",
        a: "Yes — all PrimeCarGeo chauffeurs speak English, and Russian- or Georgian-speaking chauffeurs are available across every route.",
      },
      {
        q: "Can you handle multi-day itineraries across Georgia?",
        a: "Yes — we coordinate multi-day private tours across Kazbegi, Kakheti, Borjomi, Batumi, and Svaneti with hotel and restaurant alignment and a dedicated chauffeur.",
      },
    ],
  },
  contact: {
    eyebrow: "Concierge",
    title: "Tell us where you're going. We'll handle the rest.",
    label247: "24/7 Dispatch",
    labelEmail: "Email",
    labelBased: "Based in",
    basedValue: "Tbilisi, Georgia · serving nationwide",
    fields: {
      name: "Full name",
      email: "Email",
      phone: "Phone / WhatsApp",
      journey: "Your journey",
      journeyPh: "Pickup, drop-off, dates, passengers, special requests…",
    },
    send: "Send to Concierge",
    sending: "Sending…",
    success: "Message sent — we'll be in touch shortly.",
    error: "Unable to send right now. Please message us on WhatsApp.",
  },
  footer: {
    tagline: "Luxury black Mercedes-Benz chauffeur service and airport transfers across Georgia. Concierge-grade detail.",
    explore: "Explore",
    contact: "Contact",
    legal: "Legal",
    privacy: "Privacy Policy",
    based: "Tbilisi · Georgia",
    rights: "All rights reserved.",
    crafted: "Crafted for those who notice details.",
  },
  privacy: {
    title: "Privacy Policy",
    updated: "Last updated: November 28, 2026",
    backHome: "Return to Home",
    sections: [
      {
        heading: "1. Information We Collect",
        body: "When you submit a reservation request, corporate enquiry, or concierge message, PrimeCarGeo collects the details you voluntarily provide — including your name, phone/WhatsApp number, email address, flight number, pickup/drop-off locations, and trip notes.",
      },
      {
        heading: "2. How We Use Your Data",
        body: "We use your contact and journey information solely to coordinate chauffeur dispatch, monitor flight arrivals, provide fixed-rate quotes, and communicate with you via phone, WhatsApp, or email. We never sell or rent your personal data to third parties.",
      },
      {
        heading: "3. Data Retention & Access",
        body: "Booking records are retained only as long as necessary to fulfill your trip, handle corporate invoicing, and meet legal obligations. You may request access to, correction of, or deletion of your personal details at any time by contacting our concierge email.",
      },
      {
        heading: "4. Cookies & Preferences",
        body: "This website stores only essential functional preferences (such as your chosen language and display currency) and secure administrator session cookies on the staff portal.",
      },
    ],
  },
  notFound: {
    code: "404",
    title: "Page not found",
    cta: "Return to Home",
  },
};

const ru: Dictionary = {
  meta: {
    title: "PrimeCarGeo | Премиальный автосервис Mercedes-Benz с водителем в Грузии",
    description:
      "Чёрные автомобили Mercedes-Benz с личным водителем в Тбилиси и по всей Грузии. Фиксированные трансферы из аэропорта TBS, Maybach S-Class, EQS SUV, S-Class и V-Class 24/7.",
  },
  nav: {
    fleet: "Автопарк",
    airport: "Аэропорт",
    destinations: "Направления",
    services: "Услуги",
    pricing: "Тарифы",
    corporate: "Корпоративным",
    contact: "Контакты",
    menuOpen: "Открыть меню",
    menuClose: "Закрыть меню",
    bookNow: "Заказать",
    reserveRide: "Заказать поездку",
    whatsappConcierge: "WhatsApp консьерж",
    currencyNote: "Валюта",
  },
  hero: {
    eyebrow: "Личный водитель · Грузия",
    titleLine1: "Прибывайте",
    titleQuietly: "тихо.",
    titleLine2: "Путешествуйте",
    titleBeautifully: "красиво.",
    lede: "Чёрные Mercedes-Benz с личным водителем для трансферов из аэропорта Тбилиси, деловых поездок и индивидуальных маршрутов по всей Грузии — от столицы до вершин Кавказа.",
    imageAlt: "Чёрный Mercedes-Benz V-Class для поездок с водителем в Тбилиси",
    pillars: {
      flight: "Отслеживание рейсов",
      meet: "Встреча с табличкой",
      price: "Фиксированная цена",
      support: "Поддержка 24/7",
    },
  },
  booking: {
    eyebrow: "Бронирование",
    title: "Закажите автомобиль с водителем",
    lede: "Оставьте заявку меньше чем за минуту. Координатор лично подтвердит автомобиль, маршрут и итоговую стоимость — без скрытых доплат и ночных наценок.",
    steps: {
      journey: "Маршрут",
      vehicle: "Автомобиль",
      details: "Контакты",
    },
    services: {
      city: "Городской трансфер",
      airport: "Трансфер из аэропорта",
      hourly: "Почасовая аренда",
      tour: "Частный тур",
      corporate: "Корпоративная поездка",
    },
    fields: {
      service: "Формат услуги",
      from: "Откуда",
      fromDefault: "Аэропорт Тбилиси (TBS)",
      to: "Куда",
      toDefault: "Центр Тбилиси",
      date: "Дата и время",
      vehicle: "Автомобиль",
      passengers: "Пассажиры",
      luggage: "Багаж",
      flight: "Номер рейса",
      flightPh: "Например, LH 2556 (необязательно)",
      meetGreet: "Встреча в зоне прилёта с именной табличкой",
      fullName: "Имя и фамилия",
      phone: "Телефон / WhatsApp",
      email: "Email (необязательно)",
      notes: "Комментарий",
      notesPh: "Детское кресло, остановки, пожелания к языку водителя…",
    },
    summary: {
      title: "Детали заявки",
      route: "Маршрут",
      when: "Когда",
      vehicle: "Автомобиль",
      party: "Состав",
      paxUnit: "пасс.",
      bagsUnit: "мест багажа",
      estimatedRate: "Базовый тариф",
      onRequest: "Подтверждается при бронировании",
    },
    buttons: {
      back: "Назад",
      continue: "Далее",
      send: "Отправить заявку",
      sending: "Отправка…",
      whatsapp: "Написать в WhatsApp",
      continueWhatsapp: "Продолжить в WhatsApp",
      newRequest: "Новая заявка",
    },
    errors: {
      pickupRequired: "Укажите адрес подачи",
      dropoffRequired: "Укажите пункт назначения",
      dateRequired: "Выберите дату и время",
      nameRequired: "Укажите имя и фамилию",
      phoneRequired: "Укажите телефон или WhatsApp",
      invalidEmail: "Введите корректный email",
      fallbackWhatsapp: "Не удалось сохранить заявку — открываем WhatsApp.",
    },
    success: {
      title: "Заявка принята",
      thankYou: "Спасибо,",
      body: "Мы получили детали вашей поездки и в ближайшее время подтвердим подачу и стоимость по телефону или в WhatsApp.",
      toast: "Заявка получена. Обычно отвечаем в течение 15 минут.",
    },
    whatsappTemplate: {
      intro: "Здравствуйте, PrimeCarGeo! Хочу заказать автомобиль с водителем:",
      vehicle: "Автомобиль",
      pickup: "Подача",
      dropoff: "Назначение",
      when: "Дата и время",
      passengers: "Пассажиры",
      closing: "Прошу подтвердить наличие и стоимость. Спасибо.",
      quickAsk: "Здравствуйте, PrimeCarGeo! Хочу уточнить бронирование автомобиля с водителем.",
    },
  },
  fleet: {
    eyebrow: "Автопарк",
    title: "Чёрный автопарк, созданный для безупречного прибытия",
    lede: "Пять чёрных автомобилей Mercedes-Benz последних поколений — полная страховка и профессиональные водители в костюмах со знанием английского и русского языков.",
    pax: "пасс.",
    bags: "багажа",
    airportLabel: "Аэропорт TBS (в одну сторону)",
    hourlyLabel: "Почасовая аренда",
    hourlyMin: "мин. 3 ч",
    dayLabel: "Полный день",
    dayHours: "8–9 ч",
    extraHourLabel: "Доп. час",
    requestVehicle: "Выбрать этот автомобиль",
    indicativeNote: "Стоимость подтверждается письменно до подачи. Без ночных и пиковых наценок.",
    selectModel: "Выберите модель",
  },
  services: {
    eyebrow: "Услуги",
    title: "Больше, чем просто трансфер.",
    items: [
      {
        id: "airport",
        title: "Трансферы из аэропорта",
        description: "Подача от двери до двери в аэропортах Тбилиси (TBS), Кутаиси (KUT) и Батуми (BUS) с контролем рейса.",
      },
      {
        id: "executive",
        title: "Деловые поездки",
        description: "Почасовая и дневная аренда автомобиля с водителем для переговоров, форумов и дипломатических визитов.",
      },
      {
        id: "tours",
        title: "Частные туры",
        description: "Казбеги, Вардзиа, Сванетия — индивидуальные многодневные маршруты с персональным водителем.",
      },
      {
        id: "wine",
        title: "Винные экскурсии",
        description: "Выверенные маршруты по Кахетии с посещением шато, квеври-погребов и закрытых дегустаций.",
      },
      {
        id: "events",
        title: "Мероприятия и свадьбы",
        description: "Флагманские автомобили для торжеств, трансферы гостей и координация VIP-прибытий.",
      },
      {
        id: "concierge",
        title: "Консьерж-поддержка",
        description: "Бронирование ресторанов, частной авиации и координация отелей через единого координатора.",
      },
    ],
  },
  airport: {
    eyebrow: "Трансферы из аэропорта",
    title: "Фиксированные тарифы. Контроль рейса. Никакой суеты.",
    lede: "Водитель отслеживает ваш рейс в реальном времени, бесплатно ожидает до 60 минут после посадки и встречает в зоне прилёта с именной табличкой.",
    features: [
      "60 минут бесплатного ожидания после посадки",
      "Встреча в зале прилёта с именной табличкой",
      "Детские кресла по предварительному запросу",
      "Охлаждённая вода и Wi-Fi в салоне",
    ],
    cta: "Заказать трансфер в аэропорт",
    rateCardTitle: "Фиксированные тарифы · Аэропорт Тбилиси (TBS)",
    rateCardSubtitle: "Поездка в одну сторону между TBS и любым адресом в Тбилиси",
    oneWay: "в одну сторону",
    upToGuests: "до {n} гостей",
  },
  destinations: {
    eyebrow: "Направления",
    title: "Вся Грузия в комфорте первого класса.",
    cta: "Запросить маршрут",
    items: [
      {
        id: "tbilisi",
        name: "Тбилиси",
        tag: "Столица",
        description: "Старый город, серные бани, проспект Руставели — встречи в аэропорту и вечернее сопровождение.",
        duration: "По городу из аэропорта TBS",
        routeFrom: "Аэропорт Тбилиси (TBS)",
        routeTo: "Центр Тбилиси",
        image: "/images/dest-tbilisi.jpg",
      },
      {
        id: "kazbegi",
        name: "Казбеги",
        tag: "Большой Кавказ",
        description: "Троицкая церковь Гергети, Дарьяльское ущелье и горный перевал Гудаури без лишней усталости.",
        duration: "≈ 2,5 ч из Тбилиси",
        routeFrom: "Тбилиси",
        routeTo: "Казбеги (Степанцминда)",
        image: "/images/dest-kazbegi.jpg",
      },
      {
        id: "kakheti",
        name: "Кахетия",
        tag: "Винный край",
        description: "Сигнахи, Телави, старинные квеври-погреба и неспешные дегустации на частных винодельнях.",
        duration: "≈ 2,5 ч из Тбилиси",
        routeFrom: "Тбилиси",
        routeTo: "Винный регион Кахетия",
        image: "/images/dest-kakheti.jpg",
      },
      {
        id: "borjomi",
        name: "Боржоми",
        tag: "Минеральные источники",
        description: "Боржоми-Харагаульский национальный парк, горный Бакуриани и исторические усадьбы.",
        duration: "≈ 2 ч из Тбилиси",
        routeFrom: "Тбилиси",
        routeTo: "Боржоми",
        image: "/images/dest-borjomi.jpg",
      },
      {
        id: "batumi",
        name: "Батуми",
        tag: "Чёрное море",
        description: "Приморский бульвар, прибрежные отели и прямые междугородние поездки из Тбилиси.",
        duration: "≈ 5 ч из Тбилиси",
        routeFrom: "Тбилиси",
        routeTo: "Батуми",
        image: "/images/dest-batumi.jpg",
      },
    ],
  },
  pricing: {
    eyebrow: "Тарифы и маршруты",
    title: "Прозрачные цены, подтверждённые до подачи.",
    lede: "Все тарифы указаны в грузинских лари (GEL) за автомобиль с водителем. Переключайте валюту для актуального ориентира по курсу.",
    note: "Междугородние переезды (Батуми, Казбеги, Кахетия) и многодневные туры рассчитываются индивидуально до подтверждения.",
    liveRatePrefix: "Актуальный курс Frankfurter",
    fallbackRateNote: "Ориентировочный пересчёт — расчёт фиксируется в GEL",
    columns: {
      vehicle: "Автомобиль",
      guests: "Гости",
      airport: "Аэропорт (TBS)",
      hourly: "Час (мин. 3)",
      fullDay: "День (8–9 ч)",
      extraHour: "Доп. час",
      action: "Заказ",
    },
    intercityTitle: "Междугородние и многодневные поездки",
    intercitySubtitle: "От двери до двери по всей Грузии — точная цена фиксируется письменно до выезда.",
    intercityRoutes: [
      { from: "Тбилиси", to: "Казбеги", duration: "≈ 2,5 ч", note: "Дневной выезд или трансфер" },
      { from: "Тбилиси", to: "Кахетия", duration: "≈ 2,5 ч", note: "Индивидуальный винный тур" },
      { from: "Тбилиси", to: "Батуми", duration: "≈ 5 ч", note: "Междугородний трансфер" },
      { from: "Многодневный", to: "Тур по Грузии", duration: "По графику", note: "Персональный водитель" },
    ],
    requestQuote: "Запросить расчёт",
    customQuoteLabel: "По запросу",
  },
  why: {
    eyebrow: "Почему PrimeCarGeo",
    title: "Разница заметна там, где всё идёт по плану.",
    items: [
      {
        title: "Пунктуальность по стандарту",
        description: "Контроль рейса в реальном времени, 60 минут бесплатного ожидания и подача заранее.",
      },
      {
        title: "Проверенные водители",
        description: "Лицензированные профессионалы в деловом костюме — никакой случайности уровня агрегаторов.",
      },
      {
        title: "Фиксированный расчёт",
        description: "Подтверждённая сумма не меняется в пути. Без ночных коэффициентов и доплат за пробки.",
      },
      {
        title: "Свободное общение",
        description: "Водители и координаторы свободно говорят на английском, русском и грузинском языках 24/7.",
      },
      {
        title: "Вся Грузия под ключ",
        description: "Тбилиси, Кутаиси, Батуми, Казбеги, Кахетия и Сванетия — единый оператор на весь маршрут.",
      },
      {
        title: "Один координатор",
        description: "Персональный менеджер в WhatsApp, который знает ваш рейс, маршрут и предпочтения.",
      },
    ],
  },
  corporate: {
    eyebrow: "Корпоративным клиентам",
    title: "Транспортная логистика, о которой руководителям не нужно думать.",
    lede: "Корпоративное транспортное обслуживание для компаний, отелей, дипломатических миссий и event-агентств по всей Грузии. Один договор, единый счёт и неизменный стандарт.",
    points: [
      "Консолидированный ежемесячный счёт в GEL, USD или EUR",
      "Приоритетная подача для руководства и делегаций",
      "Выделенный координатор с прямой линией в WhatsApp",
      "Полное сопровождение конференций, отелей и роуд-шоу",
    ],
    fields: {
      company: "Компания",
      contactName: "Контактное лицо",
      workEmail: "Рабочий email",
      phone: "Телефон / WhatsApp",
      monthlyRides: "Поездок в месяц (примерно)",
      requirements: "Пожелания",
      requirementsPh: "Маршруты, классы авто, реквизиты компании…",
    },
    submit: "Запросить корпоративный счёт",
    submitting: "Отправка…",
    successTitle: "Запрос получен",
    successBody: "Мы направим условия корпоративного обслуживания и тарифную карту в течение одного рабочего дня.",
    errorText: "Не удалось отправить запрос. Пожалуйста, свяжитесь с нами по email или WhatsApp.",
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    title: "Всё, что важно знать перед поездкой.",
    items: [
      {
        q: "Как оформить заказ?",
        a: "Заполните 3-шаговую форму наверху страницы, напишите в WhatsApp или отправьте запрос консьержу ниже. Координатор подтвердит автомобиль и стоимость в течение нескольких минут, 24/7.",
      },
      {
        q: "Цены действительно фиксированные?",
        a: "Да. Тарифы по Тбилиси, почасовой аренде и полному дню строго соответствуют таблице, а междугородние маршруты фиксируются письменно до выезда — без скрытых доплат.",
      },
      {
        q: "Вы отслеживаете задержки рейсов?",
        a: "Да, мы отслеживаем каждый прилёт в реальном времени. Если рейс прибудет раньше или позже, водитель скорректирует время подачи автоматически, а 60 минут ожидания включены в стоимость.",
      },
      {
        q: "Какие автомобили входят в автопарк?",
        a: "Только чёрные Mercedes-Benz свежих модельных годов: V-Class (2025 и 2026), S-Class (2026), Maybach S-Class (2026) и электрический Maybach EQS 680 SUV (2026).",
      },
      {
        q: "На каких языках говорят водители?",
        a: "Все водители PrimeCarGeo владеют английским языком, а также доступны русскоязычные и грузиноязычные водители.",
      },
      {
        q: "Организуете ли вы многодневные туры по Грузии?",
        a: "Да — мы сопровождаем многодневные индивидуальные маршруты по Казбеги, Кахетии, Боржоми, Батуми и Сванетии с координацией отелей и ресторанов.",
      },
    ],
  },
  contact: {
    eyebrow: "Консьерж",
    title: "Сообщите маршрут — остальное мы возьмём на себя.",
    label247: "Диспетчерская 24/7",
    labelEmail: "Email",
    labelBased: "География",
    basedValue: "Тбилиси, Грузия · работаем по всей стране",
    fields: {
      name: "Имя и фамилия",
      email: "Email",
      phone: "Телефон / WhatsApp",
      journey: "Детали поездки",
      journeyPh: "Откуда, куда, даты, количество пассажиров, особые пожелания…",
    },
    send: "Отправить консьержу",
    sending: "Отправка…",
    success: "Сообщение отправлено — мы скоро свяжемся с вами.",
    error: "Ошибка отправки. Пожалуйста, напишите нам в WhatsApp.",
  },
  footer: {
    tagline: "Премиальный сервис чёрных Mercedes-Benz с водителем и трансферы из аэропорта по всей Грузии.",
    explore: "Разделы",
    contact: "Контакты",
    legal: "Документы",
    privacy: "Политика конфиденциальности",
    based: "Тбилиси · Грузия",
    rights: "Все права защищены.",
    crafted: "Создано для тех, кто ценит детали.",
  },
  privacy: {
    title: "Политика конфиденциальности",
    updated: "Обновлено: 28 ноября 2026",
    backHome: "На главную",
    sections: [
      {
        heading: "1. Какие данные мы собираем",
        body: "При отправке заявки на бронирование, корпоративного запроса или сообщения консьержу PrimeCarGeo сохраняет данные, которые вы указываете добровольно: имя, телефон/WhatsApp, email, номер рейса, маршрут и комментарии к поездке.",
      },
      {
        heading: "2. Как используются данные",
        body: "Контактная информация и детали маршрута используются исключительно для организации подачи автомобиля, отслеживания рейса, расчёта стоимости и связи с вами. Мы не передаём и не продаём персональные данные третьим лицам.",
      },
      {
        heading: "3. Хранение и удаление данных",
        body: "Заявки хранятся только в течение срока, необходимого для выполнения поездки и корпоративного документооборота. Вы можете запросить обновление или удаление ваших данных в любой момент по контактному email.",
      },
      {
        heading: "4. Файлы cookie",
        body: "Сайт использует только технические cookie для сохранения выбранного языка, валюты и авторизации сотрудников в панели управления.",
      },
    ],
  },
  notFound: {
    code: "404",
    title: "Страница не найдена",
    cta: "Вернуться на главную",
  },
};

const ka: Dictionary = {
  meta: {
    title: "PrimeCarGeo | პრემიუმ Mercedes-Benz მძღოლის სერვისი და აეროპორტის ტრანსფერები საქართველოში",
    description:
      "შავი Mercedes-Benz ავტომობილები პერსონალური მძღოლით თბილისსა და მთელ საქართველოში. ფიქსირებული ტრანსფერი TBS აეროპორტიდან, Maybach S-Class, EQS SUV, S-Class და V-Class 24/7.",
  },
  nav: {
    fleet: "ავტოპარკი",
    airport: "აეროპორტი",
    destinations: "მიმართულებები",
    services: "სერვისები",
    pricing: "ტარიფები",
    corporate: "კორპორაციული",
    contact: "კონტაქტი",
    menuOpen: "მენიუს გახსნა",
    menuClose: "მენიუს დახურვა",
    bookNow: "დაჯავშნა",
    reserveRide: "მგზავრობის დაჯავშნა",
    whatsappConcierge: "WhatsApp კონსიერჟი",
    currencyNote: "ვალუტა",
  },
  hero: {
    eyebrow: "პერსონალური მძღოლი · საქართველო",
    titleLine1: "ჩამოფრინდით",
    titleQuietly: "მშვიდად.",
    titleLine2: "იმგზავრეთ",
    titleBeautifully: "დახვეწილად.",
    lede: "შავი Mercedes-Benz ავტომობილები პერსონალური მძღოლით — თბილისის აეროპორტის ტრანსფერები, საქმიანი შეხვედრები და ინდივიდუალური მოგზაურობები მთელ საქართველოში.",
    imageAlt: "შავი Mercedes-Benz V-Class პრემიუმ მძღოლის სერვისისთვის თბილისში",
    pillars: {
      flight: "რეისის მონიტორინგი",
      meet: "დახვედრა აბრით",
      price: "ფიქსირებული ფასი",
      support: "მხარდაჭერა 24/7",
    },
  },
  booking: {
    eyebrow: "დაჯავშნა",
    title: "დაჯავშნეთ პერსონალური მძღოლი",
    lede: "გაგზავნეთ ჯავშნის მოთხოვნა ერთ წუთზე ნაკლებ დროში. კოორდინატორი პირადად დაგიდასტურებთ ავტომობილს, მარშრუტსა და საბოლოო ტარიფს — ფარული დანამატების გარეშე.",
    steps: {
      journey: "მარშრუტი",
      vehicle: "ავტომობილი",
      details: "დეტალები",
    },
    services: {
      city: "საქალაქო ტრანსფერი",
      airport: "აეროპორტის ტრანსფერი",
      hourly: "საათობრივი დაქირავება",
      tour: "კერძო ტური",
      corporate: "კორპორაციული",
    },
    fields: {
      service: "მომსახურების ტიპი",
      from: "საიდან",
      fromDefault: "თბილისის აეროპორტი (TBS)",
      to: "საით",
      toDefault: "თბილისის ცენტრი",
      date: "თარიღი და დრო",
      vehicle: "ავტომობილი",
      passengers: "მგზავრები",
      luggage: "ბარგი",
      flight: "რეისის ნომერი",
      flightPh: "მაგ. LH 2556 (არასავალდებულო)",
      meetGreet: "აეროპორტში დახვედრა პერსონალური სახელობითი აბრით",
      fullName: "სახელი და გვარი",
      phone: "ტელეფონი / WhatsApp",
      email: "ელ. ფოსტა (არასავალდებულო)",
      notes: "შენიშვნები",
      notesPh: "საბავშვო სავარძელი, დამატებითი გაჩერებები, ენის არჩევანი…",
    },
    summary: {
      title: "ჯავშნის შეჯამება",
      route: "მარშრუტი",
      when: "დრო",
      vehicle: "ავტომობილი",
      party: "რაოდენობა",
      paxUnit: "მგზავრი",
      bagsUnit: "ბარგი",
      estimatedRate: "საბაზისო ტარიფი",
      onRequest: "დადასტურდება ჯავშნისას",
    },
    buttons: {
      back: "უკან",
      continue: "გაგრძელება",
      send: "მოთხოვნის გაგზავნა",
      sending: "იგზავნება…",
      whatsapp: "დაჯავშნა WhatsApp-ით",
      continueWhatsapp: "გაგრძელება WhatsApp-ში",
      newRequest: "ახალი მოთხოვნა",
    },
    errors: {
      pickupRequired: "მიუთითეთ გამგზავრების ადგილი",
      dropoffRequired: "მიუთითეთ დანიშნულების ადგილი",
      dateRequired: "აირჩიეთ თარიღი და დრო",
      nameRequired: "მიუთითეთ სახელი და გვარი",
      phoneRequired: "მიუთითეთ ტელეფონი ან WhatsApp",
      invalidEmail: "შეიყვანეთ სწორი ელ. ფოსტის მისამართი",
      fallbackWhatsapp: "მოთხოვნის შენახვა ვერ მოხერხდა — გადავდივართ WhatsApp-ზე.",
    },
    success: {
      title: "მოთხოვნა მიღებულია",
      thankYou: "გმადლობთ,",
      body: "თქვენი მგზავრობის დეტალები მიღებულია. ჩვენი კოორდინატორი მალე დაგიდასტურებთ ჯავშანსა და ფასს ტელეფონით ან WhatsApp-ით.",
      toast: "ჯავშნის მოთხოვნა მიღებულია. ვპასუხობთ დაახლოებით 15 წუთში.",
    },
    whatsappTemplate: {
      intro: "გამარჯობა, PrimeCarGeo! მსურს პერსონალური მძღოლის დაჯავშნა:",
      vehicle: "ავტომობილი",
      pickup: "საიდან",
      dropoff: "საით",
      when: "თარიღი და დრო",
      passengers: "მგზავრები",
      closing: "გთხოვთ დამიდასტუროთ თავისუფალი დრო და ტარიფი. გმადლობთ.",
      quickAsk: "გამარჯობა, PrimeCarGeo! მსურს ინფორმაციის მიღება მძღოლის მომსახურებაზე.",
    },
  },
  fleet: {
    eyebrow: "ავტოპარკი",
    title: "შავი Mercedes-Benz ავტოპარკი პრესტიჟული ჩამოსვლისთვის",
    lede: "ხუთი ახალი თაობის შავი Mercedes-Benz — სრულად დაზღვეული, კლასიკურ კოსტიუმში ჩაცმული, ინგლისურენოვანი და რუსულენოვანი პროფესიონალი მძღოლებით.",
    pax: "მგზავრი",
    bags: "ბარგი",
    airportLabel: "TBS აეროპორტი (ერთი გზა)",
    hourlyLabel: "საათობრივი ტარიფი",
    hourlyMin: "მინ. 3 სთ",
    dayLabel: "სრული დღე",
    dayHours: "8–9 სთ",
    extraHourLabel: "დამატებითი საათი",
    requestVehicle: "ამ ავტომობილის არჩევა",
    indicativeNote: "ფასი წინასწარ დასტურდება წერილობით. ღამისა და პიკის დანამატების გარეშე.",
    selectModel: "აირჩიეთ მოდელი",
  },
  services: {
    eyebrow: "სერვისები",
    title: "მეტი, ვიდრე მხოლოდ ტრანსფერი.",
    items: [
      {
        id: "airport",
        title: "აეროპორტის ტრანსფერები",
        description: "კარიდან კარამდე მომსახურება თბილისის (TBS), ქუთაისის (KUT) და ბათუმის (BUS) აეროპორტებში რეისის მონიტორინგით.",
      },
      {
        id: "executive",
        title: "ბიზნეს მგზავრობა",
        description: "საათობრივი და დღიური მომსახურება საქმიანი შეხვედრებისთვის, კონფერენციებისა და დიპლომატიური ვიზიტებისთვის.",
      },
      {
        id: "tours",
        title: "კერძო ტურები",
        description: "ყაზბეგი, ვარძია, სვანეთი — ინდივიდუალური მრავალდღიანი მარშრუტები პერსონალური მძღოლით.",
      },
      {
        id: "wine",
        title: "ღვინის ტურები",
        description: "კახეთის შერჩეული მარშრუტები ისტორიული მარნებისა და კერძო დეგუსტაციების მონახულებით.",
      },
      {
        id: "events",
        title: "ღონისძიებები და ქორწილები",
        description: "საზეიმო ფლაგმანური ავტომობილები, სტუმრების ტრანსფერი და VIP ჩამოსვლების კოორდინაცია.",
      },
      {
        id: "concierge",
        title: "კონსიერჟის სერვისი",
        description: "რესტორნების ჯავშანი, კერძო ავიაცია და სასტუმროებთან კოორდინაცია — ერთი საკონტაქტო ნომრით.",
      },
    ],
  },
  airport: {
    eyebrow: "აეროპორტის ტრანსფერები",
    title: "ფიქსირებული ტარიფი. რეისის კონტროლი. სრული სიმშვიდე.",
    lede: "თქვენი მძღოლი რეალურ დროში აკვირდება რეისს, ჩამოფრენის შემდეგ 60 წუთს უფასოდ გელოდებათ და ჩამოსვლის დარბაზში სახელობითი აბრით გხვდებათ.",
    features: [
      "60 წუთი უფასო ლოდინი ჩამოფრენის შემდეგ",
      "დახვედრა ჩამოსვლის ზონაში სახელობითი აბრით",
      "საბავშვო სავარძლები წინასწარი მოთხოვნით",
      "სასმელი წყალი და Wi-Fi სალონში",
    ],
    cta: "აეროპორტის ტრანსფერის დაჯავშნა",
    rateCardTitle: "თბილისის აეროპორტის (TBS) ფიქსირებული ფასები",
    rateCardSubtitle: "ერთი გზა TBS აეროპორტიდან თბილისის ნებისმიერ მისამართზე",
    oneWay: "ერთი გზა",
    upToGuests: "{n} სტუმრამდე",
  },
  destinations: {
    eyebrow: "მიმართულებები",
    title: "მთელი საქართველო — პირველი კლასის კომფორტით.",
    cta: "მარშრუტის მოთხოვნა",
    items: [
      {
        id: "tbilisi",
        name: "თბილისი",
        tag: "დედაქალაქი",
        description: "ძველი თბილისი, გოგირდის აბანოები, რუსთაველის გამზირი — აეროპორტის დახვედრა და საღამოს მგზავრობა.",
        duration: "ქალაქის შიგნით TBS აეროპორტიდან",
        routeFrom: "თბილისის აეროპორტი (TBS)",
        routeTo: "თბილისის ცენტრი",
        image: "/images/dest-tbilisi.jpg",
      },
      {
        id: "kazbegi",
        name: "ყაზბეგი",
        tag: "კავკასიონი",
        description: "გერგეთის სამება, დარიალის ხეობა და გუდაურის უღელტეხილი მაქსიმალური კომფორტით.",
        duration: "≈ 2.5 სთ თბილისიდან",
        routeFrom: "თბილისი",
        routeTo: "ყაზბეგი (სტეფანწმინდა)",
        image: "/images/dest-kazbegi.jpg",
      },
      {
        id: "kakheti",
        name: "კახეთი",
        tag: "ღვინის მხარე",
        description: "სიღნაღი, თელავი, ტრადიციული ქვევრის მარნები და კერძო ღვინის დეგუსტაციები.",
        duration: "≈ 2.5 სთ თბილისიდან",
        routeFrom: "თბილისი",
        routeTo: "კახეთის ღვინის რეგიონი",
        image: "/images/dest-kakheti.jpg",
      },
      {
        id: "borjomi",
        name: "ბორჯომი",
        tag: "მინერალური წყლები",
        description: "ბორჯომ-ხარაგაულის ეროვნული პარკი, ბაკურიანის კურორტი და ისტორიული სასახლეები.",
        duration: "≈ 2 სთ თბილისიდან",
        routeFrom: "თბილისი",
        routeTo: "ბორჯომი",
        image: "/images/dest-borjomi.jpg",
      },
      {
        id: "batumi",
        name: "ბათუმი",
        tag: "შავი ზღვა",
        description: "ბათუმის ბულვარი, ზღვისპირა კურორტები და კომფორტული საქალაქთაშორისო მგზავრობა.",
        duration: "≈ 5 სთ თბილისიდან",
        routeFrom: "თბილისი",
        routeTo: "ბათუმი",
        image: "/images/dest-batumi.jpg",
      },
    ],
  },
  pricing: {
    eyebrow: "ტარიფები და მარშრუტები",
    title: "გამჭვირვალე ფასები, დადასტურებული გამგზავრებამდე.",
    lede: "ყველა ტარიფი მოცემულია ლარში (GEL) ერთ ავტომობილზე მძღოლის მომსახურებით. შეგიძლიათ გადართოთ ვალუტა მიმდინარე კურსის სანახავად.",
    note: "საქალაქთაშორისო მიმართულებებისა (ბათუმი, ყაზბეგი, კახეთი) და მრავალდღიანი ტურების ფასი ზუსტდება ინდივიდუალურად.",
    liveRatePrefix: "ცოცხალი კურსი Frankfurter-ის მიხედვით",
    fallbackRateNote: "სავარაუდო გადაანგარიშება — ანგარიშსწორება ფიქსირდება GEL-ში",
    columns: {
      vehicle: "ავტომობილი",
      guests: "სტუმარი",
      airport: "აეროპორტი (TBS)",
      hourly: "საათი (მინ. 3)",
      fullDay: "დღე (8–9 სთ)",
      extraHour: "დამ. საათი",
      action: "ჯავშანი",
    },
    intercityTitle: "საქალაქთაშორისო და მრავალდღიანი ტურები",
    intercitySubtitle: "კარიდან კარამდე მთელ საქართველოში — ფასი წერილობით ფიქსირდება გამგზავრებამდე.",
    intercityRoutes: [
      { from: "თბილისი", to: "ყაზბეგი", duration: "≈ 2.5 სთ", note: "დღიური ტური ან ერთი გზა" },
      { from: "თბილისი", to: "კახეთი", duration: "≈ 2.5 სთ", note: "კერძო ღვინის მარშრუტი" },
      { from: "თბილისი", to: "ბათუმი", duration: "≈ 5 სთ", note: "საქალაქთაშორისო ტრანსფერი" },
      { from: "მრავალდღიანი", to: "ტური საქართველოში", duration: "ინდივიდუალური", note: "პერსონალური მძღოლი" },
    ],
    requestQuote: "ფასის მოთხოვნა",
    customQuoteLabel: "მოთხოვნით",
  },
  why: {
    eyebrow: "რატომ PrimeCarGeo",
    title: "განსხვავება დეტალებშია, რომლებიც არასდროს ღალატობს.",
    items: [
      {
        title: "პუნქტუალობა სტანდარტად",
        description: "რეისების მონიტორინგი რეალურ დროში, 60 წუთი უფასო ლოდინი და დროული დახვედრა.",
      },
      {
        title: "სერტიფიცირებული მძღოლები",
        description: "ლიცენზირებული, კლასიკურ კოსტიუმში ჩაცმული პროფესიონალები — არავითარი შემთხვევითი ტაქსი.",
      },
      {
        title: "ფიქსირებული და მკაფიო ფასი",
        description: "დადასტურებული ტარიფი არ იცვლება. არავითარი ღამის დანამატი ან მოულოდნელი გადასახადი.",
      },
      {
        title: "თავისუფალი კომუნიკაცია",
        description: "ინგლისურენოვანი, რუსულენოვანი და ქართულენოვანი მომსახურება 24 საათის განმავლობაში.",
      },
      {
        title: "მთელი საქართველო ერთ ოპერატორთან",
        description: "თბილისი, ქუთაისი, ბათუმი, ყაზბეგი, კახეთი და სვანეთი — სრული მარშრუტის კოორდინაცია.",
      },
      {
        title: "ერთი პერსონალური კონტაქტი",
        description: "პირადი კოორდინატორი WhatsApp-ში, რომელმაც იცის თქვენი რეისი, გრაფიკი და მოთხოვნები.",
      },
    ],
  },
  corporate: {
    eyebrow: "კორპორაციული სერვისი",
    title: "სატრანსპორტო მომსახურება, რომელზეც მენეჯმენტს ფიქრი არ სჭირდება.",
    lede: "სტრუქტურირებული მომსახურება კომპანიებისთვის, სასტუმროებისთვის, დიპლომატიური მისიებისა და ღონისძიებათა სააგენტოებისთვის მთელ საქართველოში. ერთი ანგარიში, ერთი ინვოისი, უცვლელი სტანდარტი.",
    points: [
      "ყოველთვიური კონსოლიდირებული ინვოისირება GEL, USD ან EUR-ში",
      "პრიორიტეტული მომსახურება ხელმძღვანელობისა და დელეგაციებისთვის",
      "პერსონალური კოორდინატორი პირდაპირი WhatsApp ხაზით",
      "სასტუმროების, კონფერენციებისა და საქმიანი ვიზიტების სრული ლოგისტიკა",
    ],
    fields: {
      company: "კომპანია",
      contactName: "საკონტაქტო პირი",
      workEmail: "სამსახურებრივი ელ. ფოსტა",
      phone: "ტელეფონი / WhatsApp",
      monthlyRides: "მგზავრობების სავარაუდო რაოდენობა თვეში",
      requirements: "მოთხოვნები",
      requirementsPh: "მარშრუტები, ავტომობილების კლასი, იურიდიული პირი…",
    },
    submit: "კორპორაციული ანგარიშის მოთხოვნა",
    submitting: "იგზავნება…",
    successTitle: "მოთხოვნა მიღებულია",
    successBody: "კორპორაციული პირობები და ტარიფების ცხრილი ერთ სამუშაო დღეში გამოგეგზავნებათ.",
    errorText: "გაგზავნა ვერ მოხერხდა. გთხოვთ მოგვწეროთ ელ. ფოსტაზე ან WhatsApp-ში.",
  },
  faq: {
    eyebrow: "ხშირად დასმული კითხვები",
    title: "ყველაფერი, რაც უნდა იცოდეთ.",
    items: [
      {
        q: "როგორ დავჯავშნო მგზავრობა?",
        a: "გამოიყენეთ ზემოთ მოცემული 3-ნაბიჯიანი ფორმა, მოგვწერეთ WhatsApp-ში ან შეავსეთ კონსიერჟის ფორმა. კოორდინატორი 24/7 რეჟიმში დაგიდასტურებთ ჯავშანს.",
      },
      {
        q: "ფასები ნამდვილად ფიქსირებულია?",
        a: "დიახ. თბილისის აეროპორტის, საათობრივი და დღიური ტარიფები წინასწარ განსაზღვრულია, ხოლო საქალაქთაშორისო ფასი გამგზავრებამდე წერილობით ფიქსირდება.",
      },
      {
        q: "თვალყურს ადევნებთ ჩემს რეისს?",
        a: "დიახ, ყველა აეროპორტის ტრანსფერი კონტროლდება რეალურ დროში. რეისის დაგვიანების ან ადრე ჩამოსვლის შემთხვევაში მძღოლი ავტომატურად მოერგება დროს — 60 წუთი ლოდინი უფასოა.",
      },
      {
        q: "რომელი ავტომობილებია თქვენს ავტოპარკში?",
        a: "მხოლოდ შავი, ახალი მოდელის Mercedes-Benz ავტომობილები: V-Class (2025 და 2026), S-Class (2026), Maybach S-Class (2026) და ელექტრო Maybach EQS 680 SUV (2026).",
      },
      {
        q: "რა ენებზე საუბრობენ მძღოლები?",
        a: "PrimeCarGeo-ს ყველა მძღოლი საუბრობს ინგლისურად, ასევე ხელმისაწვდომია რუსულენოვანი და ქართულენოვანი მომსახურება.",
      },
      {
        q: "შეგიძლიათ მრავალდღიანი ტურების ორგანიზება?",
        a: "დიახ — ვგეგმავთ და ვახორციელებთ მრავალდღიან კერძო ტურებს ყაზბეგში, კახეთში, ბორჯომში, ბათუმსა და სვანეთში სასტუმროებისა და რესტორნების კოორდინაციით.",
      },
    ],
  },
  contact: {
    eyebrow: "კონსიერჟი",
    title: "გვითხარით, სად მიემგზავრებით — დანარჩენზე ჩვენ ვიზრუნებთ.",
    label247: "დისპეტჩერი 24/7",
    labelEmail: "ელ. ფოსტა",
    labelBased: "მდებარეობა",
    basedValue: "თბილისი, საქართველო · მომსახურება მთელ ქვეყანაში",
    fields: {
      name: "სახელი და გვარი",
      email: "ელ. ფოსტა",
      phone: "ტელეფონი / WhatsApp",
      journey: "თქვენი მგზავრობა",
      journeyPh: "ჩასხდომის ადგილი, დანიშნულება, თარიღები, მგზავრები, სპეციალური მოთხოვნები…",
    },
    send: "კონსიერჟისთვის გაგზავნა",
    sending: "იგზავნება…",
    success: "შეტყობინება გაიგზავნა — მალე დაგიკავშირდებით.",
    error: "გაგზავნა ვერ მოხერხდა. გთხოვთ მოგვწეროთ WhatsApp-ში.",
  },
  footer: {
    tagline: "შავი Mercedes-Benz ავტომობილებით პერსონალური მძღოლის სერვისი და აეროპორტის ტრანსფერები საქართველოში.",
    explore: "სექციები",
    contact: "კონტაქტი",
    legal: "სამართლებრივი",
    privacy: "კონფიდენციალურობის პოლიტიკა",
    based: "თბილისი · საქართველო",
    rights: "ყველა უფლება დაცულია.",
    crafted: "შექმნილია მათთვის, ვინც დეტალებს აფასებს.",
  },
  privacy: {
    title: "კონფიდენციალურობის პოლიტიკა",
    updated: "განახლებულია: 28 ნოემბერი, 2026",
    backHome: "მთავარ გვერდზე დაბრუნება",
    sections: [
      {
        heading: "1. შეგროვებული ინფორმაცია",
        body: "ჯავშნის მოთხოვნის, კორპორაციული განაცხადის ან კონსიერჟის ფორმის შევსებისას PrimeCarGeo ინახავს მხოლოდ თქვენ მიერ ნებაყოფლობით მოწოდებულ მონაცემებს: სახელს, ტელეფონს/WhatsApp-ს, ელ. ფოსტას, რეისის ნომერს, მარშრუტსა და შენიშვნებს.",
      },
      {
        heading: "2. მონაცემთა გამოყენება",
        body: "თქვენი მონაცემები გამოიყენება მხოლოდ მძღოლის დროული მიწოდებისთვის, რეისის მონიტორინგისთვის, ტარიფის დასადასტურებლად და თქვენთან დასაკავშირებლად. ჩვენ არ ვყიდით და არ გადავცემთ პერსონალურ მონაცემებს მესამე პირებს.",
      },
      {
        heading: "3. მონაცემთა შენახვა და წვდომა",
        body: "მონაცემები ინახება მხოლოდ მომსახურების გაწევისა და კორპორაციული ანგარიშსწორების ვადით. ნებისმიერ დროს შეგიძლიათ მოითხოვოთ თქვენი მონაცემების შესწორება ან წაშლა საკონტაქტო ელ. ფოსტის მეშვეობით.",
      },
      {
        heading: "4. Cookie ფაილები",
        body: "ვებსაიტი იყენებს მხოლოდ ტექნიკურ cookie ფაილებს არჩეული ენის, ვალუტის და ადმინისტრატორის სესიის შესანახად.",
      },
    ],
  },
  notFound: {
    code: "404",
    title: "გვერდი ვერ მოიძებნა",
    cta: "მთავარ გვერდზე დაბრუნება",
  },
};

const DICTIONARIES: Record<Locale, Dictionary> = { en, ru, ka };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] || en;
}
