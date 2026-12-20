import { copyFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

/* GitHub Pages отдаёт 404.html для неизвестных путей. Копия index.html
   позволяет SPA-роутеру открыть /programs, /visitors или /history
   даже после прямой перезагрузки внутренней страницы. */
const source = resolve("dist/index.html");
const target = resolve("dist/404.html");

if (!existsSync(source)) {
  console.error("dist/index.html not found — run vite build first");
  process.exit(1);
}

copyFileSync(source, target);
console.log("GitHub Pages fallback: copied dist/index.html → dist/404.html");
