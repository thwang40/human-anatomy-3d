import * as THREE from "three";

// Anatomical leg and foot bones from BodyParts3D 4.0 (DBCLS), CC BY 4.0.
// Stored in BodyParts3D space converted to the app axes (x, z, -y), metres.
// Groups: 0 femur, 1 tibia/fibula/patella, 2 foot bones.

export function decodeLegBones(buf) {
  const dv = new DataView(buf);
  const magic = String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3));
  if (magic !== "FBON") throw new Error("bad leg bone asset");
  const count = dv.getUint32(8, true);
  const qmin = [0, 1, 2].map((i) => dv.getFloat32(12 + i * 4, true));
  const scale = [0, 1, 2].map((i) => dv.getFloat32(24 + i * 4, true));
  const lm = [];
  for (let i = 0; i < 24; i++) lm.push(dv.getFloat32(36 + i * 4, true));
  const landmarks = [0, 1].map((side) => {
    const o = side * 12;
    const v = (k) => new THREE.Vector3(lm[o + k * 3], lm[o + k * 3 + 1], lm[o + k * 3 + 2]);
    return { hip: v(0), knee: v(1), ankle: v(2), toe: v(3) };
  });
  let off = 36 + 96;
  const meshes = [];
  for (let i = 0; i < count; i++) {
    const group = dv.getUint8(off), side = dv.getUint8(off + 1), toe = dv.getUint8(off + 2);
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
    meshes.push({ group, side, toe, pos, idx });
  }
  return { meshes, landmarks };
}

function frame(up, forward) {
  const y = up.clone().normalize();
  const z = forward.clone().addScaledVector(y, -forward.dot(y));
  if (z.lengthSq() < 1e-10) z.set(0, 0, 1);
  z.normalize();
  const x = new THREE.Vector3().crossVectors(y, z).normalize();
  z.crossVectors(x, y).normalize();
  return new THREE.Matrix4().makeBasis(x, y, z);
}

function similarity(srcA, srcB, dstA, dstB, srcFwd, dstFwd, anchorSrc, anchorDst, scale) {
  const Rs = frame(srcB.clone().sub(srcA), srcFwd);
  const Rd = frame(dstB.clone().sub(dstA), dstFwd);
  const R = Rd.multiply(Rs.transpose());
  const M = new THREE.Matrix4().makeTranslation(anchorDst.x, anchorDst.y, anchorDst.z);
  M.multiply(new THREE.Matrix4().makeScale(scale, scale, scale));
  M.multiply(R);
  M.multiply(new THREE.Matrix4().makeTranslation(-anchorSrc.x, -anchorSrc.y, -anchorSrc.z));
  return M;
}

// Subtle cavity shading so joints and arches read as bone rather than flat plastic.
function cavityColors(geo) {
  const pos = geo.attributes.position, nor = geo.attributes.normal;
  const n = pos.count;
  const key = new Map();
  const ids = new Int32Array(n);
  const px = [], py = [], pz = [];
  for (let i = 0; i < n; i++) {
    const k = Math.round(pos.getX(i) * 1e5) + "," + Math.round(pos.getY(i) * 1e5) + "," + Math.round(pos.getZ(i) * 1e5);
    let id = key.get(k);
    if (id === undefined) { id = px.length; key.set(k, id); px.push(pos.getX(i)); py.push(pos.getY(i)); pz.push(pos.getZ(i)); }
    ids[i] = id;
  }
  const m = px.length;
  const adj = Array.from({ length: m }, () => []);
  const idx = geo.index.array;
  for (let t = 0; t < idx.length; t += 3) {
    const a = ids[idx[t]], b = ids[idx[t + 1]], c = ids[idx[t + 2]];
    adj[a].push(b, c); adj[b].push(a, c); adj[c].push(a, b);
  }
  const nrm = new Float32Array(m * 3);
  for (let i = 0; i < n; i++) { const id = ids[i]; nrm[id * 3] += nor.getX(i); nrm[id * 3 + 1] += nor.getY(i); nrm[id * 3 + 2] += nor.getZ(i); }
  const occ = new Float32Array(m);
  for (let i = 0; i < m; i++) {
    const nx = nrm[i * 3], ny = nrm[i * 3 + 1], nz = nrm[i * 3 + 2];
    const nl = Math.hypot(nx, ny, nz) || 1;
    let sx = 0, sy = 0, sz = 0, cnt = 0;
    const seen = new Set();
    for (const j of adj[i]) {
      if (seen.has(j)) continue;
      seen.add(j); sx += px[j]; sy += py[j]; sz += pz[j]; cnt++;
    }
    if (!cnt) continue;
    const dx = sx / cnt - px[i], dy = sy / cnt - py[i], dz = sz / cnt - pz[i];
    // Neighbour centroid lies inward on convex bone and outward in cavities.
    const d = (dx * nx + dy * ny + dz * nz) / nl;
    occ[i] = d;
  }
  let lo = Infinity, hi = -Infinity;
  for (let i = 0; i < m; i++) { lo = Math.min(lo, occ[i]); hi = Math.max(hi, occ[i]); }
  const span = Math.max(1e-6, hi - lo);
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const t = (occ[ids[i]] - lo) / span; // high = concave
    const shade = 1 - 0.28 * Math.pow(Math.max(0, t - 0.35) / 0.65, 1.2);
    col[i * 3] = shade; col[i * 3 + 1] = shade * 0.985; col[i * 3 + 2] = shade * 0.95;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
}

export function addLegBones(asset, J, addMesh, boneMat) {
  if (!asset) return false;
  const jv = (n) => new THREE.Vector3(...J[n]);
  for (const [side, k] of [[0, "r"], [1, "l"]]) {
    const S = asset.landmarks[side];
    const hip = jv(k + "-upper-leg"), knee = jv(k + "-knee"), ankle = jv(k + "-ankle");
    const toes = [1, 2, 3, 4].filter((i) => J[k + "-toe-1-" + i]).map((i) => jv(k + "-toe-1-" + i));
    const toe = toes.length ? toes[toes.length - 1] : jv(k + "-foot-2");
    const srcShinFwd = S.toe.clone().sub(S.ankle);
    const dstShinFwd = toe.clone().sub(ankle);
    const shinScale = knee.distanceTo(ankle) / S.knee.distanceTo(S.ankle);
    const footScale = ankle.distanceTo(toe) / S.ankle.distanceTo(S.toe);
    const femurScale = hip.distanceTo(knee) / S.hip.distanceTo(S.knee);
    const Mleg = similarity(S.ankle, S.knee, ankle, knee, srcShinFwd, dstShinFwd, S.ankle, ankle, shinScale);
    const Mfoot = similarity(S.ankle, S.knee, ankle, knee, srcShinFwd, dstShinFwd, S.ankle, ankle, footScale);
    const srcFemFwd = S.toe.clone().sub(S.ankle);
    const Mfem = similarity(S.knee, S.hip, knee, hip, srcFemFwd, dstShinFwd, S.knee, knee, femurScale);
    const built = [];
    for (const m of asset.meshes) {
      if (m.side !== side) continue;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(m.pos.slice(), 3));
      geo.setIndex(new THREE.BufferAttribute(m.idx.slice(), 1));
      const M = m.group === 0 ? Mfem : m.group === 1 ? Mleg : Mfoot;
      geo.applyMatrix4(M);
      geo.computeVertexNormals();
      cavityColors(geo);
      const organ = m.group === 2 ? "footBones" : m.group === 3 ? "patella" : "lowerLimbBones";
      const mesh = addMesh(organ, geo, boneMat);
      mesh.userData.boneSide = k;
      if (m.toe) mesh.userData.toeIndex = m.toe;
      built.push({ mesh, group: m.group });
    }
    // BodyParts3D plantar surface sits slightly below the MakeHuman sole.
    // Lift only the foot bones so they rest inside the sole, keeping the ankle overlap.
    let minY = Infinity;
    const v = new THREE.Vector3();
    for (const b of built) {
      if (b.group !== 2) continue;
      const pos = b.mesh.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) minY = Math.min(minY, pos.getY(i));
    }
    const lift = Number.isFinite(minY) ? Math.max(0, 0.0025 - minY) : 0;
    if (lift > 0) for (const b of built) if (b.group === 2) b.mesh.geometry.translate(0, lift, 0);
  }
  return true;
}
