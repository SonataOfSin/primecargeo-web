import type { Locale } from "@/lib/i18n";

/** Georgian letters are wider and must not be tracked tight, so it gets its own scale. */
export function sectionHeadingClass(locale: Locale): string {
  return `font-display font-semibold ${
    locale === "ka"
      ? "text-[28px] leading-[1.22] tracking-normal sm:text-[36px]"
      : "text-[32px] leading-[1.08] tracking-[-0.045em] sm:text-[46px]"
  }`;
}

export function pageHeadingClass(locale: Locale): string {
  return `font-display font-semibold ${
    locale === "ka"
      ? "text-[30px] leading-[1.2] tracking-normal sm:text-[38px] lg:text-[42px]"
      : locale === "ru"
        ? "text-[33px] leading-[1.08] tracking-[-0.04em] sm:text-[44px] lg:text-[50px]"
        : "text-[36px] leading-[1.05] tracking-[-0.045em] sm:text-[48px] lg:text-[56px]"
  }`;
}
