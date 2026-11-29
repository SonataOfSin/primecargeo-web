import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSiteSettings } from "@/lib/db";
import { getDictionary, isValidLocale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: `${dict.privacy.title} | PrimeCarGeo`,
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

  return (
    <main className="min-h-screen bg-[var(--color-onyx)] px-4 py-20 text-[var(--color-ink-light)] sm:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href={`/${locale}`}
            className="inline-flex min-h-[44px] items-center border border-white/20 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[var(--color-gold)] transition-colors duration-200 hover:border-[var(--color-gold)]"
          >
            ← {dict.privacy.backHome}
          </Link>
          <span className="border border-[#BF9850]/40 bg-[var(--color-onyx-elevated)] px-3 py-1.5 font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[var(--color-gold)]">
            Draft for Legal Review
          </span>
        </div>

        <h1 className="mt-10 font-display text-4xl font-normal text-[var(--color-ink-light)] sm:text-6xl">
          {dict.privacy.title}
        </h1>
        <p className="mt-3 font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--color-ink-muted-dark)]">
          {dict.privacy.updated}
        </p>

        <div className="mt-8 border border-[#BF9850]/35 bg-[var(--color-onyx-elevated)] p-5 text-sm leading-relaxed text-[var(--color-ink-secondary-dark)]">
          <p className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--color-gold)]">
            Data Controller Details (Complete Before Publishing)
          </p>
          <ul className="mt-3 space-y-1.5 text-xs sm:text-sm">
            <li>Legal Entity: <strong>[FILL IN: Registered Legal Entity Name, e.g., LLC PrimeCarGeo]</strong></li>
            <li>Identification / Tax ID: <strong>[FILL IN: Georgian Identification Number]</strong></li>
            <li>Registered Address: <strong>[FILL IN: Full Physical / Legal Address, Tbilisi, Georgia]</strong></li>
            <li>Privacy & Support Email: <strong>[FILL IN: Official Domain Email, currently {settings.contact_email}]</strong></li>
            <li>Dispatch Telephone: <span className="font-mono-tabular">{settings.phone_display}</span></li>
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
            <h2 className="font-display text-2xl text-[var(--color-gold)]">
              5. Third-Party Processors & Self-Hosted Assets
            </h2>
            <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[var(--color-ink-secondary-dark)] sm:text-base">
              Web fonts are self-hosted directly on our server so visitor IP addresses are not sent to external font CDNs. Live currency reference rates (GEL, USD, EUR) are fetched server-to-server from the European Central Bank / Frankfurter API without transmitting visitor data. When you submit a form or click a WhatsApp button, data is processed via our hosting database, transactional email provider ([FILL IN: e.g., Resend / SMTP Provider]), or WhatsApp Ireland Limited / Meta Platforms when initiated by you.
            </p>
          </section>

          <section className="border-t border-white/10 pt-8 text-xs text-[var(--color-ink-dim-dark)]">
            <p>
              See also:{" "}
              <Link href={`/${locale}/terms`} className="text-[var(--color-gold)] underline underline-offset-4">
                Terms of Service
              </Link>{" "}
              ·{" "}
              <Link href={`/${locale}/contact`} className="text-[var(--color-gold)] underline underline-offset-4">
                Contact & Legal Info
              </Link>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
