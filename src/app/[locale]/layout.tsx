import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_CONFIG } from "@/lib/config";
import { SiteStateProvider } from "@/components/SiteStateProvider";
import { notoSans, notoSansKa, notoSerif, notoSerifKa } from "@/lib/fonts";
import { getDictionary, isValidLocale, LOCALE_META, LOCALES } from "@/lib/i18n";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};

  const dict = getDictionary(locale);
  const meta = LOCALE_META[locale];

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    openGraph: {
      type: "website",
      locale: meta.ogLocale,
      siteName: SITE_CONFIG.brandName,
      title: dict.meta.title,
      description: dict.meta.description,
      images: [
        {
          url: `${SITE_CONFIG.siteUrl}/images/hero-vclass.jpg`,
          width: 1920,
          height: 1080,
          alt: dict.hero.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [`${SITE_CONFIG.siteUrl}/images/hero-vclass.jpg`],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const localeFontClass =
    locale === "ka"
      ? `${notoSerifKa.variable} ${notoSansKa.variable} ${notoSerif.variable} ${notoSans.variable}`
      : undefined;

  return (
    <SiteStateProvider locale={locale}>
      <div
        lang={LOCALE_META[locale].htmlLang}
        className={localeFontClass}
        style={{ fontFamily: "var(--font-body)" }}
      >
        {children}
      </div>
    </SiteStateProvider>
  );
}
