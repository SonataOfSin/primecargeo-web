"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { formatMoney } from "@/lib/currency";
import type { Locale } from "@/lib/i18n";
import { useSiteState } from "./SiteStateProvider";

/** Detail page for a vehicle, or null when it has none yet (for example the Sprinter). */
function getFleetPageSlug(dbSlug: string): string | null {
  if (dbSlug.includes("camry")) return "toyota-camry";
  if (dbSlug.includes("maybach-eqs")) return "mercedes-maybach-eqs-680-suv";
  if (dbSlug.includes("maybach")) return "mercedes-maybach-s-class";
  if (dbSlug.includes("s-class")) return "mercedes-s-class";
  if (dbSlug.includes("v-class")) return "mercedes-v-class";
  return null;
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
  eyebrowLabel: string;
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
  eyebrowLabel,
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
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = vehicles[activeIndex] || vehicles[0];

  if (!active) return null;

  const isKa = locale === "ka";
  const detailsLabel =
    locale === "ru"
      ? "Подробнее об автомобиле"
      : locale === "ka"
        ? "ავტომობილის დეტალები"
        : "Vehicle details";

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? -1
          : 0;
    if (!step) return;
    event.preventDefault();
    const next = (activeIndex + step + vehicles.length) % vehicles.length;
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  const detailsSlug = getFleetPageSlug(active.slug);

  return (
    <section id="fleet" className="pcg-section bg-[var(--color-ink)] text-white">
      <div className="pcg-container">
        <div className="mb-12 grid items-end gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)] lg:gap-16">
          <div data-reveal="">
            <p className="pcg-eyebrow pcg-eyebrow--light">{eyebrowLabel}</p>
            <h2
              className={`font-display mt-4 font-semibold text-white ${
                isKa
                  ? "text-[30px] leading-[1.2] tracking-normal sm:text-[38px]"
                  : "text-[32px] leading-[1.08] tracking-[-0.045em] sm:text-[46px]"
              }`}
            >
              {title}
            </h2>
          </div>
          <p data-reveal="" className="text-[16px] leading-[1.8] text-[var(--color-ink-muted-dark)]">
            {lede}
          </p>
        </div>

        <div
          data-reveal=""
          className="grid items-start gap-6 lg:grid-cols-[330px_minmax(0,1fr)]"
        >
          <div
            className="grid grid-flow-col auto-cols-[minmax(230px,1fr)] gap-2 overflow-x-auto pb-2 lg:grid-flow-row lg:auto-cols-auto lg:overflow-visible lg:pb-0"
            role="tablist"
            aria-label={selectModelLabel}
            aria-orientation="vertical"
            onKeyDown={onTabKeyDown}
          >
            {vehicles.map((vehicle, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={vehicle.id}
                  ref={(node) => {
                    tabRefs.current[idx] = node;
                  }}
                  id={`fleet-tab-${vehicle.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`fleet-panel-${vehicle.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveIndex(idx)}
                  className={`grid grid-cols-[auto_1fr] items-center gap-x-3.5 rounded-[16px] border px-4 py-4 text-left transition-[background-color,border-color] duration-200 ${
                    isSelected
                      ? "border-[var(--color-accent)] bg-[rgba(216,239,123,0.08)]"
                      : "border-[var(--color-line-dark)] bg-transparent hover:border-[rgba(216,239,123,0.35)]"
                  }`}
                >
                  <span
                    className={`font-mono-tabular row-span-2 text-[11px] font-extrabold tracking-[0.1em] ${
                      isSelected ? "text-[var(--color-accent)]" : "text-[#7f8d74]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <strong className="text-[15px] leading-snug font-bold tracking-[-0.02em] text-white">
                    {vehicle.name}
                  </strong>
                  <small className="text-xs text-[#96a38c]">
                    {vehicle.year} · {vehicle.passengers} {paxLabel}, {vehicle.luggage} {bagsLabel}
                  </small>
                </button>
              );
            })}
          </div>

          <div
            key={active.id}
            id={`fleet-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`fleet-tab-${active.id}`}
            className="pcg-fade-up overflow-hidden rounded-[24px] border border-[var(--color-line-dark)] bg-[var(--color-ink-elevated)]"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#273028] sm:aspect-[16/8.6]">
              <Image
                src={active.image_url}
                alt={
                  locale === "ru"
                    ? `Чёрный ${active.year} ${active.name}`
                    : locale === "ka"
                      ? `შავი ${active.year} ${active.name}`
                      : `Black ${active.year} ${active.name}`
                }
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 840px"
                quality={80}
                className="object-cover object-center"
              />
              <span className="font-mono-tabular pointer-events-none absolute top-4 left-4 rounded-full bg-[var(--color-accent)] px-3.5 py-1.5 text-[11px] font-extrabold tracking-[0.06em] text-[var(--color-ink)]">
                {active.year} · {active.category}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-white sm:text-[28px]">
                {active.name}
              </h3>
              <p className="mt-2.5 max-w-[64ch] text-sm leading-[1.75] text-[#a9b5a1]">
                {active.description}
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-[14px] border border-[var(--color-line-dark)] bg-[var(--color-line-dark)] sm:grid-cols-3">
                <div className="bg-[var(--color-ink-surface)] px-4 py-3.5">
                  <dt className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8d9a83]">
                    {partyLabel}
                  </dt>
                  <dd className="font-mono-tabular mt-1 text-base font-bold text-white">
                    {active.passengers} {paxLabel} · {active.luggage} {bagsLabel}
                  </dd>
                </div>
                <div className="bg-[var(--color-ink-surface)] px-4 py-3.5">
                  <dt className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8d9a83]">
                    {airportLabel}
                  </dt>
                  <dd className="font-mono-tabular mt-1 text-base font-bold text-[var(--color-accent)]">
                    {formatMoney(active.airport_gel, currency, rates)}
                  </dd>
                </div>
                <div className="bg-[var(--color-ink-surface)] px-4 py-3.5">
                  <dt className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8d9a83]">
                    {dayLabel} ({dayHoursLabel})
                  </dt>
                  <dd className="font-mono-tabular mt-1 text-base font-bold text-white">
                    {formatMoney(active.day_gel, currency, rates)}
                  </dd>
                </div>
              </dl>

              {active.highlights.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {active.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-[13px] text-[#cfd8c8]">
                      <Check className="h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <button
                  type="button"
                  onClick={() => jumpToBooking({ vehicleId: active.id })}
                  className="btn-primary min-h-[48px] px-6 text-[13px]"
                >
                  <span>{requestVehicleLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                {detailsSlug && (
                  <Link
                    prefetch={false}
                    href={`/${locale}/fleet/${detailsSlug}`}
                    className="pcg-link-arrow text-[#d5ddcf] hover:text-white"
                  >
                    <span>{detailsLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
                <a
                  href="#pricing"
                  className="pcg-link-arrow text-[#d5ddcf] hover:text-white"
                >
                  <span>{seeAllRatesLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
