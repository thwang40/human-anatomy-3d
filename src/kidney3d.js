// 3D Kidney integration: urinary system — right & left kidneys, ureter, bladder, abdominal aorta.
// Labels (5 languages): 右腎, 左腎, 輸尿管, 膀胱, 腹主動脈.
// Step cues: clear cyan filtration glow in Ch.1, amber warning rings in Ch.2,
// a tiny golden-white stone traveling down the ureter with an amber pulse in Ch.3,
// calm hydrated sky-blue flow in Ch.4.
import * as THREE from "three";
import { rubyJa } from "./vocab_beg.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const LBL = {
  rkidney: { en: "Right kidney", "zh-TW": "右腎", id: "Ginjal kanan", ja: "右[みぎ]の腎臓[じんぞう]", fr: "Rein droit" },
  lkidney: { en: "Left kidney", "zh-TW": "左腎", id: "Ginjal kiri", ja: "左[ひだり]の腎臓[じんぞう]", fr: "Rein gauche" },
  ureter: { en: "Ureter", "zh-TW": "輸尿管", id: "Ureter", ja: "尿管[にょうかん]", fr: "Uretère" },
  bladder: { en: "Bladder", "zh-TW": "膀胱", id: "Kandung kemih", ja: "膀胱[ぼうこう]", fr: "Vessie" },
  aorta: { en: "Abdominal aorta", "zh-TW": "腹主動脈", id: "Aorta perut", ja: "腹部[ふくぶ]大動脈[だいどうみゃく]", fr: "Aorte abdominale" },
};

export class Kidney3D {
  constructor() {
    this.active = false; this.step = 0; this.lang = "en";
    this.grp = null; this.lab = null; this.A = null; this.t = 0;
    this.pts = {}; this.flow = []; this.rings = []; this.stone = null; this.glow = [];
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
    return fallback.clone();
  }

  start(A, lang) {
    this.stop();
    this.A = A; this.lang = lang || "en"; this.active = true; this.t = 0;
    this.grp = new THREE.Group(); this.grp.name = "kidney3d";
    A.root.add(this.grp);

    const rk = this.sideCenter("kidneys", true, V(-0.06, 1.02, -0.05));
    const lk = this.sideCenter("kidneys", false, V(0.06, 1.02, -0.05));
    const bladder = this.center("bladder", V(0, 0.84, 0.03));
    const ureters = this.center("ureters", rk.clone().lerp(bladder, 0.5));
    const aorta = this.center("aorta", V(0.01, 1.05, -0.02));
    this.C = { rk, lk, bladder, ureters, aorta };

    // Spread labels so long names (abdominal aorta, kandung kemih) do not overlap on mobile.
    this.pts = {
      rkidney: rk.clone().add(V(-0.07, 0.045, 0.05)),
      lkidney: lk.clone().add(V(0.07, 0.045, 0.05)),
      ureter: ureters.clone().add(V(-0.08, -0.01, 0.06)),
      bladder: bladder.clone().add(V(0.0, -0.055, 0.06)),
      aorta: aorta.clone().add(V(0.0, 0.09, 0.06)),
    };

    const mk = (geo, color, opacity) => {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, depthTest: false }));
      m.renderOrder = 20;
      this.grp.add(m); return m;
    };

    this.glow = [rk, lk].map((p) => {
      const m = mk(new THREE.SphereGeometry(0.042, 18, 14), 0x22d3ee, 0.22);
      m.position.copy(p);
      return m;
    });

    this.flow = [];
    for (const side of [rk, lk]) {
      for (let i = 0; i < 8; i++) {
        const m = mk(new THREE.SphereGeometry(0.0055, 8, 6), 0x67e8f9, 0.9);
        m.userData = { o: i / 8, from: side.clone(), to: bladder.clone() };
        this.flow.push(m);
      }
    }

    this.rings = [];
    for (const p of [rk, lk]) {
      for (let i = 0; i < 2; i++) {
        const m = mk(new THREE.TorusGeometry(0.038 + i * 0.012, 0.003, 8, 32), 0xfbbf24, 0.75);
        m.position.copy(p);
        m.userData = { i };
        this.rings.push(m);
      }
    }

    this.stone = mk(new THREE.DodecahedronGeometry(0.009, 0), 0xfef9c3, 0.95);

    this.lab = document.createElement("div");
    this.lab.id = "kidney3d-labels";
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
    const c = this.C ? this.C.rk.clone().lerp(this.C.bladder, 0.48) : V(0, 0.94, 0);
    if (this.A && this.A.root) this.A.root.localToWorld(c);
    const tgt = c.clone().add(V(mobile ? 0.0 : 0.10, mobile ? -0.85 : 0.0, 0));
    const dist = mobile ? (mini ? 1.8 : 3.2) : (mini ? 0.85 : 1.05);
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
    const pulse = 0.5 + 0.5 * Math.sin(this.t * 2.4);
    const ch1 = s <= 2, ch2 = s >= 3 && s <= 5, ch3 = s >= 6 && s <= 8, ch4 = s >= 9;

    this.glow.forEach((m) => {
      m.material.color.setHex(ch4 ? 0x7dd3fc : ch2 ? 0xfbbf24 : ch3 ? 0xf59e0b : 0x22d3ee);
      m.material.opacity = 0.12 + 0.12 * pulse;
      m.scale.setScalar(1 + 0.05 * pulse);
    });

    this.flow.forEach((m) => {
      const u = m.userData;
      const tt = (u.o + this.t * (ch4 ? 0.08 : 0.14)) % 1;
      m.position.copy(u.from).lerp(u.to, tt);
      m.visible = ch1 || ch4;
      m.material.color.setHex(ch4 ? 0xbae6fd : 0x67e8f9);
    });

    this.rings.forEach((m) => {
      m.visible = ch2 || ch3;
      m.rotation.x = Math.PI / 2.2;
      const k = (this.t * 0.45 + m.userData.i / 2) % 1;
      m.scale.setScalar(0.85 + k * 0.55);
      m.material.opacity = 0.75 * (1 - k);
      m.material.color.setHex(ch3 ? 0xf59e0b : 0xfbbf24);
    });

    if (this.stone) {
      this.stone.visible = ch3;
      const tt = (this.t * 0.12) % 1;
      this.stone.position.copy(this.C.rk).lerp(this.C.bladder, tt);
      this.stone.rotation.y += dt * 2;
    }

    this.drawLabels(camera);
  }

  drawLabels(camera) {
    if (!this.lab) return;
    const keys = Object.keys(LBL);
    while (this.lab.children.length < keys.length) {
      const d = document.createElement("div");
      d.className = "hem3d-lbl kidney";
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
