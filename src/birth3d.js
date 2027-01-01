// Realistic 3D Female Pelvis + Full-Term Uterus, Placenta, Cervix, Birth Canal & Head-Down Baby.
// Uses BodyParts3D 4.0 (CC BY 4.0) bony pelvis meshes (public/models/birth-pelvis.bin:
// right hip bone FJ3152, left hip bone FJ3288, sacrum FJ3393) seated at true anatomical scale
// inside the semi-transparent female body, with procedural full-term uterus, placenta, umbilical cord,
// dilating cervix, birth canal, and flexed head-down baby.
// Chapter cues:
//   Ch.1: gentle uterine breathing & placenta/cord lifeline pulse
//   Ch.2: animated baby descent & pelvic rotation through the dilating cervix & birth canal
//   Ch.3: glowing low transverse ("bikini-line") C-section incision line on lower uterine segment
//   Ch.4: calm warm rose/teal postpartum recovery glow

import * as THREE from "three";
import { rubyJa } from "./vocab_beg.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const LBL = {
  uterus:   { en: "Uterus", "zh-TW": "子宮", id: "Rahim", ja: "子宮[しきゅう]", fr: "Utérus" },
  placenta: { en: "Placenta", "zh-TW": "胎盤", id: "Plasenta", ja: "胎盤[たいばん]", fr: "Placenta" },
  cervix:   { en: "Cervix", "zh-TW": "子宮頸", id: "Leher rahim", ja: "子宮頸管[しきゅうけいかん]", fr: "Col de l'utérus" },
  pelvis:   { en: "Pelvis (birth canal)", "zh-TW": "骨盆（產道）", id: "Panggul (jalan lahir)", ja: "骨盤[こつばん]（産道[さんどう]）", fr: "Bassin (filière)" },
  baby:     { en: "Baby", "zh-TW": "寶寶", id: "Bayi", ja: "赤[あか]ちゃん", fr: "Bébé" },
};

let bpPromise = null;
let bpCache = null;

function parsePelvisBin(buf) {
  const dv = new DataView(buf);
  const magic = String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3));
  if (magic !== "BPLV") throw new Error("bad birth-pelvis.bin magic");
  const count = dv.getUint32(8, true);
  const qmin = [0, 1, 2].map((i) => dv.getFloat32(12 + i * 4, true));
  const scale = [0, 1, 2].map((i) => dv.getFloat32(24 + i * 4, true));
  const size = [0, 1, 2].map((i) => dv.getFloat32(36 + i * 4, true));
  let off = 48;
  const parts = [];
  for (let i = 0; i < count; i++) {
    const pid = dv.getUint8(off);
    off += 4;
    const nv = dv.getUint32(off, true); off += 4;
    const ni = dv.getUint32(off, true); off += 4;
    const pos = new Float32Array(nv * 3);
    for (let v = 0; v < nv; v++) {
      pos[v * 3]     = qmin[0] + dv.getUint16(off, true) * scale[0]; off += 2;
      pos[v * 3 + 1] = qmin[1] + dv.getUint16(off, true) * scale[1]; off += 2;
      pos[v * 3 + 2] = qmin[2] + dv.getUint16(off, true) * scale[2]; off += 2;
    }
    const idx = new Uint16Array(ni);
    for (let k = 0; k < ni; k++) {
      idx[k] = dv.getUint16(off, true); off += 2;
    }
    parts.push({ pid, pos, idx });
  }
  return { parts, size };
}

function loadBpPelvis() {
  if (bpCache) return Promise.resolve(bpCache);
  if (!bpPromise) {
    bpPromise = fetch(import.meta.env.BASE_URL + "models/birth-pelvis.bin")
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((buf) => (buf ? (bpCache = parsePelvisBin(buf)) : null))
      .catch(() => null);
  }
  return bpPromise;
}

loadBpPelvis();

let fetusPromise = null;
let fetusCache = null;
function loadFetus() {
  if (fetusCache) return Promise.resolve(fetusCache);
  if (!fetusPromise) {
    fetusPromise = fetch(import.meta.env.BASE_URL + "models/birth-fetus.bin")
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((buf) => {
        if (!buf) return null;
        const dv = new DataView(buf);
        const magic = String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3));
        if (magic !== "BFET") return null;
        const nv = dv.getUint32(4, true), ni = dv.getUint32(8, true);
        const pos = new Float32Array(buf.slice(12, 12 + nv * 12));
        const idx = new Uint32Array(buf.slice(12 + nv * 12, 12 + nv * 12 + ni * 4));
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        geo.setIndex(new THREE.BufferAttribute(idx, 1));
        geo.computeVertexNormals();
        fetusCache = geo;
        return geo;
      })
      .catch(() => null);
  }
  return fetusPromise;
}
loadFetus();

export class Birth3D {
  constructor() {
    this.active = false;
    this.step = 0;
    this.lang = "en";
    this.t = 0;
    this.grp = null;
    this.lab = null;
    this.svg = null;
    this.saved = [];
    this.C = null;
    this.pelvisCenter = V(0, 0.88, 0.01);
    this.pelvisScale = 1;
    this.cues = {};
  }

  findPelvis(A) {
    const box = new THREE.Box3();
    for (const m of A?.organMeshes?.pelvis || []) {
      m.updateWorldMatrix(true, false);
      const b = new THREE.Box3().setFromObject(m);
      if (!b.isEmpty()) box.union(b);
    }
    if (!box.isEmpty()) {
      const center = box.getCenter(new THREE.Vector3());
      const sz = box.getSize(new THREE.Vector3());
      // Convert world center back into root-local coords
      if (A?.root) A.root.worldToLocal(center);
      return { center, width: Math.max(0.20, Math.min(0.34, sz.x)) };
    }
    return { center: V(0, 0.88, 0.01), width: 0.27 };
  }

  start(A, lang) {
    this.stop();
    this.A = A;
    this.lang = lang || "en";
    this.active = true;
    this.t = 0;

    const { center, width } = this.findPelvis(A);
    this.pelvisCenter = center.clone();
    this.pelvisWidth = width;
    this.pelvisScale = width / 0.2896;

    this.setGhost(A);
    this.buildScene(bpCache);

    if (!bpCache) {
      loadBpPelvis().then((bp) => {
        if (bp && this.active && this.A === A) this.buildScene(bp);
      });
    }
    if (!fetusCache) {
      loadFetus().then((g) => {
        if (g && this.active && this.A === A) this.buildScene(bpCache);
      });
    }
  }

  buildBaby(s) {
    const baby = new THREE.Group();
    const skinMat = new THREE.MeshPhysicalMaterial({
      color: 0xf3c3a5,
      roughness: 0.52,
      metalness: 0.0,
      clearcoat: 0.08,
      sheen: 0.25,
      sheenColor: new THREE.Color(0xffd8c4),
    });
    if (fetusCache) {
      const m = new THREE.Mesh(fetusCache, skinMat);
      m.scale.setScalar(s);
      baby.add(m);
    } else {
      // temporary placeholder until the smooth fetus mesh arrives
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.046 * s, 28, 22), skinMat);
      head.scale.set(0.95, 1.18, 1.0);
      head.position.set(-0.004 * s, -0.066 * s, 0.004 * s);
      baby.add(head);
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.042 * s, 24, 18), skinMat);
      body.scale.set(1.0, 1.55, 0.95);
      body.position.set(-0.012 * s, 0.045 * s, 0);
      baby.add(body);
    }
    // rotate so the fetal profile (back on -x, belly/limbs on +x) faces the camera (+z):
    // rotate -90 deg about Y maps +x -> +z
    baby.rotation.y = 0;
    const wrap = new THREE.Group();
    wrap.add(baby);
    wrap.userData.inner = baby;
    return wrap;
  }

  buildScene(bp) {
    if (this.grp) {
      this.grp.traverse((o) => { if (o.isMesh) o.geometry?.dispose?.(); });
      if (this.grp.parent) this.grp.parent.remove(this.grp);
    }

    const c = this.pelvisCenter;
    const s = this.pelvisScale;
    this.grp = new THREE.Group();
    this.A.root.add(this.grp);

    // 1. Real BodyParts3D Female Bony Pelvis (hip bones + sacrum) seated inside the torso
    const boneMat = new THREE.MeshPhysicalMaterial({
      color: 0xebe3d0,
      roughness: 0.42,
      metalness: 0.02,
      clearcoat: 0.12,
      side: THREE.DoubleSide,
    });
    const pelvisGrp = new THREE.Group();
    pelvisGrp.position.copy(c);
    if (bp?.parts?.length) {
      for (const part of bp.parts) {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(part.pos, 3));
        geo.setIndex(new THREE.BufferAttribute(part.idx, 1));
        geo.computeVertexNormals();
        const m = new THREE.Mesh(geo, boneMat);
        m.scale.setScalar(s);
        pelvisGrp.add(m);
      }
      // Subtle coccyx tip continuing the sacrum
      const coccyx = new THREE.Mesh(new THREE.ConeGeometry(0.010 * s, 0.026 * s, 10), boneMat);
      coccyx.position.set(0, -0.058 * s, -0.044 * s);
      coccyx.rotation.x = 0.45;
      pelvisGrp.add(coccyx);
    }
    this.grp.add(pelvisGrp);

    // 2. Full-Term Uterus (translucent muscular pear/ovoid shell rising naturally from pelvic inlet into abdomen)
    const uCenter = c.clone().add(V(0, 0.135 * s, 0.048 * s));
    const uMat = new THREE.MeshPhysicalMaterial({
      color: 0xfb7185,
      emissive: 0xbe123c,
      emissiveIntensity: 0.14,
      roughness: 0.35,
      clearcoat: 0.25,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const uGeo = new THREE.SphereGeometry(0.105 * s, 36, 28);
    uGeo.scale(0.96, 1.24, 0.86);
    const uterus = new THREE.Mesh(uGeo, uMat);
    uterus.position.copy(uCenter);
    uterus.renderOrder = 10;
    this.grp.add(uterus);

    // Subtle uterine rim silhouette so uterus boundary reads crisply
    const uRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.104 * s, 0.0022 * s, 10, 56),
      new THREE.MeshBasicMaterial({ color: 0xfda4af, transparent: true, opacity: 0.55, depthWrite: false }),
    );
    uRim.scale.set(0.96, 1.24, 1);
    uRim.position.copy(uCenter);
    this.grp.add(uRim);

    // 3. Placenta: thick disc curved to follow the INSIDE of the upper back/side uterine wall.
    // A flat disc tangent to the inner wall pokes through it, so the disc is a shell patch
    // whose outer face sits just inside the wall and whose inner face is ~2.5 cm inward.
    const rx = 0.105 * 0.96 * s, ry = 0.105 * 1.24 * s, rz = 0.105 * 0.86 * s;
    const dir = V(0.48, 0.58, -0.66).normalize();
    const nrm = V(dir.x / rx, dir.y / ry, dir.z / rz).normalize();
    const tmpAxis = Math.abs(nrm.y) < 0.9 ? V(0, 1, 0) : V(1, 0, 0);
    const lx = new THREE.Vector3().crossVectors(tmpAxis, nrm).normalize();
    const ly = new THREE.Vector3().crossVectors(nrm, lx).normalize();
    const thick = 0.025 * s;
    const angR = 0.92; // surface radius ~9 cm => disc about 18 cm across, as wide as fits inside this uterus
    const outerK = 0.978;
    const rings = 10, segs = 48;
    const pos = [];
    const idx = [];
    const pointOn = (u, v, inward) => {
      const ang = u * angR;
      const d = dir.clone().multiplyScalar(Math.cos(ang))
        .addScaledVector(lx, Math.sin(ang) * Math.cos(v))
        .addScaledVector(ly, Math.sin(ang) * Math.sin(v))
        .normalize();
      const outer = V(d.x * rx, d.y * ry, d.z * rz).multiplyScalar(outerK);
      const n = V(d.x / rx, d.y / ry, d.z / rz).normalize();
      return outer.addScaledVector(n, -inward);
    };
    const pushV = (p) => { pos.push(p.x, p.y, p.z); return pos.length / 3 - 1; };
    const outerIds = [], innerIds = [];
    for (let i = 0; i <= rings; i++) {
      const u = i / rings;
      for (let j = 0; j <= segs; j++) {
        const v = (j / segs) * Math.PI * 2;
        outerIds.push(pushV(pointOn(u, v, 0.0015 * s)));
        innerIds.push(pushV(pointOn(u, v, thick)));
      }
    }
    const stride = segs + 1;
    for (let i = 0; i < rings; i++) {
      for (let j = 0; j < segs; j++) {
        const a = i * stride + j, b = a + 1, c = a + stride, d = c + 1;
        // outer face
        idx.push(outerIds[a], outerIds[c], outerIds[b], outerIds[b], outerIds[c], outerIds[d]);
        // inner face, opposite winding
        idx.push(innerIds[a], innerIds[b], innerIds[c], innerIds[b], innerIds[d], innerIds[c]);
      }
    }
    // rim wall
    for (let j = 0; j < segs; j++) {
      const a = rings * stride + j, b = a + 1;
      idx.push(outerIds[a], innerIds[a], outerIds[b], outerIds[b], innerIds[a], innerIds[b]);
    }
    const placGeo = new THREE.BufferGeometry();
    placGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    placGeo.setIndex(idx);
    placGeo.computeVertexNormals();
    const placMat = new THREE.MeshPhysicalMaterial({
      color: 0xd6244a,
      emissive: 0x8f1233,
      emissiveIntensity: 0.28,
      roughness: 0.5,
      side: THREE.DoubleSide,
    });
    const placenta = new THREE.Mesh(placGeo, placMat);
    placenta.position.copy(uCenter);
    this.grp.add(placenta);

    const placCenter = pointOn(0, 0, thick * 0.5).add(uCenter);
    const placInner = pointOn(0, 0, thick + 0.004 * s).add(uCenter);

    const cordMat = new THREE.MeshStandardMaterial({
      color: 0x67e8f9,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.35,
      roughness: 0.35,
    });
    const cord = new THREE.Mesh(new THREE.BufferGeometry(), cordMat);
    this.grp.add(cord);
    this._cordMat = cordMat;
    this._placInner = placInner.clone();
    this._uCenter = uCenter.clone();
    this._uRadii = V(rx, ry, rz);

    // 4. Cervix (muscular ring at lower uterine pole) & Vaginal Birth Canal through pelvic outlet
    const cervixPos = c.clone().add(V(0, -0.006 * s, 0.016 * s));
    const cervixMat = new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0x9f1239,
      emissiveIntensity: 0.35,
      roughness: 0.4,
    });
    const cervix = new THREE.Mesh(new THREE.TorusGeometry(0.024 * s, 0.0065 * s, 14, 36), cervixMat);
    cervix.rotation.x = Math.PI / 2 + 0.18;
    cervix.position.copy(cervixPos);
    this.grp.add(cervix);

    const canalCurve = new THREE.CatmullRomCurve3([
      cervixPos.clone(),
      c.clone().add(V(0, -0.042 * s, 0.010 * s)),
      c.clone().add(V(0, -0.082 * s, 0.018 * s)),
    ]);
    const canal = new THREE.Mesh(
      new THREE.TubeGeometry(canalCurve, 18, 0.024 * s, 16, false),
      new THREE.MeshPhysicalMaterial({ color: 0xfda4af, transparent: true, opacity: 0.36, side: THREE.DoubleSide, depthWrite: false }),
    );
    this.grp.add(canal);

    // 5. Head-Down Baby seated inside the uterus & pelvic inlet
    const baby = this.buildBaby(s);
    const babyBase = uCenter.clone().add(V(0.004 * s, -0.078 * s, 0.004 * s));
    baby.position.copy(babyBase);
    this.grp.add(baby);

    // 6. Ch.3 Cue: Glowing Low Transverse ("Bikini-Line") C-Section Incision Line on lower anterior uterine segment
    const incCurve = new THREE.CatmullRomCurve3([
      c.clone().add(V(-0.056 * s, 0.048 * s, 0.106 * s)),
      c.clone().add(V(0, 0.040 * s, 0.118 * s)),
      c.clone().add(V(0.056 * s, 0.048 * s, 0.106 * s)),
    ]);
    const incision = new THREE.Mesh(
      new THREE.TubeGeometry(incCurve, 20, 0.0042 * s, 10, false),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.0, depthTest: false }),
    );
    incision.renderOrder = 30;
    this.grp.add(incision);

    // 7. Ch.4 Cue: Calm warm rose/teal recovery halo
    const calm = new THREE.Mesh(
      new THREE.TorusGeometry(0.155 * s, 0.0038 * s, 10, 56),
      new THREE.MeshBasicMaterial({ color: 0x5eead4, transparent: true, opacity: 0.0, depthWrite: false }),
    );
    calm.rotation.x = Math.PI / 2 - 0.15;
    calm.position.copy(c).add(V(0, 0.05 * s, 0.03 * s));
    this.grp.add(calm);

    this.cues = { uterus, uRim, placenta, cord, cervix, baby, babyBase, incision, calm, s };
    this.updateCord();

    // 5 anatomical label anchors in root-local coordinates
    this.C = {
      uterus:   uCenter.clone().add(V(-0.095 * s, 0.048 * s, 0.02 * s)),
      placenta: placCenter.clone(),
      cervix:   cervixPos.clone(),
      pelvis:   c.clone().add(V(0.125 * s, -0.015 * s, 0.01 * s)),
      baby:     babyBase.clone().add(V(-0.015 * s, -0.035 * s, 0.035 * s)),
    };

    if (!this.lab) {
      this.lab = document.createElement("div");
      this.lab.id = "birth3d-labels";
      document.body.appendChild(this.lab);
      for (const k2 of Object.keys(LBL)) {
        const e = document.createElement("div");
        e.className = "hem3d-lbl birth";
        e.dataset.k = k2;
        this.lab.appendChild(e);
      }
      this.svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      this.svg.id = "birth3d-leaders";
      this.svg.setAttribute("class", "hem3d-leaders");
      this.svg.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:20;";
      document.body.appendChild(this.svg);
      for (const k2 of Object.keys(LBL)) {
        const ln = document.createElementNS("http://www.w3.org/2000/svg", "line");
        ln.dataset.k = k2;
        ln.setAttribute("stroke", "rgba(253, 164, 175, 0.78)");
        ln.setAttribute("stroke-width", "1.35");
        this.svg.appendChild(ln);
      }
    }
    this.setLang(this.lang);
    this.setStep(this.step);
    if (!this._onResize) {
      this._onResize = () => this.updateLabels();
      window.addEventListener("resize", this._onResize);
    }
  }

  setGhost(A) {
    this.saved = [];
    const seen = new Set();
    const fade = (meshes, opacity) => {
      for (const m of meshes || []) {
        if (!m || seen.has(m)) continue;
        seen.add(m);
        const mats = Array.isArray(m.material) ? m.material : [m.material];
        for (const mt of mats) {
          if (!mt) continue;
          this.saved.push({ m: mt, t: mt.transparent, o: mt.opacity, dw: mt.depthWrite, v: m.visible, mesh: m });
          mt.transparent = true;
          mt.opacity = opacity;
          mt.depthWrite = false;
          mt.needsUpdate = true;
        }
      }
    };
    const hide = (meshes) => {
      for (const m of meshes || []) {
        if (!m || seen.has(m)) continue;
        seen.add(m);
        this.saved.push({ mesh: m, v: m.visible });
        m.visible = false;
      }
    };
    // Semi-transparent female body contour; hide procedural pelvis/uterus so real BodyParts3D pelvis + pregnant uterus take over cleanly
    fade(A.skinMeshes, 0.14);
    fade(A.organMeshes?.spine, 0.25);
    hide(A.organMeshes?.pelvis);
    hide(A.organMeshes?.uterus);
    hide(A.organMeshes?.cervixVagina);
    hide(A.organMeshes?.bladder);
  }

  setLang(lang) {
    this.lang = lang || "en";
    if (!this.lab) return;
    for (const k of Object.keys(LBL)) {
      const el = this.lab.querySelector(`[data-k="${k}"]`);
      if (!el) continue;
      const txt = LBL[k][this.lang] || LBL[k].en;
      if (this.lang === "ja") el.innerHTML = rubyJa(txt);
      else el.textContent = txt;
    }
  }

  framing(mini = false) {
    const c = this.pelvisCenter || V(0, 0.88, 0.01);
    const s = this.pelvisScale || 1;
    const mob = window.innerWidth <= 900;
    const dist = (mob ? (mini ? 0.62 : 0.78) : (mini ? 0.56 : 0.66)) * s;
    const tgt = c.clone().add(V(0, (mob ? (mini ? 0.05 : -0.10) : 0.07) * s, 0.03 * s));
    const pos = tgt.clone().add(V(Math.sin(0.26) * dist, 0.04 * s, Math.cos(0.26) * dist));
    return { pos, target: tgt, tgt };
  }

  updateCord() {
    const cord = this.cues?.cord;
    const baby = this.cues?.baby;
    if (!cord || !baby || !this._placInner) return;
    const s = this.cues.s;
    // baby's belly/navel in baby-local coords (front of torso, +x before the profile rotation)
    const bellyLocal = V(0.034 * s, 0.018 * s, 0.012 * s);
    const belly = baby.localToWorld(bellyLocal.clone());
    this.grp.worldToLocal(belly);
    const a = this._placInner;
    // stay in front of the baby (+z) and inside the uterus, from the placenta's inner face to the belly
    const mid1 = a.clone().lerp(belly, 0.28);
    mid1.z = this._uCenter.z + 0.055 * s;
    mid1.x = Math.min(mid1.x, this._uCenter.x + 0.055 * s);
    const mid2 = a.clone().lerp(belly, 0.62);
    mid2.z = this._uCenter.z + 0.062 * s;
    const mid3 = belly.clone().add(V(0.006 * s, 0.020 * s, 0.040 * s));
    const curve = new THREE.CatmullRomCurve3([a.clone(), mid1, mid2, mid3, belly]);
    const geo = new THREE.TubeGeometry(curve, 48, 0.0075 * s, 10, false);
    cord.geometry.dispose();
    cord.geometry = geo;
  }

  setStep(idx) {
    this.step = Math.max(0, Math.min(11, idx | 0));
    if (!this.active || !this.cues?.baby) return;
    const ch = Math.floor(this.step / 3); // 0=Ch1, 1=Ch2, 2=Ch3, 3=Ch4
    this.cues.incision.material.opacity = ch === 2 ? 0.92 : 0.0;
    this.cues.calm.material.opacity = ch === 3 ? 0.55 : 0.0;
    if (ch !== 1) {
      this.cues.baby.position.copy(this.cues.babyBase);
      this.cues.baby.rotation.set(0, 0, 0);
      this.cues.cervix.scale.setScalar(1.0);
    }
  }

  rebuild(A) {
    if (!this.active) return;
    const st = this.step, lg = this.lang;
    this.start(A, lg);
    this.setStep(st);
  }

  update(dt, cam, lang) {
    if (!this.active || !this.cues?.baby) return;
    if (lang && lang !== this.lang) this.setLang(lang);
    if (cam) this._cam = cam;
    this.t += dt;
    const ch = Math.floor(this.step / 3);
    const pulse = 0.5 + 0.5 * Math.sin(this.t * 2.6);
    const s = this.cues.s;

    if (ch === 0) {
      this.cues.uterus.scale.setScalar(1 + 0.018 * pulse);
      this.cues.placenta.material.emissiveIntensity = 0.22 + 0.35 * pulse;
      this.cues.cord.material.emissiveIntensity = 0.25 + 0.45 * pulse;
    } else if (ch === 1) {
      const prog = 0.5 - 0.5 * Math.cos(this.t * 1.15);
      this.cues.baby.position.set(
        this.cues.babyBase.x,
        this.cues.babyBase.y - prog * 0.068 * s,
        this.cues.babyBase.z + prog * 0.010 * s,
      );
      this.cues.baby.rotation.y = prog * 0.65;
      this.cues.cervix.scale.setScalar(1.0 + prog * 0.85);
      this.cues.uterus.scale.set(1 - 0.02 * prog, 1 - 0.03 * prog, 1 - 0.02 * prog);
      this.updateCord();
    } else if (ch === 2) {
      this.cues.incision.material.opacity = 0.55 + 0.45 * pulse;
      this.cues.incision.scale.setScalar(1 + 0.03 * pulse);
    } else {
      this.cues.calm.material.opacity = 0.32 + 0.28 * pulse;
      this.cues.calm.scale.setScalar(1 + 0.03 * pulse);
    }

    this.updateLabels(cam || this._cam);
  }

  updateLabels(camArg) {
    const cam = camArg || this._cam || this.A?.camera;
    if (!this.active || !this.lab || !cam || !this.C) return;
    const W = window.innerWidth, H = window.innerHeight;
    const mob = W <= 900;
    const safeTop = mob ? 56 : 66;
    const safeBot = mob ? H * 0.35 : H - 96;
    const safeLeft = mob ? 56 : 385;
    const safeRight = mob ? W - 78 : W - 545;

    const off = mob ? {
      uterus:   [-74, -46],
      placenta: [ 72, -46],
      baby:     [-76,   6],
      pelvis:   [ 74,  18],
      cervix:   [-68,  48],
    } : {
      uterus:   [-96, -54],
      placenta: [ 96, -54],
      baby:     [-96,   6],
      pelvis:   [ 98,  26],
      cervix:   [-86,  62],
    };

    const proj = (worldPt) => {
      const p = worldPt.clone().project(cam);
      return { x: (p.x * 0.5 + 0.5) * W, y: (-p.y * 0.5 + 0.5) * H };
    };

    const placed = [];
    for (const k of Object.keys(LBL)) {
      const el = this.lab.querySelector(`[data-k="${k}"]`);
      const ln = this.svg?.querySelector(`[data-k="${k}"]`);
      if (!el) continue;
      const wp = this.C[k].clone();
      this.A.root.localToWorld(wp);
      const sp = proj(wp);
      const [ox, oy] = off[k];
      const w = el.offsetWidth || 68;
      const h = el.offsetHeight || 22;
      let bx = Math.max(safeLeft, Math.min(safeRight, sp.x + ox));
      let by = Math.max(safeTop, Math.min(safeBot, sp.y + oy));
      for (const p of placed) {
        const dx = Math.abs(bx - p.x), dy = Math.abs(by - p.y);
        const minX = (w + p.w) / 2 + 8, minY = (h + p.h) / 2 + 6;
        if (dx < minX && dy < minY) {
          by = Math.min(safeBot, p.y + minY + 2);
        }
      }
      placed.push({ x: bx, y: by, w, h });
      el.style.left = `${bx}px`;
      el.style.top = `${by}px`;
      if (ln) {
        ln.setAttribute("x1", sp.x.toFixed(1));
        ln.setAttribute("y1", sp.y.toFixed(1));
        ln.setAttribute("x2", bx.toFixed(1));
        ln.setAttribute("y2", by.toFixed(1));
      }
    }
  }

  stop() {
    this.active = false;
    if (this._onResize) {
      window.removeEventListener("resize", this._onResize);
      this._onResize = null;
    }
    if (this.grp) {
      this.grp.parent?.remove(this.grp);
      this.grp.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
      });
      this.grp = null;
    }
    if (this.lab) { this.lab.remove(); this.lab = null; }
    if (this.svg) { this.svg.remove(); this.svg = null; }
    if (this.saved?.length) {
      for (const st of this.saved) {
        if (st.m) {
          st.m.transparent = st.t;
          st.m.opacity = st.o;
          st.m.depthWrite = st.dw;
          st.m.needsUpdate = true;
        }
        if (st.mesh && st.v !== undefined) st.mesh.visible = st.v;
      }
      this.saved = [];
    }
  }
}
