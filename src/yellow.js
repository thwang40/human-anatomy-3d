// Glaucoma & Macular Degeneration: step-by-step animated explainer.
import { YELLOW_UI, YELLOW_STEPS } from "./yellow_data.js";
import { yellowSvg, fitYellowSvg } from "./yellow_svg.js";
import { splitSentences } from "./narrseg.js";
import { plainJa, rubyJa } from "./vocab_beg.js";
import { applyRate, mountSpeed, localizeSpeed } from "./speech_speed.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = (s, l) => (l === "ja" ? rubyJa(s) : esc(s)).replace(/\*([^*]+)\*/g, '<b class="hm-term">$1</b>');
const pad = (i) => String(i + 1).padStart(2, "0");

export function initYellow(ctx) {
  const root = document.createElement("section");
  root.id = "yellow"; root.className = "topic-panel"; root.hidden = true; root.setAttribute("aria-live", "polite");
  document.body.appendChild(root);
  const audio = new Audio(); audio.preload = "auto"; applyRate(audio);
  let step = 0, playing = false, cues = null, active = false, raf = 0, advTimer = 0, token = 0, mini = false;
  const lang = () => ctx.getLang();
  const ui = (k) => { const v = YELLOW_UI[k][lang()] ?? YELLOW_UI[k].en; return lang() === "ja" ? rubyJa(v) : esc(v); };
  const uiPlain = (k) => plainJa(YELLOW_UI[k][lang()] ?? YELLOW_UI[k].en);

  function sentences(i) { const l = lang(); return splitSentences(YELLOW_STEPS[i].x[l] ?? YELLOW_STEPS[i].x.en, l); }

  function render() {
    const l = lang(), st = YELLOW_STEPS[step], n = YELLOW_STEPS.length;
    const chs = [1, 2, 3, 4];
    root.classList.toggle("mini", mini);
    root.innerHTML =
      '<div class="hm-top"><b class="hm-title">🟡 ' + ui("title") + '</b><span class="hm-count">' + (step + 1) + " / " + n + "</span>" +
      '<span class="hm-tr"><button class="hm-btn" data-c="mini" title="' + esc(uiPlain(mini ? "hide3d" : "show3d")) + '">' + (mini ? "▣" : "▢") + ' 3D</button><button class="hm-btn" data-c="close" title="' + esc(uiPlain("close")) + '" aria-label="' + esc(uiPlain("close")) + '">✕</button></span></div>' +
      '<div class="hm-chs">' + chs.map((c) => '<button class="hm-ch' + (c === st.ch ? " on" : "") + '" data-ch="' + c + '">' + (l === "ja" ? rubyJa(YELLOW_UI.chapters[c][l]) : esc(YELLOW_UI.chapters[c][l] ?? YELLOW_UI.chapters[c].en)) + "</button>").join("") + "</div>" +
      '<div class="hm-body"><div class="hm-art" id="yellow-art">' + yellowSvg(st.key, l) + "</div>" +
      '<div class="hm-text"><h3 class="hm-st">' + (l === "ja" ? rubyJa(st.t[l]) : esc(st.t[l])) + '</h3><p class="hm-x" lang="' + l + '">' +
      sentences(step).map((s, i) => '<span class="ns" data-s="' + i + '">' + fmt(s, l) + "</span>").join(" ") + "</p></div></div>" +
      '<div class="hm-dots">' + YELLOW_STEPS.map((_, i) => '<button class="hm-dot' + (i === step ? " on" : i < step ? " done" : "") + '" data-i="' + i + '" aria-label="step ' + (i + 1) + '"></button>').join("") + "</div>" +
      '<div class="hm-ctrl"><button class="hm-btn" data-c="prev"' + (step ? "" : " disabled") + ">◀ " + ui("prev") + "</button>" +
      '<button class="hm-btn main" data-c="play">' + (playing ? "⏸ " + ui("pause") : "▶ " + ui("play")) + "</button>" +
      '<button class="hm-btn" data-c="next"' + (step < n - 1 ? "" : " disabled") + ">" + ui("next") + ' ▶</button><span class="yellow-spd-slot"></span></div>';
    fitYellowSvg(root);
    if (document.fonts && document.fonts.status !== "loaded") {
      const svg = root.querySelector(".yellow-svg");
      document.fonts.ready.then(() => { if (svg && svg.isConnected) fitYellowSvg(root); });
    }
    mountSpeed(root.querySelector(".yellow-spd-slot"));
  }

  function clearHi() { root.querySelectorAll(".ns.on").forEach((e) => e.classList.remove("on")); }
  function hi(idx) {
    const els = root.querySelectorAll(".ns");
    els.forEach((e, i) => e.classList.toggle("on", i === idx));
    const el = els[idx];
    if (el) el.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  async function loadCues() {
    if (cues) return cues;
    try { const r = await fetch(import.meta.env.BASE_URL + "audio/yellow/cues.json"); if (r.ok) cues = await r.json(); } catch {}
    return cues || {};
  }

  function tick() {
    if (!active) return;
    if (!audio.paused) {
      const key = lang() + "/s" + pad(step);
      const arr = cues?.[key];
      if (arr && arr.length) {
        const t = audio.currentTime;
        let idx = -1;
        for (let i = 0; i < arr.length; i++) if (t >= arr[i] - 0.08) idx = i;
        hi(idx);
      }
    }
    raf = requestAnimationFrame(tick);
  }

  async function speak(i, auto) {
    const my = ++token;
    clearTimeout(advTimer); advTimer = 0;
    audio.pause(); clearHi();
    await loadCues();
    if (my !== token || !active) return;
    const l = lang();
    audio.src = import.meta.env.BASE_URL + "audio/yellow/" + l + "/s" + pad(i) + ".mp3" + (l === "id" ? "?v=pt1" : "");
    applyRate(audio);
    try { await audio.play(); } catch { if (auto) { playing = false; render(); } }
  }

  audio.addEventListener("ended", () => {
    clearHi();
    if (!playing || !active) return;
    if (step < YELLOW_STEPS.length - 1) {
      advTimer = setTimeout(() => { if (!playing || !active) return; step++; render(); ctx.onStep && ctx.onStep(step); speak(step, true); }, 900);
    } else { playing = false; render(); }
  });

  function go(i) {
    const n = YELLOW_STEPS.length;
    step = Math.max(0, Math.min(n - 1, i));
    clearTimeout(advTimer); audio.pause(); clearHi();
    render();
    ctx.onStep && ctx.onStep(step);
    if (playing) speak(step, true);
  }

  function open(i = 0) {
    ctx.beforeOpen && ctx.beforeOpen();
    active = true; root.hidden = false; mini = false; playing = false; step = Math.max(0, Math.min(YELLOW_STEPS.length - 1, i));
    document.body.classList.add("yellow-on");
    render();
    ctx.onOpen && ctx.onOpen(step);
    ctx.onStep && ctx.onStep(step);
    cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }

  function close() {
    if (!active) return;
    active = false; playing = false; token++; clearTimeout(advTimer); audio.pause();
    cancelAnimationFrame(raf); root.hidden = true; document.body.classList.remove("yellow-on");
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
    else if (b.dataset.i != null) go(+b.dataset.i);
    else if (+b.dataset.ch) { const idx = YELLOW_STEPS.findIndex((s) => s.ch === +b.dataset.ch); if (idx >= 0) go(idx); }
  });

  document.addEventListener("click", (e) => { if (e.target.closest("[data-yellow]")) { document.body.classList.remove("drawer-open"); open(0); } });

  return {
    open, close, go,
    onLang: () => { localizeSpeed(); if (!active) return; render(); if (playing || !audio.paused) speak(step, true); },
    stopAudio: () => { token++; audio.pause(); playing = false; },
    info: () => ({ active, step, playing, mini, paused: audio.paused, src: audio.src, t: audio.currentTime, cues }),
  };
}
