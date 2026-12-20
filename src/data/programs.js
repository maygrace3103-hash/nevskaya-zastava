import { typografRuFields } from "../utils/typograf.js";

/* Обзорная экскурсия + 8 пешеходных маршрутов + 5 детских/школьных программ.
   Источник: PRD 9.3–9.5, сверка 14.12.2026. Цены — формулировками источника.
   Поля без подтверждения — null и выводятся как «уточняйте по телефону». */

export const PHONE = "+7 (812) 362-18-10";
export const PHONE_TEL = "tel:+78123621810";
export const BUY_URL = "https://vmuzey.com/museum/muzey-nevskaya-zastava";
export const RULES_URL = "https://nevzastava.ru/rules";
export const POSTER_URL = "https://nevzastava.ru/poster";
export const EMAIL = "nevzastavamuseum@yandex.ru";
export const EMAIL_MAILTO = "mailto:nevzastavamuseum@yandex.ru";

export const SOCIALS = typografRuFields([
  { name: { ru: "ВКонтакте", en: "VK" }, url: "https://vk.ru/nevzastava" },
  { name: { ru: "Telegram", en: "Telegram" }, url: "https://t.me/nevskaya_zastava" },
  { name: { ru: "YouTube", en: "YouTube" }, url: "https://www.youtube.com/channel/UCj9TYjk7xHYjKmU0O23zaBw/featured?view_as=subscriber" },
  { name: { ru: "Дзен", en: "Dzen" }, url: "https://dzen.ru/nevzastava" },
  { name: { ru: "MAX", en: "MAX" }, url: "https://max.ru/id7811332169_gos" },
]);

const refine = { ru: `Уточняйте по телефону ${PHONE}`, en: `Check by phone ${PHONE}` };

export const overview = typografRuFields({
  id: "overview",
  category: "overview",
  title: {
    ru: "Обзорная экскурсия по экспозиции музея",
    en: "Guided tour of the museum exposition",
  },
  age: "12+",
  duration: { ru: "1 час 15 минут", en: "1 hour 15 minutes" },
  format: { ru: "В музее", en: "In the museum" },
  schedule: {
    ru: "Сборная группа: вт–пт 17:00, сб–вс 15:00; заранее записываться не нужно",
    en: "Shared group: Tue–Fri 17:00, Sat–Sun 15:00; no booking needed",
  },
  individual: {
    ru: "Индивидуальная экскурсия для 1–3 человек по предварительной записи",
    en: "Private tour for 1–3 people by advance booking",
  },
  price: {
    ru: "Сборная группа — 300 ₽ с человека + входной билет (350 ₽ полный / 200 ₽ льготный); индивидуальная (1–3 человека) — 800 ₽ + входной билет",
    en: "Shared group — 300 RUB per person + entrance ticket (350 RUB full / 200 RUB discounted); private (1–3 people) — 800 RUB + entrance ticket",
  },
  booking: {
    ru: "Сборная группа — без записи; индивидуальная — по телефону +7 (812) 362-18-10",
    en: "Shared group — no booking; private — by phone +7 (812) 362-18-10",
  },
  meetingPoint: null,
  teaser: {
    ru: "За 1 час 15 минут вы пройдёте по всем разделам экспозиции: от истории деревянного дома 1894 года и звучащих витрин заводов до мемориальной комнаты рабочего Шелгунова и архитектуры Невского района XX века.",
    en: "In 1 hour 15 minutes you will walk through all the sections of the exposition: from the history of the 1894 wooden house and the sounding factory displays to the memorial room of the worker Shelgunov and the architecture of the Nevsky district of the 20th century.",
  },
  description: {
    ru: [
      "«Дом на Ново-Александровской» — история жилого дома и музея, открытого в 1967 году; тактильные карты, макет домика, наушники, видеоэкраны, воспоминания жителей, архивные видеорепортажи и интервью.",
      "«Промышленность Невской заставы» — заводская улица, лавочки-склады, продукция, документы об условиях труда и зарплатах, озвученные воспоминания рабочих, звуки фабрик.",
      "Иммерсивная экспозиция-квест «Следствие ведут…» — роль жандарма и поиск автора анонимной брошюры.",
      "«Легенда о героях» — Владимир Ленин и Василий Шелгунов, соотношение официальной легенды и архивных документов.",
      "Мемориальная комната Василия Шелгунова — воссозданная обстановка быта квалифицированного рабочего конца XIX века.",
      "«Дома для народа» — история жилого строительства в Невском районе в 1920–1980-е годы.",
    ],
    en: [
      "“The House on Novo-Alexandrovskaya” — the history of the dwelling house and of the museum opened in 1967; tactile maps, a house model, headphones, video screens, residents' recollections, archive newsreels and interviews.",
      "“The Industry of Nevskaya Zastava” — a factory street, shop-stores, products, documents on working conditions and wages, voiced recollections of workers, factory sounds.",
      "The immersive quest exposition “The Investigation Is On…” — playing a police officer and searching for the author of an anonymous brochure.",
      "“The Legend of the Heroes” — Vladimir Lenin and Vasily Shelgunov, the official legend versus archive documents.",
      "The memorial room of Vasily Shelgunov — a recreated living environment of a skilled late-19th-century worker.",
      "“Houses for the People” — the history of housing construction in the Nevsky district in the 1920s–1980s.",
    ],
  },
  /* Короткие подписи для спойлера «Программа экскурсии»: название раздела и пояснение */
  sections: {
    ru: [
      ["«Дом на Ново-Александровской»", "история здания 1894 года и тактильные макеты"],
      ["«Промышленность Невской заставы»", "звучащие витрины-склады, фарфор и заводы"],
      ["«Квест „Следствие ведут…“»", "расследование дела о подпольной брошюре XIX века"],
      ["«Легенда о героях»", "архивная правда о Ленине и рабочем Шелгунове"],
      ["«Комната Василия Шелгунова»", "подлинный быт рабочего конца XIX века"],
      ["«Дома для народа»", "как строился и менялся Невский район в XX веке"],
    ],
    en: [
      ["“The House on Novo-Alexandrovskaya”", "1894 building history and tactile models"],
      ["“The Industry of Nevskaya Zastava”", "sounding shop-window stores, porcelain and factories"],
      ["Quest “The Investigation Is On…”", "solving the 19th-century underground brochure case"],
      ["“The Legend of the Heroes”", "archival truth about Lenin and worker Shelgunov"],
      ["Vasily Shelgunov’s Room", "everyday life of a late-19th-century worker"],
      ["“Houses for the People”", "how the Nevsky district was built in the 20th century"],
    ],
  },
  groupPrices: {
    ru: "Обзорная экскурсия для организованной группы от 4 до 15 человек — 300 ₽ с человека; для общеобразовательных учреждений до 30 человек — 200 ₽ с человека. Условия уточняйте по телефону 362-18-10.",
    en: "Guided tour for an organized group of 4–15 people — 300 RUB per person; for schools up to 30 people — 200 RUB per person. Conditions: check by phone 362-18-10.",
  },
});

export const walking = typografRuFields([
  {
    id: "levinson",
    title: { ru: "«Перспектива Левинсона»", en: "“Levinson’s Perspective”" },
    about: {
      ru: "Архитектура Ленинграда 1930–1960-х, Евгений Левинсон, здание Володарского райсовета, жилмассив на Ивановской улице, первые в Ленинграде экспериментальные крупнопанельные кварталы у Ивановского карьера. Экскурсовод — кандидат искусствоведения Александра Шанявская.",
      en: "Leningrad architecture of the 1930s–1960s, Evgeny Levinson, the Volodarsky District Soviet building, the housing array on Ivanovskaya Street, the first experimental large-panel quarters near the Ivanovsky quarry. Guide — Alexandra Shanyavskaya, PhD in Art History.",
    },
    cardText: {
      ru: "Архитектура Ленинграда 1930–1960-х: Володарский райсовет, жилмассив на Ивановской и первые крупнопанельные кварталы.",
      en: "Leningrad architecture of the 1930s–1960s: the Volodarsky District Soviet, the Ivanovskaya housing array and the first large-panel quarters.",
    },
    priceShort: {
      ru: "400 ₽ сборная • 5 000 ₽ группа",
      en: "400 RUB shared • 5,000 RUB group",
    },
    duration: { ru: "2 часа", en: "2 hours" },
    meetingPoint: {
      ru: "Ст. м. «Ломоносовская», на выходе из метро",
      en: "Lomonosovskaya metro station, at the exit",
    },
  },
  {
    id: "openshemilovka",
    title: { ru: "«Открытие Щемиловки»", en: "“Discovering Shchemilovka”" },
    about: {
      ru: "Массовое жилищное строительство 1920–30-х, «новый быт», первые жильцы, Щемиловка, конструктивистский жилмассив на Фарфоровской улице.",
      en: "Mass housing construction of the 1920s–30s, the “new everyday life”, the first residents, Shchemilovka, the constructivist housing array on Farforovskaya Street.",
    },
    cardText: {
      ru: "Массовое жильё 1920–30-х, «новый быт» и первые жильцы Щемиловки; конструктивистский жилмассив на Фарфоровской.",
      en: "Mass housing of the 1920s–30s, the “new everyday life” and the first residents of Shchemilovka; the constructivist array on Farforovskaya.",
    },
    priceShort: {
      ru: "400 ₽ сборная • 5 000 ₽ группа",
      en: "400 RUB shared • 5,000 RUB group",
    },
    duration: { ru: "2 часа", en: "2 hours" },
    meetingPoint: {
      ru: "Пересечение улиц Бабушкина и Фарфоровской, у Церкви Святейшего сердца Иисуса",
      en: "The crossing of Babushkina and Farforovskaya streets, by the Sacred Heart of Jesus Church",
    },
  },
  {
    id: "raion",
    title: { ru: "«Район без излишеств»", en: "“A District Without Excesses”" },
    about: {
      ru: "Рост Невского района в 1960-х, первые панельные дома и экспериментальные кварталы, архитекторы и инженеры; как отличать дома разных серий.",
      en: "The growth of the Nevsky district in the 1960s, the first panel houses and experimental quarters, architects and engineers; how to tell apart houses of different series.",
    },
    cardText: {
      ru: "Рост района в 1960-х: первые панельные дома, экспериментальные кварталы и то, как отличать серии.",
      en: "The district’s growth in the 1960s: the first panel houses, experimental quarters and how to tell the series apart.",
    },
    priceShort: {
      ru: "400 ₽ сборная • 5 000 ₽ группа",
      en: "400 RUB shared • 5,000 RUB group",
    },
    duration: null,
    meetingPoint: {
      ru: "У входа в парк им. Бабушкина на пересечении с ул. Фарфоровской и ул. Бабушкина",
      en: "By the entrance of the Babushkin Park at the crossing of Farforovskaya and Babushkina streets",
    },
  },
  {
    id: "jenskiyvopros",
    title: { ru: "«Женский вопрос за Невской заставой»", en: "“The Women’s Question Behind Nevskaya Zastava”" },
    about: {
      ru: "Женское образование и труд до и после революции; биографии первых в России учительниц, художниц, скульпторов и архитекторов.",
      en: "Women's education and work before and after the revolution; biographies of Russia's first female teachers, artists, sculptors and architects.",
    },
    cardText: {
      ru: "Женское образование и труд до и после революции; биографии первых в России учительниц, художниц и архитекторов.",
      en: "Women’s education and work before and after the revolution; biographies of Russia’s first female teachers, artists and architects.",
    },
    priceShort: {
      ru: "400 ₽ сборная • 5 000 ₽ группа",
      en: "400 RUB shared • 5,000 RUB group",
    },
    duration: { ru: "2 часа", en: "2 hours" },
    meetingPoint: null,
  },
  {
    id: "domdlyanaroda",
    title: { ru: "«Дома для народа. Правый берег»", en: "“Houses for the People. The Right Bank”" },
    about: {
      ru: "Восемь сооружений и ансамблей конца XIX — начала XXI века на правом берегу Невы: от эклектики и модерна к конструктивизму, типовым панельным кварталам и дому XXI века.",
      en: "Eight structures and ensembles of the late 19th – early 21st century on the right bank of the Neva: from eclecticism and Art Nouveau to constructivism, standard panel quarters and a house of the 21st century.",
    },
    cardText: {
      ru: "Восемь сооружений правого берега Невы: от эклектики и модерна до конструктивизма и панельных кварталов.",
      en: "Eight structures on the right bank of the Neva: from eclecticism and Art Nouveau to constructivism and panel quarters.",
    },
    priceShort: {
      ru: "400 ₽ сборная • 5 000 ₽ группа",
      en: "400 RUB shared • 5,000 RUB group",
    },
    duration: null,
    meetingPoint: null,
  },
  {
    id: "staryidom",
    title: { ru: "«Старый дом на Палевском»", en: "“The Old House on Palevsky”" },
    about: {
      ru: "Места детства Ольги Берггольц за Невской заставой: где она жила, училась, писала первые стихи; каким был район сто лет назад.",
      en: "Olga Bergholz's childhood places behind Nevskaya Zastava: where she lived, studied and wrote her first poems; what the district looked like a hundred years ago.",
    },
    cardText: {
      ru: "Места детства Ольги Берггольц за Невской заставой: где она жила, училась и писала первые стихи.",
      en: "Olga Bergholz’s childhood places behind Nevskaya Zastava: where she lived, studied and wrote her first poems.",
    },
    priceShort: {
      ru: "400 ₽ сборная • 5 000 ₽ группа",
      en: "400 RUB shared • 5,000 RUB group",
    },
    duration: { ru: "1 час 15 минут", en: "1 hour 15 minutes" },
    meetingPoint: null,
  },
  {
    id: "skolkozubov",
    title: {
      ru: "Пешеходный челлендж «1942. Сколько зубов у львов?»",
      en: "Walking challenge “1942. How Many Teeth Do the Lions Have?”",
    },
    challenge: true,
    about: {
      ru: "Маршрут блокадницы Лидии Петровны Гусевой, которая ребёнком прошла 8 километров весной 1942 года в поисках мамы; история блокадной Невской заставы, местные достопримечательности и подсчёт зубов сторожевых львов района.",
      en: "The route of Lidiya Petrovna Guseva, a siege survivor who, as a child, walked 8 kilometres in the spring of 1942 looking for her mother; the history of besieged Nevskaya Zastava, local landmarks and counting the teeth of the district's guardian lions.",
    },
    cardText: {
      ru: "Маршрут блокадницы Лидии Гусевой: 8 километров весной 1942 года, история заставы и счёт зубов сторожевых львов.",
      en: "The route of siege survivor Lidiya Guseva: 8 kilometres in spring 1942, the history of the outpost and counting the guardian lions’ teeth.",
    },
    priceShort: {
      ru: "4 000 ₽ за группу до 30 человек",
      en: "4,000 RUB per group up to 30 people",
    },
    duration: { ru: "3 часа", en: "3 hours" },
    meetingPoint: null,
  },
  {
    id: "rabochayaokraina",
    title: { ru: "«Народные развлечения рабочей окраины»", en: "“Popular Entertainments of a Working Outskirts”" },
    about: {
      ru: "Парк им. Бабушкина и его окрестности: как появился и сохранился зелёный островок в промышленном районе; чем развлекали рабочий люд на рубеже XIX–XX веков; трактиры, портерные, кабаки и трезвые альтернативы заводчиков.",
      en: "The Babushkin Park and its surroundings: how a green islet appeared and survived in an industrial district; how workers were entertained at the turn of the 19th–20th centuries; taverns, porter houses, dram shops and the owners' sober alternatives.",
    },
    cardText: {
      ru: "Парк им. Бабушкина и рабочая окраина рубежа XIX–XX веков: трактиры, портерные и трезвые альтернативы заводчиков.",
      en: "Babushkin Park and the working outskirts at the turn of the 19th–20th centuries: taverns, porter houses and the owners’ sober alternatives.",
    },
    priceShort: {
      ru: "400 ₽ сборная • 5 000 ₽ группа",
      en: "400 RUB shared • 5,000 RUB group",
    },
    duration: { ru: "1 час", en: "1 hour" },
    meetingPoint: {
      ru: "У входа в парк им. Бабушкина со стороны пр. Обуховской Обороны",
      en: "By the entrance of the Babushkin Park from Obukhovskoy Oborony avenue",
    },
  },
]);

export const walkingCommon = typografRuFields({
  season: { ru: "май–сентябрь", en: "May–September" },
  age: "12+",
  price: {
    ru: "400 ₽ с человека в сборной группе; 5000 ₽ для организованной группы до 15 человек по предварительной записи; 5000 ₽ для организованной группы из общеобразовательного учреждения до 30 человек по предварительной записи",
    en: "400 RUB per person in a shared group; 5,000 RUB for an organized group up to 15 people by advance booking; 5,000 RUB for a school group up to 30 people by advance booking",
  },
  challengePrice: {
    ru: "4000 ₽ за группу до 30 человек",
    en: "4,000 RUB per group up to 30 people",
  },
  refine,
  order: {
    ru: `Как заказать маршрут для группы: телефон +7 (812) 362-18-10; для семи маршрутов — 5000 ₽ на группу; для челленджа — 4000 ₽ за группу до 30 человек. Сезон май–сентябрь.`,
    en: `How to book a route for a group: phone +7 (812) 362-18-10; for seven routes — 5,000 RUB per group; for the challenge — 4,000 RUB per group up to 30 people. Season May–September.`,
  },
  intro: {
    ru: "Регулярные сборные прогулки проходят с мая по сентябрь (400 ₽ с человека), а по предварительной записи для организованных групп маршруты доступны круглый год (5 000 ₽ за группу до 15 человек). Также проводим пешеходную квест-экскурсию (450 ₽ в сборной группе / 5 500 ₽ для группы). Запись по телефону +7 (812) 362-18-10.",
    en: "Regular shared walking tours run from May to September (400 RUB per person), and by advance booking for organized groups the routes are available all year round (5,000 RUB per group up to 15 people). We also offer a walking quest-tour (450 RUB in a shared group / 5,500 RUB for a group). Book by phone +7 (812) 362-18-10.",
  },
  questNote: {
    ru: "Также проводится пешеходная квест-экскурсия: 450 ₽ с человека в сборной группе; 5500 ₽ для организованной группы до 15 человек; 5500 ₽ для общеобразовательного учреждения до 30 человек. Маршрут и время проведения уточняйте по телефону +7 (812) 362-18-10.",
    en: "A walking quest-tour is also available: 450 RUB per person in a shared group; 5,500 RUB for an organized group up to 15 people; 5,500 RUB for a school up to 30 people. Check the route and time by phone +7 (812) 362-18-10.",
  },
});

export const kids = typografRuFields([
  {
    id: "vperednazavod",
    title: { ru: "«Вперёд — на завод»", en: "“Onward — to the Factory”" },
    age: { ru: "8–11 лет", en: "8–11 years" },
    duration: { ru: "1 час", en: "1 hour" },
    group: { ru: "До 8 человек", en: "Up to 8 people" },
    price: {
      ru: "Сборная группа — 500 ₽ с человека, без льгот; организованная группа — 400 ₽ с человека",
      en: "Shared group — 500 RUB per person, no discounts; organized group — 400 RUB per person",
    },
    features: {
      ru: "В музее. О кирпичниках, ткацком станке, печати игральных карт, литейщиках и их работах в Петербурге.",
      en: "In the museum. About brickmakers, a weaving loom, playing-card printing, foundry workers and their work in Saint Petersburg.",
    },
    cardText: {
      ru: "О кирпичниках, ткацком станке, печати игральных карт и литейщиках — в музее.",
      en: "About brickmakers, a weaving loom, playing-card printing and foundry workers — in the museum.",
    },
    priceShort: {
      ru: "500 ₽ сборная • 400 ₽ группа",
      en: "500 RUB shared • 400 RUB group",
    },
  },
  {
    id: "mylnayaistoria",
    title: { ru: "«Мыльная история»", en: "“A Soapy Story”" },
    age: { ru: "8–11 лет", en: "8–11 years" },
    duration: { ru: "1 час", en: "1 hour" },
    group: { ru: "До 8 человек", en: "Up to 8 people" },
    price: {
      ru: "Сборная группа — 500 ₽ с человека, без льгот; организованная группа — 400 ₽ с человека",
      en: "Shared group — 500 RUB per person, no discounts; organized group — 400 RUB per person",
    },
    features: {
      ru: "В музее. История мыла за Невской заставой; задания и создание собственного куска мыла.",
      en: "In the museum. The history of soap behind Nevskaya Zastava; tasks and making your own bar of soap.",
    },
    cardText: {
      ru: "История мыла за Невской заставой: задания и создание собственного куска мыла.",
      en: "The history of soap behind Nevskaya Zastava: tasks and making your own bar of soap.",
    },
    priceShort: {
      ru: "500 ₽ сборная • 400 ₽ группа",
      en: "500 RUB shared • 400 RUB group",
    },
  },
  {
    id: "bludechko",
    title: { ru: "«О блюдечке с золотой каемочкой»", en: "“About a Saucer with a Golden Rim”" },
    age: { ru: "9–12 лет", en: "9–12 years" },
    duration: { ru: "1 час", en: "1 hour" },
    group: { ru: "До 8 человек", en: "Up to 8 people" },
    price: {
      ru: "Сборная группа — 500 ₽ с человека, без льгот; организованная группа — 400 ₽ с человека",
      en: "Shared group — 500 RUB per person, no discounts; organized group — 400 RUB per person",
    },
    features: {
      ru: "В музее. О Фарфоровом заводе и «белом золоте»; роспись круглого холста, имитирующего тарелку. Фарфор не расписывают.",
      en: "In the museum. About the Porcelain Factory and “white gold”; painting a round canvas imitating a plate. Porcelain itself is not painted.",
    },
    cardText: {
      ru: "О Фарфоровом заводе и «белом золоте»; роспись круглого холста, имитирующего тарелку.",
      en: "About the Porcelain Factory and “white gold”; painting a round canvas imitating a plate.",
    },
    priceShort: {
      ru: "500 ₽ сборная • 400 ₽ группа",
      en: "500 RUB shared • 400 RUB group",
    },
  },
  {
    id: "poidemgul",
    title: {
      ru: "Исследователь\u00ADская прогулка «Пойдем погуляем»",
      en: "Research walk “Let’s Go for a Stroll”",
    },
    age: { ru: "5–8 лет", en: "5–8 years" },
    duration: { ru: "Примерно 2 часа", en: "About 2 hours" },
    group: null,
    price: {
      ru: "500 ₽ — семейный билет (ребёнок + взрослый); каждый дополнительный участник — 350 ₽",
      en: "500 RUB — family ticket (a child + an adult); each additional participant — 350 RUB",
    },
    features: {
      ru: "Старт у ст. м. «Пролетарская», завершение в музее. Прогулка по кварталу, чаепитие, создание альбома впечатлений.",
      en: "Starts at Proletarskaya metro station, ends at the museum. A walk around the block, a tea party, making an album of impressions.",
    },
    cardText: {
      ru: "Прогулка по кварталу от «Пролетарской» до музея: чаепитие и альбом впечатлений.",
      en: "A walk around the block from Proletarskaya to the museum: a tea party and an album of impressions.",
    },
    priceShort: {
      ru: "500 ₽ семейный • 350 ₽ доп. участник",
      en: "500 RUB family • 350 RUB extra participant",
    },
  },
  {
    id: "novygod",
    title: { ru: "«Как собрать Новый год»", en: "“How to Assemble a New Year”" },
    seasonal: true,
    season: { ru: "8 декабря — конец января", en: "December 8 – end of January" },
    age: { ru: "7–11 лет", en: "7–11 years" },
    duration: { ru: "45 минут", en: "45 minutes" },
    group: {
      ru: "От 15 до 30 детей (делится на 2 части)",
      en: "From 15 to 30 children (split into 2 parts)",
    },
    price: {
      ru: "400 ₽ с человека; 2 взрослых сопровождающих — бесплатно",
      en: "400 RUB per person; 2 adult accompanying persons — free",
    },
    features: {
      ru: "В музее. Для школьных классов. Запись по телефону 362-18-10 в рабочее время музея.",
      en: "In the museum. For school classes. Booking by phone 362-18-10 during the museum's working hours.",
    },
    cardText: {
      ru: "Новогодняя программа для школьных классов: собрать праздник по частям — в музее.",
      en: "A New Year program for school classes: assembling the holiday piece by piece — in the museum.",
    },
    priceShort: {
      ru: "400 ₽ с человека • 2 сопровождающих бесплатно",
      en: "400 RUB per person • 2 accompanying adults free",
    },
  },
]);

export const kidsCommon = typografRuFields({
  scheduleNote: {
    ru: "Музейные программы — в музее; «Пойдем погуляем» начинается у метро и заканчивается в музее.",
    en: "Museum programs take place in the museum; “Let’s Go for a Stroll” starts at the metro and ends at the museum.",
  },
  pricesNote: {
    ru: "Для сборных групп (по расписанию афиши) — 500 ₽ с человека; для организованных групп (до 8 человек) — 400 ₽ с человека. Дату ближайшего занятия и наличие мест уточняйте по телефону +7 (812) 362-18-10.",
    en: "For shared groups (per the events schedule) — 500 RUB per person; for organized groups (up to 8 people) — 400 RUB per person. Check the next session date and availability by phone +7 (812) 362-18-10.",
  },
});

/* Блок «Как записаться» (/programs): три компактные карточки вместо
   длинной таблицы (PRD 9.7–9.8); формулировки — из подтверждённых
   данных официального прайса и правил записи. */
export const bookingCards = typografRuFields({
  note: {
    ru: "Входит ли входной билет в стоимость групповой программы, уточняйте при записи по телефону +7 (812) 362-18-10.",
    en: "Whether the entrance ticket is included in the group program price — check when booking by phone +7 (812) 362-18-10.",
  },
  cards: [
    {
      id: "shared",
      title: {
        ru: "Сборные и индивидуальные визиты",
        en: "Shared and private visits",
      },
      rows: {
        ru: [
          { label: "Обзорные экскурсии: вт–пт 17:00, сб–вс 15:00, без записи", price: "300 ₽ с человека + входной билет" },
          { label: "Индивидуальная экскурсия (1–3 человека), по предварительной записи", price: "800 ₽ + входной билет" },
          { label: "Сборные пешеходные маршруты (май–сентябрь) и детские программы, по расписанию музея", price: "400–500 ₽ с человека" },
        ],
        en: [
          { label: "Guided tours: Tue–Fri 17:00, Sat–Sun 15:00, no booking needed", price: "300 RUB per person + entrance ticket" },
          { label: "Private tour (1–3 people), by advance booking", price: "800 RUB + entrance ticket" },
          { label: "Shared walking routes (May–September) and children's programs, per the museum schedule", price: "400–500 RUB per person" },
        ],
      },
    },
    {
      id: "groups",
      title: {
        ru: "Организованным группам (до 15 человек)",
        en: "Organized groups (up to 15 people)",
      },
      note: {
        ru: "Запись по телефону +7 (812) 362-18-10 на удобные дату и время.",
        en: "Book by phone +7 (812) 362-18-10 for a convenient date and time.",
      },
      rows: {
        ru: [
          { label: "Обзорная экскурсия по музею", price: "300 ₽ с человека" },
          { label: "Пешеходные маршруты", price: "5 000 ₽ за группу" },
          { label: "Квест-экскурсия", price: "5 500 ₽" },
          { label: "Детские программы", price: "400 ₽ с человека" },
        ],
        en: [
          { label: "Guided museum tour", price: "300 RUB per person" },
          { label: "Walking routes", price: "5,000 RUB per group" },
          { label: "Quest tour", price: "5,500 RUB" },
          { label: "Children's programs", price: "400 RUB per person" },
        ],
      },
    },
    {
      id: "schools",
      title: {
        ru: "Школьным классам (до 30 человек)",
        en: "For school classes (up to 30 people)",
      },
      note: {
        ru: "Специальные условия для общеобразовательных учреждений по предварительной записи.",
        en: "Special conditions for schools by advance booking.",
      },
      rows: {
        ru: [
          { label: "Обзорная экскурсия по музею", price: "200 ₽ с человека" },
          { label: "Пешеходные маршруты и квест", price: "4 000–5 500 ₽ за класс" },
          { label: "Выездные лекции", price: "5 000 ₽" },
          { label: "Новогодняя программа «Как собрать Новый год»", price: "400 ₽ с человека, 2 сопровождающих — бесплатно" },
        ],
        en: [
          { label: "Guided museum tour", price: "200 RUB per person" },
          { label: "Walking routes and the quest", price: "4,000–5,500 RUB per class" },
          { label: "Off-site lectures", price: "5,000 RUB" },
          { label: "New Year program “How to Assemble a New Year”", price: "400 RUB per person, 2 accompanying adults — free" },
        ],
      },
    },
  ],
});
