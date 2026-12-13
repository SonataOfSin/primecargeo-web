import Image from "next/image";
import { Clock, Plane } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { HeroQuickForm } from "./HeroQuickForm";
import { AirportPromiseLine, PriceText } from "./SiteStateProvider";

interface HeroSectionProps {
  locale: Locale;
  dict: Dictionary;
  lowestAirportGel: number;
  whatsappHref: string;
  airportWaitTitle: string;
}

function splitHeadlineAccent(heading: string, locale: Locale): { lead: string; accent: string } {
  const suffixes: Record<Locale, string> = {
    en: "in Tbilisi & Georgia",
    ru: "в Тбилиси и Грузии",
    ka: "თბილისსა და საქართველოში",
  };
  const target = suffixes[locale];
  if (heading.endsWith(target)) {
    return {
      lead: heading.slice(0, heading.length - target.length),
      accent: target,
    };
  }
  return { lead: heading, accent: "" };
}

export function HeroSection({
  locale,
  dict,
  lowestAirportGel,
  whatsappHref,
  airportWaitTitle,
}: HeroSectionProps) {
  const isKa = locale === "ka";
  const isRu = locale === "ru";

  const headlineClass = isKa
    ? "font-display font-semibold text-[32px] leading-[1.18] tracking-normal text-white sm:text-[42px] lg:text-[48px]"
    : isRu
      ? "font-display font-semibold text-[36px] leading-[1.06] tracking-[-0.04em] text-white sm:text-[46px] lg:text-[56px]"
      : "font-display font-semibold text-[40px] leading-[1.02] tracking-[-0.045em] text-white sm:text-[54px] lg:text-[66px]";

  const { lead, accent } = splitHeadlineAccent(dict.hero.seoHeading, locale);
  const promiseSuffix = ` · ${dict.hero.pillars.flight} · ${dict.hero.pillars.support}`;
  const heroActionLabel =
    locale === "ru"
      ? "Проверить время"
      : locale === "ka"
        ? "დროის შემოწმება"
        : "Check availability";

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="bg-[var(--color-night)] pt-[104px] pb-14 text-white sm:pt-[124px] sm:pb-16 lg:pt-[144px] lg:pb-20"
    >
      <div className="pcg-container grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-bold leading-snug text-white/90">
            <span
              className="inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-[var(--color-accent)]"
              aria-hidden="true"
            />
            <span className="font-mono-tabular">
              <AirportPromiseLine
                template={dict.airport.tbsStartingFrom}
                lowestAirportGel={lowestAirportGel}
                suffix={promiseSuffix}
              />
            </span>
          </p>

          <h1 id="hero-title" className={`mt-6 ${headlineClass}`}>
            {lead}
            {accent && (
              <em
                className={`font-serif-editorial text-[var(--color-accent)] ${
                  isKa ? "not-italic" : "italic"
                }`}
              >
                {accent}
              </em>
            )}
          </h1>

          <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.75] text-[var(--color-ink-secondary-dark)] sm:text-[16px]">
            {dict.hero.lede}
          </p>

          <HeroQuickForm
            locale={locale}
            fromLabel={dict.booking.fields.from}
            toLabel={dict.booking.fields.to}
            defaultFrom={dict.booking.fields.fromDefault}
            defaultTo={dict.booking.fields.toDefault}
            reserveLabel={heroActionLabel}
            formAriaLabel={dict.booking.title}
            whatsappHref={whatsappHref}
            heroNote={dict.fleet.indicativeNote}
          />
        </div>

        {/* Single LCP visual with static high-contrast solid badges (zero blur, zero float animation) */}
        <div className="relative">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[28px] border border-white/12 bg-[var(--color-ink-elevated)] lg:aspect-[1/1.04]">
            <Image
              src="/images/fleet/s-class/showcase-v2.jpg"
              alt={dict.hero.imageAlt}
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 46vw"
              quality={82}
              className="object-cover object-[28%_50%]"
            />
          </div>

          <div className="absolute top-4 left-4 flex items-center gap-3 rounded-[16px] border border-white/18 bg-[#0e150f]/95 px-4 py-3 lg:top-6 lg:-left-5">
            <Plane className="h-[18px] w-[18px] shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
            <div>
              <strong className="font-mono-tabular block text-[16px] leading-tight font-bold tracking-[-0.02em] text-white">
                {dict.pricing.fromPrefix}{" "}
                <PriceText gel={lowestAirportGel} />
              </strong>
              <small className="block text-[11px] font-semibold text-white/70">
                {dict.fleet.airportLabel}
              </small>
            </div>
          </div>

          <div className="absolute right-4 bottom-4 flex items-center gap-3 rounded-[16px] border border-white/18 bg-[#0e150f]/95 px-4 py-3 lg:-right-3 lg:bottom-8">
            <Clock className="h-[18px] w-[18px] shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
            <div>
              <strong className="font-mono-tabular block text-[16px] leading-tight font-bold tracking-[-0.02em] text-white">
                60′
              </strong>
              <small className="block text-[11px] font-semibold text-white/70">
                {airportWaitTitle}
              </small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
