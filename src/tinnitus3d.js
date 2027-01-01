// 3D Tinnitus integration: head & right ear, true-scale ear anatomy seated at the real right ear opening.
// The cochlea, semicircular canals, ossicles, eardrum and external acoustic meatus are not part of the
// BodyParts3D 4.0 release used by this project, so they are sculpted procedurally at anatomical size
// (cochlea ~9 mm wide, 2.5 tapering turns; malleus/incus/stapes; 9 mm eardrum; ~24 mm ear canal).
// Labels (5 languages): 外耳道, 鼓膜, 耳蝸, 聽神經, 大腦聽覺區.
// Step cues: Ch.1 sound waves travelling in + cochlea glow, Ch.2 flattened hair-cell patch + pulsing brain volume glow,
// Ch.3 red alert ring / pulsatile beat, Ch.4 calm soft sound-therapy rings.
import * as THREE from "three";
import { rubyJa } from "./vocab_beg.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const LBL = {
  canal:   { en: "Outer ear canal",       "zh-TW": "外耳道",     id: "Saluran telinga",    ja: "外耳道[がいじどう]",       fr: "Conduit auditif" },
  eardrum: { en: "Eardrum",               "zh-TW": "鼓膜",       id: "Gendang telinga",    ja: "鼓膜[こまく]",             fr: "Tympan" },
  cochlea: { en: "Cochlea",               "zh-TW": "耳蝸",       id: "Koklea",             ja: "蝸牛[かぎゅう]",           fr: "Cochlée" },
  nerve:   { en: "Auditory nerve",        "zh-TW": "聽神經",     id: "Saraf pendengaran",  ja: "聴神経[ちょうしんけい]",   fr: "Nerf auditif" },
  cortex:  { en: "Brain hearing area",    "zh-TW": "大腦聽覺區", id: "Area pendengaran",   ja: "脳[のう]の聴覚野[ちょうかくや]", fr: "Aire auditive" },
};

const MAG = 3.0; // magnification of the inner-ear inset
const INSET_R = 0.024; // inset disc radius (m), before head scale k

function organMeshesOf(A, keys) {
  const out = [];
  for (const k of keys) for (const m of A?.organMeshes?.[k] || []) if (m.isMesh) out.push(m);
  return out;
}

function collectVerts(A, keys) {
  const ms = organMeshesOf(A, keys);
  A.root.updateMatrixWorld(true);
  const pts = [];
  const v = new THREE.Vector3();
  for (const m of ms) {
    const pos = m.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      m.localToWorld(v);
      A.root.worldToLocal(v);
      pts.push(v.clone());
    }
  }
  return pts;
}

// Tube with a radius that varies along the curve.
function varyingTube(curve, radiusFn, tubular = 96, radial = 12) {
  const frames = curve.computeFrenetFrames(tubular, false);
  const pos = [], nor = [], idx = [];
  for (let i = 0; i <= tubular; i++) {
    const u = i / tubular;
    const p = curve.getPointAt(u);
    const N = frames.normals[i], B = frames.binormals[i];
    const r = radiusFn(u);
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * Math.PI * 2;
      const nx = -Math.cos(a) * N.x - Math.sin(a) * B.x;
      const ny = -Math.cos(a) * N.y - Math.sin(a) * B.y;
      const nz = -Math.cos(a) * N.z - Math.sin(a) * B.z;
      pos.push(p.x + r * nx, p.y + r * ny, p.z + r * nz);
      nor.push(nx, ny, nz);
    }
  }
  for (let i = 0; i < tubular; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * (radial + 1) + j, b = (i + 1) * (radial + 1) + j;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}

function tubeBetween(pts, r, mat, radial = 8, seg = 16) {
  const c = new THREE.CatmullRomCurve3(pts, false, "centripetal");
  return new THREE.Mesh(new THREE.TubeGeometry(c, seg, r, radial, false), mat);
}

export class Tinnitus3D {
  constructor() {
    this.active = false; this.step = 0; this.lang = "en";
    this.grp = null; this.lab = null; this.A = null; this.t = 0;
    this.C = null;
    this.waves = [];
    this.cochleaMats = [];
    this.hairPatch = null;
    this.brainGlow = null;
    this.alertRings = [];
    this.therapyRings = [];
    this.earCenter = null;
    this.saved = [];
    this.inset = null;
  }

  labelText(k) {
    const s = LBL[k][this.lang] || LBL[k].en;
    return this.lang === "ja" ? rubyJa(s) : s;
  }

  // Right ear opening (concha bowl) from the body surface mesh: the helix rim is the most lateral
  // point of the head; the canal entrance sits in the concha, ~1.6 cm medial, lower and slightly anterior.
  findEarOpening(A) {
    const pts = collectVerts(A, ["skin"]);
    if (!pts.length) return { o: V(-0.069, 1.598, 0.045), k: 1 };
    let top = -Infinity;
    for (const p of pts) if (p.y > top) top = p.y;
    let outer = null;
    for (const p of pts) {
      if (p.x >= 0 || p.y < top - 0.25 || p.y > top - 0.05) continue;
      if (!outer || p.x < outer.x) outer = p;
    }
    if (!outer) return { o: V(-0.069, 1.598, 0.045), k: 1 };
    const k = Math.abs(outer.x) / 0.0856;
    const o = V(outer.x + 0.0166 * k, outer.y - 0.0162 * k, outer.z + 0.012 * k);
    // Refine: deepest (most medial) surface point inside the concha bowl near the estimate.
    let best = null;
    for (const p of pts) {
      if (p.x >= 0) continue;
      if (Math.abs(p.y - o.y) > 0.006 * k || Math.abs(p.z - o.z) > 0.006 * k) continue;
      if (p.x < outer.x + 0.010 * k) continue; // skip the lateral helix rim itself
      if (!best || p.x > best.x) best = p;
    }
    if (best) o.set(best.x, best.y, best.z);
    return { o, k };
  }

  // Lateral surface point of the right temporal lobe for the hearing-area patch.
  findCortex(A, ear, k) {
    const pts = collectVerts(A, ["cerebrum"]);
    const ty = ear.y + 0.030 * k, tz = ear.z - 0.004 * k;
    let best = null, bd = Infinity;
    for (const p of pts) {
      if (p.x > -0.02) continue;
      const d = (p.y - ty) ** 2 + (p.z - tz) ** 2;
      if (d < bd - 1e-9 || (Math.abs(d - bd) < 1e-9 && best && p.x < best.x)) { bd = d; best = p; }
    }
    if (!best) return V(ear.x + 0.012 * k, ty, tz);
    // pick the most lateral vertex among close candidates
    let lat = best;
    for (const p of pts) {
      if (p.x > -0.02) continue;
      const d = (p.y - ty) ** 2 + (p.z - tz) ** 2;
      if (d < bd + (0.006 * k) ** 2 && p.x < lat.x) lat = p;
    }
    return lat.clone();
  }

  findBrainstem(A, k, ear) {
    const pts = collectVerts(A, ["brainstem"]);
    if (!pts.length) return V(-0.004, ear.y + 0.004, ear.z - 0.06);
    const c = new THREE.Vector3();
    let n = 0;
    for (const p of pts) { if (p.y < ear.y + 0.03 * k && p.y > ear.y - 0.02 * k) { c.add(p); n++; } }
    if (!n) for (const p of pts) { c.add(p); n++; }
    c.multiplyScalar(1 / n);
    return c;
  }

  setGhost(A) {
    this.restore();
    const set = (keys, opacity) => {
      for (const m of organMeshesOf(A, keys)) {
        const mt = m.material;
        if (!mt || Array.isArray(mt)) continue;
        this.saved.push({ m: mt, opacity: mt.opacity, transparent: mt.transparent, depthWrite: mt.depthWrite, u: mt.uniforms?.uOpacity?.value });
        if (mt.uniforms?.uOpacity) { mt.uniforms.uOpacity.value = opacity; continue; }
        mt.transparent = true; mt.opacity = opacity; mt.depthWrite = false; mt.needsUpdate = true;
      }
    };
    set(["skull"], 0.13);
    set(["skin"], 0.16);
    set(["cerebrum", "cerebellum", "brainstem"], 0.55);
  }

  restore() {
    for (const s of this.saved) {
      if (s.m.uniforms?.uOpacity) { s.m.uniforms.uOpacity.value = s.u; continue; }
      s.m.opacity = s.opacity; s.m.transparent = s.transparent; s.m.depthWrite = s.depthWrite; s.m.needsUpdate = true;
    }
    this.saved = [];
  }

  // Build the ear anatomy in a local frame: origin at the eardrum centre, +X medial, +Y up, +Z anterior.
  // Returns { group, anchors } with anchor points in local coordinates.
  buildEar(k, main = true) {
    const g = new THREE.Group();
    const add = (mesh, order = 24) => { mesh.renderOrder = order; g.add(mesh); return mesh; };
    const boneMat = () => new THREE.MeshStandardMaterial({ color: 0xf3e6c8, roughness: 0.48, metalness: 0.0 });
    const anchors = {};

    // Ear canal axis: from the concha opening inward (medial), slightly forward and down.
    const dir = V(1, -0.06, 0.16).normalize();
    const openL = dir.clone().multiplyScalar(-0.0245 * k); // opening, lateral to the drum
    anchors.canalOpen = openL.clone();
    anchors.canalMid = openL.clone().multiplyScalar(0.5);
    anchors.eardrum = V(0, 0, 0);

    // Outer ear canal: slightly curved tube, ~7 mm diameter, open ends.
    const canalCurve = new THREE.CatmullRomCurve3([
      openL.clone(),
      openL.clone().multiplyScalar(0.66).add(V(0, 0.0006 * k, -0.0006 * k)),
      openL.clone().multiplyScalar(0.33).add(V(0, -0.0004 * k, 0.0004 * k)),
      V(0.0006 * k, 0, 0),
    ]);
    const canalGeo = new THREE.CylinderGeometry(0.0036 * k, 0.0033 * k, 1, 20, 1, true);
    // sweep the canal as a tube instead (curved)
    canalGeo.dispose();
    const canalMesh = add(new THREE.Mesh(
      varyingTube(canalCurve, (u) => (0.0037 - 0.0005 * u) * k, 32, 18),
      new THREE.MeshStandardMaterial({ color: 0xf2b8a0, roughness: 0.6, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }),
    ), 22);
    canalMesh.userData.canal = true;

    // Eardrum: oval ~9 x 8 mm, tilted ~55° (superior edge more lateral), pearly grey.
    const drumGeo = new THREE.CircleGeometry(1, 40);
    drumGeo.scale(0.0041 * k, 0.0047 * k, 1);
    // CircleGeometry lies in XY plane (normal +Z). Rotate so normal points along the canal, then tilt.
    const drum = new THREE.Mesh(drumGeo, new THREE.MeshStandardMaterial({
      color: 0xd9d3c8, roughness: 0.35, transparent: true, opacity: 0.82, side: THREE.DoubleSide,
      emissive: 0x3a3020, emissiveIntensity: 0.3,
    }));
    const nrm = dir.clone().negate(); // outward normal faces laterally
    drum.quaternion.setFromUnitVectors(V(0, 0, 1), nrm);
    drum.rotateOnWorldAxis(V(0, 1, 0), -0.42);
    drum.rotateOnWorldAxis(V(0, 0, 1), 0.18);
    add(drum, 25);
    // umbo (centre pulled inward) hint
    const umbo = new THREE.Mesh(new THREE.SphereGeometry(0.0006 * k, 10, 8), boneMat());
    umbo.position.set(0.0004 * k, -0.0003 * k, 0);
    add(umbo, 26);

    // Ossicles
    const oss = boneMat();
    oss.color.setHex(0xf7ecd2);
    // malleus: handle running down the drum from the lateral process to the umbo, neck and rounded head above.
    const handleTop = V(0.0009 * k, 0.0032 * k, 0.0004 * k);
    const handleBot = V(0.0005 * k, -0.0004 * k, 0.0);
    add(tubeBetween([handleTop, handleTop.clone().lerp(handleBot, 0.5).add(V(0, 0, 0.0002 * k)), handleBot], 0.00042 * k, oss), 27);
    const neck = V(0.0014 * k, 0.0042 * k, 0.0002 * k);
    add(tubeBetween([handleTop, neck], 0.00045 * k, oss), 27);
    const mHead = new THREE.Mesh(new THREE.SphereGeometry(0.00125 * k, 16, 12), oss);
    mHead.position.copy(neck).add(V(0.0003 * k, 0.0011 * k, -0.0002 * k));
    mHead.scale.set(0.9, 1.1, 1);
    add(mHead, 27);
    // incus: body articulating with the malleus head, short process back, long process down to the stapes.
    const iBody = mHead.position.clone().add(V(0.0006 * k, 0.0002 * k, -0.0022 * k));
    const ib = new THREE.Mesh(new THREE.SphereGeometry(0.0012 * k, 16, 12), oss);
    ib.position.copy(iBody); ib.scale.set(0.9, 1.05, 1.0);
    add(ib, 27);
    add(tubeBetween([iBody, iBody.clone().add(V(0.0002 * k, 0.0002 * k, -0.0022 * k))], 0.00045 * k, oss), 27);
    const iTip = iBody.clone().add(V(0.0009 * k, -0.0034 * k, -0.0004 * k));
    add(tubeBetween([iBody.clone().add(V(0, -0.0008 * k, 0)), iBody.clone().add(V(0.0005 * k, -0.0022 * k, -0.0003 * k)), iTip], 0.00038 * k, oss), 27);
    // stapes: stirrup — head, two crura and an oval footplate on the oval window.
    const sHead = iTip.clone().add(V(0.0006 * k, -0.0002 * k, 0.0001 * k));
    const sh = new THREE.Mesh(new THREE.SphereGeometry(0.00045 * k, 10, 8), oss);
    sh.position.copy(sHead); add(sh, 27);
    const footC = sHead.clone().add(V(0.0026 * k, -0.0002 * k, 0.0002 * k));
    add(tubeBetween([sHead, sHead.clone().lerp(footC, 0.55).add(V(0, 0.0009 * k, 0.0002 * k)), footC.clone().add(V(0, 0.0012 * k, 0))], 0.00022 * k, oss, 6), 27);
    add(tubeBetween([sHead, sHead.clone().lerp(footC, 0.55).add(V(0, -0.0009 * k, -0.0002 * k)), footC.clone().add(V(0, -0.0012 * k, 0))], 0.00022 * k, oss, 6), 27);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.0014 * k, 0.0014 * k, 0.00025 * k, 18), oss);
    foot.scale.set(1, 1, 0.62);
    foot.rotation.z = Math.PI / 2;
    foot.position.copy(footC);
    add(foot, 27);

    // Inner ear: vestibule, cochlea and semicircular canals.
    const cochC = footC.clone().add(V(0.0032 * k, -0.0016 * k, 0.0034 * k)); // centre of the cochlear base
    anchors.cochlea = cochC.clone();
    // Cochlear axis points antero-laterally and slightly down.
    const axis = V(-0.62, -0.18, 0.76).normalize();
    const ref = Math.abs(axis.y) < 0.9 ? V(0, 1, 0) : V(1, 0, 0);
    const e1 = new THREE.Vector3().crossVectors(ref, axis).normalize();
    const e2 = new THREE.Vector3().crossVectors(axis, e1).normalize();
    const turns = 2.6, N = 150;
    const spiral = [];
    const baseR = 0.0045 * k;
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const ang = -u * Math.PI * 2 * turns + Math.PI * 0.15;
      const rad = baseR * (1 - 0.78 * Math.pow(u, 0.9));
      const h = 0.0046 * k * u - 0.0012 * k;
      spiral.push(cochC.clone()
        .addScaledVector(e1, Math.cos(ang) * rad)
        .addScaledVector(e2, Math.sin(ang) * rad)
        .addScaledVector(axis, h));
    }
    const cochCurve = new THREE.CatmullRomCurve3(spiral, false, "centripetal");
    const cochMat = new THREE.MeshStandardMaterial({ color: 0xf1dfb8, roughness: 0.42, emissive: 0xb45309, emissiveIntensity: 0.25 });
    if (main) this.cochleaMats.push(cochMat); else this.insetCochleaMats = [cochMat];
    add(new THREE.Mesh(varyingTube(cochCurve, (u) => (0.00145 * (1 - 0.62 * u) + 0.00012) * k, 180, 12), cochMat), 28);
    // modiolus (central bony core)
    const mod = new THREE.Mesh(new THREE.CylinderGeometry(0.0007 * k, 0.0015 * k, 0.0042 * k, 12), boneMat());
    mod.quaternion.setFromUnitVectors(V(0, 1, 0), axis);
    mod.position.copy(cochC).addScaledVector(axis, 0.001 * k);
    add(mod, 27);

    // Hair-cell damage patch on the basal turn (Ch.2)
    const hairPos = cochCurve.getPointAt(0.08);
    const hairMat = new THREE.MeshBasicMaterial({ color: 0xea580c, transparent: true, opacity: 0.85, depthWrite: false });
    const hairMesh = new THREE.Mesh(new THREE.SphereGeometry(0.0015 * k, 14, 10), hairMat);
    hairMesh.position.copy(hairPos);
    hairMesh.visible = false;
    add(hairMesh, 30);
    if (main) this.hairPatch = hairMesh; else this.insetHair = hairMesh;
    this.hairLocal = hairPos.clone();

    // Vestibule behind the cochlea
    const vest = cochC.clone().add(V(0.0006 * k, 0.0018 * k, -0.0042 * k));
    const vm = new THREE.Mesh(new THREE.SphereGeometry(0.0019 * k, 16, 12), boneMat());
    vm.position.copy(vest); vm.scale.set(1, 1.1, 1.25);
    add(vm, 27);
    // Three semicircular canals: anterior (superior), posterior, lateral (horizontal)
    const canalMat = boneMat();
    const mkCanal = (planeU, planeV, R, start, end, lift) => {
      const pts = [];
      const M = 40;
      for (let i = 0; i <= M; i++) {
        const a = start + (end - start) * (i / M);
        pts.push(vest.clone().addScaledVector(planeU, Math.cos(a) * R).addScaledVector(planeV, Math.sin(a) * R).addScaledVector(lift, Math.sin(i / M * Math.PI) * 0.0004 * k));
      }
      add(tubeBetween(pts, 0.00055 * k, canalMat, 8, 48), 27);
    };
    const X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    // anterior canal: vertical, roughly perpendicular to petrous ridge (plane tilted)
    mkCanal(V(0.55, 0, 0.83).normalize(), Y, 0.0034 * k, Math.PI * 0.05, Math.PI * 1.0, X);
    // posterior canal: vertical, parallel to the petrous ridge
    mkCanal(V(-0.83, 0, 0.55).normalize(), Y, 0.0036 * k, Math.PI * 0.0, Math.PI * 0.98, Z);
    // lateral canal: horizontal
    mkCanal(V(-0.83, 0, 0.55).normalize(), V(0.55, 0, 0.83).normalize(), 0.0030 * k, Math.PI * 0.1, Math.PI * 1.05, Y);

    anchors.nerveStart = cochC.clone().addScaledVector(axis, -0.0016 * k).add(V(0.0008 * k, 0, 0));
    anchors.vest = vest;
    return { group: g, anchors, dir };
  }

  start(A, lang) {
    this.stop();
    this.A = A; this.lang = lang || "en"; this.active = true; this.t = 0;
    this.cochleaMats = [];
    this.grp = new THREE.Group(); this.grp.name = "tinnitus3d";
    A.root.add(this.grp);
    this.setGhost(A);

    const { o: opening, k } = this.findEarOpening(A);
    this.k = k;
    const built = this.buildEar(k);
    const ear = built.group;
    // place local origin (eardrum) medial to the opening along the canal axis
    const drumPos = opening.clone().addScaledVector(built.dir, 0.0245 * k);
    ear.position.copy(drumPos);
    this.grp.add(ear);
    this.ear = ear;

    const L = (p) => p.clone().add(drumPos); // local -> root
    const canalOpen = L(built.anchors.canalOpen);
    const eardrum = drumPos.clone();
    const cochlea = L(built.anchors.cochlea);
    const nerveStart = L(built.anchors.nerveStart);

    // Auditory nerve: from the cochlear modiolus medially and posteriorly to the brainstem (cerebellopontine angle)
    const bs = this.findBrainstem(A, k, opening);
    const nerveEnd = V(bs.x - 0.008 * k, bs.y + 0.012 * k, bs.z + 0.012 * k);
    const nerveMid = nerveStart.clone().lerp(nerveEnd, 0.5).add(V(0, 0.001 * k, -0.002 * k));
    const nerveCurve = new THREE.CatmullRomCurve3([nerveStart, nerveStart.clone().lerp(nerveMid, 0.5), nerveMid, nerveEnd]);
    const nerve = new THREE.Mesh(new THREE.TubeGeometry(nerveCurve, 32, 0.0013 * k, 10, false),
      new THREE.MeshStandardMaterial({ color: 0xf6e27a, roughness: 0.4, emissive: 0x6b5200, emissiveIntensity: 0.35 }));
    nerve.renderOrder = 26;
    this.grp.add(nerve);

    // Hearing area: subtle highlight patch lying on the lateral surface of the temporal lobe
    const cortex = this.findCortex(A, opening, k);
    const patchGeo = new THREE.SphereGeometry(1, 28, 18);
    this.brainGlow = new THREE.Mesh(patchGeo, new THREE.MeshBasicMaterial({
      color: 0xfbbf24, transparent: true, opacity: 0.26, depthWrite: false,
    }));
    this.brainGlow.scale.set(0.0014 * k, 0.010 * k, 0.015 * k);
    this.brainGlow.position.copy(cortex).add(V(-0.0006 * k, 0, 0));
    this.brainGlow.renderOrder = 26;
    this.grp.add(this.brainGlow);
    this.cortexPatch = this.brainGlow;

    // ascending auditory pathway hint: faint thin line from brainstem up toward the hearing area (kept subtle)
    this.pathway = null;

    // Ch.1: sound-wave arcs travelling into the outer ear canal
    this.waves = [];
    const latAxis = built.dir.clone().negate();
    const qLat = new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), latAxis);
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(
        new THREE.TorusGeometry(0.0062 * k, 0.00055 * k, 8, 36, Math.PI * 1.25),
        new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.85, depthWrite: false }),
      );
      m.quaternion.copy(qLat);
      m.rotateZ(-Math.PI * 0.62);
      m.renderOrder = 30;
      m.userData = { idx: i, from: canalOpen.clone().addScaledVector(latAxis, 0.020 * k), to: canalOpen.clone().addScaledVector(latAxis, 0.002 * k) };
      this.grp.add(m);
      this.waves.push(m);
    }

    // Ch.3: red alert ring on the right ear + pulse beat
    this.alertRings = [];
    for (let i = 0; i < 2; i++) {
      const m = new THREE.Mesh(
        new THREE.TorusGeometry((0.024 + i * 0.004) * k, 0.0009 * k, 10, 56),
        new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.82, depthWrite: false }),
      );
      m.quaternion.copy(qLat);
      m.position.copy(opening).add(V(-0.010 * k, 0.004 * k, 0));
      m.renderOrder = 30;
      m.userData = { i };
      m.visible = false;
      this.grp.add(m);
      this.alertRings.push(m);
    }

    // Ch.4: calm soft sound-therapy rings around the ear
    this.therapyRings = [];
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(
        new THREE.TorusGeometry((0.025 + i * 0.0045) * k, 0.0007 * k, 10, 56),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x34d399 : 0x7dd3fc, transparent: true, opacity: 0.55, depthWrite: false }),
      );
      m.quaternion.copy(qLat);
      m.position.copy(opening).add(V(-0.011 * k, 0.004 * k, 0));
      m.renderOrder = 30;
      m.userData = { i };
      m.visible = false;
      this.grp.add(m);
      this.therapyRings.push(m);
    }

    // Magnified inset of the middle & inner ear: a camera-facing callout disc placed in the
    // upper part of the free view every frame, tied to the ear by a thin leader line.
    const inset = new THREE.Group();
    const copy = this.buildEar(k, false).group;
    for (const c of [...copy.children]) if (c.userData.canal) { copy.remove(c); c.geometry.dispose(); }
    inset.add(copy);
    inset.scale.setScalar(MAG);
    this.grp.add(inset);
    this.inset = inset;
    inset.traverse((o) => {
      if (!o.isMesh) return;
      o.renderOrder = 38;
      o.material.depthTest = false;
      o.material.depthWrite = false;
      o.material.transparent = true;
      if (o.material.opacity > 0.95) o.material.opacity = 0.97;
    });
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(INSET_R * k, 64),
      new THREE.MeshBasicMaterial({ color: 0x0b1220, transparent: true, opacity: 0.62, side: THREE.DoubleSide, depthWrite: false, depthTest: false }),
    );
    disc.renderOrder = 36;
    this.grp.add(disc);
    this.insetDisc = disc;
    const frame = new THREE.Mesh(
      new THREE.RingGeometry(INSET_R * k, INSET_R * k + 0.0011 * k, 72),
      new THREE.MeshBasicMaterial({ color: 0xfcd34d, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false, depthTest: false }),
    );
    frame.renderOrder = 40;
    this.grp.add(frame);
    this.insetFrame = frame;
    const leadGeo = new THREE.BufferGeometry();
    leadGeo.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0], 3));
    const lead = new THREE.Line(leadGeo, new THREE.LineBasicMaterial({ color: 0xfcd34d, transparent: true, opacity: 0.8, depthWrite: false, depthTest: false }));
    lead.renderOrder = 40;
    lead.frustumCulled = false;
    this.grp.add(lead);
    this.insetLead = lead;
    this.insetAnchor = cochlea.clone();
    this.insetLocalCenter = cochlea.clone().sub(drumPos);

    this.C = {
      canal: canalOpen,
      eardrum,
      cochlea,
      nerve: nerveMid,
      cortex: cortex.clone(),
    };
    this.opening = opening;
    this.earCenter = opening.clone().lerp(cochlea, 0.5);
    this.qLat = qLat;

    this.lab = document.createElement("div");
    this.lab.id = "tinnitus3d-labels";
    document.body.appendChild(this.lab);
    for (const k2 of Object.keys(LBL)) {
      const e = document.createElement("div");
      e.className = "hem3d-lbl tinnitus";
      e.dataset.k = k2;
      this.lab.appendChild(e);
    }
    this.magEl = document.createElement("div");
    this.magEl.className = "hem3d-lbl tinnitus tn-mag";
    this.magEl.style.cssText = "transform:translate(-50%,-50%);border-color:rgba(252,211,77,.85);color:#fde68a;font-size:11px;padding:1px 7px;pointer-events:none";
    this.lab.appendChild(this.magEl);
    this.setStep(this.step);
  }

  rebuild(A) { if (this.active) this.start(A, this.lang); }

  stop() {
    this.active = false;
    this.restore();
    if (this.grp) {
      this.grp.traverse((o) => { if (o.isMesh) { o.geometry?.dispose?.(); } });
      if (this.grp.parent) this.grp.parent.remove(this.grp);
    }
    this.grp = null;
    if (this.lab) { this.lab.remove(); this.lab = null; }
    this.magEl = null;
  }

  placeInset(camera) {
    if (!this.inset || !camera) return;
    const w = window.innerWidth, h = window.innerHeight;
    const mob = w <= 700;
    const k = this.k || 1;
    // screen slot for the magnified callout
    let fx, fy;
    if (mob) { fx = 0.78; fy = 0.165; }
    else {
      const panel = document.getElementById("tinnitus")?.getBoundingClientRect();
      const sidebar = document.getElementById("sidebar")?.getBoundingClientRect();
      const left = sidebar && sidebar.right > 0 ? sidebar.right : 0;
      const end = panel && panel.width ? panel.left : w;
      fx = (left + (end - left) * 0.80) / w;
      fy = 0.25;
    }
    camera.updateMatrixWorld();
    const ndc = new THREE.Vector3(fx * 2 - 1, 1 - fy * 2, 0.5).unproject(camera);
    const dir = ndc.sub(camera.position).normalize();
    const dist = camera.position.distanceTo(this.A.root.localToWorld(this.insetAnchor.clone()));
    const posW = camera.position.clone().addScaledVector(dir, dist);
    const pos = this.A.root.worldToLocal(posW.clone());
    // orientation: camera basis, with the inset's lateral (-X) side facing the camera
    const q = camera.getWorldQuaternion(new THREE.Quaternion());
    const rootQ = this.A.root.getWorldQuaternion(new THREE.Quaternion()).invert();
    const localQ = rootQ.multiply(q);
    const face = new THREE.Quaternion().setFromUnitVectors(V(-0.62, 0.42, 0.66).normalize(), V(0, 0, 1));
    const orient = localQ.clone().multiply(face);
    this.inset.quaternion.copy(orient);
    const c = this.insetLocalCenter.clone().multiplyScalar(MAG).applyQuaternion(orient);
    this.inset.position.copy(pos).sub(c);
    for (const m of [this.insetDisc, this.insetFrame]) {
      m.position.copy(pos);
      m.quaternion.copy(localQ);
    }
    // keep the disc a constant on-screen size
    const pxPerM = h / (2 * dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    const wantPx = mob ? 62 : 78;
    const s = wantPx / (INSET_R * k * pxPerM);
    this.insetDisc.scale.setScalar(s);
    this.insetFrame.scale.setScalar(s);
    this.inset.scale.setScalar(MAG * s);
    const c2 = this.insetLocalCenter.clone().multiplyScalar(MAG * s).applyQuaternion(orient);
    this.inset.position.copy(pos).sub(c2);
    // leader from the ear to the disc edge
    const a = this.insetAnchor.clone();
    const d = pos.clone().sub(a);
    const dl = d.length();
    const edge = pos.clone().addScaledVector(d.normalize(), -(INSET_R * k * s));
    const arr = this.insetLead.geometry.attributes.position;
    arr.setXYZ(0, a.x, a.y, a.z);
    arr.setXYZ(1, edge.x, edge.y, edge.z);
    arr.needsUpdate = true;
    void dl;
    this.insetScreen = { fx, fy, r: wantPx * s / s };
    if (this.magEl) {
      const names = { "zh-TW": "放大", en: "magnified", id: "diperbesar", ja: "拡大[かくだい]", fr: "agrandi" };
      const nm = names[this.lang] || names.en;
      this.magEl.innerHTML = "×" + MAG + " " + (this.lang === "ja" ? rubyJa(nm) : nm);
      const mw = this.magEl.offsetWidth || 60, mh = this.magEl.offsetHeight || 18;
      this.magEl.style.left = (fx * w).toFixed(1) + "px";
      this.magEl.style.top = (mob ? fy * h - wantPx - mh / 2 - 3 : fy * h + wantPx + mh / 2 + 3).toFixed(1) + "px";
      void mw;
    }
  }

  framing(mini) {
    const c = (this.earCenter || V(-0.06, 1.60, 0.03)).clone();
    const w = window.innerWidth, h = window.innerHeight;
    const mob = w <= 700;
    const back = V(-1, 0.10, 0.16).normalize();
    const right = new THREE.Vector3().crossVectors(V(0, 1, 0), back).normalize();
    const up = new THREE.Vector3().crossVectors(back, right).normalize();
    const effective = mob ? (mini ? 0.40 : 0.50) : (mini ? 0.24 : 0.28);
    const aspect = w / h;
    const aspectK = aspect < 0.75 ? Math.min(1.45, 0.62 / Math.max(aspect, 0.4)) : 1;
    const panel = document.getElementById("tinnitus")?.getBoundingClientRect();
    const sidebar = document.getElementById("sidebar")?.getBoundingClientRect();
    let fx, fy;
    if (mob) {
      fx = 0.50;
      const bottom = !mini && panel && panel.height ? panel.top : h - 80;
      fy = (62 + bottom) / 2 / h;
    } else {
      const left = sidebar && sidebar.right > 0 ? sidebar.right : 0;
      const end = !mini && panel && panel.width ? panel.left : w;
      fx = (left + end) / 2 / w;
      fy = 0.50;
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
    this.waves.forEach((m) => { m.visible = ch === 1; });
    this.alertRings.forEach((m) => { m.visible = ch === 3; });
    this.therapyRings.forEach((m) => { m.visible = ch === 4; });
    const col = ch === 2 ? 0xd97706 : ch === 3 ? 0xfb7185 : ch === 4 ? 0x6ee7b7 : 0xfbbf24;
    if (this.brainGlow) this.brainGlow.material.color.setHex(ch === 2 ? 0xf97316 : ch === 3 ? 0xf43f5e : ch === 4 ? 0x34d399 : 0xfbbf24);
    this.grp.traverse((o) => {
      if (o.userData?.hair) o.visible = ch === 2;
    });
    void col;
  }

  update(dt, camera, lang) {
    if (!this.active || !this.grp || !this.C) return;
    this.t += dt;
    if (lang) this.lang = lang;
    const ch = this.step < 3 ? 1 : this.step < 6 ? 2 : this.step < 9 ? 3 : 4;
    const pulse = 0.5 + 0.5 * Math.sin(this.t * 3.4);

    for (const m of this.cochleaMats) m.emissiveIntensity = ch === 1 ? 0.2 + 0.6 * pulse : 0.22;
    if (this.hairPatch) this.hairPatch.visible = ch === 2;
    if (this.insetHair) this.insetHair.visible = ch === 2;
    if (ch === 2 && this.hairPatch) {
      this.hairPatch.scale.setScalar(0.9 + 0.25 * pulse);
      this.hairPatch.material.opacity = 0.55 + 0.35 * pulse;
    }
    if (ch === 1) {
      for (const m of this.waves) {
        const u = (this.t * 0.55 + m.userData.idx / 3) % 1;
        m.position.lerpVectors(m.userData.from, m.userData.to, u);
        m.scale.setScalar(1.15 - 0.45 * u);
        m.material.opacity = Math.sin(Math.PI * u) * 0.9;
      }
    }
    if (this.brainGlow) {
      if (ch === 2) {
        this.brainGlow.scale.y = 0.010 * this.k * (0.95 + 0.18 * pulse);
        this.brainGlow.scale.z = 0.015 * this.k * (0.95 + 0.18 * pulse);
        this.brainGlow.material.opacity = 0.30 + 0.38 * pulse;
      } else {
        this.brainGlow.scale.y = 0.010 * this.k;
        this.brainGlow.scale.z = 0.015 * this.k;
        this.brainGlow.material.opacity = ch === 4 ? 0.26 : 0.34;
      }
    }
    if (ch === 3) {
      for (const m of this.alertRings) {
        const kk = (this.t * 0.85 + m.userData.i * 0.5) % 1;
        m.scale.setScalar(0.9 + kk * 0.35);
        m.material.opacity = 0.9 * (1 - kk);
      }
    } else if (ch === 4) {
      for (const m of this.therapyRings) {
        const kk = (this.t * 0.35 + m.userData.i / 3) % 1;
        m.scale.setScalar(0.92 + kk * 0.3);
        m.material.opacity = 0.6 * Math.sin(Math.PI * kk);
      }
    }

    this.placeInset(camera);

    if (!this.lab) return;
    const w = window.innerWidth, h = window.innerHeight;
    const mob = w <= 700;
    const off = mob ? {
      canal:   [-58,  30],
      eardrum: [-62,  70],
      cochlea: [ 48,  66],
      nerve:   [ 46,  16],
      cortex:  [-64, -50],
    } : {
      canal:   [-90,  26],
      eardrum: [-70,  70],
      cochlea: [ 40,  72],
      nerve:   [ 64,  14],
      cortex:  [-78, -62],
    };

    const p = new THREE.Vector3();
    const panel = document.getElementById("tinnitus");
    const pr = panel && !panel.hidden ? panel.getBoundingClientRect() : null;
    const menu = document.getElementById("sidebar");
    const sr = menu?.getBoundingClientRect();
    const drawerOpen = document.body.classList.contains("drawer-open");
    const left = !mob && sr && sr.right > 0 ? sr.right + 8 : 8;
    const rightBound = !mob && pr && pr.width ? Math.min(w - 8, pr.left - 8) : w - 8;
    const bottom = mob && pr && pr.height ? Math.min(h - 65, pr.top - 8) : h - 65;
    const topBound = mob ? 60 : 66;
    const obstacles = [];
    if (pr && pr.width && pr.height) obstacles.push({ l: pr.left - 5, t: pr.top - 5, r: pr.right + 5, b: pr.bottom + 5 });
    if (mob && drawerOpen && sr) obstacles.push({ l: sr.left, t: sr.top, r: sr.right, b: sr.bottom });

    const placed = [];
    const hit = (a, b) => a.l < b.r + 4 && a.r + 4 > b.l && a.t < b.b + 4 && a.b + 4 > b.t;

    for (const el of this.lab.children) {
      const k = el.dataset.k;
      if (!k) continue;
      const pt = this.C[k];
      if (!pt) { el.style.display = "none"; continue; }
      p.copy(pt);
      this.A.root.localToWorld(p);
      p.project(camera);
      if (p.z < -1 || p.z > 1) { el.style.display = "none"; continue; }
      el.style.display = "";
      el.innerHTML = this.labelText(k);
      const rect = el.getBoundingClientRect(); const bw = rect.width || el.offsetWidth || 90, bh = rect.height || el.offsetHeight || 22;
      const sx = (p.x * 0.5 + 0.5) * w, sy = (-p.y * 0.5 + 0.5) * h;
      const [ox, oy] = off[k] || [0, 0];
      let x = sx + ox, y = sy + oy;
      const clampPos = (cx, cy) => [
        Math.max(left + bw / 2, Math.min(rightBound - bw / 2, cx)),
        Math.max(topBound + bh / 2, Math.min(bottom - bh / 2, cy)),
      ];
      [x, y] = clampPos(x, y);
      const box = (cx, cy) => ({ l: cx - bw / 2, t: cy - bh / 2, r: cx + bw / 2, b: cy + bh / 2 });
      const bad = (cx, cy) => {
        const b = box(cx, cy);
        return placed.some((q) => hit(b, q)) || obstacles.some((q) => hit(b, q));
      };
      if (bad(x, y)) {
        outer: for (let rad = 16; rad <= 140; rad += 14) {
          for (let a = 0; a < 12; a++) {
            const ang = (a / 12) * Math.PI * 2;
            const [cx, cy] = clampPos(x + Math.cos(ang) * rad, y + Math.sin(ang) * rad);
            if (!bad(cx, cy)) { x = cx; y = cy; break outer; }
          }
        }
      }
      placed.push(box(x, y));
      el.style.left = x.toFixed(1) + "px";
      el.style.top = y.toFixed(1) + "px";
    }
  }
}
