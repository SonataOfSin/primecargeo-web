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

  const headingClass = `text-[11px] font-semibold text-[var(--color-accent-light)] ${
    isKa ? "tracking-normal" : "uppercase tracking-[0.16em]"
  }`;

  const linkClass =
    "inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)] motion-reduce:transition-none";

  return (
    <footer className="bg-[var(--color-ink)] pb-32 text-[var(--color-ink-light)] md:pb-16">
      <div className="mx-auto max-w-[var(--container-max)] px-6 sm:px-10">
        <div className="gold-rule" aria-hidden="true" />
      </div>

      <div className="mx-auto max-w-[var(--container-max)] px-6 pt-16 sm:px-10 sm:pt-20">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <span
              translate="no"
              className="text-2xl font-semibold tracking-[-0.02em] text-[var(--color-ink-light)]"
            >
              PrimeCar<span className="text-[var(--color-accent)]">Geo</span>
            </span>
            <p className="mt-4 max-w-[42ch] text-sm leading-[1.6] font-light text-[var(--color-ink-muted-dark)]">
              {dict.footer.tagline}
            </p>

            {socialLinks.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-[var(--radius-btn)] border border-white/15 px-4 text-xs text-[var(--color-ink-secondary-dark)] transition-colors duration-150 hover:border-[var(--color-accent)] hover:text-[var(--color-accent-light)] motion-reduce:transition-none"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <p className={headingClass}>{dict.footer.explore}</p>
            <ul className="mt-3 space-y-0.5 text-sm text-[var(--color-ink-secondary-dark)]">
              <li>
                <Link prefetch={false} href={`/${locale}#fleet`} className={linkClass}>
                  {dict.nav.fleet}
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
                  href={`/${locale}#destinations`}
                  className={linkClass}
                >
                  {dict.nav.destinations}
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={`/${locale}#pricing`} className={linkClass}>
                  {dict.nav.pricing}
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={`/${locale}/blog`} className={linkClass}>
                  {dict.nav.guides}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className={headingClass}>{dict.footer.contact}</p>
            <ul className="mt-3 space-y-1 text-sm text-[var(--color-ink-secondary-dark)]">
              <li className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                {parsePhoneNumbers(settings.phone_display).map((phoneItem, idx) => (
                  <span key={phoneItem.href} className="inline-flex items-center gap-2.5">
                    {idx > 0 && (
                      <span className="text-[var(--color-ink-dim-dark)]" aria-hidden="true">
                        /
                      </span>
                    )}
                    <a
                      href={phoneItem.href}
                      className={`font-mono-tabular whitespace-nowrap ${linkClass}`}
                    >
                      {phoneItem.display}
                    </a>
                  </span>
                ))}
              </li>
              <li>
                <a
                  href={`mailto:${settings.contact_email}`}
                  className={`break-all ${linkClass}`}
                >
                  {settings.contact_email}
                </a>
              </li>
              <li className="pt-1 text-[var(--color-ink-muted-dark)]">
                {dict.footer.based}
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <p className={headingClass}>{dict.footer.legal}</p>
            <ul className="mt-3 space-y-0.5 text-sm text-[var(--color-ink-secondary-dark)]">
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
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-8 text-xs text-[var(--color-ink-dim-dark)] sm:flex-row">
          <p>
            © {year} <span translate="no">{SITE_CONFIG.brandName}</span>.{" "}
            {dict.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
