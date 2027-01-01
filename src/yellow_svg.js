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
  before: { "zh-TW": "肝前：紅血球拆太快", en: "Before liver: cells break fast", id: "Sebelum hati: sel pecah cepat", ja: "肝の前：分解が速い", fr: "Avant : destruction rapide" },
  inL: { "zh-TW": "肝內：肝炎、酒、脂肪肝", en: "In liver: hepatitis, alcohol, fat", id: "Di hati: hepatitis, alkohol, lemak", ja: "肝：肝炎・酒・脂肪肝", fr: "Foie : hépatite, alcool" },
  after: { "zh-TW": "肝後：結石或腫瘤堵住", en: "After liver: stone or tumour", id: "Sesudah hati: batu atau tumor", ja: "肝のあと：結石・腫瘍", fr: "Après : calcul ou tumeur" },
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
    body = `
      <text x="190" y="20" text-anchor="middle" class="ttl">${t("liver")}</text>
      <rect x="12" y="40" width="112" height="110" rx="10" fill="#3f2a0a" stroke="#facc15"/>
      <text x="68" y="96" text-anchor="middle" font-size="11">${t("before")}</text>
      <rect x="134" y="40" width="112" height="110" rx="10" fill="#3f2a0a" stroke="#f59e0b"/>
      <text x="190" y="96" text-anchor="middle" font-size="11">${t("inL")}</text>
      <rect x="256" y="40" width="112" height="110" rx="10" fill="#3f2a0a" stroke="#fb923c"/>
      <text x="312" y="96" text-anchor="middle" font-size="11">${t("after")}</text>`;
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
  return `<svg class="yellow-svg" viewBox="0 0 380 185" xmlns="http://www.w3.org/2000/svg" role="img">${CSS}${body}</svg>`;
}
