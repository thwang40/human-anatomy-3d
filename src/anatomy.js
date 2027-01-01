import * as THREE from "three";
import { addLegBones } from "./legbones.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const smooth = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const lerp = (a, b, t) => a + (b - a) * t;

/** Tube along a CatmullRom curve with variable radius and end caps. */
export function taper(points, radii, { segments = 64, radial = 12, caps = true, sx = 1, sy = 1, radiusFn = null } = {}) {
  const curve = new THREE.CatmullRomCurve3(points, false, "centripetal");
  const frames = curve.computeFrenetFrames(segments, false);
  const pos = [], nor = [], uv = [], idx = [];
  const rAt = (t) => {
    if (radiusFn) return radiusFn(t);
    if (typeof radii === "number") return radii;
    const f = t * (radii.length - 1), i = Math.min(Math.floor(f), radii.length - 2), k = f - i;
    return radii[i] * (1 - k) + radii[i + 1] * k;
  };
  const centers = [], tangents = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments, P = curve.getPointAt(t);
    centers.push(P); tangents.push(frames.tangents[i]);
    const N = frames.normals[i], B = frames.binormals[i], r = rAt(t);
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      pos.push(P.x + (N.x * c * sx + B.x * s * sy) * r, P.y + (N.y * c * sx + B.y * s * sy) * r, P.z + (N.z * c * sx + B.z * s * sy) * r);
      const n = new THREE.Vector3().addScaledVector(N, c / sx).addScaledVector(B, s / sy).normalize();
      nor.push(n.x, n.y, n.z); uv.push(t * 4, j / radial);
    }
  }
  const row = radial + 1;
  for (let i = 0; i < segments; i++) for (let j = 0; j < radial; j++) { const a = i * row + j, b = (i + 1) * row + j; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  if (caps) for (const [ring, sign] of [[0, -1], [segments, 1]]) {
    const T = tangents[ring], C = centers[ring], base = pos.length / 3;
    pos.push(C.x, C.y, C.z); nor.push(T.x * sign, T.y * sign, T.z * sign); uv.push(0.5, 0.5);
    for (let j = 0; j <= radial; j++) { const k = (ring * row + j) * 3; pos.push(pos[k], pos[k + 1], pos[k + 2]); nor.push(T.x * sign, T.y * sign, T.z * sign); uv.push(0, 0); }
    for (let j = 0; j < radial; j++) { if (sign < 0) idx.push(base, base + 2 + j, base + 1 + j); else idx.push(base, base + 1 + j, base + 2 + j); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  { const st = Math.max(1, Math.floor(segments / 120)), path = []; for (let i = 0; i <= segments; i += st) path.push(centers[i].clone()); if ((segments % st) !== 0) path.push(centers[segments].clone()); g.userData.path = path; }
  return g;
}

function ellipsoid(c, s, seg = 32, deform = null) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75));
  if (deform) { const p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); deform(v); p.setXYZ(i, v.x, v.y, v.z); } }
  g.scale(s[0], s[1], s[2]); g.translate(c[0], c[1], c[2]); g.computeVertexNormals();
  return g;
}

// ---------- Procedural textures (bump maps) ----------
function noiseCanvas(size, fn) {
  const c = document.createElement("canvas"); c.width = c.height = size;
  const ctx = c.getContext("2d"), img = ctx.createImageData(size, size);
  const G = 64, grid = new Float32Array(G * G).map(() => Math.random());
  const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi; const g = (a, b) => grid[((b % G + G) % G) * G + ((a % G + G) % G)]; const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); return lerp(lerp(g(xi, yi), g(xi + 1, yi), u), lerp(g(xi, yi + 1), g(xi + 1, yi + 1), u), v); };
  const fbm = (x, y) => { let a = 0, f = 1, w = 0.5; for (let o = 0; o < 5; o++) { a += w * vn(x * f, y * f); f *= 2; w *= 0.5; } return a; };
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const v = clamp(fn(x / size, y / size, fbm), 0, 1) * 255, i = (y * size + x) * 4; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; return tex;
}
let TEX = null;
function textures() {
  if (TEX || typeof document === "undefined") return TEX;
  TEX = {
    tissue: noiseCanvas(256, (x, y, f) => f(x * 16, y * 16)),
    gyri: noiseCanvas(512, (x, y, f) => 1 - Math.abs(Math.sin((f(x * 7, y * 7) * 3 + f(x * 3 + 5, y * 3) ) * 9.0))),
    folia: noiseCanvas(256, (x, y, f) => 0.5 + 0.5 * Math.sin(y * 140 + f(x * 6, y * 6) * 4)),
    muscle: noiseCanvas(256, (x, y, f) => 0.5 + 0.35 * Math.sin(x * 90 + f(x * 4, y * 20) * 6) + 0.15 * f(x * 30, y * 30)),
    bone: noiseCanvas(256, (x, y, f) => 0.6 + 0.4 * f(x * 24, y * 24)),
  };
  TEX.gyri.repeat.set(2, 2); TEX.tissue.repeat.set(2, 2);
  return TEX;
}

function shellMaterial(color, rimColor) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.FrontSide,
    uniforms: { uOpacity: { value: 0.22 }, uColor: { value: new THREE.Color(color) }, uRim: { value: new THREE.Color(rimColor) }, uHighlight: { value: 0 } },
    vertexShader: "varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",
    fragmentShader: [
      "uniform float uOpacity; uniform vec3 uColor; uniform vec3 uRim; uniform float uHighlight; varying vec3 vN; varying vec3 vV;",
      "void main(){ vec3 n = normalize(vN); vec3 v = normalize(vV); float ndv = abs(dot(n,v)); float f = pow(1.0-ndv, 2.6);",
      " vec3 L1 = normalize(vec3(0.5,0.8,0.6)); vec3 L2 = normalize(vec3(-0.6,0.3,0.4)); float dif = 0.45*max(dot(n,L1),0.0) + 0.25*max(dot(n,L2),0.0);",
      " vec3 h = normalize(L1+v); float spec = pow(max(dot(n,h),0.0), 48.0)*0.35;",
      " vec3 col = uColor*(0.35+dif) + uRim*f*1.1 + spec + uHighlight*vec3(0.25,0.35,0.1);",
      " float a = uOpacity*(0.22 + 1.5*f) + spec*0.6*uOpacity*3.0 + uHighlight*0.1; gl_FragColor = vec4(col, clamp(a,0.0,0.95)); }",
    ].join("\n"),
  });
}

const PAL = {
  artery: { color: "#c3122c", roughness: 0.3, clearcoat: 0.7 },
  vein: { color: "#2350c0", roughness: 0.33, clearcoat: 0.6 },
  lymph: { color: "#3fbf6f", roughness: 0.4, clearcoat: 0.4, emissive: "#0b3a1c", emissiveIntensity: 0.4 },
  node: { color: "#5fd08f", roughness: 0.45, clearcoat: 0.3, bump: "tissue" },
  bone: { color: "#e6dbc0", roughness: 0.62, clearcoat: 0.08, bump: "bone", bumpScale: 1.5 },
  nerve: { color: "#f2c94c", roughness: 0.4, emissive: "#3a2a00", emissiveIntensity: 0.4 },
};

/**
 * body = { pos: Float32Array, index: Uint32Array, J: joints, sex: "male" | "female" }
 * Internal organs are authored in a canonical frame (1.75 m reference figure) and warped
 * onto the real body mesh using its joints and back-surface profile.
 */
export function buildAnatomy(body) {
  const female = body.sex === "female";
  const J = body.J, jv = (n) => V(...J[n]);
  const root = new THREE.Group();
  const systems = {}, organs = {}, organMeshes = {}, gi = {}, paths = {};
  const matCache = new Map();
  const T = textures();

  // ---------- Fit canonical frame to the mesh ----------
  const P = body.pos;
  const shY = J["l-shoulder"][1], shX = J["l-shoulder"][0], hipY = J["l-upper-leg"][1], hipX = J["l-upper-leg"][0];
  const sy = (shY - hipY) / (1.398 - 0.885);
  // mesh slices: back surface z (min z in a central strip) and half width at hip
  const levels = 60, y0 = hipY - 0.2, y1 = shY + 0.25, back = new Array(levels).fill(null), front = new Array(levels).fill(null);
  let hipHalf = 0;
  for (let i = 0; i < P.length; i += 3) {
    const x = P[i], y = P[i + 1], z = P[i + 2];
    if (Math.abs(y - hipY) < 0.01 && Math.abs(x) < 0.3) hipHalf = Math.max(hipHalf, Math.abs(x));
    if (Math.abs(x) > 0.045) continue;
    const li = Math.round(((y - y0) / (y1 - y0)) * (levels - 1));
    if (li < 0 || li >= levels) continue;
    back[li] = back[li] === null ? z : Math.min(back[li], z);
    front[li] = front[li] === null ? z : Math.max(front[li], z);
  }
  const fillGaps = (a) => { let last = null; for (let i = levels - 1; i >= 0; i--) { if (a[i] === null) a[i] = last; else last = a[i]; } last = null; for (let i = 0; i < levels; i++) { if (a[i] === null) a[i] = last; else last = a[i]; } };
  fillGaps(back); fillGaps(front);
  { // heavy smoothing so the warp is continuous (no shredded geometry)
    for (let pass = 0; pass < 3; pass++) { const src = back.slice(); for (let i = 0; i < levels; i++) { let sum = 0, wsum = 0; for (let d = -7; d <= 7; d++) { const j = clamp(i + d, 0, levels - 1), w = Math.exp(-(d * d) / 18); sum += src[j] * w; wsum += w; } back[i] = sum / wsum; } }
  }
  const sampleBack = (y) => { const f = clamp(((y - y0) / (y1 - y0)) * (levels - 1), 0, levels - 1), i = Math.floor(f), k = f - i; return lerp(back[i], back[Math.min(i + 1, levels - 1)], k); };
  const sxSh = shX / 0.178, sxHip = hipHalf / 0.168;
  const kz = (sxSh + sy) / 2;
  const prof = [[0.152, 0.84], [0.165, 0.865], [0.172, 0.92], [0.168, 0.98], [0.152, 1.04], [0.142, 1.1], [0.152, 1.18], [0.168, 1.27], [0.182, 1.35], [0.19, 1.4], [0.165, 1.44], [0.09, 1.465]];
  const canonHalf = (y) => { y = clamp(y, 0.84, 1.465); for (let i = 0; i < prof.length - 1; i++) if (y <= prof[i + 1][1]) { const k = (y - prof[i][1]) / (prof[i + 1][1] - prof[i][1]); return lerp(prof[i][0], prof[i + 1][0], k) * 0.66; } return 0.06; };
  const eyeMid = V(0, J["l-eye"][1], J["l-eye"][2] - 0.004), kh = (J["l-eye"][0] / 0.032) * 0.93;
  const headMap = (v) => V(v.x * kh, eyeMid.y + (v.y - 1.625) * kh, eyeMid.z + (v.z - 0.072) * kh);
  const torsoMap = (v) => {
    const t = clamp((v.y - 0.885) / (1.398 - 0.885), -0.6, 1.3);
    const sx = lerp(sxHip, sxSh, smooth(t));
    const y = hipY + (v.y - 0.885) * sy;
    const cb = -canonHalf(Math.max(v.y, 0.9)) - (v.y > 1.44 ? 0 : 0);
    const mb = sampleBack(clamp(y, hipY + 0.01, shY + 0.05));
    return V(v.x * sx, y, mb + (v.z - cb) * kz);
  };
  const W = (v) => { const w = smooth((v.y - 1.46) / (1.565 - 1.46)); if (w <= 0) return torsoMap(v); if (w >= 1) return headMap(v); return torsoMap(v).lerp(headMap(v), w); };
  const warpGeo = (g) => { const p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const w = W(v); p.setXYZ(i, w.x, w.y, w.z); } p.needsUpdate = true; g.computeBoundingSphere(); return g; };
  const Wp = (x, y, z) => W(V(x, y, z));
  const kL = sy; // limb thickness scale

  // ---------- Registration helpers ----------
  const SYS = {}, organParent = {};
  const sysGroup = (s) => { if (!systems[s]) { systems[s] = new THREE.Group(); systems[s].name = s; root.add(systems[s]); } return systems[s]; };
  const organGroup = (key) => { if (organs[key]) return organs[key]; const g = new THREE.Group(); g.name = key; (organParent[key] || sysGroup(SYS[key])).add(g); organs[key] = g; organMeshes[key] = []; return g; };
  const mat = (organ, p, variant = "") => {
    const k = organ + ":" + variant;
    if (matCache.has(k)) return matCache.get(k);
    const m = new THREE.MeshPhysicalMaterial({ color: p.color, roughness: p.roughness ?? 0.5, metalness: 0, clearcoat: p.clearcoat ?? 0, clearcoatRoughness: 0.35,
      sheen: p.sheen ?? 0, sheenColor: new THREE.Color(p.sheenColor || "#ffffff"), sheenRoughness: 0.5,
      transparent: !!p.opacity, opacity: p.opacity ?? 1, depthWrite: !p.opacity, side: p.side ?? THREE.FrontSide,
      emissive: new THREE.Color(p.emissive || "#000000"), emissiveIntensity: p.emissiveIntensity ?? 1 });
    if (p.bump && T) { m.bumpMap = T[p.bump]; m.bumpScale = p.bumpScale ?? 1; }
    m.userData.baseEmissive = m.emissive.clone(); m.userData.baseEI = m.emissiveIntensity;
    matCache.set(k, m); return m;
  };
  // region: "c" canonical (warped), "w" world (already on the body), "h" heart group local
  const add = (organ, sys, geo, p, variant = "", renderOrder = 0, region = "c") => {
    SYS[organ] = sys;
    if (geo.userData.path && region !== "h") (paths[organ] = paths[organ] || []).push(region === "c" ? geo.userData.path.map((v) => W(v)) : geo.userData.path);
    if (region === "c") warpGeo(geo);
    const g = organGroup(organ);
    const m = new THREE.Mesh(geo, p.isMaterial ? p : mat(organ, p, variant));
    m.userData.organ = organ; m.renderOrder = renderOrder;
    g.add(m); organMeshes[organ].push(m); return m;
  };
  const addW = (organ, sys, geo, p, variant = "", ro = 0) => add(organ, sys, geo, p, variant, ro, "w");
  const sides = [[1, "l"], [-1, "r"]];
  const both = (fn) => { fn(1, "l"); fn(-1, "r"); };

  // ---------------- Outer body: real sculpted mesh ----------------
  const shellMat = shellMaterial(female ? "#7fc4ff" : "#5fb0ff", female ? "#e3d4ff" : "#c6e8ff");
  {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(body.pos, 3));
    g.setIndex(new THREE.BufferAttribute(body.index, 1));
    g.computeVertexNormals();
    addW("skin", "body", g, shellMat, "", 10);
  }

  // ---------------- Skeletal ----------------
  const bone = PAL.bone;
  {
    // Skull with orbits, nasal aperture, cheekbones and teeth
    const orb = (v) => { // v in unit-sphere coords of cranium
      for (const s of [1, -1]) { const dx = v.x - s * 0.38, dy = v.y + 0.2, dz = v.z - 0.85; const d = Math.sqrt(dx * dx + dy * dy * 1.3 + dz * dz); if (d < 0.42) v.multiplyScalar(1 - 0.22 * (1 - d / 0.42) ** 1.5); }
    };
    add("skull", "skeletal", ellipsoid([0, 1.652, -0.008], [0.08, 0.097, 0.098], 64, (v) => { orb(v); if (v.y < -0.35 && v.z > 0.2) v.z *= 0.92; }), { ...bone, opacity: 0.4 }, "", 4);
    add("skull", "skeletal", ellipsoid([0, 1.58, 0.04], [0.054, 0.042, 0.04], 40, (v) => { if (v.z > 0.55 && Math.abs(v.x) < 0.25 && v.y > -0.1 && v.y < 0.6) v.z *= 0.7; }), { ...bone, opacity: 0.4 }, "", 4);
    both((s) => {
      add("skull", "skeletal", taper([V(s * 0.03, 1.598, 0.085), V(s * 0.06, 1.6, 0.06), V(s * 0.075, 1.605, 0.02), V(s * 0.072, 1.61, -0.01)], 0.0055, { segments: 20, radial: 8, sx: 1.6 }), { ...bone, opacity: 0.7 }, "zyg", 4);
      add("skull", "skeletal", taper([V(s * 0.012, 1.628, 0.093), V(s * 0.032, 1.642, 0.094), V(s * 0.05, 1.632, 0.084)], 0.004, { segments: 16, radial: 8 }), { ...bone, opacity: 0.7 }, "zyg", 4);
    });
    for (const [yy, rr] of [[1.555, 0.034], [1.546, 0.031]]) for (let i = 0; i < 14; i++) {
      const a = (-0.5 + i / 13) * Math.PI * 0.85; const tg = new THREE.BoxGeometry(0.0036, 0.0065, 0.0034);
      tg.rotateY(a); tg.translate(Math.sin(a) * rr, yy, 0.03 + Math.cos(a) * rr * 0.95); add("skull", "skeletal", tg, { color: "#f6f2e6", roughness: 0.3, clearcoat: 0.6 }, "teeth");
    }
    const jaw = female ? 0.9 : 1.0;
    add("mandible", "skeletal", taper([V(-0.05 * jaw, 1.605, -0.01), V(-0.05 * jaw, 1.555, 0.012), V(-0.033 * jaw, 1.532, 0.048), V(0, 1.527, 0.068), V(0.033 * jaw, 1.532, 0.048), V(0.05 * jaw, 1.555, 0.012), V(0.05 * jaw, 1.605, -0.01)], [0.0035, 0.005, 0.0052, 0.006, 0.0052, 0.005, 0.0035], { segments: 70, sx: 1.9 }), bone);
    // Spine with vertebral bodies, spinous & transverse processes, discs
    const spineCurve = new THREE.CatmullRomCurve3([V(0, 1.57, -0.02), V(0, 1.47, -0.035), V(0, 1.36, -0.072), V(0, 1.22, -0.08), V(0, 1.09, -0.066), V(0, 0.99, -0.056), V(0, 0.93, -0.072), V(0, 0.885, -0.085)]);
    const up = V(0, 1, 0);
    for (let i = 0; i < 24; i++) {
      const t = 0.02 + (i / 24) * 0.8, Pp = spineCurve.getPointAt(t), Tn = spineCurve.getTangentAt(t).negate();
      const r = 0.009 + (i / 24) * 0.012, q = new THREE.Quaternion().setFromUnitVectors(up, Tn);
      const g = new THREE.CylinderGeometry(r, r * 1.05, 0.016, 18); g.applyQuaternion(q); g.translate(Pp.x, Pp.y, Pp.z); add("spine", "skeletal", g, bone);
      const disc = new THREE.CylinderGeometry(r * 0.95, r * 0.95, 0.004, 18); disc.applyQuaternion(q); disc.translate(Pp.x, Pp.y - 0.0105, Pp.z); add("spine", "skeletal", disc, { color: "#b9c7d6", roughness: 0.4, clearcoat: 0.4 }, "disc");
      const len = 0.02 + r * 0.6, sp = taper([V(0, Pp.y + 0.002, Pp.z - r * 0.9), V(0, Pp.y - 0.008, Pp.z - r - len)], [0.0045, 0.003], { segments: 4, radial: 8, sx: 0.6 }); add("spine", "skeletal", sp, bone);
      both((s) => add("spine", "skeletal", taper([V(s * r * 0.7, Pp.y, Pp.z - r * 0.8), V(s * (r + 0.014), Pp.y + 0.002, Pp.z - r - 0.006)], [0.003, 0.0022], { segments: 4, radial: 6 }), bone));
    }
    add("spine", "skeletal", taper([spineCurve.getPointAt(0.83), spineCurve.getPointAt(0.92), spineCurve.getPointAt(1)], [0.03, 0.022, 0.008], { segments: 16, radial: 16, sx: 0.5 }), bone);
    // Ribs (12 pairs) with costal cartilage, sternum
    for (let i = 0; i < 12; i++) {
      const yb = 1.405 - i * 0.025, w = i < 7 ? 0.075 + i * 0.012 : 0.155 - (i - 7) * 0.006, yf = yb - 0.075 - i * 0.006;
      both((s) => {
        let pts = [V(s * 0.018, yb, -0.078), V(s * w * 0.55, yb - 0.004, -0.098), V(s * w, yb - 0.022, -0.03), V(s * w * 0.9, yb - 0.045, 0.045)];
        let cart = null;
        if (i < 7) { cart = [V(s * w * 0.9, yb - 0.045, 0.045), V(s * w * 0.45, yf + 0.01, 0.088), V(s * 0.022, yf, 0.098)]; }
        else if (i < 10) cart = [V(s * w * 0.9, yb - 0.045, 0.045), V(s * (w * 0.6), yf - 0.01, 0.08), V(s * 0.06, yf + 0.03 + (i - 7) * 0.02, 0.092)];
        else pts = pts.slice(0, 3);
        add("ribcage", "skeletal", taper(pts, 0.0048, { segments: 40, radial: 8, sx: 1.7 }), bone);
        if (cart) add("ribcage", "skeletal", taper(cart, 0.004, { segments: 20, radial: 8, sx: 1.5 }), { color: "#cfd8e0", roughness: 0.35, clearcoat: 0.5, opacity: 0.85 }, "cart", 3);
      });
    }
    add("ribcage", "skeletal", taper([V(0, 1.39, 0.098), V(0, 1.3, 0.104), V(0, 1.2, 0.104), V(0, 1.165, 0.098)], [0.016, 0.013, 0.012, 0.005], { segments: 20, radial: 16, sx: 0.35 }), bone);
    // Pelvis (female: wider & rounder inlet, flared ilia; male: narrower & taller)
    const pw = female ? 1.14 : 1.0, ph = female ? 0.9 : 1.05;
    both((s) => {
      const il = new THREE.SphereGeometry(0.075, 32, 18, 0, Math.PI * 0.85, Math.PI * 0.18, Math.PI * 0.42);
      il.scale(pw, 1.1 * ph, 0.75); il.rotateY(s > 0 ? -Math.PI * 0.05 : Math.PI * 1.05); il.translate(s * 0.065 * pw, 0.93, -0.03);
      add("pelvis", "skeletal", il, { ...bone, side: THREE.DoubleSide }, "ilium");
      add("pelvis", "skeletal", taper([V(s * 0.012, 0.86, 0.06), V(s * 0.05 * pw, 0.85 - 0.01 * ph, 0.055), V(s * 0.085 * pw, 0.875, 0.025), V(s * 0.092 * pw, 0.925, -0.02), V(s * 0.04, 0.935, -0.075)], 0.008, { segments: 30, radial: 10 }), bone);
      add("pelvis", "skeletal", ellipsoid([s * 0.06 * pw, 0.835 - 0.012 * ph, 0.01], [0.022 * pw, 0.016, 0.03], 20, (v) => { if (Math.abs(v.x) < 0.4 && Math.abs(v.z) < 0.4) v.multiplyScalar(0.7); }), bone);
    });
    add("pelvis", "skeletal", taper([V(-0.012, 0.86, 0.062), V(0, 0.856, 0.064), V(0.012, 0.86, 0.062)], 0.009, { segments: 8, radial: 10 }), bone);
  }

  // ---------------- Limbs from the mesh joints (world space) ----------------
  const limbs = {};
  for (const [s, k] of sides) {
    const g = (n) => jv(k + "-" + n);
    limbs[k] = { sh: g("shoulder"), el: g("elbow"), wr: g("hand"), hip: g("upper-leg"), kn: g("knee"), an: g("ankle"), f1: g("foot-1"), f2: g("foot-2"), cl: g("clavicle"), sc: g("scapula"),
      fingers: [1, 2, 3, 4, 5].map((f) => [1, 2, 3, 4].map((i) => g("finger-" + f + "-" + i))), toes: [1, 2, 3, 4, 5].map((f) => [1, 2, 3, 4].filter((i) => J[k + "-toe-" + f + "-" + i]).map((i) => g("toe-" + f + "-" + i))) };
  }
  const off = (p, x, y, z) => p.clone().add(V(x, y, z).multiplyScalar(kL));
  const mid = (a, b, t = 0.5) => a.clone().lerp(b, t);
  for (const [s, k] of sides) {
    const L = limbs[k];
    // shoulder girdle
    addW("shoulderGirdle", "skeletal", taper([off(L.cl, 0, 0, 0.06), mid(L.cl, L.sh, 0.5).add(V(0, 0.012, 0.045 * kL)), off(L.sh, -s * 0.012, 0.03, 0.01)], 0.006 * kL, { segments: 24, radial: 10, sx: 1.2 }), bone);
    const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0.08, 0.012); sh.lineTo(0.065, -0.14); sh.quadraticCurveTo(0.03, -0.05, 0, 0);
    const sg = new THREE.ExtrudeGeometry(sh, { depth: 0.004, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 2 });
    if (s < 0) sg.scale(-1, 1, 1);
    sg.scale(kL, kL, kL); sg.rotateY(s * 0.35);
    const back = sampleBack(L.sh.y - 0.06);
    sg.translate(s * Math.max(0.03, L.sh.x - 0.11 * kL), L.sh.y + 0.03, back + 0.012);
    addW("shoulderGirdle", "skeletal", sg, { ...bone, side: THREE.DoubleSide }, "scap");
    // arm bones
    addW("upperLimbBones", "skeletal", ellipsoid(L.sh.toArray(), [0.021 * kL, 0.022 * kL, 0.021 * kL], 24), bone);
    addW("upperLimbBones", "skeletal", taper([L.sh, mid(L.sh, L.el, 0.5), off(L.el, 0, 0.005, 0)], [0.012 * kL, 0.009 * kL, 0.012 * kL], { segments: 24 }), bone);
    addW("upperLimbBones", "skeletal", ellipsoid(L.el.toArray(), [0.017 * kL, 0.012 * kL, 0.013 * kL], 20), bone);
    const fw = V(0, 0, 1);
    addW("upperLimbBones", "skeletal", taper([off(L.el, 0, -0.006, -0.008), mid(L.el, L.wr).add(V(0, 0, -0.006 * kL)), off(L.wr, 0, 0, -0.006)], [0.008 * kL, 0.006 * kL, 0.005 * kL], { segments: 24, radial: 8 }), bone);
    addW("upperLimbBones", "skeletal", taper([off(L.el, 0, -0.006, 0.006), mid(L.el, L.wr).add(fw.clone().multiplyScalar(0.007 * kL)), off(L.wr, 0, 0, 0.007)], [0.006 * kL, 0.006 * kL, 0.008 * kL], { segments: 24, radial: 8 }), bone);
    addW("handBones", "skeletal", ellipsoid(L.wr.toArray(), [0.014 * kL, 0.011 * kL, 0.018 * kL], 16), bone);
    for (const ch of L.fingers) addW("handBones", "skeletal", taper([L.wr, ...ch], [0.0034 * kL, 0.0032 * kL, 0.0028 * kL, 0.0024 * kL, 0.002 * kL], { segments: 24, radial: 6 }), bone);
    // leg bones (replaced below by anatomical BodyParts3D meshes when the asset is loaded)
    if (!body.legBones) {
    addW("lowerLimbBones", "skeletal", ellipsoid(L.hip.toArray(), [0.02 * kL, 0.02 * kL, 0.02 * kL], 24), bone);
    const troch = off(L.hip, s * 0.03, -0.02, -0.005);
    addW("lowerLimbBones", "skeletal", taper([L.hip, troch, mid(troch, L.kn, 0.25), mid(troch, L.kn, 0.75), off(L.kn, 0, 0.01, 0)], [0.012 * kL, 0.016 * kL, 0.0135 * kL, 0.012 * kL, 0.019 * kL], { segments: 40 }), bone);
    addW("lowerLimbBones", "skeletal", ellipsoid(off(L.kn, 0, 0.004, -0.004).toArray(), [0.024 * kL, 0.016 * kL, 0.022 * kL], 20), bone);
    addW("lowerLimbBones", "skeletal", taper([off(L.kn, 0, -0.014, 0), mid(L.kn, L.an, 0.5), off(L.an, 0, 0.012, 0)], [0.02 * kL, 0.011 * kL, 0.014 * kL], { segments: 30 }), bone);
    addW("lowerLimbBones", "skeletal", taper([off(L.kn, s * 0.02, -0.025, -0.012), mid(L.kn, L.an, 0.5).add(V(s * 0.02 * kL, 0, -0.014 * kL)), off(L.an, s * 0.02, 0.0, -0.01)], [0.006 * kL, 0.005 * kL, 0.007 * kL], { segments: 24, radial: 8 }), bone);
    addW("patella", "skeletal", ellipsoid(off(L.kn, 0, 0.006, 0.032).toArray(), [0.014 * kL, 0.017 * kL, 0.007 * kL], 18), bone);
    addW("footBones", "skeletal", ellipsoid(off(L.an, 0, -0.035, -0.035).toArray(), [0.017 * kL, 0.02 * kL, 0.032 * kL], 16), bone);
    addW("footBones", "skeletal", ellipsoid(off(L.an, 0, -0.012, 0.0).toArray(), [0.016 * kL, 0.012 * kL, 0.02 * kL], 16), bone);
    for (const ch of L.toes) if (ch.length) addW("footBones", "skeletal", taper([off(L.an, 0, -0.02, 0.015), L.f1.clone().lerp(ch[0], 0.4), ...ch], 0.0036 * kL, { segments: 20, radial: 6 }), bone);
    }
  }
  if (body.legBones) {
    const boneMat = mat("lowerLimbBones", { ...bone, vertexColors: true });
    boneMat.vertexColors = true;
    addLegBones(body.legBones, J, (organ, geo, mtl) => addW(organ, "skeletal", geo, mtl), boneMat);
  }

  // ---------------- Circulatory ----------------
  const A = PAL.artery, Ve = PAL.vein;
  add("aorta", "circulatory", taper([V(0.018, 1.27, 0.035), V(0.012, 1.34, 0.04), V(0.0, 1.375, 0.02), V(0.022, 1.37, -0.02), V(0.026, 1.31, -0.055), V(0.022, 1.18, -0.056), V(0.014, 1.05, -0.048), V(0.005, 0.965, -0.035)], [0.012, 0.012, 0.011, 0.011, 0.01, 0.009, 0.008, 0.007], { segments: 90, radial: 18 }), A);
  for (const [s, k] of sides) {
    const L = limbs[k];
    const vessel = (organ, p, ptsC, ptsW, r) => addW(organ, "circulatory", taper([...ptsC.map((q) => Wp(...q)), ...ptsW], r, { segments: 90, radial: 8 }), p);
    // carotid & jugular (canonical; warped through the neck into the head)
    add("arteries", "circulatory", taper([V(s * 0.008, 1.37, 0.02), V(s * 0.022, 1.45, 0.015), V(s * 0.03, 1.53, 0.01), V(s * 0.032, 1.585, -0.008)], [0.0045, 0.004, 0.0035], { segments: 60, radial: 8 }), A);
    add("veins", "circulatory", taper([V(s * 0.042, 1.585, -0.022), V(s * 0.04, 1.48, 0.012), V(s * 0.028, 1.39, 0.02), V(-0.022, 1.37, 0.022)], [0.005, 0.0045, 0.004], { segments: 60, radial: 8 }), Ve);
    // arm
    const handC = L.fingers[2][0];
    vessel("arteries", A, [[s * 0.015, 1.37, 0.012], [s * 0.07, 1.405, 0.02]], [off(L.sh, -s * 0.03, -0.035, 0.02), mid(L.sh, L.el).add(V(-s * 0.012, 0, 0.012).multiplyScalar(kL)), off(L.el, -s * 0.004, 0, 0.014), mid(L.el, L.wr).add(V(0, 0, 0.012 * kL)), off(L.wr, 0, 0, 0.012), handC], [0.0045 * kL, 0.004 * kL, 0.003 * kL, 0.0022 * kL]);
    vessel("veins", Ve, [[-0.024, 1.37, 0.022], [s * 0.07, 1.395, 0.032]], [off(L.sh, -s * 0.03, -0.045, 0.028), mid(L.sh, L.el).add(V(-s * 0.016, 0, 0.004).multiplyScalar(kL)), off(L.el, -s * 0.012, 0, 0.006), mid(L.el, L.wr).add(V(-s * 0.008 * kL, 0, 0.004 * kL)), off(L.wr, -s * 0.006, 0, 0.004), handC.clone().add(V(0, 0, -0.01 * kL))], [0.0045 * kL, 0.004 * kL, 0.003 * kL, 0.0022 * kL]);
    // leg
    const toe = L.toes[1].length ? L.toes[1][0] : L.f2;
    vessel("arteries", A, [[0.004, 0.965, -0.035], [s * 0.045, 0.92, -0.01]], [off(L.hip, -s * 0.01, -0.035, 0.035), mid(L.hip, L.kn, 0.45).add(V(-s * 0.018, 0, 0.022).multiplyScalar(kL)), mid(L.hip, L.kn, 0.85).add(V(-s * 0.01, 0, -0.01).multiplyScalar(kL)), off(L.kn, 0, -0.01, -0.03), mid(L.kn, L.an).add(V(0, 0, -0.022 * kL)), off(L.an, -s * 0.012, 0, -0.012), off(L.f1, 0, 0.012, 0), toe], [0.0058 * kL, 0.005 * kL, 0.004 * kL, 0.003 * kL]);
    vessel("veins", Ve, [[-0.012, 0.97, -0.02], [s * 0.05, 0.915, 0.0]], [off(L.hip, -s * 0.02, -0.04, 0.042), mid(L.hip, L.kn, 0.45).add(V(-s * 0.03, 0, 0.026).multiplyScalar(kL)), off(L.kn, -s * 0.03, 0, -0.01), mid(L.kn, L.an).add(V(-s * 0.025, 0, -0.008).multiplyScalar(kL)), off(L.an, -s * 0.022, 0, 0.0), off(L.f1, 0, 0.016, 0.006)], [0.0062 * kL, 0.005 * kL, 0.004 * kL, 0.003 * kL]);
    add("arteries", "circulatory", taper([V(0.018, 1.03, -0.045), V(s * 0.04, 1.025, -0.048)], 0.0028, { segments: 10, radial: 8 }), A);
  }
  add("venaCava", "circulatory", taper([V(-0.024, 1.385, 0.022), V(-0.026, 1.33, 0.028), V(-0.022, 1.28, 0.035)], 0.0105, { segments: 20, radial: 14 }), Ve);
  add("venaCava", "circulatory", taper([V(-0.012, 0.965, -0.025), V(-0.02, 1.05, -0.04), V(-0.024, 1.15, -0.03), V(-0.02, 1.225, 0.01)], 0.011, { segments: 40, radial: 14 }), Ve);

  // ---------------- Heart (sculpted, in a beating group) ----------------
  let heartGroup;
  {
    const C = V(0.02, 1.245, 0.038);
    heartGroup = new THREE.Group(); heartGroup.name = "heartbeat";
    heartGroup.position.copy(W(C));
    const tt = clamp((C.y - 0.885) / (1.398 - 0.885), 0, 1);
    heartGroup.scale.set(lerp(sxHip, sxSh, smooth(tt)), sy, kz);
    heartGroup.userData.baseScale = heartGroup.scale.clone();
    sysGroup("heart").add(heartGroup);
    for (const k of ["ventricles", "atria", "pulmonaryTrunk", "coronaryArteries"]) organParent[k] = heartGroup;
    const H = (organ, geo, p, v) => { geo.translate(-C.x, -C.y, -C.z); return add(organ, "heart", geo, p, v, 0, "h"); };
    const myo = { color: "#a8192a", roughness: 0.42, clearcoat: 0.8, bump: "muscle", bumpScale: 1.2, sheen: 0.4, sheenColor: "#ff9a9a" };
    const vg = new THREE.SphereGeometry(1, 64, 48);
    { const p = vg.attributes.position, v = new THREE.Vector3();
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i);
        const k = v.y < 0 ? 1 + v.y * 0.66 : 1 - v.y * v.y * 0.1; v.x *= k; v.z *= k; v.y *= v.y < 0 ? 1.18 : 0.9;
        if (v.x < -0.2) v.x *= 0.92;                       // smaller right side
        v.z *= v.z < 0 ? 0.85 : 1.0;                         // flatter posterior
        const groove = Math.exp(-((v.x - 0.15 + v.y * 0.25) ** 2) / 0.006); if (v.z > 0) v.multiplyScalar(1 - 0.04 * groove); // interventricular groove
        p.setXYZ(i, v.x, v.y, v.z); } }
    vg.scale(0.047, 0.06, 0.042); vg.rotateX(0.35); vg.rotateZ(0.55); vg.translate(0.026, 1.228, 0.045); vg.computeVertexNormals();
    H("ventricles", vg, myo);
    const atr = { color: "#8a2234", roughness: 0.45, clearcoat: 0.6, bump: "tissue", bumpScale: 0.8 };
    H("atria", ellipsoid([-0.016, 1.272, 0.038], [0.022, 0.021, 0.02], 32), atr);
    H("atria", ellipsoid([0.036, 1.282, 0.008], [0.02, 0.016, 0.018], 32), atr);
    H("atria", ellipsoid([-0.02, 1.282, 0.058], [0.011, 0.008, 0.007], 20, (v) => { v.x *= 1 + 0.15 * Math.sin(v.y * 12); }), atr, "aur"); // right auricle
    H("atria", ellipsoid([0.04, 1.29, 0.04], [0.012, 0.007, 0.007], 20, (v) => { v.x *= 1 + 0.15 * Math.sin(v.y * 12); }), atr, "aur"); // left auricle
    const pt = { color: "#3557b8", roughness: 0.32, clearcoat: 0.6 };
    H("pulmonaryTrunk", taper([V(0.014, 1.262, 0.072), V(0.02, 1.3, 0.066), V(0.01, 1.33, 0.045)], [0.01, 0.009, 0.0085], { segments: 20, radial: 14 }), pt);
    for (const s of [1, -1]) H("pulmonaryTrunk", taper([V(0.01, 1.33, 0.045), V(s * 0.035 + 0.01, 1.335, 0.025), V(s * 0.065, 1.32, 0.01)], 0.006, { segments: 16, radial: 10 }), pt);
    const cor = { color: "#ff3b3b", roughness: 0.3, clearcoat: 0.6, emissive: "#400000", emissiveIntensity: 0.6 };
    const corV = { color: "#3a58c8", roughness: 0.3, clearcoat: 0.6 };
    H("coronaryArteries", taper([V(0.0, 1.262, 0.075), V(0.012, 1.238, 0.087), V(0.03, 1.212, 0.083), V(0.046, 1.19, 0.062), V(0.056, 1.18, 0.035)], [0.0024, 0.0016], { segments: 30, radial: 6 }), cor);
    H("coronaryArteries", taper([V(-0.004, 1.258, 0.072), V(-0.016, 1.235, 0.066), V(-0.01, 1.205, 0.062), V(0.008, 1.18, 0.052)], [0.0022, 0.0015], { segments: 30, radial: 6 }), cor);
    H("coronaryArteries", taper([V(0.022, 1.255, 0.08), V(0.03, 1.235, 0.088), V(0.042, 1.215, 0.08)], [0.0016, 0.001], { segments: 16, radial: 6 }), cor);
    H("coronaryArteries", taper([V(0.006, 1.25, 0.082), V(0.02, 1.22, 0.088), V(0.038, 1.198, 0.074)], [0.0016, 0.001], { segments: 16, radial: 6 }), corV, "v");
  }

  // ---------------- Lymphatic ----------------
  {
    const Ly = PAL.lymph;
    add("thoracicDuct", "lymphatic", taper([V(0.004, 1.0, -0.042), V(0.006, 1.1, -0.052), V(0.008, 1.22, -0.058), V(0.012, 1.33, -0.035), V(0.022, 1.4, 0.0), V(0.032, 1.39, 0.02)], [0.0045, 0.003, 0.003], { segments: 60, radial: 8 }), Ly);
    const nodeAt = (c, n, spread, world = false) => { for (let i = 0; i < n; i++) { const g = ellipsoid([c[0] + (rand() - 0.5) * spread, c[1] + (rand() - 0.5) * spread * 1.4, c[2] + (rand() - 0.5) * spread], [0.0055 + rand() * 0.003, 0.004 + rand() * 0.002, 0.004 + rand() * 0.002], 12); world ? addW("lymphNodes", "lymphatic", g, PAL.node) : add("lymphNodes", "lymphatic", g, PAL.node); } };
    for (const [s, k] of sides) {
      const L = limbs[k];
      add("lymphVessels", "lymphatic", taper([V(s * 0.05, 1.6, -0.01), V(s * 0.048, 1.5, 0.0), V(s * 0.04, 1.43, 0.015), V(s * 0.03, 1.4, 0.02)], 0.0024, { segments: 40, radial: 6 }), Ly);
      addW("lymphVessels", "lymphatic", taper([off(L.wr, s * 0.004, 0, -0.004), mid(L.el, L.wr).add(V(s * 0.006, 0, -0.004).multiplyScalar(kL)), off(L.el, -s * 0.008, 0, -0.006), mid(L.sh, L.el).add(V(-s * 0.02, 0, -0.006).multiplyScalar(kL)), off(L.sh, -s * 0.05, -0.05, -0.004), Wp(s * 0.07, 1.4, 0.012), Wp(s * 0.03, 1.4, 0.02)], 0.0024 * kL, { segments: 70, radial: 6 }), Ly);
      addW("lymphVessels", "lymphatic", taper([off(L.an, 0, 0.01, 0.012), mid(L.kn, L.an).add(V(-s * 0.012, 0, 0.012).multiplyScalar(kL)), off(L.kn, -s * 0.022, 0, 0.0), mid(L.hip, L.kn, 0.5).add(V(-s * 0.02, 0, 0.03).multiplyScalar(kL)), off(L.hip, -s * 0.03, -0.03, 0.045), Wp(s * 0.04, 0.94, 0.0), Wp(0.004, 1.0, -0.042)], 0.0024 * kL, { segments: 70, radial: 6 }), Ly);
      nodeAt([s * 0.046, 1.5, 0.004], 6, 0.03);
      nodeAt(off(L.sh, -s * 0.045, -0.06, -0.01).toArray(), 6, 0.03 * kL, true);
      nodeAt(off(L.hip, -s * 0.035, -0.04, 0.05).toArray(), 6, 0.03 * kL, true);
      nodeAt(off(L.el, -s * 0.01, 0.01, 0).toArray(), 2, 0.015, true);
      nodeAt(off(L.kn, 0, 0, -0.03).toArray(), 2, 0.012, true);
    }
    nodeAt([0.0, 0.97, 0.02], 7, 0.05);
    nodeAt([0.0, 1.3, 0.02], 4, 0.03);
    add("thymus", "lymphatic", ellipsoid([-0.008, 1.34, 0.075], [0.013, 0.028, 0.008]), { color: "#e3a6a0", roughness: 0.55, bump: "tissue" });
    add("thymus", "lymphatic", ellipsoid([0.01, 1.335, 0.075], [0.014, 0.03, 0.008]), { color: "#e3a6a0", roughness: 0.55, bump: "tissue" });
    add("spleen", "lymphatic", ellipsoid([0.108, 1.07, -0.045], [0.022, 0.045, 0.02], 32, (v) => { if (v.x < 0) v.x *= 0.5; }), { color: "#7b2d4f", roughness: 0.4, clearcoat: 0.5, bump: "tissue" });
  }

  // ---------------- Eyes ----------------
  both((s) => {
    const c = [s * 0.032, 1.625, 0.072];
    add("eyeball", "eyes", ellipsoid(c, [0.0125, 0.0125, 0.0125], 40), { color: "#f4f1ea", roughness: 0.18, clearcoat: 1 });
    const ir = new THREE.CircleGeometry(0.0058, 40); ir.translate(c[0], c[1], c[2] + 0.0124);
    add("iris", "eyes", ir, { color: "#3f7fa6", roughness: 0.35, clearcoat: 1, bump: "muscle", bumpScale: 0.5 }, "iris");
    const pu = new THREE.CircleGeometry(0.0025, 24); pu.translate(c[0], c[1], c[2] + 0.0127);
    add("iris", "eyes", pu, { color: "#050505", roughness: 0.2, clearcoat: 1 }, "pupil");
    add("opticNerve", "eyes", taper([V(s * 0.03, 1.624, 0.06), V(s * 0.022, 1.62, 0.042), V(s * 0.009, 1.615, 0.022), V(s * 0.002, 1.614, 0.016)], 0.0026, { segments: 24, radial: 8 }), PAL.nerve);
    add("opticChiasm", "eyes", taper([V(s * 0.006, 1.614, 0.016), V(-s * 0.004, 1.613, 0.01), V(-s * 0.018, 1.618, -0.006), V(-s * 0.03, 1.625, -0.02)], 0.0024, { segments: 24, radial: 8 }), { color: "#ffd166", roughness: 0.35, emissive: "#4a3300", emissiveIntensity: 0.6 });
  });

  // ---------------- Digestive ----------------
  {
    const wet = (color, extra = {}) => ({ color, roughness: 0.38, clearcoat: 0.7, bump: "tissue", bumpScale: 0.8, sheen: 0.3, sheenColor: "#ffd0c0", ...extra });
    add("esophagus", "digestive", taper(gi.esophagus = [V(0, 1.52, 0.0), V(0, 1.42, -0.032), V(0.004, 1.3, -0.04), V(0.008, 1.18, -0.035), V(0.03, 1.1, -0.005), V(0.052, 1.075, 0.01)], 0.0068, { segments: 60, radial: 10 }), wet("#d9897a"));
    add("stomach", "digestive", taper(gi.stomach = [V(0.05, 1.082, 0.008), V(0.072, 1.088, 0.012), V(0.098, 1.065, 0.022), V(0.108, 1.03, 0.032), V(0.095, 0.995, 0.045), V(0.06, 0.982, 0.052), V(0.025, 0.995, 0.048), V(0.0, 1.015, 0.04), V(-0.012, 1.025, 0.035)], [0.018, 0.03, 0.037, 0.039, 0.035, 0.027, 0.017, 0.011, 0.01], { segments: 80, radial: 28 }), wet("#e3907d", { bump: "muscle", bumpScale: 0.6 }));
    add("liver", "digestive", ellipsoid([-0.038, 1.088, 0.022], [0.118, 0.058, 0.078], 64, (v) => {
      const k = 1 - (v.x + 1) * 0.3; v.y *= k + 0.12; v.z *= 0.6 + 0.4 * (1 - (v.x + 1) * 0.3); if (v.y < 0) v.y *= 0.65;
      if (v.y > 0) v.y *= 1 - 0.25 * Math.exp(-((v.x - 0.25) ** 2) / 0.01); // falciform notch between lobes
      if (v.y < 0 && v.z > 0) v.y -= 0.08 * v.z;                               // sharp anterior edge
    }), wet("#7a2b22", { roughness: 0.32, clearcoat: 0.9 }));
    add("gallbladder", "digestive", ellipsoid([-0.06, 1.04, 0.065], [0.009, 0.019, 0.009], 24, (v) => { if (v.y < 0) { v.x *= 1 + v.y * 0.4; v.z *= 1 + v.y * 0.4; } }), wet("#4f8a3a", { bump: null }));
    add("pancreas", "digestive", taper([V(-0.03, 1.018, 0.0), V(0.01, 1.03, -0.012), V(0.06, 1.045, -0.022), V(0.095, 1.055, -0.03)], null, { segments: 60, radial: 14, sx: 0.6, radiusFn: (t) => lerp(0.014, 0.006, t) * (1 + 0.12 * Math.sin(t * 60)) }), { color: "#e8c07a", roughness: 0.6, bump: "tissue", bumpScale: 2 });
    // small intestine: tightly packed sinuous loops
    const sip = []; const rows = 9;
    for (let r = 0; r < rows; r++) {
      const y = 0.995 - r * 0.0135, dir = r % 2 ? -1 : 1, wdt = 0.072 * (1 - Math.abs(r - 4) * 0.035);
      for (let k = 0; k <= 16; k++) { const u = k / 16; sip.push(V(dir * (-wdt + u * 2 * wdt), y + Math.sin(u * Math.PI * 6 + r) * 0.0055, 0.035 + Math.sin(u * Math.PI * 5 + r * 1.7) * 0.026)); }
    }
    gi.sip = sip;
    add("smallIntestine", "digestive", taper(sip, 0.0078, { segments: 1100, radial: 10 }), wet("#e9a291"));
    add("largeIntestine", "digestive", taper(gi.largeIntestine = [V(-0.088, 0.885, 0.032), V(-0.094, 0.95, 0.035), V(-0.095, 1.005, 0.04), V(-0.082, 1.022, 0.058), V(-0.02, 1.0, 0.076), V(0.05, 1.005, 0.072), V(0.1, 1.03, 0.04), V(0.108, 0.96, 0.022), V(0.102, 0.9, 0.026), V(0.07, 0.862, 0.042), V(0.025, 0.86, 0.03), V(0.004, 0.872, -0.012), V(0.0, 0.87, -0.03)],
      null, { segments: 600, radial: 18, radiusFn: (t) => (t < 0.06 ? 0.019 : 0.0145) * (1 + 0.16 * Math.pow(Math.abs(Math.sin(t * 95)), 0.6) - 0.08) }), wet("#c98a6e"));
    add("rectum", "digestive", taper(gi.rectum = [V(0.0, 0.87, -0.03), V(0.0, 0.84, -0.045), V(0.0, 0.8, -0.035), V(0.0, 0.78, -0.02)], [0.013, 0.015, 0.012, 0.007], { segments: 24, radial: 14 }), wet("#b8735c"));
  }

  // ---------------- Nervous ----------------
  const brainM = { color: "#e7b2aa", roughness: 0.48, clearcoat: 0.5, bump: "gyri", bumpScale: 3, sheen: 0.4, sheenColor: "#ffe0dc" };
  both((s) => {
    add("cerebrum", "nervous", ellipsoid([s * 0.034, 1.672, -0.008], [0.035, 0.052, 0.078], 80, (v) => {
      const n = 0.03 * Math.sin(v.x * 17 + v.y * 9) * Math.sin(v.y * 19 - v.z * 7) * Math.sin(v.z * 15 + v.x * 5);
      v.multiplyScalar(1 + n);
      if (v.x * s < -0.55) v.x = -0.55 * s + (v.x + 0.55 * s) * 0.25; // flat medial surface
      if (v.y < -0.35) v.y = -0.35 + (v.y + 0.35) * 0.5;
      const temporal = Math.exp(-((v.z - 0.15) ** 2) / 0.08) * (v.y < 0 ? 1 : 0); if (temporal && v.x * s > 0) v.y -= 0.18 * temporal; // temporal lobe
      v.y -= 0.12 * Math.exp(-((v.z + 0.05) ** 2) / 0.02) * (v.y < -0.2 ? 1 : 0) * 0; // (reserved)
    }), brainM);
    const L = limbs[s > 0 ? "l" : "r"];
    addW("nerves", "nervous", taper([Wp(s * 0.03, 1.43, -0.045), Wp(s * 0.1, 1.39, -0.02), off(L.sh, -s * 0.03, -0.04, -0.005), mid(L.sh, L.el).add(V(-s * 0.014, 0, 0.002).multiplyScalar(kL)), off(L.el, -s * 0.012, 0, -0.002), mid(L.el, L.wr).add(V(0, 0, 0.004 * kL)), off(L.wr, 0, 0, 0.006), L.fingers[1][1]], 0.0026 * kL, { segments: 80, radial: 6 }), PAL.nerve);
    addW("nerves", "nervous", taper([Wp(s * 0.02, 0.95, -0.07), Wp(s * 0.06, 0.87, -0.065), off(L.hip, s * 0.0, -0.06, -0.04), mid(L.hip, L.kn, 0.5).add(V(0, 0, -0.035 * kL)), off(L.kn, 0, 0, -0.032), mid(L.kn, L.an).add(V(0, 0, -0.025 * kL)), off(L.an, 0, 0, -0.02), L.f2], [0.0045 * kL, 0.0035 * kL, 0.0025 * kL], { segments: 80, radial: 6 }), PAL.nerve);
  });
  add("cerebellum", "nervous", ellipsoid([0, 1.6, -0.058], [0.05, 0.025, 0.031], 64, (v) => { v.multiplyScalar(1 + 0.035 * Math.sin(v.y * 48)); if (Math.abs(v.x) < 0.12) v.z *= 0.9; }), { color: "#d99a94", roughness: 0.5, clearcoat: 0.4, bump: "folia", bumpScale: 2 });
  add("brainstem", "nervous", taper([V(0, 1.645, -0.016), V(0, 1.618, -0.02), V(0, 1.59, -0.026), V(0, 1.565, -0.032)], [0.013, 0.015, 0.011, 0.008], { segments: 20, radial: 16 }), { color: "#d9a39b", roughness: 0.5, clearcoat: 0.3, bump: "tissue" });
  add("spinalCord", "nervous", taper([V(0, 1.565, -0.032), V(0, 1.47, -0.052), V(0, 1.36, -0.09), V(0, 1.22, -0.098), V(0, 1.09, -0.085), V(0, 1.03, -0.079), V(0, 0.95, -0.08)], [0.0055, 0.005, 0.0045, 0.004, 0.003, 0.0015], { segments: 100, radial: 10 }), PAL.nerve);

  // ---------------- Respiratory ----------------
  {
    const air = { color: "#e4c3b4", roughness: 0.45, clearcoat: 0.4 };
    add("trachea", "respiratory", taper([V(0, 1.53, 0.035), V(0, 1.43, 0.032), V(0, 1.34, 0.012)], 0.0078, { segments: 30, radial: 14 }), air);
    for (let i = 0; i < 10; i++) { const g = new THREE.TorusGeometry(0.0082, 0.0013, 6, 24); g.rotateX(Math.PI / 2); g.translate(0, 1.525 - i * 0.017, 0.034 - i * 0.0018); add("trachea", "respiratory", g, air, "ring"); }
    both((s) => {
      const br = (pts, r) => add("bronchi", "respiratory", taper(pts, r, { segments: 24, radial: 8 }), air);
      br([V(0, 1.34, 0.012), V(s * 0.03, 1.315, 0.006), V(s * 0.05, 1.29, 0.0)], [0.0065, 0.0055]);
      for (const [dx, dy, dz] of [[0.025, 0.05, 0.0], [0.03, -0.03, 0.02], [0.02, -0.08, -0.02], [0.035, -0.02, -0.03], [0.015, -0.1, 0.02]]) {
        const e = V(s * (0.05 + dx), 1.29 + dy, dz); br([V(s * 0.05, 1.29, 0.0), V(s * (0.05 + dx * 0.6), 1.29 + dy * 0.6, dz * 0.6), e], [0.004, 0.0025]);
        for (const q of [-1, 1]) br([e, e.clone().add(V(s * 0.012, dy * 0.25 + q * 0.012, q * 0.01))], [0.0022, 0.0012]);
      }
      // lungs with oblique fissure (both) and horizontal fissure (right lung)
      add("lungs", "respiratory", ellipsoid([s * 0.072, 1.245, -0.005], [0.062, 0.125, 0.078], 72, (v) => {
        if (v.y > 0) { const k = 1 - v.y * 0.45; v.x *= k; v.z *= k; }
        if (v.x * s < 0) v.x *= 0.55;
        if (s > 0 && v.x < 0 && v.y < 0.2 && v.z > 0) { v.x *= 0.4; v.z *= 0.75; }
        if (v.y < -0.6) v.y = -0.6 + (v.y + 0.6) * 0.4;
        const ob = v.y - (-0.25 + v.z * -0.8); const fis = Math.exp(-(ob * ob) / 0.002); v.multiplyScalar(1 - 0.09 * fis);
        if (s < 0) { const hz = v.y - 0.12; if (v.z > -0.2) v.multiplyScalar(1 - 0.07 * Math.exp(-(hz * hz) / 0.0015)); }
      }), { color: "#f08f9b", roughness: 0.55, opacity: 0.33, side: THREE.DoubleSide, bump: "tissue", bumpScale: 1.5, sheen: 0.5, sheenColor: "#ffc0c8" }, "", 5);
    });
    const dg = new THREE.SphereGeometry(1, 48, 14, 0, Math.PI * 2, 0, Math.PI * 0.42);
    dg.scale(0.15, 0.05, 0.1); dg.translate(0, 1.075, -0.005);
    add("diaphragm", "respiratory", dg, { color: "#c0605e", roughness: 0.6, opacity: 0.26, side: THREE.DoubleSide, bump: "muscle" }, "", 6);
  }

  // ---------------- Urinary ----------------
  both((s) => {
    const y = s > 0 ? 1.03 : 1.015;
    add("kidneys", "urinary", ellipsoid([s * 0.058, y, -0.052], [0.021, 0.038, 0.016], 40, (v) => { if (v.x * s < -0.3) v.x = -0.3 * s + (v.x + 0.3 * s) * 0.3; }), { color: "#8a3428", roughness: 0.35, clearcoat: 0.7, bump: "tissue" });
    add("kidneys", "urinary", ellipsoid([s * 0.052, y + 0.04, -0.05], [0.012, 0.007, 0.008], 16), { color: "#d9a441", roughness: 0.5, bump: "tissue" }, "adrenal");
    add("ureters", "urinary", taper([V(s * 0.045, y - 0.01, -0.045), V(s * 0.045, 0.94, -0.04), V(s * 0.04, 0.88, -0.01), V(s * 0.02, 0.85, 0.025), V(s * 0.008, 0.845, 0.032)], 0.0024, { segments: 50, radial: 6 }), { color: "#e8c27a", roughness: 0.45 });
  });
  add("bladder", "urinary", ellipsoid([0, 0.84, 0.042], [0.032, 0.026, 0.028], 40, (v) => { if (v.y > 0) v.y *= 0.8; }), { color: "#e2b35a", roughness: 0.4, clearcoat: 0.5, bump: "muscle", bumpScale: 0.6 });

  // ---------------- Reproductive (sex-specific) ----------------
  {
    const rp = (color, extra = {}) => ({ color, roughness: 0.4, clearcoat: 0.6, bump: "tissue", bumpScale: 0.8, sheen: 0.3, ...extra });
    if (!female) {
      both((s) => {
        add("testes", "reproductive", ellipsoid([s * 0.016, 0.765, 0.07], [0.011, 0.016, 0.012], 32), rp("#e6b8a8"));
        add("epididymis", "reproductive", taper([V(s * 0.022, 0.755, 0.064), V(s * 0.026, 0.775, 0.066), V(s * 0.022, 0.786, 0.072), V(s * 0.03, 0.82, 0.075), V(s * 0.05, 0.865, 0.062), V(s * 0.045, 0.88, 0.035), V(s * 0.03, 0.86, 0.015), V(s * 0.015, 0.83, 0.012), V(s * 0.005, 0.81, 0.025)], [0.0042, 0.0045, 0.0022, 0.0018], { segments: 80, radial: 8 }), rp("#d9b26a", { bump: null }));
        add("seminalVesicles", "reproductive", taper([V(s * 0.008, 0.818, 0.016), V(s * 0.02, 0.828, 0.012), V(s * 0.032, 0.836, 0.016), V(s * 0.04, 0.842, 0.02)], [0.0042, 0.0052, 0.0045, 0.003], { segments: 24, radial: 10, radiusFn: (t) => 0.0048 * (1 + 0.2 * Math.sin(t * 30)) * (1 - t * 0.4) }), rp("#e0a87a"));
      });
      add("prostate", "reproductive", ellipsoid([0, 0.81, 0.034], [0.016, 0.012, 0.012], 32), rp("#d48a7a"));
    } else {
      add("uterus", "reproductive", ellipsoid([0, 0.875, 0.022], [0.024, 0.032, 0.017], 40, (v) => { if (v.y < 0) { const k = 1 + v.y * 0.55; v.x *= k; v.z *= k; } if (v.y > 0.5) v.x *= 1.05; }).rotateX(0), rp("#d97e8a", { bump: "muscle", bumpScale: 0.6 }));
      add("cervixVagina", "reproductive", taper([V(0, 0.848, 0.018), V(0, 0.83, 0.012), V(0, 0.805, 0.008), V(0, 0.78, 0.014)], [0.008, 0.0075, 0.0085, 0.009], { segments: 24, radial: 14 }), rp("#e3a0aa"));
      both((s) => {
        add("ovaries", "reproductive", ellipsoid([s * 0.06, 0.875, 0.012], [0.012, 0.0075, 0.008], 24), rp("#f0c8b8", { bump: "tissue", bumpScale: 2 }));
        add("fallopianTubes", "reproductive", taper([V(s * 0.02, 0.898, 0.022), V(s * 0.04, 0.902, 0.022), V(s * 0.062, 0.896, 0.018), V(s * 0.074, 0.884, 0.014), V(s * 0.07, 0.874, 0.022)], [0.0022, 0.0026, 0.0032, 0.0055], { segments: 40, radial: 8 }), rp("#e6909c", { bump: null }));
        for (let f = 0; f < 6; f++) { const a = (f / 6) * Math.PI * 2; add("fallopianTubes", "reproductive", taper([V(s * 0.07, 0.874, 0.022), V(s * (0.07 + Math.cos(a) * 0.006), 0.868 + Math.sin(a) * 0.004, 0.026)], [0.0015, 0.0008], { segments: 4, radial: 5 }), rp("#e6909c", { bump: null })); }
      });
    }
  }

  return { root, systems, organs, organMeshes, heartGroup, shellMat, gi, paths, warp: W };
}
