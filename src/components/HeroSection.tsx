import { Clock, IdCard, Plane, ShieldCheck } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";

interface HeroSectionProps {
  locale: Locale;
  dict: Dictionary;
}

export function HeroSection({ locale, dict }: HeroSectionProps) {
  const pillars = [
    { icon: Plane, label: dict.hero.pillars.flight },
    { icon: IdCard, label: dict.hero.pillars.meet },
    { icon: ShieldCheck, label: dict.hero.pillars.price },
    { icon: Clock, label: dict.hero.pillars.support },
  ];

  const headlineClass =
    locale === "ka"
      ? "font-display text-4xl leading-[1.12] font-normal text-[var(--color-ink-light)] sm:text-5xl lg:text-[64px]"
      : "font-display text-[44px] leading-[1.03] font-normal text-[var(--color-ink-light)] sm:text-7xl lg:text-[86px]";

  return (
    <section
      id="top"
      className="relative flex min-h-[640px] items-end overflow-hidden bg-[var(--color-onyx)] pt-28 pb-16 sm:h-[100svh] sm:max-h-[980px] sm:pb-20"
    >
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/images/hero-vclass.jpg"
          alt={dict.hero.imageAlt}
          width={1920}
          height={1080}
          fetchPriority="high"
          className="hero-zoom h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-onyx)] via-[var(--color-onyx)]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-onyx)]/80 via-transparent to-[var(--color-onyx)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 sm:px-8">
        <div className="hero-enter max-w-3xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-[var(--color-gold)]" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--color-gold)]">
              {dict.hero.eyebrow}
            </span>
          </div>

          <h1 className={headlineClass}>
            <span className="block">
              {dict.hero.titleLine1}{" "}
              <span className="text-[var(--color-gold)]">{dict.hero.titleQuietly}</span>
            </span>
            <span className="block">
              {dict.hero.titleLine2}{" "}
              <span className="font-light italic">{dict.hero.titleBeautifully}</span>
            </span>
          </h1>

          <p className="mt-6 max-w-[65ch] text-base leading-relaxed font-light text-[var(--color-ink-secondary-dark)] sm:text-lg">
            {dict.hero.lede}
          </p>

          <ul className="mt-10 grid grid-cols-2 border border-white/15 bg-[var(--color-onyx)]/70 backdrop-blur-sm sm:grid-cols-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <li
                  key={pillar.label}
                  className={`flex items-center gap-3 px-3.5 py-4 transition-colors duration-200 hover:bg-white/[0.03] sm:px-4 ${
                    idx % 2 === 0 ? "border-r border-white/10" : "sm:border-r sm:border-white/10"
                  } ${idx < 2 ? "border-b border-white/10 sm:border-b-0" : ""} ${
                    idx === 3 ? "sm:border-r-0" : ""
                  }`}
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-[var(--color-gold)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium tracking-wide text-[var(--color-ink-light)]">
                    {pillar.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
