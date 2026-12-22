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
      className="bg-[var(--color-night)] pt-[104px] pb-14 text-white sm:pt-[124px] sm:pb-16 lg:pt-[144px] lg:pb-20"
    >
      <div className="pcg-container grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <h1 id="hero-title" className={`text-white ${pageHeadingClass(locale)}`}>
            {copy.titleLead}
            <em
              className={`font-serif-editorial text-[var(--color-accent)] ${
                locale === "ka" ? "not-italic" : "italic"
              }`}
            >
              {copy.titleAccent}
            </em>
          </h1>
          <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.75] text-[var(--color-ink-secondary-dark)]">
            {copy.lede}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href="#contact" className="btn-primary min-h-[50px] px-7 text-sm">
              <span>{copy.requestLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#book" className="inline-flex min-h-[44px] items-center text-sm font-bold underline decoration-white/40 underline-offset-[6px] transition-colors hover:decoration-white">
              {copy.bookLabel}
            </a>
          </div>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[28px] bg-[var(--color-ink-elevated)] lg:aspect-[1/0.9]">
          <Image
            src="/images/fleet/maybach-s-class/hotel-arrival.jpg"
            alt={copy.imageAlt}
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 46vw"
            quality={82}
            className="object-cover object-[42%_50%]"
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
        <ul className="mt-10 border-t border-[var(--color-line)]">
          {copy.items.map((item) => (
            <li key={item.href} className="border-b border-[var(--color-line)]">
              <Link
                href={`/${locale}${item.href}`}
                prefetch={false}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-6 transition-colors duration-200 hover:bg-[var(--color-cream)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_auto] lg:gap-x-12 lg:py-7"
              >
                <h3 className="text-[20px] leading-snug font-bold tracking-[-0.02em] transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-2 sm:text-[23px]">
                  {item.title}
                </h3>
                <p className="col-span-2 row-start-2 max-w-[62ch] text-[15px] leading-[1.65] text-[var(--color-ink-muted-light)] lg:col-span-1 lg:col-start-2 lg:row-start-1">
                  {item.description}
                </p>
                <ArrowRight
                  className="h-5 w-5 text-[var(--color-accent-on-light)] lg:mr-3"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
        {/* Old links to the homepage routes (#destinations) land here. */}
        <p id="destinations" className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px] text-[var(--color-ink-muted-light)]">
          <span>{copy.toursPrompt}</span>
          <Link
            href={`/${locale}/fleet#destinations`}
            prefetch={false}
            className="inline-flex min-h-[44px] items-center font-bold text-[var(--color-ink-dark)] underline decoration-[var(--color-accent-on-light)] underline-offset-4"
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
      <div className="pcg-container grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div data-reveal="">
          <h2 className={sectionHeadingClass(locale)}>{copy.title}</h2>
          <p className="mt-5 max-w-[56ch] text-[16px] leading-[1.8] text-[var(--color-ink-muted-light)]">
            {copy.lede}
          </p>
          <dl className="mt-9 grid gap-6">
            {copy.reasons.map((reason) => (
              <div key={reason.title}>
                <dt className="text-[17px] font-bold">{reason.title}</dt>
                <dd className="mt-1.5 max-w-[56ch] text-[15px] leading-[1.7] text-[var(--color-ink-muted-light)]">
                  {reason.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-reveal="" className="self-start rounded-[26px] bg-[var(--color-ink)] p-7 text-white sm:p-10">
          <h3 className="text-[18px] font-bold">{copy.audienceTitle}</h3>
          <ul className="mt-5">
            {copy.audience.map((entry) => (
              <li
                key={entry}
                className="border-t border-white/14 py-3.5 text-[16px] leading-snug text-[var(--color-ink-secondary-dark)]"
              >
                {entry}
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
  const headClass = "pb-3 text-left text-[13px] font-semibold text-[var(--color-ink-muted-light)]";
  return (
    <section id="fleet" className="pcg-section bg-[var(--color-paper)] text-[var(--color-ink-dark)]">
      {/* Keeps old links to the homepage rates (#pricing) landing on the fares. */}
      <div id="pricing" className="pcg-container">
        <div className="grid items-end gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <h2 className={sectionHeadingClass(locale)}>{copy.title}</h2>
          <p className="text-[16px] leading-[1.75] text-[var(--color-ink-muted-light)]">{copy.lede}</p>
        </div>

        <table className="mt-10 w-full border-collapse">
          <thead>
            <tr className="border-b border-[var(--color-line)]">
              <th scope="col" className={`${headClass} align-bottom`}>{copy.vehicle}</th>
              <th scope="col" className={`${headClass} hidden px-3 text-right align-bottom sm:table-cell`}>{copy.guests}</th>
              <th scope="col" className={`${headClass} px-3 text-right align-bottom`}>{copy.airport}</th>
              <th scope="col" className={`${headClass} pl-3 text-right align-bottom`}>{copy.day}</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((v) => (
              <tr key={v.id} className="border-b border-[var(--color-line)]">
                <th scope="row" className="py-4 pr-2 text-left text-[15px] leading-snug font-bold sm:text-[17px]">
                  <span translate="no">{v.name}</span>
                  <span className="font-mono-tabular block text-[13px] font-medium text-[var(--color-ink-muted-light)] sm:ml-2 sm:inline">
                    {v.year}
                  </span>
                </th>
                <td className="font-mono-tabular hidden px-3 text-right text-[16px] sm:table-cell">{v.passengers}</td>
                <td className="font-mono-tabular px-3 text-right text-[15px] font-semibold whitespace-nowrap sm:text-[16px]">
                  <PriceText gel={v.airport_gel} />
                </td>
                <td className="font-mono-tabular pl-3 text-right text-[15px] font-semibold whitespace-nowrap sm:text-[16px]">
                  <PriceText gel={v.day_gel} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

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
