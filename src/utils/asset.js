/* Публичный URL ассета из public/ с учётом base Vite (GitHub Pages).
   Пример: asset("/logo-mnz.png") → "/nevskaya-zastava/logo-mnz.png". */
export function asset(path = "") {
  const base = import.meta.env.BASE_URL || "/";
  return `${base.replace(/\/$/, "")}/${String(path).replace(/^\//, "")}`;
}
