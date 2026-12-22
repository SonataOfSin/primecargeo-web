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
    <section className="pcg-section bg-[var(--color-night)] text-white">
      <div className="pcg-container">
        <h2 data-reveal="" className={`max-w-[820px] text-white ${sectionHeadingClass(locale)}`}>
          {title}
        </h2>
        <ol className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {steps.map((step, idx) => (
            <li key={step.title} data-reveal="" className="border-t border-white/20 pt-5">
              <span
                aria-hidden="true"
                className="font-mono-tabular text-sm font-extrabold text-[var(--color-accent)]"
              >
                {idx + 1}
              </span>
              <h3 className="mt-3 text-[18px] leading-[1.3] font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-[1.7] text-[#a1b1cb]">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
