// 3D Uric Acid & Gout integration with dynamic region switching:
// Ch.1-2 (steps 0-5): Liver & kidneys / urinary tract (liver, kidneys, ureters, bladder)
//   + glowing violet uric-acid particles flowing from the liver to the kidneys and draining down.
// Ch.3-4 (steps 6-11): Lower limb / foot & knee joints (right big-toe joint, ankle, knee) + kidney-stone
//   marker; sharp crystal cluster & red flare aura on steps 7-8 (idx 6-7), calm emerald dissolving aura in Ch.4.
import * as THREE from "three";
import { rubyJa } from "./vocab_beg.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const L_UR = {
  liver: { en: "Liver", "zh-TW": "肝臟", id: "Hati", ja: "肝臓[かんぞう]", fr: "Foie" },
  lkidney: { en: "Left kidney", "zh-TW": "左腎", id: "Ginjal kiri", ja: "左[ひだり]の腎臓[じんぞう]", fr: "Rein gauche" },
  rkidney: { en: "Right kidney", "zh-TW": "右腎", id: "Ginjal kanan", ja: "右[みぎ]の腎臓[じんぞう]", fr: "Rein droit" },
  urinary: { en: "Ureters & bladder", "zh-TW": "輸尿管與膀胱", id: "Ureter & kandung kemih", ja: "尿管[にょうかん]と膀胱[ぼうこう]", fr: "Uretères & vessie" },
};

const L_LEG = {
  toe: { en: "Big toe joint", "zh-TW": "腳大拇指關節", id: "Sendi jempol kaki", ja: "足[あし]の親指[おやゆび]の関節[かんせつ]", fr: "Articulation du gros orteil" },
  ankle: { en: "Ankle joint", "zh-TW": "腳踝關節", id: "Sendi pergelangan kaki", ja: "足首[あしくび]の関節[かんせつ]", fr: "Cheville" },
  knee: { en: "Knee joint", "zh-TW": "膝關節", id: "Sendi lutut", ja: "ひざの関節[かんせつ]", fr: "Genou" },
  kidney: { en: "Kidney area", "zh-TW": "腎臟區", id: "Area ginjal", ja: "腎臓[じんぞう]のあたり", fr: "Zone des reins" },
};

export class Ua3D {
  constructor() {
    this.active = false; this.step = 0; this.lang = "en";
    this.grp = null; this.lab = null; this.A = null; this.t = 0;
    this.urPts = {}; this.legPts = {}; this.parts = []; this.flows = [];
    this.crystals = []; this.flare = null; this.calm = null; this.stone = null; this.kidneyGlow = null;
  }

  region(s = this.step) { return s < 6 ? "urinary" : "leg"; }

  center(key, fallback, filter) {
    try {
      const ms = (this.A?.organMeshes?.[key] || []).filter((m) => (filter ? filter(m) : true));
      if (ms.length) {
        const box = new THREE.Box3();
        this.A.root.updateMatrixWorld(true);
        for (const m of ms) box.expandByObject(m);
        if (!box.isEmpty()) return this.A.root.worldToLocal(box.getCenter(new THREE.Vector3()));
      }
    } catch {}
    return this.A?.warp ? this.A.warp(fallback) : fallback;
  }

  // Right side of the body is negative x in this model (same convention as the right shoulder).
  sideCenter(key, right, fallback) {
    try {
      const ms = this.A?.organMeshes?.[key] || [];
      this.A.root.updateMatrixWorld(true);
      const box = new THREE.Box3(), b = new THREE.Box3(), c = new THREE.Vector3();
      for (const m of ms) {
        if (!m.isMesh) continue;
        b.setFromObject(m); b.getCenter(c);
        const lc = this.A.root.worldToLocal(c.clone());
        if (right ? lc.x < -0.005 : lc.x > 0.005) box.union(b);
      }
      if (!box.isEmpty()) return this.A.root.worldToLocal(box.getCenter(new THREE.Vector3()));
    } catch {}
    return fallback;
  }

  toePoint(cx, minY, maxZ) {
    try {
      const ms = this.A?.organMeshes?.footBones || [];
      this.A.root.updateMatrixWorld(true);
      let best = null;
      const v = new THREE.Vector3();
      for (const m of ms) {
        if (!m.isMesh || !m.geometry?.attributes?.position) continue;
        const pos = m.geometry.attributes.position;
        for (let i = 0; i < pos.count; i += 2) {
          v.fromBufferAttribute(pos, i);
          m.localToWorld(v);
          const l = this.A.root.worldToLocal(v.clone());
          if (l.x > -0.005) continue;
          // big toe: front-most, prefer medial (toward body midline, larger x)
          const score = l.z + l.x * 0.6;
          if (!best || score > best.score) best = { score, p: l.clone() };
        }
      }
      if (best) return best.p;
    } catch {}
    return V(cx + 0.012, minY + 0.02, maxZ - 0.012);
  }

  legLandmarks() {
    // Use the right lower-limb bone bounding box: knee ~ middle, ankle ~ lower, toe ~ lowest front.
    const fb = { knee: V(-0.09, 0.5, 0.02), ankle: V(-0.09, 0.08, 0.0), toe: V(-0.1, 0.02, 0.12) };
    try {
      const ms = [...(this.A?.organMeshes?.lowerLimbBones || []), ...(this.A?.organMeshes?.footBones || []), ...(this.A?.organMeshes?.patella || [])];
      this.A.root.updateMatrixWorld(true);
      const box = new THREE.Box3(), b = new THREE.Box3(), c = new THREE.Vector3();
      for (const m of ms) {
        if (!m.isMesh) continue;
        b.setFromObject(m); b.getCenter(c);
        if (this.A.root.worldToLocal(c.clone()).x < -0.005) box.union(b);
      }
      if (box.isEmpty()) return fb;
      const lb = box.clone();
      // convert to root-local
      const mn = this.A.root.worldToLocal(lb.min.clone()), mx = this.A.root.worldToLocal(lb.max.clone());
      const minY = Math.min(mn.y, mx.y), maxY = Math.max(mn.y, mx.y);
      const cx = (mn.x + mx.x) / 2, maxZ = Math.max(mn.z, mx.z), minZ = Math.min(mn.z, mx.z);
      const h = maxY - minY;
      return {
        knee: V(cx, minY + h * 0.53, (minZ + maxZ) / 2 + 0.02),
        ankle: V(cx, minY + h * 0.07, minZ + (maxZ - minZ) * 0.35),
        toe: this.toePoint(cx, minY, maxZ),
      };
    } catch { return fb; }
  }

  start(A, lang) {
    this.stop();
    this.A = A; this.lang = lang || "en"; this.active = true; this.t = 0;
    this.grp = new THREE.Group(); this.grp.name = "ua3d";
    A.root.add(this.grp);

    const liver = this.center("liver", V(-0.055, 1.115, 0.055));
    const rk = this.sideCenter("kidneys", true, V(-0.06, 1.02, -0.05));
    const lk = this.sideCenter("kidneys", false, V(0.06, 1.02, -0.05));
    const bladder = this.center("bladder", V(0, 0.86, 0.02));
    this.urPts = {
      liver: liver.clone().add(V(-0.02, 0.02, 0.06)),
      rkidney: rk.clone().add(V(-0.03, 0.0, -0.02)),
      lkidney: lk.clone().add(V(0.03, 0.0, -0.02)),
      urinary: bladder.clone().add(V(0.0, 0.0, 0.05)),
    };
    this.liverC = liver; this.rkC = rk; this.lkC = lk; this.bladderC = bladder;

    const leg = this.legLandmarks();
    this.leg = leg;
    this.legPts = {
      toe: leg.toe.clone().add(V(0, 0.012, 0.012)),
      ankle: leg.ankle.clone().add(V(-0.02, 0.01, 0.01)),
      knee: leg.knee.clone().add(V(-0.025, 0, 0.02)),
      kidney: rk.clone().add(V(-0.03, 0.0, -0.01)),
    };

    // Ch.1-2: violet particles liver -> kidneys -> down to bladder
    const mkFlow = (a, b, c) => new THREE.CatmullRomCurve3([a.clone(), b.clone(), c.clone()]);
    this.flows = [
      mkFlow(liver, liver.clone().lerp(rk, 0.5).add(V(0, -0.01, -0.03)), rk),
      mkFlow(liver, liver.clone().lerp(lk, 0.5).add(V(0.04, -0.02, -0.03)), lk),
      mkFlow(rk, rk.clone().lerp(bladder, 0.5).add(V(-0.005, 0, 0.01)), bladder),
      mkFlow(lk, lk.clone().lerp(bladder, 0.5).add(V(0.005, 0, 0.01)), bladder),
    ];
    this.parts = [];
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.0045), new THREE.MeshBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.95 }));
      m.userData = { f: i % 4, o: Math.floor(i / 4) / 4 + (i % 4) * 0.06 };
      this.grp.add(m); this.parts.push(m);
    }
    this.kidneyGlow = new THREE.Mesh(new THREE.SphereGeometry(0.05, 18, 18), new THREE.MeshBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.16, depthWrite: false }));
    this.kidneyGlow.position.copy(rk.clone().lerp(lk, 0.5));
    this.kidneyGlow.scale.set(1.6, 0.9, 0.9);
    this.grp.add(this.kidneyGlow);

    // Ch.3-4: sharp crystal cluster at the big toe + red flare aura + emerald dissolving aura
    this.crystals = [];
    for (let i = 0; i < 7; i++) {
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.006, 0), new THREE.MeshBasicMaterial({ color: 0xddd6fe }));
      m.scale.set(0.45, 2.2, 0.45);
      const a = (i / 7) * Math.PI * 2;
      m.position.copy(leg.toe).add(V(Math.cos(a) * 0.012, 0.006 + (i % 3) * 0.004, Math.sin(a) * 0.01));
      m.rotation.set(a, a * 0.7, a * 1.3);
      this.grp.add(m); this.crystals.push(m);
    }
    this.flare = new THREE.Mesh(new THREE.SphereGeometry(0.03, 18, 18), new THREE.MeshBasicMaterial({ color: 0xf87171, transparent: true, opacity: 0.45, depthWrite: false }));
    this.flare.position.copy(leg.toe).add(V(0, 0.008, 0));
    this.grp.add(this.flare);
    this.calm = new THREE.Mesh(new THREE.SphereGeometry(0.036, 18, 18), new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.3, depthWrite: false }));
    this.calm.position.copy(leg.toe).add(V(0, 0.008, 0));
    this.grp.add(this.calm);
    // kidney stone marker (step 9, idx 8) in the leg region, plus quiet deposits (step 5 is urinary region)
    this.stone = new THREE.Mesh(new THREE.OctahedronGeometry(0.009, 0), new THREE.MeshBasicMaterial({ color: 0xfde68a }));
    this.stone.position.copy(rk);
    this.grp.add(this.stone);

    this.lab = document.createElement("div");
    this.lab.id = "ua3d-labels";
    document.body.appendChild(this.lab);
  }

  rebuild(A) {
    if (!this.active) return;
    const s = this.step, l = this.lang;
    this.start(A, l);
    this.step = s;
  }

  setStep(i) { this.step = i | 0; }

  stop() {
    this.active = false;
    if (this.grp) { this.grp.removeFromParent(); this.grp = null; }
    if (this.lab) { this.lab.remove(); this.lab = null; }
  }

  framing(mini, s = this.step) {
    const mobile = window.innerWidth < 860;
    if (this.region(s) === "leg") {
      const lg = this.leg || { knee: V(-0.09, 0.5, 0), ankle: V(-0.09, 0.08, 0) };
      const c = lg.knee.clone().lerp(lg.ankle, 0.62);
      if (this.A && this.A.root) this.A.root.localToWorld(c);
      const tgt = c.clone().add(V(mobile ? 0.0 : (mini ? 0.0 : 0.08), mobile ? (mini ? -0.42 : -0.56) : -0.03, 0));
      const dist = mobile ? (mini ? 1.3 : 1.5) : (mini ? 0.95 : 1.1);
      return { pos: tgt.clone().add(V(-0.12, 0.12, dist)), target: tgt };
    }
    const c = this.liverC && this.rkC ? this.liverC.clone().lerp(this.bladderC || this.rkC, 0.4) : V(0, 1.02, 0);
    if (this.A && this.A.root) this.A.root.localToWorld(c);
    const tgt = c.clone().add(V(mobile ? 0.0 : (mini ? 0.0 : 0.08), mobile ? (mini ? -0.02 : -0.12) : 0.0, 0));
    const dist = mobile ? (mini ? 0.7 : 0.86) : (mini ? 0.58 : 0.68);
    return { pos: tgt.clone().add(V(0.0, 0.02, dist)), target: tgt };
  }

  labelText(dict, k) {
    const l = this.lang, v = dict[k][l] ?? dict[k].en;
    return l === "ja" ? rubyJa(v) : String(v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  update(dt, camera, lang) {
    if (!this.active || !this.grp) return;
    this.lang = lang || this.lang;
    this.t += dt;
    const s = this.step, leg = this.region(s) === "leg";

    this.parts.forEach((m) => {
      m.visible = !leg;
      const u = m.userData;
      const tt = (u.o + this.t * 0.12) % 1;
      m.position.copy(this.flows[u.f].getPoint(tt));
      m.rotation.y += dt * 1.5;
    });
    this.kidneyGlow.visible = !leg;
    if (!leg) this.kidneyGlow.material.opacity = 0.1 + 0.08 * Math.abs(Math.sin(this.t * 1.8));

    const flareStep = s === 6 || s === 7;
    const calmStep = s >= 9;
    this.crystals.forEach((m, i) => {
      m.visible = leg && s !== 6 ? true : leg && s === 6;
      if (!leg) { m.visible = false; return; }
      m.visible = true;
      const shrink = calmStep ? 0.55 + 0.15 * Math.sin(this.t * 2 + i) : 1;
      m.scale.set(0.45 * shrink, 2.2 * shrink, 0.45 * shrink);
      m.material.color.setHex(calmStep ? 0xa7f3d0 : 0xddd6fe);
      m.rotation.y += dt * 0.6;
    });
    if (leg && s === 6) this.crystals.forEach((m) => (m.visible = true));
    this.flare.visible = leg && (flareStep || s === 8);
    if (this.flare.visible) {
      this.flare.material.color.setHex(s === 8 ? 0xfbbf24 : 0xf87171);
      this.flare.scale.setScalar(0.85 + 0.3 * Math.abs(Math.sin(this.t * (s === 7 ? 3.6 : 2.2))));
      this.flare.material.opacity = s === 6 ? 0.22 : 0.35 + 0.2 * Math.abs(Math.sin(this.t * 3));
    }
    this.calm.visible = leg && calmStep;
    if (this.calm.visible) {
      this.calm.scale.setScalar(1 + 0.08 * Math.sin(this.t * 1.8));
      this.calm.material.opacity = 0.2 + 0.12 * Math.abs(Math.sin(this.t * 1.8));
    }
    this.stone.visible = leg && s === 8;
    if (this.stone.visible) { this.stone.rotation.y += dt * 1.2; this.stone.scale.setScalar(1 + 0.2 * Math.sin(this.t * 3)); }

    this.drawLabels(camera, leg);
  }

  drawLabels(camera, leg) {
    if (!this.lab) return;
    const dict = leg ? L_LEG : L_UR;
    const pts = leg ? this.legPts : this.urPts;
    const keys = Object.keys(dict);
    if (this.lab.dataset.region !== (leg ? "leg" : "ur")) { this.lab.innerHTML = ""; this.lab.dataset.region = leg ? "leg" : "ur"; }
    while (this.lab.children.length < keys.length) {
      const d = document.createElement("div");
      d.className = "hem3d-lbl ua";
      this.lab.appendChild(d);
    }
    const W = window.innerWidth, H = window.innerHeight;
    const tmp = new THREE.Vector3();
    keys.forEach((k, i) => {
      const el = this.lab.children[i];
      const p = pts[k];
      if (!p) { el.style.display = "none"; return; }
      tmp.copy(p);
      if (this.A && this.A.root) this.A.root.localToWorld(tmp);
      tmp.project(camera);
      const vis = tmp.z > -1 && tmp.z < 1;
      el.style.display = vis ? "" : "none";
      if (vis) {
        el.innerHTML = this.labelText(dict, k);
        el.style.left = ((tmp.x * 0.5 + 0.5) * W).toFixed(1) + "px";
        el.style.top = ((-tmp.y * 0.5 + 0.5) * H).toFixed(1) + "px";
      }
    });
  }
}
