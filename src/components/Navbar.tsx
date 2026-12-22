"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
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
  const { currency, setCurrency, headerSolid, activeSection } = useSiteState();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isInnerPage = Boolean(localeHrefPrefix);
  const solid = isInnerPage || headerSolid || mobileOpen;

  const logoHref = isInnerPage ? `/${locale}` : "#top";
  const hasOwnBookingForm = !isInnerPage || localeHrefPrefix === "/fleet";
  const bookHref = hasOwnBookingForm ? "#book" : `/${locale}#book`;
  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;

  const skipText =
    locale === "ru"
      ? "Перейти к основному содержанию"
      : locale === "ka"
        ? "ძირითად შინაარსზე გადასვლა"
        : "Skip to main content";

  /* `short` replaces `label` in the desktop bar, where the full names do not fit. */
  const links: Array<{ href: string; label: string; short?: string; active: boolean }> = [
    {
      href: `/${locale}/delegations`,
      label: navLabels.delegations,
      short: navLabels.delegationsShort,
      active: localeHrefPrefix === "/delegations",
    },
    {
      href: `/${locale}/fleet`,
      label: navLabels.fleetAirports,
      short: navLabels.fleet,
      active: localeHrefPrefix.startsWith("/fleet"),
    },
    {
      href: `/${locale}/aviation`,
      label: navLabels.aviation,
      short: navLabels.aviationShort,
      active: localeHrefPrefix === "/aviation",
    },
    {
      href: `/${locale}/wellness`,
      label: navLabels.wellness,
      active: localeHrefPrefix === "/wellness",
    },
    {
      href: `/${locale}/fleet#pricing`,
      label: navLabels.pricing,
      active: false,
    },
    {
      href: `/${locale}/blog`,
      label: navLabels.guides,
      active: localeHrefPrefix.startsWith("/blog"),
    },
    {
      href: `/${locale}/contact`,
      label: navLabels.contact,
      active: localeHrefPrefix === "/contact" || (!isInnerPage && activeSection === "contact"),
    },
  ];

  const isKa = locale === "ka";
  const languageLabel =
    locale === "ru" ? "Язык" : locale === "ka" ? "ენა" : "Language";
  const segmentedGroupBase = solid
    ? "items-center rounded-full border border-[var(--color-line)] bg-[var(--color-ink-elevated)] p-[3px]"
    : "items-center rounded-full border border-white/22 bg-white/[0.06] p-[3px]";
  const segmentedGroupClass = `inline-flex ${segmentedGroupBase}`;

  const segmentedBtnClass = (isActive: boolean) => {
    return isActive
      ? "bg-[var(--color-accent)] text-[var(--color-night)]"
      : "text-[var(--color-ink-secondary-dark)] hover:text-white";
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        {skipText}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-[100] border-b transition-[background-color,color,border-color,box-shadow] duration-300 ease-[var(--ease-out)] ${
          solid
            ? "border-[var(--color-line)] bg-[var(--color-night)]/95 text-[var(--color-ink-light)] shadow-[0_10px_36px_rgba(0,0,0,0.55)] backdrop-blur-md"
            : "border-transparent bg-transparent text-[var(--color-ink-light)]"
        }`}
      >
        {announcement && (
          <div className="border-b border-white/10 bg-[var(--color-night)] px-4 py-1.5 text-center text-xs text-[var(--color-ink-secondary-dark)]">
            {announcement}
          </div>
        )}

        <div className="pcg-container flex h-[68px] items-center justify-between gap-2 sm:h-[78px] sm:gap-4">
          <Link
            href={logoHref}
            prefetch={false}
            translate="no"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 sm:gap-2.5"
            aria-label="PrimeCarGeo — Home"
          >
            <span className="pcg-brand-mark" aria-hidden="true" />
            <span className="font-serif-editorial text-[20px] leading-none sm:text-[26px]">
              PrimeCar
              <span
                className={
                  solid ? "text-[var(--color-accent-on-light)]" : "text-[var(--color-accent)]"
                }
              >
                Geo
              </span>
            </span>
          </Link>

          <nav
            className="pcg-desktop-nav ml-auto"
            aria-label="Primary navigation"
          >
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                aria-current={item.active ? "page" : undefined}
                className={`relative inline-flex min-h-[44px] items-center whitespace-nowrap text-[13px] font-bold transition-colors duration-200 ${
                  item.active
                    ? "text-[var(--color-accent-light)]"
                    : "text-[var(--color-ink-secondary-dark)] hover:text-[var(--color-ink-light)]"
                }`}
              >
                <span>{item.short ?? item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-2 h-px bg-[var(--color-accent)] transition-transform duration-300 ease-[var(--ease-out)] ${
                    item.active ? "origin-left scale-x-100" : "origin-right scale-x-0"
                  }`}
                />
              </Link>
            ))}
          </nav>

          <div className="pcg-nav-desktop-actions">
            <div
              translate="no"
              className={segmentedGroupClass}
              role="group"
              aria-label={navLabels.currencyNote}
            >
              {CURRENCIES.map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={currency === code}
                  onClick={() => setCurrency(code)}
                  className={`font-mono-tabular min-h-[34px] min-w-[38px] rounded-full px-2.5 text-[11px] font-extrabold transition-colors duration-200 ${segmentedBtnClass(
                    currency === code,
                  )}`}
                >
                  {code}
                </button>
              ))}
            </div>

            <div
              translate="no"
              className={segmentedGroupClass}
              role="group"
              aria-label="Language"
            >
              {LOCALES.map((loc) => (
                <Link
                  key={loc}
                  href={`/${loc}${localeHrefPrefix}`}
                  prefetch={false}
                  aria-current={locale === loc ? "page" : undefined}
                  className={`font-mono-tabular inline-flex min-h-[34px] min-w-[36px] items-center justify-center rounded-full px-2.5 text-[11px] font-extrabold uppercase transition-colors duration-200 ${segmentedBtnClass(
                    locale === loc,
                  )}`}
                >
                  {LOCALE_META[loc].short}
                </Link>
              ))}
            </div>

            <Link
              href={bookHref}
              prefetch={false}
              className={`btn-primary min-h-[42px] px-[18px] text-[12px] whitespace-nowrap ${
                isKa ? "tracking-normal" : ""
              }`}
            >
              {navLabels.bookNow}
            </Link>
          </div>

          <div className="pcg-menu-toggle ml-auto shrink-0 items-center gap-1.5 sm:gap-2">
            <div
              translate="no"
              className={`hidden md:inline-flex ${segmentedGroupBase}`}
              role="group"
              aria-label={navLabels.currencyNote}
            >
              {CURRENCIES.map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={currency === code}
                  onClick={() => setCurrency(code)}
                  className={`font-mono-tabular min-h-[36px] min-w-[38px] rounded-full px-2.5 text-[11px] font-extrabold transition-colors duration-200 ${segmentedBtnClass(
                    currency === code,
                  )}`}
                >
                  {code}
                </button>
              ))}
            </div>

            <div
              translate="no"
              className={segmentedGroupClass}
              role="group"
              aria-label="Language"
            >
              {LOCALES.map((loc) => (
                <Link
                  key={loc}
                  href={`/${loc}${localeHrefPrefix}`}
                  prefetch={false}
                  aria-current={locale === loc ? "page" : undefined}
                  className={`font-mono-tabular inline-flex min-h-[34px] min-w-[28px] items-center justify-center rounded-full px-1.5 text-[11px] font-extrabold uppercase transition-colors duration-200 sm:min-h-[36px] sm:min-w-[34px] sm:px-2 ${segmentedBtnClass(
                    locale === loc,
                  )}`}
                >
                  {LOCALE_META[loc].short}
                </Link>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`inline-flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full border transition-colors duration-200 sm:h-[42px] sm:w-[42px] ${
                solid
                  ? "border-[var(--color-ink-dark)]/25 text-[var(--color-ink-dark)]"
                  : "border-white/35 text-white"
              }`}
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
            className="overscroll-contain max-h-[calc(100vh-68px)] overflow-y-auto border-t border-[var(--color-line)] bg-[var(--color-paper)] px-5 pt-2 pb-6 text-[var(--color-ink-dark)] shadow-[0_30px_60px_rgba(17,23,18,0.12)] sm:px-8"
          >
            <nav className="grid pb-4" aria-label="Mobile navigation">
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={false}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center justify-between border-b border-[var(--color-line)] py-3.5 text-[17px] font-semibold tracking-[-0.015em]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--color-ink-muted-light)]" aria-hidden="true" />
                </Link>
              ))}
            </nav>

            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[var(--color-ink-muted-light)]">
                {languageLabel}
              </span>
              <div
                translate="no"
                role="group"
                aria-label={languageLabel}
                className="inline-flex items-center rounded-full border border-[var(--color-line)] bg-[var(--color-ink-elevated)] p-[3px]"
              >
                {LOCALES.map((loc) => (
                  <Link
                    key={loc}
                    href={`/${loc}${localeHrefPrefix}`}
                    prefetch={false}
                    aria-current={locale === loc ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`font-mono-tabular inline-flex min-h-[38px] min-w-[44px] items-center justify-center rounded-full px-3 text-xs font-extrabold uppercase ${
                      locale === loc
                        ? "bg-[var(--color-accent)] text-[var(--color-night)]"
                        : "text-[var(--color-ink-secondary-dark)]"
                    }`}
                  >
                    {LOCALE_META[loc].short}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[var(--color-ink-muted-light)]">
                {navLabels.currencyNote}
              </span>
              <div
                translate="no"
                className="inline-flex items-center rounded-full border border-[var(--color-line)] bg-[var(--color-ink-elevated)] p-[3px]"
              >
                {CURRENCIES.map((code) => (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={currency === code}
                    onClick={() => setCurrency(code)}
                    className={`font-mono-tabular min-h-[38px] min-w-[44px] rounded-full px-3 text-xs font-extrabold ${
                      currency === code
                        ? "bg-[var(--color-accent)] text-[var(--color-night)]"
                        : "text-[var(--color-ink-secondary-dark)]"
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-2.5">
              <Link
                href={bookHref}
                prefetch={false}
                onClick={() => setMobileOpen(false)}
                className="btn-dark flex h-12 w-full items-center justify-center text-sm"
              >
                <span>{navLabels.reserveRide}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="btn-outline flex h-12 w-full items-center justify-center gap-2 text-sm"
              >
                <MessageCircle className="h-4 w-4 text-[var(--color-whatsapp)]" aria-hidden="true" />
                <span>{navLabels.whatsappConcierge}</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
