// 3D Lymphoma integration: torso & neck / armpit / groin lymphatic checkpoints.
// Visible: lymph nodes & vessels, thymus, spleen, ribcage, pelvis, diaphragm.
// Labels (5 languages): 頸部淋巴結, 腋下淋巴結, 胸腔縱膈區, 脾臟, 鼠蹊部淋巴結.
// Step cues: glowing emerald nodes & patrol particles in Ch.1, pulsing amber/red swollen cervical node in Ch.2,
// translucent diaphragm plane for above/below staging in Ch.3, cyan-emerald clearing aura in Ch.4.
import * as THREE from "three";
import { rubyJa } from "./vocab_beg.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const LBL = {
  neck: { en: "Neck lymph nodes", "zh-TW": "頸部淋巴結", id: "Kelenjar getah bening leher", ja: "首[くび]のリンパ節[せつ]", fr: "Ganglions du cou" },
  armpit: { en: "Armpit lymph nodes", "zh-TW": "腋下淋巴結", id: "Kelenjar getah bening ketiak", ja: "わきの下[した]のリンパ節[せつ]", fr: "Ganglions de l'aisselle" },
  chest: { en: "Chest (mediastinum)", "zh-TW": "胸腔縱膈區", id: "Area tengah dada", ja: "胸[むね]のまん中[なか]", fr: "Médiastin" },
  spleen: { en: "Spleen", "zh-TW": "脾臟", id: "Limpa", ja: "脾臓[ひぞう]", fr: "Rate" },
  groin: { en: "Groin lymph nodes", "zh-TW": "鼠蹊部淋巴結", id: "Kelenjar getah bening selangkangan", ja: "足[あし]の付[つ]け根[ね]のリンパ節[せつ]", fr: "Ganglions de l'aine" },
};

export class Lymp3D {
  constructor() {
    this.active = false; this.step = 0; this.lang = "en";
    this.grp = null; this.lab = null; this.A = null; this.t = 0;
    this.pts = {}; this.nodes = []; this.patrol = []; this.swollen = null; this.plane = null; this.aura = null;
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

  // Centers of lymph-node meshes within a region test (root-local coordinates).
  nodeCenters() {
    const out = [];
    try {
      const ms = this.A?.organMeshes?.lymphNodes || [];
      this.A.root.updateMatrixWorld(true);
      const b = new THREE.Box3(), c = new THREE.Vector3();
      for (const m of ms) {
        if (!m.isMesh) continue;
        b.setFromObject(m); b.getCenter(c);
        out.push(this.A.root.worldToLocal(c.clone()));
      }
    } catch {}
    return out;
  }

  pick(list, test, fallback) {
    const sel = list.filter(test);
    if (!sel.length) return fallback.clone();
    const c = new THREE.Vector3();
    for (const p of sel) c.add(p);
    return c.divideScalar(sel.length);
  }

  start(A, lang) {
    this.stop();
    this.A = A; this.lang = lang || "en"; this.active = true; this.t = 0;
    this.grp = new THREE.Group(); this.grp.name = "lymp3d";
    A.root.add(this.grp);

    const nodes = this.nodeCenters();
    // Right side of the body is negative x.
    const neck = this.pick(nodes, (p) => p.y > 1.36 && p.y < 1.56 && Math.abs(p.x) < 0.07, V(0.03, 1.45, 0.04));
    const armpit = this.pick(nodes, (p) => p.x < -0.1 && p.y > 1.2 && p.y < 1.38, V(-0.15, 1.3, 0.0));
    const groin = this.pick(nodes, (p) => p.y > 0.7 && p.y < 0.9 && p.x < -0.01, V(-0.06, 0.82, 0.05));
    const thymus = this.center("thymus", V(0, 1.335, 0.075));
    const spleen = this.center("spleen", V(0.108, 1.07, -0.045));
    const diaphragm = this.center("diaphragm", V(0, 1.1, 0.0));
    this.C = { neck, armpit, groin, thymus, spleen, diaphragm };
    this.nodeList = nodes;

    this.pts = {
      neck: neck.clone().add(V(0.0, 0.035, 0.03)),
      armpit: armpit.clone().add(V(-0.03, 0.0, 0.03)),
      chest: thymus.clone().add(V(0.045, -0.01, 0.03)),
      spleen: spleen.clone().add(V(0.035, -0.01, 0.03)),
      groin: groin.clone().add(V(-0.03, -0.02, 0.03)),
    };

    const mk = (geo, color, opacity) => {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, depthTest: false }));
      m.renderOrder = 20;
      this.grp.add(m); return m;
    };

    // emerald glow on checkpoint nodes
    this.nodes = [];
    const spots = nodes.length ? nodes : [neck, armpit, groin];
    for (const p of spots) {
      const m = mk(new THREE.SphereGeometry(0.011, 12, 10), 0x34d399, 0.45);
      m.position.copy(p);
      this.nodes.push(m);
    }

    // patrol particles travelling along the torso midline
    this.patrol = [];
    for (let i = 0; i < 18; i++) {
      const m = mk(new THREE.SphereGeometry(0.0045, 8, 6), 0xa7f3d0, 0.95);
      m.userData = { o: i / 18, x: ((i * 5) % 3 - 1) * 0.02 };
      this.patrol.push(m);
    }

    // swollen cervical node (Ch.2)
    this.swollen = mk(new THREE.SphereGeometry(0.02, 18, 14), 0xfbbf24, 0.55);
    this.swollen.position.copy(neck);

    // diaphragm plane (Ch.3)
    this.plane = mk(new THREE.CircleGeometry(0.19, 40), 0xfcd34d, 0.22);
    this.plane.rotation.x = -Math.PI / 2;
    this.plane.position.copy(diaphragm);
    this.plane.scale.set(1, 0.75, 1);

    // clearing aura (Ch.4)
    this.aura = mk(new THREE.SphereGeometry(0.05, 20, 16), 0x22d3ee, 0.25);
    this.aura.position.copy(neck);

    this.lab = document.createElement("div");
    this.lab.id = "lymp3d-labels";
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
    const c = this.C ? this.C.thymus.clone().lerp(this.C.groin, 0.45) : V(0, 1.1, 0.02);
    if (this.A && this.A.root) this.A.root.localToWorld(c);
    const tgt = c.clone().add(V(mobile ? 0.0 : (mini ? 0.0 : 0.1), mobile ? (mini ? -0.2 : -1.08) : 0.06, 0));
    const dist = mobile ? (mini ? 2.2 : 4.3) : (mini ? 1.15 : 1.38);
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
    const pulse = Math.abs(Math.sin(this.t * 2.2));
    const ch4 = s >= 9;

    this.nodes.forEach((m, i) => {
      m.material.color.setHex(ch4 ? 0x6ee7b7 : 0x34d399);
      m.material.opacity = 0.3 + 0.3 * Math.abs(Math.sin(this.t * 1.8 + i * 0.4));
    });

    const top = this.C.neck.y + 0.05, bot = this.C.groin.y - 0.02;
    this.patrol.forEach((m) => {
      const u = m.userData;
      const tt = (u.o + this.t * (ch4 ? 0.14 : 0.09)) % 1;
      m.position.set(u.x, bot + tt * (top - bot), 0.075);
      m.visible = s < 6 || ch4;
      m.material.color.setHex(ch4 ? 0x67e8f9 : 0xa7f3d0);
    });

    // Ch.2: swollen cervical node, amber for benign (idx 5? steps 3-5) -> red flag on idx 4,5
    const ch2 = s >= 3 && s <= 5;
    this.swollen.visible = ch2 || s === 2;
    if (this.swollen.visible) {
      const benign = s === 2 || s === 3;
      this.swollen.material.color.setHex(s === 2 ? 0xfbbf24 : s === 3 ? 0xf59e0b : 0xef4444);
      const grow = s === 2 ? 0.9 : 1 + 0.12 * pulse;
      this.swollen.scale.setScalar(grow * (1 + 0.15 * pulse));
      this.swollen.material.opacity = 0.35 + 0.3 * pulse;
      void benign;
    }

    this.plane.visible = s >= 6 && s <= 8;
    if (this.plane.visible) this.plane.material.opacity = 0.16 + 0.1 * pulse;

    this.aura.visible = ch4;
    if (this.aura.visible) {
      this.aura.material.color.setHex(s === 11 ? 0x34d399 : 0x22d3ee);
      this.aura.scale.setScalar(1 + 0.25 * pulse);
      this.aura.material.opacity = 0.18 + 0.18 * pulse;
    }

    this.drawLabels(camera);
  }

  drawLabels(camera) {
    if (!this.lab) return;
    const keys = Object.keys(LBL);
    while (this.lab.children.length < keys.length) {
      const d = document.createElement("div");
      d.className = "hem3d-lbl lymp";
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
