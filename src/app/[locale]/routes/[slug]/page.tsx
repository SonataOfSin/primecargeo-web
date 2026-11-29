import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { parsePhoneNumbers, SITE_CONFIG } from "@/lib/config";
import { getSiteSettings, listFleet } from "@/lib/db";
import { formatPaymentMethods, getDictionary, isValidLocale, LOCALE_META, LOCALES } from "@/lib/i18n";
import { getRouteGuide, ROUTE_GUIDES } from "@/lib/routes-content";

export const dynamic = "force-dynamic";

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
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [{ url: `${SITE_CONFIG.siteUrl}${guide.image}`, width: 1920, height: 1080 }],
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

  const waHref = `https://wa.me/${settings.whatsapp_number || SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `${dict.booking.whatsappTemplate.quickAsk} (${copy.title})`,
  )}`;
  const hourUnit = locale === "ru" ? "ч" : locale === "ka" ? "სთ" : "h";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: copy.title,
    description: copy.metaDescription,
    provider: {
      "@type": "LimousineService",
      name: SITE_CONFIG.brandName,
      telephone: parsePhoneNumbers(settings.phone_display)[0]?.display || settings.phone_display,
      email: settings.contact_email,
    },
    areaServed: "Georgia",
  };

  return (
    <div className="min-h-screen bg-[#0D0C0A] text-[#F6F2EB]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <header className="border-b border-white/10 bg-[#0D0C0A]/95">
        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 sm:px-8">
          <Link href={`/${locale}`} className="font-display text-2xl font-semibold tracking-[0.04em]">
            PrimeCar<span className="text-[#BF9850]">Geo</span>
          </Link>

          <div className="flex items-center gap-3">
            {LOCALES.map((loc) => (
              <Link
                key={loc}
                href={`/${loc}/routes/${slug}`}
                className={`border px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] ${
                  loc === locale
                    ? "border-[#F6F2EB] bg-[#F6F2EB] text-[#0D0C0A]"
                    : "border-white/15 text-[#A8A095] hover:text-[#F6F2EB]"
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
          <img
            src={guide.image}
            alt={copy.title}
            width={1920}
            height={1080}
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0A] via-[#0D0C0A]/75 to-[#0D0C0A]/80" />

          <div className="relative mx-auto max-w-[1100px] px-5 sm:px-8">
            <Link
              href={`/${locale}#destinations`}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#BF9850] hover:opacity-80"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {dict.privacy.backHome}
            </Link>

            <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.26em] text-[#BF9850]">
              {copy.eyebrow}
            </p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.08] font-normal sm:text-6xl">
              {copy.title}
            </h1>
            <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-[#E4DDD2] sm:text-lg">
              {copy.lede}
            </p>

            <div className="mt-10 grid border border-white/15 bg-[#161410]/90 sm:grid-cols-3">
              {copy.facts.map((fact, idx) => (
                <div
                  key={fact.label}
                  className={`p-5 ${idx < 2 ? "border-b border-white/10 sm:border-r sm:border-b-0" : ""}`}
                >
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#BF9850]">{fact.label}</p>
                  <p className="mt-1.5 text-sm text-[#F6F2EB]">{fact.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1100px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            {copy.sections.map((sec) => (
              <article key={sec.heading} className="border-b border-white/10 pb-8 last:border-b-0">
                <h2 className="font-display text-3xl font-normal text-[#F6F2EB]">{sec.heading}</h2>
                <p className="mt-4 text-sm leading-relaxed text-[#C7C0B5] sm:text-base">{sec.body}</p>
              </article>
            ))}

            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href={`/${locale}#book`}
                className="btn-gold inline-flex h-12 items-center px-8 text-[11px] font-semibold uppercase tracking-[0.2em]"
              >
                {copy.ctaLabel}
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 border border-white/25 px-6 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F6F2EB] hover:border-[#BF9850] hover:text-[#BF9850]"
              >
                <MessageCircle className="h-4 w-4 text-[#BF9850]" />
                WhatsApp
              </a>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-white/15 bg-[#161410] p-6 sm:p-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#BF9850]">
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
                          <p className="font-display text-xl text-[#F6F2EB]">
                            {v.year} {v.name}
                          </p>
                          <p className="text-[11px] text-[#A8A095]">{category}</p>
                        </div>
                        <span className="font-mono-tabular shrink-0 text-xs text-[#A8A095]">
                          {v.passengers} {dict.fleet.pax} · {v.luggage} {dict.fleet.bags}
                        </span>
                      </div>
                      <p className="font-mono-tabular mt-1.5 text-xs text-[#C7C0B5]">
                        TBS: <span className="text-[#BF9850]">{v.airport_gel} ₾</span> · {dict.fleet.dayLabel}:{" "}
                        {v.day_gel.toLocaleString("en-US")} ₾ · +{v.extra_hour_gel} ₾/{hourUnit}
                      </p>
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 text-xs text-[#7A7368]">
                {formatPaymentMethods(settings.payment_methods, locale)} · {settings.phone_display}
              </p>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}
