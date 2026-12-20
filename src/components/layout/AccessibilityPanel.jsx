import { useApp, track } from "../../lib/core.jsx";

/* Режим «Для слабовидящих» (PRD 13.2): компактная панель настроек,
   состояние в localStorage, применяется на всех страницах. */

export default function AccessibilityPanel({ open, onClose }) {
  const { t, a11y, setA11y } = useApp();
  const ref = typeof window === "undefined" ? null : undefined;

  if (!open) return null;

  const sizes = [
    { id: "normal", label: t("a11y.fontNormal") },
    { id: "large", label: t("a11y.fontLarge") },
    { id: "xlarge", label: t("a11y.fontXLarge") },
  ];
  const contrasts = [
    { id: "normal", label: t("a11y.contrastNormal") },
    { id: "bw", label: t("a11y.contrastBw") },
    { id: "wb", label: t("a11y.contrastWb") },
  ];

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label={t("a11y.title")}
      className="a11y-panel fixed right-4 top-[calc(var(--header-h)+8px)] z-50 w-80 border-2 border-ink bg-paper p-5"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm">{t("a11y.title")}</h2>
        <button
          type="button"
          className="min-h-[44px] border-2 border-ink px-3 font-heading text-sm font-bold uppercase hover:bg-ochre"
          onClick={onClose}
        >
          ✕
        </button>
      </div>

      <fieldset className="mb-4">
        <legend className="stamp mb-2">{t("a11y.fontSize")}</legend>
        <div className="flex border-2 border-ink">
          {sizes.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={a11y.fontSize === s.id}
              className={`min-h-[44px] flex-1 px-2 text-sm font-bold ${
                a11y.fontSize === s.id ? "bg-navy text-paper" : "hover:bg-ochre"
              }`}
              onClick={() => setA11y({ fontSize: s.id })}
            >
              {s.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mb-4">
        <legend className="stamp mb-2">{t("a11y.contrast")}</legend>
        <div className="flex flex-col gap-1">
          {contrasts.map((c) => (
            <label key={c.id} className="flex min-h-[44px] items-center gap-2 text-sm">
              <input
                type="radio"
                name="a11y-contrast"
                checked={a11y.contrast === c.id}
                onChange={() => setA11y({ contrast: c.id })}
                className="h-5 w-5 accent-[color:var(--color-primary)]"
              />
              {c.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex min-h-[44px] items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={a11y.noAnim}
          onChange={(e) => setA11y({ noAnim: e.target.checked })}
          className="h-5 w-5 accent-[color:var(--color-primary)]"
        />
        {t("a11y.noAnim")}
      </label>
    </div>
  );
}
