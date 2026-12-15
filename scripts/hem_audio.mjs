// Writes scripts/hem-audio.json: narration text per step and language.
import { HEM_STEPS } from "../src/hemorrhoids_data.js";
import { plainJa } from "../src/vocab_beg.js";
import { writeFileSync } from "node:fs";
const items = [];
for (const l of ["en", "zh-TW", "id", "ja", "fr"]) HEM_STEPS.forEach((s, i) => {
  const title = plainJa(s.t[l]), body = plainJa(s.x[l]).replace(/\*/g, "");
  const text = title + (/[。！？]$/.test(title) ? "" : l === "ja" || l === "zh-TW" ? "。" : ".") + (l === "ja" || l === "zh-TW" ? "" : " ") + body;
  items.push({ lang: l, file: "s" + String(i + 1).padStart(2, "0") + ".mp3", text, sentences: [title, body] });
});
writeFileSync(new URL("./hem-audio.json", import.meta.url), JSON.stringify(items, null, 1));
console.log(items.length, "items");
