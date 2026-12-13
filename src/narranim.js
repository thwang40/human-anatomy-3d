// v8: 3D narration visuals — while the explanation audio plays, the explained system is animated on the body
import * as THREE from "three";
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const NT = {
  followText: { en: "Follow text", "zh-TW": "跟讀標示", id: "Ikuti teks", ja: "読み上げ位置", fr: "Suivre le texte" },
  followTip: { en: "Highlight the sentence being read", "zh-TW": "標示語音正在唸的句子", id: "Sorot kalimat yang sedang dibacakan", ja: "読み上げ中の文をハイライト", fr: "Surligner la phrase lue" },
  narrAnim: { en: "Animating system", "zh-TW": "系統示意動畫中", id: "Animasi sistem", ja: "システムをアニメーション表示中", fr: "Animation du système" },
};
let tex = null;
function glowTex() {
  if (tex) return tex;
  const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d");
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.3, "rgba(255,255,255,0.6)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); tex = new THREE.CanvasTexture(c); return tex;
}
const plen = (p) => { let L = 0; for (let i = 1; i < p.length; i++) L += p[i].distanceTo(p[i - 1]); return L; };
function resample(p, n) {
  const L = plen(p); if (p.length < 2 || L < 1e-6) return p.map((v) => v.clone());
  const out = []; let i = 1, acc = 0;
  for (let k = 0; k < n; k++) {
    const d = (k / (n - 1)) * L;
    while (i < p.length - 1 && acc + p[i].distanceTo(p[i - 1]) < d) { acc += p[i].distanceTo(p[i - 1]); i++; }
    const seg = p[i].distanceTo(p[i - 1]) || 1e-9; out.push(p[i - 1].clone().lerp(p[i], Math.min(1, Math.max(0, (d - acc) / seg))));
  }
  return out;
}
const R = (p) => resample(p, Math.max(8, Math.ceil(plen(p) / 0.004)));
function orient(p, hub, toward) { const a = p[0].distanceTo(hub), b = p[p.length - 1].distanceTo(hub); return (toward ? a < b : a > b) ? p.slice().reverse() : p; }
function chains(start, pieces, tol = 0.01, depth = 0) {
  const end = start[start.length - 1], out = [];
  if (depth < 4) for (const q of pieces) {
    if (q[0].distanceTo(end) < tol) out.push(...chains(start.concat(q.slice(1)), pieces.filter((x) => x !== q), tol, depth + 1));
  }
  return out.length ? out : [start];
}
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const smooth = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };

export class NarrAnim {
  constructor() { this.active = false; }
  // A: anatomy, sys: system key, organ: organ key or null, organSys: organ -> system map, color: system colour
  start(A, sys, organ, organSys, color) {
    this.stop();
    this.A = A; this.sys = sys; this.organ = organ; this.t = 0; this.fade = 0; this.active = true;
    this.color = new THREE.Color(color || "#7fd1ff");
    this.saved = []; this.emis = []; this.piv = []; this.layers = []; this.extra = [];
    this.group = new THREE.Group(); this.group.name = "narrAnim"; A.root.add(this.group);
    this.build(organSys);
  }
  stop() {
    if (!this.active) return;
    for (const [m, tr, op, dw] of this.saved) { m.transparent = tr; m.opacity = op; m.depthWrite = dw; m.needsUpdate = true; }
    for (const [m, c, i] of this.emis) { m.emissive.copy(m.userData.baseEmissive || c); m.emissiveIntensity = m.userData.baseEI ?? i; }
    for (const p of this.piv) { p.g.position.copy(p.p0); p.g.scale.copy(p.s0); }
    if (this.heart) this.A.heartGroup.scale.copy(this.A.heartGroup.userData.baseScale);
    if (this.shell0 !== undefined) this.A.shellMat.uniforms.uOpacity.value = this.shell0;
    this.group.parent?.remove(this.group);
    this.group.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); });
    this.saved = []; this.emis = []; this.piv = []; this.layers = []; this.heart = false; this.shell0 = undefined; this.disc = null; this.boneY = null; this.flicker = null; this.discY = null; this.active = false;
  }
  targetOrgans(organSys) {
    const ks = Object.keys(this.A.organMeshes).filter((k) => organSys[k] === this.sys);
    if (this.sys === "heart") ks.push("aorta", "venaCava");
    if (this.sys === "eyes") ks.push("cerebrum");
    return new Set(ks);
  }
  build(organSys) {
    const A = this.A, tgt = this.targetOrgans(organSys); this.tgt = tgt;
    // dim everything else a little, glow the explained system
    for (const [k, ms] of Object.entries(A.organMeshes)) {
      if (k === "skin") continue;
      const on = tgt.has(k);
      for (const m of ms) {
        const mt = m.material; if (mt.isShaderMaterial) continue;
        if (on) { if (!this.emis.some((e) => e[0] === mt)) this.emis.push([mt, mt.emissive.clone(), mt.emissiveIntensity, k]); }
        else if (!this.saved.some((e) => e[0] === mt)) { this.saved.push([mt, mt.transparent, mt.opacity, mt.depthWrite]); mt.transparent = true; mt.opacity = Math.min(mt.opacity, 0.5) * 0.45; mt.depthWrite = false; mt.needsUpdate = true; }
      }
    }
    const P = A.paths, get = (k) => P[k] || [], W = (x, y, z) => A.warp(V(x, y, z));
    const heartC = A.heartGroup.position.clone();
    const red = "#ff4b4b", blue = "#4f8dff";
    switch (this.sys) {
      case "circulatory": {
        this.heart = 0.06;
        this.layer([...get("aorta"), ...get("arteries")].map((p) => orient(p, heartC, false)), { color: red, size: 0.016, per: 0.03, speed: 0.22 });
        this.layer([...get("veins"), ...get("venaCava")].map((p) => orient(p, heartC, true)), { color: blue, size: 0.016, per: 0.03, speed: 0.16 });
        break;
      }
      case "heart": {
        this.heart = 0.1;
        this.layer(get("venaCava").map((p) => orient(p, heartC, true)), { color: blue, size: 0.02, per: 0.012, speed: 0.12 });
        this.layer(get("aorta").map((p) => orient(p, heartC, false)), { color: red, size: 0.02, per: 0.012, speed: 0.2 });
        break;
      }
      case "respiratory": {
        const tr = get("trachea").filter((p) => p.length > 4), br = get("bronchi");
        const ch = tr.length ? chains(tr[0], br) : br;
        this.layer(ch, { color: "#49e8ff", size: 0.011, per: 0.07, speed: 0.12, breath: true });
        if (A.organs.lungs) this.pivot(A.organs.lungs, "lungs");
        if (A.organs.diaphragm) this.pivot(A.organs.diaphragm, "dia");
        break;
      }
      case "digestive": {
        const pick = (k, n) => (get(k)[0] ? resample(get(k)[0], n) : []);
        const chain = [...pick("esophagus", 70), ...pick("stomach", 80), ...pick("smallIntestine", 260), ...pick("largeIntestine", 140), ...pick("rectum", 24)];
        if (chain.length > 10) this.layer([chain], { color: "#ffb347", size: 0.03, n: 5, dur: 16, trail: 7, gap: 3, raw: true });
        if (A.organs.stomach) this.pivot(A.organs.stomach, "stomach");
        break;
      }
      case "nervous": {
        const bs = get("brainstem")[0], sc = get("spinalCord")[0];
        const cord = bs && sc ? bs.concat(sc.slice(1)) : sc || [];
        const nerves = get("nerves");
        const out = [cord, ...nerves].filter((p) => p.length);
        this.layer(out, { color: "#ffd84a", size: 0.02, per: 0.025, speed: 0.55, trail: 4, gap: 0.006 });
        this.layer(nerves.map((p) => p.slice().reverse()), { color: "#6ff0ff", size: 0.016, per: 0.015, speed: 0.45, trail: 3, gap: 0.006 });
        this.flicker = ["cerebrum", "cerebellum"];
        break;
      }
      case "lymphatic": {
        const hub = W(0.032, 1.39, 0.02);
        const ps = [...get("lymphVessels").map((p) => orient(p, hub, true)), ...get("thoracicDuct")];
        this.layer(ps, { color: "#3dffb4", size: 0.014, per: 0.03, speed: 0.06 });
        this.flicker = ["lymphNodes"];
        break;
      }
      case "urinary": {
        this.layer(get("ureters").map((p) => (p[0].y < p[p.length - 1].y ? p.slice().reverse() : p)), { color: "#ffc93c", size: 0.016, per: 0.012, speed: 0.07 });
        if (A.organs.bladder) this.pivot(A.organs.bladder, "bladder");
        break;
      }
      case "eyes": {
        const eyes = (A.organMeshes.eyeball || []).map((m) => { m.geometry.computeBoundingSphere(); return m.geometry.boundingSphere.center.clone(); });
        const front = eyes.map((c) => [c.clone().add(V(0, 0.01, 0.22)), c.clone()]);
        this.layer(front, { color: "#fff6c8", size: 0.016, per: 0.01, speed: 0.18 });
        const optic = get("opticNerve").map((p) => (p[0].z > p[p.length - 1].z ? p : p.slice().reverse()));
        const back = optic.flatMap((p) => chains(p, get("opticChiasm"), 0.012)).map((p) => { const e = p[p.length - 1]; return p.concat([e.clone().add(V(0, 0.015, -0.05)), e.clone().add(V(0, 0.02, -0.1))]); });
        this.layer(back, { color: "#6ff0ff", size: 0.014, per: 0.008, speed: 0.12, trail: 3, gap: 0.006 });
        break;
      }
      case "reproductive": {
        const ks = Object.keys(P).filter((k) => organSys[k] === "reproductive");
        const hub = A.organs.uterus ? W(0, 0.875, 0.022) : W(0, 0.81, 0.034);
        const ps = ks.flatMap((k) => P[k]).filter((p) => plen(p) > 0.02).map((p) => orient(p, hub, true));
        this.layer(ps, { color: "#ff8fd8", size: 0.014, per: 0.012, speed: 0.05 });
        this.flicker = ks;
        break;
      }
      case "skeletal": case "body": {
        const box = new THREE.Box3();
        if (this.sys === "skeletal") for (const k of tgt) box.expandByObject(A.organs[k]); else box.setFromObject(A.organs.skin || A.root);
        this.scanBox = box;
        const r = this.sys === "body" ? 0.42 : 0.32;
        const disc = new THREE.Mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshBasicMaterial({ map: glowTex(), color: this.sys === "body" ? "#7fe0ff" : "#fff1b8", transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
        disc.rotation.x = -Math.PI / 2; this.group.add(disc); this.disc = disc;
        if (this.sys === "skeletal") this.boneY = [...tgt].map((k) => { const b = new THREE.Box3().setFromObject(A.organs[k]); return [k, b.min.y, b.max.y]; });
        else this.shell0 = A.shellMat.uniforms.uOpacity.value;
        break;
      }
    }
  }
  pivot(g, name) { const b = new THREE.Box3().setFromObject(g), c = b.getCenter(new THREE.Vector3()); this.piv.push({ g, name, c, p0: g.position.clone(), s0: g.scale.clone() }); }
  scalePiv(name, sx, sy = sx, sz = sx, dy = 0) { for (const p of this.piv) if (p.name === name) { p.g.scale.set(p.s0.x * sx, p.s0.y * sy, p.s0.z * sz); p.g.position.set(p.c.x * (1 - sx), p.c.y * (1 - sy) + dy, p.c.z * (1 - sz)).add(p.p0); } }
  // a layer = particles on a set of paths
  layer(paths, o) {
    const streams = paths.filter((p) => p && p.length > 1).map((p) => { const pts = o.raw ? p : R(p); return { pts, len: plen(pts) }; }).filter((s) => s.len > 0.004);
    if (!streams.length) return;
    const parts = [];
    for (const s of streams) {
      const n = o.n ?? Math.max(2, Math.round(s.len / o.per));
      for (let i = 0; i < n; i++) parts.push({ s, u: o.n ? i / n : rnd(), v: 0.8 + rnd() * 0.4 });
    }
    const tl = o.trail || 1, N = parts.length * tl;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    geo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    const mat = new THREE.PointsMaterial({ size: o.size * 2.3, map: glowTex(), vertexColors: true, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
    const pts = new THREE.Points(geo, mat); pts.renderOrder = 30; pts.frustumCulled = false; this.group.add(pts);
    this.layers.push({ o, parts, geo, mat, base: new THREE.Color(o.color), tl });
  }
  sample(s, u, out) { const p = s.pts, f = Math.min(0.99999, Math.max(0, u)) * (p.length - 1), i = Math.floor(f); return out.copy(p[i]).lerp(p[Math.min(i + 1, p.length - 1)], f - i); }
  update(dt) {
    if (!this.active) return;
    dt = Math.min(dt, 0.1); this.t += dt; this.fade = Math.min(1, this.fade + dt / 0.6);
    const t = this.t, A = this.A, F = this.fade;
    const beatPh = (t * 72 / 60) % 1, beat = Math.exp(-(((beatPh - 0.08) / 0.05) ** 2)) + 0.55 * Math.exp(-(((beatPh - 0.32) / 0.06) ** 2));
    const BT = 4.6, ph = (t % BT) / BT, breath = (1 - Math.cos(ph * Math.PI * 2)) / 2, dBreath = Math.sin(ph * Math.PI * 2);
    // glow on target
    const pulse = 0.5 + 0.5 * Math.sin(t * 3.2);
    for (const [m, c, i, k] of this.emis) {
      let I = 0.1 + 0.16 * pulse;
      if (this.flicker && this.flicker.includes(k)) I = 0.15 + 0.35 * Math.abs(Math.sin(t * 5 + k.length));
      if (k === this.organ) I = 0.35 + 0.45 * pulse;
      if (this.boneY) { const y = this.discY ?? 0, b = this.boneY.find((x) => x[0] === k); if (b) { const d = y < b[1] ? b[1] - y : y > b[2] ? y - b[2] : 0; I = 0.06 + 0.7 * Math.exp(-((d / 0.05) ** 2)); } }
      m.emissive.copy(k === this.organ ? new THREE.Color("#ffffff") : this.color); m.emissiveIntensity = I * F;
    }
    if (this.heart) A.heartGroup.scale.copy(A.heartGroup.userData.baseScale).multiplyScalar(1 + this.heart * beat);
    if (this.sys === "respiratory") { const k = 1 + 0.07 * breath; this.scalePiv("lungs", 1 + 0.05 * breath, k, 1 + 0.06 * breath); this.scalePiv("dia", 1, 1 - 0.15 * breath, 1, -0.018 * breath); }
    if (this.sys === "digestive") { const c = 1 + 0.045 * Math.sin(t * 2.6); this.scalePiv("stomach", c, 1 / Math.sqrt(c), c); }
    if (this.sys === "urinary") { const c = 1 + 0.08 * (0.5 + 0.5 * Math.sin(t * 0.9)); this.scalePiv("bladder", c); }
    if (this.disc) {
      const b = this.scanBox, k = (t % 4.2) / 4.2, y = b.max.y - (b.max.y - b.min.y) * smooth(k);
      this.discY = y; this.disc.position.set((b.min.x + b.max.x) / 2, y, (b.min.z + b.max.z) / 2);
      this.disc.material.opacity = F * 0.85 * Math.sin(Math.PI * Math.min(1, k * 1.05));
      if (this.shell0 !== undefined) A.shellMat.uniforms.uOpacity.value = this.shell0 + 0.18 * Math.exp(-(((k - 0.5) / 0.3) ** 2)) * F;
    }
    const tmp = new THREE.Vector3();
    for (const L of this.layers) {
      const o = L.o, pos = L.geo.attributes.position.array, col = L.geo.attributes.color.array;
      let col0 = L.base;
      if (o.breath) col0 = dBreath >= 0 ? L.base : new THREE.Color("#b9c8ff");
      let j = 0;
      for (const p of L.parts) {
        const s = p.s;
        let du = o.dur ? dt / o.dur : (dt * o.speed * p.v) / s.len;
        if (o.breath) du *= dBreath * 1.9;
        p.u += du; if (p.u >= 1) p.u -= 1; if (p.u < 0) p.u += 1;
        for (let k = 0; k < L.tl; k++) {
          const gap = o.raw ? (o.gap * k) / (s.pts.length - 1) : ((o.gap || 0) * k) / s.len;
          const u = p.u - gap * (o.breath && dBreath < 0 ? -1 : 1);
          this.sample(s, (u + 1) % 1, tmp);
          pos[j * 3] = tmp.x; pos[j * 3 + 1] = tmp.y; pos[j * 3 + 2] = tmp.z;
          const edge = Math.min(1, ((u + 1) % 1) * 12, (1 - ((u + 1) % 1)) * 12), b = F * edge * (1 - k / L.tl) * (o.breath ? 0.35 + 0.65 * Math.abs(dBreath) : 1);
          col[j * 3] = col0.r * b; col[j * 3 + 1] = col0.g * b; col[j * 3 + 2] = col0.b * b; j++;
        }
      }
      L.geo.attributes.position.needsUpdate = true; L.geo.attributes.color.needsUpdate = true;
    }
  }
  info() { return { active: this.active, sys: this.sys, organ: this.organ, layers: this.layers?.map((l) => l.parts.length * l.tl) || [], dimmed: this.saved?.length || 0, glow: this.emis?.length || 0, disc: !!this.disc }; }
}
