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
      className="border-b border-[var(--color-line)] bg-[var(--color-paper)] py-12 text-[var(--color-ink-dark)] sm:py-16"
    >
      <div className="pcg-container">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--color-ink-dark)] sm:text-3xl">
            {heading}
          </h2>
          <span
            data-gallery-counter="true"
            className="font-mono-tabular text-xs font-bold text-[#b5ada0]"
          >
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </span>
        </div>

        <figure className="grid overflow-hidden rounded-[24px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] lg:grid-cols-12">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-cream)] lg:col-span-8">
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
            <span className="font-mono-tabular pointer-events-none absolute top-3.5 left-3.5 z-10 rounded-full bg-[#060607]/90 px-3.5 py-1.5 text-xs font-bold text-white">
              {vehicleName}
            </span>
          </div>

          <figcaption className="flex flex-col justify-between gap-6 border-t border-[var(--color-line)] bg-[var(--color-ink-elevated)] p-6 sm:p-7 lg:col-span-4 lg:border-t-0 lg:border-l">
            <p className="text-sm leading-[1.7] font-medium text-[var(--color-ink-dark)] sm:text-base">
              {current.caption}
            </p>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label={prevLabel}
                className="btn-outline h-11 w-11 p-0"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={nextLabel}
                className="btn-outline h-11 w-11 p-0"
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
                className={`relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border bg-[var(--color-cream)] transition-[border-color,opacity] duration-150 ${
                  isSelected
                    ? "border-[var(--color-ink)] ring-1 ring-[var(--color-ink)] opacity-100"
                    : "border-[var(--color-line)] opacity-70 hover:border-[#867e71] hover:opacity-100"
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
