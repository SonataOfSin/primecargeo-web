"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Briefcase, Users } from "lucide-react";
import { formatMoney, type CurrencyCode, type ExchangeRates } from "@/lib/currency";
import type { FleetVehicle } from "@/lib/db";
import type { Dictionary, Locale } from "@/lib/i18n";

function getFleetPageSlug(dbSlug: string): string {
  if (dbSlug.includes("maybach-eqs")) return "mercedes-maybach-eqs-680-suv";
  if (dbSlug.includes("maybach")) return "mercedes-maybach-s-class";
  if (dbSlug.includes("s-class")) return "mercedes-s-class";
  return "mercedes-v-class";
}

interface FleetShowroomProps {
  locale: Locale;
  dict: Dictionary;
  vehicles: FleetVehicle[];
  currency: CurrencyCode;
  rates: ExchangeRates;
  onSelectVehicleForBooking: (vehicle: FleetVehicle) => void;
}

export function FleetShowroom({
  locale,
  dict,
  vehicles,
  currency,
  rates,
  onSelectVehicleForBooking,
}: FleetShowroomProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = vehicles[activeIndex] || vehicles[0];

  if (!active) return null;

  const getLocalizedCategory = (v: FleetVehicle) =>
    locale === "ru" ? v.category_ru : locale === "ka" ? v.category_ka : v.category_en;

  const getLocalizedDescription = (v: FleetVehicle) =>
    locale === "ru" ? v.description_ru : locale === "ka" ? v.description_ka : v.description_en;

  const getLocalizedHighlights = (v: FleetVehicle) =>
    locale === "ru" ? v.highlights_ru : locale === "ka" ? v.highlights_ka : v.highlights_en;

  return (
    <section id="fleet" className="border-t border-white/10 bg-[var(--color-onyx)] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-4xl font-normal text-[var(--color-ink-light)] sm:text-6xl">
              {dict.fleet.title}
            </h2>
          </div>
          <p className="max-w-[58ch] text-sm leading-relaxed text-[var(--color-ink-muted-dark)] lg:col-span-5 sm:text-base">
            {dict.fleet.lede}
          </p>
        </div>

        {/* Main Showroom Stage */}
        <div
          id={`fleet-panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`fleet-tab-${active.id}`}
          className="grid border border-white/15 bg-[var(--color-onyx-elevated)] lg:grid-cols-12"
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-onyx)] lg:col-span-7 lg:aspect-auto lg:min-h-[520px]">
            <Image
              key={active.id}
              src={active.image_url}
              alt={`${active.year} ${active.name} black exterior chauffeur vehicle in Tbilisi`}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              quality={82}
              className="fade-in-soft object-cover object-center"
            />
          </div>

          <div className="flex flex-col justify-between border-t border-white/15 p-6 sm:p-10 lg:col-span-5 lg:border-t-0 lg:border-l">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-xs font-medium text-[var(--color-gold)]">
                  {getLocalizedCategory(active)}
                </span>
                <span className="font-mono-tabular text-xs text-[var(--color-ink-muted-dark)]">
                  {active.year}
                </span>
              </div>

              <h3 className="mt-2 font-display text-3xl font-normal text-[var(--color-ink-light)] sm:text-4xl">
                {active.name}
              </h3>

              <div className="font-mono-tabular mt-5 flex items-center gap-6 border-y border-white/10 py-3.5 text-xs text-[var(--color-ink-secondary-dark)]">
                <span className="inline-flex items-center gap-2">
                  <Users className="h-3.5 w-3.5 text-[var(--color-gold)]" aria-hidden="true" />
                  {active.passengers}&nbsp;{dict.fleet.pax}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Briefcase className="h-3.5 w-3.5 text-[var(--color-gold)]" aria-hidden="true" />
                  {active.luggage}&nbsp;{dict.fleet.bags}
                </span>
              </div>

              <p className="mt-5 max-w-[56ch] text-sm leading-relaxed text-[var(--color-ink-secondary-dark)] sm:text-[15px]">
                {getLocalizedDescription(active)}
              </p>

              {getLocalizedHighlights(active).length > 0 && (
                <ul className="mt-6 space-y-2.5 text-sm text-[var(--color-ink-secondary-dark)]">
                  {getLocalizedHighlights(active).map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="h-px w-3 shrink-0 bg-[var(--color-gold)]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-8 border-t border-white/15 pt-6">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="border border-white/10 bg-[var(--color-onyx)] p-4">
                  <p className="text-xs text-[var(--color-ink-muted-dark)]">
                    {dict.fleet.airportLabel}
                  </p>
                  <p className="font-mono-tabular mt-1.5 text-lg font-medium text-[var(--color-gold)] sm:text-xl">
                    {formatMoney(active.airport_gel, currency, rates)}
                  </p>
                </div>

                <div className="border border-white/10 bg-[var(--color-onyx)] p-4">
                  <p className="text-xs text-[var(--color-ink-muted-dark)]">
                    {dict.fleet.dayLabel}{" "}
                    <span className="whitespace-nowrap">({dict.fleet.dayHours})</span>
                  </p>
                  <p className="font-mono-tabular mt-1.5 text-lg font-medium text-[var(--color-ink-light)] sm:text-xl">
                    {formatMoney(active.day_gel, currency, rates)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectVehicleForBooking(active)}
                className="btn-gold mt-5 flex h-12 w-full items-center justify-center text-sm font-medium"
              >
                {dict.fleet.requestVehicle}
              </button>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-ink-dim-dark)]">
                <span>{dict.fleet.indicativeNote}</span>
                <div className="flex items-center gap-4">
                  <Link
                    href={`/${locale}/fleet/${getFleetPageSlug(active.slug)}`}
                    className="text-[var(--color-gold)] underline underline-offset-4 transition-opacity duration-200 hover:opacity-80"
                  >
                    {locale === "ru"
                      ? `Подробнее о ${active.name}`
                      : locale === "ka"
                        ? `${active.name}-ის დეტალები`
                        : `${active.name} details`}
                  </Link>
                  <a
                    href="#pricing"
                    className="text-[var(--color-gold)] underline underline-offset-4 transition-opacity duration-200 hover:opacity-80"
                  >
                    {dict.fleet.seeAllRates}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Selector Strip */}
        <div
          className="mt-4 grid grid-cols-2 gap-px border border-white/15 bg-white/15 md:grid-cols-5"
          role="tablist"
          aria-label={dict.fleet.selectModel}
        >
          {vehicles.map((vehicle, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={vehicle.id}
                id={`fleet-tab-${vehicle.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`fleet-panel-${vehicle.id}`}
                onClick={() => setActiveIndex(idx)}
                className={`relative flex min-w-0 flex-col justify-between p-4 text-left transition-colors duration-200 ${
                  isSelected
                    ? "border-t-2 border-t-[var(--color-gold)] bg-[var(--color-onyx-surface)]"
                    : "border-t-2 border-t-transparent bg-[var(--color-onyx)] hover:bg-[var(--color-onyx-elevated)]"
                }`}
              >
                <div className="font-mono-tabular flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-medium text-[var(--color-gold)]">{vehicle.year}</span>
                  <span className="text-[var(--color-ink-muted-dark)]">
                    {vehicle.passengers}&nbsp;{dict.fleet.pax}, {vehicle.luggage}&nbsp;{dict.fleet.bags}
                  </span>
                </div>
                <p className="mt-2 font-display text-base leading-snug text-[var(--color-ink-light)] lg:text-[17px]">
                  {vehicle.name}
                </p>
                <p className="mt-1.5 text-xs text-[var(--color-ink-muted-dark)]">
                  {getLocalizedCategory(vehicle)}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
