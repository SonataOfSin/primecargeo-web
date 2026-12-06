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

  const isKa = locale === "ka";

  return (
    <section
      id="fleet"
      className="bg-[var(--color-ink)] text-[var(--color-ink-light)]"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-6 sm:px-10">
        <div className="gold-rule" aria-hidden="true" />
      </div>

      <div className="mx-auto max-w-[var(--container-max)] px-6 py-20 sm:px-10 sm:py-[var(--section-py)]">
        <div className="mb-10 grid gap-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              className={`font-display text-[var(--color-ink-light)] ${
                isKa
                  ? "font-light text-[30px] leading-[1.2] tracking-normal sm:text-[38px] lg:text-[44px]"
                  : "font-normal text-[40px] leading-[1.08] tracking-[-0.02em] sm:text-[48px] lg:text-[54px]"
              }`}
            >
              {title}
            </h2>
          </div>
          <p className="max-w-[54ch] text-[15px] leading-[1.6] font-light text-[var(--color-ink-muted-dark)] lg:col-span-5">
            {lede}
          </p>
        </div>

        {/* Compact 5-vehicle selector bar */}
        <div
          className="mb-5 grid grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-white/12 bg-white/10 md:grid-cols-5"
          role="tablist"
          aria-label={selectModelLabel}
        >
          {vehicles.map((vehicle, idx) => {
            const isSelected = idx === activeIndex;
            const spanOddLastOnMobile =
              idx === vehicles.length - 1 && vehicles.length % 2 === 1
                ? "col-span-2 md:col-span-1"
                : "";
            return (
              <button
                key={vehicle.id}
                id={`fleet-tab-${vehicle.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`fleet-panel-${vehicle.id}`}
                onClick={() => setActiveIndex(idx)}
                className={`flex min-h-[68px] min-w-0 flex-col justify-between p-4 text-left transition-colors duration-150 ${spanOddLastOnMobile} ${
                  isSelected
                    ? "border-t-2 border-t-[var(--color-accent)] bg-[var(--color-ink-surface)]"
                    : "border-t-2 border-t-transparent bg-[var(--color-ink-elevated)] hover:bg-[var(--color-ink-surface)]/70"
                }`}
              >
                <p className="text-[14px] leading-snug font-medium text-[var(--color-ink-light)]">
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
          className="grid overflow-hidden rounded-[var(--radius-card)] border border-white/12 bg-[var(--color-ink-elevated)] lg:grid-cols-12"
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-ink)] lg:col-span-7 lg:aspect-auto lg:min-h-[500px]">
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
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(var(--color-ink-rgb), 0) 60%, rgba(var(--color-ink-rgb), 0.6) 100%)",
              }}
            />
            <span className="font-mono-tabular pointer-events-none absolute bottom-4 left-4 z-10 rounded-[8px] border border-white/15 bg-[rgba(var(--color-ink-rgb),0.85)] px-3.5 py-1.5 text-xs font-medium text-[var(--color-ink-light)] backdrop-blur-md">
              {active.year} · {active.name}
            </span>
          </div>

          <div className="flex flex-col justify-between border-t border-white/12 p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:p-10">
            <div>
              <p
                className={`font-mono-tabular text-[11px] font-medium text-[var(--color-accent-light)] ${
                  isKa ? "tracking-normal" : "uppercase tracking-[0.14em]"
                }`}
              >
                {active.year} · {active.category}
              </p>

              <h3 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[var(--color-ink-light)] sm:text-[28px]">
                {active.name}
              </h3>

              <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.6] font-light text-[var(--color-ink-secondary-dark)]">
                {active.description}
              </p>

              <dl className="mt-6 divide-y divide-white/10 border-y border-white/10 text-sm">
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-[var(--color-ink-muted-dark)]">
                    {partyLabel}
                  </dt>
                  <dd className="font-mono-tabular text-[var(--color-ink-light)]">
                    {active.passengers} {paxLabel} · {active.luggage} {bagsLabel}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-[var(--color-ink-muted-dark)]">
                    {airportLabel}
                  </dt>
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
                      <span
                        className="text-[var(--color-accent)]"
                        aria-hidden="true"
                      >
                        —
                      </span>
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
                className={`btn-primary flex h-12 w-full items-center justify-center text-[13px] font-semibold ${
                  isKa ? "tracking-normal" : "uppercase tracking-[0.08em]"
                }`}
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
