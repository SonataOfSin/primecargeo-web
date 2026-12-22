import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSiteSettings } from "@/lib/db";
import { getDictionary, isValidLocale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/page-metadata";
import { buildServicePageSchema, serializeJsonLd } from "@/lib/schema";
import { getServicePage, type ServicePageSlug } from "@/lib/service-pages";
import { ServicePageView } from "./ServicePageView";

type LocaleParams = Promise<{ locale: string }>;

export async function serviceMetadata(slug: ServicePageSlug, params: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const page = getServicePage(slug);
  const copy = page.content[locale];
  return buildPageMetadata({
    locale,
    path: `/${slug}`,
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: page.image,
    imageAlt: copy.imageAlt,
  });
}

export async function ServiceRoute({ slug, params }: { slug: ServicePageSlug; params: LocaleParams }) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const page = getServicePage(slug);
  const settings = getSiteSettings();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildServicePageSchema(locale, page, settings)),
        }}
      />
      <ServicePageView locale={locale} dict={getDictionary(locale)} settings={settings} page={page} />
    </>
  );
}
