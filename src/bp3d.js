// 3D Hypertension integration: heart, aorta, carotid/brain and kidneys.
// Labels (5 languages): 心臟, 主動脈, 頸動脈, 大腦, 腎臟.
// Step cues: pulsing ruby heart & pressure waves along the aorta in Ch.1-2,
// warning rings on brain/heart/kidneys in Ch.3, relaxed emerald-blue flow in Ch.4.
import * as THREE from "three";
import { rubyJa } from "./vocab_beg.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const LBL = {
  heart: { en: "Heart", "zh-TW": "心臟", id: "Jantung", ja: "心臓[しんぞう]", fr: "Cœur" },
  aorta: { en: "Aorta", "zh-TW": "主動脈", id: "Aorta", ja: "大動脈[だいどうみゃく]", fr: "Aorte" },
  carotid: { en: "Carotid artery", "zh-TW": "頸動脈", id: "Arteri karotis", ja: "頸動脈[けいどうみゃく]", fr: "Artère carotide" },
  brain: { en: "Brain", "zh-TW": "大腦", id: "Otak", ja: "脳[のう]", fr: "Cerveau" },
  kidney: { en: "Kidneys", "zh-TW": "腎臟", id: "Ginjal", ja: "腎臓[じんぞう]", fr: "Reins" },
};

export class Bp3D {
  constructor() {
    this.active = false; this.step = 0; this.lang = "en";
    this.grp = null; this.lab = null; this.A = null; this.t = 0;
    this.pts = {}; this.heartGlow = null; this.waves = []; this.rings = []; this.flow = [];
  }

  center(key, fallback) {
    try {
      const ms = this.A?.organMeshes?.[key] || [];
      if (ms.length) {
        const box = new THREE.Box3();
        this.A.root.updateMatrixWorld(true);
        for (const m of ms) box.expandByObject(m);
        if (!box.isEmpty()) return this.A.root.worldToLocal(box.getCenter(new THREE.Vector3()));
      }
    } catch {}
    return this.A?.warp ? this.A.warp(fallback) : fallback;
  }

  start(A, lang) {
    this.stop();
    this.A = A; this.lang = lang || "en"; this.active = true; this.t = 0;
    this.grp = new THREE.Group(); this.grp.name = "bp3d";
    A.root.add(this.grp);

    const heart = this.center("ventricles", V(0.02, 1.25, 0.04));
    const aorta = this.center("aorta", V(0.015, 1.22, 0.0));
    const brain = this.center("cerebrum", V(0, 1.62, 0.0));
    const kidney = this.center("kidneys", V(0.05, 1.02, -0.04));
    const carotid = V(0.028, (heart.y + brain.y) / 2 + 0.04, 0.03);
    this.C = { heart, aorta, brain, kidney, carotid };

    this.pts = {
      brain: brain.clone().add(V(0.07, 0.03, 0.06)),
      carotid: carotid.clone().add(V(0.055, 0.0, 0.04)),
      heart: heart.clone().add(V(-0.07, 0.0, 0.05)),
      aorta: aorta.clone().add(V(0.06, -0.02, 0.04)),
      kidney: kidney.clone().add(V(0.07, -0.02, 0.03)),
    };

    const mk = (geo, color, opacity) => {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, depthTest: false }));
      m.renderOrder = 20;
      this.grp.add(m); return m;
    };

    this.heartGlow = mk(new THREE.SphereGeometry(0.045, 20, 16), 0xe11d48, 0.28);
    this.heartGlow.position.copy(heart);

    this.waves = [];
    for (let i = 0; i < 8; i++) {
      const m = mk(new THREE.SphereGeometry(0.008, 10, 8), 0xfb7185, 0.9);
      m.userData = { o: i / 8 };
      this.waves.push(m);
    }

    this.rings = [];
    for (const p of [brain, heart, kidney]) {
      const m = mk(new THREE.TorusGeometry(0.055, 0.004, 8, 32), 0xfbbf24, 0.85);
      m.position.copy(p);
      this.rings.push(m);
    }

    this.flow = [];
    for (let i = 0; i < 10; i++) {
      const m = mk(new THREE.SphereGeometry(0.006, 8, 6), 0x5eead4, 0.9);
      m.userData = { o: i / 10 };
      this.flow.push(m);
    }

    this.lab = document.createElement("div");
    this.lab.id = "bp3d-labels";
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
    const c = this.C ? this.C.heart.clone().lerp(this.C.brain, 0.28) : V(0, 1.32, 0.02);
    if (this.A && this.A.root) this.A.root.localToWorld(c);
    const tgt = c.clone().add(V(mobile ? 0.0 : 0.08, mobile ? -1.12 : 0.02, 0));
    const dist = mobile ? (mini ? 2.4 : 4.1) : (mini ? 1.05 : 1.25);
    return { pos: tgt.clone().add(V(0.0, 0.02, dist)), target: tgt };
  }

  labelText(k) {
    const l = this.lang, v = LBL[k][l] ?? LBL[k].en;
    return l === "ja" ? rubyJa(v) : String(v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  update(dt, camera, lang) {
    if (!this.active || !this.grp) return;
    this.lang = lang || this.lang;
    this.t += dt;
    const s = this.step;
    const pulse = 0.5 + 0.5 * Math.sin(this.t * 4.2);
    const early = s <= 5;
    const warn = s >= 6 && s <= 8;
    const calm = s >= 9;

    this.heartGlow.visible = true;
    this.heartGlow.material.color.setHex(calm ? 0x2dd4bf : warn ? 0xf43f5e : 0xe11d48);
    this.heartGlow.scale.setScalar(1 + (calm ? 0.06 : 0.16) * pulse);
    this.heartGlow.material.opacity = 0.18 + 0.22 * pulse;

    const top = this.C.brain.y - 0.04;
    const bot = this.C.kidney.y;
    this.waves.forEach((m) => {
      const u = (m.userData.o + this.t * 0.22) % 1;
      m.position.set(this.C.aorta.x, bot + u * (top - bot), this.C.aorta.z + 0.03);
      m.visible = early || warn;
      m.material.color.setHex(warn ? 0xfbbf24 : 0xfb7185);
    });

    this.rings.forEach((m, i) => {
      m.visible = warn;
      m.rotation.x = Math.PI / 2;
      m.scale.setScalar(1 + 0.12 * Math.sin(this.t * 3 + i));
      m.material.opacity = 0.45 + 0.4 * pulse;
    });

    this.flow.forEach((m) => {
      const u = (m.userData.o + this.t * 0.12) % 1;
      m.position.set(this.C.aorta.x + 0.01, bot + u * (top - bot), this.C.aorta.z + 0.035);
      m.visible = calm;
    });

    this.drawLabels(camera);
  }

  drawLabels(camera) {
    if (!this.lab) return;
    const keys = Object.keys(LBL);
    while (this.lab.children.length < keys.length) {
      const d = document.createElement("div");
      d.className = "hem3d-lbl bp";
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
