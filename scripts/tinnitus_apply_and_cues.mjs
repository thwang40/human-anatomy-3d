import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { spawnSync } from "node:child_process";
import { TINNITUS_STEPS } from "../src/tinnitus_data.js";
import { splitSentences } from "../src/narrseg.js";

const ROOT = new URL("../", import.meta.url).pathname;
const STAGE = "/workspace/pt-id-stage";
const tinnitusPt = JSON.parse(readFileSync(ROOT + "scripts/pt-id/tinnitus-id-jobs.json", "utf8"));

const probs = [];
const voices = {};
const idCues = {};
for (const j of tinnitusPt) {
  const mp3 = STAGE + "/" + j.out + ".mp3";
  const meta = JSON.parse(readFileSync(STAGE + "/" + j.out + ".json", "utf8"));
  voices[j.voice] = (voices[j.voice] || 0) + 1;
  const maxR = Math.max(...(meta.retries || [0]));
  const minSeg = Math.min(...(meta.segDur || [meta.dur || 0]));
  if (maxR >= 99 || (meta.dur || 0) < 0.35 || (j.cue && minSeg < 0.4)) {
    probs.push({ out: j.out, dur: meta.dur, retries: meta.retries, segDur: meta.segDur });
  }
  const dest = ROOT + "public/audio/" + j.out + ".mp3";
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(mp3, dest);
  if (j.cue) {
    const f = j.out.split("/").pop();
    const bodyCount = splitSentences(TINNITUS_STEPS[+f.slice(1) - 1].x.id.replace(/\*/g, ""), "id").length;
    const starts = meta.starts.slice(1).map((x) => +x.toFixed(2));
    if (starts.length !== bodyCount) probs.push({ out: j.out, cueMismatch: [starts.length, bodyCount] });
    idCues["id/" + f] = starts;
  }
}

const cjk = (l) => l === "zh-TW" || l === "ja";
let l0 = "en";
const weight = (s) => (cjk(l0)
  ? (s.match(/[\u3040-\u30ff\u3400-\u9fff]/g) || []).length + (s.match(/[0-9]/g) || []).length * 1.6 + 2
  : (s.match(/\p{L}/gu) || []).length + (s.match(/[,–—:;]/g) || []).length * 3 + 8);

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

const out = { ...idCues };
const stat = { files: Object.keys(idCues).length, fallback: 0 };
for (const l of ["en", "zh-TW", "ja", "fr"]) {
  l0 = l;
  TINNITUS_STEPS.forEach((s, i) => {
    const f = "s" + String(i + 1).padStart(2, "0");
    const body = splitSentences(s.x[l].replace(/\*/g, ""), l);
    const segs = [s.t[l], ...body];
    const n = segs.length;
    const { sil, dur } = silences(ROOT + "public/audio/tinnitus/" + l + "/" + f + ".mp3");
    const s0 = sil.length && sil[0][0] < 0.05 ? sil[0][1] : 0;
    const last = sil.length && sil[sil.length - 1][1] >= dur - 0.05 ? sil[sil.length - 1][0] : dur;
    const inner = sil.filter(([a, b]) => a > s0 + 0.05 && b < last - 0.05);
    const w = segs.map(weight), W = w.reduce((a, b) => a + b, 0);
    const est = []; let acc = 0; for (let k = 0; k < n - 1; k++) { acc += w[k]; est.push(s0 + (last - s0) * (acc / W)); }
    const m = inner.length, k = n - 1, span = last - s0, INF = 1e18;
    let starts;
    if (k === 0) starts = [s0];
    else if (m >= k) {
      const cost = (ii, jj) => { const [a, b] = inner[jj], mid = (a + b) / 2, d = (mid - est[ii]) / span; return d * d * 40 - Math.min(b - a, 0.8) * 0.9; };
      const D = Array.from({ length: k + 1 }, () => new Float64Array(m + 1).fill(INF));
      const P = Array.from({ length: k + 1 }, () => new Int32Array(m + 1).fill(-1));
      for (let j = 0; j <= m; j++) D[0][j] = 0;
      for (let a = 1; a <= k; a++) for (let j = a; j <= m; j++) {
        const skip = D[a][j - 1], take = D[a - 1][j - 1] + cost(a - 1, j - 1);
        if (take <= skip) { D[a][j] = take; P[a][j] = j - 1; } else { D[a][j] = skip; P[a][j] = P[a][j - 1]; }
      }
      const pick = []; let j = m; for (let a = k; a >= 1; a--) { const pj = P[a][j]; pick.unshift(pj); j = pj; }
      starts = [s0, ...pick.map((pj) => Math.max(inner[pj][0], inner[pj][1] - 0.08))];
    } else { starts = [s0, ...est]; stat.fallback++; }
    out[l + "/" + f] = starts.slice(1).map((x) => +x.toFixed(2));
    stat.files++;
  });
}
writeFileSync(ROOT + "public/audio/tinnitus/cues.json", JSON.stringify(out));
console.log(JSON.stringify({ copiedPt: tinnitusPt.length, voices, probs, stat, sampleId: out["id/s08"], sampleZh: out["zh-TW/s08"] }));
