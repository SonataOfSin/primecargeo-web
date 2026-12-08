import { SITE_CONFIG } from "@/lib/config";
import type { FleetVehicle, SiteSettings } from "@/lib/db";
import { formatPaymentMethods, type Dictionary, type Locale } from "@/lib/i18n";
import { AirportSection } from "./AirportSection";
import { BookingSection, type BookingVehicleOption } from "./BookingSection";
import { DestinationsSection } from "./DestinationsSection";
import { FaqSection } from "./FaqSection";
import { FleetShowroom, type LocalizedFleetItem } from "./FleetShowroom";
import { Footer } from "./Footer";
import { HeroSection } from "./HeroSection";
import {
  LazyContactSection,
  LazyCorporateSection,
  LazyFloatingActions,
} from "./LazyBelowFold";
import { Navbar } from "./Navbar";
import { PricingSection, type PricingVehicleSummary } from "./PricingSection";
import { ProofStrip } from "./ProofStrip";
import { ReviewsSection } from "./ReviewsSection";
import { ServicesSection } from "./ServicesSection";
import { WhySection } from "./WhySection";

interface PrimeCarSiteProps {
  locale: Locale;
  dict: Dictionary;
  initialVehicles: FleetVehicle[];
  settings: SiteSettings;
}

export function PrimeCarSite({ locale, dict, initialVehicles, settings }: PrimeCarSiteProps) {
  const lowestAirportGel = initialVehicles.length
    ? Math.min(...initialVehicles.map((v) => v.airport_gel))
    : 350;
  const highestAirportGel = initialVehicles.length
    ? Math.max(...initialVehicles.map((v) => v.airport_gel))
    : 750;
  const whatsappNumber = settings.whatsapp_number || SITE_CONFIG.whatsappNumber;
  const heroWhatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    dict.booking.whatsappTemplate.quickAsk,
  )}`;

  const localizedFleet: LocalizedFleetItem[] = initialVehicles.map((v) => ({
    id: v.id,
    slug: v.slug,
    name: v.name,
    year: v.year,
    category: locale === "ru" ? v.category_ru : locale === "ka" ? v.category_ka : v.category_en,
    description:
      locale === "ru" ? v.description_ru : locale === "ka" ? v.description_ka : v.description_en,
    highlights:
      locale === "ru" ? v.highlights_ru : locale === "ka" ? v.highlights_ka : v.highlights_en,
    passengers: v.passengers,
    luggage: v.luggage,
    airport_gel: v.airport_gel,
    day_gel: v.day_gel,
    image_url: v.image_url,
  }));

  const bookingVehicles: BookingVehicleOption[] = initialVehicles.map((v) => ({
    id: v.id,
    name: v.name,
    year: v.year,
    passengers: v.passengers,
    luggage: v.luggage,
    airport_gel: v.airport_gel,
    hourly_gel: v.hourly_gel,
    day_gel: v.day_gel,
    extra_hour_gel: v.extra_hour_gel,
  }));

  const pricingVehicles: PricingVehicleSummary[] = initialVehicles.map((v) => ({
    id: v.id,
    name: v.name,
    year: v.year,
    category: locale === "ru" ? v.category_ru : locale === "ka" ? v.category_ka : v.category_en,
    passengers: v.passengers,
    luggage: v.luggage,
    airport_gel: v.airport_gel,
    hourly_gel: v.hourly_gel,
    day_gel: v.day_gel,
    extra_hour_gel: v.extra_hour_gel,
  }));

  const localizedPaymentMethods = formatPaymentMethods(settings.payment_methods, locale);
  const policyItems =
    locale === "ru"
      ? [
          {
            title: "Цена за автомобиль",
            body: "Все тарифы указаны за машину с водителем и подтверждаются письменно до подачи.",
          },
          {
            title: "Бесплатное ожидание",
            body: "60 минут после посадки рейса в аэропорту и 15 минут на городских подачах.",
          },
          {
            title: "Способы оплаты",
            body: localizedPaymentMethods,
          },
          {
            title: "Условия отмены",
            body: `Бесплатно за ${settings.cancellation_hours} ч до подачи. Менее ${settings.cancellation_hours} ч — до 50%, менее 3 ч или неявка — до 100%.`,
          },
        ]
      : locale === "ka"
        ? [
            {
              title: "ფასი ავტომობილზე",
              body: "ყველა ტარიფი მოცემულია მთლიან ავტომობილზე მძღოლით და წერილობით დასტურდება გამგზავრებამდე.",
            },
            {
              title: "უფასო ლოდინი",
              body: "60 წუთი რეისის ჩამოფრენის შემდეგ აეროპორტში და 15 წუთი ქალაქის მისამართებზე.",
            },
            {
              title: "გადახდის მეთოდები",
              body: localizedPaymentMethods,
            },
            {
              title: "გაუქმების წესი",
              body: `უფასოა ${settings.cancellation_hours} სთ-ით ადრე. ${settings.cancellation_hours} სთ-ზე ნაკლებ დროში — 50%-მდე, 3 სთ-ზე ნაკლებ დროში ან გამოუცხადებლობისას — 100%-მდე.`,
            },
          ]
        : [
            {
              title: "Per vehicle, confirmed in writing",
              body: "Every rate covers the entire private car and chauffeur, confirmed via WhatsApp or email before dispatch.",
            },
            {
              title: "Complimentary waiting",
              body: "60 minutes free after actual flight landing at airports; 15 minutes free for city and hotel pickups.",
            },
            {
              title: "Payment methods",
              body: localizedPaymentMethods,
            },
            {
              title: "Cancellation policy",
              body: `Free up to ${settings.cancellation_hours} h before pickup. Within ${settings.cancellation_hours} h up to 50%; within 3 h or no-show up to 100%.`,
            },
          ];

  const proofStats = [
    { value: "24/7", label: dict.contact.label247 },
    { value: "TBS · KUT · BUS", label: dict.airport.rateCardTitle },
    { value: "60′", label: policyItems[1].title },
    { value: "EN · RU · KA", label: dict.why.items[2].title },
  ];

  return (
    <div className="pcg-shell">
      <Navbar
        locale={locale}
        navLabels={dict.nav}
        announcement={settings.announcement_enabled ? settings.announcement_text : undefined}
      />

      <main id="main-content" tabIndex={-1}>
        <HeroSection
          locale={locale}
          dict={dict}
          lowestAirportGel={lowestAirportGel}
          whatsappHref={heroWhatsappHref}
          airportWaitTitle={policyItems[1].title}
        />

        <ProofStrip
          summaryTitle={policyItems[0].title}
          summaryNote={dict.fleet.indicativeNote}
          stats={proofStats}
        />

        <BookingSection
          locale={locale}
          booking={dict.booking}
          paxLabel={dict.fleet.pax}
          bagsLabel={dict.fleet.bags}
          fleetDayHours={dict.fleet.dayHours}
          perDaySuffix={dict.pricing.perDaySuffix}
          airportOneWay={dict.airport.oneWay}
          vehicles={bookingVehicles}
          whatsappNumber={whatsappNumber}
        />

        <FleetShowroom
          locale={locale}
          eyebrowLabel={dict.nav.fleet}
          title={dict.fleet.title}
          lede={dict.fleet.lede}
          selectModelLabel={dict.fleet.selectModel}
          paxLabel={dict.fleet.pax}
          bagsLabel={dict.fleet.bags}
          partyLabel={dict.booking.summary.party}
          airportLabel={dict.fleet.airportLabel}
          dayLabel={dict.fleet.dayLabel}
          dayHoursLabel={dict.fleet.dayHours}
          requestVehicleLabel={dict.fleet.requestVehicle}
          seeAllRatesLabel={dict.fleet.seeAllRates}
          vehicles={localizedFleet}
        />

        <PricingSection
          locale={locale}
          eyebrow={dict.pricing.eyebrow}
          title={dict.pricing.title}
          lede={dict.pricing.lede}
          note={dict.pricing.note}
          liveRatePrefix={dict.pricing.liveRatePrefix}
          fallbackRateNote={dict.pricing.fallbackRateNote}
          currencyLabel={dict.nav.currencyNote}
          columns={dict.pricing.columns}
          tariffExplainer={dict.pricing.tariffExplainer}
          reserveRideLabel={dict.nav.reserveRide}
          requestVehicleLabel={dict.fleet.requestVehicle}
          paxLabel={dict.fleet.pax}
          bagsLabel={dict.fleet.bags}
          vehicles={pricingVehicles}
          policyItems={policyItems}
        />

        <AirportSection
          locale={locale}
          eyebrowLabel={dict.nav.airport}
          heroAlt={dict.hero.imageAlt}
          airport={dict.airport}
          airportServiceLabel={dict.booking.services.airport}
          defaultFrom={dict.booking.fields.fromDefault}
          defaultTo={dict.booking.fields.toDefault}
          lowestAirportGel={lowestAirportGel}
          highestAirportGel={highestAirportGel}
        />

        <DestinationsSection
          locale={locale}
          eyebrow={dict.destinations.eyebrow}
          title={dict.destinations.title}
          subtitle={dict.pricing.intercitySubtitle}
          ctaLabel={dict.destinations.cta}
          fromPrefix={dict.pricing.fromPrefix}
          items={dict.destinations.items}
          lowestAirportGel={lowestAirportGel}
          airportServiceLabel={dict.booking.services.airport}
          tourServiceLabel={dict.booking.services.tour}
        />

        <ServicesSection
          locale={locale}
          eyebrow={dict.services.eyebrow}
          title={dict.services.title}
          items={dict.services.items}
        />

        <WhySection
          locale={locale}
          eyebrow={dict.why.eyebrow}
          title={dict.why.title}
          items={dict.why.items}
          protocolEyebrow={dict.why.protocolEyebrow}
          protocolSteps={dict.why.protocolSteps}
        />

        <LazyCorporateSection
          locale={locale}
          corporate={dict.corporate}
          newRequestLabel={dict.booking.buttons.newRequest}
        />

        <ReviewsSection locale={locale} />

        <FaqSection
          locale={locale}
          title={dict.faq.title}
          items={dict.faq.items}
          contactCtaLabel={dict.contact.title}
        />

        <LazyContactSection
          locale={locale}
          contact={dict.contact}
          phoneDisplay={settings.phone_display}
          contactEmail={settings.contact_email}
          whatsappNumber={whatsappNumber}
          whatsappLabel={dict.nav.whatsappConcierge}
        />
      </main>

      <Footer locale={locale} dict={dict} settings={settings} />
      <LazyFloatingActions
        reserveRideLabel={dict.nav.reserveRide}
        bookNowLabel={dict.nav.bookNow}
        quickAskText={dict.booking.whatsappTemplate.quickAsk}
        whatsappNumber={whatsappNumber}
      />
    </div>
  );
}
