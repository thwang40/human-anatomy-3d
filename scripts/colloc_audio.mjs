// Writes scripts/colloc-audio.json (v13 collocation TTS items).
import { COLLOC } from "../src/vocab_colloc.js";
import { plainJa } from "../src/vocab_beg.js";
import { writeFileSync } from "node:fs";
const items = [];
for (const [key, list] of Object.entries(COLLOC)) list.forEach((x, i) => {
  const ja = key.startsWith("vja-");
  items.push({ dir: ja ? "colloc-ja" : "colloc-id", file: key + "-c" + (i + 1) + ".mp3", text: ja ? plainJa(x[0]) : x[0], voice: ja ? "ja-JP-NanamiNeural" : "id-ID-GadisNeural", alt: ja ? "ja-JP-KeitaNeural" : "id-ID-ArdiNeural" });
});
writeFileSync(new URL("./colloc-audio.json", import.meta.url), JSON.stringify(items, null, 1));
console.log(items.length, "items");
