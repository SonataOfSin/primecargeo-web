import type { Dictionary } from "@/lib/i18n";

export function ServicesSection({
  title,
  items,
}: {
  title: string;
  items: Dictionary["services"]["items"];
}) {
  return (
    <section
      id="services"
      className="border-t border-[#11100E]/12 bg-[var(--color-paper)] py-16 text-[var(--color-ink-dark)] sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-medium text-[var(--color-ink-dark)] sm:text-4xl">
            {title}
          </h2>
        </div>

        <ul className="mt-10 grid gap-x-12 border-t border-[#11100E]/15 md:grid-cols-2">
          {items.map((svc) => (
            <li key={svc.id} className="border-b border-[#11100E]/15 py-6">
              <h3 className="font-display text-xl font-medium text-[var(--color-ink-dark)] sm:text-2xl">
                {svc.title}
              </h3>
              <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-[var(--color-ink-muted-light)] sm:text-[15px]">
                {svc.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
