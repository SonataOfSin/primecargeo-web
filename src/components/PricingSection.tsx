"use client";

import { formatMoney, type CurrencyCode } from "@/lib/currency";
import type { Dictionary } from "@/lib/i18n";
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

  return (
    <section
      id="pricing"
      className="border-t border-[#11100E]/12 bg-[var(--color-paper)] py-16 text-[var(--color-ink-dark)] sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-3xl font-medium text-[var(--color-ink-dark)] sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[var(--color-ink-muted-light)] sm:text-[15px]">
              {lede}
            </p>
          </div>

          <div className="flex flex-col items-start gap-1.5 lg:items-end">
            <div
              translate="no"
              className="flex border border-[#11100E]/20 bg-white"
              role="group"
              aria-label={currencyLabel}
            >
              {(["GEL", "USD", "EUR"] as CurrencyCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={currency === code}
                  onClick={() => setCurrency(code)}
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
              {rates.isLive ? `${liveRatePrefix} (${rates.updatedAt})` : fallbackRateNote}
            </span>
          </div>
        </div>

        {/* Desktop tariff table (no repeated Book Now buttons) */}
        <div className="hidden border border-[#11100E]/15 bg-white md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#11100E]/15 bg-[var(--color-paper-muted)] text-xs font-medium text-[var(--color-ink-muted-light)]">
                <th scope="col" className="px-5 py-3.5 font-medium">{columns.vehicle}</th>
                <th scope="col" className="px-3 py-3.5 font-medium">{columns.guests}</th>
                <th scope="col" className="px-3 py-3.5 font-medium">{columns.luggage}</th>
                <th scope="col" className="px-4 py-3.5 font-medium">{columns.airport}</th>
                <th scope="col" className="px-4 py-3.5 font-medium">{columns.hourly}</th>
                <th scope="col" className="px-4 py-3.5 font-medium">{columns.fullDay}</th>
                <th scope="col" className="px-4 py-3.5 font-medium">{columns.extraHour}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#11100E]/10">
              {vehicles.map((v) => (
                <tr key={v.id} className="transition-colors duration-150 hover:bg-[var(--color-paper)]/60">
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => jumpToBooking({ vehicleId: v.id })}
                      className="text-left hover:text-[var(--color-accent)]"
                    >
                      <span className="block font-display text-lg font-medium text-[var(--color-ink-dark)]">
                        {v.year} {v.name}
                      </span>
                      <span className="mt-0.5 block text-xs text-[var(--color-ink-muted-light)]">
                        {v.category}
                      </span>
                    </button>
                  </td>
                  <td className="font-mono-tabular px-3 py-4 text-[var(--color-ink-muted-light)]">{v.passengers}</td>
                  <td className="font-mono-tabular px-3 py-4 text-[var(--color-ink-muted-light)]">{v.luggage}</td>
                  <td className="font-mono-tabular px-4 py-4 font-medium text-[var(--color-accent)]">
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

        {/* Mobile 390px stacked tariff rows */}
        <div className="divide-y divide-[#11100E]/15 border border-[#11100E]/15 bg-white md:hidden">
          {vehicles.map((v) => (
            <div key={v.id} className="p-4">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <p className="font-display text-lg font-medium text-[var(--color-ink-dark)]">
                    {v.year} {v.name}
                  </p>
                  <p className="font-mono-tabular text-xs text-[var(--color-ink-muted-light)]">
                    {v.passengers} {paxLabel} · {v.luggage} {bagsLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => jumpToBooking({ vehicleId: v.id })}
                  className="inline-flex min-h-[44px] shrink-0 items-center text-xs font-medium text-[var(--color-accent)] underline underline-offset-4"
                >
                  {requestVehicleLabel}
                </button>
              </div>
              <dl className="font-mono-tabular mt-3 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#11100E]/10 pt-3 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--color-ink-muted-light)]">{columns.airport}</dt>
                  <dd className="font-medium text-[var(--color-accent)]">{formatMoney(v.airport_gel, currency, rates)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--color-ink-muted-light)]">{columns.hourly}</dt>
                  <dd className="text-[var(--color-ink-dark)]">{formatMoney(v.hourly_gel, currency, rates)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--color-ink-muted-light)]">{columns.fullDay}</dt>
                  <dd className="font-medium text-[var(--color-ink-dark)]">{formatMoney(v.day_gel, currency, rates)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--color-ink-muted-light)]">{columns.extraHour}</dt>
                  <dd className="text-[var(--color-ink-muted-light)]">{formatMoney(v.extra_hour_gel, currency, rates)}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        {/* Single primary CTA + concise overtime rule beneath table */}
        <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="max-w-[65ch] space-y-1 text-xs leading-relaxed text-[var(--color-ink-muted-light)]">
            {tariffExplainer.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p>{note}</p>
          </div>
          <a
            href="#book"
            className="btn-primary inline-flex h-12 shrink-0 items-center justify-center px-7 text-sm font-medium"
          >
            {reserveRideLabel}
          </a>
        </div>

        <dl className="mt-10 grid gap-6 border-t border-[#11100E]/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {policyItems.map((item) => (
            <div key={item.title}>
              <dt className="text-xs font-medium text-[var(--color-accent)]">{item.title}</dt>
              <dd className="mt-1.5 text-xs leading-relaxed text-[var(--color-ink-muted-light)]">{item.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
