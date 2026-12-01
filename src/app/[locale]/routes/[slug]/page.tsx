import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { Footer } from "@/components/FormsAndFooter";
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

  const waHref = `https://wa.me/${settings.whatsapp_number || SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `${dict.booking.whatsappTemplate.quickAsk} (${copy.title})`,
  )}`;
  const hourUnit = locale === "ru" ? "ч" : locale === "ka" ? "სთ" : "h";
  const relatedHeading =
    locale === "ru"
      ? "Другие маршруты по Грузии"
      : locale === "ka"
        ? "სხვა მარშრუტები საქართველოში"
        : "Related Chauffeur Routes in Georgia";

  const jsonLd = buildRouteServiceSchema(locale, guide, settings, vehicles);

  return (
    <div className="min-h-screen bg-[var(--color-onyx)] text-[var(--color-ink-light)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <header className="border-b border-white/10 bg-[var(--color-onyx)]/95">
        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-4 sm:px-8">
          <Link href={`/${locale}`} className="font-display text-2xl font-semibold tracking-[-0.02em]">
            PrimeCar<span className="text-[var(--color-gold)]">Geo</span>
          </Link>

          <nav className="hidden items-center gap-6 text-xs text-[var(--color-ink-secondary-dark)] md:flex">
            <Link href={`/${locale}#fleet`} className="hover:text-[var(--color-gold)]">
              {dict.nav.fleet}
            </Link>
            <Link href={`/${locale}#destinations`} className="hover:text-[var(--color-gold)]">
              {dict.nav.destinations}
            </Link>
            <Link href={`/${locale}/about`} className="hover:text-[var(--color-gold)]">
              {dict.nav.about}
            </Link>
            <Link href={`/${locale}/contact`} className="hover:text-[var(--color-gold)]">
              {dict.nav.contact}
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            {LOCALES.map((loc) => (
              <Link
                key={loc}
                href={`/${loc}/routes/${slug}`}
                className={`border px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] ${
                  loc === locale
                    ? "border-[var(--color-ink-light)] bg-[var(--color-ink-light)] text-[var(--color-onyx)]"
                    : "border-white/15 text-[var(--color-ink-muted-dark)] hover:text-[var(--color-ink-light)]"
                }`}
              >
                {LOCALE_META[loc].short}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-white/10 py-20 sm:py-28">
          <Image
            src={guide.image}
            alt={copy.imageAlt}
            fill
            priority
            sizes="100vw"
            quality={80}
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-onyx)] via-[var(--color-onyx)]/75 to-[var(--color-onyx)]/80" />

          <div className="relative mx-auto max-w-[1100px] px-4 sm:px-8">
            <Link
              href={`/${locale}#destinations`}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[var(--color-gold)] hover:opacity-80"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {dict.privacy.backHome}
            </Link>

            <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--color-gold)]">
              {copy.eyebrow}
            </p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.08] font-normal sm:text-6xl">
              {copy.title}
            </h1>
            <p className="mt-5 max-w-[64ch] text-base leading-relaxed text-[var(--color-ink-secondary-dark)] sm:text-lg">
              {copy.lede}
            </p>

            <div className="mt-10 grid border border-white/15 bg-[var(--color-onyx-elevated)]/90 sm:grid-cols-3">
              {copy.facts.map((fact, idx) => (
                <div
                  key={fact.label}
                  className={`p-5 ${idx < 2 ? "border-b border-white/10 sm:border-r sm:border-b-0" : ""}`}
                >
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-gold)]">{fact.label}</p>
                  <p className="mt-1.5 text-sm text-[var(--color-ink-light)]">{fact.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1100px] gap-12 px-4 py-16 sm:px-8 sm:py-20 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            {copy.sections.map((sec) => (
              <article key={sec.heading} className="border-b border-white/10 pb-8">
                <h2 className="font-display text-2xl font-normal text-[var(--color-ink-light)] sm:text-3xl">
                  {sec.heading}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-secondary-dark)] sm:text-base">
                  {sec.body}
                </p>
              </article>
            ))}

            <section className="border-b border-white/10 pb-10">
              <h2 className="font-display text-2xl font-normal text-[var(--color-ink-light)] sm:text-3xl">
                {copy.itineraryHeading}
              </h2>
              <ol className="mt-6 space-y-4">
                {copy.itinerary.map((item, idx) => (
                  <li
                    key={item.stop}
                    className="border border-white/10 bg-[var(--color-onyx-elevated)] p-5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-display text-xl text-[var(--color-ink-light)]">
                        {String(idx + 1).padStart(2, "0")}. {item.stop}
                      </span>
                      <span className="font-mono-tabular text-xs text-[var(--color-gold)]">
                        {item.timing}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted-dark)]">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2 className="font-display text-2xl font-normal text-[var(--color-ink-light)] sm:text-3xl">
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
                className="btn-gold inline-flex h-12 items-center px-8 text-xs font-semibold uppercase tracking-[0.18em]"
              >
                {copy.ctaLabel}
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 border border-white/25 px-6 text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-ink-light)] transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
              >
                <MessageCircle className="h-4 w-4 text-[var(--color-gold)]" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-8 border border-white/15 bg-[var(--color-onyx-elevated)] p-6 sm:p-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--color-gold)]">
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
                          <p className="text-[11px] text-[var(--color-ink-muted-dark)]">{category}</p>
                        </div>
                        <span className="font-mono-tabular shrink-0 text-xs text-[var(--color-ink-muted-dark)]">
                          {v.passengers} {dict.fleet.pax} · {v.luggage} {dict.fleet.bags}
                        </span>
                      </div>
                      <p className="font-mono-tabular mt-1.5 text-xs text-[var(--color-ink-secondary-dark)]">
                        TBS: <span className="text-[var(--color-gold)]">{v.airport_gel} ₾</span> · {dict.fleet.dayLabel}:{" "}
                        {v.day_gel.toLocaleString("en-US")} ₾ · +{v.extra_hour_gel} ₾/{hourUnit}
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

        <section className="border-t border-white/10 bg-[var(--color-onyx-elevated)] py-16">
          <div className="mx-auto max-w-[1100px] px-4 sm:px-8">
            <h2 className="font-display text-3xl font-normal text-[var(--color-ink-light)]">
              {relatedHeading}
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedRoutes.map((rel) => {
                const relCopy = rel.content[locale];
                return (
                  <Link
                    key={rel.slug}
                    href={`/${locale}/routes/${rel.slug}`}
                    className="group flex flex-col justify-between border border-white/15 bg-[var(--color-onyx)] p-6 transition-colors hover:border-[var(--color-gold)]"
                  >
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-gold)]">
                        {relCopy.eyebrow}
                      </p>
                      <h3 className="mt-2 font-display text-xl text-[var(--color-ink-light)] group-hover:text-[var(--color-gold)]">
                        {relCopy.title}
                      </h3>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs text-[var(--color-gold)]">
                      {relCopy.ctaLabel}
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
    </div>
  );
}
