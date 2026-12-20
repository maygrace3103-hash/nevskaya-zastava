import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useApp } from "../../lib/core.jsx";
import { archiveCards } from "../../data/artifacts.js";
import { VLine } from "../ui.jsx";

/* «Архивная картотека музея» (PRD 6.2 v2.0) — интерактивный горизонтальный
   аккордеон из 4 флекс-колонок (на мобильных — вертикальный аккордеон).
   Активная колонка занимает flex-[4.5], остальные — flex-1; ширина
   переключается мгновенно, без пересчёта вёрстки в кадре. Появление
   содержимого активной карточки анимируется на GPU (opacity + translateY,
   500ms cubic-bezier(0.22,1,0.36,1)), закрытые полоски на hover за 200ms сдвигают стрелку ↗.
   На закрытых полосках — номер 01–04, ↗ и короткая тема; внутри активной
   карточки — тег, заголовок Actay Wide и факт с красной линией 3px. */

const ACCENTS = {
  navy: { bg: "var(--color-navy)", text: "var(--color-paper)" },
  ochre: { bg: "var(--color-ochre)", text: "var(--color-navy)" },
  primary: { bg: "var(--color-primary)", text: "#FFFFFF" },
  ink: { bg: "var(--color-ink)", text: "var(--color-paper)" },
};

function Strip({ i, card, isActive, onSelect }) {
  const { lang } = useApp();
  const s = ACCENTS[card.accent];
  return (
    <button
      type="button"
      data-accent={card.accent}
      onClick={onSelect}
      aria-expanded={isActive}
      aria-controls={`catalog-panel-${i}`}
      className="group relative flex h-full w-full min-w-0 cursor-pointer flex-col justify-between overflow-hidden p-5 text-left rounded-none md:p-6"
      style={{ background: s.bg, color: s.text }}
    >
      {/* Номер и стрелка — только на закрытой полоске-корешке */}
      {!isActive && (
        <>
          <span
            className="absolute left-7 top-7 font-heading text-3xl font-bold leading-none md:text-4xl"
            style={{ color: s.text }}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <ArrowUpRight
            size={20}
            aria-hidden="true"
            className="absolute right-5 top-5 flex-none transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5 md:right-6 md:top-6"
          />
        </>
      )}
      <span
        className={`mt-auto font-heading text-sm font-bold uppercase leading-tight transition-opacity duration-100 ${
          isActive ? "opacity-0" : "opacity-100"
        }`}
      >
        {card.tab[lang]}
      </span>
    </button>
  );
}

/* Контент раскрытой карточки существует в DOM только у активной карточки:
   при переключении старый заголовок и текст исчезают мгновенно (hidden /
   размонтирование), а новый блок монтируется с key={card.id} и плавно
   проявляется снизу вверх (opacity + translate-y, 500ms, GPU). */
function Card({ card }) {
  const { lang } = useApp();
  const s = ACCENTS[card.accent];
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let raf2;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setShown(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, []);

  return (
    <div className="flex h-full flex-col overflow-hidden bg-paper">
      <div
        key={card.id}
        className={`flex h-full w-full max-w-none flex-col px-10 py-9 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        <div>
          <span className="stamp inline-block px-3 py-1.5" data-accent-tag={card.accent} style={{ background: s.bg, color: s.text }}>
            {card.tag[lang]}
          </span>
        </div>
        <div className="mt-6 w-full">
          <h3 className="text-xl md:text-2xl">{card.title[lang]}</h3>
          <div className="mt-5">
            <VLine>{card.fact[lang]}</VLine>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Мобильная вертикальная полоска-шапка */
function MobileStrip({ i, card, isActive, onSelect }) {
  const { lang } = useApp();
  const s = ACCENTS[card.accent];
  return (
    <button
      type="button"
      data-accent={card.accent}
      onClick={onSelect}
      aria-expanded={isActive}
      aria-controls={`catalog-panel-mobile-${i}`}
      className="flex cursor-pointer items-center justify-between gap-3 p-4 text-left transition-none rounded-none"
      style={{ background: s.bg, color: s.text }}
    >
      <span className="flex items-center gap-3">
        <span className="font-heading text-2xl font-bold" style={{ color: s.text }}>
          {String(i + 1).padStart(2, "0")}
        </span>
        <span className="font-heading text-sm font-bold uppercase leading-tight" style={{ color: s.text }}>
          {card.tab[lang]}
        </span>
      </span>
      <ArrowUpRight size={20} aria-hidden="true" className={isActive ? "rotate-45" : ""} />
    </button>
  );
}

export default function ArchiveCatalog() {
  const { lang } = useApp();
  const [active, setActive] = useState(0);

  const selectCard = (next) => {
    if (next === active) return;
    setActive(next);
  };

  return (
    <div className="overflow-hidden rounded-none border-y-2 border-ink md:border-2">
      {/* мобильный вертикальный аккордеон */}
      <div className="flex flex-col divide-y-2 divide-ink md:hidden">
        {archiveCards.map((c, i) => (
          <div key={c.id}>
            <MobileStrip i={i} card={c} isActive={active === i} onSelect={() => selectCard(i)} />
            {active === i && (
              <div id={`catalog-panel-mobile-${i}`} role="tabpanel" aria-label={c.title[lang]}>
                <Card key={c.id} card={c} />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* desktop: Flexbox, flex-[4.5] активная + flex-1 закрытые, разделители 2px ink */}
      <div className="hidden min-h-[430px] md:flex md:flex-row md:divide-x-2 md:divide-ink">
        {archiveCards.map((c, i) => {
          const isActive = active === i;
          return (
            <div
              key={c.id}
              className={`relative min-w-0 overflow-hidden ${isActive ? "flex-[4.5]" : "flex-1"}`}
            >
              <Strip i={i} card={c} isActive={isActive} onSelect={() => selectCard(i)} />
              <div
                id={`catalog-panel-${i}`}
                role="tabpanel"
                aria-label={c.title[lang]}
                aria-hidden={!isActive}
                hidden={!isActive}
                inert={!isActive}
                className={`absolute inset-0 overflow-hidden bg-paper ${
                  isActive ? "pointer-events-auto visible" : "pointer-events-none invisible"
                }`}
              >
                {isActive && <Card key={c.id} card={c} />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
