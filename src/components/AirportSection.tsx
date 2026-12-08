import Image from "next/image";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { AirportPricingSummary, JumpBookingButton } from "./SiteStateProvider";

export function AirportSection({
  locale = "en",
  eyebrowLabel,
  heroAlt,
  airport,
  airportServiceLabel,
  defaultFrom,
  defaultTo,
  lowestAirportGel,
  highestAirportGel,
}: {
  locale?: Locale;
  eyebrowLabel: string;
  heroAlt: string;
  airport: Dictionary["airport"];
  airportServiceLabel: string;
  defaultFrom: string;
  defaultTo: string;
  lowestAirportGel: number;
  highestAirportGel: number;
}) {
  const isKa = locale === "ka";

  return (
    <section
      id="airport"
      className="pcg-section bg-[var(--color-cream)] text-[var(--color-ink-dark)]"
    >
      <div className="pcg-container grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div data-reveal="">
          <p className="pcg-eyebrow">{eyebrowLabel}</p>
          <h2
            className={`font-display mt-4 font-semibold text-[var(--color-ink-dark)] ${
              isKa
                ? "text-[30px] leading-[1.2] tracking-normal sm:text-[38px]"
                : "text-[32px] leading-[1.08] tracking-[-0.045em] sm:text-[46px]"
            }`}
          >
            {airport.title}
          </h2>

          <p className="mt-5 max-w-[54ch] text-[16px] leading-[1.8] text-[var(--color-ink-muted-light)]">
            {airport.lede}
          </p>

          <ul className="my-7 grid gap-3">
            {airport.features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2.5 text-sm font-semibold leading-[1.5] text-[var(--color-ink-dark)]"
              >
                <CheckCircle2
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--color-accent-on-light)]"
                  aria-hidden="true"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <JumpBookingButton
              label={airport.cta}
              prefill={{
                serviceType: airportServiceLabel,
                pickup: defaultFrom,
                dropoff: defaultTo,
              }}
              className="btn-dark min-h-[48px] px-6 text-[13px]"
            />
            <a href="#pricing" className="pcg-link-arrow text-[var(--color-ink-dark)]">
              <span>{airport.seeTariffsCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          data-reveal=""
          className="overflow-hidden rounded-[26px] bg-[var(--color-ink-elevated)] text-white"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--color-ink)]">
            <Image
              src="/images/hero-vclass.jpg"
              alt={heroAlt}
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 580px"
              quality={80}
              className="object-cover object-[50%_62%]"
            />
          </div>

          <div className="p-6 sm:p-8">
            <h3 className="font-display text-[22px] font-semibold tracking-[-0.03em] text-white">
              {airport.rateCardTitle}
            </h3>
            <p className="mt-1.5 text-[13px] text-[var(--color-ink-muted-dark)]">
              {airport.rateCardSubtitle}
            </p>

            <ul className="mt-5 divide-y divide-[var(--color-line-dark)]">
              {airport.airportsList.map((ap) => (
                <li key={ap.code} className="flex gap-4 py-4 last:pb-0">
                  <span className="font-mono-tabular grid h-10 w-[52px] shrink-0 place-items-center rounded-[10px] bg-[rgba(216,239,123,0.12)] text-xs font-extrabold tracking-[0.08em] text-[var(--color-accent)]">
                    {ap.code}
                  </span>
                  <div className="min-w-0">
                    <strong className="block text-[15px] font-bold tracking-[-0.02em] text-white">
                      {ap.name}
                    </strong>
                    <small className="font-mono-tabular block text-xs text-[#a9b5a1]">
                      {ap.transferTime}
                    </small>
                    <p className="mt-1.5 text-[13px] leading-[1.6] text-[#cdd6c6]">
                      <AirportPricingSummary
                        template={ap.pricingSummary}
                        minGel={lowestAirportGel}
                        maxGel={highestAirportGel}
                      />
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
