// 3D Thorax focus, cool X-ray scan-plane & step-reactive organ highlights + 5-language 6-part labels.
import * as THREE from "three";
import { rubyJa } from "./vocab_beg.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const L3 = {
  trachea: { en: "Trachea", "zh-TW": "氣管", id: "Saluran napas", ja: "気管[きかん]", fr: "Trachée" },
  lungs: { en: "Lungs", "zh-TW": "肺部", id: "Paru-paru", ja: "肺[はい]", fr: "Poumons" },
  heart: { en: "Heart", "zh-TW": "心臟", id: "Jantung", ja: "心臓[しんぞう]", fr: "Cœur" },
  diaphragm: { en: "Diaphragm", "zh-TW": "橫膈膜", id: "Diafragma", ja: "横隔膜[おうかくまく]", fr: "Diaphragme" },
  ribcage: { en: "Ribcage", "zh-TW": "肋骨胸廓", id: "Tulang rusuk", ja: "ろっ骨[こつ]", fr: "Cage thoracique" },
  spine: { en: "Spine", "zh-TW": "脊椎", id: "Tulang belakang", ja: "背骨[せぼね]", fr: "Colonne" },
};

export class Xray3D {
  constructor() {
    this.active = false; this.step = 0; this.lang = "en";
    this.grp = null; this.lab = null; this.A = null; this.t = 0;
    this.pts = {}; this.scanPlane = null; this.lungRing = null; this.heartRing = null; this.boneRing = null;
  }

  start(A, lang) {
    this.stop();
    this.A = A; this.lang = lang || "en"; this.active = true; this.t = 0;
    this.grp = new THREE.Group(); this.grp.name = "xray3d";
    A.root.add(this.grp);
    const W = (x, y, z) => (A.warp ? A.warp(V(x, y, z)) : V(x, y, z));

    this.pts = {
      trachea: W(0.0, 1.44, 0.032),
      lungs: W(-0.088, 1.29, 0.032),
      heart: W(0.032, 1.22, 0.056),
      diaphragm: W(-0.068, 1.11, 0.042),
      ribcage: W(0.118, 1.29, 0.042),
      spine: W(0.0, 1.24, -0.072),
    };

    this.scanPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.36, 0.018),
      new THREE.MeshBasicMaterial({ color: 0x5cc8ff, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
    );
    this.scanPlane.position.copy(W(0, 1.26, 0.11));
    this.grp.add(this.scanPlane);

    this.lungRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.052, 0.004, 12, 32),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 })
    );
    this.lungRing.position.copy(W(-0.075, 1.22, 0.055));
    this.grp.add(this.lungRing);

    this.heartRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.042, 0.004, 12, 32),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.85 })
    );
    this.heartRing.position.copy(W(0.025, 1.225, 0.062));
    this.grp.add(this.heartRing);

    this.boneRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.135, 0.0038, 12, 48),
      new THREE.MeshBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.72 })
    );
    this.boneRing.rotation.x = Math.PI / 2;
    this.boneRing.position.copy(W(0, 1.26, 0.01));
    this.grp.add(this.boneRing);

    this.lab = document.createElement("div");
    this.lab.id = "xr3d-labels";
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
    const c = this.pts.heart ? this.pts.heart.clone().lerp(this.pts.trachea, 0.25) : V(0.0, 1.27, 0.03);
    if (this.A && this.A.root) this.A.root.localToWorld(c);
    const tgt = c.clone().add(V(mobile ? 0.0 : (mini ? 0.0 : 0.07), mobile ? (mini ? -0.02 : -0.14) : 0.0, 0));
    const dist = mobile ? (mini ? 0.72 : 0.86) : (mini ? 0.64 : 0.74);
    return { pos: tgt.clone().add(V(0.03, 0.03, dist)), target: tgt };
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
    const ch = s < 3 ? 0 : s < 6 ? 1 : s < 9 ? 2 : 3;

    this.scanPlane.visible = ch === 0;
    if (this.scanPlane.visible) {
      const W = (x, y, z) => (this.A.warp ? this.A.warp(V(x, y, z)) : V(x, y, z));
      const y = 1.12 + 0.32 * (0.5 + 0.5 * Math.sin(this.t * 1.8));
      this.scanPlane.position.copy(W(0, y, 0.11));
      this.scanPlane.material.opacity = 0.35 + 0.3 * Math.abs(Math.cos(this.t * 1.8));
    }

    this.lungRing.visible = s === 3 || ch === 2;
    if (this.lungRing.visible) {
      this.lungRing.material.color.setHex(ch === 2 ? 0xf87171 : 0x38bdf8);
      this.lungRing.quaternion.copy(camera.quaternion);
      this.lungRing.scale.setScalar(1 + 0.09 * Math.sin(this.t * 3.4));
    }

    this.heartRing.visible = s === 4;
    if (this.heartRing.visible) {
      this.heartRing.quaternion.copy(camera.quaternion);
      this.heartRing.scale.setScalar(1 + 0.09 * Math.sin(this.t * 4.2));
    }

    this.boneRing.visible = s === 5 || ch === 3;
    if (this.boneRing.visible) {
      this.boneRing.scale.setScalar(1 + 0.04 * Math.sin(this.t * 2.4));
    }

    this.drawLabels(camera);
  }

  drawLabels(camera) {
    if (!this.lab) return;
    const keys = ["trachea", "lungs", "heart", "diaphragm", "ribcage", "spine"];
    while (this.lab.children.length < keys.length) {
      const d = document.createElement("div");
      d.className = "hem3d-lbl xr";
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
        const x = (tmp.x * 0.5 + 0.5) * W;
        const y = (-tmp.y * 0.5 + 0.5) * H;
        el.style.left = x.toFixed(1) + "px";
        el.style.top = y.toFixed(1) + "px";
      }
    });
  }
}
