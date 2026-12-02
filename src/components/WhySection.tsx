import type { Dictionary } from "@/lib/i18n";

export function WhySection({
  title,
  items,
  protocolEyebrow,
  protocolSteps,
}: {
  title: string;
  items: Dictionary["why"]["items"];
  protocolEyebrow: string;
  protocolSteps: Dictionary["why"]["protocolSteps"];
}) {
  return (
    <section
      id="why"
      className="border-t border-[#11100E]/12 bg-[var(--color-paper)] py-16 text-[var(--color-ink-dark)] sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <h2 className="font-display text-3xl font-medium text-[var(--color-ink-dark)] sm:text-4xl">
          {title}
        </h2>

        <div className="mt-10 grid gap-8 border-t border-[#11100E]/15 pt-8 md:grid-cols-3">
          {items.map((item) => (
            <div key={item.title}>
              <h3 className="font-display text-xl font-medium text-[var(--color-ink-dark)]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-muted-light)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 border border-[#11100E]/15 bg-[var(--color-ink)] p-6 text-[var(--color-ink-light)] sm:p-8">
          <p className="text-xs font-medium text-[var(--color-accent-light)]">
            {protocolEyebrow}
          </p>
          <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {protocolSteps.map((s) => (
              <li key={s.step} className="border-t border-white/15 pt-4">
                <span className="font-mono-tabular text-xs font-medium text-[var(--color-accent-light)]">
                  {s.step}
                </span>
                <h3 className="mt-1.5 font-display text-lg font-medium text-[var(--color-ink-light)]">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-ink-secondary-dark)]">
                  {s.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
