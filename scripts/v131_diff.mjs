import fs from "node:fs";
const o = JSON.parse(fs.readFileSync("/tmp/colloc-audio-old.json")), n = JSON.parse(fs.readFileSync("scripts/colloc-audio.json"));
const om = new Map(o.map((x) => [x.dir + "/" + x.file, x.text])), nm = new Set(n.map((x) => x.dir + "/" + x.file));
const ch = n.filter((x) => om.get(x.dir + "/" + x.file) !== x.text), orph = o.filter((x) => !nm.has(x.dir + "/" + x.file));
for (const x of [...ch, ...orph]) { try { fs.unlinkSync("public/audio/" + x.dir + "/" + x.file); } catch (e) {} }
fs.writeFileSync("scripts/v131_changed.json", JSON.stringify(ch.map((x) => x.dir + "/" + x.file)));
console.log("new total", n.length, "to regen", ch.length, "id", ch.filter((x) => x.dir == "colloc-id").length, "ja", ch.filter((x) => x.dir == "colloc-ja").length, "orphans removed", orph.length);
