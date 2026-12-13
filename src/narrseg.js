// v8: narration segments (exactly what each MP3 speaks, in order) shared by the panel and the cue generator
import { ORGANS } from "./i18n.js";
import { ORGAN_FACT } from "./explain.js";
import { systemInfo } from "./narration.js";
const cjk = (l) => l === "zh-TW" || l === "ja";
export function splitSentences(text, l) {
  const s = String(text).trim(), out = []; let cur = "";
  for (let i = 0; i < s.length; i++) {
    const c = s[i]; cur += c;
    const cut = cjk(l) ? /[。！？；]/.test(c) : /[.!?;]/.test(c) && (i === s.length - 1 || /\s/.test(s[i + 1]));
    if (cut) { if (cur.trim()) out.push(cur.trim()); cur = ""; }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
// slots: name, role, fn, fact0.. ; each slot is a list of sentence strings (display text)
export function narrSlots(kind, key, l) {
  if (kind === "sys") {
    const i = systemInfo(key);
    const o = { name: [i.name[l]], role: [i.role[l]], fn: splitSentences(i.overview[l], l) };
    i.facts.forEach((f, k) => (o["fact" + k] = splitSentences(f[l], l)));
    return o;
  }
  const o = ORGANS[key];
  return { name: [o.name[l]], fn: splitSentences(o.fn[l], l), fact0: splitSentences(ORGAN_FACT[key][l], l) };
}
export function slotOrder(slots) { return Object.keys(slots); }
export function flatSegments(slots) { const a = []; for (const k of Object.keys(slots)) for (const s of slots[k]) a.push(s); return a; }
// spoken weight of a segment (used to place boundaries between detected pauses)
export function segWeight(s, l) {
  s = s.replace(/CO₂/g, cjk(l) ? "二氧化碳" : "CO2");
  if (cjk(l)) { const ch = (s.match(/[\u3040-\u30ff\u3400-\u9fff]/g) || []).length, dg = (s.match(/[0-9]/g) || []).length, lat = (s.match(/[A-Za-z]/g) || []).length; return ch + dg * 1.6 + lat * 0.4 + 2; }
  const le = (s.match(/\p{L}/gu) || []).length, dg = (s.match(/[0-9]/g) || []).length, pu = (s.match(/[,–—:]/g) || []).length;
  return le + dg * 3.2 + pu * 3 + 8;
}
