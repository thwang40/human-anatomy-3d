// Writes scripts/vocab-audio.json and prints which topics show which words.
import { VOCAB, slug } from "../src/vocab.js";
import { ORGANS } from "../src/i18n.js";
import { systemKeys } from "../src/narration.js";
import { vocabForTopic } from "../src/vocabmatch.js";
import { writeFileSync } from "node:fs";
const items = [];
for (const v of VOCAB) {
  items.push({ file: slug(v.word) + "-word.mp3", text: v.word, voice: "en-US-AriaNeural" });
  items.push({ file: slug(v.word) + "-ex1.mp3", text: v.ex[0][0], voice: "en-US-AriaNeural" });
  items.push({ file: slug(v.word) + "-ex2.mp3", text: v.ex[1][0], voice: "en-US-GuyNeural" });
}
writeFileSync(new URL("./vocab-audio.json", import.meta.url), JSON.stringify(items, null, 1));
const cover = Object.fromEntries(VOCAB.map((v) => [v.word, []]));
const topics = [...systemKeys().map((s) => ["sys", s]), ...Object.keys(ORGANS).map((o) => ["org", o])];
const perTopic = {};
for (const [t, k] of topics) { const ws = vocabForTopic(t, k).map((x) => x.v.word); perTopic[t + ":" + k] = ws; ws.forEach((w) => cover[w].push(t + ":" + k)); }
console.log(items.length, "audio items");
console.log("uncovered:", Object.entries(cover).filter(([, v]) => !v.length).map(([w]) => w));
console.log(JSON.stringify(cover));
console.log("circulatory:", perTopic["sys:circulatory"].join(", "));
