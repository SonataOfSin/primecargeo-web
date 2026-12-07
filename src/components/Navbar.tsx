"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { CurrencyCode } from "@/lib/currency";
import { LOCALES, LOCALE_META, type Dictionary, type Locale } from "@/lib/i18n";
import { useSiteState } from "./SiteStateProvider";

interface NavbarProps {
  locale: Locale;
  navLabels: Dictionary["nav"];
  announcement?: string;
  localeHrefPrefix?: string;
}

const CURRENCIES: CurrencyCode[] = ["GEL", "USD", "EUR"];

export function Navbar({
  locale,
  navLabels,
  announcement,
  localeHrefPrefix = "",
}: NavbarProps) {
  const { currency, setCurrency } = useSiteState();
  const [mobileOpen, setMobileOpen] = useState(false);

  const logoHref = localeHrefPrefix ? `/${locale}` : "#top";
  const bookHref = localeHrefPrefix ? `/${locale}#book` : "#book";

  const skipText =
    locale === "ru"
      ? "Перейти к основному содержанию"
      : locale === "ka"
        ? "ძირითად შინაარსზე გადასვლა"
        : "Skip to main content";

  const links = [
    { href: `/${locale}#fleet`, label: navLabels.fleet },
    { href: `/${locale}#pricing`, label: navLabels.pricing },
    { href: `/${locale}#destinations`, label: navLabels.destinations },
    { href: `/${locale}#corporate`, label: navLabels.corporate },
    { href: `/${locale}/blog`, label: navLabels.guides },
    { href: `/${locale}/about`, label: navLabels.about },
    { href: `/${locale}/contact`, label: navLabels.contact },
  ];

  const isKa = locale === "ka";

  return (
    <>
      <a href="#main-content" className="skip-link">
        {skipText}
      </a>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[var(--color-ink)]/95 backdrop-blur-md">
        {announcement && (
          <div className="border-b border-white/10 bg-[var(--color-ink-elevated)] px-4 py-2 text-center text-xs text-[var(--color-ink-secondary-dark)]">
            {announcement}
          </div>
        )}

        <div className="mx-auto flex h-[70px] max-w-[var(--container-max)] items-center justify-between gap-4 px-5 sm:h-[78px] sm:px-10">
          <Link
            href={logoHref}
            prefetch={false}
            translate="no"
            className="flex min-h-[44px] shrink-0 items-center"
            aria-label="PrimeCarGeo — Home"
          >
            <span className="text-xl font-semibold tracking-[-0.02em] text-[var(--color-ink-light)] sm:text-2xl">
              PrimeCar<span className="text-[var(--color-accent)]">Geo</span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-4 xl:flex 2xl:gap-6"
            aria-label="Primary navigation"
          >
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className="inline-flex min-h-[44px] items-center whitespace-nowrap text-[13px] font-normal text-[var(--color-ink-secondary-dark)] transition-colors duration-150 hover:text-[var(--color-ink-light)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 xl:flex 2xl:gap-3">
            <div
              translate="no"
              className="flex items-center overflow-hidden rounded-[var(--radius-btn)] border border-white/15 bg-[var(--color-ink-elevated)]"
              role="group"
              aria-label={navLabels.currencyNote}
            >
              {CURRENCIES.map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={currency === code}
                  onClick={() => setCurrency(code)}
                  className={`font-mono-tabular min-h-[44px] min-w-[44px] px-2.5 text-xs font-medium transition-colors duration-150 ${
                    currency === code
                      ? "bg-[var(--color-accent)] text-[var(--color-ink)]"
                      : "text-[var(--color-ink-muted-dark)] hover:text-[var(--color-ink-light)]"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <div
              translate="no"
              className="flex items-center overflow-hidden rounded-[var(--radius-btn)] border border-white/15"
              role="group"
              aria-label="Language"
            >
              {LOCALES.map((loc) => (
                <Link
                  key={loc}
                  href={`/${loc}${localeHrefPrefix}`}
                  prefetch={false}
                  aria-current={locale === loc ? "page" : undefined}
                  className={`font-mono-tabular inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2.5 text-xs font-medium uppercase transition-colors duration-150 ${
                    locale === loc
                      ? "bg-[var(--color-paper)] text-[var(--color-ink)]"
                      : "text-[var(--color-ink-muted-dark)] hover:text-[var(--color-ink-light)]"
                  }`}
                >
                  {LOCALE_META[loc].short}
                </Link>
              ))}
            </div>

            <Link
              href={bookHref}
              prefetch={false}
              className={`btn-primary inline-flex min-h-[44px] items-center px-5 text-[12px] font-semibold whitespace-nowrap ${
                isKa ? "tracking-normal" : "uppercase tracking-[0.1em]"
              }`}
            >
              {navLabels.bookNow}
            </Link>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <div
              translate="no"
              className="hidden items-center overflow-hidden rounded-[var(--radius-btn)] border border-white/15 bg-[var(--color-ink-elevated)] md:flex"
              role="group"
              aria-label={navLabels.currencyNote}
            >
              {CURRENCIES.map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={currency === code}
                  onClick={() => setCurrency(code)}
                  className={`font-mono-tabular min-h-[44px] min-w-[44px] px-2.5 text-xs font-medium transition-colors duration-150 ${
                    currency === code
                      ? "bg-[var(--color-accent)] text-[var(--color-ink)]"
                      : "text-[var(--color-ink-muted-dark)] hover:text-[var(--color-ink-light)]"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <div
              translate="no"
              className="flex items-center overflow-hidden rounded-[var(--radius-btn)] border border-white/15"
              role="group"
              aria-label="Language"
            >
              {LOCALES.map((loc) => (
                <Link
                  key={loc}
                  href={`/${loc}${localeHrefPrefix}`}
                  prefetch={false}
                  aria-current={locale === loc ? "page" : undefined}
                  className={`font-mono-tabular inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 text-xs font-medium uppercase ${
                    locale === loc
                      ? "bg-[var(--color-paper)] text-[var(--color-ink)]"
                      : "text-[var(--color-ink-muted-dark)]"
                  }`}
                >
                  {LOCALE_META[loc].short}
                </Link>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-btn)] border border-white/15 text-[var(--color-ink-light)]"
              aria-label={mobileOpen ? navLabels.menuClose : navLabels.menuOpen}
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
        </div>

        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="overscroll-contain border-t border-white/15 bg-[var(--color-ink)] px-5 py-5 sm:px-10 xl:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile navigation">
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={false}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center border-b border-white/10 text-base font-normal text-[var(--color-ink-light)]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-5 flex items-center justify-between gap-4">
              <span className="text-xs text-[var(--color-ink-muted-dark)]">
                {navLabels.currencyNote}
              </span>
              <div
                translate="no"
                className="flex items-center overflow-hidden rounded-[var(--radius-btn)] border border-white/15 bg-[var(--color-ink-elevated)]"
              >
                {CURRENCIES.map((code) => (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={currency === code}
                    onClick={() => setCurrency(code)}
                    className={`font-mono-tabular min-h-[44px] px-4 text-xs font-medium ${
                      currency === code
                        ? "bg-[var(--color-accent)] text-[var(--color-ink)]"
                        : "text-[var(--color-ink-muted-dark)]"
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            <Link
              href={bookHref}
              prefetch={false}
              onClick={() => setMobileOpen(false)}
              className={`btn-primary mt-5 flex h-12 w-full items-center justify-center text-sm font-semibold ${
                isKa ? "tracking-normal" : "uppercase tracking-[0.08em]"
              }`}
            >
              {navLabels.reserveRide}
            </Link>
          </div>
        )}
      </header>
    </>
  );
}
