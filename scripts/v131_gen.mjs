import { readFileSync, writeFileSync } from "node:fs";
const d = new URL(".", import.meta.url).pathname;
const id = readFileSync(d + "v131_id.txt", "utf8").trim(), ja = readFileSync(d + "v131_ja.txt", "utf8").trim();
const src = readFileSync(d + "../src/vocab_colloc.js", "utf8").split("\n");
const out = src.map((l) => l.startsWith("const RAW_ID =") ? "const RAW_ID = " + JSON.stringify(id) + ";" : l.startsWith("const RAW_JA =") ? "const RAW_JA = " + JSON.stringify(ja) + ";" : l);
out[0] = "// v13.1: cross-domain everyday collocations, beginner-only partner words (A1 Indonesian / N5 Japanese). English glosses only.";
writeFileSync(d + "../src/vocab_colloc.js", out.join("\n"));
console.log("written");
