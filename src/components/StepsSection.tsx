import type { Locale } from "@/lib/i18n";
import { sectionHeadingClass } from "./section-styles";

/** Ordered steps on the dark surface: what happens after the visitor gets in touch. */
export function StepsSection({
  locale,
  title,
  steps,
}: {
  locale: Locale;
  title: string;
  steps: Array<{ title: string; detail: string }>;
}) {
  return (
    <section className="pcg-section bg-[var(--color-night)] text-[var(--color-ink-light)]">
      <div className="pcg-container">
        <h2 data-reveal="" className={`max-w-[820px] text-[var(--color-ink-light)] ${sectionHeadingClass(locale)}`}>
          {title}
        </h2>
        <ol className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {steps.map((step, idx) => (
            <li
              key={step.title}
              data-reveal=""
              className="border-t border-[rgba(197,160,89,0.45)] pt-6"
            >
              <span
                aria-hidden="true"
                className="font-serif-editorial block text-[34px] leading-none text-[var(--color-accent)]"
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-[18px] leading-[1.3] font-bold text-[var(--color-ink-light)]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.75] text-[var(--color-ink-muted-dark)]">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
