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
import { usePathname } from "next/navigation";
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
  headerSolid: boolean;
  pastHero: boolean;
  activeSection: string;
}

const SiteStateContext = createContext<SiteStateContextValue | null>(null);

export function SiteStateProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [currency, setCurrencyState] = useState<CurrencyCode>("GEL");
  const [rates, setRates] = useState<ExchangeRates>(FALLBACK_RATES);
  const [prefill, setPrefill] = useState<BookingPrefill | null>(null);
  const [headerSolid, setHeaderSolid] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [activeSection, setActiveSection] = useState("");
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

  /* Single rAF-throttled passive scroll listener shared by header & floating actions */
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const y = window.scrollY;
      const nextSolid = y > 24;
      const nextPastHero = y > 520;
      setHeaderSolid((prev) => (prev === nextSolid ? prev : nextSolid));
      setPastHero((prev) => (prev === nextPastHero ? prev : nextPastHero));
      frame = 0;
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  /* Single IntersectionObserver for scroll-reveal & active homepage nav section */
  useEffect(() => {
    const items = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"),
    );
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let revealObserver: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;
    const observed = new WeakSet<HTMLElement>();

    const registerReveal = (el: HTMLElement) => {
      if (el.classList.contains("is-visible") || observed.has(el)) return;
      if (reduced || !revealObserver) {
        el.classList.add("is-visible");
        return;
      }
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add("is-visible");
      } else {
        observed.add(el);
        revealObserver.observe(el);
      }
    };

    if (reduced || typeof IntersectionObserver === "undefined") {
      items.forEach((el) => el.classList.add("is-visible"));
    } else {
      document.documentElement.classList.add("pcg-reveal-init");
      revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px" },
      );
      items.forEach(registerReveal);

      if (typeof MutationObserver !== "undefined") {
        const root = document.getElementById("main-content") ?? document.body;
        mutationObserver = new MutationObserver((mutations) => {
          for (const mutation of mutations) {
            for (const node of mutation.addedNodes) {
              if (!(node instanceof HTMLElement)) continue;
              if (node.matches("[data-reveal]:not(.is-visible)")) {
                registerReveal(node);
              }
              node
                .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)")
                .forEach(registerReveal);
            }
          }
        });
        mutationObserver.observe(root, { childList: true, subtree: true });
      }
    }

    let sectionObserver: IntersectionObserver | null = null;
    const isHome = pathname === `/${locale}` || pathname === `/${locale}/` || pathname === "/";
    if (isHome && typeof IntersectionObserver !== "undefined") {
      const sections = document.querySelectorAll<HTMLElement>("main section[id]");
      if (sections.length > 0) {
        sectionObserver = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                setActiveSection(entry.target.id);
              }
            }
          },
          { rootMargin: "-25% 0px -65%", threshold: 0 },
        );
        sections.forEach((sec) => sectionObserver?.observe(sec));
      }
    } else {
      setActiveSection("");
    }

    return () => {
      mutationObserver?.disconnect();
      revealObserver?.disconnect();
      sectionObserver?.disconnect();
    };
  }, [pathname, locale]);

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
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <SiteStateContext.Provider
      value={{
        currency,
        rates,
        setCurrency,
        prefill,
        jumpToBooking,
        headerSolid,
        pastHero,
        activeSection,
      }}
    >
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
