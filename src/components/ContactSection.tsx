"use client";

import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { parsePhoneNumbers } from "@/lib/config";
import type { Dictionary, Locale } from "@/lib/i18n";

export function ContactSection({
  locale,
  contact,
  phoneDisplay,
  contactEmail,
  headingAs = "h2",
}: {
  locale: Locale;
  contact: Dictionary["contact"];
  phoneDisplay: string;
  contactEmail: string;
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
        body: JSON.stringify({ fullName, email, phone, journey, locale }),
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

  return (
    <section id="contact" className="border-t border-white/10 bg-[var(--color-onyx)] py-16 text-[var(--color-ink-light)] sm:py-24">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-4 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          {headingAs === "h1" ? (
            <h1 className="font-display text-3xl leading-[1.12] font-medium text-[var(--color-ink-light)] sm:text-4xl">
              {contact.title}
            </h1>
          ) : (
            <h2 className="font-display text-3xl leading-[1.12] font-medium text-[var(--color-ink-light)] sm:text-4xl">
              {contact.title}
            </h2>
          )}

          <div className="mt-10 space-y-6 border-t border-white/10 pt-8 text-sm">
            <div className="flex items-start gap-4">
              <Phone className="mt-0.5 h-4 w-4 text-[var(--color-gold)]" aria-hidden="true" />
              <div>
                <p className="text-xs text-[var(--color-ink-muted-dark)]">
                  {contact.label247}
                </p>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  {parsePhoneNumbers(phoneDisplay).map((phoneItem, idx) => (
                    <span key={phoneItem.href} className="inline-flex items-baseline gap-3">
                      {idx > 0 && (
                        <span className="text-[var(--color-ink-dim-dark)]" aria-hidden="true">
                          /
                        </span>
                      )}
                      <a
                        href={phoneItem.href}
                        className="font-mono-tabular inline-flex min-h-[44px] items-center whitespace-nowrap text-lg text-[var(--color-ink-light)] transition-colors duration-150 hover:text-[var(--color-accent-light)] sm:text-xl"
                      >
                        {phoneItem.display}
                      </a>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="mt-0.5 h-4 w-4 text-[var(--color-gold)]" aria-hidden="true" />
              <div>
                <p className="text-xs text-[var(--color-ink-muted-dark)]">
                  {contact.labelEmail}
                </p>
                <a
                  href={`mailto:${contactEmail}`}
                  className="mt-1 inline-flex min-h-[44px] items-center break-all text-base text-[var(--color-ink-light)] transition-colors duration-150 hover:text-[var(--color-accent-light)]"
                >
                  {contactEmail}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="mt-0.5 h-4 w-4 text-[var(--color-gold)]" aria-hidden="true" />
              <div>
                <p className="text-xs text-[var(--color-ink-muted-dark)]">
                  {contact.labelBased}
                </p>
                <p className="mt-1 text-base text-[var(--color-ink-secondary-dark)]">{contact.basedValue}</p>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-5 border border-white/15 bg-[var(--color-onyx-elevated)] p-6 sm:grid-cols-2 sm:p-10 lg:col-span-7"
        >
          <div>
            <label
              htmlFor="concierge-name"
              className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
            >
              {contact.fields.name} *
            </label>
            <input
              id="concierge-name"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="h-12 w-full border border-white/15 bg-[var(--color-onyx)] px-3.5 text-sm text-[var(--color-ink-light)] focus:border-[var(--color-gold)]"
            />
          </div>

          <div>
            <label
              htmlFor="concierge-email"
              className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
            >
              {contact.fields.email} *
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
              className="h-12 w-full border border-white/15 bg-[var(--color-onyx)] px-3.5 text-sm text-[var(--color-ink-light)] focus:border-[var(--color-gold)]"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="concierge-phone"
              className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
            >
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
              className="h-12 w-full border border-white/15 bg-[var(--color-onyx)] px-3.5 text-sm text-[var(--color-ink-light)] focus:border-[var(--color-gold)]"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="concierge-journey"
              className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
            >
              {contact.fields.journey} *
            </label>
            <textarea
              id="concierge-journey"
              name="journey"
              rows={4}
              required
              value={journey}
              onChange={(e) => setJourney(e.target.value)}
              placeholder={contact.fields.journeyPh}
              className="w-full border border-white/15 bg-[var(--color-onyx)] p-3.5 text-sm text-[var(--color-ink-light)] placeholder:text-[var(--color-ink-dim-dark)] focus:border-[var(--color-gold)]"
            />
          </div>

          {statusMsg && (
            <p
              role={statusMsg.ok ? "status" : "alert"}
              aria-live="polite"
              className={`sm:col-span-2 border-l-2 pl-3 text-sm ${
                statusMsg.ok
                  ? "border-[var(--color-gold)] text-[var(--color-ink-secondary-dark)]"
                  : "border-[var(--color-error)] text-[var(--color-error-text)]"
              }`}
            >
              {statusMsg.text}
            </p>
          )}

          <div className="sm:col-span-2 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="btn-gold h-12 w-full px-8 text-sm font-medium disabled:opacity-60 sm:w-auto"
            >
              {submitting ? contact.sending : contact.send}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
