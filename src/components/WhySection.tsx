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
      className="pcg-section bg-[var(--color-night)] text-white"
    >
      <div className="pcg-container">
        <div data-reveal="" className="mb-12 max-w-[860px]">
          {eyebrow && <p className="pcg-eyebrow pcg-eyebrow--light">{eyebrow}</p>}
          <h2
            className={`font-display font-semibold text-white ${
              eyebrow ? "mt-4" : ""
            } ${
              isKa
                ? "text-[30px] leading-[1.2] tracking-normal sm:text-[38px]"
                : "text-[32px] leading-[1.08] tracking-[-0.045em] sm:text-[46px]"
            }`}
          >
            {title}
          </h2>
        </div>

        {/* Hairline-divided editorial standards (no icon-in-square boxes) */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {items.map((item, idx) => (
            <article
              key={item.title}
              data-reveal=""
              className="border-t border-white/15 pt-6"
            >
              <span className="font-mono-tabular block text-xs font-extrabold tracking-[0.12em] text-[var(--color-accent)]">
                0{idx + 1}
              </span>
              <h3 className="mt-4 text-[20px] leading-[1.3] font-bold tracking-[-0.03em] text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.75] text-[#a9b5a1]">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        {/* 4-step dispatch timeline */}
        <h3
          data-reveal=""
          className={`mt-16 mb-7 text-[11px] font-extrabold text-[#bec9b7] ${
            isKa ? "tracking-[0.06em]" : "uppercase tracking-[0.18em]"
          }`}
        >
          {protocolEyebrow}
        </h3>

        <ol className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {protocolSteps.map((s) => (
            <li
              key={s.step}
              data-reveal=""
              className="border-t border-white/20 pt-5"
            >
              <span className="font-mono-tabular text-xs font-extrabold tracking-[0.12em] text-[var(--color-accent)]">
                {s.step}
              </span>
              <h4 className="mt-6 text-[18px] leading-[1.3] font-bold tracking-[-0.03em] text-white">
                {s.title}
              </h4>
              <p className="mt-2 text-[13px] leading-[1.75] text-[#a9b5a1]">
                {s.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
