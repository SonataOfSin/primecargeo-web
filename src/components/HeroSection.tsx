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
      ? "font-display text-[26px] leading-[1.2] font-medium text-[var(--color-ink-light)] sm:text-3xl md:text-[32px] lg:text-[44px]"
      : "font-display text-[30px] leading-[1.1] font-medium text-[var(--color-ink-light)] sm:text-4xl md:text-[34px] lg:text-[50px]";

  const promiseSuffix = ` · ${dict.hero.pillars.flight} · ${dict.hero.pillars.support}`;
  const heroActionLabel =
    locale === "ru"
      ? "Проверить время"
      : locale === "ka"
        ? "დროის შემოწმება"
        : "Check availability";

  return (
    <section id="top" className="bg-[var(--color-ink)]">
      <div className="mx-auto grid max-w-[1280px] md:grid-cols-12">
        {/* Copy + Above-the-fold booking entry */}
        <div className="order-2 flex flex-col justify-center px-4 py-4 sm:px-6 sm:py-8 md:order-1 md:col-span-6 md:py-10 md:pr-6 lg:px-8 lg:py-16 lg:pr-10">
          <p className="font-mono-tabular text-xs text-[var(--color-accent-light)] sm:text-sm">
            <AirportPromiseLine
              template={dict.airport.tbsStartingFrom}
              lowestAirportGel={lowestAirportGel}
              suffix={promiseSuffix}
            />
          </p>

          <h1 className={`mt-2 ${headlineClass}`}>{dict.hero.seoHeading}</h1>

          <p className="mt-2.5 max-w-[52ch] text-sm leading-[1.5] text-[var(--color-ink-secondary-dark)] sm:mt-4 sm:text-base">
            {dict.hero.lede}
          </p>

          <HeroQuickForm
            fromLabel={dict.booking.fields.from}
            toLabel={dict.booking.fields.to}
            defaultFrom={dict.booking.fields.fromDefault}
            defaultTo={dict.booking.fields.toDefault}
            reserveLabel={heroActionLabel}
            formAriaLabel={dict.booking.title}
            whatsappHref={whatsappHref}
          />

          <p className="mt-2.5 text-xs text-[var(--color-ink-muted-dark)]">
            {dict.fleet.indicativeNote}
          </p>
        </div>

        {/* Unobstructed real vehicle photography — ONLY priority image on the page */}
        <div className="relative order-1 aspect-[21/10] w-full overflow-hidden bg-[var(--color-ink-elevated)] md:order-2 md:col-span-6 md:aspect-auto md:min-h-[420px] lg:min-h-[540px]">
          <Image
            src="/images/hero-vclass.jpg"
            alt={dict.hero.imageAlt}
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 768px) 100vw, 50vw"
            quality={80}
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
