import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldCheck, Star } from "lucide-react";
import { Footer } from "@/components/FormsAndFooter";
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
      lede: "Частный оператор представительского транспорта в Тбилиси (проспект Руставели, 0108), работающий по всей Грузии 24/7 для дипломатических миссий, корпоративных клиентов и требовательных путешественников.",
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
      reviewsHeading: "Отзывы клиентов и корпоративных координаторов",
      reviews: [
        {
          quote: "«Водитель встретил ночной рейс из Дохи ровно у выхода, V-Class 2026 был безупречно чистым, и до отеля Stamba мы доехали за 25 минут по заранее подтверждённому тарифу».",
          author: "Дэвид Р. · Руководитель делегации, Лондон",
        },
        {
          quote: "«Заказывали два чёрных V-Class и Maybach S-Class на трёхдневный форум в Тбилиси и поездку в Кахетию. Всё чётко по минутам и единый счёт для бухгалтерии».",
          author: "Елена К. · Исполнительный ассистент, Цюрих",
        },
        {
          quote: "«В январе поднялись с детьми в Гудаури на V-Class — зимняя резина, аккуратное вождение на перевале и просторный багажник для всех лыж».",
          author: "Ника М. · Частный клиент, Тбилиси",
        },
      ],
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
      lede: "თბილისში (რუსთაველის გამზირი, 0108) დაფუძნებული პრემიუმ სატრანსპორტო ოპერატორი, რომელიც 24/7 ემსახურება დიპლომატიურ მისიებს, კორპორაციულ კლიენტებსა და კერძო სტუმრებს მთელ საქართველოში.",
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
      reviewsHeading: "სტუმრებისა და კორპორაციული პარტნიორების შეფასებები",
      reviews: [
        {
          quote: "„ღამის 3 საათზე ჩამოვფრინდით TBS-ში — მძღოლი დაგვხვდა აბრით, 2026 წლის V-Class იდეალურად სუფთა იყო და ფიქსირებული ფასი უცვლელი დარჩა.“",
          author: "დევიდ რ. · ბიზნეს დელეგაცია, ლონდონი",
        },
        {
          quote: "„თბილისის ფორუმისთვის დავჯავშნეთ ორი V-Class და Maybach S-Class. სრული პუნქტუალურობა და მოწესრიგებული კორპორაციული ინვოისი.“",
          author: "ელენა კ. · აღმასრულებელი ასისტენტი, ციურიხი",
        },
        {
          quote: "„იანვარში ოჯახით ავედით გუდაურში — ზამთრის საბურავები, უსაფრთხო მართვა და დიდი სივრცე თხილამურებისთვის.“",
          author: "ნიკა მ. · კერძო კლიენტი, თბილისი",
        },
      ],
      galleryHeading: "PrimeCarGeo-ს ავტოპარკი",
    };
  }
  return {
    metaTitle: "About PrimeCarGeo — Tbilisi Chauffeur Fleet | PrimeCarGeo",
    metaDescription:
      "Meet PrimeCarGeo in Tbilisi (0108, Rustaveli district). Licensed passenger insurance, vetted multilingual chauffeurs, and all-black Mercedes fleet.",
    eyebrow: "About PrimeCarGeo · Tbilisi, Georgia",
    title: "Tbilisi private Mercedes-Benz chauffeur standards, fleet & 24/7 dispatch.",
    lede: "Based in central Tbilisi (Rustaveli Avenue, 0108) and operating nationwide across Georgia 24/7, PrimeCarGeo serves corporate delegations, embassies, five-star hotel concierges, and discerning private travelers.",
    pillars: [
      {
        heading: "Uniform All-Black 2025–2026 Mercedes-Benz Fleet",
        body: "We operate Mercedes-Maybach S-Class, all-electric Maybach EQS 680 SUV, Mercedes-Benz S-Class, and two matching black V-Class vans (2026 facelift and 2025 classic)—maintained to factory standards with zero exterior advertising.",
      },
      {
        heading: "Vetted Multilingual Chauffeurs & Passenger Insurance",
        body: "Every vehicle is commercially insured under Georgian law, inspected before regional mountain dispatches, and fitted with seasonal winter tires and chains. Chauffeurs speak Georgian, English, and Russian and follow discreet NDA-grade cabin etiquette.",
      },
      {
        heading: "Written Fixed Fares & Real-Time Flight Dispatch",
        body: "Every booking is confirmed in writing per vehicle—never per seat—in GEL with optional USD/EUR reference and monthly corporate invoicing. We monitor TBS, KUT, and BUS flights live with 60 minutes complimentary airport wait.",
      },
    ],
    legalHeading: "Dispatch Office & Verified Contact Details",
    reviewsHeading: "Client & Executive Assistant Feedback",
    reviews: [
      {
        quote: "“Our late-night arrival into TBS was met right at customs exit. The 2026 V-Class was spotless and the confirmed 350 GEL fare included everything.”",
        author: "David R. · Visiting Delegation Lead, London",
      },
      {
        quote: "“Coordinated two black V-Class vans and a Maybach S-Class for a three-day Tbilisi conference and Kakheti dinner. Flawless timing and clean monthly billing.”",
        author: "Elena K. · Executive Assistant, Zurich",
      },
      {
        quote: "“Winter ski transfer to Gudauri felt completely composed over Cross Pass—proper winter tires, generous ski luggage space, and polite driver.”",
        author: "Nika M. · Private Family Charter, Tbilisi",
      },
    ],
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
          alt: copy.title,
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
            <Link href={`/${locale}/contact`} className="hover:text-[var(--color-gold)]">
              {dict.nav.contact}
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            {LOCALES.map((loc) => (
              <Link
                key={loc}
                href={`/${loc}/about`}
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
        <section className="border-b border-white/10 py-16 sm:py-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
            <Link
              href={`/${locale}`}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[var(--color-gold)] hover:opacity-80"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {dict.privacy.backHome}
            </Link>

            <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--color-gold)]">
              {copy.eyebrow}
            </p>
            <h1 className="mt-3 max-w-4xl font-display text-4xl leading-[1.08] font-normal sm:text-6xl">
              {copy.title}
            </h1>
            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-secondary-dark)] sm:text-lg">
              {copy.lede}
            </p>

            <div className="mt-12 grid gap-px border border-white/15 bg-white/15 md:grid-cols-3">
              {copy.pillars.map((pillar) => (
                <div key={pillar.heading} className="bg-[var(--color-onyx-elevated)] p-6 sm:p-8">
                  <ShieldCheck className="h-5 w-5 text-[var(--color-gold)]" aria-hidden="true" />
                  <h2 className="mt-4 font-display text-2xl text-[var(--color-ink-light)]">
                    {pillar.heading}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted-dark)]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 py-16">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
            <h2 className="font-display text-3xl font-normal text-[var(--color-ink-light)]">
              {copy.galleryHeading}
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FLEET_PAGES.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${locale}/fleet/${item.slug}`}
                  className="group border border-white/15 bg-[var(--color-onyx-elevated)] transition-colors hover:border-[var(--color-gold)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.content[locale].imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      quality={80}
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-xl text-[var(--color-ink-light)] group-hover:text-[var(--color-gold)]">
                      {item.vehicleName}
                    </h3>
                    <p className="font-mono-tabular mt-1 text-xs text-[var(--color-gold)]">
                      TBS: {item.airportGel} ₾ · {item.dayGel.toLocaleString("en-US")} ₾/day
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 py-16">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
            <h2 className="font-display text-3xl font-normal text-[var(--color-ink-light)]">
              {copy.reviewsHeading}
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {copy.reviews.map((rev) => (
                <blockquote
                  key={rev.author}
                  className="flex flex-col justify-between border border-white/15 bg-[var(--color-onyx-elevated)] p-6"
                >
                  <div>
                    <div className="flex gap-1 text-[var(--color-gold)]" aria-hidden="true">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      <Star className="h-3.5 w-3.5 fill-current" />
                      <Star className="h-3.5 w-3.5 fill-current" />
                      <Star className="h-3.5 w-3.5 fill-current" />
                      <Star className="h-3.5 w-3.5 fill-current" />
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-secondary-dark)]">
                      {rev.quote}
                    </p>
                  </div>
                  <footer className="mt-5 text-xs text-[var(--color-ink-muted-dark)]">
                    {rev.author}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
            <div className="border border-white/15 bg-[var(--color-onyx-elevated)] p-6 sm:p-10">
              <h2 className="font-display text-2xl text-[var(--color-ink-light)] sm:text-3xl">
                {copy.legalHeading}
              </h2>
              <div className="mt-6 grid gap-6 text-sm text-[var(--color-ink-secondary-dark)] sm:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-gold)]">
                    Address
                  </p>
                  <p className="mt-2">
                    {SITE_CONFIG.brandName} · {SITE_CONFIG.address.streetAddress},{" "}
                    {SITE_CONFIG.address.addressLocality} {SITE_CONFIG.address.postalCode}, Georgia
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-gold)]">
                    {dict.contact.label247}
                  </p>
                  <div className="mt-2 space-y-1">
                    {phones.map((p) => (
                      <a
                        key={p.href}
                        href={p.href}
                        className="font-mono-tabular block hover:text-[var(--color-gold)]"
                      >
                        {p.display}
                      </a>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-gold)]">
                    {dict.contact.labelEmail}
                  </p>
                  <a
                    href={`mailto:${settings.contact_email}`}
                    className="mt-2 block text-[var(--color-gold)] hover:underline"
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
    </div>
  );
}
