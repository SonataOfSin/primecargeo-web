import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FleetSite } from "@/components/FleetSite";
import { getSiteSettings, listFleet } from "@/lib/db";
import { FLEET_PAGE_CONTENT } from "@/lib/home-content";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/page-metadata";
import { buildFleetIndexGraph, serializeJsonLd } from "@/lib/schema";

export const revalidate = 3600;

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const copy = FLEET_PAGE_CONTENT[locale];
  return buildPageMetadata({
    locale,
    path: "/fleet",
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: "/images/fleet/s-class/showcase-v2.jpg",
    imageAlt: getDictionary(locale).hero.imageAlt,
  });
}

export default async function FleetPage({ params }: Props) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const vehicles = listFleet(false);
  const settings = getSiteSettings();
  const copy = FLEET_PAGE_CONTENT[locale];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            buildFleetIndexGraph(
              locale,
              settings,
              vehicles,
              copy.metaTitle,
              copy.metaDescription,
              dict.nav.fleetAirports,
            ),
          ),
        }}
      />
      <FleetSite locale={locale} dict={dict} initialVehicles={vehicles} settings={settings} />
    </>
  );
}
