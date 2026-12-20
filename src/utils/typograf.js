/* Единая утилита русской типографики: неразрывные пробелы (U+00A0)
   для коротких служебных слов, тире, чисел с единицами и ₽.
   Применяется только к русским текстам — английские строки не меняются. */

const NBSP = "\u00A0";

/* Короткие предлоги, союзы и частицы (1–3 буквы) — привязываются к следующему слову */
const SHORT_WORDS =
  "в|во|обо|к|ко|с|со|у|о|об|от|ото|до|за|из|изо|на|по|под|при|про|без|для|над|и|а|но|да|не|ни|бы|же|ли";

const SHORT_WORDS_RE = new RegExp(
  `((?<![\\p{L}\\p{N}])(?:${SHORT_WORDS}))[ \\t]+(?=[«„“"'(\\[{]?[\\p{L}\\p{N}])`,
  "giu",
);

/* Единицы измерения, месяцы и валютный символ — привязываются к числу слева */
const UNITS = [
  "₽",
  "%",
  "руб(?:\\.|лей|ля)?",
  "мм",
  "см",
  "км",
  "кг",
  "м(?![а-яёa-z])",
  "л(?![а-яёa-z])",
  "мин",
  "сек",
  "час(?:а|ов)?",
  "минут(?:а|ы)?",
  "километр(?:ов|а)?",
  "метр(?:ов|а)?",
  "лет",
  "год(?:а|у|ов|ы|ах)?",
  "человек(?:а)?",
  "детей",
  "раздел(?:а|ов)?",
  "част(?:ь|и|ей)",
  "этаж(?:а|е|ей)?",
  "мест(?:о|а)?",
  "предмет(?:ов|а)?",
  "января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря",
];

const UNITS_RE = new RegExp(
  `(\\d)[ \\t]+(?=(?:${UNITS.join("|")})(?![А-Яа-яЁёA-Za-z]))`,
  "giu",
);

/* Русская типографика для одной строки */
export function typograf(text) {
  if (typeof text !== "string" || text === "") return text;
  return (
    text
      /* тире прижимается к предыдущему слову */
      .replace(/[ \t]+—/g, `${NBSP}—`)
      /* короткое слово — к следующему слову */
      .replace(SHORT_WORDS_RE, (_, word) => word + NBSP)
      /* разряды числа не разрываются: 24 000, 5 000 */
      .replace(/(\d)[ \t]+(?=\d{3}(?!\d))/g, (_, digit) => digit + NBSP)
      /* число — к единице измерения, месяцу или ₽ */
      .replace(UNITS_RE, (_, digit) => digit + NBSP)
      /* знак номера — к числу */
      .replace(/№[ \t]+(?=\d)/g, `№${NBSP}`)
  );
}

/* Глубокое преобразование строк (словари, массивы, функции) */
export function typografDeep(value) {
  if (typeof value === "string") return typograf(value);
  if (Array.isArray(value)) return value.map(typografDeep);
  if (typeof value === "function") return (...args) => typografDeep(value(...args));
  if (value && typeof value === "object") {
    const out = {};
    for (const [key, item] of Object.entries(value)) out[key] = typografDeep(item);
    return out;
  }
  return value;
}

/* Преобразует только поля `ru` в объектах данных, не затрагивая `en` */
export function typografRuFields(value) {
  if (Array.isArray(value)) return value.map(typografRuFields);
  if (value && typeof value === "object") {
    const out = {};
    for (const [key, item] of Object.entries(value)) {
      out[key] = key === "ru" ? typografDeep(item) : typografRuFields(item);
    }
    return out;
  }
  return value;
}
