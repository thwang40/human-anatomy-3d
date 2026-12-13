import { readFileSync, writeFileSync } from "node:fs";
const P = "/workspace/human-anatomy-3d/src/vocab_beg.js";
let src = readFileSync(P, "utf8");
const grab = (name) => { const m = src.match(new RegExp("const " + name + " = (\"[\\s\\S]*?\");\\n")); return [m[1], JSON.parse(m[1])]; };
const [idLit, idRaw] = grab("RAW_ID"), [jaLit, jaRaw] = grab("RAW_JA");
const idL = idRaw.split("\n"), jaL = jaRaw.split("\n");
const ch = readFileSync("/workspace/human-anatomy-3d/scripts/v12_changes.txt", "utf8").split("\n"); let mode = null;
const plain = (s) => s.replace(/\[[^\]]*\]/g, "");
const changed = [], stats = { id: 0, ja: 0 };
for (const l of ch) {
  if (l === "#ID" || l === "#JA") { mode = l.slice(1); continue; } if (!l.trim()) continue;
  const [n, i, s, zh, en] = l.split("|"); const lines = mode === "ID" ? idL : jaL, base = mode === "ID" ? 5 : 6;
  const f = lines[+n - 1].split("|"), o = base + (+i - 1) * 3, old = f[o];
  f[o] = s; if (zh) { f[o + 1] = zh; f[o + 2] = en; }
  if (plain(old) !== plain(s)) { changed.push({ deck: mode.toLowerCase(), n: +n, i: +i, old: plain(old), text: plain(s) }); stats[mode.toLowerCase()]++; }
  lines[+n - 1] = f.join("|");
}
src = src.replace(idLit, JSON.stringify(idL.join("\n"))).replace(jaLit, JSON.stringify(jaL.join("\n")));
writeFileSync(P, src); writeFileSync("/workspace/human-anatomy-3d/scripts/v12_changed.json", JSON.stringify(changed, null, 1));
console.log(JSON.stringify(stats), changed.length);
