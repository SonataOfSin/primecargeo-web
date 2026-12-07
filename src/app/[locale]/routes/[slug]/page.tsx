import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { Footer } from "@/components/Footer";
import { LazyFloatingActions } from "@/components/LazyBelowFold";
import { Navbar } from "@/components/Navbar";
import { PriceText } from "@/components/SiteStateProvider";
import { BLOG_ARTICLES, BLOG_INDEX_META } from "@/lib/blog-content";
import { SITE_CONFIG } from "@/lib/config";
import { getSiteSettings, listFleet } from "@/lib/db";
import { formatPaymentMethods, getDictionary, isValidLocale, LOCALE_META, LOCALES } from "@/lib/i18n";
import { getRouteGuide, ROUTE_GUIDES } from "@/lib/routes-content";
import { buildRouteServiceSchema, serializeJsonLd } from "@/lib/schema";

export const revalidate = 3600;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    ROUTE_GUIDES.map((guide) => ({ locale, slug: guide.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const guide = getRouteGuide(slug);
  if (!guide) return {};

  const copy = guide.content[locale];
  const url = `${SITE_CONFIG.siteUrl}/${locale}/routes/${slug}`;

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_CONFIG.siteUrl}/en/routes/${slug}`,
        ru: `${SITE_CONFIG.siteUrl}/ru/routes/${slug}`,
        ka: `${SITE_CONFIG.siteUrl}/ka/routes/${slug}`,
        "x-default": `${SITE_CONFIG.siteUrl}/en/routes/${slug}`,
      },
    },
    openGraph: {
      type: "article",
      locale: LOCALE_META[locale].ogLocale,
      url,
      siteName: SITE_CONFIG.brandName,
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [
        {
          url: `${SITE_CONFIG.siteUrl}${guide.image}`,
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
      images: [`${SITE_CONFIG.siteUrl}${guide.image}`],
    },
  };
}

export default async function RouteGuidePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const guide = getRouteGuide(slug);
  if (!guide) notFound();

  const copy = guide.content[locale];
  const dict = getDictionary(locale);
  const vehicles = listFleet(false);
  const settings = getSiteSettings();
  const relatedRoutes = ROUTE_GUIDES.filter((g) => g.slug !== slug);
  const matchingGuides = BLOG_ARTICLES.filter((a) =>
    a.content.en.pillarLinks.some((pl) => pl.href === `/routes/${slug}`),
  );
  const relatedBlogArticles =
    matchingGuides.length > 0 ? matchingGuides : BLOG_ARTICLES.slice(0, 2);
  const relatedGuidesHeading =
    locale === "ru"
      ? "Практические гиды по маршруту"
      : locale === "ka"
        ? "პრაქტიკული გზამკვლევები ამ მარშრუტზე"
        : "Practical Guides for This Route";
  const whatsappNumber = settings.whatsapp_number || SITE_CONFIG.whatsappNumber;

  const waHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `${dict.booking.whatsappTemplate.quickAsk} (${copy.title})`,
  )}`;
  const hourUnit = locale === "ru" ? "ч" : locale === "ka" ? "სთ" : "h";
  const allRoutesLabel =
    locale === "ru" ? "Все маршруты" : locale === "ka" ? "ყველა მარშრუტი" : "All routes";
  const relatedHeading =
    locale === "ru"
      ? "Другие маршруты по Грузии"
      : locale === "ka"
        ? "სხვა მარშრუტები საქართველოში"
        : "Related Chauffeur Routes in Georgia";

  const jsonLd = buildRouteServiceSchema(locale, guide, settings, vehicles);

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
        localeHrefPrefix={`/routes/${slug}`}
      />

      <main id="main-content" tabIndex={-1}>
        <section className="relative overflow-hidden border-b border-white/10 py-14 sm:py-20">
          <Image
            src={guide.image}
            alt={copy.imageAlt}
            fill
            priority
            sizes="100vw"
            quality={80}
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-ink)] via-[var(--color-ink)]/85 to-[var(--color-ink)]/45" />

          <div className="relative mx-auto max-w-[1280px] px-4 sm:px-8">
            <Link
              href={`/${locale}#destinations`}
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[var(--color-accent-light)] hover:opacity-80"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {allRoutesLabel}
            </Link>

            <p className="mt-6 text-xs font-medium text-[var(--color-accent-light)]">
              {copy.eyebrow}
            </p>
            <h1 className="mt-3 max-w-3xl font-display text-3xl leading-[1.1] font-medium sm:text-5xl">
              {copy.title}
            </h1>
            <p className="mt-4 max-w-[64ch] text-base leading-relaxed text-[var(--color-ink-secondary-dark)] sm:text-lg">
              {copy.lede}
            </p>

            <div className="mt-8 grid border border-white/15 bg-[var(--color-ink-elevated)]/95 sm:grid-cols-3">
              {copy.facts.map((fact, idx) => (
                <div
                  key={fact.label}
                  className={`p-5 ${idx < 2 ? "border-b border-white/10 sm:border-r sm:border-b-0" : ""}`}
                >
                  <p className="text-xs font-medium text-[var(--color-accent-light)]">{fact.label}</p>
                  <p className="mt-1.5 text-sm text-[var(--color-ink-light)]">{fact.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href={`/${locale}#book`}
                className="btn-primary inline-flex h-12 items-center px-8 text-sm font-medium"
              >
                {copy.ctaLabel}
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 border border-white/25 bg-[var(--color-ink)]/80 px-6 text-sm font-medium text-[var(--color-ink-light)] transition-colors hover:border-[var(--color-accent-light)] hover:text-[var(--color-accent-light)]"
              >
                <MessageCircle className="h-4 w-4 text-[var(--color-accent-light)]" aria-hidden="true" />
                <span translate="no">WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1280px] gap-12 px-4 py-16 sm:px-8 sm:py-20 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            {copy.sections.map((sec) => (
              <article key={sec.heading} className="border-b border-white/10 pb-8">
                <h2 className="font-display text-2xl font-medium text-[var(--color-ink-light)] sm:text-3xl">
                  {sec.heading}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-secondary-dark)] sm:text-base">
                  {sec.body}
                </p>
              </article>
            ))}

            <section className="border-b border-white/10 pb-10">
              <h2 className="font-display text-2xl font-medium text-[var(--color-ink-light)] sm:text-3xl">
                {copy.itineraryHeading}
              </h2>
              <ol className="mt-6 divide-y divide-white/10 border-l-2 border-l-[var(--color-accent)] pl-5">
                {copy.itinerary.map((item, idx) => (
                  <li key={item.stop} className="py-4 first:pt-1 last:pb-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-display text-lg font-medium text-[var(--color-ink-light)] sm:text-xl">
                        {String(idx + 1).padStart(2, "0")}. {item.stop}
                      </span>
                      <span className="font-mono-tabular text-xs text-[var(--color-accent-light)]">
                        {item.timing}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted-dark)]">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2 className="font-display text-2xl font-medium text-[var(--color-ink-light)] sm:text-3xl">
                {copy.faqHeading}
              </h2>
              <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
                {copy.faqs.map((faq) => (
                  <div key={faq.q} className="py-5">
                    <h3 className="text-base font-medium text-[var(--color-ink-light)]">{faq.q}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted-dark)]">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href={`/${locale}#book`}
                className="btn-primary inline-flex h-12 items-center px-8 text-sm font-medium"
              >
                {copy.ctaLabel}
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 border border-white/25 px-6 text-sm font-medium text-[var(--color-ink-light)] transition-colors hover:border-[var(--color-accent-light)] hover:text-[var(--color-accent-light)]"
              >
                <MessageCircle className="h-4 w-4 text-[var(--color-accent-light)]" aria-hidden="true" />
                <span translate="no">WhatsApp</span>
              </a>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-24 border border-white/15 bg-[var(--color-ink-elevated)] p-6 sm:p-8">
              <p className="text-xs font-medium text-[var(--color-accent-light)]">
                {dict.pricing.eyebrow}
              </p>
              <div className="mt-5 divide-y divide-white/10 border-t border-white/10">
                {vehicles.map((v) => {
                  const category =
                    locale === "ru" ? v.category_ru : locale === "ka" ? v.category_ka : v.category_en;
                  return (
                    <div key={v.id} className="py-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <div>
                          <p className="font-display text-xl text-[var(--color-ink-light)]">
                            {v.year} {v.name}
                          </p>
                          <p className="text-xs text-[var(--color-ink-muted-dark)]">{category}</p>
                        </div>
                        <span className="font-mono-tabular shrink-0 text-xs text-[var(--color-ink-muted-dark)]">
                          {v.passengers} {dict.fleet.pax} · {v.luggage} {dict.fleet.bags}
                        </span>
                      </div>
                      <p className="font-mono-tabular mt-1.5 text-xs text-[var(--color-ink-secondary-dark)]">
                        TBS: <span className="text-[var(--color-accent-light)]"><PriceText gel={v.airport_gel} /></span> · {dict.fleet.dayLabel}:{" "}
                        <PriceText gel={v.day_gel} /> · +<PriceText gel={v.extra_hour_gel} />/{hourUnit}
                      </p>
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 text-xs text-[var(--color-ink-dim-dark)]">
                {formatPaymentMethods(settings.payment_methods, locale)} · {settings.phone_display}
              </p>
            </div>
          </aside>
        </section>

        <section className="border-t border-white/10 bg-[var(--color-ink)] py-14">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <h2 className="font-display text-2xl font-medium text-[var(--color-ink-light)] sm:text-3xl">
              {relatedGuidesHeading}
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {relatedBlogArticles.map((art) => {
                const artCopy = art.content[locale];
                return (
                  <Link
                    key={art.slug}
                    href={`/${locale}/blog/${art.slug}`}
                    className="group flex flex-col justify-between border border-white/15 bg-[var(--color-ink-elevated)] p-6 transition-colors hover:border-[var(--color-accent-light)]"
                  >
                    <div>
                      <p className="text-xs font-medium text-[var(--color-accent-light)]">
                        {artCopy.category}
                      </p>
                      <h3 className="mt-2 font-display text-xl text-[var(--color-ink-light)] group-hover:text-[var(--color-accent-light)]">
                        {artCopy.headline}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--color-ink-muted-dark)]">
                        {artCopy.answerFirst}
                      </p>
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

        <section className="border-t border-white/10 bg-[var(--color-ink-elevated)] py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <h2 className="font-display text-3xl font-medium text-[var(--color-ink-light)]">
              {relatedHeading}
            </h2>
            <ul className="mt-8 divide-y divide-white/12 border-y border-white/12">
              {relatedRoutes.map((rel) => {
                const relCopy = rel.content[locale];
                return (
                  <li key={rel.slug}>
                    <Link
                      href={`/${locale}/routes/${rel.slug}`}
                      className="group flex min-h-[56px] flex-wrap items-center justify-between gap-4 py-4 transition-colors"
                    >
                      <div>
                        <p className="text-xs font-medium text-[var(--color-accent-light)]">
                          {relCopy.eyebrow}
                        </p>
                        <h3 className="mt-1 font-display text-xl text-[var(--color-ink-light)] group-hover:text-[var(--color-accent-light)]">
                          {relCopy.title}
                        </h3>
                      </div>
                      <span className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[var(--color-accent-light)]">
                        {relCopy.ctaLabel}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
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
