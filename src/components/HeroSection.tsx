"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";

interface HeroSectionProps {
  locale: Locale;
  dict: Dictionary;
  startingAirportPrice?: string;
  whatsappHref?: string;
  onQuickStart?: (pickup: string, dropoff: string) => void;
}

export function HeroSection({
  locale,
  dict,
  startingAirportPrice,
  whatsappHref,
  onQuickStart,
}: HeroSectionProps) {
  const [pickup, setPickup] = useState(dict.booking.fields.fromDefault);
  const [dropoff, setDropoff] = useState(dict.booking.fields.toDefault);

  const headlineClass =
    locale === "ka"
      ? "font-display text-[28px] leading-[1.2] font-medium text-[var(--color-ink-light)] sm:text-4xl lg:text-[44px]"
      : "font-display text-[32px] leading-[1.1] font-medium text-[var(--color-ink-light)] sm:text-[42px] lg:text-[50px]";

  const promiseLine = startingAirportPrice
    ? `${dict.airport.tbsStartingFrom.replace("{price}", startingAirportPrice)} · ${dict.hero.pillars.flight} · ${dict.hero.pillars.support}`
    : `${dict.hero.titleLine1} ${dict.hero.titleQuietly} ${dict.hero.titleLine2}`;

  function handleQuickSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (onQuickStart) {
      onQuickStart(pickup.trim() || dict.booking.fields.fromDefault, dropoff.trim() || dict.booking.fields.toDefault);
    } else {
      const el = document.getElementById("book");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <section id="top" className="bg-[var(--color-ink)]">
      <div className="mx-auto grid max-w-[1280px] lg:grid-cols-12">
        {/* Copy + Above-the-fold booking entry */}
        <div className="order-2 flex flex-col justify-center px-4 py-5 sm:px-8 sm:py-10 lg:order-1 lg:col-span-6 lg:py-16 lg:pr-10">
          <p className="font-mono-tabular text-xs text-[var(--color-accent-light)] sm:text-sm">
            {promiseLine}
          </p>

          <h1 className={`mt-2 ${headlineClass}`}>{dict.hero.seoHeading}</h1>

          <p className="mt-3 max-w-[52ch] text-sm leading-[1.55] text-[var(--color-ink-secondary-dark)] sm:mt-4 sm:text-base">
            {dict.hero.lede}
          </p>

          {/* Compact above-the-fold booking start */}
          <form
            onSubmit={handleQuickSubmit}
            className="mt-4 border border-white/15 bg-[var(--color-ink-elevated)] p-3.5 sm:mt-6 sm:p-4"
            aria-label={dict.booking.title}
          >
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <div>
                <label
                  htmlFor="hero-pickup"
                  className="mb-1 block text-xs font-medium text-[var(--color-ink-muted-dark)]"
                >
                  {dict.booking.fields.from}
                </label>
                <input
                  id="hero-pickup"
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-2.5 text-xs text-[var(--color-ink-light)] focus:border-[var(--color-accent-light)] sm:px-3 sm:text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="hero-dropoff"
                  className="mb-1 block text-xs font-medium text-[var(--color-ink-muted-dark)]"
                >
                  {dict.booking.fields.to}
                </label>
                <input
                  id="hero-dropoff"
                  type="text"
                  value={dropoff}
                  onChange={(e) => setDropoff(e.target.value)}
                  className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-2.5 text-xs text-[var(--color-ink-light)] focus:border-[var(--color-accent-light)] sm:px-3 sm:text-sm"
                />
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:mt-4 sm:gap-3">
              <button
                type="submit"
                className="btn-primary flex h-12 w-full items-center justify-center px-3 text-xs font-medium sm:px-5 sm:text-sm"
              >
                {dict.nav.reserveRide}
              </button>

              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-full items-center justify-center gap-1.5 border border-white/25 bg-[var(--color-ink)] px-3 text-xs font-medium text-[var(--color-ink-light)] transition-colors duration-150 hover:border-[var(--color-accent-light)] hover:text-[var(--color-accent-light)] sm:gap-2 sm:px-5 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[var(--color-accent-light)]" aria-hidden="true" />
                  <span translate="no">WhatsApp</span>
                </a>
              )}
            </div>
          </form>

          <p className="mt-3 text-xs text-[var(--color-ink-muted-dark)]">
            {dict.fleet.indicativeNote}
          </p>
        </div>

        {/* Unobstructed real vehicle photography */}
        <div className="relative order-1 aspect-[21/10] w-full overflow-hidden bg-[var(--color-ink-elevated)] sm:aspect-[16/9] lg:order-2 lg:col-span-6 lg:aspect-auto lg:min-h-[540px]">
          <Image
            src="/images/hero-vclass.jpg"
            alt={dict.hero.imageAlt}
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 50vw"
            quality={82}
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
