
p='src/main.js'; s=open(p).read()
def rep(a,b):
    global s
    assert s.count(a)==1, a[:90]
    s=s.replace(a,b)
rep('import { visualFor, svgFor, VV_CUE, VV_UI } from "./vocab_visual.js";','import { visualFor, svgFor, VV_CUE, VV_UI } from "./vocab_visual.js";\nimport { collocFor } from "./vocab_colloc.js";\nimport { plainJa, rubyJa } from "./vocab_beg.js";')
rep("""    }).join("") + "</div>";
}
function renderVocab() {""","""    }).join("") + collocBlock(v, boldId) + "</div>";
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
function renderVocab() {""")
rep('  const dir = id.startsWith("vid-") ? "vocab-id/"','  const dir = /^v(id|ja)-\\d+-c\\d+$/.test(id) ? (id.startsWith("vid-") ? "colloc-id/" : "colloc-ja/") : id.startsWith("vid-") ? "vocab-id/"')
rep('  else if (a.dataset.act === "mean") {','  else if (a.dataset.act === "colloc") { const l = a.nextElementSibling; l.hidden = !l.hidden; a.setAttribute("aria-expanded", String(!l.hidden)); a.querySelector(".vcol-sign").textContent = l.hidden ? "＋" : "－"; a.classList.toggle("on", !l.hidden); }\n  else if (a.dataset.act === "mean") {')
open(p,'w').write(s)
v='src/vocab_visual.js'; t=open(v).read()
a='  showEn: L5('
assert t.count(a)==1
t=t.replace(a,'  colloc: L5("Collocations & uses", "常用搭配", "Kolokasi & pemakaian", "よく使う組み合わせ", "Collocations et usages"),\n'+a)
open(v,'w').write(t)
print("ok")
