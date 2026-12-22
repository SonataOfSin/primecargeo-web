import { ArrowUpRight, Star } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import {
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS,
  GOOGLE_REVIEWS_URL,
} from "@/lib/reviews";

export function ReviewsSection({ locale = "en" }: { locale?: Locale }) {
  const isKa = locale === "ka";

  const copy =
    locale === "ru"
      ? {
          eyebrow: "Отзывы в Google",
          title: `${GOOGLE_RATING} в Google Картах`,
          summary: `На основе ${GOOGLE_REVIEW_COUNT} отзывов в Google в Тбилиси`,
          source: "Отзыв в Google",
          readAll: "Читать все отзывы в Google Картах",
        }
      : locale === "ka"
        ? {
            eyebrow: "Google-ის შეფასებები",
            title: `${GOOGLE_RATING} Google Maps-ზე`,
            summary: `თბილისში ${GOOGLE_REVIEW_COUNT} დადასტურებული Google შეფასების მიხედვით`,
            source: "Google შეფასება",
            readAll: "ყველა შეფასების ნახვა Google Maps-ზე",
          }
        : {
            eyebrow: "Google reviews",
            title: `${GOOGLE_RATING} on Google Maps`,
            summary: `Based on ${GOOGLE_REVIEW_COUNT} verified Google reviews in Tbilisi`,
            source: "Verified Google review",
            readAll: "Read all reviews on Google Maps",
          };

  return (
    <section
      id="reviews"
      className="pcg-section bg-[var(--color-cream-deep)] text-[var(--color-ink-dark)]"
    >
      <div className="pcg-container">
        <div className="mb-12 grid items-end gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)] lg:gap-16">
          <div data-reveal="">
            <p className="pcg-eyebrow">{copy.eyebrow}</p>
            <h2
              className={`font-display mt-4 font-semibold text-[var(--color-ink-dark)] ${
                isKa
                  ? "text-[30px] leading-[1.2] tracking-normal sm:text-[38px]"
                  : "text-[32px] leading-[1.08] tracking-[-0.045em] sm:text-[46px]"
              }`}
            >
              {copy.title}
            </h2>
          </div>

          <div data-reveal="" className="space-y-3">
            <div className="flex items-center gap-1" aria-label={`${GOOGLE_RATING} / 5`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-[var(--color-accent-on-light)] text-[var(--color-accent-on-light)]"
                  aria-hidden="true"
                />
              ))}
              <span className="font-mono-tabular ml-2 text-sm font-bold text-[var(--color-ink-dark)]">
                {GOOGLE_RATING} / 5
              </span>
            </div>
            <p className="text-[15px] leading-[1.7] text-[var(--color-ink-muted-light)]">
              {copy.summary}
            </p>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="pcg-link-arrow text-[var(--color-ink-dark)]"
            >
              <span>{copy.readAll}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {GOOGLE_REVIEWS.map((rev) => (
            <li
              key={rev.author}
              data-reveal=""
              className="flex flex-col rounded-[14px] border border-[rgba(197,160,89,0.24)] bg-[var(--color-night)] p-7 transition-colors duration-200 hover:border-[rgba(197,160,89,0.52)] sm:p-8"
            >
              <div className="mb-5 flex items-center gap-1" aria-label={`${rev.rating} / 5`}>
                {Array.from({ length: rev.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-[var(--color-accent)] text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <blockquote
                className={
                  rev.text.length > 160
                    ? "text-[15px] leading-[1.75] text-[var(--color-ink-secondary-dark)]"
                    : "font-serif-editorial text-[22px] leading-[1.42] text-[var(--color-ink-light)]"
                }
              >
                {rev.text}
              </blockquote>

              <div className="mt-auto border-t border-[var(--color-line)] pt-5">
                <p className="text-sm font-bold text-[var(--color-ink-light)]">{rev.author}</p>
                <p className="mt-0.5 text-xs font-semibold text-[var(--color-ink-muted-dark)]">
                  {copy.source}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
