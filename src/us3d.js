// 3D Ultrasound integration with dynamic region switching:
// Ch.1-2 (steps 0-5): Abdomen (Liver, Gallbladder, Kidneys, Spleen) + fan-beam scan wedge.
// Ch.3-4 (steps 6-11): Right Shoulder (Humerus head, Rotator cuff zone, Deltoid, Clavicle/Acromion) + linear scan bar + guided PRP needle!
import * as THREE from "three";
import { rubyJa } from "./vocab_beg.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const L_ABD = {
  liver: { en: "Liver", "zh-TW": "肝臟", id: "Hati", ja: "肝臓[かんぞう]", fr: "Foie" },
  gallbladder: { en: "Gallbladder", "zh-TW": "膽囊", id: "Kantung empedu", ja: "胆[たん]のう", fr: "Vésicule biliaire" },
  kidneys: { en: "Right kidney", "zh-TW": "右腎", id: "Ginjal kanan", ja: "右腎[うじん]", fr: "Rein droit" },
  spleen: { en: "Spleen", "zh-TW": "脾臟", id: "Limpa", ja: "脾臓[ひぞう]", fr: "Rate" },
};

const L_SH = {
  joint: { en: "Right shoulder joint", "zh-TW": "右肩關節", id: "Sendi bahu kanan", ja: "右肩[みぎかた]関節[かんせつ]", fr: "Épaule droite" },
  cuff: { en: "Rotator cuff zone", "zh-TW": "旋轉肌腱區", id: "Area rotator cuff", ja: "回転[かいてん]筋[きん]腱[けん]", fr: "Coiffe des rotateurs" },
  deltoid: { en: "Deltoid region", "zh-TW": "三角肌區", id: "Otot deltoid", ja: "三角筋[さんかくきん]", fr: "Deltoïde" },
  humerus: { en: "Humeral head", "zh-TW": "肱骨頭", id: "Tulang lengan atas", ja: "上腕骨[じょうわんこつ]", fr: "Tête humérale" },
  clavicle: { en: "Clavicle / Acromion", "zh-TW": "鎖骨肩峰", id: "Tulang selangka", ja: "鎖骨[さこつ]・肩峰[けんぽう]", fr: "Clavicule / Acromion" },
};

function findRightShoulder(A) {
  const grp = A?.organs?.upperLimbBones;
  if (grp) {
    let best = null, bestY = -Infinity;
    const box = new THREE.Box3(), ctr = new THREE.Vector3();
    grp.traverse((m) => {
      if (!m.isMesh || !m.geometry) return;
      m.geometry.computeBoundingBox();
      box.copy(m.geometry.boundingBox);
      box.getCenter(ctr);
      if (ctr.x < -0.05 && ctr.y > bestY) { bestY = ctr.y; best = ctr.clone(); }
    });
    if (best) return best;
  }
  return A?.warp ? A.warp(V(-0.185, 1.40, 0.0)) : V(-0.185, 1.40, 0.0);
}

export class Us3D {
  constructor() {
    this.active = false; this.step = 0; this.lang = "en";
    this.grp = null; this.lab = null; this.A = null; this.t = 0;
    this.abdPts = {}; this.shPts = {};
    this.fanWedge = null; this.shRing = null; this.shScan = null; this.needle = null; this.prpGlow = null;
  }

  region(s = this.step) { return s < 6 ? "abdomen" : "shoulder"; }

  start(A, lang) {
    this.stop();
    this.A = A; this.lang = lang || "en"; this.active = true; this.t = 0;
    this.grp = new THREE.Group(); this.grp.name = "us3d";
    A.root.add(this.grp);
    const W = (x, y, z) => (A.warp ? A.warp(V(x, y, z)) : V(x, y, z));

    this.abdPts = {
      liver: W(-0.055, 1.115, 0.055),
      gallbladder: W(-0.062, 1.032, 0.072),
      kidneys: W(-0.062, 1.02, -0.052),
      spleen: W(0.112, 1.078, -0.032),
    };

    const rs = findRightShoulder(A);
    this.shPts = {
      joint: rs.clone().add(V(0.0, -0.005, 0.025)),
      cuff: rs.clone().add(V(-0.015, 0.032, 0.015)),
      deltoid: rs.clone().add(V(-0.048, -0.012, 0.015)),
      humerus: rs.clone().add(V(-0.01, -0.048, 0.012)),
      clavicle: rs.clone().add(V(0.052, 0.036, 0.02)),
    };

    // Ch.1-2: glowing cyan ultrasound fan wedge over right upper abdomen
    const fanGeo = new THREE.CircleGeometry(0.14, 24, -Math.PI * 0.68, Math.PI * 0.36);
    this.fanWedge = new THREE.Mesh(
      fanGeo,
      new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.28, side: THREE.DoubleSide })
    );
    this.fanWedge.position.copy(W(-0.06, 1.15, 0.11));
    this.grp.add(this.fanWedge);

    // Ch.3-4: Right shoulder linear scan bar + rotator-cuff ring + guided PRP needle
    this.shScan = new THREE.Mesh(
      new THREE.BoxGeometry(0.075, 0.008, 0.018),
      new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.65 })
    );
    this.shScan.position.copy(rs).add(V(-0.01, 0.052, 0.032));
    this.grp.add(this.shScan);

    this.shRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.028, 0.0032, 12, 32),
      new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.88 })
    );
    this.shRing.position.copy(rs).add(V(-0.01, 0.022, 0.02));
    this.grp.add(this.shRing);

    // Step 10 (s===9): Bright white guided PRP needle entering right rotator cuff
    this.needle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0018, 0.0012, 0.085, 10),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    this.needle.rotation.z = -Math.PI * 0.32;
    this.needle.position.copy(rs).add(V(-0.052, 0.042, 0.026));
    this.grp.add(this.needle);

    this.prpGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.016, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.55 })
    );
    this.prpGlow.position.copy(rs).add(V(-0.014, 0.022, 0.02));
    this.grp.add(this.prpGlow);

    this.lab = document.createElement("div");
    this.lab.id = "us3d-labels";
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
    if (this.region() === "shoulder") {
      const c = this.shPts.joint ? this.shPts.joint.clone() : V(-0.18, 1.40, 0.02);
      if (this.A && this.A.root) this.A.root.localToWorld(c);
      const tgt = c.clone().add(V(mobile ? 0.0 : (mini ? 0.0 : 0.05), mobile ? (mini ? -0.02 : -0.09) : 0.0, 0));
      const dist = mobile ? (mini ? 0.42 : 0.52) : (mini ? 0.36 : 0.44);
      return { pos: tgt.clone().add(V(-0.08, 0.04, dist)), target: tgt };
    }
    const c = this.abdPts.liver ? this.abdPts.liver.clone().lerp(this.abdPts.kidneys, 0.3) : V(-0.03, 1.07, 0.02);
    if (this.A && this.A.root) this.A.root.localToWorld(c);
    const tgt = c.clone().add(V(mobile ? 0.0 : (mini ? 0.0 : 0.07), mobile ? (mini ? -0.02 : -0.12) : 0.0, 0));
    const dist = mobile ? (mini ? 0.58 : 0.70) : (mini ? 0.50 : 0.58);
    return { pos: tgt.clone().add(V(-0.04, 0.03, dist)), target: tgt };
  }

  labelText(dict, k) {
    const l = this.lang, v = dict[k][l] ?? dict[k].en;
    return l === "ja" ? rubyJa(v) : String(v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  update(dt, camera, lang) {
    if (!this.active || !this.grp) return;
    this.lang = lang || this.lang;
    this.t += dt;
    const s = this.step;
    const isSh = this.region(s) === "shoulder";

    this.fanWedge.visible = !isSh;
    if (!isSh) {
      this.fanWedge.rotation.z = 0.22 * Math.sin(this.t * 2.0);
      this.fanWedge.material.opacity = 0.22 + 0.14 * Math.abs(Math.cos(this.t * 2.0));
    }

    this.shScan.visible = isSh;
    this.shRing.visible = isSh;
    this.needle.visible = s === 9;
    this.prpGlow.visible = s === 9 || s === 10;

    if (isSh) {
      this.shRing.quaternion.copy(camera.quaternion);
      this.shRing.material.color.setHex(s === 7 ? 0xf87171 : s === 10 ? 0x34d399 : 0x2dd4bf);
      this.shRing.scale.setScalar(1 + 0.12 * Math.sin(this.t * 3.4));
      this.shScan.rotation.z = 0.18 * Math.sin(this.t * 2.2);
      if (this.prpGlow.visible) {
        this.prpGlow.material.color.setHex(s === 10 ? 0x34d399 : 0xfde047);
        this.prpGlow.scale.setScalar(0.85 + 0.35 * Math.abs(Math.sin(this.t * 2.6)));
      }
    }

    this.drawLabels(camera, isSh);
  }

  drawLabels(camera, isSh) {
    if (!this.lab) return;
    const dict = isSh ? L_SH : L_ABD;
    const pts = isSh ? this.shPts : this.abdPts;
    const keys = Object.keys(dict);
    while (this.lab.children.length < keys.length) {
      const d = document.createElement("div");
      d.className = "hem3d-lbl us";
      this.lab.appendChild(d);
    }
    for (let i = keys.length; i < this.lab.children.length; i++) this.lab.children[i].style.display = "none";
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
        const x = (tmp.x * 0.5 + 0.5) * W;
        const y = (-tmp.y * 0.5 + 0.5) * H;
        el.style.left = x.toFixed(1) + "px";
        el.style.top = y.toFixed(1) + "px";
      }
    });
  }
}
