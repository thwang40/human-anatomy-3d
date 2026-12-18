// Diabetes & Prediabetes vocabulary panel (EN B2–C1, ID beginner + lower-intermediate, JA N5/N4).
// Injects a "📚 Words" button into #dm, keeps audio keys separate, and syncs with global speech speed.
import { DM_VOCAB_DECKS, DV_UI } from "./dm_vocab_data.js";
import { UI4 } from "./vocab.js";
import { VV_UI } from "./vocab_visual.js";
import { plainJa, rubyJa } from "./vocab_beg.js";
import { applyRate, mountSpeed, localizeSpeed } from "./speech_speed.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const HL = (s, rx) => {
  if (!rx) return esc(s);
  return esc(s).replace(new RegExp("\\b(" + rx + ")\\b", "gi"), '<mark class="vh">$1</mark>');
};
const DECK_LBL = { en: "EN", id: "ID", ja: "JA" };
const COLLOC_UI = { btn: { en: "Common phrases", "zh-TW": "常用搭配", id: "Frasa umum", ja: "よく使う表現", fr: "Expressions" } };

export function initDmVocab(lang) {
  const panel = document.createElement("section");
  panel.id = "dm-vocab"; panel.className = "vocab"; panel.hidden = true;
  document.body.appendChild(panel);

  const audio = new Audio(); audio.preload = "none"; applyRate(audio);
  let open = false, deck = null, revealAll = false;

  const L = (o) => { const l = lang(), v = o[l] ?? o.en; return l === "ja" ? rubyJa(v) : esc(v); };
  const Lp = (o) => plainJa(o[lang()] ?? o.en);
  const u4 = (k) => { const l = lang(), v = UI4[k][l] ?? UI4[k].en; return l === "ja" ? rubyJa(v) : esc(v); };
  const defDeck = () => { const l = lang(); return l === "id" || l === "ja" ? l : "en"; };

  function mark(id) { panel.querySelectorAll(".vplay").forEach((b) => b.classList.toggle("on", b.dataset.play === id)); }
  audio.addEventListener("ended", () => mark(null));

  function play(id, text) {
    if (audio.dataset.id === id && !audio.paused) { audio.pause(); mark(null); return; }
    const dir = /^d(id|ja)-\d+-c\d+$/.test(id) ? (id.startsWith("did-") ? "colloc-id/" : "colloc-ja/")
      : id.startsWith("did-") ? "vocab-id/"
      : id.startsWith("dja-") ? "vocab-ja/"
      : "vocab/";
    audio.dataset.id = id;
    audio.src = import.meta.env.BASE_URL + "audio/" + dir + id + ".mp3" + (dir === "vocab-id/" || dir === "colloc-id/" ? "?v=pt1" : "?v=dm1");
    applyRate(audio);
    audio.play().then(() => mark(id)).catch(() => {
      if (!window.speechSynthesis) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = id.startsWith("did-") ? "id-ID" : id.startsWith("dja-") ? "ja-JP" : "en-US";
      speechSynthesis.speak(u);
    });
  }

  function copyText(txt, btn) {
    if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
    const old = btn.textContent; btn.textContent = "✓";
    setTimeout(() => { btn.textContent = old; }, 900);
  }

  function begStep(el, st) {
    el.dataset.step = String(st);
    el.querySelector(".vex-en").hidden = st < 2;
    el.querySelector(".vex-hint").textContent = st === 1 ? (UI4.tapEn[lang()] ?? UI4.tapEn.en) : "";
  }

  function enCard(v) {
    const l = lang(), m = l === "zh-TW" ? v.meaning["zh-TW"] : v.meaning.en;
    const trIdx = { "zh-TW": 2, id: 3, ja: 4, fr: 5 }[l] ?? 2;
    const ex = v.ex[0];
    return '<article class="vcard"><div class="vtop"><span class="vnum">' + v.num + '.</span><b class="vword">' + esc(v.word) + '</b><span class="vipa">' + esc(v.ipa) + '</span><span class="vpos">' + esc(v.pos) + '</span>' +
      '<button class="vplay" data-play="' + v.key + '-word" data-text="' + esc(v.word) + '" aria-label="listen">🔊</button></div>' +
      '<div class="vmrow"><button class="vbtn" data-act="mean">' + (revealAll ? u4("hideMeaning") : u4("showMeaning")) + '</button></div>' +
      '<p class="vmean"' + (revealAll ? "" : " hidden") + ">" + esc(m) + "</p>" +
      '<div class="vex"><button class="vplay sm" data-play="' + v.key + '-ex1" data-text="' + esc(ex[0]) + '" aria-label="listen">🔊</button>' +
      '<button class="vbtn" data-act="reveal"' + (revealAll ? " hidden" : "") + ">" + u4("showEx") + "</button>" +
      '<div class="vex-body" data-act="hide"' + (revealAll ? "" : " hidden") + '><p class="vex-s">' + HL(ex[0], v.match) + ' <button class="vcopy" data-copy="' + esc(ex[0]) + '" title="Copy">📋</button></p>' +
      '<p class="vex-tr">' + esc(ex[trIdx]) + "</p></div></div></article>";
  }

  function begCard(v) {
    const ex = v.ex[0], col = v.colloc || [];
    const colHtml = col.length ? '<div class="vcol"><button class="vcol-btn" data-act="colloc" aria-expanded="false"><span class="vcol-sign">＋</span> ' +
      esc((COLLOC_UI.btn[lang()] ?? COLLOC_UI.btn.en) + " (" + col.length + ")") + '</button><div class="vcol-list" hidden>' +
      col.map((c) => '<div class="vcol-row"><button class="vplay sm" data-play="' + c.key + '" data-text="' + esc(c.text) + '" aria-label="listen">🔊</button><span class="vcol-p">' + c.html + '</span><span class="vcol-en">' + esc(c.en) + '</span><button class="vcopy" data-copy="' + esc(c.text) + '" title="Copy">📋</button></div>').join("") +
      "</div></div>" : "";
    return '<article class="vcard beg"><div class="vtop"><span class="vnum">' + v.num + '.</span><b class="vword">' + v.html + '</b><span class="vpos">' + esc(v.sub) + '</span>' +
      '<button class="vplay" data-play="' + v.key + '-word" data-text="' + esc(v.word) + '" aria-label="listen">🔊</button></div>' +
      '<div class="vmrow"><button class="vbtn" data-act="mean">' + (revealAll ? u4("hideMeaning") : u4("showMeaning")) + '</button></div>' +
      '<p class="vmean"' + (revealAll ? "" : " hidden") + ">" + esc(v.zh + " · " + v.en) + "</p>" +
      '<div class="vex"><button class="vplay sm" data-play="' + v.key + '-ex1" data-text="' + esc(ex[0]) + '" aria-label="listen">🔊</button>' +
      '<button class="vbtn" data-act="reveal"' + (revealAll ? " hidden" : "") + ">" + u4("showEx") + "</button>" +
      '<div class="vex-body" data-act="step" data-step="' + (revealAll ? "2" : "1") + '"' + (revealAll ? "" : " hidden") + '><p class="vex-s">' + ex[3] + ' <button class="vcopy" data-copy="' + esc(ex[0]) + '" title="Copy">📋</button></p>' +
      '<p class="vex-en"' + (revealAll ? "" : " hidden") + ">" + esc(ex[2]) + '</p><span class="vex-hint">' + (revealAll ? "" : esc(UI4.tapEn[lang()] ?? UI4.tapEn.en)) + "</span></div></div>" +
      colHtml + "</article>";
  }

  function render() {
    const dk = deck || defDeck();
    const pills = '<div class="vdecks">' + ["en", "id", "ja"].map((d) => '<button class="vdeck' + (d === dk ? " on" : "") + '" data-deck="' + d + '">' + DECK_LBL[d] + " (" + DM_VOCAB_DECKS[d].length + ")</button>").join("") + "</div>";
    let body = "", lastLevel = 0;
    for (const v of DM_VOCAB_DECKS[dk]) {
      if (dk === "id" && v.level !== lastLevel) { lastLevel = v.level; body += '<div class="hv-sec">' + L(v.level === 1 ? DV_UI.basic : DV_UI.mid) + "</div>"; }
      body += dk === "en" ? enCard(v) : begCard(v);
    }
    const keep = panel.scrollTop;
    panel.innerHTML = '<div class="hv-top"><button class="hm-btn" data-hv="back" title="' + esc(Lp(DV_UI.back)) + '">◀ ' + L(DV_UI.back) + '</button><b class="hv-title">📚 ' + L(DV_UI.title) + '</b><button class="hm-btn" data-hv="close" aria-label="close">✕</button></div>' +
      '<div class="vocab-head"><h4>' + u4("vocabTitle") + '</h4><button class="btn sm ghost" data-act="all">' + u4(revealAll ? "hideAll" : "showAll") + "</button></div>" + pills +
      '<p class="vhint">' + u4("hint") + "</p>" + body;
    mountSpeed(panel.querySelector(".hv-top"), "beforeend");
    const cb = panel.querySelector('[data-hv="close"]'); const sp = panel.querySelector('.hv-top .spd'); if (cb && sp) cb.before(sp);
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
    const dm = document.getElementById("dm"); if (!dm) return;
    if (dm.hidden) { hide(); return; }
    if (lastLang !== null && lastLang !== lang() && open) render();
    lastLang = lang();
    const tr = dm.querySelector(".hm-tr"); if (!tr || tr.querySelector("[data-dv-open]")) return;
    const b = document.createElement("button");
    b.className = "hm-btn hv-open"; b.dataset.dvOpen = "1"; b.type = "button";
    b.innerHTML = "📚 " + L(DV_UI.btn); b.title = Lp(DV_UI.title);
    b.addEventListener("click", (e) => { e.stopPropagation(); if (open) hide(); else show(); });
    tr.insertBefore(b, tr.firstChild);
  }
  const mo = new MutationObserver(() => inject());
  const start = () => { const dm = document.getElementById("dm"); if (!dm) { setTimeout(start, 300); return; } mo.observe(dm, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] }); inject(); };
  start();
  return { show, hide };
}
