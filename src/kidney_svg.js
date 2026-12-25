// Kidney Function & Kidney Stones: 12 animated SVG explainers (ocean-cyan / slate-azure palette).
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const T = {
  plant: { en: "Two kidneys = 24-hour blood-filtering water plant", "zh-TW": "兩顆腎臟＝24 小時血液濾水廠", id: "Dua ginjal = pabrik saring darah 24 jam", ja: "二つの腎臓＝24時間の血液フィルター工場", fr: "Deux reins = station de filtration 24 h" },
  liters: { en: "About 180 L of blood filtered each day", "zh-TW": "每天約過濾 180 公升血液", id: "Sekitar 180 L darah disaring tiap hari", ja: "一日に約180リットルの血液をこす", fr: "Environ 180 L de sang filtrés par jour" },
  silent: { en: "No pain nerves inside: early decline is silent", "zh-TW": "內部沒有痛覺神經：早期退化沒感覺", id: "Tanpa saraf nyeri: awalnya nggak kerasa", ja: "中に痛みの神経なし：初めは気づきにくい", fr: "Pas de nerfs de la douleur : début silencieux" },
  crea: { en: "Creatinine: muscle waste. Higher = filter slower", "zh-TW": "肌酸酐：肌肉廢物。偏高＝濾網變慢", id: "Kreatinin: sisa otot. Naik = saringan pelan", ja: "クレアチニン：筋肉の老廃物。高い＝遅い", fr: "Créatinine : déchet musculaire. Plus haut = plus lent" },
  egfr: { en: "eGFR: filtration score, about 100 is full", "zh-TW": "eGFR：濾水效率分數，滿分約 100", id: "eGFR: skor saringan, sekitar 100 penuh", ja: "eGFR：こす力の点数、約100が満点", fr: "DFG : note du filtre, environ 100 au maximum" },
  good: { en: "≥ 90 good", "zh-TW": "90 以上很好", id: "≥ 90 bagus", ja: "90以上 よい", fr: "≥ 90 bon" },
  watch: { en: "< 60 watch closely", "zh-TW": "60 以下要留意", id: "< 60 perlu diperhatikan", ja: "60未満 注意", fr: "< 60 à surveiller" },
  both: { en: "Blood eGFR + urine protein, read together", "zh-TW": "抽血 eGFR＋尿蛋白，一起看", id: "eGFR darah + protein urine, lihat bareng", ja: "血液のeGFR＋尿のたんぱく、いっしょに見る", fr: "DFG sanguin + protéines urinaires, ensemble" },
  leak: { en: "Proteinuria = protein leaking through torn holes", "zh-TW": "蛋白尿＝濾網破洞漏出蛋白質", id: "Protein urine = bocor lewat lubang sobek", ja: "たんぱく尿＝破れた穴からたんぱくが漏れる", fr: "Protéinurie = protéines qui fuient" },
  stages: { en: "Stages 1–5 · stages 1–3 can often stay steady", "zh-TW": "第 1–5 期・第 1–3 期多半能穩住", id: "Tahap 1–5 · tahap 1–3 sering bisa stabil", ja: "1〜5 · 1〜3は落ち着きやすい", fr: "Stades 1–5 · stades 1–3 souvent stables" },
  foam: { en: "Foam", "zh-TW": "泡", id: "Busa", ja: "泡", fr: "Mousse" },
  swell: { en: "Swelling", "zh-TW": "水", id: "Bengkak", ja: "むくみ", fr: "Gonflement" },
  high: { en: "High BP", "zh-TW": "高", id: "Tinggi", ja: "高血圧", fr: "Tension" },
  anemia: { en: "Anemia", "zh-TW": "貧", id: "Anemia", ja: "貧血", fr: "Anémie" },
  tired: { en: "Tired", "zh-TW": "倦", id: "Lelah", ja: "疲れ", fr: "Fatigue" },
  five: { en: "Taiwan's five kidney warning signs", "zh-TW": "台灣護腎五字口訣", id: "Lima tanda ginjal di Taiwan", ja: "台湾の腎臓の五つのサイン", fr: "Cinq signes rénaux à Taïwan" },
  quick: { en: "Usual bubbles: gone in seconds to 1–2 min", "zh-TW": "一般泡泡：幾十秒到 1–2 分鐘就散", id: "Busa biasa: hilang detik sampai 1–2 menit", ja: "普通の泡：数十秒〜1〜2分で消える", fr: "Bulles habituelles : parties en secondes à 1–2 min" },
  stay: { en: "Fine foam like beer: stays 5–10 min", "zh-TW": "像啤酒的細密泡沫：5–10 分鐘不散", id: "Busa halus kayak bir: bertahan 5–10 menit", ja: "ビールのような細かい泡：5〜10分残る", fr: "Mousse fine comme la bière : 5–10 min" },
  test: { en: "A simple urine test can confirm", "zh-TW": "簡單尿液檢查就能確認", id: "Tes urine sederhana bisa mastiin", ja: "簡単な尿検査で確かめられる", fr: "Un simple examen d'urine peut confirmer" },
  dm: { en: "#1–2 causes of dialysis in Taiwan", "zh-TW": "台灣洗腎前兩大原因", id: "Penyebab cuci darah no. 1–2 di Taiwan", ja: "台湾の透析の主な原因 1・2", fr: "Causes n° 1–2 de dialyse à Taïwan" },
  diab: { en: "Diabetes", "zh-TW": "糖尿病", id: "Diabetes", ja: "糖尿病", fr: "Diabète" },
  hbp: { en: "High blood pressure", "zh-TW": "高血壓", id: "Tekanan darah tinggi", ja: "高血圧", fr: "Hypertension" },
  conc: { en: "Concentrated urine → crystals grow", "zh-TW": "尿液太濃 → 結晶越滾越大", id: "Urine pekat → kristal makin besar", ja: "濃い尿 → 結晶が大きくなる", fr: "Urine concentrée → cristaux qui grossissent" },
  ox: { en: "Calcium oxalate ~70–80%", "zh-TW": "草酸鈣約 70–80%", id: "Kalsium oksalat ~70–80%", ja: "シュウ酸カルシウム 約70〜80%", fr: "Oxalate de calcium ~70–80 %" },
  ua: { en: "Uric acid stones next", "zh-TW": "其次是尿酸結石", id: "Berikutnya batu asam urat", ja: "次に尿酸の石", fr: "Puis calculs d'acide urique" },
  quiet: { en: "Quiet in the kidney: often no feeling", "zh-TW": "待在腎臟常沒感覺", id: "Diam di ginjal: sering nggak kerasa", ja: "腎臓の中では感じないことが多い", fr: "Dans le rein : souvent rien" },
  stuck: { en: "Stuck in the ureter: severe one-sided pain", "zh-TW": "卡在輸尿管：單側劇痛", id: "Nyangkut di ureter: nyeri hebat satu sisi", ja: "尿管につまると片側の強い痛み", fr: "Coincé dans l'uretère : douleur forte d'un côté" },
  er: { en: "Fever or chills: go to emergency", "zh-TW": "發燒或畏寒：立刻急診", id: "Demam atau menggigil: segera ke UGD", ja: "熱や寒気：すぐに救急へ", fr: "Fièvre ou frissons : urgences" },
  small: { en: "< 0.5 cm: often passes with water", "zh-TW": "< 0.5 公分：多喝水多半自己排出", id: "< 0,5 cm: sering keluar sendiri dengan air", ja: "0.5cm未満：水で自然に出やすい", fr: "< 0,5 cm : sort souvent avec l'eau" },
  big: { en: "Larger: shock waves or a scope", "zh-TW": "較大：震波碎石或輸尿管鏡", id: "Lebih besar: gelombang kejut atau kamera", ja: "大きい石：衝撃波かカメラ", fr: "Plus gros : ondes de choc ou caméra" },
  nocal: { en: "Do not cut dietary calcium", "zh-TW": "不要刻意戒鈣", id: "Jangan sengaja stop kalsium", ja: "カルシウムをわざとやめない", fr: "Ne supprimez pas le calcium" },
  bp130: { en: "Blood pressure under 130/80", "zh-TW": "血壓穩在 130/80 以下", id: "Tekanan darah di bawah 130/80", ja: "血圧 130/80 未満", fr: "Tension sous 130/80" },
  a1c: { en: "Keep HbA1c in the suggested range", "zh-TW": "糖化血色素控制在建議範圍", id: "Jaga HbA1c di rentang saran dokter", ja: "HbA1c をすすめられた範囲に", fr: "HbA1c dans la zone conseillée" },
  nsaid: { en: "Long or heavy NSAID use can hurt kidneys", "zh-TW": "長期或大量 NSAID 容易傷腎", id: "NSAID lama atau banyak bisa rusak ginjal", ja: "NSAIDの長期・大量は腎臓を傷めやすい", fr: "AINS longtemps ou beaucoup : reins en danger" },
  herb: { en: "Unknown herbs: tell doctor or pharmacist", "zh-TW": "不明偏方：先告訴醫師或藥師", id: "Ramuan nggak jelas: bilang dokter atau apoteker", ja: "不明な民間療法：医師か薬剤師に伝える", fr: "Remèdes inconnus : prévenir médecin ou pharmacien" },
  pale: { en: "Urine pale yellow", "zh-TW": "尿液維持淡黃色", id: "Urine kuning muda", ja: "尿は薄い黄色", fr: "Urine jaune pâle" },
  salt: { en: "Less salty soup and sauce", "zh-TW": "少喝鹹湯、少沾重鹹醬料", id: "Kurangi kuah dan saus asin", ja: "塩辛いスープとソースを控える", fr: "Moins de soupe et de sauce salées" },
  follow: { en: "Regular eGFR + urine protein", "zh-TW": "定期 eGFR＋尿蛋白", id: "eGFR rutin + protein urine", ja: "定期的なeGFR＋尿たんぱく", fr: "DFG régulier + protéines urinaires" },
};

const lbl = (k, l) => esc(T[k]?.[l] ?? T[k]?.en ?? k);

function kidney(x, y, s, fill) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path d="M-8,-28 C-28,-26 -34,-6 -28,12 C-22,30 -2,34 8,22 C16,12 10,2 8,-4 C6,-12 14,-22 6,-30 C2,-34 -2,-32 -8,-28 Z" fill="' + fill + '" stroke="#a5f3fc" stroke-width="1.4"/></g>';
}

export function kidneySvg(art, l = "en") {
  const wrap = (inner) =>
    '<svg viewBox="0 0 360 220" width="100%" height="100%" role="img" xmlns="http://www.w3.org/2000/svg"><defs>' +
    '<linearGradient id="kdBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0c3a4a"/><stop offset="100%" stop-color="#061820"/></linearGradient>' +
    '<style>.kt{font:600 10.5px system-ui,-apple-system,sans-serif;fill:#ecfeff}.ks{font:500 9px system-ui,-apple-system,sans-serif;fill:#a5f3fc}.kp{animation:kdp 2s ease-in-out infinite}@keyframes kdp{0%,100%{opacity:.45}50%{opacity:1}}.kd{stroke-dasharray:6 6;animation:kdd 1.6s linear infinite}@keyframes kdd{to{stroke-dashoffset:-24}}.kg{animation:kdg 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes kdg{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}</style>' +
    '<rect width="360" height="220" rx="12" fill="url(#kdBg)"/></defs>' + inner + "</svg>";
  const banner = (k, y) => '<rect x="16" y="' + y + '" width="328" height="26" rx="8" fill="#083344" stroke="#22d3ee"/><text x="180" y="' + (y + 17) + '" text-anchor="middle" class="kt">' + lbl(k, l) + "</text>";
  const card = (x, y, w, h, stroke) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="#083344" stroke="' + (stroke || "#22d3ee") + '"/>';

  if (art === "kd_plant") {
    return wrap(
      '<text x="180" y="22" text-anchor="middle" class="kt">' + lbl("plant", l) + "</text>" +
      kidney(120, 100, 1.15, "#155e75") + kidney(230, 100, 1.15, "#155e75") +
      '<circle cx="118" cy="96" r="5" fill="#67e8f9" class="kp"/><circle cx="132" cy="112" r="4" fill="#a5f3fc" class="kp"/>' +
      '<circle cx="226" cy="94" r="5" fill="#67e8f9" class="kp"/><circle cx="240" cy="110" r="4" fill="#a5f3fc" class="kp"/>' +
      '<text x="180" y="168" text-anchor="middle" class="ks">' + lbl("liters", l) + "</text>" +
      banner("silent", 184)
    );
  }
  if (art === "kd_crea") {
    return wrap(
      card(16, 18, 158, 120) + '<text x="95" y="42" text-anchor="middle" class="kt">Creatinine</text>' +
      '<text x="95" y="68" text-anchor="middle" class="ks">♂ 0.7–1.3</text>' +
      '<text x="95" y="88" text-anchor="middle" class="ks">♀ 0.6–1.1 mg/dL</text>' +
      '<path d="M40 118 H150" stroke="#67e8f9" stroke-width="3" class="kd"/>' +
      card(186, 18, 158, 120, "#38bdf8") + '<text x="265" y="42" text-anchor="middle" class="kt">eGFR</text>' +
      '<text x="265" y="78" text-anchor="middle" class="kt" font-size="22">/ 100</text>' +
      '<text x="265" y="108" text-anchor="middle" class="ks">' + lbl("good", l) + "</text>" +
      '<text x="180" y="162" text-anchor="middle" class="ks">' + lbl("crea", l) + "</text>" +
      banner("watch", 184)
    );
  }
  if (art === "kd_stages") {
    const cols = ["#67e8f9", "#22d3ee", "#38bdf8", "#fbbf24", "#fb7185"];
    const labs = ["1  ≥90", "2  60–89", "3  30–59", "4  15–29", "5  <15"];
    return wrap(
      '<text x="180" y="20" text-anchor="middle" class="kt">' + lbl("both", l) + "</text>" +
      labs.map((t, i) => card(16 + i * 66, 36, 60, 70, cols[i]) + '<text x="' + (46 + i * 66) + '" y="76" text-anchor="middle" class="kt">' + t + "</text>").join("") +
      '<text x="180" y="132" text-anchor="middle" class="ks">' + lbl("leak", l) + "</text>" +
      banner("stages", 184)
    );
  }
  if (art === "kd_five") {
    const keys = ["foam", "swell", "high", "anemia", "tired"];
    return wrap(
      '<text x="180" y="22" text-anchor="middle" class="kt">' + lbl("five", l) + "</text>" +
      keys.map((k, i) => card(14 + i * 68, 48, 62, 88, "#fbbf24") + '<text x="' + (45 + i * 68) + '" y="98" text-anchor="middle" class="kt">' + lbl(k, l) + "</text>").join("") +
      banner("five", 184)
    );
  }
  if (art === "kd_foam") {
    return wrap(
      card(16, 20, 158, 140) + '<text x="95" y="46" text-anchor="middle" class="kt">○ ○</text>' +
      '<circle cx="70" cy="78" r="8" fill="none" stroke="#e0f2fe" class="kp"/><circle cx="95" cy="70" r="6" fill="none" stroke="#e0f2fe"/><circle cx="118" cy="84" r="7" fill="none" stroke="#bae6fd"/>' +
      '<text x="95" y="140" text-anchor="middle" class="ks">' + lbl("quick", l) + "</text>" +
      card(186, 20, 158, 140, "#fbbf24") +
      '<circle cx="230" cy="70" r="5" fill="#fde68a" class="kp"/><circle cx="248" cy="62" r="4" fill="#fde68a"/><circle cx="266" cy="74" r="5" fill="#fcd34d"/><circle cx="240" cy="86" r="4" fill="#fde68a"/><circle cx="258" cy="90" r="5" fill="#fbbf24"/>' +
      '<text x="265" y="140" text-anchor="middle" class="ks">' + lbl("stay", l) + "</text>" +
      banner("test", 184)
    );
  }
  if (art === "kd_risk") {
    return wrap(
      card(20, 28, 150, 110, "#fb7185") + '<text x="95" y="78" text-anchor="middle" class="kt">' + lbl("diab", l) + "</text>" +
      card(190, 28, 150, 110, "#f59e0b") + '<text x="265" y="78" text-anchor="middle" class="kt">' + lbl("hbp", l) + "</text>" +
      kidney(180, 150, 0.55, "#155e75") +
      banner("dm", 184)
    );
  }
  if (art === "kd_crystal") {
    return wrap(
      '<text x="180" y="22" text-anchor="middle" class="kt">' + lbl("conc", l) + "</text>" +
      kidney(110, 100, 1.2, "#155e75") +
      '<polygon points="104,92 112,84 120,94 114,104" fill="#fde68a" class="kg"/>' +
      '<polygon points="128,108 136,100 142,112 132,116" fill="#fef3c7" class="kp"/>' +
      card(190, 48, 150, 46, "#fde68a") + '<text x="265" y="76" text-anchor="middle" class="kt">' + lbl("ox", l) + "</text>" +
      card(190, 106, 150, 46) + '<text x="265" y="134" text-anchor="middle" class="kt">' + lbl("ua", l) + "</text>" +
      banner("conc", 184)
    );
  }
  if (art === "kd_ureter") {
    return wrap(
      kidney(78, 70, 1, "#155e75") +
      '<path d="M86 96 C90 130 120 150 168 168" fill="none" stroke="#67e8f9" stroke-width="4" class="kd"/>' +
      '<ellipse cx="176" cy="176" rx="28" ry="16" fill="#0e7490" stroke="#a5f3fc"/>' +
      '<circle cx="118" cy="138" r="6" fill="#fde68a" class="kg"/>' +
      '<text x="250" y="56" text-anchor="middle" class="ks">' + lbl("quiet", l) + "</text>" +
      '<text x="250" y="100" text-anchor="middle" class="kt">' + lbl("stuck", l) + "</text>" +
      banner("er", 188)
    );
  }
  if (art === "kd_treat") {
    return wrap(
      card(16, 16, 328, 42, "#67e8f9") + '<text x="180" y="42" text-anchor="middle" class="kt">' + lbl("small", l) + "</text>" +
      card(16, 68, 328, 42) + '<text x="180" y="94" text-anchor="middle" class="kt">' + lbl("big", l) + "</text>" +
      card(16, 120, 328, 42, "#34d399") + '<text x="180" y="146" text-anchor="middle" class="kt">' + lbl("nocal", l) + "</text>" +
      banner("nocal", 184)
    );
  }
  if (art === "kd_bp") {
    return wrap(
      card(20, 30, 320, 56, "#34d399") + '<text x="180" y="64" text-anchor="middle" class="kt">' + lbl("bp130", l) + "</text>" +
      card(20, 104, 320, 56, "#67e8f9") + '<text x="180" y="138" text-anchor="middle" class="kt">' + lbl("a1c", l) + "</text>" +
      banner("bp130", 184)
    );
  }
  if (art === "kd_nsaid") {
    return wrap(
      card(20, 28, 320, 60, "#fb7185") + '<text x="180" y="64" text-anchor="middle" class="kt">NSAID</text>' +
      '<text x="180" y="112" text-anchor="middle" class="ks">' + lbl("nsaid", l) + "</text>" +
      banner("herb", 184)
    );
  }
  return wrap(
    card(16, 22, 328, 42, "#7dd3fc") + '<text x="180" y="48" text-anchor="middle" class="kt">' + lbl("pale", l) + "</text>" +
    card(16, 76, 328, 42) + '<text x="180" y="102" text-anchor="middle" class="kt">' + lbl("salt", l) + "</text>" +
    card(16, 130, 328, 42, "#34d399") + '<text x="180" y="156" text-anchor="middle" class="kt">' + lbl("follow", l) + "</text>"
  );
}
