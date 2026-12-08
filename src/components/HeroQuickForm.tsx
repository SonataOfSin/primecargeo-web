"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Route } from "lucide-react";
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
  heroNote: string;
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
  heroNote,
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
    <>
      <form
        onSubmit={handleQuickSubmit}
        className="mt-7 grid grid-cols-1 gap-1 rounded-[20px] border border-white/50 bg-[var(--color-paper)] p-2 text-[var(--color-ink-dark)] shadow-[0_24px_60px_rgba(0,0,0,0.3)] sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto]"
        aria-label={formAriaLabel}
      >
        <label className="flex min-w-0 items-center gap-3 border-b border-[var(--color-line)] px-3.5 py-2.5 sm:border-r sm:border-b-0">
          <MapPin className="h-[18px] w-[18px] shrink-0 text-[#6e7868]" aria-hidden="true" />
          <span className="flex min-w-0 w-full flex-col">
            <span
              className={`text-[10px] font-extrabold text-[#667060] ${
                isKa ? "tracking-normal" : "uppercase tracking-[0.12em]"
              }`}
            >
              {fromLabel}
            </span>
            <input
              id="hero-pickup"
              type="text"
              list="primecar-locations"
              autoComplete="off"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              className="w-full min-w-0 truncate bg-transparent py-0.5 text-sm font-bold text-[var(--color-ink-dark)] outline-none"
            />
          </span>
        </label>

        <label className="flex min-w-0 items-center gap-3 border-b border-[var(--color-line)] px-3.5 py-2.5 sm:border-b-0">
          <Route className="h-[18px] w-[18px] shrink-0 text-[#6e7868]" aria-hidden="true" />
          <span className="flex min-w-0 w-full flex-col">
            <span
              className={`text-[10px] font-extrabold text-[#667060] ${
                isKa ? "tracking-normal" : "uppercase tracking-[0.12em]"
              }`}
            >
              {toLabel}
            </span>
            <input
              id="hero-dropoff"
              type="text"
              list="primecar-locations"
              autoComplete="off"
              value={dropoff}
              onChange={(e) => setDropoff(e.target.value)}
              className="w-full min-w-0 truncate bg-transparent py-0.5 text-sm font-bold text-[var(--color-ink-dark)] outline-none"
            />
          </span>
        </label>

        <button
          type="submit"
          className="btn-primary min-h-[52px] rounded-[14px] px-5 text-[13px] whitespace-nowrap sm:col-span-2 lg:col-span-1"
        >
          <span>{reserveLabel}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost min-h-[46px] px-5 text-[13px]"
        >
          <MessageCircle className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
          <span translate="no">WhatsApp</span>
        </a>
        <p className="flex items-center gap-2 text-[13px] text-white/75">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
          <span>{heroNote}</span>
        </p>
      </div>
    </>
  );
}
