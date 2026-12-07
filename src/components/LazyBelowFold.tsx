"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { Dictionary, Locale } from "@/lib/i18n";

const DynamicCorporate = dynamic(
  () => import("./CorporateSection").then((m) => m.CorporateSection),
  { ssr: false },
);

const DynamicContact = dynamic(
  () => import("./ContactSection").then((m) => m.ContactSection),
  { ssr: false },
);

const DynamicFloating = dynamic(
  () => import("./FloatingActions").then((m) => m.FloatingActions),
  { ssr: false },
);

function useNearViewportOrHash(targetHash: string) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) return;
    if (typeof window !== "undefined" && window.location.hash === targetHash) {
      setVisible(true);
      return;
    }
    const onHash = () => {
      if (window.location.hash === targetHash) setVisible(true);
    };
    window.addEventListener("hashchange", onHash);

    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return () => window.removeEventListener("hashchange", onHash);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", onHash);
    };
  }, [targetHash, visible]);

  return { ref, visible };
}

export function LazyCorporateSection(props: {
  locale: Locale;
  corporate: Dictionary["corporate"];
  newRequestLabel: string;
}) {
  const { ref, visible } = useNearViewportOrHash("#corporate");
  if (!visible) {
    return (
      <section
        ref={ref}
        id="corporate"
        className="min-h-[540px] bg-[var(--color-ink)] py-16 text-[var(--color-ink-light)] sm:py-24"
        aria-label={props.corporate.title}
      />
    );
  }
  return <DynamicCorporate {...props} />;
}

export function LazyContactSection(props: {
  locale: Locale;
  contact: Dictionary["contact"];
  phoneDisplay: string;
  contactEmail: string;
}) {
  const { ref, visible } = useNearViewportOrHash("#contact");
  if (!visible) {
    return (
      <section
        ref={ref}
        id="contact"
        className="min-h-[540px] border-t border-white/10 bg-[var(--color-ink)] py-16 text-[var(--color-ink-light)] sm:py-24"
        aria-label={props.contact.title}
      />
    );
  }
  return <DynamicContact {...props} />;
}

export function LazyFloatingActions(props: {
  reserveRideLabel: string;
  bookNowLabel: string;
  quickAskText: string;
  whatsappNumber: string;
  bookHref?: string;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 120) {
        setMounted(true);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!mounted) return null;
  return <DynamicFloating {...props} />;
}
