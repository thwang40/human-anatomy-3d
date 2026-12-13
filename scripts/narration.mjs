// Builds narration scripts (identical to the on-screen explanation text) -> scripts/narration.json
import { ORGANS } from "../src/i18n.js";
import { systemKeys, systemText, organText } from "../src/narration.js";
import { writeFileSync } from "node:fs";
const items = [];
for (const l of ["en", "zh-TW", "id", "ja", "fr"]) {
  for (const id of systemKeys()) items.push({ lang: l, id: "sys-" + id, text: systemText(id, l) });
  for (const k of Object.keys(ORGANS)) items.push({ lang: l, id: "org-" + k, text: organText(k, l) });
}
writeFileSync(new URL("./narration.json", import.meta.url), JSON.stringify(items, null, 1));
console.log(items.length, "scripts");
