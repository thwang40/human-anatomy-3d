// 3D Cholesterol & LDL integration:
// Focus on Liver, Heart and major arteries (aorta, coronary, carotid region).
// Ch.1-2 (steps 0-5): gold LDL delivery particles and teal HDL cleanup particles circulate between liver, heart and aorta.
// Ch.3   (steps 6-8): glowing plaque ring and narrowed-vessel highlight on the aorta / coronary area.
// Ch.4   (steps 9-11): clean emerald clearance aura + liver LDL-receptor glow.
import * as THREE from "three";
import { rubyJa } from "./vocab_beg.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const LBL = {
  liver: { en: "Liver", "zh-TW": "肝臟", id: "Hati", ja: "肝臓[かんぞう]", fr: "Foie" },
  heart: { en: "Heart", "zh-TW": "心臟", id: "Jantung", ja: "心臓[しんぞう]", fr: "Cœur" },
  aorta: { en: "Aorta", "zh-TW": "主動脈", id: "Aorta", ja: "大動脈[だいどうみゃく]", fr: "Aorte" },
  coronary: { en: "Coronary artery area", "zh-TW": "冠狀動脈區", id: "Area pembuluh koroner", ja: "冠動脈[かんどうみゃく]のあたり", fr: "Zone des coronaires" },
  carotid: { en: "Carotid artery area", "zh-TW": "頸動脈區", id: "Area pembuluh leher", ja: "首[くび]の動脈[どうみゃく]のあたり", fr: "Zone des carotides" },
};

export class Chol3D {
  constructor() {
    this.active = false; this.step = 0; this.lang = "en";
    this.grp = null; this.lab = null; this.A = null; this.t = 0;
    this.pts = {}; this.ldl = []; this.hdl = []; this.curves = [];
    this.plaqueRing = null; this.narrow = null; this.aura = null; this.receptors = [];
  }

  chapter(s = this.step) { return s < 6 ? 1 : s < 9 ? 3 : 4; }

  center(key, fallback) {
    try {
      const ms = this.A?.organMeshes?.[key];
      if (ms && ms.length) {
        const box = new THREE.Box3();
        this.A.root.updateMatrixWorld(true);
        for (const m of ms) box.expandByObject(m);
        if (!box.isEmpty()) {
          const c = box.getCenter(new THREE.Vector3());
          return this.A.root.worldToLocal(c);
        }
      }
    } catch {}
    return this.A?.warp ? this.A.warp(fallback) : fallback;
  }

  start(A, lang) {
    this.stop();
    this.A = A; this.lang = lang || "en"; this.active = true; this.t = 0;
    this.grp = new THREE.Group(); this.grp.name = "chol3d";
    A.root.add(this.grp);
    const W = (x, y, z) => (A.warp ? A.warp(V(x, y, z)) : V(x, y, z));

    const heart = this.center("ventricles", V(0.02, 1.22, 0.03));
    const liver = this.center("liver", V(-0.055, 1.115, 0.055));
    const aortaC = this.center("aorta", V(0.012, 1.3, 0.0));
    this.pts = {
      liver: liver.clone().add(V(-0.02, 0.0, 0.05)),
      heart: heart.clone().add(V(0.03, -0.02, 0.05)),
      aorta: aortaC.clone().add(V(0.0, 0.0, 0.03)),
      coronary: heart.clone().add(V(0.0, 0.025, 0.065)),
      carotid: W(-0.024, 1.49, 0.02),
    };
    this.heartC = heart; this.liverC = liver; this.aortaC = aortaC;

    // Circulation loops: liver -> heart/aorta -> back
    const mk = (a, b, lift, side) => new THREE.CatmullRomCurve3([
      a.clone(),
      a.clone().lerp(b, 0.5).add(V(side, lift, 0.05)),
      b.clone(),
      a.clone().lerp(b, 0.5).add(V(-side, -lift, 0.03)),
    ], true);
    this.curves = [
      mk(liver, heart, 0.05, 0.05),
      mk(liver, aortaC, 0.07, 0.06),
    ];

    this.ldl = []; this.hdl = [];
    const mkP = (color, r) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 12), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95 }));
      this.grp.add(m); return m;
    };
    for (let i = 0; i < 10; i++) { const m = mkP(0xfbbf24, 0.0042); m.userData = { c: i % 2, o: i / 10, dir: 1 }; this.ldl.push(m); }
    for (let i = 0; i < 6; i++) { const m = mkP(0x2dd4bf, 0.004); m.userData = { c: i % 2, o: i / 6, dir: -1 }; this.hdl.push(m); }

    // Ch.3: glowing plaque ring around the aorta arch + narrowed highlight on the coronary area
    this.plaqueRing = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.0055, 12, 36), new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.9 }));
    this.plaqueRing.position.copy(aortaC).add(V(0.0, 0.02, 0.012));
    this.grp.add(this.plaqueRing);
    this.narrow = new THREE.Mesh(new THREE.SphereGeometry(0.02, 16, 16), new THREE.MeshBasicMaterial({ color: 0xf87171, transparent: true, opacity: 0.5 }));
    this.narrow.position.copy(this.pts.coronary).add(V(0, 0, 0.005));
    this.grp.add(this.narrow);

    // Ch.4: emerald clearance aura around the heart/aorta + liver receptor glow dots
    this.aura = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 24), new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.14, depthWrite: false }));
    this.aura.position.copy(heart.clone().lerp(liver, 0.45));
    this.grp.add(this.aura);
    this.receptors = [];
    for (let i = 0; i < 9; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.0045, 10, 10), new THREE.MeshBasicMaterial({ color: 0x6ee7b7, transparent: true, opacity: 0.95 }));
      const a = (i / 9) * Math.PI * 2;
      m.position.copy(liver).add(V(Math.cos(a) * 0.06, Math.sin(a) * 0.035, 0.07));
      this.grp.add(m); this.receptors.push(m);
    }

    this.lab = document.createElement("div");
    this.lab.id = "ch3d-labels";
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

  framing(mini) {
    const mobile = window.innerWidth < 860;
    const c = this.heartC && this.liverC ? this.heartC.clone().lerp(this.liverC, 0.45).add(V(0, 0.06, 0)) : V(0.0, 1.25, 0.03);
    if (this.A && this.A.root) this.A.root.localToWorld(c);
    const tgt = c.clone().add(V(mobile ? 0.0 : (mini ? 0.0 : 0.08), mobile ? (mini ? 0.0 : -0.1) : 0.05, 0));
    const dist = mobile ? (mini ? 0.8 : 1.0) : (mini ? 0.64 : 0.78);
    return { pos: tgt.clone().add(V(0.0, 0.03, dist)), target: tgt };
  }

  labelText(k) {
    const l = this.lang, v = LBL[k][l] ?? LBL[k].en;
    return l === "ja" ? rubyJa(v) : String(v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  update(dt, camera, lang) {
    if (!this.active || !this.grp) return;
    this.lang = lang || this.lang;
    this.t += dt;
    const ch = this.chapter();
    const flow = ch !== 3;

    const place = (m) => {
      const u = m.userData;
      const tt = ((u.o + u.dir * this.t * 0.07) % 1 + 1) % 1;
      m.position.copy(this.curves[u.c].getPoint(tt));
    };
    this.ldl.forEach((m, i) => {
      m.visible = flow && !(ch === 4 && i >= 5);
      m.material.color.setHex(ch === 4 ? 0xfcd34d : 0xfbbf24);
      place(m);
    });
    this.hdl.forEach((m) => { m.visible = flow; place(m); m.scale.setScalar(ch === 4 ? 1.35 : 1); });

    this.plaqueRing.visible = ch === 3;
    this.narrow.visible = ch === 3;
    if (ch === 3) {
      this.plaqueRing.quaternion.copy(camera.quaternion);
      this.plaqueRing.scale.setScalar(1 + 0.14 * Math.sin(this.t * 3.2));
      this.plaqueRing.material.color.setHex(this.step === 7 ? 0xf87171 : 0xfbbf24);
      this.narrow.scale.setScalar(0.85 + 0.35 * Math.abs(Math.sin(this.t * 2.8)));
      this.narrow.material.opacity = 0.35 + 0.3 * Math.abs(Math.sin(this.t * 2.8));
    }

    this.aura.visible = ch === 4;
    this.receptors.forEach((m, i) => {
      m.visible = ch === 4 && (this.step === 11 || i < 6);
      m.scale.setScalar(0.8 + 0.35 * Math.abs(Math.sin(this.t * 2.4 + i)));
    });
    if (ch === 4) {
      this.aura.scale.setScalar(1 + 0.06 * Math.sin(this.t * 1.8));
      this.aura.material.opacity = 0.1 + 0.07 * Math.abs(Math.sin(this.t * 1.8));
    }

    this.drawLabels(camera);
  }

  drawLabels(camera) {
    if (!this.lab) return;
    const keys = Object.keys(LBL);
    while (this.lab.children.length < keys.length) {
      const d = document.createElement("div");
      d.className = "hem3d-lbl ch";
      this.lab.appendChild(d);
    }
    const W = window.innerWidth, H = window.innerHeight;
    const tmp = new THREE.Vector3();
    keys.forEach((k, i) => {
      const el = this.lab.children[i];
      const p = this.pts[k];
      if (!p) { el.style.display = "none"; return; }
      tmp.copy(p);
      if (this.A && this.A.root) this.A.root.localToWorld(tmp);
      tmp.project(camera);
      const vis = tmp.z > -1 && tmp.z < 1;
      el.style.display = vis ? "" : "none";
      if (vis) {
        el.innerHTML = this.labelText(k);
        el.style.left = ((tmp.x * 0.5 + 0.5) * W).toFixed(1) + "px";
        el.style.top = ((-tmp.y * 0.5 + 0.5) * H).toFixed(1) + "px";
      }
    });
  }
}
