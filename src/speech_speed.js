// Speech-speed control: 0.7x / 0.85x / 1x for all narration and vocab/collocation audio (every language).
// playbackRate + defaultPlaybackRate, pitch preserved, choice remembered in localStorage, selected option highlighted.
const KEY = "ha3d.speechRate";
export const RATES = [0.7, 0.85, 1];
const LABEL = { en: "Speed", "zh-TW": "語速", id: "Kecepatan", ja: "速さ", fr: "Vitesse" };
let rate = (() => { const v = +(localStorage.getItem(KEY) || localStorage.getItem("ha3d.speed") || 1); return RATES.includes(v) ? v : 1; })();
const listeners = [];
export const speechRate = () => rate;
export function applyRate(a) {
  if (!a) return;
  try { a.preservesPitch = true; a.mozPreservesPitch = true; a.webkitPreservesPitch = true; } catch (e) {}
  a.defaultPlaybackRate = rate; a.playbackRate = rate;
}
export function onRateChange(fn) { listeners.push(fn); }
export function setRate(v) {
  v = +v; if (!RATES.includes(v)) return;
  rate = v; localStorage.setItem(KEY, String(v));
  allMedia().forEach(applyRate);
  paint(); listeners.forEach((fn) => fn(rate));
}
function paint() {
  document.querySelectorAll(".spd [data-rate]").forEach((b) => { const on = +b.dataset.rate === rate; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); });
}
export function speedHTML() {
  return '<span class="spd" role="group"><span class="spd-lbl"></span>' + RATES.map((r) => '<button type="button" class="spd-btn" data-rate="' + r + '" aria-pressed="false">' + r + "×</button>").join("") + "</span>";
}
export function localizeSpeed(lang) {
  document.querySelectorAll(".spd").forEach((g) => { const l = g.querySelector(".spd-lbl"); l.textContent = LABEL[lang] || LABEL.en; g.setAttribute("aria-label", l.textContent); g.title = l.textContent; });
}
// Detached Audio objects (new Audio(), not in the DOM) do not send "play" events to document,
// so wrap HTMLMediaElement.prototype.play: every element that starts playing is tracked and gets the current speed.
const tracked = new Set();
const origPlay = HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play = function () { tracked.add(this); applyRate(this); return origPlay.apply(this, arguments); };
function allMedia() { const s = new Set(tracked); document.querySelectorAll("audio,video").forEach((a) => s.add(a)); return s; }
document.addEventListener("play", (e) => { if (e.target instanceof HTMLMediaElement) { tracked.add(e.target); applyRate(e.target); } }, true);
// setting src / load() can reset playbackRate to defaultPlaybackRate; defaultPlaybackRate is ours, and re-apply on load
for (const ev of ["loadstart", "loadedmetadata", "loadeddata", "canplay"]) document.addEventListener(ev, (e) => { if (e.target instanceof HTMLMediaElement && tracked.has(e.target)) applyRate(e.target); }, true);
document.addEventListener("click", (e) => { const b = e.target.closest(".spd [data-rate]"); if (!b) return; e.stopPropagation(); setRate(b.dataset.rate); });
export function mountSpeed(host, where = "beforeend") { if (!host || host.querySelector(".spd")) return; host.insertAdjacentHTML(where, speedHTML()); paint(); }
export function initSpeed() { allMedia().forEach(applyRate); paint(); }
