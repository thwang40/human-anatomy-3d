// 12 animated, localized SVG diagrams for Yellow Nails & Jaundice.
// ALL CSS rules are strictly scoped to .yellow-svg so they never affect launcher buttons.

const T = {
  rbc: { "zh-TW": "老紅血球", en: "Old red cells", id: "Sel darah tua", ja: "古い赤血球", fr: "Vieux globules" },
  bili: { "zh-TW": "黃色膽紅素", en: "Yellow bilirubin", id: "Bilirubin kuning", ja: "黄色いビリルビン", fr: "Bilirubine jaune" },
  liver: { "zh-TW": "肝臟", en: "Liver", id: "Hati", ja: "肝臓", fr: "Foie" },
  gb: { "zh-TW": "膽囊", en: "Gallbladder", id: "Kantung empedu", ja: "胆のう", fr: "Vésicule" },
  duct: { "zh-TW": "膽管", en: "Bile duct", id: "Saluran empedu", ja: "胆管", fr: "Canal biliaire" },
  gut: { "zh-TW": "腸子", en: "Intestine", id: "Usus", ja: "腸", fr: "Intestin" },
  stool: { "zh-TW": "大便棕色", en: "Brown stool", id: "Tinja cokelat", ja: "便は茶色", fr: "Selles brunes" },
  urine: { "zh-TW": "尿淡黃色", en: "Light-yellow urine", id: "Urine kuning muda", ja: "尿は薄い黄色", fr: "Urine jaune clair" },
  jam: { "zh-TW": "路線塞住 → 變黃", en: "Route jams → yellow", id: "Jalur macet → kuning", ja: "流れが詰まる → 黄色", fr: "Trajet bloqué → jaune" },
  nailDiff: { "zh-TW": "指甲變黃是另一回事", en: "Yellow nails are different", id: "Kuku kuning beda cerita", ja: "爪の黄色は別の話", fr: "Ongles jaunes : autre cause" },
  fungus: { "zh-TW": "灰指甲", en: "Nail fungus", id: "Jamur kuku", ja: "爪水虫", fr: "Mycose" },
  polish: { "zh-TW": "指甲油染色", en: "Polish stain", id: "Noda kuteks", ja: "マニキュア", fr: "Vernis" },
  smoke: { "zh-TW": "抽菸", en: "Smoking", id: "Rokok", ja: "たばこ", fr: "Tabac" },
  pso: { "zh-TW": "乾癬", en: "Psoriasis", id: "Psoriasis", ja: "乾癬", fr: "Psoriasis" },
  age: { "zh-TW": "老化／糖尿病", en: "Aging / diabetes", id: "Usia / diabetes", ja: "加齢／糖尿病", fr: "Âge / diabète" },
  yns: { "zh-TW": "黃甲症候群（少見）", en: "Yellow nail syndrome (rare)", id: "Sindrom kuku kuning (jarang)", ja: "黄色爪症候群（まれ）", fr: "Syndrome rare" },
  thick: { "zh-TW": "厚、長得慢", en: "Thick, slow growth", id: "Tebal, tumbuh pelan", ja: "厚い・伸びが遅い", fr: "Épais, pousse lente" },
  swell: { "zh-TW": "水腫＋胸口積水", en: "Swelling + chest fluid", id: "Bengkak + cairan dada", ja: "むくみ＋胸の水", fr: "Gonflement + liquide" },
  see: { "zh-TW": "厚、碎、分離、黑線 → 看醫師", en: "Thick, crumbly, lifting, dark streak → doctor", id: "Tebal, rapuh, lepas, garis gelap → dokter", ja: "厚い・もろい・剥がれ・黒い線 → 受診", fr: "Épais, friable, décollé, ligne sombre → médecin" },
  notJ: { "zh-TW": "只有黃指甲，通常不是黃疸", en: "Yellow nails alone ≠ jaundice", id: "Kuku kuning saja ≠ penyakit kuning", ja: "爪だけ黄色 ≠ 黄疸", fr: "Ongles jaunes seuls ≠ jaunisse" },
  eyes: { "zh-TW": "白天看眼白", en: "Eye whites in daylight", id: "Putih mata di siang", ja: "昼の光で白目", fr: "Blanc des yeux, jour" },
  carot: { "zh-TW": "紅蘿蔔：手掌黃，眼白不黃", en: "Carrots: palms yellow, eyes not", id: "Wortel: telapak kuning, mata tidak", ja: "にんじん：手のひら黄、白目は違う", fr: "Carottes : paumes oui, yeux non" },
  threeTitle: { "zh-TW": "黃疸的三個位置", en: "Three places jaundice starts", id: "Tiga lokasi asal penyakit kuning", ja: "黄疸の三つの場所", fr: "Les trois origines de la jaunisse" },
  beforeH: { "zh-TW": "肝前", en: "Before liver", id: "Sebelum hati", ja: "肝の前", fr: "Avant le foie" },
  beforeC: { "zh-TW": "紅血球拆太快", en: "Red cells break down too fast", id: "Sel darah merah pecah terlalu cepat", ja: "赤血球の分解が速すぎる", fr: "Destruction trop rapide des globules" },
  inH: { "zh-TW": "肝內", en: "In the liver", id: "Di dalam hati", ja: "肝の中", fr: "Dans le foie" },
  inC: { "zh-TW": "肝炎、酒、脂肪肝", en: "Hepatitis, alcohol, fatty liver", id: "Hepatitis, alkohol, perlemakan hati", ja: "肝炎・酒・脂肪肝", fr: "Hépatite, alcool, foie gras" },
  afterH: { "zh-TW": "肝後", en: "After liver", id: "Sesudah hati", ja: "肝のあと", fr: "Après le foie" },
  afterC: { "zh-TW": "結石或腫瘤堵住", en: "Stone or tumour blocks the duct", id: "Batu empedu atau tumor menyumbat", ja: "結石や腫瘍が詰まらせる", fr: "Un calcul ou une tumeur bloque" },
  tea: { "zh-TW": "茶色尿", en: "Tea-coloured urine", id: "Urine warna teh", ja: "茶色い尿", fr: "Urine thé" },
  clay: { "zh-TW": "灰白大便", en: "Pale / clay stool", id: "Tinja pucat", ja: "白い便", fr: "Selles pâles" },
  itch: { "zh-TW": "皮膚癢", en: "Itchy skin", id: "Kulit gatal", ja: "皮膚のかゆみ", fr: "Peau qui gratte" },
  painless: { "zh-TW": "不痛的黃疸也要快檢查", en: "Painless jaundice: check soon", id: "Tanpa nyeri: tetap cek segera", ja: "痛みなしでも早めに確認", fr: "Sans douleur : vérifier vite" },
  gilbert: { "zh-TW": "吉爾伯特：輕微、常見", en: "Gilbert: mild and common", id: "Gilbert: ringan dan umum", ja: "ジルベール：軽くよくある", fr: "Gilbert : léger, fréquent" },
  blood: { "zh-TW": "膽紅素 總／直接", en: "Bilirubin total / direct", id: "Bilirubin total / direk", ja: "ビリルビン 総／直接", fr: "Bilirubine totale / directe" },
  got: { "zh-TW": "GOT／GPT", en: "GOT / GPT", id: "GOT / GPT", ja: "GOT／GPT", fr: "GOT / GPT" },
  us: { "zh-TW": "腹部超音波", en: "Abdominal ultrasound", id: "USG perut", ja: "腹部エコー", fr: "Échographie" },
  hbv: { "zh-TW": "B 型肝炎在台灣常見", en: "Hepatitis B is common in Taiwan", id: "Hepatitis B umum di Taiwan", ja: "台湾ではB型肝炎が多い", fr: "Hépatite B fréquente à Taïwan" },
  know: { "zh-TW": "知道自己的狀況並追蹤", en: "Know your status and follow up", id: "Tahu status dan kontrol", ja: "自分の状態を知り追跡", fr: "Connaître son statut" },
  er: { "zh-TW": "發燒＋右上腹痛 → 急診", en: "Fever + right-upper pain → ER", id: "Demam + nyeri kanan atas → IGD", ja: "発熱＋右上腹部痛 → 救急", fr: "Fièvre + douleur → urgences" },
  tips: { "zh-TW": "少酒、不明草藥勿用、指甲乾淨乾燥", en: "Less alcohol, no unknown herbs, clean dry nails", id: "Kurangi alkohol, jamu tak jelas jangan, kuku bersih kering", ja: "酒を控え、不明な民間薬は避け、爪は清潔に", fr: "Moins d'alcool, pas de plantes inconnues, ongles secs" },
};

const CSS = `<style>
.yellow-svg{width:100%;height:auto;display:block;font-family:system-ui,sans-serif}
.yellow-svg text{fill:#fef3c7;font-size:12px}
.yellow-svg .ttl{font-size:14px;font-weight:700;fill:#fde68a}
.yellow-svg .boxh{font-size:15px;font-weight:700;fill:#fde68a}
.yellow-svg .boxc{font-size:11px;fill:#fff7ed}
.yellow-svg .flow{stroke:#facc15;stroke-width:3;fill:none;stroke-dasharray:8 6;animation:ylflow 1.6s linear infinite}
.yellow-svg .pulse{animation:ylpulse 1.8s ease-in-out infinite}
.yellow-svg .bob{animation:ylbob 2.2s ease-in-out infinite}
@keyframes ylflow{to{stroke-dashoffset:-28}}
@keyframes ylpulse{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes ylbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
</style>`;

function tx(key, lang) {
  const row = T[key] || {};
  return row[lang] || row.en || key;
}


// Allowed text areas, in the same order as the <text> elements: [centerX, centerY, width, height].
const FIT = {
  rbc_break: [[190, 18, 364, 28], [78, 150, 150, 44], [286, 150, 172, 44]],
  liver_bile: [[190, 16, 364, 26], [70, 78, 78, 34], [150, 144, 140, 22], [214, 76, 98, 34], [312, 104, 66, 32], [110, 168, 152, 26], [270, 168, 156, 26]],
  jam: [[190, 20, 364, 32], [190, 123, 364, 28]],
  nail_causes: [[190, 20, 364, 32], ...[49, 121, 193, 265, 337].map((x) => [x, 152, 66, 50])],
  yns: [[190, 22, 364, 36], [78, 161, 140, 34], [250, 96, 118, 48]],
  nail_doctor: [[190, 22, 364, 36], [264, 96, 214, 90]],
  eyes_carotene: [[190, 20, 364, 32], [94, 153, 164, 50], [281, 153, 190, 50]],
  three_types: [[190, 17, 364, 28], [68, 68, 96, 36], [68, 114, 96, 56], [190, 68, 96, 36], [190, 114, 96, 56], [312, 68, 96, 36], [312, 114, 96, 56]],
  warnings: [[190, 17, 364, 28], [70, 68, 96, 44], [190, 68, 96, 44], [310, 68, 96, 44], [190, 132, 364, 44]],
  tests: [[190, 20, 364, 32], [74, 90, 88, 66], [190, 90, 88, 66], [306, 90, 88, 66]],
  hepatitis: [[190, 24, 364, 38], [120, 100, 56, 50], [230, 100, 56, 50], [190, 160, 364, 34]],
  er_tips: [[190, 24, 364, 38], [190, 75, 302, 38], [190, 135, 302, 38]],
};

const SVG_NS = "http://www.w3.org/2000/svg";
let measureCtx = null;

function tokenize(str) {
  const cjk = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}、。：・＋／，]/u;
  const closing = /[、。，．：・！？）」』】,.;:!?)]/u;
  const out = [];
  let latin = "", space = false;
  const flush = () => {
    if (latin) { out.push({ s: latin, space }); latin = ""; space = false; }
  };
  for (const ch of Array.from(str.trim())) {
    if (/\s/u.test(ch)) { flush(); space = true; continue; }
    if (closing.test(ch)) {
      if (latin) latin += ch;
      else if (out.length) out[out.length - 1].s += ch;
      else latin += ch;
      continue;
    }
    if (cjk.test(ch)) {
      flush();
      out.push({ s: ch, space });
      space = false;
    } else latin += ch;
  }
  flush();
  return out;
}

function joinTokens(tokens, a, b) {
  let s = "";
  for (let i = a; i < b; i++) s += (i > a && tokens[i].space ? " " : "") + tokens[i].s;
  return s;
}

function wrap(tokens, width, measure) {
  const m = tokens.length;
  if (!m) return [""];
  let n = 1, start = 0;
  for (let i = 0; i < m; i++) {
    if (measure(tokens[i].s) > width) return null;
    if (i > start && measure(joinTokens(tokens, start, i + 1)) > width) {
      n++;
      start = i;
    }
  }
  if (n === 1) return [joinTokens(tokens, 0, m)];

  // Balance the lines while keeping the minimum number of lines.
  const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(Infinity));
  const prev = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  dp[0][0] = 0;
  for (let k = 1; k <= n; k++) {
    for (let j = k; j <= m; j++) {
      for (let i = k - 1; i < j; i++) {
        if (!Number.isFinite(dp[k - 1][i])) continue;
        const w = measure(joinTokens(tokens, i, j));
        if (w > width) continue;
        const cost = dp[k - 1][i] + (width - w) ** 2;
        if (cost < dp[k][j]) { dp[k][j] = cost; prev[k][j] = i; }
      }
    }
  }
  const result = [];
  let end = m;
  for (let k = n; k >= 1; k--) {
    const i = prev[k][end];
    result.unshift(joinTokens(tokens, i, end));
    end = i;
  }
  return result;
}

// Wrap and, only if needed, reduce SVG text after the diagram is mounted.
export function fitYellowSvg(root) {
  if (!root) return;
  if (!measureCtx) measureCtx = document.createElement("canvas").getContext("2d");
  for (const el of root.querySelectorAll(".yellow-svg text[data-fit]")) {
    if (el.dataset.full == null) {
      el.dataset.full = el.textContent;
      el.dataset.ox = el.getAttribute("x");
      el.dataset.oy = el.getAttribute("y");
    }
    const [cx, cy, w, h] = el.dataset.fit.split(",").map(Number);
    const full = el.dataset.full;
    el.style.fontSize = "";
    el.textContent = full;
    el.setAttribute("x", el.dataset.ox);
    el.setAttribute("y", el.dataset.oy);
    const cs = getComputedStyle(el);
    const base = parseFloat(cs.fontSize) || 12;
    const family = cs.fontFamily || "system-ui, sans-serif";
    const weight = cs.fontWeight || "400";
    const tokens = tokenize(full);
    const setFont = (size) => { measureCtx.font = weight + " " + size + "px " + family; };
    const measure = (s) => measureCtx.measureText(s).width * 1.03;

    setFont(base);
    const fullWidth = measure(full);
    const ox = Number(el.dataset.ox);
    const forced = el.classList.contains("boxh") || el.classList.contains("boxc");
    if (!forced && fullWidth <= w && ox - fullWidth / 2 >= cx - w / 2 - 0.5 && ox + fullWidth / 2 <= cx + w / 2 + 0.5) continue;

    let chosen = null;
    if (el.classList.contains("boxh")) {
      for (let size = base; size >= 12.5; size -= 0.5) {
        setFont(size);
        if (measure(full) <= w) {
          chosen = { size, lines: [full], lineHeight: size * 1.18 };
          break;
        }
      }
    }
    for (let size = base; !chosen && size >= 6; size -= 0.5) {
      setFont(size);
      const lines = wrap(tokens, w, measure);
      if (!lines) continue;
      const lineHeight = size * 1.18;
      const total = size * 1.2 + (lines.length - 1) * lineHeight;
      if (total <= h) { chosen = { size, lines, lineHeight }; break; }
    }
    if (!chosen) chosen = { size: 6, lines: [full], lineHeight: 7 };
    const { size, lines, lineHeight } = chosen;
    el.style.fontSize = size + "px";
    el.setAttribute("x", cx);
    el.textContent = "";
    const first = cy - ((lines.length - 1) * lineHeight) / 2 + size * 0.35;
    el.setAttribute("y", first.toFixed(2));
    lines.forEach((line, i) => {
      const ts = document.createElementNS(SVG_NS, "tspan");
      ts.setAttribute("x", cx);
      ts.setAttribute("y", (first + i * lineHeight).toFixed(2));
      ts.textContent = line;
      el.appendChild(ts);
    });
  }
}

export function yellowSvg(key, lang) {
  const t = (k) => tx(k, lang);
  let body = "";
  if (key === "rbc_break") {
    body = `
      <text x="190" y="22" text-anchor="middle" class="ttl">${t("rbc")} → ${t("bili")}</text>
      <circle cx="78" cy="96" r="34" fill="#b91c1c" class="pulse"/>
      <circle cx="78" cy="96" r="16" fill="#7f1d1d"/>
      <text x="78" y="150" text-anchor="middle">${t("rbc")}</text>
      <path d="M120 96 H230" class="flow"/>
      <circle cx="286" cy="96" r="30" fill="#eab308" class="bob"/>
      <text x="286" y="150" text-anchor="middle">${t("bili")}</text>`;
  } else if (key === "liver_bile") {
    body = `
      <text x="190" y="20" text-anchor="middle" class="ttl">${t("liver")} → ${t("duct")} → ${t("gut")}</text>
      <ellipse cx="70" cy="78" rx="46" ry="28" fill="#b45309"/>
      <text x="70" y="82" text-anchor="middle">${t("liver")}</text>
      <ellipse cx="150" cy="108" rx="16" ry="22" fill="#4d7c0f"/>
      <text x="150" y="148" text-anchor="middle">${t("gb")}</text>
      <path d="M112 86 C140 86, 150 90, 168 104 C200 124, 230 118, 270 108" class="flow"/>
      <text x="214" y="92" text-anchor="middle">${t("duct")}</text>
      <ellipse cx="312" cy="104" rx="40" ry="26" fill="#c2410c"/>
      <text x="312" y="108" text-anchor="middle">${t("gut")}</text>
      <text x="110" y="172" text-anchor="middle">${t("stool")}</text>
      <text x="270" y="172" text-anchor="middle">${t("urine")}</text>`;
  } else if (key === "jam") {
    body = `
      <text x="190" y="22" text-anchor="middle" class="ttl">${t("jam")}</text>
      <path d="M30 78 H250" class="flow"/>
      <rect x="250" y="62" width="16" height="32" rx="4" fill="#f97316" class="pulse"/>
      <circle cx="300" cy="78" r="22" fill="#facc15" class="bob"/>
      <text x="190" y="128" text-anchor="middle">${t("nailDiff")}</text>
      <rect x="120" y="140" width="140" height="28" rx="12" fill="#ca8a04"/>`;
  } else if (key === "nail_causes") {
    const items = [["fungus", 18], ["polish", 90], ["smoke", 162], ["pso", 234], ["age", 306]];
    body = `<text x="190" y="22" text-anchor="middle" class="ttl">${t("fungus")}</text>` +
      items.map(([k, x], i) => `<g class="bob" style="animation-delay:${i * 0.15}s"><rect x="${x}" y="48" width="62" height="78" rx="16" fill="#a16207"/><rect x="${x + 12}" y="58" width="38" height="46" rx="12" fill="#facc15"/><text x="${x + 31}" y="146" text-anchor="middle" font-size="10">${t(k)}</text></g>`).join("");
  } else if (key === "yns") {
    body = `
      <text x="190" y="22" text-anchor="middle" class="ttl">${t("yns")}</text>
      <rect x="40" y="52" width="70" height="90" rx="22" fill="#a16207"/>
      <rect x="54" y="64" width="42" height="58" rx="16" fill="#fde047" class="pulse"/>
      <text x="75" y="162" text-anchor="middle">${t("thick")}</text>
      <ellipse cx="250" cy="96" rx="70" ry="40" fill="#854d0e" class="pulse"/>
      <text x="250" y="100" text-anchor="middle">${t("swell")}</text>`;
  } else if (key === "nail_doctor") {
    body = `
      <text x="190" y="24" text-anchor="middle" class="ttl">${t("see")}</text>
      <rect x="70" y="48" width="80" height="96" rx="24" fill="#92400e"/>
      <rect x="88" y="60" width="44" height="62" rx="16" fill="#facc15"/>
      <path d="M110 66 V116" stroke="#1c1917" stroke-width="3"/>
      <text x="250" y="100" text-anchor="middle" class="pulse">${t("notJ")}</text>`;
  } else if (key === "eyes_carotene") {
    body = `
      <text x="190" y="22" text-anchor="middle" class="ttl">${t("eyes")}</text>
      <ellipse cx="110" cy="88" rx="70" ry="36" fill="#fef9c3" stroke="#facc15" stroke-width="3"/>
      <circle cx="110" cy="88" r="18" fill="#854d0e"/>
      <ellipse cx="270" cy="88" rx="70" ry="36" fill="#fff7ed" stroke="#fdba74" stroke-width="3"/>
      <circle cx="270" cy="88" r="18" fill="#9a3412"/>
      <text x="110" y="150" text-anchor="middle">${t("eyes")}</text>
      <text x="270" y="150" text-anchor="middle" font-size="10">${t("carot")}</text>`;
  } else if (key === "three_types") {
    body = '<text x="190" y="20" text-anchor="middle" class="ttl">' + t("threeTitle") + '</text>' +
      [["before", 12, "#facc15"], ["in", 134, "#f59e0b"], ["after", 256, "#fb923c"]].map(([k, x, color]) =>
        '<rect x="' + x + '" y="40" width="112" height="122" rx="10" fill="#3f2a0a" stroke="' + color + '"/>' +
        '<text x="' + (x + 56) + '" y="72" text-anchor="middle" class="boxh">' + t(k + "H") + '</text>' +
        '<text x="' + (x + 56) + '" y="108" text-anchor="middle" class="boxc">' + t(k + "C") + '</text>'
      ).join("");
  } else if (key === "warnings") {
    body = `
      <text x="190" y="20" text-anchor="middle" class="ttl">${t("painless")}</text>
      <rect x="16" y="40" width="108" height="56" rx="8" fill="#78350f"/>
      <text x="70" y="72" text-anchor="middle">${t("tea")}</text>
      <rect x="136" y="40" width="108" height="56" rx="8" fill="#57534e"/>
      <text x="190" y="72" text-anchor="middle">${t("clay")}</text>
      <rect x="256" y="40" width="108" height="56" rx="8" fill="#854d0e"/>
      <text x="310" y="72" text-anchor="middle">${t("itch")}</text>
      <text x="190" y="132" text-anchor="middle" class="pulse">${t("gilbert")}</text>`;
  } else if (key === "tests") {
    body = `
      <text x="190" y="22" text-anchor="middle" class="ttl">${t("blood")}</text>
      <rect x="24" y="50" width="100" height="80" rx="10" fill="#713f12" class="bob"/>
      <text x="74" y="94" text-anchor="middle" font-size="11">${t("blood")}</text>
      <rect x="140" y="50" width="100" height="80" rx="10" fill="#854d0e" class="bob"/>
      <text x="190" y="94" text-anchor="middle">${t("got")}</text>
      <rect x="256" y="50" width="100" height="80" rx="10" fill="#365314" class="bob"/>
      <text x="306" y="94" text-anchor="middle" font-size="11">${t("us")}</text>`;
  } else if (key === "hepatitis") {
    body = `
      <text x="190" y="28" text-anchor="middle" class="ttl">${t("hbv")}</text>
      <circle cx="120" cy="100" r="36" fill="#b45309" class="pulse"/>
      <text x="120" y="106" text-anchor="middle">B</text>
      <circle cx="230" cy="100" r="36" fill="#a16207" class="pulse"/>
      <text x="230" y="106" text-anchor="middle">C</text>
      <text x="190" y="164" text-anchor="middle">${t("know")}</text>`;
  } else {
    body = `
      <text x="190" y="28" text-anchor="middle" class="ttl">${t("er")}</text>
      <rect x="30" y="52" width="320" height="46" rx="10" fill="#7f1d1d" class="pulse"/>
      <text x="190" y="80" text-anchor="middle">${t("er")}</text>
      <rect x="30" y="112" width="320" height="46" rx="10" fill="#713f12"/>
      <text x="190" y="140" text-anchor="middle" font-size="11">${t("tips")}</text>`;
  }
  const fits = FIT[key] || FIT.er_tips;
  let index = 0;
  body = body.replace(/<text /g, () => '<text data-fit="' + fits[index++].join(",") + '" ');
  return `<svg class="yellow-svg" viewBox="0 0 380 185" xmlns="http://www.w3.org/2000/svg" role="img">${CSS}${body}</svg>`;
}
