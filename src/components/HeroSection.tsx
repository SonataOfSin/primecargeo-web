import Image from "next/image";
import { Clock, IdCard, MessageCircle, Plane, ShieldCheck } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";

interface HeroSectionProps {
  locale: Locale;
  dict: Dictionary;
  startingAirportPrice?: string;
  whatsappHref?: string;
}

export function HeroSection({
  locale,
  dict,
  startingAirportPrice,
  whatsappHref,
}: HeroSectionProps) {
  const pillars = [
    { icon: Plane, label: dict.hero.pillars.flight },
    { icon: IdCard, label: dict.hero.pillars.meet },
    { icon: ShieldCheck, label: dict.hero.pillars.price },
    { icon: Clock, label: dict.hero.pillars.support },
  ];

  const headlineClass =
    locale === "ka"
      ? "mt-3 font-display text-3xl leading-[1.12] font-normal text-[var(--color-ink-light)] sm:text-5xl lg:text-[54px]"
      : "mt-3 font-display text-[36px] leading-[1.06] font-normal text-[var(--color-ink-light)] sm:text-[52px] lg:text-[62px]";

  const startingFareLabel = startingAirportPrice
    ? dict.airport.tbsStartingFrom.replace("{price}", startingAirportPrice)
    : null;

  return (
    <section
      id="top"
      className="relative flex min-h-[680px] items-end overflow-hidden bg-[var(--color-onyx)] pt-28 pb-10 sm:h-[100svh] sm:max-h-[960px] sm:pb-12"
    >
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/hero-vclass.jpg"
          alt={dict.hero.imageAlt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={82}
          className="hero-zoom object-cover object-[66%_center] opacity-90 sm:object-[62%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-onyx)] via-[var(--color-onyx)]/75 via-45% to-[var(--color-onyx)]/15" />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-onyx)]/70 via-transparent to-[var(--color-onyx)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 sm:px-8">
        <div className="hero-enter">
          <div className="max-w-3xl">
            <p className="font-display text-lg tracking-wide text-[var(--color-gold)] italic sm:text-2xl">
              {dict.hero.titleLine1} {dict.hero.titleQuietly} {dict.hero.titleLine2} {dict.hero.titleBeautifully}
            </p>
            <h1 className={headlineClass}>{dict.hero.seoHeading}</h1>

            <p className="mt-6 max-w-[52ch] text-base leading-[1.6] font-light text-[var(--color-ink-secondary-dark)] sm:text-[17px]">
              {dict.hero.lede}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#book"
                className="btn-gold inline-flex h-12 items-center justify-center px-7 text-sm font-medium"
              >
                {dict.nav.reserveRide}
              </a>

              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2.5 border border-white/25 bg-[var(--color-onyx)]/60 px-6 text-sm font-normal text-[var(--color-ink-light)] backdrop-blur-sm transition-colors duration-200 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
                >
                  <MessageCircle className="h-4 w-4 text-[var(--color-gold)]" aria-hidden="true" />
                  <span translate="no">WhatsApp</span>
                </a>
              )}

              {startingFareLabel && (
                <a
                  href="#pricing"
                  className="font-mono-tabular hidden border-l border-white/20 pl-5 text-xs text-[var(--color-ink-secondary-dark)] transition-colors duration-200 hover:text-[var(--color-gold)] sm:inline-block"
                >
                  {startingFareLabel}
                </a>
              )}
            </div>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/15 pt-6 sm:mt-16 lg:grid-cols-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <li key={pillar.label} className="flex items-center gap-3">
                  <Icon
                    className="h-4 w-4 shrink-0 text-[var(--color-gold)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="text-[13px] font-normal text-[var(--color-ink-secondary-dark)]">
                    {pillar.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
