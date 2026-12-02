"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatMoney } from "@/lib/currency";
import type { Dictionary, Locale } from "@/lib/i18n";
import { useSiteState } from "./SiteStateProvider";

export function DestinationsSection({
  locale,
  title,
  subtitle,
  ctaLabel,
  fromPrefix,
  items,
  lowestAirportGel,
  airportServiceLabel,
  tourServiceLabel,
}: {
  locale: Locale;
  title: string;
  subtitle: string;
  ctaLabel: string;
  fromPrefix: string;
  items: Dictionary["destinations"]["items"];
  lowestAirportGel: number;
  airportServiceLabel: string;
  tourServiceLabel: string;
}) {
  const { currency, rates, jumpToBooking } = useSiteState();
  const [activeIdx, setActiveIdx] = useState(0);
  const activeDest = items[activeIdx] || items[0];

  const routeLinkMap: Record<string, { slug: string; fromGel: number; label: Record<Locale, string> }> = {
    tbilisi: {
      slug: "tbilisi-airport-transfer",
      fromGel: lowestAirportGel,
      label: {
        en: "Route guide",
        ru: "Гид по маршруту",
        ka: "მარშრუტის გიდი",
      },
    },
    kazbegi: {
      slug: "kazbegi-gudauri-chauffeur",
      fromGel: 1350,
      label: {
        en: "Route guide",
        ru: "Гид по маршруту",
        ka: "მარშრუტის გიდი",
      },
    },
    kakheti: {
      slug: "kakheti-wine-tour-chauffeur",
      fromGel: 1350,
      label: {
        en: "Route guide",
        ru: "Гид по маршруту",
        ka: "მარშრუტის გიდი",
      },
    },
    borjomi: {
      slug: "borjomi-bakuriani-chauffeur",
      fromGel: 1350,
      label: {
        en: "Route guide",
        ru: "Гид по маршруту",
        ka: "მარშრუტის გიდი",
      },
    },
    batumi: {
      slug: "batumi-multi-day-tours",
      fromGel: 1500,
      label: {
        en: "Route guide",
        ru: "Гид по маршруту",
        ka: "მარშრუტის გიდი",
      },
    },
  };

  const formatStartFare = (gel: number) => {
    const money = formatMoney(gel, currency, rates);
    if (locale === "ka") return `${money}-${fromPrefix}`;
    return `${fromPrefix} ${money}`;
  };

  return (
    <section id="destinations" className="bg-[var(--color-ink)] py-16 text-[var(--color-ink-light)] sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2 className="font-display text-3xl font-medium text-[var(--color-ink-light)] sm:text-4xl">
            {title}
          </h2>
          <p className="max-w-[52ch] text-sm text-[var(--color-ink-muted-dark)]">{subtitle}</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="hidden lg:col-span-5 lg:block">
            {activeDest && (
              <div className="overflow-hidden border border-white/15 bg-[var(--color-ink-elevated)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    key={activeDest.id}
                    src={activeDest.image}
                    alt={
                      locale === "ru"
                        ? `${activeDest.name} — ${activeDest.tag}, трансфер с водителем по Грузии`
                        : locale === "ka"
                          ? `${activeDest.name} — ${activeDest.tag}, პერსონალური მძღოლის მარშრუტი საქართველოში`
                          : `${activeDest.name} — ${activeDest.tag} private chauffeur destination in Georgia`
                    }
                    fill
                    loading="eager"
                    sizes="42vw"
                    quality={80}
                    className="object-cover"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-4 border-t border-white/12 px-5 py-4">
                  <div>
                    <p className="font-display text-xl text-[var(--color-ink-light)]">{activeDest.name}</p>
                    <p className="text-xs text-[var(--color-ink-muted-dark)]">{activeDest.tag}</p>
                  </div>
                  <p className="font-mono-tabular text-sm font-medium text-[var(--color-accent-light)]">
                    {formatStartFare(routeLinkMap[activeDest.id]?.fromGel ?? 1350)}
                  </p>
                </div>
              </div>
            )}
          </div>

          <ul className="divide-y divide-white/12 border-y border-white/12 lg:col-span-7">
            {items.map((dest, idx) => {
              const meta = routeLinkMap[dest.id];
              const isSelected = idx === activeIdx;
              return (
                <li
                  key={dest.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`py-5 transition-colors duration-150 ${
                    isSelected
                      ? "border-l-2 border-l-[var(--color-accent-light)] bg-[var(--color-ink-elevated)]/70 pl-4 pr-3"
                      : "border-l-2 border-l-transparent pl-4 pr-3"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      aria-expanded={isSelected}
                      onClick={() => setActiveIdx(idx)}
                      className="inline-flex min-h-[44px] items-center text-left font-display text-xl font-medium text-[var(--color-ink-light)] hover:text-[var(--color-accent-light)] sm:text-2xl"
                    >
                      {dest.name}
                    </button>
                    <div className="font-mono-tabular flex items-baseline gap-3 text-xs sm:text-sm">
                      <span className="text-[var(--color-ink-muted-dark)]">{dest.duration}</span>
                      <span className="font-medium text-[var(--color-accent-light)]">
                        {formatStartFare(meta?.fromGel ?? 1350)}
                      </span>
                    </div>
                  </div>

                  {isSelected && (
                    <div className="mt-3 mb-3 overflow-hidden border border-white/15 bg-[var(--color-ink)] lg:hidden">
                      <div className="relative aspect-[16/9] w-full">
                        <Image
                          src={dest.image}
                          alt={
                            locale === "ru"
                              ? `${dest.name} — ${dest.tag}, трансфер с водителем по Грузии`
                              : locale === "ka"
                                ? `${dest.name} — ${dest.tag}, პერსონალური მძღოლის მარშრუტი საქართველოში`
                                : `${dest.name} — ${dest.tag} private chauffeur destination in Georgia`
                          }
                          fill
                          loading="eager"
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          quality={80}
                          className="object-cover"
                        />
                      </div>
                    </div>
                  )}

                  <p className="mt-1.5 max-w-[58ch] text-sm leading-relaxed text-[var(--color-ink-secondary-dark)]">
                    {dest.description}
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-5 text-xs">
                    <button
                      type="button"
                      onClick={() =>
                        jumpToBooking({
                          serviceType: dest.id === "tbilisi" ? airportServiceLabel : tourServiceLabel,
                          pickup: dest.routeFrom,
                          dropoff: dest.routeTo,
                        })
                      }
                      className="inline-flex min-h-[44px] items-center font-medium text-[var(--color-accent-light)] underline underline-offset-4 hover:text-[var(--color-ink-light)]"
                    >
                      {ctaLabel}
                    </button>
                    {meta && (
                      <Link
                        prefetch={false}
                        href={`/${locale}/routes/${meta.slug}`}
                        className="inline-flex min-h-[44px] items-center text-[var(--color-ink-muted-dark)] underline underline-offset-4 hover:text-[var(--color-ink-light)]"
                      >
                        {meta.label[locale]}
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
