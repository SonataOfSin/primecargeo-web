"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { useSiteState } from "./SiteStateProvider";

interface HeroQuickFormProps {
  locale?: Locale;
  fromLabel: string;
  toLabel: string;
  defaultFrom: string;
  defaultTo: string;
  reserveLabel: string;
  formAriaLabel: string;
  whatsappHref: string;
}

export function HeroQuickForm({
  locale = "en",
  fromLabel,
  toLabel,
  defaultFrom,
  defaultTo,
  reserveLabel,
  formAriaLabel,
  whatsappHref,
}: HeroQuickFormProps) {
  const { jumpToBooking } = useSiteState();
  const [pickup, setPickup] = useState(defaultFrom);
  const [dropoff, setDropoff] = useState(defaultTo);

  const isKa = locale === "ka";

  function handleQuickSubmit(e: React.FormEvent) {
    e.preventDefault();
    jumpToBooking({
      pickup: pickup.trim() || defaultFrom,
      dropoff: dropoff.trim() || defaultTo,
    });
  }

  return (
    <form
      onSubmit={handleQuickSubmit}
      className="mt-5 rounded-[12px] border border-white/14 bg-[rgba(var(--color-ink-elevated-rgb),0.9)] p-4 backdrop-blur-sm sm:mt-7 sm:p-5"
      aria-label={formAriaLabel}
    >
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-3.5">
        <div>
          <label
            htmlFor="hero-pickup"
            className={`mb-1.5 block text-[11px] font-medium text-[var(--color-accent-light)] ${
              isKa ? "tracking-normal" : "uppercase tracking-[0.08em]"
            }`}
          >
            {fromLabel}
          </label>
          <input
            id="hero-pickup"
            type="text"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            className="h-11 w-full rounded-[var(--radius-input)] border border-white/20 bg-[var(--color-ink)] px-3.5 text-sm text-[var(--color-ink-light)] transition-colors duration-200 focus:border-[var(--color-accent)]"
          />
        </div>

        <div>
          <label
            htmlFor="hero-dropoff"
            className={`mb-1.5 block text-[11px] font-medium text-[var(--color-accent-light)] ${
              isKa ? "tracking-normal" : "uppercase tracking-[0.08em]"
            }`}
          >
            {toLabel}
          </label>
          <input
            id="hero-dropoff"
            type="text"
            value={dropoff}
            onChange={(e) => setDropoff(e.target.value)}
            className="h-11 w-full rounded-[var(--radius-input)] border border-white/20 bg-[var(--color-ink)] px-3.5 text-sm text-[var(--color-ink-light)] transition-colors duration-200 focus:border-[var(--color-accent)]"
          />
        </div>
      </div>

      <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:mt-4 sm:grid-cols-2 sm:gap-3">
        <button
          type="submit"
          className={`btn-primary flex h-12 w-full items-center justify-center whitespace-nowrap px-4 text-[13px] font-semibold ${
            isKa ? "tracking-normal" : "uppercase tracking-[0.08em]"
          }`}
        >
          {reserveLabel}
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-btn)] border border-white/35 bg-transparent px-4 text-[13px] font-medium text-[var(--color-ink-light)] transition-colors duration-200 hover:border-[var(--color-accent)] hover:text-[var(--color-accent-light)]"
        >
          <MessageCircle
            className="h-4 w-4 shrink-0 text-[var(--color-accent)]"
            aria-hidden="true"
          />
          <span translate="no">WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
