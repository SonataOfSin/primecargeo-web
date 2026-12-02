"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { Dictionary, Locale } from "@/lib/i18n";

const DynamicCorporate = dynamic(
  () => import("./CorporateSection").then((m) => m.CorporateSection),
  {
    ssr: false,
    loading: () => (
      <section
        id="corporate"
        className="min-h-[540px] bg-[var(--color-onyx)] py-16 sm:py-24"
        aria-busy="true"
      />
    ),
  },
);

const DynamicContact = dynamic(
  () => import("./ContactSection").then((m) => m.ContactSection),
  {
    ssr: false,
    loading: () => (
      <section
        id="contact"
        className="min-h-[500px] border-t border-white/10 bg-[var(--color-onyx)] py-16 sm:py-24"
        aria-busy="true"
      />
    ),
  },
);

const DynamicFloating = dynamic(
  () => import("./FloatingActions").then((m) => m.FloatingActions),
  { ssr: false },
);

function useNearViewport(targetId: string) {
  const ref = useRef<HTMLDivElement>(null);
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    if (activated) return;
    if (window.location.hash === `#${targetId}`) {
      setActivated(true);
      return;
    }

    const onHash = () => {
      if (window.location.hash === `#${targetId}`) setActivated(true);
    };
    window.addEventListener("hashchange", onHash);

    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setActivated(true);
      return () => window.removeEventListener("hashchange", onHash);
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setActivated(true);
          obs.disconnect();
        }
      },
      { rootMargin: "700px 0px" },
    );
    obs.observe(el);

    return () => {
      obs.disconnect();
      window.removeEventListener("hashchange", onHash);
    };
  }, [activated, targetId]);

  return { ref, activated };
}

export function LazyCorporateSection(props: {
  locale: Locale;
  corporate: Dictionary["corporate"];
  newRequestLabel: string;
}) {
  const { ref, activated } = useNearViewport("corporate");
  if (activated) {
    return <DynamicCorporate {...props} />;
  }
  return (
    <div ref={ref}>
      <section
        id="corporate"
        className="min-h-[540px] bg-[var(--color-onyx)] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <h2 className="font-display text-3xl leading-[1.12] font-medium text-[var(--color-ink-light)] sm:text-4xl">
            {props.corporate.title}
          </h2>
        </div>
      </section>
    </div>
  );
}

export function LazyContactSection(props: {
  locale: Locale;
  contact: Dictionary["contact"];
  phoneDisplay: string;
  contactEmail: string;
}) {
  const { ref, activated } = useNearViewport("contact");
  if (activated) {
    return <DynamicContact {...props} />;
  }
  return (
    <div ref={ref}>
      <section
        id="contact"
        className="min-h-[500px] border-t border-white/10 bg-[var(--color-onyx)] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <h2 className="font-display text-3xl leading-[1.12] font-medium text-[var(--color-ink-light)] sm:text-4xl">
            {props.contact.title}
          </h2>
        </div>
      </section>
    </div>
  );
}

export function LazyFloatingActions(props: {
  reserveRideLabel: string;
  bookNowLabel: string;
  quickAskText: string;
  whatsappNumber: string;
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
