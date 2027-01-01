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

function rightToeTips(A) {
  const toes = [];
  A?.root?.updateMatrixWorld(true);
  const anatomical = (A?.organMeshes?.footBones || []).filter((m) => m.userData?.toeIndex && m.userData?.boneSide === "r");
  if (anatomical.length === 5) {
    for (const m of anatomical) {
      m.updateWorldMatrix(true, false);
      const pos = m.geometry.attributes.position;
      const pts = [];
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        m.localToWorld(v);
        pts.push(A.root.worldToLocal(v.clone()));
      }
      // Distal tip is the front-most point (+Z); proximal end is the back-most.
      let tip = pts[0], prev = pts[0];
      for (const q of pts) { if (q.z > tip.z) tip = q; if (q.z < prev.z) prev = q; }
      // Seat the nail on the dorsal surface of the distal phalanx, just behind the tip.
      const span = tip.z - prev.z;
      let dorsal = tip;
      for (const q of pts) {
        if (q.z < tip.z - span * 0.45) continue;
        if (q.y > dorsal.y) dorsal = q;
      }
      const end = dorsal.clone();
      end.z = tip.z - span * 0.18;
      toes.push({ end, prev: prev.clone(), radius: 0.0036, toe: m.userData.toeIndex });
    }
    return toes.sort((a, b) => a.toe - b.toe);
  }
  for (const m of A?.organMeshes?.footBones || []) {
    const pos = m.geometry?.attributes?.position;
    // Toe bones: 20 segments, radial 6, with start and end caps.
    if (!pos || pos.count !== 163) continue;
    const local = (i) => {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i);
      m.localToWorld(v);
      return A.root.worldToLocal(v);
    };
    const ring = (i) => {
      const c = V(0, 0, 0);
      for (let j = 0; j < 6; j++) c.add(local(i * 7 + j));
      return c.multiplyScalar(1 / 6);
    };
    const end = ring(20), prev = ring(17);
    if (end.x >= 0) continue;
    toes.push({ end, prev, radius: end.distanceTo(local(20 * 7)) });
  }
  return toes.sort((a, b) => b.end.x - a.end.x); // medial big toe first
}

// Thin, rounded nail plate conforming to the rounded dorsal surface of a toe.
// t = 0 at the cuticle; t = 1 at the free edge.
function nailPlate(spec, thickness, t0 = 0, t1 = 1, lift = 0) {
  const nu = 20, nv = 32;
  const positions = [], indices = [];
  const row = nu + 1, layer = (nv + 1) * row;
  for (let side = 0; side < 2; side++) {
    for (let j = 0; j <= nv; j++) {
      const t = t0 + (t1 - t0) * j / nv;
      const q = 2 * t - 1;
      const n = q < 0 ? 2.7 : 3.8;
      const half = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(q), n)), 1 / n);
      const z = spec.z0 + (spec.z1 - spec.z0) * t;
      for (let i = 0; i <= nu; i++) {
        const u = -1 + 2 * i / nu;
        const x = u * spec.hw * half * (0.90 + 0.10 * t);
        const qv = 1 - (x / spec.rx) ** 2 - (z / spec.rz) ** 2;
        const y = spec.ry * Math.sqrt(Math.max(0, qv));
        const edge = Math.max(0, 1 - u * u) * Math.sin(Math.PI * t);
        const th = thickness * (0.55 + 0.45 * Math.sqrt(edge));
        positions.push(x, y + 0.00012 + lift + (side === 0 ? th : 0), z);
      }
    }
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = j * row + i, b = a + 1, c = a + row, d = c + 1;
    indices.push(a, c, b, b, c, d);
    indices.push(layer + a, layer + b, layer + c, layer + b, layer + d, layer + c);
  }
  const perimeter = [];
  for (let i = 0; i <= nu; i++) perimeter.push(i);
  for (let j = 1; j <= nv; j++) perimeter.push(j * row + nu);
  for (let i = nu - 1; i >= 0; i--) perimeter.push(nv * row + i);
  for (let j = nv - 1; j >= 0; j--) perimeter.push(j * row);
  for (let k = 0; k < perimeter.length - 1; k++) {
    const a = perimeter[k], b = perimeter[k + 1];
    indices.push(a, b, layer + a, b, layer + b, layer + a);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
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

    // Rounded toe tips and thin curved nail plates located on the actual toe bones.
    this.nails = [];
    let toeTips = rightToeTips(A);
    if (toeTips.length !== 5) {
      toeTips = [0, 1, 2, 3, 4].map((i) => {
        const e = V(b.maxX - dx * (0.12 + i * 0.18), b.minY + 0.005, b.maxZ - dz * i * 0.045);
        return { end: e, prev: e.clone().add(V(0, 0, -0.02)), radius: 0.0036 };
      });
    }
    const toeMat = new THREE.MeshStandardMaterial({ color: 0xc99a83, roughness: 0.78, metalness: 0 });
    toeTips.forEach((toe, i) => {
      const k = toe.radius / 0.0036;
      const rx = [0.0090, 0.0066, 0.0062, 0.0058, 0.0052][i] * k;
      const ry = [0.0060, 0.0047, 0.0045, 0.0043, 0.0039][i] * k;
      const rz = [0.0180, 0.0135, 0.0125, 0.0115, 0.0098][i] * k;
      const forward = toe.end.clone().sub(toe.prev).normalize();
      // Keep the toe nearly horizontal, with its dorsal side facing upward.
      forward.y *= 0.35;
      forward.normalize();
      const right = new THREE.Vector3().crossVectors(V(0, 1, 0), forward).normalize();
      const up = new THREE.Vector3().crossVectors(forward, right).normalize();
      const holder = new THREE.Group();
      holder.name = "foot-toe-" + (i + 1);
      holder.position.copy(toe.end).addScaledVector(forward, -rz * 0.65);
      holder.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, up, forward));
      this.grp.add(holder);

      const pad = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), toeMat);
      pad.scale.set(rx, ry, rz);
      holder.add(pad);

      const spec = { rx, ry, rz, hw: rx * 0.76, z0: -rz * 0.28, z1: rz * 0.80 };
      const thick = 0.00075 * k;
      const mat = new THREE.MeshStandardMaterial({
        color: 0xfff1e8, emissive: 0x5c4b43, roughness: 0.32, metalness: 0,
        side: THREE.DoubleSide,
      });
      const m = new THREE.Mesh(nailPlate(spec, thick), mat);
      m.name = "foot-nail-" + (i + 1);
      m.userData = { spec, thick, state: 1 };
      holder.add(m);
      this.nails.push(m);
      if (i === 0) {
        this.bigNail = m;
        const baseMat = new THREE.MeshStandardMaterial({
          color: 0xe5faf3, emissive: 0x526b64, roughness: 0.22,
          transparent: true, opacity: 0.96, depthWrite: false, side: THREE.DoubleSide,
        });
        this.clearNewNail = new THREE.Mesh(nailPlate(spec, thick * 0.35, 0, 0.5, thick * 1.5), baseMat);
        this.clearNewNail.name = "foot-clear-new-nail";
        this.clearNewNail.renderOrder = 23;
        this.clearNewNail.visible = false;
        holder.add(this.clearNewNail);
      }
    });
    A.root.updateMatrixWorld(true);
    const nailCenters = this.nails.map((m) => {
      m.geometry.computeBoundingBox();
      const pt = m.geometry.boundingBox.getCenter(new THREE.Vector3());
      m.localToWorld(pt);
      return A.root.worldToLocal(pt);
    });
    this.C.nail.copy(nailCenters[0]);
    this.C.bigtoe.copy(A.root.worldToLocal(this.nails[0].parent.getWorldPosition(new THREE.Vector3())));
    this.C.webs.copy(nailCenters[3]).lerp(nailCenters[4], 0.5).add(V(0, 0, -0.012));
    const front = nailCenters.reduce((acc, pt) => acc.add(pt), V(0, 0, 0)).multiplyScalar(1 / nailCenters.length);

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
        bx: toeTips[i % 5].end.x + Math.sin(i * 2.4) * 0.004,
        by: toeTips[i % 5].end.y + 0.008 + (i % 4) * 0.004,
        bz: toeTips[i % 5].end.z - (i % 5) * 0.003,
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
    this.mistHalo.position.copy(front);
    this.mistHalo.scale.set(1.2, 0.35, 0.65);
    this.mistGroup.add(this.mistHalo);
    this.grp.add(this.mistGroup);

    // Ch.2: yellow thickening aura on the big toenail
    this.thickGlow = new THREE.Mesh(
      new THREE.SphereGeometry(dx * 0.16, 16, 14),
      new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.12, depthWrite: false })
    );
    this.thickGlow.position.copy(this.C.nail);
    this.thickGlow.visible = false;
    this.grp.add(this.thickGlow);

    // Ch.3: teal treatment glow over toes & big toenail
    this.treatGlow = new THREE.Mesh(
      new THREE.SphereGeometry(dx * 0.62, 18, 14),
      new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.24, depthWrite: false })
    );
    this.treatGlow.position.copy(front);
    this.treatGlow.scale.set(1.05, 0.30, 0.55);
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
    const c = (this.C ? this.C.center : V(-0.10, 0.05, 0.05)).clone();
    if (this.C) c.lerp(this.C.webs, 0.10);
    const w = window.innerWidth, h = window.innerHeight;
    const mob = w <= 700;
    // Elevated lateral view shows the tops of all five toenails.
    const back = V(-0.48, 0.70, 0.53).normalize();
    const right = new THREE.Vector3().crossVectors(V(0, 1, 0), back).normalize();
    const up = new THREE.Vector3().crossVectors(back, right).normalize();
    const effective = mob ? (mini ? 0.80 : 0.94) : (mini ? 0.50 : 0.58);
    const aspect = w / h;
    const aspectK = aspect < 0.75 ? Math.min(1.45, 0.62 / Math.max(aspect, 0.4)) : 1;
    const panel = document.getElementById("foot")?.getBoundingClientRect();
    const sidebar = document.getElementById("sidebar")?.getBoundingClientRect();
    let fx, fy;
    if (mob) {
      fx = 0.50;
      const bottom = !mini && panel && panel.height ? panel.top : h - 80;
      fy = (60 + bottom) / 2 / h;
    } else {
      const left = sidebar && sidebar.right > 0 ? sidebar.right : 0;
      const end = !mini && panel && panel.width ? panel.left : w;
      fx = (left + end) / 2 / w;
      fy = 0.54;
    }
    const halfH = effective * Math.tan(THREE.MathUtils.degToRad(35 / 2));
    const halfW = halfH * aspect;
    const target = c.clone()
      .addScaledVector(right, -(2 * fx - 1) * halfW)
      .addScaledVector(up, -(1 - 2 * fy) * halfH);
    return { pos: target.clone().addScaledVector(back, effective / aspectK), target };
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
      const { spec, thick } = this.bigNail.userData;
      const factor = ch === 2 ? 2.8 : ch === 3 ? 1.7 : 1;
      this.bigNail.scale.set(1, 1, 1);
      this.bigNail.material.color.setHex(ch === 2 ? 0xe8c43c : ch === 3 ? 0xe5c65a : 0xf8e6dc);
      this.bigNail.material.emissive.setHex(ch === 2 ? 0x4d3b05 : ch === 3 ? 0x3e3209 : 0x332622);
      this.bigNail.material.roughness = ch === 2 ? 0.72 : 0.32;
      if (this.bigNail.userData.state !== ch) {
        this.bigNail.geometry.dispose();
        this.bigNail.geometry = nailPlate(spec, thick * factor);
        this.bigNail.userData.state = ch;
      }
      this.growth = -1;
      if (ch === 3) this.setGrowth(this.step === 8 ? 0.68 : this.step === 7 ? 0.50 : 0.36);
    }
  }

  setGrowth(t) {
    if (!this.clearNewNail || Math.abs(t - this.growth) < 0.025) return;
    const { spec, thick } = this.bigNail.userData;
    this.growth = t;
    this.clearNewNail.scale.set(1, 1, 1);
    this.clearNewNail.geometry.dispose();
    this.clearNewNail.geometry = nailPlate(spec, thick * 0.35, 0, t, thick * 1.7);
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
      const pulse = 1 + Math.sin(this.t * 3.0) * 0.08;
      this.thickGlow.scale.set(pulse, 0.45 * pulse, 1.25 * pulse);
    }
    if (this.treatGlow.visible) {
      this.treatGlow.material.opacity = 0.18 + Math.sin(this.t * 2.6) * 0.08;
      const initial = this.step === 8 ? 0.68 : this.step === 7 ? 0.50 : 0.36;
      const growth = initial + (0.88 - initial) * ((this.t % 8) / 8);
      this.setGrowth(growth);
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
      nail:   [  0, -48],
      bigtoe: [ 15,  43],
      webs:   [-10,  43],
      sole:   [-45,  40],
      heel:   [ -5, -45],
    } : {
      nail:   [ 15, -55],
      bigtoe: [ 35,  50],
      webs:   [-20,  50],
      sole:   [-45,  48],
      heel:   [ -5, -48],
    };

    const p = new THREE.Vector3();
    const panel = document.getElementById("foot");
    const pr = panel && !panel.hidden ? panel.getBoundingClientRect() : null;
    const menu = document.getElementById("sidebar");
    const sr = menu?.getBoundingClientRect();
    const drawerOpen = document.body.classList.contains("drawer-open");
    const left = !mob && sr && sr.right > 0 ? sr.right + 8 : 8;
    const bottom = mob && pr && pr.height ? Math.min(h - 65, pr.top - 6) : h - 65;
    const obstacles = [];
    if (pr && pr.width && pr.height) obstacles.push({ l: pr.left - 5, t: pr.top - 5, r: pr.right + 5, b: pr.bottom + 5 });
    if (mob && drawerOpen && sr) obstacles.push({ l: sr.left, t: sr.top, r: sr.right, b: sr.bottom });

    // Avoid covering the big toenail, especially while showing its growth.
    const nailProtect = this.nails.map((m, i) => {
      const v = new THREE.Vector3();
      m.getWorldPosition(v);
      // The nail mesh itself is centered on its toe holder.
      v.project(camera);
      const x = (v.x * 0.5 + 0.5) * w, y = (-v.y * 0.5 + 0.5) * h;
      const r = i === 0 ? (mob ? 19 : 25) : (mob ? 11 : 15);
      return { l: x - r, t: y - r, r: x + r, b: y + r };
    });
    obstacles.push(...nailProtect);

    const hit = (a, c) => a.l < c.r + 4 && a.r + 4 > c.l && a.t < c.b + 4 && a.b + 4 > c.t;
    const placed = [];
    const candidates = [[0, 0]];
    for (let dx = -240; dx <= 240; dx += 16) {
      for (let dy = -160; dy <= 160; dy += 12) {
        if (dx || dy) candidates.push([dx, dy]);
      }
    }
    candidates.sort((a, c) => (a[0] * a[0] + a[1] * a[1]) - (c[0] * c[0] + c[1] * c[1]));

    for (const e of this.lab.children) {
      const k = e.dataset.k;
      const pt = this.C[k];
      if (!pt) continue;
      const raw = LBL[k][this.lang] || LBL[k].en;
      const content = this.lang + ":" + raw;
      if (e.dataset.content !== content) {
        if (this.lang === "ja") e.innerHTML = rubyJa(raw); else e.textContent = raw;
        e.dataset.content = content;
      }
      p.copy(pt);
      if (this.A?.root) this.A.root.localToWorld(p);
      p.project(camera);
      if (p.z > 1) { e.style.display = "none"; continue; }
      e.style.display = "";
      const ew = e.offsetWidth, eh = e.offsetHeight;
      const [ox, oy] = off[k] || [0, 0];
      const px = (p.x * 0.5 + 0.5) * w + ox;
      const py = (-p.y * 0.5 + 0.5) * h + oy;
      let chosen = null;
      for (const [dx, dy] of candidates) {
        let x = px + dx - ew / 2, y = py + dy - eh / 2;
        x = Math.max(left, Math.min(w - ew - 8, x));
        y = Math.max(58, Math.min(bottom - eh, y));
        const box = { l: x, t: y, r: x + ew, b: y + eh };
        if (placed.some(c => hit(box, c)) || obstacles.some(c => hit(box, c))) continue;
        chosen = box;
        break;
      }
      if (!chosen) {
        // Relax the nail protection only if the visible area is very constrained.
        for (const [dx, dy] of candidates) {
          const x = Math.max(left, Math.min(w - ew - 8, px + dx - ew / 2));
          const y = Math.max(58, Math.min(bottom - eh, py + dy - eh / 2));
          const box = { l: x, t: y, r: x + ew, b: y + eh };
          if (!placed.some(c => hit(box, c)) && !(pr && hit(box, { l: pr.left, t: pr.top, r: pr.right, b: pr.bottom }))) {
            chosen = box; break;
          }
        }
      }
      if (chosen) {
        placed.push(chosen);
        e.style.left = chosen.l.toFixed(1) + "px";
        e.style.top = chosen.t.toFixed(1) + "px";
      }
    }
  }
}