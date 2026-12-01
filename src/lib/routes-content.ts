import type { Locale } from "./i18n";

export interface RouteGuideLocalized {
  metaTitle: string;
  metaDescription: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  lede: string;
  facts: Array<{ label: string; value: string }>;
  sections: Array<{ heading: string; body: string }>;
  itineraryHeading: string;
  itinerary: Array<{ stop: string; timing: string; detail: string }>;
  faqHeading: string;
  faqs: Array<{ q: string; a: string }>;
  ctaLabel: string;
}

export interface RouteGuide {
  slug: string;
  image: string;
  lastModified: string;
  content: Record<Locale, RouteGuideLocalized>;
}

export const ROUTE_GUIDES: RouteGuide[] = [
  {
    slug: "tbilisi-airport-transfer",
    image: "/images/dest-tbilisi.jpg",
    lastModified: "2026-12-01T00:00:00Z",
    content: {
      en: {
        metaTitle: "Tbilisi Airport (TBS) Transfer Mercedes | PrimeCarGeo",
        metaDescription:
          "Fixed-rate black Mercedes-Benz transfers from Tbilisi Airport (TBS) to any hotel. Live flight tracking, 60-min free wait & meet and greet.",
        imageAlt: "Evening skyline of Old Tbilisi and Mtkvari River viewed along the private transfer corridor from TBS Airport",
        eyebrow: "Tbilisi International Airport · TBS",
        title: "Fixed-rate Tbilisi Airport (TBS) transfers in black Mercedes-Benz.",
        lede: "Door-to-door private transfers between Shota Rustaveli Tbilisi International Airport (TBS) and every Tbilisi district or regional resort — priced per vehicle, confirmed in writing, with zero night or delay surcharges.",
        facts: [
          { label: "Distance & drive time", value: "17–22 km · 25–35 min to central Tbilisi" },
          { label: "Complimentary wait", value: "60 minutes after actual flight landing" },
          { label: "Fixed TBS tariffs", value: "350 ₾ V-Class · 500 ₾ S-Class · 750 ₾ Maybach" },
        ],
        sections: [
          {
            heading: "TBS arrivals logistics, live flight tracking & meet-and-greet",
            body: "International arrivals into Tbilisi International Airport (TBS) frequently land between 01:00 and 05:30 AM from Gulf, European, and Central Asian hubs. Instead of negotiating unmetered terminal taxis after passport control, your PrimeCarGeo chauffeur tracks your tail number live and positions inside the arrivals hall 15 minutes before touchdown. You receive the chauffeur's name, mobile number, and vehicle license plate via WhatsApp before boarding. Once your flight touches down, 60 minutes of complimentary waiting time starts automatically—giving you unhurried clearance through immigration, baggage claim, and currency exchange.",
          },
          {
            heading: "Transparent fixed fares across every Tbilisi neighborhood",
            body: "Every central and outer district in Tbilisi shares the exact same flat per-vehicle airport fare with fuel, airport parking, and luggage assistance included: 350 ₾ for the 2025 or 2026 Mercedes-Benz V-Class (up to 7 passengers and 7 suitcases), 500 ₾ for the Mercedes-Benz S-Class (up to 3 passengers), and 750 ₾ for the Mercedes-Maybach S-Class or all-electric Mercedes-Maybach EQS 680 SUV. Whether your drop-off is in Old Tbilisi, Sololaki, Rustaveli Avenue, Vera, Vake, Saburtalo, Chugureti, or Ambassadori/Biltmore/Stamba/Rooms hotels, the confirmed price never changes for late-night arrivals or rush-hour traffic.",
          },
          {
            heading: "Direct onward regional transfers straight from TBS terminal",
            body: "Many guests land at TBS and head directly into the mountains or wine country without checking into a Tbilisi hotel first. Because Tbilisi Airport sits on the eastern edge of the capital along the Kakheti highway, onward transfers to Sighnaghi (1 hr 30 min) or Telavi (1 hr 45 min) bypass city traffic completely. Direct departures from TBS to Gudauri (2 hr 15 min), Stepantsminda/Kazbegi (3 hr), or Borjomi (2 hr 15 min) are also available 24/7 with chilled bottled water, onboard Wi-Fi, and child seats pre-installed on request.",
          },
          {
            heading: "Return departures to TBS & multi-car diplomatic arrivals",
            body: "For departures to TBS, your chauffeur arrives 10 minutes early at your hotel lobby or private residence and monitors Kakheti Highway and Baratashvili Bridge traffic before pickup. Embassies, corporate travel desks, and family groups of 8 to 14 passengers can reserve both our 2026 and 2025 black V-Class units together or pair a Maybach S-Class with a V-Class luggage van for seamless diplomatic protocol.",
          },
        ],
        itineraryHeading: "TBS Arrival & Transfer Timeline",
        itinerary: [
          { stop: "Pre-flight dispatch confirmation", timing: "12–24 hours prior", detail: "Receive written fare confirmation, chauffeur contact, and Mercedes-Benz plate number via WhatsApp or email." },
          { stop: "Live flight monitoring & terminal staging", timing: "T-15 min to landing", detail: "Chauffeur tracks actual arrival time at TBS and waits inside the arrivals hall with a clean name board." },
          { stop: "Complimentary immigration & baggage window", timing: "Up to 60 min", detail: "No extra charge for passport queues or baggage delays; chauffeur assists with luggage loading." },
          { stop: "Direct highway ride to Tbilisi or region", timing: "25–35 min (city)", detail: "Quiet climate-controlled Mercedes-Benz cabin with bottled water, USB-C charging, and Wi-Fi." },
        ],
        faqHeading: "Tbilisi Airport (TBS) Transfer FAQs",
        faqs: [
          {
            q: "Where exactly does my chauffeur meet me at Tbilisi International Airport (TBS)?",
            a: "Your chauffeur waits inside the single main TBS arrivals hall immediately past customs exit, holding a clean printed sign with your name or company title, and messages you on WhatsApp upon landing.",
          },
          {
            q: "Is there an extra charge if my flight lands at 03:00 AM or is delayed by two hours?",
            a: "No. We operate 24/7 at identical fixed tariffs with zero night surcharge, and we track your flight number live so the 60-minute complimentary wait begins only after actual touchdown.",
          },
          {
            q: "How much luggage fits in the V-Class vs. S-Class from TBS?",
            a: "The Mercedes-Benz S-Class and Maybach S-Class comfortably hold up to 3 passengers with 3 standard suitcases. Our long-wheelbase V-Class units hold up to 7 passengers and 7 large suitcases—or 5–6 passengers with ski bags.",
          },
          {
            q: "Can we pay the driver in USD, EUR, or by corporate invoice?",
            a: "Yes. Tariffs are quoted in GEL, and you may pay cash in GEL, USD, or EUR upon arrival, by card on request, or via monthly corporate invoice for registered accounts.",
          },
        ],
        ctaLabel: "Reserve TBS Airport Transfer",
      },
      ru: {
        metaTitle: "Трансфер аэропорт Тбилиси (TBS) Mercedes | PrimeCarGeo",
        metaDescription:
          "Фиксированный трансфер на чёрных Mercedes-Benz из аэропорта Тбилиси (TBS) в любой отель. Отслеживание рейса, 60 минут ожидания и встреча.",
        imageAlt: "Вечерняя панорама Старого Тбилиси и реки Кура по маршруту трансфера из аэропорта TBS",
        eyebrow: "Международный аэропорт Тбилиси · TBS",
        title: "Фиксированный трансфер из аэропорта Тбилиси (TBS) на Mercedes-Benz.",
        lede: "Персональная подача от терминала аэропорта Тбилиси имени Шота Руставели (TBS) до любого адреса в городе или регионе — фиксированная цена за весь автомобиль без ночных и пробочных доплат.",
        facts: [
          { label: "Расстояние и время", value: "17–22 км · 25–35 мин до центра Тбилиси" },
          { label: "Бесплатное ожидание", value: "60 минут после фактической посадки" },
          { label: "Фиксированный тариф", value: "350 ₾ V-Class · 500 ₾ S-Class · 750 ₾ Maybach" },
        ],
        sections: [
          {
            heading: "Встреча в зале прилёта TBS и отслеживание рейса в реальном времени",
            body: "Большинство международных рейсов из Европы, стран Залива и СНГ прибывают в Тбилиси (TBS) ночью или ранним утром с 01:00 до 05:30. Чтобы вам не приходилось искать машину на привокзальной площади, водитель PrimeCarGeo отслеживает ваш рейс онлайн и заходит в зал прилёта за 15 минут до посадки. Контакты водителя и номер автомобиля вы получаете в WhatsApp ещё до вылета, а 60 минут бесплатного ожидания отсчитываются только с момента фактического приземления самолёта.",
          },
          {
            heading: "Единый прозрачный тариф для любого района Тбилиси",
            body: "Старый город, Сололаки, проспект Руставели, Вера, Ваке, Сабуртало, Чугурети и все пятизвёздочные отели (Biltmore, Stamba, Rooms, Radisson, Paragraph Freedom Square) обслуживаются по единой фиксированной стоимости за автомобиль целиком: 350 ₾ за Mercedes-Benz V-Class 2025/2026 (до 7 гостей и 7 чемоданов), 500 ₾ за S-Class (до 3 гостей) и 750 ₾ за Maybach S-Class или электрический Maybach EQS 680 SUV.",
          },
          {
            heading: "Прямой выезд из терминала TBS в Кахетию, Гудаури и Казбеги",
            body: "Вы можете отправиться на отдых сразу из аэропорта без заезда в город. Поскольку аэропорт TBS расположен со стороны Кахетинского шоссе, дорога в Сигнахи (1,5 часа) или Телави (1 час 45 минут) сразу выходит на загородную трассу. Прямые трансферы в Гудаури (2 ч 15 мин), Казбеги (3 ч) и Боржоми (2 ч 15 мин) также доступны круглосуточно с водой, Wi-Fi и детскими креслами по запросу.",
          },
          {
            heading: "Обратные трансферы в аэропорт и подача нескольких авто",
            body: "На обратный вылет водитель подаёт автомобиль к подъезду или лобби за 10 минут до назначенного времени, заранее проверяя ситуацию на Кахетинском шоссе. Для делегаций и семей до 14 человек возможна одновременная подача двух чёрных V-Class либо кортежа из Maybach S-Class и минивэна сопровождения.",
          },
        ],
        itineraryHeading: "Как проходит встреча в аэропорту TBS",
        itinerary: [
          { stop: "Подтверждение за 12–24 часа", timing: "До вылета", detail: "Письменная фиксация тарифа, имя водителя и государственный номер Mercedes-Benz в WhatsApp." },
          { stop: "Мониторинг посадки и подача", timing: "За 15 мин до прилёта", detail: "Водитель отслеживает рейс и занимает место в зале прилёта с именной табличкой." },
          { stop: "Паспортный контроль и багаж", timing: "60 минут бесплатно", detail: "Спокойное прохождение контроля без доплат за задержку рейса и помощь с чемоданами." },
          { stop: "Поездка в отель или регион", timing: "25–35 мин по городу", detail: "Тихий салон Mercedes-Benz с климат-контролем, водой, Wi-Fi и зарядками USB-C." },
        ],
        faqHeading: "Частые вопросы о трансфере из аэропорта Тбилиси (TBS)",
        faqs: [
          {
            q: "Где именно водитель встречает пассажиров в аэропорту TBS?",
            a: "В главном зале прилёта сразу после выхода из таможенной зоны с табличкой с вашим именем или названием компании. При посадке водитель также отправляет сообщение в WhatsApp.",
          },
          {
            q: "Есть ли доплата за ночной прилёт в 3 часа ночи или задержку самолёта?",
            a: "Нет. Тарифы фиксированы круглосуточно без ночных коэффициентов, а бесплатные 60 минут ожидания начинаются после фактической посадки рейса.",
          },
          {
            q: "Сколько багажа помещается в V-Class и S-Class?",
            a: "В S-Class и Maybach S-Class помещается до 3 пассажиров и 3 стандартных чемодана. В удлинённый V-Class — до 7 пассажиров и 7 крупных чемоданов либо 5–6 гостей со сноубордами и лыжами.",
          },
          {
            q: "Можно ли оплатить поездку наличными в долларах/евро или по счёту?",
            a: "Да, тарифы указаны в GEL, но принимается оплата наличными в GEL, USD или EUR, картой по предварительному запросу, а также безналичный расчёт для корпоративных клиентов.",
          },
        ],
        ctaLabel: "Заказать трансфер TBS",
      },
      ka: {
        metaTitle: "თბილისის აეროპორტის TBS ტრანსფერი მძღოლით | PrimeCarGeo",
        metaDescription:
          "ფიქსირებული ტარიფის შავი Mercedes-Benz ტრანსფერი თბილისის აეროპორტიდან (TBS) ნებისმიერ სასტუმროში. რეისის კონტროლი, 60 წუთი უფასო ლოდინი 24/7.",
        imageAlt: "ძველი თბილისის საღამოს ხედი და მტკვრის სანაპირო TBS აეროპორტის ტრანსფერის მარშრუტზე",
        eyebrow: "თბილისის საერთაშორისო აეროპორტი · TBS",
        title: "ფიქსირებული ტარიფის თბილისის აეროპორტის (TBS) ტრანსფერი Mercedes-Benz-ით.",
        lede: "კარიდან კარამდე კერძო ტრანსფერი შოთა რუსთაველის სახელობის თბილისის აეროპორტიდან (TBS) ქალაქის ნებისმიერ უბანში ან რეგიონში — ფასი მთელ ავტომობილზე, ღამის დანამატების გარეშე.",
        facts: [
          { label: "მანძილი და დრო", value: "17–22 კმ · 25–35 წთ ცენტრამდე" },
          { label: "უფასო ლოდინი", value: "60 წუთი რეალური დაშვების შემდეგ" },
          { label: "ფიქსირებული ფასი", value: "350 ₾ V-Class · 500 ₾ S-Class · 750 ₾ Maybach" },
        ],
        sections: [
          {
            heading: "TBS აეროპორტში დახვედრა და რეისის რეალურ დროში მონიტორინგი",
            body: "საერთაშორისო რეისების დიდი ნაწილი თბილისის აეროპორტში ღამის 01:00-დან 05:30 საათამდე ეშვება. PrimeCarGeo-ს მძღოლი ლაივ რეჟიმში აკონტროლებს თქვენს რეისს და ჩამოსვლის დარბაზში თვითმფრინავის დაშვებამდე 15 წუთით ადრე გხვდებათ სახელობითი აბრით. გაფრენამდე WhatsApp-ით იღებთ მძღოლის სახელს, ნომერსა და ავტომობილის ნომერს, ხოლო 60 წუთი უფასო ლოდინი იწყება მხოლოდ რეალური დაშვების მომენტიდან.",
          },
          {
            heading: "ერთიანი ტარიფი თბილისის ყველა უბანში",
            body: "ძველი თბილისი, სოლოლაკი, რუსთაველის გამზირი, ვერა, ვაკე, საბურთალო, ჩუღურეთი და ყველა 5-ვარსკვლავიანი სასტუმრო (Paragraph Freedom Square, Biltmore, Stamba, Rooms) სარგებლობს ერთიანი ფიქსირებული ტარიფით: 350 ₾ Mercedes-Benz V-Class (7 მგზავრამდე და 7 ჩემოდანი), 500 ₾ S-Class (3 მგზავრამდე) და 750 ₾ Maybach S-Class ან ელექტრო Maybach EQS 680 SUV.",
          },
          {
            heading: "პირდაპირი ტრანსფერი აეროპორტიდან რეგიონებში",
            body: "ჩამოფრენისთანავე შეგიძლიათ გაემგზავროთ პირდაპირ კახეთში, გუდაურში, ყაზბეგში ან ბორჯომში თბილისის ცენტრში შესვლის გარეშე. კახეთის გზატკეცილის სიახლოვის გამო სიღნაღამდე (1.5 სთ) და თელავამდე (1 სთ 45 წთ) მგზავრობა სწრაფია, ხოლო მთის მიმართულებებზე ავტომობილები აღჭურვილია წყლით, Wi-Fi-ით და სურვილისამებრ საბავშვო სავარძლებით.",
          },
          {
            heading: "გამგზავრება TBS აეროპორტში და ორ-მანქანიანი კორტეჟები",
            body: "აეროპორტში გაცილებისას მძღოლი სასტუმროში 10 წუთით ადრე მოდის. საელჩოებს, კორპორაციულ გუნდებსა და 8–14 კაციან ოჯახებს შეუძლიათ ერთდროულად დაჯავშნონ 2026 და 2025 წლის შავი V-Class-ები ან Maybach S-Class და ბარგის V-Class ერთად.",
          },
        ],
        itineraryHeading: "TBS აეროპორტში დახვედრის ეტაპები",
        itinerary: [
          { stop: "წინასწარი დადასტურება", timing: "12–24 სთ ადრე", detail: "წერილობითი ფასი, მძღოლის კონტაქტი და Mercedes-Benz-ის ნომერი WhatsApp-ზე." },
          { stop: "რეისის კონტროლი და დახვედრა", timing: "დაშვებამდე 15 წთ", detail: "მძღოლი ამოწმებს რეალურ ჩამოფრენას და გელოდებათ ჩამოსვლის დარბაზში აბრით." },
          { stop: "საბაჟო და ბარგის მოლოდინი", timing: "60 წუთი უფასოდ", detail: "დამატებითი გადასახადის გარეშე ლოდინი და ბარგის ჩალაგებაში დახმარება." },
          { stop: "კომფორტული მგზავრობა", timing: "25–35 წთ ქალაქში", detail: "ჩუმი სალონი, კლიმატკონტროლი, სასმელი წყალი, Wi-Fi და USB-C დამტენები." },
        ],
        faqHeading: "ხშირი კითხვები TBS აეროპორტის ტრანსფერზე",
        faqs: [
          {
            q: "ზუსტად სად მხვდება მძღოლი თბილისის აეროპორტში (TBS)?",
            a: "ჩამოსვლის მთავარ დარბაზში, საბაჟო გასასვლელთან, თქვენი სახელის აბრით. დაშვებისთანავე მძღოლი გიკავშირდებათ WhatsApp-ით.",
          },
          {
            q: "არის თუ არა ღამის დანამატი ან საფასური რეისის დაგვიანებაზე?",
            a: "არა. სერვისი მუშაობს 24/7 ერთიანი ტარიფით, ხოლო 60-წუთიანი უფასო ლოდინი ითვლება ფაქტობრივი დაშვების შემდეგ.",
          },
          {
            q: "რამდენი ბარგი ეტევა V-Class-ში და S-Class-ში?",
            a: "S-Class და Maybach S-Class იტევს 3 მგზავრს და 3 სტანდარტულ ჩემოდანს, ხოლო გრძელი V-Class — 7 მგზავრს და 7 დიდ ჩემოდანს.",
          },
          {
            q: "შესაძლებელია თუ არა ანგარიშსწორება USD/EUR-ში ან ინვოისით?",
            a: "დიახ. ტარიფები მითითებულია ლარში, შესაძლებელია ნაღდი გადახდა GEL, USD ან EUR-ში, ბარათით შეთანხმებით და კორპორაციული ინვოისით.",
          },
        ],
        ctaLabel: "TBS ტრანსფერის დაჯავშნა",
      },
    },
  },
  {
    slug: "kazbegi-gudauri-chauffeur",
    image: "/images/dest-kazbegi.jpg",
    lastModified: "2026-12-01T00:00:00Z",
    content: {
      en: {
        metaTitle: "Tbilisi to Kazbegi & Gudauri Chauffeur | PrimeCarGeo",
        metaDescription:
          "Private Mercedes-Benz chauffeur from Tbilisi to Kazbegi and Gudauri ski resort. Winter-ready V-Class & S-Class, Ananuri stops, fixed GEL rates.",
        imageAlt: "Greater Caucasus mountain road toward Stepantsminda and Mount Kazbek along the Georgian Military Highway",
        eyebrow: "Georgian Military Highway · Greater Caucasus",
        title: "Tbilisi to Kazbegi & Gudauri — private Mercedes-Benz mountain chauffeur.",
        lede: "Travel north along the Georgian Military Highway past Zhinvali Reservoir, Ananuri Fortress, and Gudauri (2,200 m) to Stepantsminda in a winter-prepared, all-black Mercedes-Benz cabin.",
        facts: [
          { label: "Distance & drive time", value: "120 km Gudauri (2 h) · 155 km Kazbegi (3 h)" },
          { label: "Full-day tariff (up to 9 h)", value: "1,350 ₾ V-Class · 1,500 ₾ S-Class · 2,500 ₾ Maybach" },
          { label: "Overtime beyond 9 h", value: "+135 ₾/h V-Class · +150 ₾/h S-Class · +250 ₾/h Maybach" },
        ],
        sections: [
          {
            heading: "Transparent full-day math, stops & overtime for Kazbegi",
            body: "A same-day Tbilisi–Kazbegi–Tbilisi excursion follows our published Full Day charter rate (up to 9 hours from pickup to drop-off): 1,350 ₾ in Mercedes-Benz V-Class, 1,500 ₾ in S-Class, or 2,500 ₾ in Maybach. Because round-trip mountain driving totals roughly 6 hours, a standard 9-hour charter leaves 3 comfortable hours for photo stops at Zhinvali, Ananuri Fortress, the Gudauri Panorama Monument, and lunch overlooking Mount Kazbek. When guests add a relaxed lunch and the Gergeti Trinity Church ascent (often 10–11 hours total), each hour past hour 9 is billed cleanly at +135 ₾/h (V-Class), +150 ₾/h (S-Class), or +250 ₾/h (Maybach).",
          },
          {
            heading: "Gudauri ski transfers, winter tires & Cross Pass safety",
            body: "Between November and April, Cross Pass (Jvari Pass at 2,379 m) requires experienced mountain drivers and properly equipped vehicles. Our fleet runs seasonal winter tires and carries snow chains in reserve, while dispatch checks Georgian Roads Department bulletins before every morning departure. For ski groups heading to Gudauri (120 km, 2–2.5 h), our 2026 and 2025 V-Class vans seat up to 7 guests with ski bags, helmets, and winter luggage without roof-box hassle.",
          },
          {
            heading: "Direct TBS Airport to Gudauri & Kazbegi transfers",
            body: "Arriving on an early morning flight into TBS and heading straight to Gudauri ski slopes or Rooms Hotel Kazbegi? Your chauffeur meets you inside TBS arrivals, loads luggage and ski gear, and takes the Tbilisi bypass directly onto the Georgian Military Highway—saving up to 45 minutes compared to crossing central Tbilisi.",
          },
          {
            heading: "One-way drop-offs & multi-day mountain charters",
            body: "If you are staying overnight at Rooms Hotel Kazbegi, Quadrum Gudauri, or Marco Polo, ask for a one-way resort transfer or a 2-day dedicated chauffeur package. We confirm total pricing—including chauffeur overnight if retained—in writing prior to pickup.",
          },
        ],
        itineraryHeading: "Recommended Georgian Military Highway Stops",
        itinerary: [
          { stop: "Zhinvali Reservoir Overlook", timing: "45 min from Tbilisi · 15 min stop", detail: "Turquoise alpine reservoir framed by forested slopes—quick photo stop right off the highway." },
          { stop: "Ananuri Fortress Complex", timing: "1 hr 15 min from Tbilisi · 30 min stop", detail: "17th-century lakeside castle and church towers overlooking the Aragvi River." },
          { stop: "Pasanauri & Gudauri Ski Resort", timing: "2 hr from Tbilisi · lunch or drop-off", detail: "Birthplace of khinkali mountain dumplings, followed by the Russia–Georgia Friendship Monument at 2,380 m." },
          { stop: "Stepantsminda & Gergeti Viewpoint", timing: "3 hr from Tbilisi · 1.5–2 hr", detail: "Arrive beneath Mount Kazbek (5,047 m); optional local 4x4 shuttle coordination up to Gergeti Trinity Church." },
        ],
        faqHeading: "Kazbegi & Gudauri Transfer FAQs",
        faqs: [
          {
            q: "Can a Mercedes-Benz S-Class or V-Class reach Stepantsminda in winter?",
            a: "Yes, on all days the Georgian Military Highway is open to passenger vehicles. Our vehicles run winter tires and our dispatch checks Cross Pass snow advisories before departure. Note that the final steep gravel/snow track up to Gergeti Trinity Church is served by local 4x4 taxis from Stepantsminda center when winter conditions require.",
          },
          {
            q: "How does a one-way transfer to Gudauri compare to a full-day Kazbegi tour?",
            a: "A one-way drop-off to Gudauri or Stepantsminda is quoted fixed per vehicle (confirmed in writing), whereas a same-day return sightseeing excursion uses the 9-hour Full Day tariff plus exact extra hours if you exceed 9 hours.",
          },
          {
            q: "How many passengers and ski bags fit in the Mercedes V-Class?",
            a: "Up to 7 guests with 7 suitcases for standard transfers, or 5–6 skiers comfortably with ski/snowboard bags inside the long-wheelbase cabin.",
          },
          {
            q: "Can we stop at Mtskheta or Jvari Monastery on the return drive?",
            a: "Yes. Because Mtskheta sits directly where the Georgian Military Highway meets the Tbilisi approach, adding a 30–45 minute Jvari Monastery sunset stop fits naturally into your return.",
          },
        ],
        ctaLabel: "Request Kazbegi / Gudauri Transfer",
      },
      ru: {
        metaTitle: "Трансфер Тбилиси — Казбеги и Гудаури | PrimeCarGeo",
        metaDescription:
          "Частный водитель на Mercedes-Benz из Тбилиси в Казбеги и Гудаури. Зимние V-Class и S-Class, остановки у Ананури, фиксированные тарифы в GEL.",
        imageAlt: "Горная панорама Военно-Грузинской дороги по пути из Тбилиси в Гудаури и Казбеги",
        eyebrow: "Военно-Грузинская дорога · Большой Кавказ",
        title: "Тбилиси — Казбеги и Гудаури на Mercedes-Benz с водителем.",
        lede: "Комфортное путешествие по Военно-Грузинской дороге мимо Жинвальского водохранилища, крепости Ананури и курорта Гудаури (2 200 м) до Степанцминды в чёрных Mercedes-Benz, подготовленных к горам.",
        facts: [
          { label: "Дистанция и время", value: "120 км Гудаури (2 ч) · 155 км Казбеги (3 ч)" },
          { label: "Полный день (до 9 ч)", value: "1 350 ₾ V-Class · 1 500 ₾ S-Class · 2 500 ₾ Maybach" },
          { label: "Сверх 9 часов", value: "+135 ₾/ч V-Class · +150 ₾/ч S-Class · +250 ₾/ч Maybach" },
        ],
        sections: [
          {
            heading: "Честный расчёт однодневной поездки и времени остановок",
            body: "Однодневный выезд Тбилиси — Казбеги — Тбилиси тарифицируется как «Полный день» (до 9 часов от подачи до возврата): 1 350 ₾ V-Class, 1 500 ₾ S-Class и 2 500 ₾ Maybach. Сама дорога туда и обратно занимает около 6 часов, поэтому в стандартные 9 часов легко помещаются 3 часа на остановки у Жинвали, крепости Ананури, смотровой площадки Гудаури и обед у подножия Казбека. При желании добавить неспешный ужин и подъём к Троицкой церкви Гергети (обычно 10–11 часов) каждый час сверх 9-го считается строго по ставке +135 ₾/ч (V-Class), +150 ₾/ч (S-Class) или +250 ₾/ч (Maybach).",
          },
          {
            heading: "Горнолыжные трансферы в Гудаури и безопасность на Крестовом перевале",
            body: "С ноября по апрель проезд через Крестовый перевал (2 379 м) требует зимней резины и опытного водителя. Все автомобили PrimeCarGeo переобуваются в зимние шины и оснащаются цепями противоскольжения, а диспетчерская перед каждым рейсом проверяет сводки дорожного департамента. В V-Class 2025 и 2026 годов с комфортом размещаются до 7 гостей с багажом или 5–6 лыжников со снаряжением.",
          },
          {
            heading: "Прямой трансфер из аэропорта Тбилиси (TBS) в Гудаури и Казбеги",
            body: "Если ваш рейс прилетает утром в TBS и вы сразу направляетесь на склон в Гудаури или в отель Rooms Kazbegi, водитель встретит вас в зале прилёта, поможет с лыжными чехлами и поедет по объездной дороге на Военно-Грузинскую трассу, минуя пробки центра.",
          },
          {
            heading: "Поездка в одну сторону или сопровождение на 2 дня",
            body: "Если вы остаётесь в горах на несколько ночей, выгоднее заказать фиксированный трансфер в одну сторону либо 2-дневное сопровождение с письменным подтверждением стоимости проживания водителя и полного маршрута.",
          },
        ],
        itineraryHeading: "Остановки по Военно-Грузинской дороге",
        itinerary: [
          { stop: "Жинвальское водохранилище", timing: "45 мин от Тбилиси · 15 мин", detail: "Смотровая площадка над бирюзовым горным озером среди лесных склонов." },
          { stop: "Крепость Ананури", timing: "1 ч 15 мин от Тбилиси · 30 мин", detail: "Средневековый замок XVI–XVII веков и храмы на берегу реки Арагви." },
          { stop: "Пасанаури и Гудаури", timing: "2 ч от Тбилиси · обед / высадка", detail: "Родина хинкали и панорамная Арка Дружбы народов на высоте 2 380 м." },
          { stop: "Степанцминда и вид на Казбек", timing: "3 ч от Тбилиси · 1,5–2 ч", detail: "Вид на гору Казбек (5 047 м) и при желании подъём к Гергети на местном 4x4." },
        ],
        faqHeading: "Частые вопросы о маршруте в Казбеги и Гудаури",
        faqs: [
          {
            q: "Проезжают ли Mercedes S-Class и V-Class в Степанцминду зимой?",
            a: "Да, в любые дни, когда Крестовый перевал открыт для легкового транспорта. Машины на зимней резине, а состояние трассы проверяется перед выездом. Подъём от центра Степанцминды к храму Гергети зимой при необходимости организуется на местном внедорожнике.",
          },
          {
            q: "Что выгоднее при ночёвке в горах — трансфер в одну сторону или полный день?",
            a: "Если вы остаётесь в Гудаури или Казбеги на ночь, оптимально оформить фиксированный трансфер в одну сторону и отдельный обратный выезд в нужный день.",
          },
          {
            q: "Поместятся ли лыжи и сноуборды в Mercedes-Benz V-Class?",
            a: "Да. Длиннобазный V-Class вмещает до 7 пассажиров с обычными чемоданами или компанию из 5–6 человек с горнолыжным снаряжением в салоне.",
          },
          {
            q: "Можно ли заехать в Мцхету и Джвари на обратном пути?",
            a: "Да, Мцхета расположена прямо на въезде в Тбилиси с Военно-Грузинской дороги, поэтому вечерняя остановка у монастыря Джвари на 30–40 минут органично вписывается в маршрут.",
          },
        ],
        ctaLabel: "Запросить маршрут в Казбеги / Гудаури",
      },
      ka: {
        metaTitle: "თბილისი — ყაზბეგი და გუდაური ტრანსფერი | PrimeCarGeo",
        metaDescription:
          "პერსონალური Mercedes-Benz მძღოლი თბილისიდან ყაზბეგსა და გუდაურში. ზამთრისთვის მზა V-Class და S-Class, გაჩერებები ანანურში, ფიქსირებული GEL.",
        imageAlt: "კავკასიონის მთების გზა გუდაურის უღელტეხილსა და სტეფანწმინდისკენ",
        eyebrow: "საქართველოს სამხედრო გზა · დიდი კავკასიონი",
        title: "თბილისი — ყაზბეგი და გუდაური კერძო Mercedes-Benz მძღოლით.",
        lede: "იმგზავრეთ ჟინვალის წყალსაცავის, ანანურის ციხისა და გუდაურის უღელტეხილის (2 200 მ) გავლით სტეფანწმინდამდე სრული კომფორტითა და ზამთრის პირობებისთვის მზა შავი Mercedes-Benz-ით.",
        facts: [
          { label: "მანძილი და დრო", value: "120 კმ გუდაური (2 სთ) · 155 კმ ყაზბეგი (3 სთ)" },
          { label: "სრული დღე (9 სთ-მდე)", value: "1,350 ₾ V-Class · 1,500 ₾ S-Class · 2,500 ₾ Maybach" },
          { label: "9 საათის შემდეგ", value: "+135 ₾/სთ V-Class · +150 ₾/სთ S-Class · +250 ₾/სთ Maybach" },
        ],
        sections: [
          {
            heading: "დღიური ტარიფის გამჭვირვალე პირობები და გაჩერებები",
            body: "ერთდღიანი ტური თბილისი–ყაზბეგი–თბილისი ითვლება «სრული დღის» (9 საათამდე) ტარიფით: 1,350 ₾ V-Class, 1,500 ₾ S-Class და 2,500 ₾ Maybach. ორივე გზა დაახლოებით 6 საათს მოითხოვს, რაც 3 საათს გიტოვებთ ჟინვალში, ანანურში, გუდაურის პანორამაზე და სადილზე გასაჩერებლად. გერგეთის სამებასთან ასვლისა და მშვიდი სადილისას (10–11 საათი ჯამში) მე-9 საათის შემდეგ ყოველი საათი ანგარიშდება დამატებითი საათის ფასით (+135 ₾/სთ V-Class, +150 ₾/სთ S-Class, +250 ₾/სთ Maybach).",
          },
          {
            heading: "გუდაურის ზამთრის ტრანსფერები და უსაფრთხოება უღელტეხილზე",
            body: "ნოემბრიდან აპრილამდე ჯვრის უღელტეხილზე (2,379 მ) მგზავრობა მოითხოვს ზამთრის საბურავებსა და მთის გზების მცოდნე მძღოლს. ჩვენი ავტოპარკი აღჭურვილია სეზონური საბურავებით და ჯაჭვებით, ხოლო დისპეტჩერი ყოველ დილით ამოწმებს გზის მდგომარეობას. V-Class 2025 და 2026 იტევს 7 მგზავრს ბარგით ან 5–6 მოთხილამურეს ეკიპირებით.",
          },
          {
            heading: "პირდაპირი ტრანსფერი TBS აეროპორტიდან გუდაურსა და ყაზბეგში",
            body: "დილით ჩამოფრენისთანავე შეგიძლიათ გაემგზავროთ გუდაურის კურორტზე ან სასტუმრო Rooms Kazbegi-ში — მძღოლი TBS-ში დაგხვდებათ და შემოვლითი გზით გაგიყვანთ კავკასიონისკენ ქალაქის საცობების გარეშე.",
          },
          {
            heading: "ერთმხრივი ტრანსფერი და ორდღიანი მომსახურება",
            body: "თუ ყაზბეგში ან გუდაურში ღამისთევას გეგმავთ, შეგიძლიათ დაჯავშნოთ ფიქსირებული ერთმხრივი ტრანსფერი ან ორდღიანი პაკეტი მძღოლის წინასწარ შეთანხმებული პირობებით.",
          },
        ],
        itineraryHeading: "საუკეთესო გაჩერებები სამხედრო გზაზე",
        itinerary: [
          { stop: "ჟინვალის წყალსაცავი", timing: "45 წთ თბილისიდან · 15 წთ", detail: "ფირუზისფერი ტბის პანორამა ტყიანი მთების ფონზე." },
          { stop: "ანანურის ციხესიმაგრე", timing: "1 სთ 15 წთ · 30 წთ გაჩერება", detail: "XVI–XVII საუკუნეების ისტორიული კომპლექსი არაგვის ნაპირზე." },
          { stop: "ფასანაური და გუდაური", timing: "2 სთ თბილისიდან · სადილი", detail: "ხინკლის სამშობლო და მეგობრობის თაღის პანორამა 2,380 მეტრზე." },
          { stop: "სტეფანწმინდა და მყინვარწვერი", timing: "3 სთ თბილისიდან · 1.5–2 სთ", detail: "ხედი მყინვარწვერზე (5,047 მ) და სურვილისამებრ 4x4 ასვლა გერგეთის სამებაზე." },
        ],
        faqHeading: "ხშირი კითხვები ყაზბეგისა და გუდაურის ტრანსფერზე",
        faqs: [
          {
            q: "ზამთარში ადის თუ არა Mercedes V-Class ან S-Class სტეფანწმინდაში?",
            a: "დიახ, ყველა დღეს, როცა ჯვრის უღელტეხილი ღიაა მსუბუქი ავტომობილებისთვის. გერგეთის სამებაზე ასვლა თოვლში შესაძლებელია სტეფანწმინდის ცენტრიდან ადგილობრივი 4x4 ავტომობილით.",
          },
          {
            q: "რა ჯდება ერთმხრივი ტრანსფერი გუდაურამდე?",
            a: "ერთმხრივი ტრანსფერის ფასი ფიქსირებულია ავტომობილის კლასის მიხედვით და წერილობით დასტურდება მოთხოვნისთანავე.",
          },
          {
            q: "რამდენი თხილამური ეტევა V-Class-ში?",
            a: "5–6 მგზავრი სათხილამურო აღჭურვილობით კომფორტულად თავსდება გრძელ სალონში, ან 7 მგზავრი სტანდარტული ჩემოდნებით.",
          },
          {
            q: "შეგვიძლია თუ არა მცხეთასა და ჯვარზე შევლა დაბრუნებისას?",
            a: "დიახ, მცხეთა ზუსტად თბილისის შემოსასვლელთან მდებარეობს და 30–40 წუთიანი გაჩერება მარტივად ემატება გზას.",
          },
        ],
        ctaLabel: "ყაზბეგი / გუდაურის მოთხოვნა",
      },
    },
  },
  {
    slug: "kakheti-wine-tour-chauffeur",
    image: "/images/dest-kakheti.jpg",
    lastModified: "2026-12-01T00:00:00Z",
    content: {
      en: {
        metaTitle: "Kakheti Wine Tour Mercedes Chauffeur | PrimeCarGeo",
        metaDescription:
          "Private Mercedes-Benz chauffeur for Kakheti wine country day tours. Visit Sighnaghi, Tsinandali, Telavi, and qvevri cellars with fixed GEL rates.",
        imageAlt: "Alazani Valley vineyards in Kakheti wine region viewed along a private Mercedes-Benz wine tour route",
        eyebrow: "Kakheti · Georgian Wine Country",
        title: "Private Kakheti wine tour chauffeur — nobody in your party drives.",
        lede: "Enjoy unhurried tastings across Sighnaghi, Tsinandali, Telavi, and Kvareli while your dedicated Mercedes-Benz chauffeur manages cellar timing, scenic Gombori Pass roads, and your safe return to Tbilisi.",
        facts: [
          { label: "Distance & drive time", value: "100–145 km · 1.5–2.5 h from Tbilisi" },
          { label: "Full-day charter (up to 9 h)", value: "1,350 ₾ V-Class · 1,500 ₾ S-Class · 2,500 ₾ Maybach" },
          { label: "Key wine hubs", value: "Sighnaghi · Tsinandali · Telavi · Kvareli" },
        ],
        sections: [
          {
            heading: "One simple wine-day rule: zero designated driver compromises",
            body: "Georgian hospitality around qvevri amphora tastings and long supra lunches means someone in a self-drive rental always misses out. With a dedicated PrimeCarGeo chauffeur waiting quietly outside each winery courtyard, every guest in your group enjoys the full pairing—from amber Rkatsiteli skin-contact wines to aged Saperavi and chacha—while your climate-controlled Mercedes-Benz handles the mountain bends back to Tbilisi.",
          },
          {
            heading: "Gombori Pass vs. Sighnaghi Ridge — smart loop routing",
            body: "The classic Kakheti day forms a natural scenic loop rather than an out-and-back backtrack. Your chauffeur can ascend the forested Gombori Pass (1,620 m) in the morning toward Telavi and Tsinandali Estate, lunch at a cellar overlooking the Alazani Valley and the snow-capped Greater Caucasus wall, and return via Sighnaghi's hilltop fortified town and the smooth Kakheti highway—minimizing driving fatigue.",
          },
          {
            heading: "Tailored for heritage chateaus, boutique qvevri cellars & weddings",
            body: "Whether you have pre-booked tastings at Tsinandali Estate (Radisson Collection), Chateau Mere, Vazisubani Estate, Shumi, Twins Wine Cellar, or Khareba Tunnel in Kvareli—or want our dispatch to connect you with a small family marani—your chauffeur coordinates directly with winery hosts on arrival timing. Our Maybach S-Class and twin V-Class units are also popular for private vineyard celebrations and executive offsites.",
          },
          {
            heading: "Fixed full-day pricing & wine case luggage capacity",
            body: "Up to 9 hours of dedicated chauffeur disposal is fixed at 1,350 ₾ (V-Class), 1,500 ₾ (S-Class), and 2,500 ₾ (Maybach), with +135 ₾/+150 ₾/+250 ₾ per hour if dinner runs past 9 hours. Buying bottles or boxed wine cases along the way? Our V-Class and S-Class luggage compartments stay cool and secure for your cases throughout the afternoon.",
          },
        ],
        itineraryHeading: "Sample 9-Hour Kakheti Wine Loop",
        itinerary: [
          { stop: "Tbilisi Pickup & Gombori Pass", timing: "09:30 departure · 1 hr 45 min", detail: "Hotel pickup in Tbilisi and scenic forest climb over Gombori Pass into Telavi." },
          { stop: "Tsinandali Estate & Museum", timing: "11:30 · 1 hr 15 min", detail: "Walk the 19th-century Prince Chavchavadze gardens and taste historic cellar vintages." },
          { stop: "Alazani Valley Cellar & Lunch", timing: "13:00 · 2 hr", detail: "Traditional qvevri tasting and long vineyard lunch at Vazisubani, Shumi, or a boutique family winery." },
          { stop: "Sighnaghi 'City of Love' & Bodbe", timing: "15:30 · 1 hr 15 min", detail: "Stroll Sighnaghi's cobblestone walls and panoramic Caucasus overlook before the 1 hr 45 min highway return." },
        ],
        faqHeading: "Kakheti Wine Tour Chauffeur FAQs",
        faqs: [
          {
            q: "Does the chauffeur rate include winery tasting fees or lunch?",
            a: "No—our tariff covers the private Mercedes-Benz, professional chauffeur, fuel, and 9 hours of disposal. You choose and pay wineries directly so you have complete freedom over tastings and restaurants.",
          },
          {
            q: "Can we visit 3 wineries in one day from Tbilisi?",
            a: "Yes. Two to three stops plus lunch fits smoothly inside a 9-hour full-day charter when grouped along either the Telavi–Tsinandali–Sighnaghi loop or the Sighnaghi–Kvareli corridor.",
          },
          {
            q: "Is the Gombori Pass open year-round?",
            a: "Usually yes, though heavy winter snow occasionally slows the high pass; in winter your chauffeur automatically takes the smooth valley highway via Sagarejo and Bakurtsikhe at zero extra cost.",
          },
          {
            q: "Can you drop us at a Kakheti resort hotel and pick us up two days later?",
            a: "Absolutely. Guests staying at Lopota Lake Resort, Tsinandali Radisson Collection, or Vazisubani Estate frequently book point-to-point transfers in each direction.",
          },
        ],
        ctaLabel: "Plan Kakheti Wine Day",
      },
      ru: {
        metaTitle: "Винный тур в Кахетию на Mercedes-Benz | PrimeCarGeo",
        metaDescription:
          "Частный водитель на Mercedes-Benz для винных туров в Кахетию: Сигнахи, Цинандали, Телави и семейные погреба квеври по фиксированному тарифу.",
        imageAlt: "Виноградники Алазанской долины в Кахетии на фоне гор Кавказа",
        eyebrow: "Кахетия · Винный край Грузии",
        title: "Винный тур в Кахетию с личным водителем Mercedes-Benz.",
        lede: "Откройте для себя Сигнахи, Цинандали, Телави и Кварели без забот о дороге — пока гости дегустируют вина квеври, персональный водитель отвечает за тайминг и возвращение в Тбилиси.",
        facts: [
          { label: "Дистанция и время", value: "100–145 км · 1,5–2,5 ч из Тбилиси" },
          { label: "Полный день (до 9 ч)", value: "1 350 ₾ V-Class · 1 500 ₾ S-Class · 2 500 ₾ Maybach" },
          { label: "Главные точки", value: "Сигнахи · Цинандали · Телави · Кварели" },
        ],
        sections: [
          {
            heading: "Главное правило винного дня — никто не остаётся за рулём",
            body: "Кахетинские дегустации в квеври-марани и долгие обеды в Алазанской долине теряют смысл, если кто-то из компании вынужден ограничивать себя из-за вождения. С водителем PrimeCarGeo каждый гость свободно участвует в дегустации, а автомобиль класса люкс спокойно ожидает вас у входа каждой винодельни.",
          },
          {
            heading: "Умный кольцевой маршрут через Гомборский перевал и Сигнахи",
            body: "Чтобы не ехать дважды одной и той же дорогой, водитель строит живописное кольцо: утром подъём в Телави и усадьбу Цинандали через лесной Гомборский перевал (1 620 м), обед с панорамой на Большой Кавказ, а затем прогулка по крепостному городу Сигнахи и возвращение в Тбилиси по скоростной равнинной трассе.",
          },
          {
            heading: "Шато, семейные марани и корпоративные выезды",
            body: "Мы обслуживаем поездки в усадьбу Цинандали (Radisson Collection), Chateau Mere, Vazisubani Estate, Shumi, винный туннель Хареба и камерные семейные погреба. При необходимости два чёрных V-Class или Maybach S-Class подаются для свадебных гостей и деловых делегаций.",
          },
          {
            heading: "Прозрачный тариф и место для винных покупок",
            body: "Аренда на полный день (до 9 часов) фиксирована: 1 350 ₾ V-Class, 1 500 ₾ S-Class и 2 500 ₾ Maybach (продление +135/150/250 ₾ в час). В просторном багажнике достаточно места для коробок с вином, приобретённых на винодельнях.",
          },
        ],
        itineraryHeading: "Пример программы винного дня (9 часов)",
        itinerary: [
          { stop: "Выезд из Тбилиси и Гомборский перевал", timing: "09:30 · 1 ч 45 мин", detail: "Подача к отелю и дорога через горный лес в Телави." },
          { stop: "Усадьба Цинандали", timing: "11:30 · 1 ч 15 мин", detail: "Прогулка по парку князей Чавчавадзе и дегустация исторических вин." },
          { stop: "Алазанская долина и обед", timing: "13:00 · 2 часа", detail: "Дегустация квеври и грузинский обед на винодельне Вазисубани или Шуми." },
          { stop: "Сигнахи и монастырь Бодбе", timing: "15:30 · 1 ч 15 мин", detail: "Прогулка по крепостным стенам Сигнахи и обратная дорога в Тбилиси (1 ч 45 мин)." },
        ],
        faqHeading: "Вопросы о винном туре в Кахетию",
        faqs: [
          {
            q: "Включена ли стоимость дегустаций и обеда в цену машины?",
            a: "Нет, тариф включает автомобиль, работу водителя, топливо и 9 часов сопровождения. Вы сами выбираете винодельни и оплачиваете дегустации напрямую без туристических наценок.",
          },
          {
            q: "Сколько виноделен реально посетить за один день?",
            a: "Оптимально 2–3 винодельни и неспешный обед — такой темп идеально укладывается в 9 часов поездки.",
          },
          {
            q: "Как проходит маршрут зимой, если на Гомбори снег?",
            a: "Зимой при снегопаде водитель без доплат выбирает комфортную равнинную трассу через Сагареджо.",
          },
          {
            q: "Можно ли заказать только трансфер в отель Лопота или Цинандали?",
            a: "Да, мы выполняем фиксированные трансферы в одну сторону в Лопоту, Цинандали, Вазисубани и Сигнахи.",
          },
        ],
        ctaLabel: "Запланировать винный день",
      },
      ka: {
        metaTitle: "კახეთის ღვინის ტური Mercedes-Benz-ით | PrimeCarGeo",
        metaDescription:
          "კერძო Mercedes-Benz მძღოლი კახეთის ღვინის ტურებისთვის — სიღნაღი, წინანდალი, თელავი და ქვევრის მარნები ფიქსირებული დღიური ტარიფით 1,350 ₾-დან.",
        imageAlt: "ალაზნის ველის ვენახები კახეთში კავკასიონის მთების ხედით",
        eyebrow: "კახეთი · ღვინის მხარე",
        title: "კახეთის კერძო ღვინის ტური პერსონალური Mercedes-Benz მძღოლით.",
        lede: "ეწვიეთ სიღნაღს, წინანდალს, თელავსა და ყვარელს სრული სიმშვიდით — სანამ სტუმრები ქვევრის ღვინოს აგემოვნებენ, თქვენი მძღოლი ზრუნავს განრიგსა და თბილისში უსაფრთხო დაბრუნებაზე.",
        facts: [
          { label: "მანძილი და დრო", value: "100–145 კმ · 1.5–2.5 სთ თბილისიდან" },
          { label: "სრული დღე (9 სთ-მდე)", value: "1,350 ₾ V-Class · 1,500 ₾ S-Class · 2,500 ₾ Maybach" },
          { label: "მარშრუტის პუნქტები", value: "სიღნაღი · წინანდალი · თელავი · ყვარელი" },
        ],
        sections: [
          {
            heading: "ღვინის დღის მთავარი წესი: საჭესთან არავინ ზის",
            body: "კახური დეგუსტაცია და ალაზნის ველზე სადილი სრულფასოვანია მაშინ, როცა ჯგუფის არც ერთ წევრს არ უწევს მართვა. PrimeCarGeo-ს მძღოლი გელოდებათ თითოეული მარნის ეზოსთან და ზუსტად მიჰყვება თქვენს ტემპს.",
          },
          {
            heading: "გომბორის უღელტეხილი და სიღნაღის წრიული მარშრუტი",
            body: "ერთი და იმავე გზის ორჯერ გავლის ნაცვლად, დილით შეგიძლიათ გაემგზავროთ თელავსა და წინანდალში გომბორის ტყიანი უღელტეხილით (1,620 მ), ისადილოთ ალაზნის ველისა და კავკასიონის პანორამაზე და დაბრუნდეთ სიღნაღის ისტორიული გალავნისა და კახეთის გზატკეცილის გავლით — ეს ამცირებს მგზავრობის დაღლილობას და მაქსიმალურად იყენებს დღის შუქს.",
          },
          {
            heading: "პრესტიჟული შატოები და საოჯახო ქვევრის მარნები",
            body: "ვემსახურებით წინანდლის მამულს (Radisson Collection), შატო მერეს, ვაზისუბნის მამულს, შუმის, ხარებას გვირაბსა და ბუტიკურ საოჯახო მარნებს. მძღოლი წინასწარ უკავშირდება მარნის მასპინძლებს ჩასვლის დროზე შესათანხმებლად. საჭიროების შემთხვევაში შესაძლებელია Maybach S-Class-ის ან ორი შავი V-Class-ის დაჯავშნა ქორწილებისა და კორპორაციული გასვლებისთვის.",
          },
          {
            heading: "ფიქსირებული ტარიფი და ადგილი ღვინის ყუთებისთვის",
            body: "სრული 9-საათიანი დღე ღირს 1,350 ₾ (V-Class), 1,500 ₾ (S-Class) და 2,500 ₾ (Maybach). ფართო საბარგული უსაფრთხოდ იტევს მარნებში შეძენილ ღვინის ყუთებს.",
          },
        ],
        itineraryHeading: "სანიმუშო 9-საათიანი ღვინის მარშრუტი",
        itinerary: [
          { stop: "თბილისიდან გასვლა და გომბორი", timing: "09:30 · 1 სთ 45 წთ", detail: "სასტუმროდან გამგზავრება გომბორის ულამაზესი გზით თელავისკენ." },
          { stop: "წინანდლის მამული და პარკი", timing: "11:30 · 1 სთ 15 წთ", detail: "ჭავჭავაძეების ისტორიული ბაღი და ენოთეკის დეგუსტაცია." },
          { stop: "ალაზნის ველის მარანი და სადილი", timing: "13:00 · 2 სთ", detail: "ქვევრის ღვინის დეგუსტაცია და ტრადიციული სადილი კავკასიონის ხედით." },
          { stop: "სიღნაღი და ბოდბე", timing: "15:30 · 1 სთ 15 წთ", detail: "გასეირნება სიღნაღის გალავანზე და დაბრუნება თბილისში." },
        ],
        faqHeading: "ხშირი კითხვები კახეთის ღვინის ტურზე",
        faqs: [
          {
            q: "შედის თუ არა ტარიფში დეგუსტაციისა და სადილის ღირებულება?",
            a: "არა. ტარიფი მოიცავს ავტომობილს, მძღოლს, საწვავს და 9-საათიან მომსახურებას; მარნებში ანგარიშსწორებას თავად აწარმოებთ საკომისიოს გარეშე.",
          },
          {
            q: "რამდენი მარნის მონახულება შეიძლება ერთ დღეში?",
            a: "2–3 მარანი და მშვიდი სადილი იდეალურად ეტევა 9-საათიან დღიურ ფორმატში.",
          },
          {
            q: "ღიაა თუ არა გომბორის გზა ზამთარში?",
            a: "უმეტესად დიახ, ხოლო თოვლის დროს მძღოლი უფასოდ იყენებს საგარეჯოს გზატკეცილს.",
          },
          {
            q: "შეგვიძლია თუ არა მხოლოდ ტრანსფერი ლოპოტას ტბაზე?",
            a: "დიახ, ვასრულებთ ფიქსირებულ ერთმხრივ ტრანსფერებს ლოპოტაზე, წინანდალსა და სიღნაღში.",
          },
        ],
        ctaLabel: "კახეთის ტურის დაჯავშნა",
      },
    },
  },
  {
    slug: "borjomi-bakuriani-chauffeur",
    image: "/images/dest-borjomi.jpg",
    lastModified: "2026-12-01T00:00:00Z",
    content: {
      en: {
        metaTitle: "Tbilisi to Borjomi & Bakuriani Transfer | PrimeCarGeo",
        metaDescription:
          "Private black Mercedes-Benz chauffeur from Tbilisi to Borjomi mineral springs and Bakuriani ski resort. Spacious 7-seat V-Class from 1,350 GEL.",
        imageAlt: "Pine-covered mountain valley and mineral resort town of Borjomi in Samtskhe-Javakheti, Georgia",
        eyebrow: "Samtskhe-Javakheti · Mineral Springs & Alpine Resort",
        title: "Tbilisi to Borjomi & Bakuriani — private Mercedes-Benz chauffeur.",
        lede: "Door-to-door Mercedes-Benz transfers and day excursions from Tbilisi or TBS Airport to Borjomi Central Park, Likani spa retreats, and Bakuriani ski chalets — with optional Uplistsikhe or Mtskheta stops.",
        facts: [
          { label: "Distance & drive time", value: "160 km Borjomi (2 h) · 185 km Bakuriani (2.5 h)" },
          { label: "Full-day tariff (up to 9 h)", value: "1,350 ₾ V-Class · 1,500 ₾ S-Class · 2,500 ₾ Maybach" },
          { label: "Overtime beyond 9 h", value: "+135 ₾/h V-Class · +150 ₾/h S-Class · +250 ₾/h Maybach" },
        ],
        sections: [
          {
            heading: "Easy full-day spa & park excursion within 9 hours",
            body: "At just 2 hours each way along the smooth E60 East–West Expressway and Mtkvari gorge, Borjomi is one of Georgia's most relaxing day trips from Tbilisi. Within a single 9-hour Full Day charter (1,350 ₾ V-Class, 1,500 ₾ S-Class, 2,500 ₾ Maybach), you enjoy 4–5 unhurried hours on the ground to walk Borjomi Central Park, taste warm natural mineral water at the source, ride the plateau cable car, and dine in Likani before returning to Tbilisi for dinner.",
          },
          {
            heading: "Bakuriani winter ski transfers & family luggage capacity",
            body: "Families visiting Bakuriani (1,700 m elevation) often travel with strollers, winter coats, suitcases, and ski gear. Rather than booking two separate taxis, our 2026 and 2025 Mercedes-Benz V-Class vans seat up to 7 guests with 7 large suitcases and heated leather comfort up the forested switchbacks from Borjomi to Bakuriani. Winter tires and snow chains are standard across the winter season.",
          },
          {
            heading: "Optional heritage stops: Uplistsikhe Cave Town & Gori",
            body: "The route west from Tbilisi passes within 15 minutes of Mtskheta (Georgia's ancient capital) and Gori / Uplistsikhe rock-hewn cave city. Many private tour guests pause for 75 minutes at Uplistsikhe on the morning outbound leg, lunch by the river in Borjomi, and stroll the Romanov Park in Likani before returning smoothly along the highway.",
          },
          {
            heading: "Resort hotel drop-offs & multi-day Vardzia extensions",
            body: "Checking into Crowne Plaza Borjomi, Borjomi Likani Health & Spa Centre, or Rooms Hotel Kokhta in Bakuriani? Request a fixed one-way transfer directly from your Tbilisi hotel or TBS Airport. Guests exploring deeper into Samtskhe-Javakheti can also extend onward to Rabati Castle in Akhaltsikhe and the 12th-century cave monastery of Vardzia on a 2-day charter.",
          },
        ],
        itineraryHeading: "Borjomi & Bakuriani Route Highlights",
        itinerary: [
          { stop: "Tbilisi → Gori / Uplistsikhe (optional)", timing: "1 hr 15 min · 1 hr stop", detail: "Explore the 3,000-year-old rock-hewn cave city overlooking the Mtkvari River." },
          { stop: "Borjomi Central Park & Mineral Springs", timing: "2 hr from Tbilisi · 2 hr", detail: "Walk the pine canyon, sample warm Borjomi spring water, and ride the plateau cable car." },
          { stop: "Likani Palace Park & Lunch", timing: "15 min from center · 1.5 hr", detail: "Relaxed lunch near the historic Romanov summer residence grounds." },
          { stop: "Bakuriani Alpine Resort (1,700 m)", timing: "+35 min climb", detail: "Direct drop-off to Kokhta, Didveli, or Crystal resort chalets with full luggage handling." },
        ],
        faqHeading: "Borjomi & Bakuriani Transfer FAQs",
        faqs: [
          {
            q: "How long does the drive from Tbilisi Airport (TBS) to Bakuriani take?",
            a: "Typically 2 hours 45 minutes to 3 hours depending on winter snow conditions on the final mountain climb from Borjomi to Bakuriani.",
          },
          {
            q: "Are child seats available for family trips to Bakuriani?",
            a: "Yes. Infant and toddler ISOFIX child seats are provided complimentary when requested in your booking notes.",
          },
          {
            q: "Can we combine Borjomi with Rabati Castle and Vardzia in one day?",
            a: "Vardzia is another 2 hours beyond Borjomi each way, making a Tbilisi–Vardzia–Borjomi return around 12–13 hours. For comfort we recommend either a 2-day trip or focusing a 9-hour day on Uplistsikhe + Borjomi.",
          },
          {
            q: "What is included in a one-way resort transfer to Borjomi or Bakuriani?",
            a: "Private Mercedes-Benz vehicle, English/Russian/Georgian-speaking chauffeur, fuel, highway tolls, bottled water, and door-to-door luggage service—confirmed in writing before departure.",
          },
        ],
        ctaLabel: "Reserve Borjomi / Bakuriani Route",
      },
      ru: {
        metaTitle: "Трансфер Тбилиси — Боржоми и Бакуриани | PrimeCarGeo",
        metaDescription:
          "Индивидуальный трансфер на чёрном Mercedes-Benz из Тбилиси в Боржоми, Ликани и Бакуриани. Просторный V-Class до 7 мест от 1 350 GEL в день.",
        imageAlt: "Хвойный склон и курортная долина Боржоми в регионе Самцхе-Джавахети, Грузия",
        eyebrow: "Самцхе-Джавахети · Минеральные источники и горы",
        title: "Тбилиси — Боржоми и Бакуриани на Mercedes-Benz с водителем.",
        lede: "Персональные поездки из Тбилиси и аэропорта TBS в Центральный парк Боржоми, спа-отели Ликани и на горнолыжный курорт Бакуриани — с возможностью заехать в Мцхету или Уплисцихе.",
        facts: [
          { label: "Дистанция и время", value: "160 км Боржоми (2 ч) · 185 км Бакуриани (2,5 ч)" },
          { label: "Полный день (до 9 ч)", value: "1 350 ₾ V-Class · 1 500 ₾ S-Class · 2 500 ₾ Maybach" },
          { label: "Сверх 9 часов", value: "+135 ₾/ч V-Class · +150 ₾/ч S-Class · +250 ₾/ч Maybach" },
        ],
        sections: [
          {
            heading: "Спокойный однодневный выезд в Боржоми в рамках 9 часов",
            body: "Благодаря скоростной трассе E60 дорога до Боржоми занимает около 2 часов в одну сторону. Поэтому экскурсия Тбилиси — Боржоми — Тбилиси легко укладывается в тариф «Полный день» (до 9 ч: 1 350 ₾ V-Class, 1 500 ₾ S-Class, 2 500 ₾ Maybach): у вас остаётся 4–5 часов на прогулку по Центральному парку, дегустацию тёплой минеральной воды у источника, канатную дорогу и обед в Ликани.",
          },
          {
            heading: "Семейные трансферы в Бакуриани зимой с багажом и лыжами",
            body: "Семьи с детьми, колясками и горнолыжным снаряжением выбирают наши V-Class 2025 и 2026 годов: до 7 мест и вместительный багажник позволяют доехать в Бакуриани (1 700 м) одной машиной в тепле и тишине. В зимний сезон автомобили укомплектованы зимней резиной.",
          },
          {
            heading: "Остановки в Уплисцихе, Гори или Мцхете",
            body: "По пути из Тбилиси можно сделать часовую остановку в древнем пещерном городе Уплисцихе или монастыре Джвари. Водитель ожидает у входа и подстраивается под ваш темп.",
          },
          {
            heading: "Прямые трансферы в отели Ликани, Бакуриани и туры в Вардзию",
            body: "Если вы заселяетесь в Crowne Plaza Borjomi, Borjomi Likani или Rooms Hotel Kokhta, мы организуем фиксированный трансфер в одну сторону прямо из аэропорта TBS или отеля. Для поездки в крепость Рабат и пещерный монастырь Вардзия рекомендуем двухдневный маршрут.",
          },
        ],
        itineraryHeading: "Основные точки маршрута",
        itinerary: [
          { stop: "Уплисцихе (по желанию)", timing: "1 ч 15 мин от Тбилиси · 1 ч", detail: "Древний скальный город-крепость над рекой Курой." },
          { stop: "Центральный парк Боржоми", timing: "2 ч от Тбилиси · 2 ч", detail: "Прогулка по хвойному ущелью, бювет и канатная дорога на плато." },
          { stop: "Ликани и обед", timing: "15 мин от центра · 1,5 ч", detail: "Парк бывшей резиденции Романовых и обед в местном ресторане." },
          { stop: "Курорт Бакуриани (1 700 м)", timing: "+35 мин подъём", detail: "Подача прямо к шале и отелям у подъёмников Кохта и Дидвели." },
        ],
        faqHeading: "Частые вопросы о поездке в Боржоми и Бакуриани",
        faqs: [
          {
            q: "Сколько времени занимает трансфер из аэропорта Тбилиси (TBS) в Бакуриани?",
            a: "Около 2 часов 45 минут — 3 часов в зависимости от зимней обстановки на финальном серпантине после Боржоми.",
          },
          {
            q: "Предоставляются ли детские автокресла?",
            a: "Да, детские кресла ISOFIX предоставляются бесплатно при указании возраста ребёнка в заявке.",
          },
          {
            q: "Можно ли совместить Боржоми и Вардзию за один день?",
            a: "Вардзия находится ещё в 2 часах езды от Боржоми, поэтому однодневный маршрут займёт 12–13 часов. Для комфорта лучше выбрать 2 дня или ограничиться Уплисцихе + Боржоми.",
          },
          {
            q: "Что входит в фиксированную цену трансфера в одну сторону?",
            a: "Подача выбранного Mercedes-Benz, работа водителя, топливо, вода в салоне и помощь с багажом без скрытых доплат.",
          },
        ],
        ctaLabel: "Заказать поездку в Боржоми / Бакуриани",
      },
      ka: {
        metaTitle: "თბილისი — ბორჯომი და ბაკურიანი მძღოლით | PrimeCarGeo",
        metaDescription:
          "კერძო Mercedes-Benz ტრანსფერი თბილისიდან ბორჯომის კურორტებსა და ბაკურიანში. 7-ადგილიანი V-Class საოჯახო ბარგით და თხილამურებით 1,350 ₾-დან.",
        imageAlt: "ბორჯომის წიწვოვანი ხეობა და საკურორტო ზონა სამცხე-ჯავახეთში",
        eyebrow: "სამცხე-ჯავახეთი · მინერალური წყლები და ბაკურიანი",
        title: "თბილისი — ბორჯომი და ბაკურიანი პრემიუმ Mercedes-Benz მძღოლით.",
        lede: "კომფორტული კერძო მგზავრობა თბილისიდან ან TBS აეროპორტიდან ბორჯომის ცენტრალურ პარკში, ლიკანის სპა-სასტუმროებსა და ბაკურიანში — სურვილისამებრ უფლისციხის მონახულებით.",
        facts: [
          { label: "მანძილი და დრო", value: "160 კმ ბორჯომი (2 სთ) · 185 კმ ბაკურიანი (2.5 სთ)" },
          { label: "სრული დღე (9 სთ-მდე)", value: "1,350 ₾ V-Class · 1,500 ₾ S-Class · 2,500 ₾ Maybach" },
          { label: "9 საათის შემდეგ", value: "+135 ₾/სთ V-Class · +150 ₾/სთ S-Class · +250 ₾/სთ Maybach" },
        ],
        sections: [
          {
            heading: "ბორჯომის ერთდღიანი ტური 9-საათიანი ფორმატით",
            body: "E60 ჩქაროსნული მაგისტრალის წყალობით ბორჯომამდე გზა მხოლოდ 2 საათს მოითხოვს. 9-საათიანი «სრული დღის» ტარიფით (1,350 ₾ V-Class, 1,500 ₾ S-Class, 2,500 ₾ Maybach) ადგილზე გრჩებათ 4–5 სრული საათი ცენტრალურ პარკში სეირნობისთვის, თბილი მინერალური წყლის დასაგემოვნებლად და ლიკანში სადილისთვის.",
          },
          {
            heading: "ბაკურიანის ზამთრის საოჯახო ტრანსფერები",
            body: "ოჯახები ბაკურიანში (1,700 მ) ხშირად მგზავრობენ საბავშვო ეტლებით, ზამთრის ტანსაცმლითა და თხილამურებით. ჩვენი 2025 და 2026 წლის V-Class მოდელები იტევს 7 მგზავრს და 7 დიდ ჩემოდანს ორ მანქანად გაყოფის გარეშე. ზამთარში ავტომობილები აღჭურვილია სეზონური ზამთრის საბურავებით და თოვლის ჯაჭვებით უსაფრთხო ასვლისთვის.",
          },
          {
            heading: "გაჩერება უფლისციხესა და გორში",
            body: "თბილისიდან დასავლეთით მიმავალი გზა გადის მცხეთისა და გორის სიახლოვეს. სურვილისამებრ შეგიძლიათ დაამატოთ 1-საათიანი გაჩერება უფლისციხის 3,000-წლიან კლდეში ნაკვეთ ქალაქში ან მცხეთის ჯვრის მონასტერზე — მძღოლი ადგილზე გელოდებათ.",
          },
          {
            heading: "პირდაპირი ტრანსფერი სასტუმროებში და ვარძიის გაგრძელება",
            body: "გაემგზავრეთ პირდაპირ Crowne Plaza Borjomi-ში, Borjomi Likani-ში ან Rooms Hotel Kokhta-ში TBS აეროპორტიდან. რაბათის ციხისა და ვარძიის მონახულების მსურველებს ვთავაზობთ 2-დღიან ტურს.",
          },
        ],
        itineraryHeading: "მარშრუტის ძირითადი გაჩერებები",
        itinerary: [
          { stop: "უფლისციხე (სურვილისამებრ)", timing: "1 სთ 15 წთ · 1 სთ გაჩერება", detail: "უძველესი კლდეში ნაკვეთი ქალაქი მტკვრის ნაპირას." },
          { stop: "ბორჯომის ცენტრალური პარკი", timing: "2 სთ თბილისიდან · 2 სთ", detail: "ნაძვნარის ხეობა, თბილი მინერალური წყარო და საბაგირო." },
          { stop: "ლიკანის პარკი და სადილი", timing: "15 წთ ცენტრიდან · 1.5 სთ", detail: "ისტორიული სასახლის პარკი და მშვიდი სადილი." },
          { stop: "ბაკურიანი (1,700 მ)", timing: "+35 წთ ასვლა", detail: "პირდაპირი მიყვანა კოხტას, დიდველის ან კრისტალის სასტუმროებში." },
        ],
        faqHeading: "ხშირი კითხვები ბორჯომსა და ბაკურიანზე",
        faqs: [
          {
            q: "რამდენ ხანს გრძელდება მგზავრობა TBS აეროპორტიდან ბაკურიანამდე?",
            a: "დაახლოებით 2 საათი და 45 წუთიდან 3 საათამდე, ზამთრის გზის პირობების მიხედვით.",
          },
          {
            q: "გაქვთ თუ არა საბავშვო სავარძლები?",
            a: "დიახ, ISOFIX საბავშვო სავარძლები უფასოდ მაგრდება წინასწარი მოთხოვნით.",
          },
          {
            q: "შესაძლებელია თუ არა ბორჯომისა და ვარძიის გაერთიანება ერთ დღეში?",
            a: "ვარძია ბორჯომიდან დამატებით 2 საათის სავალზეა, ამიტომ კომფორტულია 2-დღიანი ფორმატით.",
          },
          {
            q: "რა შედის ერთმხრივი ტრანსფერის ფასში?",
            a: "შერჩეული Mercedes-Benz, პროფესიონალი მძღოლი, საწვავი, წყალი და ბარგის დახმარება.",
          },
        ],
        ctaLabel: "ბორჯომი / ბაკურიანის დაჯავშნა",
      },
    },
  },
  {
    slug: "batumi-multi-day-tours",
    image: "/images/dest-batumi.jpg",
    lastModified: "2026-12-01T00:00:00Z",
    content: {
      en: {
        metaTitle: "Tbilisi to Batumi Chauffeur Transfer | PrimeCarGeo",
        metaDescription:
          "Private Mercedes-Benz chauffeur from Tbilisi to Batumi (from 1,500 GEL) and multi-day Georgia tours across Kutaisi, Borjomi, and Svaneti.",
        imageAlt: "Batumi Black Sea coastline and evening promenade at sunset on a private cross-country transfer",
        eyebrow: "Black Sea & Cross-Country Georgia",
        title: "Tbilisi to Batumi & multi-day private chauffeur tours across Georgia.",
        lede: "Seamless East-to-West cross-country travel connecting Tbilisi, Kutaisi, Batumi, and Svaneti with one dedicated black Mercedes-Benz and experienced chauffeur from start to finish.",
        facts: [
          { label: "Tbilisi → Batumi", value: "375 km · ≈ 5 hours via Rikoti Expressway" },
          { label: "Starting tariff", value: "From 1,500 ₾ one-way (V-Class) · From 1,350 ₾/day multi-day" },
          { label: "Airports & borders", value: "TBS · KUT (Kutaisi) · BUS (Batumi) · Sarpi Border" },
        ],
        sections: [
          {
            heading: "Cross-country comfort without domestic flight check-in delays",
            body: "Flying Tbilisi–Batumi involves airport transfers at both ends, baggage weight caps, and weather cancellations. With a PrimeCarGeo private Mercedes-Benz chauffeur, you step out of your Tbilisi hotel or TBS Airport at your chosen hour, travel smoothly along the upgraded E60 Expressway and new Rikoti Pass tunnel corridor, and arrive directly at your Black Sea residence, Paragraph Resort & Spa Shekvetili, or Hilton/Radisson Batumi in roughly 5 hours door-to-door.",
          },
          {
            heading: "Scenic dining & sightseeing stops between East and West Georgia",
            body: "Because the car is exclusively yours, cross-country transfers double as effortless sightseeing days. Pause for Imeretian lunch in Kutaisi, visit Gelati Monastery or Prometheus Cave, stop at Borjomi Central Park, or enjoy coffee overlooking the Black Sea coast in Ureki and Shekvetili without juggling luggage at train stations.",
          },
          {
            heading: "Multi-day dedicated chauffeur logistics (3 to 10 days)",
            body: "For 3- to 10-day grand tours linking Tbilisi, Kazbegi, Kakheti, Kutaisi, Batumi, and Mestia (Svaneti), one chauffeur and vehicle stay assigned to your itinerary throughout. Multi-day charters start from 1,350 ₾/day (V-Class), 1,500 ₾/day (S-Class), or 2,500 ₾/day (Maybach), with driver accommodation and return logistics transparently bundled into a single written quote before departure.",
          },
          {
            heading: "Kutaisi (KUT) & Batumi (BUS) airport + Sarpi border connections",
            body: "Landing at Kutaisi International Airport (KUT) or Batumi Airport (BUS), or crossing overland from Turkey via the Sarpi coastal border? We dispatch black Mercedes-Benz V-Class and S-Class vehicles across western Georgia, including direct transfers from KUT to Tbilisi (3–3.5 h) or Batumi (2 h).",
          },
        ],
        itineraryHeading: "Popular East–West & Multi-Day Combinations",
        itinerary: [
          { stop: "Tbilisi → Rikoti Expressway", timing: "0–2.5 hr", detail: "Modern multi-tunnel mountain expressway crossing the Likhi Range from East to West Georgia." },
          { stop: "Kutaisi / Prometheus Cave (optional)", timing: "3 hr mark · 1.5 hr stop", detail: "Imeretian culinary stop or guided visit to Bagrati Cathedral and Prometheus Cave." },
          { stop: "Shekvetili & Black Sea Coast", timing: "4.5 hr mark", detail: "Direct drop-offs at Paragraph Resort & Spa Shekvetili, Dendrological Park, and Kobuleti." },
          { stop: "Batumi Boulevard & Sarpi Border", timing: "5 hr mark", detail: "Arrival at Batumi Old Town, waterfront towers, BUS Airport, or Sarpi border crossing." },
        ],
        faqHeading: "Batumi & Cross-Country Chauffeur FAQs",
        faqs: [
          {
            q: "Does the 1,500 ₾ one-way Tbilisi to Batumi V-Class rate include the driver's return?",
            a: "Yes. Every quoted one-way cross-country tariff is all-inclusive (fuel, road fees, and the chauffeur's empty return leg to Tbilisi) and is confirmed in writing prior to dispatch.",
          },
          {
            q: "How does driver accommodation work on multi-day tours?",
            a: "On multi-day charters outside Tbilisi, we handle chauffeur lodging logistics either via a transparent daily per-diem included in your quote or at partner guesthouses near your hotel.",
          },
          {
            q: "Can a Mercedes-Benz V-Class drive to Mestia in Svaneti?",
            a: "Yes, from late spring through autumn the paved Zugdidi–Mestia highway is well suited to our V-Class fleet. In heavy winter snow, we advise on road advisories before confirming.",
          },
          {
            q: "Can we start in Tbilisi and finish at Batumi Airport (BUS) or Kutaisi Airport (KUT)?",
            a: "Yes. Open-jaw itineraries ending at BUS, KUT, or the Sarpi border are routine for our dispatch team.",
          },
        ],
        ctaLabel: "Request Cross-Country Quote",
      },
      ru: {
        metaTitle: "Трансфер Тбилиси — Батуми на Mercedes | PrimeCarGeo",
        metaDescription:
          "Междугородний трансфер на Mercedes-Benz из Тбилиси в Батуми (от 1 500 GEL) и многодневные туры через Боржоми, Кутаиси и Сванетию с водителем.",
        imageAlt: "Побережье Чёрного моря и вечерняя набережная Батуми в Грузии",
        eyebrow: "Чёрное море и маршруты по всей Грузии",
        title: "Тбилиси — Батуми и многодневные туры по Грузии с водителем.",
        lede: "Прямые междугородние поездки через Рикотский перевал и комплексные туры по маршруту Тбилиси — Боржоми — Кутаиси — Батуми — Сванетия с одним закреплённым автомобилем Mercedes-Benz.",
        facts: [
          { label: "Тбилиси → Батуми", value: "375 км · ≈ 5 часов по новой трассе" },
          { label: "Ориентир цены", value: "От 1 500 ₾ в одну сторону (V-Class) · От 1 350 ₾/день" },
          { label: "Аэропорты и границы", value: "TBS · KUT (Кутаиси) · BUS (Батуми) · Сарпи" },
        ],
        sections: [
          {
            heading: "Переезд от двери до двери без пересадок и задержек внутренних рейсов",
            body: "Благодаря новой скоростной автомагистрали и тоннелям через Рикотский перевал дорога из Тбилиси до Батуми или отеля Paragraph Shekvetili занимает около 5 часов. Вы выезжаете в удобный час без ограничений по весу багажа и прибываете прямо к ресепшену отеля на побережье.",
          },
          {
            heading: "Остановки в Боржоми, Кутаиси и пещере Прометея по пути",
            body: "Индивидуальный трансфер легко превратить в комфортный экскурсионный переезд: обед в Имерети, заезд к монастырю Гелати или в пещеру Прометея близ Кутаиси, а также остановка в Дендрологическом парке Шекветили.",
          },
          {
            heading: "Логистика многодневных туров под ключ (от 3 до 10 дней)",
            body: "Для путешествий по всей Грузии (Тбилиси — Казбеги — Кахетия — Кутаиси — Батуми — Местиа) за вами закрепляется один опытный водитель. Дневная ставка начинается от 1 350 ₾ (V-Class), 1 500 ₾ (S-Class) и 2 500 ₾ (Maybach), а проживание водителя прозрачно включается в единый письменный расчёт.",
          },
          {
            heading: "Трансферы из аэропортов Кутаиси (KUT), Батуми (BUS) и границы Сарпи",
            body: "Организуем встречу с табличкой в аэропортах Кутаиси и Батуми, а также на пограничном пункте Сарпи со стороны Турции с прямым выездом в любой город Грузии.",
          },
        ],
        itineraryHeading: "Популярные этапы маршрута Восток — Запад",
        itinerary: [
          { stop: "Тбилиси → Рикотский перевал", timing: "0–2,5 ч", detail: "Современная скоростная трасса с тоннелями через Лихский хребет." },
          { stop: "Кутаиси и пещера Прометея", timing: "3-й час · 1,5 ч остановка", detail: "Обед в Имерети и посещение исторических памятников по желанию." },
          { stop: "Шекветили и Кобулети", timing: "4,5 ч от старта", detail: "Заезд в отель Paragraph Resort & Spa Shekvetili или Дендрологический парк." },
          { stop: "Батуми и граница Сарпи", timing: "5 ч в пути", detail: "Прибытие к отелям Батуми, в аэропорт BUS или к границе Сарпи." },
        ],
        faqHeading: "Вопросы о трансфере в Батуми и многодневных турах",
        faqs: [
          {
            q: "Включён ли обратный перегон пустой машины в тариф 1 500 ₾ до Батуми?",
            a: "Да. Указанная цена в одну сторону полностью включает топливо, работу водителя и возврат автомобиля в Тбилиси.",
          },
          {
            q: "Как оплачивается проживание водителя в многодневном туре?",
            a: "Все командировочные расходы водителя заранее включаются в общую смету, которую вы получаете письменно до начала поездки.",
          },
          {
            q: "Ездит ли Mercedes V-Class в Местиа (Сванетия)?",
            a: "Да, с весны до поздней осени дорога Зугдиди — Местиа отлично подходит для V-Class; зимой мы проверяем погодные условия заранее.",
          },
          {
            q: "Можно ли начать тур в Тбилиси, а улететь из Батуми или Кутаиси?",
            a: "Да, вылет из аэропортов BUS или KUT в конце маршрута — один из самых удобных сценариев.",
          },
        ],
        ctaLabel: "Запросить расчёт маршрута",
      },
      ka: {
        metaTitle: "თბილისი — ბათუმი Mercedes-Benz ტრანსფერი | PrimeCarGeo",
        metaDescription:
          "კერძო შავი Mercedes-Benz ტრანსფერი თბილისიდან ბათუმში (1,500 ₾-დან) და მრავალდღიანი ტურები ბორჯომში, ქუთაისსა და სვანეთში ერთი მძღოლით.",
        imageAlt: "ბათუმის სანაპირო ზოლი და შავი ზღვის ჰორიზონტი მზის ჩასვლისას",
        eyebrow: "შავი ზღვა და მთელი საქართველო",
        title: "თბილისი — ბათუმი და მრავალდღიანი კერძო ტურები Mercedes-Benz-ით.",
        lede: "უწყვეტი საქალაქთაშორისო მგზავრობა თბილისს, ბორჯომს, ქუთაისს, ბათუმსა და სვანეთს შორის ერთი პერსონალური შავი Mercedes-Benz-ით და გამოცდილი მძღოლით.",
        facts: [
          { label: "თბილისი → ბათუმი", value: "375 კმ · ≈ 5 საათი რიკოთის მაგისტრალით" },
          { label: "საწყისი ტარიფი", value: "1,500 ₾-დან ერთი გზა (V-Class) · 1,350 ₾/დღე" },
          { label: "აეროპორტები", value: "TBS · KUT (ქუთაისი) · BUS (ბათუმი) · სარფი" },
        ],
        sections: [
          {
            heading: "კომფორტული მგზავრობა რიკოთის ახალი მაგისტრალით",
            body: "განახლებული E60 მაგისტრალითა და რიკოთის ახალი გვირაბებით თბილისიდან ბათუმამდე ან შეკვეთილის Paragraph Resort-მდე მგზავრობა დაახლოებით 5 საათს მოითხოვს. მგზავრობთ ბარგის წონის შეზღუდვისა და შიდა ფრენების რეგისტრაციის გარეშე, თქვენთვის სასურველ დროს, პირდაპირ სასტუმროს შესასვლელამდე.",
          },
          {
            heading: "გაჩერებები ქუთაისში, ბორჯომში და პრომეთეს მღვიმეში",
            body: "ავტომობილი სრულად თქვენს განკარგულებაშია — შეგიძლიათ ისადილოთ ქუთაისში იმერული სამზარეულოთი, ეწვიოთ პრომეთეს მღვიმეს, გელათის მონასტერს, ბორჯომის პარკს ან შეკვეთილის დენდროლოგიურ პარკს ზედმეტი გადაჯდომების გარეშე.",
          },
          {
            heading: "მრავალდღიანი ტურების ორგანიზება (3–10 დღე)",
            body: "მთელი საქართველოს მოსანახულებლად (თბილისი–ყაზბეგი–კახეთი–ქუთაისი–ბათუმი–მესტია) ერთი გამოცდილი მძღოლი ბოლომდე გემსახურებათ. დღიური ტარიფები იწყება 1,350 ₾-დან (V-Class), 1,500 ₾ (S-Class) და 2,500 ₾ (Maybach), მძღოლის განთავსების ჩათვლით წერილობით ხარჯთაღრიცხვაში.",
          },
          {
            heading: "ქუთაისის (KUT), ბათუმის (BUS) და სარფის ტრანსფერები",
            body: "ვახორციელებთ დახვედრას ქუთაისისა (KUT) და ბათუმის (BUS) საერთაშორისო აეროპორტებში, ასევე სარფის სასაზღვრო გამშვებ პუნქტზე თურქეთის მხრიდან პირდაპირი ტრანსფერით თბილისის ან დასავლეთ საქართველოს ნებისმიერ წერტილში.",
          },
        ],
        itineraryHeading: "აღმოსავლეთ–დასავლეთის მარშრუტის ეტაპები",
        itinerary: [
          { stop: "თბილისი → რიკოთის მაგისტრალი", timing: "0–2.5 სთ", detail: "ახალი გვირაბებისა და ხიდების ჩქაროსნული დერეფანი." },
          { stop: "ქუთაისი და პრომეთეს მღვიმე", timing: "მე-3 სთ · 1.5 სთ", detail: "იმერული სადილი და ბაგრატის ან მღვიმის მონახულება." },
          { stop: "შეკვეთილი და ქობულეთი", timing: "4.5 სთ", detail: "მიყვანა Paragraph Resort & Spa Shekvetili-ში." },
          { stop: "ბათუმი და სარფი", timing: "5 სთ", detail: "სასტუმროები ბათუმში, BUS აეროპორტი ან სარფის საზღვარი." },
        ],
        faqHeading: "ხშირი კითხვები ბათუმისა და მრავალდღიან ტურებზე",
        faqs: [
          {
            q: "შედის თუ არა 1,500 ₾ ტარიფში მძღოლის უკან დაბრუნება?",
            a: "დიახ. ერთმხრივი ტარიფი მოიცავს საწვავს, მძღოლის მომსახურებას და თბილისში დაბრუნების ხარჯს.",
          },
          {
            q: "როგორ ხდება მძღოლის ღამისთევა მრავალდღიან ტურზე?",
            a: "მძღოლის განთავსების ხარჯი წინასწარ აისახება ერთიან წერილობით შეთავაზებაში.",
          },
          {
            q: "ადის თუ არა V-Class მესტიაში?",
            a: "დიახ, გაზაფხულიდან გვიან შემოდგომამდე ზუგდიდი–მესტიის გზა სრულად ასფალტირებულია V-Class-ისთვის.",
          },
          {
            q: "შეიძლება თუ არა მოგზაურობა დასრულდეს ბათუმის ან ქუთაისის აეროპორტში?",
            a: "დიახ, ტურის დასრულება BUS, KUT ან სარფში სრულიად სტანდარტულია.",
          },
        ],
        ctaLabel: "მოითხოვეთ ტარიფი",
      },
    },
  },
  {
    slug: "corporate-chauffeur-tbilisi",
    image: "/images/fleet-sclass.jpg",
    lastModified: "2026-12-01T00:00:00Z",
    content: {
      en: {
        metaTitle: "Corporate & Diplomatic Chauffeur Tbilisi | PrimeCarGeo",
        metaDescription:
          "Executive black Mercedes-Benz chauffeur service in Tbilisi for embassies, delegations, and corporate accounts with monthly GEL, USD, EUR billing.",
        imageAlt: "Obsidian black Mercedes-Benz S-Class executive sedan staged for corporate and diplomatic transport in Tbilisi",
        eyebrow: "Executive & Diplomatic Mobility",
        title: "Corporate & diplomatic Mercedes-Benz chauffeur service in Tbilisi.",
        lede: "Built for executive assistants, embassies, international institutions, and 5-star hotel concierges — with priority dispatch, uniform all-black 2025–2026 vehicles, and consolidated monthly invoicing in GEL, USD, or EUR.",
        facts: [
          { label: "Corporate billing", value: "Monthly invoice in GEL, USD, or EUR" },
          { label: "Fleet standard", value: "All-black 2025–2026 Mercedes-Benz only" },
          { label: "Dispatch SLA", value: "Named coordinator · 24/7 WhatsApp & email" },
        ],
        sections: [
          {
            heading: "Designed for executive assistants, embassies & visiting delegations",
            body: "When managing schedules for C-suite executives, diplomatic envoys, or visiting board directors in Tbilisi, certainty matters more than an app timer. Use our 'Booking on behalf of a guest' option or message your assigned PrimeCarGeo coordinator directly. We share the chauffeur's full name, direct mobile line, and license plate hours in advance, send proactive wheels-down and pickup confirmations, and maintain strict cabin discretion under NDA standards.",
          },
          {
            heading: "Diplomatic protocol, forum roadshows & multi-car standby",
            body: "Whether coordinating a single principal in a Mercedes-Maybach S-Class or moving a 14-person delegation across synchronized 2026 and 2025 Mercedes-Benz V-Class vans, our dispatch tracks shifting government, ministry, and hotel meeting schedules in real time. Vehicles wait on standby along Rustaveli Avenue, Sololaki, Vake, or Tbilisi Hills without forcing executives to wait on curbs.",
          },
          {
            heading: "Five-star hotel concierge & VIP event partnerships",
            body: "We partner seamlessly with concierge desks at Paragraph Freedom Square, Biltmore Tbilisi, Stamba, Rooms, Tbilisi Marriott, and Radisson Blu Iveria. Concierges receive priority vehicle allocation for late-night TBS VIP arrivals, private Kakheti winery hosting, and embassy receptions—with transparent fixed tariffs and zero unexpected surge pricing during major Tbilisi conferences.",
          },
          {
            heading: "Consolidated invoicing, VAT documentation & fixed hourly rates",
            body: "Corporate account holders enjoy monthly consolidated invoicing in GEL, USD, or EUR with itemized trip logs, flight numbers, and passenger references. Standard corporate disposal starts at 200 ₾/h (3-hour minimum) for S-Class and V-Class or 300 ₾/h for Maybach S-Class and Maybach EQS 680 SUV, with dedicated account terms tailored to monthly ride volume.",
          },
        ],
        itineraryHeading: "Corporate Dispatch & Protocol Workflow",
        itinerary: [
          { stop: "Dedicated Account Onboarding", timing: "Same-day setup", detail: "Assign billing currency (GEL/USD/EUR), authorized bookers, and invoicing schedule." },
          { stop: "Pre-Trip Chauffeur Manifest", timing: "12–24 hours prior", detail: "Receive driver name, photo/ID details on request, phone, and vehicle plate." },
          { stop: "Live Arrival & Standby Tracking", timing: "Real-time WhatsApp", detail: "Executive assistants receive confirmation when the chauffeur stages at TBS or hotel lobby." },
          { stop: "Consolidated Monthly Statement", timing: "End of month", detail: "Single itemized PDF invoice per trip, guest name, and cost center." },
        ],
        faqHeading: "Corporate & Diplomatic Chauffeur FAQs",
        faqs: [
          {
            q: "Can an executive assistant book and manage rides without riding in the car?",
            a: "Yes. Every booking form includes a 'Booking on behalf of a guest' option, and dispatch sends live arrival confirmations directly to the assistant rather than disturbing the passenger.",
          },
          {
            q: "Do your chauffeurs speak English and Russian as well as Georgian?",
            a: "Yes. Multilingual chauffeurs fluent in Georgian, English, and Russian are standard across our corporate and diplomatic fleet.",
          },
          {
            q: "Can you provide multiple identical black Mercedes-Benz vehicles for a delegation?",
            a: "Yes. Our active fleet includes both 2026 and 2025 black V-Class vans plus S-Class, Maybach S-Class, and Maybach EQS 680 SUV for synchronized multi-car convoys.",
          },
          {
            q: "How do corporate payment terms and invoices work?",
            a: "Registered companies and embassies can settle via monthly bank transfer invoice in GEL, USD, or EUR, or pay per trip by corporate card.",
          },
        ],
        ctaLabel: "Request Corporate Account",
      },
      ru: {
        metaTitle: "Корпоративный водитель Mercedes Тбилиси | PrimeCarGeo",
        metaDescription:
          "Деловой и дипломатический автосервис Mercedes-Benz в Тбилиси для компаний, посольств и отелей. Приоритетная подача 24/7 и оплата по счёту.",
        imageAlt: "Чёрный представительский седан Mercedes-Benz S-Class для деловых и дипломатических поездок в Тбилиси",
        eyebrow: "Корпоративная и дипломатическая мобильность",
        title: "Корпоративный и дипломатический сервис Mercedes-Benz в Тбилиси.",
        lede: "Создано для ассистентов руководителей, посольств, международных организаций и консьержей 5-звёздочных отелей — приоритетная подача чёрных Mercedes-Benz 2025–2026 и единый ежемесячный счёт в GEL, USD или EUR.",
        facts: [
          { label: "Расчёты", value: "Ежемесячный счёт в GEL, USD или EUR" },
          { label: "Стандарт парка", value: "Только чёрные Mercedes-Benz 2025–2026" },
          { label: "Координация", value: "Персональный менеджер 24/7" },
        ],
        sections: [
          {
            heading: "Бронирование ассистентами от имени руководителей и гостей",
            body: "Для первых лиц, дипломатов и членов совета директоров важна абсолютная предсказуемость. Используйте опцию «Бронирование для гостя» или пишите личному координатору PrimeCarGeo. Мы заранее высылаем имя водителя, телефон и госномер, а статусы подачи отправляем напрямую ассистенту с соблюдением строгой конфиденциальности.",
          },
          {
            heading: "Форумы, деловые роуд-шоу и одновременная подача нескольких авто",
            body: "От одного флагманского Maybach S-Class для руководителя до колонны из двух V-Class (до 14 пассажиров) — диспетчерская оперативно подстраивается под переносы встреч в министерствах, бизнес-центрах на проспекте Руставели, Ваке и отелях города.",
          },
          {
            heading: "Сотрудничество с консьержами пятизвёздочных отелей",
            body: "Работаем с консьерж-службами ведущих отелей Тбилиси (Paragraph Freedom Square, Biltmore, Stamba, Rooms, Marriott, Radisson). Обеспечиваем ночные VIP-встречи в аэропорту TBS и выезды в Кахетию по фиксированным тарифам без повышающих коэффициентов во время крупных форумов.",
          },
          {
            heading: "Прозрачные тарифы и закрывающие документы",
            body: "Почасовая аренда начинается от 200 ₾/ч (минимум 3 часа) для S-Class и V-Class и 300 ₾/ч для Maybach S-Class и EQS 680 SUV. По итогам месяца корпоративный клиент получает единый детализированный счёт с расшифровкой каждой поездки.",
          },
        ],
        itineraryHeading: "Как устроена работа с корпоративными клиентами",
        itinerary: [
          { stop: "Подключение договора", timing: "В день обращения", detail: "Фиксация валюты счёта (GEL/USD/EUR) и списка ответственных ассистентов." },
          { stop: "Данные водителя заранее", timing: "За 12–24 часа", detail: "Отправка имени водителя, контактов и номера чёрного Mercedes-Benz." },
          { stop: "Онлайн-статус подачи", timing: "WhatsApp 24/7", detail: "Мгновенное подтверждение постановки авто у терминала TBS или отеля." },
          { stop: "Ежемесячный отчёт и счёт", timing: "Раз в месяц", detail: "Единый счёт и реестр поездок с указанием дат, маршрутов и пассажиров." },
        ],
        faqHeading: "Вопросы о корпоративном обслуживании",
        faqs: [
          {
            q: "Может ли ассистент оформлять поездки для руководителя удалённо?",
            a: "Да, все уведомления о подаче и контактах водителя направляются напрямую координатору или ассистенту, не беспокоя гостя.",
          },
          {
            q: "На каких языках говорят водители?",
            a: "Водители владеют грузинским, английским и русским языками и придерживаются строгого делового дресс-кода.",
          },
          {
            q: "Можно ли заказать несколько чёрных Mercedes-Benz на одно мероприятие?",
            a: "Да, в парке представлены два чёрных V-Class (2026 и 2025), S-Class, Maybach S-Class и Maybach EQS 680 SUV.",
          },
          {
            q: "Какие способы оплаты доступны компаниям и посольствам?",
            a: "Безналичный банковский перевод по ежемесячному счёту в GEL, USD или EUR, а также корпоративные карты.",
          },
        ],
        ctaLabel: "Открыть корпоративный счёт",
      },
      ka: {
        metaTitle: "კორპორაციული მძღოლის სერვისი თბილისში | PrimeCarGeo",
        metaDescription:
          "ბიზნეს და დიპლომატიური შავი Mercedes-Benz სერვისი თბილისში კომპანიებისა და საელჩოებისთვის — 24/7 კოორდინაცია და ყოველთვიური ინვოისირება.",
        imageAlt: "შავი Mercedes-Benz S-Class ბიზნეს-სედანი თბილისში კორპორაციული და დიპლომატიური მომსახურებისთვის",
        eyebrow: "კორპორაციული და დიპლომატიური სერვისი",
        title: "კორპორაციული და დიპლომატიური Mercedes-Benz სერვისი თბილისში.",
        lede: "შექმნილია ასისტენტებისთვის, საელჩოებისთვის, საერთაშორისო ორგანიზაციებისა და 5-ვარსკვლავიანი სასტუმროებისთვის — პრიორიტეტული მიწოდება 2025–2026 შავი ავტოპარკით და ყოველთვიური ინვოისით GEL, USD ან EUR-ში.",
        facts: [
          { label: "ანგარიშსწორება", value: "ყოველთვიური ინვოისი GEL, USD, EUR" },
          { label: "ავტოპარკი", value: "მხოლოდ შავი Mercedes-Benz 2025–2026" },
          { label: "მხარდაჭერა", value: "პერსონალური კოორდინატორი 24/7" },
        ],
        sections: [
          {
            heading: "ჯავშანი ასისტენტებისა და საელჩოებისთვის სტუმრის სახელით",
            body: "ხელმძღვანელებისა და დიპლომატების ვიზიტებისას აუცილებელია სრული სიზუსტე. გამოიყენეთ «სტუმრის სახელით დაჯავშნა» ან მოგვწერეთ პირდაპირ. წინასწარ გიგზავნით მძღოლის სახელს, მობილურ ნომერსა და ავტომობილის ნომერს, ხოლო ადგილზე მისვლის დასტურს ვაწვდით უშუალოდ ასისტენტს კონფიდენციალურობის სრული დაცვით.",
          },
          {
            heading: "ფორუმები, დელეგაციები და რამდენიმე ავტომობილის კოორდინაცია",
            body: "იქნება ეს ერთი Maybach S-Class ტოპ-მენეჯერისთვის თუ ორი V-Class 14-კაციანი დელეგაციისთვის — ჩვენი გუნდი მოქნილად ერგება შეხვედრების ცვალებად გრაფიკს რუსთაველის გამზირზე, ვაკეში, სოლოლაკსა და სამინისტროებში.",
          },
          {
            heading: "პარტნიორობა 5-ვარსკვლავიანი სასტუმროების კონსიერჟებთან",
            body: "ვთანამშრომლობთ თბილისის წამყვან სასტუმროებთან (Paragraph Freedom Square, Biltmore, Stamba, Rooms, Marriott, Radisson) ფიქსირებული ტარიფებით — საერთაშორისო ფორუმებისა და მაღალი მოთხოვნის დროსაც კი ფასები უცვლელია და არ მოქმედებს ფარული კოეფიციენტები.",
          },
          {
            heading: "ყოველთვიური ინვოისირება და საათობრივი ტარიფები",
            body: "საათობრივი მომსახურება იწყება 200 ₾/სთ-დან (მინ. 3 სთ) S-Class და V-Class-ზე და 300 ₾/სთ Maybach S-Class-სა და EQS 680 SUV-ზე. თვის ბოლოს კორპორაციული კლიენტი იღებს ერთიან დეტალურ ინვოისს GEL, USD ან EUR-ში ყველა რეისისა და სტუმრის მითითებით.",
          },
        ],
        itineraryHeading: "კორპორაციული სერვისის ეტაპები",
        itinerary: [
          { stop: "ანგარიშის გახსნა", timing: "იმავე დღეს", detail: "ვალუტისა და პასუხისმგებელი ასისტენტების დაფიქსირება." },
          { stop: "მძღოლის მონაცემები", timing: "12–24 სთ ადრე", detail: "მძღოლის კონტაქტი და Mercedes-Benz-ის ნომერი წინასწარ." },
          { stop: "ლაივ კოორდინაცია", timing: "WhatsApp 24/7", detail: "დასტური TBS აეროპორტში ან სასტუმროში მისვლისთანავე." },
          { stop: "ყოველთვიური ინვოისი", timing: "თვის ბოლოს", detail: "ერთიანი ინვოისი ყველა მგზავრობის დეტალიზაციით." },
        ],
        faqHeading: "ხშირი კითხვები კორპორაციულ სერვისზე",
        faqs: [
          {
            q: "შეუძლია თუ არა ასისტენტს დაჯავშნოს მგზავრობა სხვა პირისთვის?",
            a: "დიახ, ყველა დადასტურება და მძღოლის სტატუსი ეგზავნება უშუალოდ ასისტენტს.",
          },
          {
            q: "რომელ ენებს ფლობენ მძღოლები?",
            a: "ქართულს, ინგლისურსა და რუსულს, საქმიანი ეტიკეტის სრული დაცვით.",
          },
          {
            q: "შესაძლებელია თუ არა რამდენიმე შავი Mercedes-ის ერთად დაჯავშნა?",
            a: "დიახ, ავტოპარკშია ორი შავი V-Class (2026 და 2025), S-Class, Maybach S-Class და Maybach EQS 680 SUV.",
          },
          {
            q: "როგორ ხდება კორპორაციული გადახდა?",
            a: "საბანკო გადარიცხვით ყოველთვიური ინვოისის საფუძველზე GEL, USD ან EUR-ში.",
          },
        ],
        ctaLabel: "კორპორაციული ანგარიშის მოთხოვნა",
      },
    },
  },
];

export function getRouteGuide(slug: string): RouteGuide | undefined {
  return ROUTE_GUIDES.find((g) => g.slug === slug);
}
