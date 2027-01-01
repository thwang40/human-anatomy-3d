// 3D Tinnitus integration: head & right ear custom anatomical overlays.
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

function organCenter(A, key, fallback) {
  const ms = A?.organMeshes?.[key] || [];
  if (!ms.length) return fallback.clone();
  A.root.updateMatrixWorld(true);
  const box = new THREE.Box3();
  for (const m of ms) if (m.isMesh) box.expandByObject(m);
  if (box.isEmpty()) return fallback.clone();
  const c = box.getCenter(new THREE.Vector3());
  return A.root.worldToLocal(c);
}

function organBounds(A, key) {
  const ms = A?.organMeshes?.[key] || [];
  if (!ms.length) return null;
  A.root.updateMatrixWorld(true);
  const box = new THREE.Box3();
  for (const m of ms) if (m.isMesh) box.expandByObject(m);
  if (box.isEmpty()) return null;
  const mn = A.root.worldToLocal(box.min.clone());
  const mx = A.root.worldToLocal(box.max.clone());
  return {
    minX: Math.min(mn.x, mx.x), maxX: Math.max(mn.x, mx.x),
    minY: Math.min(mn.y, mx.y), maxY: Math.max(mn.y, mx.y),
    minZ: Math.min(mn.z, mx.z), maxZ: Math.max(mn.z, mx.z),
  };
}

export class Tinnitus3D {
  constructor() {
    this.active = false; this.step = 0; this.lang = "en";
    this.grp = null; this.lab = null; this.A = null; this.t = 0;
    this.C = null;
    this.waves = [];
    this.cochleaMat = null;
    this.hairPatch = null;
    this.brainGlow = null;
    this.alertRings = [];
    this.therapyRings = [];
    this.earCenter = null;
  }

  labelText(k) {
    const s = LBL[k][this.lang] || LBL[k].en;
    return this.lang === "ja" ? rubyJa(s) : s;
  }

  start(A, lang) {
    this.stop();
    this.A = A; this.lang = lang || "en"; this.active = true; this.t = 0;
    this.grp = new THREE.Group(); this.grp.name = "tinnitus3d";
    A.root.add(this.grp);

    const brainC = organCenter(A, "brain", V(0, 1.65, 0.03));
    const skB = organBounds(A, "skull");
    // Right ear lies on the negative-X side of the skull, slightly below brain center.
    const earX = skB ? skB.minX - 0.008 : -0.088;
    const earY = brainC.y - 0.038;
    const earZ = brainC.z - 0.005;

    // Anatomical landmarks from lateral (outer right ear) to medial (right temporal cortex)
    const canalOut = V(earX - 0.016, earY, earZ);
    const eardrum  = V(earX + 0.012, earY + 0.002, earZ);
    const ossMid   = V(earX + 0.022, earY + 0.006, earZ + 0.002);
    const cochlea  = V(earX + 0.034, earY + 0.003, earZ + 0.005);
    const nerveMid = V(earX + 0.048, earY + 0.015, earZ + 0.004);
    const cortex   = V(earX + 0.056, earY + 0.038, earZ + 0.006);

    const canalMid = canalOut.clone().lerp(eardrum, 0.45);
    this.C = { canal: canalMid, eardrum, cochlea, nerve: nerveMid, cortex };
    this.earCenter = eardrum.clone().lerp(cortex, 0.35);

    const add = (geo, mat, order = 22) => {
      const m = new THREE.Mesh(geo, mat);
      m.renderOrder = order;
      this.grp.add(m);
      return m;
    };

    // 1. Outer ear canal (translucent warm-amber flared tube)
    const canalCurve = new THREE.CatmullRomCurve3([
      canalOut,
      canalOut.clone().lerp(eardrum, 0.5).add(V(0, 0.002, 0.002)),
      eardrum,
    ]);
    add(
      new THREE.TubeGeometry(canalCurve, 20, 0.0052, 14, false),
      new THREE.MeshStandardMaterial({
        color: 0xf59e0b, emissive: 0x78350f, roughness: 0.45,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide,
      }),
      21
    );
    // Pinna rim ring at the entrance of the outer ear canal
    const pinna = add(
      new THREE.TorusGeometry(0.012, 0.0022, 10, 28),
      new THREE.MeshStandardMaterial({ color: 0xfdba74, emissive: 0x7c2d12, roughness: 0.5, transparent: true, opacity: 0.72 }),
      21
    );
    pinna.position.copy(canalOut);
    pinna.rotation.y = Math.PI / 2;

    // 2. Eardrum disc (tilted pearl-gold membrane)
    const drum = add(
      new THREE.CylinderGeometry(0.0068, 0.0068, 0.0014, 24),
      new THREE.MeshStandardMaterial({
        color: 0xfef3c7, emissive: 0xd97706, emissiveIntensity: 0.55,
        roughness: 0.25, transparent: true, opacity: 0.92,
      }),
      23
    );
    drum.position.copy(eardrum);
    drum.rotation.z = Math.PI / 2 - 0.22;

    // 3. Three tiny ossicles (malleus, incus, stapes) bridging eardrum to cochlea
    const ossMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, emissive: 0x92400e, roughness: 0.35 });
    const p1 = eardrum.clone().add(V(0.003, 0.001, 0));
    const p2 = ossMid.clone().add(V(-0.002, 0.005, 0.001));
    const p3 = ossMid.clone().add(V(0.004, 0.002, 0.002));
    const p4 = cochlea.clone().add(V(-0.006, 0.001, 0));
    for (const [a, b, r] of [[p1, p2, 0.0016], [p2, p3, 0.0017], [p3, p4, 0.0014]]) {
      const c = new THREE.CatmullRomCurve3([a, b]);
      add(new THREE.TubeGeometry(c, 8, r, 8, false), ossMat, 24);
      const j = add(new THREE.SphereGeometry(r * 1.25, 10, 8), ossMat, 24);
      j.position.copy(b);
    }

    // 4. Snail-shaped cochlea spiral (2.5 turns)
    const spiralPts = [];
    const turns = 2.45, N = 64;
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const ang = u * Math.PI * 2 * turns;
      const rad = 0.0095 * (1 - 0.72 * u);
      spiralPts.push(V(
        cochlea.x + u * 0.006,
        cochlea.y + Math.sin(ang) * rad,
        cochlea.z + Math.cos(ang) * rad
      ));
    }
    this.cochleaMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24, emissive: 0xb45309, emissiveIntensity: 0.5, roughness: 0.32,
    });
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spiralPts), 72, 0.0021, 10, false), this.cochleaMat, 25);

    // Ch.2: flattened/dimmed hair-cell damage patch along basal turn of cochlea
    this.hairPatch = add(
      new THREE.SphereGeometry(0.0055, 14, 12),
      new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.72, depthWrite: false }),
      26
    );
    this.hairPatch.position.copy(cochlea).add(V(0.001, -0.004, 0.005));
    this.hairPatch.visible = false;

    // 5. Auditory nerve curving from cochlea to temporal-lobe hearing area
    const nerveCurve = new THREE.CatmullRomCurve3([
      cochlea.clone().add(V(0.004, 0.001, 0)),
      nerveMid,
      cortex,
    ]);
    add(
      new THREE.TubeGeometry(nerveCurve, 24, 0.0024, 10, false),
      new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xca8a04, emissiveIntensity: 0.65, roughness: 0.3 }),
      24
    );

    // Brain temporal-lobe hearing area glow
    this.brainGlow = add(
      new THREE.SphereGeometry(0.017, 20, 16),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.35, depthWrite: false }),
      25
    );
    this.brainGlow.position.copy(cortex);

    // Ch.1: animated sound-wave arcs travelling inward into the outer ear canal
    this.waves = [];
    for (let i = 0; i < 3; i++) {
      const m = add(
        new THREE.TorusGeometry(0.011 + i * 0.004, 0.0016, 8, 24, Math.PI * 1.15),
        new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.85, depthWrite: false }),
        26
      );
      m.position.copy(canalOut).add(V(-0.025 + i * 0.008, 0, 0));
      m.rotation.y = Math.PI / 2;
      m.rotation.z = -Math.PI * 0.58;
      m.userData = { idx: i, startX: canalOut.x - 0.032, endX: eardrum.x - 0.003 };
      this.waves.push(m);
    }

    // Ch.3: red alert rings pulsing on the right ear
    this.alertRings = [];
    for (let i = 0; i < 2; i++) {
      const m = add(
        new THREE.TorusGeometry(0.022 + i * 0.009, 0.0024, 10, 32),
        new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.82, depthWrite: false }),
        27
      );
      m.position.copy(canalOut).add(V(-0.004, 0, 0));
      m.rotation.y = Math.PI / 2;
      m.userData = { i };
      m.visible = false;
      this.alertRings.push(m);
    }

    // Ch.4: calm soft teal-gold sound-therapy rings
    this.therapyRings = [];
    for (let i = 0; i < 3; i++) {
      const m = add(
        new THREE.TorusGeometry(0.020 + i * 0.010, 0.0018, 10, 32),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x34d399 : 0x7dd3fc, transparent: true, opacity: 0.55, depthWrite: false }),
        26
      );
      m.position.copy(canalOut).add(V(-0.008, 0, 0));
      m.rotation.y = Math.PI / 2;
      m.userData = { i };
      m.visible = false;
      this.therapyRings.push(m);
    }

    this.lab = document.createElement("div");
    this.lab.id = "tinnitus3d-labels";
    document.body.appendChild(this.lab);
    for (const k of Object.keys(LBL)) {
      const e = document.createElement("div");
      e.className = "hem3d-lbl tinnitus";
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
    const c = (this.earCenter || V(-0.06, 1.60, 0.03)).clone();
    const w = window.innerWidth, h = window.innerHeight;
    const mob = w <= 700;
    // Right-lateral slightly anterior-elevated angle shows outer ear canal -> eardrum -> cochlea -> nerve -> temporal lobe cleanly.
    const back = V(-0.78, 0.24, 0.58).normalize();
    const right = new THREE.Vector3().crossVectors(V(0, 1, 0), back).normalize();
    const up = new THREE.Vector3().crossVectors(back, right).normalize();
    const effective = mob ? (mini ? 0.52 : 0.64) : (mini ? 0.34 : 0.40);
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
    if (this.hairPatch) this.hairPatch.visible = ch === 2;
    this.alertRings.forEach((m) => { m.visible = ch === 3; });
    this.therapyRings.forEach((m) => { m.visible = ch === 4; });
    if (this.cochleaMat) {
      this.cochleaMat.color.setHex(ch === 2 ? 0xd97706 : ch === 3 ? 0xfb7185 : ch === 4 ? 0x6ee7b7 : 0xfbbf24);
      this.cochleaMat.emissive.setHex(ch === 2 ? 0x7c2d12 : ch === 3 ? 0x9f1239 : ch === 4 ? 0x065f46 : 0xb45309);
    }
    if (this.brainGlow) {
      this.brainGlow.material.color.setHex(ch === 2 ? 0xf97316 : ch === 3 ? 0xf43f5e : ch === 4 ? 0x34d399 : 0xfbbf24);
    }
  }

  update(dt, camera, lang) {
    if (!this.active || !this.grp || !this.C) return;
    this.t += dt;
    if (lang) this.lang = lang;
    const ch = this.step < 3 ? 1 : this.step < 6 ? 2 : this.step < 9 ? 3 : 4;
    const pulse = 0.5 + 0.5 * Math.sin(this.t * 3.4);

    if (ch === 1) {
      for (const m of this.waves) {
        const u = (this.t * 0.65 + m.userData.idx / 3) % 1;
        m.position.x = THREE.MathUtils.lerp(m.userData.startX, m.userData.endX, u);
        m.scale.setScalar(1.25 - 0.55 * u);
        m.material.opacity = Math.sin(Math.PI * u) * 0.9;
      }
      if (this.cochleaMat) this.cochleaMat.emissiveIntensity = 0.45 + 0.55 * pulse;
    } else if (ch === 2) {
      if (this.hairPatch) {
        this.hairPatch.scale.setScalar(0.9 + 0.25 * pulse);
        this.hairPatch.material.opacity = 0.55 + 0.35 * pulse;
      }
      if (this.brainGlow) {
        this.brainGlow.scale.setScalar(0.95 + 0.45 * pulse);
        this.brainGlow.material.opacity = 0.28 + 0.36 * pulse;
      }
    } else if (ch === 3) {
      for (const m of this.alertRings) {
        const k = (this.t * 0.85 + m.userData.i * 0.5) % 1;
        m.scale.setScalar(0.85 + k * 0.85);
        m.material.opacity = 0.9 * (1 - k);
      }
      if (this.brainGlow) {
        this.brainGlow.scale.setScalar(1.0 + 0.25 * pulse);
        this.brainGlow.material.opacity = 0.25 + 0.25 * pulse;
      }
    } else if (ch === 4) {
      for (const m of this.therapyRings) {
        const k = (this.t * 0.35 + m.userData.i / 3) % 1;
        m.scale.setScalar(0.9 + k * 0.75);
        m.material.opacity = 0.55 * Math.sin(Math.PI * k);
      }
      if (this.brainGlow) {
        this.brainGlow.scale.setScalar(0.95 + 0.12 * pulse);
        this.brainGlow.material.opacity = 0.22 + 0.1 * pulse;
      }
    }

    if (!this.lab) return;
    const w = window.innerWidth, h = window.innerHeight;
    const mob = w <= 700;
    // Spread the 5 ear-to-brain labels radially around the right ear so they never collide.
    const off = mob ? {
      canal:   [-54,  24],
      eardrum: [-38,  60],
      cochlea: [ 36,  56],
      nerve:   [ 32,  10],
      cortex:  [ 14, -56],
    } : {
      canal:   [-80,  22],
      eardrum: [-52,  66],
      cochlea: [ 40,  64],
      nerve:   [ 44,  10],
      cortex:  [ 18, -64],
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
