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

  return (
    <footer className="border-t border-white/10 bg-[var(--color-onyx)] pt-16 pb-32 text-[var(--color-ink-light)] md:pb-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <span translate="no" className="font-display text-3xl font-medium tracking-[-0.02em]">
              PrimeCar<span className="text-[var(--color-gold)]">Geo</span>
            </span>
            <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-[var(--color-ink-muted-dark)]">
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
                    className="inline-flex min-h-[44px] items-center border border-white/15 px-4 text-xs text-[var(--color-ink-secondary-dark)] transition-colors duration-150 hover:border-[var(--color-accent-light)] hover:text-[var(--color-accent-light)]"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-medium text-[var(--color-accent-light)]">
              {dict.footer.explore}
            </p>
            <ul className="mt-3 space-y-0.5 text-sm text-[var(--color-ink-secondary-dark)]">
              <li>
                <Link prefetch={false} href={`/${locale}#fleet`} className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]">
                  {dict.nav.fleet}
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={`/${locale}/fleet/mercedes-maybach-s-class`} className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]">
                  Maybach S-Class
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={`/${locale}/fleet/mercedes-maybach-eqs-680-suv`} className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]">
                  Maybach EQS 680 SUV
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={`/${locale}/fleet/mercedes-s-class`} className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]">
                  Mercedes-Benz S-Class
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={`/${locale}/fleet/mercedes-v-class`} className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]">
                  Mercedes-Benz V-Class
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={`/${locale}#destinations`} className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]">
                  {dict.nav.destinations}
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={`/${locale}#pricing`} className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]">
                  {dict.nav.pricing}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-medium text-[var(--color-accent-light)]">
              {dict.footer.contact}
            </p>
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
                      className="font-mono-tabular inline-flex min-h-[44px] items-center whitespace-nowrap transition-colors duration-150 hover:text-[var(--color-accent-light)]"
                    >
                      {phoneItem.display}
                    </a>
                  </span>
                ))}
              </li>
              <li>
                <a
                  href={`mailto:${settings.contact_email}`}
                  className="inline-flex min-h-[44px] items-center break-all transition-colors duration-150 hover:text-[var(--color-accent-light)]"
                >
                  {settings.contact_email}
                </a>
              </li>
              <li className="pt-1 text-[var(--color-ink-muted-dark)]">{dict.footer.based}</li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <p className="text-xs font-medium text-[var(--color-accent-light)]">
              {dict.footer.legal}
            </p>
            <ul className="mt-3 space-y-0.5 text-sm text-[var(--color-ink-secondary-dark)]">
              <li>
                <Link
                  prefetch={false}
                  href={`/${locale}/about`}
                  className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]"
                >
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  prefetch={false}
                  href={`/${locale}/privacy`}
                  className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]"
                >
                  {dict.footer.privacy}
                </Link>
              </li>
              <li>
                <Link
                  prefetch={false}
                  href={`/${locale}/terms`}
                  className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]"
                >
                  {termsLabel}
                </Link>
              </li>
              <li>
                <Link
                  prefetch={false}
                  href={`/${locale}/contact`}
                  className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]"
                >
                  {contactPageLabel}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-8 text-xs text-[var(--color-ink-dim-dark)] sm:flex-row">
          <p>
            © {year} <span translate="no">{SITE_CONFIG.brandName}</span>. {dict.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
