import { useApp } from "../lib/core.jsx";
import { BtnLink, StampBadge } from "../components/ui.jsx";

/* Лаконичная страница-заглушка раздела «История музея» (/history):
   тёмно-синяя шапка в стиле внутренних страниц, пометка о подготовке
   раздела, сообщение и возврат на главную. В меню пункт остаётся
   неактивным («скоро»), маршрут доступен при прямом переходе. */
export default function History() {
  const { t } = useApp();

  return (
    <>
      <section
        className="relative overflow-hidden border-b-2 border-ink bg-[#172D49]"
        style={{ paddingTop: "var(--header-h)" }}
      >
        <div className="mx-auto max-w-[1440px] px-4 pb-14 pt-12 md:px-6 md:pb-20 md:pt-16">
          <div className="max-w-3xl">
            <StampBadge>{t("history.badge")}</StampBadge>
            <h1 className="mt-5 text-4xl text-paper md:text-5xl">{t("history.title")}</h1>
            <p className="mt-4 max-w-2xl text-base leading-normal text-paper">{t("history.text")}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <BtnLink to="/" kind="primary">
                {t("history.ctaHome")}
              </BtnLink>
            </div>
          </div>
        </div>
      </section>
      <div className="h-16 bg-paper md:h-24" aria-hidden="true" />
    </>
  );
}
