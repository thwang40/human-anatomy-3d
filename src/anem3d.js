// 3D Anemia integration: torso hematopoietic & circulatory zone.
// Visible: ribcage (sternum) & pelvis bone-marrow highlights, heart, spleen, kidneys, stomach / GI tract.
// Labels (5 languages): 骨髓造血區, 心臟與血流, 脾臟, 腎臟, 腸胃道.
// Step cues: circulating red / pale RBC particles in Ch.1-2, pulsing marrow / kidney / GI check highlights in Ch.3-4,
// vibrant oxygen-rich red flow in Ch.4 recovery.
import * as THREE from "three";
import { rubyJa } from "./vocab_beg.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const LBL = {
  marrow: { en: "Bone marrow (blood factory)", "zh-TW": "骨髓造血區", id: "Sumsum tulang", ja: "骨髄[こつずい]（血液[けつえき]の工場[こうじょう]）", fr: "Moelle osseuse" },
  heart: { en: "Heart & blood flow", "zh-TW": "心臟與血流", id: "Jantung & aliran darah", ja: "心臓[しんぞう]と血流[けつりゅう]", fr: "Cœur & circulation" },
  spleen: { en: "Spleen", "zh-TW": "脾臟", id: "Limpa", ja: "脾臓[ひぞう]", fr: "Rate" },
  kidney: { en: "Kidneys", "zh-TW": "腎臟", id: "Ginjal", ja: "腎臓[じんぞう]", fr: "Reins" },
  gi: { en: "Digestive tract", "zh-TW": "腸胃道", id: "Saluran cerna", ja: "胃腸[いちょう]", fr: "Tube digestif" },
};

export class Anem3D {
  constructor() {
    this.active = false; this.step = 0; this.lang = "en";
    this.grp = null; this.lab = null; this.A = null; this.t = 0;
    this.pts = {}; this.rbcs = []; this.marrow = []; this.kidGlow = null; this.giGlow = null; this.spleenGlow = null;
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

  start(A, lang) {
    this.stop();
    this.A = A; this.lang = lang || "en"; this.active = true; this.t = 0;
    this.grp = new THREE.Group(); this.grp.name = "anem3d";
    A.root.add(this.grp);

    const sternum = V(0, 1.28, 0.1);
    const heart = this.center("ventricles", V(0.01, 1.2, 0.04));
    const spleen = this.center("spleen", V(0.108, 1.07, -0.045));
    const lk = this.sideCenter("kidneys", false, V(0.06, 1.02, -0.05));
    const rk = this.sideCenter("kidneys", true, V(-0.06, 1.02, -0.05));
    const stomach = this.center("stomach", V(0.05, 1.08, 0.05));
    const pelvis = this.center("pelvis", V(0, 0.9, 0));
    this.C = { sternum, heart, spleen, lk, rk, stomach, pelvis };

    // Label anchors chosen so all five stay inside a narrow mobile viewport.
    this.pts = {
      marrow: sternum.clone().add(V(-0.085, 0.02, 0.02)),
      heart: heart.clone().add(V(0.0, 0.045, 0.06)),
      spleen: spleen.clone().add(V(0.035, 0.0, 0.02)),
      kidney: rk.clone().add(V(-0.04, -0.03, 0.0)),
      gi: stomach.clone().add(V(0.02, -0.06, 0.07)),
    };

    // Bone-marrow highlights: sternum + both iliac wings of the pelvis
    const mkGlow = (p, r, color, sx = 1, sy = 1, sz = 1) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 18), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.35, depthWrite: false, depthTest: false }));
      m.position.copy(p); m.scale.set(sx, sy, sz); m.renderOrder = 20;
      this.grp.add(m); return m;
    };
    this.marrow = [
      mkGlow(sternum, 0.022, 0xfb7185, 0.6, 2.2, 0.6),
      mkGlow(pelvis.clone().add(V(-0.08, 0.02, 0.0)), 0.03, 0xfb7185, 1.1, 0.8, 0.9),
      mkGlow(pelvis.clone().add(V(0.08, 0.02, 0.0)), 0.03, 0xfb7185, 1.1, 0.8, 0.9),
    ];

    // Circulating RBC particles around the heart / great vessels
    this.rbcs = [];
    for (let i = 0; i < 26; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.006, 10, 8), new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.95, depthTest: false }));
      m.scale.set(1, 0.55, 1); m.renderOrder = 21;
      const up = i % 2 === 0;
      m.userData = { o: i / 26, up, x: ((i * 7) % 5 - 2) * 0.012 };
      this.grp.add(m); this.rbcs.push(m);
    }

    this.kidGlow = mkGlow(lk.clone().lerp(rk, 0.5), 0.05, 0xfb923c, 1.7, 0.9, 0.9);
    this.giGlow = mkGlow(stomach, 0.055, 0xfbbf24, 1.2, 0.9, 1.0);
    this.spleenGlow = mkGlow(spleen, 0.04, 0xf472b6, 0.9, 1.3, 0.9);

    this.lab = document.createElement("div");
    this.lab.id = "anem3d-labels";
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
    const c = this.C ? this.C.heart.clone().lerp(this.C.pelvis, 0.42) : V(0, 1.06, 0.02);
    if (this.A && this.A.root) this.A.root.localToWorld(c);
    const tgt = c.clone().add(V(mobile ? 0.0 : (mini ? 0.0 : 0.08), mobile ? (mini ? -0.2 : -0.36) : 0.05, 0));
    const dist = mobile ? (mini ? 1.25 : 1.6) : (mini ? 0.72 : 0.88);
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
    const ch12 = s < 6, ch4 = s >= 9;
    const pale = s === 2 || s === 4 || s === 6;
    const pulse = Math.abs(Math.sin(this.t * 2.2));

    this.marrow.forEach((m) => {
      const hot = s === 1 || s === 8 || ch4;
      m.material.color.setHex(ch4 ? 0xfb7185 : 0xfda4af);
      m.material.opacity = (hot ? 0.35 : 0.18) + (hot ? 0.3 : 0.1) * pulse;
      m.scale.y = (m === this.marrow[0] ? 2.2 : 0.8) * (1 + 0.06 * pulse);
    });

    const { heart } = this.C;
    this.rbcs.forEach((m) => {
      const u = m.userData;
      const tt = (u.o + this.t * (ch4 ? 0.16 : 0.1)) % 1;
      // flow down from chest toward pelvis and back up, slight sway
      const y = heart.y + 0.16 - tt * 0.62;
      m.position.set(heart.x + u.x + Math.sin(tt * 6.28 + u.o * 10) * 0.02, y, heart.z + 0.07 + (u.up ? 0.0 : -0.02));
      m.material.color.setHex(ch4 ? 0xdc2626 : pale ? 0xfca5a5 : 0xef4444);
      m.visible = true;
    });

    // kidney: EPO story (step 9, idx 8) and kidney check
    this.kidGlow.visible = s === 8;
    if (this.kidGlow.visible) this.kidGlow.material.opacity = 0.2 + 0.25 * pulse;
    // GI check highlight: iron-deficiency bleeding (idx 6) and finding the cause (idx 9)
    this.giGlow.visible = s === 6 || s === 9;
    if (this.giGlow.visible) this.giGlow.material.opacity = 0.18 + 0.25 * pulse;
    this.spleenGlow.visible = s === 1 || s === 7;
    if (this.spleenGlow.visible) { this.spleenGlow.material.color.setHex(s === 7 ? 0xf9a8d4 : 0xf472b6); this.spleenGlow.material.opacity = 0.2 + 0.22 * pulse; }
    void ch12;

    this.drawLabels(camera);
  }

  drawLabels(camera) {
    if (!this.lab) return;
    const keys = Object.keys(LBL);
    while (this.lab.children.length < keys.length) {
      const d = document.createElement("div");
      d.className = "hem3d-lbl anem";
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
