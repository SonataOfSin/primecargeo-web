"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { useSiteState } from "./SiteStateProvider";

export function FloatingActions({
  bookNowLabel,
  quickAskText,
  whatsappNumber,
  bookHref = "#book",
}: {
  reserveRideLabel: string;
  bookNowLabel: string;
  quickAskText: string;
  whatsappNumber: string;
  bookHref?: string;
}) {
  const { pastHero } = useSiteState();
  const [hiddenBySection, setHiddenBySection] = useState(false);

  useEffect(() => {
    const targets = [
      document.getElementById(bookHref.split("#")[1] || "book"),
      document.querySelector("footer"),
    ].filter((el): el is HTMLElement => Boolean(el));

    if (targets.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const visibleSet = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleSet.add(entry.target);
          else visibleSet.delete(entry.target);
        }
        setHiddenBySection(visibleSet.size > 0);
      },
      { threshold: 0.08 },
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [bookHref]);

  const visible = pastHero && !hiddenBySection;
  const waHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(quickAskText)}`;

  return (
    <>
      {/* Desktop: clean solid WhatsApp quick-dispatch circle */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        className={`fixed right-6 bottom-6 z-[90] hidden h-14 w-14 items-center justify-center rounded-full bg-[var(--color-whatsapp)] text-white shadow-[0_14px_34px_rgba(13,60,36,0.32)] transition-[opacity,transform,background-color] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-[var(--color-whatsapp-hover)] md:inline-flex ${
          visible
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-4 scale-90 opacity-0"
        }`}
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>

      {/* Mobile 390px: solid thumb-reachable sticky bar (no backdrop blur) */}
      <div
        aria-hidden={!visible}
        className={`fixed inset-x-0 bottom-0 z-[90] grid grid-cols-2 gap-2.5 border-t border-[var(--color-line)] bg-[var(--color-paper)] px-3.5 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] transition-[opacity,transform] duration-200 ease-[var(--ease-out)] md:hidden ${
          visible
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-full opacity-0"
        }`}
      >
        <a
          href={bookHref}
          tabIndex={visible ? 0 : -1}
          className="btn-primary flex h-12 items-center justify-center px-3 text-xs font-bold"
        >
          {bookNowLabel}
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? 0 : -1}
          className="btn-whatsapp flex h-12 items-center justify-center gap-2 px-3 text-xs font-bold"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span translate="no">WhatsApp</span>
        </a>
      </div>
    </>
  );
}
