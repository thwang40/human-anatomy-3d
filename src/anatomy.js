import * as THREE from "three";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

// Seeded random for deterministic node placement
let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/** Tube along a CatmullRom curve with variable radius and end caps. */
export function taper(points, radii, { segments = 64, radial = 12, caps = true, sx = 1, sy = 1, radiusFn = null } = {}) {
  const curve = new THREE.CatmullRomCurve3(points, false, "centripetal");
  const frames = curve.computeFrenetFrames(segments, false);
  const pos = [], nor = [], uv = [], idx = [];
  const rAt = (t) => {
    if (radiusFn) return radiusFn(t);
    if (typeof radii === "number") return radii;
    const f = t * (radii.length - 1);
    const i = Math.min(Math.floor(f), radii.length - 2);
    const k = f - i;
    return radii[i] * (1 - k) + radii[i + 1] * k;
  };
  const centers = [], tangents = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const P = curve.getPointAt(t);
    centers.push(P); tangents.push(frames.tangents[i]);
    const N = frames.normals[i], B = frames.binormals[i];
    const r = rAt(t);
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      pos.push(P.x + (N.x * c * sx + B.x * s * sy) * r, P.y + (N.y * c * sx + B.y * s * sy) * r, P.z + (N.z * c * sx + B.z * s * sy) * r);
      const n = new THREE.Vector3().addScaledVector(N, c / sx).addScaledVector(B, s / sy).normalize();
      nor.push(n.x, n.y, n.z);
      uv.push(t, j / radial);
    }
  }
  const row = radial + 1;
  for (let i = 0; i < segments; i++)
    for (let j = 0; j < radial; j++) {
      const a = i * row + j, b = (i + 1) * row + j;
      idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
  if (caps) {
    for (const [ring, sign] of [[0, -1], [segments, 1]]) {
      const T = tangents[ring], C = centers[ring];
      const base = pos.length / 3;
      pos.push(C.x, C.y, C.z); nor.push(T.x * sign, T.y * sign, T.z * sign); uv.push(0.5, 0.5);
      for (let j = 0; j <= radial; j++) {
        const k = (ring * row + j) * 3;
        pos.push(pos[k], pos[k + 1], pos[k + 2]); nor.push(T.x * sign, T.y * sign, T.z * sign); uv.push(0, 0);
      }
      for (let j = 0; j < radial; j++) {
        if (sign < 0) idx.push(base, base + 2 + j, base + 1 + j);
        else idx.push(base, base + 1 + j, base + 2 + j);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

function ellipsoid(c, s, seg = 32, deform = null) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75));
  if (deform) {
    const p = g.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); deform(v); p.setXYZ(i, v.x, v.y, v.z); }
  }
  g.scale(s[0], s[1], s[2]);
  g.translate(c[0], c[1], c[2]);
  g.computeVertexNormals();
  return g;
}

function shellMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.FrontSide,
    uniforms: { uOpacity: { value: 0.18 }, uColor: { value: new THREE.Color("#5fb8ff") }, uRim: { value: new THREE.Color("#bfe6ff") }, uHighlight: { value: 0 } },
    vertexShader: "varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",
    fragmentShader: "uniform float uOpacity; uniform vec3 uColor; uniform vec3 uRim; uniform float uHighlight; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0-abs(dot(normalize(vN),normalize(vV))),2.4); vec3 col = mix(uColor,uRim,f) + uHighlight*vec3(0.25,0.35,0.1); float a = uOpacity*(0.18+1.3*f) + uHighlight*0.12; gl_FragColor = vec4(col, clamp(a,0.0,1.0)); }",
  });
}

const PAL = {
  artery: { color: "#c8102e", roughness: 0.32, clearcoat: 0.6 },
  vein: { color: "#2152c4", roughness: 0.35, clearcoat: 0.5 },
  lymph: { color: "#3fbf6f", roughness: 0.4, clearcoat: 0.4, emissive: "#0b3a1c", emissiveIntensity: 0.4 },
  node: { color: "#58d68d", roughness: 0.45 },
  bone: { color: "#e9dfc6", roughness: 0.55, clearcoat: 0.15 },
  nerve: { color: "#f2c94c", roughness: 0.4, emissive: "#3a2a00", emissiveIntensity: 0.4 },
};

export function buildAnatomy() {
  const root = new THREE.Group();
  const systems = {}, organs = {}, organMeshes = {};
  const matCache = new Map();
  let heartGroup = null;

  const sysGroup = (s) => systems[s] || (systems[s] = Object.assign(new THREE.Group(), { name: s }), root.add(systems[s]), systems[s]);
  const SYS = {};
  const organGroup = (key) => {
    if (organs[key]) return organs[key];
    const g = new THREE.Group(); g.name = key;
    (key === "__never" ? root : (organParent[key] || sysGroup(SYS[key]))).add(g);
    organs[key] = g; organMeshes[key] = [];
    return g;
  };
  const organParent = {};
  const mat = (organ, p, variant = "") => {
    const k = organ + ":" + variant;
    if (matCache.has(k)) return matCache.get(k);
    const m = new THREE.MeshPhysicalMaterial({ color: p.color, roughness: p.roughness ?? 0.5, metalness: 0, clearcoat: p.clearcoat ?? 0, clearcoatRoughness: 0.4,
      transparent: !!p.opacity, opacity: p.opacity ?? 1, depthWrite: !p.opacity, side: p.side ?? THREE.FrontSide,
      emissive: new THREE.Color(p.emissive || "#000000"), emissiveIntensity: p.emissiveIntensity ?? 1 });
    m.userData.baseEmissive = m.emissive.clone(); m.userData.baseEI = m.emissiveIntensity;
    matCache.set(k, m);
    return m;
  };
  const add = (organ, sys, geo, p, variant = "", renderOrder = 0) => {
    SYS[organ] = sys;
    const g = organGroup(organ);
    const material = p.isMaterial ? p : mat(organ, p, variant);
    const m = new THREE.Mesh(geo, material);
    m.userData.organ = organ; m.renderOrder = renderOrder;
    g.add(m); organMeshes[organ].push(m);
    return m;
  };
  const both = (fn) => { fn(1); fn(-1); };

  // ---------------- Outer body silhouette ----------------
  const shellMat = shellMaterial();
  {
    const B = (geo) => add("skin", "body", geo, shellMat, "", 10);
    B(ellipsoid([0, 1.635, 0.005], [0.092, 0.118, 0.108], 40));
    B(taper([V(0, 1.43, -0.005), V(0, 1.5, 0), V(0, 1.56, 0.0)], [0.062, 0.052, 0.05], { segments: 12, radial: 24 }));
    const prof = [[0.09, 0.84], [0.15, 0.865], [0.172, 0.92], [0.168, 0.98], [0.152, 1.04], [0.142, 1.1], [0.152, 1.18], [0.168, 1.27], [0.182, 1.35], [0.19, 1.4], [0.165, 1.44], [0.09, 1.465], [0.055, 1.475]]
      .map(([r, y]) => new THREE.Vector2(r, y));
    const torso = new THREE.LatheGeometry(prof, 48); torso.scale(1, 1, 0.66); torso.computeVertexNormals();
    B(torso);
    both((s) => {
      B(taper([V(s * 0.175, 1.405, -0.005), V(s * 0.205, 1.27, -0.012), V(s * 0.235, 1.12, -0.012), V(s * 0.255, 0.99, 0.0), V(s * 0.27, 0.86, 0.012)], [0.05, 0.045, 0.038, 0.034, 0.028], { segments: 40, radial: 20 }));
      B(ellipsoid([s * 0.282, 0.78, 0.018], [0.02, 0.07, 0.042]));
      B(taper([V(s * 0.088, 0.95, 0.0), V(s * 0.095, 0.72, 0.008), V(s * 0.097, 0.49, 0.008), V(s * 0.093, 0.3, -0.012), V(s * 0.09, 0.08, -0.012)], [0.088, 0.068, 0.05, 0.045, 0.032], { segments: 48, radial: 24 }));
      B(ellipsoid([s * 0.092, 0.035, 0.035], [0.04, 0.03, 0.11]));
    });
  }

  // ---------------- Skeletal ----------------
  {
    const bone = PAL.bone;
    add("skull", "skeletal", ellipsoid([0, 1.65, -0.005], [0.083, 0.098, 0.097], 40), { ...bone, opacity: 0.42 }, "", 4);
    add("skull", "skeletal", ellipsoid([0, 1.575, 0.055], [0.058, 0.038, 0.04], 28), { ...bone, opacity: 0.42 }, "", 4);
    add("mandible", "skeletal", taper([V(-0.052, 1.6, -0.005), V(-0.05, 1.552, 0.02), V(-0.03, 1.532, 0.068), V(0, 1.528, 0.085), V(0.03, 1.532, 0.068), V(0.05, 1.552, 0.02), V(0.052, 1.6, -0.005)], [0.005, 0.0065, 0.007, 0.0075, 0.007, 0.0065, 0.005], { segments: 60, sx: 1.3 }), bone);
    // Spine
    const spineCurve = new THREE.CatmullRomCurve3([V(0, 1.57, -0.02), V(0, 1.47, -0.035), V(0, 1.36, -0.072), V(0, 1.22, -0.08), V(0, 1.09, -0.066), V(0, 0.99, -0.056), V(0, 0.93, -0.072), V(0, 0.885, -0.085)]);
    const up = V(0, 1, 0);
    for (let i = 0; i < 24; i++) {
      const t = 0.02 + (i / 24) * 0.8;
      const P = spineCurve.getPointAt(t), T = spineCurve.getTangentAt(t).negate();
      const r = 0.009 + (i / 24) * 0.012;
      const g = new THREE.CylinderGeometry(r, r, 0.017, 16);
      const q = new THREE.Quaternion().setFromUnitVectors(up, T);
      g.applyQuaternion(q); g.translate(P.x, P.y, P.z);
      add("spine", "skeletal", g, bone);
      const sp = new THREE.BoxGeometry(0.006, 0.01, 0.022 + r * 0.6);
      sp.applyQuaternion(q); sp.translate(P.x, P.y - 0.004, P.z - r - 0.016);
      add("spine", "skeletal", sp, bone);
      both((s) => { const tp = new THREE.BoxGeometry(0.02 + r, 0.005, 0.006); tp.applyQuaternion(q); tp.translate(P.x + s * (r + 0.006), P.y, P.z - r - 0.006); add("spine", "skeletal", tp, bone); });
    }
    add("spine", "skeletal", taper([spineCurve.getPointAt(0.83), spineCurve.getPointAt(0.92), spineCurve.getPointAt(1)], [0.03, 0.022, 0.008], { segments: 16, radial: 16, sx: 0.5 }), bone); // sacrum
    // Ribs
    for (let i = 0; i < 12; i++) {
      const yb = 1.405 - i * 0.025;
      const w = i < 7 ? 0.075 + i * 0.012 : 0.155 - (i - 7) * 0.006;
      const yf = yb - 0.075 - i * 0.006;
      both((s) => {
        let pts = [V(s * 0.018, yb, -0.078), V(s * w * 0.55, yb - 0.004, -0.098), V(s * w, yb - 0.022, -0.03), V(s * w * 0.9, yb - 0.045, 0.045)];
        if (i < 7) pts.push(V(s * w * 0.45, yf + 0.01, 0.088), V(s * 0.022, yf, 0.098));
        else if (i < 10) pts.push(V(s * (w * 0.6), yf - 0.01, 0.08), V(s * 0.06, yf + 0.03 + (i - 7) * 0.02, 0.092));
        else pts = pts.slice(0, 3);
        add("ribcage", "skeletal", taper(pts, 0.0048, { segments: 40, radial: 8, sx: 1.6 }), bone);
      });
    }
    add("ribcage", "skeletal", taper([V(0, 1.39, 0.098), V(0, 1.3, 0.104), V(0, 1.2, 0.104), V(0, 1.165, 0.098)], [0.016, 0.013, 0.012, 0.005], { segments: 20, radial: 16, sx: 0.35 }), bone);
    both((s) => {
      add("shoulderGirdle", "skeletal", taper([V(s * 0.022, 1.412, 0.09), V(s * 0.08, 1.43, 0.07), V(s * 0.13, 1.432, 0.02), V(s * 0.168, 1.425, -0.01)], 0.0065, { segments: 24, radial: 10 }), bone);
      const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0.075, 0.01); sh.lineTo(0.06, -0.14); sh.quadraticCurveTo(0.03, -0.05, 0, 0);
      const sg = new THREE.ExtrudeGeometry(sh, { depth: 0.004, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 2 });
      if (s < 0) { sg.scale(-1, 1, 1); }
      sg.rotateY(s * 0.35); sg.translate(s * 0.07, 1.41, -0.112);
      if (s < 0) { const ix = sg.index; if (ix) { for (let k = 0; k < ix.count; k += 3) { const a = ix.getX(k + 1); ix.setX(k + 1, ix.getX(k + 2)); ix.setX(k + 2, a); } } }
      add("shoulderGirdle", "skeletal", sg, { ...bone, side: THREE.DoubleSide }, "scap");
      // Pelvis
      const il = new THREE.SphereGeometry(0.075, 28, 16, 0, Math.PI * 0.85, Math.PI * 0.18, Math.PI * 0.42);
      il.scale(1, 1.1, 0.75); il.rotateY(s > 0 ? -Math.PI * 0.05 : Math.PI * 1.05 - Math.PI * 0.85 + Math.PI * 0.85); il.translate(s * 0.065, 0.93, -0.03);
      add("pelvis", "skeletal", il, { ...bone, side: THREE.DoubleSide }, "ilium");
      add("pelvis", "skeletal", taper([V(s * 0.012, 0.86, 0.06), V(s * 0.05, 0.85, 0.055), V(s * 0.085, 0.875, 0.025), V(s * 0.09, 0.92, -0.02), V(s * 0.04, 0.93, -0.075)], 0.008, { segments: 30, radial: 10 }), bone);
      // Arm
      add("upperLimbBones", "skeletal", taper([V(s * 0.178, 1.395, -0.01), V(s * 0.205, 1.27, -0.014), V(s * 0.232, 1.135, -0.016)], [0.012, 0.009, 0.013], { segments: 24 }), bone);
      add("upperLimbBones", "skeletal", ellipsoid([s * 0.176, 1.398, -0.01], [0.021, 0.021, 0.021], 20), bone);
      add("upperLimbBones", "skeletal", taper([V(s * 0.232, 1.125, -0.024), V(s * 0.25, 0.99, -0.008), V(s * 0.266, 0.865, 0.0)], [0.008, 0.006, 0.005], { segments: 24, radial: 8 }), bone);
      add("upperLimbBones", "skeletal", taper([V(s * 0.234, 1.12, -0.004), V(s * 0.252, 0.99, 0.012), V(s * 0.27, 0.865, 0.024)], [0.006, 0.006, 0.008], { segments: 24, radial: 8 }), bone);
      add("handBones", "skeletal", ellipsoid([s * 0.274, 0.845, 0.012], [0.012, 0.012, 0.022], 16), bone);
      for (let f = 0; f < 5; f++) {
        const z0 = -0.006 + f * 0.009, thumb = f === 4;
        const pts = thumb ? [V(s * 0.272, 0.84, 0.03), V(s * 0.278, 0.81, 0.048), V(s * 0.282, 0.785, 0.056)] : [V(s * 0.276, 0.835, z0), V(s * 0.282, 0.79, z0 * 1.2), V(s * 0.285, 0.75, z0 * 1.3), V(s * 0.283, 0.72 + f * 0.006, z0 * 1.35)];
        add("handBones", "skeletal", taper(pts, 0.0032, { segments: 16, radial: 6 }), bone);
      }
      // Leg
      add("lowerLimbBones", "skeletal", ellipsoid([s * 0.085, 0.885, 0.0], [0.02, 0.02, 0.02], 20), bone);
      add("lowerLimbBones", "skeletal", taper([V(s * 0.085, 0.885, 0.0), V(s * 0.115, 0.87, -0.005), V(s * 0.11, 0.8, 0.0), V(s * 0.1, 0.62, 0.008), V(s * 0.096, 0.51, 0.004)], [0.012, 0.016, 0.0135, 0.012, 0.018], { segments: 40 }), bone);
      add("lowerLimbBones", "skeletal", ellipsoid([s * 0.096, 0.5, 0.0], [0.024, 0.016, 0.022], 20), bone);
      add("lowerLimbBones", "skeletal", taper([V(s * 0.093, 0.48, 0.003), V(s * 0.09, 0.3, -0.004), V(s * 0.088, 0.085, -0.008)], [0.02, 0.011, 0.014], { segments: 30 }), bone);
      add("lowerLimbBones", "skeletal", taper([V(s * 0.115, 0.465, -0.012), V(s * 0.113, 0.3, -0.016), V(s * 0.108, 0.08, -0.016)], [0.006, 0.005, 0.007], { segments: 24, radial: 8 }), bone);
      add("patella", "skeletal", ellipsoid([s * 0.097, 0.5, 0.03], [0.014, 0.017, 0.007], 16), bone);
      add("footBones", "skeletal", ellipsoid([s * 0.09, 0.045, -0.02], [0.018, 0.02, 0.03], 16), bone);
      for (let f = 0; f < 5; f++) {
        const x = s * (0.072 + f * 0.009);
        add("footBones", "skeletal", taper([V(s * 0.09, 0.04, 0.0), V(x, 0.025, 0.06), V(x * 1.02, 0.012, 0.11 - f * 0.008), V(x * 1.03, 0.008, 0.135 - f * 0.01)], 0.0038, { segments: 16, radial: 6 }), bone);
      }
    });
  }

  // ---------------- Circulatory ----------------
  const A = PAL.artery, Ve = PAL.vein;
  add("aorta", "circulatory", taper([V(0.018, 1.27, 0.035), V(0.012, 1.34, 0.04), V(0.0, 1.375, 0.02), V(0.022, 1.37, -0.02), V(0.026, 1.31, -0.055), V(0.022, 1.18, -0.056), V(0.014, 1.05, -0.048), V(0.005, 0.965, -0.035)], [0.012, 0.012, 0.011, 0.011, 0.01, 0.009, 0.008, 0.007], { segments: 90, radial: 16 }), A);
  both((s) => {
    const art = (pts, r) => add("arteries", "circulatory", taper(pts, r, { segments: 60, radial: 8 }), A);
    const vein = (pts, r) => add("veins", "circulatory", taper(pts, r, { segments: 60, radial: 8 }), Ve);
    art([V(s * 0.008, 1.37, 0.02), V(s * 0.022, 1.45, 0.015), V(s * 0.03, 1.53, 0.01), V(s * 0.034, 1.6, 0.0), V(s * 0.04, 1.66, -0.01)], [0.0045, 0.004, 0.0035]);
    art([V(s * 0.015, 1.37, 0.012), V(s * 0.07, 1.405, 0.02), V(s * 0.15, 1.39, 0.005), V(s * 0.2, 1.27, 0.008), V(s * 0.232, 1.13, 0.012), V(s * 0.25, 1.0, 0.022), V(s * 0.268, 0.87, 0.03), V(s * 0.28, 0.8, 0.035)], [0.0045, 0.004, 0.003, 0.0025]);
    art([V(0.004, 0.965, -0.035), V(s * 0.045, 0.92, -0.01), V(s * 0.08, 0.86, 0.03), V(s * 0.1, 0.72, 0.03), V(s * 0.1, 0.55, 0.0), V(s * 0.095, 0.47, -0.022), V(s * 0.09, 0.3, -0.018), V(s * 0.088, 0.09, -0.012), V(s * 0.09, 0.03, 0.06), V(s * 0.09, 0.02, 0.12)], [0.0055, 0.005, 0.004, 0.003]);
    art([V(0.018, 1.03, -0.045), V(s * 0.04, 1.025, -0.048)], 0.0028); // renal
    vein([V(s * 0.045, 1.66, -0.02), V(s * 0.042, 1.58, -0.005), V(s * 0.04, 1.48, 0.012), V(s * 0.028, 1.39, 0.02), V(-0.022, 1.37, 0.022)], [0.005, 0.0045, 0.004]);
    vein([V(-0.024, 1.37, 0.022), V(s * 0.07, 1.395, 0.032), V(s * 0.15, 1.38, 0.018), V(s * 0.205, 1.27, 0.022), V(s * 0.24, 1.13, 0.026), V(s * 0.258, 1.0, 0.035), V(s * 0.275, 0.87, 0.04)], [0.0045, 0.004, 0.003]);
    vein([V(-0.012, 0.97, -0.02), V(s * 0.05, 0.915, 0.0), V(s * 0.09, 0.86, 0.04), V(s * 0.11, 0.72, 0.04), V(s * 0.108, 0.55, 0.012), V(s * 0.104, 0.47, -0.03), V(s * 0.098, 0.3, -0.026), V(s * 0.094, 0.09, -0.02), V(s * 0.098, 0.03, 0.05)], [0.006, 0.005, 0.004, 0.003]);
  });
  add("venaCava", "circulatory", taper([V(-0.024, 1.385, 0.022), V(-0.026, 1.33, 0.028), V(-0.022, 1.28, 0.035)], 0.0105, { segments: 20, radial: 14 }), Ve);
  add("venaCava", "circulatory", taper([V(-0.012, 0.965, -0.025), V(-0.02, 1.05, -0.04), V(-0.024, 1.15, -0.03), V(-0.02, 1.225, 0.01)], 0.011, { segments: 40, radial: 14 }), Ve);

  // ---------------- Heart (in its own beating group) ----------------
  {
    const C = V(0.02, 1.245, 0.038);
    heartGroup = new THREE.Group(); heartGroup.position.copy(C); heartGroup.name = "heartbeat";
    sysGroup("heart").add(heartGroup);
    for (const k of ["ventricles", "atria", "pulmonaryTrunk", "coronaryArteries"]) organParent[k] = heartGroup;
    const H = (organ, geo, p, v) => { geo.translate(-C.x, -C.y, -C.z); return add(organ, "heart", geo, p, v); };
    const vg = new THREE.SphereGeometry(1, 40, 30);
    { const p = vg.attributes.position, v = new THREE.Vector3();
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = v.y < 0 ? 1 + v.y * 0.62 : 1 - v.y * v.y * 0.08; v.x *= k; v.z *= k; v.y *= v.y < 0 ? 1.15 : 0.9; p.setXYZ(i, v.x, v.y, v.z); } }
    vg.scale(0.046, 0.058, 0.04); vg.rotateX(0.35); vg.rotateZ(0.55); vg.translate(0.026, 1.228, 0.045); vg.computeVertexNormals();
    H("ventricles", vg, { color: "#b11e2b", roughness: 0.45, clearcoat: 0.5 });
    H("atria", ellipsoid([-0.014, 1.272, 0.04], [0.022, 0.02, 0.02]), { color: "#8e2333", roughness: 0.5, clearcoat: 0.3 });
    H("atria", ellipsoid([0.034, 1.282, 0.012], [0.02, 0.017, 0.018]), { color: "#8e2333", roughness: 0.5, clearcoat: 0.3 });
    H("pulmonaryTrunk", taper([V(0.014, 1.262, 0.072), V(0.02, 1.3, 0.066), V(0.01, 1.33, 0.045)], 0.009, { segments: 20, radial: 12 }), { color: "#3557b8", roughness: 0.35, clearcoat: 0.5 });
    for (const s of [1, -1]) H("pulmonaryTrunk", taper([V(0.01, 1.33, 0.045), V(s * 0.035 + 0.01, 1.335, 0.025), V(s * 0.065, 1.32, 0.01)], 0.006, { segments: 16, radial: 10 }), { color: "#3557b8", roughness: 0.35, clearcoat: 0.5 });
    const cor = { color: "#ff3b3b", roughness: 0.3, emissive: "#400000", emissiveIntensity: 0.6 };
    H("coronaryArteries", taper([V(0.0, 1.262, 0.075), V(0.012, 1.235, 0.085), V(0.03, 1.21, 0.08), V(0.045, 1.19, 0.06), V(0.055, 1.18, 0.035)], 0.0022, { segments: 30, radial: 6 }), cor);
    H("coronaryArteries", taper([V(-0.004, 1.258, 0.072), V(-0.012, 1.235, 0.066), V(-0.004, 1.205, 0.06), V(0.012, 1.185, 0.05)], 0.002, { segments: 30, radial: 6 }), cor);
  }

  // ---------------- Lymphatic ----------------
  {
    const Ly = PAL.lymph;
    add("thoracicDuct", "lymphatic", taper([V(0.004, 1.0, -0.042), V(0.006, 1.1, -0.052), V(0.008, 1.22, -0.058), V(0.012, 1.33, -0.035), V(0.022, 1.4, 0.0), V(0.032, 1.39, 0.02)], [0.0045, 0.003, 0.003], { segments: 60, radial: 8 }), Ly);
    const nodeAt = (c, n, spread) => { for (let i = 0; i < n; i++) add("lymphNodes", "lymphatic", ellipsoid([c[0] + (rand() - 0.5) * spread, c[1] + (rand() - 0.5) * spread * 1.4, c[2] + (rand() - 0.5) * spread], [0.0055 + rand() * 0.003, 0.004 + rand() * 0.002, 0.004 + rand() * 0.002], 12), PAL.node); };
    both((s) => {
      const lv = (pts) => add("lymphVessels", "lymphatic", taper(pts, 0.0024, { segments: 50, radial: 6 }), Ly);
      lv([V(s * 0.05, 1.6, -0.01), V(s * 0.048, 1.5, 0.0), V(s * 0.04, 1.43, 0.015), V(s * 0.03, 1.4, 0.02)]);
      lv([V(s * 0.27, 0.87, -0.006), V(s * 0.245, 1.0, -0.006), V(s * 0.225, 1.14, -0.004), V(s * 0.19, 1.29, -0.004), V(s * 0.13, 1.35, -0.005), V(s * 0.07, 1.4, 0.012), V(s * 0.03, 1.4, 0.02)]);
      lv([V(s * 0.085, 0.09, 0.01), V(s * 0.095, 0.3, 0.012), V(s * 0.108, 0.5, 0.02), V(s * 0.11, 0.72, 0.05), V(s * 0.075, 0.87, 0.05), V(s * 0.04, 0.94, 0.0), V(0.004, 1.0, -0.042)]);
      nodeAt([s * 0.046, 1.5, 0.004], 6, 0.03);
      nodeAt([s * 0.135, 1.33, -0.004], 6, 0.03);
      nodeAt([s * 0.07, 0.875, 0.05], 6, 0.03);
      nodeAt([s * 0.23, 1.13, -0.004], 2, 0.015);
      nodeAt([s * 0.1, 0.49, -0.02], 2, 0.012);
    });
    nodeAt([0.0, 0.97, 0.02], 7, 0.05);
    nodeAt([0.0, 1.3, 0.02], 4, 0.03);
    add("thymus", "lymphatic", ellipsoid([-0.008, 1.34, 0.075], [0.013, 0.028, 0.008]), { color: "#e3a6a0", roughness: 0.55 });
    add("thymus", "lymphatic", ellipsoid([0.01, 1.335, 0.075], [0.014, 0.03, 0.008]), { color: "#e3a6a0", roughness: 0.55 });
    add("spleen", "lymphatic", ellipsoid([0.108, 1.07, -0.045], [0.022, 0.045, 0.02], 24, (v) => { if (v.x < 0) v.x *= 0.5; }), { color: "#7b2d4f", roughness: 0.45, clearcoat: 0.3 });
  }

  // ---------------- Eyes ----------------
  both((s) => {
    const c = [s * 0.032, 1.625, 0.072];
    add("eyeball", "eyes", ellipsoid(c, [0.0125, 0.0125, 0.0125], 32), { color: "#f4f1ea", roughness: 0.2, clearcoat: 1 });
    const ir = new THREE.CircleGeometry(0.0058, 32); ir.translate(c[0], c[1], c[2] + 0.0124);
    add("iris", "eyes", ir, { color: "#3f7fa6", roughness: 0.35, clearcoat: 1 }, "iris");
    const pu = new THREE.CircleGeometry(0.0025, 24); pu.translate(c[0], c[1], c[2] + 0.0127);
    add("iris", "eyes", pu, { color: "#050505", roughness: 0.2, clearcoat: 1 }, "pupil");
    add("opticNerve", "eyes", taper([V(s * 0.03, 1.624, 0.06), V(s * 0.022, 1.62, 0.042), V(s * 0.009, 1.615, 0.022), V(s * 0.002, 1.614, 0.016)], 0.0026, { segments: 24, radial: 8 }), PAL.nerve);
    add("opticChiasm", "eyes", taper([V(s * 0.006, 1.614, 0.016), V(-s * 0.004, 1.613, 0.01), V(-s * 0.018, 1.618, -0.006), V(-s * 0.03, 1.625, -0.02)], 0.0024, { segments: 24, radial: 8 }), { color: "#ffd166", roughness: 0.35, emissive: "#4a3300", emissiveIntensity: 0.6 });
  });

  // ---------------- Digestive ----------------
  {
    add("esophagus", "digestive", taper([V(0, 1.52, 0.0), V(0, 1.42, -0.032), V(0.004, 1.3, -0.04), V(0.008, 1.18, -0.035), V(0.03, 1.1, -0.005), V(0.052, 1.075, 0.01)], 0.0068, { segments: 60, radial: 10 }), { color: "#d9897a", roughness: 0.5 });
    add("stomach", "digestive", taper([V(0.05, 1.082, 0.008), V(0.085, 1.075, 0.02), V(0.105, 1.035, 0.03), V(0.095, 0.995, 0.045), V(0.06, 0.982, 0.052), V(0.025, 0.995, 0.048), V(0.0, 1.015, 0.04)], [0.02, 0.033, 0.038, 0.035, 0.027, 0.017, 0.011], { segments: 60, radial: 24 }), { color: "#e3907d", roughness: 0.45, clearcoat: 0.35 });
    add("liver", "digestive", ellipsoid([-0.038, 1.088, 0.022], [0.115, 0.055, 0.075], 40, (v) => { const k = 1 - (v.x + 1) * 0.28; v.y *= k + 0.1; v.z *= 0.6 + 0.4 * (1 - (v.x + 1) * 0.3); if (v.y < 0) v.y *= 0.7; }), { color: "#7a2b22", roughness: 0.4, clearcoat: 0.45 });
    add("gallbladder", "digestive", ellipsoid([-0.06, 1.04, 0.065], [0.009, 0.019, 0.009], 20), { color: "#4f8a3a", roughness: 0.35, clearcoat: 0.5 });
    add("pancreas", "digestive", taper([V(-0.03, 1.018, 0.0), V(0.01, 1.03, -0.012), V(0.06, 1.045, -0.022), V(0.095, 1.055, -0.03)], [0.013, 0.011, 0.009, 0.007], { segments: 40, radial: 14, sx: 0.6 }), { color: "#e8c07a", roughness: 0.6 });
    const sip = [];
    const rows = 7;
    for (let r = 0; r < rows; r++) {
      const y = 0.99 - r * 0.017, dir = r % 2 ? -1 : 1;
      for (let k = 0; k <= 10; k++) {
        const u = k / 10;
        const x = dir * (-0.07 + u * 0.14) * (1 - Math.abs(r - 3) * 0.04);
        sip.push(V(x, y + Math.sin(u * Math.PI * 4 + r) * 0.006, 0.035 + Math.sin(u * Math.PI * 3 + r * 1.7) * 0.022));
      }
    }
    add("smallIntestine", "digestive", taper(sip, 0.0085, { segments: 700, radial: 10 }), { color: "#e9a291", roughness: 0.45, clearcoat: 0.3 });
    add("largeIntestine", "digestive", taper([V(-0.088, 0.885, 0.032), V(-0.094, 0.95, 0.035), V(-0.095, 1.005, 0.04), V(-0.082, 1.022, 0.058), V(-0.02, 1.0, 0.076), V(0.05, 1.005, 0.072), V(0.1, 1.03, 0.04), V(0.108, 0.96, 0.022), V(0.102, 0.9, 0.026), V(0.07, 0.862, 0.042), V(0.025, 0.86, 0.03), V(0.004, 0.872, -0.012), V(0.0, 0.87, -0.03)],
      null, { segments: 400, radial: 16, radiusFn: (t) => (t < 0.06 ? 0.019 : 0.0145) * (1 + 0.13 * Math.sin(t * 130)) }), { color: "#c98a6e", roughness: 0.5, clearcoat: 0.25 });
    add("rectum", "digestive", taper([V(0.0, 0.87, -0.03), V(0.0, 0.84, -0.045), V(0.0, 0.8, -0.035), V(0.0, 0.78, -0.02)], [0.013, 0.015, 0.012, 0.007], { segments: 24, radial: 14 }), { color: "#b8735c", roughness: 0.5 });
  }

  // ---------------- Nervous ----------------
  both((s) => {
    add("cerebrum", "nervous", ellipsoid([s * 0.033, 1.672, -0.008], [0.034, 0.052, 0.077], 64, (v) => {
      const n = 0.045 * Math.sin(v.x * 17 + v.y * 9) * Math.sin(v.y * 19 - v.z * 7) * Math.sin(v.z * 15 + v.x * 5);
      v.multiplyScalar(1 + n); if (v.x * s < -0.6) v.x = -0.6 * s + (v.x + 0.6 * s) * 0.3; if (v.y < -0.4) v.y = -0.4 + (v.y + 0.4) * 0.5;
    }), { color: "#e8b3ac", roughness: 0.55, clearcoat: 0.2 });
    add("nerves", "nervous", taper([V(s * 0.03, 1.43, -0.045), V(s * 0.12, 1.38, -0.018), V(s * 0.2, 1.26, -0.002), V(s * 0.235, 1.12, 0.0), V(s * 0.258, 0.98, 0.004), V(s * 0.272, 0.86, 0.008)], 0.0026, { segments: 60, radial: 6 }), PAL.nerve);
    add("nerves", "nervous", taper([V(s * 0.02, 0.95, -0.07), V(s * 0.07, 0.86, -0.06), V(s * 0.09, 0.7, -0.035), V(s * 0.097, 0.5, -0.032), V(s * 0.093, 0.3, -0.028), V(s * 0.09, 0.09, -0.022)], [0.0045, 0.0035, 0.0025], { segments: 60, radial: 6 }), PAL.nerve);
  });
  add("cerebellum", "nervous", ellipsoid([0, 1.6, -0.058], [0.048, 0.024, 0.03], 48, (v) => { v.multiplyScalar(1 + 0.04 * Math.sin(v.y * 40)); }), { color: "#d99a94", roughness: 0.55 });
  add("brainstem", "nervous", taper([V(0, 1.64, -0.018), V(0, 1.6, -0.025), V(0, 1.565, -0.032)], [0.013, 0.011, 0.008], { segments: 16, radial: 16 }), { color: "#d9a39b", roughness: 0.55 });
  add("spinalCord", "nervous", taper([V(0, 1.565, -0.032), V(0, 1.47, -0.052), V(0, 1.36, -0.09), V(0, 1.22, -0.098), V(0, 1.09, -0.085), V(0, 1.03, -0.079), V(0, 0.95, -0.08)], [0.0055, 0.005, 0.0045, 0.004, 0.003, 0.0015], { segments: 100, radial: 10 }), PAL.nerve);

  // ---------------- Respiratory ----------------
  {
    const air = { color: "#e4c3b4", roughness: 0.5, clearcoat: 0.3 };
    add("trachea", "respiratory", taper([V(0, 1.53, 0.035), V(0, 1.43, 0.032), V(0, 1.34, 0.012)], 0.0078, { segments: 30, radial: 14 }), air);
    for (let i = 0; i < 9; i++) { const g = new THREE.TorusGeometry(0.0082, 0.0012, 6, 20); g.rotateX(Math.PI / 2); g.translate(0, 1.52 - i * 0.019, 0.034 - i * 0.002); add("trachea", "respiratory", g, air, "ring"); }
    both((s) => {
      const br = (pts, r) => add("bronchi", "respiratory", taper(pts, r, { segments: 24, radial: 8 }), air);
      br([V(0, 1.34, 0.012), V(s * 0.03, 1.315, 0.006), V(s * 0.05, 1.29, 0.0)], [0.0065, 0.0055]);
      for (const [dx, dy, dz] of [[0.025, 0.05, 0.0], [0.03, -0.03, 0.02], [0.02, -0.08, -0.02], [0.035, -0.02, -0.03]]) br([V(s * 0.05, 1.29, 0.0), V(s * (0.05 + dx * 0.6), 1.29 + dy * 0.6, dz * 0.6), V(s * (0.05 + dx), 1.29 + dy, dz)], [0.004, 0.0025]);
      add("lungs", "respiratory", ellipsoid([s * 0.072, 1.245, -0.005], [0.062, 0.125, 0.078], 48, (v) => {
        if (v.y > 0) { const k = 1 - v.y * 0.45; v.x *= k; v.z *= k; }
        if (v.x * s < 0) v.x *= 0.55;
        if (s > 0 && v.x < 0 && v.y < 0.2 && v.z > 0) { v.x *= 0.4; v.z *= 0.75; }
        if (v.y < -0.6) v.y = -0.6 + (v.y + 0.6) * 0.4;
      }), { color: "#f08f9b", roughness: 0.6, opacity: 0.32, side: THREE.DoubleSide }, "", 5);
    });
    const dg = new THREE.SphereGeometry(1, 40, 12, 0, Math.PI * 2, 0, Math.PI * 0.42);
    dg.scale(0.15, 0.05, 0.1); dg.translate(0, 1.075, -0.005);
    add("diaphragm", "respiratory", dg, { color: "#c0605e", roughness: 0.6, opacity: 0.28, side: THREE.DoubleSide }, "", 6);
  }

  // ---------------- Urinary ----------------
  both((s) => {
    const y = s > 0 ? 1.03 : 1.015;
    const kg = ellipsoid([s * 0.058, y, -0.052], [0.021, 0.038, 0.016], 32, (v) => { if (v.x * s < -0.3) v.x = -0.3 * s + (v.x + 0.3 * s) * 0.3; });
    add("kidneys", "urinary", kg, { color: "#8a3428", roughness: 0.4, clearcoat: 0.45 });
    add("ureters", "urinary", taper([V(s * 0.045, y - 0.01, -0.045), V(s * 0.045, 0.94, -0.04), V(s * 0.04, 0.88, -0.01), V(s * 0.02, 0.85, 0.025), V(s * 0.008, 0.845, 0.032)], 0.0024, { segments: 50, radial: 6 }), { color: "#e8c27a", roughness: 0.45 });
  });
  add("bladder", "urinary", ellipsoid([0, 0.84, 0.042], [0.032, 0.026, 0.028], 32, (v) => { if (v.y > 0) v.y *= 0.8; }), { color: "#e2b35a", roughness: 0.4, clearcoat: 0.4 });

  return { root, systems, organs, organMeshes, heartGroup, shellMat, SYS };
}
