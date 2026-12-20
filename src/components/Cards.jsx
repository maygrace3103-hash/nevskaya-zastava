import { forwardRef, useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useApp, track } from "../lib/core.jsx";
import { PHONE_TEL, PHONE } from "../data/programs.js";
import { BtnLink, StampBadge } from "./ui.jsx";

/* ── Каталог программ: супрематическая сетка «Классики» (Frame 105) ──
   Плотное полотно из плиток с общими линиями стыка 1.5px. Лицевая
   сторона — только короткий бейдж, крупное название и «Подробнее ↻»;
   обратная — живое описание, короткая цена и переход в полную карточку.
   Переворот — 3D flip на CSS, без библиотек и без теней. */

const FRONT_TONE = {
  ochre: "bg-ochre text-ink",
  red: "bg-primary text-paper",
  navy: "bg-navy text-paper",
};

/* Сторона плитки: монтируется с уникальным key и мягко проявляется
   снизу вверх (opacity + translate-y, 500ms, GPU) — без 3D-вращения. */
const TileFace = forwardRef(function TileFace({ as: Tag = "div", className = "", children, ...rest }, ref) {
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
    <Tag
      ref={ref}
      className={`tile-face transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
});

/* Заголовок плитки без рваных переносов: последний слог/слово вместе с «»
   держится неразрывно, чтобы закрывающая кавычка не оставалась одна. */
function TileTitle({ text }) {
  const clean = String(text ?? "").replace(/\u00AD/g, "");
  const cut = clean.lastIndexOf(" ");
  if (cut === -1) return clean;
  return (
    <>
      {clean.slice(0, cut + 1)}
      <span className="whitespace-nowrap">{clean.slice(cut + 1)}</span>
    </>
  );
}

/* Асимметричный цветовой ритм «классиков»: охра, красный, тёмно-синий.
   Ряды не повторяют друг друга, красный идёт по диагонали. */
const WALKING_TONES = ["ochre", "red", "navy", "ochre", "navy", "ochre", "red", "navy"];
const KIDS_TONES = ["ochre", "red", "navy", "navy", "red"];

/* Постоянный цвет бейджа для каждого фона плитки */
const BADGE_VARIANT = {
  ochre: "navy",
  red: "",
  navy: "red",
};

function metaLine(p, lang) {
  const age = p.age ? (typeof p.age === "string" ? p.age : p.age[lang]) : null;
  const second = p.duration
    ? p.duration[lang] ?? p.duration
    : p.format
      ? p.format[lang] ?? p.format
      : null;
  return [age, second].filter(Boolean).join(" • ");
}

/* Полная карточка программы в модальном окне: все подтверждённые поля
   из src/data/programs.js, длинная цена и запись по телефону. Портал
   выносит окно из 3D-контекста плитки, чтобы fixed работал корректно. */
function ProgramModal({ program: p, onClose }) {
  const { lang, t } = useApp();
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const previous = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const nodes = panelRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!nodes?.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [onClose]);

  const meta = [
    p.age ? (typeof p.age === "string" ? p.age : p.age[lang]) : null,
    p.duration ? p.duration[lang] ?? p.duration : null,
    p.group ? p.group[lang] ?? p.group : null,
  ].filter(Boolean);

  const details = [
    p.duration && [t("programs.overview.params.duration"), p.duration[lang] ?? p.duration],
    p.age && [t("programs.overview.params.age"), typeof p.age === "string" ? p.age : p.age[lang]],
    p.group && [t("programs.modal.group"), p.group[lang] ?? p.group],
    p.meetingPoint !== undefined && [
      t("programs.modal.meetingPoint"),
      p.meetingPoint ? p.meetingPoint[lang] : t("programs.phoneNote")(PHONE),
    ],
    p.season && [t("programs.modal.season"), p.season[lang] ?? p.season],
    p.schedule && [t("programs.overview.params.schedule"), p.schedule[lang] ?? p.schedule],
    p.individual && [t("programs.overview.params.individual"), p.individual[lang] ?? p.individual],
    p.booking && [t("programs.overview.params.booking"), p.booking[lang] ?? p.booking],
  ].filter(Boolean);

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/75 sm:items-center sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`program-modal-title-${p.id}`}
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto border-2 border-ink bg-paper p-6 text-ink md:p-8"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t("programs.modal.close")}
          className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center border-2 border-ink bg-paper font-heading text-xl leading-none transition-none hover:bg-ink hover:text-paper"
        >
          ×
        </button>

        <p className="stamp pr-14 text-navy">{t("programs.modal.details")}</p>
        <h2 id={`program-modal-title-${p.id}`} className="mt-3 pr-14 text-3xl">
          {p.title[lang]}
        </h2>

        {meta.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {meta.map((m, i) => (
              <li key={i}><StampBadge>{m}</StampBadge></li>
            ))}
          </ul>
        )}

        <p className="mt-5 text-base">{p.about?.[lang] ?? p.features?.[lang]}</p>

        {p.description && (
          <div className="mt-5">
            <h3 className="stamp mb-2 text-navy">{t("programs.overview.coversLabel")}</h3>
            <ul className="space-y-2 text-base">
              {p.description[lang].map((d, i) => (
                <li key={i} className="flex gap-2">
                  <span aria-hidden="true" className="mt-1.5 h-2 w-2 flex-none rotate-45 bg-primary" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {details.length > 0 && (
          <dl className="mt-6 grid gap-x-6 gap-y-4 border-t-2 border-ink pt-5 sm:grid-cols-2">
            {details.map(([label, value], i) => (
              <div key={i}>
                <dt className="stamp text-navy">{label}</dt>
                <dd className="mt-1 text-base">{value}</dd>
              </div>
            ))}
          </dl>
        )}

        {p.price && (
          <p className="mt-5 flex items-stretch gap-[14px] text-base font-bold">
            <span aria-hidden="true" className="w-[3px] shrink-0 self-stretch bg-primary" />
            <span>{p.price[lang] ?? p.price}</span>
          </p>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <BtnLink
            to={PHONE_TEL}
            kind="primary"
            onClick={() => track("program_phone_click", { id: p.id, from: "modal" })}
          >
            {t("programs.ctaPhone")}
          </BtnLink>
        </div>
      </div>
    </div>,
    document.body,
  );
}

function FlipProgramCard({ program: p, tone = "ochre", badgeVariant = "", wide = false, wideSpan = "sm:col-span-2 lg:col-span-4" }) {
  const { lang, t } = useApp();
  const isOchre = tone === "ochre";
  const faceTone = FRONT_TONE[tone] ?? FRONT_TONE.ochre;
  const [flipped, setFlipped] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const frontRef = useRef(null);
  const backRef = useRef(null);
  const interacted = useRef(false);
  const panelId = useId();
  const closeModal = useCallback(() => setModalOpen(false), []);

  useEffect(() => {
    if (!interacted.current) return;
    const target = flipped ? backRef.current : frontRef.current;
    target?.focus();
  }, [flipped]);

  const flipTo = (next) => {
    interacted.current = true;
    setFlipped(next);
    track("program_flip", { id: p.id, side: next ? "back" : "front" });
  };

  const text = p.cardText?.[lang] ?? p.about?.[lang] ?? p.features?.[lang] ?? "";

  return (
    <article
      className={`program-tile relative cursor-pointer border-b-[1.5px] border-r-[1.5px] border-ink ${
        wide ? wideSpan : ""
      }`}
      data-tone={tone}
    >
      <div className="h-full">
        {flipped ? (
          /* Обратная сторона: описание, короткая цена, полная карточка */
          <TileFace
            key={`${p.id}-back`}
            as="div"
            ref={backRef}
            id={panelId}
            tabIndex={-1}
            onClick={() => flipTo(false)}
            className={`flex h-full cursor-pointer flex-col p-5 md:p-6 ${faceTone}`}
          >
            <div className="min-w-0">
              <p className={`stamp ${isOchre ? "text-navy" : "text-paper"}`}>{metaLine(p, lang)}</p>
              <h3 className="mt-3 text-xl md:text-2xl">
                <TileTitle text={p.title[lang]} />
              </h3>
              <p className={`mt-2 text-base ${wide ? "max-w-2xl" : "line-clamp-3"}`}>{text}</p>
            </div>

            <div
              className={`mt-auto flex flex-col ${
                wide ? "gap-0 xl:flex-row xl:items-end xl:justify-between xl:gap-6" : ""
              }`}
            >
              <p
                className="mt-5 flex min-w-0 items-stretch gap-3 text-base font-bold"
                style={{ marginBottom: "20px" }}
              >
                <span aria-hidden="true" className={`w-[3px] shrink-0 self-stretch ${isOchre ? "bg-primary" : "bg-ochre"}`} />
                <span>{p.priceShort?.[lang] ?? p.price?.[lang]}</span>
              </p>
              <div className="xl:mb-5 xl:shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setModalOpen(true);
                    track("program_open", { id: p.id, from: "flip" });
                  }}
                  className={`inline-flex min-h-[44px] items-center gap-2 border-2 bg-transparent px-4 font-heading text-sm font-bold uppercase transition-none ${
                    isOchre
                      ? "border-ink text-ink hover:bg-ink hover:text-paper"
                      : "border-paper text-paper hover:bg-paper hover:text-navy"
                  }`}
                >
                  {t("programs.card.open")} <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>
          </TileFace>
        ) : (
          /* Лицевая сторона: короткий бейдж, крупное имя, «Подробнее ↻» */
          <TileFace
            key={`${p.id}-front`}
            as="button"
            ref={frontRef}
            type="button"
            aria-expanded={false}
            aria-controls={panelId}
            onClick={() => flipTo(true)}
            className={`flex h-full min-h-[340px] w-full cursor-pointer flex-col p-5 text-left md:min-h-[380px] md:p-6 ${faceTone}`}
          >
            <StampBadge variant={badgeVariant} className="inline-flex w-fit self-start px-3 py-1">
              {metaLine(p, lang)}
            </StampBadge>
            <span
              className={`mt-6 block font-heading font-bold uppercase ${
                wide ? "program-tile-title--wide max-w-4xl" : "program-tile-title"
              }`}
            >
              <TileTitle text={p.title[lang]} />
            </span>
            <span className="mt-auto flex items-center justify-end gap-2 pt-8">
              <span className="stamp">{t("programs.more")}</span>
              <span aria-hidden="true" className="font-heading text-lg leading-none">↻</span>
            </span>
          </TileFace>
        )}
      </div>

      {modalOpen && <ProgramModal program={p} onClose={closeModal} />}
    </article>
  );
}

/* Плотное полотно: внешние линии сверху/слева у контейнера, у каждой
   плитки — только справа/снизу. Стык получается ровно 1.5px, без
   двойных рамок и пустых промежутков. */
export function FlipProgramGrid({ programs, kind = "walking", className = "" }) {
  const tones = kind === "kids" ? KIDS_TONES : WALKING_TONES;
  /* Пять детских программ складываем в «классики» без пустых клеток:
     ряд 1 — 1 + 1 + 2, ряд 2 — 2 + 2. У остальных наборов последняя
     плитка забирает остаток ряда, если карточек не кратно четырём. */
  const isKidsFive = kind === "kids" && programs.length === 5;
  const wideIndices = isKidsFive
    ? new Set([2, 3, 4])
    : programs.length % 4 === 1
      ? new Set([programs.length - 1])
      : new Set();
  const wideSpan = isKidsFive ? "sm:col-span-2 lg:col-span-2" : "sm:col-span-2 lg:col-span-4";

  return (
    <div
      className={`mt-5 grid grid-cols-1 border-l-[1.5px] border-t-[1.5px] border-ink sm:grid-cols-2 lg:grid-cols-4 ${className}`}
    >
      {programs.map((p, i) => (
        <FlipProgramCard
          key={p.id}
          program={p}
          tone={tones[i % tones.length]}
          badgeVariant={BADGE_VARIANT[tones[i % tones.length]] ?? "navy"}
          wide={wideIndices.has(i)}
          wideSpan={wideSpan}
        />
      ))}
    </div>
  );
}


