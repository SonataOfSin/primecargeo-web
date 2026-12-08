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
      className="pcg-section bg-[var(--color-cream)] text-[var(--color-ink-dark)]"
    >
      <div className="pcg-container">
        <div data-reveal="" className="mb-12 max-w-[860px]">
          {eyebrow && <p className="pcg-eyebrow">{eyebrow}</p>}
          <h2
            className={`font-display font-semibold text-[var(--color-ink-dark)] ${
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

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((svc, idx) => {
            const photo = SERVICE_PHOTOS[svc.id] ?? SERVICE_PHOTOS.airport;
            return (
              <li
                key={svc.id}
                data-reveal=""
                className="group relative flex flex-col rounded-[24px] border border-[var(--color-line)] bg-[var(--color-paper)] p-3.5 pb-6 transition-[transform,box-shadow] duration-300 ease-[var(--ease-out)] hover:-translate-y-1.5 hover:shadow-[var(--shadow-soft)]"
              >
                <div className="relative mb-5 aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#dde1d5]">
                  <Image
                    src={photo.src}
                    alt={photo.alt[locale]}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    quality={80}
                    className="object-cover object-center transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                  />
                  <span className="font-mono-tabular pointer-events-none absolute top-3 left-3 rounded-full bg-[#0e150f]/90 px-2.5 py-1 text-[11px] font-extrabold tracking-[0.08em] text-white">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="px-2.5 text-[20px] leading-snug font-bold tracking-[-0.03em] text-[var(--color-ink-dark)]">
                  {svc.title}
                </h3>
                <p className="mt-2 px-2.5 text-sm leading-[1.7] text-[var(--color-ink-muted-light)]">
                  {svc.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
