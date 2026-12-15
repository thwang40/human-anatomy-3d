// Sentence start times for hemorrhoid narration (one cue per displayed body sentence; audio = title + body).
import { HEM_STEPS } from "../src/hemorrhoids_data.js";
import { splitSentences } from "../src/narrseg.js";
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
const ROOT = new URL("../", import.meta.url).pathname;
const cjk = (l) => l === "zh-TW" || l === "ja";
const weight = (s) => (cjk(l0) ? (s.match(/[\u3040-\u30ff\u3400-\u9fff]/g) || []).length + (s.match(/[0-9]/g) || []).length * 1.6 + 2 : (s.match(/\p{L}/gu) || []).length + (s.match(/[,–—:;]/g) || []).length * 3 + 8);
let l0 = "en";
function silences(file) {
  const r = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-af", "silencedetect=noise=-38dB:d=0.12", "-f", "null", "-"], { encoding: "utf8" }).stderr;
  const sil = []; let st = null, dur = 0;
  for (const line of r.split("\n")) {
    let m = line.match(/silence_start: ([\d.]+)/); if (m) st = +m[1];
    m = line.match(/silence_end: ([\d.]+)/); if (m && st !== null) { sil.push([st, +m[1]]); st = null; }
    m = line.match(/Duration: (\d+):(\d+):([\d.]+)/); if (m) dur = +m[1] * 3600 + +m[2] * 60 + +m[3];
  }
  if (st !== null) sil.push([st, dur]);
  return { sil, dur };
}
const out = {}; let stat = { files: 0, fallback: 0 };
for (const l of ["en", "zh-TW", "id", "ja", "fr"]) { l0 = l; HEM_STEPS.forEach((s, i) => {
  const f = "s" + String(i + 1).padStart(2, "0");
  const body = splitSentences(s.x[l].replace(/\*/g, ""), l);
  const segs = [s.t[l], ...body]; const n = segs.length; // boundaries between n segments
  const { sil, dur } = silences(ROOT + "public/audio/hem/" + l + "/" + f + ".mp3");
  const s0 = sil.length && sil[0][0] < 0.05 ? sil[0][1] : 0;
  const last = sil.length && sil[sil.length - 1][1] >= dur - 0.05 ? sil[sil.length - 1][0] : dur;
  const inner = sil.filter(([a, b]) => a > s0 + 0.05 && b < last - 0.05);
  const w = segs.map(weight), W = w.reduce((a, b) => a + b, 0);
  const est = []; let acc = 0; for (let k = 0; k < n - 1; k++) { acc += w[k]; est.push(s0 + (last - s0) * (acc / W)); }
  const m = inner.length, k = n - 1, span = last - s0, INF = 1e18;
  let starts;
  if (k === 0) starts = [s0];
  else if (m >= k) {
    const cost = (i, j) => { const [a, b] = inner[j], mid = (a + b) / 2, d = (mid - est[i]) / span; return d * d * 40 - Math.min(b - a, 0.8) * 0.9; };
    const D = Array.from({ length: k + 1 }, () => new Float64Array(m + 1).fill(INF)), P = Array.from({ length: k + 1 }, () => new Int32Array(m + 1).fill(-1));
    for (let j = 0; j <= m; j++) D[0][j] = 0;
    for (let a = 1; a <= k; a++) for (let j = a; j <= m; j++) { const skip = D[a][j - 1], take = D[a - 1][j - 1] + cost(a - 1, j - 1); if (take <= skip) { D[a][j] = take; P[a][j] = j - 1; } else { D[a][j] = skip; P[a][j] = P[a][j - 1]; } }
    const pick = []; let j = m; for (let a = k; a >= 1; a--) { const pj = P[a][j]; pick.unshift(pj); j = pj; }
    starts = [s0, ...pick.map((pj) => Math.max(inner[pj][0], inner[pj][1] - 0.08))];
  } else { starts = [s0, ...est]; stat.fallback++; }
  out[l + "/" + f] = starts.slice(1).map((x) => +x.toFixed(2)); // body sentence starts
  stat.files++;
}); }
writeFileSync(ROOT + "public/audio/hem/cues.json", JSON.stringify(out));
console.log(JSON.stringify(stat), JSON.stringify(out["en/s04"]), JSON.stringify(out["ja/s09"]));
