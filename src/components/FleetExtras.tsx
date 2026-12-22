/** Options that have no published fare yet, so they are listed apart from the tariff table. */
export function FleetExtras({
  title,
  items,
}: {
  title: string;
  items: Array<{ title: string; description: string }>;
}) {
  return (
    <section className="bg-[var(--color-cream)] py-14 text-[var(--color-ink-dark)] sm:py-16">
      <div className="pcg-container">
        <h2 className="font-display text-[24px] leading-tight font-semibold sm:text-[28px]">
          {title}
        </h2>
        <dl className="mt-7 grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-3">
          {items.map((item) => (
            <div key={item.title} className="border-t border-[var(--color-line)] pt-4">
              <dt className="text-[16px] leading-snug font-bold">{item.title}</dt>
              <dd className="mt-2 text-sm leading-[1.7] text-[var(--color-ink-muted-light)]">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
