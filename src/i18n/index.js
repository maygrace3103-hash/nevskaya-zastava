import ruSource from "./ru.js";
import en from "./en.js";
import { typografDeep } from "../utils/typograf.js";

/* Русский словарь проходит единую типографику (неразрывные пробелы),
   английский словарь остаётся без изменений. */
export const ru = typografDeep(ruSource);
export { en };
