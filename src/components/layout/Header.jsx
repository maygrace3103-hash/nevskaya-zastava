import { useEffect, useRef, useState } from "react";
import { Link, useApp, useRoute, navigate, track } from "../../lib/core.jsx";
import { BtnLink, StampBadge } from "../ui.jsx";
import { BUY_URL } from "../../data/programs.js";
import Logo from "./Logo.jsx";
import { typograf } from "../../utils/typograf.js";

/* Шапка с вложенной навигацией (PRD 5.2 v1.2): пять разделов с
   выпадающими меню. Открытие — наведение и клик/клавиатура; стиль
   dropdown — DESIGN.md (paper, рамка 2px ink, 0px, без теней). */

export function BuyTicket({ className = "", kind = "primary" }) {
  const { t } = useApp();
  return (
    <BtnLink
      to={BUY_URL}
      kind={kind}
      className={className}
      onClick={() => track("cta_buy_ticket_click", { place: "header" })}
    >
      {t("nav.buy")}
    </BtnLink>
  );
}

function EyeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 5c-5 0-9 4.5-10 7 1 2.5 5 7 10 7s9-4.5 10-7c-1-2.5-5-7-10-7zm0 11a4 4 0 110-8 4 4 0 010 8z"
        fill="currentColor"
      />
    </svg>
  );
}

function Chevron({ open }) {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 12 12"
      aria-hidden="true"
      className={`flex-none transition-transform duration-150 ${open ? "rotate-180" : ""}`}
    >
      <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

/* Строка дочернего пункта: ссылка / внешняя ссылка со статусом / «скоро» */
function ChildRow({ child, onNavigate }) {
  const { t } = useApp();
  if (child.soon) {
    return (
      <span className="flex min-h-[44px] items-center justify-between gap-3 px-4 py-2 font-heading text-sm font-bold uppercase text-ink/85" aria-disabled="true">
        <span>{child.name}</span>
        <StampBadge>{t("nav.soon")}</StampBadge>
      </span>
    );
  }
  const external = child.to?.startsWith("http");
  return (
    <Link
      to={child.to}
      className="flex min-h-[44px] items-center justify-between gap-3 px-4 py-2 font-heading text-sm font-bold uppercase text-navy hover:bg-ochre/50"
      onClick={() => {
        if (external) onNavigate?.();
        else onNavigate?.();
      }}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span>{child.name}</span>
      <span className="flex shrink-0 items-center gap-1.5">
        {child.badge === "soon" && <StampBadge>{t("nav.soon")}</StampBadge>}
        {child.status && <StampBadge variant="ink">{child.status}</StampBadge>}
      </span>
    </Link>
  );
}

/* Десктопный пункт с dropdown: hover + клик + клавиатура */
function NavItem({ item, current, onNavigate }) {
  const { t } = useApp();
  const hasChildren = !!item.children?.length;
  const target = item.to.split("#")[0];
  const isActive = !item.to.includes("#") && current === target;
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  /* Закрытие по клику вне и Escape */
  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!hasChildren) {
    return (
      <li>
        <Link
          to={item.to}
          aria-current={isActive ? "page" : undefined}
          className={`flex min-h-[44px] items-center whitespace-nowrap px-1 font-heading text-sm font-bold uppercase ${
            isActive ? "text-primary" : "text-ink hover:text-primary"
          }`}
        >
          {item.name}
        </Link>
      </li>
    );
  }

  return (
    <li
      className="relative"
      ref={ref}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        className={`flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-1 font-heading text-sm font-bold uppercase ${
          isActive || open ? "text-primary" : "text-ink hover:text-primary"
        }`}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
            requestAnimationFrame(() => ref.current?.querySelector("ul a, ul span")?.focus());
          }
        }}
      >
        {item.name}
        <Chevron open={open} />
      </button>

      {open && (
        <ul className="absolute left-0 top-full z-50 mt-1 min-w-[320px] max-w-[380px] rounded-none border-2 border-ink bg-paper py-2">
          {item.children.map((c, i) => (
            <li key={i}>
              <ChildRow child={c} onNavigate={() => setOpen(false)} />
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

/* Мобильное меню (<1280px): вложенные аккордеоны */
function MobileSection({ item, onNavigate }) {
  const { t } = useApp();
  const [open, setOpen] = useState(false);
  return (
    <li className="border-b border-ink/15 last:border-0">
      <button
        type="button"
        className="flex min-h-[56px] w-full items-center justify-between gap-3 py-3 text-left font-heading text-sm font-bold uppercase text-navy"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {item.name}
        <Chevron open={open} />
      </button>
      {open && (
        <ul className="mb-2 border-l-2 border-primary pl-1">
          {item.children?.map((c, i) => (
            <li key={i} className="flex items-center justify-between gap-3">
              {c.soon ? (
                <span className="min-h-[44px] py-2 font-heading text-sm font-bold uppercase text-ink/85" aria-disabled="true">
                  {c.name}
                </span>
              ) : (
                <Link
                  to={c.to}
                  className="flex min-h-[44px] flex-1 items-center py-2 font-heading text-sm font-bold uppercase text-navy"
                  onClick={(e) => {
                    if (c.to?.startsWith("http")) return; /* внешняя — обычный переход */
                    onNavigate();
                  }}
                  {...(c.to?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {c.name}
                </Link>
              )}
              {c.status && <StampBadge variant="ink">{c.status}</StampBadge>}
              {c.soon && <StampBadge>{t("nav.soon")}</StampBadge>}
              {c.badge === "soon" && <StampBadge>{t("nav.soon")}</StampBadge>}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

function MobileMenu({ open, onClose }) {
  const { t } = useApp();
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const focusables = panel.querySelectorAll("a, button");
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    panel?.querySelector("button, a")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div
      ref={panelRef}
      className="site-chrome fixed inset-0 z-50 flex flex-col overflow-y-auto bg-paper xl:hidden"
      role="dialog"
      aria-modal="true"
      aria-label={t("nav.menu")}
      hidden={!open}
    >
      <div className="flex items-center justify-between border-b-2 border-ink p-4">
        <Logo />
        <button
          type="button"
          className="min-h-[44px] border-2 border-ink px-4 font-heading text-sm font-bold uppercase hover:bg-ochre"
          onClick={onClose}
        >
          {t("nav.close")} ✕
        </button>
      </div>
      <nav className="flex-1 p-4" aria-label={t("nav.menu")}>
        <ul>
          {t("nav.items").map((item, i) => (
            <MobileSection key={i} item={item} onNavigate={onClose} />
          ))}
        </ul>
      </nav>
      <div className="sticky bottom-0 border-t-2 border-ink bg-paper p-4">
        <BuyTicket kind="primary" className="w-full justify-center" />
      </div>
    </div>
  );
}

export default function Header({ onOpenA11y }) {
  const { t, lang, setLang } = useApp();
  const { path } = useRoute();
  const [menuOpen, setMenuOpen] = useState(false);
  const items = t("nav.items");

  useEffect(() => setMenuOpen(false), [path]);

  return (
    <>
      <header className="site-chrome fixed inset-x-0 top-0 z-40 border-b-2 border-ink bg-paper">
        <div className="mx-auto flex min-h-[112px] max-w-[1440px] items-center justify-between gap-3 px-4 py-2 md:px-6 xl:gap-4">
          <Link to="/" className="flex h-24 flex-none items-center" aria-label={typograf("Музей «Невская застава» — на главную")}>
            <Logo />
          </Link>

          <nav className="hidden justify-center xl:flex" aria-label="Основная навигация">
            <ul className="flex items-center">
              {items.map((item, i) => (
                <NavItem key={i} item={item} current={path} onNavigate={() => setMenuOpen(false)} />
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center justify-end gap-1.5">
            <div className="flex h-12 shrink-0 border-2 border-ink" role="group" aria-label="Выбор языка">
              {["ru", "en"].map((l) => (
                <button
                  key={l}
                  type="button"
                  aria-pressed={lang === l}
                  className={`h-full min-h-0 px-2 font-heading text-[13px] font-bold uppercase ${
                    lang === l ? "bg-navy text-paper" : "bg-paper text-ink hover:bg-ochre"
                  }`}
                  onClick={() => {
                    if (lang !== l) {
                      setLang(l);
                      track("language_switch", { to: l });
                    }
                  }}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-haspopup="dialog"
              className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-ink bg-paper hover:bg-ochre"
              onClick={onOpenA11y}
            >
              <EyeIcon />
              <span className="sr-only">{t("a11y.toggle")}</span>
            </button>
            <div className="hidden shrink-0 sm:block">
              <BuyTicket className="!h-12 !min-h-0 !whitespace-nowrap !px-2 !py-0 !text-[13px]" />
            </div>
            <button
              type="button"
              className="flex min-h-[44px] items-center gap-2 border-2 border-ink bg-navy px-3 font-heading text-sm font-bold uppercase text-paper xl:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <span className="sr-only">{t("nav.menu")}</span>
              ☰
            </button>
          </div>
        </div>
      </header>

      <div hidden={!menuOpen}>
        <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>
    </>
  );
}
