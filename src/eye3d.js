// Realistic 3D Right Eye inside the orbit + ×3 magnified sagittal cross-section inset.
// Uses BodyParts3D (CC BY 4.0) right-eye anatomical meshes (public/models/eye-right.bin:
// sclera FJ1368, cornea FJ1340, iris FJ1348, lens FJ1356, retina FJ1367, optic nerve FJ1819)
// with procedural macula/fovea, optic disc & cup, Schlemm's canal / drainage angle,
// and an immediate procedural eye fallback while the binary loads.
// Chapter cues:
//   Ch.1: light rays focusing through cornea & lens onto the retina/macula
//   Ch.2: drainage angle pulsing amber + pressure glow on optic nerve head (enlarging cup)
//   Ch.3: yellow drusen dots + red leaky vessels under the macula
//   Ch.4: calm teal healthy glow

import * as THREE from "three";
import { rubyJa } from "./vocab_beg.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const MAG_LBL = { "zh-TW": "×3 剖面放大", en: "×3 Cross-Section", id: "×3 Potongan", ja: "×3 断面拡大", fr: "×3 Coupe" };
const LBL = {
  cornea: { en: "Cornea", "zh-TW": "角膜", id: "Kornea", ja: "角膜[かくまく]", fr: "Cornée" },
  lens:   { en: "Lens", "zh-TW": "水晶體", id: "Lensa", ja: "水晶体[すいしょうたい]", fr: "Cristallin" },
  retina: { en: "Retina", "zh-TW": "視網膜", id: "Retina", ja: "網膜[もうまく]", fr: "Rétine" },
  macula: { en: "Macula", "zh-TW": "黃斑部", id: "Makula", ja: "黄斑部[おうはんぶ]", fr: "Macula" },
  optic:  { en: "Optic nerve", "zh-TW": "視神經", id: "Saraf optik", ja: "視神経[ししんけい]", fr: "Nerf optique" },
};

const MAG = 3.0;
const INSET_R = 0.025; // callout disc radius (m) before screen scaling

// Cached BodyParts3D right-eye binary loader
let bpPromise = null;
let bpCache = null;

function parseEyeBin(buf) {
  const dv = new DataView(buf);
  const magic = String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3));
  if (magic !== "BEYE") throw new Error("bad eye-right.bin magic");
  const count = dv.getUint32(8, true);
  const qmin = [0, 1, 2].map((i) => dv.getFloat32(12 + i * 4, true));
  const scale = [0, 1, 2].map((i) => dv.getFloat32(24 + i * 4, true));
  const radius = dv.getFloat32(36, true);
  let off = 40;
  const parts = {};
  const names = ["sclera", "cornea", "iris", "lens", "retina", "optic"];
  for (let i = 0; i < count; i++) {
    const pid = dv.getUint8(off);
    off += 4;
    const nv = dv.getUint32(off, true), ni = dv.getUint32(off + 4, true);
    off += 8;
    const pos = new Float32Array(nv * 3);
    for (let k = 0; k < nv * 3; k++) pos[k] = qmin[k % 3] + dv.getUint16(off + k * 2, true) * scale[k % 3];
    off += nv * 6;
    off = (off + 3) & ~3;
    const idx = new Uint16Array(ni);
    for (let k = 0; k < ni; k++) idx[k] = dv.getUint16(off + k * 2, true);
    off += ni * 2;
    off = (off + 3) & ~3;
    parts[names[pid] || ("p" + pid)] = { pos, idx };
  }
  return { parts, radius };
}

function loadBpEye() {
  if (bpCache) return Promise.resolve(bpCache);
  if (!bpPromise) {
    bpPromise = fetch(import.meta.env.BASE_URL + "models/eye-right.bin")
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((b) => { if (b) bpCache = parseEyeBin(b); return bpCache; })
      .catch(() => null);
  }
  return bpPromise;
}

function makeGeo(part, cutaway = false, clipZMin = -1) {
  const { pos, idx } = part;
  let useIdx = idx;
  if (cutaway || clipZMin > -0.5) {
    const kept = [];
    for (let i = 0; i < idx.length; i += 3) {
      const a = idx[i], b = idx[i + 1], c = idx[i + 2];
      const mx = (pos[a * 3] + pos[b * 3] + pos[c * 3]) / 3;
      const mz = (pos[a * 3 + 2] + pos[b * 3 + 2] + pos[c * 3 + 2]) / 3;
      if ((!cutaway || mx >= -0.0005) && mz >= clipZMin) kept.push(a, b, c);
    }
    useIdx = new Uint16Array(kept);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setIndex(new THREE.BufferAttribute(useIdx, 1));
  g.computeVertexNormals();
  return g;
}

loadBpEye();

export class Eye3D {
  constructor() {
    this.active = false;
    this.step = 0;
    this.lang = "en";
    this.t = 0;
    this.grp = null;
    this.lab = null;
    this.magEl = null;
    this.saved = [];
    this.C = null;
    this.k = 1;
    this.eyePos = V(-0.03, 1.624, 0.068);
    this.eyeR = 0.0125;
    this.inset = null;
    this.insetDisc = null;
    this.insetFrame = null;
    this.insetLead = null;
    this.insetScreen = null;
    this.cues = { rays: [], drain: [], cup: [], nerveGlow: [], drusen: [], vessels: [], calm: [] };
  }

  labelText(k) {
    const s = LBL[k]?.[this.lang] || LBL[k]?.en || k;
    return this.lang === "ja" ? rubyJa(s) : s;
  }

  // Locate the real right eyeball center & radius inside the orbit (works for male & female)
  findRightEye(A) {
    const ms = A.organMeshes?.eyeball || [];
    const box = new THREE.Box3();
    const p = new THREE.Vector3();
    let count = 0;
    for (const m of ms) {
      m.updateWorldMatrix(true, false);
      const pos = m.geometry?.attributes?.position;
      if (!pos) continue;
      for (let i = 0; i < pos.count; i++) {
        p.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld);
        A.root.worldToLocal(p);
        if (p.x < -0.005) { box.expandByPoint(p); count++; }
      }
    }
    if (count > 10) {
      const c = box.getCenter(new THREE.Vector3());
      const sz = box.getSize(new THREE.Vector3());
      return { center: c, r: Math.max(0.010, Math.min(0.015, (sz.x + sz.y + sz.z) / 6)) };
    }
    return { center: V(-0.03, 1.624, 0.068), r: 0.0125 };
  }

  setGhost(A) {
    this.restore();
    const saveMat = (m) => {
      if (!m || m.userData._eyeSaved) return;
      if (m.isShaderMaterial && m.uniforms?.uOpacity) {
        this.saved.push({ m, shader: true, op: m.uniforms.uOpacity.value });
      } else {
        this.saved.push({ m, shader: false, op: m.opacity, tr: m.transparent, dw: m.depthWrite });
      }
      m.userData._eyeSaved = true;
    };
    const ghost = (key, op) => {
      for (const mesh of A.organMeshes?.[key] || []) {
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        for (const m of mats) {
          saveMat(m);
          if (m.isShaderMaterial && m.uniforms?.uOpacity) m.uniforms.uOpacity.value = op;
          else { m.transparent = true; m.opacity = op; m.depthWrite = false; m.needsUpdate = true; }
        }
      }
    };
    ghost("skin", 0.16);
    ghost("skull", 0.14);
    ghost("cerebrum", 0.42);
    // Hide the basic placeholder eye meshes while our detailed anatomical right eye is shown
    for (const key of ["eyeball", "iris", "opticNerve"]) {
      for (const mesh of A.organMeshes?.[key] || []) {
        this.saved.push({ mesh, vis: mesh.visible });
        mesh.visible = false;
      }
    }
  }

  restore() {
    for (const s of this.saved) {
      if (s.mesh) { s.mesh.visible = s.vis; continue; }
      if (s.shader) { s.m.uniforms.uOpacity.value = s.op; }
      else { s.m.opacity = s.op; s.m.transparent = s.tr; s.m.depthWrite = s.dw; s.m.needsUpdate = true; }
      delete s.m.userData._eyeSaved;
    }
    this.saved = [];
  }

  // Build either the in-situ right eye (cutaway=false) or the sagittal cutaway cross-section (cutaway=true)
  buildEyeModel(R, cutaway, bp) {
    const g = new THREE.Group();
    const s = bp ? R / bp.radius : 1;

    const mkMat = (opts) => new THREE.MeshPhysicalMaterial({
      roughness: 0.35, metalness: 0, ...opts,
      ...(cutaway ? { depthTest: false, depthWrite: false, transparent: true } : {}),
    });

    if (bp && bp.parts.sclera) {
      // BodyParts3D anatomical meshes
      const scMat = mkMat({ color: 0xe2e8f0, roughness: 0.35, clearcoat: 0.3, transparent: true, opacity: cutaway ? 0.82 : 0.28, side: THREE.DoubleSide, depthWrite: false });
      const sc = new THREE.Mesh(makeGeo(bp.parts.sclera, cutaway), scMat);
      sc.scale.setScalar(s);
      sc.renderOrder = 37;
      g.add(sc);

      if (bp.parts.retina) {
        const rtMat = mkMat({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.28, roughness: 0.45, transparent: true, opacity: cutaway ? 0.94 : 0.72, side: THREE.DoubleSide });
        const rt = new THREE.Mesh(makeGeo(bp.parts.retina, cutaway), rtMat);
        rt.scale.setScalar(s);
        rt.renderOrder = 38;
        g.add(rt);
      }
      if (bp.parts.optic) {
        const opMat = mkMat({ color: 0xfef08a, emissive: 0xca8a04, emissiveIntensity: 0.2, roughness: 0.45, opacity: 0.96 });
        const op = new THREE.Mesh(makeGeo(bp.parts.optic, false, cutaway ? -0.020 : -1), opMat);
        op.scale.setScalar(s);
        op.renderOrder = 38;
        g.add(op);
      }
      if (bp.parts.iris) {
        const irMat = mkMat({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.2, roughness: 0.38, transparent: true, opacity: cutaway ? 0.96 : 0.9, side: THREE.DoubleSide });
        const ir = new THREE.Mesh(makeGeo(bp.parts.iris, cutaway), irMat);
        ir.scale.setScalar(s);
        ir.renderOrder = 39;
        g.add(ir);
      }
      if (bp.parts.lens) {
        const lnMat = mkMat({ color: 0xe0f2fe, emissive: 0x38bdf8, emissiveIntensity: 0.28, roughness: 0.1, clearcoat: 1, transparent: true, opacity: 0.88, side: THREE.DoubleSide });
        const ln = new THREE.Mesh(makeGeo(bp.parts.lens, false), lnMat);
        ln.scale.setScalar(s);
        ln.renderOrder = 39;
        g.add(ln);
      }
      if (bp.parts.cornea) {
        const coMat = mkMat({ color: 0x7dd3fc, roughness: 0.08, clearcoat: 1, transparent: true, opacity: cutaway ? 0.45 : 0.42, side: THREE.DoubleSide, depthWrite: false });
        const co = new THREE.Mesh(makeGeo(bp.parts.cornea, cutaway), coMat);
        co.scale.setScalar(s);
        co.renderOrder = 39;
        g.add(co);
      }
    } else {
      // Careful procedural anatomical fallback (true scale R)
      const phiStart = cutaway ? -Math.PI / 2 : 0;
      const phiLen = cutaway ? Math.PI : Math.PI * 2;
      const sc = new THREE.Mesh(
        new THREE.SphereGeometry(R, 32, 24, phiStart, phiLen),
        mkMat({ color: 0xf1efe8, roughness: 0.25, clearcoat: 0.6, transparent: true, opacity: cutaway ? 0.9 : 0.4, side: THREE.DoubleSide, depthWrite: false }),
      );
      g.add(sc);
      const co = new THREE.Mesh(
        new THREE.SphereGeometry(R * 0.62, 24, 18, phiStart, phiLen),
        mkMat({ color: 0xbae6fd, roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false }),
      );
      co.position.z = R * 0.56;
      g.add(co);
      const ir = new THREE.Mesh(
        new THREE.RingGeometry(R * 0.22, R * 0.52, 32, 1, cutaway ? -Math.PI / 2 : 0, cutaway ? Math.PI : Math.PI * 2),
        mkMat({ color: 0x0ea5e9, side: THREE.DoubleSide, opacity: 0.92 }),
      );
      ir.position.z = R * 0.78;
      g.add(ir);
      const ln = new THREE.Mesh(
        new THREE.SphereGeometry(R * 0.38, 24, 16),
        mkMat({ color: 0xe0f2fe, emissive: 0x38bdf8, emissiveIntensity: 0.16, opacity: 0.82 }),
      );
      ln.scale.set(1, 1, 0.52);
      ln.position.z = R * 0.58;
      g.add(ln);
      const rt = new THREE.Mesh(
        new THREE.SphereGeometry(R * 0.88, 28, 20, phiStart, phiLen),
        mkMat({ color: 0xfb923c, emissive: 0xea580c, emissiveIntensity: 0.18, opacity: cutaway ? 0.88 : 0.6, side: THREE.DoubleSide }),
      );
      g.add(rt);
      const nerveCurve = new THREE.CatmullRomCurve3([
        V(R * 0.18, 0.0005, -R * 0.9),
        V(R * 0.85, R * 0.22, -R * 1.9),
        V(R * 1.9, R * 0.45, -R * 3.1),
      ]);
      const op = new THREE.Mesh(
        new THREE.TubeGeometry(nerveCurve, 20, R * 0.16, 12, false),
        mkMat({ color: 0xfef08a, emissive: 0xca8a04, emissiveIntensity: 0.15, opacity: 0.95 }),
      );
      g.add(op);
    }

    // Vitreous cavity subtle tint (inset only so interior reads clearly)
    if (cutaway) {
      const vit = new THREE.Mesh(
        new THREE.SphereGeometry(R * 0.84, 24, 18, -Math.PI / 2, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0x0c4a6e, transparent: true, opacity: 0.22, side: THREE.BackSide, depthTest: false, depthWrite: false }),
      );
      g.add(vit);
    }

    // Macula / fovea golden spot on the posterior pole (visual axis: x=0, y=0, z=-0.84R)
    const macula = new THREE.Mesh(
      new THREE.SphereGeometry(R * 0.16, 16, 12),
      new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.95, depthTest: !cutaway, depthWrite: false }),
    );
    macula.scale.set(1, 1, 0.35);
    macula.position.set(-R * 0.04, 0, -R * 0.83);
    g.add(macula);

    // Optic disc & cup (slightly nasal +X to macula, where optic nerve exits)
    const discPos = V(R * 0.24, R * 0.04, -R * 0.80);
    const disc = new THREE.Mesh(
      new THREE.SphereGeometry(R * 0.14, 16, 12),
      new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.92, depthTest: !cutaway, depthWrite: false }),
    );
    disc.scale.set(1, 1, 0.4);
    disc.position.copy(discPos);
    g.add(disc);

    // Optic cup (enlarges & glows red-amber in Ch.2 glaucoma!)
    const cup = new THREE.Mesh(
      new THREE.SphereGeometry(R * 0.075, 16, 12),
      new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.0, depthTest: !cutaway, depthWrite: false }),
    );
    cup.position.copy(discPos).add(V(0, 0, R * 0.02));
    g.add(cup);
    this.cues.cup.push(cup);

    // Pressure glow halo around optic nerve head (Ch.2)
    const nGlow = new THREE.Mesh(
      new THREE.SphereGeometry(R * 0.30, 18, 14),
      new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.0, depthTest: !cutaway, depthWrite: false }),
    );
    nGlow.position.copy(discPos).add(V(R * 0.05, 0, -R * 0.1));
    g.add(nGlow);
    this.cues.nerveGlow.push(nGlow);

    // Schlemm's canal / drainage angle ring at the iris root (pulses amber in Ch.2)
    const drain = new THREE.Mesh(
      new THREE.TorusGeometry(R * 0.50, R * 0.048, 10, 40, cutaway ? Math.PI : Math.PI * 2),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.35, depthTest: !cutaway, depthWrite: false }),
    );
    drain.rotation.z = cutaway ? -Math.PI / 2 : 0;
    drain.position.set(0, 0, R * 0.80);
    g.add(drain);
    this.cues.drain.push(drain);

    // Ch.1: Light rays entering cornea & focusing through lens onto macula
    const rayGroup = new THREE.Group();
    const rayMat = new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.78, depthTest: !cutaway, depthWrite: false });
    const rayOffsets = [
      [0, R * 0.24],
      [0, 0],
      [0, -R * 0.24],
    ];
    for (const [rx, ry] of rayOffsets) {
      const pts = [
        V(rx, ry, R * 1.65),
        V(rx * 0.85, ry * 0.78, R * 0.92),
        V(rx * 0.45, ry * 0.45, R * 0.58),
        V(-R * 0.04, 0, -R * 0.82),
      ];
      const curve = new THREE.CatmullRomCurve3(pts);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 18, R * 0.022, 6, false), rayMat.clone());
      rayGroup.add(tube);
    }
    g.add(rayGroup);
    this.cues.rays.push(rayGroup);

    // Ch.3: Yellow drusen dots + red leaky vessels under the macula
    const drusenGroup = new THREE.Group();
    const dOffsets = [
      [-0.08, 0.07], [0.02, 0.09], [-0.11, -0.04], [0.04, -0.06], [-0.03, 0.01], [-0.09, 0.02], [0.06, 0.03],
    ];
    for (const [dx, dy] of dOffsets) {
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(R * 0.038, 10, 8),
        new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.95, depthTest: !cutaway, depthWrite: false }),
      );
      dot.position.set(dx * R, dy * R, -R * 0.80);
      drusenGroup.add(dot);
    }
    drusenGroup.visible = false;
    g.add(drusenGroup);
    this.cues.drusen.push(drusenGroup);

    const vesselGroup = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const a = (i - 1) * 0.5;
      const c = new THREE.CatmullRomCurve3([
        V((-0.16 + i * 0.08) * R, (-0.10 + i * 0.04) * R, -R * 0.84),
        V((-0.07 + a * 0.05) * R, (0.04 - i * 0.03) * R, -R * 0.79),
        V((0.02 + a * 0.06) * R, (-0.05 + i * 0.06) * R, -R * 0.81),
      ]);
      const vMesh = new THREE.Mesh(
        new THREE.TubeGeometry(c, 16, R * 0.024, 6, false),
        new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.92, depthTest: !cutaway, depthWrite: false }),
      );
      vesselGroup.add(vMesh);
    }
    vesselGroup.visible = false;
    g.add(vesselGroup);
    this.cues.vessels.push(vesselGroup);

    // Ch.4: Calm teal healthy glow ring around the eye
    const calm = new THREE.Mesh(
      new THREE.TorusGeometry(R * 1.18, R * 0.038, 10, 48),
      new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.55, depthTest: !cutaway, depthWrite: false }),
    );
    calm.rotation.y = Math.PI / 2;
    calm.visible = false;
    g.add(calm);
    this.cues.calm.push(calm);

    if (cutaway) {
      g.traverse((o) => { if (o.isMesh && !o.renderOrder) o.renderOrder = 41; });
    }
    return g;
  }

  start(A, lang) {
    this.stop();
    this.A = A;
    this.lang = lang || "en";
    this.active = true;
    this.t = 0;

    const { center, r } = this.findRightEye(A);
    this.eyePos = center.clone();
    this.eyeR = r;
    this.k = r / 0.0125;

    this.setGhost(A);
    this.buildScene(bpCache);

    // If BodyParts3D binary isn't cached yet, fetch it and upgrade smoothly once ready
    if (!bpCache) {
      loadBpEye().then((bp) => {
        if (bp && this.active && this.A === A) this.buildScene(bp);
      });
    }
  }

  buildScene(bp) {
    if (this.grp) {
      this.grp.traverse((o) => { if (o.isMesh) o.geometry?.dispose?.(); });
      if (this.grp.parent) this.grp.parent.remove(this.grp);
    }
    this.cues = { rays: [], drain: [], cup: [], nerveGlow: [], drusen: [], vessels: [], calm: [] };

    const R = this.eyeR;
    const c = this.eyePos;
    this.grp = new THREE.Group();
    this.A.root.add(this.grp);

    // 1. In-situ realistic right eye seated directly inside the right orbit
    const mainEye = this.buildEyeModel(R, false, bp);
    mainEye.position.copy(c);
    this.grp.add(mainEye);

    // 2. Magnified ×3 sagittal cross-section inset (camera-facing callout disc + leader line)
    const inset = new THREE.Group();
    const cutEye = this.buildEyeModel(R, true, bp);
    inset.add(cutEye);
    inset.scale.setScalar(MAG * 0.56);
    this.grp.add(inset);
    this.inset = inset;

    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(INSET_R * this.k, 64),
      new THREE.MeshBasicMaterial({ color: 0x061524, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false, depthTest: false }),
    );
    disc.renderOrder = 36;
    this.grp.add(disc);
    this.insetDisc = disc;

    const frame = new THREE.Mesh(
      new THREE.RingGeometry(INSET_R * this.k, INSET_R * this.k + 0.0011 * this.k, 72),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.92, side: THREE.DoubleSide, depthWrite: false, depthTest: false }),
    );
    frame.renderOrder = 40;
    this.grp.add(frame);
    this.insetFrame = frame;

    const leadGeo = new THREE.BufferGeometry();
    leadGeo.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0], 3));
    const lead = new THREE.Line(
      leadGeo,
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85, depthWrite: false, depthTest: false }),
    );
    lead.renderOrder = 40;
    lead.frustumCulled = false;
    this.grp.add(lead);
    this.insetLead = lead;

    // 5 anatomical label anchors in root-local coordinates around the real right eye
    this.C = {
      cornea: c.clone().add(V(0, 0, R * 1.15)),
      lens:   c.clone().add(V(0, R * 0.15, R * 0.55)),
      retina: c.clone().add(V(-R * 0.45, R * 0.55, -R * 0.55)),
      macula: c.clone().add(V(-R * 0.05, -R * 0.08, -R * 0.85)),
      optic:  c.clone().add(V(R * 1.0, R * 0.25, -R * 2.1)),
    };

    if (!this.lab) {
      this.lab = document.createElement("div");
      this.lab.id = "eye3d-labels";
      document.body.appendChild(this.lab);
      for (const k2 of Object.keys(LBL)) {
        const e = document.createElement("div");
        e.className = "hem3d-lbl eye";
        e.dataset.k = k2;
        this.lab.appendChild(e);
      }
      const mag = document.createElement("div");
      mag.className = "hem3d-lbl eye-mag";
      mag.dataset.k = "_mag";
      this.lab.appendChild(mag);
      this.magEl = mag;
      this.svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      this.svg.id = "eye3d-leaders";
      this.svg.setAttribute("class", "hem3d-leaders");
      this.svg.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:20;";
      document.body.appendChild(this.svg);
      for (const k2 of Object.keys(LBL)) {
        const ln = document.createElementNS("http://www.w3.org/2000/svg", "line");
        ln.dataset.k = k2;
        ln.setAttribute("stroke", "rgba(56, 189, 248, 0.72)");
        ln.setAttribute("stroke-width", "1.35");
        this.svg.appendChild(ln);
      }
    }
    this.setLang(this.lang);
    this.setStep(this.step);
    this.A.onTick = (dt, cam) => this.tick(dt, cam);
    if (!this._onResize) {
      this._onResize = () => this.updateLabels();
      window.addEventListener("resize", this._onResize);
    }
    if (this.A?.camera) this.placeInset(this.A.camera);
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
    // Semi-transparent skull & skin so the real orbit & right eye inside are clearly visible
    fade(A.skinMeshes, 0.14);
    fade(A.organMeshes?.skull, 0.24);
    fade(A.organMeshes?.cerebrum, 0.14);
    fade(A.organMeshes?.eyeball, 0.10);
    hide(A.organMeshes?.hair);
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
    const mag = this.lab.querySelector('[data-k="_mag"]');
    if (mag) mag.textContent = MAG_LBL[this.lang] || MAG_LBL.en;
  }

  rebuild(A) {
    if (!this.active) return;
    const st = this.step, lg = this.lang;
    this.start(A, lg);
    this.setStep(st);
  }

  update(dt, cam, lang) {
    if (!this.active) return;
    if (lang && lang !== this.lang) this.setLang(lang);
    this.tick(dt, cam);
  }

  framing(mini = false) {
    const c = this.eyePos || V(-0.03, 1.624, 0.068);
    const mob = window.innerWidth <= 900;
    const dist = (mob ? (mini ? 0.24 : 0.30) : (mini ? 0.24 : 0.29)) * this.k;
    const tgt = c.clone().add(V((mob ? -0.022 : -0.026) * this.k, mob ? (mini ? 0 : -0.056 * this.k) : 0.004 * this.k, 0));
    const pos = tgt.clone().add(V(Math.sin(0.22) * dist, 0.014 * this.k, Math.cos(0.22) * dist));
    return { pos, target: tgt, tgt };
  }

  setStep(idx) {
    this.step = Math.max(0, Math.min(11, idx | 0));
    if (!this.active || !this.A) return;
    const ch = Math.floor(this.step / 3); // 0=Ch1, 1=Ch2, 2=Ch3, 3=Ch4
    for (const g of this.cues.rays) g.visible = ch === 0;
    for (const g of this.cues.drusen) g.visible = ch === 2;
    for (const g of this.cues.vessels) g.visible = this.step === 6 || this.step === 8;
    for (const m of this.cues.calm) m.visible = ch === 3;
    for (const m of this.cues.cup) m.material.opacity = ch === 1 ? 0.88 : 0.0;
    for (const m of this.cues.nerveGlow) m.material.opacity = ch === 1 ? 0.45 : 0.0;
    for (const m of this.cues.drain) m.material.opacity = ch === 1 ? 0.92 : (ch === 0 && this.step === 1 ? 0.85 : 0.22);

    // Camera close-up on right orbit (angled slightly right-anterior so inset fits cleanly on the left)
    const c = this.eyePos;
    const mob = window.innerWidth <= 900;
    const dist = (mob ? 0.30 : 0.29) * this.k;
    const ang = ch === 1 ? 0.28 : ch === 2 ? 0.24 : 0.20;
    const tgt = c.clone().add(V((mob ? -0.022 : -0.026) * this.k, mob ? -0.056 * this.k : 0.004 * this.k, 0));
    const pos = tgt.clone().add(V(Math.sin(ang) * dist, 0.014 * this.k, Math.cos(ang) * dist));
    this.A.tweenCam?.(pos, tgt, 520);
  }

  placeInset(cam) {
    if (!this.inset || !this.insetDisc || !this.insetFrame || !cam) return;
    const c = this.eyePos;
    const mob = window.innerWidth <= 900;
    const rootQuat = this.A.root.getWorldQuaternion(new THREE.Quaternion());
    const invRoot = rootQuat.clone().invert();
    const camQ = cam.quaternion.clone().premultiply(invRoot);

    const right = V(1, 0, 0).applyQuaternion(camQ);
    const up = V(0, 1, 0).applyQuaternion(camQ);
    const fwd = V(0, 0, -1).applyQuaternion(camQ);

    // Place the ×3 cutaway callout neatly to the left of the right orbit (toward viewer's left)
    const offR = (mob ? -0.046 : -0.058) * this.k;
    const offU = (mob ? 0.012 : 0.006) * this.k;
    const offF = -0.015 * this.k;
    const ic = c.clone().addScaledVector(right, offR).addScaledVector(up, offU).addScaledVector(fwd, offF);
    this.insetCenter = ic;

    this.insetDisc.position.copy(ic);
    this.insetDisc.quaternion.copy(camQ);
    this.insetFrame.position.copy(ic);
    this.insetFrame.quaternion.copy(camQ);

    // Orient cutaway eye so its open sagittal interior (-X face) looks directly at the camera (+Z),
    // with cornea (+Z) on the right and optic nerve (-Z) on the left!
    const face = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.06, Math.PI / 2 - 0.14, 0));
    this.inset.position.copy(ic).addScaledVector(fwd, -0.002 * this.k);
    this.inset.quaternion.copy(camQ).multiply(face);

    // Leader line from real right eye in orbit to the rim of the inset disc
    if (this.insetLead) {
      const dir = c.clone().sub(ic).normalize();
      const rim = ic.clone().addScaledVector(dir, INSET_R * this.k);
      const posArr = this.insetLead.geometry.attributes.position;
      posArr.setXYZ(0, c.x, c.y, c.z);
      posArr.setXYZ(1, rim.x, rim.y, rim.z);
      posArr.needsUpdate = true;
    }
  }

  tick(dt, cam) {
    if (!this.active) return;
    this.t += dt;
    const ch = Math.floor(this.step / 3);
    const pulse = 0.5 + 0.5 * Math.sin(this.t * 3.4);

    if (ch === 0) {
      for (const g of this.cues.rays) {
        g.children.forEach((m, i) => {
          m.material.opacity = 0.45 + 0.45 * (0.5 + 0.5 * Math.sin(this.t * 3.2 - i * 0.7));
        });
      }
    } else if (ch === 1) {
      for (const m of this.cues.drain) {
        m.material.opacity = 0.55 + 0.42 * pulse;
        m.scale.setScalar(1 + 0.06 * pulse);
      }
      for (const m of this.cues.cup) {
        const s = 1.15 + 0.35 * pulse;
        m.scale.setScalar(s);
        m.material.opacity = 0.7 + 0.28 * pulse;
      }
      for (const m of this.cues.nerveGlow) {
        m.scale.setScalar(1 + 0.22 * pulse);
        m.material.opacity = 0.22 + 0.32 * pulse;
      }
    } else if (ch === 2) {
      for (const g of this.cues.drusen) {
        g.children.forEach((m, i) => {
          m.material.opacity = 0.65 + 0.35 * (0.5 + 0.5 * Math.sin(this.t * 2.8 + i));
        });
      }
      for (const g of this.cues.vessels) {
        g.children.forEach((m, i) => {
          m.material.opacity = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(this.t * 4.2 - i));
        });
      }
    } else if (ch === 3) {
      for (const m of this.cues.calm) {
        m.material.opacity = 0.35 + 0.3 * pulse;
        m.scale.setScalar(1 + 0.03 * pulse);
      }
    }

    if (cam) this._cam = cam;
    this.placeInset(cam || this._cam || this.A?.camera);
    this.updateLabels(cam || this._cam || this.A?.camera);
  }

  updateLabels(camArg) {
    const cam = camArg || this._cam || this.A?.camera;
    if (!this.active || !this.lab || !cam || !this.inset) return;
    const W = window.innerWidth, H = window.innerHeight;
    const mob = W <= 900;
    const safeTop = mob ? 58 : 66;
    const safeBot = mob ? H * 0.35 : H - 96;
    const safeLeft = mob ? 54 : 385;
    const safeRight = mob ? W - 54 : W - 515;

    // Project 5 anatomical landmarks directly from the magnified ×3 inset so leaders point to the exact structures!
    const R = this.eyeR;
    const localPts = {
      cornea: V(0, 0.05 * R,  1.05 * R),
      lens:   V(0, 0.02 * R,  0.52 * R),
      retina: V(0, 0.62 * R, -0.58 * R),
      macula: V(0, -0.05 * R, -0.84 * R),
      optic:  V(0.2 * R, 0.05 * R, -1.25 * R),
    };
    const off = mob ? {
      cornea: [ 62, -26],
      lens:   [ 64,  34],
      retina: [-46, -50],
      macula: [-44,  54],
      optic:  [-64,   2],
    } : {
      cornea: [ 76, -30],
      lens:   [ 78,  42],
      retina: [-64, -64],
      macula: [-60,  66],
      optic:  [-84,   4],
    };

    const proj = (worldPt) => {
      const p = worldPt.clone().project(cam);
      return { x: (p.x * 0.5 + 0.5) * W, y: (-p.y * 0.5 + 0.5) * H, z: p.z };
    };

    // Place ×3 badge just above the inset disc
    if (this.insetCenter && this.magEl) {
      const wp = this.insetCenter.clone();
      this.A.root.localToWorld(wp);
      const sp = proj(wp);
      this.magEl.style.left = `${Math.max(safeLeft, Math.min(safeRight, sp.x))}px`;
      this.magEl.style.top = `${Math.max(safeTop, sp.y - (mob ? 62 : 96))}px`;
    }

    const placed = [];
    for (const k of Object.keys(LBL)) {
      const el = this.lab.querySelector(`[data-k="${k}"]`);
      const ln = this.svg?.querySelector(`[data-k="${k}"]`);
      if (!el) continue;
      const wp = localPts[k].clone();
      this.inset.localToWorld(wp);
      const sp = proj(wp);
      const [ox, oy] = off[k];
      const w = el.offsetWidth || 64;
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
    if (this.A) this.A.onTick = null;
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
    if (this.lab) { this.lab.remove(); this.lab = null; this.magEl = null; }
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
