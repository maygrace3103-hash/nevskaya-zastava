import { Link } from "../lib/core.jsx";

/* ── UI-примитивы айдентики (DESIGN.md) ───────────────────────────── */

export function SectionHeader({ id, title, lead, dark = false, tight = false }) {
  return (
    <header id={id} className={`${tight ? "mb-0" : "mb-10"} max-w-3xl`}>
      <h2 className={`text-3xl ${dark ? "text-paper" : "text-ink"}`}>
        {Array.isArray(title) ? title.map((l, i) => <span key={i} className="block">{l}</span>) : title}
      </h2>
      {lead && <p className={`mt-4 text-base ${dark ? "text-paper/90" : "text-ink/90"}`}>{lead}</p>}
    </header>
  );
}

/* Плоский бейдж-плашка без обводки */
export function StampBadge({ children, variant = "", className = "" }) {
  return <span className={`stamp-badge stamp ${variant ? `stamp-badge--${variant}` : ""} ${className}`}>{children}</span>;
}

/* Красная вертикальная черта слева от текста (высота по тексту, 0.25em поля) */
export function VLine({ children, className = "" }) {
  return (
    <p className={`flex items-stretch gap-[14px] text-base text-ink/90 ${className}`}>
      <span aria-hidden="true" className="my-[0.25em] w-[3px] shrink-0 self-stretch bg-primary" />
      <span>{children}</span>
    </p>
  );
}

/* Кнопки (DESIGN.md): красный #D82D26 закреплён за главным действием —
   все целевые кнопки красные с белым текстом. Второстепенная кнопка рядом
   с главной — прозрачная с чёрной рамкой 2px. */
export function BtnLink({ to, kind = "primary", children, className = "", onClick }) {
  const base = "inline-flex min-h-[44px] items-center px-6 py-3 font-heading font-bold uppercase text-sm tracking-wide transition-none rounded-none border-2";
  const kinds = {
    primary: "bg-primary text-white border-primary hover:bg-ink hover:border-ink",
    secondary: "bg-transparent text-ink border-ink hover:bg-ink hover:text-paper",
    tertiary: "bg-transparent text-ink border-ink hover:bg-ink hover:text-paper",
    ghostLight: "bg-transparent text-paper border-paper hover:bg-paper hover:text-navy",
  };
  const isExternal = /^(https?:|tel:|mailto:)/.test(to);
  return (
    <Link
      to={to}
      className={`${base} ${kinds[kind]} ${className}`}
      onClick={onClick}
      {...(isExternal && to.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </Link>
  );
}

/* Декоративная композиция для страницы 404: кроп кругов краями + штрихи */
export function GeoDecor({ className = "", flip = false }) {
  return (
    <div className={`deco-layer pointer-events-none relative overflow-hidden ${className}`} aria-hidden="true">
      <div className={`absolute rounded-full bg-primary ${flip ? "-left-24 -top-24" : "-right-24 -top-24"} h-64 w-64`} />
      <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-ochre" />
      <div className={`absolute ${flip ? "right-0 top-1/3" : "left-0 top-1/3"} h-40 w-40 rounded-b-full bg-navy`} />
      <div className="absolute bottom-6 right-8 flex gap-1.5" style={{ height: 64 }}>
        {[10, 22, 40, 64, 28, 52, 16].map((h, i) => (
          <i key={i} className="block w-1.5 bg-navy" style={{ height: h }} />
        ))}
      </div>
    </div>
  );
}
