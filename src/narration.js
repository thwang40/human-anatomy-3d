// Shared text builders: used by the explanation panel (speech fallback) and by the MP3 generator.
import { SYSTEMS, ORGANS } from "./i18n.js";
import { SYS_EXTRA, ORGAN_FACT } from "./explain.js";
const cjk = (l) => l === "zh-TW" || l === "ja";
const join = (l, parts) => parts.filter(Boolean).map((p) => p.trim()).map((p) => (/[.!?。！？]$/.test(p) ? p : p + (cjk(l) ? "。" : "."))).join(cjk(l) ? "" : " ");
const speak = (l, s) => s.replace(/CO₂/g, l === "zh-TW" ? "二氧化碳" : l === "ja" ? "二酸化炭素" : "CO2");
export function systemKeys() { return [...Object.keys(SYSTEMS).filter((s) => s !== "reproductive"), "reproductive_male", "reproductive_female"]; }
export function systemInfo(id) {
  const base = id.startsWith("reproductive") ? "reproductive" : id;
  const s = SYSTEMS[base], x = SYS_EXTRA[id];
  return { base, color: s.color, name: s.name, role: x.role, overview: x.overview, fn: s.fn, facts: x.facts || s.facts };
}
export function systemText(id, l) { const i = systemInfo(id); return speak(l, join(l, [i.name[l], i.role[l], i.overview[l], ...i.facts.map((f) => f[l])])); }
export function organText(k, l) { const o = ORGANS[k]; return speak(l, join(l, [o.name[l], o.fn[l], ORGAN_FACT[k][l]])); }
