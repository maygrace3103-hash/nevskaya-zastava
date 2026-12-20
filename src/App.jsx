import { useEffect, useRef, useState } from "react";
import { AppProvider, useApp, useRoute, scrollToHash, track } from "./lib/core.jsx";
import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import AccessibilityPanel from "./components/layout/AccessibilityPanel.jsx";
import Home from "./pages/Home.jsx";
import Visitors from "./pages/Visitors.jsx";
import Programs from "./pages/Programs.jsx";
import History from "./pages/History.jsx";
import NotFound from "./pages/NotFound.jsx";
import { ru, en } from "./i18n/index.js";

const ROUTES = { "/": Home, "/visitors": Visitors, "/programs": Programs, "/history": History };

function Page() {
  const { path, hash, route } = useRoute();
  const { lang, t } = useApp();
  const mainRef = useRef(null);
  const [a11yOpen, setA11yOpen] = useState(false);
  const prevKey = useRef(null);

  /* Метаданные маршрута × языка (PRD 12.4) */
  useEffect(() => {
    const dict = lang === "en" ? en : ru;
    const meta =
      ROUTES[path] === History
        ? dict.meta.history
        : ROUTES[path] === Visitors
          ? dict.meta.visitors
          : ROUTES[path] === Programs
            ? dict.meta.programs
            : ROUTES[path] === Home
              ? dict.meta.home
              : dict.meta.notFound;
    document.title = meta.title;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement("meta");
      tag.name = "description";
      document.head.appendChild(tag);
    }
    tag.content = meta.description;
  }, [path, lang]);

  /* Смена страницы/якоря: скролл с учётом шапки; фокус в main.
     Переход к якорю всегда плавный — в том числе с внутренних страниц
     на главную (/#about, /#afisha и т. п.); при reduced-motion — мгновенный. */
  useEffect(() => {
    const key = `${path}#${hash}`;
    if (prevKey.current !== key) {
      prevKey.current = key;
      const cancel = scrollToHash(hash, { smooth: true });
      mainRef.current?.focus({ preventScroll: true });
      return cancel;
    }
  }, [path, hash]);

  const Current = ROUTES[path] || NotFound;

  return (
    <>
      {/* Ссылка «Перейти к содержимому» — первый элемент (PRD 13.1) */}
      <a
        href="#main"
        className="stamp-badge stamp sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
      >
        {t("a11y.skip")}
      </a>

      <Header
        onOpenA11y={() => {
          setA11yOpen(true);
          track("a11y_mode_toggle", { panel: "open" });
        }}
      />
      <AccessibilityPanel open={a11yOpen} onClose={() => setA11yOpen(false)} />

      <main id="main" ref={mainRef} tabIndex={-1} className="outline-none">
        <Current />
      </main>

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Page />
    </AppProvider>
  );
}
