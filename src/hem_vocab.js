// Vocabulary cards for the Hemorrhoids topic. Adds a "📚 Words" button to the hemorrhoids panel (without editing it)
// and shows the topic's EN / ID / JA cards in the same card style as the main vocabulary deck.
import { UI4 } from "./vocab.js";
import { VV_UI } from "./vocab_visual.js";
import { plainJa, rubyJa } from "./vocab_beg.js";
import { HEM_VOCAB_DECKS, HEM_COLLOC, HV_UI } from "./hem_vocab_data.js";
import { applyRate, mountSpeed, localizeSpeed } from "./speech_speed.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const reEsc = (s) => s.replace(/[.*+?^\x24{}()|[\]\\]/g, "\\$&");

export function initHemVocab(getLang) {
  const lang = () => getLang() || "en";
  const L = (o) => { const l = lang(), v = o[l] ?? o.en; return l === "ja" ? rubyJa(v) : esc(v); };
  const Lp = (o) => plainJa(o[lang()] ?? o.en);
  const u4 = (k) => esc(UI4[k][lang()] ?? UI4[k].en);
  const vt = (k) => esc(VV_UI[k][lang()] ?? VV_UI[k].en);
  let deck = null, revealAll = false, open = false;
  const defDeck = () => (lang() === "id" ? "id" : lang() === "ja" ? "ja" : "en");

  const panel = document.createElement("section");
  panel.id = "hem-vocab"; panel.hidden = true; panel.className = "vocab";
  document.body.appendChild(panel);

  const audio = new Audio(); audio.preload = "none"; applyRate(audio);
  const mark = (id) => panel.querySelectorAll(".vplay").forEach((b) => b.classList.toggle("playing", !!id && b.dataset.play === id));
  audio.addEventListener("ended", () => mark(null)); audio.addEventListener("pause", () => mark(null));
  function dirFor(id) {
    if (/^h(id|ja)-\d+-c\d+$/.test(id)) return id.startsWith("hid-") ? "colloc-id/" : "colloc-ja/";
    return id.startsWith("hid-") ? "vocab-id/" : id.startsWith("hja-") ? "vocab-ja/" : "vocab/";
  }
  function play(id, text) {
    document.querySelectorAll("audio").forEach((a) => { if (a !== audio) a.pause(); });
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (audio.dataset.id === id && !audio.paused) { audio.pause(); mark(null); return; }
    const dir = dirFor(id);
    audio.dataset.id = id; audio.src = import.meta.env.BASE_URL + "audio/" + dir + id + ".mp3" + (dir === "vocab-id/" || dir === "colloc-id/" ? "?v=pt1" : "?v=h1");
    audio.play().then(() => mark(id)).catch(() => {
      if (!window.speechSynthesis) return;
      const u = new SpeechSynthesisUtterance(text); u.lang = id.startsWith("hid-") ? "id-ID" : id.startsWith("hja-") ? "ja-JP" : "en-US"; speechSynthesis.speak(u);
    });
  }
  function copyText(txt, btn) {
    const done = () => { btn.textContent = "✓"; btn.classList.add("ok"); clearTimeout(btn._t); btn._t = setTimeout(() => { btn.textContent = "📋"; btn.classList.remove("ok"); }, 1500); };
    const fb = () => { const ta = document.createElement("textarea"); ta.value = txt; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;left:0;opacity:0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (err) {} ta.remove(); done(); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, fb); else fb();
  }

  const num = (n) => '<span class="hv-num">' + n + "</span>";
  function begStep(x, st) { x.dataset.step = String(st); const tr = x.querySelector(".vtr-en"), h = x.querySelector(".ven-hint"); if (tr) tr.hidden = st !== 2; if (h) h.hidden = st === 2; }

  function collocBlock(v, boldId) {
    const list = HEM_COLLOC[v.key] || []; if (!list.length) return "";
    const rows = list.map((x, i) => {
      const pl = v.deck === "ja" ? plainJa(x[0]) : x[0], html = v.deck === "ja" ? rubyJa(x[0]) : boldId(esc(x[0]));
      return '<div class="vcol-row"><button class="vplay sm" data-play="' + v.key + "-c" + (i + 1) + '" data-text="' + esc(pl) + '" title="' + u4("playWord") + '" aria-label="' + u4("playWord") + '">🔊</button>' +
        '<div class="vcol-main"><span class="vcol-ph" lang="' + v.deck + '">' + html + '</span><span class="vcol-tag t-' + esc(x[1]) + '">' + esc(x[1]) + '</span><div class="vcol-en" lang="en">' + esc(x[2]) + "</div></div>" +
        '<button class="vcopy" data-copy="' + esc(pl) + '" title="' + vt("copy") + '" aria-label="' + vt("copy") + '">📋</button></div>';
    }).join("");
    return '<div class="vcol"><button class="vcol-btn" data-act="colloc" aria-expanded="false"><span class="vcol-sign">＋</span> ' + vt("colloc") + " (" + list.length + ')</button><div class="vcol-list" hidden>' + rows + "</div></div>";
  }

  function begCard(v) {
    const sl = v.key, rv = revealAll, zhUI = lang() === "zh-TW";
    const mean = zhUI ? v.zh : v.en + " · " + v.zh;
    const boldId = (h) => (v.deck === "id" ? h.replace(new RegExp("(^|[^\\p{L}])(" + reEsc(v.word) + ")(?![\\p{L}])", "giu"), "$1<b>$2</b>") : h);
    return '<div class="vcard beg ' + v.deck + '" id="hvc-' + sl + '"><div class="vrow">' + num(v.num) + '<button class="vplay" data-play="' + sl + '-word" data-text="' + esc(v.deck === "ja" && v.word.length <= 1 ? v.reading : v.word) + '" title="' + u4("playWord") + '" aria-label="' + u4("playWord") + '">🔊</button>' +
      '<span class="vmain"><b class="vword" lang="' + v.deck + '">' + v.html + '</b><span class="vipa">' + esc(v.sub) + "</span></span>" +
      '<span class="vacts"><button class="vmean-btn" data-act="mean">' + u4(rv ? "hideMeaning" : "showMeaning") + "</button></span></div>" +
      '<div class="vmean"' + (rv ? "" : " hidden") + ">" + esc(mean) + "</div>" +
      v.ex.map((e, i) => '<div class="vex"><button class="vplay sm" data-play="' + sl + "-ex" + (i + 1) + '" data-text="' + esc(e[0]) + '" title="' + u4("playSentence") + '" aria-label="' + u4("playSentence") + '">🔊</button>' +
        '<div class="vex-body"><button class="vmask" data-act="reveal"' + (rv ? " hidden" : "") + ">" + u4("tapReveal") + "</button>" +
        '<div class="vtext step"' + (rv ? "" : " hidden") + ' data-act="step" data-step="' + (rv ? 2 : 1) + '"><button class="vcopy" data-copy="' + esc(e[0]) + '" title="' + vt("copy") + '" aria-label="' + vt("copy") + '">📋</button><div class="ven" lang="' + v.deck + '">' + boldId(e[3]) + '</div><div class="vtr vtr-en" lang="en"' + (rv ? "" : " hidden") + ">" + esc(e[2]) + '</div><span class="ven-hint"' + (rv ? " hidden" : "") + ">EN ▸</span></div></div></div>").join("") +
      collocBlock(v, boldId) + "</div>";
  }

  function enCard(v) {
    const sl = v.key, rv = revealAll, l = lang();
    const trIdx = { en: 1, "zh-TW": 2, id: 3, ja: 4, fr: 5 }[l] ?? 1;
    return '<div class="vcard" id="hvc-' + sl + '"><div class="vrow">' + num(v.num) + '<button class="vplay" data-play="' + sl + '-word" data-text="' + esc(v.word) + '" title="' + u4("playWord") + '" aria-label="' + u4("playWord") + '">🔊</button>' +
      '<span class="vmain"><b class="vword">' + esc(v.word) + '</b><span class="vipa">' + esc(v.ipa) + " · " + esc(v.pos) + "</span></span>" +
      '<span class="vacts"><button class="vmean-btn" data-act="mean">' + u4(rv ? "hideMeaning" : "showMeaning") + "</button></span></div>" +
      '<div class="vmean"' + (rv ? "" : " hidden") + ">" + esc(l === "zh-TW" ? v.zh : v.meaning.en + " · " + v.zh) + "</div>" +
      v.ex.map((e, i) => {
        const en = esc(e[0]).replace(new RegExp("\\b(" + v.match + ")\\b", "gi"), "<b>$1</b>");
        const tr = l === "en" ? "(" + esc(e[1]) + ")" : esc(e[trIdx]);
        return '<div class="vex"><button class="vplay sm" data-play="' + sl + "-ex" + (i + 1) + '" data-text="' + esc(e[0]) + '" title="' + u4("playSentence") + '" aria-label="' + u4("playSentence") + '">🔊</button>' +
          '<div class="vex-body"><button class="vmask" data-act="reveal"' + (rv ? " hidden" : "") + ">" + u4("tapReveal") + "</button>" +
          '<div class="vtext"' + (rv ? "" : " hidden") + ' data-act="hide"><button class="vcopy" data-copy="' + esc(e[0]) + '" title="' + vt("copy") + '" aria-label="' + vt("copy") + '">📋</button><div class="ven">' + en + '</div><div class="vtr">' + tr + "</div></div></div></div>";
      }).join("") + "</div>";
  }

  function render() {
    const dk = deck || defDeck();
    const pills = '<div class="vdeck" role="tablist">' + [["en", "EN", "B2"], ["id", "ID", "A1–A2"], ["ja", "JA", "N5"]].map(([d, a, lv]) => '<button class="vdk' + (d === dk ? " on" : "") + '" role="tab" aria-selected="' + (d === dk) + '" data-deck="' + d + '"><b>' + a + "</b><span>" + esc(lv) + "</span></button>").join("") + "</div>";
    let body = "", lastLevel = 0;
    for (const v of HEM_VOCAB_DECKS[dk]) {
      if (dk === "id" && v.level !== lastLevel) { lastLevel = v.level; body += '<div class="hv-sec">' + L(v.level === 1 ? HV_UI.basic : HV_UI.mid) + "</div>"; }
      body += dk === "en" ? enCard(v) : begCard(v);
    }
    const keep = panel.scrollTop;
    panel.innerHTML = '<div class="hv-top"><button class="hm-btn" data-hv="back" title="' + esc(Lp(HV_UI.back)) + '">◀ ' + L(HV_UI.back) + '</button><b class="hv-title">📚 ' + L(HV_UI.title) + '</b><button class="hm-btn" data-hv="close" aria-label="close">✕</button></div>' +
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

  // inject the button into the hemorrhoids panel header whenever that panel re-renders
  let lastLang = null;
  function inject() {
    const hem = document.getElementById("hem"); if (!hem) return;
    if (hem.hidden) { hide(); return; }
    if (lastLang !== null && lastLang !== lang() && open) render();
    lastLang = lang();
    const tr = hem.querySelector(".hm-tr"); if (!tr || tr.querySelector("[data-hv-open]")) return;
    const b = document.createElement("button");
    b.className = "hm-btn hv-open"; b.dataset.hvOpen = "1"; b.type = "button";
    b.innerHTML = "📚 " + L(HV_UI.btn); b.title = Lp(HV_UI.title);
    b.addEventListener("click", (e) => { e.stopPropagation(); if (open) hide(); else show(); });
    tr.insertBefore(b, tr.firstChild);
  }
  const mo = new MutationObserver(() => inject());
  const start = () => { const hem = document.getElementById("hem"); if (!hem) { setTimeout(start, 300); return; } mo.observe(hem, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] }); inject(); };
  start();
  return { show, hide };
}
