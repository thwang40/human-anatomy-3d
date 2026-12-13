// Which of the 24 words a topic shows: literal matches in its English text + explicit topic fallbacks.
import { VOCAB } from "./vocab.js";
import { ORGANS } from "./i18n.js";
import { ORGAN_FACT } from "./explain.js";
import { systemInfo } from "./narration.js";
export function topicEnglish(type, key) {
  if (type === "sys") { const i = systemInfo(key); return [i.name.en, i.role.en, i.overview.en, i.fn.en, ...i.facts.map((f) => f.en)].join(" \n "); }
  const o = ORGANS[key]; return [o.name.en, o.fn.en, ORGAN_FACT[key].en].join(" \n ");
}
export const vocabRegex = (v) => new RegExp("\\b(" + v.match + ")\\b", "i");
export function vocabForTopic(type, key) {
  const txt = topicEnglish(type, key), tag = type + ":" + key;
  return VOCAB.map((v) => ({ v, literal: vocabRegex(v).test(txt), fallback: v.topics.includes(tag) })).filter((x) => x.literal || x.fallback);
}
