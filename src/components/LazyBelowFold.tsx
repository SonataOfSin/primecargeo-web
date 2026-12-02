"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { Dictionary, Locale } from "@/lib/i18n";

const DynamicCorporate = dynamic(
  () => import("./CorporateSection").then((m) => m.CorporateSection),
);

const DynamicContact = dynamic(
  () => import("./ContactSection").then((m) => m.ContactSection),
);

const DynamicFloating = dynamic(
  () => import("./FloatingActions").then((m) => m.FloatingActions),
  { ssr: false },
);

export function LazyCorporateSection(props: {
  locale: Locale;
  corporate: Dictionary["corporate"];
  newRequestLabel: string;
}) {
  return <DynamicCorporate {...props} />;
}

export function LazyContactSection(props: {
  locale: Locale;
  contact: Dictionary["contact"];
  phoneDisplay: string;
  contactEmail: string;
}) {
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
