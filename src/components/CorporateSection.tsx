"use client";

import { useState } from "react";
import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";

export function CorporateSection({
  locale,
  corporate,
  newRequestLabel,
}: {
  locale: Locale;
  corporate: Dictionary["corporate"];
  newRequestLabel: string;
}) {
  const [company, setCompany] = useState("");
  const [contactName, setContactName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [monthlyRides, setMonthlyRides] = useState("");
  const [requirements, setRequirements] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/corporate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company,
          contactName,
          workEmail,
          phone,
          monthlyRides,
          requirements,
          locale,
        }),
      });
      if (!res.ok) {
        const d = (await res.json()) as { error?: string };
        throw new Error(d.error || corporate.errorText);
      }
      setDone(true);
      setCompany("");
      setContactName("");
      setWorkEmail("");
      setPhone("");
      setMonthlyRides("");
      setRequirements("");
    } catch (err) {
      setError(err instanceof Error ? err.message : corporate.errorText);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="corporate" className="bg-[var(--color-onyx)] py-16 text-[var(--color-ink-light)] sm:py-24">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-4 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-3xl leading-[1.12] font-medium text-[var(--color-ink-light)] sm:text-4xl">
            {corporate.title}
          </h2>
          <p className="mt-5 max-w-[58ch] text-sm leading-relaxed text-[var(--color-ink-muted-dark)] sm:text-base">
            {corporate.lede}
          </p>

          <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
            {corporate.points.map((point) => (
              <li key={point} className="flex items-center gap-3.5 text-sm text-[var(--color-ink-secondary-dark)]">
                <span className="h-px w-3 shrink-0 bg-[var(--color-gold)]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <Link
            prefetch={false}
            href={`/${locale}/routes/corporate-chauffeur-tbilisi`}
            className="mt-6 inline-flex min-h-[44px] items-center text-sm text-[var(--color-gold)] underline underline-offset-4 transition-opacity duration-150 hover:opacity-80"
          >
            {locale === "ru"
              ? "Подробнее о корпоративном обслуживании"
              : locale === "ka"
                ? "ვრცლად კორპორაციული სერვისის შესახებ"
                : "Read corporate & diplomatic brief"}
          </Link>
        </div>

        <div className="border border-white/15 bg-[var(--color-onyx-elevated)] p-6 sm:p-10 lg:col-span-7">
          {done ? (
            <div className="py-8" role="status" aria-live="polite">
              <p className="text-xs font-medium text-[var(--color-gold)]">
                {corporate.successTitle}
              </p>
              <p className="mt-3 font-display text-3xl text-[var(--color-ink-light)]">
                {corporate.successBody}
              </p>
              <button
                type="button"
                onClick={() => setDone(false)}
                className="mt-6 min-h-[44px] border border-white/20 px-5 py-2.5 text-sm font-normal text-[var(--color-ink-light)] transition-colors duration-150 hover:border-[var(--color-gold)]"
              >
                {newRequestLabel}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="corp-company"
                  className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                >
                  {corporate.fields.company} *
                </label>
                <input
                  id="corp-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="h-12 w-full border border-white/15 bg-[var(--color-onyx)] px-3.5 text-sm text-[var(--color-ink-light)] focus:border-[var(--color-gold)]"
                />
              </div>

              <div>
                <label
                  htmlFor="corp-contact-name"
                  className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                >
                  {corporate.fields.contactName} *
                </label>
                <input
                  id="corp-contact-name"
                  name="contactName"
                  type="text"
                  autoComplete="name"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="h-12 w-full border border-white/15 bg-[var(--color-onyx)] px-3.5 text-sm text-[var(--color-ink-light)] focus:border-[var(--color-gold)]"
                />
              </div>

              <div>
                <label
                  htmlFor="corp-work-email"
                  className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                >
                  {corporate.fields.workEmail} *
                </label>
                <input
                  id="corp-work-email"
                  name="workEmail"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  spellCheck={false}
                  required
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  className="h-12 w-full border border-white/15 bg-[var(--color-onyx)] px-3.5 text-sm text-[var(--color-ink-light)] focus:border-[var(--color-gold)]"
                />
              </div>

              <div>
                <label
                  htmlFor="corp-phone"
                  className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                >
                  {corporate.fields.phone}
                </label>
                <input
                  id="corp-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="h-12 w-full border border-white/15 bg-[var(--color-onyx)] px-3.5 text-sm text-[var(--color-ink-light)] focus:border-[var(--color-gold)]"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="corp-monthly-rides"
                  className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                >
                  {corporate.fields.monthlyRides}
                </label>
                <input
                  id="corp-monthly-rides"
                  name="monthlyRides"
                  type="text"
                  autoComplete="off"
                  value={monthlyRides}
                  onChange={(e) => setMonthlyRides(e.target.value)}
                  className="h-12 w-full border border-white/15 bg-[var(--color-onyx)] px-3.5 text-sm text-[var(--color-ink-light)] focus:border-[var(--color-gold)]"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="corp-requirements"
                  className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                >
                  {corporate.fields.requirements}
                </label>
                <textarea
                  id="corp-requirements"
                  name="requirements"
                  rows={3}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder={corporate.fields.requirementsPh}
                  className="w-full border border-white/15 bg-[var(--color-onyx)] p-3.5 text-sm text-[var(--color-ink-light)] placeholder:text-[var(--color-ink-dim-dark)] focus:border-[var(--color-gold)]"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  aria-live="polite"
                  className="sm:col-span-2 border-l-2 border-[var(--color-error)] pl-3 text-sm text-[var(--color-error-text)]"
                >
                  {error}
                </p>
              )}

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-gold h-12 w-full px-8 text-sm font-medium disabled:opacity-60 sm:w-auto"
                >
                  {submitting ? corporate.submitting : corporate.submit}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
