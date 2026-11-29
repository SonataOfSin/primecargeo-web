"use client";

import { useState } from "react";
import { Briefcase, Users } from "lucide-react";
import { formatMoney, type CurrencyCode, type ExchangeRates } from "@/lib/currency";
import type { FleetVehicle } from "@/lib/db";
import type { Dictionary, Locale } from "@/lib/i18n";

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
    <section id="fleet" className="border-t border-white/10 bg-[var(--color-onyx)] py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-[var(--color-gold)]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--color-gold)]">
                {dict.fleet.eyebrow}
              </span>
            </div>
            <h2 className="font-display text-4xl font-normal text-[var(--color-ink-light)] sm:text-6xl">
              {dict.fleet.title}
            </h2>
          </div>
          <p className="max-w-[62ch] text-sm leading-relaxed text-[var(--color-ink-muted-dark)] lg:col-span-5 sm:text-base">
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
          <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-onyx)] lg:col-span-7 lg:aspect-auto lg:min-h-[500px]">
            <img
              key={active.id}
              src={active.image_url}
              alt={`${active.year} ${active.name}`}
              width={1280}
              height={800}
              loading="lazy"
              className="fade-in-soft h-full w-full object-cover object-center transition-transform duration-200 ease-out hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-onyx)]/70 via-transparent to-transparent" />
            <div className="absolute top-4 left-4 border border-[#BF9850]/50 bg-[var(--color-onyx)]/90 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--color-gold)]">
              {getLocalizedCategory(active)}
            </div>
            <div className="font-mono-tabular absolute bottom-4 left-4 flex items-center gap-5 bg-[var(--color-onyx)]/85 px-4 py-2 text-xs text-[var(--color-ink-light)] backdrop-blur-sm">
              <span className="inline-flex items-center gap-2">
                <Users className="h-3.5 w-3.5 text-[var(--color-gold)]" aria-hidden="true" />
                {active.passengers}&nbsp;{dict.fleet.pax}
              </span>
              <span className="inline-flex items-center gap-2">
                <Briefcase className="h-3.5 w-3.5 text-[var(--color-gold)]" aria-hidden="true" />
                {active.luggage}&nbsp;{dict.fleet.bags}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between border-t border-white/15 p-6 sm:p-10 lg:col-span-5 lg:border-t-0 lg:border-l">
            <div>
              <div className="font-mono-tabular flex items-baseline justify-between gap-4">
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-gold)]">
                  {active.year}
                </span>
                <span className="text-xs text-[var(--color-ink-dim-dark)]">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(vehicles.length).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-2 font-display text-3xl font-normal text-[var(--color-ink-light)] sm:text-4xl">
                {active.name}
              </h3>

              <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-[var(--color-ink-secondary-dark)] sm:text-base">
                {getLocalizedDescription(active)}
              </p>

              {getLocalizedHighlights(active).length > 0 && (
                <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm text-[var(--color-ink-secondary-dark)]">
                  {getLocalizedHighlights(active).map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--color-gold)]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-8 border-t border-white/15 pt-6">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="border border-white/10 bg-[var(--color-onyx)] p-3.5">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-ink-muted-dark)]">
                    {dict.fleet.airportLabel}
                  </p>
                  <p className="font-mono-tabular mt-1.5 text-lg font-medium text-[var(--color-gold)] sm:text-xl">
                    {formatMoney(active.airport_gel, currency, rates)}
                  </p>
                </div>

                <div className="border border-white/10 bg-[var(--color-onyx)] p-3.5">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted-dark)]">
                    {dict.fleet.hourlyLabel}{" "}
                    <span className="whitespace-nowrap">({dict.fleet.hourlyMin})</span>
                  </p>
                  <p className="font-mono-tabular mt-1.5 text-lg font-medium text-[var(--color-ink-light)] sm:text-xl">
                    {formatMoney(active.hourly_gel, currency, rates)}
                  </p>
                </div>

                <div className="border border-white/10 bg-[var(--color-onyx)] p-3.5">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted-dark)]">
                    {dict.fleet.dayLabel}{" "}
                    <span className="whitespace-nowrap">({dict.fleet.dayHours})</span>
                  </p>
                  <p className="font-mono-tabular mt-1.5 text-lg font-medium text-[var(--color-ink-light)] sm:text-xl">
                    {formatMoney(active.day_gel, currency, rates)}
                  </p>
                </div>

                <div className="border border-white/10 bg-[var(--color-onyx)] p-3.5">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-ink-muted-dark)]">
                    {dict.fleet.extraHourLabel}
                  </p>
                  <p className="font-mono-tabular mt-1.5 text-lg font-medium text-[var(--color-ink-light)] sm:text-xl">
                    {formatMoney(active.extra_hour_gel, currency, rates)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectVehicleForBooking(active)}
                className="btn-gold mt-6 flex h-12 w-full items-center justify-center text-[11px] font-semibold uppercase tracking-[0.2em]"
              >
                {dict.fleet.requestVehicle}
              </button>

              <p className="mt-3 text-center text-xs text-[var(--color-ink-dim-dark)]">
                {dict.fleet.indicativeNote}
              </p>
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
                    ? "bg-[var(--color-onyx-surface)] outline outline-1 -outline-offset-1 outline-[var(--color-gold)]"
                    : "bg-[var(--color-onyx)] hover:bg-[var(--color-onyx-elevated)]"
                }`}
              >
                <div className="font-mono-tabular flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-[var(--color-gold)]">
                    {vehicle.year}
                  </span>
                  <span className="text-[11px] text-[var(--color-ink-muted-dark)]">
                    {vehicle.passengers}&nbsp;{dict.fleet.pax}
                  </span>
                </div>
                <p className="mt-2 font-display text-base leading-snug text-[var(--color-ink-light)] lg:text-[17px]">
                  {vehicle.name}
                </p>
                <p className="font-mono-tabular mt-2 text-xs text-[var(--color-ink-muted-dark)]">
                  {formatMoney(vehicle.airport_gel, currency, rates)}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
