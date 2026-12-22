"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

export function FaqAccordion({ items }: { items: Array<{ q: string; a: string }> }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div data-reveal="" className="border-t border-[var(--color-line)]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const btnId = `faq-btn-${idx}`;
        return (
          <article key={item.q} className="border-b border-[var(--color-line)]">
            <h3>
              <button
                id={btnId}
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-6 py-5.5 text-left text-[15px] leading-[1.45] font-bold tracking-[-0.015em] text-[var(--color-ink-dark)] sm:text-base"
              >
                <span>{item.q}</span>
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors duration-200 ${
                    isOpen
                      ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-night)]"
                      : "border-[var(--color-line)] text-[var(--color-ink-dark)]"
                  }`}
                >
                  {isOpen ? (
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-out)] ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-[65ch] pr-0 pb-6 text-sm leading-[1.8] text-[var(--color-ink-muted-light)] sm:pr-12">
                  {item.a}
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
