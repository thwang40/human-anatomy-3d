// Animated SVG schematics for the 12-step Colonoscopy, Polyps & Colorectal Cancer explainer.
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const LAB = {
  fit: { en: "Stool FIT", "zh-TW": "糞便潛血", id: "Tes FIT", ja: "便潜血検査", fr: "Test FIT" },
  scope: { en: "Colonoscopy", "zh-TW": "大腸鏡", id: "Kolonoskopi", ja: "大腸カメラ", fr: "Coloscopie" },
  filter: { en: "1st check", "zh-TW": "第一步抽查", id: "Cek awal", ja: "最初の確認", fr: "1er filtre" },
  direct: { en: "See & remove", "zh-TW": "直接看＋處理", id: "Lihat & angkat", ja: "観察＆切除", fr: "Voir & retirer" },
  diet: { en: "2–3d low fiber", "zh-TW": "前2–3天低渣", id: "2–3h rendah serat", ja: "2〜3日前 食事", fr: "2–3 j sans résidus" },
  prep: { en: "Bowel prep", "zh-TW": "喝清腸藥水", id: "Obat pencahar", ja: "下剤で洗浄", fr: "Purge" },
  clear: { en: "Crystal clear!", "zh-TW": "乾淨看得清！", id: "Bersih jelas!", ja: "きれいに見える", fr: "Paroi bien nette" },
  cecum: { en: "Cecum", "zh-TW": "盲腸", id: "Sekum", ja: "盲腸", fr: "Cæcum" },
  rectum: { en: "Rectum", "zh-TW": "直腸", id: "Rektum", ja: "直腸", fr: "Rectum" },
  nap: { en: "15–30 min · Sedation", "zh-TW": "15–30分 · 可舒眠", id: "15–30 mnt · Bius tidur", ja: "15〜30分・鎮静可", fr: "15–30 min · Sédation" },
  stalk: { en: "Stalked", "zh-TW": "有蒂（小蘑菇）", id: "Bertangkai", ja: "キノコ型", fr: "Pédiculé" },
  flat: { en: "Flat", "zh-TW": "扁平型", id: "Datar", ja: "平らな型", fr: "Plat" },
  wall: { en: "Colon lining", "zh-TW": "大腸內壁", id: "Dinding usus", ja: "大腸の壁", fr: "Paroi du côlon" },
  benign: { en: "Benign", "zh-TW": "良性（增生性）", id: "Jinak", ja: "良性", fr: "Bénin" },
  pre: { en: "Precancerous", "zh-TW": "癌前（腺瘤）", id: "Prakanker (adenoma)", ja: "腺腫（要注意）", fr: "Précancéreux" },
  safe: { en: "Rarely harms", "zh-TW": "幾乎不變壞", id: "Jarang bahaya", ja: "ほぼ安心", fr: "Rarement risqué" },
  watch: { en: "Remove early", "zh-TW": "提早切掉", id: "Angkat dini", ja: "早めの切除", fr: "À retirer tôt" },
  snare: { en: "Painless snip", "zh-TW": "無痛電燒切除", id: "Potong tanpa sakit", ja: "痛みなく切除", fr: "Retrait indolore" },
  biopsy: { en: "Lab biopsy", "zh-TW": "切片化驗", id: "Biopsi lab", ja: "顕微鏡検査", fr: "Biopsie" },
  normal: { en: "Normal", "zh-TW": "正常腸壁", id: "Normal", ja: "正常", fr: "Normal" },
  smallP: { en: "Small polyp", "zh-TW": "小瘜肉", id: "Polip kecil", ja: "小ポリープ", fr: "Petit polype" },
  bigP: { en: "Large polyp", "zh-TW": "大瘜肉", id: "Polip besar", ja: "大ポリープ", fr: "Gros polype" },
  cancer: { en: "Cancer", "zh-TW": "大腸癌", id: "Kanker", ja: "がん", fr: "Cancer" },
  years: { en: "5–10+ years", "zh-TW": "通常 5–10 年以上", id: "5–10 tahun lebih", ja: "5〜10年以上", fr: "5 à 10 ans+" },
  st0: { en: "Stage 0", "zh-TW": "0期 表層", id: "Std 0", ja: "0期", fr: "Stade 0" },
  st12: { en: "Stage I–II", "zh-TW": "1–2期 腸壁", id: "Std I–II", ja: "1〜2期", fr: "Stade I–II" },
  st3: { en: "Stage III", "zh-TW": "3期 淋巴", id: "Std III", ja: "3期", fr: "Stade III" },
  st4: { en: "Stage IV", "zh-TW": "4期 遠處", id: "Std IV", ja: "4期", fr: "Stade IV" },
  blood: { en: "Blood in stool", "zh-TW": "大便帶血", id: "Darah di tinja", ja: "便に血", fr: "Sang" },
  habit: { en: "Habit change", "zh-TW": "排便改變", id: "Pola BAB berubah", ja: "便通変化", fr: "Transit changé" },
  thin: { en: "Thin stool", "zh-TW": "大便變細", id: "Tinja tipis", ja: "便が細い", fr: "Selles fines" },
  wt: { en: "Anemia / wt loss", "zh-TW": "貧血／暴瘦", id: "Anemia / turun BB", ja: "貧血・体重減", fr: "Anémie / perte" },
  endo: { en: "Scope removal", "zh-TW": "極早期 內視鏡", id: "Angkat endoskopi", ja: "内視鏡切除", fr: "Endoscopie" },
  surg: { en: "Keyhole surgery", "zh-TW": "中早期 微創手術", id: "Operasi lubang kecil", ja: "低侵襲手術", fr: "Chirurgie mini" },
  med: { en: "Chemo / target", "zh-TW": "化療／標靶輔助", id: "Kemo / target", ja: "薬物療法", fr: "Chimio / ciblée" },
  y510: { en: "Normal: 5–10y", "zh-TW": "正常：5–10年", id: "Normal: 5–10 thn", ja: "正常：5〜10年", fr: "Normal : 5–10 ans" },
  y35: { en: "Few small: 3–5y", "zh-TW": "少量小腺瘤：3–5年", id: "Sedikit kecil: 3–5 thn", ja: "少数の腺腫：3〜5年", fr: "Petits : 3–5 ans" },
  y13: { en: "Many/large: 1–3y", "zh-TW": "多顆／較大：1–3年", id: "Banyak/besar: 1–3 thn", ja: "多数／大：1〜3年", fr: "Multiples : 1–3 ans" },
  fiber: { en: "Veggies & fiber", "zh-TW": "多蔬果纖維", id: "Banyak serat", ja: "野菜・繊維", fr: "Fibres" },
  lessMeat: { en: "Less red meat", "zh-TW": "少紅肉加工肉", id: "Kurangi daging olahan", ja: "加工肉ひかえめ", fr: "Moins charcuterie" },
  move: { en: "Active & screen", "zh-TW": "運動＋定期篩檢", id: "Olahraga + cek rutin", ja: "運動＆検診", fr: "Sport & dépistage" },
};
const L = (k, lang) => esc(LAB[k][lang] || LAB[k].en);

export function colonSvg(art, lang) {
  let inner = "";
  if (art === "why") {
    inner =
      '<g class="dm-card"><rect x="20" y="34" width="144" height="150" rx="16" fill="rgba(143,211,255,.14)" stroke="#8fd3ff" stroke-width="2"/>' +
      '<text x="92" y="76" text-anchor="middle" font-size="34">🧪</text>' +
      '<text x="92" y="114" text-anchor="middle" class="dm-lbl">' + L("fit", lang) + '</text>' +
      '<text x="92" y="142" text-anchor="middle" class="dm-mini" fill="#8fd3ff">' + L("filter", lang) + '</text></g>' +
      '<path d="M168 110 h24" stroke="#ffd166" stroke-width="2.5" stroke-dasharray="4 3"/>' +
      '<path d="M186 104 l8 6 -8 6" fill="none" stroke="#ffd166" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<g class="dm-card" style="animation-delay:.2s"><rect x="196" y="34" width="144" height="150" rx="16" fill="rgba(125,255,160,.14)" stroke="#7dffa0" stroke-width="2"/>' +
      '<text x="268" y="76" text-anchor="middle" font-size="34">🔬</text>' +
      '<text x="268" y="114" text-anchor="middle" class="dm-lbl">' + L("scope", lang) + '</text>' +
      '<text x="268" y="142" text-anchor="middle" class="dm-mini" fill="#7dffa0">' + L("direct", lang) + '</text></g>';
  } else if (art === "prep") {
    inner =
      '<g class="dm-card"><rect x="18" y="34" width="100" height="148" rx="14" fill="rgba(255,209,102,.14)" stroke="#ffd166"/><text x="68" y="84" text-anchor="middle" font-size="30">🥣</text><text x="68" y="128" text-anchor="middle" class="dm-mini" fill="#ffd166">' + L("diet", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.18s"><rect x="130" y="34" width="100" height="148" rx="14" fill="rgba(143,211,255,.14)" stroke="#8fd3ff"/><text x="180" y="84" text-anchor="middle" font-size="30">💧</text><text x="180" y="128" text-anchor="middle" class="dm-mini" fill="#8fd3ff">' + L("prep", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.36s"><rect x="242" y="34" width="100" height="148" rx="14" fill="rgba(125,255,160,.16)" stroke="#7dffa0"/><text x="292" y="84" text-anchor="middle" font-size="30">✨</text><text x="292" y="128" text-anchor="middle" class="dm-mini" fill="#7dffa0">' + L("clear", lang) + '</text></g>';
  } else if (art === "exam") {
    inner =
      '<path d="M90 162 L90 62 Q90 42 114 42 L246 42 Q270 42 270 62 L270 156 Q270 176 238 176 L194 176 L194 196" fill="none" stroke="rgba(201,138,110,.38)" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M194 196 L194 176 L238 176 Q270 176 270 156 L270 62 Q270 42 246 42 L114 42 Q90 42 90 62 L90 154" fill="none" stroke="#8fd3ff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" class="dm-draw"/>' +
      '<circle cx="90" cy="154" r="9" fill="#ffd166" class="dm-pulse"/>' +
      '<text x="52" y="160" text-anchor="middle" class="dm-mini" fill="#ffd166">' + L("cecum", lang) + '</text>' +
      '<text x="234" y="204" text-anchor="middle" class="dm-mini" fill="#8fd3ff">' + L("rectum", lang) + '</text>' +
      '<text x="180" y="116" text-anchor="middle" class="dm-sub" fill="#7dffa0">😴 ' + L("nap", lang) + '</text>';
  } else if (art === "polyp") {
    inner =
      '<rect x="20" y="148" width="320" height="44" rx="10" fill="rgba(201,138,110,.32)" stroke="#c98a6e" stroke-width="2"/>' +
      '<text x="180" y="176" text-anchor="middle" class="dm-mini">' + L("wall", lang) + '</text>' +
      '<path d="M106 148 L106 112" stroke="#ff9a8a" stroke-width="10" stroke-linecap="round"/>' +
      '<ellipse cx="106" cy="96" rx="28" ry="20" fill="rgba(255,130,150,.38)" stroke="#ff7a8a" stroke-width="2.5" class="dm-pulse"/>' +
      '<text x="106" y="54" text-anchor="middle" class="dm-lbl" fill="#ff9a8a">' + L("stalk", lang) + '</text>' +
      '<path d="M214 148 Q254 114 294 148 Z" fill="rgba(255,209,102,.32)" stroke="#ffd166" stroke-width="2.5" class="dm-pulse"/>' +
      '<text x="254" y="100" text-anchor="middle" class="dm-lbl" fill="#ffd166">' + L("flat", lang) + '</text>';
  } else if (art === "types") {
    inner =
      '<g class="dm-card"><rect x="20" y="30" width="152" height="162" rx="16" fill="rgba(125,255,160,.14)" stroke="#7dffa0" stroke-width="2"/>' +
      '<circle cx="96" cy="82" r="22" fill="rgba(125,255,160,.28)" stroke="#7dffa0" stroke-width="2"/>' +
      '<text x="96" y="132" text-anchor="middle" class="dm-lbl" fill="#7dffa0">' + L("benign", lang) + '</text>' +
      '<text x="96" y="160" text-anchor="middle" class="dm-mini">' + L("safe", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.2s"><rect x="188" y="30" width="152" height="162" rx="16" fill="rgba(255,122,138,.16)" stroke="#ff7a8a" stroke-width="2"/>' +
      '<path d="M238 86 Q250 56 264 62 Q278 56 290 86 Q276 102 264 102 Q252 102 238 86 Z" fill="rgba(255,122,138,.35)" stroke="#ff7a8a" stroke-width="2" class="dm-pulse"/>' +
      '<text x="264" y="132" text-anchor="middle" class="dm-lbl" fill="#ffd166">' + L("pre", lang) + '</text>' +
      '<text x="264" y="160" text-anchor="middle" class="dm-mini" fill="#ff9a8a">' + L("watch", lang) + '</text></g>';
  } else if (art === "remove") {
    inner =
      '<rect x="20" y="156" width="210" height="36" rx="8" fill="rgba(201,138,110,.3)" stroke="#c98a6e"/>' +
      '<g class="hm-target"><path d="M124 156 L124 126" stroke="#ff9a8a" stroke-width="8"/><ellipse cx="124" cy="112" rx="22" ry="16" fill="rgba(255,122,138,.4)" stroke="#ff7a8a" stroke-width="2"/></g>' +
      '<ellipse cx="124" cy="136" rx="20" ry="7" fill="none" stroke="#ffd166" stroke-width="3" class="dm-pulse"/>' +
      '<line x1="124" y1="36" x2="124" y2="129" stroke="#8fd3ff" stroke-width="3"/>' +
      '<text x="124" y="26" text-anchor="middle" class="dm-sub" fill="#7dffa0">' + L("snare", lang) + '</text>' +
      '<g class="dm-card" style="animation-delay:.25s"><rect x="246" y="48" width="96" height="140" rx="14" fill="rgba(143,211,255,.14)" stroke="#8fd3ff"/>' +
      '<text x="294" y="102" text-anchor="middle" font-size="34">🔬</text>' +
      '<text x="294" y="144" text-anchor="middle" class="dm-mini" fill="#8fd3ff">' + L("biopsy", lang) + '</text></g>';
  } else if (art === "timeline") {
    inner =
      '<line x1="36" y1="124" x2="324" y2="124" stroke="rgba(143,211,255,.45)" stroke-width="3"/>' +
      '<g class="dm-card"><circle cx="56" cy="124" r="14" fill="rgba(125,255,160,.25)" stroke="#7dffa0" stroke-width="2"/><text x="56" y="96" text-anchor="middle" class="dm-mini" fill="#7dffa0">' + L("normal", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.18s"><circle cx="138" cy="124" r="16" fill="rgba(255,209,102,.25)" stroke="#ffd166" stroke-width="2"/><text x="138" y="96" text-anchor="middle" class="dm-mini" fill="#ffd166">' + L("smallP", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.36s"><circle cx="222" cy="124" r="20" fill="rgba(255,154,138,.28)" stroke="#ff9a8a" stroke-width="2"/><text x="222" y="90" text-anchor="middle" class="dm-mini" fill="#ff9a8a">' + L("bigP", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.54s"><circle cx="304" cy="124" r="24" fill="rgba(255,95,109,.35)" stroke="#ff5f6d" stroke-width="2.5"/><text x="304" y="86" text-anchor="middle" class="dm-mini" fill="#ff7a8a">' + L("cancer", lang) + '</text></g>' +
      '<text x="180" y="182" text-anchor="middle" class="dm-lbl" fill="#7dffa0">⏱ ' + L("years", lang) + '</text>';
  } else if (art === "stages") {
    inner =
      '<rect x="18" y="114" width="324" height="22" fill="rgba(255,190,160,.22)"/>' +
      '<rect x="18" y="136" width="324" height="26" fill="rgba(201,138,110,.26)"/>' +
      '<rect x="18" y="162" width="324" height="26" fill="rgba(140,80,70,.28)"/>' +
      '<g class="dm-card"><ellipse cx="60" cy="114" rx="18" ry="12" fill="#ffd166"/><text x="60" y="76" text-anchor="middle" class="dm-mini" fill="#7dffa0">' + L("st0", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.15s"><path d="M126 114 Q146 92 166 114 L162 154 L130 154 Z" fill="#ff9a8a"/><text x="146" y="76" text-anchor="middle" class="dm-mini" fill="#ffd166">' + L("st12", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.3s"><path d="M214 114 Q234 92 254 114 L248 182 L220 182 Z" fill="#ff6b7a"/><circle cx="258" cy="198" r="7" fill="#ff6b7a" class="dm-pulse"/><text x="234" y="76" text-anchor="middle" class="dm-mini" fill="#ff9a8a">' + L("st3", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.45s"><path d="M294 114 Q312 92 330 114 L326 184 L298 184 Z" fill="#e03a52"/><circle cx="318" cy="44" r="9" fill="#e03a52" class="dm-pulse"/><path d="M314 102 L318 55" stroke="#ff7a8a" stroke-dasharray="3 3" stroke-width="2"/><text x="312" y="28" text-anchor="middle" class="dm-mini" fill="#ff7a8a">' + L("st4", lang) + '</text></g>';
  } else if (art === "warn") {
    inner =
      '<g class="dm-card"><rect x="20" y="28" width="154" height="76" rx="14" fill="rgba(255,95,109,.16)" stroke="#ff7a8a"/><text x="97" y="58" text-anchor="middle" font-size="22">🩸</text><text x="97" y="86" text-anchor="middle" class="dm-mini">' + L("blood", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.15s"><rect x="186" y="28" width="154" height="76" rx="14" fill="rgba(255,209,102,.16)" stroke="#ffd166"/><text x="263" y="58" text-anchor="middle" font-size="22">🔄</text><text x="263" y="86" text-anchor="middle" class="dm-mini">' + L("habit", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.3s"><rect x="20" y="118" width="154" height="76" rx="14" fill="rgba(143,211,255,.16)" stroke="#8fd3ff"/><text x="97" y="148" text-anchor="middle" font-size="22">📏</text><text x="97" y="176" text-anchor="middle" class="dm-mini">' + L("thin", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.45s"><rect x="186" y="118" width="154" height="76" rx="14" fill="rgba(255,154,138,.16)" stroke="#ff9a8a"/><text x="263" y="148" text-anchor="middle" font-size="22">⚖️</text><text x="263" y="176" text-anchor="middle" class="dm-mini">' + L("wt", lang) + '</text></g>';
  } else if (art === "treat") {
    inner =
      '<g class="dm-card"><rect x="18" y="34" width="102" height="148" rx="14" fill="rgba(125,255,160,.15)" stroke="#7dffa0"/><text x="69" y="88" text-anchor="middle" font-size="32">🔬</text><text x="69" y="136" text-anchor="middle" class="dm-mini" fill="#7dffa0">' + L("endo", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.18s"><rect x="129" y="34" width="102" height="148" rx="14" fill="rgba(143,211,255,.15)" stroke="#8fd3ff"/><text x="180" y="88" text-anchor="middle" font-size="32">🏥</text><text x="180" y="136" text-anchor="middle" class="dm-mini" fill="#8fd3ff">' + L("surg", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.36s"><rect x="240" y="34" width="102" height="148" rx="14" fill="rgba(255,209,102,.15)" stroke="#ffd166"/><text x="291" y="88" text-anchor="middle" font-size="32">💊</text><text x="291" y="136" text-anchor="middle" class="dm-mini" fill="#ffd166">' + L("med", lang) + '</text></g>';
  } else if (art === "follow") {
    inner =
      '<g class="dm-card"><rect x="24" y="28" width="312" height="48" rx="12" fill="rgba(125,255,160,.16)" stroke="#7dffa0"/><text x="180" y="58" text-anchor="middle" class="dm-lbl" fill="#7dffa0">✓ ' + L("y510", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.18s"><rect x="24" y="88" width="312" height="48" rx="12" fill="rgba(255,209,102,.16)" stroke="#ffd166"/><text x="180" y="118" text-anchor="middle" class="dm-lbl" fill="#ffd166">📅 ' + L("y35", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.36s"><rect x="24" y="148" width="312" height="48" rx="12" fill="rgba(255,122,138,.16)" stroke="#ff7a8a"/><text x="180" y="178" text-anchor="middle" class="dm-lbl" fill="#ff9a8a">🩺 ' + L("y13", lang) + '</text></g>';
  } else {
    inner =
      '<g class="dm-card"><rect x="18" y="34" width="102" height="148" rx="14" fill="rgba(125,255,160,.15)" stroke="#7dffa0"/><text x="69" y="88" text-anchor="middle" font-size="32">🥦</text><text x="69" y="136" text-anchor="middle" class="dm-mini" fill="#7dffa0">' + L("fiber", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.18s"><rect x="129" y="34" width="102" height="148" rx="14" fill="rgba(255,209,102,.15)" stroke="#ffd166"/><text x="180" y="88" text-anchor="middle" font-size="32">🚫🥩</text><text x="180" y="136" text-anchor="middle" class="dm-mini" fill="#ffd166">' + L("lessMeat", lang) + '</text></g>' +
      '<g class="dm-card" style="animation-delay:.36s"><rect x="240" y="34" width="102" height="148" rx="14" fill="rgba(143,211,255,.15)" stroke="#8fd3ff"/><text x="291" y="88" text-anchor="middle" font-size="32">🏃</text><text x="291" y="136" text-anchor="middle" class="dm-mini" fill="#8fd3ff">' + L("move", lang) + '</text></g>';
  }
  return '<svg class="hm-svg dm-svg" viewBox="0 0 360 220" role="img" aria-label="colonoscopy diagram">' + inner + "</svg>";
}
