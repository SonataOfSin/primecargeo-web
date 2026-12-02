"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { useSiteState } from "./SiteStateProvider";

interface HeroQuickFormProps {
  fromLabel: string;
  toLabel: string;
  defaultFrom: string;
  defaultTo: string;
  reserveLabel: string;
  formAriaLabel: string;
  whatsappHref: string;
}

export function HeroQuickForm({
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
      className="mt-3 border border-white/15 bg-[var(--color-ink-elevated)] p-3 sm:mt-6 sm:p-4"
      aria-label={formAriaLabel}
    >
      <div className="grid grid-cols-1 gap-2 lg:grid-cols-2 lg:gap-3">
        <div>
          <label
            htmlFor="hero-pickup"
            className="mb-1 block text-xs font-medium text-[var(--color-ink-muted-dark)]"
          >
            {fromLabel}
          </label>
          <input
            id="hero-pickup"
            type="text"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)] focus:border-[var(--color-accent-light)]"
          />
        </div>

        <div>
          <label
            htmlFor="hero-dropoff"
            className="mb-1 block text-xs font-medium text-[var(--color-ink-muted-dark)]"
          >
            {toLabel}
          </label>
          <input
            id="hero-dropoff"
            type="text"
            value={dropoff}
            onChange={(e) => setDropoff(e.target.value)}
            className="h-11 w-full border border-white/15 bg-[var(--color-ink)] px-3 text-sm text-[var(--color-ink-light)] focus:border-[var(--color-accent-light)]"
          />
        </div>
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:mt-4 sm:gap-3">
        <button
          type="submit"
          className="btn-primary flex h-11 w-full items-center justify-center whitespace-nowrap px-3 text-xs font-medium sm:h-12 sm:px-5 sm:text-sm"
        >
          {reserveLabel}
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 w-full items-center justify-center gap-1.5 whitespace-nowrap border border-white/25 bg-[var(--color-ink)] px-3 text-xs font-medium text-[var(--color-ink-light)] transition-colors duration-150 hover:border-[var(--color-accent-light)] hover:text-[var(--color-accent-light)] sm:h-12 sm:gap-2 sm:px-5 sm:text-sm"
        >
          <MessageCircle className="h-4 w-4 shrink-0 text-[var(--color-accent-light)]" aria-hidden="true" />
          <span translate="no">WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
