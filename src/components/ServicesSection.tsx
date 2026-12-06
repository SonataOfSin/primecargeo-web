import Image from "next/image";
import type { Dictionary, Locale } from "@/lib/i18n";

const SERVICE_PHOTOS: Record<
  string,
  { src: string; alt: Record<Locale, string> }
> = {
  airport: {
    src: "/images/fleet-sclass.jpg",
    alt: {
      en: "Black Mercedes-Benz S-Class parked for Tbilisi Airport (TBS) pickup",
      ru: "Чёрный Mercedes-Benz S-Class для встречи в аэропорту Тбилиси (TBS)",
      ka: "შავი Mercedes-Benz S-Class თბილისის აეროპორტიდან (TBS) ტრანსფერისთვის",
    },
  },
  executive: {
    src: "/images/fleet-maybach.jpg",
    alt: {
      en: "Black Mercedes-Maybach S-Class prepared for hourly city chauffeur hire in Tbilisi",
      ru: "Чёрный Mercedes-Maybach S-Class для почасовой аренды с водителем в Тбилиси",
      ka: "შავი Mercedes-Maybach S-Class თბილისში საათობრივი მძღოლით მომსახურებისთვის",
    },
  },
  tours: {
    src: "/images/dest-kazbegi.jpg",
    alt: {
      en: "Mountain road toward Stepantsminda and Mount Kazbek in the Greater Caucasus",
      ru: "Горная дорога в Степанцминду и к горе Казбек на Большом Кавказе",
      ka: "სამთო გზა სტეფანწმინდისა და მყინვარწვერისკენ დიდ კავკასიონზე",
    },
  },
  wine: {
    src: "/images/dest-kakheti.jpg",
    alt: {
      en: "Kakheti valley vineyards and historic hillside town along private wine routes",
      ru: "Виноградники долины Кахетии и исторический город на винном маршруте",
      ka: "კახეთის ველის ვენახები და ისტორიული ქალაქი ღვინის მარშრუტზე",
    },
  },
  events: {
    src: "/images/fleet-vclass-2026.jpg",
    alt: {
      en: "2026 black Mercedes-Benz V-Class ready for event and delegation transport",
      ru: "Чёрный Mercedes-Benz V-Class 2026 года для делегаций и мероприятий",
      ka: "2026 წლის შავი Mercedes-Benz V-Class ღონისძიებებისა და დელეგაციებისთვის",
    },
  },
  concierge: {
    src: "/images/fleet-maybach-eqs.jpg",
    alt: {
      en: "Black Mercedes-Maybach EQS 680 SUV coordinated via direct 24/7 dispatch",
      ru: "Чёрный Mercedes-Maybach EQS 680 SUV с прямой диспетчерской поддержкой 24/7",
      ka: "შავი Mercedes-Maybach EQS 680 SUV 24/7 დისპეტჩერის კოორდინაციით",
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
