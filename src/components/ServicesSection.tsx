import Image from "next/image";
import type { Dictionary, Locale } from "@/lib/i18n";

const SERVICE_PHOTOS: Record<
  string,
  { src: string; alt: Record<Locale, string> }
> = {
  airport: {
    src: "/images/fleet-sclass.jpg",
    alt: {
      en: "Black Mercedes-Benz S-Class sedan exterior",
      ru: "Чёрный седан Mercedes-Benz S-Class",
      ka: "შავი სედანი Mercedes-Benz S-Class",
    },
  },
  executive: {
    src: "/images/fleet-maybach.jpg",
    alt: {
      en: "Black Mercedes-Maybach S-Class sedan exterior",
      ru: "Чёрный седан Mercedes-Maybach S-Class",
      ka: "შავი სედანი Mercedes-Maybach S-Class",
    },
  },
  tours: {
    src: "/images/dest-kazbegi.jpg",
    alt: {
      en: "Mountain road in the Greater Caucasus toward Mount Kazbek",
      ru: "Горная дорога на Большом Кавказе по направлению к горе Казбек",
      ka: "მთის გზა დიდ კავკასიონზე მყინვარწვერის მიმართულებით",
    },
  },
  wine: {
    src: "/images/dest-kakheti.jpg",
    alt: {
      en: "Vineyards and hillside town in the Kakheti valley",
      ru: "Виноградники и город на склоне в долине Кахетии",
      ka: "ვენახები და ფერდობზე გაშენებული ქალაქი კახეთის ველზე",
    },
  },
  events: {
    src: "/images/fleet-vclass-2026.jpg",
    alt: {
      en: "Black Mercedes-Benz V-Class minivan exterior",
      ru: "Чёрный минивэн Mercedes-Benz V-Class",
      ka: "შავი მინივენი Mercedes-Benz V-Class",
    },
  },
  concierge: {
    src: "/images/fleet-maybach-eqs.jpg",
    alt: {
      en: "Black Mercedes-Maybach EQS 680 SUV exterior",
      ru: "Чёрный внедорожник Mercedes-Maybach EQS 680 SUV",
      ka: "შავი Mercedes-Maybach EQS 680 SUV",
    },
  },
};

interface ServicesSectionProps {
  locale?: Locale;
  eyebrow?: string;
  title: string;
  items: Dictionary["services"]["items"];
}

export function ServicesSection({
  locale = "en",
  eyebrow,
  title,
  items,
}: ServicesSectionProps) {
  const isKa = locale === "ka";

  return (
    <section
      id="services"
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

        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((svc) => {
            const photo = SERVICE_PHOTOS[svc.id] ?? SERVICE_PHOTOS.airport;
            return (
              <li
                key={svc.id}
                className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-white/12 bg-[var(--color-ink-elevated)] transition-colors duration-200 hover:border-[var(--color-accent)]/40"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-ink-surface)]">
                  <Image
                    src={photo.src}
                    alt={photo.alt[locale]}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    quality={80}
                    className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3
                    className={`text-[12px] font-semibold text-[var(--color-accent)] ${
                      isKa ? "tracking-normal" : "uppercase tracking-[0.14em]"
                    }`}
                  >
                    {svc.title}
                  </h3>
                  <div
                    className="my-3 h-px w-10 bg-[var(--color-accent)]/60"
                    aria-hidden="true"
                  />
                  <p className="text-[15px] leading-[1.6] font-light text-[var(--color-ink-secondary-dark)]">
                    {svc.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
