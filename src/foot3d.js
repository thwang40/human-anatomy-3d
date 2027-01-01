// 3D Foot integration: right foot, toes & custom toenail overlays.
// Labels (5 languages): 腳趾縫, 腳底, 腳趾甲, 大拇趾, 腳跟.
// Step cues: Ch.1 humid mist / spore particles around toes, Ch.2 yellow thickening on big toenail,
// Ch.3 teal treatment glow + clear new nail growing from base, Ch.4 calm fresh airflow.
import * as THREE from "three";
import { rubyJa } from "./vocab_beg.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const LBL = {
  webs:   { en: "Toe webs", "zh-TW": "腳趾縫", id: "Sela jari",    ja: "指[ゆび]の間[あいだ]", fr: "Entre-orteils" },
  sole:   { en: "Sole",     "zh-TW": "腳底",   id: "Telapak kaki", ja: "足[あし]の裏[うら]",   fr: "Plante" },
  nail:   { en: "Toenail",  "zh-TW": "腳趾甲", id: "Kuku kaki",    ja: "足[あし]の爪[つめ]",   fr: "Ongle" },
  bigtoe: { en: "Big toe",  "zh-TW": "大拇趾", id: "Jempol kaki",  ja: "親指[おやゆび]",       fr: "Gros orteil" },
  heel:   { en: "Heel",     "zh-TW": "腳跟",   id: "Tumit",        ja: "かかと",               fr: "Talon" },
};

function rightFootBounds(A) {
  const meshes = A?.organMeshes?.footBones || [];
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
  const p = new THREE.Vector3();
  if (A?.root) A.root.updateMatrixWorld(true);
  for (const m of meshes) {
    m.updateWorldMatrix(true, false);
    const pos = m.geometry?.attributes?.position;
    if (!pos) continue;
    for (let i = 0; i < pos.count; i++) {
      p.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld);
      if (A?.root) A.root.worldToLocal(p);
      if (p.x >= 0) continue;
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
      if (p.z < minZ) minZ = p.z;
      if (p.z > maxZ) maxZ = p.z;
    }
  }
  if (!isFinite(minX)) return { minX: -0.15, maxX: -0.05, minY: 0.0, maxY: 0.09, minZ: -0.06, maxZ: 0.16 };
  return { minX, maxX, minY, maxY, minZ, maxZ };
}

export class Foot3D {
  constructor() {
    this.active = false; this.step = 0; this.lang = "en";
    this.grp = null; this.lab = null; this.A = null; this.t = 0;
    this.C = null; this.nails = []; this.bigNail = null; this.clearNewNail = null;
    this.mistGroup = null; this.spores = []; this.mistHalo = null;
    this.thickGlow = null; this.treatGlow = null; this.airGroup = null; this.airDots = [];
  }

  start(A, lang) {
    this.stop();
    this.A = A; this.lang = lang || "en"; this.active = true; this.t = 0;
    this.grp = new THREE.Group(); this.grp.name = "foot3d";
    A.root.add(this.grp);

    const b = rightFootBounds(A);
    this.b = b;
    const cx = (b.minX + b.maxX) * 0.5;
    const cy = (b.minY + b.maxY) * 0.5;
    const cz = (b.minZ + b.maxZ) * 0.5;
    const dx = Math.max(0.06, b.maxX - b.minX);
    const dy = Math.max(0.05, b.maxY - b.minY);
    const dz = Math.max(0.14, b.maxZ - b.minZ);

    // Right foot: big toe is medial (near maxX), pinky is lateral (near minX), toes at +Z, heel at -Z
    const bigtoe = V(b.maxX - dx * 0.14, b.minY + dy * 0.34, b.maxZ - dz * 0.05);
    const nail   = bigtoe.clone().add(V(0, dy * 0.14, -dz * 0.02));
    const webs   = V(b.minX + dx * 0.30, b.minY + dy * 0.28, b.maxZ - dz * 0.15);
    const sole   = V(cx,                 b.minY + dy * 0.04, cz + dz * 0.02);
    const heel   = V(cx,                 b.minY + dy * 0.32, b.minZ + dz * 0.08);
    const center = V(cx, cy, cz);
    this.C = { bigtoe, nail, webs, sole, heel, center };

    // Custom toenail overlays across all 5 right toes
    this.nails = [];
    const toeSpecs = [
      { fx: 0.85, fz: 0.96, w: dx * 0.22, l: dz * 0.090, h: dy * 0.070, isBig: true },
      { fx: 0.64, fz: 0.98, w: dx * 0.13, l: dz * 0.065, h: dy * 0.050 },
      { fx: 0.46, fz: 0.93, w: dx * 0.12, l: dz * 0.058, h: dy * 0.045 },
      { fx: 0.30, fz: 0.86, w: dx * 0.11, l: dz * 0.052, h: dy * 0.042 },
      { fx: 0.14, fz: 0.77, w: dx * 0.10, l: dz * 0.046, h: dy * 0.038 },
    ];
    for (const ts of toeSpecs) {
      const geo = new THREE.BoxGeometry(ts.w, ts.h, ts.l, 2, 1, 2);
      const mat = new THREE.MeshStandardMaterial({
        color: 0xfef3c7, roughness: 0.3, metalness: 0.06, transparent: true, opacity: 0.95,
      });
      const m = new THREE.Mesh(geo, mat);
      m.position.set(b.minX + dx * ts.fx, b.minY + dy * (ts.isBig ? 0.38 : 0.30), b.minZ + dz * ts.fz);
      m.rotation.x = 0.20;
      m.renderOrder = 21;
      this.grp.add(m);
      this.nails.push(m);
      if (ts.isBig) {
        this.bigNail = m;
        const baseGeo = new THREE.BoxGeometry(ts.w * 0.98, ts.h * 1.18, ts.l * 0.56);
        const baseMat = new THREE.MeshStandardMaterial({
          color: 0x5eead4, emissive: 0x14b8a6, emissiveIntensity: 0.55, roughness: 0.22, transparent: true, opacity: 0.96,
        });
        this.clearNewNail = new THREE.Mesh(baseGeo, baseMat);
        this.clearNewNail.position.copy(m.position).add(V(0, ts.h * 0.15, -ts.l * 0.24));
        this.clearNewNail.rotation.x = 0.20;
        this.clearNewNail.renderOrder = 23;
        this.clearNewNail.visible = false;
        this.grp.add(this.clearNewNail);
      }
    }

    // Ch.1: humid mist & floating spore particles around the toes
    this.mistGroup = new THREE.Group();
    this.spores = [];
    for (let i = 0; i < 18; i++) {
      const r = 0.003 + (i % 3) * 0.0014;
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(r, 10, 10),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xfcd34d : 0x6ee7b7, transparent: true, opacity: 0.72, depthWrite: false })
      );
      const frac = i / 18;
      m.userData = {
        bx: b.minX + dx * (0.08 + frac * 0.86),
        by: b.minY + dy * (0.20 + (i % 4) * 0.15),
        bz: b.maxZ - dz * (0.02 + (i % 5) * 0.06),
        ph: i * 0.7,
      };
      m.position.set(m.userData.bx, m.userData.by, m.userData.bz);
      m.renderOrder = 24;
      this.mistGroup.add(m);
      this.spores.push(m);
    }
    this.mistHalo = new THREE.Mesh(
      new THREE.SphereGeometry(dx * 0.75, 18, 14),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.16, depthWrite: false })
    );
    this.mistHalo.position.set(cx, b.minY + dy * 0.34, b.maxZ - dz * 0.14);
    this.mistHalo.scale.set(1.2, 0.7, 0.9);
    this.mistGroup.add(this.mistHalo);
    this.grp.add(this.mistGroup);

    // Ch.2: yellow thickening aura on the big toenail
    this.thickGlow = new THREE.Mesh(
      new THREE.SphereGeometry(dx * 0.36, 16, 14),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.30, depthWrite: false })
    );
    this.thickGlow.position.copy(this.bigNail.position);
    this.thickGlow.visible = false;
    this.grp.add(this.thickGlow);

    // Ch.3: teal treatment glow over toes & big toenail
    this.treatGlow = new THREE.Mesh(
      new THREE.SphereGeometry(dx * 0.62, 18, 14),
      new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.24, depthWrite: false })
    );
    this.treatGlow.position.set(cx + dx * 0.14, b.minY + dy * 0.36, b.maxZ - dz * 0.10);
    this.treatGlow.scale.set(1.15, 0.7, 0.9);
    this.treatGlow.visible = false;
    this.grp.add(this.treatGlow);

    // Ch.4: calm fresh airflow arcs sweeping over the foot
    this.airGroup = new THREE.Group();
    this.airDots = [];
    for (let k = 0; k < 3; k++) {
      const xOff = (k - 1) * dx * 0.32;
      const curve = new THREE.CatmullRomCurve3([
        V(cx + xOff, b.minY + dy * 0.55, b.minZ - dz * 0.04),
        V(cx + xOff, b.maxY + dy * 0.35, cz),
        V(cx + xOff, b.minY + dy * 0.62, b.maxZ + dz * 0.12),
      ]);
      const line = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 24, 0.002, 8, false),
        new THREE.MeshBasicMaterial({ color: 0x5eead4, transparent: true, opacity: 0.6 })
      );
      this.airGroup.add(line);
      for (let j = 0; j < 2; j++) {
        const dot = new THREE.Mesh(
          new THREE.SphereGeometry(0.0042, 10, 10),
          new THREE.MeshBasicMaterial({ color: 0xa7f3d0 })
        );
        dot.userData = { curve, offset: j * 0.5 + k * 0.17 };
        this.airGroup.add(dot);
        this.airDots.push(dot);
      }
    }
    this.airGroup.visible = false;
    this.grp.add(this.airGroup);

    this.lab = document.createElement("div");
    this.lab.id = "foot3d-labels";
    document.body.appendChild(this.lab);
    for (const k of Object.keys(LBL)) {
      const e = document.createElement("div");
      e.className = "hem3d-lbl foot";
      e.dataset.k = k;
      this.lab.appendChild(e);
    }
    this.setStep(this.step);
  }

  rebuild(A) { if (this.active) this.start(A, this.lang); }

  stop() {
    this.active = false;
    if (this.grp && this.grp.parent) this.grp.parent.remove(this.grp);
    this.grp = null;
    if (this.lab) { this.lab.remove(); this.lab = null; }
  }

  framing(mini) {
    const c = this.C ? this.C.center : V(-0.10, 0.05, 0.05);
    const mob = window.innerWidth <= 700;
    if (mob) {
      // Pull back & shift target down so the entire right foot, toes, big toenail & all 5 labels sit cleanly above the drawer.
      return {
        pos: V(c.x - 0.35, c.y + 0.26, c.z + 0.48),
        target: V(c.x + 0.01, c.y - (mini ? 0.03 : 0.115), c.z + 0.02),
      };
    }
    // Desktop: frame foot cleanly in the open middle canvas between left sidebar and right panel.
    return {
      pos: V(c.x - 0.27, c.y + 0.22, c.z + 0.42),
      target: V(c.x + (mini ? 0.02 : 0.095), c.y + 0.005, c.z + 0.015),
    };
  }

  setStep(i) {
    this.step = i;
    if (!this.grp) return;
    const ch = i < 3 ? 1 : i < 6 ? 2 : i < 9 ? 3 : 4;
    this.mistGroup.visible = ch === 1;
    this.thickGlow.visible = ch === 2;
    this.treatGlow.visible = ch === 3;
    this.clearNewNail.visible = ch === 3;
    this.airGroup.visible = ch === 4;
    if (this.bigNail) {
      if (ch === 2) {
        this.bigNail.material.color.setHex(0xd97706);
        this.bigNail.scale.set(1.12, 2.2, 1.08);
      } else if (ch === 3) {
        this.bigNail.material.color.setHex(0xfbbf24);
        this.bigNail.scale.set(1.04, 1.35, 1.02);
      } else {
        this.bigNail.material.color.setHex(0xfef3c7);
        this.bigNail.scale.set(1, 1, 1);
      }
    }
  }

  update(dt, camera, lang) {
    if (!this.active || !this.grp || !this.C) return;
    this.t += dt;
    if (lang) this.lang = lang;

    if (this.mistGroup.visible) {
      for (const s of this.spores) {
        const u = s.userData;
        s.position.y = u.by + Math.sin(this.t * 2.2 + u.ph) * 0.008;
        s.position.x = u.bx + Math.cos(this.t * 1.4 + u.ph) * 0.004;
      }
      this.mistHalo.material.opacity = 0.12 + Math.sin(this.t * 2.4) * 0.05;
    }
    if (this.thickGlow.visible) {
      this.thickGlow.scale.setScalar(1 + Math.sin(this.t * 3.0) * 0.12);
    }
    if (this.treatGlow.visible) {
      this.treatGlow.material.opacity = 0.18 + Math.sin(this.t * 2.6) * 0.08;
      this.clearNewNail.scale.z = 0.55 + ((Math.sin(this.t * 1.3) + 1) * 0.5) * 0.55;
    }
    if (this.airGroup.visible) {
      for (const d of this.airDots) {
        const u = (this.t * 0.45 + d.userData.offset) % 1;
        d.position.copy(d.userData.curve.getPointAt(u));
      }
    }

    if (!this.lab) return;
    const w = window.innerWidth, h = window.innerHeight;
    const mob = w <= 700;
    const off = mob ? {
      nail:   [ 18, -56],
      bigtoe: [ 36,  14],
      webs:   [-44, -34],
      sole:   [-36,  30],
      heel:   [-24, -44],
    } : {
      nail:   [ 18, -56],
      bigtoe: [ 32,  26],
      webs:   [-54, -28],
      sole:   [-44,  38],
      heel:   [-34, -48],
    };

    const p = new THREE.Vector3();
    const maxY = mob ? Math.min(h * 0.39, h - 540) : h - 54;
    const maxX = mob ? w - 56 : w - 510;
    for (const e of this.lab.children) {
      const k = e.dataset.k;
      const pt = this.C[k];
      if (!pt) continue;
      const raw = LBL[k][this.lang] || LBL[k].en;
      if (this.lang === "ja") e.innerHTML = rubyJa(raw); else e.textContent = raw;
      p.copy(pt);
      if (this.A?.root) this.A.root.localToWorld(p);
      p.project(camera);
      if (p.z > 1) { e.style.display = "none"; continue; }
      e.style.display = "";
      const [ox, oy] = off[k] || [0, 0];
      let x = (p.x * 0.5 + 0.5) * w + ox;
      let y = (-p.y * 0.5 + 0.5) * h + oy;
      x = Math.max(mob ? 48 : 300, Math.min(maxX, x));
      y = Math.max(58, Math.min(maxY, y));
      e.style.left = x.toFixed(1) + "px";
      e.style.top = y.toFixed(1) + "px";
    }
  }
}