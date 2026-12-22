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
    ...(copy.keywords.length > 0 ? { keywords: copy.keywords } : {}),
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_CONFIG.siteUrl}/en/blog/${slug}`,
        ru: `${SITE_CONFIG.siteUrl}/ru/blog/${slug}`,
        ka: `${SITE_CONFIG.siteUrl}/ka/blog/${slug}`,
        "x-default": `${SITE_CONFIG.siteUrl}/en/blog/${slug}`,
      },
      types: {
        "application/rss+xml": `${SITE_CONFIG.siteUrl}/${locale}/rss.xml`,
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
    keywords: copy.keywords,
    faqs: copy.faqs,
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
    <div className="pcg-shell">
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
        <section className="border-b border-[var(--color-line)] bg-[var(--color-cream)] pt-[112px] pb-12 sm:pt-[140px] sm:pb-16">
          <div className="mx-auto w-[min(1160px,calc(100%-40px))] sm:w-[min(1160px,calc(100%-80px))]">
            <Link
              href={`/${locale}/blog`}
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-extrabold text-[#b5ada0] transition-colors hover:text-[var(--color-ink-dark)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {backToBlogLabel}
            </Link>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-extrabold uppercase tracking-[0.12em] text-[#c5a059]">
              <span>{copy.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{copy.readingTime}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.dateModified} className="font-mono-tabular">
                {article.dateModified.slice(0, 10)}
              </time>
            </div>

            <h1 className="font-display mt-4 max-w-4xl text-3xl leading-[1.06] font-semibold tracking-[-0.04em] text-[var(--color-ink-dark)] sm:text-5xl">
              {copy.headline}
            </h1>

            <div className="mt-8 rounded-[18px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] p-6 sm:p-7">
              <p className="pcg-eyebrow">{quickSummaryLabel}</p>
              <p className="mt-3 max-w-[72ch] text-base leading-[1.75] text-[var(--color-ink-dark)] sm:text-lg">
                {copy.answerFirst}
              </p>
            </div>
          </div>
        </section>

        <article className="mx-auto w-[min(1160px,calc(100%-40px))] py-12 sm:w-[min(1160px,calc(100%-80px))] sm:py-16">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[22px] border border-[var(--color-line)] bg-[var(--color-cream)]">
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
            <div className="mt-10 overflow-x-auto rounded-[18px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)]">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                <caption className="border-b border-[var(--color-line)] bg-[var(--color-ink-surface)] px-6 py-4 text-left text-xs font-extrabold uppercase tracking-[0.08em] text-[#b5ada0]">
                  {copy.table.caption}
                </caption>
                <thead>
                  <tr className="border-b border-[var(--color-line)] bg-[var(--color-ink-surface)] text-xs font-extrabold text-[#b5ada0]">
                    {copy.table.headers.map((h) => (
                      <th key={h} scope="col" className="px-6 py-3.5">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-line)]">
                  {copy.table.rows.map((row) => (
                    <tr key={row[0]} className="hover:bg-[var(--color-ink-elevated)]">
                      {row.map((cell, cIdx) => (
                        <td
                          key={`${row[0]}-${cIdx}`}
                          className={`px-6 py-4 align-top leading-relaxed ${
                            cIdx === 0
                              ? "font-bold text-[var(--color-ink-dark)]"
                              : "text-[#d4ccbe]"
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
                <section key={sec.heading} className="border-b border-[var(--color-line)] pb-8">
                  <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--color-ink-dark)] sm:text-3xl">
                    {sec.heading}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {sec.paragraphs.map((p) => (
                      <p
                        key={p.slice(0, 36)}
                        className="text-base leading-[1.8] text-[#d4ccbe]"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </section>
              ))}

              <section>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--color-ink-dark)] sm:text-3xl">
                  {faqHeading}
                </h2>
                <div className="mt-6 divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
                  {copy.faqs.map((faq) => (
                    <div key={faq.q} className="py-5">
                      <h3 className="text-base font-bold text-[var(--color-ink-dark)]">
                        {faq.q}
                      </h3>
                      <p className="mt-2 text-sm leading-[1.8] text-[var(--color-ink-muted-light)]">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {copy.sources && copy.sources.length > 0 && (
                <section className="rounded-[18px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] p-6">
                  <h2 className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#c5a059]">
                    {sourcesHeading}
                  </h2>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--color-ink-muted-light)]">
                    {copy.sources.map((src) => (
                      <li key={src}>{src}</li>
                    ))}
                  </ul>
                </section>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={`/${locale}${copy.ctaHref}`}
                  className="btn-dark min-h-[48px] px-7 text-[13px]"
                >
                  {copy.ctaLabel}
                </Link>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp min-h-[48px] px-6 text-[13px]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span translate="no">WhatsApp</span>
                </a>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-28 rounded-[22px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] p-6 shadow-[var(--shadow-soft)]">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#c5a059]">
                  {relatedServiceHeading}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {copy.pillarLinks.map((pl) => (
                    <li key={pl.href}>
                      <Link
                        href={`/${locale}${pl.href}`}
                        className="flex min-h-[46px] items-center justify-between gap-3 rounded-[14px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] px-4 py-3 text-sm font-bold text-[var(--color-ink-dark)] transition-[border-color,transform] duration-200 hover:translate-x-1 hover:border-[#c5a059]"
                      >
                        <span>{pl.label}</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </article>

        <section className="border-t border-[var(--color-line)] bg-[var(--color-cream)] py-16">
          <div className="mx-auto w-[min(1160px,calc(100%-40px))] sm:w-[min(1160px,calc(100%-80px))]">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--color-ink-dark)] sm:text-3xl">
              {moreGuidesHeading}
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {otherArticles.map((rel) => {
                const relCopy = rel.content[locale];
                return (
                  <Link
                    key={rel.slug}
                    href={`/${locale}/blog/${rel.slug}`}
                    className="group flex flex-col justify-between rounded-[20px] border border-[var(--color-line)] bg-[var(--color-paper)] p-6 transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-1 hover:border-[#c5a059] hover:shadow-[var(--shadow-soft)]"
                  >
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#c5a059]">
                        {relCopy.category}
                      </p>
                      <h3 className="font-display mt-2 text-xl font-bold text-[var(--color-ink-dark)]">
                        {relCopy.headline}
                      </h3>
                    </div>
                    <span className="pcg-link-arrow mt-4 w-fit text-[var(--color-ink-dark)]">
                      <span>{BLOG_INDEX_META[locale].readArticleLabel}</span>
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
