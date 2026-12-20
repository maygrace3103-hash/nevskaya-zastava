import { Link, useApp, track } from "../lib/core.jsx";
import { SectionHeader, BtnLink } from "../components/ui.jsx";
import { BUY_URL } from "../data/programs.js";

/* «Посетителям» — правила посещения и доступный музей (PRD 8.4, 8.6).
   Режим работы, цены и карта проезда живут в блоке «Планируйте посещение»
   на главной — здесь только компактная ссылка-переход к нему. */

function Section({ id, children }) {
  return (
    <section id={id} className="mx-auto max-w-[1440px] px-4 py-12 md:px-6 md:py-16">
      {children}
    </section>
  );
}

/* Авторский супрематический мотив в правом краю тёмно-синей шапки:
   крупный красный и охристый секторы круга + строгие вертикальные штрихи
   (по мотивам референсов public/patterns/, композиции pattern-10 и pattern-12).
   Строго в триаде #D82D26 / #F5D08A / #F1E8D4 на фоне #172D49 — без чёрного
   и белого; прижат к правому краю и нижней линии шапки. */
function HeroMotif() {
  return (
    <div
      aria-hidden="true"
      className="deco-layer pointer-events-none absolute bottom-0 right-0 top-[calc(var(--header-h)+2px)] m-0 hidden w-[320px] overflow-hidden border-0 p-0 lg:block xl:w-[360px]"
    >
      <svg
        viewBox="0 0 360 320"
        preserveAspectRatio="xMaxYMax slice"
        className="m-0 block h-full w-full p-0"
        aria-hidden="true"
        focusable="false"
      >
        {/* бумажный круг, кропнутый правым и верхним краями плашки */}
        <circle cx="344" cy="104" r="112" fill="#F1E8D4" />
        {/* крупный красный сектор круга в правом нижнем углу */}
        <path d="M360 320H148A212 212 0 0 1 360 108Z" fill="#D82D26" />
        {/* охристый сектор внутри красного */}
        <path d="M360 320H236A124 124 0 0 1 360 196Z" fill="#F5D08A" />
        {/* строгие вертикальные штрихи */}
        <rect x="46" y="188" width="14" height="132" fill="#F1E8D4" />
        <rect x="70" y="112" width="24" height="208" fill="#F1E8D4" />
        <rect x="104" y="216" width="12" height="104" fill="#F5D08A" />
        <rect x="126" y="150" width="16" height="170" fill="#F1E8D4" />
        <circle cx="118" cy="64" r="24" fill="#D82D26" />
      </svg>
    </div>
  );
}

export default function Visitors() {
  const { t } = useApp();
  const buyTrack = () => track("cta_buy_ticket_click", { place: "visitors" });

  const rules = t("visitors.rules.cards");
  const env = t("visitors.accessibility.blocks.environment");
  const support = t("visitors.accessibility.blocks.support");

  return (
    <>
      {/* Тёмно-синяя шапка страницы в едином стиле с /programs:
          крупный заголовок → короткий подзаголовок → кнопки */}
      <section className="relative overflow-hidden border-b-2 border-ink bg-[#172D49]" style={{ paddingTop: "var(--header-h)" }}>
        <div className="relative mx-auto max-w-[1440px] px-4 pb-10 pt-10 md:px-6 lg:pr-[340px] xl:pr-[390px]">
          <div className="max-w-3xl">
            <h1 className="text-4xl text-paper md:text-5xl">{t("visitors.h1")}</h1>
            <p className="mt-4 max-w-2xl text-base leading-normal text-paper">{t("visitors.lead")}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <BtnLink to={BUY_URL} kind="primary" onClick={buyTrack}>
                {t("visitors.ctaBuy")}
              </BtnLink>
              <Link
                to="/#visit"
                className="inline-flex min-h-[44px] items-center font-heading text-sm font-bold uppercase text-ochre underline decoration-ochre underline-offset-4 hover:text-paper"
              >
                {t("visitors.visitLink")}
              </Link>
            </div>
          </div>
        </div>
        <HeroMotif />
      </section>

      {/* Правила посещения: журнальная памятка с крупными номерами 01–06
          прямо на бумажном фоне, без цветных карточек */}
      <Section id="rules">
        <SectionHeader title={t("visitors.rules.title")} />
        <ol className="grid list-none gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {rules.map((c, i) => (
            <li key={i} className="border-t border-[#171717]/25 pt-5">
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="shrink-0 font-heading text-2xl font-bold leading-none text-primary"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="text-xl leading-tight">{c.label}</h3>
                  <p className="mt-3 text-base leading-normal text-ink/90">{c.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-10 w-full bg-ochre px-5 py-6 text-center font-heading text-base font-bold leading-normal text-ink md:px-8 md:py-7">
          {t("visitors.rules.warning")}
        </p>
      </Section>

      {/* Доступный музей: два крупных контрастных смысловых блока
          (тёмно-синий — среда и навигация, охристый — сопровождение) */}
      <Section id="accessibility">
        <SectionHeader title={t("visitors.accessibility.title")} />
        <div className="grid gap-5 lg:grid-cols-12">
          <article className="bg-navy p-6 text-paper md:p-8 lg:col-span-7 lg:p-10">
            <p className="stamp text-ochre">{env.kicker}</p>
            <h3 className="mt-3 text-2xl text-paper md:text-3xl">{env.title}</h3>
            <div className="mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {env.points.map((p, i) => (
                <div key={i} className="border-t border-[#F1E8D4]/25 pt-4">
                  <h4 className="text-base leading-snug text-paper">{p.label}</h4>
                  <p className="mt-2 text-base leading-normal text-paper/90">{p.text}</p>
                </div>
              ))}
            </div>
          </article>
          <article className="bg-ochre p-6 text-ink md:p-8 lg:col-span-5 lg:p-10">
            <p className="stamp text-navy">{support.kicker}</p>
            <h3 className="mt-3 text-2xl text-ink md:text-3xl">{support.title}</h3>
            <div className="mt-7 grid gap-y-6">
              {support.points.map((p, i) => (
                <div key={i} className="border-t border-[#171717]/25 pt-4">
                  <h4 className="text-base leading-snug text-ink">{p.label}</h4>
                  <p className="mt-2 text-base leading-normal text-ink/90">{p.text}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </Section>
    </>
  );
}
