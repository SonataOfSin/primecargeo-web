import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import type { SiteSettings } from "@/lib/db";
import type { Dictionary, Locale } from "@/lib/i18n";
import type { ServicePage } from "@/lib/service-pages";
import { FaqSection } from "./FaqSection";
import { Footer } from "./Footer";
import { LazyContactSection, LazyFloatingActions } from "./LazyBelowFold";
import { Navbar } from "./Navbar";
import { pageHeadingClass, sectionHeadingClass } from "./section-styles";
import { StepsSection } from "./StepsSection";

/** Shared layout for the quote-based services: delegations, aviation and wellness. */
export function ServicePageView({
  locale,
  dict,
  settings,
  page,
}: {
  locale: Locale;
  dict: Dictionary;
  settings: SiteSettings;
  page: ServicePage;
}) {
  const copy = page.content[locale];
  const whatsappNumber = settings.whatsapp_number || SITE_CONFIG.whatsappNumber;
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(copy.whatsappText)}`;

  return (
    <div className="pcg-shell">
      <Navbar
        locale={locale}
        navLabels={dict.nav}
        announcement={settings.announcement_enabled ? settings.announcement_text : undefined}
        localeHrefPrefix={`/${page.slug}`}
      />

      <main id="main-content" tabIndex={-1}>
        <section className="bg-[var(--color-cream)] pt-[104px] pb-14 text-[var(--color-ink-dark)] sm:pt-[128px] sm:pb-20">
          <div className="pcg-container grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <h1 className={pageHeadingClass(locale)}>{copy.title}</h1>
              <p className="mt-6 max-w-[54ch] text-[17px] leading-[1.75] text-[var(--color-ink-muted-light)]">
                {copy.lede}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a href="#contact" className="btn-dark min-h-[50px] px-7 text-sm">
                  <span>{copy.requestLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  translate="no"
                  className="inline-flex min-h-[44px] items-center text-sm font-bold underline decoration-[var(--color-accent-on-light)] underline-offset-[6px]"
                >
                  WhatsApp
                </a>
              </div>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-[rgba(197,160,89,0.28)] bg-[var(--color-ink-elevated)] shadow-[0_32px_80px_rgba(0,0,0,0.6)] lg:aspect-[4/3]">
              <Image
                src={page.image}
                alt={copy.imageAlt}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 48vw"
                quality={84}
                className="object-cover"
                style={{ objectPosition: page.imagePosition }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10"
              />
            </div>
          </div>
        </section>

        <section className="pcg-section bg-[var(--color-paper)] text-[var(--color-ink-dark)]">
          <div className="pcg-container">
            <h2 className={sectionHeadingClass(locale)}>{copy.groupsTitle}</h2>
            <div className="mt-10">
              {copy.groups.map((group) => (
                <article
                  key={group.id}
                  id={group.id}
                  className="grid grid-cols-1 gap-x-16 gap-y-5 border-t border-[var(--color-line)] py-9 lg:grid-cols-[0.8fr_1.2fr] lg:py-11"
                >
                  <div>
                    <h3 className="text-[22px] leading-snug font-bold tracking-[-0.02em] sm:text-[25px]">
                      {group.title}
                    </h3>
                    <p className="mt-2 max-w-[42ch] text-[15px] leading-[1.7] text-[var(--color-ink-muted-light)]">
                      {group.summary}
                    </p>
                  </div>
                  <div>
                    <ul className="grid gap-3">
                      {group.points.map((point) => (
                        <li
                          key={point}
                          className="relative max-w-[62ch] pl-6 text-[16px] leading-[1.6] before:absolute before:top-[0.72em] before:left-0 before:h-px before:w-3 before:bg-[var(--color-accent-on-light)]"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                    {group.link && (
                      <Link
                        href={`/${locale}${group.link.href}`}
                        prefetch={false}
                        className="pcg-link-arrow mt-6"
                      >
                        <span>{group.link.label}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <StepsSection locale={locale} title={copy.stepsTitle} steps={copy.steps} />

        <section className="border-t border-[rgba(197,160,89,0.28)] bg-[var(--color-cream-deep)] py-14 text-[var(--color-ink-dark)] sm:py-16">
          <div className="pcg-container grid grid-cols-1 gap-x-16 gap-y-4 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 className="font-display text-[24px] leading-tight font-semibold text-[var(--color-accent-light)] sm:text-[28px]">
              {copy.note.title}
            </h2>
            <div>
              <p className="max-w-[64ch] text-[16px] leading-[1.75]">{copy.note.body}</p>
              {copy.note.link && (
                <Link
                  href={`/${locale}${copy.note.link.href}`}
                  prefetch={false}
                  className="pcg-link-arrow mt-5"
                >
                  <span>{copy.note.link.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </section>

        <FaqSection
          locale={locale}
          title={copy.faqTitle}
          items={copy.faqs}
          contactCtaLabel={dict.contact.title}
        />

        <LazyContactSection
          locale={locale}
          contact={{
            ...dict.contact,
            title: copy.contactTitle,
            fields: { ...dict.contact.fields, journeyPh: copy.contactPlaceholder },
          }}
          phoneDisplay={settings.phone_display}
          contactEmail={settings.contact_email}
          whatsappNumber={whatsappNumber}
          whatsappLabel={dict.nav.whatsappConcierge}
          whatsappText={copy.whatsappText}
          topic={copy.topic}
        />
      </main>

      <Footer locale={locale} dict={dict} settings={settings} />
      <LazyFloatingActions
        reserveRideLabel={copy.requestLabel}
        bookNowLabel={copy.requestLabel}
        quickAskText={copy.whatsappText}
        whatsappNumber={whatsappNumber}
        bookHref="#contact"
      />
    </div>
  );
}
