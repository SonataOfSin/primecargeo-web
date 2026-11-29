"use client";

import { useEffect, useState } from "react";
import { FALLBACK_RATES, type CurrencyCode, type ExchangeRates } from "@/lib/currency";
import type { FleetVehicle, SiteSettings } from "@/lib/db";
import type { Dictionary, Locale } from "@/lib/i18n";
import { BookingSection, type BookingPrefill } from "./BookingSection";
import {
  AirportSection,
  DestinationsSection,
  FaqSection,
  PricingSection,
  ServicesSection,
  WhySection,
} from "./EditorialSections";
import { FleetShowroom } from "./FleetShowroom";
import { ContactSection, CorporateSection, FloatingActions, Footer } from "./FormsAndFooter";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import { Reveal } from "./Reveal";

interface PrimeCarSiteProps {
  locale: Locale;
  dict: Dictionary;
  initialVehicles: FleetVehicle[];
  settings: SiteSettings;
}

export function PrimeCarSite({ locale, dict, initialVehicles, settings }: PrimeCarSiteProps) {
  const [currency, setCurrency] = useState<CurrencyCode>("GEL");
  const [rates, setRates] = useState<ExchangeRates>(FALLBACK_RATES);
  const [prefill, setPrefill] = useState<BookingPrefill | null>(null);

  useEffect(() => {
    try {
      const savedCurrency = localStorage.getItem("primecargeo_currency");
      if (savedCurrency === "GEL" || savedCurrency === "USD" || savedCurrency === "EUR") {
        setCurrency(savedCurrency);
      }
      localStorage.setItem("primecargeo_locale", locale);
    } catch {
      // Ignore storage access restrictions
    }

    fetch("/api/rates")
      .then((res) => (res.ok ? res.json() : FALLBACK_RATES))
      .then((data: ExchangeRates) => setRates(data))
      .catch(() => setRates(FALLBACK_RATES));
  }, [locale]);

  function handleCurrencyChange(next: CurrencyCode) {
    setCurrency(next);
    try {
      localStorage.setItem("primecargeo_currency", next);
    } catch {
      // Ignore
    }
  }

  function jumpToBooking(next: Omit<BookingPrefill, "nonce">) {
    setPrefill({ ...next, nonce: Date.now() });
    const el = document.getElementById("book");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-[#0D0C0A] text-[#F6F2EB]">
      <Navbar
        locale={locale}
        dict={dict}
        currency={currency}
        onCurrencyChange={handleCurrencyChange}
        announcement={settings.announcement_enabled ? settings.announcement_text : undefined}
      />

      <main id="main-content" tabIndex={-1}>
        <HeroSection locale={locale} dict={dict} />

        <Reveal>
          <BookingSection
            locale={locale}
            dict={dict}
            vehicles={initialVehicles}
            currency={currency}
            rates={rates}
            settings={settings}
            prefill={prefill}
          />
        </Reveal>

        <Reveal>
          <FleetShowroom
            locale={locale}
            dict={dict}
            vehicles={initialVehicles}
            currency={currency}
            rates={rates}
            onSelectVehicleForBooking={(vehicle) => jumpToBooking({ vehicleId: vehicle.id })}
          />
        </Reveal>

        <Reveal>
          <ServicesSection dict={dict} />
        </Reveal>

        <Reveal>
          <AirportSection
            dict={dict}
            vehicles={initialVehicles}
            currency={currency}
            rates={rates}
            onReserveAirport={() =>
              jumpToBooking({
                serviceType: dict.booking.services.airport,
                pickup: dict.booking.fields.fromDefault,
                dropoff: dict.booking.fields.toDefault,
              })
            }
          />
        </Reveal>

        <Reveal>
          <DestinationsSection
            locale={locale}
            dict={dict}
            onSelectRoute={(from, to, destId) =>
              jumpToBooking({
                serviceType:
                  destId === "tbilisi"
                    ? dict.booking.services.airport
                    : dict.booking.services.tour,
                pickup: from,
                dropoff: to,
              })
            }
          />
        </Reveal>

        <Reveal>
          <PricingSection
            locale={locale}
            dict={dict}
            vehicles={initialVehicles}
            currency={currency}
            rates={rates}
            settings={settings}
            onCurrencyChange={handleCurrencyChange}
            onReserveVehicle={(vehicle) => jumpToBooking({ vehicleId: vehicle.id })}
            onRequestRouteQuote={(from, to) =>
              jumpToBooking({
                serviceType: dict.booking.services.tour,
                pickup: from,
                dropoff: to,
              })
            }
          />
        </Reveal>

        <Reveal>
          <WhySection dict={dict} />
        </Reveal>

        <Reveal>
          <CorporateSection locale={locale} dict={dict} />
        </Reveal>

        <Reveal>
          <FaqSection dict={dict} />
        </Reveal>

        <Reveal>
          <ContactSection locale={locale} dict={dict} settings={settings} />
        </Reveal>
      </main>

      <Footer locale={locale} dict={dict} settings={settings} />
      <FloatingActions dict={dict} settings={settings} />
    </div>
  );
}
