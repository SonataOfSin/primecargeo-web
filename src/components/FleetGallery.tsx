"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Locale } from "@/lib/i18n";

export interface FleetGallerySlide {
  src: string;
  caption: string;
  alt: string;
}

interface FleetGalleryProps {
  heading: string;
  vehicleName: string;
  locale: Locale;
  items: FleetGallerySlide[];
}

export function FleetGallery({
  heading,
  vehicleName,
  locale,
  items,
}: FleetGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (items.length === 0) return null;

  const current = items[activeIndex] || items[0];
  const prevLabel =
    locale === "ru"
      ? "Предыдущее фото"
      : locale === "ka"
        ? "წინა ფოტო"
        : "Previous photo";
  const nextLabel =
    locale === "ru"
      ? "Следующее фото"
      : locale === "ka"
        ? "შემდეგი ფოტო"
        : "Next photo";
  const viewPrefix =
    locale === "ru"
      ? "Открыть фото"
      : locale === "ka"
        ? "ფოტოს ნახვა"
        : "View photo";

  const goPrev = () =>
    setActiveIndex((idx) => (idx - 1 + items.length) % items.length);
  const goNext = () => setActiveIndex((idx) => (idx + 1) % items.length);

  return (
    <section
      data-gallery="true"
      className="border-b border-white/10 bg-[var(--color-ink)] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-6 sm:px-10">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2 className="text-2xl font-medium tracking-[-0.02em] text-[var(--color-ink-light)] sm:text-3xl">
            {heading}
          </h2>
          <span
            data-gallery-counter="true"
            className="font-mono-tabular text-xs text-[var(--color-accent-light)]"
          >
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </span>
        </div>

        <figure className="grid overflow-hidden rounded-[var(--radius-card)] border border-white/12 bg-[var(--color-ink-elevated)] lg:grid-cols-12">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-ink)] lg:col-span-8">
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 820px"
              quality={82}
              className="object-cover"
            />
            <span className="font-mono-tabular pointer-events-none absolute top-3 left-3 z-10 rounded-[8px] border border-white/15 bg-[rgba(var(--color-ink-rgb),0.85)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink-light)] backdrop-blur-md">
              {vehicleName}
            </span>
          </div>

          <figcaption className="flex flex-col justify-between gap-6 border-t border-white/12 p-5 sm:p-6 lg:col-span-4 lg:border-t-0 lg:border-l">
            <p className="text-sm leading-relaxed text-[var(--color-ink-light)] sm:text-base">
              {current.caption}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label={prevLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-btn)] border border-white/15 bg-[var(--color-ink)] text-[var(--color-ink-light)] transition-colors duration-150 hover:border-[var(--color-accent-light)] hover:text-[var(--color-accent-light)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={nextLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-btn)] border border-white/15 bg-[var(--color-ink)] text-[var(--color-ink-light)] transition-colors duration-150 hover:border-[var(--color-accent-light)] hover:text-[var(--color-accent-light)]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </figcaption>
        </figure>

        <div
          className="mt-3 grid grid-cols-5 gap-2 sm:gap-3"
          role="group"
          aria-label={heading}
        >
          {items.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isSelected}
                aria-label={`${viewPrefix} ${idx + 1}: ${item.caption}`}
                className={`relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-input)] border bg-[var(--color-ink-elevated)] transition-colors duration-150 ${
                  isSelected
                    ? "border-[var(--color-accent-light)]"
                    : "border-white/15 opacity-70 hover:border-white/40 hover:opacity-100"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 20vw, 240px"
                  quality={75}
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
