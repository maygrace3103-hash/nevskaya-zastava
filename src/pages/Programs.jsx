import { useState } from "react";
import { useApp, track, Link } from "../lib/core.jsx";
import { SectionHeader, BtnLink, StampBadge } from "../components/ui.jsx";
import { FlipProgramGrid } from "../components/Cards.jsx";
import { typograf } from "../utils/typograf.js";
import { asset } from "../utils/asset.js";
import {
  overview,
  walking,
  walkingCommon,
  kids,
  kidsCommon,
  bookingCards,
  PHONE,
  PHONE_TEL,
  BUY_URL,
  EMAIL,
  EMAIL_MAILTO,
} from "../data/programs.js";

/* Экскурсии и программы (PRD 9, редакция v5):
   первый экран с крупной супрематической композицией справа от заголовка
   → акцентный блок обзорной экскурсии (navy + фото музея)
   → каталог с фильтрами на чистых светлых карточках с тонкой рамкой
   → компактный блок «Как записаться»: 3 карточки + плашка связи. */

function Section({ id, children, className = "" }) {
  return (
    <section id={id} className={`mx-auto max-w-[1440px] px-4 py-14 md:px-6 ${className}`}>
      {children}
    </section>
  );
}

/* Геометрическая композиция 4×4 в правом крае тёмно-синей шапки:
   чистые плитки без зазоров в цветах фона (#172D49), красного (#D82D26),
   охры (#F5D08A) и угольно-чёрного (#171717). Крайние левые и верхние
   левые плитки сливаются с фоном, поэтому фигура ступенчато «вырастает»
   из шапки, а не выглядит вклеенным квадратом. */
const HERO_TILES = [
  "bg-[#172D49]", "bg-[#F5D08A]", "bg-[#172D49]", "bg-[#D82D26]",
  "bg-[#F1E8D4]", "bg-[#172D49]", "bg-[#D82D26]", "bg-[#172D49]",
  "bg-[#172D49]", "bg-[#F5D08A]", "bg-[#172D49]", "bg-[#F1E8D4]",
  "bg-[#D82D26]", "bg-[#172D49]", "bg-[#F5D08A]", "bg-[#172D49]",
];

function HeroPattern() {
  return (
    <div
      aria-hidden="true"
      className="deco-layer pointer-events-none absolute bottom-0 right-0 top-[calc(var(--header-h)+2px)] m-0 hidden aspect-square overflow-hidden border-0 p-0 lg:block"
    >
      <div className="m-0 grid h-full w-full grid-cols-4 grid-rows-4 p-0">
        {HERO_TILES.map((tone, i) => (
          <span key={i} className={`block h-full w-full ${tone}`} />
        ))}
      </div>
    </div>
  );
}

/* Главный акцентный блок страницы: обзорная экскурсия на тёмно-синей
   плоскости со светлым текстом и фотографией музея справа (PRD 9.3).
   Всё содержимое открыто сразу — без аккордеона «Подробнее». */
function OverviewCard({ program: p }) {
  const { t, lang } = useApp();
  const [programOpen, setProgramOpen] = useState(false);
  return (
    <article className="mt-5 grid grid-cols-1 overflow-hidden bg-navy text-paper lg:grid-cols-12">
      <div className="p-6 md:p-8 lg:col-span-7">
        <ul className="flex flex-wrap gap-2">
          <li><StampBadge>{typeof p.age === "string" ? p.age : p.age[lang]}</StampBadge></li>
          <li><StampBadge>{p.duration[lang]}</StampBadge></li>
          <li><StampBadge variant="red">{p.format[lang]}</StampBadge></li>
        </ul>
        <h3 className="mt-4 text-xl md:text-2xl">{p.title[lang]}</h3>
        {/* короткое живое описание тура */}
        <p className="mt-3 text-base text-paper/90">{p.teaser[lang]}</p>
        <dl className="mt-5 space-y-3 text-base">
          <div>
            <dt className="stamp text-ochre">{t("programs.overview.params.schedule")}</dt>
            <dd className="mt-1">{p.schedule[lang]}</dd>
          </div>
          <div>
            <dt className="stamp text-ochre">{t("programs.overview.params.individual")}</dt>
            <dd className="mt-1">{p.individual[lang]}</dd>
          </div>
          <div>
            <dt className="stamp text-ochre">{t("programs.overview.params.booking")}</dt>
            <dd className="mt-1">{p.booking[lang]}</dd>
          </div>
        </dl>
        <p className="mt-5 flex items-stretch gap-[14px] text-base font-bold">
          <span aria-hidden="true" className="w-[3px] shrink-0 self-stretch bg-primary" />
          <span>{p.price[lang]}</span>
        </p>
        {/* программа экскурсии — компактный спойлер, по умолчанию закрыт */}
        <div className="mt-5">
          <button
            type="button"
            aria-expanded={programOpen}
            onClick={() => {
              setProgramOpen((v) => !v);
              if (!programOpen) track("program_program_open", { id: p.id });
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-none border-2 border-paper bg-transparent px-4 font-heading text-sm font-bold uppercase text-paper transition-none hover:bg-paper hover:text-navy"
          >
            {typograf(t("programs.overview.programLabel").replace("{n}", p.description[lang].length))}
            <span aria-hidden="true">{programOpen ? "↑" : "↓"}</span>
          </button>
          {programOpen && (
            <ul className="reveal mt-4 grid grid-cols-1 gap-x-6 gap-y-3 text-base sm:grid-cols-2">
              {p.sections[lang].map(([title, note], i) => (
                <li key={i} className="flex gap-2">
                  <span aria-hidden="true" className="mt-1.5 h-2 w-2 flex-none rotate-45 bg-primary" />
                  <span>
                    <strong className="font-bold">{title}</strong>
                    {"\u00A0— "}
                    {note}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="mt-7">
          <BtnLink to={PHONE_TEL} kind="primary" onClick={() => track("program_phone_click", { id: p.id })}>
            {t("programs.ctaPhone")}
          </BtnLink>
        </div>
      </div>
      {/* фото витрины на всю высоту синего блока */}
      <div className="relative aspect-[2/3] w-full border-[1.5px] border-ink lg:col-span-5 lg:aspect-auto lg:h-full">
        <img
          src={asset("/programs/overview.jpg")}
          alt={typograf("Витрина с императорским фарфором и стеклом — часть обзорной экскурсии по экспозиции")}
          width="1120"
          height="1680"
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="lazy"
        />
      </div>
    </article>
  );
}

/* Вкладки-фильтры над каталогом: aria-pressed, счётчик формата справа
   и кнопка-переход к блоку записи внизу страницы */
function FilterBar({ filter, onChange, counts }) {
  const { t } = useApp();
  const tabs = [
    ["all", t("programs.filters.all")],
    ["museum", t("programs.filters.museum")],
    ["walking", t("programs.filters.walking")],
    ["kids", t("programs.filters.kids")],
  ];
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div role="group" aria-label={t("programs.filters.label")} className="flex flex-wrap gap-2">
        {tabs.map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            onClick={() => {
              onChange(key);
              track("programs_filter", { filter: key });
            }}
            className={`stamp inline-flex min-h-[44px] items-center gap-2 rounded-none border-2 px-4 transition-none ${
              filter === key
                ? "border-navy bg-navy text-paper"
                : "border-ink bg-transparent text-ink hover:bg-ochre"
            }`}
          >
            {label}
            <span className="opacity-60" aria-hidden="true">
              {counts[key]}
            </span>
          </button>
        ))}
      </div>
      <Link
        to="/programs#booking"
        className="stamp ml-auto inline-flex min-h-[44px] items-center gap-2 rounded-none border-2 border-ink bg-paper px-4 transition-none hover:bg-ink hover:text-paper"
        onClick={() => track("programs_to_booking_click")}
      >
        {t("programs.toBooking")} <span aria-hidden="true">↓</span>
      </Link>
    </div>
  );
}

export default function Programs() {
  const { t, lang } = useApp();
  const [filter, setFilter] = useState("all");

  /* Каталог: три формата программ */
  const groups = [
    {
      id: "overview",
      kind: "museum",
      title: t("programs.overview.title"),
      notes: null,
      cards: [overview],
    },
    {
      id: "walking",
      kind: "walking",
      title: t("programs.walking.title"),
      notes: <p className="mt-3 max-w-3xl text-base text-ink/80">{walkingCommon.intro[lang]}</p>,
      cards: walking.map((w) => ({
        ...w,
        age: walkingCommon.age,
        season: walkingCommon.season,
        format: { ru: "Пешком", en: "On foot" },
        price: w.challenge ? walkingCommon.challengePrice : walkingCommon.price,
        bookingType: "phone",
        meetingPointLabel: true,
      })),
    },
    {
      id: "kids",
      kind: "kids",
      title: t("programs.kids.title"),
      notes: <p className="mt-3 max-w-3xl text-base text-ink/80">{kidsCommon.pricesNote[lang]}</p>,
      cards: kids.map((p) => ({ ...p, bookingType: "phone" })),
    },
  ];

  const counts = {
    all: groups.reduce((n, g) => n + g.cards.length, 0),
    museum: groups[0].cards.length,
    walking: groups[1].cards.length,
    kids: groups[2].cards.length,
  };

  const visible = filter === "all" ? groups : groups.filter((g) => g.kind === filter);

  return (
    <>
      {/* Первый экран: заголовок + монолитный узел у правого края экрана */}
      <section className="relative overflow-hidden border-b-2 border-ink bg-[#172D49]" style={{ paddingTop: "var(--header-h)" }}>
        <div className="relative mx-auto max-w-[1440px] px-4 pb-10 pt-10 md:px-6">
          <h1 className="text-4xl text-paper md:text-5xl">{t("programs.h1")}</h1>
          <p className="mt-4 max-w-2xl text-base text-paper">{t("programs.lead")}</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <BtnLink to={BUY_URL} kind="primary">{t("programs.ctaBuy")}</BtnLink>
            <BtnLink
              to={PHONE_TEL}
              kind="secondary"
              className="!border-[#F1E8D4] !text-[#F1E8D4] hover:!border-[#F1E8D4] hover:!bg-[#F1E8D4] hover:!text-[#172D49]"
              onClick={() => track("program_phone_click", { from: "programs-hero" })}
            >
              {t("programs.ctaPhone")}
            </BtnLink>
          </div>
        </div>
        <HeroPattern />
      </section>

      {/* Каталог с вкладками-фильтрами; списки групп сохраняют якоря
          #overview / #walking / #kids для ссылок с других страниц */}
      <Section id="programs">
        <FilterBar filter={filter} onChange={setFilter} counts={counts} />
        {/* key={filter} — плавное обновление списка (motion.base) */}
        <div key={filter} className="reveal mt-8 space-y-12">
          {visible.map((g) => (
            <div key={g.id} id={g.id} data-anchor="">
              <h2 className="text-3xl">{g.title}</h2>
              {g.notes}
              {g.kind === "museum" ? (
                <OverviewCard program={g.cards[0]} />
              ) : (
                <FlipProgramGrid programs={g.cards} kind={g.kind} />
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Как записаться: три компактные карточки вместо длинной таблицы
          (якорь #groups сохранён для ссылок со страницы «Посетителям») */}
      <Section id="booking">
        <span id="groups" data-anchor aria-hidden="true" className="block" />
        <SectionHeader title={t("programs.booking.title")} />
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {bookingCards.cards.map((c, i) => (
            <article
              key={c.id}
              className={`flex flex-col p-5 md:p-6 ${
                i === 1 ? "bg-navy text-paper" : "bg-ochre text-ink"
              }`}
            >
              <h3 className="text-xl md:text-2xl">{c.title[lang]}</h3>
              {c.note?.[lang] && (
                <p className="mt-3 text-base leading-normal opacity-90">{c.note[lang]}</p>
              )}
              <ul className="mt-3">
                {c.rows[lang].map((r, j) => {
                  const dark = i === 1;
                  return (
                    <li
                      key={j}
                      className={`border-b py-2.5 last:border-0 ${
                        dark ? "border-[#F1E8D4]/30" : "border-[#171717]/30"
                      }`}
                    >
                      <p className="text-base leading-normal">{r.label}</p>
                      <p className={`mt-1 font-heading text-base font-bold ${dark ? "text-[#F5D08A]" : "text-[#172D49]"}`}>
                        {r.price}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>

        {/* единая плашка связи */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 bg-navy p-5 text-paper md:p-6">
          <BtnLink to={PHONE_TEL} kind="primary" onClick={() => track("program_phone_click", { from: "booking" })}>
            {t("programs.booking.ctaPhone")}
          </BtnLink>
          <a
            href={EMAIL_MAILTO}
            className="text-base text-paper underline decoration-ochre underline-offset-4 hover:text-ochre"
          >
            {EMAIL}
          </a>
        </div>

        <p className="mt-4 max-w-3xl text-base text-ink/80">{bookingCards.note[lang]}</p>
      </Section>
    </>
  );
}
