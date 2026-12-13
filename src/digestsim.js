// v5: food / liquid transit through the GI tract, following the organ curves from anatomy.js
import * as THREE from "three";
const XRAY = { esophagus: 0.3, stomach: 0.26, smallIntestine: 0.2, largeIntestine: 0.22, rectum: 0.28, liver: 0.16, gallbladder: 0.5, pancreas: 0.5 };
export const DUR = { food: [4, 8, 4, 10, 10, 3], liquid: [1.7, 3.4, 2.4, 6, 8, 2.5] };
const SPREAD = { food: 3, liquid: 2.6 }, K0 = { food: 0.07, liquid: 0.3 };
const LUMEN = [0.0042, 0.017, 0.0055, 0.0045, 0.0085, 0.007];
const RING_R = [0.0088, 0, 0, 0.0098, 0.0175, 0.0155];
const N = 36, NS = 240, ND = 10;
const C = (h) => new THREE.Color(h);
const FOOD = [C("#f6b73c"), C("#ff8a3d"), C("#e3a83a"), C("#e09a3a"), C("#9a5b2a"), C("#5a3519")], COLON_END = C("#5e3a1e");
const GOLD = C("#ffd34d"), BLUE = C("#5ab8ff");
let rs = 11; const rnd = () => ((rs = (rs * 16807) % 2147483647) / 2147483647);
function glowTex() {
  const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d");
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.35, "rgba(255,255,255,0.55)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}
export class DigestSim {
  constructor() { this.active = false; this.mode = "food"; this.playing = true; this.speed = 1; this.T = 0; this.et = 0; this.A = null; this.group = null; this.saved = []; this.churn = 0; this.carry = [0, 0, 0]; }
  get dur() { return DUR[this.mode]; }
  get total() { return this.dur.reduce((a, b) => a + b, 0); }
  starts() { const s = []; let acc = 0; for (const d of this.dur) { s.push(acc); acc += d; } return s; }
  stageAt(T) { const d = this.dur; let acc = 0; for (let i = 0; i < 6; i++) { if (T < acc + d[i] || i === 5) return [i, Math.min(1, Math.max(0, (T - acc) / d[i]))]; acc += d[i]; } }
  info() { const [s, u] = this.stageAt(Math.min(this.T, this.total - 1e-4)); return { s, u, frac: (s + u) / 6 }; }
  start(A) { if (this.active) return; this.active = true; this.A = A; this.T = 0; this.playing = true; this.build(); }
  attach(A) { if (!this.active) return; this.A = A; this.saved = []; this.group = null; this.build(); }
  stop() {
    if (!this.active) return; this.restore();
    if (this.group) { this.group.parent?.remove(this.group); this.group.traverse((o) => o.geometry?.dispose()); }
    this.group = null; this.active = false;
  }
  setMode(m) { if (m === this.mode) return; this.mode = m; this.T = 0; this.resetSparks(); if (this.parts) this.parts.material = m === "food" ? this.foodMat : this.liqMat; }
  setStage(i) { this.T = this.starts()[i] + (i ? Math.min(this.dur[i] * 0.4, SPREAD[this.mode] + 0.6) : 0.02); this.resetSparks(); }
  restart() { this.T = 0; this.resetSparks(); }
  resetSparks() { if (this.sp) this.sp.life.fill(0); }
  restore() {
    for (let i = this.saved.length - 1; i >= 0; i--) { const [mt, t, o, d] = this.saved[i]; mt.transparent = t; mt.opacity = o; mt.depthWrite = d; mt.needsUpdate = true; }
    this.saved = [];
    if (this.stomach) { this.stomach.g.position.copy(this.stomach.p0); this.stomach.g.scale.copy(this.stomach.s0); }
  }
  build() {
    const A = this.A, V = (x, y, z) => new THREE.Vector3(x, y, z), gi = A.gi;
    const mk = (pts, div = 400) => { const c = new THREE.CatmullRomCurve3(pts.map((p) => A.warp(p.clone())), false, "centripetal"); c.arcLengthDivisions = div; c.updateArcLengths(); return c; };
    const st = gi.stomach, pyl = st[st.length - 1], sip = gi.sip, li = gi.largeIntestine, tgt = V(-0.046, 1.014, 0.028);
    this.curves = [mk(gi.esophagus), mk(st), mk([pyl, V(-0.03, 1.024, 0.03), tgt, V(-0.055, 1.0, 0.03), sip[0]]), mk(sip, 2400),
      mk([sip[sip.length - 1], V(0.03, 0.877, 0.052), V(-0.03, 0.872, 0.052), V(-0.07, 0.874, 0.042), ...li], 1200), mk(gi.rectum)];
    this.bile = mk([V(-0.06, 1.024, 0.062), V(-0.057, 1.019, 0.048), tgt]);
    this.panc = mk([V(0.06, 1.045, -0.022), V(0.01, 1.03, -0.012), V(-0.03, 1.018, 0.0), V(-0.044, 1.015, 0.016), tgt]);
    const g = (this.group = new THREE.Group()); g.name = "digestSim"; A.root.add(g);
    const sph = new THREE.SphereGeometry(1, 14, 10);
    this.foodMat = new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#7a3a00", emissiveIntensity: 1.1, roughness: 0.45 });
    this.liqMat = new THREE.MeshPhysicalMaterial({ color: "#ffffff", emissive: "#1a8fd0", emissiveIntensity: 1.2, roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.85 });
    this.parts = new THREE.InstancedMesh(sph, this.mode === "food" ? this.foodMat : this.liqMat, N);
    this.parts.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.parts.frustumCulled = false; this.parts.renderOrder = 5;
    for (let i = 0; i < N; i++) { this.parts.setColorAt(i, FOOD[0]); this.parts.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0)); }
    g.add(this.parts);
    this.pr = [...Array(N)].map((_, i) => ({ lag: i / (N - 1), j: V(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1).normalize().multiplyScalar(0.3 + 0.7 * rnd()), ph: rnd() * 6.28, rad: 0.35 + 0.65 * rnd(), sz: 0.8 + 0.4 * rnd() }));
    this.ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.2, 8, 40), new THREE.MeshBasicMaterial({ color: "#ff9fbf", transparent: true, opacity: 0.8, depthWrite: false }));
    this.ring.renderOrder = 6; this.ring.visible = false; g.add(this.ring);
    const dropM = (c, e) => new THREE.MeshStandardMaterial({ color: c, emissive: e, emissiveIntensity: 1.2, roughness: 0.3 });
    this.bileM = new THREE.InstancedMesh(sph, dropM("#c4e84a", "#6f9a00"), ND); this.pancM = new THREE.InstancedMesh(sph, dropM("#c8f7ff", "#2b9fc0"), ND);
    for (const m of [this.bileM, this.pancM]) { m.frustumCulled = false; m.renderOrder = 5; m.visible = false; g.add(m); }
    const sp = (this.sp = { pos: new Float32Array(NS * 3), col: new Float32Array(NS * 3), vel: new Float32Array(NS * 3), life: new Float32Array(NS), max: new Float32Array(NS).fill(1), base: new Float32Array(NS * 3), next: 0 });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(sp.pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute("color", new THREE.BufferAttribute(sp.col, 3).setUsage(THREE.DynamicDrawUsage));
    this.spark = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.014, map: glowTex(), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true }));
    this.spark.frustumCulled = false; this.spark.renderOrder = 7; g.add(this.spark);
    A.root.updateMatrixWorld(true);
    const sg = A.organs.stomach;
    this.stomach = { g: sg, c: new THREE.Box3().setFromObject(sg).getCenter(V(0, 0, 0)), p0: sg.position.clone(), s0: sg.scale.clone() };
    this.saved = [];
    for (const [k, op] of Object.entries(XRAY)) for (const m of A.organMeshes[k] || []) {
      const mt = m.material; this.saved.push([mt, mt.transparent, mt.opacity, mt.depthWrite]);
      mt.transparent = true; mt.opacity = op; mt.depthWrite = false; mt.needsUpdate = true;
    }
  }
  update(dt) {
    if (!this.active || !this.group) return;
    dt = Math.min(dt, 0.05); const sdt = this.playing ? dt * this.speed : 0; this.et += sdt;
    const et = this.et, food = this.mode === "food", total = this.total, spread = SPREAD[this.mode], d = this.dur;
    if (this.playing) { this.T += sdt; if (this.T > total + spread) { this.T = 0; this.resetSparks(); } }
    const [hs, hu] = this.stageAt(Math.min(this.T, total - 1e-4));
    const k = THREE.MathUtils.lerp(K0[this.mode], 1, THREE.MathUtils.clamp((this.T - d[0]) / (d[1] * 0.6), 0, 1));
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), col = new THREE.Color();
    const live = (this.live = [[], [], [], [], [], []]);
    for (let i = 0; i < N; i++) {
      const r = this.pr[i], Ti = this.T - r.lag * spread * k;
      if (Ti < 0 || Ti >= total) { M.makeScale(0, 0, 0); this.parts.setMatrixAt(i, M); continue; }
      const [s, u] = this.stageAt(Ti), L = LUMEN[s];
      this.curves[s].getPointAt(Math.min(u, 1), P);
      if (s === 1) {
        const a = r.ph + et * (food ? 1.5 : 0.7) * (1 + r.rad * 0.4), rr = L * r.rad * (food ? 1 - 0.45 * u : 0.5);
        P.x += Math.cos(a) * rr; P.y += Math.sin(a * 1.3) * rr * 0.6; P.z += Math.sin(a) * rr * 0.8;
      } else { const cond = s === 4 ? 1 - 0.5 * u : s === 5 ? 0.45 : 1; P.addScaledVector(r.j, L * 0.75 * cond); P.y += Math.sin(et * 3 + r.ph) * 0.0006; }
      let size;
      if (food) {
        size = s === 0 ? 0.0058 : s === 1 ? THREE.MathUtils.lerp(0.0062, 0.0042, u) : s === 4 ? THREE.MathUtils.lerp(0.0044, 0.0052, u) : s === 5 ? 0.0052 : 0.0042;
        if (s === 1) col.lerpColors(FOOD[0], FOOD[1], Math.min(1, u * 1.5)); else if (s === 2) col.lerpColors(FOOD[1], FOOD[2], u); else if (s === 4) col.lerpColors(FOOD[3], COLON_END, u); else col.copy(FOOD[s]);
      } else { size = 0.0036; col.setHSL(0.53 + 0.03 * Math.sin(r.ph + et * 4), 0.85, 0.62 + 0.12 * Math.sin(et * 6 + r.ph)); }
      M.compose(P, q, S.setScalar(size * r.sz)); this.parts.setMatrixAt(i, M); this.parts.setColorAt(i, col);
      live[s].push(P.clone());
    }
    this.parts.instanceMatrix.needsUpdate = true; this.parts.instanceColor.needsUpdate = true;
    // peristaltic contraction ring just behind the leading bolus
    const ringOn = RING_R[hs] > 0 && this.T < total; this.ring.visible = ringOn;
    if (ringOn) {
      const c = this.curves[hs], uu = Math.max(0, hu - (hs === 0 ? 0.06 : 0.03));
      c.getPointAt(uu, P); this.ring.position.copy(P); this.ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), c.getTangentAt(uu));
      this.ring.scale.setScalar(RING_R[hs] * (1 - 0.18 * (0.5 + 0.5 * Math.sin(et * (food ? 9 : 14)))));
      this.ring.material.color.set(food ? "#ff9fbf" : "#9fe8ff");
    }
    // stomach churning (pivot around its centre)
    const sm = this.stomach, amp = live[1].length ? (food ? 0.06 : 0.012) : 0;
    this.churn += (amp - this.churn) * Math.min(1, dt * 4);
    const a = this.churn, ph = et * (food ? 4.2 : 3);
    S.set(1 + a * Math.sin(ph), 1 - a * 0.6 * Math.sin(ph + 1.1), 1 + a * 0.6 * Math.sin(ph + 2.2));
    sm.g.scale.copy(sm.s0).multiply(S); sm.g.position.set(sm.c.x * (1 - S.x), sm.c.y * (1 - S.y), sm.c.z * (1 - S.z)).add(sm.p0);
    // bile (gallbladder) + enzymes (pancreas) into the duodenum
    const bileOn = this.T < total && (hs === 2 || (hs === 3 && hu < 0.25) || (hs === 1 && hu > 0.85));
    for (const [m, curve, off] of [[this.bileM, this.bile, 0], [this.pancM, this.panc, 0.37]]) {
      m.visible = bileOn; if (!bileOn) continue;
      const nOn = food ? ND : Math.ceil(ND / 2);
      for (let j = 0; j < ND; j++) {
        if (j >= nOn) { M.makeScale(0, 0, 0); m.setMatrixAt(j, M); continue; }
        curve.getPointAt((et * 0.45 + j / nOn + off) % 1, P);
        M.compose(P, q, S.setScalar(0.0028 * (0.8 + 0.4 * Math.sin(j * 1.7 + et * 5)))); m.setMatrixAt(j, M);
      }
      m.instanceMatrix.needsUpdate = true;
    }
    // absorption sparkles: gold = nutrients, blue = water
    const sp = this.sp, rates = food ? [[3, GOLD, 45], [3, BLUE, 6], [4, BLUE, 32]] : [[3, BLUE, 55], [3, GOLD, 2], [4, BLUE, 42]];
    rates.forEach(([s, c, rate], ri) => {
      const src = live[s]; if (!src.length || !sdt) return;
      this.carry[ri] += rate * sdt * Math.min(1, src.length / 8);
      while (this.carry[ri] >= 1) {
        this.carry[ri] -= 1; const n = sp.next++ % NS, o = src[Math.floor(rnd() * src.length)];
        const v = new THREE.Vector3(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1).normalize().multiplyScalar(0.018 + 0.02 * rnd());
        sp.pos.set([o.x, o.y, o.z], n * 3); sp.vel.set([v.x, v.y, v.z], n * 3); sp.base.set([c.r, c.g, c.b], n * 3);
        sp.max[n] = sp.life[n] = 0.8 + 0.5 * rnd();
      }
    });
    for (let n = 0; n < NS; n++) {
      if (sp.life[n] > 0) {
        sp.life[n] -= sdt; for (let x = 0; x < 3; x++) sp.pos[n * 3 + x] += sp.vel[n * 3 + x] * sdt;
        const f = Math.max(0, sp.life[n] / sp.max[n]) * Math.min(1, (sp.max[n] - sp.life[n]) * 8);
        for (let x = 0; x < 3; x++) sp.col[n * 3 + x] = sp.base[n * 3 + x] * f;
      } else for (let x = 0; x < 3; x++) sp.col[n * 3 + x] = 0;
    }
    const at = this.spark.geometry.attributes; at.position.needsUpdate = true; at.color.needsUpdate = true;
  }
  getState() { const i = this.info(); return { active: this.active, mode: this.mode, T: +this.T.toFixed(2), stage: i.s, playing: this.playing, speed: this.speed, live: this.live ? this.live.map((l) => l.length) : [], ring: !!this.ring?.visible, bile: !!this.bileM?.visible, sparks: this.sp ? [...this.sp.life].filter((x) => x > 0).length : 0, xray: this.saved.length }; }
}
