// Cholesterol & LDL: 12 animated SVG explainers (warm amber-crimson cardiovascular palette).
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const T = {
  liver: { en: "Liver = cholesterol factory", "zh-TW": "肝臟＝膽固醇工廠", id: "Hati = pabrik kolesterol", ja: "肝臓＝コレステロール工場", fr: "Foie = usine à cholestérol" },
  made: { en: "Made by liver 70–80%", "zh-TW": "肝臟自己做 7–8 成", id: "Dibikin hati 70–80%", ja: "肝臓で作る 7〜8割", fr: "Fabriqué par le foie 70–80 %" },
  food: { en: "From food 20–30%", "zh-TW": "來自食物 2–3 成", id: "Dari makanan 20–30%", ja: "食べ物から 2〜3割", fr: "Vient de l'alimentation 20–30 %" },
  use1: { en: "Cell walls", "zh-TW": "細胞外牆", id: "Dinding sel", ja: "細胞のかべ", fr: "Parois des cellules" },
  use2: { en: "Hormones", "zh-TW": "荷爾蒙", id: "Hormon", ja: "ホルモン", fr: "Hormones" },
  use3: { en: "Vitamin D", "zh-TW": "維生素 D", id: "Vitamin D", ja: "ビタミンD", fr: "Vitamine D" },
  highway: { en: "Bloodstream highway", "zh-TW": "血液高速公路", id: "Jalan raya darah", ja: "血液の道路", fr: "Autoroute sanguine" },
  ldlTruck: { en: "LDL delivery truck → cells", "zh-TW": "LDL 送貨車 → 送到全身細胞", id: "Truk pengantar LDL → sel", ja: "LDL 配達トラック → 細胞へ", fr: "Camion LDL → vers les cellules" },
  hdlTruck: { en: "HDL cleanup truck → liver", "zh-TW": "HDL 清道夫 → 載回肝臟", id: "Truk pembersih HDL → hati", ja: "HDL 掃除トラック → 肝臓へ", fr: "Camion HDL → retour au foie" },
  cells: { en: "Body cells", "zh-TW": "全身細胞", id: "Sel badan", ja: "体の細胞", fr: "Cellules" },
  jam: { en: "Too many LDL → traffic jam", "zh-TW": "LDL 太多 → 大塞車", id: "LDL kebanyakan → macet", ja: "LDLが多すぎ → 渋滞", fr: "Trop de LDL → embouteillage" },
  slip: { en: "Extra LDL slips under the lining", "zh-TW": "多的 LDL 鑽進內皮底下", id: "Sisa LDL nyelip ke bawah lapisan", ja: "余ったLDLが膜の下へ", fr: "Le surplus de LDL passe sous la paroi" },
  lining: { en: "Artery lining", "zh-TW": "血管內皮", id: "Lapisan pembuluh", ja: "血管の内側", fr: "Paroi interne" },
  tc: { en: "Total cholesterol", "zh-TW": "總膽固醇", id: "Kolesterol total", ja: "総コレステロール", fr: "Cholestérol total" },
  ldl: { en: "LDL (bad)", "zh-TW": "LDL（壞膽固醇）", id: "LDL (jahat)", ja: "LDL（悪玉）", fr: "LDL (mauvais)" },
  hdl: { en: "HDL (good) ↑ better", "zh-TW": "HDL（好膽固醇）越高越好", id: "HDL (baik) ↑ lebih baik", ja: "HDL（善玉）高いほど良い", fr: "HDL (bon) ↑ mieux" },
  tg: { en: "Triglycerides", "zh-TW": "三酸甘油酯", id: "Trigliserida", ja: "中性脂肪", fr: "Triglycérides" },
  ldlT: { en: "< 130 · risk < 100 / < 70", "zh-TW": "< 130・高風險 < 100／< 70", id: "< 130 · risiko < 100 / < 70", ja: "< 130・高リスク < 100／< 70", fr: "< 130 · risque < 100 / < 70" },
  hdlT: { en: "M ≥ 40 · W ≥ 50", "zh-TW": "男 ≥ 40・女 ≥ 50", id: "Pria ≥ 40 · Wanita ≥ 50", ja: "男性 ≥ 40・女性 ≥ 50", fr: "H ≥ 40 · F ≥ 50" },
  sum: { en: "Total = LDL + HDL + others", "zh-TW": "總膽固醇＝LDL＋HDL＋其他", id: "Total = LDL + HDL + lain", ja: "総＝LDL＋HDL＋その他", fr: "Total = LDL + HDL + autres" },
  caseA: { en: "Total > 200 but mostly HDL: OK", "zh-TW": "總數 > 200 但多是 HDL：沒事", id: "Total > 200 tapi banyak HDL: aman", ja: "総 > 200 でもHDLが多い：OK", fr: "Total > 200 mais surtout HDL : OK" },
  caseB: { en: "Total ≈ 200 but LDL high: watch", "zh-TW": "總數剛好 200 但 LDL 偏高：要注意", id: "Total ≈ 200 tapi LDL tinggi: hati-hati", ja: "総 ≈ 200 でもLDL高め：注意", fr: "Total ≈ 200 mais LDL élevé : attention" },
  sugar: { en: "High blood sugar", "zh-TW": "血糖偏高", id: "Gula darah tinggi", ja: "血糖が高い", fr: "Glycémie élevée" },
  tgUp: { en: "Triglycerides ↑", "zh-TW": "三酸甘油酯 ↑", id: "Trigliserida ↑", ja: "中性脂肪 ↑", fr: "Triglycérides ↑" },
  smallLdl: { en: "Small, sticky LDL", "zh-TW": "變小、變黏的 LDL", id: "LDL kecil & lengket", ja: "小さくベタベタのLDL", fr: "LDL petit et collant" },
  plaque: { en: "Yellowish plaque", "zh-TW": "黃白色粥狀斑塊", id: "Plak kekuningan", ja: "プラーク", fr: "Plaque jaunâtre" },
  oxid: { en: "Oxidized LDL", "zh-TW": "被氧化的 LDL", id: "LDL teroksidasi", ja: "酸化したLDL", fr: "LDL oxydé" },
  immune: { en: "Immune cleanup cell (stuck)", "zh-TW": "免疫清潔細胞（卡住）", id: "Sel kekebalan (nyangkut)", ja: "免疫の掃除細胞（止まる）", fr: "Cellule immunitaire (coincée)" },
  narrow: { en: "Narrowed passage", "zh-TW": "通道變窄", id: "Jalan makin sempit", ja: "通り道がせまい", fr: "Passage rétréci" },
  thinCap: { en: "Thin cap cracks", "zh-TW": "薄皮裂開", id: "Kulit tipis pecah", ja: "うすいふたが破れる", fr: "La fine coque se fissure" },
  clot: { en: "Blood clot blocks it", "zh-TW": "血塊堵住血管", id: "Gumpalan nutup pembuluh", ja: "血のかたまりでつまる", fr: "Le caillot bouche l'artère" },
  silent: { en: "No symptoms before ~50% blocked", "zh-TW": "塞到約一半前常沒症狀", id: "Nggak kerasa sampai ~50% tersumbat", ja: "約5割つまるまで症状なし", fr: "Aucun symptôme avant ~50 %" },
  heart: { en: "Heart → heart attack", "zh-TW": "心臟 → 心肌梗塞", id: "Jantung → serangan jantung", ja: "心臓 → 心筋梗塞", fr: "Cœur → infarctus" },
  brain: { en: "Brain → stroke", "zh-TW": "腦部 → 中風", id: "Otak → stroke", ja: "脳 → 脳卒中", fr: "Cerveau → AVC" },
  leg: { en: "Legs → pain walking", "zh-TW": "腿部 → 走路腳痛", id: "Kaki → sakit pas jalan", ja: "足 → 歩くと痛い", fr: "Jambes → douleur en marchant" },
  bloodTest: { en: "Blood test finds it early", "zh-TW": "抽血才能提早發現", id: "Tes darah nemuin lebih awal", ja: "血液検査で早めに発見", fr: "La prise de sang le détecte tôt" },
  bad: { en: "Less: fatty meat, butter, pastry, fried", "zh-TW": "少吃：肥肉、奶油、酥皮、油炸", id: "Kurangi: daging berlemak, mentega, gorengan", ja: "へらす：脂身・バター・揚げ物", fr: "Moins : viande grasse, beurre, fritures" },
  good: { en: "More: olive oil, nuts, oily fish", "zh-TW": "多換：橄欖油、堅果、深海魚", id: "Ganti: minyak zaitun, kacang, ikan", ja: "ふやす：オリーブ油・ナッツ・青魚", fr: "Plus : huile d'olive, noix, poisson" },
  doors: { en: "LDL receptor doors on the liver", "zh-TW": "肝臟上回收 LDL 的小門", id: "Pintu LDL di hati", ja: "肝臓のLDLのドア", fr: "Portes récepteurs du LDL" },
  sponge: { en: "Soluble fiber = sponge", "zh-TW": "水溶性纖維＝海綿", id: "Serat larut = spons", ja: "水溶性食物繊維＝スポンジ", fr: "Fibres solubles = éponge" },
  bile: { en: "Grabs bile acids → out", "zh-TW": "抓住膽酸 → 排出", id: "Nangkep asam empedu → keluar", ja: "胆汁酸をつかんで排出", fr: "Attrape les acides biliaires → dehors" },
  gut: { en: "Gut", "zh-TW": "腸道", id: "Usus", ja: "腸", fr: "Intestin" },
  exercise: { en: "Aerobic exercise → HDL ↑", "zh-TW": "有氧運動 → HDL ↑", id: "Olahraga aerobik → HDL ↑", ja: "有酸素運動 → HDL ↑", fr: "Exercice d'endurance → HDL ↑" },
  genes: { en: "Genetics: clean diet, still high", "zh-TW": "體質：吃很清淡，LDL 仍高", id: "Keturunan: makan ringan, tetap tinggi", ja: "体質：あっさりでも高い", fr: "Hérédité : mange léger, LDL élevé" },
  statin: { en: "Statin → more receptor doors", "zh-TW": "Statin → 多開回收小門", id: "Statin → pintu LDL bertambah", ja: "スタチン → LDLのドアが増える", fr: "Statine → plus de portes" },
  recheck: { en: "Recheck every 3–6 months", "zh-TW": "每 3–6 個月抽血追蹤", id: "Cek ulang tiap 3–6 bulan", ja: "3〜6か月ごとにチェック", fr: "Contrôle tous les 3–6 mois" },
};
const lbl = (k, l) => esc(T[k]?.[l] ?? T[k]?.en ?? k);

const GOLD = "#fbbf24", TEAL = "#2dd4bf", RED = "#f87171";

function truck(x, y, color, label, flip) {
  const d = flip ? -1 : 1;
  return '<g transform="translate(' + x + "," + y + ') scale(' + d + ',1)">' +
    '<rect x="-22" y="-11" width="28" height="18" rx="3" fill="' + color + '"/>' +
    '<path d="M6,-7 H14 L19,-1 V7 H6 Z" fill="' + color + '" opacity="0.85"/>' +
    '<circle cx="-14" cy="9" r="4" fill="#1f2937" stroke="#e5e7eb" stroke-width="1.2"/><circle cx="12" cy="9" r="4" fill="#1f2937" stroke="#e5e7eb" stroke-width="1.2"/>' +
    '<text x="-8" y="3" text-anchor="middle" class="ck" transform="scale(' + d + ',1)">' + label + "</text></g>";
}
function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>'; }

function liverShape(x, y, sc, fill) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + (sc || 1) + ')"><path d="M-60,0 C-60,-30 -10,-40 40,-32 C70,-28 72,-2 50,14 C20,32 -40,30 -60,0 Z" fill="' + (fill || "#9a3b2e") + '" stroke="#f5b27a" stroke-width="1.5"/><path d="M-5,-34 Q0,0 -2,28" stroke="#6b241b" stroke-width="1.5" fill="none"/></g>';
}
function arteryTube(y0, y1, plaqueTop, plaqueBot) {
  // horizontal artery: outer wall, lining, lumen
  return '<rect x="10" y="' + y0 + '" width="340" height="' + (y1 - y0) + '" rx="18" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1.5"/>' +
    '<rect x="16" y="' + (y0 + 8) + '" width="328" height="' + (y1 - y0 - 16) + '" rx="12" fill="#991b1b"/>' +
    (plaqueTop || "");
}

export function cholSvg(art, l = "en") {
  const wrap = (inner) =>
    '<svg viewBox="0 0 360 220" width="100%" height="100%" role="img" xmlns="http://www.w3.org/2000/svg"><defs>' +
    '<linearGradient id="chBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1c0f12"/><stop offset="100%" stop-color="#0b0708"/></linearGradient>' +
    '<radialGradient id="chGlow"><stop offset="0%" stop-color="#f59e0b" stop-opacity="0.45"/><stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/></radialGradient>' +
    '<style>.ct{font:600 10.5px system-ui,-apple-system,sans-serif;fill:#fde8d0}.cs{font:500 9.2px system-ui,-apple-system,sans-serif;fill:#f3bfa0}.ck{font:800 8.5px system-ui,-apple-system,sans-serif;fill:#1f1305}.cp{animation:chp 2s ease-in-out infinite}@keyframes chp{0%,100%{opacity:.5}50%{opacity:1}}.cd{stroke-dasharray:6 6;animation:chd 1.6s linear infinite}@keyframes chd{to{stroke-dashoffset:-24}}.cflow{animation:chf 3.2s linear infinite}@keyframes chf{0%{transform:translateX(0)}100%{transform:translateX(40px)}}.cspin{transform-box:fill-box;transform-origin:center;animation:chs 6s linear infinite}@keyframes chs{to{transform:rotate(360deg)}}</style>' +
    '<rect width="360" height="220" rx="12" fill="url(#chBg)"/></defs>' + inner + "</svg>";

  if (art === "ch_factory") {
    let cells = "";
    const pts = [[60, 40], [60, 105], [60, 170]];
    const uses = ["use1", "use2", "use3"];
    pts.forEach(([x, y], i) => {
      cells += '<g transform="translate(' + x + "," + y + ')">' +
        (i === 0 ? '<circle r="20" fill="none" stroke="#fcd34d" stroke-width="4" class="cp"/><circle r="10" fill="#7c2d12"/>'
          : i === 1 ? '<path d="M0,-20 L17,-10 V10 L0,20 L-17,10 V-10 Z" fill="#b45309" stroke="#fcd34d" stroke-width="1.5"/>'
          : '<circle r="16" fill="#fde68a" class="cp"/><g stroke="#fde68a" stroke-width="2"><path d="M-24,0 H24"/><path d="M0,-24 V24"/></g>') +
        '<text x="30" y="4" class="cs">' + lbl(uses[i], l) + "</text></g>";
    });
    return wrap(
      '<circle cx="232" cy="100" r="90" fill="url(#chGlow)"/>' +
      liverShape(232, 92, 1.0) +
      '<g class="cspin" transform="translate(232,92)"><circle r="12" fill="none" stroke="#fde68a" stroke-width="3" stroke-dasharray="6 4"/></g>' +
      '<text x="232" y="150" text-anchor="middle" class="ct">' + lbl("liver", l) + "</text>" +
      '<g transform="translate(150,168)"><rect width="196" height="14" rx="7" fill="#3b1d16"/><rect width="150" height="14" rx="7" fill="#f59e0b" class="cp"/><rect x="150" width="46" height="14" rx="7" fill="#60a5fa"/></g>' +
      '<text x="150" y="200" class="cs" fill="#fcd34d">' + lbl("made", l) + '</text>' +
      '<text x="350" y="212" text-anchor="end" class="cs" fill="#93c5fd">' + lbl("food", l) + "</text>" +
      cells +
      '<g stroke="#fcd34d" stroke-width="1.6" fill="none" class="cd" opacity="0.8"><path d="M175,80 Q140,55 96,42"/><path d="M172,92 Q135,100 96,105"/><path d="M176,106 Q140,140 96,168"/></g>'
    );
  }

  if (art === "ch_trucks") {
    return wrap(
      '<rect x="10" y="34" width="340" height="150" rx="20" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1.5"/>' +
      '<text x="180" y="22" text-anchor="middle" class="ct">' + lbl("highway", l) + "</text>" +
      liverShape(48, 108, 0.55) +
      '<g transform="translate(318,108)"><circle r="20" fill="#9a3412" stroke="#fdba74"/><circle r="8" fill="#fed7aa"/></g>' +
      '<text x="318" y="150" text-anchor="middle" class="cs">' + lbl("cells", l) + "</text>" +
      '<line x1="80" y1="108" x2="290" y2="108" stroke="#fecaca" stroke-width="1.2" stroke-dasharray="8 8" opacity="0.5"/>' +
      '<g><animateTransform attributeName="transform" type="translate" from="-60 0" to="60 0" dur="4s" repeatCount="indefinite"/>' +
      truck(150, 76, GOLD, "LDL", false) + truck(220, 76, GOLD, "LDL", false) + "</g>" +
      '<g><animateTransform attributeName="transform" type="translate" from="60 0" to="-60 0" dur="4.5s" repeatCount="indefinite"/>' +
      truck(190, 142, TEAL, "HDL", true) + "</g>" +
      '<path d="M290,62 H110 M120,56 L110,62 L120,68" stroke="#fcd34d" stroke-width="1.5" fill="none" opacity="0" />' +
      '<text x="185" y="48" text-anchor="middle" class="cs" fill="#fcd34d">' + lbl("ldlTruck", l) + " ▶</text>" +
      '<text x="185" y="176" text-anchor="middle" class="cs" fill="#5eead4">◀ ' + lbl("hdlTruck", l) + "</text>"
    );
  }

  if (art === "ch_traffic") {
    let jam = "";
    for (let i = 0; i < 7; i++) jam += truck(62 + i * 38, 62 + (i % 2) * 6, GOLD, "LDL", false);
    for (let i = 0; i < 3; i++) jam += dot(90 + i * 70, 150, 5, GOLD);
    return wrap(
      arteryTube(30, 196) +
      '<text x="180" y="20" text-anchor="middle" class="ct">' + lbl("jam", l) + "</text>" +
      '<rect x="16" y="112" width="328" height="8" fill="#fecaca" opacity="0.55"/>' +
      '<rect x="16" y="120" width="328" height="64" fill="#450a0a"/>' +
      '<text x="26" y="134" class="cs">' + lbl("lining", l) + "</text>" +
      jam +
      '<g class="cp">' + dot(120, 146, 5.5, "#f59e0b") + dot(190, 156, 5.5, "#f59e0b") + dot(262, 144, 5.5, "#f59e0b") + "</g>" +
      '<g stroke="#fbbf24" stroke-width="1.6" fill="none"><path d="M120,90 V140 M115,134 L120,141 L125,134"/><path d="M190,92 V150 M185,144 L190,151 L195,144"/><path d="M262,92 V138 M257,132 L262,139 L267,132"/></g>' +
      '<text x="180" y="204" text-anchor="middle" class="cs" fill="#fcd34d">' + lbl("slip", l) + "</text>"
    );
  }

  if (art === "ch_panel") {
    const rows = [
      ["tc", "< 200", 0.62, "#60a5fa", ""],
      ["ldl", "< 130", 0.5, GOLD, "ldlT"],
      ["hdl", "≥ 40 / 50", 0.42, TEAL, "hdlT"],
      ["tg", "< 150", 0.55, "#fb923c", ""],
    ];
    let g = "";
    rows.forEach(([k, tgt, frac, c, sub], i) => {
      const y = 22 + i * 48;
      g += '<text x="18" y="' + (y + 10) + '" class="ct">' + lbl(k, l) + "</text>" +
        '<text x="342" y="' + (y + 10) + '" text-anchor="end" class="ct" fill="' + c + '">' + esc(tgt) + " mg/dL</text>" +
        '<rect x="18" y="' + (y + 17) + '" width="324" height="10" rx="5" fill="#3b1d16"/>' +
        '<rect x="18" y="' + (y + 17) + '" width="' + (324 * frac).toFixed(0) + '" height="10" rx="5" fill="' + c + '"/>' +
        '<line x1="' + (18 + 324 * (k === "hdl" ? 0.36 : frac + 0.12)).toFixed(0) + '" y1="' + (y + 13) + '" x2="' + (18 + 324 * (k === "hdl" ? 0.36 : frac + 0.12)).toFixed(0) + '" y2="' + (y + 31) + '" stroke="#fff" stroke-width="1.5" stroke-dasharray="2 2"/>' +
        (sub ? '<text x="18" y="' + (y + 40) + '" class="cs">' + lbl(sub, l) + "</text>" : "");
    });
    return wrap(g);
  }

  if (art === "ch_total") {
    return wrap(
      '<text x="180" y="20" text-anchor="middle" class="ct">' + lbl("sum", l) + "</text>" +
      // case A: tall HDL
      '<g transform="translate(30,116)"><rect width="60" height="40" fill="' + GOLD + '"/><rect y="-70" width="60" height="70" fill="' + TEAL + '"/><rect y="-80" width="60" height="10" fill="#94a3b8"/></g>' +
      '<line x1="20" y1="86" x2="130" y2="86" stroke="#fff" stroke-width="1.2" stroke-dasharray="4 3"/><text x="126" y="82" text-anchor="end" class="cs" fill="#fff">200</text>' +
      '<text x="60" y="140" text-anchor="middle" class="ck">LDL</text>' +
      '<text x="60" y="76" text-anchor="middle" class="ck" style="fill:#053b34">HDL</text>' +
      // case B
      '<g transform="translate(200,116)"><rect width="60" height="92" fill="' + GOLD + '"/><rect y="-22" width="60" height="22" fill="' + TEAL + '"/><rect y="-30" width="60" height="8" fill="#94a3b8"/></g>' +
      '<line x1="190" y1="86" x2="300" y2="86" stroke="#fff" stroke-width="1.2" stroke-dasharray="4 3"/><text x="296" y="82" text-anchor="end" class="cs" fill="#fff">200</text>' +
      '<text x="230" y="122" text-anchor="middle" class="ck">LDL</text><text x="230" y="106" text-anchor="middle" class="ck" style="fill:#053b34">HDL</text>' +
      '<ellipse cx="230" cy="80" rx="40" ry="52" fill="none" stroke="' + RED + '" stroke-width="2" class="cp"/>' +
      '<rect x="14" y="150" width="156" height="56" rx="8" fill="#0f2a26" stroke="' + TEAL + '"/>' +
      '<text x="92" y="172" text-anchor="middle" class="cs" fill="#5eead4">✔</text>' +
      '' +
      '<text x="92" y="190" text-anchor="middle" class="cs" fill="#99f6e4">' + lbl("caseA", l) + "</text>" +
      '<rect x="186" y="150" width="160" height="56" rx="8" fill="#3b0d0d" stroke="' + RED + '"/>' +
      '<text x="266" y="172" text-anchor="middle" class="cs" fill="#fca5a5">⚠</text>' +
      '<text x="266" y="190" text-anchor="middle" class="cs" fill="#fecaca">' + lbl("caseB", l) + "</text>"
    );
  }

  if (art === "ch_sugar") {
    let small = "";
    for (let i = 0; i < 8; i++) small += '<g transform="translate(' + (205 + (i % 4) * 34) + "," + (120 + Math.floor(i / 4) * 32) + ')"><circle r="7" fill="' + GOLD + '" stroke="#fde68a"/><circle r="11" fill="none" stroke="#f59e0b" stroke-width="1" stroke-dasharray="2 2" class="cp"/></g>';
    let big = "";
    for (let i = 0; i < 4; i++) big += dot(40 + i * 34, 130, 11, GOLD);
    return wrap(
      '<rect x="110" y="14" width="140" height="40" rx="10" fill="#3b0d0d" stroke="' + RED + '" stroke-width="1.5" class="cp"/>' +
      '<text x="180" y="32" text-anchor="middle" class="ct">' + lbl("sugar", l) + '</text><text x="180" y="47" text-anchor="middle" class="cs" fill="#fdba74">' + lbl("tgUp", l) + "</text>" +
      '<g stroke="#fb923c" stroke-width="1.6" fill="none"><path d="M130,56 L90,100 M90,100 l2,-9 M90,100 l9,-2"/><path d="M230,56 L260,100 M260,100 l-9,-2 M260,100 l-2,-9"/></g>' +
      '<rect x="14" y="100" width="150" height="100" rx="10" fill="#1f1214" stroke="#7f1d1d"/>' + big +
      '<text x="89" y="180" text-anchor="middle" class="cs">LDL</text>' +
      '<rect x="190" y="100" width="156" height="100" rx="10" fill="#3b0d0d" stroke="' + RED + '"/>' + small +
      '<text x="268" y="192" text-anchor="middle" class="cs" fill="#fcd34d">' + lbl("smallLdl", l) + "</text>" +
      '<path d="M166,150 H188 M182,145 L188,150 L182,155" stroke="#fca5a5" stroke-width="2" fill="none"/>'
    );
  }

  if (art === "ch_plaque") {
    return wrap(
      '<rect x="10" y="22" width="340" height="60" rx="10" fill="#7f1d1d"/>' +
      '<text x="180" y="16" text-anchor="middle" class="ct">' + lbl("highway", l) + "</text>" +
      truck(80, 52, GOLD, "LDL", false) + truck(170, 52, GOLD, "LDL", false) + truck(260, 52, GOLD, "LDL", false) +
      '<path d="M10,84 H350 V96 H10 Z" fill="#fecaca" opacity="0.6"/>' +
      '<rect x="10" y="96" width="340" height="112" fill="#450a0a"/>' +
      '<text x="16" y="93" class="cs">' + lbl("lining", l) + "</text>" +
      // plaque mound under lining
      '<path d="M70,96 C90,96 100,150 140,168 C190,190 250,186 290,160 C310,146 300,96 320,96 Z" fill="#fcd34d" opacity="0.85" stroke="#f59e0b" stroke-width="1.5"/>' +
      '<g class="cp">' + dot(130, 150, 5, "#b45309") + dot(160, 164, 5, "#b45309") + dot(250, 160, 5, "#b47309") + "</g>" +
      '<circle cx="200" cy="150" r="13" fill="#fb923c" stroke="#fff" stroke-width="1.2"/><circle cx="226" cy="140" r="12" fill="#fb923c" stroke="#fff" stroke-width="1.2"/>' +
      '<g stroke="#fbbf24" stroke-width="1.6" fill="none"><path d="M150,62 V110 M145,104 L150,111 L155,104"/></g>' +
      '<text x="196" y="204" text-anchor="middle" class="ck" style="fill:#3b1d05">' + lbl("plaque", l) + "</text>" +
      '<text x="120" y="124" class="cs" fill="#fcd34d">' + lbl("oxid", l) + "</text>" +
      '<text x="344" y="124" text-anchor="end" class="cs" fill="#fdba74">' + lbl("immune", l) + "</text>"
    );
  }

  if (art === "ch_rupture") {
    return wrap(
      // left: narrowing cross-section
      '<g transform="translate(90,96)"><circle r="70" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1.5"/><circle r="58" fill="#991b1b"/>' +
      '<path d="M-58,0 A58,58 0 1,1 58,0 A40,40 0 1,0 -30,30 A40,50 0 0,0 -58,0 Z" fill="#fcd34d" opacity="0.9"/>' +
      '<circle cx="6" cy="-4" r="26" fill="#dc2626"/><g class="cflow">' + dot(-8, -8, 4, "#fecaca") + dot(10, 2, 4, "#fecaca") + dot(0, 10, 4, "#fecaca") + "</g></g>" +
      '<text x="90" y="190" text-anchor="middle" class="cs" fill="#fcd34d">' + lbl("narrow", l) + "</text>" +
      // right: rupture + clot
      '<g transform="translate(266,96)"><circle r="70" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1.5"/><circle r="58" fill="#991b1b"/>' +
      '<path d="M-56,14 A58,58 0 0,1 10,57 L6,40 A40,40 0 0,0 -40,12 Z" fill="#fcd34d" opacity="0.9"/>' +
      '<path d="M-22,34 L-14,26 L-8,36" stroke="#fff" stroke-width="2.2" fill="none" class="cp"/>' +
      '<g class="cp"><circle cx="-6" cy="10" r="20" fill="#450a0a" stroke="#7f1d1d" stroke-width="2"/><circle cx="-14" cy="4" r="7" fill="#5b0f0f"/><circle cx="4" cy="16" r="6" fill="#5b0f0f"/></g></g>' +
      '<text x="266" y="184" text-anchor="middle" class="cs" fill="#fecaca">' + lbl("thinCap", l) + "</text>" +
      '<text x="266" y="200" text-anchor="middle" class="cs" fill="#fca5a5">' + lbl("clot", l) + "</text>"
    );
  }

  if (art === "ch_silent") {
    return wrap(
      // body outline
      '<g transform="translate(80,0)" stroke="#fdba74" stroke-width="2" fill="#2a1416"><circle cx="0" cy="30" r="16"/><path d="M-12,48 H12 L26,70 L20,120 L12,112 L10,170 L2,210 H-6 L-8,170 L-12,112 L-20,120 L-26,70 Z"/></g>' +
      '<circle cx="80" cy="84" r="8" fill="' + RED + '" class="cp"/>' +
      '<circle cx="80" cy="30" r="7" fill="#fb923c" class="cp"/>' +
      '<circle cx="84" cy="160" r="6" fill="#fbbf24" class="cp"/>' +
      '<text x="150" y="24" class="ct">' + lbl("silent", l) + "</text>" +
      '<rect x="146" y="36" width="200" height="26" rx="6" fill="#3b0d0d" stroke="' + RED + '"/><text x="156" y="53" class="cs" fill="#fecaca">♥ ' + lbl("heart", l) + "</text>" +
      '<rect x="146" y="70" width="200" height="26" rx="6" fill="#3b1d0d" stroke="#fb923c"/><text x="156" y="87" class="cs" fill="#fed7aa">◉ ' + lbl("brain", l) + "</text>" +
      '<rect x="146" y="104" width="200" height="26" rx="6" fill="#3b2a0d" stroke="#fbbf24"/><text x="156" y="121" class="cs" fill="#fde68a">🦵 ' + lbl("leg", l) + "</text>" +
      '<g transform="translate(150,146)"><rect width="14" height="56" rx="5" fill="#e0f2fe" stroke="#7dd3fc"/><rect x="2" y="26" width="10" height="28" rx="3" fill="#dc2626" class="cp"/></g>' +
      '<text x="176" y="178" class="ct" fill="#bae6fd">🩸 ' + lbl("bloodTest", l) + "</text>"
    );
  }

  if (art === "ch_fats") {
    const doors = (x, n, c) => { let o = ""; for (let i = 0; i < n; i++) o += '<rect x="' + (x + i * 20) + '" y="150" width="12" height="16" rx="3" fill="' + c + '" stroke="#fde68a"/>'; return o; };
    return wrap(
      '<rect x="12" y="16" width="160" height="118" rx="10" fill="#3b0d0d" stroke="' + RED + '"/>' +
      '<text x="92" y="34" text-anchor="middle" class="cs" fill="#fecaca">✖</text>' +
      '<text x="92" y="52" text-anchor="middle" class="cs" fill="#fecaca">' + lbl("bad", l).split(":")[0] + ":</text>" +
      '<text x="92" y="68" text-anchor="middle" class="cs">' + lbl("bad", l).split(":").slice(1).join(":") + "</text>" +
      '<g transform="translate(40,84)"><ellipse rx="22" ry="14" fill="#f9a8d4"/><ellipse rx="10" ry="6" fill="#fdf2f8"/></g>' +
      '<g transform="translate(92,86)"><rect x="-16" y="-10" width="32" height="20" rx="3" fill="#fde68a"/></g>' +
      '<g transform="translate(136,86)"><path d="M-12,10 L-8,-10 H8 L12,10 Z" fill="#f59e0b"/><path d="M-6,-10 L0,-18 L6,-10" stroke="#fdba74" fill="none"/></g>' +
      '<rect x="188" y="16" width="160" height="118" rx="10" fill="#0f2a26" stroke="' + TEAL + '"/>' +
      '<text x="268" y="34" text-anchor="middle" class="cs" fill="#99f6e4">✔</text>' +
      '<text x="268" y="52" text-anchor="middle" class="cs" fill="#99f6e4">' + lbl("good", l).split(":")[0] + ":</text>" +
      '<text x="268" y="68" text-anchor="middle" class="cs">' + lbl("good", l).split(":").slice(1).join(":") + "</text>" +
      '<g transform="translate(214,88)"><path d="M-7,-14 H7 V12 Q0,18 -7,12 Z" fill="#84cc16" stroke="#d9f99d"/></g>' +
      '<g transform="translate(266,88)"><ellipse rx="9" ry="14" fill="#b45309"/><ellipse cx="14" cy="4" rx="8" ry="12" fill="#d97706"/></g>' +
      '<g transform="translate(314,88)"><path d="M-18,0 Q-6,-12 8,-6 L18,-12 V12 L8,6 Q-6,12 -18,0 Z" fill="#60a5fa"/></g>' +
      liverShape(180, 196, 0.0) +
      '<rect x="12" y="142" width="336" height="68" rx="10" fill="#9a3b2e" stroke="#f5b27a" stroke-width="1.2"/>' +
      doors(40, 3, "#7f1d1d") + doors(216, 6, TEAL) +
      '<text x="180" y="204" text-anchor="middle" class="cs" fill="#fde8d0">' + lbl("doors", l) + "</text>" +
      '<g class="cp">' + truck(70, 126, GOLD, "LDL", false) + "</g>"
    );
  }

  if (art === "ch_fiber") {
    let sponge = "";
    const holes = [[0, 0], [14, -10], [-12, 12], [16, 14], [-16, -12], [4, 18]];
    return wrap(
      '<path d="M10,60 Q90,40 180,60 T350,60 V200 H10 Z" fill="#3b1216" stroke="#fb923c" stroke-width="1.5"/>' +
      '<text x="20" y="52" class="cs">' + lbl("gut", l) + "</text>" +
      '<g transform="translate(110,130)"><rect x="-46" y="-36" width="92" height="72" rx="16" fill="#facc15" stroke="#fde68a" stroke-width="2"/>' +
      holes.map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#a16207" opacity="0.7"/>').join("") + "</g>" +
      '<g class="cp">' + dot(40, 100, 5, "#a3e635") + dot(56, 150, 5, "#a3e635") + dot(36, 176, 5, "#a3e635") + dot(176, 104, 5, "#a3e635") + "</g>" +
      '<g stroke="#a3e635" stroke-width="1.4" fill="none" class="cd"><path d="M44,102 Q60,112 70,120"/><path d="M58,148 Q64,142 70,140"/></g>' +
      '<text x="110" y="214" text-anchor="middle" class="cs" fill="#fde68a">' + lbl("sponge", l) + "</text>" +
      '<text x="40" y="84" class="cs" fill="#d9f99d">' + lbl("bile", l) + "</text>" +
      '<path d="M160,150 Q220,170 300,176" stroke="#d9f99d" stroke-width="2" fill="none" class="cd"/>' +
      // exercise
      '<g transform="translate(270,110)"><circle cy="-30" r="9" fill="#fdba74"/><path d="M0,-20 L-4,6 L-18,30 M-4,6 L12,26 M-2,-12 L-18,-4 M-2,-12 L16,-20" stroke="#fdba74" stroke-width="4" fill="none" stroke-linecap="round" class="cp"/></g>' +
      '<text x="262" y="40" text-anchor="middle" class="cs" fill="#5eead4">' + lbl("exercise", l) + "</text>" +
      truck(296, 70, TEAL, "HDL", true)
    );
  }

  // ch_statin
  let doors = "";
  for (let i = 0; i < 7; i++) doors += '<rect x="' + (120 + i * 20) + '" y="118" width="12" height="18" rx="3" fill="' + TEAL + '" stroke="#fde68a" class="' + (i > 2 ? "cp" : "") + '"/>';
  return wrap(
    '<rect x="12" y="14" width="150" height="52" rx="8" fill="#1f1214" stroke="#fb923c"/>' +
    '<text x="87" y="36" text-anchor="middle" class="cs">' + lbl("genes", l).split(":")[0] + "</text>" +
    '<text x="87" y="52" text-anchor="middle" class="cs" fill="#fdba74">' + (lbl("genes", l).split(":")[1] || "") + "</text>" +
    '<g transform="translate(250,40)"><rect x="-26" y="-12" width="52" height="24" rx="12" fill="#f8fafc"/><rect x="0" y="-12" width="26" height="24" rx="12" fill="#f472b6"/><text x="0" y="28" text-anchor="middle" class="cs" fill="#fbcfe8">Statin</text></g>' +
    liverShape(180, 160, 1.25) +
    doors +
    '<g class="cp">' + truck(70, 100, GOLD, "LDL", false) + truck(300, 100, GOLD, "LDL", true) + "</g>" +
    '<text x="180" y="108" text-anchor="middle" class="cs" fill="#99f6e4">' + lbl("statin", l) + "</text>" +
    '<g transform="translate(262,176)"><rect width="86" height="34" rx="6" fill="#f8fafc" opacity="0.92"/><rect x="6" y="6" width="18" height="22" rx="2" fill="#fecaca"/><path d="M32,10 H78 M32,18 H72 M32,26 H76" stroke="#64748b" stroke-width="2"/></g>' +
    '<text x="180" y="214" text-anchor="middle" class="ct" fill="#bae6fd">🗓 ' + lbl("recheck", l) + "</text>"
  );
}
