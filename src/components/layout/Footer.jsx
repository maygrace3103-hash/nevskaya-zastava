import { useApp, track } from "../../lib/core.jsx";
import { Link } from "../../lib/core.jsx";
import { PHONE_TEL, EMAIL_MAILTO, SOCIALS } from "../../data/programs.js";

const MAPS_REVIEWS = "https://yandex.ru/maps/?text=Музей Невская застава Ново-Александровская 23 Санкт-Петербург";

/* Подвал (PRD 5.3 v2.1): три равные колонки — адреса, связь и запись,
   соцсети (5 официальных иконок) + отзывы на Яндекс Картах.
   Логотип в подвале не дублируется — он в шапке. Нижняя полоса — копирайт. */

function IconVK() {
  /* официальный логотип ВК (simple-icons, только знак без плашки) */
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M6.79 7.3H4.05c.13 6.24 3.25 9.99 8.72 9.99h.31v-3.57c2.01.2 3.53 1.67 4.14 3.57h2.84c-.78-2.84-2.83-4.41-4.11-5.01 1.28-.74 3.08-2.54 3.51-4.98h-2.58c-.56 1.98-2.22 3.78-3.8 3.95V7.3H10.5v6.92c-1.6-.4-3.62-2.34-3.71-6.92Z" />
    </svg>
  );
}
function IconTelegram() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M21.5 4.6L2.9 11.7c-.9.3-.9 1.6 0 1.9l4.6 1.5 1.7 5.2c.3.8 1.3 1 1.9.4l2.5-2.4 4.6 3.4c.7.5 1.7.1 1.9-.7l3-14.5c.2-1-.7-1.9-1.6-1.5zM9 13.5l8.5-5.3-6.9 6.3-.3 3-1.3-4z" />
    </svg>
  );
}
function IconYouTube() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M21.6 7.2a2.6 2.6 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 002.4 7.2 27 27 0 002 12a27 27 0 00.4 4.8 2.6 2.6 0 001.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.6 2.6 0 001.8-1.8A27 27 0 0022 12a27 27 0 00-.4-4.8zM10 15.2V8.8l5.2 3.2-5.2 3.2z" />
    </svg>
  );
}
function IconDzen() {
  /* официальный символ Дзена: плавная четырёхлучевая звезда с вогнутыми дугами */
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 1c0 6 5 11 11 11-6 0-11 5-11 11 0-6-5-11-11-11 6 0 11-5 11-11z" />
    </svg>
  );
}
function IconMax() {
  /* официальный знак MAX (max.ru): скруглённое облачко с мягким хвостиком
     в левом нижнем углу; вырез-«отверстие» по центру — через evenodd */
  return (
    <svg width="20" height="20" viewBox="-4 -4 108 108" aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M50.757 0.262C78.293 0.262 99.886 22.597 99.886 50.147 99.886 77.697 77.607 99.49 51.021 99.49 41.586 99.49 37.014 98.162 29.65 92.947 29.143 92.59 28.45 92.683 28.021 93.14 22.357 99.183 7.85 103.426 7.186 95.176 7.186 80.79 0 71.447 0 49.876 0 21.555 23.221 0.262 50.757 0.262ZM51.529 24.812C38.464 24.126 28.264 33.197 26.014 47.383 24.15 59.133 27.45 73.455 30.279 74.176 31.479 74.483 34.357 72.276 36.457 70.297 36.85 69.926 37.45 69.862 37.907 70.147 41.179 72.147 44.879 73.647 48.957 73.862 62.371 74.562 74.257 64.062 74.964 50.647 75.664 37.233 64.943 25.505 51.529 24.805V24.812Z"
      />
    </svg>
  );
}

const ICONS = {
  "https://vk.ru/nevzastava": IconVK,
  "https://t.me/nevskaya_zastava": IconTelegram,
  "https://www.youtube.com/channel/UCj9TYjk7xHYjKmU0O23zaBw/featured?view_as=subscriber": IconYouTube,
  "https://dzen.ru/nevzastava": IconDzen,
  "https://max.ru/id7811332169_gos": IconMax,
};

export default function Footer() {
  const { t, lang } = useApp();
  const social = SOCIALS;

  return (
    <footer id="contacts" className="footer-surface bg-navy text-paper" style={{ scrollMarginTop: 128 }}>
      {/* три колонки: [1fr_auto_1fr] — левая у левой линии сетки, центральная
          ровно по центру, «СОЦСЕТИ» примыкает к правой линии контейнера */}
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-12 font-sans text-sm font-normal leading-normal text-paper sm:grid-cols-2 md:grid-cols-[1fr_auto_1fr] md:gap-8 md:px-8">
        {/* колонка 1: адреса — у левой линии сетки */}
        <div className="md:min-w-0">
          <h2 className="subhead text-ochre">{t("footer.addresses")}</h2>
          <ul className="mt-4 space-y-4">
            <li>
              <span className="block font-semibold uppercase tracking-wide text-ochre">{lang === "ru" ? "Музей" : "Museum"}</span>
              <span className="mt-1 block">{t("footer.address")}</span>
            </li>
            <li>
              <span className="block font-semibold uppercase tracking-wide text-ochre">{lang === "ru" ? "Офис" : "Office"}</span>
              <span className="mt-1 block">{t("footer.office")}</span>
            </li>
          </ul>
        </div>

        {/* колонка 2: связь и запись — ровно по центру сетки */}
        <div className="md:justify-self-center">
          <h2 className="subhead text-ochre">{t("footer.contact")}</h2>
          <ul className="mt-4 space-y-4">
            <li>
              <a href={PHONE_TEL} className="block hover:text-ochre">
                {t("footer.phoneWork")}
              </a>
            </li>
            <li>
              <a href="tel:+78124120057" className="block hover:text-ochre">
                {t("footer.phoneAdmin")}
              </a>
            </li>
            <li>
              <a href={EMAIL_MAILTO} className="hover:text-ochre">
                {t("footer.email")}
              </a>
            </li>
          </ul>
        </div>

        {/* колонка 3: соцсети + отзывы — примыкает к правой линии сетки */}
        <div className="md:min-w-0 md:justify-self-end">
          <h2 className="subhead text-ochre">{t("footer.socials")}</h2>
          <ul className="mt-4 flex gap-3">
            {social.map((s) => {
              const Icon = ICONS[s.url];
              return (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name[lang]}
                    className="flex h-12 w-12 items-center justify-center border-2 border-paper hover:bg-paper hover:text-navy"
                  >
                    {Icon ? <Icon /> : s.name[lang]}
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="mt-5">
            <a
              href={MAPS_REVIEWS}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 hover:text-ochre"
            >
              <span className="text-ochre">★</span>
              {t("footer.reviews")}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-paper/25">
        <p className="mx-auto max-w-[1440px] px-4 py-3 text-center text-sm font-normal leading-normal text-paper md:px-8">{t("footer.copyright")}</p>
      </div>
    </footer>
  );
}
