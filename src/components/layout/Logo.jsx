import { useApp } from "../../lib/core.jsx";
import { asset } from "../../utils/asset.js";

/* Логотип МНЗ: public/logo-mnz.png (шапка), public/logo-mnz-light.png —
   светлая адаптация для тёмного фона (в т.ч. тема «Белым по чёрному»).
   Высота ≥96px в шапке; в подвале логотип не используется. */

export default function Logo({ className = "", light = false }) {
  const { a11y } = useApp();
  const useLight = light || a11y.contrast === "wb";
  return (
    <img
      src={asset(useLight ? "/logo-mnz-light.png" : "/logo-mnz.png")}
      alt="Музей «Невская застава»"
      width="1488"
      height="704"
      className={`site-logo h-24 w-auto max-w-none shrink-0 ${className}`}
      style={{ minHeight: 96 }}
    />
  );
}
