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
  const headlineClass =
    locale === "ka"
      ? "font-display text-[28px] leading-[1.2] font-medium text-[var(--color-ink-light)] sm:text-4xl lg:text-[44px]"
      : "font-display text-[32px] leading-[1.1] font-medium text-[var(--color-ink-light)] sm:text-[42px] lg:text-[50px]";

  const promiseSuffix = ` · ${dict.hero.pillars.flight} · ${dict.hero.pillars.support}`;

  return (
    <section id="top" className="bg-[var(--color-ink)]">
      <div className="mx-auto grid max-w-[1280px] lg:grid-cols-12">
        {/* Copy + Above-the-fold booking entry */}
        <div className="order-2 flex flex-col justify-center px-4 py-5 sm:px-8 sm:py-10 lg:order-1 lg:col-span-6 lg:py-16 lg:pr-10">
          <p className="font-mono-tabular text-xs text-[var(--color-accent-light)] sm:text-sm">
            <AirportPromiseLine
              template={dict.airport.tbsStartingFrom}
              lowestAirportGel={lowestAirportGel}
              suffix={promiseSuffix}
            />
          </p>

          <h1 className={`mt-2 ${headlineClass}`}>{dict.hero.seoHeading}</h1>

          <p className="mt-3 max-w-[52ch] text-sm leading-[1.55] text-[var(--color-ink-secondary-dark)] sm:mt-4 sm:text-base">
            {dict.hero.lede}
          </p>

          <HeroQuickForm
            fromLabel={dict.booking.fields.from}
            toLabel={dict.booking.fields.to}
            defaultFrom={dict.booking.fields.fromDefault}
            defaultTo={dict.booking.fields.toDefault}
            reserveLabel={dict.nav.reserveRide}
            formAriaLabel={dict.booking.title}
            whatsappHref={whatsappHref}
          />

          <p className="mt-3 text-xs text-[var(--color-ink-muted-dark)]">
            {dict.fleet.indicativeNote}
          </p>
        </div>

        {/* Unobstructed real vehicle photography — ONLY priority image on the page */}
        <div className="relative order-1 aspect-[21/10] w-full overflow-hidden bg-[var(--color-ink-elevated)] sm:aspect-[16/9] lg:order-2 lg:col-span-6 lg:aspect-auto lg:min-h-[540px]">
          <Image
            src="/images/hero-vclass.jpg"
            alt={dict.hero.imageAlt}
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 50vw"
            quality={80}
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
