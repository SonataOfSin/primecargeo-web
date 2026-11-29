"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Calendar,
  ChevronDown,
  Clock3,
  HeartHandshake,
  Languages,
  Mountain,
  Plane,
  Receipt,
  Route,
  ShieldCheck,
  Sparkles,
  Wine,
} from "lucide-react";
import { formatMoney, type CurrencyCode, type ExchangeRates } from "@/lib/currency";
import type { FleetVehicle, SiteSettings } from "@/lib/db";
import { formatPaymentMethods, type Dictionary, type Locale } from "@/lib/i18n";

const SERVICE_ICONS = {
  airport: Plane,
  executive: Building2,
  tours: Mountain,
  wine: Wine,
  events: Calendar,
  concierge: Sparkles,
} as const;

export function ServicesSection({ dict }: { dict: Dictionary }) {
  // Asymmetric Swiss bento grid (replaces uniform 3x2 icon card grid)
  const colSpans = [
    "md:col-span-7",
    "md:col-span-5",
    "md:col-span-5",
    "md:col-span-7",
    "md:col-span-6",
    "md:col-span-6",
  ];

  return (
    <section
      id="services"
      className="bg-[var(--color-bone)] py-16 text-[var(--color-ink-dark)] sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-[var(--color-gold-on-light)]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--color-gold-on-light)]">
                {dict.services.eyebrow}
              </span>
            </div>
            <h2 className="font-display text-4xl font-normal text-[var(--color-ink-dark)] sm:text-5xl">
              {dict.services.title}
            </h2>
          </div>

          <div className="grid border-t border-l border-[#0D0C0A]/15 md:grid-cols-12 lg:col-span-8">
            {dict.services.items.map((svc, idx) => {
              const Icon = SERVICE_ICONS[svc.id as keyof typeof SERVICE_ICONS] || Sparkles;
              return (
                <article
                  key={svc.id}
                  className={`group flex flex-col justify-between border-r border-b border-[#0D0C0A]/15 p-7 transition-colors duration-200 ease-out hover:bg-[var(--color-onyx)] hover:text-[var(--color-ink-light)] sm:p-9 ${colSpans[idx % colSpans.length]}`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono-tabular text-xs text-[var(--color-gold-on-light)] transition-colors duration-200 group-hover:text-[var(--color-gold)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <Icon
                      className="h-5 w-5 text-[var(--color-gold-on-light)] transition-colors duration-200 group-hover:text-[var(--color-gold)]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-10">
                    <h3 className="font-display text-2xl font-normal sm:text-3xl">
                      {svc.title}
                    </h3>
                    <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[var(--color-ink-muted-light)] transition-colors duration-200 group-hover:text-[var(--color-ink-secondary-dark)]">
                      {svc.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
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
      className="border-t border-[#0D0C0A]/15 bg-[var(--color-bone)] py-16 text-[var(--color-ink-dark)] sm:py-24"
    >
      <div className="mx-auto grid max-w-[1400px] gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <div className="mb-4 flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-[var(--color-gold-on-light)]" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--color-gold-on-light)]">
              {dict.airport.eyebrow}
            </span>
          </div>

          <h2 className="font-display text-4xl leading-[1.08] font-normal text-[var(--color-ink-dark)] sm:text-5xl">
            {dict.airport.title}
          </h2>

          <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-[var(--color-ink-muted-light)]">
            {dict.airport.lede}
          </p>

          <ul className="mt-8 space-y-3 border-t border-[#0D0C0A]/15 pt-6">
            {dict.airport.features.map((feat) => (
              <li key={feat} className="flex items-center gap-3.5 text-sm text-[#1F1C17]">
                <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--color-gold-on-light)]" aria-hidden="true" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onReserveAirport}
              className="btn-gold inline-flex h-12 items-center px-8 text-[11px] font-semibold uppercase tracking-[0.2em]"
            >
              {dict.airport.cta}
            </button>
            <a
              href="#pricing"
              className="inline-flex min-h-[44px] items-center text-xs font-medium text-[var(--color-gold-on-light)] underline underline-offset-4 transition-opacity duration-200 hover:opacity-75"
            >
              {dict.airport.seeTariffsCta}
            </a>
          </div>
        </div>

        <div className="border border-[#0D0C0A]/15 bg-[var(--color-onyx)] p-6 text-[var(--color-ink-light)] sm:p-10 lg:col-span-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--color-gold)]">
              {dict.airport.rateCardTitle}
            </p>
            <span className="font-mono-tabular text-xs text-[var(--color-gold)]">
              {dict.airport.tbsStartingFrom.replace(
                "{price}",
                formatMoney(lowestAirportGel, currency, rates),
              )}
            </span>
          </div>
          <p className="mt-2 text-sm text-[var(--color-ink-muted-dark)]">
            {dict.airport.rateCardSubtitle}
          </p>

          <div className="mt-6 divide-y divide-white/10 border-t border-white/10">
            {dict.airport.airportsList.map((ap) => (
              <div key={ap.code} className="py-5 first:pt-5 last:pb-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-tabular border border-[#BF9850]/45 px-2 py-0.5 text-[11px] font-semibold tracking-[0.14em] text-[var(--color-gold)]">
                      {ap.code}
                    </span>
                    <p className="font-display text-xl text-[var(--color-ink-light)]">{ap.name}</p>
                  </div>
                  <span className="font-mono-tabular text-xs text-[var(--color-ink-muted-dark)]">
                    {ap.transferTime}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-secondary-dark)]">
                  {ap.pricingSummary
                    .replace("{min}", formatMoney(lowestAirportGel, currency, rates))
                    .replace("{max}", formatMoney(highestAirportGel, currency, rates))}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function DestinationsSection({
  locale,
  dict,
  onSelectRoute,
}: {
  locale: Locale;
  dict: Dictionary;
  onSelectRoute: (from: string, to: string, destId: string) => void;
}) {
  const routeSlugMap: Record<string, string> = {
    tbilisi: "tbilisi-airport-transfer",
    kazbegi: "kazbegi-gudauri-chauffeur",
    kakheti: "kakheti-wine-tour-chauffeur",
    borjomi: "borjomi-bakuriani-chauffeur",
    batumi: "batumi-multi-day-tours",
  };
  const guideLabel = locale === "ru" ? "Гид по маршруту" : locale === "ka" ? "მარშრუტის გიდი" : "Route guide";

  return (
    <section id="destinations" className="bg-[var(--color-onyx)] py-16 text-[var(--color-ink-light)] sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="mb-14 max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-[var(--color-gold)]" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--color-gold)]">
              {dict.destinations.eyebrow}
            </span>
          </div>
          <h2 className="font-display text-4xl font-normal text-[var(--color-ink-light)] sm:text-6xl">
            {dict.destinations.title}
          </h2>
        </div>

        {/* Full-bleed editorial 6-column bento grid */}
        <div className="grid auto-rows-[340px] grid-cols-1 gap-4 md:auto-rows-[370px] md:grid-cols-6 md:gap-5">
          {dict.destinations.items.map((dest, idx) => (
            <article
              key={dest.id}
              className={`group relative overflow-hidden border border-white/15 bg-[var(--color-onyx-elevated)] ${
                idx < 2 ? "md:col-span-3" : "md:col-span-2"
              }`}
            >
              <img
                src={dest.image}
                alt={`${dest.name} — ${dest.tag}`}
                width={1280}
                height={850}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-onyx)] via-[var(--color-onyx)]/60 to-[#0D0C0A]/15" />

              <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[var(--color-gold)]">
                    {dest.tag}
                  </span>
                  <span className="font-mono-tabular text-[11px] text-[var(--color-ink-secondary-dark)]">
                    {dest.duration}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-3xl font-normal text-[var(--color-ink-light)] sm:text-4xl">
                  {dest.name}
                </h3>
                <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-[var(--color-ink-secondary-dark)]">
                  {dest.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectRoute(dest.routeFrom, dest.routeTo, dest.id)}
                    className="min-h-[44px] border border-white/35 bg-[var(--color-onyx)]/75 px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--color-ink-light)] backdrop-blur-sm transition-colors duration-200 hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-onyx)]"
                  >
                    {dict.destinations.cta}
                  </button>
                  {routeSlugMap[dest.id] && (
                    <Link
                      href={`/${locale}/routes/${routeSlugMap[dest.id]}`}
                      className="inline-flex min-h-[44px] items-center text-xs text-[var(--color-gold)] underline underline-offset-4 transition-opacity duration-200 hover:opacity-80"
                    >
                      {guideLabel}
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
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
  onRequestRouteQuote,
}: {
  locale: Locale;
  dict: Dictionary;
  vehicles: FleetVehicle[];
  currency: CurrencyCode;
  rates: ExchangeRates;
  settings: SiteSettings;
  onCurrencyChange: (c: CurrencyCode) => void;
  onReserveVehicle: (vehicle: FleetVehicle) => void;
  onRequestRouteQuote: (from: string, to: string) => void;
}) {
  const localizedPaymentMethods = formatPaymentMethods(settings.payment_methods, locale);
  const getVehicleCategory = (v: FleetVehicle) =>
    locale === "ru" ? v.category_ru : locale === "ka" ? v.category_ka : v.category_en;

  const formatFromFare = (gel: number, perDay?: boolean) => {
    const money = formatMoney(gel, currency, rates);
    const suffix = perDay ? ` ${dict.pricing.perDaySuffix}` : "";
    if (locale === "ka") return `${money}-${dict.pricing.fromPrefix}${suffix}`;
    return `${dict.pricing.fromPrefix} ${money}${suffix}`;
  };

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
    <section id="pricing" className="border-t border-white/10 bg-[var(--color-onyx)] py-16 text-[var(--color-ink-light)] sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-[var(--color-gold)]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--color-gold)]">
                {dict.pricing.eyebrow}
              </span>
            </div>
            <h2 className="font-display text-4xl font-normal text-[var(--color-ink-light)] sm:text-6xl">
              {dict.pricing.title}
            </h2>
            <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-[var(--color-ink-muted-dark)] sm:text-base">
              {dict.pricing.lede}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <div translate="no" className="flex border border-[#BF9850]/40 bg-[var(--color-onyx-elevated)]" role="group" aria-label={dict.nav.currencyNote}>
              {(["GEL", "USD", "EUR"] as CurrencyCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={currency === code}
                  onClick={() => onCurrencyChange(code)}
                  className={`font-mono-tabular min-h-[44px] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] transition-colors duration-200 ${
                    currency === code
                      ? "bg-[var(--color-gold)] text-[var(--color-onyx)]"
                      : "text-[var(--color-ink-muted-dark)] hover:text-[var(--color-ink-light)]"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <span className="text-[11px] text-[var(--color-ink-dim-dark)] sm:whitespace-nowrap">
              {rates.isLive
                ? `${dict.pricing.liveRatePrefix} (${rates.updatedAt})`
                : dict.pricing.fallbackRateNote}
            </span>
          </div>
        </div>

        {/* Confirmed tariff matrix */}
        <div className="overflow-x-auto border border-white/15 bg-[var(--color-onyx-elevated)]">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/15 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-gold)]">
                <th scope="col" className="px-5 py-4">{dict.pricing.columns.vehicle}</th>
                <th scope="col" className="px-3.5 py-4">{dict.pricing.columns.guests}</th>
                <th scope="col" className="px-3.5 py-4">{dict.pricing.columns.luggage}</th>
                <th scope="col" className="px-4 py-4">{dict.pricing.columns.airport}</th>
                <th scope="col" className="px-4 py-4">{dict.pricing.columns.hourly}</th>
                <th scope="col" className="px-4 py-4">{dict.pricing.columns.fullDay}</th>
                <th scope="col" className="px-4 py-4">{dict.pricing.columns.extraHour}</th>
                <th scope="col" className="px-5 py-4 text-right">{dict.pricing.columns.action}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {vehicles.map((v) => (
                <tr key={v.id} className="transition-colors duration-200 hover:bg-white/[0.03]">
                  <td className="px-5 py-5">
                    <span className="block font-display text-xl text-[var(--color-ink-light)]">
                      {v.year} {v.name}
                    </span>
                    <span className="mt-0.5 block text-[11px] tracking-[0.04em] text-[var(--color-ink-muted-dark)]">
                      {getVehicleCategory(v)}
                    </span>
                  </td>
                  <td className="font-mono-tabular px-3.5 py-5 text-[var(--color-ink-muted-dark)]">{v.passengers}</td>
                  <td className="font-mono-tabular px-3.5 py-5 text-[var(--color-ink-muted-dark)]">{v.luggage}</td>
                  <td className="font-mono-tabular px-4 py-5 font-medium text-[var(--color-gold)]">
                    {formatMoney(v.airport_gel, currency, rates)}
                  </td>
                  <td className="font-mono-tabular px-4 py-5 text-[var(--color-ink-light)]">
                    {formatMoney(v.hourly_gel, currency, rates)}
                  </td>
                  <td className="font-mono-tabular px-4 py-5 text-[var(--color-ink-light)]">
                    {formatMoney(v.day_gel, currency, rates)}
                  </td>
                  <td className="font-mono-tabular px-4 py-5 text-[var(--color-ink-muted-dark)]">
                    {formatMoney(v.extra_hour_gel, currency, rates)}
                  </td>
                  <td className="px-5 py-5 text-right">
                    <button
                      type="button"
                      onClick={() => onReserveVehicle(v)}
                      className="min-h-[40px] border border-[#BF9850]/55 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-gold)] transition-colors duration-200 hover:bg-[var(--color-gold)] hover:text-[var(--color-onyx)]"
                    >
                      {dict.nav.bookNow}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tariff & overtime rules explainer */}
        <div className="mt-4 grid gap-3 border border-white/10 bg-[var(--color-onyx-elevated)]/60 p-4 text-xs leading-relaxed text-[var(--color-ink-secondary-dark)] md:grid-cols-2 md:gap-6 md:p-5">
          {dict.pricing.tariffExplainer.map((line) => (
            <p key={line} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--color-gold)]" aria-hidden="true" />
              <span>{line}</span>
            </p>
          ))}
        </div>

        <p className="mt-3 text-xs text-[var(--color-ink-dim-dark)]">{dict.pricing.note}</p>

        {/* Transparent Terms & Policy Strip */}
        <div className="mt-8 grid border border-white/15 bg-[var(--color-onyx-elevated)] sm:grid-cols-2 lg:grid-cols-4">
          {policyItems.map((item, idx) => (
            <div
              key={item.title}
              className={`p-5 ${
                idx < 3 ? "border-b border-white/10 lg:border-r lg:border-b-0" : ""
              } ${idx === 1 ? "sm:border-b lg:border-b-0" : ""}`}
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-gold)]">
                {item.title}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-secondary-dark)]">{item.body}</p>
            </div>
          ))}
        </div>

        {/* Intercity & multi-day cards with transparent starting rates */}
        <div className="mt-12">
          <h3 className="font-display text-2xl text-[var(--color-ink-light)] sm:text-3xl">
            {dict.pricing.intercityTitle}
          </h3>
          <p className="mt-2 text-sm text-[var(--color-ink-muted-dark)]">{dict.pricing.intercitySubtitle}</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {dict.pricing.intercityRoutes.map((route) => (
              <div
                key={`${route.from}-${route.to}`}
                className="flex flex-col justify-between border border-white/15 bg-[var(--color-onyx-elevated)] p-5"
              >
                <div>
                  <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--color-gold)]">
                    {route.duration}
                  </p>
                  <p className="mt-2 font-display text-2xl text-[var(--color-ink-light)]">
                    {route.from} → {route.to}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted-dark)]">{route.note}</p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                  <span className="font-mono-tabular text-sm font-medium text-[var(--color-gold)]">
                    {formatFromFare(route.fromGel, route.perDay)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRequestRouteQuote(route.from, route.to)}
                    className="min-h-[38px] border border-white/25 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-ink-light)] transition-colors duration-200 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
                  >
                    {dict.pricing.requestQuote}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const WHY_ICONS = [Clock3, ShieldCheck, Receipt, Languages, Route, HeartHandshake];

export function WhySection({ dict }: { dict: Dictionary }) {
  // 2-column Swiss specification ledger + 4-step Dispatch Protocol
  return (
    <section id="why" className="bg-[var(--color-bone)] py-16 text-[var(--color-ink-dark)] sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-[var(--color-gold-on-light)]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--color-gold-on-light)]">
                {dict.why.eyebrow}
              </span>
            </div>
            <h2 className="font-display text-4xl font-normal text-[var(--color-ink-dark)] sm:text-5xl">
              {dict.why.title}
            </h2>
          </div>

          <div className="divide-y divide-[#0D0C0A]/15 border-t border-b border-[#0D0C0A]/15 lg:col-span-8">
            {dict.why.items.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="grid gap-4 py-6 transition-colors duration-200 hover:bg-[var(--color-bone-muted)]/45 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-4"
                >
                  <div className="flex items-center gap-3 sm:col-span-5">
                    <span className="font-mono-tabular text-xs text-[var(--color-gold-on-light)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <Icon className="h-4 w-4 shrink-0 text-[var(--color-gold-on-light)]" strokeWidth={1.5} aria-hidden="true" />
                    <h3 className="font-display text-2xl font-normal text-[var(--color-ink-dark)]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="max-w-[62ch] text-sm leading-relaxed text-[var(--color-ink-muted-light)] sm:col-span-7">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Operational Dispatch Protocol */}
        <div className="mt-14 border border-[#0D0C0A]/15 bg-[var(--color-onyx)] p-6 text-[var(--color-ink-light)] sm:p-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--color-gold)]">
            {dict.why.protocolEyebrow}
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.why.protocolSteps.map((s) => (
              <div key={s.step} className="border-t border-white/15 pt-4">
                <span className="font-mono-tabular text-xs text-[var(--color-gold)]">{s.step}</span>
                <h3 className="mt-2 font-display text-xl text-[var(--color-ink-light)]">{s.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-secondary-dark)]">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ dict }: { dict: Dictionary }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-[#0D0C0A]/15 bg-[var(--color-bone)] py-16 text-[var(--color-ink-dark)] sm:py-24">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-4 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="mb-4 flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-[var(--color-gold-on-light)]" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--color-gold-on-light)]">
              {dict.faq.eyebrow}
            </span>
          </div>
          <h2 className="font-display text-4xl font-normal text-[var(--color-ink-dark)] sm:text-5xl">
            {dict.faq.title}
          </h2>
        </div>

        <div className="divide-y divide-[#0D0C0A]/15 border-t border-b border-[#0D0C0A]/15 lg:col-span-7">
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
                    className="flex w-full items-center justify-between gap-4 py-6 text-left"
                  >
                    <span className="font-display text-2xl font-normal text-[var(--color-ink-dark)]">
                      {item.q}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[var(--color-gold-on-light)] transition-transform duration-200 ease-out ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[65ch] pb-6 pr-4 text-sm leading-relaxed text-[var(--color-ink-muted-light)] sm:text-base">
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
