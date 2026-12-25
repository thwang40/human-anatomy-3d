// 3D Thyroid integration: anterior neck — custom butterfly thyroid on the front of the trachea,
// larynx above it, carotid arteries beside it, neck lymph nodes, and a pituitary marker in the brain.
// Labels (5 languages): 甲狀腺, 氣管, 喉部, 頸動脈, 頸部淋巴結.
// Step cues: soft orchid-violet butterfly glow & hormone pulses in Ch.1,
// warm red-amber fast pulse (hyper) vs cool blue slow glow (hypo) in Ch.2,
// small highlighted benign-nodule sphere + subtle fine-needle guide in Ch.3,
// calm balanced emerald-lavender aura in Ch.4.
import * as THREE from "three";
import { rubyJa } from "./vocab_beg.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const LBL = {
  thyroid: { en: "Thyroid", "zh-TW": "甲狀腺", id: "Tiroid", ja: "甲状腺[こうじょうせん]", fr: "Thyroïde" },
  trachea: { en: "Trachea", "zh-TW": "氣管", id: "Trakea", ja: "気管[きかん]", fr: "Trachée" },
  larynx: { en: "Larynx", "zh-TW": "喉部", id: "Laring", ja: "喉頭[こうとう]", fr: "Larynx" },
  carotid: { en: "Carotid artery", "zh-TW": "頸動脈", id: "Arteri karotis", ja: "頸動脈[けいどうみゃく]", fr: "Artère carotide" },
  lymph: { en: "Neck lymph nodes", "zh-TW": "頸部淋巴結", id: "Kelenjar getah bening leher", ja: "首[くび]のリンパ節[せつ]", fr: "Ganglions du cou" },
};

export class Thyroid3D {
  constructor() {
    this.active = false; this.step = 0; this.lang = "en";
    this.grp = null; this.lab = null; this.A = null; this.t = 0;
    this.pts = {}; this.lobes = []; this.pulses = []; this.aura = null;
    this.nodule = null; this.needle = null; this.link = null; this.pit = null;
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
    return fallback.clone();
  }

  start(A, lang) {
    this.stop();
    this.A = A; this.lang = lang || "en"; this.active = true; this.t = 0;
    this.grp = new THREE.Group(); this.grp.name = "thyroid3d";
    A.root.add(this.grp);

    const trachea = this.center("trachea", V(0, 1.44, 0.03));
    // Thyroid sits on the front of the upper trachea, just below the larynx.
    const thyroid = V(0, 1.492, 0.052);
    const larynx = V(0, 1.538, 0.046);
    const carotid = V(-0.034, 1.50, 0.012);
    const lymph = V(0.048, 1.505, 0.006);
    const pit = V(0, 1.612, 0.004);
    this.C = { trachea, thyroid, larynx, carotid, lymph, pit };

    const mk = (geo, color, opacity, order = 22) => {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, depthTest: false }));
      m.renderOrder = order;
      this.grp.add(m); return m;
    };

    // Butterfly: two lobes + a small isthmus across the front of the trachea.
    this.lobes = [];
    for (const s of [-1, 1]) {
      const lobe = mk(new THREE.SphereGeometry(1, 28, 20), 0xc084fc, 0.72, 24);
      lobe.scale.set(0.016, 0.026, 0.009);
      lobe.position.copy(thyroid).add(V(s * 0.015, 0.001, 0));
      lobe.rotation.z = s * 0.42;
      this.lobes.push(lobe);
      const wing = mk(new THREE.SphereGeometry(1, 20, 14), 0xe9d5ff, 0.35, 23);
      wing.scale.set(0.010, 0.016, 0.006);
      wing.position.copy(thyroid).add(V(s * 0.024, 0.012, 0.002));
      wing.rotation.z = s * 0.7;
      this.lobes.push(wing);
    }
    const isth = mk(new THREE.SphereGeometry(1, 16, 12), 0xd8b4fe, 0.7, 24);
    isth.scale.set(0.012, 0.006, 0.006);
    isth.position.copy(thyroid).add(V(0, -0.004, 0.002));
    this.lobes.push(isth);

    this.aura = mk(new THREE.SphereGeometry(0.048, 22, 16), 0xc084fc, 0.16, 21);
    this.aura.position.copy(thyroid);
    this.aura.scale.set(1.15, 0.95, 0.55);

    // Hormone pulses traveling out from the butterfly.
    this.pulses = [];
    for (let i = 0; i < 10; i++) {
      const m = mk(new THREE.SphereGeometry(0.0042, 8, 6), 0xf0abfc, 0.9, 25);
      m.userData = { o: i / 10, ang: (i / 10) * Math.PI * 2 };
      this.pulses.push(m);
    }

    // Pituitary marker + faint link down the neck (the manager that sends TSH).
    this.pit = mk(new THREE.SphereGeometry(0.007, 14, 10), 0xf5d0fe, 0.85, 25);
    this.pit.position.copy(pit);
    const linkGeo = new THREE.BufferGeometry().setFromPoints([pit.clone(), thyroid.clone().add(V(0, 0.03, 0))]);
    this.link = new THREE.Line(linkGeo, new THREE.LineBasicMaterial({ color: 0xe9d5ff, transparent: true, opacity: 0.55, depthTest: false }));
    this.link.renderOrder = 21;
    this.grp.add(this.link);

    // Benign nodule on the right lobe.
    this.nodule = mk(new THREE.SphereGeometry(0.0075, 16, 12), 0xfde68a, 0.95, 26);
    this.nodule.position.copy(thyroid).add(V(0.016, -0.004, 0.01));

    // Fine-needle guide approaching the nodule from the front-right.
    const nFrom = thyroid.clone().add(V(0.055, 0.012, 0.055));
    const nTo = this.nodule.position.clone();
    const dir = nTo.clone().sub(nFrom);
    const len = dir.length();
    this.needle = mk(new THREE.CylinderGeometry(0.0011, 0.0011, len, 8), 0xf8fafc, 0.85, 27);
    this.needle.position.copy(nFrom).add(nTo).multiplyScalar(0.5);
    this.needle.quaternion.setFromUnitVectors(V(0, 1, 0), dir.clone().normalize());

    // Label anchors, spread so five labels stay apart on a narrow mobile view.
    this.pts = {
      larynx: larynx.clone().add(V(0.0, 0.034, 0.02)),
      thyroid: thyroid.clone().add(V(-0.030, 0.030, 0.03)),
      carotid: carotid.clone().add(V(0.018, -0.042, 0.035)),
      lymph: lymph.clone().add(V(0.055, 0.012, 0.03)),
      trachea: V(0.055, 1.455, 0.05),
    };

    this.lab = document.createElement("div");
    this.lab.id = "thyroid3d-labels";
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
    const c = this.C ? this.C.thyroid.clone().add(V(0, 0.045, 0)) : V(0, 1.54, 0.04);
    if (this.A && this.A.root) this.A.root.localToWorld(c);
    const tgt = c.clone().add(V(mobile ? 0.0 : 0.10, mobile ? -0.24 : -0.02, 0));
    const dist = mobile ? (mini ? 0.62 : 0.86) : (mini ? 0.48 : 0.62);
    return { pos: tgt.clone().add(V(0.0, 0.01, dist)), target: tgt };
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
    const hyper = s === 3 || s === 5;
    const hypo = s === 4;
    const speed = hyper ? 5.2 : hypo ? 1.1 : ch4 ? 1.6 : 2.4;
    const pulse = 0.5 + 0.5 * Math.sin(this.t * speed);

    let col = 0xc084fc;
    if (hyper) col = 0xfb7185;
    else if (hypo) col = 0x60a5fa;
    else if (ch3) col = 0xc084fc;
    else if (ch4) col = 0x6ee7b7;

    this.lobes.forEach((m, i) => {
      m.material.color.setHex(ch4 && i % 2 === 0 ? 0xa7f3d0 : col);
      m.material.opacity = (hyper ? 0.55 : 0.48) + (hyper ? 0.35 : hypo ? 0.12 : 0.22) * pulse;
      const sc = 1 + (hyper ? 0.08 : hypo ? 0.02 : 0.045) * pulse;
      m.scale.x = Math.abs(m.scale.x) * 0 + m.userData.sx * sc || m.scale.x;
    });
    // Keep lobe base scales stable: store once.
    if (!this.lobes[0].userData.base) {
      this.lobes.forEach((m) => { m.userData.base = m.scale.clone(); });
    }
    this.lobes.forEach((m) => {
      const sc = 1 + (hyper ? 0.08 : hypo ? 0.02 : 0.045) * pulse;
      m.scale.copy(m.userData.base).multiplyScalar(sc);
    });

    if (this.aura) {
      this.aura.material.color.setHex(ch4 ? 0xa7f3d0 : hyper ? 0xfb923c : hypo ? 0x93c5fd : 0xd8b4fe);
      this.aura.material.opacity = 0.08 + (hyper ? 0.16 : 0.1) * pulse;
      this.aura.scale.set(1.15, 0.95, 0.55).multiplyScalar(1 + 0.06 * pulse);
    }

    this.pulses.forEach((m) => {
      const u = m.userData;
      const rate = hyper ? 0.55 : hypo ? 0.08 : ch4 ? 0.12 : 0.22;
      const tt = (u.o + this.t * rate) % 1;
      const r = 0.02 + tt * (hyper ? 0.07 : 0.05);
      m.position.copy(this.C.thyroid).add(V(Math.cos(u.ang) * r, Math.sin(u.ang) * r * 0.7 - tt * 0.02, 0.012 + tt * 0.01));
      m.visible = ch1 || ch2 || ch4;
      m.material.color.setHex(hyper ? 0xfdba74 : hypo ? 0xbfdbfe : ch4 ? 0xa7f3d0 : 0xf0abfc);
      m.material.opacity = 0.85 * (1 - tt);
    });

    if (this.pit) {
      this.pit.visible = ch1 || ch4;
      this.pit.material.opacity = 0.45 + 0.4 * pulse;
    }
    if (this.link) {
      this.link.visible = ch1;
      this.link.material.opacity = 0.25 + 0.35 * pulse;
    }

    if (this.nodule) {
      this.nodule.visible = ch3;
      this.nodule.material.color.setHex(s === 8 ? 0xfef3c7 : 0xfde68a);
      this.nodule.scale.setScalar(1 + 0.12 * pulse);
    }
    if (this.needle) this.needle.visible = s === 8;

    this.drawLabels(camera);
  }

  drawLabels(camera) {
    if (!this.lab) return;
    const keys = Object.keys(LBL);
    while (this.lab.children.length < keys.length) {
      const d = document.createElement("div");
      d.className = "hem3d-lbl thyroid";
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
