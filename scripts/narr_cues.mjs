// v8: builds src/narr_cues.json — segment start times for every narration MP3,
// by detecting the real pauses in each file (ffmpeg silencedetect) and matching them to sentence boundaries.
import { ORGANS } from "../src/i18n.js";
import { systemKeys } from "../src/narration.js";
import { narrSlots, flatSegments, segWeight } from "../src/narrseg.js";
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
const ROOT = new URL("../", import.meta.url).pathname;
function probe(file) {
  const out = execFileSync("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-af", "silencedetect=noise=-38dB:d=0.12", "-f", "null", "-"], { stdio: ["ignore", "pipe", "pipe"], encoding: "utf8" }).toString();
  return out;
}
function run(file) {
  let err = "";
  try { execFileSync("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-af", "silencedetect=noise=-38dB:d=0.12", "-f", "null", "-"], { stdio: ["ignore", "ignore", "pipe"] }); } catch (e) { err = String(e.stderr || ""); }
  return err;
}
function silences(file) {
  const r = require_spawn(file);
  const sil = []; let st = null; let dur = 0;
  for (const line of r.split("\n")) {
    let m = line.match(/silence_start: ([\d.]+)/); if (m) st = +m[1];
    m = line.match(/silence_end: ([\d.]+)/); if (m && st !== null) { sil.push([st, +m[1]]); st = null; }
    m = line.match(/Duration: (\d+):(\d+):([\d.]+)/); if (m) dur = +m[1] * 3600 + +m[2] * 60 + +m[3];
  }
  if (st !== null) sil.push([st, dur]);
  return { sil, dur };
}
import { spawnSync } from "node:child_process";
function require_spawn(file) { return spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-af", "silencedetect=noise=-38dB:d=0.12", "-f", "null", "-"], { encoding: "utf8" }).stderr; }
const cues = {}; let stats = { files: 0, segs: 0, matched: 0, err: 0 };
for (const l of ["en", "zh-TW", "id", "ja", "fr"]) {
  const items = [...systemKeys().map((id) => ["sys-" + id, "sys", id]), ...Object.keys(ORGANS).map((k) => ["org-" + k, "org", k])];
  for (const [fid, kind, key] of items) {
    const segs = flatSegments(narrSlots(kind, key, l)), n = segs.length;
    const { sil, dur } = silences(ROOT + "public/audio/" + l + "/" + fid + ".mp3");
    const s0 = sil.length && sil[0][0] < 0.05 ? sil[0][1] : 0;
    const last = sil.length && sil[sil.length - 1][1] >= dur - 0.05 ? sil[sil.length - 1][0] : dur;
    const inner = sil.filter(([a, b]) => a > s0 + 0.05 && b < last - 0.05);
    const w = segs.map((s) => segWeight(s, l)), W = w.reduce((a, b) => a + b, 0);
    const est = []; let acc = 0; for (let i = 0; i < n - 1; i++) { acc += w[i]; est.push(s0 + (last - s0) * (acc / W)); }
    // DP: choose n-1 pauses in order, minimizing (pause mid - estimate)^2 and preferring longer pauses
    const m = inner.length, k = n - 1, span = last - s0, INF = 1e18;
    const cost = (i, j) => { const [a, b] = inner[j], mid = (a + b) / 2, d = (mid - est[i]) / span; return d * d * 40 - Math.min(b - a, 0.8) * 0.9; };
    let starts;
    if (k === 0) starts = [s0];
    else if (m >= k) {
      const D = Array.from({ length: k + 1 }, () => new Float64Array(m + 1).fill(INF)), P = Array.from({ length: k + 1 }, () => new Int32Array(m + 1).fill(-1));
      for (let j = 0; j <= m; j++) D[0][j] = 0;
      for (let i = 1; i <= k; i++) for (let j = i; j <= m; j++) {
        const skip = D[i][j - 1], take = D[i - 1][j - 1] + cost(i - 1, j - 1);
        if (take <= skip) { D[i][j] = take; P[i][j] = j - 1; } else { D[i][j] = skip; P[i][j] = P[i][j - 1]; }
      }
      const pick = []; let j = m; for (let i = k; i >= 1; i--) { const pj = P[i][j]; pick.unshift(pj); j = pj; }
      starts = [s0, ...pick.map((pj) => Math.max(inner[pj][0], inner[pj][1] - 0.08))];
      stats.matched += k;
    } else { starts = [s0, ...est]; stats.err++; }
    cues[l + "/" + fid] = [ +dur.toFixed(2), ...starts.map((x) => +x.toFixed(2)) ];
    stats.files++; stats.segs += n;
  }
}
writeFileSync(ROOT + "src/narr_cues.json", JSON.stringify(cues));
console.log(JSON.stringify(stats));
