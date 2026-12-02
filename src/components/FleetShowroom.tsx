"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatMoney } from "@/lib/currency";
import type { Locale } from "@/lib/i18n";
import { useSiteState } from "./SiteStateProvider";

function getFleetPageSlug(dbSlug: string): string {
  if (dbSlug.includes("maybach-eqs")) return "mercedes-maybach-eqs-680-suv";
  if (dbSlug.includes("maybach")) return "mercedes-maybach-s-class";
  if (dbSlug.includes("s-class")) return "mercedes-s-class";
  return "mercedes-v-class";
}

export interface LocalizedFleetItem {
  id: number;
  slug: string;
  name: string;
  year: number;
  category: string;
  description: string;
  highlights: string[];
  passengers: number;
  luggage: number;
  airport_gel: number;
  day_gel: number;
  image_url: string;
}

interface FleetShowroomProps {
  locale: Locale;
  title: string;
  lede: string;
  selectModelLabel: string;
  paxLabel: string;
  bagsLabel: string;
  partyLabel: string;
  airportLabel: string;
  dayLabel: string;
  dayHoursLabel: string;
  requestVehicleLabel: string;
  seeAllRatesLabel: string;
  vehicles: LocalizedFleetItem[];
}

export function FleetShowroom({
  locale,
  title,
  lede,
  selectModelLabel,
  paxLabel,
  bagsLabel,
  partyLabel,
  airportLabel,
  dayLabel,
  dayHoursLabel,
  requestVehicleLabel,
  seeAllRatesLabel,
  vehicles,
}: FleetShowroomProps) {
  const { currency, rates, jumpToBooking } = useSiteState();
  const [activeIndex, setActiveIndex] = useState(0);
  const active = vehicles[activeIndex] || vehicles[0];

  if (!active) return null;

  return (
    <section id="fleet" className="border-t border-white/10 bg-[var(--color-ink)] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="mb-10 grid gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-medium text-[var(--color-ink-light)] sm:text-4xl">
              {title}
            </h2>
          </div>
          <p className="max-w-[54ch] text-sm leading-relaxed text-[var(--color-ink-muted-dark)] lg:col-span-5 sm:text-[15px]">
            {lede}
          </p>
        </div>

        {/* Compact 5-vehicle selector bar */}
        <div
          className="mb-4 grid grid-cols-2 gap-px border border-white/15 bg-white/15 md:grid-cols-5"
          role="tablist"
          aria-label={selectModelLabel}
        >
          {vehicles.map((vehicle, idx) => {
            const isSelected = idx === activeIndex;
            const spanOddLastOnMobile =
              idx === vehicles.length - 1 && vehicles.length % 2 === 1 ? "col-span-2 md:col-span-1" : "";
            return (
              <button
                key={vehicle.id}
                id={`fleet-tab-${vehicle.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`fleet-panel-${vehicle.id}`}
                onClick={() => setActiveIndex(idx)}
                className={`flex min-h-[68px] min-w-0 flex-col justify-between p-3.5 text-left transition-colors duration-150 ${spanOddLastOnMobile} ${
                  isSelected
                    ? "border-t-2 border-t-[var(--color-accent-light)] bg-[var(--color-ink-surface)]"
                    : "border-t-2 border-t-transparent bg-[var(--color-ink)] hover:bg-[var(--color-ink-elevated)]"
                }`}
              >
                <p className="font-display text-[15px] leading-snug text-[var(--color-ink-light)]">
                  {vehicle.name}
                </p>
                <p className="font-mono-tabular mt-1.5 text-xs text-[var(--color-ink-muted-dark)]">
                  <span>{vehicle.year}</span>
                  {" · "}
                  <span>
                    {vehicle.passengers} {paxLabel}, {vehicle.luggage} {bagsLabel}
                  </span>
                </p>
              </button>
            );
          })}
        </div>

        {/* Single large editorial vehicle stage */}
        <div
          id={`fleet-panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`fleet-tab-${active.id}`}
          className="grid border border-white/15 bg-[var(--color-ink-elevated)] lg:grid-cols-12"
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-ink)] lg:col-span-7 lg:aspect-auto lg:min-h-[480px]">
            <Image
              key={active.id}
              src={active.image_url}
              alt={
                locale === "ru"
                  ? `${active.year} ${active.name} с водителем в Тбилиси`
                  : locale === "ka"
                    ? `${active.year} ${active.name} მძღოლით თბილისში`
                    : `${active.year} ${active.name} black exterior chauffeur vehicle in Tbilisi`
              }
              fill
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 740px"
              quality={80}
              className="object-cover object-center"
            />
            <span className="font-mono-tabular pointer-events-none absolute top-3 left-3 z-10 border border-white/15 bg-[var(--color-ink)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink-light)]">
              {active.year} · {active.name}
            </span>
          </div>

          <div className="flex flex-col justify-between border-t border-white/15 p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l">
            <div>
              <p className="font-mono-tabular text-xs text-[var(--color-accent-light)]">
                {active.year} · {active.category}
              </p>

              <h3 className="mt-1.5 font-display text-2xl font-medium text-[var(--color-ink-light)] sm:text-3xl">
                {active.name}
              </h3>

              <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-[var(--color-ink-secondary-dark)] sm:text-[15px]">
                {active.description}
              </p>

              <dl className="mt-6 divide-y divide-white/10 border-y border-white/10 text-sm">
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-[var(--color-ink-muted-dark)]">{partyLabel}</dt>
                  <dd className="font-mono-tabular text-[var(--color-ink-light)]">
                    {active.passengers} {paxLabel} · {active.luggage} {bagsLabel}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-[var(--color-ink-muted-dark)]">{airportLabel}</dt>
                  <dd className="font-mono-tabular font-medium text-[var(--color-accent-light)]">
                    {formatMoney(active.airport_gel, currency, rates)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-[var(--color-ink-muted-dark)]">
                    {dayLabel} ({dayHoursLabel})
                  </dt>
                  <dd className="font-mono-tabular font-medium text-[var(--color-ink-light)]">
                    {formatMoney(active.day_gel, currency, rates)}
                  </dd>
                </div>
              </dl>

              {active.highlights.length > 0 && (
                <ul className="mt-5 space-y-2 text-sm text-[var(--color-ink-secondary-dark)]">
                  {active.highlights.map((item) => (
                    <li key={item} className="flex items-baseline gap-2.5">
                      <span className="text-[var(--color-accent-light)]" aria-hidden="true">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-8 pt-2">
              <button
                type="button"
                onClick={() => jumpToBooking({ vehicleId: active.id })}
                className="btn-primary flex h-12 w-full items-center justify-center text-sm font-medium"
              >
                {requestVehicleLabel}
              </button>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs">
                <Link
                  prefetch={false}
                  href={`/${locale}/fleet/${getFleetPageSlug(active.slug)}`}
                  className="inline-flex min-h-[44px] items-center text-[var(--color-accent-light)] underline underline-offset-4 hover:text-[var(--color-ink-light)]"
                >
                  {locale === "ru"
                    ? `Подробнее о ${active.name}`
                    : locale === "ka"
                      ? `${active.name}-ის დეტალები`
                      : `${active.name} details`}
                </Link>
                <a
                  href="#pricing"
                  className="inline-flex min-h-[44px] items-center text-[var(--color-ink-secondary-dark)] underline underline-offset-4 hover:text-[var(--color-ink-light)]"
                >
                  {seeAllRatesLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
