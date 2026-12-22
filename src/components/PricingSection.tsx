"use client";

import { ArrowUpRight, Calendar, Clock, CreditCard, Shield } from "lucide-react";
import { formatMoney, type CurrencyCode } from "@/lib/currency";
import type { Dictionary, Locale } from "@/lib/i18n";
import { useSiteState } from "./SiteStateProvider";

export interface PricingVehicleSummary {
  id: number;
  name: string;
  year: number;
  category: string;
  passengers: number;
  luggage: number;
  airport_gel: number;
  hourly_gel: number;
  day_gel: number;
  extra_hour_gel: number;
}

export function PricingSection({
  locale = "en",
  eyebrow,
  title,
  lede,
  note,
  liveRatePrefix,
  fallbackRateNote,
  currencyLabel,
  columns,
  tariffExplainer,
  reserveRideLabel,
  requestVehicleLabel,
  paxLabel,
  bagsLabel,
  vehicles,
  policyItems,
}: {
  locale?: Locale;
  eyebrow?: string;
  title: string;
  lede: string;
  note: string;
  liveRatePrefix: string;
  fallbackRateNote: string;
  currencyLabel: string;
  columns: Dictionary["pricing"]["columns"];
  tariffExplainer: string[];
  reserveRideLabel: string;
  requestVehicleLabel: string;
  paxLabel: string;
  bagsLabel: string;
  vehicles: PricingVehicleSummary[];
  policyItems: Array<{ title: string; body: string }>;
}) {
  const { currency, rates, setCurrency, jumpToBooking } = useSiteState();
  const isKa = locale === "ka";
  const policyIcons = [Shield, Clock, CreditCard, Calendar];

  return (
    <section
      id="pricing"
      className="pcg-section bg-[var(--color-paper)] text-[var(--color-ink-dark)]"
    >
      <div className="pcg-container">
        <div className="mb-12 grid items-end gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)] lg:gap-16">
          <div data-reveal="">
            {eyebrow && <p className="pcg-eyebrow">{eyebrow}</p>}
            <h2
              className={`font-display font-semibold text-[var(--color-ink-dark)] ${
                eyebrow ? "mt-4" : ""
              } ${
                isKa
                  ? "text-[30px] leading-[1.2] tracking-normal sm:text-[38px]"
                  : "text-[32px] leading-[1.08] tracking-[-0.045em] sm:text-[46px]"
              }`}
            >
              {title}
            </h2>
          </div>

          <div data-reveal="" className="grid gap-4">
            <p className="text-[16px] leading-[1.8] text-[var(--color-ink-muted-light)]">
              {lede}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <div
                translate="no"
                className="inline-flex items-center rounded-full border border-[var(--color-line)] bg-[var(--color-ink-elevated)] p-[3px]"
                role="group"
                aria-label={currencyLabel}
              >
                {(["GEL", "USD", "EUR"] as CurrencyCode[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={currency === code}
                    onClick={() => setCurrency(code)}
                    className={`font-mono-tabular min-h-[36px] min-w-[44px] rounded-full px-3 text-[11px] font-extrabold transition-colors duration-200 ${
                      currency === code
                        ? "bg-[var(--color-ink)] text-white"
                        : "text-[#b5ada0] hover:text-[var(--color-ink-light)]"
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
              {currency !== "GEL" && (
                <small className="text-xs text-[#a69e90]">
                  {rates.isLive
                    ? `${liveRatePrefix} · ${rates.updatedAt}`
                    : fallbackRateNote}
                </small>
              )}
            </div>
          </div>
        </div>

        {/* Desktop tariff table */}
        <div
          data-reveal=""
          className="hidden overflow-x-auto rounded-[22px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] md:block"
        >
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-line)] bg-[var(--color-ink-surface)] text-[11px] font-extrabold tracking-[0.06em] text-[#b5ada0]">
                <th scope="col" className="px-5 py-4 whitespace-nowrap">
                  {columns.vehicle}
                </th>
                <th scope="col" className="px-4 py-4 whitespace-nowrap">
                  {columns.guests}
                </th>
                <th scope="col" className="px-4 py-4 whitespace-nowrap">
                  {columns.luggage}
                </th>
                <th scope="col" className="px-4 py-4 whitespace-nowrap">
                  {columns.airport}
                </th>
                <th scope="col" className="px-4 py-4 whitespace-nowrap">
                  {columns.hourly}
                </th>
                <th scope="col" className="px-4 py-4 whitespace-nowrap">
                  {columns.fullDay}
                </th>
                <th scope="col" className="px-4 py-4 whitespace-nowrap">
                  {columns.extraHour}
                </th>
                <th scope="col" className="px-5 py-4 text-right whitespace-nowrap">
                  {columns.action}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-line)]">
              {vehicles.map((v) => (
                <tr key={v.id} className="transition-colors duration-150 hover:bg-[var(--color-ink-elevated)]">
                  <th scope="row" className="px-5 py-4.5 text-left font-bold text-[var(--color-ink-dark)]">
                    <span className="block text-[15px] tracking-[-0.02em]">
                      {v.year} {v.name}
                    </span>
                    <small className="mt-0.5 block text-[11px] font-bold tracking-[0.04em] text-[#c5a059]">
                      {v.category}
                    </small>
                  </th>
                  <td className="font-mono-tabular px-4 py-4.5 font-semibold whitespace-nowrap">
                    {v.passengers}
                  </td>
                  <td className="font-mono-tabular px-4 py-4.5 font-semibold whitespace-nowrap">
                    {v.luggage}
                  </td>
                  <td className="font-mono-tabular px-4 py-4.5 font-bold whitespace-nowrap text-[var(--color-accent-on-light)]">
                    {formatMoney(v.airport_gel, currency, rates)}
                  </td>
                  <td className="font-mono-tabular px-4 py-4.5 font-semibold whitespace-nowrap">
                    {formatMoney(v.hourly_gel, currency, rates)}
                  </td>
                  <td className="font-mono-tabular px-4 py-4.5 font-bold whitespace-nowrap">
                    {formatMoney(v.day_gel, currency, rates)}
                  </td>
                  <td className="font-mono-tabular px-4 py-4.5 font-semibold whitespace-nowrap text-[var(--color-ink-muted-light)]">
                    {formatMoney(v.extra_hour_gel, currency, rates)}
                  </td>
                  <td className="px-5 py-4.5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => jumpToBooking({ vehicleId: v.id })}
                      className="btn-outline min-h-[38px] px-4 text-xs"
                    >
                      {requestVehicleLabel}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile 390px stacked vehicle tariff cards */}
        <div className="space-y-3.5 md:hidden">
          {vehicles.map((v) => (
            <div
              key={v.id}
              className="rounded-[20px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] p-5"
            >
              <p className="text-[17px] font-bold tracking-[-0.02em] text-[var(--color-ink-dark)]">
                {v.year} {v.name}
              </p>
              <p className="font-mono-tabular mt-0.5 mb-3 text-xs font-semibold text-[#c5a059]">
                {v.category} · {v.passengers} {paxLabel}, {v.luggage} {bagsLabel}
              </p>
              <dl className="divide-y divide-[var(--color-line)] border-t border-[var(--color-line)] text-sm">
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="font-semibold text-[var(--color-ink-muted-light)]">{columns.airport}</dt>
                  <dd className="font-mono-tabular font-bold text-[var(--color-accent-on-light)]">
                    {formatMoney(v.airport_gel, currency, rates)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="font-semibold text-[var(--color-ink-muted-light)]">{columns.hourly}</dt>
                  <dd className="font-mono-tabular font-semibold">
                    {formatMoney(v.hourly_gel, currency, rates)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="font-semibold text-[var(--color-ink-muted-light)]">{columns.fullDay}</dt>
                  <dd className="font-mono-tabular font-bold">
                    {formatMoney(v.day_gel, currency, rates)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="font-semibold text-[var(--color-ink-muted-light)]">{columns.extraHour}</dt>
                  <dd className="font-mono-tabular font-semibold text-[var(--color-ink-muted-light)]">
                    {formatMoney(v.extra_hour_gel, currency, rates)}
                  </dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => jumpToBooking({ vehicleId: v.id })}
                className="btn-outline mt-3 min-h-[42px] w-full text-xs"
              >
                {requestVehicleLabel}
              </button>
            </div>
          ))}
        </div>

        <div
          data-reveal=""
          className="mt-7 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center"
        >
          <div className="max-w-[760px] space-y-2 text-[13px] leading-[1.75] text-[var(--color-ink-muted-light)]">
            {tariffExplainer.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p>{note}</p>
          </div>
          <a href="#book" className="btn-dark min-h-[48px] shrink-0 px-6 text-[13px]">
            <span>{reserveRideLabel}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Hairline-divided editorial policy strip (no boxed cards so page stays crisp) */}
        <dl className="mt-12 grid grid-cols-1 gap-8 border-t border-[var(--color-line)] pt-9 sm:grid-cols-2 lg:grid-cols-4">
          {policyItems.map((item, idx) => {
            const PolicyIcon = policyIcons[idx % policyIcons.length];
            return (
              <div key={item.title} data-reveal="">
                <PolicyIcon className="mb-3.5 h-5 w-5 text-[var(--color-accent-on-light)]" aria-hidden="true" />
                <dt className="text-[15px] leading-snug font-bold tracking-[-0.02em] text-[var(--color-ink-dark)]">
                  {item.title}
                </dt>
                <dd className="mt-2 text-[13px] leading-[1.7] text-[var(--color-ink-muted-light)]">
                  {item.body}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
