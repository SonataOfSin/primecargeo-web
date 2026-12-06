"use client";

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

  return (
    <section
      id="pricing"
      className="bg-[var(--color-ink)] text-[var(--color-ink-light)]"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-6 sm:px-10">
        <div className="gold-rule" aria-hidden="true" />
      </div>

      <div className="mx-auto max-w-[var(--container-max)] px-6 py-20 sm:px-10 sm:py-[var(--section-py)]">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            {eyebrow && (
              <p
                className={`font-mono-tabular text-[11px] font-medium text-[var(--color-accent-light)] ${
                  isKa ? "tracking-normal" : "uppercase tracking-[0.16em]"
                }`}
              >
                {eyebrow}
              </p>
            )}
            <h2
              className={`font-display text-[var(--color-ink-light)] ${
                eyebrow ? "mt-3" : ""
              } ${
                isKa
                  ? "font-light text-[30px] leading-[1.2] tracking-normal sm:text-[38px] lg:text-[44px]"
                  : "font-normal text-[40px] leading-[1.08] tracking-[-0.02em] sm:text-[48px] lg:text-[54px]"
              }`}
            >
              {title}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.6] font-light text-[var(--color-ink-secondary-dark)]">
              {lede}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <div
              translate="no"
              className="flex overflow-hidden rounded-[var(--radius-btn)] border border-white/15 bg-[var(--color-ink-elevated)]"
              role="group"
              aria-label={currencyLabel}
            >
              {(["GEL", "USD", "EUR"] as CurrencyCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={currency === code}
                  onClick={() => setCurrency(code)}
                  className={`font-mono-tabular min-h-[44px] min-w-[52px] px-4 py-2 text-xs font-medium transition-colors duration-150 motion-reduce:transition-none ${
                    currency === code
                      ? "bg-[var(--color-accent)] text-[var(--color-ink)]"
                      : "text-[var(--color-ink-muted-dark)] hover:text-[var(--color-ink-light)]"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <span className="text-xs text-[var(--color-ink-muted-dark)]">
              {rates.isLive
                ? `${liveRatePrefix} (${rates.updatedAt})`
                : fallbackRateNote}
            </span>
          </div>
        </div>

        {/* Desktop tariff table (fixed GEL + live Frankfurter conversion) */}
        <div className="hidden overflow-hidden rounded-[var(--radius-card)] border border-white/12 bg-[var(--color-ink-elevated)] md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr
                className={`border-b border-white/12 bg-[var(--color-ink-surface)] text-[11px] font-medium text-[var(--color-accent-light)] ${
                  isKa ? "tracking-normal" : "uppercase tracking-[0.1em]"
                }`}
              >
                <th scope="col" className="px-6 py-4 font-medium">
                  {columns.vehicle}
                </th>
                <th scope="col" className="px-4 py-4 font-medium">
                  {columns.guests}
                </th>
                <th scope="col" className="px-4 py-4 font-medium">
                  {columns.luggage}
                </th>
                <th scope="col" className="px-4 py-4 font-medium">
                  {columns.airport}
                </th>
                <th scope="col" className="px-4 py-4 font-medium">
                  {columns.hourly}
                </th>
                <th scope="col" className="px-4 py-4 font-medium">
                  {columns.fullDay}
                </th>
                <th scope="col" className="px-6 py-4 font-medium">
                  {columns.extraHour}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {vehicles.map((v) => (
                <tr
                  key={v.id}
                  className="transition-colors duration-150 hover:bg-white/[0.03] motion-reduce:transition-none"
                >
                  <td className="px-6 py-4">
                    <button
                      type="button"
                      onClick={() => jumpToBooking({ vehicleId: v.id })}
                      className="text-left transition-colors duration-150 hover:text-[var(--color-accent-light)] motion-reduce:transition-none"
                    >
                      <span className="block text-[15px] font-medium text-[var(--color-ink-light)]">
                        {v.year} {v.name}
                      </span>
                      <span className="mt-0.5 block text-xs text-[var(--color-ink-muted-dark)]">
                        {v.category}
                      </span>
                    </button>
                  </td>
                  <td className="font-mono-tabular px-4 py-4 text-[var(--color-ink-muted-dark)]">
                    {v.passengers}
                  </td>
                  <td className="font-mono-tabular px-4 py-4 text-[var(--color-ink-muted-dark)]">
                    {v.luggage}
                  </td>
                  <td className="font-mono-tabular px-4 py-4 font-medium text-[var(--color-accent-light)]">
                    {formatMoney(v.airport_gel, currency, rates)}
                  </td>
                  <td className="font-mono-tabular px-4 py-4 text-[var(--color-ink-light)]">
                    {formatMoney(v.hourly_gel, currency, rates)}
                  </td>
                  <td className="font-mono-tabular px-4 py-4 font-medium text-[var(--color-ink-light)]">
                    {formatMoney(v.day_gel, currency, rates)}
                  </td>
                  <td className="font-mono-tabular px-6 py-4 text-[var(--color-ink-muted-dark)]">
                    {formatMoney(v.extra_hour_gel, currency, rates)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile 390px stacked tariff rows */}
        <div className="divide-y divide-white/10 overflow-hidden rounded-[var(--radius-card)] border border-white/12 bg-[var(--color-ink-elevated)] md:hidden">
          {vehicles.map((v) => (
            <div key={v.id} className="p-5">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <p className="text-[16px] font-medium text-[var(--color-ink-light)]">
                    {v.year} {v.name}
                  </p>
                  <p className="font-mono-tabular mt-0.5 text-xs text-[var(--color-ink-muted-dark)]">
                    {v.passengers} {paxLabel} · {v.luggage} {bagsLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => jumpToBooking({ vehicleId: v.id })}
                  className="inline-flex min-h-[44px] shrink-0 items-center text-xs font-medium text-[var(--color-accent-light)] underline underline-offset-4"
                >
                  {requestVehicleLabel}
                </button>
              </div>
              <dl className="font-mono-tabular mt-3 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-white/10 pt-3 text-xs">
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-[var(--color-ink-muted-dark)]">
                    {columns.airport}
                  </dt>
                  <dd className="shrink-0 whitespace-nowrap font-medium text-[var(--color-accent-light)]">
                    {formatMoney(v.airport_gel, currency, rates)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-[var(--color-ink-muted-dark)]">
                    {columns.hourly}
                  </dt>
                  <dd className="shrink-0 whitespace-nowrap text-[var(--color-ink-light)]">
                    {formatMoney(v.hourly_gel, currency, rates)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-[var(--color-ink-muted-dark)]">
                    {columns.fullDay}
                  </dt>
                  <dd className="shrink-0 whitespace-nowrap font-medium text-[var(--color-ink-light)]">
                    {formatMoney(v.day_gel, currency, rates)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-[var(--color-ink-muted-dark)]">
                    {columns.extraHour}
                  </dt>
                  <dd className="shrink-0 whitespace-nowrap text-[var(--color-ink-muted-dark)]">
                    {formatMoney(v.extra_hour_gel, currency, rates)}
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        {/* Single primary CTA + concise overtime rule beneath table */}
        <div className="mt-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="max-w-[65ch] space-y-1.5 text-xs leading-relaxed text-[var(--color-ink-muted-dark)]">
            {tariffExplainer.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p>{note}</p>
          </div>
          <a
            href="#book"
            className={`btn-primary inline-flex h-12 shrink-0 items-center justify-center px-7 text-[13px] font-semibold ${
              isKa ? "tracking-normal" : "uppercase tracking-[0.08em]"
            }`}
          >
            {reserveRideLabel}
          </a>
        </div>

        {/* Good to Know policy summary */}
        <dl className="mt-10 grid gap-6 rounded-[var(--radius-card)] border border-white/12 bg-[var(--color-ink-elevated)] p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
          {policyItems.map((item) => (
            <div key={item.title}>
              <dt className="text-xs font-semibold text-[var(--color-accent-light)]">
                {item.title}
              </dt>
              <dd className="mt-2 text-xs leading-relaxed text-[var(--color-ink-secondary-dark)]">
                {item.body}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
