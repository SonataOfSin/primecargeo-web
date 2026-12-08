import { MessageCircle } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { FaqAccordion } from "./FaqAccordion";

export function FaqSection({
  locale = "en",
  title,
  items,
  contactCtaLabel,
}: {
  locale?: Locale;
  title: string;
  items: Dictionary["faq"]["items"];
  contactCtaLabel: string;
}) {
  const isKa = locale === "ka";

  return (
    <section
      id="faq"
      className="pcg-section bg-[var(--color-sage)] text-[var(--color-ink-dark)]"
    >
      <div className="pcg-container grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
        <div data-reveal="" className="lg:sticky lg:top-28">
          <p className="pcg-eyebrow">FAQ</p>
          <h2
            className={`font-display mt-4 font-semibold text-[var(--color-ink-dark)] ${
              isKa
                ? "text-[30px] leading-[1.2] tracking-normal sm:text-[38px]"
                : "text-[32px] leading-[1.08] tracking-[-0.045em] sm:text-[46px]"
            }`}
          >
            {title}
          </h2>
          <a href="#contact" className="btn-dark mt-7 min-h-[48px] px-6 text-[13px]">
            <span>{contactCtaLabel}</span>
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <FaqAccordion items={items} />
      </div>
    </section>
  );
}
