// 3D hemorrhoid markers on the distal rectum / anal canal, shown while the hemorrhoids topic is open.
import * as THREE from "three";
import { HEM_LBL } from "./hemorrhoids_data.js";
import { plainJa, rubyJa } from "./vocab_beg.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const L3 = {
  cushions: { en: "Anal cushions", "zh-TW": "肛門墊", id: "Bantalan anus", ja: "肛門のクッション", fr: "Coussinets anaux" },
  dentate: HEM_LBL.dentate,
  internal: { en: "Internal hemorrhoid", "zh-TW": "內痔", id: "Wasir dalam", ja: "内痔核", fr: "Hémorroïde interne" },
  external: { en: "External hemorrhoid", "zh-TW": "外痔", id: "Wasir luar", ja: "外痔核", fr: "Hémorroïde externe" },
  band: HEM_LBL.band,
  removed: { en: "Removed", "zh-TW": "已切除", id: "Sudah dipotong", ja: "切り取り済み", fr: "Retirée" },
  staples: { en: "Ring of staples", "zh-TW": "環狀釘合", id: "Cincin staples", ja: "ホッチキスの輪", fr: "Couronne d'agrafes" },
  tied: { en: "Tied artery", "zh-TW": "結紮動脈", id: "Arteri diikat", ja: "しばった動脈", fr: "Artère ligaturée" },
  healed: { en: "Healing", "zh-TW": "癒合中", id: "Lagi sembuh", ja: "治っているところ", fr: "En voie de guérison" },
};
// bowel-segment labels (the large intestine is one mesh; anchors are points on its centre-line gi.largeIntestine)
const COLON_LBL = {
  cecum: { en: "Cecum", "zh-TW": "盲腸", id: "Sekum", ja: "盲腸[もうちょう]", fr: "Cæcum" },
  ascending: { en: "Ascending colon", "zh-TW": "升結腸", id: "Kolon asendens", ja: "上行結腸[じょうこうけっちょう]", fr: "Côlon ascendant" },
  transverse: { en: "Transverse colon", "zh-TW": "橫結腸", id: "Kolon transversum", ja: "横行結腸[おうこうけっちょう]", fr: "Côlon transverse" },
  descending: { en: "Descending colon", "zh-TW": "降結腸", id: "Kolon desendens", ja: "下行結腸[かこうけっちょう]", fr: "Côlon descendant" },
  sigmoid: { en: "Sigmoid colon", "zh-TW": "乙狀結腸", id: "Kolon sigmoid", ja: "S状結腸[エスじょうけっちょう]", fr: "Côlon sigmoïde" },
  rectum: HEM_LBL.rectum,
  small: { en: "Small intestine", "zh-TW": "小腸", id: "Usus halus", ja: "小腸[しょうちょう]", fr: "Intestin grêle" },
};
// [key, centre-line control-point index] ; indices follow anatomy.js gi.largeIntestine / gi.rectum
const COLON_AT = [["cecum", 0.0], ["ascending", 1.5], ["transverse", 4.5], ["descending", 7.5], ["sigmoid", 10.2]];
// grade reached on the grade step, cycled over time
const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };

export class Hem3D {
  constructor() { this.A = null; this.group = null; this.active = false; this.step = 0; this.saved = []; this.labels = []; this.t = 0; this.lang = "en"; this.gradeT = 0; }
  attach(A) { this.stop(); this.A = A; }
  // path through the rectum and anal canal (canonical frame), extended a little past the model end
  curve() {
    const pts = [...this.A.gi.rectum.map((p) => p.clone()), V(0, 0.769, -0.024), V(0, 0.757, -0.03), V(0, 0.745, -0.036)].map((p) => this.A.warp(p));
    const c = new THREE.CatmullRomCurve3(pts, false, "centripetal"); c.arcLengthDivisions = 400; c.updateArcLengths(); return c;
  }
  frameAt(u) {
    const c = this.c, p = c.getPointAt(u), t = c.getTangentAt(u).normalize();
    // side axis: roughly left-right, orthogonalized
    let n = V(1, 0, 0).sub(t.clone().multiplyScalar(t.x)).normalize();
    const b = new THREE.Vector3().crossVectors(t, n).normalize();
    return { p, t, n, b };
  }
  radial(f, ang) { return f.n.clone().multiplyScalar(Math.cos(ang)).addScaledVector(f.b, Math.sin(ang)); }
  start(A, lang) {
    if (A) this.A = A;
    if (this.group) { this.group.parent?.remove(this.group); this.group.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); this.group = null; }
    if (this.active) this.restoreFade();
    document.querySelectorAll("#hem3d-labels").forEach((d) => d.remove()); this.lab = null;
    document.querySelectorAll("#hem3d-colon-labels").forEach((d) => d.remove()); this.clab = null;
    this.lang = lang; this.active = true; this.step = 0; this.t = 0;
    this.build(); this.applyFade();
  }
  rebuild(A) { if (!this.active) return; this.restoreFade(); if (this.group) this.group.parent?.remove(this.group); this.A = A; document.querySelectorAll("#hem3d-labels").forEach((d) => d.remove()); this.lab = null; document.querySelectorAll("#hem3d-colon-labels").forEach((d) => d.remove()); this.clab = null; this.build(); this.applyFade(); }
  stop() {
    if (!this.active) return;
    this.restoreFade();
    if (this.group) { this.group.parent?.remove(this.group); this.group.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); }
    this.group = null; this.active = false;
    document.querySelectorAll("#hem3d-labels").forEach((d) => d.remove()); this.lab = null;
    document.querySelectorAll("#hem3d-colon-labels").forEach((d) => d.remove()); this.clab = null;
  }
  setStep(i) { this.step = i; this.gradeT = 0; }
  setLang(l) { this.lang = l; }
  applyFade() {
    this.saved = [];
    const fade = { rectum: 0.22, largeIntestine: 0.3, pelvis: 0.12, bladder: 0.18, prostate: 0.2, uterus: 0.18, cervixVagina: 0.18, seminalVesicles: 0.2 };
    for (const [k, op] of Object.entries(fade)) for (const m of this.A.organMeshes[k] || []) {
      const mt = m.material; if (mt.isShaderMaterial) continue;
      this.saved.push([mt, mt.transparent, mt.opacity, mt.depthWrite]);
      mt.transparent = true; mt.opacity = Math.min(mt.opacity, op); mt.depthWrite = false; mt.needsUpdate = true;
    }
    const skin = this.A.organs.skin; if (skin) skin.traverse((m) => { if (m.isMesh && m.material && !m.material.isShaderMaterial) { const mt = m.material; this.saved.push([mt, mt.transparent, mt.opacity, mt.depthWrite]); mt.transparent = true; mt.opacity = Math.min(mt.opacity, 0.08); mt.depthWrite = false; mt.needsUpdate = true; } });
  }
  restoreFade() {
    for (let i = this.saved.length - 1; i >= 0; i--) { const [mt, t, o, d] = this.saved[i]; mt.transparent = t; mt.opacity = o; mt.depthWrite = d; mt.needsUpdate = true; }
    this.saved = [];
  }
  build() {
    const g = (this.group = new THREE.Group()); g.name = "hem3d"; this.A.root.add(g);
    this.c = this.curve();
    // locate the dentate line ~ 62% along the path, anal opening at the end
    this.uD = 0.66; this.uC = 0.56; this.uExt = 0.86;
    const sph = new THREE.SphereGeometry(1, 20, 14);
    const mat = (color, emissive, op = 1) => new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: 0.55, roughness: 0.45, transparent: op < 1, opacity: op });
    this.cushionMat = mat("#ff8aa0", "#8a1f3a");
    this.hemMat = mat("#b8325e", "#6a1030");
    this.extMat = mat("#9c3a72", "#5a1240");
    // clock positions 3, 7, 11 o'clock -> angles
    this.angs = [0, (Math.PI * 2 * 4) / 12, (Math.PI * 2 * 8) / 12].map((a) => a + 0.3);
    this.cushions = this.angs.map(() => { const m = new THREE.Mesh(sph, this.cushionMat); m.renderOrder = 8; g.add(m); return m; });
    this.internal = new THREE.Mesh(sph, this.hemMat); this.internal.renderOrder = 8; g.add(this.internal);
    this.external = new THREE.Mesh(sph, this.extMat); this.external.renderOrder = 8; g.add(this.external);
    this.clot = new THREE.Mesh(sph, mat("#4a0f2a", "#2a0616")); this.clot.renderOrder = 9; g.add(this.clot);
    // dentate line ring
    this.ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.07, 8, 48), new THREE.MeshBasicMaterial({ color: "#ffd166", transparent: true, opacity: 0.95, depthTest: false }));
    this.ring.renderOrder = 12; g.add(this.ring);
    // rubber band
    this.band = new THREE.Mesh(new THREE.TorusGeometry(1, 0.13, 8, 40), new THREE.MeshBasicMaterial({ color: "#ffe08a", depthTest: false }));
    this.band.renderOrder = 13; g.add(this.band);
    // staple ring (small dots)
    this.staples = [];
    for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: "#e8eef7", depthTest: false })); m.renderOrder = 13; g.add(m); this.staples.push(m); }
    // artery ties
    this.knots = [0, 1].map(() => { const m = new THREE.Mesh(sph, new THREE.MeshBasicMaterial({ color: "#ffe08a", depthTest: false })); m.renderOrder = 13; g.add(m); return m; });
    this.arteries = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 8), new THREE.MeshStandardMaterial({ color: "#ff4d5e", emissive: "#7a1020", emissiveIntensity: 0.6 })); m.renderOrder = 8; g.add(m); return m; });
    // radius estimate of the canal: use rectum mesh bounding box
    const bb = new THREE.Box3().setFromObject(this.A.organs.rectum), sz = bb.getSize(V(0, 0, 0));
    this.R = Math.max(0.006, Math.min(sz.x, sz.z) * 0.42);
    // visible canal wall (the model's rectum is faded), so the markers read as sitting in the anal canal
    const tubeR = (u) => this.R * (u < 0.5 ? 1.25 - 0.25 * (u / 0.5) : 1.0 - 0.25 * ((u - 0.5) / 0.5));
    const tg = new THREE.TubeGeometry(this.c, 60, 1, 24, false);
    const pos = tg.attributes.position, tmp = new THREE.Vector3();
    for (let i = 0; i <= 60; i++) { const u = i / 60, c = this.c.getPointAt(u), k = tubeR(u); for (let j = 0; j <= 24; j++) { const idx = i * 25 + j; tmp.fromBufferAttribute(pos, idx).sub(c).multiplyScalar(k).add(c); pos.setXYZ(idx, tmp.x, tmp.y, tmp.z); } }
    tg.computeVertexNormals();
    this.wall = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ color: "#e39aa4", roughness: 0.5, transparent: true, opacity: 0.62, side: THREE.DoubleSide, depthWrite: false }));
    this.wall.renderOrder = 6; g.add(this.wall);
    // outer skin hint at the anal opening
    const fe = this.frameAt(1);
    this.skin = new THREE.Mesh(new THREE.TorusGeometry(1, 0.22, 10, 40), new THREE.MeshStandardMaterial({ color: "#d9a08c", roughness: 0.6, transparent: true, opacity: 0.55, depthWrite: false }));
    this.skin.position.copy(fe.p); this.skin.quaternion.setFromUnitVectors(V(0, 0, 1), fe.t); this.skin.scale.setScalar(this.R * 1.15); this.skin.renderOrder = 6; g.add(this.skin);
    // label layer
    this.lab = document.createElement("div"); this.lab.id = "hem3d-labels"; document.body.appendChild(this.lab);
    this.labels = [];
    this.clab = document.createElement("div"); this.clab.id = "hem3d-colon-labels";
    this.clab.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:12;overflow:hidden";
    document.body.appendChild(this.clab);
    this.colonAnchors = this.computeColonAnchors();
  }
  // anchors in root-local space, taken from the centre-line points the meshes were built from (warped like the geometry)
  computeColonAnchors() {
    const out = [], W = (p) => this.A.warp(p);
    const li = this.A.gi.largeIntestine || [];
    if (li.length >= 12) {
      const c = new THREE.CatmullRomCurve3(li.map((p) => p.clone()), false, "centripetal");
      for (const [key, idx] of COLON_AT) out.push({ key, p: W(c.getPoint(idx / (li.length - 1))) });
    }
    const rc = this.A.gi.rectum || [];
    if (rc.length >= 2) { const c = new THREE.CatmullRomCurve3(rc.map((p) => p.clone()), false, "centripetal"); out.push({ key: "rectum", p: W(c.getPoint(0.35)) }); }
    // sanity: keep only anchors that fall inside (slightly grown) bounds of their mesh
    const bbOf = (k) => { const ms = this.A.organMeshes[k] || []; const bb = new THREE.Box3(); ms.forEach((m) => { m.updateWorldMatrix(true, false); bb.union(new THREE.Box3().setFromObject(m)); }); return bb.expandByScalar(0.01); };
    this.A.root.updateWorldMatrix(true, true);
    const bbL = bbOf("largeIntestine").union(bbOf("rectum"));
    return out.filter((a) => { const w = this.A.root.localToWorld(a.p.clone()); const bb = bbL; a.ok = bb.containsPoint(w); return a.ok; });
  }
  organShown(k) { for (let o = this.A.organs[k]; o; o = o.parent) if (!o.visible) return false; return !!this.A.organs[k]; }
  colonText(k) { const l = this.lang, v = COLON_LBL[k][l] ?? COLON_LBL[k].en; return l === "ja" ? rubyJa(v) : String(v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
  drawColonLabels(camera, placed, area) {
    const { L, Rr, T, B, w, h } = area;
    const list = this.colonAnchors.filter((a) => this.organShown(a.key === "rectum" ? "rectum" : "largeIntestine"));
    while (this.clab.children.length < list.length) { const d = document.createElement("div"); d.className = "hem3d-lbl colon"; this.clab.appendChild(d); }
    while (this.clab.children.length > list.length) this.clab.lastChild.remove();
    const pv = V(0, 0, 0);
    list.forEach((a, i) => {
      const el = this.clab.children[i];
      const html = this.colonText(a.key);
      if (el.dataset.h !== html) { el.innerHTML = html; el.dataset.h = html; }
      pv.copy(a.p); this.A.root.localToWorld(pv); pv.project(camera);
      const x0 = (pv.x * 0.5 + 0.5) * w, y0 = (-pv.y * 0.5 + 0.5) * h;
      const ew = el.offsetWidth / 2 + 2, eh = el.offsetHeight / 2 + 2;
      // hide when the anchor is off screen, behind the camera, or outside the free area (panels)
      if (pv.z > 1 || pv.z < -1 || x0 < L || x0 > Rr || y0 < T || y0 > B) { el.hidden = true; return; }
      const cands = [[0, 0]];
      for (const d of [eh * 2 + 4, eh * 4 + 8, eh * 6 + 12]) { cands.push([0, -d], [0, d]); }
      for (const d of [ew + 30, ew * 2 + 10]) { cands.push([-d, 0], [d, 0], [-d, -eh * 2 - 4], [d, -eh * 2 - 4], [-d, eh * 2 + 4], [d, eh * 2 + 4]); }
      let best = null;
      for (const [dx, dy] of cands) {
        const x = x0 + dx, y = y0 + dy;
        if (x - ew < L || x + ew > Rr || y - eh < T || y + eh > B) continue;
        if (placed.some((q) => Math.abs(q[0] - x) < q[2] + ew + 2 && Math.abs(q[1] - y) < q[3] + eh + 2)) continue;
        best = [x, y]; break;
      }
      if (!best) { el.hidden = true; return; }
      placed.push([best[0], best[1], ew, eh]);
      el.hidden = false;
      el.style.transform = "translate(-50%,-50%) translate(" + best[0].toFixed(1) + "px," + best[1].toFixed(1) + "px)";
    });
  }
  place(mesh, u, ang, radialK, scale, along = 1) {
    const f = this.frameAt(u), r = this.radial(f, ang);
    mesh.position.copy(f.p).addScaledVector(r, this.R * radialK);
    const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), f.t);
    mesh.quaternion.copy(q);
    mesh.scale.set(scale, scale * along, scale);
    return mesh.position;
  }
  orientRing(mesh, u, radius) {
    const f = this.frameAt(u);
    mesh.position.copy(f.p);
    mesh.quaternion.setFromUnitVectors(V(0, 0, 1), f.t);
    mesh.scale.setScalar(radius);
  }
  update(dt, camera, lang) {
    if (!this.active || !this.group) return;
    this.t += dt; this.gradeT += dt; if (lang) this.lang = lang;
    const s = this.step, et = this.t, R = this.R;
    const pulse = 1 + 0.04 * Math.sin(et * 3);
    // grade cycle on the grade step: I -> II -> III -> IV
    const grade = s === 3 ? Math.floor((this.gradeT / 2.6) % 4) + 1 : 0;
    this.grade = grade;
    // cushion size / slip per step
    let size = 1, slip = 0, showCushions = true, showInt = false, showExt = false, intK = 1, extK = 1;
    if (s === 0) { size = 1; }
    else if (s === 1) { size = 1.35 + 0.25 * Math.sin(et * 1.6); slip = 0.05 + 0.03 * Math.sin(et * 1.6); }
    else if (s === 2) { showInt = true; showExt = true; size = 1; }
    else if (s === 3) { showInt = true; size = 1; slip = [0, 0, 0.035, 0.09, 0.17][grade]; intK = 1 + grade * 0.12; }
    else if (s === 4) { showInt = true; showExt = true; size = 1.2; slip = 0.03; }
    else if (s === 5) { showInt = true; size = 1.2; slip = 0.03; }
    else if (s === 6) { showInt = true; size = 1.2; }
    else if (s === 7) { showInt = true; size = 1.2; }
    else if (s === 8) { showInt = true; size = 1.2; slip = 0.08 * (0.5 + 0.5 * Math.cos(et * 1.2)); }
    else if (s === 9) { showInt = true; size = 1.2; }
    else if (s === 10) { showInt = true; size = 0.85; }
    else { showInt = true; size = 1; }
    const base = R * 0.62;
    this.cushions.forEach((m, i) => {
      m.visible = showCushions && !(showInt && i === 0) && !(s === 7 && i === 0);
      if (s === 2 || s >= 3) m.visible = showCushions && i !== 0;
      this.place(m, this.uC + slip * 0.5, this.angs[i], 0.55, base * size * pulse, 1.6);
    });
    // internal hemorrhoid = cushion 0 enlarged
    this.internal.visible = showInt && s !== 7 ? true : s === 7 ? this.exciseVisible(et) : false;
    this.place(this.internal, this.uC + slip, this.angs[0], 0.5, base * 1.45 * intK * pulse, 1.7);
    if (s === 6) { const k = 1 - 0.35 * (0.5 + 0.5 * Math.sin(et * 1.3)); this.internal.scale.multiplyScalar(k); }
    if (s === 9) { const k = 1 - 0.3 * (0.5 + 0.5 * Math.sin(et * 1.1)); this.internal.scale.multiplyScalar(k); }
    // external
    this.external.visible = showExt;
    this.place(this.external, this.uExt, this.angs[1] + 0.6, 1.0, base * 0.95 * pulse, 1.0);
    this.clot.visible = showExt;
    this.clot.position.copy(this.external.position); this.clot.scale.setScalar(base * 0.55);
    // dentate ring
    this.orientRing(this.ring, this.uD, R * 1.02);
    this.ring.visible = true;
    // band
    this.band.visible = s === 6;
    if (s === 6) { const f = this.frameAt(this.uC - 0.05); this.band.position.copy(f.p).addScaledVector(this.radial(f, this.angs[0]), R * 0.5); this.band.quaternion.setFromUnitVectors(V(0, 0, 1), this.radial(f, this.angs[0])); this.band.scale.setScalar(base * 1.25); }
    // staples
    const stOn = s === 8;
    this.staples.forEach((m, i) => { m.visible = stOn; if (!stOn) return; const u = 0.46, f = this.frameAt(u), a = (i / 14) * Math.PI * 2; m.position.copy(f.p).addScaledVector(this.radial(f, a), R * 0.95); m.quaternion.setFromUnitVectors(V(0, 1, 0), f.t); m.scale.set(R * 0.16, R * 0.1, R * 0.16); });
    // arteries + knots for doppler step
    const dOn = s === 9;
    this.knots.forEach((m, i) => { m.visible = dOn; if (dOn) { this.place(m, 0.4, this.angs[i], 0.9, R * 0.22); } });
    this.arteries.forEach((m, i) => { m.visible = dOn; if (!dOn) return; const f1 = this.frameAt(0.22), f2 = this.frameAt(0.5); const a = this.angs[i]; const p1 = f1.p.clone().addScaledVector(this.radial(f1, a), R * 0.95), p2 = f2.p.clone().addScaledVector(this.radial(f2, a), R * 0.95); m.position.copy(p1).add(p2).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), p2.clone().sub(p1).normalize()); m.scale.set(R * 0.09, p1.distanceTo(p2), R * 0.09); });
    this.drawLabels(camera, { showInt: this.internal.visible, showExt, grade, s });
  }
  exciseVisible(et) { return (et % 4) < 2.2; }
  labelText(k) { const l = this.lang, v = L3[k][l] ?? L3[k].en; return l === "ja" ? rubyJa(v) : String(v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
  drawLabels(camera, st) {
    const want = [];
    const R = this.R;
    const side = (u, ang, k, key, extra = "") => { const f = this.frameAt(u); want.push({ p: f.p.clone().addScaledVector(this.radial(f, ang), R * k), key, extra }); };
    { const fd = this.frameAt(this.uD); const dp = fd.p.clone(); this.A.root.localToWorld(dp); const cd = camera.position.clone().sub(dp).normalize(); let ld = new THREE.Vector3().crossVectors(camera.up, cd).normalize().negate(); this.A.root.worldToLocal(ld.add(this.A.root.getWorldPosition(V(0, 0, 0)))); ld.y = Math.min(ld.y, -0.35); ld.normalize(); want.push({ p: fd.p.clone().addScaledVector(ld, R * 2.6), key: "dentate", extra: " dent" }); }
    const s = st.s;
    if (s === 0 || s === 1) side(this.uC, this.angs[1], 2.4, "cushions");
    if (st.showInt) {
      let key = "internal", extra = "";
      if (s === 3) extra = " " + ["", "I", "II", "III", "IV"][st.grade];
      if (s === 6) key = "band";
      if (s === 7) { key = "removed"; }
      if (s === 10) key = "healed";
      side(this.internal.position ? this.uC : this.uC, this.angs[0], 2.6, key, extra);
    }
    if (s === 7 && !st.showInt) side(this.uC, this.angs[0], 2.6, "removed");
    if (st.showExt) side(this.uExt, this.angs[1] + 0.6, 2.8, "external");
    if (s === 8) side(0.46, 2.2, 2.4, "staples");
    if (s === 9) side(0.4, this.angs[0], 2.6, "tied");
    // sync DOM
    while (this.lab.children.length < want.length) { const d = document.createElement("div"); d.className = "hem3d-lbl"; this.lab.appendChild(d); }
    while (this.lab.children.length > want.length) this.lab.lastChild.remove();
    const w = window.innerWidth, h = window.innerHeight, pv = V(0, 0, 0);
    let L = 4, Rr = w - 4, T = 60, B = h - 4;
    const hr = document.getElementById("hem")?.getBoundingClientRect();
    if (hr && hr.width) { if (w < 860) B = Math.min(B, hr.top - 4); else Rr = Math.min(Rr, hr.left - 4); }
    const sr = document.getElementById("sidebar")?.getBoundingClientRect() || document.querySelector(".sidebar, #panel, aside")?.getBoundingClientRect();
    if (sr && sr.width > 40 && sr.left < w * 0.4 && sr.right > 0 && w >= 860) L = Math.max(L, sr.right + 4);
    const placed = [];
    want.forEach((it, i) => {
      const el = this.lab.children[i];
      const html = this.labelText(it.key) + (it.extra && it.extra.trim().length <= 3 ? ' <b>' + it.extra.trim() + "</b>" : "");
      if (el.dataset.h !== html) { el.innerHTML = html; el.dataset.h = html; }
      el.className = "hem3d-lbl" + (it.extra === " dent" ? " dent" : "");
      pv.copy(it.p); this.A.root.localToWorld(pv); pv.project(camera);
      let x = (pv.x * 0.5 + 0.5) * w, y = (-pv.y * 0.5 + 0.5) * h;
      const ew = el.offsetWidth / 2 + 2, eh = el.offsetHeight / 2 + 2;
      x = Math.min(Math.max(x, L + ew), Rr - ew); y = Math.min(Math.max(y, T + eh), B - eh);
      for (let k = 0; k < 6; k++) { const hit = placed.find((q) => Math.abs(q[0] - x) < q[2] + ew && Math.abs(q[1] - y) < q[3] + eh); if (!hit) break; y = hit[1] - hit[3] - eh - 3; if (y < T + eh) y = hit[1] + hit[3] + eh + 3; }
      placed.push([x, y, ew, eh]);
      el.style.transform = "translate(-50%,-50%) translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
      el.hidden = pv.z > 1;
    });
    this.drawColonLabels(camera, placed, { L, Rr, T, B, w, h });
  }
  // camera framing of the anal canal
  framing(mini) {
    const f = this.frameAt(0.7);
    const mobile = window.innerWidth < 860;
    const tgt = f.p.clone();
    const dir = V(0.75, -0.55, 0.85).normalize();
    const dist = mobile ? (mini ? 0.13 : 0.17) : 0.15;
    if (mobile) tgt.y -= mini ? 0.028 : 0.045; // push the target down so the canal sits in the visible upper area
    return { target: tgt.toArray(), pos: tgt.clone().addScaledVector(dir, dist).toArray() };
  }
}
