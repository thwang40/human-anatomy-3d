// Animated SVG schematics for the 12-step Diabetes & Prediabetes explainer.
// Clean, crisp vector art for desktop & mobile (viewBox 0 0 360 220), 5-language labels.
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const LAB = {
  gut: { en: "Small intestine", "zh-TW": "小腸", id: "Usus halus", ja: "小腸", fr: "Intestin grêle" },
  blood: { en: "Bloodstream", "zh-TW": "血管", id: "Aliran darah", ja: "血液", fr: "Sang" },
  glucose: { en: "Glucose", "zh-TW": "葡萄糖", id: "Glukosa", ja: "ブドウ糖", fr: "Glucose" },
  pancreas: { en: "Pancreas", "zh-TW": "胰臟", id: "Pankreas", ja: "膵臓", fr: "Pancréas" },
  insulin: { en: "Insulin (key)", "zh-TW": "胰島素（鑰匙）", id: "Insulin (kunci)", ja: "インスリン", fr: "Insuline (clé)" },
  muscle: { en: "Muscle cell", "zh-TW": "肌肉細胞", id: "Sel otot", ja: "筋肉の細胞", fr: "Muscle" },
  liver: { en: "Liver reserve", "zh-TW": "肝臟備用糖", id: "Cadangan hati", ja: "肝臓の貯蔵", fr: "Foie (réserve)" },
  jammed: { en: "Lock jammed!", "zh-TW": "門鎖卡住了！", id: "Kunci macet!", ja: "ドアが開かない", fr: "Serrure bloquée" },
  fat: { en: "Visceral fat", "zh-TW": "內臟脂肪", id: "Lemak perut", ja: "内臓脂肪", fr: "Graisse viscérale" },
  overwork: { en: "Overworking!", "zh-TW": "加班趕工中", id: "Kerja ekstra!", ja: "無理して分泌", fr: "Surrégime" },
  dawn: { en: "Fasting > 100", "zh-TW": "空腹血糖 > 100", id: "Puasa > 100", ja: "空腹時 > 100", fr: "À jeun > 100" },
  normal: { en: "Normal", "zh-TW": "正常", id: "Normal", ja: "正常", fr: "Normal" },
  pre: { en: "Prediabetes", "zh-TW": "前期", id: "Pradiabetes", ja: "予備群", fr: "Prédiabète" },
  dm: { en: "Diabetes", "zh-TW": "糖尿病", id: "Diabetes", ja: "糖尿病", fr: "Diabète" },
  fasting: { en: "Fasting", "zh-TW": "空腹", id: "Puasa", ja: "空腹時", fr: "À jeun" },
  h2: { en: "2h meal", "zh-TW": "飯後2h", id: "2 jam", ja: "食後2h", fr: "2 h" },
  veg: { en: "1. Veggies", "zh-TW": "1. 先吃青菜", id: "1. Sayur", ja: "1. 野菜", fr: "1. Légumes" },
  prot: { en: "2. Protein", "zh-TW": "2. 蛋白質", id: "2. Protein", ja: "2. たんぱく質", fr: "2. Protéines" },
  carb: { en: "3. Carbs last", "zh-TW": "3. 最後澱粉", id: "3. Karbo", ja: "3. 炭水化物", fr: "3. Glucides" },
  steady: { en: "Gentle curve", "zh-TW": "平緩不飆高", id: "Naik pelan", ja: "ゆるやか", fr: "Pic limité" },
  spike: { en: "Sharp spike", "zh-TW": "急升尖峰", id: "Lonjakan", ja: "急上昇", fr: "Pic brutal" },
  walk: { en: "10–15m walk", "zh-TW": "飯後走 10–15 分", id: "Jalan 10–15 mnt", ja: "食後10〜15分散歩", fr: "Marche 10–15 min" },
  noKey: { en: "Opens without insulin!", "zh-TW": "免鑰匙直接吸糖！", id: "Terbuka tanpa insulin!", ja: "インスリンなしで吸収", fr: "Sans insuline !" },
  wt: { en: "-5–7% weight", "zh-TW": "減重 5–7%", id: "Turun 5–7%", ja: "体重 -5〜7%", fr: "-5 à 7 % poids" },
  slp: { en: "7–8h sleep", "zh-TW": "睡滿 7–8 小時", id: "Tidur 7–8 jam", ja: "睡眠 7〜8時間", fr: "Sommeil 7–8 h" },
  calm: { en: "Less stress", "zh-TW": "減壓不宵夜", id: "Kurangi stres", ja: "夜食・ストレス減", fr: "Moins de stress" },
  tired: { en: "Pancreas tired", "zh-TW": "胰臟累壞了", id: "Pankreas lelah", ja: "膵臓が疲労", fr: "Pancréas épuisé" },
  thirst: { en: "Thirst", "zh-TW": "常口渴", id: "Sering haus", ja: "のどの渇き", fr: "Soif" },
  pee: { en: "Frequent pee", "zh-TW": "頻尿", id: "Sering kencing", ja: "頻尿", fr: "Urines" },
  fatig: { en: "Fatigue", "zh-TW": "容易累", id: "Cepat lelah", ja: "だるさ", fr: "Fatigue" },
  eyes: { en: "Eyes", "zh-TW": "眼睛", id: "Mata", ja: "目", fr: "Yeux" },
  kidneys: { en: "Kidneys", "zh-TW": "腎臟", id: "Ginjal", ja: "腎臓", fr: "Reins" },
  nerves: { en: "Nerves", "zh-TW": "神經", id: "Saraf", ja: "神経", fr: "Nerfs" },
  heart: { en: "Heart", "zh-TW": "心臟", id: "Jantung", ja: "心臓", fr: "Cœur" },
  brain: { en: "Brain", "zh-TW": "大腦", id: "Otak", ja: "脳", fr: "Cerveau" },
  check: { en: "Track glucose", "zh-TW": "記錄空腹/飯後", id: "Catat gula", ja: "血糖を記録", fr: "Suivre glycémie" },
  every: { en: "HbA1c 3–6 mo", "zh-TW": "3–6月驗 HbA1c", id: "HbA1c 3–6 bln", ja: "3〜6か月HbA1c", fr: "HbA1c 3–6 mois" },
  doc: { en: "Lifestyle + MD", "zh-TW": "生活調整＋醫師", id: "Gaya hidup + dokter", ja: "生活習慣＋医師", fr: "Vie + médecin" },
};
const L = (k, lang) => esc(LAB[k][lang] || LAB[k].en);

export function dmSvg(art, lang) {
  let inner = "";
  if (art === "absorb") {
    inner =
      '<rect x="24" y="34" width="128" height="148" rx="20" fill="rgba(233,162,145,.16)" stroke="#e9a291" stroke-width="2"/>' +
      '<text x="88" y="56" text-anchor="middle" class="dm-lbl">' + L("gut", lang) + '</text>' +
      '<path d="M44 82 q22 -14 44 0 t44 0 M44 114 q22 -14 44 0 t44 0 M44 146 q22 -14 44 0 t44 0" fill="none" stroke="rgba(233,162,145,.5)" stroke-width="3" stroke-linecap="round"/>' +
      '<rect x="218" y="28" width="118" height="160" rx="22" fill="rgba(224,78,98,.16)" stroke="#ff7a8a" stroke-width="2"/>' +
      '<text x="277" y="52" text-anchor="middle" class="dm-lbl">' + L("blood", lang) + '</text>' +
      '<g class="dm-flow"><circle cx="152" cy="86" r="7" fill="#ffd166" class="dm-dot d1"/><circle cx="152" cy="116" r="7" fill="#ffd166" class="dm-dot d2"/><circle cx="152" cy="146" r="7" fill="#ffd166" class="dm-dot d3"/></g>' +
      '<path d="M158 116 h52" stroke="#ffd166" stroke-width="2.5" stroke-dasharray="5 4"/>' +
      '<path d="M204 110 l10 6 -10 6" fill="none" stroke="#ffd166" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<text x="184" y="102" text-anchor="middle" class="dm-sub" fill="#ffd166">' + L("glucose", lang) + '</text>' +
      '<circle cx="256" cy="96" r="7" fill="#ffd166" opacity=".9"/><circle cx="294" cy="128" r="7" fill="#ffd166" opacity=".9"/><circle cx="268" cy="156" r="7" fill="#ffd166" opacity=".9"/>';
  } else if (art === "insulin") {
    inner =
      '<path d="M36 138 C32 96, 86 76, 152 84 C196 90, 214 112, 184 134 C150 156, 80 164, 36 138 Z" fill="rgba(232,192,122,.26)" stroke="#e8c07a" stroke-width="2.5" class="dm-pulse"/>' +
      '<circle cx="94" cy="114" r="14" fill="rgba(125,255,160,.25)" stroke="#7dffa0" stroke-width="2" class="dm-pulse"/>' +
      '<circle cx="136" cy="120" r="12" fill="rgba(125,255,160,.25)" stroke="#7dffa0" stroke-width="2" class="dm-pulse"/>' +
      '<text x="114" y="68" text-anchor="middle" class="dm-lbl">' + L("pancreas", lang) + '</text>' +
      '<rect x="234" y="28" width="104" height="164" rx="20" fill="rgba(224,78,98,.15)" stroke="#ff7a8a" stroke-width="2"/>' +
      '<text x="286" y="50" text-anchor="middle" class="dm-lbl">' + L("blood", lang) + '</text>' +
      '<g class="dm-keys">' +
      '<g transform="translate(186,92)" class="dm-key k1"><circle cx="0" cy="0" r="6" fill="none" stroke="#7dffa0" stroke-width="2.5"/><path d="M6 0 h14 m-4 0 v5 m-5 -5 v4" stroke="#7dffa0" stroke-width="2.5" stroke-linecap="round"/></g>' +
      '<g transform="translate(186,126)" class="dm-key k2"><circle cx="0" cy="0" r="6" fill="none" stroke="#7dffa0" stroke-width="2.5"/><path d="M6 0 h14 m-4 0 v5 m-5 -5 v4" stroke="#7dffa0" stroke-width="2.5" stroke-linecap="round"/></g></g>' +
      '<circle cx="294" cy="88" r="6" fill="#ffd166"/><circle cx="272" cy="146" r="6" fill="#ffd166"/><circle cx="308" cy="164" r="6" fill="#ffd166"/>' +
      '<text x="286" y="206" text-anchor="middle" class="dm-sub" fill="#7dffa0">' + L("insulin", lang) + '</text>';
  } else if (art === "store") {
    inner =
      '<rect x="22" y="34" width="90" height="150" rx="18" fill="rgba(224,78,98,.15)" stroke="#ff7a8a" stroke-width="2"/>' +
      '<text x="67" y="56" text-anchor="middle" class="dm-lbl">' + L("blood", lang) + '</text>' +
      '<rect x="148" y="30" width="190" height="76" rx="16" fill="rgba(125,255,160,.14)" stroke="#7dffa0" stroke-width="2"/>' +
      '<text x="244" y="54" text-anchor="middle" class="dm-lbl">' + L("muscle", lang) + '</text>' +
      '<rect x="143" y="60" width="12" height="22" rx="4" fill="#7dffa0" class="dm-gate"/>' +
      '<g class="dm-dot d1"><circle cx="96" cy="71" r="6.5" fill="#ffd166"/></g>' +
      '<g class="dm-dot d2"><circle cx="96" cy="150" r="6.5" fill="#ffd166"/></g>' +
      '<path d="M108 71 h32" stroke="#7dffa0" stroke-width="2.5" stroke-dasharray="4 3"/>' +
      '<rect x="148" y="120" width="190" height="72" rx="16" fill="rgba(143,211,255,.14)" stroke="#8fd3ff" stroke-width="2"/>' +
      '<text x="244" y="144" text-anchor="middle" class="dm-lbl">' + L("liver", lang) + '</text>' +
      '<rect x="176" y="156" width="136" height="18" rx="9" fill="rgba(255,255,255,.08)" stroke="rgba(143,211,255,.4)"/>' +
      '<rect x="178" y="158" width="96" height="14" rx="7" fill="#8fd3ff" class="dm-fill"/>' +
      '<circle cx="222" cy="80" r="6" fill="#ffd166"/><circle cx="256" cy="82" r="6" fill="#ffd166"/><circle cx="288" cy="78" r="6" fill="#ffd166"/>';
  } else if (art === "resist") {
    inner =
      '<rect x="20" y="30" width="118" height="162" rx="18" fill="rgba(255,95,109,.2)" stroke="#ff6b7a" stroke-width="2"/>' +
      '<text x="79" y="52" text-anchor="middle" class="dm-lbl">' + L("blood", lang) + '</text>' +
      '<circle cx="48" cy="84" r="6.5" fill="#ffd166"/><circle cx="76" cy="96" r="6.5" fill="#ffd166"/><circle cx="104" cy="82" r="6.5" fill="#ffd166"/>' +
      '<circle cx="54" cy="126" r="6.5" fill="#ffd166"/><circle cx="88" cy="134" r="6.5" fill="#ffd166"/><circle cx="110" cy="118" r="6.5" fill="#ffd166"/>' +
      '<circle cx="66" cy="164" r="6.5" fill="#ffd166"/><circle cx="102" cy="160" r="6.5" fill="#ffd166"/>' +
      '<rect x="192" y="38" width="146" height="146" rx="18" fill="rgba(255,190,100,.12)" stroke="#ff9a8a" stroke-width="2"/>' +
      '<text x="265" y="62" text-anchor="middle" class="dm-lbl">' + L("muscle", lang) + '</text>' +
      '<circle cx="226" cy="116" r="18" fill="rgba(255,209,102,.28)" stroke="#ffd166" stroke-dasharray="3 3"/>' +
      '<circle cx="270" cy="136" r="22" fill="rgba(255,209,102,.28)" stroke="#ffd166" stroke-dasharray="3 3"/>' +
      '<circle cx="306" cy="108" r="16" fill="rgba(255,209,102,.28)" stroke="#ffd166" stroke-dasharray="3 3"/>' +
      '<text x="265" y="170" text-anchor="middle" class="dm-sub" fill="#ffd166">' + L("fat", lang) + '</text>' +
      '<rect x="184" y="96" width="16" height="28" rx="4" fill="#ff6b7a"/>' +
      '<path d="M187 104 l10 12 m0 -12 l-10 12" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>' +
      '<g transform="translate(150,110)" class="dm-bounce"><circle cx="0" cy="0" r="5.5" fill="none" stroke="#7dffa0" stroke-width="2.5"/><path d="M5 0 h13 m-4 0 v5" stroke="#7dffa0" stroke-width="2.5" stroke-linecap="round"/></g>' +
      '<text x="192" y="28" text-anchor="middle" class="dm-sub" fill="#ff9a8a">' + L("jammed", lang) + '</text>';
  } else if (art === "overwork") {
    inner =
      '<path d="M26 142 C24 108, 70 90, 124 96 C158 100, 170 118, 146 138 C118 158, 62 162, 26 142 Z" fill="rgba(255,154,138,.28)" stroke="#ff9a8a" stroke-width="2.5" class="dm-fastpulse"/>' +
      '<text x="96" y="82" text-anchor="middle" class="dm-lbl">' + L("pancreas", lang) + '</text>' +
      '<text x="96" y="174" text-anchor="middle" class="dm-sub" fill="#ff9a8a">' + L("overwork", lang) + '</text>' +
      '<g class="dm-keys"><circle cx="164" cy="108" r="4.5" fill="#7dffa0" class="dm-key k1"/><circle cx="176" cy="122" r="4.5" fill="#7dffa0" class="dm-key k2"/><circle cx="164" cy="136" r="4.5" fill="#7dffa0" class="dm-key k1"/></g>' +
      '<rect x="198" y="34" width="144" height="152" rx="14" fill="rgba(16,24,44,.65)" stroke="rgba(143,211,255,.35)"/>' +
      '<line x1="212" y1="126" x2="332" y2="126" stroke="#7dffa0" stroke-width="1.4" stroke-dasharray="4 3"/>' +
      '<text x="330" y="122" text-anchor="end" class="dm-mini" fill="#7dffa0">100</text>' +
      '<path d="M214 148 C240 144, 268 134, 294 114 S320 84, 330 78" fill="none" stroke="#ffd166" stroke-width="3.2" stroke-linecap="round" class="dm-draw"/>' +
      '<circle cx="330" cy="78" r="5" fill="#ff9a8a"/>' +
      '<text x="270" y="56" text-anchor="middle" class="dm-sub" fill="#ffd166">' + L("dawn", lang) + '</text>';
  } else if (art === "numbers") {
    inner =
      '<text x="128" y="30" text-anchor="middle" class="dm-mini" fill="#7dffa0">' + L("normal", lang) + '</text>' +
      '<text x="218" y="30" text-anchor="middle" class="dm-mini" fill="#ffd166">' + L("pre", lang) + '</text>' +
      '<text x="308" y="30" text-anchor="middle" class="dm-mini" fill="#ff7a8a">' + L("dm", lang) + '</text>' +
      '<text x="14" y="68" class="dm-lbl">' + L("fasting", lang) + '</text>' +
      '<rect x="88" y="46" width="80" height="34" rx="8" fill="rgba(125,255,160,.18)" stroke="#7dffa0"/><text x="128" y="68" text-anchor="middle" class="dm-val">&lt;100</text>' +
      '<rect x="176" y="46" width="84" height="34" rx="8" fill="rgba(255,209,102,.24)" stroke="#ffd166" stroke-width="2"/><text x="218" y="68" text-anchor="middle" class="dm-val" fill="#ffd166">100–125</text>' +
      '<rect x="268" y="46" width="80" height="34" rx="8" fill="rgba(255,122,138,.18)" stroke="#ff7a8a"/><text x="308" y="68" text-anchor="middle" class="dm-val">≥126</text>' +
      '<text x="14" y="122" class="dm-lbl">' + L("h2", lang) + '</text>' +
      '<rect x="88" y="100" width="80" height="34" rx="8" fill="rgba(125,255,160,.18)" stroke="#7dffa0"/><text x="128" y="122" text-anchor="middle" class="dm-val">&lt;140</text>' +
      '<rect x="176" y="100" width="84" height="34" rx="8" fill="rgba(255,209,102,.24)" stroke="#ffd166" stroke-width="2"/><text x="218" y="122" text-anchor="middle" class="dm-val" fill="#ffd166">140–199</text>' +
      '<rect x="268" y="100" width="80" height="34" rx="8" fill="rgba(255,122,138,.18)" stroke="#ff7a8a"/><text x="308" y="122" text-anchor="middle" class="dm-val">≥200</text>' +
      '<text x="14" y="176" class="dm-lbl">HbA1c</text>' +
      '<rect x="88" y="154" width="80" height="34" rx="8" fill="rgba(125,255,160,.18)" stroke="#7dffa0"/><text x="128" y="176" text-anchor="middle" class="dm-val">&lt;5.7%</text>' +
      '<rect x="176" y="154" width="84" height="34" rx="8" fill="rgba(255,209,102,.24)" stroke="#ffd166" stroke-width="2"/><text x="218" y="176" text-anchor="middle" class="dm-val" fill="#ffd166">5.7–6.4%</text>' +
      '<rect x="268" y="154" width="80" height="34" rx="8" fill="rgba(255,122,138,.18)" stroke="#ff7a8a"/><text x="308" y="176" text-anchor="middle" class="dm-val">≥6.5%</text>' +
      '<text x="346" y="206" text-anchor="end" class="dm-mini" fill="#9fb0c8">mg/dL · %</text>';
  } else if (art === "order") {
    inner =
      '<g class="dm-card" style="animation-delay:.05s"><rect x="16" y="22" width="102" height="62" rx="12" fill="rgba(125,255,160,.16)" stroke="#7dffa0"/><text x="67" y="48" text-anchor="middle" font-size="22">🥦</text><text x="67" y="72" text-anchor="middle" class="dm-mini" fill="#7dffa0">' + L("veg", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.25s"><rect x="129" y="22" width="102" height="62" rx="12" fill="rgba(143,211,255,.16)" stroke="#8fd3ff"/><text x="180" y="48" text-anchor="middle" font-size="22">🐟</text><text x="180" y="72" text-anchor="middle" class="dm-mini" fill="#8fd3ff">' + L("prot", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.45s"><rect x="242" y="22" width="102" height="62" rx="12" fill="rgba(255,209,102,.16)" stroke="#ffd166"/><text x="293" y="48" text-anchor="middle" font-size="22">🍚</text><text x="293" y="72" text-anchor="middle" class="dm-mini" fill="#ffd166">' + L("carb", lang) + '</text></g>' +
      '<rect x="20" y="102" width="320" height="100" rx="14" fill="rgba(16,24,44,.65)" stroke="rgba(143,211,255,.28)"/>' +
      '<path d="M38 184 Q96 106 146 138 T322 182" fill="none" stroke="#ff7a8a" stroke-width="2.2" stroke-dasharray="5 4" opacity=".8"/>' +
      '<text x="116" y="120" class="dm-mini" fill="#ff7a8a">' + L("spike", lang) + '</text>' +
      '<path d="M38 184 Q138 144 202 154 T322 182" fill="none" stroke="#7dffa0" stroke-width="3.5" stroke-linecap="round" class="dm-draw"/>' +
      '<text x="218" y="144" class="dm-mini" fill="#7dffa0">' + L("steady", lang) + '</text>';
  } else if (art === "move") {
    inner =
      '<rect x="20" y="34" width="128" height="152" rx="18" fill="rgba(143,211,255,.14)" stroke="#8fd3ff" stroke-width="2"/>' +
      '<text x="84" y="116" text-anchor="middle" font-size="54" class="dm-walk">🚶</text>' +
      '<text x="84" y="164" text-anchor="middle" class="dm-sub" fill="#8fd3ff">' + L("walk", lang) + '</text>' +
      '<rect x="184" y="42" width="156" height="136" rx="18" fill="rgba(125,255,160,.16)" stroke="#7dffa0" stroke-width="2"/>' +
      '<text x="262" y="68" text-anchor="middle" class="dm-lbl">' + L("muscle", lang) + '</text>' +
      '<rect x="178" y="96" width="14" height="30" rx="5" fill="#7dffa0" class="dm-gate"/>' +
      '<g class="dm-dot d1"><circle cx="156" cy="111" r="7" fill="#ffd166"/></g>' +
      '<g class="dm-dot d2"><circle cx="156" cy="111" r="7" fill="#ffd166"/></g>' +
      '<circle cx="236" cy="110" r="6" fill="#ffd166"/><circle cx="268" cy="126" r="6" fill="#ffd166"/><circle cx="298" cy="106" r="6" fill="#ffd166"/>' +
      '<text x="262" y="162" text-anchor="middle" class="dm-mini" fill="#7dffa0">' + L("noKey", lang) + '</text>';
  } else if (art === "sleep") {
    inner =
      '<circle cx="180" cy="112" r="40" fill="rgba(255,209,102,.18)" stroke="#ffd166" stroke-width="2" stroke-dasharray="4 3" class="dm-shrink"/>' +
      '<text x="180" y="116" text-anchor="middle" class="dm-mini" fill="#ffd166">' + L("fat", lang) + ' ↓</text>' +
      '<g class="dm-card" style="animation-delay:.05s"><rect x="14" y="24" width="112" height="58" rx="12" fill="rgba(125,255,160,.16)" stroke="#7dffa0"/><text x="70" y="48" text-anchor="middle" font-size="20">⚖️</text><text x="70" y="70" text-anchor="middle" class="dm-mini" fill="#7dffa0">' + L("wt", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.25s"><rect x="234" y="24" width="112" height="58" rx="12" fill="rgba(143,211,255,.16)" stroke="#8fd3ff"/><text x="290" y="48" text-anchor="middle" font-size="20">🌙</text><text x="290" y="70" text-anchor="middle" class="dm-mini" fill="#8fd3ff">' + L("slp", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.45s"><rect x="116" y="162" width="128" height="44" rx="12" fill="rgba(255,170,200,.16)" stroke="#ffb4cc"/><text x="180" y="189" text-anchor="middle" class="dm-mini" fill="#ffb4cc">🧘 ' + L("calm", lang) + '</text></g>';
  } else if (art === "t2") {
    inner =
      '<path d="M28 112 C28 76, 82 62, 134 70 C164 74, 172 96, 146 114 C118 130, 62 132, 28 112 Z" fill="rgba(180,150,150,.18)" stroke="#d99a94" stroke-width="2"/>' +
      '<text x="98" y="98" text-anchor="middle" class="dm-sub" fill="#ff9a8a">' + L("tired", lang) + '</text>' +
      '<rect x="196" y="32" width="144" height="92" rx="14" fill="rgba(255,95,109,.16)" stroke="#ff7a8a"/>' +
      '<path d="M210 108 Q250 74 286 64 T328 50" fill="none" stroke="#ff7a8a" stroke-width="3.2" stroke-linecap="round" class="dm-draw"/>' +
      '<circle cx="328" cy="50" r="5" fill="#ffd166"/>' +
      '<g class="dm-card" style="animation-delay:.1s"><rect x="18" y="144" width="100" height="58" rx="12" fill="rgba(143,211,255,.14)" stroke="#8fd3ff"/><text x="68" y="170" text-anchor="middle" font-size="20">💧</text><text x="68" y="191" text-anchor="middle" class="dm-mini">' + L("thirst", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.25s"><rect x="130" y="144" width="100" height="58" rx="12" fill="rgba(255,209,102,.14)" stroke="#ffd166"/><text x="180" y="170" text-anchor="middle" font-size="20">🚻</text><text x="180" y="191" text-anchor="middle" class="dm-mini">' + L("pee", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.4s"><rect x="242" y="144" width="100" height="58" rx="12" fill="rgba(255,154,138,.14)" stroke="#ff9a8a"/><text x="292" y="170" text-anchor="middle" font-size="20">🔋</text><text x="292" y="191" text-anchor="middle" class="dm-mini">' + L("fatig", lang) + '</text></g>';
  } else if (art === "comp") {
    inner =
      '<circle cx="180" cy="110" r="28" fill="rgba(255,95,109,.24)" stroke="#ff7a8a" stroke-width="2.5" class="dm-pulse"/>' +
      '<text x="180" y="114" text-anchor="middle" class="dm-mini" fill="#ffd166">' + L("blood", lang) + '</text>' +
      '<path d="M156 96 L84 54 M204 96 L276 54 M156 124 L76 168 M204 124 L284 168 M180 138 L180 182" stroke="rgba(255,122,138,.55)" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<g class="dm-card"><rect x="20" y="22" width="96" height="48" rx="12" fill="rgba(143,211,255,.15)" stroke="#8fd3ff"/><text x="68" y="51" text-anchor="middle" class="dm-mini">👁 ' + L("eyes", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.12s"><rect x="244" y="22" width="96" height="48" rx="12" fill="rgba(255,154,138,.15)" stroke="#ff9a8a"/><text x="292" y="51" text-anchor="middle" class="dm-mini">❤️ ' + L("heart", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.24s"><rect x="16" y="148" width="96" height="48" rx="12" fill="rgba(255,209,102,.15)" stroke="#ffd166"/><text x="64" y="177" text-anchor="middle" class="dm-mini">🫘 ' + L("kidneys", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.36s"><rect x="132" y="166" width="96" height="44" rx="12" fill="rgba(180,150,255,.15)" stroke="#c4a6ff"/><text x="180" y="193" text-anchor="middle" class="dm-mini">⚡ ' + L("nerves", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.48s"><rect x="248" y="148" width="96" height="48" rx="12" fill="rgba(255,170,200,.15)" stroke="#ffb4cc"/><text x="296" y="177" text-anchor="middle" class="dm-mini">🧠 ' + L("brain", lang) + '</text></g>';
  } else {
    inner =
      '<g class="dm-card"><rect x="18" y="34" width="102" height="148" rx="14" fill="rgba(143,211,255,.15)" stroke="#8fd3ff"/><text x="69" y="88" text-anchor="middle" font-size="34">🩸</text><text x="69" y="132" text-anchor="middle" class="dm-mini" fill="#8fd3ff">' + L("check", lang) + '</text><text x="69" y="156" text-anchor="middle" class="dm-mini" fill="#ffd166">96 mg/dL</text></g>' +
      '<g class="dm-card" style="animation-delay:.18s"><rect x="129" y="34" width="102" height="148" rx="14" fill="rgba(255,209,102,.15)" stroke="#ffd166"/><text x="180" y="88" text-anchor="middle" font-size="34">📅</text><text x="180" y="132" text-anchor="middle" class="dm-mini" fill="#ffd166">' + L("every", lang) + '</text><text x="180" y="156" text-anchor="middle" class="dm-mini" fill="#7dffa0">&lt;5.7%</text></g>' +
      '<g class="dm-card" style="animation-delay:.36s"><rect x="240" y="34" width="102" height="148" rx="14" fill="rgba(125,255,160,.15)" stroke="#7dffa0"/><text x="291" y="88" text-anchor="middle" font-size="34">🩺</text><text x="291" y="132" text-anchor="middle" class="dm-mini" fill="#7dffa0">' + L("doc", lang) + '</text><text x="291" y="156" text-anchor="middle" class="dm-mini" fill="#dce7f5">✓</text></g>';
  }
  return '<svg class="hm-svg dm-svg" viewBox="0 0 360 220" role="img" aria-label="diabetes diagram">' + inner + "</svg>";
}
