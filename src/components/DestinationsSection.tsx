"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatMoney } from "@/lib/currency";
import type { Dictionary, Locale } from "@/lib/i18n";
import { useSiteState } from "./SiteStateProvider";

export function DestinationsSection({
  locale,
  eyebrow,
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
  eyebrow?: string;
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
  const [preloadRest, setPreloadRest] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const activeDest = items[activeIdx] || items[0];
  const isKa = locale === "ka";

  useEffect(() => {
    if (preloadRest) return;
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setPreloadRest(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPreloadRest(true);
          observer.disconnect();
        }
      },
      { rootMargin: "450px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [preloadRest]);

  const selectDestination = (idx: number) => {
    if (!preloadRest) setPreloadRest(true);
    setActiveIdx(idx);
  };

  const routeLinkMap: Record<
    string,
    { slug: string; fromGel?: number; label: Record<Locale, string> }
  > = {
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
      label: {
        en: "Route guide",
        ru: "Гид по маршруту",
        ka: "მარშრუტის გიდი",
      },
    },
  };

  const formatStartFare = (gel?: number) => {
    if (gel == null) {
      if (locale === "ru") return "По письменному расчёту";
      if (locale === "ka") return "წერილობითი ფასით";
      return "Quoted in writing";
    }
    const money = formatMoney(gel, currency, rates);
    if (locale === "ka") return `${money}-${fromPrefix}`;
    return `${fromPrefix} ${money}`;
  };

  const destAlts: Record<string, Record<Locale, string>> = {
    tbilisi: {
      en: "Panoramic view of Old Tbilisi and the Mtkvari River",
      ru: "Панорамный вид на Старый Тбилиси и реку Кура",
      ka: "ძველი თბილისისა და მტკვრის პანორამული ხედი",
    },
    kazbegi: {
      en: "Greater Caucasus mountains near Stepantsminda and Mount Kazbek",
      ru: "Горы Большого Кавказа у Степанцминды и горы Казбек",
      ka: "დიდი კავკასიონის მთები სტეფანწმინდასთან და მყინვარწვერთან",
    },
    kakheti: {
      en: "Alazani Valley vineyards and mountains in Kakheti",
      ru: "Виноградники Алазанской долины и горы в Кахетии",
      ka: "ალაზნის ველის ვენახები და მთები კახეთში",
    },
    borjomi: {
      en: "Pine-covered mountain slopes in the Borjomi valley",
      ru: "Хвойные горные склоны в долине Боржоми",
      ka: "წიწვოვანი მთის ფერდობები ბორჯომის ხეობაში",
    },
    batumi: {
      en: "Batumi Black Sea coastline and waterfront promenade",
      ru: "Побережье Чёрного моря и набережная Батуми",
      ka: "ბათუმის შავი ზღვის სანაპირო და ბულვარი",
    },
  };

  const getDestAlt = (dest: Dictionary["destinations"]["items"][number]) =>
    destAlts[dest.id]?.[locale] ?? dest.name;

  return (
    <section
      ref={sectionRef}
      id="destinations"
      className="bg-[var(--color-ink)] text-[var(--color-ink-light)]"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-6 sm:px-10">
        <div className="gold-rule" aria-hidden="true" />
      </div>

      <div className="mx-auto max-w-[var(--container-max)] px-6 py-20 sm:px-10 sm:py-[var(--section-py)]">
        <div className="mb-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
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
          </div>
          <p className="max-w-[52ch] text-[15px] leading-[1.6] font-light text-[var(--color-ink-muted-dark)]">
            {subtitle}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Preloaded zero-flash / zero-CLS photo stage (visible on both mobile & desktop) */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            {activeDest && (
              <div
                data-dest-stage="true"
                className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-card)] border border-white/12 bg-[var(--color-ink-elevated)] lg:aspect-[4/3]"
              >
                {items.map((dest, idx) => {
                  const isCurrent = idx === activeIdx;
                  const shouldMount = idx === 0 || preloadRest || isCurrent;
                  if (!shouldMount) return null;
                  return (
                    <Image
                      key={dest.id}
                      src={dest.image}
                      alt={getDestAlt(dest)}
                      aria-hidden={!isCurrent}
                      fill
                      loading={idx === 0 ? "lazy" : "eager"}
                      sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) calc(100vw - 80px), 576px"
                      quality={80}
                      className={`object-cover object-center transition-opacity duration-200 ease-out motion-reduce:transition-none ${
                        isCurrent
                          ? "opacity-100"
                          : "pointer-events-none opacity-0"
                      }`}
                    />
                  );
                })}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(var(--color-ink-rgb), 0) 48%, rgba(var(--color-ink-rgb), 0.86) 100%)",
                  }}
                />

                <div
                  aria-live="polite"
                  className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-end justify-between gap-4 rounded-[12px] border border-white/15 bg-[rgba(var(--color-ink-rgb),0.85)] px-4 py-3 backdrop-blur-md"
                >
                  <div className="min-w-0">
                    <p
                      data-dest-badge-name="true"
                      className="truncate text-base font-medium text-[var(--color-ink-light)]"
                    >
                      {activeDest.name}
                    </p>
                    <p className="truncate text-xs text-[var(--color-ink-muted-dark)]">
                      {activeDest.tag}
                    </p>
                  </div>
                  <p className="font-mono-tabular shrink-0 text-sm font-medium text-[var(--color-accent-light)]">
                    {formatStartFare(routeLinkMap[activeDest.id]?.fromGel)}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Interactive route selector list: tap, hover, and keyboard focus */}
          <ul className="divide-y divide-white/12 border-y border-white/12 lg:col-span-6">
            {items.map((dest, idx) => {
              const meta = routeLinkMap[dest.id];
              const isSelected = idx === activeIdx;
              return (
                <li
                  key={dest.id}
                  onMouseEnter={() => selectDestination(idx)}
                  className={`border-l-2 py-5 pr-4 pl-4 transition-colors duration-150 motion-reduce:transition-none ${
                    isSelected
                      ? "border-l-[var(--color-accent)] bg-[var(--color-ink-elevated)]/80"
                      : "border-l-transparent hover:bg-[var(--color-ink-elevated)]/40"
                  }`}
                >
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => selectDestination(idx)}
                    onFocus={() => selectDestination(idx)}
                    onMouseEnter={() => selectDestination(idx)}
                    className="flex min-h-[44px] w-full flex-wrap items-center justify-between gap-3 text-left"
                  >
                    <span className="inline-flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 shrink-0 rounded-full transition-colors duration-150 motion-reduce:transition-none ${
                          isSelected
                            ? "bg-[var(--color-accent)]"
                            : "bg-white/25"
                        }`}
                      />
                      <span
                        className={`text-[18px] font-medium transition-colors duration-150 motion-reduce:transition-none sm:text-[20px] ${
                          isSelected
                            ? "text-[var(--color-accent-light)]"
                            : "text-[var(--color-ink-light)]"
                        }`}
                      >
                        {dest.name}
                      </span>
                    </span>

                    <span className="font-mono-tabular flex items-baseline gap-3 text-xs sm:text-sm">
                      <span className="text-[var(--color-ink-muted-dark)]">
                        {dest.duration}
                      </span>
                      <span className="font-medium text-[var(--color-accent-light)]">
                        {formatStartFare(meta?.fromGel)}
                      </span>
                    </span>
                  </button>

                  <p className="mt-1.5 max-w-[58ch] pl-5 text-sm leading-[1.6] font-light text-[var(--color-ink-secondary-dark)]">
                    {dest.description}
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-5 pl-5 text-xs">
                    <button
                      type="button"
                      onClick={() =>
                        jumpToBooking({
                          serviceType:
                            dest.id === "tbilisi"
                              ? airportServiceLabel
                              : tourServiceLabel,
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
