import type { Locale } from "./i18n";

export const SERVICE_PAGE_SLUGS = ["delegations", "aviation", "wellness"] as const;
export type ServicePageSlug = (typeof SERVICE_PAGE_SLUGS)[number];

export interface ServiceGroup {
  /** Anchor id, shared by all locales. */
  id: string;
  title: string;
  summary: string;
  points: string[];
  /** Locale-relative link, e.g. "/aviation". */
  link?: { href: string; label: string };
}

export interface ServiceStep {
  title: string;
  detail: string;
}

export interface ServicePageCopy {
  /** Prefixed to the enquiry so dispatch sees which page it came from. */
  topic: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  lede: string;
  imageAlt: string;
  requestLabel: string;
  whatsappText: string;
  groupsTitle: string;
  groups: ServiceGroup[];
  stepsTitle: string;
  steps: ServiceStep[];
  note: { title: string; body: string; link?: { href: string; label: string } };
  faqTitle: string;
  faqs: Array<{ q: string; a: string }>;
  contactTitle: string;
  contactPlaceholder: string;
}

export interface ServicePage {
  slug: ServicePageSlug;
  image: string;
  imagePosition: string;
  lastModified: string;
  content: Record<Locale, ServicePageCopy>;
}

const DELEGATIONS: ServicePage = {
  slug: "delegations",
  image: "/images/fleet/v-class-2026/conference-table.jpg",
  imagePosition: "50% 50%",
  lastModified: "2026-12-22T00:00:00Z",
  content: {
    en: {
      topic: "Delegations & summits",
      metaTitle: "Delegation & Summit Transport in Georgia | PrimeCarGeo",
      metaDescription:
        "Motorcades, airport reception, hotels, interpreters and shuttle plans for official delegations, summits and conferences in Tbilisi and across Georgia.",
      title: "Delegations, summits and conferences in Georgia",
      lede: "We plan the ground side of an official visit, from the aircraft to the meeting room and back. Your team keeps its attention on the agenda.",
      imageAlt: "Mercedes-Benz V-Class cabin with facing seats and a folding meeting table",
      requestLabel: "Request a proposal",
      whatsappText: "Hello PrimeCarGeo, I'd like to ask about a delegation or event in Georgia.",
      groupsTitle: "What we can handle",
      groups: [
        {
          id: "visits",
          title: "Official delegations",
          summary: "State, ministerial, diplomatic and company visits.",
          points: [
            "Airport VIP terminal or CIP lounge, booked on request",
            "Reception in the terminal, or at the aircraft where the airport allows it",
            "Hotel room blocks and help with check-in",
            "Contact with venues, ministries and local partners",
            "One coordinator for the whole visit",
          ],
        },
        {
          id: "summits",
          title: "Summits and conferences",
          summary: "Several delegations, one transport plan.",
          points: [
            "Vehicle plan for each delegation",
            "Shuttle times between airport, hotels and venue",
            "Room allocation and rooming lists",
            "Dispatch answering 24/7 during the event",
            "Status updates to the organiser",
          ],
        },
        {
          id: "motorcades",
          title: "Motorcades",
          summary: "A group of cars moving on one schedule.",
          points: [
            "Lead, main and support vehicles",
            "Routes and timings agreed with your protocol or security team",
            "One dispatcher in contact with every driver",
            "Drivers briefed on the programme before the first pickup",
          ],
          link: { href: "/fleet", label: "See the cars and fares" },
        },
        {
          id: "aviation",
          title: "Flights",
          summary: "Aircraft requests handled alongside the cars.",
          points: [
            "Business jet charter to and from Georgia",
            "Helicopter transfers inside Georgia",
            "Ground handling requests at the airport",
            "Cars and hotels for the crew",
          ],
          link: { href: "/aviation", label: "Jets and helicopters" },
        },
        {
          id: "protocol",
          title: "Protocol and hospitality",
          summary: "The parts of a visit that happen outside the car.",
          points: [
            "Interpreters in English, Russian and Georgian, other languages on request",
            "Meeting rooms and business support",
            "Official dinners and cultural programmes",
            "Gifts, flowers and personal requests",
          ],
        },
      ],
      stepsTitle: "How a visit is organised",
      steps: [
        { title: "You send the brief", detail: "Dates, programme and number of guests, by form, email or WhatsApp." },
        { title: "We send a written plan", detail: "Vehicles, timings, hotels, contacts and the full cost." },
        { title: "The visit runs", detail: "Your coordinator follows the schedule and tells your team when something changes." },
        { title: "You settle once", detail: "One invoice after departure. A short written summary is available on request." },
      ],
      note: {
        title: "Confidentiality",
        body: "A non-disclosure agreement (NDA) is available on request. Ask for it before you share the programme, guest list or flight details.",
      },
      faqTitle: "Questions from organisers",
      faqs: [
        {
          q: "How early should we contact you?",
          a: "Two to four weeks before a visit and two to three months before a summit is best. Send urgent requests on WhatsApp and we will tell you what is possible.",
        },
        {
          q: "Can you sign an NDA?",
          a: "Yes, on request. Tell us before you send any confidential details and we will agree the document first.",
        },
        {
          q: "Which vehicles do you use?",
          a: "Mercedes-Benz S-Class, Mercedes-Maybach S-Class and EQS SUV for principals, and V-Class for up to 7 guests per car. A Mercedes-Benz Sprinter or a coach for larger groups is confirmed on request.",
        },
        {
          q: "Can you work with our protocol or security team?",
          a: "Yes. We follow your protocol office's instructions and agree routes and timings with your team in advance.",
        },
        {
          q: "How much does it cost?",
          a: "Cars follow our published fares. Hotels, flights, interpreters and dinners are priced per request, and you see the full cost in writing before you confirm.",
        },
      ],
      contactTitle: "Tell us about the visit",
      contactPlaceholder: "Dates, number of guests, programme, hotels, languages needed…",
    },
    ru: {
      topic: "Делегации и саммиты",
      metaTitle: "Транспорт для делегаций и саммитов в Грузии | PrimeCarGeo",
      metaDescription:
        "Кортежи, встреча в аэропорту, отели, переводчики и шаттлы для официальных делегаций, саммитов и конференций в Тбилиси и по всей Грузии.",
      title: "Делегации, саммиты и конференции в Грузии",
      lede: "Мы берём на себя наземную часть официального визита: от самолёта до переговорной и обратно. Ваша команда занимается повесткой.",
      imageAlt: "Салон Mercedes-Benz V-Class с креслами друг напротив друга и складным столом",
      requestLabel: "Запросить предложение",
      whatsappText: "Здравствуйте, PrimeCarGeo! Хочу узнать об обслуживании делегации или мероприятия в Грузии.",
      groupsTitle: "Что мы можем организовать",
      groups: [
        {
          id: "visits",
          title: "Официальные делегации",
          summary: "Государственные, министерские, дипломатические и корпоративные визиты.",
          points: [
            "VIP-терминал или CIP-зал аэропорта по запросу",
            "Встреча в терминале или у самолёта, если это разрешает аэропорт",
            "Блоки номеров в отелях и помощь при заселении",
            "Связь с площадками, министерствами и местными партнёрами",
            "Один координатор на весь визит",
          ],
        },
        {
          id: "summits",
          title: "Саммиты и конференции",
          summary: "Несколько делегаций и единый транспортный план.",
          points: [
            "План автомобилей для каждой делегации",
            "Расписание шаттлов между аэропортом, отелями и площадкой",
            "Распределение номеров и списки проживающих",
            "Диспетчерская на связи 24/7 во время мероприятия",
            "Отчёты о ходе перевозок для организатора",
          ],
        },
        {
          id: "motorcades",
          title: "Кортежи",
          summary: "Группа автомобилей, которая движется по одному графику.",
          points: [
            "Головной, основной и сопровождающие автомобили",
            "Маршруты и время согласуются с вашей службой протокола или безопасности",
            "Один диспетчер на связи со всеми водителями",
            "Водители изучают программу до первой подачи",
          ],
          link: { href: "/fleet", label: "Автомобили и тарифы" },
        },
        {
          id: "aviation",
          title: "Перелёты",
          summary: "Запросы на воздушные суда ведёт тот же координатор.",
          points: [
            "Чартер бизнес-джета в Грузию и из Грузии",
            "Перелёты на вертолёте внутри страны",
            "Запросы на наземное обслуживание в аэропорту",
            "Автомобили и отели для экипажа",
          ],
          link: { href: "/aviation", label: "Самолёты и вертолёты" },
        },
        {
          id: "protocol",
          title: "Протокол и приём гостей",
          summary: "Всё, что происходит во время визита вне автомобиля.",
          points: [
            "Переводчики с английского, русского и грузинского, другие языки по запросу",
            "Переговорные комнаты и деловая поддержка",
            "Официальные ужины и культурная программа",
            "Подарки, цветы и личные просьбы",
          ],
        },
      ],
      stepsTitle: "Как организуется визит",
      steps: [
        { title: "Вы присылаете вводные", detail: "Даты, программа и число гостей: через форму, email или WhatsApp." },
        { title: "Мы присылаем письменный план", detail: "Автомобили, время, отели, контакты и полная стоимость." },
        { title: "Визит проходит", detail: "Координатор следит за графиком и сообщает вашей команде об изменениях." },
        { title: "Вы оплачиваете один счёт", detail: "Один счёт после отъезда. Краткий письменный отчёт по запросу." },
      ],
      note: {
        title: "Конфиденциальность",
        body: "Соглашение о неразглашении (NDA) подписываем по запросу. Сообщите об этом до отправки программы, списка гостей или данных о рейсах.",
      },
      faqTitle: "Вопросы организаторов",
      faqs: [
        {
          q: "За сколько времени к вам обращаться?",
          a: "Лучше всего за две–четыре недели до визита и за два–три месяца до саммита. Срочные запросы присылайте в WhatsApp, и мы скажем, что возможно.",
        },
        {
          q: "Вы подписываете NDA?",
          a: "Да, по запросу. Предупредите нас до отправки конфиденциальных данных, и мы сначала согласуем документ.",
        },
        {
          q: "Какие автомобили вы используете?",
          a: "Mercedes-Benz S-Class, Mercedes-Maybach S-Class и EQS SUV для первых лиц, V-Class — до 7 гостей в машине. Mercedes-Benz Sprinter или автобус для больших групп подтверждаем по запросу.",
        },
        {
          q: "Можете ли вы работать с нашей службой протокола или безопасности?",
          a: "Да. Мы следуем указаниям вашей службы протокола и заранее согласуем маршруты и время с вашей командой.",
        },
        {
          q: "Сколько это стоит?",
          a: "Автомобили оплачиваются по опубликованным тарифам. Отели, перелёты, переводчики и ужины рассчитываются по запросу. Полную стоимость вы видите письменно до подтверждения.",
        },
      ],
      contactTitle: "Расскажите о визите",
      contactPlaceholder: "Даты, число гостей, программа, отели, нужные языки…",
    },
    ka: {
      topic: "დელეგაციები და სამიტები",
      metaTitle: "დელეგაციებისა და სამიტების ტრანსპორტი | PrimeCarGeo",
      metaDescription:
        "კორტეჟი, აეროპორტში დახვედრა, სასტუმროები, თარჯიმნები და შატლები ოფიციალური დელეგაციების, სამიტებისა და კონფერენციებისთვის საქართველოში.",
      title: "დელეგაციები, სამიტები და კონფერენციები საქართველოში",
      lede: "ჩვენ ვგეგმავთ ოფიციალური ვიზიტის სახმელეთო ნაწილს: თვითმფრინავიდან შეხვედრების დარბაზამდე და უკან. თქვენი გუნდი დღის წესრიგზეა ორიენტირებული.",
      imageAlt: "Mercedes-Benz V-Class-ის სალონი პირისპირ სავარძლებითა და დასაკეცი მაგიდით",
      requestLabel: "შეთავაზების მოთხოვნა",
      whatsappText: "გამარჯობა, PrimeCarGeo! მაინტერესებს დელეგაციის ან ღონისძიების მომსახურება საქართველოში.",
      groupsTitle: "რისი ორგანიზება შეგვიძლია",
      groups: [
        {
          id: "visits",
          title: "ოფიციალური დელეგაციები",
          summary: "სახელმწიფო, სამინისტროების, დიპლომატიური და კორპორაციული ვიზიტები.",
          points: [
            "აეროპორტის VIP ტერმინალი ან CIP დარბაზი მოთხოვნით",
            "დახვედრა ტერმინალში ან თვითმფრინავთან, თუ აეროპორტი ამის უფლებას იძლევა",
            "სასტუმროს ნომრების ჯგუფური დაჯავშნა და დახმარება განთავსებისას",
            "კომუნიკაცია ღონისძიების ადგილებთან, სამინისტროებსა და ადგილობრივ პარტნიორებთან",
            "ერთი კოორდინატორი მთელი ვიზიტისთვის",
          ],
        },
        {
          id: "summits",
          title: "სამიტები და კონფერენციები",
          summary: "რამდენიმე დელეგაცია და ერთი სატრანსპორტო გეგმა.",
          points: [
            "ავტომობილების გეგმა თითოეული დელეგაციისთვის",
            "შატლების განრიგი აეროპორტს, სასტუმროებსა და ღონისძიების ადგილს შორის",
            "ნომრების განაწილება და განთავსების სიები",
            "დისპეტჩერი კავშირზეა 24/7 ღონისძიების განმავლობაში",
            "ინფორმაცია ორგანიზატორისთვის გადაყვანის მიმდინარეობაზე",
          ],
        },
        {
          id: "motorcades",
          title: "კორტეჟი",
          summary: "ავტომობილების ჯგუფი, რომელიც ერთი განრიგით მოძრაობს.",
          points: [
            "წამყვანი, ძირითადი და თანმხლები ავტომობილები",
            "მარშრუტი და დრო თანხმდება თქვენს პროტოკოლის ან უსაფრთხოების გუნდთან",
            "ერთი დისპეტჩერი კავშირზეა ყველა მძღოლთან",
            "მძღოლები პროგრამას პირველ მგზავრობამდე ეცნობიან",
          ],
          link: { href: "/fleet", label: "ავტომობილები და ტარიფები" },
        },
        {
          id: "aviation",
          title: "ფრენები",
          summary: "საჰაერო ტრანსპორტის მოთხოვნას იგივე კოორდინატორი უძღვება.",
          points: [
            "ბიზნეს-ჯეტის ჩარტერი საქართველოში და საქართველოდან",
            "ვერტმფრენით გადაადგილება ქვეყნის შიგნით",
            "აეროპორტში სახმელეთო მომსახურების მოთხოვნა",
            "ავტომობილები და სასტუმრო ეკიპაჟისთვის",
          ],
          link: { href: "/aviation", label: "თვითმფრინავები და ვერტმფრენები" },
        },
        {
          id: "protocol",
          title: "პროტოკოლი და სტუმართმიღება",
          summary: "ყველაფერი, რაც ვიზიტის დროს ავტომობილის გარეთ ხდება.",
          points: [
            "თარჯიმნები ინგლისურ, რუსულ და ქართულ ენებზე, სხვა ენები მოთხოვნით",
            "შეხვედრების ოთახები და საქმიანი მხარდაჭერა",
            "ოფიციალური ვახშმები და კულტურული პროგრამა",
            "საჩუქრები, ყვავილები და პირადი თხოვნები",
          ],
        },
      ],
      stepsTitle: "როგორ იგეგმება ვიზიტი",
      steps: [
        { title: "გვიგზავნით მონაცემებს", detail: "თარიღები, პროგრამა და სტუმრების რაოდენობა: ფორმით, ელ. ფოსტით ან WhatsApp-ით." },
        { title: "იღებთ წერილობით გეგმას", detail: "ავტომობილები, დრო, სასტუმროები, კონტაქტები და სრული ღირებულება." },
        { title: "ვიზიტი მიმდინარეობს", detail: "კოორდინატორი თვალს ადევნებს განრიგს და ცვლილებებს თქვენს გუნდს ატყობინებს." },
        { title: "იხდით ერთ ინვოისს", detail: "ერთი ინვოისი გამგზავრების შემდეგ. მოკლე წერილობითი ანგარიში მოთხოვნით." },
      ],
      note: {
        title: "კონფიდენციალურობა",
        body: "კონფიდენციალურობის შეთანხმებას (NDA) მოთხოვნისამებრ ვაფორმებთ. გვითხარით ამის შესახებ პროგრამის, სტუმრების სიის ან რეისის მონაცემების გამოგზავნამდე.",
      },
      faqTitle: "ორგანიზატორების კითხვები",
      faqs: [
        {
          q: "რამდენი ხნით ადრე უნდა დაგიკავშირდეთ?",
          a: "უმჯობესია ვიზიტამდე ორი–ოთხი კვირით და სამიტამდე ორი–სამი თვით ადრე. სასწრაფო მოთხოვნა მოგვწერეთ WhatsApp-ზე და გეტყვით, რა არის შესაძლებელი.",
        },
        {
          q: "აფორმებთ NDA-ს?",
          a: "დიახ, მოთხოვნით. გვითხარით კონფიდენციალური მონაცემების გამოგზავნამდე და ჯერ დოკუმენტს შევათანხმებთ.",
        },
        {
          q: "რომელ ავტომობილებს იყენებთ?",
          a: "Mercedes-Benz S-Class, Mercedes-Maybach S-Class და EQS SUV დელეგაციის ხელმძღვანელებისთვის, V-Class კი ერთ მანქანაში 7 სტუმრამდე. Mercedes-Benz Sprinter-ს ან ავტობუსს დიდი ჯგუფებისთვის მოთხოვნით ვადასტურებთ.",
        },
        {
          q: "შეგიძლიათ ჩვენს პროტოკოლის ან უსაფრთხოების გუნდთან მუშაობა?",
          a: "დიახ. ვმოქმედებთ თქვენი პროტოკოლის სამსახურის მითითებით და მარშრუტსა და დროს თქვენს გუნდთან წინასწარ ვათანხმებთ.",
        },
        {
          q: "რა ღირს მომსახურება?",
          a: "ავტომობილებზე მოქმედებს გამოქვეყნებული ტარიფები. სასტუმროს, ფრენის, თარჯიმნისა და ვახშმის ფასი მოთხოვნით გამოითვლება. სრულ ღირებულებას დადასტურებამდე წერილობით ხედავთ.",
        },
      ],
      contactTitle: "მოგვიყევით ვიზიტის შესახებ",
      contactPlaceholder: "თარიღები, სტუმრების რაოდენობა, პროგრამა, სასტუმროები, საჭირო ენები…",
    },
  },
};

const AVIATION: ServicePage = {
  slug: "aviation",
  image: "/images/fleet/maybach-s-class/airport-tarmac.jpg",
  imagePosition: "50% 50%",
  lastModified: "2026-12-22T00:00:00Z",
  content: {
    en: {
      topic: "Jets & helicopters",
      metaTitle: "Private Jet & Helicopter Requests in Georgia | PrimeCarGeo",
      metaDescription:
        "Request a private jet to or from Tbilisi, Batumi and Kutaisi, a helicopter flight in Georgia, heli-skiing or business class tickets. Price per request.",
      title: "Private jets and helicopters in Georgia",
      lede: "Send the route, dates and number of passengers. We check availability and reply with the aircraft, the operator and the price in writing.",
      imageAlt: "Black Mercedes-Maybach S-Class beside an airport terminal and apron in Georgia",
      requestLabel: "Ask about a flight",
      whatsappText: "Hello PrimeCarGeo, I'd like to ask about a private jet or helicopter flight in Georgia.",
      groupsTitle: "Flights you can request",
      groups: [
        {
          id: "jets",
          title: "Private jet charter",
          summary: "To and from Tbilisi, Batumi and Kutaisi.",
          points: [
            "Departure time set around your schedule",
            "Catering and VIP terminal requests",
            "A car waiting at the terminal, or at the aircraft where the airport allows it",
          ],
        },
        {
          id: "helicopters",
          title: "Helicopter flights",
          summary: "Transfers from Tbilisi to the mountains, Kakheti or the coast.",
          points: [
            "Gudauri, Kazbegi, Kakheti, Batumi and other points in Georgia",
            "Shorter travel time than the same trip by road",
            "Landing sites agreed with the operator for each flight",
          ],
        },
        {
          id: "scenic",
          title: "Heli-skiing and scenic flights",
          summary: "The Caucasus from the air.",
          points: [
            "Heli-skiing in Gudauri and Svaneti, usually January to April",
            "Scenic flights over peaks, glaciers and valleys",
            "Lunch in the mountains, proposals and birthdays",
          ],
        },
        {
          id: "tickets",
          title: "Business and first class tickets",
          summary: "Scheduled flights inside Georgia and abroad.",
          points: [
            "Seats for one traveller or a whole team",
            "Airport pickup planned from the same itinerary",
          ],
        },
      ],
      stepsTitle: "How a flight request works",
      steps: [
        { title: "You send the route", detail: "Dates, times, passengers and luggage." },
        { title: "We check availability", detail: "Each request is confirmed individually. We tell you if a flight is not possible." },
        { title: "You receive an offer", detail: "Aircraft, operator, price and cancellation terms in writing." },
        { title: "We plan the ground side", detail: "Cars, drivers and hotels are timed to the flight." },
      ],
      note: {
        title: "Who operates the flight",
        body: "PrimeCarGeo arranges the request and the ground transport. We do not operate aircraft. The flight is carried out by a licensed operator, named in your written offer. All flights depend on weather.",
        link: { href: "/fleet", label: "Cars with drivers" },
      },
      faqTitle: "Questions about flights",
      faqs: [
        {
          q: "How long is a helicopter flight from Tbilisi to Gudauri?",
          a: "Usually well under an hour. The exact time depends on the helicopter, the weather and the route.",
        },
        {
          q: "What happens if the weather is bad?",
          a: "The operator decides whether it is safe to fly. The flight can move to the next suitable time, or we can send a car with a driver instead.",
        },
        {
          q: "Can you arrange a private jet to Batumi?",
          a: "You can request flights to and from Tbilisi, Batumi and Kutaisi. We confirm the aircraft and airport times for your dates.",
        },
        {
          q: "How much does a flight cost?",
          a: "There is no fixed price list. The cost depends on the aircraft, route and dates. You receive it in writing before you confirm.",
        },
      ],
      contactTitle: "Send us the route",
      contactPlaceholder: "From, to, dates and times, number of passengers, luggage…",
    },
    ru: {
      topic: "Самолёты и вертолёты",
      metaTitle: "Частный самолёт и вертолёт в Грузии | PrimeCarGeo",
      metaDescription:
        "Запрос частного самолёта в Тбилиси, Батуми и Кутаиси, вертолёта по Грузии, хели-ски и билетов бизнес-класса. Цена рассчитывается по запросу.",
      title: "Частные самолёты и вертолёты в Грузии",
      lede: "Пришлите маршрут, даты и число пассажиров. Мы проверим доступность и письменно сообщим воздушное судно, оператора и цену.",
      imageAlt: "Чёрный Mercedes-Maybach S-Class у терминала и перрона аэропорта в Грузии",
      requestLabel: "Узнать о перелёте",
      whatsappText: "Здравствуйте, PrimeCarGeo! Хочу узнать о перелёте на частном самолёте или вертолёте в Грузии.",
      groupsTitle: "Какие перелёты можно запросить",
      groups: [
        {
          id: "jets",
          title: "Чартер частного самолёта",
          summary: "В Тбилиси, Батуми и Кутаиси и обратно.",
          points: [
            "Время вылета под ваш график",
            "Запросы на питание и VIP-терминал",
            "Автомобиль у терминала или у самолёта, если это разрешает аэропорт",
          ],
        },
        {
          id: "helicopters",
          title: "Перелёты на вертолёте",
          summary: "Из Тбилиси в горы, Кахетию или на побережье.",
          points: [
            "Гудаури, Казбеги, Кахетия, Батуми и другие места Грузии",
            "Быстрее, чем та же дорога на автомобиле",
            "Место посадки согласуется с оператором для каждого рейса",
          ],
        },
        {
          id: "scenic",
          title: "Хели-ски и обзорные полёты",
          summary: "Кавказ с высоты.",
          points: [
            "Хели-ски в Гудаури и Сванетии, обычно с января по апрель",
            "Обзорные полёты над вершинами, ледниками и долинами",
            "Обед в горах, предложение руки и сердца, день рождения",
          ],
        },
        {
          id: "tickets",
          title: "Билеты бизнес- и первого класса",
          summary: "Регулярные рейсы внутри Грузии и за рубеж.",
          points: [
            "Места для одного пассажира или всей команды",
            "Встреча в аэропорту планируется по тому же маршруту",
          ],
        },
      ],
      stepsTitle: "Как проходит запрос на перелёт",
      steps: [
        { title: "Вы присылаете маршрут", detail: "Даты, время, пассажиры и багаж." },
        { title: "Мы проверяем доступность", detail: "Каждый запрос подтверждается отдельно. Если рейс невозможен, мы скажем об этом." },
        { title: "Вы получаете предложение", detail: "Воздушное судно, оператор, цена и условия отмены в письменном виде." },
        { title: "Мы планируем наземную часть", detail: "Автомобили, водители и отели согласуются со временем рейса." },
      ],
      note: {
        title: "Кто выполняет рейс",
        body: "PrimeCarGeo организует запрос и наземный транспорт. Мы не эксплуатируем воздушные суда. Рейс выполняет лицензированный оператор, указанный в письменном предложении. Все полёты зависят от погоды.",
        link: { href: "/fleet", label: "Автомобили с водителем" },
      },
      faqTitle: "Вопросы о перелётах",
      faqs: [
        {
          q: "Сколько лететь на вертолёте из Тбилиси в Гудаури?",
          a: "Обычно заметно меньше часа. Точное время зависит от вертолёта, погоды и маршрута.",
        },
        {
          q: "Что будет при плохой погоде?",
          a: "Решение о безопасности вылета принимает оператор. Рейс можно перенести на ближайшее подходящее время, или мы подадим автомобиль с водителем.",
        },
        {
          q: "Можно ли заказать частный самолёт в Батуми?",
          a: "Можно запросить рейсы в Тбилиси, Батуми и Кутаиси и обратно. Воздушное судно и время работы аэропорта мы подтвердим на ваши даты.",
        },
        {
          q: "Сколько стоит перелёт?",
          a: "Фиксированного прайс-листа нет. Цена зависит от воздушного судна, маршрута и дат. Вы получаете её письменно до подтверждения.",
        },
      ],
      contactTitle: "Пришлите нам маршрут",
      contactPlaceholder: "Откуда, куда, даты и время, число пассажиров, багаж…",
    },
    ka: {
      topic: "თვითმფრინავები და ვერტმფრენები",
      metaTitle: "კერძო თვითმფრინავი და ვერტმფრენი საქართველოში | PrimeCarGeo",
      metaDescription:
        "მოითხოვეთ კერძო თვითმფრინავი თბილისში, ბათუმსა და ქუთაისში, ვერტმფრენი საქართველოში, ჰელი-სკი ან ბიზნეს-კლასის ბილეთები. ფასი მოთხოვნით.",
      title: "კერძო თვითმფრინავები და ვერტმფრენები საქართველოში",
      lede: "გამოგვიგზავნეთ მარშრუტი, თარიღები და მგზავრების რაოდენობა. ვამოწმებთ ხელმისაწვდომობას და წერილობით გატყობინებთ საჰაერო ხომალდს, ოპერატორსა და ფასს.",
      imageAlt: "შავი Mercedes-Maybach S-Class აეროპორტის ტერმინალთან საქართველოში",
      requestLabel: "ფრენის მოთხოვნა",
      whatsappText: "გამარჯობა, PrimeCarGeo! მაინტერესებს კერძო თვითმფრინავით ან ვერტმფრენით ფრენა საქართველოში.",
      groupsTitle: "რომელი ფრენის მოთხოვნა შეგიძლიათ",
      groups: [
        {
          id: "jets",
          title: "კერძო თვითმფრინავის ჩარტერი",
          summary: "თბილისში, ბათუმსა და ქუთაისში და უკან.",
          points: [
            "გაფრენის დრო თქვენს განრიგზე მორგებით",
            "კვებისა და VIP ტერმინალის მოთხოვნა",
            "ავტომობილი ტერმინალთან ან თვითმფრინავთან, თუ აეროპორტი ამის უფლებას იძლევა",
          ],
        },
        {
          id: "helicopters",
          title: "ვერტმფრენით ფრენა",
          summary: "თბილისიდან მთაში, კახეთში ან ზღვისპირეთში.",
          points: [
            "გუდაური, ყაზბეგი, კახეთი, ბათუმი და სხვა ადგილები საქართველოში",
            "უფრო სწრაფად, ვიდრე იმავე გზაზე ავტომობილით",
            "დაფრენის ადგილი თითოეული ფრენისთვის ოპერატორთან თანხმდება",
          ],
        },
        {
          id: "scenic",
          title: "ჰელი-სკი და საპანორამო ფრენები",
          summary: "კავკასიონი ჰაერიდან.",
          points: [
            "ჰელი-სკი გუდაურსა და სვანეთში, ჩვეულებრივ იანვრიდან აპრილამდე",
            "საპანორამო ფრენა მწვერვალების, მყინვარებისა და ხეობების თავზე",
            "სადილი მთაში, ხელის თხოვნა ან დაბადების დღე",
          ],
        },
        {
          id: "tickets",
          title: "ბიზნეს- და პირველი კლასის ბილეთები",
          summary: "რეგულარული რეისები საქართველოში და საზღვარგარეთ.",
          points: [
            "ადგილები ერთი მგზავრისთვის ან მთელი გუნდისთვის",
            "აეროპორტში დახვედრა იმავე მარშრუტით იგეგმება",
          ],
        },
      ],
      stepsTitle: "როგორ მუშაობს ფრენის მოთხოვნა",
      steps: [
        { title: "გვიგზავნით მარშრუტს", detail: "თარიღები, დრო, მგზავრები და ბარგი." },
        { title: "ვამოწმებთ ხელმისაწვდომობას", detail: "თითოეულ მოთხოვნას ცალკე ვადასტურებთ. თუ ფრენა შეუძლებელია, გეტყვით." },
        { title: "იღებთ შეთავაზებას", detail: "საჰაერო ხომალდი, ოპერატორი, ფასი და გაუქმების პირობები წერილობით." },
        { title: "ვგეგმავთ სახმელეთო ნაწილს", detail: "ავტომობილები, მძღოლები და სასტუმროები ფრენის დროს უთანხმდება." },
      ],
      note: {
        title: "ვინ ასრულებს ფრენას",
        body: "PrimeCarGeo ორგანიზებას უწევს მოთხოვნასა და სახმელეთო ტრანსპორტს. ჩვენ არ ვართ ავიაოპერატორი. ფრენას ასრულებს ლიცენზირებული ოპერატორი, რომელიც წერილობით შეთავაზებაშია მითითებული. ყველა ფრენა ამინდზეა დამოკიდებული.",
        link: { href: "/fleet", label: "ავტომობილები მძღოლით" },
      },
      faqTitle: "კითხვები ფრენების შესახებ",
      faqs: [
        {
          q: "რამდენ ხანს გრძელდება ფრენა თბილისიდან გუდაურამდე?",
          a: "ჩვეულებრივ, ერთ საათზე ბევრად ნაკლებს. ზუსტი დრო დამოკიდებულია ვერტმფრენზე, ამინდსა და მარშრუტზე.",
        },
        {
          q: "რა ხდება ცუდი ამინდის დროს?",
          a: "ფრენის უსაფრთხოებაზე გადაწყვეტილებას ოპერატორი იღებს. ფრენა შეიძლება გადავიდეს უახლოეს შესაფერის დროზე, ან გამოგიგზავნით ავტომობილს მძღოლით.",
        },
        {
          q: "შესაძლებელია კერძო თვითმფრინავი ბათუმში?",
          a: "შეგიძლიათ მოითხოვოთ ფრენა თბილისში, ბათუმსა და ქუთაისში და უკან. საჰაერო ხომალდსა და აეროპორტის დროს თქვენს თარიღებზე დავადასტურებთ.",
        },
        {
          q: "რა ღირს ფრენა?",
          a: "ფიქსირებული ფასების სია არ არსებობს. ღირებულება დამოკიდებულია საჰაერო ხომალდზე, მარშრუტსა და თარიღებზე. ფასს დადასტურებამდე წერილობით იღებთ.",
        },
      ],
      contactTitle: "გამოგვიგზავნეთ მარშრუტი",
      contactPlaceholder: "საიდან, სად, თარიღები და დრო, მგზავრების რაოდენობა, ბარგი…",
    },
  },
};

const WELLNESS: ServicePage = {
  slug: "wellness",
  image: "/images/dest-kazbegi.jpg",
  imagePosition: "60% 50%",
  lastModified: "2026-12-22T00:00:00Z",
  content: {
    en: {
      topic: "Wellness",
      metaTitle: "Wellness & Spa Stays in Georgia with a Driver | PrimeCarGeo",
      metaDescription:
        "Spa resorts, detox programmes, wine spa, mineral springs and mountain hotels in Georgia. We request the booking and drive you there from the airport.",
      title: "Wellness and spa stays in Georgia",
      lede: "Forest resorts above Tbilisi, mineral springs in Borjomi and quiet mountain hotels. Tell us what you need and we arrange the stay and the drive.",
      imageAlt: "Gergeti Trinity Church on a green hill below the mountains near Kazbegi",
      requestLabel: "Plan a wellness stay",
      whatsappText: "Hello PrimeCarGeo, I'd like to ask about a wellness stay in Georgia.",
      groupsTitle: "Types of stay",
      groups: [
        {
          id: "medical",
          title: "Medical wellness and detox",
          summary: "Programmes with health checks, nutrition and treatments.",
          points: [
            "Resorts such as Biolí in the Kojori hills, a short drive from Tbilisi",
            "Cottages in the forest and mountain air",
            "Programme length and treatments set by the resort",
          ],
        },
        {
          id: "wine-spa",
          title: "Wine spa",
          summary: "Vinotherapy in Tbilisi and Kakheti.",
          points: [
            "Wine baths, grape-seed scrubs and massage",
            "Easy to combine with a winery visit or tasting",
          ],
          link: { href: "/routes/kakheti-wine-tour-chauffeur", label: "Kakheti by car" },
        },
        {
          id: "springs",
          title: "Mineral springs",
          summary: "Borjomi and other spa towns.",
          points: ["Mineral water and spa hotels", "A day trip or a stay of several nights"],
          link: { href: "/routes/borjomi-bakuriani-chauffeur", label: "Borjomi by car" },
        },
        {
          id: "mountains",
          title: "Mountain rest",
          summary: "Quiet hotels and chalets in Kazbegi and Gudauri.",
          points: ["Light walks with a guide", "Helicopter flights on request"],
          link: { href: "/routes/kazbegi-gudauri-chauffeur", label: "Kazbegi and Gudauri by car" },
        },
      ],
      stepsTitle: "How we plan the stay",
      steps: [
        { title: "You tell us the goal", detail: "Dates, budget, and whether you want treatment, rest or both." },
        { title: "We suggest places", detail: "A short list with prices and what each programme includes." },
        { title: "We request the booking", detail: "Room and treatments, confirmed by the resort." },
        { title: "Your driver takes you", detail: "From the airport or your hotel, and back at the end of the stay." },
      ],
      note: {
        title: "For delegations",
        body: "Spa time can be added between sessions for delegation members and accompanying partners. The resorts are independent businesses and set their own medical advice and terms.",
        link: { href: "/delegations", label: "Delegations and summits" },
      },
      faqTitle: "Questions about wellness stays",
      faqs: [
        {
          q: "Which resort do you recommend?",
          a: "It depends on your goal. We suggest options for detox, medical wellness, wine spa, mineral springs or mountain rest, with prices for your dates.",
        },
        {
          q: "Can you arrange the transfers?",
          a: "Yes. A driver meets you at the airport and covers every transfer during the stay. Cars follow our published fares.",
        },
        {
          q: "How do I pay?",
          a: "We confirm the total and payment terms in writing before you book. Car services can be paid in GEL, USD or EUR.",
        },
      ],
      contactTitle: "Plan your stay",
      contactPlaceholder: "Dates, number of guests, type of treatment or rest, budget…",
    },
    ru: {
      topic: "Велнес",
      metaTitle: "Велнес и спа-отдых в Грузии с водителем | PrimeCarGeo",
      metaDescription:
        "Спа-курорты, детокс, винное спа, минеральные источники и горные отели Грузии. Мы запрашиваем бронирование и везём вас из аэропорта.",
      title: "Велнес и спа-отдых в Грузии",
      lede: "Лесные курорты над Тбилиси, минеральные источники Боржоми и тихие горные отели. Скажите, что вам нужно, и мы организуем проживание и дорогу.",
      imageAlt: "Гергетская церковь на зелёном холме у подножия гор близ Казбеги",
      requestLabel: "Спланировать отдых",
      whatsappText: "Здравствуйте, PrimeCarGeo! Хочу узнать о велнес-отдыхе в Грузии.",
      groupsTitle: "Варианты отдыха",
      groups: [
        {
          id: "medical",
          title: "Медицинский велнес и детокс",
          summary: "Программы с обследованием, питанием и процедурами.",
          points: [
            "Курорты вроде Biolí на холмах Коджори, недалеко от Тбилиси",
            "Коттеджи в лесу и горный воздух",
            "Длительность программы и процедуры определяет курорт",
          ],
        },
        {
          id: "wine-spa",
          title: "Винное спа",
          summary: "Винотерапия в Тбилиси и Кахетии.",
          points: [
            "Винные ванны, скрабы из виноградных косточек и массаж",
            "Легко совместить с посещением винодельни или дегустацией",
          ],
          link: { href: "/routes/kakheti-wine-tour-chauffeur", label: "В Кахетию на автомобиле" },
        },
        {
          id: "springs",
          title: "Минеральные источники",
          summary: "Боржоми и другие курортные города.",
          points: ["Минеральная вода и спа-отели", "Поездка на день или на несколько ночей"],
          link: { href: "/routes/borjomi-bakuriani-chauffeur", label: "В Боржоми на автомобиле" },
        },
        {
          id: "mountains",
          title: "Отдых в горах",
          summary: "Тихие отели и шале в Казбеги и Гудаури.",
          points: ["Лёгкие прогулки с гидом", "Полёты на вертолёте по запросу"],
          link: { href: "/routes/kazbegi-gudauri-chauffeur", label: "В Казбеги и Гудаури на автомобиле" },
        },
      ],
      stepsTitle: "Как мы планируем отдых",
      steps: [
        { title: "Вы называете цель", detail: "Даты, бюджет и что нужно: процедуры, отдых или и то и другое." },
        { title: "Мы предлагаем места", detail: "Короткий список с ценами и составом каждой программы." },
        { title: "Мы запрашиваем бронь", detail: "Номер и процедуры подтверждает курорт." },
        { title: "Водитель везёт вас", detail: "Из аэропорта или отеля и обратно в конце отдыха." },
      ],
      note: {
        title: "Для делегаций",
        body: "Спа можно добавить между заседаниями для участников делегации и сопровождающих. Курорты — независимые компании, медицинские рекомендации и условия они определяют сами.",
        link: { href: "/delegations", label: "Делегации и саммиты" },
      },
      faqTitle: "Вопросы о велнес-отдыхе",
      faqs: [
        {
          q: "Какой курорт вы посоветуете?",
          a: "Это зависит от цели. Мы предложим варианты для детокса, медицинского велнеса, винного спа, минеральных вод или отдыха в горах с ценами на ваши даты.",
        },
        {
          q: "Вы организуете трансферы?",
          a: "Да. Водитель встретит вас в аэропорту и обеспечит все поездки во время отдыха. Автомобили оплачиваются по опубликованным тарифам.",
        },
        {
          q: "Как оплатить?",
          a: "Итоговую сумму и условия оплаты мы подтверждаем письменно до бронирования. Автомобили можно оплатить в GEL, USD или EUR.",
        },
      ],
      contactTitle: "Спланируйте отдых",
      contactPlaceholder: "Даты, число гостей, процедуры или отдых, бюджет…",
    },
    ka: {
      topic: "ველნესი",
      metaTitle: "ველნესი და სპა საქართველოში მძღოლით | PrimeCarGeo",
      metaDescription:
        "სპა კურორტები, დეტოქსი, ღვინის სპა, მინერალური წყლები და მთის სასტუმროები საქართველოში. ვითხოვთ ჯავშანს და აეროპორტიდან მიგიყვანთ.",
      title: "ველნესი და სპა დასვენება საქართველოში",
      lede: "ტყის კურორტები თბილისის თავზე, ბორჯომის მინერალური წყლები და მშვიდი მთის სასტუმროები. გვითხარით, რა გჭირდებათ და მოვაწყობთ დასვენებასა და მგზავრობას.",
      imageAlt: "გერგეტის სამება მწვანე გორაკზე, მთების ფონზე ყაზბეგთან",
      requestLabel: "დასვენების დაგეგმვა",
      whatsappText: "გამარჯობა, PrimeCarGeo! მაინტერესებს ველნეს დასვენება საქართველოში.",
      groupsTitle: "დასვენების ტიპები",
      groups: [
        {
          id: "medical",
          title: "სამედიცინო ველნესი და დეტოქსი",
          summary: "პროგრამები გამოკვლევით, კვებითა და პროცედურებით.",
          points: [
            "კურორტები, მაგალითად Biolí კოჯორში, თბილისიდან ახლოს",
            "კოტეჯები ტყეში და მთის ჰაერი",
            "პროგრამის ხანგრძლივობასა და პროცედურებს კურორტი განსაზღვრავს",
          ],
        },
        {
          id: "wine-spa",
          title: "ღვინის სპა",
          summary: "ვინოთერაპია თბილისსა და კახეთში.",
          points: [
            "ღვინის აბაზანა, ყურძნის წიპწის სკრაბი და მასაჟი",
            "ადვილად ერწყმის მარნის ვიზიტს ან დეგუსტაციას",
          ],
          link: { href: "/routes/kakheti-wine-tour-chauffeur", label: "კახეთში ავტომობილით" },
        },
        {
          id: "springs",
          title: "მინერალური წყლები",
          summary: "ბორჯომი და სხვა საკურორტო ქალაქები.",
          points: ["მინერალური წყალი და სპა სასტუმროები", "ერთდღიანი მგზავრობა ან რამდენიმე ღამე"],
          link: { href: "/routes/borjomi-bakuriani-chauffeur", label: "ბორჯომში ავტომობილით" },
        },
        {
          id: "mountains",
          title: "დასვენება მთაში",
          summary: "მშვიდი სასტუმროები და შალეები ყაზბეგსა და გუდაურში.",
          points: ["მსუბუქი გასეირნება გიდთან ერთად", "ვერტმფრენით ფრენა მოთხოვნით"],
          link: { href: "/routes/kazbegi-gudauri-chauffeur", label: "ყაზბეგსა და გუდაურში ავტომობილით" },
        },
      ],
      stepsTitle: "როგორ ვგეგმავთ დასვენებას",
      steps: [
        { title: "გვეუბნებით მიზანს", detail: "თარიღები, ბიუჯეტი და რა გსურთ: პროცედურები, დასვენება თუ ორივე." },
        { title: "გთავაზობთ ადგილებს", detail: "მოკლე სია ფასებითა და პროგრამის შემადგენლობით." },
        { title: "ვითხოვთ ჯავშანს", detail: "ნომერსა და პროცედურებს კურორტი ადასტურებს." },
        { title: "მძღოლს მიჰყავხართ", detail: "აეროპორტიდან ან სასტუმროდან და უკან დასვენების ბოლოს." },
      ],
      note: {
        title: "დელეგაციებისთვის",
        body: "სპა შეიძლება დაემატოს სხდომებს შორის დელეგაციის წევრებისა და თანმხლები პირებისთვის. კურორტები დამოუკიდებელი კომპანიებია, სამედიცინო რჩევებსა და პირობებს თავად განსაზღვრავენ.",
        link: { href: "/delegations", label: "დელეგაციები და სამიტები" },
      },
      faqTitle: "კითხვები ველნეს დასვენებაზე",
      faqs: [
        {
          q: "რომელ კურორტს გვირჩევთ?",
          a: "ეს თქვენს მიზანზეა დამოკიდებული. შემოგთავაზებთ ვარიანტებს დეტოქსის, სამედიცინო ველნესის, ღვინის სპას, მინერალური წყლების ან მთაში დასვენებისთვის, თქვენი თარიღების ფასებით.",
        },
        {
          q: "ტრანსფერსაც აწყობთ?",
          a: "დიახ. მძღოლი აეროპორტში დაგხვდებათ და დასვენების დროს ყველა მგზავრობას უზრუნველყოფს. ავტომობილებზე გამოქვეყნებული ტარიფები მოქმედებს.",
        },
        {
          q: "როგორ ხდება გადახდა?",
          a: "სრულ თანხასა და გადახდის პირობებს დაჯავშნამდე წერილობით ვადასტურებთ. ავტომომსახურების გადახდა შეგიძლიათ GEL-ში, USD-ში ან EUR-ში.",
        },
      ],
      contactTitle: "დაგეგმეთ დასვენება",
      contactPlaceholder: "თარიღები, სტუმრების რაოდენობა, პროცედურები ან დასვენება, ბიუჯეტი…",
    },
  },
};

export const SERVICE_PAGES: ServicePage[] = [DELEGATIONS, AVIATION, WELLNESS];

export function getServicePage(slug: ServicePageSlug): ServicePage {
  return SERVICE_PAGES.find((page) => page.slug === slug)!;
}
