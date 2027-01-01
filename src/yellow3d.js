// Yellow Nails & Jaundice 3D.
// BodyParts3D 4.0 (CC BY 4.0): liver, gallbladder FJ2817, bile ducts, pancreas FJ1895,
// duodenum FJ2573, sclera FJ1368/FJ1317, right-hand bones. Seated by aligning the
// BodyParts3D liver to the site liver, the sclerae to the eyeballs, and the hand bones to the right hand.
// Cues: yellow bilirubin particles old red cells → liver → bile duct → intestine;
// gallstone blocking the duct; yellow thickened nail plates; yellow sclerae.

import * as THREE from "three";
import { rubyJa } from "./vocab_beg.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const LBL = {
  liver: { en: "Liver", "zh-TW": "肝臟", id: "Hati", ja: "肝臓[かんぞう]", fr: "Foie" },
  gallbladder: { en: "Gallbladder", "zh-TW": "膽囊", id: "Kantung empedu", ja: "胆[たん]のう", fr: "Vésicule biliaire" },
  duct: { en: "Bile duct", "zh-TW": "膽管", id: "Saluran empedu", ja: "胆管[たんかん]", fr: "Canal biliaire" },
  sclera: { en: "Eye white (sclera)", "zh-TW": "眼白（鞏膜）", id: "Bagian putih mata (sklera)", ja: "白目[しろめ]（強膜[きょうまく]）", fr: "Blanc de l'œil (sclère)" },
  nail: { en: "Nail", "zh-TW": "指甲", id: "Kuku", ja: "爪[つめ]", fr: "Ongle" },
};

let bpPromise = null;
let bpCache = null;

function parseBin(buf) {
  const dv = new DataView(buf);
  const magic = String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3));
  if (magic !== "BYLW") throw new Error("bad yellow-organs.bin magic");
  const count = dv.getUint32(8, true);
  const qmin = [0, 1, 2].map((i) => dv.getFloat32(12 + i * 4, true));
  const scale = [0, 1, 2].map((i) => dv.getFloat32(24 + i * 4, true));
  let off = 36;
  const parts = [];
  for (let i = 0; i < count; i++) {
    const gid = dv.getUint32(off, true); off += 4;
    const nv = dv.getUint32(off, true); off += 4;
    const ni = dv.getUint32(off, true); off += 4;
    const pos = new Float32Array(nv * 3);
    for (let k = 0; k < nv * 3; k++) pos[k] = qmin[k % 3] + dv.getUint16(off + k * 2, true) * scale[k % 3];
    off += nv * 6;
    const idx = new Uint16Array(ni);
    for (let k = 0; k < ni; k++) idx[k] = dv.getUint16(off + k * 2, true);
    off += ni * 2;
    parts.push({ gid, pos, idx });
  }
  return parts;
}

function loadBp() {
  if (bpCache) return Promise.resolve(bpCache);
  if (!bpPromise) {
    bpPromise = fetch(import.meta.env.BASE_URL + "models/yellow-organs.bin")
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((b) => { if (b) bpCache = parseBin(b); return bpCache; })
      .catch(() => null);
  }
  return bpPromise;
}
loadBp();

function geoOf(part) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(part.pos, 3));
  g.setIndex(new THREE.BufferAttribute(part.idx, 1));
  g.computeVertexNormals();
  return g;
}

function boundsOf(parts, gid) {
  const box = new THREE.Box3();
  for (const p of parts) {
    if (p.gid !== gid) continue;
    for (let i = 0; i < p.pos.length; i += 3) box.expandByPoint(V(p.pos[i], p.pos[i + 1], p.pos[i + 2]));
  }
  return box;
}

function meshCenter(A, key, fallback) {
  const box = new THREE.Box3();
  for (const m of A?.organMeshes?.[key] || []) {
    m.updateWorldMatrix(true, false);
    const b = new THREE.Box3().setFromObject(m);
    if (!b.isEmpty()) box.union(b);
  }
  if (box.isEmpty()) return fallback.clone();
  const c = box.getCenter(new THREE.Vector3());
  if (A?.root) A.root.worldToLocal(c);
  return c;
}


function robustCenter(parts, gid) {
  const xs = [], ys = [], zs = [];
  for (const p of parts) {
    if (p.gid !== gid) continue;
    for (let i = 0; i < p.pos.length; i += 3) { xs.push(p.pos[i]); ys.push(p.pos[i + 1]); zs.push(p.pos[i + 2]); }
  }
  const mid = (a) => { a.sort((x, y) => x - y); return a[Math.floor(a.length / 2)] ?? 0; };
  return V(mid(xs), mid(ys), mid(zs));
}

function nailPlate(len, wid, thick) {
  // Curved fingernail: length along -Y (toward fingertip), width along X, slight arch across the width, thin in Z.
  const nx = 10, ny = 8;
  const pos = [], idx = [];
  for (let side = 0; side < 2; side++) {
    for (let j = 0; j <= ny; j++) {
      for (let i = 0; i <= nx; i++) {
        const u = i / nx - 0.5;
        const v = j / ny;
        // rounded free edge: narrow the tip slightly and round the corners
        const tip = v < 0.18 ? 0.72 + 0.28 * (v / 0.18) : 1;
        const base = v > 0.86 ? 0.86 + 0.14 * ((1 - v) / 0.14) : 1;
        const x = u * wid * Math.min(tip, base);
        const y = v * len;
        const arch = (1 - (u * 2) ** 2) * wid * 0.18;
        const z = arch + (side === 0 ? thick : 0);
        pos.push(x, y, z);
      }
    }
  }
  const stride = (nx + 1) * (ny + 1);
  for (let side = 0; side < 2; side++) {
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < nx; i++) {
        const a = side * stride + j * (nx + 1) + i;
        const b = a + 1, c = a + (nx + 1), d = c + 1;
        if (side === 0) idx.push(a, c, b, b, c, d);
        else idx.push(a, b, c, b, d, c);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}


function boneAxis(part) {
  const pts = [];
  for (let i = 0; i < part.pos.length; i += 3) pts.push(V(part.pos[i], part.pos[i + 1], part.pos[i + 2]));
  const c = new THREE.Vector3();
  for (const p of pts) c.add(p);
  c.multiplyScalar(1 / Math.max(1, pts.length));
  const cov = [0, 0, 0, 0, 0, 0];
  for (const p of pts) {
    const d = p.clone().sub(c);
    cov[0] += d.x * d.x; cov[1] += d.x * d.y; cov[2] += d.x * d.z;
    cov[3] += d.y * d.y; cov[4] += d.y * d.z; cov[5] += d.z * d.z;
  }
  let v = V(0.2, 1, 0.1);
  for (let k = 0; k < 40; k++) {
    const n = V(
      cov[0] * v.x + cov[1] * v.y + cov[2] * v.z,
      cov[1] * v.x + cov[3] * v.y + cov[4] * v.z,
      cov[2] * v.x + cov[4] * v.y + cov[5] * v.z,
    );
    if (n.lengthSq() < 1e-16) break;
    v = n.normalize();
  }
  let tmin = 1e9, tmax = -1e9;
  const rs = [];
  for (const p of pts) {
    const d = p.clone().sub(c);
    const t = d.dot(v);
    tmin = Math.min(tmin, t); tmax = Math.max(tmax, t);
    rs.push(Math.sqrt(Math.max(0, d.lengthSq() - t * t)));
  }
  rs.sort((a, b) => a - b);
  const r = rs[Math.floor(rs.length / 2)] || 0.004;
  let a = c.clone().addScaledVector(v, tmin);
  let b = c.clone().addScaledVector(v, tmax);
  if (a.y > b.y) { const tmp = a; a = b; b = tmp; }
  const axis = b.clone().sub(a).normalize();
  return { c, a, b, axis, r, len: a.distanceTo(b) };
}

function boneAxisParts(best) { return boneAxis(best.part); }

function fleshCapsule(a, b, radius) {
  const dir = b.clone().sub(a);
  const len = Math.max(0.001, dir.length());
  const g = new THREE.CapsuleGeometry(radius, len, 4, 10);
  const m = new THREE.Mesh(g);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(V(0, 1, 0), dir.normalize());
  return m;
}


let handMetaPromise = null;
function loadHandMeta() {
  if (!handMetaPromise) {
    handMetaPromise = fetch(import.meta.env.BASE_URL + "models/body-meta.json").then((r) => r.json()).catch(() => null);
  }
  return handMetaPromise;
}

function extractRightHand(A) {
  const mesh = A.organMeshes?.skin?.[0];
  if (!mesh) return null;
  const src = mesh.geometry;
  const pos = src.attributes.position;
  const index = src.index;
  if (!pos || !index) return null;
  mesh.updateWorldMatrix(true, false);
  A.root.updateWorldMatrix(true, false);
  const rootInv = new THREE.Matrix4().copy(A.root.matrixWorld).invert();
  const toLocal = new THREE.Matrix4().multiplyMatrices(rootInv, mesh.matrixWorld);
  const pts = [];
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).applyMatrix4(toLocal);
    pts.push(v.clone());
  }
  return { pts, index: index.array };
}

function handJoints(meta, pts) {
  if (!meta) return null;
  let maxY = -1e9;
  for (const p of pts) if (p.y > maxY) maxY = p.y;
  const sex = maxY < 1.66 ? "female" : "male";
  return meta[sex]?.joints || meta.male?.joints || null;
}

function selectHand(pts, J) {
  const w = V(...J["r-hand"]);
  const e = V(...J["r-elbow"]);
  const axis = w.clone().sub(e).normalize();
  const keep = new Uint8Array(pts.length);
  for (let i = 0; i < pts.length; i++) {
    const rel = pts[i].clone().sub(w);
    const along = rel.dot(axis);
    const radial = rel.clone().addScaledVector(axis, -along).length();
    keep[i] = along > -0.035 && radial < 0.12 && pts[i].x < -0.15 ? 1 : 0;
  }
  return keep;
}

function buildHandGeometry(pts, index, keep) {
  const map = new Int32Array(pts.length).fill(-1);
  const out = [];
  const idx = [];
  const use = (i) => {
    if (map[i] < 0) {
      map[i] = out.length / 3;
      out.push(pts[i].x, pts[i].y, pts[i].z);
    }
    return map[i];
  };
  for (let t = 0; t < index.length; t += 3) {
    const a = index[t], b = index[t + 1], c = index[t + 2];
    if (keep[a] && keep[b] && keep[c]) idx.push(use(a), use(b), use(c));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function rayHit(origin, dir, geo) {
  const pos = geo.attributes.position;
  const idx = geo.index.array;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  let best = Infinity;
  const hit = new THREE.Vector3();
  const tmp = new THREE.Vector3();
  const ray = new THREE.Ray(origin, dir.clone().normalize());
  for (let t = 0; t < idx.length; t += 3) {
    a.fromBufferAttribute(pos, idx[t]);
    b.fromBufferAttribute(pos, idx[t + 1]);
    c.fromBufferAttribute(pos, idx[t + 2]);
    const p = ray.intersectTriangle(a, b, c, false, tmp);
    if (!p) continue;
    const d = p.distanceTo(origin);
    if (d < best) { best = d; hit.copy(p); }
  }
  return best < Infinity ? hit.clone() : null;
}


function palmNormal(points) {
  const c = new THREE.Vector3();
  for (const q of points) c.add(q);
  c.multiplyScalar(1 / points.length);
  let xx=0, xy=0, xz=0, yy=0, yz=0, zz=0;
  for (const q of points) {
    const d = q.clone().sub(c);
    xx += d.x*d.x; xy += d.x*d.y; xz += d.x*d.z;
    yy += d.y*d.y; yz += d.y*d.z; zz += d.z*d.z;
  }
  // Smallest eigenvector of the covariance, via inverse iteration on a shifted matrix.
  const A = [[xx, xy, xz], [xy, yy, yz], [xz, yz, zz]];
  // power iteration for largest, then deflate twice
  const mul = (M, v) => [M[0][0]*v[0]+M[0][1]*v[1]+M[0][2]*v[2], M[1][0]*v[0]+M[1][1]*v[1]+M[1][2]*v[2], M[2][0]*v[0]+M[2][1]*v[1]+M[2][2]*v[2]];
  const norm = (v) => { const L = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0]/L, v[1]/L, v[2]/L]; };
  let v1 = [1, 0.2, 0.1];
  for (let i=0;i<30;i++) v1 = norm(mul(A, v1));
  const l1 = mul(A, v1).reduce((s, x, i) => s + x*v1[i], 0);
  const B = A.map((row, i) => row.map((x, j) => x - l1*v1[i]*v1[j]));
  let v2 = [0.1, 1, 0.2];
  for (let i=0;i<30;i++) {
    v2 = mul(B, v2);
    const d = v2[0]*v1[0]+v2[1]*v1[1]+v2[2]*v1[2];
    v2 = norm([v2[0]-d*v1[0], v2[1]-d*v1[1], v2[2]-d*v1[2]]);
  }
  const n = [v1[1]*v2[2]-v1[2]*v2[1], v1[2]*v2[0]-v1[0]*v2[2], v1[0]*v2[1]-v1[1]*v2[0]];
  return V(...norm(n));
}

export class Yellow3D {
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
    this.cues = {};
  }

  start(A, lang) {
    this.stop();
    this.A = A;
    this.lang = lang || "en";
    this.active = true;
    this.t = 0;
    this.setGhost(A);
    this.buildScene(bpCache);
    if (!bpCache) {
      loadBp().then((bp) => { if (bp && this.active && this.A === A) this.buildScene(bp); });
    }
  }

  setGhost(A) {
    this.restore();
    const saveMat = (m) => {
      if (!m || m.userData._ylSaved) return;
      if (m.isShaderMaterial && m.uniforms?.uOpacity) this.saved.push({ m, shader: true, op: m.uniforms.uOpacity.value });
      else this.saved.push({ m, shader: false, op: m.opacity, tr: m.transparent, dw: m.depthWrite });
      m.userData._ylSaved = true;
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
    ghost("skin", 0.26);
    ghost("liver", 0.08);
    ghost("gallbladder", 0.08);
    ghost("pancreas", 0.12);
    ghost("stomach", 0.18);
    ghost("smallIntestine", 0.16);
  }

  restore() {
    for (const s of this.saved) {
      if (s.shader) s.m.uniforms.uOpacity.value = s.op;
      else { s.m.opacity = s.op; s.m.transparent = s.tr; s.m.depthWrite = s.dw; s.m.needsUpdate = true; }
      delete s.m.userData._ylSaved;
    }
    this.saved = [];
  }

  buildScene(bp) {
    if (this.grp) {
      this.grp.traverse((o) => { if (o.isMesh) o.geometry?.dispose?.(); });
      if (this.grp.parent) this.grp.parent.remove(this.grp);
    }
    const A = this.A;
    this.grp = new THREE.Group();
    this.grp.name = "yellow3d";
    A.root.add(this.grp);

    const liverSite = meshCenter(A, "liver", V(-0.038, 1.088, 0.022));
    const abd = new THREE.Group();
    this.grp.add(abd);

    const mats = {
      0: new THREE.MeshPhysicalMaterial({ color: 0x8d3b32, roughness: 0.48, clearcoat: 0.15 }),
      1: new THREE.MeshPhysicalMaterial({ color: 0x65d83a, emissive: 0x247d0b, emissiveIntensity: 0.85, roughness: 0.35, clearcoat: 0.25, transparent: false, opacity: 1, side: THREE.DoubleSide }),
      2: new THREE.MeshPhysicalMaterial({ color: 0x35c9b0, emissive: 0x126b60, emissiveIntensity: 0.7, roughness: 0.42, side: THREE.DoubleSide }),
      3: new THREE.MeshPhysicalMaterial({ color: 0xd8a15a, roughness: 0.5 }),
      4: new THREE.MeshPhysicalMaterial({ color: 0xe0a090, roughness: 0.5, transparent: true, opacity: 0.85 }),
    };

    let liverCenter = liverSite.clone();
    let gbCenter = liverSite.clone().add(V(-0.02, -0.03, 0.04));
    let ductCenter = liverSite.clone().add(V(0.01, -0.04, 0.03));
    let duoCenter = liverSite.clone().add(V(0.02, -0.07, 0.03));

    let ductPoints = null;
    let stoneAt = ductCenter.clone();
    if (bp) {
      const lb = boundsOf(bp, 0);
      const bpLiver = lb.getCenter(new THREE.Vector3());
      const offset = liverSite.clone().sub(bpLiver);
      abd.position.copy(offset);
      // The biliary tract lies mostly behind the liver, duodenum and pancreas.
      // Draw the same true-scale meshes again as a translucent overlay so its course can be followed.
      const ghostBile = {
        1: new THREE.MeshBasicMaterial({ color: 0x62d83b, transparent: true, opacity: 0.62, depthTest: false, depthWrite: false, side: THREE.FrontSide }),
        2: new THREE.MeshBasicMaterial({ color: 0x35d6c0, transparent: true, opacity: 0.88, depthTest: false, depthWrite: false, side: THREE.DoubleSide }),
      };
      for (const p of bp) {
        if (p.gid > 4) continue;
        const m = new THREE.Mesh(geoOf(p), mats[p.gid]);
        m.userData.gid = p.gid;
        abd.add(m);
        if (ghostBile[p.gid]) {
          const overlay = new THREE.Mesh(m.geometry, ghostBile[p.gid]);
          overlay.renderOrder = 12;
          m.add(overlay);
        }
      }
      const cOf = (gid) => boundsOf(bp, gid).getCenter(new THREE.Vector3()).add(offset);
      liverCenter = cOf(0);
      duoCenter = cOf(4);

      // Label the exposed lower front (fundus) of the gallbladder, not its hidden bounding-box center.
      const gbPart = bp.find((p) => p.gid === 1);
      if (gbPart) {
        const gbBox = boundsOf(bp, 1);
        const size = gbBox.getSize(new THREE.Vector3());
        const target = V(gbBox.min.x + size.x * 0.36, gbBox.min.y + size.y * 0.13, gbBox.max.z - size.z * 0.06);
        let bestD = Infinity;
        for (let i = 0; i < gbPart.pos.length; i += 3) {
          const v = V(gbPart.pos[i], gbPart.pos[i + 1], gbPart.pos[i + 2]);
          const d = v.distanceTo(target);
          if (d < bestD) { bestD = d; gbCenter.copy(v).add(offset); }
        }
      }

      // The longest biliary mesh (FJ3079) runs from the common hepatic duct down the common bile duct to the duodenum.
      const ducts = bp.filter((p) => p.gid === 2);
      let main = null, mainH = -1;
      for (const p of ducts) {
        let lo = Infinity, hi = -Infinity;
        for (let i = 1; i < p.pos.length; i += 3) { lo = Math.min(lo, p.pos[i]); hi = Math.max(hi, p.pos[i]); }
        if (hi - lo > mainH) { mainH = hi - lo; main = { p, lo, hi }; }
      }
      if (main) {
        const slice = (f) => {
          const y = main.hi + (main.lo - main.hi) * f;
          const w = Math.max(0.0025, mainH * 0.045);
          const c = new THREE.Vector3();
          let n = 0;
          for (let i = 0; i < main.p.pos.length; i += 3) {
            if (Math.abs(main.p.pos[i + 1] - y) <= w) { c.add(V(main.p.pos[i], main.p.pos[i + 1], main.p.pos[i + 2])); n++; }
          }
          if (!n) return V(0, y, 0).add(offset);
          return c.multiplyScalar(1 / n).add(offset);
        };
        ductPoints = [];
        for (let i = 0; i <= 10; i++) ductPoints.push(slice(0.02 + 0.96 * i / 10));
        ductCenter.copy(slice(0.36));
        stoneAt = slice(0.65).clone();
      }
    }

    // Small old red blood cells turn into yellow bilirubin and travel liver → hepatic duct → common bile duct → duodenum.
    const pathPts = ductPoints
      ? [
          liverCenter.clone().add(V(-0.070, 0.030, 0.075)),
          liverCenter.clone().add(V(-0.035, 0.018, 0.060)),
          ...ductPoints,
          duoCenter.clone().add(V(-0.040, -0.008, 0.010)),
        ]
      : [liverCenter.clone().add(V(-0.055, 0.035, 0.055)), liverCenter.clone(), gbCenter.clone(), ductCenter.clone(), duoCenter.clone()];
    const path = new THREE.CatmullRomCurve3(pathPts);
    const curveT = (pt) => {
      let best = Infinity, bt = 0;
      for (let i = 0; i <= 400; i++) {
        const t = i / 400;
        const d = path.getPointAt(t).distanceToSquared(pt);
        if (d < best) { best = d; bt = t; }
      }
      return bt;
    };
    const cellEnd = curveT(pathPts[1]);
    const stoneT = ductPoints ? curveT(stoneAt) : 0.6;

    const particles = [];
    const pMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xeab308, emissiveIntensity: 0.55, roughness: 0.35, depthTest: false, depthWrite: false, transparent: true, opacity: 0.95 });
    const pGeo = new THREE.SphereGeometry(0.0021, 10, 8);
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(pGeo, pMat);
      m.userData.o = i / 14;
      m.renderOrder = 14;
      this.grp.add(m);
      particles.push(m);
    }
    const rbcMark = new THREE.Group();
    const cellGeo = new THREE.SphereGeometry(0.0035, 16, 10);
    const cellMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0x7f1d1d, emissiveIntensity: 0.55, roughness: 0.45, depthTest: false, depthWrite: false, transparent: true });
    for (let i = 0; i < 3; i++) {
      const cell = new THREE.Mesh(cellGeo, cellMat);
      cell.scale.set(1, 1, 0.42);
      cell.userData.o = i / 3;
      cell.renderOrder = 14;
      rbcMark.add(cell);
    }
    this.grp.add(rbcMark);

    const stoneGeo = new THREE.IcosahedronGeometry(0.0052, 1);
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x6b3518, emissive: 0x8a4b1f, transparent: true, depthTest: false, depthWrite: false, flatShading: true, roughness: 0.65 });
    const stone = new THREE.Group();
    stone.position.copy(stoneAt);
    const stoneCore = new THREE.Mesh(stoneGeo, stoneMat);
    stoneCore.renderOrder = 16;
    const stoneRim = new THREE.Mesh(
      new THREE.RingGeometry(0.0063, 0.0078, 32),
      new THREE.MeshBasicMaterial({ color: 0xfff7ed, transparent: true, opacity: 0.95, depthTest: false, depthWrite: false, side: THREE.DoubleSide }),
    );
    stoneRim.renderOrder = 16;
    stone.add(stoneCore, stoneRim);
    stone.visible = false;
    this.grp.add(stone);

    // sclerae aligned to the site eyeballs
    const eyeR = meshCenter(A, "eyeball", V(0, 1.62, 0.12));
    const scleraMeshes = [];
    const scleraMat = new THREE.MeshPhysicalMaterial({ color: 0xf4f1ea, roughness: 0.28, clearcoat: 0.4 });
    if (bp) {
      for (const gid of [5, 6]) {
        const parts = bp.filter((p) => p.gid === gid);
        if (!parts.length) continue;
        const bc = robustCenter(bp, gid);
        // site eyeball: pick the eyeball mesh whose center x sign matches this sclera
        const target = this.eyeTarget(A, bc.x >= 0 ? 1 : -1);
        const m = new THREE.Mesh(geoOf(parts[0]), scleraMat.clone());
        m.position.copy(target).sub(bc);
        // position is applied to geometry in BP coords, so mesh position = target - bpCenter
        this.grp.add(m);
        scleraMeshes.push(m);
      }
    }
    const scleraAnchor = this.eyeTarget(A, -1);

    // Realistic right hand from the site body skin (MakeHuman, CC0), true scale, seated where the body hand is.
    // BodyParts3D hand bones stay hidden inside it. Nails sit on the dorsal fingertip.
    const hand = new THREE.Group();
    this.grp.add(hand);
    const nails = [];
    let nailAnchor = V(-0.50, 0.98, 0.30);
    const skinHand = extractRightHand(A);
    const finishHand = (meta) => {
      if (!skinHand || !meta || !this.active) return;
      const J = handJoints(meta, skinHand.pts);
      if (!J) return;
      const keep = selectHand(skinHand.pts, J);
      const geo = buildHandGeometry(skinHand.pts, skinHand.index, keep);
      const skinMat = new THREE.MeshPhysicalMaterial({ color: 0xe0b090, roughness: 0.58, metalness: 0, clearcoat: 0.06 });
      hand.add(new THREE.Mesh(geo, skinMat));
      const placed = this.placeSkinNails(geo, J, hand, nails);
      if (placed) {
        this.C.nail = placed.nail;
        this.C.hand = placed.center;
        this.C.dorsal = placed.dorsal;
      }
      this._dbg = nails.map((n) => {
        n.geometry.computeBoundingBox();
        const b = n.geometry.boundingBox;
        const w = new THREE.Vector3();
        n.getWorldPosition(w);
        return { p: w.toArray().map((x)=>+x.toFixed(4)), size: [b.max.x-b.min.x, b.max.y-b.min.y, b.max.z-b.min.z].map((x)=>+x.toFixed(4)), q: n.quaternion.toArray().map((x)=>+x.toFixed(3)), vis: n.visible };
      });
      this.setStep(this.step);
      if (this.onHandReady) this.onHandReady();
    };
    if (skinHand) loadHandMeta().then((meta) => { if (this.active && this.grp) finishHand(meta); });
    if (bp) {
      const hb = boundsOf(bp, 7);
      const bpHand = hb.getCenter(new THREE.Vector3());
      const siteHand = this.handTarget(A);
      const boneHold = new THREE.Group();
      boneHold.position.copy(siteHand).sub(bpHand);
      const boneMat = new THREE.MeshPhysicalMaterial({ color: 0xebe3d0, roughness: 0.45 });
      for (const p of bp.filter((q) => q.gid === 7)) {
        const bone = new THREE.Mesh(geoOf(p), boneMat);
        bone.visible = false;
        boneHold.add(bone);
      }
      hand.add(boneHold);
    }

    this.cues = { particles, path, stone, scleraMeshes, nails, rbcMark, abd, hand, cellEnd, stoneT };
    this.grp.updateMatrixWorld(true);
    this._dbg = nails.map((n) => { n.geometry.computeBoundingBox(); const b = n.geometry.boundingBox; const w = new THREE.Vector3(); n.getWorldPosition(w); A.root.worldToLocal(w); return { p: w.toArray().map((x)=>+x.toFixed(3)), by: [ +b.min.y.toFixed(4), +b.max.y.toFixed(4) ] }; });
    this._handPos = hand.position.toArray().map((x) => +x.toFixed(3));
    this.C = {
      liver: liverCenter,
      gallbladder: gbCenter,
      duct: ductCenter,
      sclera: scleraAnchor,
      nail: nailAnchor,
    };
    this.ensureLabels();
    this.setStep(this.step);
  }

  eyeTarget(A, sign) {
    const box = new THREE.Box3();
    let n = 0;
    const p = new THREE.Vector3();
    for (const m of A.organMeshes?.eyeball || []) {
      m.updateWorldMatrix(true, false);
      const pos = m.geometry?.attributes?.position;
      if (!pos) continue;
      for (let i = 0; i < pos.count; i++) {
        p.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld);
        A.root.worldToLocal(p);
        if (sign < 0 ? p.x < -0.005 : p.x > 0.005) { box.expandByPoint(p); n++; }
      }
    }
    if (n > 8) return box.getCenter(new THREE.Vector3());
    return V(sign * 0.03, 1.62, 0.12);
  }

  handTarget(A) {
    // Use the right-hand skin region via joints if present, else a fallback near the right hand.
    const J = A?.body?.J || A?.J;
    if (J && J["r-hand"]) return V(J["r-hand"][0], J["r-hand"][1], J["r-hand"][2]);
    return V(-0.42, 0.97, 0.16);
  }


  placeSkinNails(geo, J, hand, nails) {
    const P = (k) => V(...J[k]);
    const knuckles = [P("r-finger-2-1"), P("r-finger-3-1"), P("r-finger-4-1"), P("r-finger-5-1"), P("r-hand")];
    const n = palmNormal(knuckles);
    let vote = 0;
    for (let f = 2; f <= 5; f++) {
      const a = P("r-finger-" + f + "-1"), b = P("r-finger-" + f + "-2"), tip = P("r-finger-" + f + "-4");
      const ab = b.clone().sub(a).normalize();
      const off = tip.clone().sub(a);
      off.addScaledVector(ab, -off.dot(ab));
      vote += off.dot(n);
    }
    const palm = n.clone().multiplyScalar(vote >= 0 ? 1 : -1);
    const dorsal = palm.clone(); // flipped after view check if needed

    let anchor = null;
    for (let f = 1; f <= 5; f++) {
      const dip = P("r-finger-" + f + "-3");
      const tip = P("r-finger-" + f + "-4");
      const dir = tip.clone().sub(dip).normalize();
      const seg = dip.distanceTo(tip);
      const freeAt = tip.clone().addScaledVector(dir, -seg * 0.08);
      const cutAt = dip.clone().lerp(tip, 0.42);
      const len = Math.max(0.008, freeAt.distanceTo(cutAt));
      const mid = freeAt.clone().add(cutAt).multiplyScalar(0.5);
      const surf = rayHit(mid.clone().addScaledVector(dorsal, 0.03), dorsal.clone().negate(), geo);
      const width = f === 1 ? 0.0115 : f === 5 ? 0.0072 : 0.0092;
      const nailMat = new THREE.MeshPhysicalMaterial({ color: 0xf3d2c4, roughness: 0.3, clearcoat: 0.6, side: THREE.DoubleSide, depthTest: false, depthWrite: false });
      const nail = new THREE.Mesh(nailPlate(len, width, 0.0005), nailMat);
      const along = dir.clone().negate();
      const dors = dorsal.clone().addScaledVector(along, -dorsal.dot(along)).normalize();
      const side = new THREE.Vector3().crossVectors(along, dors).normalize();
      dors.crossVectors(side, along).normalize();
      nail.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(side, along, dors));
      const freeSurf = rayHit(freeAt.clone().addScaledVector(dorsal, 0.03), dorsal.clone().negate(), geo) || surf || freeAt.clone().addScaledVector(dorsal, 0.006);
      nail.position.copy(freeSurf).addScaledVector(dors, 0.0007);
      nail.renderOrder = 30;
      hand.add(nail);
      nails.push(nail);
      if (f === 3) anchor = nail.position.clone();
    }
    const center = P("r-hand").clone().lerp(P("r-finger-3-4"), 0.45);
    return { nail: anchor || center, center, dorsal };
  }

  distalTips(bp, gid) {
    // Split hand vertices into clusters by proximity is heavy; instead use the five distal ends
    // as the extreme points along the finger axis (lowest Y in BP hand, fingers point down).
    const pts = [];
    for (const p of bp) {
      if (p.gid !== gid) continue;
      for (let i = 0; i < p.pos.length; i += 3) pts.push(V(p.pos[i], p.pos[i + 1], p.pos[i + 2]));
    }
    if (!pts.length) return [];
    // fingers extend toward decreasing y in this dataset (hand bbox y 0.65..0.80)
    const sorted = pts.slice().sort((a, b) => a.y - b.y);
    const tips = [];
    for (const p of sorted) {
      if (tips.every((t) => t.pos.distanceTo(p) > 0.016)) {
        const quat = new THREE.Quaternion();
        tips.push({ pos: p.clone().add(V(0, -0.001, 0.004)), quat });
      }
      if (tips.length >= 5) break;
    }
    return tips;
  }

  ensureLabels() {
    if (this.lab) return;
    this.lab = document.createElement("div");
    this.lab.id = "yellow3d-labels";
    document.body.appendChild(this.lab);
    this.svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    this.svg.id = "yellow3d-leaders";
    this.svg.setAttribute("class", "hem3d-leaders");
    this.svg.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:20;";
    document.body.appendChild(this.svg);
    for (const k of Object.keys(LBL)) {
      const e = document.createElement("div");
      e.className = "hem3d-lbl yellow";
      e.dataset.k = k;
      this.lab.appendChild(e);
      const ln = document.createElementNS("http://www.w3.org/2000/svg", "line");
      ln.dataset.k = k;
      ln.setAttribute("stroke", "rgba(250, 204, 21, 0.8)");
      ln.setAttribute("stroke-width", "1.35");
      this.svg.appendChild(ln);
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.dataset.k = k;
      dot.setAttribute("r", "3.2");
      dot.setAttribute("fill", "#fef08a");
      dot.setAttribute("stroke", "#1c1917");
      dot.setAttribute("stroke-width", "1.2");
      this.svg.appendChild(dot);
    }
  }

  labelText(k) {
    const s = LBL[k]?.[this.lang] || LBL[k]?.en || k;
    return this.lang === "ja" ? rubyJa(s) : s;
  }

  setStep(idx) {
    this.step = Math.max(0, Math.min(11, idx | 0));
  }

  rebuild(A) {
    if (!this.active) return;
    const st = this.step, lg = this.lang;
    this.start(A, lg);
    this.setStep(st);
  }

  stop() {
    this.active = false;
    if (this.grp) {
      this.grp.parent?.remove(this.grp);
      this.grp.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
      this.grp = null;
    }
    if (this.lab) { this.lab.remove(); this.lab = null; }
    if (this.svg) { this.svg.remove(); this.svg = null; }
    this.restore();
  }

  viewKind() {
    const s = this.step;
    if (s >= 3 && s <= 5) return "hand";
    // The three-types step shows the gallstone blocking the common bile duct.
    if (s === 6 || s === 8) return "eyes";
    return "abdomen";
  }

  framing(mini) {
    const mobile = window.innerWidth < 860;
    const kind = this.viewKind();
    let c = this.C ? this.C.liver.clone() : V(-0.04, 1.09, 0.03);
    if (kind === "hand" && this.C) c = (this.C.hand || this.C.nail).clone();
    if (kind === "eyes" && this.C) c = this.C.sclera.clone();
    if (this.A && this.A.root) this.A.root.localToWorld(c);
    const dist = kind === "hand" ? (mobile ? 0.78 : 0.58) : kind === "eyes" ? (mobile ? 0.62 : 0.46) : (mobile ? (mini ? 1.5 : 1.15) : (mini ? 0.72 : 0.62));
    const tgt = c.clone();
    if (mobile && kind === "abdomen") tgt.y -= 0.18;
    if (mobile && kind === "hand") tgt.y -= 0.28;
    if (mobile && kind === "eyes") tgt.y -= 0.16;
    const pos = tgt.clone().add(V(0.0, 0.02, dist));
    if (kind === "hand" && this.C && this.C.dorsal) {
      const d = this.C.dorsal.clone().normalize();
      pos.copy(tgt).addScaledVector(d, dist * 0.95).add(V(0, 0.012, 0));
    }
    return { pos, target: tgt };
  }

  update(dt, cam, lang) {
    if (!this.active || !this.cues?.particles) return;
    if (lang && lang !== this.lang) this.lang = lang;
    this.t += dt;
    const s = this.step;
    const ch = Math.floor(s / 3);
    const pulse = 0.5 + 0.5 * Math.sin(this.t * 2.4);
    const kind = this.viewKind();

    if (this.cues.abd) this.cues.abd.visible = kind !== "hand";
    if (this.cues.hand) this.cues.hand.visible = kind === "hand";
    if (this.cues.rbcMark) this.cues.rbcMark.visible = kind === "abdomen";
    const blocked = kind === "abdomen" && (s === 2 || s === 7 || s === 8);
    const cu = this.cues;
    if (cu.rbcMark) {
      for (const cell of cu.rbcMark.children) {
        const f = (cell.userData.o + this.t * 0.16) % 1;
        cell.position.copy(cu.path.getPointAt(Math.min(0.999, f * cu.cellEnd)));
        const k = f > 0.75 ? Math.max(0.05, (1 - f) / 0.25) : Math.min(1, f / 0.08 + 0.15);
        cell.scale.set(k, k, 0.42 * k);
      }
    }

    for (const m of this.cues.particles) {
      let f = (m.userData.o + this.t * 0.08) % 1;
      let tt = cu.cellEnd + f * (1 - cu.cellEnd);
      if (blocked) {
        // Backed-up bile collects above the gallstone instead of passing into the intestine.
        const span = Math.max(0.001, cu.stoneT - 0.035 - cu.cellEnd);
        tt = cu.cellEnd + Math.min(1, f / 0.8) * span;
      }
      m.position.copy(this.cues.path.getPointAt(Math.min(1, tt)));
      m.visible = kind === "abdomen" && (ch === 0 || ch === 2 || ch === 3);
    }
    this.cues.stone.visible = blocked;
    if (blocked) this.cues.stone.quaternion.copy(cam.quaternion);

    const yellowEye = ch === 2;
    for (const m of this.cues.scleraMeshes) {
      m.material.color.setHex(yellowEye ? 0xf2d24a : 0xf4f1ea);
      m.material.emissive = new THREE.Color(yellowEye ? 0xc9a227 : 0x000000);
      m.material.emissiveIntensity = yellowEye ? 0.25 : 0;
      m.visible = true;
    }

    for (const n of this.cues.nails) {
      const yellowNail = ch === 1;
      n.material.color.setHex(yellowNail ? 0xe0b423 : 0xf3d2c4);
      n.scale.setScalar(yellowNail ? 1.15 : 1);
      n.visible = kind === "hand";
    }

    this.updateLabels(cam);
  }

  updateLabels(cam) {
    if (!this.active || !this.lab || !cam || !this.C) return;
    const W = window.innerWidth, H = window.innerHeight;
    const mob = W <= 900;
    const kind = this.viewKind();
    const off = {
      liver: [-150, -95],
      gallbladder: mob ? [-115, 35] : [-145, 42],
      duct: mob ? [65, -12] : [125, -70],
      sclera: [-80, -36],
      nail: [78, -30],
    };
    const proj = (worldPt) => {
      const p = worldPt.clone().project(cam);
      return { x: (p.x * 0.5 + 0.5) * W, y: (-p.y * 0.5 + 0.5) * H, z: p.z };
    };
    for (const k of Object.keys(LBL)) {
      const el = this.lab.querySelector('[data-k="' + k + '"]');
      const ln = this.svg?.querySelector('[data-k="' + k + '"]');
      if (!el) continue;
      const relevant = kind === "hand" ? k === "nail" : kind === "eyes" ? k === "sclera" : (k === "liver" || k === "gallbladder" || k === "duct");
      if (!relevant) {
        el.style.display = "none";
        if (ln) ln.style.display = "none";
        const dot = this.svg?.querySelector('circle[data-k="' + k + '"]');
        if (dot) dot.style.display = "none";
        continue;
      }
      const wp = this.C[k].clone();
      this.A.root.localToWorld(wp);
      const sp = proj(wp);
      const [ox, oy] = off[k];
      el.style.display = "";
      el.innerHTML = this.labelText(k);
      const w = el.offsetWidth || 0, h = el.offsetHeight || 0;
      let bx = sp.x + ox;
      let by = sp.y + oy;
      if (mob && kind === "abdomen") {
        bx = Math.max(8, Math.min(W - w - 8, bx));
        by = Math.max(55, Math.min(H - h - 8, by));
      }
      el.style.left = bx + "px";
      el.style.top = by + "px";
      if (ln) {
        ln.style.display = "";
        ln.setAttribute("x1", sp.x.toFixed(1));
        ln.setAttribute("y1", sp.y.toFixed(1));
        const ex = Math.max(bx, Math.min(bx + w, sp.x));
        const ey = Math.max(by, Math.min(by + h, sp.y));
        ln.setAttribute("x2", ex.toFixed(1));
        ln.setAttribute("y2", ey.toFixed(1));
      }
      const dot = this.svg?.querySelector('circle[data-k="' + k + '"]');
      if (dot) {
        dot.style.display = "";
        dot.setAttribute("cx", sp.x.toFixed(1));
        dot.setAttribute("cy", sp.y.toFixed(1));
      }
    }
  }
}
