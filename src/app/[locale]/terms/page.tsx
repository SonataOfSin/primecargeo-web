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
  const title =
    locale === "ru"
      ? "Условия обслуживания | PrimeCarGeo"
      : locale === "ka"
        ? "მომსახურების პირობები | PrimeCarGeo"
        : "Terms of Service | PrimeCarGeo";
  return { title };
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

  const heading =
    locale === "ru"
      ? "Условия обслуживания"
      : locale === "ka"
        ? "მომსახურების პირობები"
        : "Terms of Service";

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
          {heading}
        </h1>
        <p className="mt-3 font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--color-ink-muted-dark)]">
          Last updated: November 29, 2026
        </p>

        <div className="mt-8 border border-[#BF9850]/35 bg-[var(--color-onyx-elevated)] p-5 text-sm leading-relaxed text-[var(--color-ink-secondary-dark)]">
          <p className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--color-gold)]">
            Operator & Jurisdiction Placeholders (Complete Before Publishing)
          </p>
          <ul className="mt-3 space-y-1.5 text-xs sm:text-sm">
            <li>Service Operator: <strong>[FILL IN: Legal Entity Name & Registration ID]</strong></li>
            <li>Registered Office: <strong>[FILL IN: Registered Address, Tbilisi, Georgia]</strong></li>
            <li>Support Email: <strong>[FILL IN: Support Email, currently {settings.contact_email}]</strong></li>
            <li>Governing Law & Courts: <strong>[FILL IN: Laws of Georgia; Courts of Tbilisi, Georgia]</strong></li>
          </ul>
        </div>

        <div className="mt-12 space-y-8 border-t border-white/15 pt-10">
          <section>
            <h2 className="font-display text-2xl text-[var(--color-gold)]">
              1. Reservation Requests & Written Confirmation
            </h2>
            <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[var(--color-ink-secondary-dark)] sm:text-base">
              Submitting a booking form, corporate enquiry, or WhatsApp message constitutes a reservation request and does not create a binding transport contract until vehicle availability, schedule, and final fare are confirmed in writing by PrimeCarGeo dispatch. No online card payment is collected automatically through this website.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-[var(--color-gold)]">
              2. Tariffs, Currency & Payment
            </h2>
            <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[var(--color-ink-secondary-dark)] sm:text-base">
              All rates are quoted per vehicle (never per passenger seat) in Georgian Lari (GEL) with chauffeur service included. USD and EUR figures shown on the website are indicative conversions for convenience only. Accepted payment methods: {settings.payment_methods} ([FILL IN: Confirm exact invoicing/card settlement terms]).
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-[var(--color-gold)]">
              3. Airport Waiting Time, Changes & Cancellations
            </h2>
            <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[var(--color-ink-secondary-dark)] sm:text-base">
              Airport arrivals include up to 60 minutes of complimentary waiting time after actual flight landing. Standard city pickups include [FILL IN: e.g., 15 minutes] of complimentary waiting. Cancellations made at least {settings.cancellation_hours} hours prior to scheduled pickup are free of charge; late cancellations or no-shows may incur [FILL IN: Late cancellation / no-show fee policy].
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-[var(--color-gold)]">
              4. Passenger Safety, Insurance & Liability
            </h2>
            <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[var(--color-ink-secondary-dark)] sm:text-base">
              Passengers must comply with Georgian road safety regulations, including seatbelt use and child-restraint requirements. Vehicle insurance and carrier liability are governed by [FILL IN: Insurance Policy Provider & Statutory Liability Limits]. PrimeCarGeo is not liable for missed flights or consequential losses caused by force majeure, severe mountain weather, road closures (such as Cross Pass winter closures), or border delays.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-[var(--color-gold)]">
              5. Independent Operator & Trademark Notice
            </h2>
            <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[var(--color-ink-secondary-dark)] sm:text-base">
              PrimeCarGeo is an independent private chauffeur operator in Georgia and is not affiliated with, endorsed by, or sponsored by Mercedes-Benz Group AG or Meta Platforms, Inc. Mercedes-Benz®, Mercedes-Maybach®, S-Class®, V-Class®, and EQS® are descriptive references to vehicle models in our fleet. Vehicle photographs shown prior to final fleet photography updates may be illustrative model representations.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
