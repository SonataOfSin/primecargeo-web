import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { Footer } from "@/components/Footer";
import { LazyFloatingActions } from "@/components/LazyBelowFold";
import { Navbar } from "@/components/Navbar";
import { BLOG_ARTICLES, BLOG_INDEX_META, getBlogArticle } from "@/lib/blog-content";
import { SITE_CONFIG } from "@/lib/config";
import { getSiteSettings } from "@/lib/db";
import { getDictionary, isValidLocale, LOCALE_META, LOCALES } from "@/lib/i18n";
import { buildBlogArticleSchema, serializeJsonLd } from "@/lib/schema";

export const revalidate = 3600;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    BLOG_ARTICLES.map((article) => ({ locale, slug: article.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const article = getBlogArticle(slug);
  if (!article) return {};

  const copy = article.content[locale];
  const url = `${SITE_CONFIG.siteUrl}/${locale}/blog/${slug}`;

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_CONFIG.siteUrl}/en/blog/${slug}`,
        ru: `${SITE_CONFIG.siteUrl}/ru/blog/${slug}`,
        ka: `${SITE_CONFIG.siteUrl}/ka/blog/${slug}`,
        "x-default": `${SITE_CONFIG.siteUrl}/en/blog/${slug}`,
      },
    },
    openGraph: {
      type: "article",
      locale: LOCALE_META[locale].ogLocale,
      url,
      siteName: SITE_CONFIG.brandName,
      title: copy.metaTitle,
      description: copy.metaDescription,
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified,
      images: [
        {
          url: `${SITE_CONFIG.siteUrl}${article.image}`,
          width: 1440,
          height: 960,
          alt: copy.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [`${SITE_CONFIG.siteUrl}${article.image}`],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const article = getBlogArticle(slug);
  if (!article) notFound();

  const copy = article.content[locale];
  const dict = getDictionary(locale);
  const settings = getSiteSettings();
  const otherArticles = BLOG_ARTICLES.filter((a) => a.slug !== slug);

  const whatsappNumber = settings.whatsapp_number || SITE_CONFIG.whatsappNumber;
  const waHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `${dict.booking.whatsappTemplate.quickAsk} (${copy.headline})`,
  )}`;

  const jsonLd = buildBlogArticleSchema({
    locale,
    slug,
    title: copy.metaTitle,
    headline: copy.headline,
    description: copy.metaDescription,
    image: article.image,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    settings,
  });

  const backToBlogLabel =
    locale === "ru"
      ? "Все гиды по Грузии"
      : locale === "ka"
        ? "ყველა გზამკვლევი"
        : "All Georgia guides";

  const quickSummaryLabel =
    locale === "ru"
      ? "Короткий ответ"
      : locale === "ka"
        ? "მოკლე პასუხი"
        : "Key Takeaway";

  const relatedServiceHeading =
    locale === "ru"
      ? "Связанные маршруты и автомобили"
      : locale === "ka"
        ? "დაკავშირებული მარშრუტები და ავტოპარკი"
        : "Related Routes & Fleet Pages";

  const faqHeading =
    locale === "ru"
      ? "Частые вопросы"
      : locale === "ka"
        ? "ხშირი კითხვები"
        : "Frequently Asked Questions";

  const sourcesHeading =
    locale === "ru"
      ? "Источники данных"
      : locale === "ka"
        ? "ოფიციალური წყაროები"
        : "Primary Data Sources";

  const moreGuidesHeading =
    locale === "ru"
      ? "Другие практические материалы"
      : locale === "ka"
        ? "სხვა პრაქტიკული გზამკვლევები"
        : "More Georgia Transport Guides";

  return (
    <div className="min-h-screen bg-[var(--color-ink)] text-[var(--color-ink-light)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <Navbar
        locale={locale}
        navLabels={dict.nav}
        announcement={settings.announcement_enabled ? settings.announcement_text : undefined}
        localeHrefPrefix={`/blog/${slug}`}
      />

      <main id="main-content" tabIndex={-1}>
        <article className="mx-auto max-w-[1160px] px-4 py-14 sm:px-8 sm:py-20">
          <Link
            href={`/${locale}/blog`}
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[var(--color-accent-light)] hover:opacity-80"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {backToBlogLabel}
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs">
            <span className="font-medium text-[var(--color-accent-light)]">{copy.category}</span>
            <span className="text-white/25" aria-hidden="true">
              ·
            </span>
            <span className="font-mono-tabular text-[var(--color-ink-muted-dark)]">
              {copy.readingTime}
            </span>
            <span className="text-white/25" aria-hidden="true">
              ·
            </span>
            <time
              dateTime={article.dateModified}
              className="font-mono-tabular text-[var(--color-ink-muted-dark)]"
            >
              2026-12
            </time>
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.08] font-medium sm:text-5xl">
            {copy.headline}
          </h1>

          <div className="mt-8 border-l-2 border-[var(--color-accent)] bg-[var(--color-ink-elevated)] p-6 sm:p-8">
            <p className="text-xs font-medium text-[var(--color-accent-light)]">
              {quickSummaryLabel}
            </p>
            <p className="mt-2 max-w-[72ch] text-base leading-relaxed text-[var(--color-ink-light)] sm:text-lg">
              {copy.answerFirst}
            </p>
          </div>

          <div className="relative mt-10 aspect-[16/9] overflow-hidden border border-white/15 bg-[var(--color-ink-elevated)]">
            <Image
              src={article.image}
              alt={copy.imageAlt}
              fill
              priority
              sizes="(max-width: 1160px) 100vw, 1160px"
              quality={82}
              className="object-cover"
            />
          </div>

          {copy.table && (
            <div className="mt-12 overflow-x-auto border border-white/15 bg-[var(--color-ink-elevated)]">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                <caption className="border-b border-white/10 px-6 py-4 text-left text-xs font-medium text-[var(--color-accent-light)]">
                  {copy.table.caption}
                </caption>
                <thead>
                  <tr className="border-b border-white/15 bg-[var(--color-ink)] text-xs text-[var(--color-ink-muted-dark)]">
                    {copy.table.headers.map((h) => (
                      <th key={h} scope="col" className="px-6 py-3.5 font-medium">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {copy.table.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={`${row[0]}-${cIdx}`}
                          className={`px-6 py-4 align-top ${
                            cIdx === 0
                              ? "font-medium text-[var(--color-ink-light)]"
                              : "text-[var(--color-ink-secondary-dark)]"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-8">
              {copy.sections.map((sec) => (
                <section key={sec.heading} className="border-b border-white/10 pb-8">
                  <h2 className="font-display text-2xl font-normal text-[var(--color-ink-light)] sm:text-3xl">
                    {sec.heading}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {sec.paragraphs.map((p) => (
                      <p
                        key={p.slice(0, 36)}
                        className="text-sm leading-relaxed text-[var(--color-ink-secondary-dark)] sm:text-base"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </section>
              ))}

              <section>
                <h2 className="font-display text-2xl font-normal text-[var(--color-ink-light)] sm:text-3xl">
                  {faqHeading}
                </h2>
                <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
                  {copy.faqs.map((faq) => (
                    <div key={faq.q} className="py-5">
                      <h3 className="text-base font-medium text-[var(--color-ink-light)]">
                        {faq.q}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted-dark)]">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {copy.sources && copy.sources.length > 0 && (
                <section className="border border-white/10 bg-[var(--color-ink-elevated)] p-6">
                  <h2 className="text-xs font-medium text-[var(--color-accent-light)]">
                    {sourcesHeading}
                  </h2>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--color-ink-muted-dark)]">
                    {copy.sources.map((src) => (
                      <li key={src}>{src}</li>
                    ))}
                  </ul>
                </section>
              )}

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <Link
                  href={`/${locale}${copy.ctaHref}`}
                  className="btn-primary inline-flex h-12 items-center px-8 text-sm font-medium"
                >
                  {copy.ctaLabel}
                </Link>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm text-[var(--color-accent-light)] underline underline-offset-4 hover:opacity-80"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span translate="no">WhatsApp</span>
                </a>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 border border-white/15 bg-[var(--color-ink-elevated)] p-6">
                <p className="text-xs font-medium text-[var(--color-accent-light)]">
                  {relatedServiceHeading}
                </p>
                <ul className="mt-4 space-y-3">
                  {copy.pillarLinks.map((pl) => (
                    <li key={pl.href}>
                      <Link
                        href={`/${locale}${pl.href}`}
                        className="flex min-h-[44px] items-center justify-between gap-3 border border-white/10 bg-[var(--color-ink)] px-4 py-3 text-xs text-[var(--color-ink-secondary-dark)] transition-colors hover:border-[var(--color-accent-light)] hover:text-[var(--color-accent-light)]"
                      >
                        <span>{pl.label}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </article>

        <section className="border-t border-white/10 bg-[var(--color-ink-elevated)] py-16">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
            <h2 className="font-display text-3xl font-medium text-[var(--color-ink-light)]">
              {moreGuidesHeading}
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {otherArticles.map((rel) => {
                const relCopy = rel.content[locale];
                return (
                  <Link
                    key={rel.slug}
                    href={`/${locale}/blog/${rel.slug}`}
                    className="group flex flex-col justify-between border border-white/15 bg-[var(--color-ink)] p-6 transition-colors hover:border-[var(--color-accent-light)]"
                  >
                    <div>
                      <p className="text-xs font-medium text-[var(--color-accent-light)]">
                        {relCopy.category}
                      </p>
                      <h3 className="mt-2 font-display text-xl text-[var(--color-ink-light)] group-hover:text-[var(--color-accent-light)]">
                        {relCopy.headline}
                      </h3>
                    </div>
                    <span className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[var(--color-accent-light)]">
                      {BLOG_INDEX_META[locale].readArticleLabel}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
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
