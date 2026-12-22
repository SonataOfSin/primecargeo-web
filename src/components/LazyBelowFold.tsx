"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { Dictionary, Locale } from "@/lib/i18n";
import { useSiteState } from "./SiteStateProvider";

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
  whatsappNumber?: string;
  whatsappLabel?: string;
  whatsappText?: string;
  topic?: string;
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
  const { pastHero } = useSiteState();
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    if (pastHero && !hasMounted) {
      setHasMounted(true);
    }
  }, [pastHero, hasMounted]);

  if (!hasMounted) return null;
  return <DynamicFloating {...props} />;
}
