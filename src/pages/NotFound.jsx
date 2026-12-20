import { useApp } from "../lib/core.jsx";
import { BtnLink, GeoDecor } from "../components/ui.jsx";

export default function NotFound() {
  const { t } = useApp();
  return (
    <section className="relative overflow-hidden" style={{ paddingTop: "var(--header-h)" }}>
      <GeoDecor className="absolute inset-0 opacity-40" flip />
      <div className="relative mx-auto max-w-[1100px] px-4 py-24 md:px-8">
        <p className="stamp-badge stamp">{t("notFound.stamp")}</p>
        <h1 className="mt-6 text-4xl md:text-5xl">
          {t("notFound.title")?.map?.((l, i) => (
            <span key={i} className={i === 1 ? "block text-primary" : "block"}>
              {l}
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-xl text-base">{t("notFound.text")}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <BtnLink to="/" kind="primary">{t("notFound.ctaHome")}</BtnLink>
          <BtnLink to="/programs" kind="secondary">{t("notFound.ctaPrograms")}</BtnLink>
        </div>
      </div>
    </section>
  );
}
