import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { parsePhoneNumbers, SITE_CONFIG } from "@/lib/config";
import { getSiteSettings } from "@/lib/db";
import { formatPaymentMethods, getDictionary, isValidLocale, LOCALE_META, LOCALES } from "@/lib/i18n";
import { buildLegalPageSchema, serializeJsonLd } from "@/lib/schema";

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
      ? "Условия обслуживания и отмены брони | PrimeCarGeo"
      : locale === "ka"
        ? "მომსახურების პირობები და გაუქმების წესი | PrimeCarGeo"
        : "Chauffeur Terms of Service & Cancellation | PrimeCarGeo";
  const description =
    locale === "ru"
      ? "Условия бронирования PrimeCarGeo: фиксированные тарифы в GEL, 60 минут ожидания в аэропорту, бесплатная отмена за 24 часа и стандарты безопасности."
      : locale === "ka"
        ? "PrimeCarGeo-ს მომსახურების პირობები: ფიქსირებული GEL ტარიფები, 60 წუთი უფასო ლოდინი აეროპორტში, უფასო გაუქმება 24 საათით ადრე და უსაფრთხოება."
        : "Read PrimeCarGeo terms of service covering fixed GEL vehicle rates, 60-minute airport wait times, 24-hour free cancellation, and safety in Georgia.";
  const url = `${SITE_CONFIG.siteUrl}/${locale}/terms`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_CONFIG.siteUrl}/en/terms`,
        ru: `${SITE_CONFIG.siteUrl}/ru/terms`,
        ka: `${SITE_CONFIG.siteUrl}/ka/terms`,
        "x-default": `${SITE_CONFIG.siteUrl}/en/terms`,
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

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const settings = getSiteSettings();
  const paymentMethods = formatPaymentMethods(settings.payment_methods, locale);
  const cancelHours = settings.cancellation_hours || "24";

  const copy =
    locale === "ru"
      ? {
          heading: "Условия обслуживания",
          updated: "Обновлено: 29 ноября 2026",
          operatorTitle: "Оператор и реквизиты обслуживания",
          serviceLabel: "Оператор",
          serviceValue: "PrimeCarGeo — частный трансфер с водителем",
          baseLabel: "Базирование",
          baseValue: "Тбилиси, Грузия (работаем по всей стране)",
          contactLabel: "Диспетчерская 24/7",
          lawLabel: "Применимое право",
          lawValue: "Законодательство Грузии",
          sections: [
            {
              heading: "1. Заявки и письменное подтверждение",
              body: "Отправка формы бронирования, корпоративного запроса или сообщения в WhatsApp является заявкой на услугу. Бронирование считается подтверждённым после того, как координатор PrimeCarGeo письменно (в WhatsApp или по email) подтвердит доступность автомобиля, год выпуска, маршрут и итоговую стоимость до подачи машины. Автоматическое списание средств с карты на сайте не производится.",
            },
            {
              heading: "2. Тарифы, валюта, полный день и оплата",
              body: `Все тарифы указаны за автомобиль целиком (не за место) в грузинских лари (GEL) с учётом работы водителя и топлива. Отображение в USD и EUR носит справочный характер. Почасовая аренда требует минимум 3 часа; тариф «Полный день» включает до 9 часов обслуживания, а каждый последующий час сверх 9-го оплачивается по ставке «Доп. час» (135 ₾ V-Class, 150 ₾ S-Class, 250 ₾ Maybach). Способы оплаты: ${paymentMethods}, согласовываются в письменном подтверждении.`,
            },
            {
              heading: "3. Ожидание, изменения и отмена",
              body: `При встрече в аэропорту (TBS, KUT, BUS) включено 60 минут бесплатного ожидания после фактической посадки рейса; при подаче по городскому адресу или к отелю — 15 минут бесплатного ожидания от назначенного времени (дополнительное ожидание рассчитывается пропорционально ставке доп. часа по согласованию с диспетчером). Отмена или перенос не позднее чем за ${cancelHours} ч до подачи бесплатны. При отмене менее чем за ${cancelHours} ч может применяться сбор до 50% подтверждённого тарифа; при отмене менее чем за 3 часа или неявке пассажира после бесплатного окна ожидания — до 100%. Особые условия для многодневных туров и корпоративных договоров фиксируются в письменном подтверждении.`,
            },
            {
              heading: "4. Безопасность, страхование и границы ответственности",
              body: "PrimeCarGeo оказывает услуги частной автомобильной перевозки с водителем и не является туроператором или страховой компанией. Все автомобили автопарка содержатся в исправном техническом состоянии и застрахованы в соответствии с требованиями законодательства Грузии; личную туристическую и медицинскую страховку пассажиры оформляют самостоятельно. Пассажиры обязаны соблюдать ПДД Грузии (ремни безопасности и детские кресла). Мы не несём ответственности за опоздания на рейсы или косвенные убытки, вызванные форс-мажором, сложными погодными условиями в горах, закрытием Крестового перевала или задержками на границе.",
            },
            {
              heading: "5. Независимый оператор и товарные знаки",
              body: "PrimeCarGeo — независимый оператор частных перевозок в Грузии, не аффилированный с Mercedes-Benz Group AG или Meta Platforms, Inc. Наименования Mercedes-Benz®, Mercedes-Maybach®, S-Class®, V-Class® и EQS® используются исключительно для описания моделей нашего автопарка. Конкретная модель и год выпуска (например, V-Class 2025 или 2026) подтверждаются письменно перед подачей.",
            },
          ],
          seeAlso: "Смотрите также:",
          privacyLink: "Политика конфиденциальности",
          contactLink: "Контакты",
        }
      : locale === "ka"
        ? {
            heading: "მომსახურების პირობები",
            updated: "განახლებულია: 29 ნოემბერი, 2026",
            operatorTitle: "ოპერატორი და მომსახურების დეტალები",
            serviceLabel: "ოპერატორი",
            serviceValue: "PrimeCarGeo — პერსონალური მძღოლის სერვისი",
            baseLabel: "მდებარეობა",
            baseValue: "თბილისი, საქართველო (მომსახურება მთელ ქვეყანაში)",
            contactLabel: "დისპეტჩერი 24/7",
            lawLabel: "მოქმედი სამართალი",
            lawValue: "საქართველოს კანონმდებლობა",
            sections: [
              {
                heading: "1. ჯავშნის მოთხოვნა და წერილობითი დადასტურება",
                body: "ვებსაიტზე ფორმის შევსება, კორპორაციული განაცხადი ან WhatsApp შეტყობინება წარმოადგენს ჯავშნის მოთხოვნას. მომსახურება დადასტურებულად ითვლება მას შემდეგ, რაც PrimeCarGeo-ს კოორდინატორი წერილობით (WhatsApp-ით ან ელ. ფოსტით) დაგიდასტურებთ ავტომობილის მოდელს, წელს, განრიგსა და საბოლოო ტარიფს. ვებსაიტზე საბანკო ბარათიდან ავტომატური ჩამოჭრა არ ხდება.",
              },
              {
                heading: "2. ტარიფები, ვალუტა, სრული დღე და გადახდა",
                body: `ყველა ტარიფი მოცემულია მთლიან ავტომობილზე (და არა მგზავრის ადგილზე) ლარში (GEL), მძღოლისა და საწვავის ჩათვლით. USD და EUR მაჩვენებლები საორიენტაციოა. საათობრივი დაქირავების მინიმუმია 3 საათი; «სრული დღე» მოიცავს 9 საათამდე მომსახურებას, ხოლო მე-9 საათის შემდეგ ყოველი საათი ანგარიშდება დამატებითი საათის ტარიფით (135 ₾ V-Class, 150 ₾ S-Class, 250 ₾ Maybach). გადახდის მეთოდები: ${paymentMethods}, ზუსტდება წერილობით დადასტურებაში.`,
              },
              {
                heading: "3. ლოდინის დრო, ცვლილებები და გაუქმება",
                body: `აეროპორტში დახვედრისას (TBS, KUT, BUS) შედის 60 წუთი უფასო ლოდინი რეისის რეალური ჩამოფრენის შემდეგ; ქალაქის მისამართზე ან სასტუმროსთან — 15 წუთი უფასო ლოდინი დაგეგმილი დროიდან (დამატებითი ლოდინი ანგარიშდება დამატებითი საათის ტარიფის პროპორციულად, დისპეტჩერთან შეთანხმებით). გაუქმება ან დროის შეცვლა ჩასხდომამდე მინიმუმ ${cancelHours} საათით ადრე უფასოა. ${cancelHours} საათზე ნაკლებ დროში გაუქმებისას შესაძლოა დაერიცხოს დადასტურებული ტარიფის 50%-მდე, ხოლო 3 საათზე ნაკლებ დროში ან გამოუცხადებლობისას — 100%-მდე. მრავალდღიანი ტურებისა და კორპორაციული ანგარიშების ინდივიდუალური პირობები აისახება წერილობით დადასტურებაში.`,
              },
              {
                heading: "4. უსაფრთხოება, დაზღვევა და პასუხისმგებლობის ფარგლები",
                body: "PrimeCarGeo წარმოადგენს კერძო სატრანსპორტო და მძღოლის მომსახურების ოპერატორს და არა ტურისტულ სააგენტოს ან სადაზღვევო კომპანიას. ავტოპარკის ყველა ავტომობილი მოვლილია ტექნიკური სტანდარტების მიხედვით და დაზღვეულია საქართველოს კანონმდებლობის შესაბამისად; პირადი სამგზავრო და სამედიცინო დაზღვევის უზრუნველყოფა მგზავრის პასუხისმგებლობაა. მგზავრები ვალდებულნი არიან დაიცვან საქართველოს საგზაო უსაფრთხოების წესები (ღვედები და საბავშვო სავარძლები). PrimeCarGeo არ არის პასუხისმგებელი ფორს-მაჟორით, მთის უამინდობით, ჯვრის უღელტეხილის ჩაკეტვით ან სასაზღვრო შეფერხებებით გამოწვეულ დაგვიანებებზე.",
              },
              {
                heading: "5. დამოუკიდებელი ოპერატორი და სავაჭრო ნიშნები",
                body: "PrimeCarGeo არის დამოუკიდებელი კერძო ოპერატორი საქართველოში და არ არის აფილირებული Mercedes-Benz Group AG-თან ან Meta Platforms, Inc.-თან. Mercedes-Benz®, Mercedes-Maybach®, S-Class®, V-Class® და EQS® გამოიყენება მხოლოდ ავტოპარკის მოდელების აღწერისთვის. კონკრეტული მოდელი და გამოშვების წელი (მაგ. 2025 ან 2026 V-Class) დასტურდება წერილობით გამგზავრებამდე.",
              },
            ],
            seeAlso: "იხილეთ ასევე:",
            privacyLink: "კონფიდენციალურობის პოლიტიკა",
            contactLink: "კონტაქტი",
          }
        : {
            heading: "Terms of Service",
            updated: "Last updated: November 29, 2026",
            operatorTitle: "Service Operator & Dispatch Scope",
            serviceLabel: "Service",
            serviceValue: "PrimeCarGeo — Private Chauffeur Service",
            baseLabel: "Operating Base",
            baseValue: "Tbilisi, Georgia (operating nationwide)",
            contactLabel: "24/7 Dispatch",
            lawLabel: "Governing Law",
            lawValue: "Laws of Georgia",
            sections: [
              {
                heading: "1. Reservation Requests & Written Confirmation",
                body: "Submitting the booking form, corporate enquiry, or WhatsApp message creates a reservation request. A booking becomes confirmed once a PrimeCarGeo coordinator confirms vehicle availability, model year, pickup schedule, and final fare in writing (via WhatsApp or email) before dispatch. No automatic online card charge is taken on this website.",
              },
              {
                heading: "2. Tariffs, Currency, Full-Day Charter & Payment",
                body: `All tariffs are quoted per vehicle (never per passenger seat) in Georgian Lari (GEL), with chauffeur and fuel included. USD and EUR figures shown on the website are indicative reference conversions. Hourly hire carries a 3-hour minimum; Full Day covers up to 9 hours, and any overtime beyond the 9th hour is billed at the published extra-hour rate (135 ₾ V-Class, 150 ₾ S-Class, 250 ₾ Maybach). Accepted payment methods: ${paymentMethods}, settled as agreed in your written confirmation.`,
              },
              {
                heading: "3. Waiting Time, Changes & Cancellations",
                body: `Airport arrivals (TBS, KUT, BUS) include 60 minutes of complimentary waiting time after actual flight landing. City and hotel pickups include 15 minutes of complimentary waiting from the scheduled pickup time; additional waiting is billed proportionally at the vehicle's extra-hour rate as agreed with dispatch. Cancellations or schedule changes made at least ${cancelHours} hours before pickup are free of charge. Cancellations made within ${cancelHours} hours of pickup may incur up to 50% of the confirmed fare; cancellations within 3 hours of pickup or a no-show (after the complimentary wait window without contact) may incur up to 100% of the confirmed fare. Any specific terms for multi-day charters or corporate accounts are stated in the written booking confirmation.`,
              },
              {
                heading: "4. Passenger Safety, Insurance & Service Scope",
                body: "PrimeCarGeo operates as a private chauffeur and ground transportation provider (not a travel agency, tour operator, or insurance underwriter). Every vehicle in our fleet is maintained to manufacturer standards and insured in accordance with Georgian law; passengers are responsible for their own personal travel and medical insurance. Passengers must comply with Georgian road safety laws, including seatbelt and child-restraint rules. PrimeCarGeo is not liable for missed flights or consequential losses caused by force majeure, severe mountain weather, road closures (such as Cross Pass winter closures), or border delays.",
              },
              {
                heading: "5. Independent Operator & Trademark Notice",
                body: "PrimeCarGeo is an independent private chauffeur operator in Georgia and is not affiliated with, endorsed by, or sponsored by Mercedes-Benz Group AG or Meta Platforms, Inc. Mercedes-Benz®, Mercedes-Maybach®, S-Class®, V-Class®, and EQS® are used solely to describe the vehicle models we operate. Specific model year and trim (such as 2025 vs. 2026 V-Class) are confirmed in your written dispatch confirmation.",
              },
            ],
            seeAlso: "See also:",
            privacyLink: "Privacy Policy",
            contactLink: "Contact & Dispatch",
          };

  const jsonLd = buildLegalPageSchema({
    locale,
    slug: "terms",
    settings,
    title: copy.heading,
    description: copy.sections[0]?.body || copy.heading,
    breadcrumbLabel: copy.heading,
  });

  return (
    <main className="pcg-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <section className="border-b border-[var(--color-line)] bg-[var(--color-cream)] py-14 sm:py-20">
        <div className="pcg-narrow">
          <Link
            href={`/${locale}`}
            className="btn-outline min-h-[42px] px-4 text-xs"
          >
            ← {dict.privacy.backHome}
          </Link>

          <h1 className="font-display mt-8 text-3xl font-semibold tracking-[-0.04em] text-[var(--color-ink-dark)] sm:text-5xl">
            {copy.heading}
          </h1>
          <p className="font-mono-tabular mt-3 text-xs font-extrabold uppercase tracking-[0.14em] text-[#a69e90]">
            {copy.updated}
          </p>
        </div>
      </section>

      <div className="pcg-narrow py-12 sm:py-16">
        <div className="rounded-[18px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] p-6 text-sm leading-relaxed text-[#d4ccbe]">
          <p className="font-mono-tabular text-xs font-extrabold uppercase tracking-[0.14em] text-[#c5a059]">
            {copy.operatorTitle}
          </p>
          <ul className="mt-3 space-y-1.5 text-xs sm:text-sm">
            <li>
              {copy.serviceLabel}: <strong className="font-bold text-[var(--color-ink-dark)]">{copy.serviceValue}</strong>
            </li>
            <li>
              {copy.baseLabel}: <strong className="font-bold text-[var(--color-ink-dark)]">{copy.baseValue}</strong>
            </li>
            <li>
              {copy.contactLabel}:{" "}
              <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
                {parsePhoneNumbers(settings.phone_display).map((phoneItem, idx) => (
                  <span key={phoneItem.href} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span className="text-[#867e71]" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <a href={phoneItem.href} className="font-mono-tabular font-semibold whitespace-nowrap text-[var(--color-accent-on-light)] hover:underline">
                      {phoneItem.display}
                    </a>
                  </span>
                ))}
                <span className="text-[#867e71]" aria-hidden="true">
                  ·
                </span>
                <a href={`mailto:${settings.contact_email}`} className="font-semibold text-[var(--color-accent-on-light)] hover:underline">
                  {settings.contact_email}
                </a>
              </span>
            </li>
            <li>
              {copy.lawLabel}: <strong className="font-bold text-[var(--color-ink-dark)]">{copy.lawValue}</strong>
            </li>
          </ul>
        </div>

        <div className="mt-10 space-y-8 border-t border-[var(--color-line)] pt-10">
          {copy.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--color-ink-dark)]">
                {section.heading}
              </h2>
              <p className="mt-3 max-w-[68ch] text-base leading-[1.8] text-[#d4ccbe]">
                {section.body}
              </p>
            </section>
          ))}

          <section className="border-t border-[var(--color-line)] pt-8 text-xs font-semibold text-[#b5ada0]">
            <p>
              {copy.seeAlso}{" "}
              <Link href={`/${locale}/privacy`} className="text-[var(--color-accent-on-light)] underline underline-offset-4">
                {copy.privacyLink}
              </Link>{" "}
              ·{" "}
              <Link href={`/${locale}/contact`} className="text-[var(--color-accent-on-light)] underline underline-offset-4">
                {copy.contactLink}
              </Link>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
