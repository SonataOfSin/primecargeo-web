import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { LazyFloatingActions } from "@/components/LazyBelowFold";
import { Navbar } from "@/components/Navbar";
import { BLOG_ARTICLES, BLOG_INDEX_META } from "@/lib/blog-content";
import { SITE_CONFIG } from "@/lib/config";
import { getSiteSettings } from "@/lib/db";
import { getDictionary, isValidLocale, LOCALE_META, LOCALES } from "@/lib/i18n";
import { buildBlogIndexSchema, serializeJsonLd } from "@/lib/schema";

export const revalidate = 3600;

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
  const meta = BLOG_INDEX_META[locale];
  const url = `${SITE_CONFIG.siteUrl}/${locale}/blog`;

  return {
    title: meta.metaTitle,
    description: meta.metaDescription,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_CONFIG.siteUrl}/en/blog`,
        ru: `${SITE_CONFIG.siteUrl}/ru/blog`,
        ka: `${SITE_CONFIG.siteUrl}/ka/blog`,
        "x-default": `${SITE_CONFIG.siteUrl}/en/blog`,
      },
      types: {
        "application/rss+xml": `${SITE_CONFIG.siteUrl}/${locale}/rss.xml`,
      },
    },
    openGraph: {
      type: "website",
      locale: LOCALE_META[locale].ogLocale,
      url,
      siteName: SITE_CONFIG.brandName,
      title: meta.metaTitle,
      description: meta.metaDescription,
      images: [
        {
          url: `${SITE_CONFIG.siteUrl}/images/hero-vclass.jpg`,
          width: 1376,
          height: 768,
          alt: meta.heading,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.metaTitle,
      description: meta.metaDescription,
      images: [`${SITE_CONFIG.siteUrl}/images/hero-vclass.jpg`],
    },
  };
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const meta = BLOG_INDEX_META[locale];
  const dict = getDictionary(locale);
  const settings = getSiteSettings();
  const jsonLd = buildBlogIndexSchema(locale, settings, meta.metaTitle, meta.metaDescription);
  const whatsappNumber = settings.whatsapp_number || SITE_CONFIG.whatsappNumber;

  return (
    <div className="pcg-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <Navbar
        locale={locale}
        navLabels={dict.nav}
        announcement={settings.announcement_enabled ? settings.announcement_text : undefined}
        localeHrefPrefix="/blog"
      />

      <main id="main-content" tabIndex={-1}>
        <section className="border-b border-[var(--color-line)] bg-[var(--color-cream)] pt-[112px] pb-12 sm:pt-[140px] sm:pb-16">
          <div className="pcg-container">
            <Link
              href={`/${locale}`}
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-extrabold text-[#b5ada0] transition-colors hover:text-[var(--color-ink-dark)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {dict.privacy.backHome}
            </Link>

            <h1 className="font-display mt-4 max-w-3xl text-3xl leading-[1.06] font-semibold tracking-[-0.04em] text-[var(--color-ink-dark)] sm:text-5xl">
              {meta.heading}
            </h1>
            <p className="mt-5 max-w-[65ch] text-base leading-[1.75] text-[var(--color-ink-muted-light)] sm:text-lg">
              {meta.lede}
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="pcg-container">
            <div className="grid gap-6 md:grid-cols-2">
              {BLOG_ARTICLES.map((article, idx) => {
                const copy = article.content[locale];
                return (
                  <article
                    key={article.slug}
                    className="group flex flex-col justify-between overflow-hidden rounded-[24px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-[#c5a059] hover:shadow-[var(--shadow-soft)]"
                  >
                    <div>
                      <Link
                        href={`/${locale}/blog/${article.slug}`}
                        className="relative block aspect-[16/9] overflow-hidden border-b border-[var(--color-line)] bg-[var(--color-cream)]"
                      >
                        <Image
                          src={article.image}
                          alt={copy.imageAlt}
                          fill
                          priority={idx < 2}
                          sizes="(max-width: 768px) 100vw, 50vw"
                          quality={80}
                          className="object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                        />
                      </Link>
                      <div className="p-6 sm:p-8">
                        <div className="flex items-center justify-between gap-4 text-xs">
                          <span className="font-extrabold uppercase tracking-[0.08em] text-[#c5a059]">
                            {copy.category}
                          </span>
                          <span className="font-mono-tabular font-semibold text-[var(--color-ink-muted-light)]">
                            {copy.readingTime}
                          </span>
                        </div>
                        <h2 className="font-display mt-3 text-2xl leading-snug font-semibold tracking-[-0.03em] text-[var(--color-ink-dark)] sm:text-3xl">
                          <Link
                            href={`/${locale}/blog/${article.slug}`}
                            className="hover:text-[var(--color-accent-on-light)]"
                          >
                            {copy.headline}
                          </Link>
                        </h2>
                        <p className="mt-3 text-sm leading-[1.75] text-[var(--color-ink-muted-light)]">
                          {copy.answerFirst}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-[var(--color-line)] px-6 py-4 sm:px-8">
                      <Link
                        href={`/${locale}/blog/${article.slug}`}
                        className="pcg-link-arrow text-[var(--color-ink-dark)]"
                      >
                        <span>{meta.readArticleLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer locale={locale} dict={dict} settings={settings} />
      <LazyFloatingActions
        reserveRideLabel={dict.nav.reserveRide}
        bookNowLabel={dict.nav.bookNow}
        quickAskText={dict.booking.whatsappTemplate.quickAsk}
        whatsappNumber={whatsappNumber}
        bookHref={`/${locale}#book`}
      />
    </div>
  );
}
