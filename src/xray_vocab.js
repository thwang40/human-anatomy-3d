// Vocabulary cards for the How to Read X-Rays topic.
import { UI4 } from "./vocab.js";
import { VV_UI } from "./vocab_visual.js";
import { plainJa, rubyJa } from "./vocab_beg.js";
import { XRAY_VOCAB_DECKS, XV_UI } from "./xray_vocab_data.js";
import { applyRate, mountSpeed, localizeSpeed } from "./speech_speed.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function initXrayVocab(getLang) {
  const lang = () => getLang() || "en";
  const L = (o) => { const l = lang(), v = o[l] ?? o.en; return l === "ja" ? rubyJa(v) : esc(v); };
  const Lp = (o) => plainJa(o[lang()] ?? o.en);
  const u4 = (k) => esc(UI4[k][lang()] ?? UI4[k].en);
  const vt = (k) => esc(VV_UI[k][lang()] ?? VV_UI[k].en);
  let deck = null, revealAll = false, open = false;
  const defDeck = () => (lang() === "id" ? "id" : lang() === "ja" ? "ja" : "en");

  const panel = document.createElement("section");
  panel.id = "xr-vocab"; panel.hidden = true; panel.className = "vocab";
  document.body.appendChild(panel);

  const audio = new Audio(); audio.preload = "none"; applyRate(audio);
  function mark(id) { panel.querySelectorAll(".vplay").forEach((b) => b.classList.toggle("on", b.dataset.play === id)); }
  audio.addEventListener("ended", () => mark(null));

  function play(id, text) {
    if (audio.dataset.id === id && !audio.paused) { audio.pause(); mark(null); return; }
    const dir = /^x(id|ja)-\d+-c\d+$/.test(id) ? (id.startsWith("xid-") ? "colloc-id/" : "colloc-ja/")
      : id.startsWith("xid-") ? "vocab-id/"
      : id.startsWith("xja-") ? "vocab-ja/"
      : "vocab/";
    audio.dataset.id = id;
    audio.src = import.meta.env.BASE_URL + "audio/" + dir + id + ".mp3" + (dir === "vocab-id/" || dir === "colloc-id/" ? "?v=pt1" : "");
    applyRate(audio); mark(id);
    audio.play().catch(() => {
      mark(null);
      if (!("speechSynthesis" in window)) return;
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = id.startsWith("xid-") ? "id-ID" : id.startsWith("xja-") ? "ja-JP" : "en-US";
        speechSynthesis.speak(u);
      } catch {}
    });
  }

  function render() {
    if (!deck) deck = defDeck();
    const list = XRAY_VOCAB_DECKS[deck] || XRAY_VOCAB_DECKS.en;
    const isBeg = deck === "id" || deck === "ja";
    const tabs = [["en", "EN · 9"], ["id", "ID · 15"], ["ja", "JA · 8"]];
    panel.innerHTML =
      '<div class="v-top"><b>📚 ' + L(XV_UI.title) + '</b><span class="v-tr"><span class="xv-spd-slot"></span>' +
      (isBeg ? '<button class="hm-btn" data-c="rev">' + (revealAll ? vt("hide") : vt("reveal")) + "</button>" : "") +
      '<button class="hm-btn" data-c="close" aria-label="' + esc(Lp({ en: "Close", "zh-TW": "關閉", id: "Tutup", ja: "閉じる", fr: "Fermer" })) + '">✕</button></span></div>' +
      '<div class="v-tabs">' + tabs.map(([k, lb]) => '<button class="v-tab' + (k === deck ? " on" : "") + '" data-d="' + k + '">' + lb + "</button>").join("") + "</div>" +
      '<div class="v-list">' + list.map((item, idx) => cardHtml(item, idx + 1, deck)).join("") + "</div>";
    mountSpeed(panel.querySelector(".xv-spd-slot"));
  }

  function cardHtml(item, num, dk) {
    if (dk === "en") {
      const ex = item.ex[0];
      const hi = esc(ex[0]).replace(new RegExp("(" + reEsc(item.word) + ")", "i"), "<mark>$1</mark>");
      return '<article class="vc"><div class="vc-h"><span class="vc-num">' + num + '.</span><b class="vc-w">' + esc(item.word) + '</b><span class="vc-pos">' + esc(item.pos) + '</span>' +
        '<button class="vplay" data-play="' + item.key + '-word" data-t="' + esc(item.word) + '" aria-label="play">🔊</button></div>' +
        '<p class="vc-def">' + L(item.def) + '</p>' +
        '<div class="vc-ex"><button class="vplay sm" data-play="' + item.key + '-ex1" data-t="' + esc(ex[0]) + '" aria-label="play">🔊</button><div><p>' + hi + '</p><p class="vc-zh">' + esc(ex[1]) + "</p></div></div></article>";
    }
    const isJa = dk === "ja";
    const wDisp = isJa ? rubyJa(item.word) : esc(item.word);
    const wPlain = isJa ? plainJa(item.word) : item.word;
    const exRaw = item.ex[0][0];
    const exDisp = isJa ? rubyJa(exRaw) : esc(exRaw).replace(new RegExp("(" + reEsc(item.word) + ")", "i"), "<mark>$1</mark>");
    const exPlain = isJa ? plainJa(exRaw) : exRaw;
    const lvl = item.level ? '<span class="vc-lvl' + (item.level === "初中階" ? " mid" : "") + '">' + esc(item.level) + "</span>" : "";
    const coll = (item.colloc || []).map((c) => {
      const cp = isJa ? plainJa(c.text) : c.text;
      const cd = isJa ? rubyJa(c.text) : esc(c.text);
      return '<span class="vc-col"><button class="vplay xs" data-play="' + c.key + '" data-t="' + esc(cp) + '" aria-label="play">🔊</button><span class="vc-ct">' + cd + '</span><span class="vc-cg">' + esc(c.en) + "</span></span>";
    }).join("");
    return '<article class="vc beg' + (revealAll ? " open" : "") + '"><div class="vc-h"><span class="vc-num">' + num + '.</span><b class="vc-w">' + wDisp + "</b>" + lvl +
      '<button class="vplay" data-play="' + item.key + '-word" data-t="' + esc(wPlain) + '" aria-label="play">🔊</button>' +
      '<button class="vc-tog" data-c="tog">' + vt("ex") + '</button></div>' +
      '<div class="vc-ex2"><div class="vc-ex-row"><button class="vplay sm" data-play="' + item.key + '-ex1" data-t="' + esc(exPlain) + '" aria-label="play">🔊</button>' +
      '<p class="vc-ex-t">' + exDisp + '</p><button class="vc-cp" data-cp="' + esc(exPlain) + '" title="' + u4("copy") + '">📋</button></div>' +
      '<div class="vc-cols">' + coll + "</div></div></article>";
  }

  panel.addEventListener("click", (e) => {
    const pb = e.target.closest(".vplay");
    if (pb) { play(pb.dataset.play, pb.dataset.t); return; }
    const cp = e.target.closest(".vc-cp");
    if (cp) {
      navigator.clipboard?.writeText(cp.dataset.cp).catch(() => {});
      const old = cp.textContent; cp.textContent = "✓"; setTimeout(() => (cp.textContent = old), 900);
      return;
    }
    const tb = e.target.closest(".v-tab");
    if (tb) { audio.pause(); mark(null); deck = tb.dataset.d; render(); return; }
    const btn = e.target.closest("button");
    if (!btn) return;
    if (btn.dataset.c === "close") closePanel();
    else if (btn.dataset.c === "rev") { revealAll = !revealAll; render(); }
    else if (btn.dataset.c === "tog") btn.closest(".vc")?.classList.toggle("open");
  });

  function openPanel() { open = true; panel.hidden = false; render(); }
  function closePanel() { if (!open) return; audio.pause(); mark(null); open = false; panel.hidden = true; }

  function injectBtn() {
    const xr = document.getElementById("xr");
    const tr = xr?.querySelector(".hm-tr");
    if (!tr || tr.querySelector(".xr-vbtn")) return;
    const b = document.createElement("button");
    b.className = "hm-btn xr-vbtn";
    b.innerHTML = "📚 " + L(XV_UI.btn);
    b.onclick = () => (open ? closePanel() : openPanel());
    tr.prepend(b);
  }
  const mo = new MutationObserver(() => injectBtn());
  const attach = () => { const xr = document.getElementById("xr"); if (xr) { mo.observe(xr, { childList: true }); injectBtn(); } };
  attach();

  function onLang() { localizeSpeed(); if (open) render(); injectBtn(); }
  return { open: openPanel, close: closePanel, onLang, isOpen: () => open, attach };
}
