import { typografRuFields } from "../utils/typograf.js";

/* «Архивная картотека музея» — четыре досье в блоке «О музее и миссия»
   (PRD 6.2 v2.0). Факты предоставлены музеем (без лишних союзов, тире
   и двоеточий). accent — цвет сжатой полоски/тега карточки. */

export const archiveCards = typografRuFields([
  {
    id: "house",
    accent: "navy",
    tag: { ru: "1894 год", en: "Year 1894" },
    tab: { ru: "Последний деревянный дом", en: "The last wooden house" },
    title: { ru: "Последний деревянный дом на улице", en: "The last wooden house on the street" },
    fact: {
      ru: "В 1917 году здесь стояли три таких дома. Один разобрали на дрова в блокаду, второй снесли в 1960-х, среди панелек уцелел только дом № 23. В 1894–1895 годах сюда на тайные встречи к рабочему Василию Шелгунову приходил молодой Владимир Ульянов",
      en: "In 1917 there were three such houses on this street. One was dismantled for firewood during the blockade, the second was demolished in the 1960s, and only house No. 23 survived among the tower blocks. In 1894–1895 the young Vladimir Ulyanov came here for secret meetings with the worker Vasily Shelgunov",
    },
  },
  {
    id: "shop",
    accent: "ochre",
    tag: { ru: "2 этаж", en: "2nd floor" },
    tab: { ru: "Витрины со звуком", en: "Sounding shop-windows" },
    title: { ru: "Объекты, с которыми можно взаимодействовать", en: "Objects you can interact with" },
    fact: {
      ru: "В нашем музее историю можно трогать, слушать и рассматривать. На втором этаже витрины сделаны как старая лавка-склад, створки которой при открытии наполняют зал шумом старинных заводов. Рядом с редким фарфором и вещами семьи Яковлевых мы разместили тактильные копии заводского кирпича, сукна и предметов быта, рельефные карты Невского района и разборный макет здания музея",
      en: "In our museum you can touch, listen to and look at history. On the second floor the shop-windows are made as an old shop-store, whose shutters fill the hall with the noise of old-time factories when opened. Next to the rare porcelain and belongings of the Yakovlev family we have placed tactile copies of factory bricks, broadcloth and everyday objects, relief maps of the Nevsky district and a disassemblable model of the museum building",
    },
  },
  {
    id: "brochure",
    accent: "primary",
    tag: { ru: "Фонды МНЗ", en: "MNZ collections" },
    tab: { ru: "24 000 вещей и детектив", en: "24,000 objects and a detective story" },
    title: { ru: "24 000 вещей и детектив про жандармов", en: "24,000 objects and a detective story about gendarmes" },
    fact: {
      ru: "В фондах собрано около 24 000 предметов, от гвоздей завода «Невгвоздь» и дореволюционных открыток до рабочих рапортов. Прямо в залах можно пройти квест «Следствие ведут…». Расследуйте дело о подпольной брошюре конца XIX века, вычислите участников кружка и уйдите от жандармов",
      en: "The collections hold about 24,000 objects, from nails of the Nev-gvozd factory and pre-revolutionary postcards to workers' reports. Right in the halls you can take the quest “The Investigation Is On…”. Investigate the case of an underground brochure of the late 19th century, identify the circle's members and escape the gendarmes",
    },
  },
  {
    id: "history",
    accent: "ink",
    tag: { ru: "с 1967 года", en: "Since 1967" },
    tab: { ru: "Музей, созданный жителями", en: "A museum created by residents" },
    title: { ru: "Музей, который создали сами жители", en: "A museum created by the residents themselves" },
    fact: {
      ru: "В 1967 году музей открыли не по приказу сверху. Его создали сами рабочие местных заводов и старожилы. Они приносили из дома семейные альбомы, инструменты и посуду. Эта традиция жива до сих пор. Музей продолжает пополнять фонды личными архивами петербуржцев и вместе с жителями исследует современный Невский район",
      en: "In 1967 the museum was opened not by an order from above. It was created by the workers of local factories and old residents themselves. They brought family albums, tools and dishes from home. The tradition is alive to this day. The museum keeps adding personal archives of Petersburgers to its collections and, together with residents, explores the modern Nevsky district",
    },
  },
]);
