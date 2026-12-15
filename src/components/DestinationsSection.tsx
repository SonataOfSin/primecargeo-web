"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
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
      label: { en: "Route guide", ru: "Гид по маршруту", ka: "მარშრუტის გიდი" },
    },
    kazbegi: {
      slug: "kazbegi-gudauri-chauffeur",
      fromGel: 1350,
      label: { en: "Route guide", ru: "Гид по маршруту", ka: "მარშრუტის გიდი" },
    },
    kakheti: {
      slug: "kakheti-wine-tour-chauffeur",
      fromGel: 1350,
      label: { en: "Route guide", ru: "Гид по маршруту", ka: "მარშრუტის გიდი" },
    },
    borjomi: {
      slug: "borjomi-bakuriani-chauffeur",
      fromGel: 1350,
      label: { en: "Route guide", ru: "Гид по маршруту", ka: "მარშრუტის გიდი" },
    },
    batumi: {
      slug: "batumi-multi-day-tours",
      label: { en: "Route guide", ru: "Гид по маршруту", ka: "მარშრუტის გიდი" },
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
          <p data-reveal="" className="text-[16px] leading-[1.8] text-[var(--color-ink-muted-light)]">
            {subtitle}
          </p>
        </div>

        <div
          data-reveal=""
          className="grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10"
        >
          {/* Sticky photo stage */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            {activeDest && (
              <div
                data-dest-stage="true"
                className="relative min-h-[300px] overflow-hidden rounded-[26px] bg-[#cdd3c5] sm:min-h-[380px] lg:min-h-[520px]"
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
                      sizes="(max-width: 1024px) 100vw, 560px"
                      quality={80}
                      className={`object-cover object-center transition-opacity duration-300 ease-out ${
                        isCurrent ? "opacity-100" : "pointer-events-none opacity-0"
                      }`}
                    />
                  );
                })}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(7, 13, 9, 0) 44%, rgba(7, 13, 9, 0.82) 100%)",
                  }}
                />

                <div
                  aria-live="polite"
                  className="pointer-events-none absolute inset-x-5 bottom-5 z-10 flex flex-col items-start justify-between gap-3 text-white sm:inset-x-7 sm:bottom-6 sm:flex-row sm:items-end"
                >
                  <div>
                    <small className="block text-[11px] font-extrabold uppercase tracking-[0.12em] text-[var(--color-accent)]">
                      {activeDest.tag}
                    </small>
                    <strong
                      data-dest-badge-name="true"
                      className="font-display block text-[26px] leading-[1.1] font-semibold tracking-[-0.04em] sm:text-[34px]"
                    >
                      {activeDest.name}
                    </strong>
                  </div>
                  <span className="font-mono-tabular shrink-0 rounded-full border border-white/25 bg-[#0e150f]/92 px-3.5 py-2 text-[13px] font-extrabold whitespace-nowrap text-white">
                    {formatStartFare(routeLinkMap[activeDest.id]?.fromGel)}
                  </span>
                </div>
              </div>
            )}
          </div>

          <ul className="border-t border-[var(--color-line)]">
            {items.map((dest, idx) => {
              const meta = routeLinkMap[dest.id];
              const isOpen = activeIdx === idx;
              return (
                <li key={dest.id} className="border-b border-[var(--color-line)]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => selectDestination(idx)}
                    className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-5 text-left transition-colors duration-150"
                  >
                    <span className="font-mono-tabular text-[11px] font-extrabold tracking-[0.1em] text-[#7c896c]">
                      0{idx + 1}
                    </span>
                    <span className="min-w-0">
                      <strong
                        className={`block text-[18px] leading-snug font-bold tracking-[-0.03em] transition-colors duration-150 sm:text-[20px] ${
                          isOpen
                            ? "text-[var(--color-accent-on-light)]"
                            : "text-[var(--color-ink-dark)] hover:text-[var(--color-accent-on-light)]"
                        }`}
                      >
                        {dest.name}
                      </strong>
                      <small className="block text-xs text-[var(--color-ink-muted-light)]">
                        {dest.duration}
                      </small>
                    </span>
                    <span className="font-mono-tabular text-xs font-extrabold whitespace-nowrap text-[var(--color-ink-dark)] sm:text-sm">
                      {formatStartFare(meta?.fromGel)}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pcg-fade-up pb-6 pl-0 sm:pl-9">
                      <p className="mb-4 max-w-[48ch] text-sm leading-[1.75] text-[var(--color-ink-muted-light)]">
                        {dest.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                        <button
                          type="button"
                          onClick={() =>
                            jumpToBooking({
                              serviceType:
                                dest.id === "tbilisi" ? airportServiceLabel : tourServiceLabel,
                              pickup: dest.routeFrom,
                              dropoff: dest.routeTo,
                            })
                          }
                          className="btn-dark min-h-[40px] px-4 text-xs"
                        >
                          <span>{ctaLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        {meta && (
                          <Link
                            prefetch={false}
                            href={`/${locale}/routes/${meta.slug}`}
                            className="pcg-link-arrow text-[var(--color-ink-dark)]"
                          >
                            <span>{meta.label[locale]}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div
          data-reveal=""
          className="mt-12 border-t border-[var(--color-line)] pt-8"
        >
          <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#5e6e54]">
            {locale === "ru"
              ? "Прямые трансферы из аэропортов и в отели"
              : locale === "ka"
                ? "პირდაპირი ტრანსფერები აეროპორტებიდან და სასტუმროებში"
                : "Direct Airport & Resort Hotel Transfers"}
          </p>
          <ul className="mt-4 grid divide-y divide-[var(--color-line)] border-y border-[var(--color-line)] sm:grid-cols-2 sm:divide-y-0">
            {[
              {
                slug: "tbs-airport-to-gudauri-transfer",
                title: {
                  en: "Tbilisi Airport (TBS) → Gudauri Ski Resort",
                  ru: "Аэропорт Тбилиси (TBS) → Гудаури",
                  ka: "თბილისის აეროპორტი (TBS) → გუდაური",
                },
                meta: {
                  en: "135 km · V-Class ski luggage bay",
                  ru: "135 км · V-Class для лыж и сноубордов",
                  ka: "135 კმ · V-Class თხილამურების საბარგულით",
                },
              },
              {
                slug: "kutaisi-airport-to-tbilisi-transfer",
                title: {
                  en: "Kutaisi Airport (KUT) → Tbilisi",
                  ru: "Аэропорт Кутаиси (KUT) → Тбилиси",
                  ka: "ქუთაისის აეროპორტი (KUT) → თბილისი",
                },
                meta: {
                  en: "250 km via E60 · 60-min free airport wait",
                  ru: "250 км по E60 · 60 мин ожидания рейса",
                  ka: "250 კმ E60-ით · 60 წთ უფასო ლოდინი",
                },
              },
              {
                slug: "rooms-hotel-kazbegi-transfer",
                title: {
                  en: "Tbilisi / TBS → Rooms Hotel Kazbegi",
                  ru: "Тбилиси / TBS → Rooms Hotel Kazbegi",
                  ka: "თბილისი / TBS → Rooms Hotel Kazbegi",
                },
                meta: {
                  en: "155 km · Stepantsminda door-to-door",
                  ru: "155 км · Степанцминда до ресепшена",
                  ka: "155 კმ · სტეფანწმინდა, სასტუმროს მიმღებამდე",
                },
              },
              {
                slug: "tsinandali-estate-kakheti-transfer",
                title: {
                  en: "Tbilisi / TBS → Tsinandali Estate",
                  ru: "Тбилиси / TBS → Tsinandali Estate",
                  ka: "თბილისი / TBS → Tsinandali Estate (წინანდალი)",
                },
                meta: {
                  en: "95 km via Gombori · Kakheti wine country",
                  ru: "95 км через Гомбори · винный регион Кахетия",
                  ka: "95 კმ გომბორით · კახეთის ღვინის რეგიონი",
                },
              },
              {
                slug: "lopota-lake-resort-transfer",
                title: {
                  en: "Tbilisi / TBS → Lopota Lake Resort & Spa",
                  ru: "Тбилиси / TBS → Lopota Lake Resort & Spa",
                  ka: "თბილისი / TBS → Lopota Lake Resort & Spa",
                },
                meta: {
                  en: "115 km · Napareuli gated resort drop-off",
                  ru: "115 км · Напареули, заезд до ресепшена",
                  ka: "115 კმ · ნაპარეული, კურორტის მიმღებამდე",
                },
              },
            ].map((item, idx) => (
              <li
                key={item.slug}
                className={`${idx >= 2 ? "sm:border-t sm:border-[var(--color-line)]" : ""} ${
                  idx % 2 === 0 ? "sm:border-r sm:border-[var(--color-line)] sm:pr-6" : "sm:pl-6"
                }`}
              >
                <Link
                  prefetch={false}
                  href={`/${locale}/routes/${item.slug}`}
                  className="group flex min-h-[56px] items-center justify-between gap-4 py-4 text-left transition-colors duration-150"
                >
                  <span className="min-w-0">
                    <strong className="block text-sm font-bold text-[var(--color-ink-dark)] transition-colors duration-150 group-hover:text-[var(--color-accent-on-light)] sm:text-[15px]">
                      {item.title[locale]}
                    </strong>
                    <small className="block text-xs text-[var(--color-ink-muted-light)]">
                      {item.meta[locale]}
                    </small>
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#5e6e54] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--color-accent-on-light)]"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
