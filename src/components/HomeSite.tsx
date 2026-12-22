import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import type { FleetVehicle, SiteSettings } from "@/lib/db";
import { HOME_CONTENT, type HomeContent } from "@/lib/home-content";
import type { Dictionary, Locale } from "@/lib/i18n";
import { toBookingVehicles } from "@/lib/vehicle-view";
import { BookingSection } from "./BookingSection";
import { Footer } from "./Footer";
import {
  LazyContactSection,
  LazyCorporateSection,
  LazyFloatingActions,
} from "./LazyBelowFold";
import { Navbar } from "./Navbar";
import { ReviewsSection } from "./ReviewsSection";
import { pageHeadingClass, sectionHeadingClass } from "./section-styles";
import { PriceText } from "./SiteStateProvider";
import { StepsSection } from "./StepsSection";

function HomeHero({ locale, copy }: { locale: Locale; copy: HomeContent["hero"] }) {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative bg-[var(--color-night)] pt-[108px] pb-16 text-[var(--color-ink-light)] sm:pt-[132px] sm:pb-20 lg:pt-[152px] lg:pb-24"
    >
      <div className="pcg-container grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16">
        <div>
          <h1 id="hero-title" className={`text-[var(--color-ink-light)] ${pageHeadingClass(locale)}`}>
            {copy.titleLead}
            <em
              className={`font-serif-editorial text-[var(--color-accent-light)] ${
                locale === "ka" ? "not-italic" : "italic"
              }`}
            >
              {copy.titleAccent}
            </em>
          </h1>
          <p className="mt-6 max-w-[52ch] text-[16px] leading-[1.8] text-[var(--color-ink-secondary-dark)] sm:text-[17px]">
            {copy.lede}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href="#contact" className="btn-primary min-h-[52px] px-8 text-sm tracking-[0.01em]">
              <span>{copy.requestLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#book"
              className="inline-flex min-h-[44px] items-center text-sm font-bold text-[var(--color-ink-light)] underline decoration-[rgba(197,160,89,0.65)] underline-offset-[7px] transition-colors duration-200 hover:text-[var(--color-accent-light)] hover:decoration-[var(--color-accent-light)]"
            >
              {copy.bookLabel}
            </a>
          </div>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-[rgba(197,160,89,0.28)] bg-[var(--color-ink-elevated)] shadow-[0_32px_80px_rgba(0,0,0,0.65)] lg:aspect-[1/0.92]">
          <Image
            src="/images/fleet/maybach-s-class/hotel-arrival.jpg"
            alt={copy.imageAlt}
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 46vw"
            quality={84}
            className="object-cover object-[42%_50%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10"
          />
        </div>
      </div>
    </section>
  );
}

function HomeServices({ locale, copy }: { locale: Locale; copy: HomeContent["services"] }) {
  return (
    <section
      id="services"
      className="pcg-section bg-[var(--color-paper)] text-[var(--color-ink-dark)]"
    >
      <div className="pcg-container">
        <h2 className={sectionHeadingClass(locale)}>{copy.title}</h2>
        <ul className="mt-10 border-t border-[rgba(197,160,89,0.24)]">
          {copy.items.map((item, idx) => (
            <li key={item.href} className="border-b border-[var(--color-line)]">
              <Link
                href={`/${locale}${item.href}`}
                prefetch={false}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 px-2 py-6 transition-colors duration-200 hover:bg-[var(--color-ink-elevated)] sm:px-4 lg:grid-cols-[52px_minmax(0,0.8fr)_minmax(0,1.2fr)_auto] lg:gap-x-10 lg:py-7"
              >
                <span
                  aria-hidden="true"
                  className="font-mono-tabular text-xs font-bold tracking-[0.14em] text-[var(--color-accent)] opacity-80 transition-opacity duration-200 group-hover:opacity-100"
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[19px] leading-snug font-bold tracking-[-0.02em] text-[var(--color-ink-light)] transition-all duration-200 group-hover:translate-x-1.5 group-hover:text-[var(--color-accent-light)] sm:text-[22px]">
                  {item.title}
                </h3>
                <p className="col-span-3 row-start-2 max-w-[62ch] pl-9 text-[15px] leading-[1.7] text-[var(--color-ink-muted-light)] lg:col-span-1 lg:col-start-3 lg:row-start-1 lg:pl-0">
                  {item.description}
                </p>
                <ArrowRight
                  className="h-5 w-5 text-[var(--color-accent)] transition-transform duration-200 group-hover:translate-x-1.5 lg:mr-2"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
        {/* Old links to the homepage routes (#destinations) land here. */}
        <p id="destinations" className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px] text-[var(--color-ink-muted-light)]">
          <span>{copy.toursPrompt}</span>
          <Link
            href={`/${locale}/fleet#destinations`}
            prefetch={false}
            className="inline-flex min-h-[44px] items-center font-bold text-[var(--color-ink-light)] underline decoration-[rgba(197,160,89,0.7)] underline-offset-4 transition-colors hover:text-[var(--color-accent-light)]"
          >
            {copy.toursLink}
          </Link>
        </p>
      </div>
    </section>
  );
}

function HomeAbout({ locale, copy }: { locale: Locale; copy: HomeContent["about"] }) {
  return (
    <section id="why" className="pcg-section bg-[var(--color-cream)] text-[var(--color-ink-dark)]">
      <div className="pcg-container grid grid-cols-1 gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-20">
        <div data-reveal="">
          <h2 className={sectionHeadingClass(locale)}>{copy.title}</h2>
          <p className="mt-5 max-w-[56ch] text-[16px] leading-[1.8] text-[var(--color-ink-secondary-dark)]">
            {copy.lede}
          </p>
          <dl className="mt-10 grid gap-7 border-t border-[var(--color-line)] pt-8">
            {copy.reasons.map((reason) => (
              <div key={reason.title} className="border-l-2 border-[rgba(197,160,89,0.5)] pl-5">
                <dt className="text-[17px] font-bold text-[var(--color-ink-light)]">{reason.title}</dt>
                <dd className="mt-1.5 max-w-[54ch] text-[15px] leading-[1.7] text-[var(--color-ink-muted-light)]">
                  {reason.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          data-reveal=""
          className="self-start rounded-[14px] border border-[rgba(197,160,89,0.32)] bg-[var(--color-night)] p-8 text-[var(--color-ink-light)] shadow-[0_24px_64px_rgba(0,0,0,0.5)] sm:p-10"
        >
          <h3 className="text-[18px] font-bold tracking-[-0.01em] text-[var(--color-accent-light)]">
            {copy.audienceTitle}
          </h3>
          <ul className="mt-6">
            {copy.audience.map((entry) => (
              <li
                key={entry}
                className="flex items-center gap-3.5 border-t border-[var(--color-line)] py-3.5 text-[15px] leading-snug text-[var(--color-ink-secondary-dark)]"
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                <span>{entry}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function HomeFares({
  locale,
  copy,
  vehicles,
}: {
  locale: Locale;
  copy: HomeContent["fares"];
  vehicles: FleetVehicle[];
}) {
  const headClass =
    "pb-4 text-left text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--color-accent)]";
  return (
    <section id="fleet" className="pcg-section bg-[var(--color-paper)] text-[var(--color-ink-dark)]">
      {/* Keeps old links to the homepage rates (#pricing) landing on the fares. */}
      <div id="pricing" className="pcg-container">
        <div className="grid items-end gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <h2 className={sectionHeadingClass(locale)}>{copy.title}</h2>
          <p className="text-[16px] leading-[1.75] text-[var(--color-ink-muted-light)]">{copy.lede}</p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-[14px] border border-[rgba(197,160,89,0.22)] bg-[var(--color-ink-elevated)] px-5 py-3 sm:px-8 sm:py-5">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-[rgba(197,160,89,0.28)]">
                <th scope="col" className={`${headClass} pt-2 align-bottom`}>{copy.vehicle}</th>
                <th scope="col" className={`${headClass} hidden px-3 pt-2 text-right align-bottom sm:table-cell`}>{copy.guests}</th>
                <th scope="col" className={`${headClass} px-3 pt-2 text-right align-bottom`}>{copy.airport}</th>
                <th scope="col" className={`${headClass} pt-2 pl-3 text-right align-bottom`}>{copy.day}</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((v) => (
                <tr
                  key={v.id}
                  className="border-b border-[var(--color-line)] transition-colors duration-150 last:border-b-0 hover:bg-[var(--color-ink-surface)]"
                >
                  <th scope="row" className="py-4 pr-2 text-left text-[15px] leading-snug font-bold text-[var(--color-ink-light)] sm:text-[17px]">
                    <span translate="no">{v.name}</span>
                    <span className="font-mono-tabular block text-[13px] font-medium text-[var(--color-ink-muted-dark)] sm:ml-2.5 sm:inline">
                      {v.year}
                    </span>
                  </th>
                  <td className="font-mono-tabular hidden px-3 text-right text-[15px] text-[var(--color-ink-secondary-dark)] sm:table-cell">
                    {v.passengers}
                  </td>
                  <td className="font-mono-tabular px-3 text-right text-[15px] font-semibold whitespace-nowrap text-[var(--color-accent-light)] sm:text-[16px]">
                    <PriceText gel={v.airport_gel} />
                  </td>
                  <td className="font-mono-tabular pl-3 text-right text-[15px] font-semibold whitespace-nowrap text-[var(--color-ink-light)] sm:text-[16px]">
                    <PriceText gel={v.day_gel} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Link href={`/${locale}/fleet#pricing`} prefetch={false} className="pcg-link-arrow mt-8">
          <span>{copy.link}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export function HomeSite({
  locale,
  dict,
  vehicles,
  settings,
}: {
  locale: Locale;
  dict: Dictionary;
  vehicles: FleetVehicle[];
  settings: SiteSettings;
}) {
  const copy = HOME_CONTENT[locale];
  const whatsappNumber = settings.whatsapp_number || SITE_CONFIG.whatsappNumber;

  return (
    <div className="pcg-shell">
      <Navbar
        locale={locale}
        navLabels={dict.nav}
        announcement={settings.announcement_enabled ? settings.announcement_text : undefined}
      />

      <main id="main-content" tabIndex={-1}>
        <HomeHero locale={locale} copy={copy.hero} />
        <HomeServices locale={locale} copy={copy.services} />
        <HomeAbout locale={locale} copy={copy.about} />
        <StepsSection locale={locale} title={copy.process.title} steps={copy.process.steps} />
        <HomeFares locale={locale} copy={copy.fares} vehicles={vehicles} />
        <BookingSection
          locale={locale}
          booking={dict.booking}
          paxLabel={dict.fleet.pax}
          bagsLabel={dict.fleet.bags}
          fleetDayHours={dict.fleet.dayHours}
          perDaySuffix={dict.pricing.perDaySuffix}
          airportOneWay={dict.airport.oneWay}
          vehicles={toBookingVehicles(vehicles)}
          whatsappNumber={whatsappNumber}
        />
        <LazyCorporateSection
          locale={locale}
          corporate={dict.corporate}
          newRequestLabel={dict.booking.buttons.newRequest}
        />
        <ReviewsSection locale={locale} />
        <LazyContactSection
          locale={locale}
          contact={dict.contact}
          phoneDisplay={settings.phone_display}
          contactEmail={settings.contact_email}
          whatsappNumber={whatsappNumber}
          whatsappLabel={dict.nav.whatsappConcierge}
          whatsappText={copy.whatsappText}
        />
      </main>

      <Footer locale={locale} dict={dict} settings={settings} />
      <LazyFloatingActions
        reserveRideLabel={dict.nav.reserveRide}
        bookNowLabel={dict.nav.bookNow}
        quickAskText={copy.whatsappText}
        whatsappNumber={whatsappNumber}
      />
    </div>
  );
}
