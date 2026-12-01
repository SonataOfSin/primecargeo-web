"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { CurrencyCode } from "@/lib/currency";
import { LOCALES, LOCALE_META, type Dictionary, type Locale } from "@/lib/i18n";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary;
  currency: CurrencyCode;
  onCurrencyChange: (c: CurrencyCode) => void;
  announcement?: string;
}

const CURRENCIES: CurrencyCode[] = ["GEL", "USD", "EUR"];

export function Navbar({
  locale,
  dict,
  currency,
  onCurrencyChange,
  announcement,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const skipText =
    locale === "ru"
      ? "Перейти к основному содержанию"
      : locale === "ka"
        ? "ძირითად შინაარსზე გადასვლა"
        : "Skip to main content";

  const links = [
    { href: `/${locale}#fleet`, label: dict.nav.fleet },
    { href: `/${locale}#airport`, label: dict.nav.airport },
    { href: `/${locale}#destinations`, label: dict.nav.destinations },
    { href: `/${locale}#services`, label: dict.nav.services },
    { href: `/${locale}#pricing`, label: dict.nav.pricing },
    { href: `/${locale}#corporate`, label: dict.nav.corporate },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  return (
    <>
      <a href="#main-content" className="skip-link">
        {skipText}
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
          scrolled || mobileOpen
            ? "border-b border-[#BF9850]/25 bg-[var(--color-onyx)]/95 backdrop-blur-md"
            : "bg-gradient-to-b from-[var(--color-onyx)]/85 to-transparent"
        }`}
      >
        {announcement && (
          <div className="border-b border-[#BF9850]/25 bg-[var(--color-onyx-elevated)] px-4 py-2 text-center text-xs tracking-[0.06em] text-[var(--color-ink-secondary-dark)]">
            {announcement}
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-px origin-left bg-[var(--color-gold)]/70 transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />

        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-8">
          <a
            href="#top"
            translate="no"
            className="flex shrink-0 items-baseline"
            aria-label="PrimeCarGeo — Home"
          >
            <span className="font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--color-ink-light)] sm:text-[28px]">
              PrimeCar<span className="text-[var(--color-gold)]">Geo</span>
            </span>
          </a>

          <nav className="hidden items-center gap-5 xl:flex 2xl:gap-7" aria-label="Primary navigation">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative whitespace-nowrap py-1.5 text-[13px] font-normal text-[var(--color-ink-secondary-dark)] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[var(--color-gold)] after:transition-[width] after:duration-200 hover:text-[var(--color-ink-light)] hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <div
              translate="no"
              className="flex items-center border border-white/15 bg-[var(--color-onyx-elevated)]/80"
              role="group"
              aria-label={dict.nav.currencyNote}
            >
              {CURRENCIES.map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={currency === code}
                  onClick={() => onCurrencyChange(code)}
                  className={`font-mono-tabular px-2.5 py-1.5 text-[11px] font-medium transition-colors duration-200 ${
                    currency === code
                      ? "bg-[var(--color-gold)] text-[var(--color-onyx)]"
                      : "text-[var(--color-ink-muted-dark)] hover:text-[var(--color-ink-light)]"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <div
              translate="no"
              className="flex items-center border border-white/15"
              role="group"
              aria-label="Language"
            >
              {LOCALES.map((loc) => (
                <Link
                  key={loc}
                  href={`/${loc}`}
                  aria-current={locale === loc ? "page" : undefined}
                  className={`font-mono-tabular px-2.5 py-1.5 text-[11px] font-medium uppercase transition-colors duration-200 ${
                    locale === loc
                      ? "bg-[var(--color-ink-light)] text-[var(--color-onyx)]"
                      : "text-[var(--color-ink-muted-dark)] hover:text-[var(--color-ink-light)]"
                  }`}
                >
                  {LOCALE_META[loc].short}
                </Link>
              ))}
            </div>

            <a
              href="#book"
              className="btn-gold ml-1 inline-flex h-9 items-center px-4 text-[13px] font-medium whitespace-nowrap"
            >
              {dict.nav.bookNow}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-[var(--color-ink-light)] lg:hidden"
            aria-label={mobileOpen ? dict.nav.menuClose : dict.nav.menuOpen}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="overscroll-contain border-t border-white/15 bg-[var(--color-onyx)] px-4 py-6 lg:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile navigation">
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-white/10 py-3 text-base font-normal text-[var(--color-ink-light)] transition-colors duration-200 hover:text-[var(--color-gold)]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div translate="no" className="flex items-center border border-white/15">
                {CURRENCIES.map((code) => (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={currency === code}
                    onClick={() => onCurrencyChange(code)}
                    className={`font-mono-tabular min-h-[44px] px-3.5 py-2 text-xs font-medium ${
                      currency === code
                        ? "bg-[var(--color-gold)] text-[var(--color-onyx)]"
                        : "text-[var(--color-ink-muted-dark)]"
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>

              <div translate="no" className="flex items-center border border-white/15">
                {LOCALES.map((loc) => (
                  <Link
                    key={loc}
                    href={`/${loc}`}
                    onClick={() => setMobileOpen(false)}
                    className={`font-mono-tabular inline-flex min-h-[44px] items-center px-3.5 py-2 text-xs font-medium uppercase ${
                      locale === loc
                        ? "bg-[var(--color-ink-light)] text-[var(--color-onyx)]"
                        : "text-[var(--color-ink-muted-dark)]"
                    }`}
                  >
                    {LOCALE_META[loc].short}
                  </Link>
                ))}
              </div>
            </div>

            <a
              href="#book"
              onClick={() => setMobileOpen(false)}
              className="btn-gold mt-5 flex h-12 w-full items-center justify-center text-sm font-medium"
            >
              {dict.nav.reserveRide}
            </a>
          </div>
        )}
      </header>
    </>
  );
}
