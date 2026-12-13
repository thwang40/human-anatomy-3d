// v5 + v6: digestion (food / liquid), urination and defecation, following the organ geometry from anatomy.js
import * as THREE from "three";
const XG = { esophagus: 0.3, stomach: 0.26, smallIntestine: 0.2, largeIntestine: 0.22, rectum: 0.28, liver: 0.16, gallbladder: 0.5, pancreas: 0.5 };
const XU = { kidneys: 0.38, ureters: 0.45, bladder: 0.3, prostate: 0.32, seminalVesicles: 0.4, testes: 0.45, epididymis: 0.45, uterus: 0.3, cervixVagina: 0.32, ovaries: 0.45, fallopianTubes: 0.45, pelvis: 0.22, rectum: 0.3, largeIntestine: 0.22, smallIntestine: 0.14 };
const XS = { largeIntestine: 0.26, rectum: 0.26, bladder: 0.35, prostate: 0.35, seminalVesicles: 0.4, testes: 0.45, epididymis: 0.45, uterus: 0.32, cervixVagina: 0.32, ovaries: 0.45, fallopianTubes: 0.45, pelvis: 0.22, smallIntestine: 0.14 };
const XRAY = { food: XG, liquid: XG, urine: XU, stool: XS };
export const DUR = { food: [4, 8, 4, 10, 10, 3], liquid: [1.7, 3.4, 2.4, 6, 8, 2.5], urine: [5, 5, 7, 7], stool: [6, 5, 4, 5] };
const SPREAD = { food: 3, liquid: 2.6 }, K0 = { food: 0.07, liquid: 0.3 };
const LUMEN = [0.0042, 0.017, 0.0055, 0.0045, 0.0085, 0.007];
const RING_R = [0.0088, 0, 0, 0.0098, 0.0175, 0.0155];
const N = 36, NS = 240, ND = 10, NU = 60, NB = 22;
const C = (h) => new THREE.Color(h);
const FOOD = [C("#f6b73c"), C("#ff8a3d"), C("#e3a83a"), C("#e09a3a"), C("#9a5b2a"), C("#5a3519")], COLON_END = C("#5e3a1e");
const GOLD = C("#ffd34d"), BLUE = C("#5ab8ff"), URINE_C = C("#ffe066"), RED = C("#ff6b6b"), GREEN = C("#7dffa0");
const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
let rs = 11; const rnd = () => ((rs = (rs * 16807) % 2147483647) / 2147483647);
function glowTex() {
  const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d");
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.35, "rgba(255,255,255,0.55)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}
const glass = (color, opacity, extra = {}) => new THREE.MeshPhysicalMaterial({ color, transparent: true, opacity, depthWrite: false, roughness: 0.3, clearcoat: 0.6, side: THREE.DoubleSide, ...extra });
export class DigestSim {
  constructor() { this.active = false; this.mode = "food"; this.playing = true; this.speed = 1; this.T = 0; this.et = 0; this.A = null; this.group = null; this.saved = []; this.churn = 0; this.carry = [0, 0, 0]; this.m = {}; }
  get isGI() { return this.mode === "food" || this.mode === "liquid"; }
  get dur() { return DUR[this.mode]; }
  get stageCount() { return this.dur.length; }
  get total() { return this.dur.reduce((a, b) => a + b, 0); }
  starts() { const s = []; let acc = 0; for (const d of this.dur) { s.push(acc); acc += d; } return s; }
  stageAt(T) { const d = this.dur, n = d.length; let acc = 0; for (let i = 0; i < n; i++) { if (T < acc + d[i] || i === n - 1) return [i, Math.min(1, Math.max(0, (T - acc) / d[i]))]; acc += d[i]; } }
  info() { const [s, u] = this.stageAt(Math.min(this.T, this.total - 1e-4)); return { s, u, n: this.stageCount, frac: (s + u) / this.stageCount }; }
  start(A, mode = this.mode) { if (this.active) return this.setMode(mode); this.mode = mode; this.active = true; this.A = A; this.T = 0; this.playing = true; this.build(); }
  attach(A) { if (!this.active) return; this.restore(); this.A = A; this.group = null; this.build(); }
  stop() {
    if (!this.active) return; this.restore();
    if (this.group) { this.group.parent?.remove(this.group); this.group.traverse((o) => o.geometry?.dispose()); }
    this.group = null; this.active = false;
  }
  setMode(m) {
    if (m === this.mode) return; this.restore(); this.mode = m; this.T = 0; this.churn = 0; this.resetSparks();
    if (this.parts) this.parts.material = m === "food" ? this.foodMat : this.liqMat;
    if (this.active && this.A) this.applyXray();
  }
  setStage(i) { this.T = this.starts()[i] + (this.isGI && i ? Math.min(this.dur[i] * 0.4, SPREAD[this.mode] + 0.6) : 0.02); this.resetSparks(); }
  restart() { this.T = 0; this.resetSparks(); }
  resetSparks() { if (this.sp) this.sp.life.fill(0); }
  applyXray() {
    this.saved = [];
    for (const [k, op] of Object.entries(XRAY[this.mode])) for (const m of this.A.organMeshes[k] || []) {
      const mt = m.material; if (mt.isShaderMaterial) continue; this.saved.push([mt, mt.transparent, mt.opacity, mt.depthWrite]);
      mt.transparent = true; mt.opacity = Math.min(mt.opacity, op); mt.depthWrite = false; mt.needsUpdate = true;
    }
  }
  restore() {
    for (let i = this.saved.length - 1; i >= 0; i--) { const [mt, t, o, d] = this.saved[i]; mt.transparent = t; mt.opacity = o; mt.depthWrite = d; mt.needsUpdate = true; }
    this.saved = [];
    for (const pv of Object.values(this.piv || {})) { pv.g.position.copy(pv.p0); pv.g.scale.copy(pv.s0); }
  }
  pivot(name, sx, sy = sx, sz = sx) { const pv = this.piv[name]; if (!pv) return; pv.g.scale.set(pv.s0.x * sx, pv.s0.y * sy, pv.s0.z * sz); pv.g.position.set(pv.c.x * (1 - sx), pv.c.y * (1 - sy), pv.c.z * (1 - sz)).add(pv.p0); }
  build() {
    const A = this.A, V = (x, y, z) => new THREE.Vector3(x, y, z), gi = A.gi;
    const mk = (pts, div = 400) => { const c = new THREE.CatmullRomCurve3(pts.map((p) => A.warp(p.clone())), false, "centripetal"); c.arcLengthDivisions = div; c.updateArcLengths(); return c; };
    this.mk = mk;
    const st = gi.stomach, pyl = st[st.length - 1], sip = gi.sip, li = gi.largeIntestine, tgt = V(-0.046, 1.014, 0.028);
    this.curves = [mk(gi.esophagus), mk(st), mk([pyl, V(-0.03, 1.024, 0.03), tgt, V(-0.055, 1.0, 0.03), sip[0]]), mk(sip, 2400),
      mk([sip[sip.length - 1], V(0.03, 0.877, 0.052), V(-0.03, 0.872, 0.052), V(-0.07, 0.874, 0.042), ...li], 1200), mk(gi.rectum)];
    this.bile = mk([V(-0.06, 1.024, 0.062), V(-0.057, 1.019, 0.048), tgt]);
    this.panc = mk([V(0.06, 1.045, -0.022), V(0.01, 1.03, -0.012), V(-0.03, 1.018, 0.0), V(-0.044, 1.015, 0.016), tgt]);
    const g = (this.group = new THREE.Group()); g.name = "digestSim"; A.root.add(g);
    const sph = (this.sph = new THREE.SphereGeometry(1, 14, 10));
    this.foodMat = new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#7a3a00", emissiveIntensity: 1.1, roughness: 0.45 });
    this.liqMat = new THREE.MeshPhysicalMaterial({ color: "#ffffff", emissive: "#1a8fd0", emissiveIntensity: 1.2, roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.85 });
    this.parts = new THREE.InstancedMesh(sph, this.mode === "food" ? this.foodMat : this.liqMat, N);
    this.parts.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.parts.frustumCulled = false; this.parts.renderOrder = 5;
    for (let i = 0; i < N; i++) { this.parts.setColorAt(i, FOOD[0]); this.parts.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0)); }
    g.add(this.parts);
    this.pr = [...Array(N)].map((_, i) => ({ lag: i / (N - 1), j: V(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1).normalize().multiplyScalar(0.3 + 0.7 * rnd()), ph: rnd() * 6.28, rad: 0.35 + 0.65 * rnd(), sz: 0.8 + 0.4 * rnd() }));
    const torus = new THREE.TorusGeometry(1, 0.2, 8, 40);
    this.ring = new THREE.Mesh(torus, new THREE.MeshBasicMaterial({ color: "#ff9fbf", transparent: true, opacity: 0.8, depthWrite: false }));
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
    const pv = (k) => { const o = A.organs[k]; if (!o) return null; const b = new THREE.Box3().setFromObject(o); return { g: o, c: b.getCenter(V(0, 0, 0)), size: b.getSize(V(0, 0, 0)), p0: o.position.clone(), s0: o.scale.clone() }; };
    this.piv = {}; for (const k of ["stomach", "bladder", "rectum"]) { const p = pv(k); if (p) this.piv[k] = p; }
    this.stomach = this.piv.stomach;
    this.buildPelvic(g, torus);
    this.applyXray();
  }
  buildPelvic(g, torus) {
    this.m = {};
    const A = this.A, V = (x, y, z) => new THREE.Vector3(x, y, z), mk = this.mk, gi = A.gi, M = this.m;
    const male = (this.male = !!A.organs.prostate);
    // --- urinary paths
    M.ureters = [1, -1].map((s) => { const y = s > 0 ? 1.03 : 1.015; return mk([V(s * 0.054, y, -0.05), V(s * 0.045, y - 0.01, -0.045), V(s * 0.045, 0.94, -0.04), V(s * 0.04, 0.88, -0.01), V(s * 0.02, 0.85, 0.025), V(s * 0.008, 0.845, 0.032)]); });
    M.kidneyC = [1, -1].map((s) => A.warp(V(s * 0.058, s > 0 ? 1.03 : 1.015, -0.052)));
    M.urethra = male
      ? mk([V(0, 0.817, 0.041), V(0, 0.806, 0.035), V(0, 0.795, 0.035), V(0, 0.785, 0.042), V(0, 0.778, 0.056), V(0, 0.776, 0.072), V(0, 0.771, 0.088), V(0, 0.752, 0.098), V(0, 0.722, 0.103), V(0, 0.697, 0.105)])
      : mk([V(0, 0.817, 0.045), V(0, 0.806, 0.049), V(0, 0.795, 0.053), V(0, 0.783, 0.056)]);
    M.urethraLen = M.urethra.getLength();
    const tube = (curve, r, mat, seg = 80) => { const m = new THREE.Mesh(new THREE.TubeGeometry(curve, seg, r, 12, false), mat); m.renderOrder = 4; g.add(m); return m; };
    M.urethraMesh = tube(M.urethra, 0.0029, glass("#f3cf6a", 0.5, { emissive: "#5a4000", emissiveIntensity: 0.4 }));
    if (male) { const pts = M.urethra.getSpacedPoints(60).slice(26); M.sheath = tube(new THREE.CatmullRomCurve3(pts), 0.012, glass("#e8b5a0", 0.16), 60); }
    const ringMat = () => new THREE.MeshBasicMaterial({ color: "#ff6b6b", transparent: true, opacity: 0.9, depthWrite: false });
    const ringAt = (curve, u, r) => { const m = new THREE.Mesh(torus, ringMat()); const p = curve.getPointAt(u); m.position.copy(p); m.quaternion.setFromUnitVectors(V(0, 0, 1), curve.getTangentAt(u)); m.userData.r = r; m.scale.setScalar(r); m.renderOrder = 6; g.add(m); return m; };
    M.sphInt = ringAt(M.urethra, male ? 0.03 : 0.12, 0.0046);
    M.sphExt = ringAt(M.urethra, male ? 0.2 : 0.62, 0.0042);
    M.ureterRings = M.ureters.map((c) => { const m = new THREE.Mesh(torus, new THREE.MeshBasicMaterial({ color: "#ffd98a", transparent: true, opacity: 0.85, depthWrite: false })); m.renderOrder = 6; g.add(m); return m; });
    const bl = this.piv.bladder;
    M.urineVol = new THREE.Mesh(this.sph, glass("#ffe27a", 0.55, { emissive: "#6a4a00", emissiveIntensity: 0.35, side: THREE.FrontSide }));
    M.urineVol.position.copy(bl.c).add(V(0, -bl.size.y * 0.08, 0)); M.urineVol.renderOrder = 5; g.add(M.urineVol);
    M.drops = new THREE.InstancedMesh(this.sph, new THREE.MeshPhysicalMaterial({ color: "#ffe066", emissive: "#8a6400", emissiveIntensity: 0.9, roughness: 0.1, clearcoat: 1, transparent: true, opacity: 0.92 }), NU);
    M.drops.frustumCulled = false; M.drops.renderOrder = 6; g.add(M.drops);
    // --- defecation paths
    const anal = [V(0, 0.769, -0.024), V(0, 0.757, -0.03), V(0, 0.745, -0.036)];
    M.stoolCurve = mk([...gi.largeIntestine.slice(6), ...gi.rectum.slice(1), ...anal], 1600);
    const L = (M.stoolLen = M.stoolCurve.getLength()), samp = M.stoolCurve.getSpacedPoints(800);
    const near = (p) => { const w = A.warp(p.clone()); let bi = 0, bd = 1e9; samp.forEach((q, i) => { const d = q.distanceToSquared(w); if (d < bd) { bd = d; bi = i; } }); return bi / 800; };
    M.uR0 = near(gi.rectum[0]); M.uR1 = near(gi.rectum[3]); M.uA1 = 1; M.uRm = M.uR0 + (M.uR1 - M.uR0) * 0.6;
    M.analCurve = mk([gi.rectum[3], ...anal]);
    M.analMesh = tube(M.analCurve, 0.0068, glass("#b8735c", 0.32), 30);
    M.analRing = ringAt(M.analCurve, 0.55, 0.0072);
    M.analRing2 = ringAt(M.analCurve, 0.12, 0.0068);
    const slingPts = (k) => [V(0.013, 0.848, 0.058), V(0.02 + 0.004 * k, 0.805, 0.02), V(0.017 + 0.004 * k, 0.78 - 0.006 * k, -0.03 - 0.012 * k), V(0, 0.774 - 0.008 * k, -0.04 - 0.016 * k), V(-0.017 - 0.004 * k, 0.78 - 0.006 * k, -0.03 - 0.012 * k), V(-0.02 - 0.004 * k, 0.805, 0.02), V(-0.013, 0.848, 0.058)];
    const g0 = new THREE.TubeGeometry(mk(slingPts(0)), 70, 0.0026, 8, false), g1 = new THREE.TubeGeometry(mk(slingPts(1)), 70, 0.0026, 8, false);
    M.slingA = g0.attributes.position.array.slice(); M.slingB = g1.attributes.position.array; M.slingRelax = 0;
    M.sling = new THREE.Mesh(g0, glass("#d45a5a", 0.45, { emissive: "#4a0a0a", emissiveIntensity: 0.4 })); M.sling.renderOrder = 5; g.add(M.sling);
    M.nerve = new THREE.Mesh(torus, new THREE.MeshBasicMaterial({ color: "#ffe14d", transparent: true, opacity: 0.8, depthWrite: false })); M.nerve.renderOrder = 7; g.add(M.nerve);
    M.bolus = new THREE.InstancedMesh(this.sph, new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#2a1405", emissiveIntensity: 0.8, roughness: 0.6 }), NB);
    M.bolus.frustumCulled = false; M.bolus.renderOrder = 6; for (let i = 0; i < NB; i++) M.bolus.setColorAt(i, FOOD[4]); g.add(M.bolus);
    M.bj = [...Array(NB)].map(() => V(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1).normalize().multiplyScalar(0.4 + 0.6 * rnd()));
    M.urineObjs = [M.urethraMesh, M.sheath, M.sphInt, M.sphExt, ...M.ureterRings, M.urineVol, M.drops].filter(Boolean);
    M.stoolObjs = [M.analMesh, M.analRing, M.analRing2, M.sling, M.nerve, M.bolus];
  }
  modeVis() {
    const gi = this.isGI, M = this.m;
    for (const o of [this.parts, this.ring, this.bileM, this.pancM]) if (!gi) o.visible = false; else if (o === this.parts) o.visible = true;
    for (const o of M.urineObjs) o.visible = this.mode === "urine";
    for (const o of M.stoolObjs) o.visible = this.mode === "stool";
    if (this.mode === "stool") M.urethraMesh.visible = true; // reference
  }
  update(dt) {
    if (!this.active || !this.group) return;
    this.modeVis();
    if (this.isGI) return this.updateGI(dt);
    dt = Math.min(dt, 0.05); const sdt = this.playing ? dt * this.speed : 0; this.et += sdt;
    if (this.playing) { this.T += sdt; if (this.T >= this.total + 0.8) { this.T = 0; this.resetSparks(); } }
    const [s, u] = this.stageAt(Math.min(this.T, this.total - 1e-4)), end = this.T >= this.total;
    if (this.mode === "urine") this.updateUrine(s, end ? 1 : u, sdt); else this.updateStool(s, end ? 1 : u, sdt);
    this.updateSparks(sdt);
  }
  spawn(o, c, speed = 0.02, life = 1) {
    const sp = this.sp, n = sp.next++ % NS, v = new THREE.Vector3(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1).normalize().multiplyScalar(speed * (0.6 + 0.8 * rnd()));
    sp.pos.set([o.x, o.y, o.z], n * 3); sp.vel.set([v.x, v.y, v.z], n * 3); sp.base.set([c.r, c.g, c.b], n * 3); sp.max[n] = sp.life[n] = life * (0.7 + 0.6 * rnd());
  }
  updateSparks(sdt) {
    const sp = this.sp;
    for (let n = 0; n < NS; n++) {
      if (sp.life[n] > 0) {
        sp.life[n] -= sdt; for (let x = 0; x < 3; x++) sp.pos[n * 3 + x] += sp.vel[n * 3 + x] * sdt;
        const f = Math.max(0, sp.life[n] / sp.max[n]) * Math.min(1, (sp.max[n] - sp.life[n]) * 8);
        for (let x = 0; x < 3; x++) sp.col[n * 3 + x] = sp.base[n * 3 + x] * f;
      } else for (let x = 0; x < 3; x++) sp.col[n * 3 + x] = 0;
    }
    const at = this.spark.geometry.attributes; at.position.needsUpdate = true; at.color.needsUpdate = true;
  }
  updateUrine(s, u, sdt) {
    const M = this.m, et = this.et, Mx = new THREE.Matrix4(), q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3();
    const fill = s === 0 ? 0.15 : s === 1 ? 0.15 + 0.15 * u : s === 2 ? 0.3 + 0.7 * ease(u) : 1 - 0.95 * ease((u - 0.05) / 0.9);
    this.fill = fill;
    const bs = 0.86 + 0.26 * fill + (s === 3 ? 0.012 * Math.sin(et * 12) : 0); this.pivot("bladder", bs, bs * 0.96, bs);
    this.bladderScale = bs;
    const bl = this.piv.bladder; M.urineVol.scale.set(bl.size.x * 0.44 * bs * Math.cbrt(fill), bl.size.y * 0.4 * bs * Math.cbrt(fill), bl.size.z * 0.42 * bs * Math.cbrt(fill));
    let k = 0; const put = (p, sz) => { if (k >= NU) return; Mx.compose(p, q, S.setScalar(sz)); M.drops.setMatrixAt(k++, Mx); };
    // kidney filtration sparkles
    if (s === 0 && sdt) { this.carry[0] += 60 * sdt; while (this.carry[0] >= 1) { this.carry[0]--; const kc = M.kidneyC[Math.floor(rnd() * 2)]; this.spawn(P.set(kc.x + (rnd() - 0.5) * 0.026, kc.y + (rnd() - 0.5) * 0.05, kc.z + (rnd() - 0.5) * 0.018), GOLD, 0.008, 0.9); } }
    if (s === 0) for (const kc of M.kidneyC) for (let j = 0; j < 4; j++) put(P.copy(kc).add(new THREE.Vector3(Math.sign(-kc.x) * 0.008, Math.sin(et * 2 + j * 1.6) * 0.006, 0.002)), 0.0018 * (0.7 + 0.3 * Math.sin(et * 4 + j)));
    // ureter peristalsis
    const ureterOn = s === 1 || s === 2 || (s === 0 && u > 0.7);
    M.ureters.forEach((c, ui) => {
      const ring = M.ureterRings[ui]; ring.visible = ureterOn;
      if (!ureterOn) return;
      const spd = s === 2 ? 0.14 : 0.22, per = s === 2 ? 2 : 4;
      for (let b = 0; b < 3; b++) {
        const head = (et * spd + b / 3 + ui * 0.17) % 1;
        for (let j = 0; j < per; j++) { const uu = head - j * 0.016; if (uu > 0) put(c.getPointAt(uu, P), 0.0021); }
        if (b === 0) { const uu = Math.max(0, head - 0.05); ring.position.copy(c.getPointAt(uu, P)); ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), c.getTangentAt(uu)); ring.scale.setScalar(0.0036 * (1 - 0.2 * Math.sin(et * 10))); }
      }
    });
    // voiding stream
    const open = s === 3 ? ease(u / 0.12) * (1 - ease((u - 0.9) / 0.1)) : 0; this.sphOpen = open;
    for (const r of [M.sphInt, M.sphExt]) { r.scale.setScalar(r.userData.r * (1 + 0.7 * open)); r.material.color.copy(RED).lerp(GREEN, open); }
    if (s === 3 && open > 0.05) {
      const lead = Math.min(1, (u - 0.06) * 5), nS = 34;
      const endP = M.urethra.getPointAt(1), endT = M.urethra.getTangentAt(1), ext = this.male ? 0.2 : 0.4;
      for (let j = 0; j < nS; j++) {
        const uu = ((et * (this.male ? 0.8 : 0.5) + j / nS) % 1) * (1 + ext); if (uu > lead * (1 + ext) || (u >= 0.88 && !(j % 2))) continue;
        if (uu <= 1) M.urethra.getPointAt(uu, P); else { const e = (uu - 1) / ext; P.copy(endP).addScaledVector(endT, e * 0.012).add(new THREE.Vector3(0, -e * e * 0.018, 0)); }
        put(P, 0.0022 * (0.85 + 0.3 * Math.sin(j * 2.3 + et * 9)));
      }
    }
    for (let i = k; i < NU; i++) { Mx.makeScale(0, 0, 0); M.drops.setMatrixAt(i, Mx); }
    this.dropCount = k; M.drops.instanceMatrix.needsUpdate = true;
  }
  updateStool(s, u, sdt) {
    const M = this.m, et = this.et, Mx = new THREE.Matrix4(), q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), col = new THREE.Color();
    const head = s === 0 ? M.uR0 * ease(u) : s === 1 ? M.uR0 + (M.uRm - M.uR0) * ease(u) : s === 2 ? M.uRm + (M.uR1 - 0.004 - M.uRm) * ease(u) : M.uR1 + (1.12 - M.uR1) * ease(u / 0.85);
    const loose = s === 0 ? 1 - 0.6 * ease(u) : 0.4, gap = (0.0026 + 0.004 * loose) / M.stoolLen;
    let shown = 0;
    for (let i = 0; i < NB; i++) {
      const uu = head - i * gap;
      if (uu < 0 || uu > 1) { Mx.makeScale(0, 0, 0); M.bolus.setMatrixAt(i, Mx); continue; }
      M.stoolCurve.getPointAt(uu, P).addScaledVector(M.bj[i], 0.0035 * loose + 0.0012);
      const sz = (0.0048 + 0.0018 * (1 - loose)) * (uu > M.uR1 ? 0.85 : 1);
      Mx.compose(P, q, S.setScalar(sz)); M.bolus.setMatrixAt(i, Mx);
      col.copy(FOOD[4]).lerp(COLON_END, s === 0 ? ease(u) : 1); M.bolus.setColorAt(i, col); shown++;
      if (s === 0 && sdt && rnd() < 22 * sdt / NB * 3) this.spawn(P, BLUE, 0.018, 0.9);
    }
    this.bolusShown = shown; M.bolus.instanceMatrix.needsUpdate = true; M.bolus.instanceColor.needsUpdate = true;
    const dist = s === 1 ? 1 + 0.13 * ease(u) : s === 2 ? 1.13 : s === 3 ? 1.13 - 0.13 * ease(u / 0.6) + 0.02 * Math.sin(et * 10) * (1 - u) : 1;
    this.pivot("rectum", dist); this.rectumScale = dist;
    M.nerve.visible = s === 1 || (s === 2 && u < 0.4);
    if (M.nerve.visible) { const ph = (et * 0.9) % 1, uu = M.uRm; M.stoolCurve.getPointAt(uu, P); M.nerve.position.copy(P); M.nerve.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), M.stoolCurve.getTangentAt(uu)); M.nerve.scale.setScalar(0.013 * (1 + ph * 0.9)); M.nerve.material.opacity = 0.85 * (1 - ph); }
    const relax = s === 2 ? ease(u) : s === 3 ? 1 - ease((u - 0.8) / 0.2) : 0; M.slingRelax = relax;
    const pa = M.sling.geometry.attributes.position, arr = pa.array; for (let i = 0; i < arr.length; i++) arr[i] = M.slingA[i] + (M.slingB[i] - M.slingA[i]) * relax; pa.needsUpdate = true;
    for (const r of [M.analRing, M.analRing2]) { r.scale.setScalar(r.userData.r * (1 + 0.4 * relax)); r.material.color.copy(RED).lerp(GREEN, relax); }
  }
  framing() {
    const A = this.A, V = (x, y, z) => new THREE.Vector3(x, y, z), box = new THREE.Box3(), M = this.m;
    if (this.isGI) {
      ["stomach", "smallIntestine", "largeIntestine", "liver"].forEach((k) => box.expandByObject(A.organs[k]));
      const c = box.getCenter(V(0, 0, 0)), h = box.getSize(V(0, 0, 0)).y, tgt = c.clone().add(V(0, -h * 0.3, 0));
      return { target: tgt.toArray(), pos: tgt.clone().add(V(0.1, 0.05, Math.max(0.6, h * 2.4))).toArray() };
    }
    let dir;
    if (this.mode === "urine") { [A.organs.kidneys, A.organs.bladder, M.urethraMesh, A.organs.prostate, A.organs.uterus].forEach((o) => o && box.expandByObject(o)); dir = V(0.55, 0.06, 0.83); }
    else { box.setFromPoints(M.stoolCurve.getSpacedPoints(80)); [A.organs.bladder, A.organs.prostate, A.organs.uterus, M.urethraMesh].forEach((o) => o && box.expandByObject(o)); dir = V(0.8, 0.06, 0.6); }
    const c = box.getCenter(V(0, 0, 0)), sz = box.getSize(V(0, 0, 0)), tgt = c.clone().add(V(0, -sz.y * (this.mode === "urine" ? 0.36 : 0.42), 0));
    const d = Math.max(0.5, Math.max(sz.y, sz.x, sz.z) * 2.7);
    return { target: tgt.toArray(), pos: tgt.clone().addScaledVector(dir.normalize(), d).toArray() };
  }
  updateGI(dt) {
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
  getState() {
    const i = this.info(), M = this.m;
    return { active: this.active, mode: this.mode, T: +this.T.toFixed(2), stage: i.s, n: i.n, playing: this.playing, speed: this.speed, live: this.live && this.isGI ? this.live.map((l) => l.length) : [], ring: !!this.ring?.visible, bile: !!this.bileM?.visible, sparks: this.sp ? [...this.sp.life].filter((x) => x > 0).length : 0, xray: this.saved.length,
      male: this.male, urethraLen: M.urethraLen ? +M.urethraLen.toFixed(4) : null, fill: this.fill != null ? +this.fill.toFixed(2) : null, bladderScale: this.bladderScale ? +this.bladderScale.toFixed(3) : null, sphOpen: this.sphOpen != null ? +this.sphOpen.toFixed(2) : null, drops: this.dropCount ?? null,
      bolus: this.bolusShown ?? null, rectumScale: this.rectumScale ? +this.rectumScale.toFixed(3) : null, sling: M.slingRelax != null ? +M.slingRelax.toFixed(2) : null, sheath: !!M.sheath };
  }
}
