import type { Dictionary } from "@/lib/i18n";
import { AirportPricingSummary, JumpBookingButton } from "./SiteStateProvider";

export function AirportSection({
  airport,
  airportServiceLabel,
  defaultFrom,
  defaultTo,
  lowestAirportGel,
  highestAirportGel,
}: {
  airport: Dictionary["airport"];
  airportServiceLabel: string;
  defaultFrom: string;
  defaultTo: string;
  lowestAirportGel: number;
  highestAirportGel: number;
}) {
  return (
    <section
      id="airport"
      className="border-t border-[var(--color-ink-dark)]/12 bg-[var(--color-paper)] py-16 text-[var(--color-ink-dark)] sm:py-24"
    >
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <h2 className="font-display text-3xl leading-[1.15] font-medium text-[var(--color-ink-dark)] sm:text-4xl">
            {airport.title}
          </h2>

          <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-[var(--color-ink-muted-light)]">
            {airport.lede}
          </p>

          <ul className="mt-6 space-y-2.5 border-t border-[var(--color-ink-dark)]/15 pt-5">
            {airport.features.map((feat) => (
              <li key={feat} className="flex items-baseline gap-3 text-sm text-[var(--color-ink-dark)]">
                <span className="text-[var(--color-accent-on-light)]" aria-hidden="true">—</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <JumpBookingButton
              label={airport.cta}
              prefill={{
                serviceType: airportServiceLabel,
                pickup: defaultFrom,
                dropoff: defaultTo,
              }}
              className="btn-primary inline-flex h-12 items-center px-6 text-sm font-medium"
            />
            <a
              href="#pricing"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--color-accent-on-light)] underline underline-offset-4 hover:opacity-80"
            >
              {airport.seeTariffsCta}
            </a>
          </div>
        </div>

        <div className="border-t border-[var(--color-ink-dark)]/15 pt-6 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          <p className="text-xs font-medium text-[var(--color-accent-on-light)]">
            {airport.rateCardTitle}
          </p>
          <p className="mt-1.5 text-sm text-[var(--color-ink-muted-light)]">
            {airport.rateCardSubtitle}
          </p>

          <ul className="mt-5 divide-y divide-[var(--color-ink-dark)]/12 border-t border-[var(--color-ink-dark)]/12">
            {airport.airportsList.map((ap) => (
              <li key={ap.code} className="py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono-tabular text-xs font-medium text-[var(--color-accent-on-light)]">
                      {ap.code}
                    </span>
                    <span className="font-display text-lg font-medium text-[var(--color-ink-dark)]">
                      {ap.name}
                    </span>
                  </div>
                  <span className="font-mono-tabular text-xs text-[var(--color-ink-muted-light)]">
                    {ap.transferTime}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-ink-muted-light)]">
                  <AirportPricingSummary
                    template={ap.pricingSummary}
                    minGel={lowestAirportGel}
                    maxGel={highestAirportGel}
                  />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
