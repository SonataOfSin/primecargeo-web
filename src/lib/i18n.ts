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
    eyebrow: "Private chauffeur · Georgia",
    seoHeading: "Private Mercedes-Benz Chauffeur Service in Tbilisi & Georgia",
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
    eyebrow: "The Fleet",
    title: "A black garage curated for arrival",
    lede: "Five all-black 2025–2026 Mercedes-Benz vehicles — maintained to manufacturer standards, insured in accordance with Georgian law, and driven by English-, Russian-, and Georgian-speaking chauffeurs in tailored attire.",
    pax: "guests",
    bags: "bags",
    airportLabel: "TBS Airport (one-way)",
    hourlyLabel: "Hourly hire",
    hourlyMin: "min. 3 h",
    dayLabel: "Full day",
    dayHours: "up to 9 h",
    extraHourLabel: "Extra hour (after 9 h)",
    requestVehicle: "Request this vehicle",
    seeAllRates: "View full tariff table ↓",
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
        description: "Published fixed fares for Tbilisi Airport (TBS) plus pre-confirmed written fixed rates for Kutaisi (KUT) and Batumi (BUS) with live flight tracking.",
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
      "60 min complimentary waiting after actual landing",
      "Meet & greet in arrivals with name sign",
      "Child seats available on request",
      "Chilled bottled water & onboard Wi-Fi",
    ],
    cta: "Reserve airport transfer",
    rateCardTitle: "Georgia Airport Coverage",
    rateCardSubtitle: "Every airport pickup includes flight tracking and 60 minutes free wait time",
    oneWay: "each way",
    upToGuests: "up to {n} guests",
    tbsStartingFrom: "Published fixed fares from {price}",
    seeTariffsCta: "See all TBS vehicle fares ↓",
    airportsList: [
      {
        code: "TBS",
        name: "Tbilisi International Airport",
        transferTime: "25–35 min to central Tbilisi",
        pricingSummary: "Published fixed fares per vehicle ({min}–{max}) — see full tariff matrix below.",
      },
      {
        code: "KUT",
        name: "Kutaisi International Airport",
        transferTime: "≈ 3.5 h to Tbilisi · ≈ 2 h to Batumi",
        pricingSummary: "Fixed per-vehicle intercity fare confirmed in writing prior to your flight.",
      },
      {
        code: "BUS",
        name: "Batumi International Airport",
        transferTime: "15–25 min to Batumi · ≈ 5 h to Tbilisi",
        pricingSummary: "Coastal pickups and cross-country transfers quoted at a fixed fare before landing.",
      },
    ],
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
    note: "All day trips within 8–9 hours follow the published Full Day tariff above. One-way intercity drop-offs (e.g. Batumi, Kutaisi) and multi-day itineraries are confirmed in writing before dispatch.",
    liveRatePrefix: "Live reference rate via Frankfurter",
    fallbackRateNote: "Indicative currency conversion — billed or confirmed in GEL",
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
      "Extra-hour rate applies to overtime beyond a 9-hour full-day charter. Bookings under a full day are billed at the hourly rate (3-hour minimum).",
      "Full Day covers up to 9 hours — on Maybach models, 9 hourly hours would be 2,700 ₾ vs. 2,500 ₾ for the full day (and overtime drops to 250 ₾/h). For 7–8 hour hires, you always pay the lower of hourly or full-day pricing.",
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
    requestQuote: "Reserve route",
    customQuoteLabel: "Confirmed in writing",
  },
  why: {
    eyebrow: "Why PrimeCarGeo",
    title: "The difference is in what never goes wrong.",
    items: [
      {
        title: "Punctual by design",
        description: "Flights tracked in real time, 60 minutes of complimentary airport waiting (15 min for city pickups), and a chauffeur on site before you land.",
      },
      {
        title: "Experienced chauffeurs",
        description: "Vetted, experienced professional chauffeurs in tailored attire — never an ordinary ride-hailing app.",
      },
      {
        title: "Fixed, clear pricing",
        description: "The rate confirmed in writing at booking is the rate you pay. No surge, no night surcharge, no detour billing.",
      },
      {
        title: "English, Russian & Georgian",
        description: "Clear communication in English, Russian, and Georgian from first WhatsApp message to final drop-off, 24 hours a day.",
      },
      {
        title: "Georgia end to end",
        description: "Tbilisi, Kutaisi, Batumi, Kazbegi, Kakheti, Borjomi, and Svaneti — one trusted operator for the whole itinerary.",
      },
      {
        title: "One point of contact",
        description: "A dedicated coordinator who knows your flight, preferences, and schedule directly on WhatsApp.",
      },
    ],
    protocolEyebrow: "How every dispatch works",
    protocolSteps: [
      { step: "01", title: "Written confirmation", detail: "Personal reply typically within 15 minutes with confirmed vehicle model year and final GEL fare." },
      { step: "02", title: "Chauffeur details in advance", detail: "Driver name, direct phone number, and license plate sent to you ahead of pickup." },
      { step: "03", title: "Live flight & arrival care", detail: "Flight tracked live; arrivals sign waiting inside the terminal with 60 min free wait." },
      { step: "04", title: "Clean settlement", detail: "Pay directly as agreed — cash, card, or corporate bank invoice with receipt on request." },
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
        q: "How do I book a ride and how fast do you confirm?",
        a: "Submit the 3-step booking request above, message us on WhatsApp, or use the concierge form. Our coordinator responds 24/7 — typically within 15 minutes — to confirm vehicle availability and your final fare in writing.",
      },
      {
        q: "Are prices really fixed?",
        a: "Yes. Tbilisi Airport (TBS) transfers, hourly hire (3-hour minimum), and full-day charters (up to 9 hours) follow our published tariffs, and intercity or KUT/BUS airport quotes are confirmed in writing before dispatch — with no surge or night surcharges.",
      },
      {
        q: "What are your waiting time and cancellation rules?",
        a: "Airport arrivals include 60 minutes of complimentary wait time after actual landing; city and hotel pickups include 15 minutes free wait. Cancellations made at least 24 hours before pickup are free. Cancellations within 24 hours may incur up to 50% of the confirmed fare, and within 3 hours or no-show up to 100%.",
      },
      {
        q: "Which vehicles do you operate?",
        a: "Five all-black 2025–2026 Mercedes-Benz vehicles: two V-Classes (2026 facelift and 2025 second unit), 2026 S-Class, 2026 Maybach S-Class, and 2026 Maybach EQS 680 SUV. Every vehicle is maintained to manufacturer standards and insured in accordance with Georgian law.",
      },
      {
        q: "Which languages do your chauffeurs speak?",
        a: "All PrimeCarGeo chauffeurs and dispatch coordinators communicate in English, Russian, and Georgian across every route.",
      },
      {
        q: "Can you handle multi-day itineraries across Georgia?",
        a: "Yes — we coordinate multi-day private tours across Kazbegi, Kakheti, Borjomi, Batumi, and Svaneti with a dedicated chauffeur and written itinerary pricing.",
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
    eyebrow: "Личный водитель · Грузия",
    seoHeading: "Частный автосервис Mercedes-Benz с водителем в Тбилиси и Грузии",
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
    title: "Чёрный автопарк, созданный для безупречного прибытия",
    lede: "Пять чёрных Mercedes-Benz 2025–2026 годов — обслуживание по стандартам марки, страхование по законодательству Грузии и водители в костюмах, говорящие на английском, русском и грузинском языках.",
    pax: "пасс.",
    bags: "багажа",
    airportLabel: "Аэропорт TBS (в одну сторону)",
    hourlyLabel: "Почасовая аренда",
    hourlyMin: "мин. 3 ч",
    dayLabel: "Полный день",
    dayHours: "до 9 ч",
    extraHourLabel: "Доп. час (после 9 ч)",
    requestVehicle: "Выбрать этот автомобиль",
    seeAllRates: "Смотреть полную таблицу тарифов ↓",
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
        description: "Фиксированные опубликованные тарифы из аэропорта Тбилиси (TBS) и письменное подтверждение фиксированной цены для Кутаиси (KUT) и Батуми (BUS) с отслеживанием рейса.",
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
    lede: "Водитель отслеживает ваш рейс в реальном времени, бесплатно ожидает до 60 минут после фактической посадки и встречает в зоне прилёта с именной табличкой.",
    features: [
      "60 минут бесплатного ожидания после посадки",
      "Встреча в зале прилёта с именной табличкой",
      "Детские кресла по предварительному запросу",
      "Охлаждённая вода и Wi-Fi в салоне",
    ],
    cta: "Заказать трансфер в аэропорт",
    rateCardTitle: "Аэропорты Грузии · Покрытие",
    rateCardSubtitle: "Каждая встреча в аэропорту включает контроль рейса и 60 минут бесплатного ожидания",
    oneWay: "в одну сторону",
    upToGuests: "до {n} гостей",
    tbsStartingFrom: "Опубликованные тарифы от {price}",
    seeTariffsCta: "Все тарифы TBS по моделям ↓",
    airportsList: [
      {
        code: "TBS",
        name: "Международный аэропорт Тбилиси",
        transferTime: "25–35 мин до центра Тбилиси",
        pricingSummary: "Фиксированные тарифы за автомобиль ({min}–{max}) — см. таблицу тарифов ниже.",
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
    note: "Все однодневные выезды в пределах 8–9 часов идут по опубликованному тарифу «Полный день». Односторонние междугородние переезды (Батуми, Кутаиси) и многодневные туры фиксируются письменно до подачи.",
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
      "«Полный день» включает до 9 часов работы — для Maybach 9 часов по почасовой ставке составили бы 2 700 ₾ против 2 500 ₾ за день (а каждый час сверх 9-го снижается до 250 ₾/ч). Для заказов на 7–8 часов всегда применяется меньшая из двух сумм.",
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
    eyebrow: "Почему PrimeCarGeo",
    title: "Разница заметна там, где всё идёт по плану.",
    items: [
      {
        title: "Пунктуальность по стандарту",
        description: "Контроль рейса в реальном времени, 60 минут бесплатного ожидания в аэропорту (15 минут по городу) и подача заранее.",
      },
      {
        title: "Опытные водители",
        description: "Проверенные профессиональные водители в деловом костюме — не случайный автомобиль из агрегатора.",
      },
      {
        title: "Фиксированный расчёт",
        description: "Подтверждённая сумма не меняется в пути. Без ночных коэффициентов и доплат за пробки.",
      },
      {
        title: "Английский, русский и грузинский",
        description: "Свободное общение на английском, русском и грузинском языках с первого сообщения в WhatsApp до завершения поездки, 24/7.",
      },
      {
        title: "Вся Грузия под ключ",
        description: "Тбилиси, Кутаиси, Батуми, Казбеги, Кахетия, Боржоми и Сванетия — единый оператор на весь маршрут.",
      },
      {
        title: "Один координатор",
        description: "Персональный менеджер в WhatsApp, который знает ваш рейс, маршрут и предпочтения.",
      },
    ],
    protocolEyebrow: "Как проходит каждая подача",
    protocolSteps: [
      { step: "01", title: "Письменное подтверждение", detail: "Ответ координатора обычно в течение 15 минут с точным годом авто и итоговой ценой в GEL." },
      { step: "02", title: "Данные водителя заранее", detail: "Имя водителя, прямой телефон и госномер автомобиля отправляются до подачи." },
      { step: "03", title: "Контроль рейса и встреча", detail: "Рейс отслеживается в реальном времени; встреча с именной табличкой и 60 мин ожидания." },
      { step: "04", title: "Прозрачный расчёт", detail: "Оплата по договорённости — наличными, картой или корпоративным счётом с квитанцией." },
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
        q: "Как оформить заказ и как быстро вы подтверждаете?",
        a: "Заполните 3-шаговую форму наверху страницы, напишите в WhatsApp или отправьте запрос консьержу ниже. Координатор отвечает 24/7 — обычно в течение 15 минут — и письменно подтверждает автомобиль и итоговую стоимость.",
      },
      {
        q: "Цены действительно фиксированные?",
        a: "Да. Тарифы из аэропорта Тбилиси (TBS), почасовая аренда (минимум 3 часа) и полный день (до 9 часов) строго соответствуют таблице, а междугородние маршруты и аэропорты KUT/BUS фиксируются письменно до выезда — без ночных и пиковых наценок.",
      },
      {
        q: "Какие правила ожидания и отмены бронирования?",
        a: "В аэропорту включено 60 минут бесплатного ожидания после фактической посадки, на городских подачах — 15 минут. Отмена за 24 часа и более — бесплатно. При отмене менее чем за 24 часа может удерживаться до 50% подтверждённого тарифа, менее чем за 3 часа или при неявке — до 100%.",
      },
      {
        q: "Какие автомобили входят в автопарк?",
        a: "Пять чёрных Mercedes-Benz 2025–2026 годов: два V-Class (рестайлинг 2026 и второй борт 2025), S-Class (2026), Maybach S-Class (2026) и электрический Maybach EQS 680 SUV (2026). Все автомобили обслуживаются по стандартам марки и застрахованы в соответствии с законодательством Грузии.",
      },
      {
        q: "На каких языках говорят водители?",
        a: "Водители и координаторы PrimeCarGeo общаются на английском, русском и грузинском языках на любом маршруте.",
      },
      {
        q: "Организуете ли вы многодневные туры по Грузии?",
        a: "Да — мы сопровождаем многодневные индивидуальные маршруты по Казбеги, Кахетии, Боржоми, Батуми и Сванетии с выделенным водителем и письменным расчётом.",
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
    eyebrow: "პერსონალური მძღოლი · საქართველო",
    seoHeading: "პერსონალური Mercedes-Benz მძღოლის სერვისი თბილისსა და საქართველოში",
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
    title: "შავი Mercedes-Benz ავტოპარკი პრესტიჟული ჩამოსვლისთვის",
    lede: "ხუთი 2025–2026 წლის შავი Mercedes-Benz — მწარმოებლის სტანდარტებით მოვლილი, საქართველოს კანონმდებლობით დაზღვეული და ინგლისურ-, რუსულ- და ქართულენოვანი პროფესიონალი მძღოლებით კლასიკურ კოსტიუმში.",
    pax: "მგზავრი",
    bags: "ბარგი",
    airportLabel: "TBS აეროპორტი (ერთი გზა)",
    hourlyLabel: "საათობრივი ტარიფი",
    hourlyMin: "მინ. 3 სთ",
    dayLabel: "სრული დღე",
    dayHours: "9 სთ-მდე",
    extraHourLabel: "დამატებითი სთ (9 სთ-ის შემდეგ)",
    requestVehicle: "ამ ავტომობილის არჩევა",
    seeAllRates: "სრული ტარიფების ცხრილი ↓",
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
        description: "გამოქვეყნებული ფიქსირებული ტარიფები თბილისის აეროპორტში (TBS) და წინასწარ წერილობით დადასტურებული ფიქსირებული ფასები ქუთაისის (KUT) და ბათუმის (BUS) აეროპორტებში რეისის მონიტორინგით.",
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
      "60 წუთი უფასო ლოდინი რეალური ჩამოფრენის შემდეგ",
      "დახვედრა ჩამოსვლის ზონაში სახელობითი აბრით",
      "საბავშვო სავარძლები წინასწარი მოთხოვნით",
      "სასმელი წყალი და Wi-Fi სალონში",
    ],
    cta: "აეროპორტის ტრანსფერის დაჯავშნა",
    rateCardTitle: "საქართველოს აეროპორტების დაფარვა",
    rateCardSubtitle: "ყველა აეროპორტის დახვედრა მოიცავს რეისის კონტროლს და 60 წუთ უფასო ლოდინს",
    oneWay: "ერთი გზა",
    upToGuests: "{n} სტუმრამდე",
    tbsStartingFrom: "გამოქვეყნებული ფიქსირებული ტარიფები {price}-დან",
    seeTariffsCta: "TBS ტარიფები ყველა მოდელზე ↓",
    airportsList: [
      {
        code: "TBS",
        name: "თბილისის საერთაშორისო აეროპორტი",
        transferTime: "25–35 წთ თბილისის ცენტრამდე",
        pricingSummary: "გამოქვეყნებული ფიქსირებული ტარიფები ({min}–{max}) — იხილეთ ცხრილი ქვემოთ.",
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
    note: "8–9 საათიანი ერთდღიანი გასვლები მოქმედებს გამოქვეყნებული «სრული დღის» ტარიფით. ცალმხრივი საქალაქთაშორისო ტრანსფერები (ბათუმი, ქუთაისი) და მრავალდღიანი ტურები წერილობით ფიქსირდება გამგზავრებამდე.",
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
      "«სრული დღე» მოიცავს 9 საათამდე მომსახურებას — Maybach-ზე 9 საათი საათობრივი ტარიფით იქნებოდა 2,700 ₾, ხოლო სრული დღე — 2,500 ₾ (მე-9 საათის შემდეგ კი დამატებითი საათი 250 ₾-ია). 7–8 საათიან ჯავშანზე ყოველთვის მოქმედებს ორი ტარიფიდან უფრო დაბალი.",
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
    eyebrow: "რატომ PrimeCarGeo",
    title: "განსხვავება დეტალებშია, რომლებიც არასდროს ღალატობს.",
    items: [
      {
        title: "პუნქტუალობა სტანდარტად",
        description: "რეისების მონიტორინგი რეალურ დროში, 60 წუთი უფასო ლოდინი აეროპორტში (15 წუთი ქალაქში) და დროული დახვედრა.",
      },
      {
        title: "გამოცდილი მძღოლები",
        description: "გამოცდილი, პროფესიონალი მძღოლები კლასიკურ კოსტიუმში — და არა შემთხვევითი ტაქსი.",
      },
      {
        title: "ფიქსირებული და მკაფიო ფასი",
        description: "დადასტურებული ტარიფი არ იცვლება. არავითარი ღამის დანამატი ან მოულოდნელი გადასახადი.",
      },
      {
        title: "ინგლისური, რუსული და ქართული",
        description: "თავისუფალი კომუნიკაცია ინგლისურ, რუსულ და ქართულ ენებზე პირველივე შეტყობინებიდან მგზავრობის დასრულებამდე, 24/7.",
      },
      {
        title: "მთელი საქართველო ერთ ოპერატორთან",
        description: "თბილისი, ქუთაისი, ბათუმი, ყაზბეგი, კახეთი, ბორჯომი და სვანეთი — სრული მარშრუტის კოორდინაცია.",
      },
      {
        title: "ერთი პერსონალური კონტაქტი",
        description: "პირადი კოორდინატორი WhatsApp-ში, რომელმაც იცის თქვენი რეისი, გრაფიკი და მოთხოვნები.",
      },
    ],
    protocolEyebrow: "როგორ მუშაობს თითოეული ჯავშანი",
    protocolSteps: [
      { step: "01", title: "წერილობითი დადასტურება", detail: "კოორდინატორის პასუხი დაახლოებით 15 წუთში ავტომობილის წელთან და საბოლოო GEL ტარიფთან ერთად." },
      { step: "02", title: "მძღოლის მონაცემები წინასწარ", detail: "მძღოლის სახელი, პირადი ნომერი და ავტომობილის სანომრე ნიშანი იგზავნება გამგზავრებამდე." },
      { step: "03", title: "რეისის კონტროლი და დახვედრა", detail: "რეისის რეალურ დროში მონიტორინგი, სახელობითი აბრა და 60 წუთი უფასო ლოდინი." },
      { step: "04", title: "გამჭვირვალე ანგარიშსწორება", detail: "გადახდა შეთანხმებული მეთოდით — ნაღდი, ბარათი ან კორპორაციული ინვოისი." },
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
        q: "როგორ დავჯავშნო მგზავრობა და რამდენ ხანში ადასტურებთ?",
        a: "შეავსეთ ზემოთ მოცემული 3-ნაბიჯიანი ფორმა, მოგვწერეთ WhatsApp-ში ან გამოიყენეთ კონსიერჟის ფორმა. კოორდინატორი პასუხობს 24/7 — ჩვეულებრივ 15 წუთში — და წერილობით გიდასტურებთ ავტომობილსა და საბოლოო ფასს.",
      },
      {
        q: "ფასები ნამდვილად ფიქსირებულია?",
        a: "დიახ. თბილისის აეროპორტის (TBS), საათობრივი (მინ. 3 სთ) და სრული დღის (9 სთ-მდე) ტარიფები გამოქვეყნებულია ცხრილში, ხოლო საქალაქთაშორისო და KUT/BUS აეროპორტის ფასები გამგზავრებამდე წერილობით ფიქსირდება — ღამის დანამატების გარეშე.",
      },
      {
        q: "როგორია ლოდინისა და გაუქმების პირობები?",
        a: "აეროპორტში ჩამოფრენის შემდეგ შედის 60 წუთი უფასო ლოდინი, ხოლო ქალაქში ჩასხდომაზე — 15 წუთი. გაუქმება ჩასხდომამდე მინიმუმ 24 საათით ადრე უფასოა. 24 საათზე ნაკლებ დროში გაუქმებისას შესაძლოა დაერიცხოს დადასტურებული ტარიფის 50%-მდე, ხოლო 3 საათზე ნაკლებ დროში ან გამოუცხადებლობისას — 100%-მდე.",
      },
      {
        q: "რომელი ავტომობილებია თქვენს ავტოპარკში?",
        a: "ხუთი 2025–2026 წლის შავი Mercedes-Benz: ორი V-Class (2026 წლის რესტაილინგი და 2025 წლის მეორე ერთეული), 2026 S-Class, 2026 Maybach S-Class და 2026 ელექტრო Maybach EQS 680 SUV. ყველა ავტომობილი მოვლილია მწარმოებლის სტანდარტით და დაზღვეულია საქართველოს კანონმდებლობის შესაბამისად.",
      },
      {
        q: "რა ენებზე საუბრობენ მძღოლები?",
        a: "PrimeCarGeo-ს მძღოლები და კოორდინატორები საუბრობენ ინგლისურ, რუსულ და ქართულ ენებზე ყველა მარშრუტზე.",
      },
      {
        q: "შეგიძლიათ მრავალდღიანი ტურების ორგანიზება?",
        a: "დიახ — ვაორგანიზებთ მრავალდღიან კერძო ტურებს ყაზბეგში, კახეთში, ბორჯომში, ბათუმსა და სვანეთში პერსონალური მძღოლითა და წინასწარ წერილობით დადასტურებული ტარიფით.",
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
