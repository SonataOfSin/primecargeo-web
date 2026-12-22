import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Briefcase, Check, MessageCircle, Users } from "lucide-react";
import { Footer } from "@/components/Footer";
import { FleetGallery } from "@/components/FleetGallery";
import { LazyFloatingActions } from "@/components/LazyBelowFold";
import { Navbar } from "@/components/Navbar";
import { PriceText } from "@/components/SiteStateProvider";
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
          width: 1600,
          height: 1000,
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
  const allVehiclesLabel =
    locale === "ru" ? "Весь автопарк" : locale === "ka" ? "ყველა ავტომობილი" : "All vehicles";
  const whatsappNumber = settings.whatsapp_number || SITE_CONFIG.whatsappNumber;

  const waHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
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
    hourlyGel: fleet.hourlyGel,
    dayGel: fleet.dayGel,
    faqs: copy.faqs,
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
    <div className="pcg-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <Navbar
        locale={locale}
        navLabels={dict.nav}
        announcement={settings.announcement_enabled ? settings.announcement_text : undefined}
        localeHrefPrefix={`/fleet/${slug}`}
      />

      <main id="main-content" tabIndex={-1}>
        <section className="border-b border-[var(--color-line)] bg-[var(--color-cream)] pt-[112px] pb-12 sm:pt-[140px] sm:pb-16">
          <div className="pcg-container">
            <Link
              href={`/${locale}/fleet`}
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-extrabold text-[#b5ada0] transition-colors hover:text-[var(--color-ink-dark)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {allVehiclesLabel}
            </Link>

            <div className="mt-5 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="pcg-eyebrow">{copy.eyebrow}</p>
                <h1 className="font-display mt-4 text-3xl leading-[1.06] font-semibold tracking-[-0.04em] text-[var(--color-ink-dark)] sm:text-5xl">
                  {copy.title}
                </h1>
                <p className="mt-5 text-base leading-[1.75] text-[var(--color-ink-muted-light)]">
                  {copy.lede}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] bg-[var(--color-paper)] px-3.5 py-1.5 text-xs font-bold text-[#b5ada0]">
                    <Users className="h-3.5 w-3.5 text-[var(--color-accent-on-light)]" aria-hidden="true" />
                    {fleet.passengers} {dict.fleet.pax}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] bg-[var(--color-paper)] px-3.5 py-1.5 text-xs font-bold text-[#b5ada0]">
                    <Briefcase className="h-3.5 w-3.5 text-[var(--color-accent-on-light)]" aria-hidden="true" />
                    {fleet.luggage} {dict.fleet.bags}
                  </span>
                </div>

                <div className="mt-8 flex flex-wrap gap-3.5">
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

              <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] lg:col-span-6">
                <Image
                  src={fleet.image}
                  alt={copy.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={82}
                  className="object-cover"
                />
                <span className="font-mono-tabular pointer-events-none absolute top-3.5 left-3.5 z-10 rounded-full bg-[#060607]/90 px-3.5 py-1.5 text-xs font-bold text-white">
                  {fleet.vehicleName}
                </span>
              </div>
            </div>

            <div className="mt-10 grid overflow-hidden rounded-[18px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] sm:grid-cols-3">
              {copy.specs.map((spec, idx) => (
                <div
                  key={spec.label}
                  className={`p-5 ${idx < 2 ? "border-b border-[var(--color-line)] sm:border-r sm:border-b-0" : ""}`}
                >
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#c5a059]">
                    {spec.label}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[var(--color-ink-dark)]">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FleetGallery
          heading={fleet.galleryHeading[locale]}
          vehicleName={fleet.vehicleName}
          locale={locale}
          items={fleet.gallery.map((item) => ({
            src: item.src,
            caption: item.caption[locale],
            alt: item.alt[locale],
          }))}
        />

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

            <div>
              <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--color-ink-dark)] sm:text-3xl">
                {copy.idealForHeading}
              </h2>
              <ul className="mt-5 space-y-3">
                {copy.idealFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base font-medium text-[#d4ccbe]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent-on-light)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--color-line)] pt-8">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--color-ink-dark)] sm:text-3xl">
                FAQ
              </h2>
              <div className="mt-5 divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
                {copy.faqs.map((faq) => (
                  <div key={faq.q} className="py-5">
                    <h3 className="text-base font-bold text-[var(--color-ink-dark)]">{faq.q}</h3>
                    <p className="mt-2 text-sm leading-[1.8] text-[var(--color-ink-muted-light)]">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] p-6 shadow-[var(--shadow-soft)] sm:p-8">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#c5a059]">
                {tariffHeading}
              </p>
              <dl className="mt-4 divide-y divide-[var(--color-line)] border-t border-[var(--color-line)] text-sm">
                <div className="flex justify-between py-3.5">
                  <dt className="text-[var(--color-ink-muted-light)]">{dict.fleet.airportLabel}</dt>
                  <dd className="font-mono-tabular font-bold text-[var(--color-accent-on-light)]">
                    <PriceText gel={fleet.airportGel} />
                  </dd>
                </div>
                <div className="flex justify-between py-3.5">
                  <dt className="text-[var(--color-ink-muted-light)]">{dict.pricing.columns.hourly}</dt>
                  <dd className="font-mono-tabular font-semibold text-[var(--color-ink-dark)]">
                    <PriceText gel={fleet.hourlyGel} />/{hourUnit}
                  </dd>
                </div>
                <div className="flex justify-between py-3.5">
                  <dt className="text-[var(--color-ink-muted-light)]">
                    {dict.fleet.dayLabel} ({dict.fleet.dayHours})
                  </dt>
                  <dd className="font-mono-tabular font-bold text-[var(--color-ink-dark)]">
                    <PriceText gel={fleet.dayGel} />
                  </dd>
                </div>
                <div className="flex justify-between py-3.5">
                  <dt className="text-[var(--color-ink-muted-light)]">{dict.pricing.columns.extraHour}</dt>
                  <dd className="font-mono-tabular font-semibold text-[var(--color-ink-dark)]">
                    +<PriceText gel={fleet.extraHourGel} />/{hourUnit}
                  </dd>
                </div>
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-[var(--color-ink-muted-light)]">
                {formatPaymentMethods(settings.payment_methods, locale)} · {settings.phone_display}
              </p>
            </div>

            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] p-6">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#c5a059]">
                {routesHeading}
              </p>
              <ul className="mt-4 grid gap-2.5">
                {topRoutes.map((route) => (
                  <li key={route.slug}>
                    <Link
                      href={`/${locale}/routes/${route.slug}`}
                      className="flex min-h-[46px] items-center justify-between gap-3 rounded-[14px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] px-4 py-3 text-sm font-bold text-[var(--color-ink-dark)] transition-[border-color,transform] duration-200 hover:translate-x-1 hover:border-[#c5a059]"
                    >
                      <span>{route.content[locale].title}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        <section className="border-t border-[var(--color-line)] bg-[var(--color-cream)] py-16">
          <div className="pcg-container">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--color-ink-dark)] sm:text-3xl">
              {otherFleetHeading}
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {otherFleet.map((other) => (
                <Link
                  key={other.slug}
                  href={`/${locale}/fleet/${other.slug}`}
                  className="group rounded-[20px] border border-[var(--color-line)] bg-[var(--color-paper)] p-6 transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-1 hover:border-[#c5a059] hover:shadow-[var(--shadow-soft)]"
                >
                  <p className="font-mono-tabular text-xs font-bold text-[var(--color-accent-on-light)]">
                    TBS: <PriceText gel={other.airportGel} /> · {other.passengers} {dict.fleet.pax}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-semibold text-[var(--color-ink-dark)]">
                    {other.vehicleName}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-[var(--color-ink-muted-light)]">
                    {other.content[locale].eyebrow}
                  </p>
                </Link>
              ))}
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
