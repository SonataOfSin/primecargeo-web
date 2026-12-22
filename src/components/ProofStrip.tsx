export function ProofStrip({
  summaryTitle,
  summaryNote,
  stats,
}: {
  summaryTitle: string;
  summaryNote: string;
  stats: Array<{ value: string; label: string }>;
}) {
  return (
    <section
      className="border-b border-[var(--color-line)] bg-[var(--color-cream)] text-[var(--color-ink-dark)]"
      aria-label={summaryTitle}
    >
      <div className="pcg-container grid grid-cols-2 items-center gap-y-6 py-8 lg:grid-cols-[1.5fr_repeat(4,1fr)] lg:gap-y-0">
        <p className="col-span-2 pr-0 text-[13px] leading-[1.55] text-[var(--color-ink-muted-light)] lg:col-span-1 lg:pr-7">
          <strong className="block text-sm font-bold text-[var(--color-ink-dark)]">
            {summaryTitle}
          </strong>
          {summaryNote}
        </p>

        {stats.map((stat, idx) => (
          <div
            key={stat.value}
            className={`lg:border-l lg:border-[var(--color-line)] lg:pl-6 ${
              idx % 2 === 1 ? "border-l border-[var(--color-line)] pl-5 lg:pl-6" : "pr-4 lg:pr-0"
            }`}
          >
            <strong className="font-mono-tabular block text-[18px] leading-[1.2] font-bold tracking-[-0.02em] text-[var(--color-ink-dark)] sm:text-[21px]">
              {stat.value}
            </strong>
            <small className="mt-1.5 block text-xs leading-[1.45] text-[var(--color-ink-muted-light)]">
              {stat.label}
            </small>
          </div>
        ))}
      </div>
    </section>
  );
}
