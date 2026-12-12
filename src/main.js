import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { buildAnatomy } from "./anatomy.js";
import { LANGS, UI, SYSTEMS, ORGANS, SYSTEM_ORGANS } from "./i18n.js";
import "./style.css";

const LS_KEY = "ha3d.lang", SEX_KEY = "ha3d.sex";
let sex = localStorage.getItem(SEX_KEY) === "female" ? "female" : "male";
const $ = (s) => document.querySelector(s);
let lang = localStorage.getItem(LS_KEY);
if (!LANGS.some((l) => l.code === lang)) lang = "en";
const t = (k) => UI[k]?.[lang] ?? UI[k]?.en ?? k;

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
const [meta, indexBuf, maleBuf, femaleBuf] = await Promise.all([
  fetch(BASE + "models/body-meta.json").then((r) => r.json()),
  fetch(BASE + "models/body-index.bin").then((r) => r.arrayBuffer()),
  fetch(BASE + "models/body-male.bin").then((r) => r.arrayBuffer()),
  fetch(BASE + "models/body-female.bin").then((r) => r.arrayBuffer()),
]);
const BODIES = {
  male: { pos: new Float32Array(maleBuf), index: new Uint32Array(indexBuf), J: meta.male.joints, sex: "male", height: meta.male.height },
  female: { pos: new Float32Array(femaleBuf), index: new Uint32Array(indexBuf), J: meta.female.joints, sex: "female", height: meta.female.height },
};
let A = null, allMeshes = [];
function disposeTree(o) { o.traverse((m) => { if (m.isMesh) { m.geometry.dispose(); } }); }
function buildBody() {
  if (A) { scene.remove(A.root); disposeTree(A.root); }
  A = buildAnatomy(BODIES[sex]);
  A.shellMat.uniforms.uOpacity.value = state.shell;
  scene.add(A.root);
  allMeshes = Object.values(A.organMeshes).flat();
}

// ---------- State ----------
const state = {
  sys: Object.fromEntries(Object.keys(SYSTEMS).map((s) => [s, true])),
  organ: Object.fromEntries(Object.keys(ORGANS).map((o) => [o, true])),
  isolated: null, selected: null, heartbeat: true, autoRotate: false, shell: 0.3,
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
  if (state.selected) setHighlight(state.selected, false);
  state.selected = organ;
  if (organ) setHighlight(organ, true);
  renderInfo();
}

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
  setView(currentView, 700);
}
function setLang(code) {
  if (!LANGS.some((l) => l.code === code)) return;
  lang = code; localStorage.setItem(LS_KEY, code);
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
}
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function buildSidebar() {
  const list = $("#system-list");
  list.innerHTML = Object.entries(SYSTEMS).map(([s, d]) => {
    const organs = SYSTEM_ORGANS[s].filter((o) => !ORGANS[o].sex || ORGANS[o].sex === sex);
    return '<li class="sys" data-sys="' + s + '">' +
      '<div class="sys-row">' +
      '<button class="caret" data-act="expand" aria-label="expand">' + (state.expanded[s] ? "▾" : "▸") + "</button>" +
      '<label class="chk"><input type="checkbox" data-act="sys"' + (state.sys[s] ? " checked" : "") + '><span class="dot" style="background:' + d.color + '"></span><span class="nm">' + esc(d.name[lang]) + '</span></label>' +
      '<span class="count">' + organs.length + "</span>" +
      '<button class="iso" data-act="iso-sys">' + esc(t("isolate")) + "</button></div>" +
      '<ul class="organs"' + (state.expanded[s] ? "" : " hidden") + ">" +
      organs.map((o) => '<li class="org" data-org="' + o + '"><label class="chk"><input type="checkbox" data-act="org"' + (state.organ[o] ? " checked" : "") + '><span class="nm">' + esc(ORGANS[o].name[lang]) + '</span></label><button class="iso sm" data-act="iso-org">' + esc(t("isolate")) + '</button><button class="info-btn" data-act="info" aria-label="info">i</button></li>').join("") +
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
  if (type === "org") select(k);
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
$("#info-close").onclick = () => select(null);
$("#info-focus").onclick = () => state.selected && frameObjects([A.organs[state.selected]]);

function renderInfo() {
  const p = $("#info");
  const o = state.selected && ORGANS[state.selected];
  if (!o) { p.hidden = true; return; }
  const s = SYSTEMS[o.system];
  p.hidden = false;
  $("#info-name").textContent = o.name[lang];
  $("#info-sys").innerHTML = '<span class="dot" style="background:' + s.color + '"></span>' + esc(t("system")) + ": " + esc(s.name[lang]);
  $("#info-fn").textContent = o.fn[lang];
  $("#info-sysfn").textContent = s.fn[lang];
  $("#info-facts").innerHTML = s.facts.map((f) => "<li>" + esc(f[lang]) + "</li>").join("");
}

buildBody();
// ---------- Resize / loop ----------
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
window.addEventListener("resize", resize);
resize();
const v0 = views().full; camera.position.set(...v0.pos); controls.target.set(...v0.target);
setView("full", 1);
if (window.innerWidth < 860) document.body.classList.remove("drawer-open"); else document.body.classList.add("drawer-open");

const clock = new THREE.Clock();
function frame() {
  const now = performance.now(), et = clock.getElapsedTime();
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

// Hooks for automated checks
window.__anatomy = { setLang, setSex, getSex: () => sex, getMeshCount: () => allMeshes.length, setView, select, isolate, showAll, state, getLang: () => lang, organs: Object.keys(ORGANS), renderer };
