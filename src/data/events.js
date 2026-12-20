import { typografRuFields } from "../utils/typograf.js";

/* События афиши — только подтверждённые данные на 14.12.2026 (PRD 10.5).
   Фильтрация предстоящих — по московскому времени (PRD 10.4). */

const BUY_URL = "https://vmuzey.com/museum/muzey-nevskaya-zastava";
const PHONE_TEL = "tel:+78123621810";

export const regularTour = typografRuFields({
  id: "regular-overview",
  schedule: { ru: "Постоянно: вт–пт 17:00, сб–вс 15:00", en: "Regular: Tue–Fri 17:00, Sat–Sun 15:00" },
  title: { ru: "Обзорная экскурсия по экспозиции для сборных групп", en: "Guided tour of the exposition for shared groups" },
  age: "12+",
  price: { ru: "300 ₽ + входной билет (350 / 200 ₽)", en: "300 RUB + entrance ticket (350 / 200 RUB)" },
  venue: { ru: "Музей; запись не нужна", en: "The museum; no booking needed" },
  poster: "/afisha/afisha-4.jpg", /* обложка декабрьского расписания: дом на Ново-Александровской, 23 */
});

export const events = typografRuFields([
  {
    id: "lecture-markets",
    title: { ru: "Лекция «Нормально и криминально: как устроены рынки окраины»", en: "Lecture “Normal and Criminal: How Outskirts Markets Work”" },
    slots: [{ date: "2026-12-17", times: ["18:30"] }],
    age: null,
    price: { ru: "Бесплатно", en: "Free" },
    venue: { ru: "Библиотека Салтыкова-Щедрина (вне музея)", en: "Saltykov-Shchedrin Library (off-site)" },
    description: {
      ru: "Лекция из расписания декабря музея «Невская застава».",
      en: "A lecture from the December schedule of the Nevskaya Zastava museum.",
    },
    cta: null, /* запись в расписании не указана — кнопки нет */
    sourceUrl: "https://nevzastava.ru/tpost/7yke909z41-raspisanie-na-dekabr", /* официальное расписание на декабрь (PRD 10.1) */
    poster: "/afisha/afisha-3.jpg", /* обложка поста: рынок Правобережный — тема лекции */
  },
  {
    id: "shuba-elka",
    title: { ru: "Новогодняя музейная программа «Шуба, ёлка, 2 стола»", en: "New Year museum program “A Fur Coat, a Tree, 2 Tables”" },
    slots: [
      { date: "2026-12-19", times: ["15:00", "17:00"] },
      { date: "2026-12-20", times: ["12:00", "15:00"] },
      { date: "2026-12-26", times: ["12:00", "15:00", "17:00"] },
      { date: "2026-12-27", times: ["12:00", "15:00", "17:00"] },
      { date: "2027-01-05", times: null }, /* время на сайте не указано */
      { date: "2027-01-06", times: null },
      { date: "2027-01-08", times: null },
    ],
    age: "12+",
    price: { ru: "500 ₽", en: "500 RUB" },
    venue: { ru: "Музей; билеты на vmuzey.com в разделе «События»", en: "The museum; tickets at vmuzey.com, “Events” section" },
    description: {
      ru: "Группам 5–8 человек возможна индивидуальная дата и время по телефону 362-18-10.",
      en: "Groups of 5–8 people can arrange an individual date and time by phone 362-18-10.",
    },
    cta: { kind: "buy", url: BUY_URL, label: { ru: "Купить билет", en: "Buy a ticket" } },
    poster: "/afisha/013aa366-57a0-4547-87be-0f5302622c01.png", /* новый постер новогодней программы */
  },
  {
    id: "kak-sobrat-novygod",
    title: { ru: "Программа для школьных классов «Как собрать Новый год»", en: "School-class program “How to Assemble a New Year”" },
    slots: [{ date: "2026-12-08", dateEnd: "2027-01-31", times: null }], /* по записи */
    age: { ru: "7–11 лет", en: "7–11 years" },
    price: { ru: "400 ₽ с человека; 2 взрослых сопровождающих — бесплатно", en: "400 RUB per person; 2 adult accompanying persons — free" },
    venue: { ru: "Музей; запись по телефону 362-18-10 в рабочее время музея", en: "The museum; booking by phone 362-18-10 during the museum's working hours" },
    description: {
      ru: "45 минут; группа 15–30 детей (делится на 2 части). Сезон: 8 декабря — конец января.",
      en: "45 minutes; a group of 15–30 children (split into 2 parts). Season: December 8 – end of January.",
    },
    cta: { kind: "phone", url: PHONE_TEL, label: { ru: "Записаться по телефону", en: "Book by phone" } },
    poster: "/afisha/1860bfa0-b32e-46ac-980c-82fb415bef09.png", /* новый постер программы «Как собрать Новый год» */
  },
]);

/* Предстоящие события: хотя бы один слот не раньше текущей даты (МСК, UTC+3) */
function mskNow() {
  const now = new Date();
  return new Date(now.getTime() + (3 * 60 + now.getTimezoneOffset()) * 60000);
}

/* Предстоящие события: хотя бы один слот не раньше текущей даты (МСК, UTC+3).
   Для диапазонных слотов (dateEnd) предстоящим считается весь период до конца. */
function slotIsUpcoming(slot) {
  const now = mskNow();
  const end = slot.dateEnd ?? slot.date;
  const [y, m, d] = end.split("-").map(Number);
  const date = new Date(y, m - 1, d, 23, 59, 59);
  return date >= new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function upcomingEvents() {
  const now = mskNow();
  return events
    .map((e) => {
      const slots = e.slots.filter(slotIsUpcoming);
      if (slots.length === 0) return null;
      /* Если все слоты с точным временем прошли — событие всё равно
         показывается по дате; время прошедших слотов не выводится */
      const slotsWithTime = slots.filter((s) => s.times);
      const remaining = slotsWithTime.length
        ? slotsWithTime.map((s) => ({
            ...s,
            times: s.times.filter((t) => {
              const [y, m, d] = s.date.split("-").map(Number);
              const [hh, mm] = t.split(":").map(Number);
              return new Date(y, m - 1, d, hh, mm) >= now;
            }),
          }))
        : [];
      return { ...e, slots: remaining.length ? remaining : slots };
    })
    .filter(Boolean);
}
