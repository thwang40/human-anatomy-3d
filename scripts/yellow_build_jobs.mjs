import { readFileSync, writeFileSync } from "node:fs";
import { YELLOW_STEPS } from "../src/yellow_data.js";
import { YELLOW_VOCAB_EN, YELLOW_VOCAB_ID, YELLOW_VOCAB_JA } from "../src/yellow_vocab_data.js";
import { splitSentences } from "../src/narrseg.js";
import { plainJa } from "../src/vocab_beg.js";

const ROOT = new URL("../", import.meta.url).pathname;
const clean = (s, l) => (l === "ja" ? plainJa(s) : s).replace(/\*/g, "").trim();

const VOICES = {
  en: "en-US-AriaNeural",
  "zh-TW": "zh-TW-HsiaoChenNeural",
  ja: "ja-JP-NanamiNeural",
  fr: "fr-FR-DeniseNeural",
};

const edgeJobs = [];
for (const l of ["en", "zh-TW", "ja", "fr"]) {
  YELLOW_STEPS.forEach((st, i) => {
    const f = "s" + String(i + 1).padStart(2, "0") + ".mp3";
    const sep = l === "ja" || l === "zh-TW" ? "。" : ". ";
    const text = clean(st.t[l], l) + sep + clean(st.x[l], l);
    edgeJobs.push({ dir: "yellow/" + l, file: f, text, voice: VOICES[l], rate: "-5%" });
  });
}
for (const v of YELLOW_VOCAB_EN) {
  edgeJobs.push({ dir: "vocab", file: v.key + "-word.mp3", text: v.word, voice: VOICES.en, rate: "-5%" });
  edgeJobs.push({ dir: "vocab", file: v.key + "-ex1.mp3", text: v.ex[0][0], voice: VOICES.en, rate: "-5%" });
}
for (const v of YELLOW_VOCAB_JA) {
  edgeJobs.push({ dir: "vocab-ja", file: v.key + "-word.mp3", text: plainJa(v.word), voice: VOICES.ja, rate: "-10%" });
  edgeJobs.push({ dir: "vocab-ja", file: v.key + "-ex1.mp3", text: plainJa(v.ex[0][0]), voice: VOICES.ja, rate: "-10%" });
  for (const c of v.colloc) {
    edgeJobs.push({ dir: "colloc-ja", file: c.key + ".mp3", text: plainJa(c.text), voice: VOICES.ja, rate: "-10%" });
  }
}
writeFileSync(ROOT + "scripts/yellow-edge-jobs.json", JSON.stringify(edgeJobs, null, 2));

const jobsPath = ROOT + "scripts/pt-id/pt-id-jobs.json";
const allPt = JSON.parse(readFileSync(jobsPath, "utf8"));
const existing = new Set(allPt.map((j) => j.out));
const eyePt = [];
const pushPt = (out, segs, cat, cue) => {
  if (existing.has(out)) {
    eyePt.push(allPt.find((j) => j.out === out));
    return;
  }
  const job = { out, segs, cat, cue, voice: allPt.length % 4 };
  allPt.push(job);
  existing.add(out);
  eyePt.push(job);
};

YELLOW_STEPS.forEach((st, i) => {
  const f = "s" + String(i + 1).padStart(2, "0");
  const title = clean(st.t.id, "id");
  const body = splitSentences(clean(st.x.id, "id"), "id");
  pushPt("yellow/id/" + f, [title, ...body], "eye narration (yellow/id/s*)", true);
});
for (const v of YELLOW_VOCAB_ID) {
  pushPt("vocab-id/" + v.key + "-word", [v.word], "eye vocab (brid-*)", false);
  pushPt("vocab-id/" + v.key + "-ex1", [v.ex[0][0]], "eye vocab (brid-*)", false);
}
for (const v of YELLOW_VOCAB_ID) {
  for (const c of v.colloc) {
    pushPt("colloc-id/" + c.key, [c.text], "eye vocab collocations (brid-*-c*)", false);
  }
}
writeFileSync(jobsPath, JSON.stringify(allPt, null, 2));
writeFileSync(ROOT + "scripts/pt-id/yellow-id-jobs.json", JSON.stringify(eyePt, null, 2));
console.log(JSON.stringify({ edgeJobs: edgeJobs.length, eyePt: eyePt.length, totalPt: allPt.length }));
