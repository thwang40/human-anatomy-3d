// 3D large intestine route, step-reactive colonoscope/polyp/lesion markers & 5-language 6-segment labels.
import * as THREE from "three";
import { rubyJa } from "./vocab_beg.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const L3 = {
  cecum: { en: "Cecum", "zh-TW": "盲腸", id: "Sekum", ja: "盲腸[もうちょう]", fr: "Cæcum" },
  ascending: { en: "Ascending colon", "zh-TW": "升結腸", id: "Usus naik", ja: "上行[じょうこう]結腸[けっちょう]", fr: "Côlon ascendant" },
  transverse: { en: "Transverse colon", "zh-TW": "橫結腸", id: "Usus melintang", ja: "横行[おうこう]結腸[けっちょう]", fr: "Côlon transverse" },
  descending: { en: "Descending colon", "zh-TW": "降結腸", id: "Usus turun", ja: "下行[かこう]結腸[けっちょう]", fr: "Côlon descendant" },
  sigmoid: { en: "Sigmoid colon", "zh-TW": "乙狀結腸", id: "Usus sigmoid", ja: "S状[じょう]結腸[けっちょう]", fr: "Côlon sigmoïde" },
  rectum: { en: "Rectum", "zh-TW": "直腸", id: "Rektum", ja: "直腸[ちょくちょう]", fr: "Rectum" },
};

// Raw colon waypoints from rectum -> sigmoid -> descending -> transverse -> ascending -> cecum (matching anatomy.js)
const RAW_PATH = [
  [0.0, 0.78, -0.02], [0.0, 0.84, -0.045], [0.0, 0.87, -0.03], [0.025, 0.86, 0.03],
  [0.07, 0.862, 0.042], [0.102, 0.9, 0.026], [0.108, 0.96, 0.022], [0.1, 1.03, 0.04],
  [0.05, 1.005, 0.072], [-0.02, 1.0, 0.076], [-0.082, 1.022, 0.058],
  [-0.095, 1.005, 0.04], [-0.094, 0.95, 0.035], [-0.088, 0.885, 0.032],
];

export class Colon3D {
  constructor() {
    this.active = false; this.step = 0; this.lang = "en";
    this.grp = null; this.lab = null; this.A = null; this.t = 0;
    this.curve = null; this.pts = {}; this.scopeTip = null; this.scopeHalo = null;
    this.polyps = []; this.lesion = null; this.aura = null;
  }

  start(A, lang) {
    this.stop();
    this.A = A; this.lang = lang || "en"; this.active = true; this.t = 0;
    this.grp = new THREE.Group(); this.grp.name = "colon3d";
    A.root.add(this.grp);
    const W = (x, y, z) => (A.warp ? A.warp(V(x, y, z)) : V(x, y, z));
    this.curve = new THREE.CatmullRomCurve3(RAW_PATH.map(([x, y, z]) => W(x, y, z)));

    this.pts = {
      cecum: W(-0.088, 0.885, 0.032),
      ascending: W(-0.095, 0.958, 0.036),
      transverse: W(0.0, 1.004, 0.076),
      descending: W(0.106, 0.96, 0.024),
      sigmoid: W(0.052, 0.862, 0.038),
      rectum: W(0.0, 0.82, -0.036),
    };

    // Ch.1: glowing colonoscope light tip + halo gliding along the colon path
    this.scopeTip = new THREE.Mesh(
      new THREE.SphereGeometry(0.011, 16, 16),
      new THREE.MeshBasicMaterial({ color: "#7fe3ff", transparent: true, opacity: 0.95, depthTest: false })
    );
    this.scopeTip.renderOrder = 22;
    this.scopeHalo = new THREE.Mesh(
      new THREE.TorusGeometry(0.022, 0.0028, 10, 32),
      new THREE.MeshBasicMaterial({ color: "#ffd166", transparent: true, opacity: 0.85, depthTest: false })
    );
    this.scopeHalo.renderOrder = 21;
    this.grp.add(this.scopeTip, this.scopeHalo);

    // Ch.2: 3 glowing polyp markers along sigmoid, descending, transverse colon
    this.polyps = [0.24, 0.48, 0.68].map((u, idx) => {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(0.0105, 14, 14),
        new THREE.MeshBasicMaterial({ color: idx === 1 ? "#ff6b7a" : "#ffd166", transparent: true, opacity: 0.92, depthTest: false })
      );
      m.position.copy(this.curve.getPointAt(u)).add(V(0, 0, 0.016));
      m.renderOrder = 22;
      this.grp.add(m);
      return m;
    });

    // Ch.3: deepening lesion / staging ring on descending/sigmoid colon
    this.lesion = new THREE.Mesh(
      new THREE.TorusGeometry(0.026, 0.0042, 12, 36),
      new THREE.MeshBasicMaterial({ color: "#ff5f6d", transparent: true, opacity: 0.9, depthTest: false })
    );
    this.lesion.position.copy(this.curve.getPointAt(0.32)).add(V(0, 0, 0.012));
    this.lesion.renderOrder = 22;
    this.grp.add(this.lesion);

    // Ch.4: clean / healed green protection ring on transverse colon
    this.aura = new THREE.Mesh(
      new THREE.TorusGeometry(0.032, 0.0032, 12, 36),
      new THREE.MeshBasicMaterial({ color: "#7dffa0", transparent: true, opacity: 0.85, depthTest: false })
    );
    this.aura.position.copy(this.pts.transverse).add(V(0, 0, 0.012));
    this.aura.renderOrder = 21;
    this.grp.add(this.aura);

    this.lab = document.createElement("div");
    this.lab.id = "col3d-labels";
    document.body.appendChild(this.lab);
  }

  rebuild(A) {
    if (!this.active) return;
    const s = this.step, l = this.lang;
    this.start(A, l);
    this.step = s;
  }

  setStep(i) { this.step = i; }

  stop() {
    this.active = false;
    if (this.grp) { this.grp.removeFromParent(); this.grp = null; }
    if (this.lab) { this.lab.remove(); this.lab = null; }
    this.polyps = [];
  }

  framing(mini) {
    const mobile = window.innerWidth < 860;
    const c = this.pts.transverse ? this.pts.transverse.clone().lerp(this.pts.sigmoid, 0.45) : V(0.0, 0.93, 0.03);
    if (this.A && this.A.root) this.A.root.localToWorld(c);
    const tgt = c.clone().add(V(mobile ? 0.0 : (mini ? 0.0 : 0.07), mobile ? (mini ? -0.02 : -0.14) : 0.0, 0));
    const dist = mobile ? (mini ? 0.62 : 0.74) : (mini ? 0.56 : 0.64);
    return { pos: tgt.clone().add(V(0.04, 0.03, dist)), target: tgt };
  }

  labelText(k) {
    const l = this.lang, v = L3[k][l] ?? L3[k].en;
    return l === "ja" ? rubyJa(v) : String(v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  update(dt, camera, lang) {
    if (!this.active || !this.grp) return;
    this.lang = lang || this.lang;
    this.t += dt;
    const s = this.step;
    const pulse = 1 + 0.18 * Math.sin(this.t * 3.4);

    // Ch.1 (steps 0..2): colonoscope tip glides along full colon
    const showScope = s <= 2;
    this.scopeTip.visible = showScope;
    this.scopeHalo.visible = showScope;
    if (showScope && this.curve) {
      const u = (this.t * 0.16) % 1;
      const p = this.curve.getPointAt(u);
      this.scopeTip.position.copy(p).add(V(0, 0, 0.015));
      this.scopeHalo.position.copy(this.scopeTip.position);
      this.scopeHalo.quaternion.copy(camera.quaternion);
      this.scopeHalo.scale.setScalar(pulse);
    }

    // Ch.2 (steps 3..5): glowing polyp markers (shrinking on step 5 removal)
    const showPolyps = s >= 3 && s <= 5;
    this.polyps.forEach((m, i) => {
      m.visible = showPolyps;
      if (!showPolyps) return;
      const k = s === 5 ? 0.55 + 0.45 * Math.abs(Math.cos(this.t * 1.4 + i)) : pulse;
      m.scale.setScalar(k);
    });

    // Ch.3 (steps 6..8): staging/lesion ring
    const showLesion = s >= 6 && s <= 8;
    this.lesion.visible = showLesion;
    if (showLesion) {
      this.lesion.quaternion.copy(camera.quaternion);
      this.lesion.scale.setScalar(pulse * (s === 7 ? 1.2 : 1.0));
    }

    // Ch.4 (steps 9..11): clean/healed green aura
    const showAura = s >= 9;
    this.aura.visible = showAura;
    if (showAura) {
      this.aura.quaternion.copy(camera.quaternion);
      this.aura.scale.setScalar(pulse);
    }

    this.drawLabels(camera, s);
  }

  drawLabels(camera, s) {
    if (!this.lab) return;
    const keys = ["cecum", "ascending", "transverse", "descending", "sigmoid", "rectum"];
    while (this.lab.children.length < keys.length) {
      const d = document.createElement("div");
      d.className = "hem3d-lbl col";
      this.lab.appendChild(d);
    }
    while (this.lab.children.length > keys.length) this.lab.lastChild.remove();
    const w = window.innerWidth, h = window.innerHeight, pv = V(0, 0, 0);
    let Lx = 6, Rx = w - 6, Ty = 58, By = h - 6;
    const cr = document.getElementById("col")?.getBoundingClientRect();
    if (cr && cr.width) { if (w < 860) By = Math.min(By, cr.top - 4); else Rx = Math.min(Rx, cr.left - 4); }
    const placed = [];
    const off = {
      cecum: V(-0.048, -0.025, 0.02),
      ascending: V(-0.055, 0.015, 0.02),
      transverse: V(0.0, 0.048, 0.02),
      descending: V(0.055, 0.015, 0.02),
      sigmoid: V(0.055, -0.03, 0.02),
      rectum: V(-0.01, -0.038, 0.02),
    };
    const hi = s <= 2 ? ["cecum", "rectum"] : s <= 5 ? ["transverse", "descending"] : s <= 8 ? ["sigmoid", "descending"] : ["transverse"];
    keys.forEach((k, i) => {
      const el = this.lab.children[i];
      const html = this.labelText(k);
      if (el.dataset.h !== html) { el.innerHTML = html; el.dataset.h = html; }
      el.classList.toggle("dent", hi.includes(k));
      pv.copy(this.pts[k]).add(off[k]);
      this.A.root.localToWorld(pv);
      pv.project(camera);
      if (pv.z > 1) { el.style.display = "none"; return; }
      el.style.display = "";
      let x = (pv.x * 0.5 + 0.5) * w, y = (-pv.y * 0.5 + 0.5) * h;
      const bw = el.offsetWidth || 72, bh = el.offsetHeight || 22;
      x = Math.max(Lx + bw / 2, Math.min(Rx - bw / 2, x));
      y = Math.max(Ty + bh / 2, Math.min(By - bh / 2, y));
      for (let tries = 0; tries < 4; tries++) {
        const hit = placed.find((r) => Math.abs(r.x - x) < (r.w + bw) * 0.52 && Math.abs(r.y - y) < (r.h + bh) * 0.65);
        if (!hit) break;
        y += y <= hit.y ? -(bh + 4) : (bh + 4);
        y = Math.max(Ty + bh / 2, Math.min(By - bh / 2, y));
      }
      placed.push({ x, y, w: bw, h: bh });
      el.style.transform = "translate(" + Math.round(x - bw / 2) + "px," + Math.round(y - bh / 2) + "px)";
    });
  }
}
