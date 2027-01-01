import { readFileSync, writeFileSync } from "node:fs";
import { TINNITUS_STEPS } from "../src/tinnitus_data.js";
import { TINNITUS_VOCAB_EN, TINNITUS_VOCAB_ID, TINNITUS_VOCAB_JA } from "../src/tinnitus_vocab_data.js";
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
  TINNITUS_STEPS.forEach((st, i) => {
    const f = "s" + String(i + 1).padStart(2, "0") + ".mp3";
    const sep = l === "ja" || l === "zh-TW" ? "。" : ". ";
    const text = clean(st.t[l], l) + sep + clean(st.x[l], l);
    edgeJobs.push({ dir: "tinnitus/" + l, file: f, text, voice: VOICES[l], rate: "-5%" });
  });
}
for (const v of TINNITUS_VOCAB_EN) {
  edgeJobs.push({ dir: "vocab", file: v.key + "-word.mp3", text: v.word, voice: VOICES.en, rate: "-5%" });
  edgeJobs.push({ dir: "vocab", file: v.key + "-ex1.mp3", text: v.ex[0][0], voice: VOICES.en, rate: "-5%" });
}
for (const v of TINNITUS_VOCAB_JA) {
  edgeJobs.push({ dir: "vocab-ja", file: v.key + "-word.mp3", text: plainJa(v.word), voice: VOICES.ja, rate: "-10%" });
  edgeJobs.push({ dir: "vocab-ja", file: v.key + "-ex1.mp3", text: plainJa(v.ex[0][0]), voice: VOICES.ja, rate: "-10%" });
  for (const c of v.colloc) {
    edgeJobs.push({ dir: "colloc-ja", file: c.key + ".mp3", text: plainJa(c.text), voice: VOICES.ja, rate: "-10%" });
  }
}
writeFileSync(ROOT + "scripts/tinnitus-edge-jobs.json", JSON.stringify(edgeJobs, null, 2));

const jobsPath = ROOT + "scripts/pt-id/pt-id-jobs.json";
const allPt = JSON.parse(readFileSync(jobsPath, "utf8"));
const existing = new Set(allPt.map((j) => j.out));
const tinnitusPt = [];
const pushPt = (out, segs, cat, cue) => {
  if (existing.has(out)) {
    tinnitusPt.push(allPt.find((j) => j.out === out));
    return;
  }
  const job = { out, segs, cat, cue, voice: allPt.length % 4 };
  allPt.push(job);
  existing.add(out);
  tinnitusPt.push(job);
};

TINNITUS_STEPS.forEach((st, i) => {
  const f = "s" + String(i + 1).padStart(2, "0");
  const title = clean(st.t.id, "id");
  const body = splitSentences(clean(st.x.id, "id"), "id");
  pushPt("tinnitus/id/" + f, [title, ...body], "tinnitus narration (tinnitus/id/s*)", true);
});
for (const v of TINNITUS_VOCAB_ID) {
  pushPt("vocab-id/" + v.key + "-word", [v.word], "tinnitus vocab (tnid-*)", false);
  pushPt("vocab-id/" + v.key + "-ex1", [v.ex[0][0]], "tinnitus vocab (tnid-*)", false);
}
for (const v of TINNITUS_VOCAB_ID) {
  for (const c of v.colloc) {
    pushPt("colloc-id/" + c.key, [c.text], "tinnitus vocab collocations (tnid-*-c*)", false);
  }
}
writeFileSync(jobsPath, JSON.stringify(allPt, null, 2));
writeFileSync(ROOT + "scripts/pt-id/tinnitus-id-jobs.json", JSON.stringify(tinnitusPt, null, 2));
console.log(JSON.stringify({ edgeJobs: edgeJobs.length, tinnitusPt: tinnitusPt.length, totalPt: allPt.length }));
