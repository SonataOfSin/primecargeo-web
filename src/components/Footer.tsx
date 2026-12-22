import Link from "next/link";
import { parsePhoneNumbers, SITE_CONFIG } from "@/lib/config";
import type { SiteSettings } from "@/lib/db";
import type { Dictionary, Locale } from "@/lib/i18n";

export function Footer({
  locale,
  dict,
  settings,
}: {
  locale: Locale;
  dict: Dictionary;
  settings: SiteSettings;
}) {
  const year = 2026;
  const isKa = locale === "ka";
  const socialLinks = [
    { name: "Instagram", href: settings.instagram_url },
    { name: "TikTok", href: settings.tiktok_url },
    { name: "Facebook", href: settings.facebook_url },
  ].filter((s) => Boolean(s.href));

  const termsLabel =
    locale === "ru"
      ? "Условия обслуживания"
      : locale === "ka"
        ? "მომსახურების პირობები"
        : "Terms of Service";

  const contactPageLabel =
    locale === "ru"
      ? "Контакты и диспетчерская"
      : locale === "ka"
        ? "კონტაქტი და დისპეტჩერი"
        : "Contact & Dispatch";

  const headingClass = `text-[11px] font-extrabold text-[#d8e1f0] ${
    isKa ? "tracking-normal" : "uppercase tracking-[0.14em]"
  }`;

  const linkClass =
    "inline-flex min-h-[36px] items-center text-[13px] text-[#8d9fbb] transition-colors duration-200 hover:text-[var(--color-accent)]";

  return (
    <footer className="border-t border-[var(--color-line-dark)] bg-[var(--color-night)] pb-24 text-white md:pb-8">
      <div className="pcg-container">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 sm:py-18 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <Link
              href={`/${locale}`}
              prefetch={false}
              translate="no"
              className="inline-flex items-center gap-2.5"
              aria-label="PrimeCarGeo — Home"
            >
              <span className="pcg-brand-mark" aria-hidden="true" />
              <span className="font-serif-editorial text-[25px] leading-none text-white">
                PrimeCar<span className="text-[var(--color-accent)]">Geo</span>
              </span>
            </Link>

            <p className="mt-5 max-w-[320px] text-[13px] leading-[1.75] text-[#889ab5]">
              {dict.footer.tagline}
            </p>

            {socialLinks.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2.5">
                {socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center rounded-full border border-[var(--color-line-dark)] px-3.5 text-xs font-bold text-[#aebdd4] transition-colors duration-200 hover:bg-[var(--color-accent)] hover:text-[var(--color-ink)]"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          <nav aria-label={dict.footer.explore}>
            <h2 className={headingClass}>{dict.footer.explore}</h2>
            <ul className="mt-3.5 space-y-1">
              <li>
                <Link prefetch={false} href={`/${locale}/delegations`} className={linkClass}>
                  {dict.nav.delegations}
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={`/${locale}/aviation`} className={linkClass}>
                  {dict.nav.aviation}
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={`/${locale}/wellness`} className={linkClass}>
                  {dict.nav.wellness}
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={`/${locale}/fleet`} className={linkClass}>
                  {dict.nav.fleetAirports}
                </Link>
              </li>
              <li>
                <Link
                  prefetch={false}
                  href={`/${locale}/fleet/mercedes-maybach-s-class`}
                  className={linkClass}
                >
                  Maybach S-Class
                </Link>
              </li>
              <li>
                <Link
                  prefetch={false}
                  href={`/${locale}/fleet/mercedes-maybach-eqs-680-suv`}
                  className={linkClass}
                >
                  Maybach EQS 680 SUV
                </Link>
              </li>
              <li>
                <Link
                  prefetch={false}
                  href={`/${locale}/fleet/mercedes-s-class`}
                  className={linkClass}
                >
                  Mercedes-Benz S-Class
                </Link>
              </li>
              <li>
                <Link
                  prefetch={false}
                  href={`/${locale}/fleet/mercedes-v-class`}
                  className={linkClass}
                >
                  Mercedes-Benz V-Class
                </Link>
              </li>
              <li>
                <Link
                  prefetch={false}
                  href={`/${locale}/fleet/toyota-camry`}
                  className={linkClass}
                >
                  Toyota Camry Hybrid AWD
                </Link>
              </li>
              <li>
                <Link
                  prefetch={false}
                  href={`/${locale}/fleet#destinations`}
                  className={linkClass}
                >
                  {dict.nav.destinations}
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={`/${locale}/fleet#pricing`} className={linkClass}>
                  {dict.nav.pricing}
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={`/${locale}/blog`} className={linkClass}>
                  {dict.nav.guides}
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className={headingClass}>{dict.footer.contact}</h2>
            <ul className="mt-3.5 space-y-1.5">
              {parsePhoneNumbers(settings.phone_display).map((phoneItem) => (
                <li key={phoneItem.href}>
                  <a
                    href={phoneItem.href}
                    className={`font-mono-tabular whitespace-nowrap ${linkClass}`}
                  >
                    {phoneItem.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${settings.contact_email}`}
                  className={`break-all ${linkClass}`}
                >
                  {settings.contact_email}
                </a>
              </li>
              <li className="pt-1 text-[13px] text-[#8d9fbb]">{dict.footer.based}</li>
            </ul>
          </div>

          <nav aria-label={dict.footer.legal}>
            <h2 className={headingClass}>{dict.footer.legal}</h2>
            <ul className="mt-3.5 space-y-1">
              <li>
                <Link prefetch={false} href={`/${locale}/about`} className={linkClass}>
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={`/${locale}/privacy`} className={linkClass}>
                  {dict.footer.privacy}
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={`/${locale}/terms`} className={linkClass}>
                  {termsLabel}
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={`/${locale}/contact`} className={linkClass}>
                  {contactPageLabel}
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <nav
          aria-label={
            locale === "ru"
              ? "Популярные маршруты и тарифы"
              : locale === "ka"
                ? "პოპულარული მარშრუტები და ტარიფები"
                : "Chauffeur Routes & Charters"
          }
          className="border-t border-[var(--color-line-dark)] py-6"
        >
          <p className={headingClass}>
            {locale === "ru"
              ? "Аэропорты, почасовая и дневная аренда"
              : locale === "ka"
                ? "აეროპორტები, საათობრივი და დღიური მომსახურება"
                : "Airports, Hourly & Full-Day Charters"}
          </p>
          <ul className="mt-2.5 flex flex-wrap gap-x-6 gap-y-1">
            {[
              {
                href: `/${locale}/routes/tbilisi-airport-transfer`,
                label:
                  locale === "ru"
                    ? "Аэропорт Тбилиси (TBS)"
                    : locale === "ka"
                      ? "თბილისის აეროპორტი (TBS)"
                      : "Tbilisi Airport (TBS)",
              },
              {
                href: `/${locale}/routes/corporate-chauffeur-tbilisi`,
                label:
                  locale === "ru"
                    ? "Почасовая и корпоративная аренда"
                    : locale === "ka"
                      ? "საათობრივი და კორპორაციული დაქირავება"
                      : "Hourly & Corporate Tbilisi",
              },
              {
                href: `/${locale}/routes/kakheti-wine-tour-chauffeur`,
                label:
                  locale === "ru"
                    ? "Кахетия (полный день)"
                    : locale === "ka"
                      ? "კახეთი (სრული დღე)"
                      : "Kakheti Full-Day",
              },
              {
                href: `/${locale}/routes/tsinandali-estate-kakheti-transfer`,
                label: "Tsinandali Estate",
              },
              {
                href: `/${locale}/routes/lopota-lake-resort-transfer`,
                label: "Lopota Lake Resort",
              },
              {
                href: `/${locale}/routes/kutaisi-airport-to-tbilisi-transfer`,
                label:
                  locale === "ru"
                    ? "Аэропорт Кутаиси (KUT)"
                    : locale === "ka"
                      ? "ქუთაისის აეროპორტი (KUT)"
                      : "Kutaisi Airport (KUT)",
              },
            ].map((routeItem) => (
              <li key={routeItem.href}>
                <Link prefetch={false} href={routeItem.href} className={linkClass}>
                  {routeItem.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-[var(--color-line-dark)] py-6 text-xs text-[#6f829e]">
          <p>
            © {year} <span translate="no">{SITE_CONFIG.brandName}</span>.{" "}
            {dict.footer.rights}
          </p>
          <p>{dict.contact.basedValue}</p>
        </div>
      </div>
    </footer>
  );
}
