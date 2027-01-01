// Vocabulary cards for the Stroke topic (exact 2-step .vcard UX).
import { UI4 } from "./vocab.js";
import { VV_UI } from "./vocab_visual.js";
import { plainJa, rubyJa } from "./vocab_beg.js";
import { STROKE_VOCAB_DECKS, STROKEV_UI } from "./stroke_vocab_data.js";
import { applyRate, mountSpeed, localizeSpeed } from "./speech_speed.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function initStrokeVocab(getLang) {
  const lang = () => getLang() || "en";
  const L = (o) => { const l = lang(), v = o[l] ?? o.en; return l === "ja" ? rubyJa(v) : esc(v); };
  const Lp = (o) => plainJa(o[lang()] ?? o.en);
  const u4 = (k) => esc(UI4[k][lang()] ?? UI4[k].en);
  const vt = (k) => esc(VV_UI[k][lang()] ?? VV_UI[k].en);
  let deck = null, revealAll = false, open = false;
  const defDeck = () => (lang() === "id" ? "id" : lang() === "ja" ? "ja" : "en");

  const panel = document.createElement("section");
  panel.id = "stroke-vocab"; panel.className = "hv-panel"; panel.hidden = true; panel.setAttribute("aria-live", "polite");
  document.body.appendChild(panel);

  const audio = new Audio(); audio.preload = "none"; applyRate(audio);
  function mark(id) { panel.querySelectorAll(".vplay").forEach((b) => b.classList.toggle("on", b.dataset.play === id)); }
  audio.addEventListener("ended", () => mark(null));

  function play(id, text) {
    if (audio.dataset.id === id && !audio.paused) { audio.pause(); mark(null); return; }
    const dir = /^st(id|ja)-\d+-c\d+$/.test(id) ? (id.startsWith("stid-") ? "colloc-id/" : "colloc-ja/")
      : id.startsWith("stid-") ? "vocab-id/"
      : id.startsWith("stja-") ? "vocab-ja/"
      : "vocab/";
    audio.dataset.id = id;
    audio.src = import.meta.env.BASE_URL + "audio/" + dir + id + ".mp3" + (dir === "vocab-id/" || dir === "colloc-id/" ? "?v=pt1" : "");
    applyRate(audio); mark(id);
    audio.play().catch(() => {
      if (!window.speechSynthesis) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      applyRate(u);
      u.lang = id.startsWith("stid-") ? "id-ID" : id.startsWith("stja-") ? "ja-JP" : "en-US";
      u.onend = () => mark(null);
      speechSynthesis.speak(u);
    });
  }

  function copyText(text, btn) {
    const ok = () => { const o = btn.textContent; btn.textContent = "✓"; btn.classList.add("ok"); setTimeout(() => { btn.textContent = o; btn.classList.remove("ok"); }, 1100); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok).catch(() => {});
    else { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); ok(); } catch {} ta.remove(); }
  }

  function begStep(x, st) { x.dataset.step = String(st); const tr = x.querySelector(".vtr-en"), h = x.querySelector(".ven-hint"); if (tr) tr.hidden = st !== 2; if (h) h.hidden = st === 2; }

  function collocBlock(v, boldId) {
    const list = v.colloc || []; if (!list.length) return "";
    const rows = list.map((c) => {
      const shown = v.deck === "id" ? boldId(c.text) : c.html;
      return '<div class="vcol-row"><button class="vplay sm" data-play="' + c.key + '" data-text="' + esc(c.text) + '" title="' + u4("playSentence") + '" aria-label="' + u4("playSentence") + '">🔊</button>' +
        '<div class="vcol-tx"><div class="vcol-ph">' + shown + '<span class="vcol-dom ' + c.dom + '">' + vt("dom_" + c.dom) + '</span></div><div class="vcol-en">' + esc(c.en) + '</div></div>' +
        '<button class="vcopy" data-copy="' + esc(c.text) + '" title="' + u4("copy") + '" aria-label="' + u4("copy") + '">📋</button></div>';
    }).join("");
    return '<div class="vcol"><button class="vcol-btn" data-act="colloc" aria-expanded="false"><span class="vcol-sign">＋</span> ' + vt("colloc") + " (" + list.length + ')</button><div class="vcol-list" hidden>' + rows + "</div></div>";
  }

  const num = (n) => '<span class="hv-num">' + n + "</span>";

  function begCard(v) {
    const sl = v.key, boldId = (s) => esc(s).replace(new RegExp("\\b(" + reEsc(v.word) + "[a-z]*)", "gi"), "<b>$1</b>");
    return '<div class="vcard beg ' + v.deck + '" id="stvc-' + sl + '"><div class="vrow">' + num(v.num) + '<button class="vplay" data-play="' + sl + '-word" data-text="' + esc(v.word) + '" title="' + u4("playWord") + '" aria-label="' + u4("playWord") + '">🔊</button>' +
      '<div class="vmeta"><span class="vword">' + v.html + '</span><span class="vipa">' + esc(v.sub) + '</span></div>' +
      '<button class="vbtn" data-act="mean">' + u4(revealAll ? "hideMeaning" : "showMeaning") + '</button></div>' +
      '<div class="vmean"' + (revealAll ? "" : " hidden") + '><span class="vtr-en">' + esc(v.en) + "</span></div>" +
      v.ex.map((e, i) => '<div class="vex"><button class="vplay sm" data-play="' + sl + "-ex" + (i + 1) + '" data-text="' + esc(e[0]) + '" title="' + u4("playSentence") + '" aria-label="' + u4("playSentence") + '">🔊</button>' +
        '<div class="vex-body"><button class="vrev" data-act="reveal"' + (revealAll ? " hidden" : "") + ">" + u4("listenFirst") + "</button>" +
        '<div class="vtext" data-act="step" data-step="' + (revealAll ? "2" : "1") + '"' + (revealAll ? "" : " hidden") + '><div class="ven-row"><div class="ven">' + (v.deck === "id" ? boldId(e[0]) : e[3]) + '</div><button class="vcopy" data-copy="' + esc(e[0]) + '" title="' + u4("copy") + '" aria-label="' + u4("copy") + '">📋</button></div><div class="ven-hint"' + (revealAll ? " hidden" : "") + ">" + u4("tapEn") + '</div><div class="vtr vtr-en"' + (revealAll ? "" : " hidden") + ">" + esc(e[2]) + "</div></div></div></div>").join("") +
      collocBlock(v, boldId) + "</div>";
  }

  function enCard(v) {
    const sl = v.key, l = lang(), trI = { "zh-TW": 2, id: 3, ja: 4, fr: 5 }[l] ?? -1;
    const mean = l === "en" ? esc(v.meaning.en) : (l === "zh-TW" ? esc(v.zh) + " — " + esc(v.meaning.en) : esc(v.meaning.en));
    return '<div class="vcard" id="stvc-' + sl + '"><div class="vrow">' + num(v.num) + '<button class="vplay" data-play="' + sl + '-word" data-text="' + esc(v.word) + '" title="' + u4("playWord") + '" aria-label="' + u4("playWord") + '">🔊</button>' +
      '<div class="vmeta"><span class="vword">' + esc(v.word) + '</span><span class="vipa">' + esc(v.ipa) + " · " + esc(v.pos) + '</span></div>' +
      '<button class="vbtn" data-act="mean">' + u4(revealAll ? "hideMeaning" : "showMeaning") + '</button></div>' +
      '<div class="vmean"' + (revealAll ? "" : " hidden") + ">" + mean + "</div>" +
      v.ex.map((e, i) => {
        const hi = esc(e[0]).replace(new RegExp("\\b(" + v.match + ")\\b", "gi"), "<b>$1</b>");
        const tr = trI >= 0 && e[trI] ? '<div class="vtr">' + (l === "ja" ? rubyJa(e[trI]) : esc(e[trI])) + "</div>" : (e[1] ? '<div class="vtr">' + esc(e[1]) + "</div>" : "");
        return '<div class="vex"><button class="vplay sm" data-play="' + sl + "-ex" + (i + 1) + '" data-text="' + esc(e[0]) + '" title="' + u4("playSentence") + '" aria-label="' + u4("playSentence") + '">🔊</button>' +
          '<div class="vex-body"><button class="vrev" data-act="reveal"' + (revealAll ? " hidden" : "") + ">" + u4("listenFirst") + "</button>" +
          '<div class="vtext" data-act="hide"' + (revealAll ? "" : " hidden") + '><div class="ven-row"><div class="ven">' + hi + '</div><button class="vcopy" data-copy="' + esc(e[0]) + '" title="' + u4("copy") + '" aria-label="' + u4("copy") + '">📋</button></div>' + tr + "</div></div></div>";
      }).join("") + "</div>";
  }

  function render() {
    const dk = deck || defDeck();
    const pills = '<div class="vdeck" role="tablist">' + [["en", "EN", "B2–C1"], ["id", "ID", "A1–A2"], ["ja", "JA", "N5"]].map(([d, a, lv]) => '<button class="vdk' + (d === dk ? " on" : "") + '" role="tab" aria-selected="' + (d === dk) + '" data-deck="' + d + '"><b>' + a + "</b><span>" + esc(lv) + "</span></button>").join("") + "</div>";
    let body = "", lastLevel = 0;
    for (const v of STROKE_VOCAB_DECKS[dk]) {
      if (dk === "id" && v.level !== lastLevel) { lastLevel = v.level; body += '<div class="hv-sec">' + L(v.level === 1 ? STROKEV_UI.basic : STROKEV_UI.mid) + "</div>"; }
      body += dk === "en" ? enCard(v) : begCard(v);
    }
    const keep = panel.scrollTop;
    panel.innerHTML = '<div class="hv-top"><button class="hm-btn" data-hv="back" title="' + esc(Lp(STROKEV_UI.back)) + '">◀ ' + L(STROKEV_UI.back) + '</button><b class="hv-title">📚 ' + L(STROKEV_UI.title) + '</b><button class="hm-btn" data-hv="close" aria-label="close">✕</button></div>' +
      '<div class="vocab-head"><h4>' + u4("vocabTitle") + '</h4><button class="btn sm ghost" data-act="all">' + u4(revealAll ? "hideAll" : "showAll") + "</button></div>" + pills +
      '<p class="vhint">' + u4("hint") + "</p>" + body;
    mountSpeed(panel.querySelector(".hv-top"), "beforeend");
    const cb = panel.querySelector('[data-hv="close"]'); const sp = panel.querySelector(".hv-top .spd"); if (cb && sp) cb.before(sp);
    localizeSpeed(lang());
    panel.scrollTop = keep;
  }

  function show() { open = true; render(); panel.hidden = false; panel.scrollTop = 0; document.body.classList.add("hv-on"); }
  function hide() { if (!open) return; open = false; panel.hidden = true; audio.pause(); document.body.classList.remove("hv-on"); }

  panel.addEventListener("click", (e) => {
    const hv = e.target.closest("[data-hv]");
    if (hv) { hide(); return; }
    const cp = e.target.closest("[data-copy]"); if (cp) { copyText(cp.dataset.copy, cp); return; }
    const pb = e.target.closest("[data-play]"); if (pb) { play(pb.dataset.play, pb.dataset.text); return; }
    const dk = e.target.closest("[data-deck]"); if (dk) { if (dk.dataset.deck !== (deck || defDeck())) { audio.pause(); deck = dk.dataset.deck; render(); panel.scrollTop = 0; } return; }
    const a = e.target.closest("[data-act]"); if (!a) return;
    const card = a.closest(".vcard");
    if (a.dataset.act === "all") { revealAll = !revealAll; render(); }
    else if (a.dataset.act === "colloc") { const l = a.nextElementSibling; l.hidden = !l.hidden; a.setAttribute("aria-expanded", String(!l.hidden)); a.querySelector(".vcol-sign").textContent = l.hidden ? "＋" : "－"; a.classList.toggle("on", !l.hidden); }
    else if (a.dataset.act === "mean") { const m = card.querySelector(".vmean"); m.hidden = !m.hidden; const k = m.hidden ? "showMeaning" : "hideMeaning"; a.textContent = UI4[k][lang()] ?? UI4[k].en; }
    else if (a.dataset.act === "reveal") { a.hidden = true; const x = a.nextElementSibling; x.hidden = false; if (x.dataset.step) begStep(x, 1); }
    else if (a.dataset.act === "step") { if (String(window.getSelection ? getSelection() : "").trim()) return; const st = +a.dataset.step; if (st === 1) begStep(a, 2); else { a.hidden = true; a.previousElementSibling.hidden = false; begStep(a, 1); } }
    else if (a.dataset.act === "hide") { if (String(window.getSelection ? getSelection() : "").trim()) return; a.hidden = true; a.previousElementSibling.hidden = false; }
  });

  let lastLang = null;
  function inject() {
    const lv = document.getElementById("stroke"); if (!lv) return;
    if (lv.hidden) { hide(); return; }
    if (lastLang !== null && lastLang !== lang() && open) render();
    lastLang = lang();
    const tr = lv.querySelector(".hm-tr"); if (!tr || tr.querySelector("[data-stv-open]")) return;
    const b = document.createElement("button");
    b.className = "hm-btn hv-open"; b.dataset.stvOpen = "1"; b.type = "button";
    b.innerHTML = "📚 " + L(STROKEV_UI.btn); b.title = Lp(STROKEV_UI.title);
    b.addEventListener("click", (e) => { e.stopPropagation(); if (open) hide(); else show(); });
    tr.insertBefore(b, tr.firstChild);
  }
  const mo = new MutationObserver(() => inject());
  const start = () => { const lv = document.getElementById("stroke"); if (!lv) { setTimeout(start, 300); return; } mo.observe(lv, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] }); inject(); };
  start();
  return { show, hide };
}
