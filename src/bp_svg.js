// Hypertension: 12 animated SVG explainers (crimson / ruby cardiovascular palette).
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const T = {
  hose: { en: "Blood pressure = water pressure in a hose", "zh-TW": "血壓＝水管裡的水壓", id: "Tekanan darah = tekanan air di selang", ja: "血圧＝ホースの水の圧力", fr: "Tension = pression de l'eau dans un tuyau" },
  sys: { en: "Systolic: peak when the heart pumps", "zh-TW": "收縮壓：心臟打出去的最高壓", id: "Tensi atas: puncak saat jantung memompa", ja: "上の血圧：心臓が押し出す最高の圧力", fr: "Systolique : pic quand le cœur pompe" },
  dia: { en: "Diastolic: resting pressure as it refills", "zh-TW": "舒張壓：心臟回充時撐住的壓力", id: "Tensi bawah: tekanan saat jantung rileks", ja: "下の血圧：心臓がゆるむときの圧力", fr: "Diastolique : pression de repos" },
  normal: { en: "Normal < 120/80", "zh-TW": "正常 < 120/80", id: "Normal < 120/80", ja: "正常 < 120/80", fr: "Normale < 120/80" },
  elevated: { en: "Elevated 120–129 / < 80", "zh-TW": "偏高 120–129／< 80", id: "Agak tinggi 120–129 / < 80", ja: "やや高め 120〜129 / < 80", fr: "Élevée 120–129 / < 80" },
  stage1: { en: "Hypertension ≥ 130/80", "zh-TW": "高血壓 ≥ 130/80", id: "Darah tinggi ≥ 130/80", ja: "高血圧 ≥ 130/80", fr: "Hypertension ≥ 130/80" },
  stage2: { en: "Higher stage ≥ 140/90", "zh-TW": "更高一期 ≥ 140/90", id: "Tahap lebih tinggi ≥ 140/90", ja: "さらに高い段階 ≥ 140/90", fr: "Stade plus élevé ≥ 140/90" },
  why: { en: "2022: line lowered from 140/90 to 130/80", "zh-TW": "2022：標準從 140/90 下修到 130/80", id: "2022: batas turun dari 140/90 ke 130/80", ja: "2022年：基準を140/90から130/80へ", fr: "2022 : seuil abaissé de 140/90 à 130/80" },
  pp: { en: "Pulse pressure = top − bottom", "zh-TW": "脈壓差＝收縮壓 − 舒張壓", id: "Selisih = atas − bawah", ja: "脈圧＝上 − 下", fr: "Pression pulsée = haut − bas" },
  ppok: { en: "Usually about 30–50", "zh-TW": "正常約 30–50", id: "Biasanya sekitar 30–50", ja: "ふつうは約30〜50", fr: "En général environ 30–50" },
  stiff: { en: "> 60 for long: arteries may be stiffer", "zh-TW": "長期 > 60：大動脈可能變硬", id: "> 60 lama: pembuluh mungkin kaku", ja: "長く > 60：血管が硬い可能性", fr: "> 60 longtemps : artères plus rigides" },
  hr: { en: "Resting pulse 60–100 · watch rhythm symbol", "zh-TW": "休息心跳 60–100・注意心律符號", id: "Nadi istirahat 60–100 · lihat simbol irama", ja: "安静時の脈 60〜100・リズムの印", fr: "Pouls au repos 60–100 · symbole du rythme" },
  d7: { en: "7 days in a row", "zh-TW": "連續 7 天", id: "7 hari berturut-turut", ja: "7日続ける", fr: "7 jours de suite" },
  d2: { en: "2 times: morning & bedtime", "zh-TW": "早晚 2 個時段", id: "2 waktu: pagi & sebelum tidur", ja: "朝と寝る前の2回", fr: "2 moments : matin & coucher" },
  d2b: { en: "2 readings, 1 min apart, average", "zh-TW": "量 2 次隔 1 分鐘取平均", id: "2 kali, jeda 1 menit, rata-rata", ja: "1分あけて2回、平均", fr: "2 mesures, 1 min, moyenne" },
  cuff: { en: "Cuff at heart level", "zh-TW": "壓脈帶與心臟同高", id: "Manset sejajar jantung", ja: "カフは心臓の高さ", fr: "Brassard à hauteur du cœur" },
  sit: { en: "Back supported · feet flat", "zh-TW": "背靠椅背・雙腳平放", id: "Punggung sandar · kaki rata", ja: "背もたれ・足は平ら", fr: "Dos appuyé · pieds à plat" },
  before: { en: "30 min: no coffee, smoke, exercise", "zh-TW": "量前 30 分鐘不喝咖啡、不抽菸、不運動", id: "30 menit: tanpa kopi, rokok, olahraga", ja: "30分前からコーヒー・たばこ・運動なし", fr: "30 min : ni café, ni tabac, ni sport" },
  quiet: { en: "Don't talk while measuring", "zh-TW": "量測時不講話", id: "Jangan ngomong saat ukur", ja: "測る間は話さない", fr: "Ne pas parler pendant la mesure" },
  white: { en: "White coat: high in clinic, normal at home", "zh-TW": "白袍：醫院高、在家正常", id: "Jas putih: klinik tinggi, rumah normal", ja: "白衣：病院で高い、家で正常", fr: "Blouse blanche : clinique haute, maison normale" },
  masked: { en: "Masked: normal in clinic, high at home", "zh-TW": "隱匿型：醫院正常、在家偏高", id: "Tersembunyi: klinik normal, rumah tinggi", ja: "仮面：病院で正常、家で高い", fr: "Masquée : clinique normale, maison haute" },
  home: { en: "Home record beats one clinic reading", "zh-TW": "居家紀錄比診間單次更準", id: "Catatan rumah lebih tepat", ja: "家の記録のほうが確か", fr: "Le relevé à domicile est plus fiable" },
  fine: { en: "Often no dizziness, no tight neck", "zh-TW": "常常不頭暈、脖子也不緊", id: "Sering nggak pusing, leher nggak kaku", ja: "めまいも首のこわばりもないことが多い", fr: "Souvent ni vertige ni nuque raide" },
  wear: { en: "High pressure slowly wears the lining", "zh-TW": "高壓慢慢磨損血管內壁", id: "Tekanan tinggi pelan-pelan mengikis dinding", ja: "高い圧力が内側を少しずつ傷める", fr: "La pression use peu à peu la paroi" },
  thick: { en: "Walls thicken · heart works harder", "zh-TW": "管壁變厚・心臟更費力", id: "Dinding menebal · jantung kerja keras", ja: "壁が厚くなる・心臓が頑張る", fr: "Paroi plus épaisse · cœur plus sollicité" },
  brain: { en: "Brain · stroke", "zh-TW": "腦・中風", id: "Otak · stroke", ja: "脳・脳卒中", fr: "Cerveau · AVC" },
  heart: { en: "Heart · coronary disease", "zh-TW": "心・冠心病／心衰竭", id: "Jantung · penyakit jantung", ja: "心臓・冠動脈の病気", fr: "Cœur · maladie coronaire" },
  kidney: { en: "Kidneys · function drops", "zh-TW": "腎・功能變差", id: "Ginjal · fungsi turun", ja: "腎臓・働きが落ちる", fr: "Reins · fonction en baisse" },
  eye: { en: "Eyes · retina vessels", "zh-TW": "眼・視網膜血管", id: "Mata · pembuluh retina", ja: "目・網膜の血管", fr: "Yeux · vaisseaux de la rétine" },
  face: { en: "F Smile", "zh-TW": "F 微笑", id: "F Senyum", ja: "F 笑顔", fr: "F Sourire" },
  arms: { en: "A Arms", "zh-TW": "A 舉手", id: "A Lengan", ja: "A 腕", fr: "A Bras" },
  speech: { en: "S Speech", "zh-TW": "S 說話", id: "S Bicara", ja: "S 言葉", fr: "S Parole" },
  time: { en: "T Time · call 119", "zh-TW": "T 記時間・打 119", id: "T Waktu · telepon darurat", ja: "T 時間・救急へ電話", fr: "T Temps · appeler les secours" },
  attack: { en: "Heart attack: chest pressure, cold sweat", "zh-TW": "心肌梗塞：胸口重壓、冒冷汗", id: "Serangan jantung: dada tertekan, keringat dingin", ja: "心筋梗塞：胸の圧迫、冷や汗", fr: "Infarctus : pression thoracique, sueurs froides" },
  salt: { en: "Less soup, sauce, processed food", "zh-TW": "少喝濃湯、少沾醬、少加工食品", id: "Kurangi kuah, saus, makanan olahan", ja: "スープ・たれ・加工食品を減らす", fr: "Moins de soupe, sauces, plats transformés" },
  sodium: { en: "Sodium under about 2,000–2,400 mg/day", "zh-TW": "每天鈉約 2,000–2,400 毫克以下", id: "Natrium di bawah sekitar 2.000–2.400 mg/hari", ja: "ナトリウムは1日約2,000〜2,400mg未満", fr: "Sodium sous environ 2 000–2 400 mg/jour" },
  potassium: { en: "Potassium: greens, banana, tomato", "zh-TW": "鉀：深綠蔬菜、香蕉、番茄", id: "Kalium: sayur hijau, pisang, tomat", ja: "カリウム：緑の野菜、バナナ、トマト", fr: "Potassium : légumes verts, banane, tomate" },
  dash: { en: "DASH eating pattern", "zh-TW": "得舒飲食 DASH", id: "Pola makan DASH", ja: "DASH食", fr: "Régime DASH" },
  kg: { en: "−1 kg ≈ −1 mmHg systolic", "zh-TW": "減 1 公斤 ≈ 收縮壓降 1 mmHg", id: "−1 kg ≈ tensi atas −1 mmHg", ja: "−1 kg ≈ 上の血圧 −1 mmHg", fr: "−1 kg ≈ −1 mmHg systolique" },
  walk: { en: "150 min/week brisk walk or bike", "zh-TW": "每週 150 分鐘快走或騎車", id: "150 menit/minggu jalan cepat atau sepeda", ja: "週150分の速歩きや自転車", fr: "150 min/semaine de marche ou vélo" },
  cold: { en: "Cold morning: add a layer", "zh-TW": "冬天起床多加件外套", id: "Pagi dingin: pakai baju tambahan", ja: "寒い朝は上着を1枚", fr: "Matin froid : une couche de plus" },
  meds: { en: "Medicine eases pressure on vessels & heart", "zh-TW": "吃藥幫血管和心臟減壓", id: "Obat ngurangin beban pembuluh & jantung", ja: "薬は血管と心臓の負担を減らす", fr: "Le médicament soulage vaisseaux et cœur" },
  review: { en: "Doctor reviews the home 722 record", "zh-TW": "醫師依居家 722 紀錄評估", id: "Dokter lihat catatan 722 di rumah", ja: "医師が家の722記録を見る", fr: "Le médecin revoit le relevé 722" },
  nostop: { en: "Don't stop on your own", "zh-TW": "不要自己亂停藥", id: "Jangan berhenti sendiri", ja: "自分でやめない", fr: "Ne pas arrêter tout seul" },
};
const lbl = (k, l) => esc(T[k]?.[l] ?? T[k]?.en ?? k);

function heart(x, y, s, fill) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path d="M0,16 C-18,2 -22,-10 -12,-16 C-5,-20 0,-12 0,-8 C0,-12 5,-20 12,-16 C22,-10 18,2 0,16 Z" fill="' + (fill || "#e11d48") + '" stroke="#fecdd3" stroke-width="1.2"/></g>';
}

export function bpSvg(art, l = "en") {
  const wrap = (inner) =>
    '<svg viewBox="0 0 360 220" width="100%" height="100%" role="img" xmlns="http://www.w3.org/2000/svg"><defs>' +
    '<linearGradient id="bpBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3b0a14"/><stop offset="100%" stop-color="#140308"/></linearGradient>' +
    '<style>.bt{font:600 10.5px system-ui,-apple-system,sans-serif;fill:#fff1f2}.bs{font:500 9px system-ui,-apple-system,sans-serif;fill:#fecdd3}.bp{animation:bpp 1.6s ease-in-out infinite}@keyframes bpp{0%,100%{opacity:.55}50%{opacity:1}}.bd{stroke-dasharray:7 6;animation:bpd 1.4s linear infinite}@keyframes bpd{to{stroke-dashoffset:-26}}.bg{animation:bpg 1.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes bpg{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}</style>' +
    '<rect width="360" height="220" rx="12" fill="url(#bpBg)"/></defs>' + inner + "</svg>";

  const banner = (k, y) => '<rect x="16" y="' + (y || 186) + '" width="328" height="26" rx="8" fill="#4c0519" stroke="#fb7185"/><text x="180" y="' + ((y || 186) + 17) + '" text-anchor="middle" class="bt">' + lbl(k, l) + "</text>";

  if (art === "bp_sysdia") {
    return wrap(
      '<text x="180" y="20" text-anchor="middle" class="bt">' + lbl("hose", l) + "</text>" +
      '<path d="M40,78 H250" stroke="#9f1239" stroke-width="22" stroke-linecap="round"/>' +
      '<path d="M40,78 H250" stroke="#fb7185" stroke-width="10" stroke-linecap="round" class="bd"/>' +
      heart(300, 78, 1.5) .replace("<g ", '<g class="bg" ') +
      '<rect x="36" y="112" width="140" height="62" rx="10" fill="#4c0519" stroke="#fb7185"/>' +
      '<text x="106" y="138" text-anchor="middle" class="bt" font-size="18">120</text>' +
      '<text x="106" y="160" text-anchor="middle" class="bs">' + lbl("sys", l) + "</text>" +
      '<rect x="186" y="112" width="140" height="62" rx="10" fill="#4c0519" stroke="#fda4af"/>' +
      '<text x="256" y="138" text-anchor="middle" class="bt" font-size="18">80</text>' +
      '<text x="256" y="160" text-anchor="middle" class="bs">' + lbl("dia", l) + "</text>"
    );
  }

  if (art === "bp_levels") {
    const rows = [["normal", "#34d399", 46], ["elevated", "#fbbf24", 80], ["stage1", "#fb7185", 114], ["stage2", "#e11d48", 148]];
    return wrap(
      rows.map(([k, c, y]) => '<rect x="28" y="' + (y - 16) + '" width="304" height="28" rx="8" fill="#4c0519" stroke="' + c + '"/><circle cx="46" cy="' + (y - 2) + '" r="6" fill="' + c + '"/><text x="62" y="' + (y + 2) + '" class="bt">' + lbl(k, l) + "</text>").join("") +
      banner("why", 184)
    );
  }

  if (art === "bp_pulse") {
    return wrap(
      '<text x="180" y="22" text-anchor="middle" class="bt">' + lbl("pp", l) + "</text>" +
      '<text x="90" y="78" text-anchor="middle" class="bt" font-size="22">130</text>' +
      '<text x="150" y="78" text-anchor="middle" class="bt" font-size="18">−</text>' +
      '<text x="196" y="78" text-anchor="middle" class="bt" font-size="22">80</text>' +
      '<text x="236" y="78" text-anchor="middle" class="bt" font-size="18">=</text>' +
      '<text x="286" y="78" text-anchor="middle" class="bt" font-size="22" fill="#fda4af">50</text>' +
      '<rect x="24" y="100" width="150" height="70" rx="10" fill="#052e23" stroke="#34d399"/>' +
      '<text x="99" y="140" text-anchor="middle" class="bt">' + lbl("ppok", l) + "</text>" +
      '<rect x="186" y="100" width="150" height="70" rx="10" fill="#4c0519" stroke="#fb7185"/>' +
      '<text x="261" y="132" text-anchor="middle" class="bs">' + lbl("stiff", l) + "</text>" +
      banner("hr", 184)
    );
  }

  if (art === "bp_722") {
    const cols = [["7", "d7"], ["2", "d2"], ["2", "d2b"]];
    return wrap(
      cols.map(([n, k], i) => {
        const x = 64 + i * 116;
        return '<rect x="' + (x - 52) + '" y="24" width="104" height="150" rx="12" fill="#4c0519" stroke="#fb7185"/>' +
          '<text x="' + x + '" y="92" text-anchor="middle" font-size="42" font-weight="700" fill="#fecdd3" class="bp">' + n + "</text>" +
          '<text x="' + x + '" y="132" text-anchor="middle" class="bs">' + lbl(k, l) + "</text>";
      }).join("")
    );
  }

  if (art === "bp_posture") {
    return wrap(
      '<circle cx="78" cy="48" r="14" fill="#fecdd3"/>' +
      '<path d="M78,64 V120 M78,78 L52,96 M78,78 L112,92 M78,120 L62,168 M78,120 L98,168" stroke="#fda4af" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M46,70 V150 H40" stroke="#9f1239" stroke-width="5" fill="none"/>' +
      '<rect x="96" y="84" width="28" height="16" rx="4" fill="#e11d48" class="bp"/>' +
      '<line x1="124" y1="92" x2="168" y2="70" stroke="#fecdd3" stroke-dasharray="3 3"/>' +
      heart(176, 62, 0.7) +
      '<text x="250" y="48" text-anchor="middle" class="bt">' + lbl("cuff", l) + "</text>" +
      '<text x="250" y="78" text-anchor="middle" class="bs">' + lbl("sit", l) + "</text>" +
      '<text x="250" y="108" text-anchor="middle" class="bs">' + lbl("before", l) + "</text>" +
      '<text x="250" y="138" text-anchor="middle" class="bs">' + lbl("quiet", l) + "</text>"
    );
  }

  if (art === "bp_white") {
    return wrap(
      '<rect x="18" y="28" width="156" height="140" rx="12" fill="#4c0519" stroke="#fb7185"/>' +
      '<text x="96" y="78" text-anchor="middle" font-size="28">🥼</text>' +
      '<text x="96" y="118" text-anchor="middle" class="bs">' + lbl("white", l) + "</text>" +
      '<rect x="186" y="28" width="156" height="140" rx="12" fill="#4c0519" stroke="#fda4af"/>' +
      '<text x="264" y="78" text-anchor="middle" font-size="28">🏠</text>' +
      '<text x="264" y="118" text-anchor="middle" class="bs">' + lbl("masked", l) + "</text>" +
      banner("home", 184)
    );
  }

  if (art === "bp_silent") {
    return wrap(
      '<text x="180" y="22" text-anchor="middle" class="bt">' + lbl("fine", l) + "</text>" +
      '<path d="M30,70 H330" stroke="#9f1239" stroke-width="28" stroke-linecap="round"/>' +
      '<path d="M30,70 H330" stroke="#fb7185" stroke-width="8" class="bd"/>' +
      '<path d="M70,58 Q110,50 140,62 T210,56 T280,64" stroke="#fecdd3" stroke-width="2" fill="none" class="bp"/>' +
      '<text x="180" y="122" text-anchor="middle" class="bt">' + lbl("wear", l) + "</text>" +
      heart(70, 160, 1.1) .replace("<g ", '<g class="bg" ') +
      '<text x="210" y="166" text-anchor="middle" class="bs">' + lbl("thick", l) + "</text>"
    );
  }

  if (art === "bp_organs") {
    const items = [["🧠", "brain"], ["❤️", "heart"], ["🫘", "kidney"], ["👁️", "eye"]];
    return wrap(
      items.map(([ic, k], i) => {
        const x = 52 + i * 86;
        return '<circle cx="' + x + '" cy="86" r="32" fill="#4c0519" stroke="#fb7185" class="bp"/>' +
          '<text x="' + x + '" y="96" text-anchor="middle" font-size="26">' + ic + "</text>" +
          '<text x="' + x + '" y="146" text-anchor="middle" class="bs">' + lbl(k, l) + "</text>";
      }).join("")
    );
  }

  if (art === "bp_fast") {
    const items = [["face", 28], ["arms", 108], ["speech", 188], ["time", 268]];
    return wrap(
      items.map(([k, x]) => '<rect x="' + x + '" y="22" width="68" height="78" rx="10" fill="#4c0519" stroke="#fb7185"/>' +
        '<text x="' + (x + 34) + '" y="68" text-anchor="middle" class="bt">' + lbl(k, l) + "</text>").join("") +
      '<rect x="20" y="116" width="320" height="84" rx="12" fill="#4c0519" stroke="#fda4af"/>' +
      '<text x="180" y="164" text-anchor="middle" class="bt">' + lbl("attack", l) + "</text>"
    );
  }

  if (art === "bp_sodium") {
    return wrap(
      '<text x="180" y="24" text-anchor="middle" class="bt">' + lbl("salt", l) + "</text>" +
      '<rect x="24" y="40" width="312" height="40" rx="10" fill="#4c0519" stroke="#fb7185"/>' +
      '<text x="180" y="65" text-anchor="middle" class="bt">' + lbl("sodium", l) + "</text>" +
      '<text x="70" y="130" text-anchor="middle" font-size="26">🥬</text>' +
      '<text x="130" y="130" text-anchor="middle" font-size="26">🍌</text>' +
      '<text x="190" y="130" text-anchor="middle" font-size="26">🍅</text>' +
      '<text x="150" y="162" text-anchor="middle" class="bs">' + lbl("potassium", l) + "</text>" +
      '<rect x="230" y="100" width="106" height="70" rx="10" fill="#052e23" stroke="#34d399"/>' +
      '<text x="283" y="140" text-anchor="middle" class="bt">' + lbl("dash", l) + "</text>"
    );
  }

  if (art === "bp_move") {
    const cols = [["⚖️", "kg"], ["🚶", "walk"], ["🧥", "cold"]];
    return wrap(
      cols.map(([ic, k], i) => {
        const x = 64 + i * 116;
        return '<rect x="' + (x - 52) + '" y="28" width="104" height="164" rx="12" fill="#4c0519" stroke="#fb7185"/>' +
          '<text x="' + x + '" y="96" text-anchor="middle" font-size="32" class="' + (i === 1 ? "bp" : "") + '">' + ic + "</text>" +
          '<text x="' + x + '" y="146" text-anchor="middle" class="bs">' + lbl(k, l) + "</text>";
      }).join("")
    );
  }

  if (art === "bp_meds") {
    return wrap(
      '<g transform="translate(78,78) rotate(-28)"><rect x="-40" y="-16" width="80" height="32" rx="16" fill="#fff1f2"/><rect x="0" y="-16" width="40" height="32" rx="16" fill="#e11d48"/></g>' +
      '<text x="230" y="70" text-anchor="middle" class="bt">' + lbl("meds", l) + "</text>" +
      '<text x="230" y="100" text-anchor="middle" class="bs">' + lbl("review", l) + "</text>" +
      banner("nostop", 168)
    );
  }

  return wrap("");
}
