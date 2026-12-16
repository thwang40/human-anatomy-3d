// Hemorrhoids & surgery: step-by-step animated explainer (overlay panel + SVG schematics + per-step narration).
import { HEM_UI, HEM_STEPS } from "./hemorrhoids_data.js";
import { hemSvg } from "./hemorrhoids_svg.js";
import { splitSentences } from "./narrseg.js";
import { plainJa, rubyJa } from "./vocab_beg.js";
import { applyRate, mountSpeed, localizeSpeed } from "./speech_speed.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = (s, l) => (l === "ja" ? rubyJa(s) : esc(s)).replace(/\*([^*]+)\*/g, '<b class="hm-term">$1</b>');
const plain = (s) => plainJa(s).replace(/\*/g, "");
const pad = (i) => String(i + 1).padStart(2, "0");

export function initHemorrhoids(ctx) {
  // ctx: { getLang(), onOpen(), onClose(), beforeOpen() }
  const root = document.createElement("section");
  root.id = "hem"; root.hidden = true; root.setAttribute("aria-live", "polite");
  document.body.appendChild(root);
  const audio = new Audio(); audio.preload = "auto"; applyRate(audio);
  let step = 0, playing = false, cues = null, active = false, raf = 0, advTimer = 0, token = 0, mini = false;
  const lang = () => ctx.getLang();
  const ui = (k) => { const v = HEM_UI[k][lang()] ?? HEM_UI[k].en; return lang() === "ja" ? rubyJa(v) : esc(v); };
  const uiPlain = (k) => plainJa(HEM_UI[k][lang()] ?? HEM_UI[k].en);

  function sentences(i) { const l = lang(); return splitSentences(HEM_STEPS[i].x[l] ?? HEM_STEPS[i].x.en, l); }

  function render() {
    const l = lang(), st = HEM_STEPS[step], n = HEM_STEPS.length;
    const chs = ["what", "treat", "surgery", "recovery"];
    root.classList.toggle("mini", mini);
    root.innerHTML =
      '<div class="hm-top"><b class="hm-title">🩺 ' + ui("title") + '</b><span class="hm-count">' + (step + 1) + " / " + n + "</span>" +
      '<span class="hm-tr"><button class="hm-btn" data-h="mini" title="' + esc(uiPlain(mini ? "hide3d" : "show3d")) + '">' + (mini ? "▣" : "▢") + ' 3D</button><button class="hm-btn" data-h="close" title="' + esc(uiPlain("close")) + '" aria-label="' + esc(uiPlain("close")) + '">✕</button></span></div>' +
      '<div class="hm-chs">' + chs.map((c) => '<button class="hm-ch' + (c === st.ch ? " on" : "") + '" data-ch="' + c + '">' + (l === "ja" ? rubyJa(HEM_UI.chapters[c][l]) : esc(HEM_UI.chapters[c][l] ?? HEM_UI.chapters[c].en)) + "</button>").join("") + "</div>" +
      '<div class="hm-body"><div class="hm-art" id="hem-art">' + hemSvg(st.art, l) + "</div>" +
      '<div class="hm-text"><h3 class="hm-st">' + (l === "ja" ? rubyJa(st.t[l]) : esc(st.t[l])) + '</h3><p class="hm-x" lang="' + l + '">' +
      sentences(step).map((s, k) => '<span class="hm-s" data-s="' + k + '">' + fmt(s, l) + "</span>").join(l === "ja" || l === "zh-TW" ? "" : " ") + "</p></div></div>" +
      '<div class="hm-ctl"><button class="hm-btn" data-h="prev" title="' + esc(uiPlain("prev")) + '" aria-label="' + esc(uiPlain("prev")) + '"' + (step === 0 ? " disabled" : "") + '>◀</button>' +
      '<button class="hm-btn main" data-h="play" title="' + esc(uiPlain(playing ? "pause" : "play")) + '" aria-label="' + esc(uiPlain(playing ? "pause" : "play")) + '">' + (playing ? "❚❚" : "▶") + "</button>" +
      '<button class="hm-btn" data-h="next" title="' + esc(uiPlain("next")) + '" aria-label="' + esc(uiPlain("next")) + '"' + (step === n - 1 ? " disabled" : "") + '>▶</button>' +
      '<button class="hm-btn snd" data-h="listen" title="' + esc(uiPlain("listen")) + '"><svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>' +
      '<span class="spd" data-spd-slot></span><div class="hm-dots">' + HEM_STEPS.map((s, i) => '<button class="hm-dot ch-' + s.ch + (i === step ? " on" : i < step ? " done" : "") + '" data-step="' + i + '" aria-label="' + (i + 1) + '"></button>').join("") + "</div></div>" +
      '<p class="hm-note">' + ui("note") + "</p>";
    mountSpeed(root.querySelector(".hm-ctl .spd")); localizeSpeed(l);
  }

  function highlight() {
    const spans = root.querySelectorAll(".hm-s"); if (!spans.length) return;
    let idx = -1;
    if (!audio.paused && cues) { const t = audio.currentTime; for (let k = 0; k < cues.length; k++) if (t >= cues[k] - 0.05) idx = k; }
    spans.forEach((s, k) => s.classList.toggle("on", k === idx));
  }
  function loop() { highlight(); if (!audio.paused) raf = requestAnimationFrame(loop); }
  audio.addEventListener("play", () => { cancelAnimationFrame(raf); loop(); });
  audio.addEventListener("pause", highlight);
  audio.addEventListener("ended", () => {
    highlight();
    if (playing && active) { advTimer = setTimeout(() => { if (playing && active) { if (step < HEM_STEPS.length - 1) go(step + 1, true); else { playing = false; render(); } } }, 1100); }
  });

  async function speak(i, autoplay) {
    const my = ++token, l = lang();
    clearTimeout(advTimer);
    audio.pause(); cues = null;
    if (!autoplay) return;
    const src = import.meta.env.BASE_URL + "audio/hem/" + l + "/s" + pad(i) + ".mp3" + (l === "id" ? "?v=pt1" : "?v=2");
    try {
      const r = await fetch(import.meta.env.BASE_URL + "audio/hem/cues.json?v=pt1"); const all = await r.json(); cues = all[l + "/s" + pad(i)] || null;
    } catch (e) { cues = null; }
    if (my !== token) return;
    audio.src = src;
    try { await audio.play(); } catch (e) { /* autoplay blocked: user can press play */ }
  }

  function go(i, keepPlaying = false) {
    step = Math.max(0, Math.min(HEM_STEPS.length - 1, i));
    if (!keepPlaying) { /* keep play state */ }
    render();
    ctx.onStep && ctx.onStep(step);
    speak(step, playing);
  }

  function open(i = 0) {
    ctx.beforeOpen && ctx.beforeOpen();
    active = true; root.hidden = false; mini = false; playing = false; step = i;
    document.body.classList.add("hem-on");
    if (window.innerWidth < 860) document.body.classList.remove("drawer-open");
    render(); ctx.onOpen && ctx.onOpen();
    ctx.onStep && ctx.onStep(step);
  }
  function close() {
    if (!active) return;
    active = false; playing = false; token++; clearTimeout(advTimer); audio.pause();
    root.hidden = true; document.body.classList.remove("hem-on");
    ctx.onClose && ctx.onClose();
  }
  root.addEventListener("click", (e) => {
    const d = e.target.closest("[data-step]"); if (d) { go(+d.dataset.step); return; }
    const c = e.target.closest("[data-ch]"); if (c) { go(HEM_STEPS.findIndex((s) => s.ch === c.dataset.ch)); return; }
    const b = e.target.closest("[data-h]"); if (!b) return;
    const h = b.dataset.h;
    if (h === "close") close();
    else if (h === "prev") go(step - 1);
    else if (h === "next") go(step + 1);
    else if (h === "play") { playing = !playing; render(); if (playing) speak(step, true); else { clearTimeout(advTimer); audio.pause(); } }
    else if (h === "listen") { playing = false; render(); speak(step, true); }
    else if (h === "mini") { mini = !mini; render(); ctx.onMini && ctx.onMini(mini); }
  });
  // launch buttons
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-hem]"); if (b) { if (active) close(); else open(0); } });
  return {
    open, close, render: () => { if (active) { render(); if (!audio.paused) speak(step, playing); } },
    stopAudio: () => { token++; audio.pause(); playing = false; },
    info: () => ({ active, step, playing, mini, paused: audio.paused, src: audio.src, t: audio.currentTime, cues }),
    steps: HEM_STEPS.length,
  };
}
