// 3D metabolic/glucose-regulation markers & 5-language labels for the Diabetes & Prediabetes topic.
// Focuses on pancreas, liver, stomach, duodenum (C-loop around pancreas head), and kidneys.
import * as THREE from "three";
import { rubyJa } from "./vocab_beg.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const L3 = {
  pancreas: { en: "Pancreas", "zh-TW": "胰臟", id: "Pankreas", ja: "膵臓[すいぞう]", fr: "Pancréas" },
  liver: { en: "Liver", "zh-TW": "肝臟", id: "Hati", ja: "肝臓[かんぞう]", fr: "Foie" },
  stomach: { en: "Stomach", "zh-TW": "胃", id: "Lambung", ja: "胃[い]", fr: "Estomac" },
  duodenum: { en: "Duodenum", "zh-TW": "十二指腸", id: "Usus dua belas jari", ja: "十二指腸[じゅうにしちょう]", fr: "Duodénum" },
  kidneys: { en: "Kidneys", "zh-TW": "腎臟", id: "Ginjal", ja: "腎臓[じんぞう]", fr: "Reins" },
};

const STEP_FOCUS = [
  ["stomach", "duodenum"],         // s01
  ["pancreas"],                    // s02
  ["liver", "pancreas"],           // s03
  ["liver", "pancreas"],           // s04
  ["pancreas", "liver"],           // s05
  ["pancreas", "liver"],           // s06
  ["stomach", "duodenum"],         // s07
  ["pancreas", "liver"],           // s08
  ["liver", "pancreas"],           // s09
  ["pancreas"],                    // s10
  ["kidneys", "liver"],            // s11
  ["pancreas", "kidneys"],         // s12
];

export class Dm3D {
  constructor() {
    this.active = false; this.step = 0; this.lang = "en";
    this.grp = null; this.lab = null; this.A = null; this.t = 0;
    this.beacons = {}; this.pts = {}; this.dots = [];
  }

  start(A, lang) {
    this.stop();
    this.A = A; this.lang = lang || "en"; this.active = true; this.t = 0;
    this.grp = new THREE.Group(); this.grp.name = "dm3d";
    A.root.add(this.grp);
    const W = (x, y, z) => A.warp ? A.warp(V(x, y, z)) : V(x, y, z);
    this.pts = {
      pancreas: W(0.032, 1.036, -0.015),
      liver: W(-0.055, 1.092, 0.035),
      stomach: W(0.072, 1.032, 0.042),
      duodenum: W(-0.022, 1.012, 0.024),
      kidneys: W(0.058, 1.022, -0.052),
    };
    const mkRing = (col, r) => {
      const m = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.0028, 12, 36),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.85, depthTest: false })
      );
      m.renderOrder = 20;
      this.grp.add(m);
      return m;
    };
    this.beacons = {
      pancreas: mkRing("#ffd166", 0.026),
      liver: mkRing("#7dffa0", 0.038),
      stomach: mkRing("#8fd3ff", 0.032),
      duodenum: mkRing("#ff9a8a", 0.022),
      kidneys: mkRing("#ff7a8a", 0.026),
    };
    for (const [k, m] of Object.entries(this.beacons)) m.position.copy(this.pts[k]);

    this.dots = [];
    const geo = new THREE.SphereGeometry(0.0042, 10, 10);
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: i % 3 === 0 ? "#7dffa0" : "#ffd166", transparent: true, opacity: 0.85 }));
      m.renderOrder = 21;
      this.grp.add(m);
      this.dots.push(m);
    }

    this.lab = document.createElement("div");
    this.lab.id = "dm3d-labels";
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
    this.beacons = {}; this.dots = [];
  }

  framing(mini) {
    const mobile = window.innerWidth < 860;
    const c = this.pts.pancreas ? this.pts.pancreas.clone() : V(0.01, 1.04, 0.0);
    if (this.A && this.A.root) this.A.root.localToWorld(c);
    const tgt = c.clone().add(V(mobile ? 0.0 : (mini ? 0.0 : 0.07), mobile ? (mini ? -0.02 : -0.14) : 0.01, 0));
    const dist = mobile ? (mini ? 0.56 : 0.68) : (mini ? 0.52 : 0.60);
    return { pos: tgt.clone().add(V(0.08, 0.05, dist)), target: tgt };
  }

  labelText(k) {
    const l = this.lang, v = L3[k][l] ?? L3[k].en;
    return l === "ja" ? rubyJa(v) : String(v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  update(dt, camera, lang) {
    if (!this.active || !this.grp) return;
    this.lang = lang || this.lang;
    this.t += dt;
    const focus = STEP_FOCUS[this.step] || ["pancreas"];
    const pulse = 1 + 0.16 * Math.sin(this.t * 3.4);
    for (const [k, m] of Object.entries(this.beacons)) {
      const on = focus.includes(k);
      m.visible = on;
      if (on) {
        m.quaternion.copy(camera.quaternion);
        m.scale.setScalar(pulse);
        m.material.opacity = 0.55 + 0.35 * Math.sin(this.t * 3.4);
      }
    }
    const p0 = this.pts.duodenum, p1 = this.pts.pancreas, p2 = this.pts.liver;
    this.dots.forEach((m, i) => {
      const u = ((this.t * 0.28 + i / this.dots.length) % 1);
      const a = u < 0.5 ? p0 : p1, b = u < 0.5 ? p1 : p2, f = u < 0.5 ? u * 2 : (u - 0.5) * 2;
      m.position.lerpVectors(a, b, f);
      m.position.y += Math.sin(f * Math.PI) * 0.016;
      m.position.z += 0.022 + Math.sin(this.t * 2 + i) * 0.005;
    });
    this.drawLabels(camera, focus);
  }

  drawLabels(camera, focus) {
    if (!this.lab) return;
    const keys = ["liver", "stomach", "pancreas", "duodenum", "kidneys"];
    while (this.lab.children.length < keys.length) {
      const d = document.createElement("div");
      d.className = "hem3d-lbl dm";
      this.lab.appendChild(d);
    }
    while (this.lab.children.length > keys.length) this.lab.lastChild.remove();
    const w = window.innerWidth, h = window.innerHeight, pv = V(0, 0, 0);
    let Lx = 6, Rx = w - 6, Ty = 58, By = h - 6;
    const dr = document.getElementById("dm")?.getBoundingClientRect();
    if (dr && dr.width) { if (w < 860) By = Math.min(By, dr.top - 4); else Rx = Math.min(Rx, dr.left - 4); }
    const placed = [];
    const off = {
      liver: V(-0.045, 0.048, 0.03),
      stomach: V(0.055, 0.038, 0.03),
      pancreas: V(0.01, -0.028, 0.04),
      duodenum: V(-0.045, -0.032, 0.03),
      kidneys: V(0.068, -0.028, -0.01),
    };
    keys.forEach((k, i) => {
      const el = this.lab.children[i];
      const html = this.labelText(k);
      if (el.dataset.h !== html) { el.innerHTML = html; el.dataset.h = html; }
      el.classList.toggle("dent", focus.includes(k));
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
