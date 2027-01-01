import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { buildAnatomy } from "./anatomy.js";
import { decodeLegBones } from "./legbones.js";
import { LANGS, UI, SYSTEMS, ORGANS, SYSTEM_ORGANS } from "./i18n.js";
import { SYS_EXTRA, ORGAN_FACT, UI3 } from "./explain.js";
import { systemInfo, systemText, organText } from "./narration.js";
import { VOCAB, slug, UI4 } from "./vocab.js";
import { vocabForTopic, vocabRegex } from "./vocabmatch.js";
import { begFor, begByKey } from "./vocab_beg.js";
import { visualFor, svgFor, VV_CUE, VV_UI } from "./vocab_visual.js";
import { collocFor } from "./vocab_colloc.js";
import { plainJa, rubyJa } from "./vocab_beg.js";
import { DigestSim } from "./digestsim.js";
import { SIMT, STAGES, simStage, SIM_BTN } from "./digest_i18n.js";
import { BM, BMT, bmSet, bmDel, bmClear, bmNewest, bmTime, bmOnChange, bmReplace } from "./bookmarks.js";
import { initSync, syncNow, signIn, signOutSync, notifyLocalChange, syncState } from "./sync.js";
import { NarrAnim, NT } from "./narranim.js";
import { narrSlots } from "./narrseg.js";
import CUES from "./narr_cues.json";
import { initHemorrhoids } from "./hemorrhoids.js";
import { HEM_UI } from "./hemorrhoids_data.js";
import { Hem3D } from "./hem3d.js";
import { initHemVocab } from "./hem_vocab.js";
import { initDiabetes } from "./diabetes.js";
import { DM_UI } from "./diabetes_data.js";
import { Dm3D } from "./dm3d.js";
import { initDmVocab } from "./dm_vocab.js";
import { initColon } from "./colon.js";
import { COLON_UI } from "./colon_data.js";
import { Colon3D } from "./colon3d.js";
import { initColonVocab } from "./colon_vocab.js";
import { initXray } from "./xray.js";
import { XRAY_UI } from "./xray_data.js";
import { Xray3D } from "./xray3d.js";
import { initXrayVocab } from "./xray_vocab.js";
import { initUltrasound } from "./us.js";
import { US_UI } from "./us_data.js";
import { Us3D } from "./us3d.js";
import { initUsVocab } from "./us_vocab.js";
import { initCholesterol } from "./chol.js";
import { CHOL_UI } from "./chol_data.js";
import { Chol3D } from "./chol3d.js";
import { initCholVocab } from "./chol_vocab.js";
import { initUricAcid } from "./ua.js";
import { UA_UI } from "./ua_data.js";
import { Ua3D } from "./ua3d.js";
import { initUaVocab } from "./ua_vocab.js";
import { initAnemia } from "./anem.js";
import { ANEM_UI } from "./anem_data.js";
import { Anem3D } from "./anem3d.js";
import { initAnemVocab } from "./anem_vocab.js";
import { initLymphoma } from "./lymp.js";
import { LYMP_UI } from "./lymp_data.js";
import { Lymp3D } from "./lymp3d.js";
import { initLympVocab } from "./lymp_vocab.js";
import { initHypertension } from "./bp.js";
import { BP_UI } from "./bp_data.js";
import { Bp3D } from "./bp3d.js";
import { initBpVocab } from "./bp_vocab.js";
import { initFattyLiver } from "./liver.js";
import { LIVER_UI } from "./liver_data.js";
import { Liver3D } from "./liver3d.js";
import { initLiverVocab } from "./liver_vocab.js";
import { initKidney } from "./kidney.js";
import { KIDNEY_UI } from "./kidney_data.js";
import { Kidney3D } from "./kidney3d.js";
import { initKidneyVocab } from "./kidney_vocab.js";
import { initThyroid } from "./thyroid.js";
import { THYROID_UI } from "./thyroid_data.js";
import { Thyroid3D } from "./thyroid3d.js";
import { initThyroidVocab } from "./thyroid_vocab.js";
import { initStroke } from "./stroke.js";
import { STROKE_UI } from "./stroke_data.js";
import { Stroke3D } from "./stroke3d.js";
import { initStrokeVocab } from "./stroke_vocab.js";
import { initFoot } from "./foot.js";
import { FOOT_UI } from "./foot_data.js";
import { Foot3D } from "./foot3d.js";
import { initFootVocab } from "./foot_vocab.js";
import { initTinnitus } from "./tinnitus.js";
import { TINNITUS_UI } from "./tinnitus_data.js";
import { Tinnitus3D } from "./tinnitus3d.js";
import { initTinnitusVocab } from "./tinnitus_vocab.js";
import { initEye } from "./eye.js";
import { EYE_UI } from "./eye_data.js";
import { Eye3D } from "./eye3d.js";
import { initEyeVocab } from "./eye_vocab.js";
import { initBirth } from "./birth.js";
import { BIRTH_UI } from "./birth_data.js";
import { Birth3D } from "./birth3d.js";
import { initBirthVocab } from "./birth_vocab.js";
import { initYellow } from "./yellow.js";
import { YELLOW_UI } from "./yellow_data.js";
import { Yellow3D } from "./yellow3d.js";
import { initYellowVocab } from "./yellow_vocab.js";
import { speechRate, applyRate, onRateChange, mountSpeed, localizeSpeed, initSpeed } from "./speech_speed.js";
import "./style.css";

const L5 = (en, zh, id, ja, fr) => ({ en, "zh-TW": zh, id, ja, fr });
const ST = {
  syncSignIn: L5("Sign in to sync", "登入同步", "Masuk untuk sinkron", "ログインして同期", "Connexion pour synchro"),
  synced: L5("Synced", "已同步", "Tersinkron", "同期済み", "Synchronisé"),
  syncing: L5("Syncing…", "同步中…", "Menyinkronkan…", "同期中…", "Synchronisation…"),
  syncErr: L5("Sync problem", "同步失敗", "Gagal sinkron", "同期エラー", "Problème de synchro"),
  syncNow: L5("Sync now", "立即同步", "Sinkronkan sekarang", "今すぐ同期", "Synchroniser"),
  syncOut: L5("Sign out", "登出", "Keluar", "ログアウト", "Se déconnecter"),
  syncLast: L5("Last sync", "上次同步", "Sinkron terakhir", "最終同期", "Dernière synchro"),
  syncNever: L5("Not synced yet", "尚未同步", "Belum disinkronkan", "まだ同期していません", "Pas encore synchronisé"),
  tzLabel: L5("Taipei time", "台北時間", "waktu Taipei", "台北時間", "heure de Taipei"),
  syncLocalOnly: L5("Not signed in · saved on this device only", "未登入・僅存本機", "Belum masuk · hanya di perangkat ini", "未ログイン・この端末のみ保存", "Non connecté · enregistré sur cet appareil"),
  syncGoogle: L5("Sign in with Google to sync", "用 Google 登入同步", "Masuk dengan Google untuk sinkron", "Google でログインして同期", "Se connecter avec Google"),
  syncedTo: L5("Synced to {e}", "已同步至 {e}", "Tersinkron ke {e}", "{e} に同期済み", "Synchronisé avec {e}"),
  syncUnavail: L5("Cloud sync unavailable · saved on this device", "雲端同步暫時無法使用・已存本機", "Sinkron cloud tidak tersedia · tersimpan di perangkat", "クラウド同期は利用できません・端末に保存済み", "Synchro indisponible · enregistré sur l’appareil"),
  syncTitle: L5("Cloud sync (Google account)", "雲端同步（Google 帳號）", "Sinkron cloud (akun Google)", "クラウド同期（Google アカウント）", "Synchro cloud (compte Google)"),
  syncAccount: L5("Account", "帳號", "Akun", "アカウント", "Compte"),
  syncWelcome: L5("Signed in · bookmarks syncing", "已登入，時間註記開始同步", "Sudah masuk · penanda disinkronkan", "ログインしました・記録を同期します", "Connecté · repères synchronisés"),
  syncNotReady: L5("Sync is loading — tap again", "同步服務準備中，請再按一次", "Sinkron sedang dimuat — ketuk lagi", "同期を準備中です。もう一度押してください", "Synchro en chargement — réessayez"),
  rwBack: L5("Back {n} s", "後退 {n} 秒", "Mundur {n} dtk", "{n} 秒戻る", "Reculer de {n} s"),
  deckEN: L5("English · B2–C1 words", "英文 · B2–C1 單字", "Bahasa Inggris · kata B2–C1", "英語 · B2〜C1 単語", "Anglais · mots B2–C1"),
  deckID: L5("Indonesian · beginner words", "印尼文 · 初階單字", "Bahasa Indonesia · kata pemula", "インドネシア語 · 初級単語", "Indonésien · mots débutant"),
  deckJA: L5("Japanese · N5 words", "日文 · N5 單字", "Bahasa Jepang · kata N5", "日本語 · N5 単語", "Japonais · mots N5"),
  begLevel: L5("Beginner", "初階", "Pemula", "初級", "Débutant"),
  rwSet: L5("Rewind seconds", "後退秒數", "Detik mundur", "戻る秒数", "Secondes de recul"),
};
const LS_KEY = "ha3d.lang", SEX_KEY = "ha3d.sex";
let sex = localStorage.getItem(SEX_KEY) === "female" ? "female" : "male";
const $ = (s) => document.querySelector(s);
let lang = localStorage.getItem(LS_KEY);
if (!LANGS.some((l) => l.code === lang)) lang = "en";
const t = (k) => UI[k]?.[lang] ?? UI3[k]?.[lang] ?? UI4[k]?.[lang] ?? SIMT[k]?.[lang] ?? BMT[k]?.[lang] ?? NT[k]?.[lang] ?? ST[k]?.[lang] ?? UI[k]?.en ?? k;

// ---------- WebGL check ----------
const canvas = $("#scene");
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
} catch (e) {
  $("#loading").textContent = t("noWebgl");
  throw e;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.45;

const camera = new THREE.PerspectiveCamera(35, 1, 0.01, 50);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.minDistance = 0.15;
controls.maxDistance = 7;
controls.autoRotateSpeed = 1.2;
controls.screenSpacePanning = true;

// Lighting: key, fill, back + rim
scene.add(new THREE.HemisphereLight(0xc8dcff, 0x1a1024, 0.55));
const key = new THREE.DirectionalLight(0xfff0e0, 2.4); key.position.set(2, 3, 2.5); scene.add(key);
const fill = new THREE.DirectionalLight(0x9ec5ff, 0.9); fill.position.set(-2.5, 1.4, 1.6); scene.add(fill);
const back = new THREE.DirectionalLight(0xffffff, 1.0); back.position.set(0, 2.2, -3); scene.add(back);
const rim = new THREE.DirectionalLight(0x66d0ff, 1.6); rim.position.set(-1.8, 2.6, -2.4); scene.add(rim);
const rim2 = new THREE.DirectionalLight(0xff9a8a, 0.7); rim2.position.set(2.0, 0.6, -2.0); scene.add(rim2);

// Floor glow
{
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d"); const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(90,180,255,0.35)"); gr.addColorStop(0.5, "rgba(60,120,220,0.12)"); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(0.7, 64), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -0.002; scene.add(floor);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.48, 0.485, 96), new THREE.MeshBasicMaterial({ color: 0x4fa8ff, transparent: true, opacity: 0.35, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; scene.add(ring);
}

// ---------- Load real body meshes (MakeHuman CC0) ----------
const BASE = import.meta.env.BASE_URL;
const [meta, indexBuf, maleBuf, femaleBuf, legBoneBuf] = await Promise.all([
  fetch(BASE + "models/body-meta.json").then((r) => r.json()),
  fetch(BASE + "models/body-index.bin").then((r) => r.arrayBuffer()),
  fetch(BASE + "models/body-male.bin").then((r) => r.arrayBuffer()),
  fetch(BASE + "models/body-female.bin").then((r) => r.arrayBuffer()),
  fetch(BASE + "models/leg-foot-bones.bin").then((r) => (r.ok ? r.arrayBuffer() : null)).catch(() => null),
]);
let legBones = null;
try { if (legBoneBuf) legBones = decodeLegBones(legBoneBuf); } catch (e) { console.warn("leg bones", e); }
const BODIES = {
  male: { pos: new Float32Array(maleBuf), index: new Uint32Array(indexBuf), J: meta.male.joints, sex: "male", height: meta.male.height, legBones },
  female: { pos: new Float32Array(femaleBuf), index: new Uint32Array(indexBuf), J: meta.female.joints, sex: "female", height: meta.female.height, legBones },
};
let A = null, allMeshes = [];
const sim = new DigestSim();
let hem = null; // hemorrhoids topic controller (assigned later)
const hem3d = new Hem3D();
let dm = null;
const dm3d = new Dm3D();
let col = null;
const colon3d = new Colon3D();
let xr = null;
const xray3d = new Xray3D();
let us = null;
const us3d = new Us3D();
let ch = null;
const chol3d = new Chol3D();
let ua = null;
const ua3d = new Ua3D();
let anem = null;
const anem3d = new Anem3D();
let lymp = null;
const lymp3d = new Lymp3D();
let bp = null;
const bp3d = new Bp3D();
let liver = null;
const liver3d = new Liver3D();
let kidney = null;
const kidney3d = new Kidney3D();
let thyroid = null;
const thyroid3d = new Thyroid3D();
let stroke = null;
const stroke3d = new Stroke3D();
let foot = null;
const foot3d = new Foot3D();
let tinnitus = null;
const tinnitus3d = new Tinnitus3D();
let eye = null;
const eye3d = new Eye3D();
let birth = null;
const birth3d = new Birth3D();
let yellow = null;
const yellow3d = new Yellow3D();
yellow3d.onHandReady = () => { if (yellow3d.active) yellowFocus3D(); };

let birthPrevSex = null;
const narr = new NarrAnim();
function disposeTree(o) { o.traverse((m) => { if (m.isMesh) { m.geometry.dispose(); } }); }
function buildBody() {
  const narrWas = narr.active; if (narr.active) narr.stop();
  if (A) { scene.remove(A.root); disposeTree(A.root); }
  A = buildAnatomy(BODIES[sex]);
  A.shellMat.uniforms.uOpacity.value = state.shell;
  scene.add(A.root);
  allMeshes = Object.values(A.organMeshes).flat();
  if (sim.active) sim.attach(A);
  if (hem3d.active) { hem3d.rebuild(A); hemFocus3D(); }
  if (dm3d.active) { dm3d.rebuild(A); dmFocus3D(); }
  if (colon3d.active) { colon3d.rebuild(A); colFocus3D(); }
  if (xray3d.active) { xray3d.rebuild(A); xrFocus3D(); }
  if (us3d.active) { us3d.rebuild(A); usFocus3D(us ? us.info().step : 0); }
  if (chol3d.active) { chol3d.rebuild(A); cholFocus3D(); }
  if (ua3d.active) { ua3d.rebuild(A); uaFocus3D(ua ? ua.info().step : 0); }
  if (anem3d.active) { anem3d.rebuild(A); anemFocus3D(); }
  if (lymp3d.active) { lymp3d.rebuild(A); lympFocus3D(); }
  if (bp3d.active) { bp3d.rebuild(A); bpFocus3D(); }
  if (liver3d.active) { liver3d.rebuild(A); liverFocus3D(); }
  if (kidney3d.active) { kidney3d.rebuild(A); kidneyFocus3D(); }
  if (thyroid3d.active) { thyroid3d.rebuild(A); thyroidFocus3D(); }
  if (stroke3d.active) { stroke3d.rebuild(A); strokeFocus3D(); }
  if (foot3d.active) { foot3d.rebuild(A); footFocus3D(); }
  if (tinnitus3d.active) { tinnitus3d.rebuild(A); tinnitusFocus3D(); }
  if (eye3d.active) { eye3d.rebuild(A); eyeFocus3D(); }
  if (birth3d.active) { birth3d.rebuild(A); birthFocus3D(); }
  if (yellow3d.active) { yellow3d.rebuild(A); yellowFocus3D(); }
  if (narrWas) setTimeout(() => { if (!audio.paused) narrStart(); else narrStop(); }, 0);
}

// ---------- State ----------
const state = {
  sys: Object.fromEntries(Object.keys(SYSTEMS).map((s) => [s, true])),
  organ: Object.fromEntries(Object.keys(ORGANS).map((o) => [o, true])),
  isolated: null, selected: null, panel: null, heartbeat: true, autoRotate: false, shell: 0.3,
  expanded: {},
};
function applyVisibility() {
  for (const s of Object.keys(SYSTEMS)) if (A.systems[s]) A.systems[s].visible = state.sys[s];
  for (const o of Object.keys(ORGANS)) if (A.organs[o]) A.organs[o].visible = state.organ[o];
  syncSidebar();
}
function isShown(obj) { for (let o = obj; o; o = o.parent) if (!o.visible) return false; return true; }

// ---------- Camera presets ----------
function views() {
  const b = BODIES[sex], J = b.J, h = b.height, sh = J["l-shoulder"][1], hp = J["l-upper-leg"][1], ey = J["l-eye"][1], ez = J["l-eye"][2];
  const chest = hp + (sh - hp) * 0.72, abd = hp + (sh - hp) * 0.2, zc = 0.03;
  return {
    full: { target: [0, h * 0.52, zc], pos: [0.9, h * 0.72, 3.0] },
    front: { target: [0, h * 0.6, zc], pos: [0, h * 0.63, 2.1] },
    back: { target: [0, h * 0.6, zc], pos: [0, h * 0.66, -2.1] },
    head: { target: [0, ey - 0.01, ez - 0.07], pos: [0.22, ey + 0.05, ez + 0.65] },
    chest: { target: [0.01, chest, zc], pos: [0.22, chest + 0.08, 0.98] },
    abdomen: { target: [0, abd, zc], pos: [0.18, abd + 0.06, 0.92] },
  };
}
let tween = null;
function flyTo(pos, target, dur = 900) {
  const aspectK = camera.aspect < 0.75 ? Math.min(1.45, 0.62 / Math.max(camera.aspect, 0.4)) : 1;
  const tgt = new THREE.Vector3(...target);
  const p = new THREE.Vector3(...pos).sub(tgt).multiplyScalar(aspectK).add(tgt);
  tween = { t0: performance.now(), dur, fromP: camera.position.clone(), fromT: controls.target.clone(), toP: p, toT: tgt };
}
let currentView = "full";
function setView(name, dur) { currentView = name; const v = views()[name]; flyTo(v.pos, v.target, dur); document.querySelectorAll(".view-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === name)); }
function frameObjects(objs) {
  const box = new THREE.Box3();
  objs.forEach((o) => box.expandByObject(o));
  if (box.isEmpty()) return;
  const c = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3()).length();
  const dist = Math.max(size * 1.6, 0.3);
  const dir = camera.position.clone().sub(controls.target).normalize();
  if (dir.z < 0.2 && Math.abs(dir.x) < 0.2) dir.set(0.25, 0.1, 1).normalize();
  flyTo(c.clone().addScaledVector(dir, dist).toArray(), c.toArray());
}

// ---------- Selection / highlight ----------
function setHighlight(organ, on) {
  if (!organ) return;
  const mats = new Set(A.organMeshes[organ].map((m) => m.material));
  for (const m of mats) {
    if (m.isShaderMaterial) { m.uniforms.uHighlight.value = on ? 1 : 0; continue; }
    if (on) { m.emissive.set("#ffd27a"); m.emissiveIntensity = 0.35; } else { m.emissive.copy(m.userData.baseEmissive); m.emissiveIntensity = m.userData.baseEI; }
  }
}
function select(organ) {
  vvStop();
  if (state.selected) setHighlight(state.selected, false);
  state.selected = organ;
  if (organ) { setHighlight(organ, true); state.panel = { type: "org", key: organ }; }
  else if (state.panel && state.panel.type === "org") state.panel = null;
  renderInfo();
}
function openSystem(s) {
  vvStop();
  if (state.selected) setHighlight(state.selected, false);
  state.selected = null;
  state.panel = { type: "sys", key: s };
  renderInfo();
}
function closePanel() { vvStop(); narrStop(); if (state.selected) setHighlight(state.selected, false); state.selected = null; state.panel = null; renderInfo(); }

// ---------- Raycasting ----------
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function pick(clientX, clientY) {
  const r = canvas.getBoundingClientRect();
  ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hits = ray.intersectObjects(allMeshes, false).filter((h) => isShown(h.object));
  if (!hits.length) return null;
  const solid = hits.find((h) => !["skin", "skull", "lungs", "diaphragm"].includes(h.object.userData.organ));
  return (solid || hits[0]).object.userData.organ;
}
let down = null;
canvas.addEventListener("pointerdown", (e) => { down = { x: e.clientX, y: e.clientY }; stopAuto(); });
canvas.addEventListener("pointerup", (e) => {
  if (!down) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y); down = null;
  if (moved < 6) select(pick(e.clientX, e.clientY));
});
const tip = $("#tooltip");
let hoverQueued = false;
canvas.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse" || e.buttons) { tip.hidden = true; return; }
  if (hoverQueued) return; hoverQueued = true;
  requestAnimationFrame(() => {
    hoverQueued = false;
    const o = pick(e.clientX, e.clientY);
    canvas.style.cursor = o ? "pointer" : "grab";
    if (o) { tip.hidden = false; tip.textContent = ORGANS[o].name[lang]; tip.style.left = e.clientX + 14 + "px"; tip.style.top = e.clientY + 12 + "px"; } else tip.hidden = true;
  });
});
canvas.addEventListener("pointerleave", () => (tip.hidden = true));
function stopAuto() { /* user interaction keeps auto-rotate setting */ }

// ---------- UI ----------
function buildLangSelect() {
  const sel = $("#lang");
  sel.innerHTML = LANGS.map((l) => '<option value="' + l.code + '">' + l.label + "</option>").join("");
  sel.value = lang;
  sel.onchange = () => setLang(sel.value);
}
function buildSexToggle() {
  document.querySelectorAll(".sex-btn").forEach((b) => { b.classList.toggle("active", b.dataset.sex === sex); b.setAttribute("aria-pressed", b.dataset.sex === sex); b.onclick = () => setSex(b.dataset.sex); });
}
function setSex(v) {
  if (v !== "male" && v !== "female") return;
  sex = v; localStorage.setItem(SEX_KEY, v);
  if (state.selected && ORGANS[state.selected].sex && ORGANS[state.selected].sex !== sex) state.selected = null;
  const sel = state.selected; state.selected = null;
  buildBody(); applyVisibility(); buildSexToggle(); buildSidebar(); syncSidebar();
  if (sel) select(sel); else renderInfo();
  if (sim.active) { simView(); simLastStage = -1; renderSim(); } else setView(currentView, 700);
}
function setLang(code) {
  if (!LANGS.some((l) => l.code === code)) return;
  lang = code; localStorage.setItem(LS_KEY, code); deckSession = null;
  if (vvKey) setTimeout(() => { if (vvKey) vvRender(vocabEntry(vvKey), vvP); }, 0);
  $("#lang").value = code;
  renderTexts();
}
function renderTexts() {
  document.documentElement.lang = lang;
  document.title = t("title");
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-title]").forEach((el) => { el.title = t(el.dataset.i18nTitle); el.setAttribute("aria-label", t(el.dataset.i18nTitle)); });
  buildSidebar();
  renderInfo();
  if (typeof renderRewind === "function") { try { renderRewind(); renderSync(); } catch (e) {} }
  renderSim();
  bmPaint();
  localizeSpeed(lang);
}
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function buildSidebar() {
  const list = $("#system-list");
  list.innerHTML = Object.entries(SYSTEMS).map(([s, d]) => {
    const organs = SYSTEM_ORGANS[s].filter((o) => !ORGANS[o].sex || ORGANS[o].sex === sex);
    return '<li class="sys" data-sys="' + s + '">' +
      '<div class="sys-row">' +
      '<button class="caret" data-act="expand" aria-label="expand">' + (state.expanded[s] ? "▾" : "▸") + "</button>" +
      '<label class="chk box"><input type="checkbox" data-act="sys"' + (state.sys[s] ? " checked" : "") + '><span class="dot" style="background:' + d.color + '"></span></label>' +
      '<button class="nm nm-btn" data-act="sys-info" title="' + esc(t("overview")) + '">' + esc(d.name[lang]) + '</button>' +
      '<span class="count">' + organs.length + "</span>" +
      '<button class="iso" data-act="iso-sys">' + esc(t("isolate")) + "</button></div>" +
      '<ul class="organs"' + (state.expanded[s] ? "" : " hidden") + ">" +
      organs.map((o) => '<li class="org" data-org="' + o + '"><label class="chk box"><input type="checkbox" data-act="org"' + (state.organ[o] ? " checked" : "") + '></label><button class="nm nm-btn org-nm" data-act="info">' + esc(ORGANS[o].name[lang]) + '</button><button class="iso sm" data-act="iso-org">' + esc(t("isolate")) + '</button><button class="info-btn" data-act="info" aria-label="info">i</button></li>').join("") +
      "</ul></li>";
  }).join("");
}
function syncSidebar() {
  document.querySelectorAll("li.sys").forEach((li) => { li.querySelector('input[data-act="sys"]').checked = state.sys[li.dataset.sys]; });
  document.querySelectorAll("li.org").forEach((li) => { li.querySelector("input").checked = state.organ[li.dataset.org]; });
  $("#iso-banner").hidden = !state.isolated;
}
$("#system-list").addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const sysLi = b.closest("li.sys"), s = sysLi?.dataset.sys, o = b.closest("li.org")?.dataset.org;
  const act = b.dataset.act;
  if (act === "expand") { state.expanded[s] = !state.expanded[s]; sysLi.querySelector(".organs").hidden = !state.expanded[s]; b.textContent = state.expanded[s] ? "▾" : "▸"; }
  else if (act === "iso-sys") isolate("sys", s);
  else if (act === "sys-info") openSystem(s);
  else if (act === "iso-org") isolate("org", o);
  else if (act === "info") { select(o); frameObjects([A.organs[o]]); }
});
$("#system-list").addEventListener("change", (e) => {
  const inp = e.target; const s = inp.closest("li.sys")?.dataset.sys, o = inp.closest("li.org")?.dataset.org;
  if (inp.dataset.act === "sys") { state.sys[s] = inp.checked; if (inp.checked) SYSTEM_ORGANS[s].forEach((k) => (state.organ[k] = true)); }
  if (inp.dataset.act === "org") { state.organ[o] = inp.checked; if (inp.checked) state.sys[s] = true; }
  applyVisibility();
});
function isolate(type, k) {
  for (const s of Object.keys(SYSTEMS)) state.sys[s] = type === "sys" ? s === k : s === ORGANS[k].system;
  for (const o of Object.keys(ORGANS)) state.organ[o] = type === "sys" ? ORGANS[o].system === k : o === k;
  state.isolated = { type, k };
  applyVisibility();
  frameObjects(type === "sys" ? [A.systems[k]] : [A.organs[k]]);
  if (type === "org") select(k); else openSystem(k);
}
function showAll(v = true) {
  for (const s of Object.keys(SYSTEMS)) state.sys[s] = v;
  for (const o of Object.keys(ORGANS)) state.organ[o] = v;
  state.isolated = null; applyVisibility();
}
$("#show-all").onclick = () => { showAll(true); setView("full"); };
$("#hide-all").onclick = () => showAll(false);
$("#exit-iso").onclick = () => { showAll(true); setView("full"); };
$("#heartbeat").onchange = (e) => { state.heartbeat = e.target.checked; if (!state.heartbeat) A.heartGroup.scale.copy(A.heartGroup.userData.baseScale); };
$("#autorotate").onchange = (e) => { state.autoRotate = e.target.checked; controls.autoRotate = state.autoRotate; };
$("#shell").oninput = (e) => { state.shell = +e.target.value; A.shellMat.uniforms.uOpacity.value = state.shell; };
document.querySelectorAll(".view-btn").forEach((b) => (b.onclick = () => setView(b.dataset.view)));
$("#menu-btn").onclick = () => document.body.classList.toggle("drawer-open");
$("#scrim").onclick = () => document.body.classList.remove("drawer-open");
$("#info-close").onclick = () => closePanel();
$("#info-focus").onclick = () => { const pn = state.panel; if (!pn) return; frameObjects([pn.type === "org" ? A.organs[pn.key] : A.systems[pn.key]]); };

// ---------- Explanation panel + narration player ----------
const audio = new Audio(); audio.preload = "metadata";
const vocabAudio = new Audio(); vocabAudio.preload = "none";
let vocabList = [], vocabRevealAll = false;
// v10: vocabulary deck (EN B2–C1 / ID beginner / JA N5). UI language id/ja picks that deck; other languages keep the user's pick.
let deckPick = localStorage.getItem("ha3d.deckPick"); if (!["en", "id", "ja"].includes(deckPick)) deckPick = "en";
let deckSession = null;
function curDeck() { return deckSession || (lang === "id" ? "id" : lang === "ja" ? "ja" : deckPick); }
function setDeck(d) { if (!["en", "id", "ja"].includes(d)) return; if (lang === "id" || lang === "ja") deckSession = d; else { deckPick = d; deckSession = null; localStorage.setItem("ha3d.deckPick", d); } }
function vocabFor(type, key) {
  const d = curDeck();
  if (d === "en") return vocabForTopic(type, key);
  const sk = type === "sys" ? key : ORGANS[key]?.system;
  return begFor(d, String(sk || "").replace(/^reproductive_.*/, "reproductive")).map((v) => ({ v }));
}
function hl(text) {
  let h = esc(text);
  if (lang !== "en" || curDeck() !== "en" || !vocabList.length) return h;
  for (const { v } of vocabList) h = h.replace(new RegExp("\\b(" + v.match + ")\\b", "gi"), '<button class="vw" data-v="' + slug(v.word) + '">$1</button>');
  return h;
}
function markVocabPlaying(id) { document.querySelectorAll("#info-vocab .vplay").forEach((b) => b.classList.toggle("playing", b.dataset.play === id)); }
function playVocab(id, text) {
  audio.pause(); if (window.speechSynthesis) speechSynthesis.cancel(); player.tts = false; updatePlayer();
  const dir = /^v(id|ja)-\d+-c\d+$/.test(id) ? (id.startsWith("vid-") ? "colloc-id/" : "colloc-ja/") : id.startsWith("vid-") ? "vocab-id/" : id.startsWith("vja-") ? "vocab-ja/" : "vocab/";
  const src = import.meta.env.BASE_URL + "audio/" + dir + id + ".mp3" + (dir === "vocab/" ? "" : dir.startsWith("colloc-") ? (dir === "colloc-id/" ? "?v=pt1" : "?v=131") : dir === "vocab-id/" ? "?v=pt1" : "?v=12");
  if (vocabAudio.dataset.id === id && !vocabAudio.paused) { vocabAudio.pause(); markVocabPlaying(null); return; }
  vocabAudio.dataset.id = id; vocabAudio.src = src; applyRate(vocabAudio);
  markVocabPlaying(id);
  vocabAudio.play().catch(() => {
    if (!window.speechSynthesis) return;
    const u = new SpeechSynthesisUtterance(text); u.lang = id.startsWith("vid-") ? "id-ID" : id.startsWith("vja-") ? "ja-JP" : "en-US"; u.rate = Math.min(player.speed, 1); u.onend = () => markVocabPlaying(null); speechSynthesis.speak(u);
  });
}
vocabAudio.addEventListener("ended", () => markVocabPlaying(null));
vocabAudio.addEventListener("pause", () => markVocabPlaying(null));
audio.addEventListener("play", () => { vocabAudio.pause(); markVocabPlaying(null); narrStart(); });
audio.addEventListener("pause", () => narrStop());
audio.addEventListener("ended", () => narrStop());
function begStep(x, st) { x.dataset.step = String(st); const tr = x.querySelector(".vtr-en"), h = x.querySelector(".ven-hint"); if (tr) tr.hidden = st !== 2; if (h) h.hidden = st === 2; }
function begCard(v) {
  const sl = v.key, rv = vocabRevealAll, zhUI = lang === "zh-TW";
  const mean = zhUI ? v.zh : v.en + " · " + v.zh;
  const boldId = (h) => (v.deck === "id" ? h.replace(new RegExp("(^|[^\\p{L}])(" + v.word + ")(?![\\p{L}])", "giu"), "$1<b>$2</b>") : h);
  return '<div class="vcard beg ' + v.deck + '" id="vc-' + sl + '"><div class="vrow"><button class="vplay" data-play="' + sl + '-word" data-text="' + esc(v.word) + '" title="' + esc(t("playWord")) + '" aria-label="' + esc(t("playWord")) + '">🔊</button>' +
    '<span class="vmain"><b class="vword" lang="' + v.deck + '">' + v.html + '</b><span class="vipa">' + esc(v.sub) + '</span></span>' +
    '<span class="vacts"><button class="vvis" data-vis="1" title="' + esc(vt("visual")) + '" aria-label="' + esc(vt("visual")) + '">🎬</button><button class="vmean-btn" data-act="mean">' + esc(t(rv ? "hideMeaning" : "showMeaning")) + '</button><button class="bmbtn vbm" data-bm="voc:' + sl + '">🏷</button></span></div>' +
    '<div class="vmean"' + (rv ? "" : " hidden") + ">" + esc(mean) + "</div>" +
    v.ex.map((e, i) => {
      // v12.1: ID/JA sentences reveal in steps: 1st tap target language only, 2nd tap + English, 3rd tap hide. No Chinese on sentences.
      return '<div class="vex"><button class="vplay sm" data-play="' + sl + "-ex" + (i + 1) + '" data-text="' + esc(e[0]) + '" title="' + esc(t("playSentence")) + '" aria-label="' + esc(t("playSentence")) + '">🔊</button>' +
        '<div class="vex-body"><button class="vmask" data-act="reveal"' + (rv ? " hidden" : "") + ">" + esc(t("tapReveal")) + "</button>" +
        '<div class="vtext step"' + (rv ? "" : " hidden") + ' data-act="step" data-step="1"><button class="vcopy" data-copy="' + esc(e[0]) + '" title="' + esc(vt("copy")) + '" aria-label="' + esc(vt("copy")) + '">📋</button><div class="ven" lang="' + v.deck + '">' + boldId(e[3]) + '</div><div class="vtr vtr-en" lang="en" hidden>' + esc(e[2]) + '</div><span class="ven-hint" title="' + esc(vt("showEn")) + '">EN ▸</span></div></div></div>';
    }).join("") + collocBlock(v, boldId) + "</div>";
}
// v13: cross-domain collocations (English gloss only), collapsed by default
function collocBlock(v, boldId) {
  const list = collocFor(v.key); if (!list.length) return "";
  const rows = list.map((x, i) => {
    const plain = v.deck === "ja" ? plainJa(x[0]) : x[0], html = v.deck === "ja" ? rubyJa(x[0]) : boldId(esc(x[0]));
    return '<div class="vcol-row"><button class="vplay sm" data-play="' + v.key + "-c" + (i + 1) + '" data-text="' + esc(plain) + '" title="' + esc(t("playWord")) + '" aria-label="' + esc(t("playWord")) + '">🔊</button>' +
      '<div class="vcol-main"><span class="vcol-ph" lang="' + v.deck + '">' + html + '</span><span class="vcol-tag t-' + esc(x[1]) + '">' + esc(x[1]) + '</span><div class="vcol-en" lang="en">' + esc(x[2]) + "</div></div>" +
      '<button class="vcopy" data-copy="' + esc(plain) + '" title="' + esc(vt("copy")) + '" aria-label="' + esc(vt("copy")) + '">📋</button></div>';
  }).join("");
  return '<div class="vcol"><button class="vcol-btn" data-act="colloc" aria-expanded="false"><span class="vcol-sign">＋</span> ' + esc(vt("colloc")) + " (" + list.length + ')</button><div class="vcol-list" hidden>' + rows + "</div></div>";
}
function renderVocab() {
  const box = $("#info-vocab");
  if (!vocabList.length && !state.panel) { box.hidden = true; box.innerHTML = ""; return; }
  box.hidden = false;
  const trIdx = { en: 1, "zh-TW": 2, id: 3, ja: 4, fr: 5 }[lang];
  const dk = curDeck();
  const pills = '<div class="vdeck" role="tablist">' + [["en", "EN", "B2"], ["id", "ID", t("begLevel")], ["ja", "JA", "N5"]].map(([d, a, lv]) => '<button class="vdk' + (d === dk ? " on" : "") + '" role="tab" aria-selected="' + (d === dk) + '" data-deck="' + d + '" title="' + esc(t("deck" + a)) + '"><b>' + a + "</b><span>" + esc(lv) + "</span></button>").join("") + "</div>";
  box.innerHTML = '<div class="vocab-head"><h4>' + esc(t("vocabTitle")) + '</h4><button class="btn sm ghost" id="vocab-all" data-act="all">' + esc(t(vocabRevealAll ? "hideAll" : "showAll")) + '</button></div>' + pills +
    '<p class="vhint">' + esc(vt("vhint")) + "</p>" +
    vocabList.map(({ v }) => {
      if (v.deck) return begCard(v);
      const sl = slug(v.word), rv = vocabRevealAll;
      return '<div class="vcard" id="vc-' + sl + '"><div class="vrow"><button class="vplay" data-play="' + sl + '-word" data-text="' + esc(v.word) + '" title="' + esc(t("playWord")) + '" aria-label="' + esc(t("playWord")) + '">🔊</button>' +
        '<span class="vmain"><b class="vword">' + esc(v.word) + '</b><span class="vipa">' + esc(v.ipa) + " · " + esc(v.pos) + '</span></span>' +
        '<span class="vacts"><button class="vvis" data-vis="1" title="' + esc(vt("visual")) + '" aria-label="' + esc(vt("visual")) + '">🎬</button><button class="vmean-btn" data-act="mean">' + esc(t(rv ? "hideMeaning" : "showMeaning")) + '</button><button class="bmbtn vbm" data-bm="voc:' + sl + '">🏷</button></span></div>' +
        '<div class="vmean"' + (rv ? "" : " hidden") + ">" + esc(v.meaning[lang]) + "</div>" +
        v.ex.map((e, i) => {
          const en = esc(e[0]).replace(new RegExp("\\b(" + v.match + ")\\b", "gi"), "<b>$1</b>");
          const tr = lang === "en" ? "(" + esc(e[1]) + ")" : esc(e[trIdx]);
          return '<div class="vex"><button class="vplay sm" data-play="' + sl + "-ex" + (i + 1) + '" data-text="' + esc(e[0]) + '" title="' + esc(t("playSentence")) + '" aria-label="' + esc(t("playSentence")) + '">🔊</button>' +
            '<div class="vex-body"><button class="vmask" data-act="reveal"' + (rv ? " hidden" : "") + ">" + esc(t("tapReveal")) + "</button>" +
            '<div class="vtext"' + (rv ? "" : " hidden") + ' data-act="hide"><button class="vcopy" data-copy="' + esc(e[0]) + '" title="' + esc(vt("copy")) + '" aria-label="' + esc(vt("copy")) + '">📋</button><div class="ven">' + en + '</div><div class="vtr">' + tr + "</div></div></div></div>";
        }).join("") + "</div>";
    }).join("");
}

const player = { id: null, src: null, get speed() { return speechRate(); }, tts: false, text: "", ttsLang: "en" };
const fmt = (x) => (isFinite(x) ? Math.floor(x / 60) + ":" + String(Math.floor(x % 60)).padStart(2, "0") : "0:00");
function stopAudio() { audio.pause(); vocabAudio.pause(); markVocabPlaying(null); if (window.speechSynthesis) speechSynthesis.cancel(); player.tts = false; updatePlayer(); }
function loadAudio(id, text) {
  const src = import.meta.env.BASE_URL + "audio/" + lang + "/" + id + ".mp3" + (lang === "id" ? "?v=pt1" : "");
  player.text = text; player.ttsLang = { en: "en-US", "zh-TW": "zh-TW", id: "id-ID", ja: "ja-JP", fr: "fr-FR" }[lang];
  if (player.src === src) return;
  stopAudio(); player.id = id; player.src = src; player.failed = false;
  audio.src = src; applyRate(audio); audio.load(); updatePlayer();
}
function speakFallback() {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(player.text); u.lang = player.ttsLang; u.rate = player.speed;
  u.onend = () => { player.tts = false; updatePlayer(); };
  player.tts = true; speechSynthesis.speak(u); updatePlayer();
}
function togglePlay() {
  if (player.failed) { if (player.tts) { speechSynthesis.cancel(); player.tts = false; updatePlayer(); } else speakFallback(); return; }
  if (audio.paused) { applyRate(audio); audio.play().catch(() => { player.failed = true; speakFallback(); }); } else audio.pause();
}
function updatePlayer() {
  const playing = player.failed ? player.tts : !audio.paused;
  const b = $("#ap-play"); if (!b) return;
  b.textContent = playing ? "❚❚" : "▶"; b.title = t(playing ? "pause" : "play"); b.setAttribute("aria-label", b.title);
  $("#ap-replay").title = t("replay"); $("#ap-replay").setAttribute("aria-label", t("replay"));
    const d = audio.duration, c = audio.currentTime;
  $("#ap-fill").style.width = (isFinite(d) && d ? (c / d) * 100 : 0) + "%";
  $("#ap-time").textContent = player.failed ? t("ttsFallback") : fmt(c) + " / " + fmt(d);
  $("#ap-label").textContent = t("listen");
}
audio.addEventListener("timeupdate", updatePlayer); audio.addEventListener("play", updatePlayer); audio.addEventListener("pause", updatePlayer);
audio.addEventListener("loadedmetadata", updatePlayer); audio.addEventListener("ended", updatePlayer);
audio.addEventListener("error", () => { if (!audio.src) return; player.failed = true; updatePlayer(); });
$("#ap-play").onclick = togglePlay;
$("#ap-replay").onclick = () => { if (player.failed) { speakFallback(); return; } audio.currentTime = 0; applyRate(audio); audio.play().catch(() => {}); };
mountSpeed($("#ap-speed-slot")); initSpeed(); onRateChange(() => { applyRate(audio); applyRate(vocabAudio); if (player.tts) speakFallback(); updatePlayer(); });
$("#ap-bar").onclick = (e) => { const r = e.currentTarget.getBoundingClientRect(); if (isFinite(audio.duration)) audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration; };
$("#info-parts").addEventListener("click", (e) => { const b = e.target.closest("[data-org]"); if (!b) return; const o = b.dataset.org; if (!state.organ[o]) { state.organ[o] = true; state.sys[ORGANS[o].system] = true; applyVisibility(); } select(o); frameObjects([A.organs[o]]); });
function panelSystemId(s) { return s === "reproductive" ? "reproductive_" + sex : s; }
function renderInfo() {
  const p = $("#info"), pn = state.panel;
  if (pn && pn.type === "org" && ORGANS[pn.key].sex && ORGANS[pn.key].sex !== sex) state.panel = null;
  if (!state.panel) { p.hidden = true; document.body.classList.remove("info-open"); stopAudio(); player.src = null; return; }
  p.hidden = false; document.body.classList.add("info-open");
  if (pn.type === "sys") {
    const id = panelSystemId(pn.key), i = systemInfo(id);
    p.dataset.kind = "sys";
    $("#info-name").textContent = i.name[lang];
    $("#info-sys").innerHTML = '<span class="dot" style="background:' + i.color + '"></span>' + esc(i.role[lang]);
    $("#info-h-overview").textContent = t("overview");
    vocabList = vocabFor("sys", id);
    $("#info-fn").innerHTML = hl(i.overview[lang]);
    $("#info-sysfn").innerHTML = hl(i.fn[lang]);
    $("#info-facts").innerHTML = i.facts.map((f) => "<li>" + hl(f[lang]) + "</li>").join("");
    const parts = SYSTEM_ORGANS[pn.key].filter((o) => !ORGANS[o].sex || ORGANS[o].sex === sex);
    $("#info-h-parts").textContent = t("partsList"); $("#info-h-parts").hidden = false;
    $("#info-parts").innerHTML = parts.map((o) => '<button class="chip" data-org="' + o + '">' + esc(ORGANS[o].name[lang]) + "</button>").join("");
    narrRender("sys", id, i.color);
    loadAudio("sys-" + id, systemText(id, lang));
  } else {
    const o = ORGANS[pn.key], sid = o.system === "reproductive" ? "reproductive_" + sex : o.system, si = systemInfo(sid);
    p.dataset.kind = "org";
    $("#info-name").textContent = o.name[lang];
    $("#info-sys").innerHTML = '<button class="badge" data-sysopen="' + o.system + '"><span class="dot" style="background:' + si.color + '"></span>' + esc(t("system")) + ": " + esc(si.name[lang]) + "</button>";
    $("#info-h-overview").textContent = t("fn");
    vocabList = vocabFor("org", pn.key);
    $("#info-fn").innerHTML = hl(o.fn[lang]);
    $("#info-sysfn").innerHTML = hl(si.role[lang] + " — " + si.fn[lang]);
    $("#info-facts").innerHTML = [ORGAN_FACT[pn.key], si.facts[0], si.facts[1]].map((f) => "<li>" + hl(f[lang]) + "</li>").join("");
    $("#info-h-parts").hidden = true; $("#info-parts").innerHTML = "";
    narrRender("org", pn.key);
    loadAudio("org-" + pn.key, organText(pn.key, lang));
  }
  $("#info-h-facts").textContent = t("facts");
  const simModes = new Set();
  if (pn.type === "sys") { if (pn.key === "digestive") ["food", "stool"].forEach((x) => simModes.add(x)); if (pn.key === "urinary") simModes.add("urine"); if (pn.key === "reproductive") ["urine", "stool"].forEach((x) => simModes.add(x)); }
  else { const so = ORGANS[pn.key].system; if (so === "digestive") simModes.add("food"); if (["rectum", "largeIntestine"].includes(pn.key)) simModes.add("stool"); if (so === "urinary") simModes.add("urine"); if (["prostate", "uterus", "cervixVagina"].includes(pn.key)) ["urine", "stool"].forEach((x) => simModes.add(x)); }
  $("#info-simbox").innerHTML = [...simModes].map((x) => '<button class="btn sim-cta ' + x + '" data-sim="' + x + '">' + SIM_BTN[x][0] + " " + esc(t(SIM_BTN[x][1])) + "</button>").join("");
  renderVocab();
  bmPaint();
  updatePlayer();
}
// ---------- v11: vocab visual (3D focus + animated SVG card) and sentence copy ----------
const vt = (k) => VV_UI[k][lang] || VV_UI[k].en;
const vvAnim = new NarrAnim();
let vvKey = null, vvP = null;
function vocabEntry(key) {
  const b = begByKey(key); if (b) return b;
  const v = VOCAB.find((x) => slug(x.word) === key); if (!v) return null;
  return { key, en: v.word, word: v.word, html: esc(v.word), sub: v.ipa + " · " + v.pos, enEntry: v, deck: "en", sys: [((v.topics || []).find((x) => x.startsWith("sys:")) || "sys:body").slice(4)] };
}
function vvShow(key, fromPlay) {
  const v = vocabEntry(key); if (!v || !A) return;
  const P = visualFor(v.en, v.sys[0]);
  if (!audio.paused) audio.pause();
  narrStop(); if (sim.active) stopSim();
  let organ = P.organ;
  if (organ && ORGANS[organ] && ORGANS[organ].sex && ORGANS[organ].sex !== sex) organ = ORGANS[organ].sex === "female" ? "testes" : "uterus";
  if (organ && (!ORGANS[organ] || !A.organs[organ])) organ = null;
  const sk = String(organ ? ORGANS[organ].system : P.sys).replace(/^reproductive_.*/, "reproductive");
  if (vvAnim.active) { vvAnim.stop(); applyVisibility(); }
  if (A.systems[sk]) A.systems[sk].visible = true;
  for (const o of Object.keys(ORGANS)) if (ORGANS[o].system === sk && A.organs[o]) A.organs[o].visible = true;
  if (sk === "heart" && A.systems.circulatory) { A.systems.circulatory.visible = true; for (const o of ["aorta", "venaCava"]) if (A.organs[o]) A.organs[o].visible = true; }
  if (organ && A.organs[organ]) A.organs[organ].visible = true;
  const organSys = Object.fromEntries(Object.keys(ORGANS).map((o) => [o, ORGANS[o].system]));
  vvAnim.start(A, sk, organ, organSys, (SYSTEMS[sk] && SYSTEMS[sk].color) || "#7fd1ff");
  if (P.view) setView(P.view, 1000); else if (organ) frameObjects([A.organs[organ]]); else setView("full", 1000);
  vvKey = key; vvP = P; vvRender(v, P);
  document.querySelectorAll("#info-vocab .vcard.vv-on").forEach((c) => c.classList.remove("vv-on"));
  const card = document.getElementById("vc-" + key); if (card) card.classList.add("vv-on");
  if (!fromPlay) playVocab(key + "-word", v.word);
}
function vvRender(v, P) {
  if (!v || !P) return;
  let c = document.getElementById("vv-card");
  if (!c) {
    c = document.createElement("div"); c.id = "vv-card"; c.setAttribute("role", "dialog"); document.body.appendChild(c);
    c.addEventListener("click", (e) => { const b = e.target.closest("[data-vv]"); if (!b) return; if (b.dataset.vv === "close") vvStop(); else if (vvKey) { const x = vocabEntry(vvKey); playVocab(vvKey + "-word", x.word); } });
  }
  const mean = v.enEntry ? v.enEntry.meaning[lang] || v.enEntry.meaning.en : lang === "zh-TW" ? v.zh : v.en + " · " + v.zh;
  c.innerHTML = '<div class="vv-art">' + svgFor(P.tpl, P.variant) + '</div><div class="vv-txt"><div class="vv-ttl">🎬 ' + esc(vt("title")) + '</div><div class="vv-word" lang="' + (v.deck || "en") + '">' + v.html + '</div><div class="vv-mean">' + esc(mean) + '</div><div class="vv-cue">' + esc((VV_CUE[P.tpl] && (VV_CUE[P.tpl][lang] || VV_CUE[P.tpl].en)) || "") + "</div></div>" +
    '<div class="vv-btns"><button class="vv-x" data-vv="close" title="' + esc(vt("close")) + '" aria-label="' + esc(vt("close")) + '">×</button><button class="vv-play" data-vv="play" title="' + esc(vt("replay")) + '" aria-label="' + esc(vt("replay")) + '">🔊</button></div>';
  c.dataset.key = v.key || ""; c.dataset.tpl = P.tpl; c.hidden = false;
}
function vvStop() {
  const c = document.getElementById("vv-card"); if (c) c.hidden = true;
  document.querySelectorAll(".vcard.vv-on").forEach((x) => x.classList.remove("vv-on"));
  vvKey = null; vvP = null;
  if (vvAnim.active) { vvAnim.stop(); applyVisibility(); if (state.selected) setHighlight(state.selected, true); }
}
function copyText(txt, btn) {
  const done = () => { btn.textContent = "✓"; btn.classList.add("ok"); btn.title = vt("copied"); clearTimeout(btn._t); btn._t = setTimeout(() => { btn.textContent = "📋"; btn.classList.remove("ok"); btn.title = vt("copy"); }, 1500); };
  const fb = () => { const ta = document.createElement("textarea"); ta.value = txt; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;left:0;opacity:0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (err) {} ta.remove(); done(); };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, fb); else fb();
}
// copying a selection that contains furigana keeps only the base text
document.addEventListener("copy", (e) => {
  const sel = window.getSelection(); if (!sel || !sel.rangeCount) return;
  const r = sel.getRangeAt(0), n = r.commonAncestorContainer, el = n.nodeType === 1 ? n : n.parentElement;
  if (!el || !el.closest("#info-vocab, #vv-card")) return;
  const frag = r.cloneContents(); if (!frag.querySelector("rt, .vcopy")) return;
  frag.querySelectorAll("rt, rp, .vcopy").forEach((x) => x.remove());
  e.clipboardData.setData("text/plain", frag.textContent.trim()); e.preventDefault();
});
$("#info-vocab").addEventListener("click", (e) => {
  const cp = e.target.closest("[data-copy]"); if (cp) { copyText(cp.dataset.copy, cp); return; }
  const vb = e.target.closest("[data-vis]"); if (vb) { vvShow(vb.closest(".vcard").id.slice(3)); return; }
  const pb = e.target.closest("[data-play]"); if (pb) { playVocab(pb.dataset.play, pb.dataset.text); const pc = pb.closest(".vcard"); if (pc && /-word$/.test(pb.dataset.play)) vvShow(pc.id.slice(3), true); return; }
  const hd = e.target.closest(".vmain"); if (hd) { vvShow(hd.closest(".vcard").id.slice(3)); return; }
  const dkb = e.target.closest("[data-deck]"); if (dkb) { if (dkb.dataset.deck !== curDeck()) { vocabAudio.pause(); setDeck(dkb.dataset.deck); renderInfo(); } return; }
  const a = e.target.closest("[data-act]"); if (!a) return;
  const card = a.closest(".vcard");
  if (a.dataset.act === "all") { vocabRevealAll = !vocabRevealAll; const keep = vocabAudio.dataset.id; renderVocab(); bmPaint(); if (!vocabAudio.paused) markVocabPlaying(keep); }
  else if (a.dataset.act === "colloc") { const l = a.nextElementSibling; l.hidden = !l.hidden; a.setAttribute("aria-expanded", String(!l.hidden)); a.querySelector(".vcol-sign").textContent = l.hidden ? "＋" : "－"; a.classList.toggle("on", !l.hidden); }
  else if (a.dataset.act === "mean") { const m = card.querySelector(".vmean"); m.hidden = !m.hidden; a.textContent = t(m.hidden ? "showMeaning" : "hideMeaning"); }
  else if (a.dataset.act === "reveal") { a.hidden = true; const x = a.nextElementSibling; x.hidden = false; if (x.dataset.step) begStep(x, 1); }
  else if (a.dataset.act === "step") { if (String(window.getSelection ? getSelection() : "").trim()) return; const st = +a.dataset.step; if (st === 1) begStep(a, 2); else { a.hidden = true; a.previousElementSibling.hidden = false; begStep(a, 1); } }
  else if (a.dataset.act === "hide") { if (String(window.getSelection ? getSelection() : "").trim()) return; a.hidden = true; a.previousElementSibling.hidden = false; }
});
$("#info").addEventListener("click", (e) => { const w = e.target.closest(".vw"); if (!w) return; const c = document.getElementById("vc-" + w.dataset.v); if (c) { c.scrollIntoView({ behavior: "smooth", block: "center" }); c.classList.remove("flash"); void c.offsetWidth; c.classList.add("flash"); } });
$("#info-sys").addEventListener("click", (e) => { const b = e.target.closest("[data-sysopen]"); if (b) openSystem(b.dataset.sysopen); });

// ---------- v5/v6 body simulations ----------
const GI_ORG = ["esophagus", "stomach", "liver", "gallbladder", "pancreas", "smallIntestine", "largeIntestine", "rectum"];
const PELVIC = ["bladder", "prostate", "seminalVesicles", "uterus", "cervixVagina"];
const SIM_NEED = { food: GI_ORG, liquid: GI_ORG, urine: ["kidneys", "ureters", ...PELVIC], stool: ["largeIntestine", "rectum", ...PELVIC] };
const SIM_ISO = { urine: [...SIM_NEED.urine, "pelvis"], stool: [...SIM_NEED.stool, "pelvis"] };
const SIM_ISO_LABEL = { food: "simIsoGI", liquid: "simIsoGI", urine: "simIsoUrine", stool: "simIsoStool" };
let simLastStage = -1;
const simIsIso = () => (sim.isGI ? state.isolated?.k === "digestive" : state.isolated?.k === "sim-" + sim.mode);
function simView() { const v = sim.framing(); if (v) flyTo(v.pos, v.target); }
function simEnsure() { for (const k of SIM_NEED[sim.mode]) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; } applyVisibility(); }
function isolateSet(keys, tag) {
  for (const o of Object.keys(ORGANS)) state.organ[o] = keys.includes(o);
  for (const s of Object.keys(SYSTEMS)) state.sys[s] = SYSTEM_ORGANS[s].some((o) => keys.includes(o));
  state.isolated = { type: "set", k: tag }; applyVisibility();
}
function simIsolate() { if (sim.isGI) isolate("sys", "digestive"); else isolateSet(SIM_ISO[sim.mode], "sim-" + sim.mode); }
function renderSimStage() {
  const { s } = sim.info(), st = simStage(sim.mode, s, sex, lang);
  $("#sim-stage").textContent = (s + 1) + ". " + st.name;
  $("#sim-time").textContent = (sim.isGI ? "⏱ " + t("simTransit") : "📏 " + t("simFacts")) + ": " + st.info;
  $("#sim-exp").innerHTML = (st.sexed ? '<span class="sexb ' + sex + '">' + (sex === "male" ? "♂ " : "♀ ") + esc(t(sex)) + "</span> " : "") + esc(st.exp);
  document.querySelectorAll(".sim-dot").forEach((d, i) => { d.classList.toggle("active", i === s); d.classList.toggle("done", i < s); });
  bmBtnPaint($("#sim-bm"), simBmKey());
}
function renderSim() {
  document.querySelectorAll(".hem-lbl").forEach((e) => (e.textContent = HEM_UI.open[lang] || HEM_UI.open.en));
  if (hem) hem.render();
  document.querySelectorAll(".dm-lbl").forEach((e) => (e.textContent = (DM_UI.open[lang] || DM_UI.open.en).replace(/\[[^\]]+\]/g, "")));
  if (dm) dm.onLang();
  document.querySelectorAll(".col-lbl").forEach((e) => (e.textContent = (COLON_UI.open[lang] || COLON_UI.open.en).replace(/\[[^\]]+\]/g, "")));
  if (col) col.onLang();
  document.querySelectorAll(".xr-lbl").forEach((e) => (e.textContent = (XRAY_UI.open[lang] || XRAY_UI.open.en).replace(/\[[^\]]+\]/g, "")));
  if (xr) xr.onLang();
  document.querySelectorAll(".us-lbl").forEach((e) => (e.textContent = (US_UI.open[lang] || US_UI.open.en).replace(/\[[^\]]+\]/g, "")));
  document.querySelectorAll(".ch-lbl").forEach((e) => (e.textContent = (CHOL_UI.open[lang] || CHOL_UI.open.en).replace(/\[[^\]]+\]/g, "")));
  if (ch) ch.onLang();
  document.querySelectorAll(".ua-lbl").forEach((e) => (e.textContent = (UA_UI.open[lang] || UA_UI.open.en).replace(/\[[^\]]+\]/g, "")));
  if (ua) ua.onLang();
  document.querySelectorAll(".anem-lbl").forEach((e) => (e.textContent = (ANEM_UI.open[lang] || ANEM_UI.open.en).replace(/\[[^\]]+\]/g, "")));
  if (anem) anem.onLang();
  document.querySelectorAll(".lymp-lbl").forEach((e) => (e.textContent = (LYMP_UI.open[lang] || LYMP_UI.open.en).replace(/\[[^\]]+\]/g, "")));
  if (lymp) lymp.onLang();
  document.querySelectorAll(".bp-lbl").forEach((e) => (e.textContent = (BP_UI.open[lang] || BP_UI.open.en).replace(/\[[^\]]+\]/g, "")));
  if (bp) bp.onLang();
  document.querySelectorAll(".liver-lbl").forEach((e) => (e.textContent = (LIVER_UI.open[lang] || LIVER_UI.open.en).replace(/\[[^\]]+\]/g, "")));
  if (liver) liver.onLang();
  document.querySelectorAll(".kidney-lbl").forEach((e) => (e.textContent = (KIDNEY_UI.open[lang] || KIDNEY_UI.open.en).replace(/\[[^\]]+\]/g, "")));
  if (kidney) kidney.onLang();
  document.querySelectorAll(".thyroid-lbl").forEach((e) => (e.textContent = (THYROID_UI.open[lang] || THYROID_UI.open.en).replace(/\[[^\]]+\]/g, "")));
  if (thyroid) thyroid.onLang();
  document.querySelectorAll(".stroke-lbl").forEach((e) => (e.textContent = (STROKE_UI.open[lang] || STROKE_UI.open.en).replace(/\[[^\]]+\]/g, "")));
  if (stroke) stroke.onLang();
  document.querySelectorAll(".foot-lbl").forEach((e) => (e.textContent = (FOOT_UI.open[lang] || FOOT_UI.open.en).replace(/\[[^\]]+\]/g, "")));
  if (foot) foot.onLang();
  document.querySelectorAll(".tinnitus-lbl").forEach((e) => (e.textContent = (TINNITUS_UI.open[lang] || TINNITUS_UI.open.en).replace(/\[[^\]]+\]/g, "")));
  if (tinnitus) tinnitus.onLang();
  document.querySelectorAll(".eye-lbl").forEach((e) => (e.textContent = (EYE_UI.open[lang] || EYE_UI.open.en).replace(/\[[^\]]+\]/g, "")));
  if (eye) eye.onLang();
  document.querySelectorAll(".birth-lbl").forEach((e) => (e.textContent = (BIRTH_UI.open[lang] || BIRTH_UI.open.en).replace(/\[[^\]]+\]/g, "")));
  if (birth) birth.onLang();
  document.querySelectorAll(".yellow-lbl").forEach((e) => (e.textContent = (YELLOW_UI.open[lang] || YELLOW_UI.open.en).replace(/\[[^\]]+\]/g, "")));
  if (yellow) yellow.onLang();
  if (us) us.onLang();
  if (!sim.active) return;
  const n = sim.stageCount, dots = $("#sim-dots");
  if (dots.dataset.mode !== sim.mode) {
    dots.dataset.mode = sim.mode; dots.style.gridTemplateColumns = "repeat(" + n + ",1fr)";
    dots.innerHTML = [...Array(n)].map((_, i) => '<button class="sim-dot" data-stage="' + i + '"><i></i><span></span></button>').join("");
  }
  dots.querySelectorAll(".sim-dot span").forEach((e, i) => (e.textContent = simStage(sim.mode, i, sex, lang).name));
  document.querySelectorAll("#sim .pill").forEach((b) => b.classList.toggle("active", b.dataset.mode === sim.mode));
  const pb = $("#sim-play"); pb.textContent = sim.playing ? "❚❚" : "▶"; pb.title = t(sim.playing ? "simPause" : "simPlay"); pb.setAttribute("aria-label", pb.title);
  $("#sim-speed").textContent = sim.speed + "×";
  $("#sim-iso").textContent = simIsIso() ? t("simShowBody") : t(SIM_ISO_LABEL[sim.mode]);
  $("#sim").dataset.mode = sim.mode;
  renderSimStage();
}
function updateSimHud() {
  const { s, frac } = sim.info();
  $("#sim-fill").style.width = (frac * 100).toFixed(2) + "%";
  if (s !== simLastStage) { simLastStage = s; renderSimStage(); }
}
function startSim(mode = "food") {
  if (hem && hem.info().active) hem.close();
  if (dm && dm.info().active) dm.close();
  if (col && col.info().active) col.close();
  if (xr && xr.info().active) xr.close();
  if (us && us.info().active) us.close();
  if (ch && ch.info().active) ch.close();
  if (ua && ua.info().active) ua.close();
  if (anem && anem.info().active) anem.close();
  if (lymp && lymp.info().active) lymp.close();
  if (bp && bp.info().active) bp.close();
  if (liver && liver.info().active) liver.close();
  if (kidney && kidney.info().active) kidney.close(); if (thyroid && thyroid.info().active) thyroid.close(); if (stroke && stroke.info().active) stroke.close(); if (foot && foot.info().active) foot.close(); if (tinnitus && tinnitus.info().active) tinnitus.close(); if (eye && eye.info().active) eye.close(); if (birth && birth.info().active) birth.close(); if (yellow && yellow.info().active) yellow.close();
  vvStop();
  if (!audio.paused) audio.pause(); narrStop();
  if (typeof mode !== "string") mode = "food";
  const wasIso = sim.active && simIsIso();
  if (!sim.active) sim.start(A, mode); else sim.setMode(mode);
  $("#sim").hidden = false; document.body.classList.add("sim-on");
  if (window.innerWidth < 860) document.body.classList.remove("drawer-open");
  simEnsure(); if (wasIso) simIsolate();
  simView(); simLastStage = -1; renderSim();
}
function stopSim() { sim.stop(); $("#sim").hidden = true; document.body.classList.remove("sim-on"); }
$("#sim").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.mode) startSim(b.dataset.mode);
  else if (b.dataset.stage) { sim.setStage(+b.dataset.stage); simLastStage = -1; updateSimHud(); }
  else if (b.id === "sim-play") { sim.playing = !sim.playing; renderSim(); }
  else if (b.id === "sim-restart") { sim.restart(); sim.playing = true; simLastStage = -1; renderSim(); }
  else if (b.id === "sim-speed") { const sp = [0.5, 1, 2]; sim.speed = sp[(sp.indexOf(sim.speed) + 1) % 3]; renderSim(); }
  else if (b.id === "sim-iso") { if (simIsIso()) showAll(true); else simIsolate(); simView(); renderSim(); }
  else if (b.id === "sim-close") stopSim();
});
$("#sim-track").addEventListener("click", (e) => {
  const n = sim.stageCount, r = e.currentTarget.getBoundingClientRect(), f = Math.max(0, Math.min(n - 0.001, ((e.clientX - r.left) / r.width) * n)), s = Math.floor(f);
  sim.T = sim.starts()[s] + (f - s) * sim.dur[s]; sim.resetSparks(); simLastStage = -1; updateSimHud();
});
document.addEventListener("click", (e) => { const b = e.target.closest("[data-sim]"); if (b) startSim(b.dataset.sim); });

// ---------- v7 time bookmarks (時間註記, same workflow as 撿角日語) ----------
const toastEl = document.createElement("div"); toastEl.id = "toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl);
let toastTimer = 0;
function toast(msg) { toastEl.textContent = msg; toastEl.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200); }
let bmAskKey = null, bmClearArm = false;
const bmP = () => (lang === "zh-TW" || lang === "ja" ? ["（", "）"] : [" (", ")"]);
const SIM_NAME = { food: "simFood", liquid: "simLiquid", urine: "simUrine", stool: "simStool" };
function bmTopic(type, k, sx) {
  if (type === "sys") return systemInfo(k === "reproductive" ? "reproductive_" + sx : k).name[lang];
  const o = ORGANS[k]; if (!o) return k;
  return systemInfo(o.system === "reproductive" ? "reproductive_" + (o.sex || sx) : o.system).name[lang] + "・" + o.name[lang];
}
function bmLabel(key) {
  const it = BM.items[key]; if (!it) return key;
  if (it.kind === "sys" || it.kind === "org") return bmTopic(it.kind, it.k, it.sex);
  if (it.kind === "voc") return bmTopic(it.ctx, it.ck, it.sex) + "・" + it.word + (it.deck && it.deck !== "en" ? " [" + it.deck.toUpperCase() + "]" : "");
  if (it.kind === "sim") return t(SIM_NAME[it.mode]) + "・" + simStage(it.mode, it.s, it.sex || sex, lang).name;
  return key;
}
function bmSexed(it) {
  const rep = (type, k) => (type === "sys" ? k === "reproductive" : !!ORGANS[k] && (ORGANS[k].system === "reproductive" || !!ORGANS[k].sex));
  if (it.kind === "sim") return it.mode === "urine" || it.mode === "stool";
  if (it.kind === "voc") return rep(it.ctx, it.ck);
  return rep(it.kind, it.k);
}
const bmBadge = (it) => (bmSexed(it) ? '<span class="sexb ' + it.sex + '">' + (it.sex === "male" ? "♂ " : "♀ ") + esc(t(it.sex)) + "</span>" : "");
function panelBmKey() { const pn = state.panel; if (!pn) return null; return pn.type === "sys" ? "sys:" + pn.key + (pn.key === "reproductive" ? "@" + sex : "") : "org:" + pn.key; }
function simBmKey() { if (!sim.active) return null; const { s } = sim.info(); return "sim:" + sim.mode + ":" + s + (sim.isGI ? "" : "@" + sex); }
function bmData(key) {
  const kind = key.slice(0, 3), rest = key.slice(4).split("@")[0];
  if (kind === "sys") return { kind, k: rest, sex };
  if (kind === "org") return { kind, k: rest, sex };
  if (kind === "voc") { const pn = state.panel || { type: "sys", key: "body" }, b = begByKey(rest); if (b) return { kind, word: b.word, deck: b.deck, vk: b.key, ctx: pn.type, ck: pn.key, sex }; const v = VOCAB.find((x) => slug(x.word) === rest); return { kind, word: v ? v.word : rest, deck: "en", ctx: pn.type, ck: pn.key, sex }; }
  const [mode, s] = rest.split(":"); return { kind: "sim", mode, s: +s, sex };
}
function bmStamp(key) { const old = bmSet(key, bmData(key)); toast(t(old ? "bmUpdated" : "bmAdded") + "・" + bmTime(BM.items[key].t)); bmPaint(); }
function bmBtnPaint(b, key) {
  const it = key && BM.items[key];
  b.classList.toggle("on", !!it); b.setAttribute("aria-pressed", it ? "true" : "false");
  b.innerHTML = "🏷" + (it ? '<span class="bmt">' + bmTime(it.t) + "</span>" : "");
  b.title = it ? t("bmEdit") + " · " + bmTime(it.t) : t("bmAdd"); b.setAttribute("aria-label", b.title);
}
function bmPaint() {
  const pb = $("#info-bm"); if (pb && state.panel) bmBtnPaint(pb, panelBmKey());
  document.querySelectorAll("#info-vocab [data-bm]").forEach((b) => { bmBtnPaint(b, b.dataset.bm); b.closest(".vcard")?.classList.toggle("bm-on", !!BM.items[b.dataset.bm]); });
  if (sim.active) bmBtnPaint($("#sim-bm"), simBmKey());
  const keys = bmNewest(), n = keys.length;
  $("#bm-count").textContent = n ? String(n) : "";
  const ban = $("#bm-banner");
  if (!n) { ban.hidden = true; ban.innerHTML = ""; }
  else {
    const k = keys[0], it = BM.items[k], tm = bmTime(it.t);
    ban.hidden = false;
    ban.innerHTML = '<div class="bmb-lab">🏷 ' + esc(t("bmLatestHere")) + bmP()[0] + esc(tm) + " · " + esc(t("bmTotal").replace("{n}", n)) + bmP()[1] + "</div>" +
      '<button class="bmb-link" data-bma="go" data-k="' + esc(k) + '"><b>' + esc(bmLabel(k)) + "</b>" + (bmSexed(it) ? " " + bmBadge(it) : "") + '<span class="bmb-t">・' + esc(tm) + " ›</span></button>" +
      '<div class="bmb-acts"><button class="btn sm" data-bma="go" data-k="' + esc(k) + '">' + esc(t("bmContinue")) + '</button><button class="btn sm ghost" data-bma="all">' + esc(t("bmViewAll")) + "</button></div>";
  }
  if (!$("#bm-modal").hidden) renderBmModal();
}
function renderBmModal() {
  const keys = bmNewest();
  $("#bm-mtitle").textContent = "🏷 " + t("bmAll") + (keys.length ? bmP()[0] + keys.length + bmP()[1] : "");
  $("#bm-list").innerHTML = keys.length ? keys.map((k, i) => { const it = BM.items[k];
    return '<div class="bm-row' + (i ? "" : " latest") + '"><button class="bm-go" data-bma="go" data-k="' + esc(k) + '"><span class="tm">🏷 ' + esc(bmTime(it.t)) + "</span>" + esc(bmLabel(k)) + (bmSexed(it) ? " " + bmBadge(it) : "") + ' <span class="bm-arrow">›</span></button><button class="bm-x" data-bma="x" data-k="' + esc(k) + '" title="' + esc(t("bmRemove")) + '" aria-label="' + esc(t("bmRemove")) + '">×</button></div>'; }).join("")
    : '<div class="bm-empty"><div>🏷 ' + esc(t("bmEmpty")) + '</div><div class="bm-hint">' + esc(t("bmEmptyHint")) + "</div></div>";
  $("#bm-foot").innerHTML = !keys.length ? '<button class="btn sm ghost" data-bma="close">' + esc(t("bmClose")) + "</button>"
    : bmClearArm ? '<span class="bm-confirm">' + esc(t("bmConfirmClear")) + '</span><button class="btn sm danger" data-bma="clearyes">' + esc(t("bmYes")) + '</button><button class="btn sm ghost" data-bma="clearno">' + esc(t("bmCancel")) + "</button>"
    : '<button class="btn sm ghost" data-bma="clear">' + esc(t("bmClearAll")) + '</button><button class="btn sm" data-bma="close">' + esc(t("bmClose")) + "</button>";
}
function openBmModal() { closeBmAsk(); bmClearArm = false; $("#bm-modal").hidden = false; renderBmModal(); renderSync(); }
function closeBmModal() { $("#bm-modal").hidden = true; bmClearArm = false; }
function closeBmAsk() { document.getElementById("bm-ask")?.remove(); bmAskKey = null; }
function openBmAsk(btn, key) {
  closeBmAsk(); const it = BM.items[key]; if (!it) return;
  const el = document.createElement("div"); el.id = "bm-ask";
  el.innerHTML = '<div>🏷 ' + esc(t("bmMarked")) + "・" + esc(bmTime(it.t)) + '</div><div class="acts"><button class="btn sm" data-bma="upd" data-k="' + esc(key) + '">' + esc(t("bmUpdate")) + '</button><button class="btn sm ghost danger-t" data-bma="del" data-k="' + esc(key) + '">' + esc(t("bmDelete")) + '</button><button class="btn sm ghost" data-bma="cancel">' + esc(t("bmCancel")) + "</button></div>";
  document.body.appendChild(el); bmAskKey = key;
  const r = btn.getBoundingClientRect(), h = el.offsetHeight, w = el.offsetWidth;
  el.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.right - w)) + "px";
  el.style.top = (r.bottom + h + 12 > innerHeight ? r.top - h - 6 : r.bottom + 6) + "px";
}
function bmOpenTopic(type, k) {
  if (type === "sys") { if (!state.sys[k]) { state.sys[k] = true; SYSTEM_ORGANS[k].forEach((o) => (state.organ[o] = true)); applyVisibility(); } openSystem(k); frameObjects([A.systems[k]]); }
  else { const o = ORGANS[k]; if (!o) return; if (!state.organ[k] || !state.sys[o.system]) { state.organ[k] = true; state.sys[o.system] = true; applyVisibility(); } select(k); frameObjects([A.organs[k]]); }
}
function bmGo(key) {
  const it = BM.items[key]; if (!it) return;
  if (bmSexed(it) && it.sex && it.sex !== sex) setSex(it.sex);
  if (window.innerWidth < 860) document.body.classList.remove("drawer-open");
  if (it.kind === "sim") { startSim(it.mode); sim.setStage(it.s); simLastStage = -1; updateSimHud(); bmPaint(); return; }
  const type = it.kind === "voc" ? it.ctx : it.kind, k = it.kind === "voc" ? it.ck : it.k;
  if (it.kind === "voc") { const d = it.deck || (key.startsWith("voc:vid-") ? "id" : key.startsWith("voc:vja-") ? "ja" : "en"); if (d !== curDeck()) setDeck(d); }
  bmOpenTopic(type, k);
  if (it.kind === "voc") requestAnimationFrame(() => { const c = document.getElementById("vc-" + (it.vk || key.slice(4))); if (c) { c.scrollIntoView({ block: "center" }); c.classList.remove("flash"); void c.offsetWidth; c.classList.add("flash"); } });
  else $("#info").scrollTop = 0;
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-bm]");
  if (b) {
    const key = b.dataset.bm === "panel" ? panelBmKey() : b.dataset.bm === "sim" ? simBmKey() : b.dataset.bm; if (!key) return;
    if (BM.items[key]) { if (bmAskKey === key) closeBmAsk(); else openBmAsk(b, key); } else { closeBmAsk(); bmStamp(key); }
    return;
  }
  const a = e.target.closest("[data-bma]");
  if (a) {
    const act = a.dataset.bma, key = a.dataset.k;
    if (act === "upd") { closeBmAsk(); bmStamp(key); }
    else if (act === "del") { closeBmAsk(); bmDel(key); toast(t("bmDeleted")); bmPaint(); }
    else if (act === "cancel") closeBmAsk();
    else if (act === "go") { closeBmModal(); closeBmAsk(); bmGo(key); }
    else if (act === "x") { bmDel(key); toast(t("bmDeleted")); bmPaint(); }
    else if (act === "all") openBmModal();
    else if (act === "close") closeBmModal();
    else if (act === "clear") { bmClearArm = true; renderBmModal(); }
    else if (act === "clearno") { bmClearArm = false; renderBmModal(); }
    else if (act === "clearyes") { bmClearArm = false; bmClear(); toast(t("bmCleared")); bmPaint(); }
    return;
  }
  if (bmAskKey && !e.target.closest("#bm-ask")) closeBmAsk();
  if (e.target.id === "bm-modal") closeBmModal();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeBmAsk(); if (!$("#bm-modal").hidden) closeBmModal(); } });

buildBody();
// ---------- Resize / loop ----------
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}

// ---------- v8: follow-the-text highlight + 3D narration visuals ----------
let narrKey = null, narrCues = null, narrIdx = -1;
let followText = localStorage.getItem("ha3d.followText") !== "false";
const cjkLang = () => lang === "zh-TW" || lang === "ja";
function narrRender(kind, key, color) {
  const slots = narrSlots(kind, key, lang); let i = 0;
  const wrap = (arr, f = hl) => arr.map((s) => '<span class="narr-seg" data-seg="' + i++ + '">' + f(s) + "</span>").join(cjkLang() ? "" : " ");
  $("#info-name").innerHTML = wrap(slots.name, esc);
  if (kind === "sys") $("#info-sys").innerHTML = '<span class="dot" style="background:' + color + '"></span>' + wrap(slots.role, esc);
  $("#info-fn").innerHTML = wrap(slots.fn);
  const lis = $("#info-facts").children;
  for (let k = 0; slots["fact" + k]; k++) if (lis[k]) lis[k].innerHTML = wrap(slots["fact" + k]);
  narrKey = lang + "/" + (kind === "sys" ? "sys-" : "org-") + key;
  narrCues = CUES[narrKey] || null; narrIdx = -1;
}
function narrTimes() {
  if (!narrCues) return [];
  const [dur, ...st] = narrCues, k = isFinite(audio.duration) && audio.duration > 0 ? audio.duration / dur : 1;
  return st.map((x, i) => [x * k, (st[i + 1] ?? dur) * k]);
}
function narrTick() {
  let idx = -1;
  if (followText && narrCues && !player.failed && !audio.paused && state.panel) {
    const c = audio.currentTime, tm = narrTimes();
    for (let i = 0; i < tm.length; i++) if (c >= tm[i][0] - 0.06) idx = i;
  }
  if (idx === narrIdx) return;
  narrIdx = idx;
  document.querySelectorAll("#info .narr-seg.active").forEach((e) => e.classList.remove("active"));
  if (idx < 0) return;
  const el = document.querySelector('#info .narr-seg[data-seg="' + idx + '"]'); if (!el) return;
  el.classList.add("active");
  const box = $("#info"), r = el.getBoundingClientRect(), b = box.getBoundingClientRect();
  if (r.top < b.top + 8 || r.bottom > b.bottom - 8) box.scrollTo({ top: Math.max(0, box.scrollTop + (r.top - b.top) - b.height * 0.3), behavior: "smooth" });
}
$("#info").addEventListener("click", (e) => {
  const sg = e.target.closest(".narr-seg"); if (!sg || e.target.closest("button, a, input")) return;
  if (player.failed) return;
  const tm = narrTimes()[+sg.dataset.seg]; if (!tm) return;
  const go = () => { audio.currentTime = tm[0] + 0.01; narrIdx = -2; };
  if (isFinite(audio.duration)) go(); else audio.addEventListener("loadedmetadata", go, { once: true });
  if (audio.paused) { applyRate(audio); audio.play().catch(() => {}); }
});
$("#ap-follow").checked = followText;
$("#ap-follow").onchange = (e) => { followText = e.target.checked; localStorage.setItem("ha3d.followText", String(followText)); narrIdx = -2; narrTick(); };
function narrStart() {
  vvStop();
  const pn = state.panel; if (!pn || !A) return;
  if (sim.active) stopSim();
  const sk = pn.type === "sys" ? pn.key : ORGANS[pn.key].system, organ = pn.type === "org" ? pn.key : null;
  if (A.systems[sk]) A.systems[sk].visible = true;
  for (const o of Object.keys(ORGANS)) if (ORGANS[o].system === sk && A.organs[o]) A.organs[o].visible = true;
  if (sk === "heart" && A.systems.circulatory) { A.systems.circulatory.visible = true; for (const o of ["aorta", "venaCava"]) if (A.organs[o]) A.organs[o].visible = true; }
  const organSys = Object.fromEntries(Object.keys(ORGANS).map((o) => [o, ORGANS[o].system]));
  narr.start(A, sk, organ, organSys, SYSTEMS[sk].color);
  const pill = $("#narr-pill"); pill.innerHTML = '<span class="np-dot"></span>▶ ' + esc(t("narrAnim")) + " · " + esc(SYSTEMS[sk].name[lang]); pill.hidden = false;
}
function narrStop() {
  $("#narr-pill").hidden = true;
  if (!narr.active) return;
  narr.stop(); applyVisibility();
  if (state.selected) setHighlight(state.selected, true);
}

// ---------- v9: rewind N seconds ----------
const RW_OPTS = [1, 2, 3, 5, 10, 15];
let rewindSec = +(localStorage.getItem("ha3d.rewindSec") || 3); if (!RW_OPTS.includes(rewindSec)) rewindSec = 3;
$("#ap-rws").innerHTML = RW_OPTS.map((n) => '<option value="' + n + '">' + n + "s</option>").join("");
function renderRewind() {
  $("#ap-rws").value = String(rewindSec);
  $("#ap-rw").textContent = "⟲ -" + rewindSec + "s";
  const tip = t("rwBack").replace("{n}", rewindSec); $("#ap-rw").title = tip; $("#ap-rw").setAttribute("aria-label", tip);
  $("#ap-rws").title = t("rwSet"); $("#ap-rws").setAttribute("aria-label", t("rwSet"));
}
$("#ap-rw").onclick = () => {
  if (player.failed) return;
  const go = () => { audio.currentTime = Math.max(0, (audio.currentTime || 0) - rewindSec); updatePlayer(); narrIdx = -2; narrTick(); };
  if (audio.readyState >= 1) go(); else audio.addEventListener("loadedmetadata", go, { once: true });
};
$("#ap-rws").onchange = (e) => { rewindSec = +e.target.value || 3; localStorage.setItem("ha3d.rewindSec", String(rewindSec)); renderRewind(); };
renderRewind();

// ---------- v9: Google sign-in cloud sync of time bookmarks ----------
let syncSt = syncState(), syncWasUser = null;
const zTime = (ts) => (ts ? bmTime(ts) + " (" + t("tzLabel") + ")" : t("syncNever"));
function renderSync() {
  const b = $("#sync-btn"), u = syncSt.user;
  let cls = "out", label = t("syncSignIn");
  if (u) { cls = syncSt.syncing ? "busy" : syncSt.err ? "err" : "ok"; label = syncSt.syncing ? t("syncing") : syncSt.err ? t("syncErr") : t("synced"); }
  else if (syncSt.failed) { cls = "off"; label = t("syncSignIn"); }
  b.className = "icon-btn sync-btn " + cls;
  b.innerHTML = '☁️<span class="sdot"></span><span class="slab">' + esc(label) + "</span>";
  b.title = u ? t("syncedTo").replace("{e}", u.email) : syncSt.failed ? t("syncUnavail") : t("syncGoogle");
  b.setAttribute("aria-label", b.title);
  const pop = $("#sync-pop");
  if (!u) pop.hidden = true;
  else pop.innerHTML = '<div class="sp-h">☁️ ' + esc(t("syncTitle")) + '</div><div class="sp-row"><span>' + esc(t("syncAccount")) + '</span><b id="sync-email">' + esc(u.email) + '</b></div><div class="sp-row"><span>' + esc(t("syncLast")) + '</span><b>' + esc(syncSt.syncing ? t("syncing") : zTime(syncSt.lastSynced)) + "</b></div>" + (syncSt.err ? '<div class="sp-err">⚠ ' + esc(t("syncErr")) + " · " + esc(syncSt.err) + "</div>" : "") + '<div class="sp-acts"><button class="btn sm" data-sync="now">' + esc(t("syncNow")) + '</button><button class="btn sm ghost" data-sync="out">' + esc(t("syncOut")) + "</button></div>";
  const bar = $("#bm-syncbar");
  if (bar) bar.innerHTML = u ? '<span class="sb-ok">☁️ ' + esc(t("syncedTo").replace("{e}", u.email)) + (syncSt.lastSynced ? " · " + esc(bmTime(syncSt.lastSynced)) : "") + '</span><button class="btn sm ghost" data-sync="now">' + esc(syncSt.syncing ? t("syncing") : t("syncNow")) + "</button>"
    : syncSt.failed ? '<span class="sb-off">' + esc(t("syncUnavail")) + '</span><button class="btn sm ghost" data-sync="in">' + esc(t("syncGoogle")) + "</button>"
    : '<span class="sb-off">' + esc(t("syncLocalOnly")) + '</span><button class="btn sm" data-sync="in">' + esc(t("syncGoogle")) + "</button>";
}
document.addEventListener("click", (e) => {
  const sb = e.target.closest("#sync-btn");
  if (sb) { if (syncSt.user) { $("#sync-pop").hidden = !$("#sync-pop").hidden; } else if (!signIn()) toast(t("syncNotReady")); return; }
  const a = e.target.closest("[data-sync]");
  if (a) { const k = a.dataset.sync; if (k === "in") { if (!signIn()) toast(t("syncNotReady")); } else if (k === "now") syncNow("manual"); else if (k === "out") { signOutSync(); $("#sync-pop").hidden = true; } return; }
  if (!e.target.closest("#sync-pop")) $("#sync-pop").hidden = true;
});
bmOnChange(() => notifyLocalChange());
initSync({
  getStore: () => ({ items: { ...BM.items }, tomb: { ...BM.tomb } }),
  applyStore: (st) => { bmReplace(st); bmPaint(); if (!$("#bm-modal").hidden) renderBmModal(); },
  onStatus: (st) => {
    syncSt = st; renderSync();
    const em = st.user ? st.user.email : "";
    if (syncWasUser !== null && em && em !== syncWasUser) toast(t("syncWelcome") + " · " + em);
    syncWasUser = em;
  },
});
window.addEventListener("resize", resize);
resize();
const v0 = views().full; camera.position.set(...v0.pos); controls.target.set(...v0.target);
setView("full", 1);
if (window.innerWidth < 860) document.body.classList.remove("drawer-open"); else document.body.classList.add("drawer-open");

const clock = new THREE.Clock();
let lastF = 0;
function frame() {
  const now = performance.now(), et = clock.getElapsedTime();
  const dts = lastF ? (now - lastF) / 1000 : 0; lastF = now;
  if (sim.active) { sim.update(dts); updateSimHud(); }
  if (tween) {
    let k = Math.min(1, (now - tween.t0) / tween.dur); const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    camera.position.lerpVectors(tween.fromP, tween.toP, e); controls.target.lerpVectors(tween.fromT, tween.toT, e);
    if (k >= 1) tween = null;
  }
  if (state.heartbeat) {
    const ph = (et * 72 / 60) % 1;
    const pulse = Math.exp(-(((ph - 0.08) / 0.05) ** 2)) + 0.55 * Math.exp(-(((ph - 0.32) / 0.06) ** 2));
    A.heartGroup.scale.copy(A.heartGroup.userData.baseScale).multiplyScalar(1 + 0.05 * pulse);
  }
  if (state.selected) {
    const mats = new Set(A.organMeshes[state.selected].map((m) => m.material));
    for (const m of mats) if (!m.isShaderMaterial) m.emissiveIntensity = 0.22 + 0.18 * Math.sin(et * 4);
  }
  if (narr.active) narr.update(dts);
  if (hem3d.active) hem3d.update(dts, camera, lang);
  if (dm3d.active) dm3d.update(dts, camera, lang);
  if (colon3d.active) colon3d.update(dts, camera, lang);
  if (xray3d.active) xray3d.update(dts, camera, lang);
  if (us3d.active) us3d.update(dts, camera, lang);
  if (chol3d.active) chol3d.update(dts, camera, lang);
  if (ua3d.active) ua3d.update(dts, camera, lang);
  if (anem3d.active) anem3d.update(dts, camera, lang);
  if (lymp3d.active) lymp3d.update(dts, camera, lang);
  if (bp3d.active) bp3d.update(dts, camera, lang);
  if (liver3d.active) liver3d.update(dts, camera, lang);
  if (kidney3d.active) kidney3d.update(dts, camera, lang);
  if (thyroid3d.active) thyroid3d.update(dts, camera, lang);
  if (stroke3d.active) stroke3d.update(dts, camera, lang);
  if (foot3d.active) foot3d.update(dts, camera, lang);
  if (tinnitus3d.active) tinnitus3d.update(dts, camera, lang);
  if (eye3d.active) eye3d.update(dts, camera, lang);
  if (birth3d.active) birth3d.update(dts, camera, lang);
  if (yellow3d.active) yellow3d.update(dts, camera, lang);
  if (vvAnim.active) vvAnim.update(dts);
  narrTick();
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
buildLangSelect();
buildSexToggle();
renderTexts();
applyVisibility();
$("#loading").remove();
frame();

// ---------- hemorrhoids & surgery topic ----------
const HEM_KEYS = ["largeIntestine", "rectum", "pelvis", "bladder", "prostate", "seminalVesicles", "uterus", "cervixVagina"];
function hemFocus3D() {
  for (const k of HEM_KEYS) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; }
  isolateSet(HEM_KEYS, "hem");
  const v = hem3d.framing(hem ? hem.info().mini : false);
  flyTo(v.pos, v.target);
}
hem = initHemorrhoids({
  getLang: () => lang,
  beforeOpen: () => { vvStop(); if (!audio.paused) audio.pause(); narrStop(); if (sim.active) stopSim(); if (dm && dm.info().active) dm.close(); if (col && col.info().active) col.close(); if (xr && xr.info().active) xr.close(); if (us && us.info().active) us.close(); if (ch && ch.info().active) ch.close(); if (ua && ua.info().active) ua.close(); if (anem && anem.info().active) anem.close(); if (lymp && lymp.info().active) lymp.close(); if (bp && bp.info().active) bp.close(); if (liver && liver.info().active) liver.close(); if (kidney && kidney.info().active) kidney.close(); if (thyroid && thyroid.info().active) thyroid.close(); if (stroke && stroke.info().active) stroke.close(); if (foot && foot.info().active) foot.close(); if (tinnitus && tinnitus.info().active) tinnitus.close(); if (eye && eye.info().active) eye.close(); if (birth && birth.info().active) birth.close(); if (yellow && yellow.info().active) yellow.close(); closePanel(); },
  onOpen: () => { hem3d.start(A, lang); hemFocus3D(); },
  onStep: (i) => hem3d.setStep(i),
  onMini: () => hemFocus3D(),
  onClose: () => { hem3d.stop(); showAll(true); setView("full"); },
});
document.addEventListener("click", (e) => { if (hem.info().active && e.target.closest("[data-sim]")) hem.close(); }, true);
initHemVocab(() => lang);

// ---------- diabetes & prediabetes topic ----------
const DM_KEYS = ["pancreas", "liver", "stomach", "gallbladder", "smallIntestine", "kidneys"];
function dmFocus3D() {
  for (const k of DM_KEYS) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; }
  isolateSet(DM_KEYS, "dm");
  const v = dm3d.framing(dm ? dm.info().mini : false);
  flyTo(v.pos, v.target);
}
dm = initDiabetes({
  getLang: () => lang,
  beforeOpen: () => { vvStop(); if (!audio.paused) audio.pause(); narrStop(); if (sim.active) stopSim(); if (hem && hem.info().active) hem.close(); if (col && col.info().active) col.close(); if (xr && xr.info().active) xr.close(); if (us && us.info().active) us.close(); if (ch && ch.info().active) ch.close(); if (ua && ua.info().active) ua.close(); if (anem && anem.info().active) anem.close(); if (lymp && lymp.info().active) lymp.close(); if (bp && bp.info().active) bp.close(); if (liver && liver.info().active) liver.close(); if (kidney && kidney.info().active) kidney.close(); if (thyroid && thyroid.info().active) thyroid.close(); if (stroke && stroke.info().active) stroke.close(); if (foot && foot.info().active) foot.close(); if (tinnitus && tinnitus.info().active) tinnitus.close(); if (eye && eye.info().active) eye.close(); if (birth && birth.info().active) birth.close(); if (yellow && yellow.info().active) yellow.close(); closePanel(); },
  onOpen: () => { dm3d.start(A, lang); dmFocus3D(); },
  onStep: (i) => dm3d.setStep(i),
  onMini: () => dmFocus3D(),
  onClose: () => { dm3d.stop(); showAll(true); setView("full"); },
});
document.addEventListener("click", (e) => { if (dm.info().active && e.target.closest("[data-sim]")) dm.close(); }, true);
initDmVocab(() => lang);

// ---------- colonoscopy, polyps & colorectal cancer topic ----------
const COL_KEYS = ["largeIntestine", "rectum"];
function colFocus3D() {
  for (const k of COL_KEYS) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; }
  isolateSet(COL_KEYS, "col");
  const v = colon3d.framing(col ? col.info().mini : false);
  flyTo(v.pos, v.target);
}
col = initColon({
  getLang: () => lang,
  beforeOpen: () => { vvStop(); if (!audio.paused) audio.pause(); narrStop(); if (sim.active) stopSim(); if (hem && hem.info().active) hem.close(); if (dm && dm.info().active) dm.close(); if (xr && xr.info().active) xr.close(); if (us && us.info().active) us.close(); if (ch && ch.info().active) ch.close(); if (ua && ua.info().active) ua.close(); if (anem && anem.info().active) anem.close(); if (lymp && lymp.info().active) lymp.close(); if (bp && bp.info().active) bp.close(); if (liver && liver.info().active) liver.close(); if (kidney && kidney.info().active) kidney.close(); if (thyroid && thyroid.info().active) thyroid.close(); if (stroke && stroke.info().active) stroke.close(); if (foot && foot.info().active) foot.close(); if (tinnitus && tinnitus.info().active) tinnitus.close(); if (eye && eye.info().active) eye.close(); if (birth && birth.info().active) birth.close(); if (yellow && yellow.info().active) yellow.close(); closePanel(); },
  onOpen: () => { colon3d.start(A, lang); colFocus3D(); },
  onStep: (i) => colon3d.setStep(i),
  onMini: () => colFocus3D(),
  onClose: () => { colon3d.stop(); showAll(true); setView("full"); },
});
document.addEventListener("click", (e) => { if (col.info().active && e.target.closest("[data-sim]")) col.close(); }, true);
initColonVocab(() => lang);

// ---------- how to read X-rays topic ----------
const XR_KEYS = ["trachea", "bronchi", "lungs", "diaphragm", "ventricles", "atria", "pulmonaryTrunk", "coronaryArteries", "ribcage", "spine"];
function xrFocus3D() {
  for (const k of XR_KEYS) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; }
  isolateSet(XR_KEYS, "xr");
  const v = xray3d.framing(xr ? xr.info().mini : false);
  flyTo(v.pos, v.target);
}
xr = initXray({
  getLang: () => lang,
  beforeOpen: () => { vvStop(); if (!audio.paused) audio.pause(); narrStop(); if (sim.active) stopSim(); if (hem && hem.info().active) hem.close(); if (dm && dm.info().active) dm.close(); if (col && col.info().active) col.close(); if (us && us.info().active) us.close(); if (ch && ch.info().active) ch.close(); if (ua && ua.info().active) ua.close(); if (anem && anem.info().active) anem.close(); if (lymp && lymp.info().active) lymp.close(); if (bp && bp.info().active) bp.close(); if (liver && liver.info().active) liver.close(); if (kidney && kidney.info().active) kidney.close(); if (thyroid && thyroid.info().active) thyroid.close(); if (stroke && stroke.info().active) stroke.close(); if (foot && foot.info().active) foot.close(); if (tinnitus && tinnitus.info().active) tinnitus.close(); if (eye && eye.info().active) eye.close(); if (birth && birth.info().active) birth.close(); if (yellow && yellow.info().active) yellow.close(); closePanel(); },
  onOpen: () => { xray3d.start(A, lang); xrFocus3D(); },
  onStep: (i) => xray3d.setStep(i),
  onMini: () => xrFocus3D(),
  onClose: () => { xray3d.stop(); showAll(true); setView("full"); },
});
document.addEventListener("click", (e) => { if (xr.info().active && e.target.closest("[data-sim]")) xr.close(); }, true);
initXrayVocab(() => lang);

// ---------- how to read ultrasound (abdomen, right shoulder & guided PRP) topic ----------
const US_ABD_KEYS = ["liver", "gallbladder", "kidneys", "spleen"];
const US_SH_KEYS = ["shoulderGirdle", "upperLimbBones", "ribcage"];
let usLastReg = null;
function usFocus3D(stepIdx) {
  const reg = us3d.region(stepIdx);
  usLastReg = reg;
  const keys = reg === "shoulder" ? US_SH_KEYS : US_ABD_KEYS;
  for (const k of keys) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; }
  isolateSet(keys, "us");
  const v = us3d.framing(us ? us.info().mini : false);
  flyTo(v.pos, v.target);
}
us = initUltrasound({
  getLang: () => lang,
  beforeOpen: () => { vvStop(); if (!audio.paused) audio.pause(); narrStop(); if (sim.active) stopSim(); if (hem && hem.info().active) hem.close(); if (dm && dm.info().active) dm.close(); if (col && col.info().active) col.close(); if (xr && xr.info().active) xr.close(); if (ch && ch.info().active) ch.close(); if (ua && ua.info().active) ua.close(); if (anem && anem.info().active) anem.close(); if (lymp && lymp.info().active) lymp.close(); if (bp && bp.info().active) bp.close(); if (liver && liver.info().active) liver.close(); if (kidney && kidney.info().active) kidney.close(); if (thyroid && thyroid.info().active) thyroid.close(); if (stroke && stroke.info().active) stroke.close(); if (foot && foot.info().active) foot.close(); if (tinnitus && tinnitus.info().active) tinnitus.close(); if (eye && eye.info().active) eye.close(); if (birth && birth.info().active) birth.close(); if (yellow && yellow.info().active) yellow.close(); closePanel(); },
  onOpen: (s) => { us3d.start(A, lang); us3d.setStep(s); usFocus3D(s); },
  onStep: (i) => { us3d.setStep(i); if (us3d.region(i) !== usLastReg) usFocus3D(i); },
  onMini: () => usFocus3D(us ? us.info().step : 0),
  onClose: () => { usLastReg = null; us3d.stop(); showAll(true); setView("full"); },
});
document.addEventListener("click", (e) => { if (us.info().active && e.target.closest("[data-sim]")) us.close(); }, true);
initUsVocab(() => lang);


// ---------- cholesterol & LDL topic ----------
const CHOL_KEYS = ["liver", "ventricles", "atria", "coronaryArteries", "aorta", "arteries", "pulmonaryTrunk"];
function cholFocus3D() {
  for (const k of CHOL_KEYS) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; }
  isolateSet(CHOL_KEYS, "ch");
  const v = chol3d.framing(ch ? ch.info().mini : false);
  flyTo(v.pos, v.target);
}
ch = initCholesterol({
  getLang: () => lang,
  beforeOpen: () => { vvStop(); if (!audio.paused) audio.pause(); narrStop(); if (sim.active) stopSim(); if (hem && hem.info().active) hem.close(); if (dm && dm.info().active) dm.close(); if (col && col.info().active) col.close(); if (xr && xr.info().active) xr.close(); if (us && us.info().active) us.close(); if (ua && ua.info().active) ua.close(); if (anem && anem.info().active) anem.close(); if (lymp && lymp.info().active) lymp.close(); if (bp && bp.info().active) bp.close(); if (liver && liver.info().active) liver.close(); if (kidney && kidney.info().active) kidney.close(); if (thyroid && thyroid.info().active) thyroid.close(); if (stroke && stroke.info().active) stroke.close(); if (foot && foot.info().active) foot.close(); if (tinnitus && tinnitus.info().active) tinnitus.close(); if (eye && eye.info().active) eye.close(); if (birth && birth.info().active) birth.close(); if (yellow && yellow.info().active) yellow.close(); closePanel(); },
  onOpen: (s) => { chol3d.start(A, lang); chol3d.setStep(s); cholFocus3D(); },
  onStep: (i) => chol3d.setStep(i),
  onMini: () => cholFocus3D(),
  onClose: () => { chol3d.stop(); showAll(true); setView("full"); },
});
document.addEventListener("click", (e) => { if (ch.info().active && e.target.closest("[data-sim]")) ch.close(); }, true);
initCholVocab(() => lang);


// ---------- uric acid & gout topic ----------
const UA_UR_KEYS = ["liver", "kidneys", "ureters", "bladder"];
const UA_LEG_KEYS = ["lowerLimbBones", "footBones", "patella", "kidneys"];
let uaLastReg = null;
function uaFocus3D(stepIdx) {
  const reg = ua3d.region(stepIdx);
  uaLastReg = reg;
  const keys = reg === "leg" ? UA_LEG_KEYS : UA_UR_KEYS;
  for (const k of keys) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; }
  isolateSet(keys, "ua");
  const v = ua3d.framing(ua ? ua.info().mini : false, stepIdx);
  flyTo(v.pos, v.target);
}
ua = initUricAcid({
  getLang: () => lang,
  beforeOpen: () => { vvStop(); if (!audio.paused) audio.pause(); narrStop(); if (sim.active) stopSim(); if (hem && hem.info().active) hem.close(); if (dm && dm.info().active) dm.close(); if (col && col.info().active) col.close(); if (xr && xr.info().active) xr.close(); if (us && us.info().active) us.close(); if (ch && ch.info().active) ch.close(); if (ua && ua.info().active) ua.close(); if (anem && anem.info().active) anem.close(); if (lymp && lymp.info().active) lymp.close(); if (bp && bp.info().active) bp.close(); if (liver && liver.info().active) liver.close(); if (kidney && kidney.info().active) kidney.close(); if (thyroid && thyroid.info().active) thyroid.close(); if (stroke && stroke.info().active) stroke.close(); if (foot && foot.info().active) foot.close(); if (tinnitus && tinnitus.info().active) tinnitus.close(); if (eye && eye.info().active) eye.close(); if (birth && birth.info().active) birth.close(); if (yellow && yellow.info().active) yellow.close(); closePanel(); },
  onOpen: (s) => { ua3d.start(A, lang); ua3d.setStep(s); uaFocus3D(s); },
  onStep: (i) => { ua3d.setStep(i); if (ua3d.region(i) !== uaLastReg) uaFocus3D(i); else { const v = ua3d.framing(ua.info().mini, i); } },
  onMini: () => uaFocus3D(ua ? ua.info().step : 0),
  onClose: () => { uaLastReg = null; ua3d.stop(); showAll(true); setView("full"); },
});
document.addEventListener("click", (e) => { if (ua.info().active && e.target.closest("[data-sim]")) ua.close(); }, true);
initUaVocab(() => lang);


// ---------- anemia topic ----------
const ANEM_KEYS = ["ribcage", "pelvis", "ventricles", "atria", "aorta", "venaCava", "spleen", "kidneys", "stomach", "largeIntestine", "smallIntestine", "esophagus"];
function anemFocus3D() {
  for (const k of ANEM_KEYS) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; }
  isolateSet(ANEM_KEYS, "anem");
  const v = anem3d.framing(anem ? anem.info().mini : false);
  flyTo(v.pos, v.target);
}
anem = initAnemia({
  getLang: () => lang,
  beforeOpen: () => { vvStop(); if (!audio.paused) audio.pause(); narrStop(); if (sim.active) stopSim(); if (hem && hem.info().active) hem.close(); if (dm && dm.info().active) dm.close(); if (col && col.info().active) col.close(); if (xr && xr.info().active) xr.close(); if (us && us.info().active) us.close(); if (ch && ch.info().active) ch.close(); if (ua && ua.info().active) ua.close(); if (anem && anem.info().active) anem.close(); if (lymp && lymp.info().active) lymp.close(); if (bp && bp.info().active) bp.close(); if (liver && liver.info().active) liver.close(); if (kidney && kidney.info().active) kidney.close(); if (thyroid && thyroid.info().active) thyroid.close(); if (stroke && stroke.info().active) stroke.close(); if (foot && foot.info().active) foot.close(); if (tinnitus && tinnitus.info().active) tinnitus.close(); if (eye && eye.info().active) eye.close(); if (birth && birth.info().active) birth.close(); if (yellow && yellow.info().active) yellow.close(); closePanel(); },
  onOpen: (s) => { anem3d.start(A, lang); anem3d.setStep(s); anemFocus3D(); },
  onStep: (i) => anem3d.setStep(i),
  onMini: () => anemFocus3D(),
  onClose: () => { anem3d.stop(); showAll(true); setView("full"); },
});
document.addEventListener("click", (e) => { if (anem.info().active && e.target.closest("[data-sim]")) anem.close(); }, true);
initAnemVocab(() => lang);


// ---------- lymphoma topic ----------
const LYMP_KEYS = ["lymphNodes", "lymphVessels", "thoracicDuct", "thymus", "spleen", "ribcage", "pelvis", "diaphragm", "spine"];
function lympFocus3D() {
  for (const k of LYMP_KEYS) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; }
  isolateSet(LYMP_KEYS, "lymp");
  const v = lymp3d.framing(lymp ? lymp.info().mini : false);
  flyTo(v.pos, v.target);
}
lymp = initLymphoma({
  getLang: () => lang,
  beforeOpen: () => { vvStop(); if (!audio.paused) audio.pause(); narrStop(); if (sim.active) stopSim(); if (hem && hem.info().active) hem.close(); if (dm && dm.info().active) dm.close(); if (col && col.info().active) col.close(); if (xr && xr.info().active) xr.close(); if (us && us.info().active) us.close(); if (ch && ch.info().active) ch.close(); if (ua && ua.info().active) ua.close(); if (anem && anem.info().active) anem.close(); if (bp && bp.info().active) bp.close(); if (liver && liver.info().active) liver.close(); if (kidney && kidney.info().active) kidney.close(); if (thyroid && thyroid.info().active) thyroid.close(); if (stroke && stroke.info().active) stroke.close(); if (foot && foot.info().active) foot.close(); if (tinnitus && tinnitus.info().active) tinnitus.close(); if (eye && eye.info().active) eye.close(); if (birth && birth.info().active) birth.close(); if (yellow && yellow.info().active) yellow.close(); closePanel(); },
  onOpen: (s) => { lymp3d.start(A, lang); lymp3d.setStep(s); lympFocus3D(); },
  onStep: (i) => lymp3d.setStep(i),
  onMini: () => lympFocus3D(),
  onClose: () => { lymp3d.stop(); showAll(true); setView("full"); },
});
document.addEventListener("click", (e) => { if (lymp.info().active && e.target.closest("[data-sim]")) lymp.close(); }, true);
initLympVocab(() => lang);


// ---------- hypertension topic ----------
const BP_KEYS = ["ventricles", "atria", "aorta", "arteries", "cerebrum", "cerebellum", "brainstem", "kidneys", "ribcage", "skull"];
function bpFocus3D() {
  for (const k of BP_KEYS) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; }
  isolateSet(BP_KEYS, "bp");
  const v = bp3d.framing(bp ? bp.info().mini : false);
  flyTo(v.pos, v.target);
}
bp = initHypertension({
  getLang: () => lang,
  beforeOpen: () => { vvStop(); if (!audio.paused) audio.pause(); narrStop(); if (sim.active) stopSim(); if (hem && hem.info().active) hem.close(); if (dm && dm.info().active) dm.close(); if (col && col.info().active) col.close(); if (xr && xr.info().active) xr.close(); if (us && us.info().active) us.close(); if (ch && ch.info().active) ch.close(); if (ua && ua.info().active) ua.close(); if (anem && anem.info().active) anem.close(); if (lymp && lymp.info().active) lymp.close(); if (liver && liver.info().active) liver.close(); if (kidney && kidney.info().active) kidney.close(); if (thyroid && thyroid.info().active) thyroid.close(); if (stroke && stroke.info().active) stroke.close(); if (foot && foot.info().active) foot.close(); if (tinnitus && tinnitus.info().active) tinnitus.close(); if (eye && eye.info().active) eye.close(); if (birth && birth.info().active) birth.close(); if (yellow && yellow.info().active) yellow.close(); closePanel(); },
  onOpen: (s) => { bp3d.start(A, lang); bp3d.setStep(s); bpFocus3D(); },
  onStep: (i) => bp3d.setStep(i),
  onMini: () => bpFocus3D(),
  onClose: () => { bp3d.stop(); showAll(true); setView("full"); },
});
document.addEventListener("click", (e) => { if (bp.info().active && e.target.closest("[data-sim]")) bp.close(); }, true);
initBpVocab(() => lang);


// ---------- fatty liver topic ----------
const LIVER_KEYS = ["liver", "gallbladder", "stomach", "pancreas", "kidneys", "ribcage", "spine"];
function liverFocus3D() {
  for (const k of LIVER_KEYS) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; }
  isolateSet(LIVER_KEYS, "liver");
  const v = liver3d.framing(liver ? liver.info().mini : false);
  flyTo(v.pos, v.target);
}
liver = initFattyLiver({
  getLang: () => lang,
  beforeOpen: () => { vvStop(); if (!audio.paused) audio.pause(); narrStop(); if (sim.active) stopSim(); if (hem && hem.info().active) hem.close(); if (dm && dm.info().active) dm.close(); if (col && col.info().active) col.close(); if (xr && xr.info().active) xr.close(); if (us && us.info().active) us.close(); if (ch && ch.info().active) ch.close(); if (ua && ua.info().active) ua.close(); if (anem && anem.info().active) anem.close(); if (lymp && lymp.info().active) lymp.close(); if (bp && bp.info().active) bp.close(); if (kidney && kidney.info().active) kidney.close(); if (thyroid && thyroid.info().active) thyroid.close(); if (stroke && stroke.info().active) stroke.close(); if (foot && foot.info().active) foot.close(); if (tinnitus && tinnitus.info().active) tinnitus.close(); if (eye && eye.info().active) eye.close(); if (birth && birth.info().active) birth.close(); if (yellow && yellow.info().active) yellow.close(); closePanel(); },
  onOpen: (s) => { liver3d.start(A, lang); liver3d.setStep(s); liverFocus3D(); },
  onStep: (i) => liver3d.setStep(i),
  onMini: () => liverFocus3D(),
  onClose: () => { liver3d.stop(); showAll(true); setView("full"); },
});
document.addEventListener("click", (e) => { if (liver.info().active && e.target.closest("[data-sim]")) liver.close(); }, true);
initLiverVocab(() => lang);


// ---------- kidney topic ----------
const KIDNEY_KEYS = ["kidneys", "ureters", "bladder", "aorta", "spine"];
function kidneyFocus3D() {
  for (const k of KIDNEY_KEYS) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; }
  isolateSet(KIDNEY_KEYS, "kidney");
  const v = kidney3d.framing(kidney ? kidney.info().mini : false);
  flyTo(v.pos, v.target);
}
kidney = initKidney({
  getLang: () => lang,
  beforeOpen: () => { vvStop(); if (!audio.paused) audio.pause(); narrStop(); if (sim.active) stopSim(); if (hem && hem.info().active) hem.close(); if (dm && dm.info().active) dm.close(); if (col && col.info().active) col.close(); if (xr && xr.info().active) xr.close(); if (us && us.info().active) us.close(); if (ch && ch.info().active) ch.close(); if (ua && ua.info().active) ua.close(); if (anem && anem.info().active) anem.close(); if (lymp && lymp.info().active) lymp.close(); if (bp && bp.info().active) bp.close(); if (liver && liver.info().active) liver.close(); if (thyroid && thyroid.info().active) thyroid.close(); if (stroke && stroke.info().active) stroke.close(); if (foot && foot.info().active) foot.close(); if (tinnitus && tinnitus.info().active) tinnitus.close(); if (eye && eye.info().active) eye.close(); if (birth && birth.info().active) birth.close(); if (yellow && yellow.info().active) yellow.close(); closePanel(); },
  onOpen: (s) => { kidney3d.start(A, lang); kidney3d.setStep(s); kidneyFocus3D(); },
  onStep: (i) => kidney3d.setStep(i),
  onMini: () => kidneyFocus3D(),
  onClose: () => { kidney3d.stop(); showAll(true); setView("full"); },
});
document.addEventListener("click", (e) => { if (kidney.info().active && e.target.closest("[data-sim]")) kidney.close(); }, true);
initKidneyVocab(() => lang);



// ---------- thyroid topic ----------
const THYROID_KEYS = ["trachea", "arteries", "lymphNodes", "skull", "brainstem"];
function thyroidFocus3D() {
  for (const k of THYROID_KEYS) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; }
  isolateSet(THYROID_KEYS, "thyroid");
  const v = thyroid3d.framing(thyroid ? thyroid.info().mini : false);
  flyTo(v.pos, v.target);
}
thyroid = initThyroid({
  getLang: () => lang,
  beforeOpen: () => { vvStop(); if (!audio.paused) audio.pause(); narrStop(); if (sim.active) stopSim(); if (hem && hem.info().active) hem.close(); if (dm && dm.info().active) dm.close(); if (col && col.info().active) col.close(); if (xr && xr.info().active) xr.close(); if (us && us.info().active) us.close(); if (ch && ch.info().active) ch.close(); if (ua && ua.info().active) ua.close(); if (anem && anem.info().active) anem.close(); if (lymp && lymp.info().active) lymp.close(); if (bp && bp.info().active) bp.close(); if (liver && liver.info().active) liver.close(); if (kidney && kidney.info().active) kidney.close(); if (stroke && stroke.info().active) stroke.close(); if (foot && foot.info().active) foot.close(); if (tinnitus && tinnitus.info().active) tinnitus.close(); if (eye && eye.info().active) eye.close(); if (birth && birth.info().active) birth.close(); if (yellow && yellow.info().active) yellow.close(); closePanel(); },
  onOpen: (s) => { thyroid3d.start(A, lang); thyroid3d.setStep(s); thyroidFocus3D(); },
  onStep: (i) => thyroid3d.setStep(i),
  onMini: () => thyroidFocus3D(),
  onClose: () => { thyroid3d.stop(); showAll(true); setView("full"); },
});
document.addEventListener("click", (e) => { if (thyroid.info().active && e.target.closest("[data-sim]")) thyroid.close(); }, true);
initThyroidVocab(() => lang);



// ---------- stroke topic ----------
const STROKE_KEYS = ["cerebrum", "cerebellum", "brainstem", "skull", "arteries", "aorta", "ventricles", "atria"];
function strokeFocus3D() {
  for (const k of STROKE_KEYS) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; }
  isolateSet(STROKE_KEYS, "stroke");
  const v = stroke3d.framing(stroke ? stroke.info().mini : false);
  flyTo(v.pos, v.target);
}
stroke = initStroke({
  getLang: () => lang,
  beforeOpen: () => { vvStop(); if (!audio.paused) audio.pause(); narrStop(); if (sim.active) stopSim(); if (hem && hem.info().active) hem.close(); if (dm && dm.info().active) dm.close(); if (col && col.info().active) col.close(); if (xr && xr.info().active) xr.close(); if (us && us.info().active) us.close(); if (ch && ch.info().active) ch.close(); if (ua && ua.info().active) ua.close(); if (anem && anem.info().active) anem.close(); if (lymp && lymp.info().active) lymp.close(); if (bp && bp.info().active) bp.close(); if (liver && liver.info().active) liver.close(); if (kidney && kidney.info().active) kidney.close(); if (thyroid && thyroid.info().active) thyroid.close(); if (foot && foot.info().active) foot.close(); if (tinnitus && tinnitus.info().active) tinnitus.close(); if (eye && eye.info().active) eye.close(); if (birth && birth.info().active) birth.close(); if (yellow && yellow.info().active) yellow.close(); closePanel(); },
  onOpen: (s) => { stroke3d.start(A, lang); stroke3d.setStep(s); strokeFocus3D(); },
  onStep: (i) => stroke3d.setStep(i),
  onMini: () => strokeFocus3D(),
  onClose: () => { stroke3d.stop(); showAll(true); setView("full"); },
});
document.addEventListener("click", (e) => { if (stroke.info().active && e.target.closest("[data-sim]")) stroke.close(); }, true);
initStrokeVocab(() => lang);

// ---------- athlete's foot & nail fungus topic ----------
const FOOT_KEYS = ["footBones", "lowerLimbBones", "patella"];
function footFocus3D() {
  for (const k of FOOT_KEYS) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; }
  isolateSet(FOOT_KEYS, "foot");
  const v = foot3d.framing(foot ? foot.info().mini : false);
  flyTo(v.pos, v.target);
}
foot = initFoot({
  getLang: () => lang,
  beforeOpen: () => { vvStop(); if (!audio.paused) audio.pause(); narrStop(); if (sim.active) stopSim(); if (hem && hem.info().active) hem.close(); if (dm && dm.info().active) dm.close(); if (col && col.info().active) col.close(); if (xr && xr.info().active) xr.close(); if (us && us.info().active) us.close(); if (ch && ch.info().active) ch.close(); if (ua && ua.info().active) ua.close(); if (anem && anem.info().active) anem.close(); if (lymp && lymp.info().active) lymp.close(); if (bp && bp.info().active) bp.close(); if (liver && liver.info().active) liver.close(); if (kidney && kidney.info().active) kidney.close(); if (thyroid && thyroid.info().active) thyroid.close(); if (stroke && stroke.info().active) stroke.close(); if (tinnitus && tinnitus.info().active) tinnitus.close(); if (eye && eye.info().active) eye.close(); if (birth && birth.info().active) birth.close(); if (yellow && yellow.info().active) yellow.close(); closePanel(); },
  onOpen: (s) => { foot3d.start(A, lang); foot3d.setStep(s); footFocus3D(); },
  onStep: (i) => foot3d.setStep(i),
  onMini: () => footFocus3D(),
  onClose: () => { foot3d.stop(); showAll(true); setView("full"); },
});
document.addEventListener("click", (e) => { if (foot.info().active && e.target.closest("[data-sim]")) foot.close(); }, true);
initFootVocab(() => lang);

// ---------- understanding tinnitus topic ----------
const TINNITUS_KEYS = ["skin", "skull", "cerebrum", "cerebellum", "brainstem"];
function tinnitusFocus3D() {
  for (const k of TINNITUS_KEYS) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; }
  isolateSet(TINNITUS_KEYS, "tinnitus");
  const v = tinnitus3d.framing(tinnitus ? tinnitus.info().mini : false);
  flyTo(v.pos, v.target);
}
tinnitus = initTinnitus({
  getLang: () => lang,
  beforeOpen: () => { vvStop(); if (!audio.paused) audio.pause(); narrStop(); if (sim.active) stopSim(); if (hem && hem.info().active) hem.close(); if (dm && dm.info().active) dm.close(); if (col && col.info().active) col.close(); if (xr && xr.info().active) xr.close(); if (us && us.info().active) us.close(); if (ch && ch.info().active) ch.close(); if (ua && ua.info().active) ua.close(); if (anem && anem.info().active) anem.close(); if (lymp && lymp.info().active) lymp.close(); if (bp && bp.info().active) bp.close(); if (liver && liver.info().active) liver.close(); if (kidney && kidney.info().active) kidney.close(); if (thyroid && thyroid.info().active) thyroid.close(); if (stroke && stroke.info().active) stroke.close(); if (foot && foot.info().active) foot.close(); if (eye && eye.info().active) eye.close(); if (birth && birth.info().active) birth.close(); if (yellow && yellow.info().active) yellow.close(); closePanel(); },
  onOpen: (s) => { tinnitus3d.start(A, lang); tinnitus3d.setStep(s); tinnitusFocus3D(); },
  onStep: (i) => tinnitus3d.setStep(i),
  onMini: () => tinnitusFocus3D(),
  onClose: () => { tinnitus3d.stop(); showAll(true); setView("full"); },
});
document.addEventListener("click", (e) => { if (tinnitus.info().active && e.target.closest("[data-sim]")) tinnitus.close(); }, true);
initTinnitusVocab(() => lang);

// ---------- glaucoma & macular degeneration topic ----------
const EYE_KEYS = ["skin", "skull", "cerebrum", "eyeball", "iris", "opticNerve"];
function eyeFocus3D() {
  for (const k of EYE_KEYS) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; }
  isolateSet(EYE_KEYS, "eye");
  const v = eye3d.framing(eye ? eye.info().mini : false);
  flyTo(v.pos, v.target);
}
eye = initEye({
  getLang: () => lang,
  beforeOpen: () => { vvStop(); if (!audio.paused) audio.pause(); narrStop(); if (sim.active) stopSim(); if (hem && hem.info().active) hem.close(); if (dm && dm.info().active) dm.close(); if (col && col.info().active) col.close(); if (xr && xr.info().active) xr.close(); if (us && us.info().active) us.close(); if (ch && ch.info().active) ch.close(); if (ua && ua.info().active) ua.close(); if (anem && anem.info().active) anem.close(); if (lymp && lymp.info().active) lymp.close(); if (bp && bp.info().active) bp.close(); if (liver && liver.info().active) liver.close(); if (kidney && kidney.info().active) kidney.close(); if (thyroid && thyroid.info().active) thyroid.close(); if (stroke && stroke.info().active) stroke.close(); if (foot && foot.info().active) foot.close(); if (tinnitus && tinnitus.info().active) tinnitus.close(); if (birth && birth.info().active) birth.close(); if (yellow && yellow.info().active) yellow.close(); closePanel(); },
  onOpen: (i) => { eye3d.start(A, lang); eye3d.setStep(i); eyeFocus3D(); },
  onStep: (i) => { eye3d.setStep(i); },
  onMini: () => { if (eye3d.active) eyeFocus3D(); },
  onClose: () => { eye3d.stop(); showAll(true); setView("full"); },
});
document.addEventListener("click", (e) => { if (eye.info().active && e.target.closest("[data-sim]")) eye.close(); }, true);
initEyeVocab(() => lang);

// ---------- natural birth vs c-section topic ----------
const BIRTH_KEYS = ["skin", "spine", "pelvis"];
function birthFocus3D() {
  for (const k of BIRTH_KEYS) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; }
  isolateSet(BIRTH_KEYS, "birth");
  const v = birth3d.framing(birth ? birth.info().mini : false);
  flyTo(v.pos, v.target);
}
birth = initBirth({
  getLang: () => lang,
  beforeOpen: () => { vvStop(); if (!audio.paused) audio.pause(); narrStop(); if (sim.active) stopSim(); if (hem && hem.info().active) hem.close(); if (dm && dm.info().active) dm.close(); if (col && col.info().active) col.close(); if (xr && xr.info().active) xr.close(); if (us && us.info().active) us.close(); if (ch && ch.info().active) ch.close(); if (ua && ua.info().active) ua.close(); if (anem && anem.info().active) anem.close(); if (lymp && lymp.info().active) lymp.close(); if (bp && bp.info().active) bp.close(); if (liver && liver.info().active) liver.close(); if (kidney && kidney.info().active) kidney.close(); if (thyroid && thyroid.info().active) thyroid.close(); if (stroke && stroke.info().active) stroke.close(); if (foot && foot.info().active) foot.close(); if (tinnitus && tinnitus.info().active) tinnitus.close(); if (eye && eye.info().active) eye.close(); closePanel(); },
  onOpen: (i) => { if (birthPrevSex == null) birthPrevSex = sex; if (sex !== "female") setSex("female"); birth3d.start(A, lang); birth3d.setStep(i); birthFocus3D(); },
  onStep: (i) => { birth3d.setStep(i); },
  onMini: () => { if (birth3d.active) birthFocus3D(); },
  onClose: () => { birth3d.stop(); showAll(true); setView("full"); if (birthPrevSex && birthPrevSex !== sex) setSex(birthPrevSex); birthPrevSex = null; },
});
document.addEventListener("click", (e) => { if (birth.info().active && e.target.closest("[data-sim]")) birth.close(); }, true);
initBirthVocab(() => lang);


// ---------- yellow nails & jaundice topic ----------
const YELLOW_KEYS = ["skin", "liver", "gallbladder", "pancreas", "stomach", "smallIntestine", "eyeball", "skull"];
function yellowFocus3D() {
  for (const k of YELLOW_KEYS) if (ORGANS[k]) { state.organ[k] = true; state.sys[ORGANS[k].system] = true; }
  isolateSet(YELLOW_KEYS, "yellow");
  const v = yellow3d.framing(yellow ? yellow.info().mini : false);
  flyTo(v.pos, v.target);
}
yellow = initYellow({
  getLang: () => lang,
  beforeOpen: () => { vvStop(); if (!audio.paused) audio.pause(); narrStop(); if (sim.active) stopSim(); if (hem && hem.info().active) hem.close(); if (dm && dm.info().active) dm.close(); if (col && col.info().active) col.close(); if (xr && xr.info().active) xr.close(); if (us && us.info().active) us.close(); if (ch && ch.info().active) ch.close(); if (ua && ua.info().active) ua.close(); if (anem && anem.info().active) anem.close(); if (lymp && lymp.info().active) lymp.close(); if (bp && bp.info().active) bp.close(); if (liver && liver.info().active) liver.close(); if (kidney && kidney.info().active) kidney.close(); if (thyroid && thyroid.info().active) thyroid.close(); if (stroke && stroke.info().active) stroke.close(); if (foot && foot.info().active) foot.close(); if (tinnitus && tinnitus.info().active) tinnitus.close(); if (eye && eye.info().active) eye.close(); if (birth && birth.info().active) birth.close(); closePanel(); },
  onOpen: (i) => { yellow3d.start(A, lang); yellow3d.setStep(i); yellowFocus3D(); },
  onStep: (i) => { yellow3d.setStep(i); yellowFocus3D(); },
  onMini: () => { if (yellow3d.active) yellowFocus3D(); },
  onClose: () => { yellow3d.stop(); showAll(true); setView("full"); },
});
document.addEventListener("click", (e) => { if (yellow.info().active && e.target.closest("[data-sim]")) yellow.close(); }, true);
initYellowVocab(() => lang);

// Hooks for automated checks
window.__anatomy = { hem3d: () => ({ active: hem3d.active, step: hem3d.step, grade: hem3d.grade, R: hem3d.R, cushions: hem3d.cushions && hem3d.cushions.map((m) => [m.position.toArray().map((x) => +x.toFixed(4)), m.scale.toArray().map((x) => +x.toFixed(4)), m.visible]), ext: hem3d.external && [hem3d.external.position.toArray().map((x) => +x.toFixed(4)), hem3d.external.scale.toArray().map((x) => +x.toFixed(4))], ring: hem3d.ring && [hem3d.ring.position.toArray().map((x) => +x.toFixed(4)), +hem3d.ring.scale.x.toFixed(4)] }), hem: () => hem.info(), hemOpen: (i) => hem.open(i), dm: () => dm.info(), dmOpen: (i) => dm.open(i), dm3d: () => ({ active: dm3d.active, step: dm3d.step }), col: () => col.info(), colOpen: (i) => col.open(i), colon3d: () => ({ active: colon3d.active, step: colon3d.step }), xr: () => xr.info(), xrOpen: (i) => xr.open(i), xray3d: () => ({ active: xray3d.active, step: xray3d.step }), us: () => us.info(), usOpen: (i) => us.open(i), us3d: () => ({ active: us3d.active, step: us3d.step, region: us3d.region() }), ch: () => ch.info(), chOpen: (i) => ch.open(i), chol3d: () => ({ active: chol3d.active, step: chol3d.step, chapter: chol3d.chapter() }), ua: () => ua.info(), uaOpen: (i) => ua.open(i), ua3d: () => ({ active: ua3d.active, step: ua3d.step, region: ua3d.region(), leg: ua3d.leg, ur: ua3d.urPts }), anem: () => anem.info(), anemOpen: (i) => anem.open(i), lymp: () => lymp.info(), lympOpen: (i) => lymp.open(i), kidney: () => kidney.info(), kidneyOpen: (i) => kidney.open(i), kidney3d: () => ({ active: kidney3d.active, step: kidney3d.step, C: kidney3d.C }), thyroid: () => thyroid.info(), thyroidOpen: (i) => thyroid.open(i), thyroid3d: () => ({ active: thyroid3d.active, step: thyroid3d.step, C: thyroid3d.C }), stroke: () => stroke.info(), strokeOpen: (i) => stroke.open(i), stroke3d: () => ({ active: stroke3d.active, step: stroke3d.step, C: stroke3d.C }), foot: () => foot.info(), footOpen: (i) => foot.open(i), foot3d: () => ({ active: foot3d.active, step: foot3d.step, C: foot3d.C }), tinnitus: () => tinnitus.info(), tinnitusOpen: (i) => tinnitus.open(i), tinnitus3d: () => ({ active: tinnitus3d.active, step: tinnitus3d.step, C: tinnitus3d.C }), eye: () => eye.info(), eyeOpen: (i) => eye.open(i), eye3d: () => ({ active: eye3d.active, step: eye3d.step, C: eye3d.C }), birth: () => birth.info(), birthOpen: (i) => birth.open(i), yellow: () => yellow.info(), yellowOpen: (i) => yellow.open(i), yellow3d: () => ({ active: yellow3d.active, step: yellow3d.step, C: yellow3d.C, dbg: yellow3d._dbg, hand: yellow3d._handPos }), birth3d: () => ({ active: birth3d.active, step: birth3d.step, C: birth3d.C }), liver: () => liver.info(), liverOpen: (i) => liver.open(i), liver3d: () => ({ active: liver3d.active, step: liver3d.step, C: liver3d.C }), bp: () => bp.info(), bpOpen: (i) => bp.open(i), bp3d: () => ({ active: bp3d.active, step: bp3d.step, pts: bp3d.pts, C: bp3d.C }), lymp3d: () => ({ active: lymp3d.active, step: lymp3d.step, pts: lymp3d.pts, nodes: lymp3d.nodeList, C: lymp3d.C }), anem3d: () => ({ active: anem3d.active, step: anem3d.step, pts: anem3d.pts }), vv: () => ({ key: vvKey, tpl: vvP && vvP.tpl, ...vvAnim.info(), cam: camera.position.toArray(), target: controls.target.toArray(), tween: !!tween }), vvShow, vvStop, deck: () => curDeck(), setDeck: (d) => { setDeck(d); renderInfo(); }, syncState, rewind: () => rewindSec, narr, narrInfo: () => ({ ...narr.info(), key: narrKey, cues: narrCues, seg: narrIdx, follow: followText, pill: !$("#narr-pill").hidden }), narrTimes, bm: () => ({ keys: bmNewest(), items: BM.items }), bmGo,  matSnap: () => JSON.stringify(Object.entries(A.organMeshes).map(([k, ms]) => [k, ms.map((x) => (x.material.isShaderMaterial ? 0 : [x.material.opacity, x.material.transparent, x.material.depthWrite])), A.organs[k].scale.toArray(), A.organs[k].position.toArray()])), simText: () => [...document.querySelectorAll('#sim-stage,#sim-time,#sim-exp')].map((e) => e.textContent), sim, startSim, stopSim, giOpacity: () => ["esophagus", "stomach", "smallIntestine", "largeIntestine", "rectum", "liver"].map((k) => [A.organMeshes[k][0].material.opacity, A.organMeshes[k][0].material.transparent]), stomachScale: () => A.organs.stomach.scale.toArray(), vocabAudio, getVocab: () => vocabList.map((x) => x.v.word), openSystem, closePanel, getAudioSrc: () => audio.currentSrc || audio.src, audio, setLang, setSex, getSex: () => sex, getMeshCount: () => allMeshes.length, setView, select, isolate, showAll, state, getLang: () => lang, organs: Object.keys(ORGANS), renderer };
