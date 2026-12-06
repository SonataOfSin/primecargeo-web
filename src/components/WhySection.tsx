import type { Dictionary, Locale } from "@/lib/i18n";

export function WhySection({
  locale = "en",
  eyebrow,
  title,
  items,
  protocolEyebrow,
  protocolSteps,
}: {
  locale?: Locale;
  eyebrow?: string;
  title: string;
  items: Dictionary["why"]["items"];
  protocolEyebrow: string;
  protocolSteps: Dictionary["why"]["protocolSteps"];
}) {
  const isKa = locale === "ka";

  return (
    <section
      id="why"
      className="bg-[var(--color-ink)] text-[var(--color-ink-light)]"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-6 sm:px-10">
        <div className="gold-rule" aria-hidden="true" />
      </div>

      <div className="mx-auto max-w-[var(--container-max)] px-6 py-20 sm:px-10 sm:py-[var(--section-py)]">
        <div className="max-w-2xl">
          {eyebrow && (
            <p
              className={`font-mono-tabular text-[11px] font-medium text-[var(--color-accent-light)] ${
                isKa ? "tracking-normal" : "uppercase tracking-[0.16em]"
              }`}
            >
              {eyebrow}
            </p>
          )}
          <h2
            className={`font-display text-[var(--color-ink-light)] ${
              eyebrow ? "mt-3" : ""
            } ${
              isKa
                ? "font-light text-[30px] leading-[1.2] tracking-normal sm:text-[38px] lg:text-[44px]"
                : "font-normal text-[40px] leading-[1.08] tracking-[-0.02em] sm:text-[48px] lg:text-[54px]"
            }`}
          >
            {title}
          </h2>
        </div>

        {/* Service standards — 3-column editorial breakdown */}
        <div className="mt-12 grid gap-8 border-t border-white/12 pt-8 md:grid-cols-3 md:gap-10">
          {items.map((item) => (
            <div key={item.title}>
              <div
                className="h-px w-8 bg-[var(--color-accent)]/60"
                aria-hidden="true"
              />
              <h3 className="mt-4 text-[18px] font-medium text-[var(--color-ink-light)]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.6] font-light text-[var(--color-ink-secondary-dark)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* How It Works — numbered timeline cards with horizontal connector */}
        <div className="mt-16 sm:mt-20">
          <p
            className={`font-mono-tabular text-[11px] font-medium text-[var(--color-accent-light)] ${
              isKa ? "tracking-normal" : "uppercase tracking-[0.16em]"
            }`}
          >
            {protocolEyebrow}
          </p>

          <div className="relative mt-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[44px] right-[12%] left-[12%] hidden h-px lg:block"
              style={{
                background:
                  "linear-gradient(90deg, rgba(var(--color-accent-rgb), 0.2) 0%, rgba(var(--color-accent-rgb), 0.6) 50%, rgba(var(--color-accent-rgb), 0.2) 100%)",
              }}
            />

            <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {protocolSteps.map((s) => (
                <li
                  key={s.step}
                  className="flex flex-col rounded-[var(--radius-card)] border border-white/12 bg-[var(--color-ink-elevated)] p-6 transition-colors duration-200 hover:border-[var(--color-accent)]/35 motion-reduce:transition-none"
                >
                  <span className="font-mono-tabular flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-accent)]/50 bg-[var(--color-ink)] text-xs font-semibold text-[var(--color-accent-light)]">
                    {s.step}
                  </span>
                  <h3 className="mt-5 text-[17px] font-medium text-[var(--color-ink-light)]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.6] font-light text-[var(--color-ink-secondary-dark)]">
                    {s.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
