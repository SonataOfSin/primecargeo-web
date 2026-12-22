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
    <div className="pcg-shell">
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
        <section className="border-b border-[var(--color-line)] bg-[var(--color-cream)] pt-[112px] pb-12 sm:pt-[140px] sm:pb-16">
          <div className="pcg-container">
            <Link
              href={`/${locale}/fleet#destinations`}
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-extrabold text-[#b5ada0] transition-colors hover:text-[var(--color-ink-dark)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {allRoutesLabel}
            </Link>

            <p className="pcg-eyebrow mt-5">{copy.eyebrow}</p>
            <h1 className="font-display mt-4 max-w-3xl text-3xl leading-[1.06] font-semibold tracking-[-0.04em] text-[var(--color-ink-dark)] sm:text-5xl">
              {copy.title}
            </h1>
            <p className="mt-4 max-w-[64ch] text-base leading-[1.75] text-[var(--color-ink-muted-light)] sm:text-lg">
              {copy.lede}
            </p>

            <div className="mt-8 grid overflow-hidden rounded-[18px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] sm:grid-cols-3">
              {copy.facts.map((fact, idx) => (
                <div
                  key={fact.label}
                  className={`p-5 ${idx < 2 ? "border-b border-[var(--color-line)] sm:border-r sm:border-b-0" : ""}`}
                >
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#c5a059]">
                    {fact.label}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[var(--color-ink-dark)]">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3.5">
              <Link
                href={`/${locale}#book`}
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

            <div className="relative mt-8 aspect-[16/8] overflow-hidden rounded-[22px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)]">
              <Image
                src={guide.image}
                alt={copy.imageAlt}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                quality={82}
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section className="pcg-container grid gap-12 py-14 sm:py-20 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            {copy.sections.map((sec) => (
              <article key={sec.heading} className="border-b border-[var(--color-line)] pb-8">
                <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--color-ink-dark)] sm:text-3xl">
                  {sec.heading}
                </h2>
                <p className="mt-4 text-base leading-[1.8] text-[#d4ccbe]">
                  {sec.body}
                </p>
              </article>
            ))}

            <section className="border-b border-[var(--color-line)] pb-10">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--color-ink-dark)] sm:text-3xl">
                {copy.itineraryHeading}
              </h2>
              <ol className="mt-6 divide-y divide-[var(--color-line)] border-l-2 border-l-[var(--color-accent-on-light)] pl-5">
                {copy.itinerary.map((item, idx) => (
                  <li key={item.stop} className="py-4 first:pt-1 last:pb-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-display text-lg font-semibold text-[var(--color-ink-dark)] sm:text-xl">
                        {String(idx + 1).padStart(2, "0")}. {item.stop}
                      </span>
                      <span className="font-mono-tabular text-xs font-bold text-[var(--color-accent-on-light)]">
                        {item.timing}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-[1.7] text-[var(--color-ink-muted-light)]">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--color-ink-dark)] sm:text-3xl">
                {copy.faqHeading}
              </h2>
              <div className="mt-6 divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
                {copy.faqs.map((faq) => (
                  <div key={faq.q} className="py-5">
                    <h3 className="text-base font-bold text-[var(--color-ink-dark)]">{faq.q}</h3>
                    <p className="mt-2 text-sm leading-[1.8] text-[var(--color-ink-muted-light)]">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                href={`/${locale}#book`}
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

          <aside className="lg:col-span-5">
            <div className="sticky top-28 rounded-[22px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] p-6 shadow-[var(--shadow-soft)] sm:p-8">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#c5a059]">
                {dict.pricing.eyebrow}
              </p>
              <div className="mt-4 divide-y divide-[var(--color-line)] border-t border-[var(--color-line)]">
                {vehicles.map((v) => {
                  const category =
                    locale === "ru" ? v.category_ru : locale === "ka" ? v.category_ka : v.category_en;
                  return (
                    <div key={v.id} className="py-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <div>
                          <p className="font-display text-lg font-bold text-[var(--color-ink-dark)]">
                            {v.year} {v.name}
                          </p>
                          <p className="text-xs text-[var(--color-ink-muted-light)]">{category}</p>
                        </div>
                        <span className="font-mono-tabular shrink-0 text-xs font-semibold text-[#b5ada0]">
                          {v.passengers} {dict.fleet.pax} · {v.luggage} {dict.fleet.bags}
                        </span>
                      </div>
                      <p className="font-mono-tabular mt-1.5 text-xs font-semibold text-[#d4ccbe]">
                        TBS: <span className="text-[var(--color-accent-on-light)]"><PriceText gel={v.airport_gel} /></span> · {dict.fleet.dayLabel}:{" "}
                        <PriceText gel={v.day_gel} /> · +<PriceText gel={v.extra_hour_gel} />/{hourUnit}
                      </p>
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[var(--color-ink-muted-light)]">
                {formatPaymentMethods(settings.payment_methods, locale)} · {settings.phone_display}
              </p>
            </div>
          </aside>
        </section>

        <section className="border-t border-[var(--color-line)] bg-[var(--color-cream)] py-14">
          <div className="pcg-container">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--color-ink-dark)] sm:text-3xl">
              {relatedGuidesHeading}
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {relatedBlogArticles.map((art) => {
                const artCopy = art.content[locale];
                return (
                  <Link
                    key={art.slug}
                    href={`/${locale}/blog/${art.slug}`}
                    className="group flex flex-col justify-between rounded-[22px] border border-[var(--color-line)] bg-[var(--color-paper)] p-6 transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-1 hover:border-[#c5a059] hover:shadow-[var(--shadow-soft)]"
                  >
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#c5a059]">
                        {artCopy.category}
                      </p>
                      <h3 className="font-display mt-2 text-xl font-bold text-[var(--color-ink-dark)]">
                        {artCopy.headline}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--color-ink-muted-light)]">
                        {artCopy.answerFirst}
                      </p>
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

        <section className="border-t border-[var(--color-line)] bg-[var(--color-paper)] py-16">
          <div className="pcg-container">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--color-ink-dark)] sm:text-3xl">
              {relatedHeading}
            </h2>
            <ul className="mt-6 divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
              {relatedRoutes.map((rel) => {
                const relCopy = rel.content[locale];
                return (
                  <li key={rel.slug}>
                    <Link
                      href={`/${locale}/routes/${rel.slug}`}
                      className="group flex min-h-[56px] flex-wrap items-center justify-between gap-4 py-5 transition-colors"
                    >
                      <div>
                        <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#c5a059]">
                          {relCopy.eyebrow}
                        </p>
                        <h3 className="font-display mt-1 text-xl font-bold text-[var(--color-ink-dark)] group-hover:text-[var(--color-accent-on-light)]">
                          {relCopy.title}
                        </h3>
                      </div>
                      <span className="pcg-link-arrow text-[var(--color-ink-dark)]">
                        <span>{relCopy.ctaLabel}</span>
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
