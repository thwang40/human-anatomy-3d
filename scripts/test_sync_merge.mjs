// node scripts/test_sync_merge.mjs
import assert from "node:assert/strict";
import { packMarks, applyMarks, mergeMarks, marksSig } from "../src/sync_merge.js";
const st = (items = {}, tomb = {}) => ({ items, tomb });
const round = (local, cloud) => applyMarks(st(), mergeMarks(packMarks(local), cloud));
let n = 0; const ok = (name, fn) => { fn(); n++; console.log("ok", name); };
ok("local newer wins", () => { const r = round(st({ a: { word: "new", t: 5, u: 20 } }), { a: { word: "old", t: 5, updatedAt: 10 } }); assert.equal(r.items.a.word, "new"); assert.equal(r.items.a.u, 20); });
ok("remote newer wins", () => { const r = round(st({ a: { word: "old", t: 5, u: 10 } }), { a: { word: "new", t: 30, updatedAt: 30 } }); assert.equal(r.items.a.word, "new"); assert.equal(r.items.a.t, 30); });
ok("remote tombstone deletes older local item", () => { const r = round(st({ a: { t: 5, u: 10 } }), { a: { deleted: true, updatedAt: 15 } }); assert.equal(r.items.a, undefined); assert.equal(r.tomb.a, 15); });
ok("local tombstone deletes older remote item", () => { const r = round(st({}, { a: 40 }), { a: { t: 30, updatedAt: 30 } }); assert.equal(r.items.a, undefined); assert.equal(r.tomb.a, 40); });
ok("newer re-stamp revives tombstoned item", () => { const r = round(st({ a: { t: 50, u: 50 } }), { a: { deleted: true, updatedAt: 40 } }); assert.ok(r.items.a); assert.equal(r.tomb.a, undefined); });
ok("first sign-in keeps every local bookmark (empty cloud)", () => { const loc = st({ "sys:heart": { t: 1, u: 1 }, "voc:artery": { word: "artery", ctx: "sys", ck: "circulatory", t: 2, u: 2 }, "sim:urine:2@male": { mode: "urine", stage: 2, sex: "male", t: 3, u: 3 } }); const r = round(loc, {}); assert.deepEqual(Object.keys(r.items).sort(), Object.keys(loc.items).sort()); assert.equal(r.items["voc:artery"].word, "artery"); });
ok("union of devices", () => { const r = round(st({ a: { t: 1, u: 1 } }), { b: { t: 2, updatedAt: 2 } }); assert.deepEqual(Object.keys(r.items).sort(), ["a", "b"]); });
ok("local stamp after local delete packs as item", () => { const p = packMarks(st({ a: { t: 9, u: 9 } }, { a: 5 })); assert.equal(p.a.deleted, undefined); });
ok("undefined fields are dropped (Firestore-safe)", () => { const p = packMarks(st({ a: { t: 1, u: 1, sex: undefined } })); assert.ok(!("sex" in p.a)); });
ok("sig changes on delete", () => { const a = st({ a: { u: 1 } }), b = st({}, { a: 2 }); assert.notEqual(marksSig(a), marksSig(b)); });
console.log("passed", n);
