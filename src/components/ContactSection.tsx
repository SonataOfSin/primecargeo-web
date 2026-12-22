"use client";

import { useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { parsePhoneNumbers, SITE_CONFIG } from "@/lib/config";
import type { Dictionary, Locale } from "@/lib/i18n";

export function ContactSection({
  locale,
  contact,
  phoneDisplay,
  contactEmail,
  whatsappNumber = SITE_CONFIG.whatsappNumber,
  whatsappLabel = "WhatsApp Concierge",
  whatsappText,
  topic,
  headingAs = "h2",
}: {
  locale: Locale;
  contact: Dictionary["contact"];
  phoneDisplay: string;
  contactEmail: string;
  whatsappNumber?: string;
  whatsappLabel?: string;
  whatsappText?: string;
  /** Sent with the message so dispatch knows which service page it came from. */
  topic?: string;
  headingAs?: "h1" | "h2";
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [journey, setJourney] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatusMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          journey: topic ? `${topic}: ${journey}` : journey,
          locale,
        }),
      });
      if (!res.ok) {
        const d = (await res.json()) as { error?: string };
        throw new Error(d.error || contact.error);
      }
      setStatusMsg({ ok: true, text: contact.success });
      setFullName("");
      setEmail("");
      setPhone("");
      setJourney("");
    } catch (err) {
      setStatusMsg({
        ok: false,
        text: err instanceof Error ? err.message : contact.error,
      });
    } finally {
      setSubmitting(false);
    }
  }

  const isKa = locale === "ka";
  const waHref = `https://wa.me/${whatsappNumber}${
    whatsappText ? `?text=${encodeURIComponent(whatsappText)}` : ""
  }`;
  const headingClass = `font-display mt-4 font-semibold text-white ${
    isKa
      ? "text-[30px] leading-[1.2] tracking-normal sm:text-[38px]"
      : "text-[32px] leading-[1.08] tracking-[-0.045em] sm:text-[46px]"
  }`;
  const darkLabelClass = `mb-1.5 block text-[11px] font-extrabold text-[#a7b7cf] ${
    isKa ? "tracking-normal" : "tracking-[0.05em]"
  }`;
  const darkInputClass =
    "w-full min-w-0 rounded-[12px] border border-white/14 bg-white/[0.05] px-3.5 text-base sm:text-sm text-white outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#6f829e] [color-scheme:dark] focus:border-[var(--color-accent)]";

  return (
    <section
      id="contact"
      className="pcg-section bg-[var(--color-night)] text-white"
    >
      <div className="pcg-container grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div data-reveal="">
          <p className="pcg-eyebrow pcg-eyebrow--light">{contact.eyebrow}</p>
          {headingAs === "h1" ? (
            <h1 className={headingClass}>{contact.title}</h1>
          ) : (
            <h2 className={headingClass}>{contact.title}</h2>
          )}

          <dl className="my-8 grid gap-5">
            <div>
              <dt className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#8c9eb9]">
                {contact.label247}
              </dt>
              <dd className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 text-[18px] font-bold tracking-[-0.02em] sm:text-[19px]">
                {parsePhoneNumbers(phoneDisplay).map((phoneItem) => (
                  <a
                    key={phoneItem.href}
                    href={phoneItem.href}
                    className="font-mono-tabular border-b border-white/25 pb-0.5 whitespace-nowrap transition-colors duration-200 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  >
                    {phoneItem.display}
                  </a>
                ))}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#8c9eb9]">
                {contact.labelEmail}
              </dt>
              <dd className="mt-1.5 text-[18px] font-bold tracking-[-0.02em] sm:text-[19px]">
                <a
                  href={`mailto:${contactEmail}`}
                  className="border-b border-white/25 pb-0.5 break-all transition-colors duration-200 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  {contactEmail}
                </a>
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#8c9eb9]">
                {contact.labelBased}
              </dt>
              <dd className="mt-1.5 text-[18px] font-bold tracking-[-0.02em] text-white/90 sm:text-[19px]">
                {contact.basedValue}
              </dd>
            </div>
          </dl>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary min-h-[48px] px-6 text-[13px]"
          >
            <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
            <span>{whatsappLabel}</span>
          </a>
        </div>

        <form
          data-reveal=""
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-4 rounded-[26px] border border-[var(--color-line-dark)] bg-[var(--color-ink-elevated)] p-6 sm:grid-cols-2 sm:p-9"
        >
          <div>
            <label htmlFor="concierge-name" className={darkLabelClass}>
              {contact.fields.name} <span className="text-[var(--color-accent)]">*</span>
            </label>
            <input
              id="concierge-name"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={`h-12 ${darkInputClass}`}
            />
          </div>

          <div>
            <label htmlFor="concierge-email" className={darkLabelClass}>
              {contact.fields.email} <span className="text-[var(--color-accent)]">*</span>
            </label>
            <input
              id="concierge-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`h-12 ${darkInputClass}`}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="concierge-phone" className={darkLabelClass}>
              {contact.fields.phone}
            </label>
            <input
              id="concierge-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={`h-12 ${darkInputClass}`}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="concierge-journey" className={darkLabelClass}>
              {contact.fields.journey} <span className="text-[var(--color-accent)]">*</span>
            </label>
            <textarea
              id="concierge-journey"
              name="journey"
              rows={4}
              required
              value={journey}
              onChange={(e) => setJourney(e.target.value)}
              placeholder={contact.fields.journeyPh}
              className={`min-h-[112px] py-3 ${darkInputClass}`}
            />
          </div>

          {statusMsg && (
            <p
              role={statusMsg.ok ? "status" : "alert"}
              aria-live="polite"
              className={`sm:col-span-2 rounded-[12px] border px-4 py-3 text-sm font-medium ${
                statusMsg.ok
                  ? "border-[var(--color-accent)]/40 bg-white/[0.04] text-[#dde5f2]"
                  : "border-[var(--color-error)]/60 bg-[var(--color-error-bg)] text-[var(--color-error-text)]"
              }`}
            >
              {statusMsg.text}
            </p>
          )}

          <div className="sm:col-span-2 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary min-h-[48px] w-full px-6 text-[13px] disabled:opacity-60"
            >
              <span>{submitting ? contact.sending : contact.send}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
