// Writes scripts/vocab-beg-audio.json for the beginner Indonesian / Japanese decks.
import { VOCAB_ID, VOCAB_JA } from "../src/vocab_beg.js";
import { writeFileSync } from "node:fs";
const items = [];
for (const v of VOCAB_ID) {
  items.push({ dir: "vocab-id", file: v.key + "-word.mp3", text: v.word, voice: "id-ID-GadisNeural" });
  items.push({ dir: "vocab-id", file: v.key + "-ex1.mp3", text: v.ex[0][0], voice: "id-ID-GadisNeural" });
  items.push({ dir: "vocab-id", file: v.key + "-ex2.mp3", text: v.ex[1][0], voice: "id-ID-ArdiNeural" });
}
for (const v of VOCAB_JA) {
  const reading = v.sub.split(" · ")[0];
  items.push({ dir: "vocab-ja", file: v.key + "-word.mp3", text: v.word.length <= 1 ? reading : v.word, voice: "ja-JP-NanamiNeural" });
  items.push({ dir: "vocab-ja", file: v.key + "-ex1.mp3", text: v.ex[0][0], voice: "ja-JP-NanamiNeural" });
  items.push({ dir: "vocab-ja", file: v.key + "-ex2.mp3", text: v.ex[1][0], voice: "ja-JP-KeitaNeural" });
}
writeFileSync(new URL("./vocab-beg-audio.json", import.meta.url), JSON.stringify(items, null, 1));
console.log(items.length, "items");
