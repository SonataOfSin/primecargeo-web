import type { Dictionary } from "@/lib/i18n";
import { FaqAccordion } from "./FaqAccordion";

export function FaqSection({
  title,
  items,
}: {
  title: string;
  items: Dictionary["faq"]["items"];
}) {
  return (
    <section
      id="faq"
      className="border-t border-[var(--color-ink-dark)]/12 bg-[var(--color-paper)] py-16 text-[var(--color-ink-dark)] sm:py-24"
    >
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-3xl font-medium text-[var(--color-ink-dark)] sm:text-4xl">
            {title}
          </h2>
        </div>

        <FaqAccordion items={items} />
      </div>
    </section>
  );
}
