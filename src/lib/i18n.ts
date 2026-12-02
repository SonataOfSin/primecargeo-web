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
    about: string;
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
    seoHeading: string;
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
      service: string;
      vehicle: string;
      vehicleNotChosen: string;
      pickup: string;
      dropoff: string;
      when: string;
      passengers: string;
      luggage: string;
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
    seeAllRates: string;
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
    tbsStartingFrom: string;
    seeTariffsCta: string;
    airportsList: Array<{
      code: string;
      name: string;
      transferTime: string;
      pricingSummary: string;
    }>;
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
      luggage: string;
      airport: string;
      hourly: string;
      fullDay: string;
      extraHour: string;
      action: string;
    };
    tariffExplainer: string[];
    intercityTitle: string;
    intercitySubtitle: string;
    intercityRoutes: Array<{
      from: string;
      to: string;
      duration: string;
      note: string;
      fromGel: number;
      perDay?: boolean;
    }>;
    fromPrefix: string;
    perDaySuffix: string;
    requestQuote: string;
    customQuoteLabel: string;
  };
  why: {
    eyebrow: string;
    title: string;
    items: Array<{ title: string; description: string }>;
    protocolEyebrow: string;
    protocolSteps: Array<{ step: string; title: string; detail: string }>;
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
    title: "Mercedes-Benz Chauffeur Tbilisi & Georgia | PrimeCarGeo",
    description:
      "Private black Mercedes-Benz chauffeur service in Tbilisi & Georgia. Fixed-rate TBS airport transfers, Maybach, S-Class & V-Class. Book 24/7.",
  },
  nav: {
    fleet: "Fleet",
    airport: "Airport",
    destinations: "Destinations",
    services: "Services",
    pricing: "Rates",
    corporate: "Corporate",
    about: "About",
    contact: "Contact",
    menuOpen: "Open navigation menu",
    menuClose: "Close navigation menu",
    bookNow: "Book Now",
    reserveRide: "Reserve a Ride",
    whatsappConcierge: "WhatsApp Concierge",
    currencyNote: "Currency",
  },
  hero: {
    eyebrow: "Tbilisi, Georgia · 24/7 dispatch",
    seoHeading: "Private Mercedes-Benz Chauffeur Service in Tbilisi & Georgia",
    titleLine1: "Fixed GEL tariffs.",
    titleQuietly: "Flights tracked.",
    titleLine2: "60 min free airport wait.",
    titleBeautifully: "",
    lede: "2025–2026 black Mercedes-Benz fleet for Tbilisi Airport (TBS) pickups, hourly city hire, and intercity transfers across Georgia. Written fare confirmation before dispatch.",
    imageAlt: "Black Mercedes-Benz V-Class ready for private chauffeur service in Tbilisi",
    pillars: {
      flight: "Live flight tracking",
      meet: "Arrivals meet & greet",
      price: "Fixed GEL tariffs",
      support: "24/7 WhatsApp dispatch",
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
      service: "Service",
      vehicle: "Vehicle",
      vehicleNotChosen: "Not selected yet (please advise)",
      pickup: "Pickup",
      dropoff: "Drop-off",
      when: "When",
      passengers: "Passengers",
      luggage: "Luggage",
      closing: "Please confirm availability and rate. Thank you.",
      quickAsk: "Hello PrimeCarGeo, I'd like to ask about a chauffeur booking.",
    },
  },
  fleet: {
    eyebrow: "Fleet",
    title: "Five 2025–2026 black Mercedes-Benz vehicles",
    lede: "Every vehicle is insured under Georgian law, maintained to Mercedes-Benz schedule, and driven by an English-, Russian-, and Georgian-speaking chauffeur in dark business attire.",
    pax: "guests",
    bags: "bags",
    airportLabel: "TBS Airport (one-way)",
    hourlyLabel: "Hourly hire",
    hourlyMin: "min. 3 h",
    dayLabel: "Full day",
    dayHours: "up to 9 h",
    extraHourLabel: "Extra hour (after 9 h)",
    requestVehicle: "Select for booking",
    seeAllRates: "Compare all tariffs",
    indicativeNote: "Confirmed in writing before dispatch. No surge or night surcharge.",
    selectModel: "Select vehicle",
  },
  services: {
    eyebrow: "Services",
    title: "Chauffeur services in Georgia",
    items: [
      {
        id: "airport",
        title: "Airport transfers",
        description: "Published fixed fares for Tbilisi Airport (TBS), plus written fixed quotes for Kutaisi (KUT) and Batumi (BUS) with flight tracking.",
      },
      {
        id: "executive",
        title: "Hourly city hire",
        description: "Chauffeur on standby for meetings, roadshows, and diplomatic schedules in Tbilisi (3-hour minimum or 9-hour full day).",
      },
      {
        id: "tours",
        title: "Intercity & mountain routes",
        description: "Single-day and multi-day private transport to Kazbegi, Gudauri, Borjomi, Batumi, Vardzia, and Svaneti.",
      },
      {
        id: "wine",
        title: "Kakheti wine routes",
        description: "Full-day private driver to Sighnaghi, Telavi, and Kvareli wineries with flexible stops and return to Tbilisi.",
      },
      {
        id: "events",
        title: "Events & delegations",
        description: "Coordinated multi-vehicle arrivals for conferences, weddings, and visiting groups up to 14 guests across two V-Classes.",
      },
      {
        id: "concierge",
        title: "Direct dispatch coordination",
        description: "One WhatsApp contact for schedule changes, hotel pickups, child seats, and flight delays.",
      },
    ],
  },
  airport: {
    eyebrow: "Airport transfers",
    title: "Tbilisi, Kutaisi, and Batumi airport pickups",
    lede: "Your chauffeur tracks your flight in real time, waits up to 60 minutes after actual landing at no extra charge, and meets you inside the arrivals hall with a name sign.",
    features: [
      "60 minutes free wait time after actual landing",
      "Meet & greet inside arrivals with a printed name sign",
      "Child seats installed on request at booking",
      "Bottled water and onboard Wi-Fi in every vehicle",
    ],
    cta: "Book an airport pickup",
    rateCardTitle: "Georgia Airport Coverage",
    rateCardSubtitle: "Flight tracking and 60 minutes free wait time included at all three airports",
    oneWay: "each way",
    upToGuests: "up to {n} guests",
    tbsStartingFrom: "TBS airport transfers from {price}",
    seeTariffsCta: "View full tariff table",
    airportsList: [
      {
        code: "TBS",
        name: "Tbilisi International Airport",
        transferTime: "25–35 min to central Tbilisi",
        pricingSummary: "Published fixed fares per vehicle ({min}–{max}).",
      },
      {
        code: "KUT",
        name: "Kutaisi International Airport",
        transferTime: "≈ 3.5 h to Tbilisi · ≈ 2 h to Batumi",
        pricingSummary: "Fixed per-vehicle intercity fare confirmed in writing before your flight.",
      },
      {
        code: "BUS",
        name: "Batumi International Airport",
        transferTime: "15–25 min to Batumi · ≈ 5 h to Tbilisi",
        pricingSummary: "Coastal pickups and cross-country transfers confirmed in writing before landing.",
      },
    ],
  },
  destinations: {
    eyebrow: "Destinations",
    title: "Intercity routes from Tbilisi",
    cta: "Book this route",
    items: [
      {
        id: "tbilisi",
        name: "Tbilisi",
        tag: "Capital & TBS Airport",
        description: "Direct airport transfers to any Tbilisi hotel or district, plus hourly city standby.",
        duration: "25–35 min from TBS",
        routeFrom: "Tbilisi Airport (TBS)",
        routeTo: "Tbilisi city center",
        image: "/images/dest-tbilisi.jpg",
      },
      {
        id: "kazbegi",
        name: "Kazbegi",
        tag: "Georgian Military Road",
        description: "Full-day return via Ananuri and Gudauri to Stepantsminda and Gergeti Trinity Church.",
        duration: "≈ 2.5 h each way",
        routeFrom: "Tbilisi",
        routeTo: "Kazbegi (Stepantsminda)",
        image: "/images/dest-kazbegi.jpg",
      },
      {
        id: "kakheti",
        name: "Kakheti",
        tag: "Wine region",
        description: "Full-day circuit to Sighnaghi, Telavi, Tsinandali, and Kvareli cellars.",
        duration: "≈ 2.5 h each way",
        routeFrom: "Tbilisi",
        routeTo: "Kakheti Wine Region",
        image: "/images/dest-kakheti.jpg",
      },
      {
        id: "borjomi",
        name: "Borjomi",
        tag: "Mineral valley & Bakuriani",
        description: "Full-day return or hotel transfer to Borjomi Park, Likani, and Bakuriani.",
        duration: "≈ 2 h each way",
        routeFrom: "Tbilisi",
        routeTo: "Borjomi",
        image: "/images/dest-borjomi.jpg",
      },
      {
        id: "batumi",
        name: "Batumi",
        tag: "Black Sea coast",
        description: "Direct cross-country one-way transfer from Tbilisi to Batumi hotels or coastal resorts.",
        duration: "≈ 5 h one-way",
        routeFrom: "Tbilisi",
        routeTo: "Batumi",
        image: "/images/dest-batumi.jpg",
      },
    ],
  },
  pricing: {
    eyebrow: "Tariffs",
    title: "Published tariffs in GEL",
    lede: "All fares are per vehicle with chauffeur included. Switch currency for live reference conversion; final billing is confirmed in GEL.",
    note: "Day trips within 8–9 hours follow the Full Day rate. One-way intercity transfers (Batumi, Kutaisi) and multi-day itineraries are confirmed in writing before dispatch.",
    liveRatePrefix: "Live reference rate via Frankfurter",
    fallbackRateNote: "Indicative conversion — confirmed in GEL",
    columns: {
      vehicle: "Vehicle",
      guests: "Guests",
      luggage: "Bags",
      airport: "Airport (TBS)",
      hourly: "Hour (min. 3)",
      fullDay: "Day (up to 9 h)",
      extraHour: "Extra h (after 9 h)",
      action: "Reserve",
    },
    tariffExplainer: [
      "Extra-hour rates apply only beyond a 9-hour full-day charter. Bookings under a full day use the hourly rate (3-hour minimum).",
    ],
    intercityTitle: "Intercity & Multi-Day Journeys",
    intercitySubtitle: "Starting fares in V-Class (up to 7 guests) — S-Class and Maybach available on every route, confirmed in writing.",
    intercityRoutes: [
      { from: "Tbilisi", to: "Kazbegi", duration: "≈ 2.5 h each way", note: "Full-day return (8–9 h) · extra h +135–250 ₾", fromGel: 1350 },
      { from: "Tbilisi", to: "Kakheti", duration: "≈ 2.5 h each way", note: "Full-day wine circuit (8–9 h)", fromGel: 1350 },
      { from: "Tbilisi", to: "Borjomi", duration: "≈ 2 h each way", note: "Full-day return or Bakuriani transfer", fromGel: 1350 },
      { from: "Tbilisi", to: "Batumi", duration: "≈ 5 h one-way", note: "Cross-country one-way incl. driver return", fromGel: 1500 },
      { from: "Multi-day", to: "Georgia Tour", duration: "2–10 days", note: "Dedicated chauffeur (+ driver lodging outside Tbilisi)", fromGel: 1350, perDay: true },
    ],
    fromPrefix: "From",
    perDaySuffix: "/ day",
    requestQuote: "Book route",
    customQuoteLabel: "Confirmed in writing",
  },
  why: {
    eyebrow: "Operations",
    title: "How every booking is handled",
    items: [
      {
        title: "Flight tracked, 60 minutes included",
        description: "We monitor your actual landing time at TBS, KUT, and BUS. Airport pickups include 60 minutes free wait; city pickups include 15 minutes.",
      },
      {
        title: "Written GEL rate before dispatch",
        description: "You receive the vehicle model year, driver name, phone number, license plate, and final GEL fare in writing. No night or surge surcharges.",
      },
      {
        title: "One coordinator, three languages, 24/7",
        description: "English-, Russian-, and Georgian-speaking dispatchers and chauffeurs handle flight delays, route changes, and multi-day trips on one WhatsApp thread.",
      },
    ],
    protocolEyebrow: "Four-step dispatch timeline",
    protocolSteps: [
      { step: "01", title: "Written confirmation", detail: "Reply typically within 15 minutes with confirmed vehicle year and final GEL fare." },
      { step: "02", title: "Chauffeur details sent", detail: "Driver name, direct phone number, and license plate shared ahead of pickup." },
      { step: "03", title: "Tracked arrival pickup", detail: "Flight monitored live; chauffeur waits inside arrivals with your name sign." },
      { step: "04", title: "Agreed settlement", detail: "Pay by cash (GEL/USD/EUR), card, or corporate bank invoice with receipt." },
    ],
  },
  corporate: {
    eyebrow: "Corporate",
    title: "Corporate, hotel, and diplomatic accounts",
    lede: "Single-account ground transport for companies, five-star hotels, embassies, and event agencies operating in Georgia.",
    points: [
      "Monthly consolidated invoicing in GEL, USD, or EUR",
      "Priority dispatch for visiting executives and delegations",
      "Named account coordinator on a direct WhatsApp line",
      "Multi-vehicle scheduling for conferences and roadshows",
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
    submit: "Request corporate rate card",
    submitting: "Sending…",
    successTitle: "Enquiry received",
    successBody: "We will send corporate account terms and a rate card within one business day.",
    errorText: "Could not send right now. Please contact us directly.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Common questions",
    items: [
      {
        q: "How do I book a ride and how fast do you confirm?",
        a: "Submit the 3-step booking form above, message us on WhatsApp, or use the dispatch form below. A coordinator replies 24/7 — typically within 15 minutes — with vehicle availability and your final fare in writing.",
      },
      {
        q: "Are prices really fixed?",
        a: "Yes. Tbilisi Airport (TBS) transfers, hourly hire (3-hour minimum), and full-day charters (up to 9 hours) follow our published GEL tariffs. Intercity and KUT/BUS airport quotes are confirmed in writing before dispatch, with no surge or night surcharges.",
      },
      {
        q: "How does hourly pricing compare to a 9-hour full day (including Maybach)?",
        a: "Full Day covers up to 9 hours. On Maybach models, 9 hourly hours would be 2,700 ₾ versus 2,500 ₾ for a Full Day (and overtime beyond 9 hours drops to 250 ₾/h). For 7–8 hour hires, you always pay the lower of hourly or full-day pricing.",
      },
      {
        q: "What are your waiting time and cancellation rules?",
        a: "Airport arrivals include 60 minutes of free wait time after actual landing; city and hotel pickups include 15 minutes. Cancellations made at least 24 hours before pickup are free. Within 24 hours, up to 50% of the confirmed fare may apply; within 3 hours or no-show, up to 100%.",
      },
      {
        q: "Which vehicles do you operate?",
        a: "Five all-black 2025–2026 Mercedes-Benz vehicles: two V-Classes (2026 facelift and 2025 second unit), 2026 S-Class, 2026 Maybach S-Class, and 2026 Maybach EQS 680 SUV. Every vehicle is maintained to manufacturer schedule and insured under Georgian law.",
      },
      {
        q: "Which languages do your chauffeurs speak?",
        a: "All PrimeCarGeo chauffeurs and dispatch coordinators speak English, Russian, and Georgian.",
      },
      {
        q: "Can you handle multi-day itineraries across Georgia?",
        a: "Yes. We provide a dedicated chauffeur for multi-day routes across Kazbegi, Kakheti, Borjomi, Batumi, and Svaneti with written itinerary pricing.",
      },
    ],
  },
  contact: {
    eyebrow: "Direct dispatch",
    title: "Write to dispatch",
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
    send: "Send message to dispatch",
    sending: "Sending…",
    success: "Message sent. We will reply shortly.",
    error: "Unable to send right now. Please message us on WhatsApp.",
  },
  footer: {
    tagline: "Private black Mercedes-Benz chauffeur service based in Tbilisi, operating 24/7 across Georgia.",
    explore: "Explore",
    contact: "Contact",
    legal: "Legal",
    privacy: "Privacy Policy",
    based: "Tbilisi, Georgia",
    rights: "All rights reserved.",
    crafted: "",
  },
  privacy: {
    title: "Privacy Policy",
    updated: "Last updated: November 29, 2026",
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
    title: "Аренда Mercedes-Benz с водителем в Тбилиси | PrimeCarGeo",
    description:
      "Чёрные Mercedes-Benz с личным водителем в Тбилиси и Грузии. Фиксированные трансферы аэропорт TBS, Maybach, S-Class и V-Class. Заказ 24/7.",
  },
  nav: {
    fleet: "Автопарк",
    airport: "Аэропорт",
    destinations: "Направления",
    services: "Услуги",
    pricing: "Тарифы",
    corporate: "Корпоративным",
    about: "О нас",
    contact: "Контакты",
    menuOpen: "Открыть меню",
    menuClose: "Закрыть меню",
    bookNow: "Заказать",
    reserveRide: "Заказать поездку",
    whatsappConcierge: "WhatsApp консьерж",
    currencyNote: "Валюта",
  },
  hero: {
    eyebrow: "Тбилиси, Грузия · Диспетчерская 24/7",
    seoHeading: "Частный автосервис Mercedes-Benz с водителем в Тбилиси и Грузии",
    titleLine1: "Фиксированные тарифы в GEL.",
    titleQuietly: "Контроль рейсов.",
    titleLine2: "60 мин бесплатного ожидания в аэропорту.",
    titleBeautifully: "",
    lede: "Чёрные Mercedes-Benz 2025–2026 годов для трансферов из аэропорта Тбилиси (TBS), почасовой аренды в городе и поездок по Грузии. Письменное подтверждение цены до подачи.",
    imageAlt: "Чёрный Mercedes-Benz V-Class для поездок с водителем в Тбилиси",
    pillars: {
      flight: "Контроль рейсов",
      meet: "Встреча с табличкой",
      price: "Фиксированный тариф",
      support: "WhatsApp 24/7",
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
      service: "Формат",
      vehicle: "Автомобиль",
      vehicleNotChosen: "Пока не выбран (подскажите вариант)",
      pickup: "Подача",
      dropoff: "Назначение",
      when: "Дата и время",
      passengers: "Пассажиры",
      luggage: "Багаж",
      closing: "Прошу подтвердить наличие и стоимость. Спасибо.",
      quickAsk: "Здравствуйте, PrimeCarGeo! Хочу уточнить бронирование автомобиля с водителем.",
    },
  },
  fleet: {
    eyebrow: "Автопарк",
    title: "Пять чёрных Mercedes-Benz 2025–2026 годов",
    lede: "Все автомобили застрахованы по законодательству Грузии, обслуживаются по регламенту Mercedes-Benz и подаются с водителем в деловом костюме (английский, русский, грузинский).",
    pax: "пасс.",
    bags: "багажа",
    airportLabel: "Аэропорт TBS (в одну сторону)",
    hourlyLabel: "Почасовая аренда",
    hourlyMin: "мин. 3 ч",
    dayLabel: "Полный день",
    dayHours: "до 9 ч",
    extraHourLabel: "Доп. час (после 9 ч)",
    requestVehicle: "Выбрать для бронирования",
    seeAllRates: "Сравнить все тарифы",
    indicativeNote: "Цена подтверждается письменно до подачи. Без ночных и пиковых наценок.",
    selectModel: "Выберите модель",
  },
  services: {
    eyebrow: "Услуги",
    title: "Услуги водителя в Грузии",
    items: [
      {
        id: "airport",
        title: "Трансферы из аэропорта",
        description: "Опубликованные фиксированные тарифы из аэропорта Тбилиси (TBS) и письменное подтверждение цены для Кутаиси (KUT) и Батуми (BUS).",
      },
      {
        id: "executive",
        title: "Почасовая аренда в городе",
        description: "Автомобиль с водителем для деловых встреч, форумов и дипломатических визитов в Тбилиси (от 3 часов или полный день 9 часов).",
      },
      {
        id: "tours",
        title: "Междугородние и горные маршруты",
        description: "Однодневные и многодневные поездки в Казбеги, Гудаури, Боржоми, Батуми, Вардзиа и Сванетию.",
      },
      {
        id: "wine",
        title: "Винные маршруты по Кахетии",
        description: "Поездки на полный день в Сигнахи, Телави и Кварели с заездом на винодельни и возвращением в Тбилиси.",
      },
      {
        id: "events",
        title: "Мероприятия и делегации",
        description: "Скоординированная подача нескольких автомобилей для конференций, свадеб и групп до 14 гостей на двух V-Class.",
      },
      {
        id: "concierge",
        title: "Прямая диспетчерская связь",
        description: "Один контакт в WhatsApp для изменений графика, детских кресел, встреч в отеле и переносов рейсов.",
      },
    ],
  },
  airport: {
    eyebrow: "Аэропорты",
    title: "Встреча в аэропортах Тбилиси, Кутаиси и Батуми",
    lede: "Водитель отслеживает ваш рейс в реальном времени, бесплатно ожидает до 60 минут после фактической посадки и встречает в зале прилёта с именной табличкой.",
    features: [
      "60 минут бесплатного ожидания после фактической посадки",
      "Встреча в зале прилёта с печатной именной табличкой",
      "Детские кресла по предварительному запросу",
      "Питьевая вода и Wi-Fi в каждом автомобиле",
    ],
    cta: "Заказать встречу в аэропорту",
    rateCardTitle: "Покрытие аэропортов Грузии",
    rateCardSubtitle: "Контроль рейса и 60 минут бесплатного ожидания включены во всех трёх аэропортах",
    oneWay: "в одну сторону",
    upToGuests: "до {n} гостей",
    tbsStartingFrom: "Трансфер из аэропорта TBS от {price}",
    seeTariffsCta: "Открыть таблицу тарифов",
    airportsList: [
      {
        code: "TBS",
        name: "Международный аэропорт Тбилиси",
        transferTime: "25–35 мин до центра Тбилиси",
        pricingSummary: "Фиксированные тарифы за автомобиль ({min}–{max}).",
      },
      {
        code: "KUT",
        name: "Международный аэропорт Кутаиси",
        transferTime: "≈ 3,5 ч до Тбилиси · ≈ 2 ч до Батуми",
        pricingSummary: "Фиксированный междугородний тариф за машину подтверждается письменно до вылета.",
      },
      {
        code: "BUS",
        name: "Международный аэропорт Батуми",
        transferTime: "15–25 мин до Батуми · ≈ 5 ч до Тбилиси",
        pricingSummary: "Трансферы по побережью и в Тбилиси по фиксированной цене, подтверждённой заранее.",
      },
    ],
  },
  destinations: {
    eyebrow: "Направления",
    title: "Междугородние маршруты из Тбилиси",
    cta: "Выбрать маршрут",
    items: [
      {
        id: "tbilisi",
        name: "Тбилиси",
        tag: "Столица и аэропорт TBS",
        description: "Прямые трансферы из аэропорта в любой отель или район Тбилиси и почасовая аренда.",
        duration: "25–35 мин из TBS",
        routeFrom: "Аэропорт Тбилиси (TBS)",
        routeTo: "Центр Тбилиси",
        image: "/images/dest-tbilisi.jpg",
      },
      {
        id: "kazbegi",
        name: "Казбеги",
        tag: "Военно-Грузинская дорога",
        description: "Дневной маршрут туда-обратно через Ананури и Гудаури в Степанцминду и к Гергети.",
        duration: "≈ 2,5 ч в сторону",
        routeFrom: "Тбилиси",
        routeTo: "Казбеги (Степанцминда)",
        image: "/images/dest-kazbegi.jpg",
      },
      {
        id: "kakheti",
        name: "Кахетия",
        tag: "Винный регион",
        description: "Дневная поездка в Сигнахи, Телави, Цинандали и винодельни Кварели.",
        duration: "≈ 2,5 ч в сторону",
        routeFrom: "Тбилиси",
        routeTo: "Винный регион Кахетия",
        image: "/images/dest-kakheti.jpg",
      },
      {
        id: "borjomi",
        name: "Боржоми",
        tag: "Минеральный парк и Бакуриани",
        description: "Дневной выезд или трансфер в отели Боржоми, Ликани и Бакуриани.",
        duration: "≈ 2 ч в сторону",
        routeFrom: "Тбилиси",
        routeTo: "Боржоми",
        image: "/images/dest-borjomi.jpg",
      },
      {
        id: "batumi",
        name: "Батуми",
        tag: "Чёрное море",
        description: "Прямой междугородний переезд из Тбилиси в отели Батуми и на побережье.",
        duration: "≈ 5 ч в одну сторону",
        routeFrom: "Тбилиси",
        routeTo: "Батуми",
        image: "/images/dest-batumi.jpg",
      },
    ],
  },
  pricing: {
    eyebrow: "Тарифы",
    title: "Фиксированные тарифы в GEL",
    lede: "Все тарифы указаны за автомобиль с водителем. Переключайте валюту для ориентира по курсу; итоговый расчёт подтверждается в GEL.",
    note: "Однодневные выезды в пределах 8–9 часов идут по тарифу «Полный день». Односторонние междугородние переезды (Батуми, Кутаиси) и многодневные туры фиксируются письменно до подачи.",
    liveRatePrefix: "Актуальный курс Frankfurter",
    fallbackRateNote: "Ориентировочный пересчёт — расчёт фиксируется в GEL",
    columns: {
      vehicle: "Автомобиль",
      guests: "Гости",
      luggage: "Багаж",
      airport: "Аэропорт (TBS)",
      hourly: "Час (мин. 3)",
      fullDay: "День (до 9 ч)",
      extraHour: "Доп. час (после 9 ч)",
      action: "Заказ",
    },
    tariffExplainer: [
      "Ставка «Доп. час» применяется сверх 9-часового полного дня. Поездки короче полного дня рассчитываются по почасовому тарифу (минимум 3 часа).",
    ],
    intercityTitle: "Междугородние и многодневные поездки",
    intercitySubtitle: "Стартовые цены указаны за V-Class (до 7 гостей) — S-Class и Maybach доступны на любом маршруте с письменным подтверждением.",
    intercityRoutes: [
      { from: "Тбилиси", to: "Казбеги", duration: "≈ 2,5 ч в сторону", note: "Дневной выезд (8–9 ч) · доп. час +135–250 ₾", fromGel: 1350 },
      { from: "Тбилиси", to: "Кахетия", duration: "≈ 2,5 ч в сторону", note: "Винный тур на полный день (8–9 ч)", fromGel: 1350 },
      { from: "Тбилиси", to: "Боржоми", duration: "≈ 2 ч в сторону", note: "Полный день или трансфер в Бакуриани", fromGel: 1350 },
      { from: "Тбилиси", to: "Батуми", duration: "≈ 5 ч в сторону", note: "Переезд в одну сторону с возвратом авто", fromGel: 1500 },
      { from: "Многодневный", to: "Тур по Грузии", duration: "2–10 дней", note: "Личный водитель (+ ночёвка вне Тбилиси)", fromGel: 1350, perDay: true },
    ],
    fromPrefix: "От",
    perDaySuffix: "/ день",
    requestQuote: "Выбрать маршрут",
    customQuoteLabel: "Фиксируется письменно",
  },
  why: {
    eyebrow: "Как мы работаем",
    title: "Как организована каждая поездка",
    items: [
      {
        title: "Контроль рейса и 60 минут ожидания",
        description: "Мы отслеживаем фактическое время посадки в TBS, KUT и BUS. В аэропорту включено 60 минут бесплатного ожидания, в городе — 15 минут.",
      },
      {
        title: "Письменный тариф в GEL до подачи",
        description: "Вы заранее получаете год выпуска автомобиля, имя и телефон водителя, госномер и итоговую сумму в GEL. Без ночных и пиковых наценок.",
      },
      {
        title: "Один координатор, три языка, 24/7",
        description: "Диспетчеры и водители говорят на русском, английском и грузинском. Все изменения рейса и маршрута решаются в одном чате WhatsApp.",
      },
    ],
    protocolEyebrow: "Четыре шага от заявки до подачи",
    protocolSteps: [
      { step: "01", title: "Письменное подтверждение", detail: "Ответ обычно в течение 15 минут с годом выпуска авто и итоговой ценой в GEL." },
      { step: "02", title: "Данные водителя заранее", detail: "Имя водителя, прямой телефон и госномер отправляются до подачи." },
      { step: "03", title: "Встреча по фактической посадке", detail: "Рейс отслеживается; водитель ждёт в зале прилёта с табличкой." },
      { step: "04", title: "Оплата по договорённости", detail: "Наличные (GEL/USD/EUR), карта или корпоративный счёт с квитанцией." },
    ],
  },
  corporate: {
    eyebrow: "Корпоративным клиентам",
    title: "Корпоративные, отельные и дипломатические аккаунты",
    lede: "Единый счёт и стабильная подача для компаний, отелей, посольств и event-агентств, работающих в Грузии.",
    points: [
      "Ежемесячный консолидированный счёт в GEL, USD или EUR",
      "Приоритетная подача для руководства и официальных делегаций",
      "Выделенный координатор с прямой линией в WhatsApp",
      "Подача нескольких автомобилей для конференций и роуд-шоу",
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
    submit: "Запросить корпоративные тарифы",
    submitting: "Отправка…",
    successTitle: "Запрос получен",
    successBody: "Мы направим условия корпоративного обслуживания и тарифную карту в течение одного рабочего дня.",
    errorText: "Не удалось отправить запрос. Пожалуйста, свяжитесь с нами по email или WhatsApp.",
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    title: "Частые вопросы",
    items: [
      {
        q: "Как оформить заказ и как быстро вы подтверждаете?",
        a: "Заполните 3-шаговую форму наверху страницы, напишите в WhatsApp или отправьте сообщение диспетчеру ниже. Координатор отвечает 24/7 — обычно в течение 15 минут — и письменно подтверждает автомобиль и итоговую стоимость.",
      },
      {
        q: "Цены действительно фиксированные?",
        a: "Да. Тарифы из аэропорта Тбилиси (TBS), почасовая аренда (минимум 3 часа) и полный день (до 9 часов) соответствуют таблице в GEL. Междугородние маршруты и аэропорты KUT/BUS подтверждаются письменно до выезда без ночных и пиковых наценок.",
      },
      {
        q: "Как соотносятся почасовой тариф и полный день (в том числе для Maybach)?",
        a: "«Полный день» включает до 9 часов работы. На моделях Maybach 9 часов по почасовой ставке составили бы 2 700 ₾ против 2 500 ₾ за полный день (а каждый дополнительный час сверх 9-го снижается до 250 ₾/ч). Для заказов на 7–8 часов всегда применяется меньшая из двух сумм.",
      },
      {
        q: "Какие правила ожидания и отмены бронирования?",
        a: "В аэропорту включено 60 минут бесплатного ожидания после фактической посадки, на городских подачах — 15 минут. Отмена за 24 часа и более — бесплатно. Менее чем за 24 часа может удерживаться до 50% подтверждённого тарифа, менее чем за 3 часа или при неявке — до 100%.",
      },
      {
        q: "Какие автомобили входят в автопарк?",
        a: "Пять чёрных Mercedes-Benz 2025–2026 годов: два V-Class (рестайлинг 2026 и второй борт 2025), S-Class (2026), Maybach S-Class (2026) и электрический Maybach EQS 680 SUV (2026). Все автомобили обслуживаются по регламенту марки и застрахованы в Грузии.",
      },
      {
        q: "На каких языках говорят водители?",
        a: "Водители и координаторы PrimeCarGeo говорят на русском, английском и грузинском языках.",
      },
      {
        q: "Организуете ли вы многодневные туры по Грузии?",
        a: "Да. Выделенный водитель сопровождает многодневные маршруты по Казбеги, Кахетии, Боржоми, Батуми и Сванетии по заранее подтверждённому письменному расчёту.",
      },
    ],
  },
  contact: {
    eyebrow: "Диспетчерская",
    title: "Напишите диспетчеру",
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
    send: "Отправить диспетчеру",
    sending: "Отправка…",
    success: "Сообщение отправлено. Мы скоро ответим.",
    error: "Ошибка отправки. Пожалуйста, напишите нам в WhatsApp.",
  },
  footer: {
    tagline: "Частный автосервис чёрных Mercedes-Benz с водителем в Тбилиси. Работаем 24/7 по всей Грузии.",
    explore: "Разделы",
    contact: "Контакты",
    legal: "Документы",
    privacy: "Политика конфиденциальности",
    based: "Тбилиси, Грузия",
    rights: "Все права защищены.",
    crafted: "",
  },
  privacy: {
    title: "Политика конфиденциальности",
    updated: "Обновлено: 29 ноября 2026",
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
    title: "Mercedes-Benz მძღოლის სერვისი თბილისში | PrimeCarGeo",
    description:
      "შავი Mercedes-Benz ავტომობილები პერსონალური მძღოლით თბილისსა და საქართველოში. ფიქსირებული ტრანსფერი TBS აეროპორტიდან, Maybach, S-Class, V-Class 24/7.",
  },
  nav: {
    fleet: "ავტოპარკი",
    airport: "აეროპორტი",
    destinations: "მიმართულებები",
    services: "სერვისები",
    pricing: "ტარიფები",
    corporate: "კორპორაციული",
    about: "ჩვენ შესახებ",
    contact: "კონტაქტი",
    menuOpen: "მენიუს გახსნა",
    menuClose: "მენიუს დახურვა",
    bookNow: "დაჯავშნა",
    reserveRide: "მგზავრობის დაჯავშნა",
    whatsappConcierge: "WhatsApp კონსიერჟი",
    currencyNote: "ვალუტა",
  },
  hero: {
    eyebrow: "თბილისი, საქართველო · დისპეტჩერი 24/7",
    seoHeading: "პერსონალური Mercedes-Benz მძღოლის სერვისი თბილისსა და საქართველოში",
    titleLine1: "ფიქსირებული ტარიფი ლარში.",
    titleQuietly: "რეისის კონტროლი.",
    titleLine2: "60 წთ უფასო ლოდინი აეროპორტში.",
    titleBeautifully: "",
    lede: "2025–2026 წლის შავი Mercedes-Benz ავტოპარკი თბილისის აეროპორტის (TBS) ტრანსფერებისთვის, საათობრივი დაქირავებისა და საქალაქთაშორისო მგზავრობისთვის. ფასის წერილობითი დადასტურება გამგზავრებამდე.",
    imageAlt: "შავი Mercedes-Benz V-Class პერსონალური მძღოლის სერვისისთვის თბილისში",
    pillars: {
      flight: "რეისის კონტროლი",
      meet: "დახვედრა აბრით",
      price: "ფიქსირებული ტარიფი",
      support: "WhatsApp 24/7",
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
      service: "მომსახურება",
      vehicle: "ავტომობილი",
      vehicleNotChosen: "ჯერ არ არის არჩეული (მირჩიეთ ვარიანტი)",
      pickup: "საიდან",
      dropoff: "საით",
      when: "თარიღი და დრო",
      passengers: "მგზავრები",
      luggage: "ბარგი",
      closing: "გთხოვთ დამიდასტუროთ თავისუფალი დრო და ტარიფი. გმადლობთ.",
      quickAsk: "გამარჯობა, PrimeCarGeo! მსურს ინფორმაციის მიღება მძღოლის მომსახურებაზე.",
    },
  },
  fleet: {
    eyebrow: "ავტოპარკი",
    title: "ხუთი 2025–2026 წლის შავი Mercedes-Benz",
    lede: "ყველა ავტომობილი დაზღვეულია საქართველოს კანონმდებლობით, მოვლილია Mercedes-Benz-ის რეგლამენტით და იმართება ქართულ-, ინგლისურ- და რუსულენოვანი მძღოლის მიერ კლასიკურ კოსტიუმში.",
    pax: "მგზავრი",
    bags: "ბარგი",
    airportLabel: "TBS აეროპორტი (ერთი გზა)",
    hourlyLabel: "საათობრივი ტარიფი",
    hourlyMin: "მინ. 3 სთ",
    dayLabel: "სრული დღე",
    dayHours: "9 სთ-მდე",
    extraHourLabel: "დამატებითი სთ (9 სთ-ის შემდეგ)",
    requestVehicle: "არჩევა დასაჯავშნად",
    seeAllRates: "ყველა ტარიფის შედარება",
    indicativeNote: "ფასი წინასწარ დასტურდება წერილობით. ღამისა და პიკის დანამატების გარეშე.",
    selectModel: "აირჩიეთ მოდელი",
  },
  services: {
    eyebrow: "სერვისები",
    title: "მძღოლის სერვისები საქართველოში",
    items: [
      {
        id: "airport",
        title: "აეროპორტის ტრანსფერები",
        description: "გამოქვეყნებული ფიქსირებული ტარიფები თბილისის აეროპორტში (TBS) და წერილობით დადასტურებული ფასები ქუთაისის (KUT) და ბათუმის (BUS) აეროპორტებში.",
      },
      {
        id: "executive",
        title: "საათობრივი დაქირავება ქალაქში",
        description: "ავტომობილი მძღოლით საქმიანი შეხვედრებისთვის, კონფერენციებისა და დიპლომატიური ვიზიტებისთვის (მინ. 3 სთ ან სრული დღე 9 სთ).",
      },
      {
        id: "tours",
        title: "საქალაქთაშორისო და მთის მარშრუტები",
        description: "ერთდღიანი და მრავალდღიანი კერძო მგზავრობა ყაზბეგში, გუდაურში, ბორჯომში, ბათუმში, ვარძიასა და სვანეთში.",
      },
      {
        id: "wine",
        title: "კახეთის ღვინის მარშრუტები",
        description: "ერთდღიანი გასვლები სიღნაღის, თელავისა და ყვარლის მარნებში თბილისში დაბრუნებით.",
      },
      {
        id: "events",
        title: "ღონისძიებები და დელეგაციები",
        description: "რამდენიმე ავტომობილის კოორდინაცია კონფერენციებისთვის, ქორწილებისა და 14 სტუმრამდე ჯგუფებისთვის ორი V-Class-ით.",
      },
      {
        id: "concierge",
        title: "პირდაპირი დისპეტჩერი",
        description: "ერთი WhatsApp კონტაქტი გრაფიკის ცვლილებებისთვის, საბავშვო სავარძლებისა და რეისის დაგვიანებისთვის.",
      },
    ],
  },
  airport: {
    eyebrow: "აეროპორტები",
    title: "დახვედრა თბილისის, ქუთაისის და ბათუმის აეროპორტებში",
    lede: "მძღოლი რეალურ დროში აკვირდება თქვენს რეისს, ჩამოფრენის შემდეგ 60 წუთს უფასოდ გელოდებათ და ჩამოსვლის დარბაზში სახელობითი აბრით გხვდებათ.",
    features: [
      "60 წუთი უფასო ლოდინი რეალური ჩამოფრენის შემდეგ",
      "დახვედრა ჩამოსვლის დარბაზში დაბეჭდილი სახელობითი აბრით",
      "საბავშვო სავარძლები წინასწარი მოთხოვნით",
      "სასმელი წყალი და Wi-Fi ყველა ავტომობილში",
    ],
    cta: "აეროპორტის დახვედრის დაჯავშნა",
    rateCardTitle: "საქართველოს აეროპორტების დაფარვა",
    rateCardSubtitle: "რეისის კონტროლი და 60 წუთი უფასო ლოდინი შედის სამივე აეროპორტში",
    oneWay: "ერთი გზა",
    upToGuests: "{n} სტუმრამდე",
    tbsStartingFrom: "TBS აეროპორტის ტრანსფერი {price}-დან",
    seeTariffsCta: "ტარიფების ცხრილის ნახვა",
    airportsList: [
      {
        code: "TBS",
        name: "თბილისის საერთაშორისო აეროპორტი",
        transferTime: "25–35 წთ თბილისის ცენტრამდე",
        pricingSummary: "გამოქვეყნებული ფიქსირებული ტარიფები ({min}–{max}).",
      },
      {
        code: "KUT",
        name: "ქუთაისის საერთაშორისო აეროპორტი",
        transferTime: "≈ 3.5 სთ თბილისამდე · ≈ 2 სთ ბათუმამდე",
        pricingSummary: "ფიქსირებული საქალაქთაშორისო ტარიფი წერილობით დასტურდება გაფრენამდე.",
      },
      {
        code: "BUS",
        name: "ბათუმის საერთაშორისო აეროპორტი",
        transferTime: "15–25 წთ ბათუმამდე · ≈ 5 სთ თბილისამდე",
        pricingSummary: "სანაპიროსა და თბილისის ტრანსფერები წინასწარ წერილობით დადასტურებული ფასით.",
      },
    ],
  },
  destinations: {
    eyebrow: "მიმართულებები",
    title: "საქალაქთაშორისო მარშრუტები თბილისიდან",
    cta: "მარშრუტის არჩევა",
    items: [
      {
        id: "tbilisi",
        name: "თბილისი",
        tag: "დედაქალაქი და TBS აეროპორტი",
        description: "პირდაპირი ტრანსფერები აეროპორტიდან თბილისის ნებისმიერ უბანში და საათობრივი დაქირავება.",
        duration: "25–35 წთ TBS-დან",
        routeFrom: "თბილისის აეროპორტი (TBS)",
        routeTo: "თბილისის ცენტრი",
        image: "/images/dest-tbilisi.jpg",
      },
      {
        id: "kazbegi",
        name: "ყაზბეგი",
        tag: "საქართველოს სამხედრო გზა",
        description: "ერთდღიანი გასვლა ანანურისა და გუდაურის გავლით სტეფანწმინდასა და გერგეთის სამებამდე.",
        duration: "≈ 2.5 სთ ერთი გზა",
        routeFrom: "თბილისი",
        routeTo: "ყაზბეგი (სტეფანწმინდა)",
        image: "/images/dest-kazbegi.jpg",
      },
      {
        id: "kakheti",
        name: "კახეთი",
        tag: "ღვინის რეგიონი",
        description: "ერთდღიანი მარშრუტი სიღნაღში, თელავში, წინანდალსა და ყვარლის მარნებში.",
        duration: "≈ 2.5 სთ ერთი გზა",
        routeFrom: "თბილისი",
        routeTo: "კახეთის ღვინის რეგიონი",
        image: "/images/dest-kakheti.jpg",
      },
      {
        id: "borjomi",
        name: "ბორჯომი",
        tag: "მინერალური პარკი და ბაკურიანი",
        description: "ერთდღიანი გასვლა ან ტრანსფერი ბორჯომის, ლიკანისა და ბაკურიანის სასტუმროებში.",
        duration: "≈ 2 სთ ერთი გზა",
        routeFrom: "თბილისი",
        routeTo: "ბორჯომი",
        image: "/images/dest-borjomi.jpg",
      },
      {
        id: "batumi",
        name: "ბათუმი",
        tag: "შავი ზღვის სანაპირო",
        description: "პირდაპირი ცალმხრივი ტრანსფერი თბილისიდან ბათუმის სასტუმროებსა და სანაპიროზე.",
        duration: "≈ 5 სთ ერთი გზა",
        routeFrom: "თბილისი",
        routeTo: "ბათუმი",
        image: "/images/dest-batumi.jpg",
      },
    ],
  },
  pricing: {
    eyebrow: "ტარიფები",
    title: "ფიქსირებული ტარიფები ლარში (GEL)",
    lede: "ყველა ტარიფი მოცემულია ერთ ავტომობილზე მძღოლით. ვალუტის გადართვა გაჩვენებთ მიმდინარე კურსს; საბოლოო ფასი დასტურდება GEL-ში.",
    note: "8–9 საათიანი ერთდღიანი გასვლები მოქმედებს «სრული დღის» ტარიფით. ცალმხრივი საქალაქთაშორისო ტრანსფერები (ბათუმი, ქუთაისი) და მრავალდღიანი ტურები წერილობით ფიქსირდება გამგზავრებამდე.",
    liveRatePrefix: "ცოცხალი კურსი Frankfurter-ის მიხედვით",
    fallbackRateNote: "სავარაუდო გადაანგარიშება — ანგარიშსწორება ფიქსირდება GEL-ში",
    columns: {
      vehicle: "ავტომობილი",
      guests: "სტუმარი",
      luggage: "ბარგი",
      airport: "აეროპორტი (TBS)",
      hourly: "საათი (მინ. 3)",
      fullDay: "დღე (9 სთ-მდე)",
      extraHour: "დამ. სთ (9 სთ-ის შემდეგ)",
      action: "ჯავშანი",
    },
    tariffExplainer: [
      "დამატებითი საათის ტარიფი მოქმედებს 9-საათიანი სრული დღის გადაჭარბებისას. სრულ დღეზე ნაკლები დაქირავება ანგარიშდება საათობრივი ტარიფით (მინიმუმ 3 საათი).",
    ],
    intercityTitle: "საქალაქთაშორისო და მრავალდღიანი ტურები",
    intercitySubtitle: "საწყისი ფასები მოცემულია V-Class-ზე (7 სტუმრამდე) — S-Class და Maybach ხელმისაწვდომია ნებისმიერ მარშრუტზე, წერილობითი დადასტურებით.",
    intercityRoutes: [
      { from: "თბილისი", to: "ყაზბეგი", duration: "≈ 2.5 სთ გზა", note: "სრული დღე (8–9 სთ) · დამ. სთ +135–250 ₾", fromGel: 1350 },
      { from: "თბილისი", to: "კახეთი", duration: "≈ 2.5 სთ გზა", note: "ღვინის ტური სრული დღით (8–9 სთ)", fromGel: 1350 },
      { from: "თბილისი", to: "ბორჯომი", duration: "≈ 2 სთ გზა", note: "სრული დღე ან ბაკურიანის ტრანსფერი", fromGel: 1350 },
      { from: "თბილისი", to: "ბათუმი", duration: "≈ 5 სთ ერთი გზა", note: "ერთი გზა მძღოლის დაბრუნების ჩათვლით", fromGel: 1500 },
      { from: "მრავალდღიანი", to: "ტური საქართველოში", duration: "2–10 დღე", note: "პერსონალური მძღოლი (+ ღამისთევა თბილისს გარეთ)", fromGel: 1350, perDay: true },
    ],
    fromPrefix: "დან",
    perDaySuffix: "/ დღე",
    requestQuote: "მარშრუტის არჩევა",
    customQuoteLabel: "წერილობითი დადასტურება",
  },
  why: {
    eyebrow: "ოპერირება",
    title: "როგორ სრულდება თითოეული ჯავშანი",
    items: [
      {
        title: "რეისის კონტროლი და 60 წუთი უფასო ლოდინი",
        description: "ვაკვირდებით რეალურ ჩამოფრენას TBS, KUT და BUS აეროპორტებში. აეროპორტში შედის 60 წუთი უფასო ლოდინი, ქალაქში — 15 წუთი.",
      },
      {
        title: "წერილობითი ფასი GEL-ში გამგზავრებამდე",
        description: "წინასწარ იღებთ ავტომობილის წელს, მძღოლის სახელს, ნომერს, სანომრე ნიშანს და საბოლოო ტარიფს. ღამისა და პიკის დანამატების გარეშე.",
      },
      {
        title: "ერთი კოორდინატორი, სამი ენა, 24/7",
        description: "ქართულ-, ინგლისურ- და რუსულენოვანი დისპეტჩერები და მძღოლები ერთ WhatsApp ჩატში აგვარებენ რეისის ცვლილებებსა და მარშრუტს.",
      },
    ],
    protocolEyebrow: "ჯავშნის ოთხი ნაბიჯი",
    protocolSteps: [
      { step: "01", title: "წერილობითი დადასტურება", detail: "პასუხი ჩვეულებრივ 15 წუთში ავტომობილის წლითა და საბოლოო GEL ფასით." },
      { step: "02", title: "მძღოლის მონაცემები", detail: "მძღოლის სახელი, ტელეფონი და ავტომობილის ნომერი იგზავნება წინასწარ." },
      { step: "03", title: "დახვედრა ჩამოფრენისას", detail: "რეისი კონტროლდება; მძღოლი გელოდებათ ჩამოსვლის დარბაზში აბრით." },
      { step: "04", title: "შეთანხმებული გადახდა", detail: "ნაღდი (GEL/USD/EUR), ბარათი ან კორპორაციული ინვოისი ქვითრით." },
    ],
  },
  corporate: {
    eyebrow: "კორპორაციული სერვისი",
    title: "კორპორაციული, სასტუმრო და დიპლომატიური ანგარიშები",
    lede: "ერთიანი ანგარიში და სტაბილური მომსახურება კომპანიებისთვის, სასტუმროებისთვის, საელჩოებისა და ივენთ-სააგენტოებისთვის საქართველოში.",
    points: [
      "ყოველთვიური კონსოლიდირებული ინვოისი GEL, USD ან EUR-ში",
      "პრიორიტეტული მიწოდება ხელმძღვანელობისა და დელეგაციებისთვის",
      "პერსონალური კოორდინატორი პირდაპირი WhatsApp ხაზით",
      "რამდენიმე ავტომობილის გრაფიკი კონფერენციებისა და ვიზიტებისთვის",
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
    submit: "კორპორაციული ტარიფების მოთხოვნა",
    submitting: "იგზავნება…",
    successTitle: "მოთხოვნა მიღებულია",
    successBody: "კორპორაციული პირობები და ტარიფების ცხრილი ერთ სამუშაო დღეში გამოგეგზავნებათ.",
    errorText: "გაგზავნა ვერ მოხერხდა. გთხოვთ მოგვწეროთ ელ. ფოსტაზე ან WhatsApp-ში.",
  },
  faq: {
    eyebrow: "ხშირად დასმული კითხვები",
    title: "ხშირი კითხვები",
    items: [
      {
        q: "როგორ დავჯავშნო მგზავრობა და რამდენ ხანში ადასტურებთ?",
        a: "შეავსეთ ზემოთ მოცემული 3-ნაბიჯიანი ფორმა, მოგვწერეთ WhatsApp-ში ან გამოიყენეთ დისპეტჩერის ფორმა ქვემოთ. კოორდინატორი პასუხობს 24/7 — ჩვეულებრივ 15 წუთში — და წერილობით გიდასტურებთ ავტომობილსა და საბოლოო ფასს.",
      },
      {
        q: "ფასები ნამდვილად ფიქსირებულია?",
        a: "დიახ. თბილისის აეროპორტის (TBS), საათობრივი (მინ. 3 სთ) და სრული დღის (9 სთ-მდე) ტარიფები გამოქვეყნებულია ცხრილში, ხოლო საქალაქთაშორისო და KUT/BUS აეროპორტის ფასები გამგზავრებამდე წერილობით ფიქსირდება — ღამის დანამატების გარეშე.",
      },
      {
        q: "როგორ შედარდება საათობრივი ტარიფი 9-საათიან სრულ დღეს (მათ შორის Maybach-ზე)?",
        a: "«სრული დღე» მოიცავს 9 საათამდე მომსახურებას. Maybach-ის მოდელებზე 9 საათი საათობრივი ტარიფით იქნებოდა 2,700 ₾, ხოლო სრული დღე — 2,500 ₾ (მე-9 საათის შემდეგ კი დამატებითი საათი 250 ₾-ია). 7–8 საათიან ჯავშანზე ყოველთვის მოქმედებს ორი ტარიფიდან უფრო დაბალი.",
      },
      {
        q: "როგორია ლოდინისა და გაუქმების პირობები?",
        a: "აეროპორტში ჩამოფრენის შემდეგ შედის 60 წუთი უფასო ლოდინი, ხოლო ქალაქში — 15 წუთი. გაუქმება მინიმუმ 24 საათით ადრე უფასოა. 24 საათზე ნაკლებ დროში შეიძლება დაერიცხოს 50%-მდე, ხოლო 3 საათზე ნაკლებ დროში ან გამოუცხადებლობისას — 100%-მდე.",
      },
      {
        q: "რომელი ავტომობილებია თქვენს ავტოპარკში?",
        a: "ხუთი 2025–2026 წლის შავი Mercedes-Benz: ორი V-Class (2026 წლის რესტაილინგი და 2025 წლის მეორე ერთეული), 2026 S-Class, 2026 Maybach S-Class და 2026 ელექტრო Maybach EQS 680 SUV. ყველა ავტომობილი მოვლილია მწარმოებლის რეგლამენტით და დაზღვეულია საქართველოში.",
      },
      {
        q: "რა ენებზე საუბრობენ მძღოლები?",
        a: "PrimeCarGeo-ს მძღოლები და კოორდინატორები საუბრობენ ქართულ, ინგლისურ და რუსულ ენებზე.",
      },
      {
        q: "შეგიძლიათ მრავალდღიანი ტურების ორგანიზება?",
        a: "დიახ. პერსონალური მძღოლი ახორციელებს მრავალდღიან მარშრუტებს ყაზბეგში, კახეთში, ბორჯომში, ბათუმსა და სვანეთში წინასწარ წერილობით დადასტურებული ტარიფით.",
      },
    ],
  },
  contact: {
    eyebrow: "დისპეტჩერი",
    title: "მისწერეთ დისპეტჩერს",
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
    send: "შეტყობინების გაგზავნა",
    sending: "იგზავნება…",
    success: "შეტყობინება გაიგზავნა. მალე გიპასუხებთ.",
    error: "გაგზავნა ვერ მოხერხდა. გთხოვთ მოგვწეროთ WhatsApp-ში.",
  },
  footer: {
    tagline: "პერსონალური შავი Mercedes-Benz მძღოლის სერვისი თბილისში. ვმუშაობთ 24/7 მთელ საქართველოში.",
    explore: "სექციები",
    contact: "კონტაქტი",
    legal: "სამართლებრივი",
    privacy: "კონფიდენციალურობის პოლიტიკა",
    based: "თბილისი, საქართველო",
    rights: "ყველა უფლება დაცულია.",
    crafted: "",
  },
  privacy: {
    title: "კონფიდენციალურობის პოლიტიკა",
    updated: "განახლებულია: 29 ნოემბერი, 2026",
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

const DEFAULT_PAYMENT_METHODS_EN = "Cash (GEL / USD / EUR), Card, Corporate Invoice";

export function formatPaymentMethods(raw: string, locale: Locale): string {
  const trimmed = (raw || "").trim();
  if (!trimmed || trimmed.toLowerCase() === DEFAULT_PAYMENT_METHODS_EN.toLowerCase()) {
    if (locale === "ru") return "Наличные (GEL / USD / EUR), банковская карта, корпоративный счёт";
    if (locale === "ka") return "ნაღდი (GEL / USD / EUR), ბარათი, კორპორაციული ინვოისი";
    return DEFAULT_PAYMENT_METHODS_EN;
  }
  if (locale === "ru") {
    return trimmed
      .replace(/\bCash\b/gi, "Наличные")
      .replace(/\bCard\b/gi, "Карта")
      .replace(/\bCorporate Invoice\b/gi, "Корпоративный счёт")
      .replace(/\bBank Transfer\b/gi, "Банковский перевод");
  }
  if (locale === "ka") {
    return trimmed
      .replace(/\bCash\b/gi, "ნაღდი")
      .replace(/\bCard\b/gi, "ბარათი")
      .replace(/\bCorporate Invoice\b/gi, "კორპორაციული ინვოისი")
      .replace(/\bBank Transfer\b/gi, "საბანკო გადარიცხვა");
  }
  return trimmed;
}
