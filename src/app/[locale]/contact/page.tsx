import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/FormsAndFooter";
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
    title: `${dict.nav.contact} | PrimeCarGeo`,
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

  return (
    <main className="min-h-screen bg-[var(--color-onyx)] text-[var(--color-ink-light)]">
      <div className="mx-auto max-w-[1400px] px-4 pt-12 sm:px-8">
        <Link
          href={`/${locale}`}
          className="inline-flex min-h-[44px] items-center border border-white/20 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[var(--color-gold)] transition-colors duration-200 hover:border-[var(--color-gold)]"
        >
          ← {dict.privacy.backHome}
        </Link>

        <div className="mt-8 border border-[#BF9850]/30 bg-[var(--color-onyx-elevated)] p-6 text-sm text-[var(--color-ink-secondary-dark)]">
          <p className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-[var(--color-gold)]">
            Company & Legal Notice
          </p>
          <p className="mt-2">
            Operator: <strong>[FILL IN: Legal Entity Name & Identification Code]</strong> · Registered Address:{" "}
            <strong>[FILL IN: Street Address, Tbilisi, Georgia]</strong>
          </p>
        </div>
      </div>

      <ContactSection locale={locale} dict={dict} settings={settings} />
    </main>
  );
}
