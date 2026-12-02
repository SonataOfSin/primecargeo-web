"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { parsePhoneNumbers, SITE_CONFIG } from "@/lib/config";
import type { SiteSettings } from "@/lib/db";
import type { Dictionary, Locale } from "@/lib/i18n";

export function CorporateSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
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
        throw new Error(d.error || dict.corporate.errorText);
      }
      setDone(true);
      setCompany("");
      setContactName("");
      setWorkEmail("");
      setPhone("");
      setMonthlyRides("");
      setRequirements("");
    } catch (err) {
      setError(err instanceof Error ? err.message : dict.corporate.errorText);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="corporate" className="bg-[var(--color-onyx)] py-20 text-[var(--color-ink-light)] sm:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-4 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-4xl leading-[1.08] font-normal text-[var(--color-ink-light)] sm:text-5xl">
            {dict.corporate.title}
          </h2>
          <p className="mt-6 max-w-[58ch] text-sm leading-relaxed text-[var(--color-ink-muted-dark)] sm:text-base">
            {dict.corporate.lede}
          </p>

          <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
            {dict.corporate.points.map((point) => (
              <li key={point} className="flex items-center gap-3.5 text-sm text-[var(--color-ink-secondary-dark)]">
                <span className="h-px w-3 shrink-0 bg-[var(--color-gold)]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <Link
            href={`/${locale}/routes/corporate-chauffeur-tbilisi`}
            className="mt-6 inline-flex min-h-[44px] items-center text-sm text-[var(--color-gold)] underline underline-offset-4 transition-opacity duration-200 hover:opacity-80"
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
                {dict.corporate.successTitle}
              </p>
              <p className="mt-3 font-display text-3xl text-[var(--color-ink-light)]">
                {dict.corporate.successBody}
              </p>
              <button
                type="button"
                onClick={() => setDone(false)}
                className="mt-6 min-h-[44px] border border-white/20 px-5 py-2.5 text-sm font-normal text-[var(--color-ink-light)] transition-colors duration-200 hover:border-[var(--color-gold)]"
              >
                {dict.booking.buttons.newRequest}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="corp-company"
                  className="mb-2 block text-xs font-medium text-[var(--color-ink-secondary-dark)]"
                >
                  {dict.corporate.fields.company} *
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
                  {dict.corporate.fields.contactName} *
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
                  {dict.corporate.fields.workEmail} *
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
                  {dict.corporate.fields.phone}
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
                  {dict.corporate.fields.monthlyRides}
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
                  {dict.corporate.fields.requirements}
                </label>
                <textarea
                  id="corp-requirements"
                  name="requirements"
                  rows={3}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder={dict.corporate.fields.requirementsPh}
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
                  {submitting ? dict.corporate.submitting : dict.corporate.submit}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function ContactSection({
  locale,
  dict,
  settings,
  headingAs = "h2",
}: {
  locale: Locale;
  dict: Dictionary;
  settings: SiteSettings;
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
        throw new Error(d.error || dict.contact.error);
      }
      setStatusMsg({ ok: true, text: dict.contact.success });
      setFullName("");
      setEmail("");
      setPhone("");
      setJourney("");
    } catch (err) {
      setStatusMsg({
        ok: false,
        text: err instanceof Error ? err.message : dict.contact.error,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="border-t border-white/10 bg-[var(--color-onyx)] py-20 text-[var(--color-ink-light)] sm:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-4 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          {headingAs === "h1" ? (
            <h1 className="font-display text-4xl leading-[1.08] font-normal text-[var(--color-ink-light)] sm:text-5xl">
              {dict.contact.title}
            </h1>
          ) : (
            <h2 className="font-display text-4xl leading-[1.08] font-normal text-[var(--color-ink-light)] sm:text-5xl">
              {dict.contact.title}
            </h2>
          )}

          <div className="mt-10 space-y-6 border-t border-white/10 pt-8 text-sm">
            <div className="flex items-start gap-4">
              <Phone className="mt-0.5 h-4 w-4 text-[var(--color-gold)]" aria-hidden="true" />
              <div>
                <p className="text-xs text-[var(--color-ink-muted-dark)]">
                  {dict.contact.label247}
                </p>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  {parsePhoneNumbers(settings.phone_display).map((phoneItem, idx) => (
                    <span key={phoneItem.href} className="inline-flex items-baseline gap-3">
                      {idx > 0 && (
                        <span className="text-[var(--color-ink-dim-dark)]" aria-hidden="true">
                          /
                        </span>
                      )}
                      <a
                        href={phoneItem.href}
                        className="font-mono-tabular whitespace-nowrap text-lg text-[var(--color-ink-light)] transition-colors duration-200 hover:text-[var(--color-gold)] sm:text-xl"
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
                  {dict.contact.labelEmail}
                </p>
                <a
                  href={`mailto:${settings.contact_email}`}
                  className="mt-1 block break-all text-base text-[var(--color-ink-light)] transition-colors duration-200 hover:text-[var(--color-gold)]"
                >
                  {settings.contact_email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="mt-0.5 h-4 w-4 text-[var(--color-gold)]" aria-hidden="true" />
              <div>
                <p className="text-xs text-[var(--color-ink-muted-dark)]">
                  {dict.contact.labelBased}
                </p>
                <p className="mt-1 text-base text-[var(--color-ink-secondary-dark)]">{dict.contact.basedValue}</p>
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
              {dict.contact.fields.name} *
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
              {dict.contact.fields.email} *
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
              {dict.contact.fields.phone}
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
              {dict.contact.fields.journey} *
            </label>
            <textarea
              id="concierge-journey"
              name="journey"
              rows={4}
              required
              value={journey}
              onChange={(e) => setJourney(e.target.value)}
              placeholder={dict.contact.fields.journeyPh}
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
              {submitting ? dict.contact.sending : dict.contact.send}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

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
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <span translate="no" className="font-display text-3xl font-semibold tracking-[-0.02em]">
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
                <Link href={`/${locale}#fleet`} className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]">
                  {dict.nav.fleet}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/fleet/mercedes-maybach-s-class`} className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]">
                  Maybach S-Class
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/fleet/mercedes-maybach-eqs-680-suv`} className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]">
                  Maybach EQS 680 SUV
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/fleet/mercedes-s-class`} className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]">
                  Mercedes-Benz S-Class
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/fleet/mercedes-v-class`} className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]">
                  Mercedes-Benz V-Class
                </Link>
              </li>
              <li>
                <Link href={`/${locale}#destinations`} className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]">
                  {dict.nav.destinations}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}#pricing`} className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]">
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
                  href={`/${locale}/about`}
                  className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]"
                >
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/privacy`}
                  className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]"
                >
                  {dict.footer.privacy}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/terms`}
                  className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent-light)]"
                >
                  {termsLabel}
                </Link>
              </li>
              <li>
                <Link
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

export function FloatingActions({
  dict,
  settings,
}: {
  dict: Dictionary;
  settings: SiteSettings;
}) {
  const [pastHero, setPastHero] = useState(false);
  const [hiddenBySection, setHiddenBySection] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.45);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const targets = [
      document.getElementById("book"),
      document.querySelector("footer"),
    ].filter((el): el is HTMLElement => Boolean(el));

    const visibleSet = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleSet.add(entry.target);
          else visibleSet.delete(entry.target);
        }
        setHiddenBySection(visibleSet.size > 0);
      },
      { threshold: 0.08 },
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const visible = pastHero && !hiddenBySection;

  const waHref = `https://wa.me/${settings.whatsapp_number || SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    dict.booking.whatsappTemplate.quickAsk,
  )}`;

  return (
    <>
      <a
        href="#book"
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        className={`btn-primary fixed right-8 bottom-8 z-40 hidden h-12 items-center px-6 text-sm font-medium transition-[opacity,transform] duration-150 md:inline-flex ${
          visible ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        {dict.nav.reserveRide}
      </a>

      <div
        aria-hidden={!pastHero}
        className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/15 bg-[var(--color-ink)] pb-[env(safe-area-inset-bottom)] transition-[opacity,transform] duration-150 md:hidden ${
          pastHero ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
        }`}
      >
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={pastHero ? 0 : -1}
          className="flex h-14 items-center justify-center gap-2 border-r border-white/15 text-sm font-medium text-[var(--color-ink-light)]"
        >
          <MessageCircle className="h-4 w-4 text-[var(--color-accent-light)]" aria-hidden="true" />
          <span translate="no">WhatsApp</span>
        </a>
        <a
          href="#book"
          tabIndex={pastHero ? 0 : -1}
          className="btn-primary flex h-14 items-center justify-center rounded-none text-sm font-medium"
        >
          {dict.nav.bookNow}
        </a>
      </div>
    </>
  );
}
