// Anemia: 12 animated SVG explainers (rose-coral palette).
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const T = {
  rbc: { en: "Red blood cell = oxygen truck", "zh-TW": "紅血球＝送氧卡車", id: "Sel darah merah = truk oksigen", ja: "赤血球＝酸素トラック", fr: "Globule rouge = camion d'oxygène" },
  hb: { en: "Hemoglobin holds O₂ with iron", "zh-TW": "血紅素靠「鐵」抓住氧氣", id: "Hemoglobin pegang O₂ pakai besi", ja: "ヘモグロビンが鉄で酸素をつかむ", fr: "L'hémoglobine tient l'O₂ grâce au fer" },
  anemia: { en: "Anemia: too few trucks or too little cargo", "zh-TW": "貧血：車子太少或載的氧氣不夠", id: "Anemia: truk kurang / muatan kurang", ja: "貧血：トラック不足か荷物不足", fr: "Anémie : trop peu de camions ou de charge" },
  marrow: { en: "Bone marrow = factory", "zh-TW": "骨髓＝造血工廠", id: "Sumsum tulang = pabrik", ja: "骨髄＝工場", fr: "Moelle = usine" },
  days: { en: "Lifespan ≈ 120 days", "zh-TW": "壽命約 120 天", id: "Umur ≈ 120 hari", ja: "寿命 約120日", fr: "Durée de vie ≈ 120 jours" },
  spleen: { en: "Spleen = recycling plant", "zh-TW": "脾臟＝回收站", id: "Limpa = daur ulang", ja: "脾臓＝リサイクル工場", fr: "Rate = recyclage" },
  tired: { en: "Tired · short of breath", "zh-TW": "容易累・爬樓梯喘", id: "Capek · ngos-ngosan", ja: "疲れやすい・息切れ", fr: "Fatigue · essoufflement" },
  heart: { en: "Faster heartbeat", "zh-TW": "心跳加快", id: "Jantung lebih cepat", ja: "動悸", fr: "Cœur plus rapide" },
  pale: { en: "Pale eyelid / lips", "zh-TW": "眼瞼內側、嘴唇偏白", id: "Kelopak mata / bibir pucat", ja: "まぶた・くちびるが白い", fr: "Paupière / lèvres pâles" },
  cold: { en: "Cold hands & feet", "zh-TW": "手腳冰冷", id: "Tangan kaki dingin", ja: "手足が冷たい", fr: "Mains et pieds froids" },
  mild: { en: "Mild anemia: often no feeling", "zh-TW": "輕度貧血：常毫無感覺", id: "Anemia ringan: sering nggak kerasa", ja: "軽い貧血：気づかないことも", fr: "Anémie légère : souvent rien" },
  men: { en: "Men < 13.0", "zh-TW": "男性 < 13.0", id: "Pria < 13.0", ja: "男性 < 13.0", fr: "Hommes < 13,0" },
  women: { en: "Women < 12.0", "zh-TW": "女性 < 12.0", id: "Wanita < 12.0", ja: "女性 < 12.0", fr: "Femmes < 12,0" },
  lower: { en: "Lower Hb = bigger oxygen gap", "zh-TW": "Hb 越低＝送氧缺口越大", id: "Hb makin rendah = oksigen kurang", ja: "Hbが低い＝酸素不足が大きい", fr: "Hb plus bas = plus grand manque" },
  small: { en: "< 80 small: iron / thalassemia", "zh-TW": "< 80 偏小：缺鐵／地中海型", id: "< 80 kecil: besi / talasemia", ja: "< 80 小さい：鉄不足・サラセミア", fr: "< 80 petit : fer / thalassémie" },
  normal: { en: "80–100 normal: chronic / kidney / bleeding", "zh-TW": "80–100 正常：慢性病／腎／失血", id: "80–100 normal: kronis / ginjal", ja: "80〜100 普通：慢性病・腎臓", fr: "80–100 normal : chronique / rein" },
  large: { en: "> 100 large: B12 / folate", "zh-TW": "> 100 偏大：B12／葉酸", id: "> 100 besar: B12 / folat", ja: "> 100 大きい：B12・葉酸", fr: "> 100 grand : B12 / folates" },
  cash: { en: "Hemoglobin = cash in wallet", "zh-TW": "血紅素＝手上的現金", id: "Hemoglobin = uang tunai", ja: "ヘモグロビン＝財布の現金", fr: "Hémoglobine = argent liquide" },
  savings: { en: "Ferritin = savings in bank", "zh-TW": "鐵蛋白＝銀行存款", id: "Feritin = tabungan di bank", ja: "フェリチン＝銀行の貯金", fr: "Ferritine = économies en banque" },
  earlier: { en: "Savings drop first → earlier clue", "zh-TW": "存款先見底 → 更早發現缺鐵", id: "Tabungan habis duluan → lebih awal", ja: "貯金が先に減る → 早くわかる", fr: "Les économies baissent d'abord" },
  ironNeed: { en: "Not enough iron → less hemoglobin", "zh-TW": "鐵不夠 → 血紅素做不出來", id: "Besi kurang → hemoglobin kurang", ja: "鉄不足 → ヘモグロビン不足", fr: "Pas assez de fer → moins d'hémoglobine" },
  periods: { en: "Women: heavy periods", "zh-TW": "女性：經血量多", id: "Wanita: haid banyak", ja: "女性：生理の量が多い", fr: "Femmes : règles abondantes" },
  giBleed: { en: "Men / older: hidden GI bleeding", "zh-TW": "男性、熟齡：腸胃慢性出血", id: "Pria / lansia: pendarahan cerna", ja: "男性・高齢：胃腸の出血", fr: "Hommes / âgés : saignement digestif" },
  trait: { en: "Inherited: small red cells", "zh-TW": "遺傳體質：紅血球偏小", id: "Keturunan: sel darah kecil", ja: "遺伝：赤血球が小さい", fr: "Héréditaire : petits globules" },
  notIron: { en: "Not iron deficiency", "zh-TW": "不是缺鐵", id: "Bukan kurang zat besi", ja: "鉄不足ではない", fr: "Pas un manque de fer" },
  noPills: { en: "No high-dose iron on your own ✖", "zh-TW": "別自己吃高劑量鐵劑 ✖", id: "Jangan pil besi dosis tinggi ✖", ja: "高用量の鉄剤を自分で ✖", fr: "Pas de fer à forte dose ✖" },
  b12: { en: "Strict vegan / poor absorption → B12", "zh-TW": "長期全素／吸收差 → 缺 B12", id: "Vegan ketat / susah serap → B12", ja: "長い菜食・吸収不良 → B12", fr: "Végétalien / malabsorption → B12" },
  epo: { en: "Kidney → EPO → marrow", "zh-TW": "腎臟 → EPO → 催骨髓造血", id: "Ginjal → EPO → sumsum", ja: "腎臓 → EPO → 骨髄", fr: "Rein → EPO → moelle" },
  clue: { en: "Anemia = clue, find the cause", "zh-TW": "貧血＝線索，要找原因", id: "Anemia = petunjuk, cari sebab", ja: "貧血＝ヒント、原因を探す", fr: "Anémie = indice, chercher la cause" },
  fit: { en: "Stool hidden-blood test", "zh-TW": "糞便潛血", id: "Tes darah samar tinja", ja: "便の検査", fr: "Sang dans les selles" },
  scopes: { en: "Gastroscopy / colonoscopy", "zh-TW": "胃鏡／大腸鏡", id: "Endoskopi / kolonoskopi", ja: "胃カメラ・大腸カメラ", fr: "Gastroscopie / coloscopie" },
  goodIron: { en: "Red meat · clams · liver · duck blood", "zh-TW": "紅肉・蛤蜊・豬肝・鴨血", id: "Daging merah · kerang · hati", ja: "赤い肉・あさり・レバー", fr: "Viande rouge · palourdes · foie" },
  vitc: { en: "+ vitamin C (guava, kiwi, citrus) ✔", "zh-TW": "＋維生素C（芭樂、奇異果、柑橘）✔", id: "+ vitamin C (jambu, kiwi, jeruk) ✔", ja: "＋ビタミンC（グアバ・キウイ）✔", fr: "+ vitamine C (goyave, kiwi) ✔" },
  blockers: { en: "Tea · coffee · milk: wait 1–2 h ✖", "zh-TW": "茶・咖啡・牛奶：隔開 1–2 小時 ✖", id: "Teh · kopi · susu: jeda 1–2 jam ✖", ja: "お茶・コーヒー・牛乳：1〜2時間あける", fr: "Thé · café · lait : 1–2 h d'écart ✖" },
  black: { en: "Black stool / mild constipation: usually OK", "zh-TW": "黑便／輕微便秘：通常不用慌", id: "Tinja hitam / sembelit ringan: biasa", ja: "黒い便・軽い便秘：ふつう心配なし", fr: "Selles noires / constipation : souvent normal" },
  months: { en: "Several months → refill warehouse", "zh-TW": "連續幾個月 → 補滿鐵倉庫", id: "Beberapa bulan → gudang penuh", ja: "何か月も続ける → 倉庫を満たす", fr: "Plusieurs mois → remplir l'entrepôt" },
  recheck: { en: "Recheck CBC + ferritin in 1–3 months", "zh-TW": "1–3 個月複驗 CBC＋鐵蛋白", id: "Cek ulang CBC + feritin 1–3 bulan", ja: "1〜3か月後に再検査", fr: "Contrôle CBC + ferritine 1–3 mois" },
  warn: { en: "Chest pain · severe breathlessness · bloody stool → doctor", "zh-TW": "胸痛・嚴重喘・黑便血便 → 就醫", id: "Nyeri dada · sesak berat · tinja darah → dokter", ja: "胸の痛み・ひどい息切れ → 受診", fr: "Douleur thoracique · essoufflement → médecin" },
};
const lbl = (k, l) => esc(T[k]?.[l] ?? T[k]?.en ?? k);

function rbc(x, y, r, pale) {
  return '<g transform="translate(' + x + "," + y + ')"><ellipse rx="' + r + '" ry="' + (r * 0.72).toFixed(1) + '" fill="' + (pale ? "#f3a3a3" : "#dc2626") + '" stroke="#fecaca" stroke-width="1.2"/><ellipse rx="' + (r * 0.45).toFixed(1) + '" ry="' + (r * 0.3).toFixed(1) + '" fill="' + (pale ? "#fbd5d5" : "#f87171") + '" opacity="0.8"/></g>';
}
function truck(x, y, sc, pale, n) {
  const body = pale ? "#f3a3a3" : "#e11d48", cab = pale ? "#fbd5d5" : "#fb7185";
  let cargo = "";
  for (let i = 0; i < (n ?? 3); i++) cargo += '<circle cx="' + (-16 + i * 9) + '" cy="-4" r="3.4" fill="#e0f2fe" stroke="#38bdf8" stroke-width="0.8"/>';
  return '<g transform="translate(' + x + "," + y + ") scale(" + (sc || 1) + ')"><rect x="-22" y="-14" width="30" height="20" rx="3" fill="' + body + '" stroke="#ffe4e6"/>' +
    '<path d="M8,-8 L16,-8 L21,-1 L21,6 L8,6 Z" fill="' + cab + '" stroke="#ffe4e6"/>' + cargo +
    '<circle cx="-14" cy="8" r="3.6" fill="#1f2937" stroke="#9ca3af"/><circle cx="14" cy="8" r="3.6" fill="#1f2937" stroke="#9ca3af"/></g>';
}

export function anemSvg(art, l = "en") {
  const wrap = (inner) =>
    '<svg viewBox="0 0 360 220" width="100%" height="100%" role="img" xmlns="http://www.w3.org/2000/svg"><defs>' +
    '<linearGradient id="anBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2a1018"/><stop offset="100%" stop-color="#120609"/></linearGradient>' +
    '<radialGradient id="anGlow"><stop offset="0%" stop-color="#fb7185" stop-opacity="0.45"/><stop offset="100%" stop-color="#fb7185" stop-opacity="0"/></radialGradient>' +
    '<style>.at{font:600 10.5px system-ui,-apple-system,sans-serif;fill:#fff1f2}.as{font:500 9.2px system-ui,-apple-system,sans-serif;fill:#fecdd3}.ap{animation:anp 2s ease-in-out infinite}@keyframes anp{0%,100%{opacity:.5}50%{opacity:1}}.ad{stroke-dasharray:6 6;animation:and 1.6s linear infinite}@keyframes and{to{stroke-dashoffset:-24}}.am{animation:anm 4s linear infinite}@keyframes anm{from{transform:translateX(-30px)}to{transform:translateX(40px)}}</style>' +
    '<rect width="360" height="220" rx="12" fill="url(#anBg)"/></defs>' + inner + "</svg>";

  if (art === "an_rbc") {
    return wrap(
      '<text x="180" y="20" text-anchor="middle" class="at">' + lbl("rbc", l) + "</text>" +
      // vessel
      '<rect x="10" y="36" width="340" height="70" rx="30" fill="#4c0519" stroke="#fb7185" stroke-width="1.4"/>' +
      '<g class="am">' + truck(70, 72, 1) + truck(150, 72, 1) + truck(230, 72, 1) + truck(310, 72, 1) + "</g>" +
      // zoomed cell
      '<circle cx="78" cy="160" r="50" fill="url(#anGlow)"/>' +
      rbc(78, 158, 36) +
      '<g class="ap">' + [0, 1, 2, 3].map((i) => '<circle cx="' + (62 + (i % 2) * 32) + '" cy="' + (146 + Math.floor(i / 2) * 24) + '" r="5" fill="#e0f2fe" stroke="#38bdf8"/><text x="' + (62 + (i % 2) * 32) + '" y="' + (149 + Math.floor(i / 2) * 24) + '" text-anchor="middle" font-size="6" fill="#0c4a6e">O₂</text>').join("") + "</g>" +
      '<text x="78" y="210" text-anchor="middle" class="as">' + lbl("hb", l) + "</text>" +
      '<g transform="translate(150,130)">' + truck(20, 20, 0.8, true, 1) + truck(80, 20, 0.8, true, 1) + "</g>" +
      '<text x="250" y="186" text-anchor="middle" class="as" fill="#fda4af">' + lbl("anemia", l) + "</text>"
    );
  }

  if (art === "an_factory") {
    return wrap(
      // skeleton torso hint
      '<g opacity="0.9"><path d="M150,30 L210,30 L214,120 L146,120 Z" fill="none" stroke="#fbcfe8" stroke-width="1.2" opacity="0.5"/>' +
      [40, 54, 68, 82, 96].map((y) => '<path d="M150,' + y + ' Q180,' + (y + 10) + ' 210,' + y + '" fill="none" stroke="#fbcfe8" stroke-width="2" opacity="0.6"/>').join("") +
      '<rect x="176" y="34" width="8" height="80" rx="3" fill="#fb7185" class="ap"/>' +
      '<path d="M130,126 Q180,112 230,126 L236,160 Q180,180 124,160 Z" fill="none" stroke="#fbcfe8" stroke-width="2" opacity="0.7"/><path d="M136,134 Q180,126 224,134" stroke="#fb7185" stroke-width="4" fill="none" class="ap"/></g>' +
      '<text x="180" y="196" text-anchor="middle" class="at">' + lbl("marrow", l) + "</text>" +
      // factory output
      '<g class="am">' + rbc(262, 70, 12) + rbc(290, 90, 12) + rbc(270, 110, 12) + "</g>" +
      '<text x="290" y="40" text-anchor="middle" class="as">' + lbl("days", l) + "</text>" +
      '<g transform="translate(64,80)"><ellipse rx="26" ry="38" fill="#7b2d4f" stroke="#f9a8d4" stroke-width="1.5"/><path d="M-10,-10 L10,10 M10,-10 L-10,10" stroke="#fbcfe8" stroke-width="2"/><circle r="5" fill="#fbbf24" class="ap"/></g>' +
      '<text x="64" y="140" text-anchor="middle" class="as">' + lbl("spleen", l) + "</text>" +
      '<path d="M250,130 Q170,150 96,118" stroke="#fbbf24" stroke-width="2" fill="none" class="ad"/>'
    );
  }

  if (art === "an_symptoms") {
    const items = [["😮‍💨", "tired"], ["💓", "heart"], ["👁️", "pale"], ["🥶", "cold"]];
    return wrap(
      items.map(([ic, k], i) => {
        const x = 50 + i * 86;
        return '<g transform="translate(' + x + ',78)"><circle r="30" fill="#4c0519" stroke="#fb7185" stroke-width="1.4" class="' + (i % 2 ? "ap" : "") + '"/><text y="9" text-anchor="middle" font-size="26">' + ic + "</text></g>" +
          '<text x="' + x + '" y="128" text-anchor="middle" class="as">' + lbl(k, l) + "</text>";
      }).join("") +
      '<rect x="30" y="156" width="300" height="40" rx="12" fill="#3b0a18" stroke="#fda4af"/>' +
      '<text x="180" y="181" text-anchor="middle" class="at">' + lbl("mild", l) + "</text>"
    );
  }

  if (art === "an_hb") {
    const x = (v) => 30 + (v - 6) * 33; // 6..15.5
    return wrap(
      '<text x="180" y="20" text-anchor="middle" class="at">Hb (g/dL)</text>' +
      '<rect x="30" y="90" width="300" height="26" rx="8" fill="#3b0a18" stroke="#fb7185"/>' +
      '<rect x="30" y="90" width="' + (x(12) - 30).toFixed(1) + '" height="26" rx="8" fill="#fb7185" opacity="0.55" class="ap"/>' +
      [7, 8, 9, 10, 11, 12, 13, 14, 15].map((v) => '<line x1="' + x(v).toFixed(1) + '" y1="116" x2="' + x(v).toFixed(1) + '" y2="122" stroke="#fecdd3"/><text x="' + x(v).toFixed(1) + '" y="134" text-anchor="middle" class="as">' + v + "</text>").join("") +
      '<line x1="' + x(13).toFixed(1) + '" y1="60" x2="' + x(13).toFixed(1) + '" y2="92" stroke="#93c5fd" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      '<text x="' + x(13).toFixed(1) + '" y="52" text-anchor="middle" class="as" fill="#93c5fd">♂ ' + lbl("men", l) + "</text>" +
      '<line x1="' + x(12).toFixed(1) + '" y1="70" x2="' + x(12).toFixed(1) + '" y2="92" stroke="#f9a8d4" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      '<text x="' + (x(12) - 6).toFixed(1) + '" y="40" text-anchor="end" class="as" fill="#f9a8d4">♀ ' + lbl("women", l) + "</text>" +
      '<path d="M' + (x(12) - 6).toFixed(1) + ',160 L40,160 M48,154 L38,160 L48,166" stroke="#fda4af" stroke-width="2" fill="none"/>' +
      '<text x="180" y="190" text-anchor="middle" class="at">' + lbl("lower", l) + "</text>"
    );
  }

  if (art === "an_mcv") {
    return wrap(
      '<text x="180" y="20" text-anchor="middle" class="at">MCV (fL)</text>' +
      '<rect x="10" y="32" width="108" height="150" rx="10" fill="#3b0a18" stroke="#fb7185"/>' +
      '<rect x="126" y="32" width="108" height="150" rx="10" fill="#2a1220" stroke="#fda4af"/>' +
      '<rect x="242" y="32" width="108" height="150" rx="10" fill="#3b0a18" stroke="#fb7185"/>' +
      rbc(64, 92, 16, true) + rbc(180, 92, 24) + rbc(296, 92, 32) +
      '<g class="ap">' + truck(64, 140, 0.55, true, 1) + truck(180, 140, 0.75, false, 3) + truck(296, 140, 0.95, false, 3) + "</g>" +
      ["small", "normal", "large"].map((k, i) => {
        const raw = T[k]?.[l] ?? T[k].en;
        const parts = raw.split(/[:：]/);
        const x = 64 + i * 116;
        return '<text x="' + x + '" y="198" text-anchor="middle" class="as" fill="#fff1f2">' + esc(parts[0].trim()) + "</text>" +
          '<text x="' + x + '" y="212" text-anchor="middle" class="as" fill="#fda4af">' + esc((parts[1] || "").trim()) + "</text>";
      }).join("") +
      ""
    );
  }

  if (art === "an_ferritin") {
    return wrap(
      // wallet
      '<g transform="translate(90,80)"><rect x="-50" y="-30" width="100" height="62" rx="8" fill="#9f1239" stroke="#fecdd3" stroke-width="1.5"/><rect x="20" y="-8" width="34" height="20" rx="5" fill="#be123c" stroke="#fecdd3"/><circle cx="36" cy="2" r="4" fill="#fbbf24"/>' +
      '<rect x="-36" y="-44" width="50" height="24" rx="3" fill="#86efac" stroke="#166534" transform="rotate(-8)"/></g>' +
      '<text x="90" y="136" text-anchor="middle" class="as">' + lbl("cash", l) + "</text>" +
      // bank / warehouse
      '<g transform="translate(266,80)"><path d="M-56,-6 L0,-40 L56,-6 Z" fill="#fb923c" stroke="#ffedd5"/><rect x="-48" y="-6" width="96" height="40" fill="#7c2d12" stroke="#ffedd5"/>' +
      [-30, -10, 10, 30].map((x) => '<rect x="' + (x - 5) + '" y="0" width="10" height="34" fill="#fdba74"/>').join("") +
      '<rect x="-40" y="22" width="80" height="8" fill="#431407"/><rect x="-40" y="26" width="14" height="4" fill="#fbbf24" class="ap"/></g>' +
      '<text x="266" y="136" text-anchor="middle" class="as">' + lbl("savings", l) + "</text>" +
      '<path d="M210,80 H150 M158,74 L148,80 L158,86" stroke="#fbbf24" stroke-width="2" fill="none" class="ad"/>' +
      '<rect x="24" y="160" width="312" height="40" rx="12" fill="#3b0a18" stroke="#fda4af"/>' +
      '<text x="180" y="185" text-anchor="middle" class="at">' + lbl("earlier", l) + "</text>"
    );
  }

  if (art === "an_iron") {
    return wrap(
      '<text x="180" y="20" text-anchor="middle" class="at">' + lbl("ironNeed", l) + "</text>" +
      '<g transform="translate(70,80)"><circle r="34" fill="#4c0519" stroke="#fb7185"/><text y="8" text-anchor="middle" font-size="26" fill="#fdba74">Fe</text></g>' +
      '<path d="M110,80 H150 M144,74 L152,80 L144,86" stroke="#fda4af" stroke-width="2" fill="none" class="ad"/>' +
      truck(200, 82, 1.2, true, 1) +
      '<path d="M236,80 H276 M270,74 L278,80 L270,86" stroke="#fda4af" stroke-width="2" fill="none" class="ad"/>' +
      truck(318, 82, 1, true, 1) +
      '<rect x="14" y="140" width="160" height="62" rx="10" fill="#3b0a18" stroke="#f9a8d4"/>' +
      '<text x="94" y="176" text-anchor="middle" class="as" fill="#fbcfe8">' + lbl("periods", l) + "</text>" +
      '<rect x="186" y="140" width="160" height="62" rx="10" fill="#3b0a18" stroke="#fb923c"/>' +
      '<text x="266" y="168" text-anchor="middle" class="as" fill="#fed7aa">' + lbl("giBleed", l) + "</text>" +
      '<g class="ap"><circle cx="246" cy="186" r="4" fill="#ef4444"/><circle cx="266" cy="190" r="3" fill="#ef4444"/><circle cx="284" cy="185" r="3.5" fill="#ef4444"/></g>'
    );
  }

  if (art === "an_thal") {
    return wrap(
      '<text x="180" y="20" text-anchor="middle" class="at">' + lbl("trait", l) + "</text>" +
      rbc(70, 80, 18, true) + rbc(112, 70, 16, true) + rbc(96, 112, 17, true) +
      // DNA
      '<g transform="translate(180,90)" class="ap"><path d="M0,-44 C22,-22 -22,0 0,22 C22,44 -22,60 0,60" fill="none" stroke="#f9a8d4" stroke-width="2.4" transform="translate(0,-8)"/><path d="M0,-44 C-22,-22 22,0 0,22 C-22,44 22,60 0,60" fill="none" stroke="#93c5fd" stroke-width="2.4" transform="translate(0,-8)"/></g>' +
      '<rect x="222" y="44" width="124" height="96" rx="10" fill="#3b0a18" stroke="#fb923c"/>' +
      '<text x="284" y="70" text-anchor="middle" class="at" fill="#fed7aa">' + lbl("notIron", l) + "</text>" +
      '<g transform="translate(284,104) rotate(-25)"><rect x="-26" y="-10" width="52" height="20" rx="10" fill="#f8fafc"/><rect x="0" y="-10" width="26" height="20" rx="10" fill="#fb923c"/></g>' +
      '<path d="M262,84 L306,124 M306,84 L262,124" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>' +
      '<rect x="24" y="160" width="312" height="40" rx="12" fill="#3b0a18" stroke="#fda4af"/>' +
      '<text x="180" y="185" text-anchor="middle" class="at">' + lbl("noPills", l) + "</text>"
    );
  }

  if (art === "an_b12") {
    return wrap(
      '<rect x="12" y="18" width="336" height="80" rx="10" fill="#2a1220" stroke="#fda4af"/>' +
      '<text x="180" y="40" text-anchor="middle" class="as">' + lbl("b12", l) + "</text>" +
      '<g transform="translate(80,70)"><path d="M-20,-14 Q-24,16 0,18 Q26,18 22,-10 Q10,-20 -20,-14 Z" fill="#f9a8d4" stroke="#fbcfe8" opacity="0.85"/></g>' +
      '<text x="130" y="76" font-size="16" class="ap">🥬</text>' +
      rbc(250, 70, 26) +
      '<text x="300" y="76" class="at" fill="#fecdd3">B12</text>' +
      // kidney -> EPO -> marrow
      '<rect x="12" y="110" width="336" height="94" rx="10" fill="#3b0a18" stroke="#fb7185"/>' +
      '<text x="180" y="130" text-anchor="middle" class="at">' + lbl("epo", l) + "</text>" +
      '<g transform="translate(70,168)"><path d="M0,-22 C16,-22 22,-6 16,8 C12,20 -2,24 -10,16 C-4,8 -4,-8 -10,-16 C-6,-20 -4,-22 0,-22 Z" fill="#a1503f" stroke="#fca5a5" stroke-width="1.4"/></g>' +
      '<path d="M100,168 H160 M154,162 L162,168 L154,174" stroke="#fbbf24" stroke-width="2.4" fill="none" class="ad"/>' +
      '<text x="130" y="158" text-anchor="middle" class="as" fill="#fde68a">EPO</text>' +
      '<g transform="translate(200,146)"><rect width="56" height="46" rx="4" fill="#7c2d12" stroke="#fdba74"/><path d="M0,0 L14,-14 L28,0 L42,-14 L56,0" fill="#9a3412" stroke="#fdba74"/></g>' +
      '<path d="M262,168 H286 M280,162 L288,168 L280,174" stroke="#fda4af" stroke-width="2" fill="none" class="ad"/>' +
      '<g class="ap">' + rbc(310, 160, 11) + rbc(326, 180, 11) + rbc(304, 184, 10) + "</g>"
    );
  }

  if (art === "an_clue") {
    return wrap(
      '<g transform="translate(64,100)"><circle r="34" fill="#4c0519" stroke="#fb7185" stroke-width="2"/><line x1="24" y1="24" x2="48" y2="48" stroke="#fb7185" stroke-width="6" stroke-linecap="round"/><text y="8" text-anchor="middle" font-size="24" fill="#fecdd3" class="ap">?</text></g>' +
      '<text x="64" y="170" text-anchor="middle" class="as">' + lbl("clue", l).split(",")[0] + "</text>" +
      '<path d="M116,100 H150 M144,94 L152,100 L144,106" stroke="#fda4af" stroke-width="2" fill="none" class="ad"/>' +
      '<rect x="156" y="40" width="190" height="60" rx="10" fill="#3b0a18" stroke="#fda4af"/>' +
      '<text x="251" y="66" text-anchor="middle" class="as">' + lbl("fit", l) + "</text>" +
      '<g transform="translate(251,84)"><rect x="-22" y="-6" width="44" height="12" rx="3" fill="#f8fafc"/><rect x="-4" y="-4" width="8" height="8" fill="#ef4444" class="ap"/></g>' +
      '<rect x="156" y="118" width="190" height="60" rx="10" fill="#3b0a18" stroke="#fb923c"/>' +
      '<text x="251" y="144" text-anchor="middle" class="as" fill="#fed7aa">' + lbl("scopes", l) + "</text>" +
      '<path d="M200,162 Q230,150 260,162 T310,160" stroke="#fdba74" stroke-width="3" fill="none"/><circle cx="310" cy="160" r="4" fill="#fef3c7" class="ap"/>' +
      '<text x="180" y="206" text-anchor="middle" class="at">' + lbl("clue", l) + "</text>"
    );
  }

  if (art === "an_food") {
    return wrap(
      '<rect x="12" y="16" width="336" height="60" rx="10" fill="#3b0a18" stroke="#fb7185"/>' +
      '<text x="180" y="40" text-anchor="middle" class="at">' + lbl("goodIron", l) + "</text>" +
      '<text x="180" y="64" text-anchor="middle" font-size="18">🥩 🦪 🍖</text>' +
      '<rect x="12" y="86" width="336" height="52" rx="10" fill="#14301f" stroke="#4ade80"/>' +
      '<text x="180" y="108" text-anchor="middle" class="at" fill="#bbf7d0">' + lbl("vitc", l) + "</text>" +
      '<text x="180" y="130" text-anchor="middle" font-size="16" class="ap">🥝 🍊 🍈</text>' +
      '<rect x="12" y="148" width="336" height="58" rx="10" fill="#3b0a18" stroke="#fb923c"/>' +
      '<text x="180" y="172" text-anchor="middle" class="at" fill="#fed7aa">' + lbl("blockers", l) + "</text>" +
      '<text x="180" y="196" text-anchor="middle" font-size="16">🍵 ☕ 🥛</text>'
    );
  }

  // an_pills
  return wrap(
    '<g transform="translate(60,60) rotate(-30)"><rect x="-34" y="-13" width="68" height="26" rx="13" fill="#f8fafc"/><rect x="0" y="-13" width="34" height="26" rx="13" fill="#b45309"/></g>' +
    '<text x="60" y="112" text-anchor="middle" class="as">' + lbl("black", l).split(":")[0] + "</text>" +
    '<text x="200" y="40" class="as">' + lbl("months", l) + "</text>" +
    // warehouse filling
    '<g transform="translate(250,80)"><path d="M-60,-8 L0,-40 L60,-8 Z" fill="#fb923c" stroke="#ffedd5"/><rect x="-52" y="-8" width="104" height="44" fill="#7c2d12" stroke="#ffedd5"/>' +
    '<rect x="-46" y="8" width="92" height="24" fill="#fbbf24" opacity="0.8" class="ap"/></g>' +
    '<text x="200" y="136" class="as" fill="#fed7aa">' + lbl("recheck", l) + "</text>" +
    '<rect x="14" y="156" width="332" height="48" rx="12" fill="#450a0a" stroke="#f87171"/>' +
    '<text x="180" y="185" text-anchor="middle" class="at" fill="#fecaca">⚠ ' + lbl("warn", l) + "</text>"
  );
}
