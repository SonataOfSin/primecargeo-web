import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Footer } from "@/components/Footer";
import { LazyFloatingActions } from "@/components/LazyBelowFold";
import { Navbar } from "@/components/Navbar";
import { PriceText } from "@/components/SiteStateProvider";
import { parsePhoneNumbers, SITE_CONFIG } from "@/lib/config";
import { getSiteSettings } from "@/lib/db";
import { FLEET_PAGES } from "@/lib/fleet-pages";
import { getDictionary, isValidLocale, LOCALE_META, LOCALES, type Locale } from "@/lib/i18n";
import { buildAboutPageSchema, serializeJsonLd } from "@/lib/schema";

export const revalidate = 3600;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

function getAboutContent(locale: Locale) {
  if (locale === "ru") {
    return {
      metaTitle: "О компании PrimeCarGeo — автопарк и стандарты | PrimeCarGeo",
      metaDescription:
        "О сервисе PrimeCarGeo в Тбилиси (район Руставели, 0108): страхование пассажиров, опытные водители со знанием языков и чёрные Mercedes-Benz.",
      eyebrow: "О сервисе · Тбилиси, Грузия",
      title: "PrimeCarGeo — стандарты безопасности, автопарк и круглосуточная диспетчерская.",
      lede: "Частный оператор представительского транспорта в Тбилиси (проспект Руставели, 0108), работающий по всей Грузии 24/7 для дипломатических миссий, корпоративных клиентов и частных гостей.",
      pillars: [
        {
          heading: "Собственный чёрный автопарк 2025–2026",
          body: "Все автомобили — Mercedes-Maybach S-Class, Maybach EQS 680 SUV, Mercedes-Benz S-Class и два V-Class — поддерживаются по регламенту производителя в едином чёрном цвете без рекламных наклеек.",
        },
        {
          heading: "Страхование пассажиров и отбор водителей",
          body: "Каждый автомобиль застрахован согласно законодательству Грузии, регулярно проходит техосмотр перед дальними горными рейсами и комплектуется зимней резиной в холодный сезон. Водители свободно владеют грузинским, английским и русским языками.",
        },
        {
          heading: "Прозрачные тарифы и диспетчерская 24/7",
          body: "Фиксированная стоимость за автомобиль целиком подтверждается письменно до подачи машины. Мы отслеживаем рейсы в аэропортах TBS, KUT и BUS и включаем 60 минут бесплатного ожидания после посадки.",
        },
      ],
      legalHeading: "Реквизиты и контакты диспетчерской",
      galleryHeading: "Реальный автопарк PrimeCarGeo",
    };
  }
  if (locale === "ka") {
    return {
      metaTitle: "PrimeCarGeo-ს შესახებ — სტანდარტები და პარკი | PrimeCarGeo",
      metaDescription:
        "გაიცანით PrimeCarGeo თბილისში (რუსთაველის უბანი, 0108): მგზავრთა დაზღვევა, სერთიფიცირებული მძღოლები და მხოლოდ შავი Mercedes-Benz ავტოპარკი.",
      eyebrow: "ჩვენ შესახებ · თბილისი, საქართველო",
      title: "PrimeCarGeo — უსაფრთხოების სტანდარტები, ავტოპარკი და 24/7 დისპეტჩერი.",
      lede: "თბილისში (რუსთაველის გამზირი, 0108) დაფუძნებული კერძო სატრანსპორტო ოპერატორი, რომელიც 24/7 ემსახურება დიპლომატიურ მისიებს, კორპორაციულ კლიენტებსა და კერძო სტუმრებს მთელ საქართველოში.",
      pillars: [
        {
          heading: "მხოლოდ შავი 2025–2026 Mercedes-Benz ავტოპარკი",
          body: "ჩვენი პარკი აერთიანებს Mercedes-Maybach S-Class-ს, Maybach EQS 680 SUV-ს, Mercedes-Benz S-Class-ს და ორ შავ V-Class-ს სარეკლამო ბრენდირების გარეშე.",
        },
        {
          heading: "დაზღვევა და მძღოლების მკაცრი შერჩევა",
          body: "ყველა ავტომობილი დაზღვეულია საქართველოს კანონმდებლობით და გადის ტექნიკურ შემოწმებას მთის რეისებამდე. მძღოლები ფლობენ ქართულ, ინგლისურ და რუსულ ენებს.",
        },
        {
          heading: "ფიქსირებული ტარიფები და 24/7 მონიტორინგი",
          body: "საბოლოო ფასი დასტურდება წერილობით გამგზავრებამდე. ვაკონტროლებთ რეისებს TBS, KUT და BUS აეროპორტებში 60-წუთიანი უფასო ლოდინით.",
        },
      ],
      legalHeading: "კომპანიის რეკვიზიტები და კონტაქტი",
      galleryHeading: "PrimeCarGeo-ს ავტოპარკი",
    };
  }
  return {
    metaTitle: "About PrimeCarGeo — Tbilisi Chauffeur Fleet | PrimeCarGeo",
    metaDescription:
      "Meet PrimeCarGeo in Tbilisi (0108, Rustaveli district). Licensed passenger insurance, vetted multilingual chauffeurs, and all-black Mercedes fleet.",
    eyebrow: "About PrimeCarGeo · Tbilisi, Georgia",
    title: "Tbilisi private Mercedes-Benz chauffeur standards, fleet & 24/7 dispatch.",
    lede: "Based in central Tbilisi (Rustaveli Avenue, 0108) and operating nationwide across Georgia 24/7, PrimeCarGeo serves corporate delegations, embassies, five-star hotel concierges, and private travelers.",
    pillars: [
      {
        heading: "Uniform All-Black 2025–2026 Mercedes-Benz Fleet",
        body: "We operate Mercedes-Maybach S-Class, all-electric Maybach EQS 680 SUV, Mercedes-Benz S-Class, and two matching black V-Class vans (2026 facelift and 2025 classic) maintained to factory schedule with zero exterior advertising.",
      },
      {
        heading: "Multilingual Chauffeurs & Passenger Insurance",
        body: "Every vehicle is commercially insured under Georgian law, inspected before regional mountain dispatches, and fitted with seasonal winter tires and chains. Chauffeurs speak Georgian, English, and Russian and follow formal business etiquette.",
      },
      {
        heading: "Written Fixed Fares & Real-Time Flight Dispatch",
        body: "Every booking is confirmed in writing per vehicle (never per seat) in GEL with optional USD/EUR reference and monthly corporate invoicing. We monitor TBS, KUT, and BUS flights live with 60 minutes complimentary airport wait.",
      },
    ],
    legalHeading: "Dispatch Office & Verified Contact Details",
    galleryHeading: "Inside Our Active Tbilisi Fleet",
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const copy = getAboutContent(locale);
  const url = `${SITE_CONFIG.siteUrl}/${locale}/about`;

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_CONFIG.siteUrl}/en/about`,
        ru: `${SITE_CONFIG.siteUrl}/ru/about`,
        ka: `${SITE_CONFIG.siteUrl}/ka/about`,
        "x-default": `${SITE_CONFIG.siteUrl}/en/about`,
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
          url: `${SITE_CONFIG.siteUrl}/images/hero-vclass.jpg`,
          width: 1376,
          height: 768,
          alt: getDictionary(locale).hero.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [`${SITE_CONFIG.siteUrl}/images/hero-vclass.jpg`],
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const copy = getAboutContent(locale);
  const dict = getDictionary(locale);
  const settings = getSiteSettings();
  const phones = parsePhoneNumbers(settings.phone_display);
  const jsonLd = buildAboutPageSchema(locale, settings, copy.metaTitle, copy.metaDescription);
  const addressHeading =
    locale === "ru" ? "Адрес" : locale === "ka" ? "მისამართი" : "Address";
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
        localeHrefPrefix="/about"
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

            <p className="pcg-eyebrow mt-5">{copy.eyebrow}</p>
            <h1 className="font-display mt-4 max-w-4xl text-3xl leading-[1.06] font-semibold tracking-[-0.04em] text-[var(--color-ink-dark)] sm:text-5xl">
              {copy.title}
            </h1>
            <p className="mt-5 max-w-[65ch] text-base leading-[1.75] text-[var(--color-ink-muted-light)] sm:text-lg">
              {copy.lede}
            </p>
          </div>
        </section>

        <section className="border-b border-[var(--color-line)] py-14 sm:py-16">
          <div className="pcg-container">
            <ul className="divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
              {copy.pillars.map((pillar) => (
                <li key={pillar.heading} className="grid gap-3 py-6 md:grid-cols-12 md:gap-8">
                  <div className="flex items-start gap-3 md:col-span-5">
                    <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent-on-light)]" aria-hidden="true" />
                    <h2 className="font-display text-xl font-semibold text-[var(--color-ink-dark)] sm:text-2xl">
                      {pillar.heading}
                    </h2>
                  </div>
                  <p className="text-sm leading-[1.75] text-[#d4ccbe] md:col-span-7 sm:text-base">
                    {pillar.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-b border-[var(--color-line)] bg-[var(--color-cream)] py-16">
          <div className="pcg-container">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--color-ink-dark)] sm:text-3xl">
              {copy.galleryHeading}
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FLEET_PAGES.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${locale}/fleet/${item.slug}`}
                  className="group overflow-hidden rounded-[22px] border border-[var(--color-line)] bg-[var(--color-paper)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-[#c5a059] hover:shadow-[var(--shadow-soft)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-cream)]">
                    <Image
                      src={item.image}
                      alt={item.content[locale].imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      quality={80}
                      className="object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl font-bold text-[var(--color-ink-dark)]">
                      {item.vehicleName}
                    </h3>
                    <p className="font-mono-tabular mt-1.5 text-xs font-bold text-[var(--color-accent-on-light)]">
                      TBS: <PriceText gel={item.airportGel} /> · <PriceText gel={item.dayGel} />{dict.pricing.perDaySuffix}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="pcg-container">
            <div className="rounded-[24px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] p-6 shadow-[var(--shadow-soft)] sm:p-10">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--color-ink-dark)] sm:text-3xl">
                {copy.legalHeading}
              </h2>
              <div className="mt-6 grid gap-6 text-sm text-[#d4ccbe] sm:grid-cols-3">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#c5a059]">
                    {addressHeading}
                  </p>
                  <p className="mt-2 font-semibold text-[var(--color-ink-dark)]">
                    {SITE_CONFIG.brandName} · {SITE_CONFIG.address.streetAddress},{" "}
                    {SITE_CONFIG.address.addressLocality} {SITE_CONFIG.address.postalCode}, Georgia
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#c5a059]">
                    {dict.contact.label247}
                  </p>
                  <div className="mt-1 space-y-1">
                    {phones.map((p) => (
                      <a
                        key={p.href}
                        href={p.href}
                        className="font-mono-tabular inline-flex min-h-[40px] items-center font-bold text-[var(--color-ink-dark)] hover:text-[var(--color-accent-on-light)]"
                      >
                        {p.display}
                      </a>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#c5a059]">
                    {dict.contact.labelEmail}
                  </p>
                  <a
                    href={`mailto:${settings.contact_email}`}
                    className="mt-1 inline-flex min-h-[40px] items-center font-bold text-[var(--color-accent-on-light)] hover:underline"
                  >
                    {settings.contact_email}
                  </a>
                </div>
              </div>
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
