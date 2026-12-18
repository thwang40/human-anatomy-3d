// Colonoscopy, Polyps & Colorectal Cancer: step-by-step animated explainer (overlay panel + SVG + 5-lang narration).
import { COLON_UI, COLON_STEPS } from "./colon_data.js";
import { colonSvg } from "./colon_svg.js";
import { splitSentences } from "./narrseg.js";
import { plainJa, rubyJa } from "./vocab_beg.js";
import { applyRate, mountSpeed, localizeSpeed } from "./speech_speed.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = (s, l) => (l === "ja" ? rubyJa(s) : esc(s)).replace(/\*([^*]+)\*/g, '<b class="hm-term">$1</b>');
const pad = (i) => String(i + 1).padStart(2, "0");

export function initColon(ctx) {
  const root = document.createElement("section");
  root.id = "col"; root.className = "topic-panel"; root.hidden = true; root.setAttribute("aria-live", "polite");
  document.body.appendChild(root);
  const audio = new Audio(); audio.preload = "auto"; applyRate(audio);
  let step = 0, playing = false, cues = null, active = false, raf = 0, advTimer = 0, token = 0, mini = false;
  const lang = () => ctx.getLang();
  const ui = (k) => { const v = COLON_UI[k][lang()] ?? COLON_UI[k].en; return lang() === "ja" ? rubyJa(v) : esc(v); };
  const uiPlain = (k) => plainJa(COLON_UI[k][lang()] ?? COLON_UI[k].en);

  function sentences(i) { const l = lang(); return splitSentences(COLON_STEPS[i].x[l] ?? COLON_STEPS[i].x.en, l); }

  function render() {
    const l = lang(), st = COLON_STEPS[step], n = COLON_STEPS.length;
    const chs = ["scope", "polyp", "cancer", "care"];
    root.classList.toggle("mini", mini);
    root.innerHTML =
      '<div class="hm-top"><b class="hm-title">🔬 ' + ui("title") + '</b><span class="hm-count">' + (step + 1) + " / " + n + "</span>" +
      '<span class="hm-tr"><button class="hm-btn" data-c="mini" title="' + esc(uiPlain(mini ? "hide3d" : "show3d")) + '">' + (mini ? "▣" : "▢") + ' 3D</button><button class="hm-btn" data-c="close" title="' + esc(uiPlain("close")) + '" aria-label="' + esc(uiPlain("close")) + '">✕</button></span></div>' +
      '<div class="hm-chs">' + chs.map((c) => '<button class="hm-ch' + (c === st.ch ? " on" : "") + '" data-ch="' + c + '">' + (l === "ja" ? rubyJa(COLON_UI.chapters[c][l]) : esc(COLON_UI.chapters[c][l] ?? COLON_UI.chapters[c].en)) + "</button>").join("") + "</div>" +
      '<div class="hm-body"><div class="hm-art" id="col-art">' + colonSvg(st.art, l) + "</div>" +
      '<div class="hm-text"><h3 class="hm-st">' + (l === "ja" ? rubyJa(st.t[l]) : esc(st.t[l])) + '</h3><p class="hm-x" lang="' + l + '">' +
      sentences(step).map((s, k) => '<span class="hm-s" data-s="' + k + '">' + fmt(s, l) + "</span>").join(l === "ja" || l === "zh-TW" ? "" : " ") + "</p></div></div>" +
      '<div class="hm-ctl"><button class="hm-btn" data-c="prev" title="' + esc(uiPlain("prev")) + '" aria-label="' + esc(uiPlain("prev")) + '"' + (step === 0 ? " disabled" : "") + '>◀</button>' +
      '<button class="hm-btn main" data-c="play" title="' + esc(uiPlain(playing ? "pause" : "play")) + '" aria-label="' + esc(uiPlain(playing ? "pause" : "play")) + '">' + (playing ? "❚❚" : "▶") + "</button>" +
      '<button class="hm-btn" data-c="next" title="' + esc(uiPlain("next")) + '" aria-label="' + esc(uiPlain("next")) + '"' + (step === n - 1 ? " disabled" : "") + '>▶</button>' +
      '<button class="hm-btn snd" data-c="listen" title="' + esc(uiPlain("listen")) + '"><svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>' +
      '<span class="spd" data-spd-slot></span>' +
      '<div class="hm-dots">' + COLON_STEPS.map((_, k) => '<button class="hm-dot' + (k === step ? " on" : k < step ? " done" : "") + '" data-i="' + k + '" aria-label="' + (k + 1) + '"></button>').join("") + "</div></div>";
    mountSpeed(root.querySelector(".hm-ctl [data-spd-slot]"));
    localizeSpeed(l);
  }

  function tick() {
    if (!active) return;
    let idx = -1;
    if (!audio.paused && cues) { const t = audio.currentTime; for (let k = 0; k < cues.length; k++) if (t >= cues[k] - 0.05) idx = k; }
    root.querySelectorAll(".hm-s").forEach((el, k) => el.classList.toggle("on", k === idx));
    raf = requestAnimationFrame(tick);
  }

  audio.addEventListener("ended", () => {
    root.querySelectorAll(".hm-s").forEach((el) => el.classList.remove("on"));
    if (playing && active) {
      advTimer = setTimeout(() => {
        if (playing && active) {
          if (step < COLON_STEPS.length - 1) go(step + 1, true);
          else { playing = false; render(); }
        }
      }, 1100);
    }
  });

  async function speak(i, autoplay) {
    const my = ++token, l = lang();
    clearTimeout(advTimer);
    audio.pause(); cues = null;
    if (!autoplay) return;
    const src = import.meta.env.BASE_URL + "audio/colon/" + l + "/s" + pad(i) + ".mp3" + (l === "id" ? "?v=pt1" : "?v=c1");
    try {
      const r = await fetch(import.meta.env.BASE_URL + "audio/colon/cues.json?v=c1");
      const all = await r.json();
      cues = all[l + "/s" + pad(i)] || null;
    } catch (e) { cues = null; }
    if (my !== token) return;
    audio.src = src; applyRate(audio);
    try { await audio.play(); } catch (e) { /* autoplay blocked */ }
  }

  function go(i, keepPlaying = false) {
    step = Math.max(0, Math.min(COLON_STEPS.length - 1, i));
    render();
    ctx.onStep && ctx.onStep(step);
    speak(step, playing);
  }

  function open(i = 0) {
    ctx.beforeOpen && ctx.beforeOpen();
    active = true; root.hidden = false; mini = false; playing = false; step = i;
    document.body.classList.add("col-on");
    render();
    ctx.onOpen && ctx.onOpen();
    ctx.onStep && ctx.onStep(step);
    cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }

  function close() {
    if (!active) return;
    active = false; playing = false; token++; clearTimeout(advTimer); audio.pause();
    cancelAnimationFrame(raf); root.hidden = true; document.body.classList.remove("col-on");
    ctx.onClose && ctx.onClose();
  }

  root.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const h = b.dataset.c;
    if (h === "close") close();
    else if (h === "mini") { mini = !mini; render(); ctx.onMini && ctx.onMini(mini); }
    else if (h === "prev") go(step - 1);
    else if (h === "next") go(step + 1);
    else if (h === "play") { playing = !playing; render(); if (playing) speak(step, true); else { clearTimeout(advTimer); audio.pause(); } }
    else if (h === "listen") { playing = false; render(); speak(step, true); }
    else if (b.dataset.i != null) go(+b.dataset.i);
    else if (b.dataset.ch) { const idx = COLON_STEPS.findIndex((s) => s.ch === b.dataset.ch); if (idx >= 0) go(idx); }
  });

  document.addEventListener("click", (e) => { if (e.target.closest("[data-col]")) open(0); });

  return {
    open, close, go,
    onLang: () => { if (!active) return; render(); if (playing || !audio.paused) speak(step, true); },
    stopAudio: () => { token++; audio.pause(); playing = false; },
    info: () => ({ active, step, playing, mini, paused: audio.paused, src: audio.src, t: audio.currentTime, cues }),
  };
}
