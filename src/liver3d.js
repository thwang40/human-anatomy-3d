// 3D Fatty Liver integration: upper abdomen — liver, gallbladder, stomach, pancreas, right kidney.
// Labels (5 languages): 肝臟, 膽囊, 胃, 胰臟, 右腎.
// Step cues: warm amber metabolic flow into the liver in Ch.1, golden oil-droplet shimmer in Ch.2,
// amber-orange fibrotic pulse rings in Ch.3, emerald-teal clearing glow in Ch.4.
import * as THREE from "three";
import { rubyJa } from "./vocab_beg.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const LBL = {
  liver: { en: "Liver", "zh-TW": "肝臟", id: "Hati", ja: "肝臓[かんぞう]", fr: "Foie" },
  gallbladder: { en: "Gallbladder", "zh-TW": "膽囊", id: "Kantung empedu", ja: "胆のう", fr: "Vésicule biliaire" },
  stomach: { en: "Stomach", "zh-TW": "胃", id: "Lambung", ja: "胃[い]", fr: "Estomac" },
  pancreas: { en: "Pancreas", "zh-TW": "胰臟", id: "Pankreas", ja: "膵臓[すいぞう]", fr: "Pancréas" },
  kidney: { en: "Right kidney", "zh-TW": "右腎", id: "Ginjal kanan", ja: "右[みぎ]の腎臓[じんぞう]", fr: "Rein droit" },
};

export class Liver3D {
  constructor() {
    this.active = false; this.step = 0; this.lang = "en";
    this.grp = null; this.lab = null; this.A = null; this.t = 0;
    this.pts = {}; this.flow = []; this.drops = []; this.rings = []; this.glow = null;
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

  // Right kidney: the kidney meshes on the body's right side (negative x).
  rightKidney(fallback) {
    try {
      const ms = this.A?.organMeshes?.kidneys || [];
      this.A.root.updateMatrixWorld(true);
      const pts = [];
      const b = new THREE.Box3();
      for (const m of ms) {
        if (!m.isMesh) continue;
        b.setFromObject(m);
        pts.push(this.A.root.worldToLocal(b.getCenter(new THREE.Vector3())));
      }
      const right = pts.filter((p) => p.x < 0);
      if (right.length) {
        const c = new THREE.Vector3();
        for (const p of right) c.add(p);
        return c.divideScalar(right.length);
      }
    } catch {}
    return fallback.clone();
  }

  start(A, lang) {
    this.stop();
    this.A = A; this.lang = lang || "en"; this.active = true; this.t = 0;
    this.grp = new THREE.Group(); this.grp.name = "liver3d";
    A.root.add(this.grp);

    const liver = this.center("liver", V(-0.06, 1.12, 0.03));
    const gallbladder = this.center("gallbladder", V(-0.04, 1.07, 0.07));
    const stomach = this.center("stomach", V(0.06, 1.1, 0.04));
    const pancreas = this.center("pancreas", V(0.01, 1.06, -0.01));
    const kidney = this.rightKidney(V(-0.05, 1.02, -0.05));
    this.C = { liver, gallbladder, stomach, pancreas, kidney };

    this.pts = {
      liver: liver.clone().add(V(-0.08, 0.07, 0.07)),
      gallbladder: gallbladder.clone().add(V(-0.02, -0.01, 0.06)),
      stomach: stomach.clone().add(V(0.02, 0.055, 0.07)),
      pancreas: pancreas.clone().add(V(0.05, -0.06, 0.06)),
      kidney: kidney.clone().add(V(-0.12, -0.09, 0.05)),
    };

    const mk = (geo, color, opacity) => {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, depthTest: false }));
      m.renderOrder = 20;
      this.grp.add(m); return m;
    };

    this.glow = mk(new THREE.SphereGeometry(0.075, 22, 16), 0xf59e0b, 0.2);
    this.glow.position.copy(liver);

    this.flow = [];
    for (let i = 0; i < 12; i++) {
      const m = mk(new THREE.SphereGeometry(0.006, 8, 6), 0xfbbf24, 0.9);
      m.userData = { o: i / 12, a: i * 0.9 };
      this.flow.push(m);
    }

    this.drops = [];
    for (let i = 0; i < 14; i++) {
      const m = mk(new THREE.SphereGeometry(0.007 + (i % 3) * 0.002, 10, 8), 0xfde047, 0.85);
      const a = i * 2.4;
      m.position.copy(liver).add(V(Math.cos(a) * 0.045, Math.sin(a * 1.3) * 0.025, 0.045 + (i % 2) * 0.01));
      this.drops.push(m);
    }

    this.rings = [];
    for (let i = 0; i < 3; i++) {
      const m = mk(new THREE.TorusGeometry(0.06 + i * 0.018, 0.0035, 8, 36), 0xf97316, 0.8);
      m.position.copy(liver);
      this.rings.push(m);
    }

    this.lab = document.createElement("div");
    this.lab.id = "liver3d-labels";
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
    const c = this.C ? this.C.liver.clone().lerp(this.C.stomach, 0.35) : V(0, 1.08, 0.02);
    if (this.A && this.A.root) this.A.root.localToWorld(c);
    const tgt = c.clone().add(V(mobile ? 0.0 : 0.06, mobile ? -0.9 : 0.0, 0));
    const dist = mobile ? (mini ? 1.6 : 3.0) : (mini ? 0.7 : 0.85);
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

    this.glow.material.color.setHex(ch4 ? 0x2dd4bf : ch3 ? 0xf97316 : 0xf59e0b);
    this.glow.material.opacity = (ch4 ? 0.22 : 0.14) + 0.12 * pulse;
    this.glow.scale.setScalar(1 + 0.06 * pulse);

    this.flow.forEach((m) => {
      const u = m.userData;
      const tt = (u.o + this.t * 0.12) % 1;
      const r = 0.16 * (1 - tt) + 0.02;
      m.position.set(this.C.liver.x + Math.cos(u.a) * r, this.C.liver.y - 0.12 * (1 - tt) + Math.sin(u.a) * r * 0.4, this.C.liver.z + 0.06);
      m.visible = ch1 || ch4;
      m.material.color.setHex(ch4 ? 0x5eead4 : 0xfbbf24);
    });

    this.drops.forEach((m, i) => {
      m.visible = ch2;
      m.material.opacity = 0.45 + 0.45 * Math.abs(Math.sin(this.t * 2 + i));
    });

    this.rings.forEach((m, i) => {
      m.visible = ch3;
      m.rotation.x = Math.PI / 2.4;
      const k = (this.t * 0.5 + i / 3) % 1;
      m.scale.setScalar(0.8 + k * 0.6);
      m.material.opacity = 0.8 * (1 - k);
    });

    this.drawLabels(camera);
  }

  drawLabels(camera) {
    if (!this.lab) return;
    const keys = Object.keys(LBL);
    while (this.lab.children.length < keys.length) {
      const d = document.createElement("div");
      d.className = "hem3d-lbl liver";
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
