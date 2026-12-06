import Image from "next/image";
import type { Dictionary, Locale } from "@/lib/i18n";
import { HeroQuickForm } from "./HeroQuickForm";
import { AirportPromiseLine } from "./SiteStateProvider";

interface HeroSectionProps {
  locale: Locale;
  dict: Dictionary;
  lowestAirportGel: number;
  whatsappHref: string;
}

export function HeroSection({
  locale,
  dict,
  lowestAirportGel,
  whatsappHref,
}: HeroSectionProps) {
  const isKa = locale === "ka";
  const headlineClass = isKa
    ? "font-display font-light text-[28px] leading-[1.22] tracking-normal text-[var(--color-ink-light)] sm:text-[38px] lg:text-[48px]"
    : "font-display font-normal text-[40px] leading-[1.06] tracking-[-0.02em] text-[var(--color-ink-light)] sm:text-[52px] lg:text-[64px]";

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
      className="relative overflow-hidden bg-[var(--color-ink)] lg:flex lg:min-h-[min(820px,calc(100svh-78px))] lg:items-center"
    >
      {/* Single responsive LCP Mercedes photography — unobstructed on mobile, full-bleed with scrim on desktop */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-ink-elevated)] sm:aspect-[16/10] lg:pointer-events-none lg:absolute lg:inset-0 lg:aspect-auto">
        <Image
          src="/images/hero-vclass.jpg"
          alt={dict.hero.imageAlt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={82}
          className="object-cover object-[50%_62%] lg:object-[72%_62%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 lg:hidden"
          style={{
            background:
              "linear-gradient(to top, rgb(var(--color-ink-rgb)), transparent)",
          }}
        />
        <div
          aria-hidden="true"
          className="hidden lg:absolute lg:inset-0 lg:block"
          style={{
            background:
              "linear-gradient(90deg, rgb(var(--color-ink-rgb)) 6%, rgba(var(--color-ink-rgb), 0.92) 44%, rgba(var(--color-ink-rgb), 0.45) 68%, rgba(var(--color-ink-rgb), 0.22) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="hidden lg:absolute lg:inset-0 lg:block"
          style={{
            background:
              "linear-gradient(180deg, rgba(var(--color-ink-rgb), 0.25) 0%, rgba(var(--color-ink-rgb), 0) 25%, rgba(var(--color-ink-rgb), 0.85) 100%)",
          }}
        />
      </div>

      {/* Foreground editorial stack + quick booking entry */}
      <div className="relative z-10 mx-auto w-full max-w-[var(--container-max)] px-6 pt-3 pb-8 sm:px-10 sm:pt-5 sm:pb-12 lg:py-16">
        <div className="max-w-[660px]">
          <p
            className={`font-mono-tabular text-[11px] font-medium text-[var(--color-accent-light)] sm:text-xs ${
              isKa ? "tracking-normal" : "uppercase tracking-[0.14em]"
            }`}
          >
            <AirportPromiseLine
              template={dict.airport.tbsStartingFrom}
              lowestAirportGel={lowestAirportGel}
              suffix={promiseSuffix}
            />
          </p>

          <h1 className={`mt-3 sm:mt-4 ${headlineClass}`}>
            {dict.hero.seoHeading}
          </h1>

          <p className="mt-3 max-w-[50ch] text-[15px] leading-[1.6] font-light text-[var(--color-ink-secondary-dark)] sm:mt-4 sm:text-[17px]">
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
          />

          <p className="mt-3 text-xs text-[var(--color-ink-muted-dark)]">
            {dict.fleet.indicativeNote}
          </p>
        </div>
      </div>
    </section>
  );
}
