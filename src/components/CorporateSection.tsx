"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, CheckCircle2 } from "lucide-react";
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

  const isKa = locale === "ka";
  const fieldLabelClass = `mb-1.5 block text-[11px] font-extrabold text-[#b5ada0] ${
    isKa ? "tracking-normal" : "tracking-[0.05em]"
  }`;
  const inputClass =
    "w-full min-w-0 rounded-[12px] border border-[var(--color-line)] bg-[var(--color-ink-surface)] px-3.5 text-base sm:text-sm text-[var(--color-ink-dark)] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#9a9285] focus:border-[#c5a059] focus:shadow-[0_0_0_3px_rgba(158,182,94,0.2)]";

  return (
    <section
      id="corporate"
      className="pcg-section bg-[var(--color-paper)] text-[var(--color-ink-dark)]"
    >
      <div className="pcg-container grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div data-reveal="">
          <p className="pcg-eyebrow">{corporate.eyebrow}</p>
          <h2
            className={`font-display mt-4 font-semibold text-[var(--color-ink-dark)] ${
              isKa
                ? "text-[30px] leading-[1.2] tracking-normal sm:text-[38px]"
                : "text-[32px] leading-[1.08] tracking-[-0.045em] sm:text-[46px]"
            }`}
          >
            {corporate.title}
          </h2>
          <p className="mt-5 max-w-[54ch] text-[16px] leading-[1.8] text-[var(--color-ink-muted-light)]">
            {corporate.lede}
          </p>

          <ul className="my-7 grid gap-3">
            {corporate.points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm font-semibold leading-[1.5] text-[var(--color-ink-dark)]"
              >
                <CheckCircle2
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--color-accent-on-light)]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <Link
            prefetch={false}
            href={`/${locale}/routes/corporate-chauffeur-tbilisi`}
            className="pcg-link-arrow text-[var(--color-ink-dark)]"
          >
            <span>
              {locale === "ru"
                ? "Подробнее о корпоративном обслуживании"
                : locale === "ka"
                  ? "ვრცლად კორპორაციული სერვისის შესახებ"
                  : "Read corporate & diplomatic brief"}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div
          data-reveal=""
          className="rounded-[26px] border border-[var(--color-line)] bg-[var(--color-ink-elevated)] p-6 shadow-[var(--shadow-soft)] sm:p-9"
        >
          {done ? (
            <div className="py-6 text-center" role="status" aria-live="polite">
              <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-ink)]">
                <Check className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--color-accent-on-light)]">
                {corporate.successTitle}
              </p>
              <h3 className="font-display mt-2 text-2xl font-semibold text-[var(--color-ink-dark)] sm:text-3xl">
                {corporate.successBody}
              </h3>
              <button
                type="button"
                onClick={() => setDone(false)}
                className="btn-outline mt-6 min-h-[44px] px-6 text-xs"
              >
                {newRequestLabel}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="corp-company" className={fieldLabelClass}>
                  {corporate.fields.company} <span className="text-[#f59b9b]">*</span>
                </label>
                <input
                  id="corp-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className={`h-12 ${inputClass}`}
                />
              </div>

              <div>
                <label htmlFor="corp-contact-name" className={fieldLabelClass}>
                  {corporate.fields.contactName} <span className="text-[#f59b9b]">*</span>
                </label>
                <input
                  id="corp-contact-name"
                  name="contactName"
                  type="text"
                  autoComplete="name"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className={`h-12 ${inputClass}`}
                />
              </div>

              <div>
                <label htmlFor="corp-work-email" className={fieldLabelClass}>
                  {corporate.fields.workEmail} <span className="text-[#f59b9b]">*</span>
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
                  className={`h-12 ${inputClass}`}
                />
              </div>

              <div>
                <label htmlFor="corp-phone" className={fieldLabelClass}>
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
                  className={`h-12 ${inputClass}`}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="corp-monthly-rides" className={fieldLabelClass}>
                  {corporate.fields.monthlyRides}
                </label>
                <input
                  id="corp-monthly-rides"
                  name="monthlyRides"
                  type="text"
                  autoComplete="off"
                  value={monthlyRides}
                  onChange={(e) => setMonthlyRides(e.target.value)}
                  className={`h-12 ${inputClass}`}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="corp-requirements" className={fieldLabelClass}>
                  {corporate.fields.requirements}
                </label>
                <textarea
                  id="corp-requirements"
                  name="requirements"
                  rows={3}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder={corporate.fields.requirementsPh}
                  className={`min-h-[96px] py-3 ${inputClass}`}
                />
              </div>

              {error && (
                <p
                  role="alert"
                  aria-live="polite"
                  className="sm:col-span-2 rounded-[12px] border border-[#c2553a]/40 bg-[#2a1414] px-4 py-3 text-sm font-semibold text-[#f59b9b]"
                >
                  {error}
                </p>
              )}

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-dark min-h-[48px] w-full px-6 text-[13px] disabled:opacity-60"
                >
                  <span>{submitting ? corporate.submitting : corporate.submit}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
