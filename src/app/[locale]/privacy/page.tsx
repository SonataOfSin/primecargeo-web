import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { parsePhoneNumbers, SITE_CONFIG } from "@/lib/config";
import { getSiteSettings } from "@/lib/db";
import { getDictionary, isValidLocale, LOCALE_META, LOCALES } from "@/lib/i18n";

export const revalidate = 3600;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const title =
    locale === "ru"
      ? "Политика конфиденциальности и защита данных | PrimeCarGeo"
      : locale === "ka"
        ? "კონფიდენციალურობის პოლიტიკა და დაცვა | PrimeCarGeo"
        : "Privacy Policy & Booking Data Protection | PrimeCarGeo";
  const description =
    locale === "ru"
      ? "Порядок сбора, хранения и защиты персональных данных клиентов при бронировании автомобилей Mercedes-Benz с водителем в PrimeCarGeo по всей Грузии."
      : locale === "ka"
        ? "გაეცანით როგორ იცავს და ამუშავებს PrimeCarGeo თქვენს ჯავშნის, ფრენისა და საკონტაქტო მონაცემებს საქართველოში პერსონალური მძღოლის სერვისისთვის."
        : "Learn how PrimeCarGeo collects, uses, and protects your booking, flight, and concierge contact details for private chauffeur services in Georgia.";
  const url = `${SITE_CONFIG.siteUrl}/${locale}/privacy`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_CONFIG.siteUrl}/en/privacy`,
        ru: `${SITE_CONFIG.siteUrl}/ru/privacy`,
        ka: `${SITE_CONFIG.siteUrl}/ka/privacy`,
        "x-default": `${SITE_CONFIG.siteUrl}/en/privacy`,
      },
    },
    openGraph: {
      type: "website",
      locale: LOCALE_META[locale].ogLocale,
      url,
      title,
      description,
    },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const settings = getSiteSettings();

  const extra =
    locale === "ru"
      ? {
          controllerHeading: "Оператор данных и контакты по конфиденциальности",
          operatorLabel: "Оператор",
          operatorValue: "PrimeCarGeo · Тбилиси, Грузия",
          emailLabel: "Email для запросов по данным",
          phoneLabel: "Телефон диспетчерской",
          sec5Heading: "5. Сторонние сервисы и локальные ресурсы",
          sec5Body:
            "Шрифты размещены локально на нашем сервере, поэтому IP-адреса посетителей не передаются внешним шрифтовым CDN. Справочные курсы валют (GEL, USD, EUR) загружаются сервер-к-серверу без передачи персональных данных посетителя. Данные отправленных форм обрабатываются на сервере хостинга и направляются в нашу службу диспетчерской почты; сообщения в WhatsApp обрабатываются сервисом WhatsApp / Meta только когда вы сами открываете чат.",
          seeAlso: "Смотрите также:",
          termsLink: "Условия обслуживания",
          contactLink: "Контакты",
        }
      : locale === "ka"
        ? {
            controllerHeading: "მონაცემთა დამმუშავებელი და კონტაქტი",
            operatorLabel: "ოპერატორი",
            operatorValue: "PrimeCarGeo · თბილისი, საქართველო",
            emailLabel: "ელ. ფოსტა მონაცემთა მოთხოვნისთვის",
            phoneLabel: "დისპეტჩერის ტელეფონი",
            sec5Heading: "5. მესამე მხარის სერვისები და ლოკალური რესურსები",
            sec5Body:
              "ვებ-ფონტები განთავსებულია პირდაპირ ჩვენს სერვერზე, ამიტომ მომხმარებლის IP მისამართი არ გადაეცემა გარე ფონტების CDN-ებს. ვალუტის საორიენტაციო კურსები (GEL, USD, EUR) მოთხოვნილია სერვერიდან სერვერზე პერსონალური მონაცემების გაზიარების გარეშე. ფორმების შევსებისას მონაცემები მუშავდება ჩვენს ჰოსტინგზე და იგზავნება დისპეტჩერის ელ. ფოსტაზე; WhatsApp-ის ჩატი მუშავდება WhatsApp / Meta-ს მიერ მხოლოდ მაშინ, როცა თავად გახსნით მას.",
            seeAlso: "იხილეთ ასევე:",
            termsLink: "მომსახურების პირობები",
            contactLink: "კონტაქტი",
          }
        : {
            controllerHeading: "Data Controller & Privacy Contact",
            operatorLabel: "Operator",
            operatorValue: "PrimeCarGeo · Tbilisi, Georgia",
            emailLabel: "Privacy & Dispatch Email",
            phoneLabel: "24/7 Dispatch Telephone",
            sec5Heading: "5. Third-Party Processors & Self-Hosted Assets",
            sec5Body:
              "Web fonts are self-hosted directly on our server so visitor IP addresses are not sent to external font CDNs. Live currency reference rates (GEL, USD, EUR) are fetched server-to-server from the European Central Bank / Frankfurter API without transmitting visitor data. Form submissions are stored on our hosting infrastructure and delivered to our dispatch email service; WhatsApp messages are processed by WhatsApp / Meta only when you choose to open a chat.",
            seeAlso: "See also:",
            termsLink: "Terms of Service",
            contactLink: "Contact & Dispatch",
          };

  return (
    <main className="min-h-screen bg-[var(--color-onyx)] px-4 py-16 text-[var(--color-ink-light)] sm:px-8 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <Link
          href={`/${locale}`}
          className="inline-flex min-h-[44px] items-center border border-white/20 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[var(--color-gold)] transition-colors duration-200 hover:border-[var(--color-gold)]"
        >
          ← {dict.privacy.backHome}
        </Link>

        <h1 className="mt-10 font-display text-4xl font-normal text-[var(--color-ink-light)] sm:text-6xl">
          {dict.privacy.title}
        </h1>
        <p className="mt-3 font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--color-ink-muted-dark)]">
          {dict.privacy.updated}
        </p>

        <div className="mt-8 border border-[var(--color-accent-light)]/35 bg-[var(--color-onyx-elevated)] p-5 text-sm leading-relaxed text-[var(--color-ink-secondary-dark)]">
          <p className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--color-gold)]">
            {extra.controllerHeading}
          </p>
          <ul className="mt-3 space-y-1.5 text-xs sm:text-sm">
            <li>
              {extra.operatorLabel}: <strong className="font-medium text-[var(--color-ink-light)]">{extra.operatorValue}</strong>
            </li>
            <li>
              {extra.emailLabel}:{" "}
              <a href={`mailto:${settings.contact_email}`} className="text-[var(--color-gold)] hover:underline">
                {settings.contact_email}
              </a>
            </li>
            <li>
              {extra.phoneLabel}:{" "}
              <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
                {parsePhoneNumbers(settings.phone_display).map((phoneItem, idx) => (
                  <span key={phoneItem.href} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span className="text-[var(--color-ink-dim-dark)]" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <a href={phoneItem.href} className="font-mono-tabular whitespace-nowrap text-[var(--color-gold)] hover:underline">
                      {phoneItem.display}
                    </a>
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-12 space-y-8 border-t border-white/15 pt-10">
          {dict.privacy.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl text-[var(--color-gold)]">{section.heading}</h2>
              <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[var(--color-ink-secondary-dark)] sm:text-base">
                {section.body}
              </p>
            </section>
          ))}

          <section>
            <h2 className="font-display text-2xl text-[var(--color-gold)]">{extra.sec5Heading}</h2>
            <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[var(--color-ink-secondary-dark)] sm:text-base">
              {extra.sec5Body}
            </p>
          </section>

          <section className="border-t border-white/10 pt-8 text-xs text-[var(--color-ink-dim-dark)]">
            <p>
              {extra.seeAlso}{" "}
              <Link href={`/${locale}/terms`} className="text-[var(--color-gold)] underline underline-offset-4">
                {extra.termsLink}
              </Link>{" "}
              ·{" "}
              <Link href={`/${locale}/contact`} className="text-[var(--color-gold)] underline underline-offset-4">
                {extra.contactLink}
              </Link>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
