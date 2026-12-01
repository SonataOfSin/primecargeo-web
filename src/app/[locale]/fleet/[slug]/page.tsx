import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Briefcase, Check, MessageCircle, Users } from "lucide-react";
import { Footer } from "@/components/FormsAndFooter";
import { SITE_CONFIG } from "@/lib/config";
import { getSiteSettings } from "@/lib/db";
import { FLEET_PAGES, getFleetPage } from "@/lib/fleet-pages";
import { formatPaymentMethods, getDictionary, isValidLocale, LOCALE_META, LOCALES } from "@/lib/i18n";
import { ROUTE_GUIDES } from "@/lib/routes-content";
import { buildFleetVehicleSchema, serializeJsonLd } from "@/lib/schema";

export const revalidate = 3600;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    FLEET_PAGES.map((fleet) => ({ locale, slug: fleet.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const fleet = getFleetPage(slug);
  if (!fleet) return {};

  const copy = fleet.content[locale];
  const url = `${SITE_CONFIG.siteUrl}/${locale}/fleet/${slug}`;

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_CONFIG.siteUrl}/en/fleet/${slug}`,
        ru: `${SITE_CONFIG.siteUrl}/ru/fleet/${slug}`,
        ka: `${SITE_CONFIG.siteUrl}/ka/fleet/${slug}`,
        "x-default": `${SITE_CONFIG.siteUrl}/en/fleet/${slug}`,
      },
    },
    openGraph: {
      type: "website",
      locale: LOCALE_META[locale].ogLocale,
      url,
      siteName: SITE_CONFIG.brandName,
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [
        {
          url: `${SITE_CONFIG.siteUrl}${fleet.image}`,
          width: 1264,
          height: 848,
          alt: copy.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [`${SITE_CONFIG.siteUrl}${fleet.image}`],
    },
  };
}

export default async function FleetModelPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const fleet = getFleetPage(slug);
  if (!fleet) notFound();

  const copy = fleet.content[locale];
  const dict = getDictionary(locale);
  const settings = getSiteSettings();
  const otherFleet = FLEET_PAGES.filter((f) => f.slug !== slug);
  const topRoutes = ROUTE_GUIDES.slice(0, 3);
  const hourUnit = locale === "ru" ? "ч" : locale === "ka" ? "სთ" : "h";

  const waHref = `https://wa.me/${settings.whatsapp_number || SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `${dict.booking.whatsappTemplate.quickAsk} (${fleet.vehicleName})`,
  )}`;

  const jsonLd = buildFleetVehicleSchema({
    locale,
    slug,
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: fleet.image,
    settings,
    vehicleName: fleet.vehicleName,
    airportGel: fleet.airportGel,
  });

  const tariffHeading =
    locale === "ru"
      ? "Фиксированные тарифы (GEL)"
      : locale === "ka"
        ? "ფიქსირებული ტარიფები (GEL)"
        : "Fixed Vehicle Tariffs (GEL)";

  const otherFleetHeading =
    locale === "ru"
      ? "Другие модели автопарка"
      : locale === "ka"
        ? "ავტოპარკის სხვა მოდელები"
        : "Explore Other Mercedes-Benz Models";

  const routesHeading =
    locale === "ru"
      ? "Популярные маршруты из Тбилиси"
      : locale === "ka"
        ? "პოპულარული მარშრუტები თბილისიდან"
        : "Popular Routes with This Vehicle";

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
                href={`/${loc}/fleet/${slug}`}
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
        <section className="border-b border-white/10 py-14 sm:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
            <Link
              href={`/${locale}#fleet`}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[var(--color-gold)] hover:opacity-80"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {dict.privacy.backHome}
            </Link>

            <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--color-gold)]">
                  {copy.eyebrow}
                </p>
                <h1 className="mt-3 font-display text-4xl leading-[1.08] font-normal sm:text-5xl">
                  {copy.title}
                </h1>
                <p className="mt-5 text-base leading-relaxed text-[var(--color-ink-secondary-dark)]">
                  {copy.lede}
                </p>

                <div className="font-mono-tabular mt-6 flex flex-wrap items-center gap-6 border-y border-white/10 py-4 text-xs text-[var(--color-ink-secondary-dark)]">
                  <span className="inline-flex items-center gap-2">
                    <Users className="h-4 w-4 text-[var(--color-gold)]" aria-hidden="true" />
                    {fleet.passengers} {dict.fleet.pax}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-[var(--color-gold)]" aria-hidden="true" />
                    {fleet.luggage} {dict.fleet.bags}
                  </span>
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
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

              <div className="relative aspect-[16/10] overflow-hidden border border-white/15 bg-[var(--color-onyx-elevated)] lg:col-span-6">
                <Image
                  src={fleet.image}
                  alt={copy.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={82}
                  className="object-cover"
                />
              </div>
            </div>

            <div className="mt-12 grid border border-white/15 bg-[var(--color-onyx-elevated)] sm:grid-cols-3">
              {copy.specs.map((spec, idx) => (
                <div
                  key={spec.label}
                  className={`p-5 ${idx < 2 ? "border-b border-white/10 sm:border-r sm:border-b-0" : ""}`}
                >
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-gold)]">
                    {spec.label}
                  </p>
                  <p className="mt-1.5 text-sm text-[var(--color-ink-light)]">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1200px] gap-12 px-4 py-16 sm:px-8 lg:grid-cols-12">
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

            <div>
              <h2 className="font-display text-2xl font-normal text-[var(--color-ink-light)] sm:text-3xl">
                {copy.idealForHeading}
              </h2>
              <ul className="mt-5 space-y-3">
                {copy.idealFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[var(--color-ink-secondary-dark)] sm:text-base">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--color-gold)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 pt-8">
              <h2 className="font-display text-2xl font-normal text-[var(--color-ink-light)] sm:text-3xl">
                FAQ
              </h2>
              <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
                {copy.faqs.map((faq) => (
                  <div key={faq.q} className="py-4">
                    <h3 className="text-base font-medium text-[var(--color-ink-light)]">{faq.q}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted-dark)]">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-8 lg:col-span-5">
            <div className="border border-white/15 bg-[var(--color-onyx-elevated)] p-6 sm:p-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--color-gold)]">
                {tariffHeading}
              </p>
              <dl className="mt-5 divide-y divide-white/10 border-t border-white/10 text-sm">
                <div className="flex justify-between py-3.5">
                  <dt className="text-[var(--color-ink-muted-dark)]">{dict.fleet.airportLabel}</dt>
                  <dd className="font-mono-tabular font-medium text-[var(--color-gold)]">
                    {fleet.airportGel.toLocaleString("en-US")} ₾
                  </dd>
                </div>
                <div className="flex justify-between py-3.5">
                  <dt className="text-[var(--color-ink-muted-dark)]">{dict.pricing.columns.hourly}</dt>
                  <dd className="font-mono-tabular text-[var(--color-ink-light)]">
                    {fleet.hourlyGel.toLocaleString("en-US")} ₾/{hourUnit}
                  </dd>
                </div>
                <div className="flex justify-between py-3.5">
                  <dt className="text-[var(--color-ink-muted-dark)]">
                    {dict.fleet.dayLabel} ({dict.fleet.dayHours})
                  </dt>
                  <dd className="font-mono-tabular text-[var(--color-ink-light)]">
                    {fleet.dayGel.toLocaleString("en-US")} ₾
                  </dd>
                </div>
                <div className="flex justify-between py-3.5">
                  <dt className="text-[var(--color-ink-muted-dark)]">{dict.pricing.columns.extraHour}</dt>
                  <dd className="font-mono-tabular text-[var(--color-ink-light)]">
                    +{fleet.extraHourGel.toLocaleString("en-US")} ₾/{hourUnit}
                  </dd>
                </div>
              </dl>
              <p className="mt-4 text-xs text-[var(--color-ink-dim-dark)]">
                {formatPaymentMethods(settings.payment_methods, locale)} · {settings.phone_display}
              </p>
            </div>

            <div className="border border-white/15 bg-[var(--color-onyx-elevated)] p-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--color-gold)]">
                {routesHeading}
              </p>
              <ul className="mt-4 space-y-3">
                {topRoutes.map((route) => (
                  <li key={route.slug}>
                    <Link
                      href={`/${locale}/routes/${route.slug}`}
                      className="flex items-center justify-between border border-white/10 bg-[var(--color-onyx)] px-4 py-3 text-xs text-[var(--color-ink-secondary-dark)] transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
                    >
                      <span>{route.content[locale].title}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        <section className="border-t border-white/10 bg-[var(--color-onyx-elevated)] py-16">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
            <h2 className="font-display text-3xl font-normal text-[var(--color-ink-light)]">
              {otherFleetHeading}
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {otherFleet.map((other) => (
                <Link
                  key={other.slug}
                  href={`/${locale}/fleet/${other.slug}`}
                  className="group border border-white/15 bg-[var(--color-onyx)] p-6 transition-colors hover:border-[var(--color-gold)]"
                >
                  <p className="font-mono-tabular text-xs text-[var(--color-gold)]">
                    TBS: {other.airportGel} ₾ · {other.passengers} {dict.fleet.pax}
                  </p>
                  <h3 className="mt-2 font-display text-2xl text-[var(--color-ink-light)] group-hover:text-[var(--color-gold)]">
                    {other.vehicleName}
                  </h3>
                  <p className="mt-2 text-xs text-[var(--color-ink-muted-dark)]">
                    {other.content[locale].eyebrow}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer locale={locale} dict={dict} settings={settings} />
    </div>
  );
}
