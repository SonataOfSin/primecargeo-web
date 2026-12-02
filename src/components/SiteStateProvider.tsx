"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { FALLBACK_RATES, formatMoney, type CurrencyCode, type ExchangeRates } from "@/lib/currency";
import type { Locale } from "@/lib/i18n";

export interface BookingPrefill {
  serviceType?: string;
  pickup?: string;
  dropoff?: string;
  vehicleId?: number;
  nonce: number;
}

interface SiteStateContextValue {
  currency: CurrencyCode;
  rates: ExchangeRates;
  setCurrency: (next: CurrencyCode) => void;
  prefill: BookingPrefill | null;
  jumpToBooking: (next: Omit<BookingPrefill, "nonce">) => void;
}

const SiteStateContext = createContext<SiteStateContextValue | null>(null);

export function SiteStateProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("GEL");
  const [rates, setRates] = useState<ExchangeRates>(FALLBACK_RATES);
  const [prefill, setPrefill] = useState<BookingPrefill | null>(null);
  const fetchedRatesRef = useRef(false);

  const loadRatesIfNeeded = useCallback(() => {
    if (fetchedRatesRef.current) return;
    fetchedRatesRef.current = true;
    fetch("/api/rates")
      .then((res) => (res.ok ? res.json() : FALLBACK_RATES))
      .then((data: ExchangeRates) => setRates(data))
      .catch(() => setRates(FALLBACK_RATES));
  }, []);

  useEffect(() => {
    try {
      const savedCurrency = localStorage.getItem("primecargeo_currency");
      if (savedCurrency === "GEL" || savedCurrency === "USD" || savedCurrency === "EUR") {
        setCurrencyState(savedCurrency);
        if (savedCurrency !== "GEL") {
          loadRatesIfNeeded();
        }
      }
      localStorage.setItem("primecargeo_locale", locale);
    } catch {
      // Ignore storage access restrictions
    }
  }, [locale, loadRatesIfNeeded]);

  const setCurrency = useCallback(
    (next: CurrencyCode) => {
      setCurrencyState(next);
      if (next !== "GEL") {
        loadRatesIfNeeded();
      }
      try {
        localStorage.setItem("primecargeo_currency", next);
      } catch {
        // Ignore
      }
    },
    [loadRatesIfNeeded],
  );

  const jumpToBooking = useCallback((next: Omit<BookingPrefill, "nonce">) => {
    setPrefill({ ...next, nonce: Date.now() });
    const el = document.getElementById("book");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <SiteStateContext.Provider value={{ currency, rates, setCurrency, prefill, jumpToBooking }}>
      {children}
    </SiteStateContext.Provider>
  );
}

export function useSiteState(): SiteStateContextValue {
  const ctx = useContext(SiteStateContext);
  if (!ctx) {
    throw new Error("useSiteState must be used inside SiteStateProvider");
  }
  return ctx;
}

export function PriceText({ gel }: { gel: number }) {
  const { currency, rates } = useSiteState();
  return <>{formatMoney(gel, currency, rates)}</>;
}

export function AirportPromiseLine({
  template,
  lowestAirportGel,
  suffix,
}: {
  template: string;
  lowestAirportGel: number;
  suffix: string;
}) {
  const { currency, rates } = useSiteState();
  return (
    <>
      {template.replace("{price}", formatMoney(lowestAirportGel, currency, rates))}
      {suffix}
    </>
  );
}

export function AirportPricingSummary({
  template,
  minGel,
  maxGel,
}: {
  template: string;
  minGel: number;
  maxGel: number;
}) {
  const { currency, rates } = useSiteState();
  return (
    <>
      {template
        .replace("{min}", formatMoney(minGel, currency, rates))
        .replace("{max}", formatMoney(maxGel, currency, rates))}
    </>
  );
}

export function JumpBookingButton({
  label,
  prefill,
  className,
}: {
  label: string;
  prefill: Omit<BookingPrefill, "nonce">;
  className?: string;
}) {
  const { jumpToBooking } = useSiteState();
  return (
    <button type="button" onClick={() => jumpToBooking(prefill)} className={className}>
      {label}
    </button>
  );
}
