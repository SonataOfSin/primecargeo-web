"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

export function FloatingActions({
  reserveRideLabel,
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
  const [pastHero, setPastHero] = useState(false);
  const [hiddenBySection, setHiddenBySection] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.45);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const targets = [
      document.getElementById("book"),
      document.querySelector("footer"),
    ].filter((el): el is HTMLElement => Boolean(el));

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
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const visible = pastHero && !hiddenBySection;
  const waHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(quickAskText)}`;

  return (
    <>
      <a
        href={bookHref}
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        className={`btn-primary fixed right-8 bottom-8 z-40 hidden h-12 items-center px-6 text-sm font-medium transition-[opacity,transform] duration-150 md:inline-flex ${
          visible ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        {reserveRideLabel}
      </a>

      <div
        aria-hidden={!visible}
        className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/15 bg-[var(--color-ink)] pb-[env(safe-area-inset-bottom)] transition-[opacity,transform] duration-150 md:hidden ${
          visible ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
        }`}
      >
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? 0 : -1}
          className="flex h-14 items-center justify-center gap-2 border-r border-white/15 text-sm font-medium text-[var(--color-ink-light)]"
        >
          <MessageCircle className="h-4 w-4 text-[var(--color-accent-light)]" aria-hidden="true" />
          <span translate="no">WhatsApp</span>
        </a>
        <a
          href={bookHref}
          tabIndex={visible ? 0 : -1}
          className="btn-primary flex h-14 items-center justify-center rounded-none text-sm font-medium"
        >
          {bookNowLabel}
        </a>
      </div>
    </>
  );
}
