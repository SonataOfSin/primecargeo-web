import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SITE_CONFIG } from "@/lib/config";
import { getSiteSettings } from "@/lib/db";
import { getDictionary, isValidLocale, LOCALE_META, LOCALES } from "@/lib/i18n";
import { buildContactPageSchema, serializeJsonLd } from "@/lib/schema";

export const revalidate = 3600;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

function getContactMeta(locale: string) {
  if (locale === "ru") {
    return {
      title: "Контакты и диспетчерская 24/7 в Тбилиси | PrimeCarGeo",
      description:
        "Круглосуточная диспетчерская PrimeCarGeo в Тбилиси: телефон, WhatsApp и email для заказа Mercedes-Benz с водителем и трансферов из аэропорта TBS.",
    };
  }
  if (locale === "ka") {
    return {
      title: "კონტაქტი და 24/7 დისპეტჩერი თბილისში | PrimeCarGeo",
      description:
        "დაუკავშირდით PrimeCarGeo-ს 24/7 დისპეტჩერს თბილისში Mercedes-Benz მძღოლის სერვისის, აეროპორტის ტრანსფერისა და ფიქსირებული ტარიფების დასაჯავშნად.",
    };
  }
  return {
    title: "24/7 Chauffeur Dispatch Tbilisi & Georgia | PrimeCarGeo",
    description:
      "Contact PrimeCarGeo 24/7 in Tbilisi for Mercedes-Benz chauffeur dispatch, TBS airport transfers, and fixed-rate Georgia bookings via phone or WhatsApp.",
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const { title, description } = getContactMeta(locale);
  const url = `${SITE_CONFIG.siteUrl}/${locale}/contact`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_CONFIG.siteUrl}/en/contact`,
        ru: `${SITE_CONFIG.siteUrl}/ru/contact`,
        ka: `${SITE_CONFIG.siteUrl}/ka/contact`,
        "x-default": `${SITE_CONFIG.siteUrl}/en/contact`,
      },
    },
    openGraph: {
      type: "website",
      locale: LOCALE_META[locale].ogLocale,
      url,
      siteName: SITE_CONFIG.brandName,
      title,
      description,
      images: [
        {
          url: `${SITE_CONFIG.siteUrl}/images/hero-vclass.jpg`,
          width: 1920,
          height: 1080,
          alt: getDictionary(locale).hero.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_CONFIG.siteUrl}/images/hero-vclass.jpg`],
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const settings = getSiteSettings();
  const { title, description } = getContactMeta(locale);
  const contactSchema = buildContactPageSchema(locale, settings, title, description);

  const notice =
    locale === "ru"
      ? {
          eyebrow: "Диспетчерская и условия работы",
          summary:
            "PrimeCarGeo · Частная аренда Mercedes-Benz с водителем в Тбилиси, работаем по всей Грузии 24/7. Каждый тариф и маршрут подтверждаются письменно до подачи автомобиля.",
          terms: "Условия обслуживания",
          privacy: "Политика конфиденциальности",
        }
      : locale === "ka"
        ? {
            eyebrow: "დისპეტჩერი და მომსახურების წესი",
            summary:
              "PrimeCarGeo · პერსონალური მძღოლის სერვისი თბილისში, მომსახურება მთელ საქართველოში 24/7. ყოველი ტარიფი და მარშრუტი წერილობით დასტურდება გამგზავრებამდე.",
            terms: "მომსახურების პირობები",
            privacy: "კონფიდენციალურობის პოლიტიკა",
          }
        : {
            eyebrow: "24/7 Dispatch & Booking Terms",
            summary:
              "PrimeCarGeo · Private Mercedes-Benz chauffeur service based in Tbilisi, operating nationwide across Georgia 24/7. Every vehicle, route, and fare is confirmed in writing before dispatch.",
            terms: "Terms of Service",
            privacy: "Privacy Policy",
          };

  const whatsappNumber = settings.whatsapp_number || SITE_CONFIG.whatsappNumber;

  return (
    <div className="pcg-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(contactSchema) }}
      />
      <Navbar
        locale={locale}
        navLabels={dict.nav}
        announcement={settings.announcement_enabled ? settings.announcement_text : undefined}
        localeHrefPrefix="/contact"
      />
      <main id="main-content" tabIndex={-1}>
        <section className="border-b border-[var(--color-line)] bg-[var(--color-cream)] pt-[112px] pb-10 sm:pt-[140px] sm:pb-12">
          <div className="pcg-container">
            <Link
              href={`/${locale}`}
              className="btn-outline min-h-[42px] px-4 text-xs"
            >
              ← {dict.privacy.backHome}
            </Link>

            <div className="mt-6 flex flex-col justify-between gap-4 rounded-[20px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] p-6 text-sm text-[var(--color-ink-muted-light)] sm:flex-row sm:items-center">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#c5a059]">
                  {notice.eyebrow}
                </p>
                <p className="mt-2 max-w-[70ch] leading-relaxed text-[var(--color-ink-dark)]">
                  {notice.summary}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-4 text-xs font-bold">
                <Link
                  href={`/${locale}/terms`}
                  className="inline-flex min-h-[40px] items-center text-[var(--color-accent-on-light)] underline underline-offset-4"
                >
                  {notice.terms}
                </Link>
                <Link
                  href={`/${locale}/privacy`}
                  className="inline-flex min-h-[40px] items-center text-[var(--color-accent-on-light)] underline underline-offset-4"
                >
                  {notice.privacy}
                </Link>
              </div>
            </div>
          </div>
        </section>

        <ContactSection
          locale={locale}
          contact={dict.contact}
          phoneDisplay={settings.phone_display}
          contactEmail={settings.contact_email}
          whatsappNumber={whatsappNumber}
          whatsappLabel={dict.nav.whatsappConcierge}
          headingAs="h1"
        />
      </main>
      <Footer locale={locale} dict={dict} settings={settings} />
    </div>
  );
}
