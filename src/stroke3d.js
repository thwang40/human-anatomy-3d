// 3D Stroke integration: head, neck & heart — cerebrum, cerebral vessels, carotid & vertebral arteries, heart.
// Labels (5 languages): 大腦, 頸動脈, 椎動脈, 心臟, 腦血管.
// Step cues: Ch.1 blood flow glow into the brain, Ch.2 dark clot plug + red burst area,
// Ch.3 countdown clock + amber pulse rings, Ch.4 calm blue/emerald flow.
import * as THREE from "three";
import { rubyJa } from "./vocab_beg.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const LBL = {
  brain: { en: "Brain", "zh-TW": "大腦", id: "Otak", ja: "脳[のう]", fr: "Cerveau" },
  vessel: { en: "Brain vessels", "zh-TW": "腦血管", id: "Pembuluh otak", ja: "脳[のう]の血管[けっかん]", fr: "Vaisseaux cérébraux" },
  carotid: { en: "Carotid artery", "zh-TW": "頸動脈", id: "Arteri karotis", ja: "頸動脈[けいどうみゃく]", fr: "Artère carotide" },
  vertebral: { en: "Vertebral artery", "zh-TW": "椎動脈", id: "Arteri vertebralis", ja: "椎骨動脈[ついこつどうみゃく]", fr: "Artère vertébrale" },
  heart: { en: "Heart", "zh-TW": "心臟", id: "Jantung", ja: "心臓[しんぞう]", fr: "Cœur" },
};

export class Stroke3D {
  constructor() {
    this.active = false; this.step = 0; this.lang = "en";
    this.grp = null; this.lab = null; this.A = null; this.t = 0;
    this.pts = {}; this.flow = []; this.clot = null; this.burst = null;
    this.rings = []; this.clockHand = null; this.clockFace = null; this.brainGlow = null;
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
    this.grp = new THREE.Group(); this.grp.name = "stroke3d";
    A.root.add(this.grp);

    const brain = this.center("cerebrum", V(0, 1.66, 0.0));
    const heart = this.center("ventricles", V(0.02, 1.25, 0.04));
    const carotid = V(-0.032, 1.50, 0.015);
    const vertebral = V(0.022, 1.49, -0.022);
    const vessel = brain.clone().add(V(0.032, 0.015, 0.045));
    this.C = { brain, heart, carotid, vertebral, vessel };

    const mk = (geo, color, opacity, order = 22) => {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, depthTest: false }));
      m.renderOrder = order;
      this.grp.add(m); return m;
    };

    // Soft brain perfusion glow
    this.brainGlow = mk(new THREE.SphereGeometry(0.088, 24, 18), 0x60a5fa, 0.16, 20);
    this.brainGlow.position.copy(brain);
    this.brainGlow.scale.set(1.05, 0.92, 1.15);

    // Blood flow particles rising from heart via carotid & vertebral into the brain
    this.flow = [];
    for (let i = 0; i < 12; i++) {
      const m = mk(new THREE.SphereGeometry(0.0065, 8, 6), 0x93c5fd, 0.9, 24);
      m.userData = { o: i / 12, via: i % 2 === 0 ? carotid : vertebral };
      this.flow.push(m);
    }

    // Ch.2: dark clot plug on left cerebral vessel + red burst area on right
    this.clot = mk(new THREE.SphereGeometry(0.014, 16, 12), 0x1e1b4b, 0.96, 26);
    this.clot.position.copy(brain).add(V(-0.038, 0.012, 0.055));
    const clotRim = mk(new THREE.TorusGeometry(0.018, 0.003, 8, 24), 0xfb7185, 0.9, 27);
    clotRim.position.copy(this.clot.position);
    this.clot.userData.rim = clotRim;

    this.burst = mk(new THREE.SphereGeometry(0.022, 18, 14), 0xe11d48, 0.72, 26);
    this.burst.position.copy(brain).add(V(0.04, 0.006, 0.055));

    // Ch.3: countdown clock + amber pulse rings around the brain
    this.rings = [];
    for (let i = 0; i < 2; i++) {
      const m = mk(new THREE.TorusGeometry(0.075 + i * 0.02, 0.004, 8, 36), 0xfbbf24, 0.85, 25);
      m.position.copy(brain);
      m.userData = { i };
      this.rings.push(m);
    }
    this.clockFace = mk(new THREE.TorusGeometry(0.026, 0.0035, 8, 28), 0xfde68a, 0.92, 27);
    this.clockFace.position.copy(brain).add(V(0, 0.02, 0.095));
    this.clockHand = mk(new THREE.BoxGeometry(0.0035, 0.02, 0.003), 0xfbbf24, 0.95, 28);
    this.clockHand.position.copy(this.clockFace.position);

    // 5 labels spread cleanly so zero overlap on mobile (428x926) or desktop (1280x800)
    this.pts = {
      brain: brain.clone().add(V(-0.085, 0.02, 0.06)),
      vessel: brain.clone().add(V(0.085, 0.02, 0.06)),
      carotid: carotid.clone().add(V(-0.08, -0.005, 0.05)),
      vertebral: vertebral.clone().add(V(0.095, -0.015, 0.05)),
      heart: heart.clone().add(V(-0.085, 0.045, 0.06)),
    };

    this.lab = document.createElement("div");
    this.lab.id = "stroke3d-labels";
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
    const c = this.C ? this.C.brain.clone().lerp(this.C.heart, 0.42) : V(0, 1.48, 0.02);
    if (this.A && this.A.root) this.A.root.localToWorld(c);
    const tgt = c.clone().add(V(mobile ? 0.0 : 0.10, mobile ? -0.35 : -0.045, 0));
    const dist = mobile ? (mini ? 1.15 : 2.05) : (mini ? 0.85 : 1.18);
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
    const s = this.step;
    const ch1 = s <= 2, ch2 = s >= 3 && s <= 5, ch3 = s >= 6 && s <= 8, ch4 = s >= 9;
    const pulse = 0.5 + 0.5 * Math.sin(this.t * (ch3 ? 4.2 : ch2 ? 3.2 : 2.0));

    if (this.brainGlow) {
      this.brainGlow.material.color.setHex(ch4 ? 0x34d399 : ch3 ? 0xfbbf24 : ch2 ? 0xfb7185 : 0x60a5fa);
      this.brainGlow.material.opacity = 0.10 + 0.12 * pulse;
    }

    this.flow.forEach((m) => {
      const u = m.userData;
      const tt = (u.o + this.t * (ch4 ? 0.16 : 0.24)) % 1;
      if (tt < 0.5) m.position.copy(this.C.heart).lerp(u.via, tt * 2);
      else m.position.copy(u.via).lerp(this.C.brain, (tt - 0.5) * 2);
      m.visible = ch1 || ch4;
      m.material.color.setHex(ch4 ? 0x6ee7b7 : 0x93c5fd);
    });

    if (this.clot) {
      const showClot = ch2 || s === 1;
      this.clot.visible = showClot;
      if (this.clot.userData.rim) {
        this.clot.userData.rim.visible = showClot;
        this.clot.userData.rim.scale.setScalar(0.95 + 0.2 * pulse);
      }
    }
    if (this.burst) {
      this.burst.visible = ch2 || s === 2;
      this.burst.scale.setScalar(0.9 + 0.22 * pulse);
      this.burst.material.opacity = 0.5 + 0.35 * pulse;
    }

    this.rings.forEach((m) => {
      m.visible = ch3;
      const k = (this.t * 0.6 + m.userData.i / 2) % 1;
      m.scale.setScalar(0.85 + k * 0.55);
      m.material.opacity = 0.85 * (1 - k);
    });
    if (this.clockFace) this.clockFace.visible = ch3;
    if (this.clockHand) {
      this.clockHand.visible = ch3;
      this.clockHand.rotation.z = -this.t * 2.2;
    }

    this.drawLabels(camera);
  }

  drawLabels(camera) {
    if (!this.lab) return;
    const keys = Object.keys(LBL);
    while (this.lab.children.length < keys.length) {
      const d = document.createElement("div");
      d.className = "hem3d-lbl stroke";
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
