import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { ru as ruDict, en as enDict } from "../i18n/index.js";
import { typograf } from "../utils/typograf.js";

/* ── Роутер на History API (PRD 12.1) ─────────────────────────────── */

/* На GitHub Pages приложение живёт под base (/nevskaya-zastava/).
   Внутренние маршруты храним логическими (/programs), а в адресную строку
   и атрибут href добавляем base; при чтении пути base отрезаем. */
const BASE = import.meta.env.BASE_URL || "/";
const BASE_PREFIX = BASE.replace(/\/$/, "");

export function withBase(to = "/") {
  if (!BASE_PREFIX || !to.startsWith("/")) return to;
  if (to === BASE_PREFIX || to.startsWith(`${BASE_PREFIX}/`)) return to;
  return `${BASE_PREFIX}${to}`;
}

function withoutBase(pathname) {
  if (!BASE_PREFIX) return pathname || "/";
  if (pathname === BASE_PREFIX) return "/";
  if (pathname.startsWith(`${BASE_PREFIX}/`)) return pathname.slice(BASE_PREFIX.length) || "/";
  return pathname || "/";
}

function currentLocation() {
  return withoutBase(window.location.pathname) + window.location.hash;
}

function parseHash(path) {
  const i = path.indexOf("#");
  return i === -1 ? [path, null] : [path.slice(0, i), path.slice(i + 1)];
}

export function navigate(to) {
  const target = withBase(to);
  const same = window.location.pathname + window.location.hash === target;
  if (same) {
    /* Повторный клик по тому же якорю — плавно прокручиваем заново */
    const [, hash] = parseHash(to);
    scrollToHash(hash, { smooth: true });
    return;
  }
  window.history.pushState({}, "", target);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function useRoute() {
  const get = () => currentLocation();
  const [route, setRoute] = useState(get);
  useEffect(() => {
    const on = () => setRoute(get());
    window.addEventListener("popstate", on);
    return () => window.removeEventListener("popstate", on);
  }, []);
  const [path, hash] = parseHash(route);
  return { path, hash, route };
}

/* Прокрутка к якорю с учётом шапки (scroll-margin-top в CSS).
   Первый прыжок может быть плавным — переход по якорю внутри текущей
   страницы (smooth=false при смене страницы и для reduced-motion).
   Коррекции после поздней раскладки (шрифты/изображения) — мгновенные
   и только если позиция цели реально сдвинулась, чтобы не рвать анимацию. */
export function scrollToHash(hash, { smooth = false } = {}) {
  if (!hash) {
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => {};
  }
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  const behavior = smooth && !reduced ? "smooth" : "instant";

  /* документная позиция цели (не зависит от текущего скролла) */
  const docTop = () => {
    const el = document.getElementById(hash);
    return el ? el.getBoundingClientRect().top + window.scrollY : null;
  };
  let base = docTop();

  const jump = (first) => {
    const el = document.getElementById(hash);
    if (!el) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    if (first) {
      base = docTop();
      el.scrollIntoView({ behavior, block: "start" });
      return;
    }
    /* коррекция: цель сдвинулась из-за поздней раскладки */
    const now = docTop();
    if (base == null || Math.abs(now - base) > 1) {
      base = now;
      el.scrollIntoView({ behavior: "instant", block: "start" });
    }
  };

  requestAnimationFrame(() => jump(true));
  const t1 = setTimeout(() => jump(false), 500);
  const t2 = setTimeout(() => jump(false), 1200);
  /* Точный сигнал готовности раскладки — после загрузки шрифтов */
  if (document.fonts?.ready) document.fonts.ready.then(() => jump(false)).catch(() => {});
  return () => {
    clearTimeout(t1);
    clearTimeout(t2);
  };
}

export function Link({ to, children, onClick: onUserClick, ...rest }) {
  const external = /^(https?:|tel:|mailto:)/.test(to);
  if (external) {
    const isHttp = to.startsWith("http");
    return (
      <a
        href={to}
        {...(isHttp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        onClick={onUserClick}
        {...rest}
      >
        {children}
      </a>
    );
  }
  const handleClick = (e) => {
    onUserClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={withBase(to)} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

/* ── Язык + режим для слабовидящих (PRD 12.3, 13.2) ───────────────── */

const LS = { lang: "mnz-lang", a11y: "mnz-a11y" };

function safeGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}
function safeSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* значения по умолчанию */
  }
}

const DEFAULT_A11Y = { fontSize: "normal", contrast: "normal", noAnim: false };

export const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    const v = safeGet(LS.lang);
    return v === "en" ? "en" : "ru";
  });
  const [a11y, setA11yState] = useState(() => {
    try {
      const v = JSON.parse(safeGet(LS.a11y) || "null");
      return v && typeof v === "object" ? { ...DEFAULT_A11Y, ...v } : DEFAULT_A11Y;
    } catch {
      return DEFAULT_A11Y;
    }
  });

  const setLang = useCallback((next) => {
    setLangState(next);
    safeSet(LS.lang, next);
    document.documentElement.lang = next;
  }, []);

  const setA11y = useCallback((patch) => {
    setA11yState((prev) => {
      const next = { ...prev, ...patch };
      safeSet(LS.a11y, JSON.stringify(next));
      return next;
    });
  }, []);

  /* Применяем классы режима и <html lang> */
  useEffect(() => {
    document.documentElement.lang = lang;
    const c = document.documentElement.classList;
    c.toggle("a11y-fs-lg", a11y.fontSize === "large");
    c.toggle("a11y-fs-xl", a11y.fontSize === "xlarge");
    c.toggle("a11y-contrast-bw", a11y.contrast === "bw");
    c.toggle("a11y-contrast-wb", a11y.contrast === "wb");
    c.toggle("a11y-no-anim", a11y.noAnim);
  }, [lang, a11y]);

  /* t("a.b.c") — dot-путь к словарю; возвращает строки, массивы, объекты
     и функции (для значений с параметрами) */
  const t = useCallback((key) => {
    const dict = lang === "en" ? enDict : ruDict;
    const value = String(key)
      .split(".")
      .reduce((acc, k) => (acc == null ? undefined : acc[k]), dict);
    return value === undefined ? undefined : value;
  }, [lang]);

  return (
    <AppContext.Provider value={{ lang, setLang, a11y, setA11y, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}

/* Хелпер: выбрать поле данных по языку (пары ru/en из PRD 10.3) */
export function pick(value, lang) {
  if (value == null) return null;
  if (typeof value === "string") return value; /* цены и даты не дублируются */
  const picked = value[lang] ?? value.ru;
  return lang === "ru" && typeof picked === "string" ? typograf(picked) : picked;
}

/* ── События аналитики (PRD 14) — без счётчиков, только разметка ──── */
export function track(event, params = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
