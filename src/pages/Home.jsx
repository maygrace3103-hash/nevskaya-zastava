import { useEffect, useState } from "react";
import { Bus, Footprints, MapPin } from "lucide-react";
import { useApp, track } from "../lib/core.jsx";
import { SectionHeader, BtnLink, StampBadge, VLine } from "../components/ui.jsx";
import ArchiveCatalog from "../components/interactive/ArchiveCatalog.jsx";
import { upcomingEvents } from "../data/events.js";
import { PHONE_TEL, BUY_URL, RULES_URL } from "../data/programs.js";
import { typograf } from "../utils/typograf.js";
import { asset } from "../utils/asset.js";

/* Структура главной (PRD 6 v2.1):
   Hero → О музее (#about, алиас #museum; внутри «Ценности музея»)
   → Планируйте посещение (#visit, внутри #other и #online) → Подвал. */

const SECTION = "mx-auto max-w-[1440px] px-4 py-8 md:px-8 md:py-10";

function Section({ id, children, className = "", inner = "" }) {
  return (
    <section id={id} className={className}>
      <div className={`${SECTION} ${inner}`}>{children}</div>
    </section>
  );
}

/* ── Первый экран: плакатный слайдер-афиша (PRD 6.1 v1.2) ─────────── */

const MONTHS_RU = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
const MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const fmtDay = (d, lang) => {
  const [y, m, day] = d.split("-").map(Number);
  const text = lang === "ru" ? `${day} ${MONTHS_RU[m - 1]}` : `${day} ${MONTHS_EN[m - 1]}`;
  return lang === "ru" ? typograf(text) : text;
};
/* «19, 20, 26 и 27 декабря» / «19, 20, 26 and 27 December» — дни одной группы */
const joinDays = (days, month, lang) => {
  const list = days.map((d) => d.day);
  const monthName = lang === "ru" ? MONTHS_RU[month - 1] : MONTHS_EN[month - 1];
  const sep = lang === "ru" ? " и " : " and ";
  const head = list.slice(0, -1).join(", ");
  const text = head ? `${head}${sep}${list[list.length - 1]} ${monthName}` : `${list[0]} ${monthName}`;
  return lang === "ru" ? typograf(text) : text;
};
const eventDays = (event, lang) => {
  /* все слоты события группируются по месяцам */
  const groups = new Map();
  for (const s of event.slots) {
    const [, m] = s.date.split("-").map(Number);
    if (!groups.has(m)) groups.set(m, []);
    groups.get(m).push({ day: Number(s.date.split("-")[2]), time: s.times?.[0] });
  }
  const text = [...groups.entries()].map(([m, days]) => joinDays(days, m, lang)).join(lang === "ru" ? "; " : "; ");
  return lang === "ru" ? typograf(text) : text;
};

function buildSlides(t, lang) {
  const up = upcomingEvents();
  const ev = (id) => up.find((e) => e.id === id);
  const slides = [];

  const shuba = ev("shuba-elka");
  if (shuba) {
    slides.push({
      id: "event",
      kicker: t("home.hero.slider.kickers.event"),
      title: shuba.title[lang],
      desc: shuba.description[lang],
      metas: [
        eventDays(shuba, lang),
        shuba.age ?? "",
        shuba.price[lang] ?? shuba.price,
      ].filter(Boolean),
      cta: { to: BUY_URL, label: t("nav.buy"), kind: "primary" },
      poster: shuba.poster,
    });
  }

  const lecture = ev("lecture-markets");
  if (lecture) {
    const s = lecture.slots[0];
    const when = s.times?.[0] ? `${fmtDay(s.date, lang)}, ${s.times[0]}` : fmtDay(s.date, lang);
    slides.push({
      id: "lecture",
      kicker: t("home.hero.slider.kickers.lecture"),
      title: lecture.title[lang],
      desc: lecture.description[lang],
      metas: [when, lecture.price[lang] ?? lecture.price, lecture.venue[lang]],
      /* запись в источнике не указана — ведём на официальную публикацию события */
      cta: { to: lecture.sourceUrl, label: t("home.hero.slider.ctaDetail"), kind: "primary" },
      poster: lecture.poster,
    });
  }

  const kids = ev("kak-sobrat-novygod");
  if (kids) {
    slides.push({
      id: "kids",
      kicker: t("home.hero.slider.kickers.kids"),
      title: t("home.hero.slider.kidsTitle"),
      desc: t("home.hero.slider.kidsDesc"),
      metas: [t("home.hero.slider.kidsDates"), ...kids.price[lang] ? [kids.price[lang]] : []],
      /* единственное главное действие слайда — красная кнопка (контур — только для пары кнопок рядом) */
      cta: { to: kids.cta.url, label: kids.cta.label[lang], kind: "primary" },
      poster: kids.poster,
    });
  }

  return slides;
}

function Hero() {
  const { t, lang } = useApp();
  const slides = buildSlides(t, lang);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (idx >= slides.length) setIdx(0);
  }, [slides.length, idx]);

  const go = (d) => setIdx((i) => (i + d + slides.length) % slides.length);
  const slide = slides[idx] || slides[0];
  if (!slide) return null;

  const pad = (n) => String(n).padStart(2, "0");

  /* Стрелки перелистывания — одинаковые квадраты: бумага, чёрная рамка 2px и чёрная
     стрелка; hover — чёрная заливка со светлой стрелкой. Красный остаётся только
     у главных кнопок действия. */
  const arrow = "flex h-12 w-12 items-center justify-center border-2 border-ink bg-paper font-heading text-xl font-bold text-ink transition-none rounded-none hover:bg-ink hover:text-paper";

  return (
    <section
      id="afisha"
      className="relative flex min-h-screen items-center justify-center overflow-hidden border-b-2 border-ink bg-paper"
      style={{ paddingTop: "var(--header-h)" }}
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-4 py-8 md:px-6 md:py-12">
        <div role="group" aria-roledescription="carousel" aria-label={t("home.hero.slider.region")}>
          <div className="relative">
            {/* сетка выровнена по центральной оси страницы (паддинги как у шапки), блоки центрированы по общей горизонтали */}
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:items-stretch lg:gap-14">
              {/* текстовая половина слайда: на десктопе растянута по высоте постера,
                  кикер совпадает с верхним краем афиши, кнопка — с нижним */}
              <div aria-live="polite" className="flex flex-col lg:h-full lg:justify-between">
                <div>
                  <p className="stamp mb-3 text-primary">{slide.kicker}</p>
                  <h1 className="max-w-2xl text-4xl md:text-5xl">{slide.title}</h1>
                  {/* дескриптор с фирменной красной вертикальной чертой — 1–2 строки, живой и полезный */}
                  <p className="mt-4 flex max-w-xl items-stretch gap-[14px] text-base text-navy">
                    <span aria-hidden="true" className="w-[3px] shrink-0 self-stretch my-[0.25em] bg-primary" />
                    <span>{slide.desc}</span>
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {slide.metas.map((m, i) => (
                      <li key={i}>
                        <StampBadge>{m}</StampBadge>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6">
                  <BtnLink
                    to={slide.cta.to}
                    kind={slide.cta.kind}
                    className="min-w-[240px] justify-center !px-10"
                    onClick={() => (slide.cta.to === BUY_URL ? track("cta_buy_ticket_click", { place: "hero-slide" }) : undefined)}
                  >
                    {slide.cta.label}
                  </BtnLink>
                </div>
              </div>

          {/* правая половина: афиша в чёткой рамке 2px */}
              <figure className="w-full max-w-[490px] justify-self-end border-2 border-ink bg-paper">
                <img
                  src={asset(slide.poster)}
                  alt={slide.title}
                  width="1600"
                  height="1600"
                  className="relative z-10 aspect-square h-auto w-full object-cover"
                  loading={idx === 0 ? "eager" : "lazy"}
                />
              </figure>
            </div>
          </div>

          {/* нижняя панель навигации слайдера: полоски-индикаторы, счётчик и стрелки на одной линии */}
          <div className="mt-8 flex items-center gap-3 md:mt-10 md:gap-6">
            <div className="flex items-center gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIdx(i)}
                  aria-label={typograf(`${t("home.hero.slider.counter").replace("{i}", i + 1).replace("{n}", slides.length)}: ${t(`home.hero.slider.tabs.${s.id}`).name}`)}
                  aria-current={i === idx ? "true" : undefined}
                  className="flex h-8 items-center px-0.5"
                >
                  <span aria-hidden="true" className={`h-1 w-8 md:w-12 ${i === idx ? "bg-primary" : "bg-ink/25 hover:bg-ink/50"}`} />
                </button>
              ))}
            </div>
            <div className="ml-auto flex items-center gap-3 md:gap-4">
              <p className="font-heading text-base font-bold text-ink" aria-hidden="true">
                {pad(idx + 1)}&nbsp;<span className="text-ink/40">/&nbsp;{pad(slides.length)}</span>
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={t("home.hero.slider.prev")}
                  className={arrow}
                >
                  <span aria-hidden="true">←</span>
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={t("home.hero.slider.next")}
                  className={arrow}
                >
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── О музее и миссия + «Архивная картотека музея» (PRD 6.2 v1.9) ─── */

function MuseumSection() {
  const { t } = useApp();

  return (
    <Section id="about" className="relative">
      {/* якорь-алиас для старых ссылок /#museum — на ту же секцию «О музее» */}
      <span id="museum" data-anchor aria-hidden="true" className="absolute left-0 top-0 block h-px w-px" />
      {/* верх: высота пары задаётся фото (aspect 3:2); миссия — сразу под заголовком, отступ 36px */}
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <SectionHeader title={t("home.museum.title")} tight />
          <div className="mt-[36px] lg:mt-[90px]">
            <h3 className="subhead text-navy">{t("home.museum.missionLabel")}</h3>
            <div className="mt-3">
              <VLine>{t("home.museum.mission")}</VLine>
            </div>
          </div>
        </div>

        <figure className="aspect-[1680/1119] border-2 border-ink bg-paper">
          <img
            src={asset("/museum.jpg")}
            alt={t("home.museum.photoAlt")}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </figure>
      </div>

      {/* низ: «Архивная картотека музея» — горизонтальный аккордеон */}
      <div className="mt-10">
        <h3 className="text-xl md:text-2xl">{t("home.museum.windowsTitle")}</h3>
        <p className="service mt-2 text-base text-ink/60">{t("home.museum.windowsLead")}</p>
        <div className="mt-4">
          <ArchiveCatalog />
        </div>
      </div>
    </Section>
  );
}

function Visit() {
  const { t } = useApp();
  return (
    <Section id="visit" className="border-t-2 border-ink">
      <SectionHeader title={t("home.visit.title")} lead={t("home.visit.lead")} />
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* левая часть: билеты + режим работы — контрастные плоскости без рамок */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="bg-ochre p-6 md:p-8">
            <h3 className="subhead text-navy">{t("home.visit.priceLabel")}</h3>
            <p className="mt-5 grid grid-cols-[165px_1fr] items-center gap-x-4">
              <span className="font-body text-4xl text-navy md:text-5xl">{t("home.visit.priceFull")}</span>
              <span className="text-base text-navy/85">{t("home.visit.priceFullLabel")}</span>
            </p>
            <p className="mt-3 grid grid-cols-[165px_1fr] items-center gap-x-4">
              <span className="font-body text-4xl text-navy md:text-5xl">{t("home.visit.priceDiscount")}</span>
              <span className="text-base text-navy/85">{t("home.visit.priceDiscountLabel")}</span>
            </p>
            <div className="mt-6">
              <BtnLink
                to={BUY_URL}
                kind="primary"
                className="w-full justify-center !border-primary !bg-primary hover:!border-primary hover:!bg-primary"
                onClick={() => track("cta_buy_ticket_click", { place: "visit" })}
              >
                {t("home.visit.ctaBuy")}
              </BtnLink>
            </div>
            <p className="mt-4">
              <BtnLink to="/visitors" kind="tertiary" className="!min-h-0 !border-0 !bg-transparent !px-0 !py-0 font-body text-sm font-bold text-navy underline underline-offset-4 hover:!text-primary">
                {t("home.visit.ctaVisitors")}
              </BtnLink>
            </p>
          </div>

          <div className="flex-1 bg-navy p-6 text-paper md:p-8">
            <h3 className="subhead text-ochre">{t("home.visit.hoursTitle")}</h3>
            <table className="mt-4 w-full text-left text-base">
              <tbody>
                {t("home.visit.hoursRows").map(([a, b], i) => (
                  <tr key={i} className="border-b border-solid border-[#F1E8D4]/20">
                    <th scope="row" className="py-2.5 font-normal">{a}</th>
                    <td className="py-2.5">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-5">
              <span className="subhead text-ochre">{t("home.visit.toursLabel")}</span>
              <span className="mt-1.5 block text-ochre">{t("home.visit.tours")}</span>
            </p>
          </div>
        </div>

        {/* правая часть: как добраться с настоящей картой */}
        <div className="flex flex-col lg:col-span-7">
          <div className="flex-1 overflow-hidden border-2 border-ink">
            <iframe
              src="https://yandex.ru/map-widget/v1/?ll=30.464891%2C59.865529&z=16&pt=30.464891,59.865529,pm2rdm"
              title={t("home.visit.mapTitle")}
              loading="lazy"
              allowFullScreen
              className="block h-full min-h-[320px] w-full border-0"
            />
          </div>

          <h3 className="subhead mt-6 text-navy">{t("home.visit.routeTitle")}</h3>
          <div className="mt-4">
            <p className="flex items-center gap-3 text-base text-ink">
              <MapPin size={20} className="flex-none text-primary" aria-hidden="true" />
              <span>{t("home.visit.address")}</span>
            </p>
            <p className="mt-2.5 flex items-center gap-3 text-base text-ink/90">
              <Footprints size={20} className="flex-none text-navy" aria-hidden="true" />
              <span>{t("home.visit.metro")}</span>
            </p>
            <p className="mt-2.5 flex items-center gap-3 text-base text-ink/90">
              <Bus size={20} className="flex-none text-primary" aria-hidden="true" />
              <span>{t("home.visit.transport")}</span>
            </p>
          </div>

          <div className="mt-auto pt-6">
            <BtnLink
              to="https://yandex.ru/maps/?rtext=~%D0%A1%D0%B0%D0%BD%D0%BA%D1%82-%D0%9F%D0%B5%D1%82%D0%B5%D1%80%D0%B1%D1%83%D1%80%D0%B3%2C%20%D0%9D%D0%BE%D0%B2%D0%BE-%D0%90%D0%BB%D0%B5%D0%BA%D1%81%D0%B0%D0%BD%D0%B4%D1%80%D0%BE%D0%B2%D1%81%D0%BA%D0%B0%D1%8F%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%2C%2023&rtt=auto"
              kind="primary"
              className="w-full justify-center md:w-auto"
              onClick={() => track("cta_route_click", { place: "visit" })}
            >
              {t("home.visit.ctaRoute")}
            </BtnLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <MuseumSection />
      <Visit />
    </>
  );
}
