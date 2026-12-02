"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { formatMoney, type CurrencyCode, type ExchangeRates } from "@/lib/currency";
import type { FleetVehicle, SiteSettings } from "@/lib/db";
import { formatPaymentMethods, type Dictionary, type Locale } from "@/lib/i18n";

export function ServicesSection({ dict }: { dict: Dictionary }) {
  return (
    <section
      id="services"
      className="border-t border-[#11100E]/12 bg-[var(--color-paper)] py-16 text-[var(--color-ink-dark)] sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-medium text-[var(--color-ink-dark)] sm:text-4xl">
            {dict.services.title}
          </h2>
        </div>

        {/* Simple two-column typographic list — no cards, no icon boxes */}
        <ul className="mt-10 grid gap-x-12 border-t border-[#11100E]/15 md:grid-cols-2">
          {dict.services.items.map((svc) => (
            <li
              key={svc.id}
              className="border-b border-[#11100E]/15 py-6"
            >
              <h3 className="font-display text-xl font-medium text-[var(--color-ink-dark)] sm:text-2xl">
                {svc.title}
              </h3>
              <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-[var(--color-ink-muted-light)] sm:text-[15px]">
                {svc.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AirportSection({
  dict,
  vehicles,
  currency,
  rates,
  onReserveAirport,
}: {
  dict: Dictionary;
  vehicles: FleetVehicle[];
  currency: CurrencyCode;
  rates: ExchangeRates;
  onReserveAirport: () => void;
}) {
  const lowestAirportGel = vehicles.length
    ? Math.min(...vehicles.map((v) => v.airport_gel))
    : 350;
  const highestAirportGel = vehicles.length
    ? Math.max(...vehicles.map((v) => v.airport_gel))
    : 750;

  return (
    <section
      id="airport"
      className="border-t border-[#11100E]/12 bg-[var(--color-paper)] py-16 text-[var(--color-ink-dark)] sm:py-24"
    >
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <h2 className="font-display text-3xl leading-[1.15] font-medium text-[var(--color-ink-dark)] sm:text-4xl">
            {dict.airport.title}
          </h2>

          <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-[var(--color-ink-muted-light)]">
            {dict.airport.lede}
          </p>

          <ul className="mt-6 space-y-2.5 border-t border-[#11100E]/15 pt-5">
            {dict.airport.features.map((feat) => (
              <li key={feat} className="flex items-baseline gap-3 text-sm text-[var(--color-ink-dark)]">
                <span className="text-[var(--color-accent)]" aria-hidden="true">—</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onReserveAirport}
              className="btn-primary inline-flex h-12 items-center px-6 text-sm font-medium"
            >
              {dict.airport.cta}
            </button>
            <a
              href="#pricing"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--color-accent)] underline underline-offset-4 hover:opacity-80"
            >
              {dict.airport.seeTariffsCta}
            </a>
          </div>
        </div>

        <div className="border-t border-[#11100E]/15 pt-6 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          <p className="text-xs font-semibold text-[var(--color-accent)]">
            {dict.airport.rateCardTitle}
          </p>
          <p className="mt-1.5 text-sm text-[var(--color-ink-muted-light)]">
            {dict.airport.rateCardSubtitle}
          </p>

          <dl className="mt-5 divide-y divide-[#11100E]/12 border-t border-[#11100E]/12">
            {dict.airport.airportsList.map((ap) => (
              <div key={ap.code} className="py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <dt className="flex items-baseline gap-2.5">
                    <span className="font-mono-tabular text-xs font-semibold text-[var(--color-accent)]">
                      {ap.code}
                    </span>
                    <span className="font-display text-lg font-medium text-[var(--color-ink-dark)]">
                      {ap.name}
                    </span>
                  </dt>
                  <span className="font-mono-tabular text-xs text-[var(--color-ink-muted-light)]">
                    {ap.transferTime}
                  </span>
                </div>
                <dd className="mt-1.5 text-xs leading-relaxed text-[var(--color-ink-muted-light)]">
                  {ap.pricingSummary
                    .replace("{min}", formatMoney(lowestAirportGel, currency, rates))
                    .replace("{max}", formatMoney(highestAirportGel, currency, rates))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function DestinationsSection({
  locale,
  dict,
  currency,
  rates,
  lowestAirportGel = 350,
  onSelectRoute,
}: {
  locale: Locale;
  dict: Dictionary;
  currency: CurrencyCode;
  rates: ExchangeRates;
  lowestAirportGel?: number;
  onSelectRoute: (from: string, to: string, destId: string) => void;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeDest = dict.destinations.items[activeIdx] || dict.destinations.items[0];

  const routeLinkMap: Record<string, { slug: string; fromGel: number; label: Record<Locale, string> }> = {
    tbilisi: {
      slug: "tbilisi-airport-transfer",
      fromGel: lowestAirportGel,
      label: {
        en: "Route guide",
        ru: "Гид по маршруту",
        ka: "მარშრუტის გიდი",
      },
    },
    kazbegi: {
      slug: "kazbegi-gudauri-chauffeur",
      fromGel: 1350,
      label: {
        en: "Route guide",
        ru: "Гид по маршруту",
        ka: "მარშრუტის გიდი",
      },
    },
    kakheti: {
      slug: "kakheti-wine-tour-chauffeur",
      fromGel: 1350,
      label: {
        en: "Route guide",
        ru: "Гид по маршруту",
        ka: "მარშრუტის გიდი",
      },
    },
    borjomi: {
      slug: "borjomi-bakuriani-chauffeur",
      fromGel: 1350,
      label: {
        en: "Route guide",
        ru: "Гид по маршруту",
        ka: "მარშრუტის გიდი",
      },
    },
    batumi: {
      slug: "batumi-multi-day-tours",
      fromGel: 1500,
      label: {
        en: "Route guide",
        ru: "Гид по маршруту",
        ka: "მარშრუტის გიდი",
      },
    },
  };

  const formatStartFare = (gel: number) => {
    const money = formatMoney(gel, currency, rates);
    if (locale === "ka") return `${money}-${dict.pricing.fromPrefix}`;
    return `${dict.pricing.fromPrefix} ${money}`;
  };

  return (
    <section id="destinations" className="bg-[var(--color-ink)] py-16 text-[var(--color-ink-light)] sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2 className="font-display text-3xl font-medium text-[var(--color-ink-light)] sm:text-4xl">
            {dict.destinations.title}
          </h2>
          <p className="max-w-[52ch] text-sm text-[var(--color-ink-muted-dark)]">
            {dict.pricing.intercitySubtitle}
          </p>
        </div>

        {/* Asymmetric editorial photo + structured route list (replaces 5-card grid) */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            {activeDest && (
              <div className="overflow-hidden border border-white/15 bg-[var(--color-ink-elevated)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    key={activeDest.id}
                    src={activeDest.image}
                    alt={`${activeDest.name} — ${activeDest.tag} private chauffeur destination in Georgia`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    quality={80}
                    className="object-cover"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-4 border-t border-white/12 px-5 py-4">
                  <div>
                    <p className="font-display text-xl text-[var(--color-ink-light)]">{activeDest.name}</p>
                    <p className="text-xs text-[var(--color-ink-muted-dark)]">{activeDest.tag}</p>
                  </div>
                  <p className="font-mono-tabular text-sm font-medium text-[var(--color-accent-light)]">
                    {formatStartFare(routeLinkMap[activeDest.id]?.fromGel ?? 1350)}
                  </p>
                </div>
              </div>
            )}
          </div>

          <ul className="divide-y divide-white/12 border-y border-white/12 lg:col-span-7">
            {dict.destinations.items.map((dest, idx) => {
              const meta = routeLinkMap[dest.id];
              const isSelected = idx === activeIdx;
              return (
                <li
                  key={dest.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`py-5 transition-colors duration-150 ${
                    isSelected ? "bg-[var(--color-ink-elevated)]/70 px-4 -mx-4" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className="text-left font-display text-xl font-medium text-[var(--color-ink-light)] hover:text-[var(--color-accent-light)] sm:text-2xl"
                    >
                      {dest.name}
                    </button>
                    <div className="font-mono-tabular flex items-baseline gap-3 text-xs sm:text-sm">
                      <span className="text-[var(--color-ink-muted-dark)]">{dest.duration}</span>
                      <span className="font-medium text-[var(--color-accent-light)]">
                        {formatStartFare(meta?.fromGel ?? 1350)}
                      </span>
                    </div>
                  </div>

                  <p className="mt-1.5 max-w-[58ch] text-sm leading-relaxed text-[var(--color-ink-secondary-dark)]">
                    {dest.description}
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-5 text-xs">
                    <button
                      type="button"
                      onClick={() => onSelectRoute(dest.routeFrom, dest.routeTo, dest.id)}
                      className="inline-flex min-h-[44px] items-center font-medium text-[var(--color-accent-light)] underline underline-offset-4 hover:text-[var(--color-ink-light)]"
                    >
                      {dict.destinations.cta}
                    </button>
                    {meta && (
                      <Link
                        href={`/${locale}/routes/${meta.slug}`}
                        className="inline-flex min-h-[44px] items-center text-[var(--color-ink-muted-dark)] underline underline-offset-4 hover:text-[var(--color-ink-light)]"
                      >
                        {meta.label[locale]}
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function PricingSection({
  locale,
  dict,
  vehicles,
  currency,
  rates,
  settings,
  onCurrencyChange,
  onReserveVehicle,
}: {
  locale: Locale;
  dict: Dictionary;
  vehicles: FleetVehicle[];
  currency: CurrencyCode;
  rates: ExchangeRates;
  settings: SiteSettings;
  onCurrencyChange: (c: CurrencyCode) => void;
  onReserveVehicle: (vehicle: FleetVehicle) => void;
  onRequestRouteQuote?: (from: string, to: string) => void;
}) {
  const localizedPaymentMethods = formatPaymentMethods(settings.payment_methods, locale);
  const getVehicleCategory = (v: FleetVehicle) =>
    locale === "ru" ? v.category_ru : locale === "ka" ? v.category_ka : v.category_en;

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

  return (
    <section id="pricing" className="border-t border-[#11100E]/12 bg-[var(--color-paper)] py-16 text-[var(--color-ink-dark)] sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-3xl font-medium text-[var(--color-ink-dark)] sm:text-4xl">
              {dict.pricing.title}
            </h2>
            <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[var(--color-ink-muted-light)] sm:text-[15px]">
              {dict.pricing.lede}
            </p>
          </div>

          <div className="flex flex-col items-start gap-1.5 lg:items-end">
            <div translate="no" className="flex border border-[#11100E]/20 bg-white" role="group" aria-label={dict.nav.currencyNote}>
              {(["GEL", "USD", "EUR"] as CurrencyCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={currency === code}
                  onClick={() => onCurrencyChange(code)}
                  className={`font-mono-tabular min-h-[44px] px-4 py-2 text-xs font-medium transition-colors duration-150 ${
                    currency === code
                      ? "bg-[var(--color-accent)] text-[var(--color-paper)]"
                      : "text-[var(--color-ink-muted-light)] hover:text-[var(--color-ink-dark)]"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <span className="text-xs text-[var(--color-ink-muted-light)]">
              {rates.isLive
                ? `${dict.pricing.liveRatePrefix} (${rates.updatedAt})`
                : dict.pricing.fallbackRateNote}
            </span>
          </div>
        </div>

        {/* Desktop tariff table (no repeated Book Now buttons) */}
        <div className="hidden border border-[#11100E]/15 bg-white md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#11100E]/15 bg-[var(--color-paper-muted)] text-xs font-medium text-[var(--color-ink-muted-light)]">
                <th scope="col" className="px-5 py-3.5">{dict.pricing.columns.vehicle}</th>
                <th scope="col" className="px-3 py-3.5">{dict.pricing.columns.guests}</th>
                <th scope="col" className="px-3 py-3.5">{dict.pricing.columns.luggage}</th>
                <th scope="col" className="px-4 py-3.5">{dict.pricing.columns.airport}</th>
                <th scope="col" className="px-4 py-3.5">{dict.pricing.columns.hourly}</th>
                <th scope="col" className="px-4 py-3.5">{dict.pricing.columns.fullDay}</th>
                <th scope="col" className="px-4 py-3.5">{dict.pricing.columns.extraHour}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#11100E]/10">
              {vehicles.map((v) => (
                <tr key={v.id} className="transition-colors duration-150 hover:bg-[var(--color-paper)]/60">
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => onReserveVehicle(v)}
                      className="text-left hover:text-[var(--color-accent)]"
                    >
                      <span className="block font-display text-lg font-medium text-[var(--color-ink-dark)]">
                        {v.year} {v.name}
                      </span>
                      <span className="mt-0.5 block text-xs text-[var(--color-ink-muted-light)]">
                        {getVehicleCategory(v)}
                      </span>
                    </button>
                  </td>
                  <td className="font-mono-tabular px-3 py-4 text-[var(--color-ink-muted-light)]">{v.passengers}</td>
                  <td className="font-mono-tabular px-3 py-4 text-[var(--color-ink-muted-light)]">{v.luggage}</td>
                  <td className="font-mono-tabular px-4 py-4 font-semibold text-[var(--color-accent)]">
                    {formatMoney(v.airport_gel, currency, rates)}
                  </td>
                  <td className="font-mono-tabular px-4 py-4 text-[var(--color-ink-dark)]">
                    {formatMoney(v.hourly_gel, currency, rates)}
                  </td>
                  <td className="font-mono-tabular px-4 py-4 font-medium text-[var(--color-ink-dark)]">
                    {formatMoney(v.day_gel, currency, rates)}
                  </td>
                  <td className="font-mono-tabular px-4 py-4 text-[var(--color-ink-muted-light)]">
                    {formatMoney(v.extra_hour_gel, currency, rates)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile 390px stacked tariff rows (zero horizontal scroll) */}
        <div className="divide-y divide-[#11100E]/15 border border-[#11100E]/15 bg-white md:hidden">
          {vehicles.map((v) => (
            <div key={v.id} className="p-4">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <p className="font-display text-lg font-medium text-[var(--color-ink-dark)]">
                    {v.year} {v.name}
                  </p>
                  <p className="font-mono-tabular text-xs text-[var(--color-ink-muted-light)]">
                    {v.passengers} {dict.fleet.pax} · {v.luggage} {dict.fleet.bags}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onReserveVehicle(v)}
                  className="inline-flex min-h-[44px] shrink-0 items-center text-xs font-medium text-[var(--color-accent)] underline underline-offset-4"
                >
                  {dict.fleet.requestVehicle}
                </button>
              </div>
              <dl className="font-mono-tabular mt-3 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#11100E]/10 pt-3 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--color-ink-muted-light)]">{dict.pricing.columns.airport}</dt>
                  <dd className="font-semibold text-[var(--color-accent)]">{formatMoney(v.airport_gel, currency, rates)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--color-ink-muted-light)]">{dict.pricing.columns.hourly}</dt>
                  <dd className="text-[var(--color-ink-dark)]">{formatMoney(v.hourly_gel, currency, rates)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--color-ink-muted-light)]">{dict.pricing.columns.fullDay}</dt>
                  <dd className="font-medium text-[var(--color-ink-dark)]">{formatMoney(v.day_gel, currency, rates)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--color-ink-muted-light)]">{dict.pricing.columns.extraHour}</dt>
                  <dd className="text-[var(--color-ink-muted-light)]">{formatMoney(v.extra_hour_gel, currency, rates)}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        {/* Single primary CTA + concise overtime rule beneath table */}
        <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="max-w-[65ch] space-y-1 text-xs leading-relaxed text-[var(--color-ink-muted-light)]">
            {dict.pricing.tariffExplainer.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p>{dict.pricing.note}</p>
          </div>
          <a
            href="#book"
            className="btn-primary inline-flex h-12 shrink-0 items-center justify-center px-7 text-sm font-medium"
          >
            {dict.nav.reserveRide}
          </a>
        </div>

        {/* Concise terms strip */}
        <dl className="mt-10 grid gap-6 border-t border-[#11100E]/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {policyItems.map((item) => (
            <div key={item.title}>
              <dt className="text-xs font-semibold text-[var(--color-accent)]">{item.title}</dt>
              <dd className="mt-1.5 text-xs leading-relaxed text-[var(--color-ink-muted-light)]">{item.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function WhySection({ dict }: { dict: Dictionary }) {
  return (
    <section id="why" className="border-t border-[#11100E]/12 bg-[var(--color-paper)] py-16 text-[var(--color-ink-dark)] sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <h2 className="font-display text-3xl font-medium text-[var(--color-ink-dark)] sm:text-4xl">
          {dict.why.title}
        </h2>

        {/* 3 concrete proof points — plain editorial columns */}
        <div className="mt-10 grid gap-8 border-t border-[#11100E]/15 pt-8 md:grid-cols-3">
          {dict.why.items.map((item) => (
            <div key={item.title}>
              <h3 className="font-display text-xl font-medium text-[var(--color-ink-dark)]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-muted-light)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* 4-step Dispatch Timeline */}
        <div className="mt-14 border border-[#11100E]/15 bg-[var(--color-ink)] p-6 text-[var(--color-ink-light)] sm:p-8">
          <p className="text-xs font-semibold text-[var(--color-accent-light)]">
            {dict.why.protocolEyebrow}
          </p>
          <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.why.protocolSteps.map((s) => (
              <li key={s.step} className="border-t border-white/15 pt-4">
                <span className="font-mono-tabular text-xs font-semibold text-[var(--color-accent-light)]">
                  {s.step}
                </span>
                <h3 className="mt-1.5 font-display text-lg font-medium text-[var(--color-ink-light)]">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-ink-secondary-dark)]">
                  {s.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ dict }: { dict: Dictionary }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-[#11100E]/12 bg-[var(--color-paper)] py-16 text-[var(--color-ink-dark)] sm:py-24">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-3xl font-medium text-[var(--color-ink-dark)] sm:text-4xl">
            {dict.faq.title}
          </h2>
        </div>

        <div className="divide-y divide-[#11100E]/15 border-y border-[#11100E]/15 lg:col-span-8">
          {dict.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const btnId = `faq-btn-${idx}`;
            return (
              <div key={item.q}>
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-display text-lg font-medium text-[var(--color-ink-dark)] sm:text-xl">
                      {item.q}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[var(--color-accent)] transition-transform duration-150 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className={`grid transition-[grid-template-rows,opacity] duration-150 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[65ch] pb-5 pr-4 text-sm leading-relaxed text-[var(--color-ink-muted-light)] sm:text-[15px]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
