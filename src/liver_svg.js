// Fatty liver: 12 animated SVG explainers (amber / bronze / golden-ochre palette).
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const T = {
  factory: { en: "Liver = 24-hour chemical plant & energy warehouse", "zh-TW": "肝臟＝24 小時化工廠＋能量倉庫", id: "Hati = pabrik kimia 24 jam & gudang energi", ja: "肝臓＝24時間の化学工場＋エネルギーの倉庫", fr: "Foie = usine chimique 24 h & entrepôt d'énergie" },
  jobs: { en: "Detox · store energy · make protein & bile", "zh-TW": "解毒・儲存能量・製造蛋白質與膽汁", id: "Detoks · simpan energi · bikin protein & empedu", ja: "解毒・エネルギー貯蔵・たんぱく質と胆汁", fr: "Détox · stocker l'énergie · protéines & bile" },
  silent: { en: "No pain nerves inside: a silent organ", "zh-TW": "內部沒有痛覺神經：沉默的器官", id: "Tanpa saraf nyeri: organ yang diam", ja: "中に痛みの神経なし：静かな臓器", fr: "Pas de nerfs de la douleur : organe silencieux" },
  workers: { en: "GOT & GPT live inside liver cells", "zh-TW": "GOT、GPT 本來住在肝細胞裡", id: "GOT & GPT tinggal di dalam sel hati", ja: "GOTとGPTは肝細胞の中にいる", fr: "GOT & GPT vivent dans les cellules du foie" },
  leak: { en: "Above about 40 U/L: cells leak enzymes", "zh-TW": "超過約 40 U/L：肝細胞漏出酵素", id: "Di atas sekitar 40 U/L: enzim bocor", ja: "約40 U/L超：酵素が漏れ出す", fr: "Au-dessus d'environ 40 U/L : fuite d'enzymes" },
  gpt: { en: "GPT: more liver-specific", "zh-TW": "GPT：更專一代表肝臟", id: "GPT: lebih khusus hati", ja: "GPT：肝臓をより表す", fr: "GPT : plus spécifique du foie" },
  got: { en: "GOT: also muscle & heart", "zh-TW": "GOT：肌肉、心臟也有", id: "GOT: juga otot & jantung", ja: "GOT：筋肉・心臓にもある", fr: "GOT : aussi muscle & cœur" },
  ggt: { en: "γ-GT: alcohol · fatty liver · bile ducts", "zh-TW": "γ-GT：喝酒・脂肪肝・膽道", id: "γ-GT: alkohol · perlemakan hati · empedu", ja: "γ-GT：お酒・脂肪肝・胆管", fr: "γ-GT : alcool · stéatose · voies biliaires" },
  bili: { en: "High bilirubin: jaundice", "zh-TW": "膽紅素高：黃疸", id: "Bilirubin tinggi: penyakit kuning", ja: "ビリルビン高値：黄疸", fr: "Bilirubine élevée : jaunisse" },
  normal: { en: "Normal GOT/GPT ≠ no fatty liver", "zh-TW": "GOT／GPT 正常 ≠ 沒有脂肪肝", id: "GOT/GPT normal ≠ bebas perlemakan hati", ja: "GOT/GPT正常 ≠ 脂肪肝なし", fr: "GOT/GPT normaux ≠ pas de stéatose" },
  sugar: { en: "Sugary drinks · fructose · white rice · snacks", "zh-TW": "含糖飲料・果糖・白飯・宵夜", id: "Minuman manis · fruktosa · nasi putih · camilan", ja: "甘い飲み物・果糖・白いごはん・夜食", fr: "Boissons sucrées · fructose · riz blanc" },
  oil: { en: "Extra sugar → fat droplets in the liver", "zh-TW": "多餘糖分 → 肝臟裡的油滴", id: "Kelebihan gula → tetesan lemak di hati", ja: "余った糖 → 肝臓の脂肪のしずく", fr: "Sucre en trop → gouttes de graisse" },
  thin: { en: "Even slim people can get it", "zh-TW": "瘦子也可能有脂肪肝", id: "Orang kurus juga bisa kena", ja: "やせた人でもなることがある", fr: "Même une personne mince peut en avoir" },
  mild: { en: "Mild: thin mist", "zh-TW": "輕度：像薄霧", id: "Ringan: kabut tipis", ja: "軽度：薄い霧", fr: "Légère : brume fine" },
  mod: { en: "Moderate: brighter, deeper part darker", "zh-TW": "中度：變亮、後方微暗", id: "Sedang: lebih terang, dalam agak gelap", ja: "中等度：明るい、奥が少し暗い", fr: "Modérée : plus claire, fond plus sombre" },
  sev: { en: "Severe: deep part hard to see", "zh-TW": "重度：深處看不清", id: "Berat: bagian dalam susah dilihat", ja: "重度：奥が見えにくい", fr: "Sévère : fond difficile à voir" },
  hep: { en: "Check hepatitis B & C", "zh-TW": "確認 B、C 型肝炎", id: "Cek hepatitis B & C", ja: "B型・C型肝炎を確認", fr: "Vérifier hépatites B & C" },
  cure: { en: "Hepatitis C cure rate > 95%", "zh-TW": "C 肝治癒率超過 95%", id: "Kesembuhan hepatitis C > 95%", ja: "C型肝炎の治癒率 95%以上", fr: "Guérison de l'hépatite C > 95 %" },
  simple: { en: "Simple fatty liver: reversible", "zh-TW": "單純脂肪肝：可逆轉", id: "Perlemakan biasa: bisa pulih", ja: "単純な脂肪肝：元に戻せる", fr: "Stéatose simple : réversible" },
  mash: { en: "Inflamed (MASH): scars can start", "zh-TW": "脂肪性肝炎：開始留疤", id: "Meradang (MASH): mulai ada bekas luka", ja: "炎症あり（MASH）：傷あとが始まる", fr: "Inflammée (MASH) : cicatrices possibles" },
  fibro: { en: "Fibrosis: hard scar tissue", "zh-TW": "纖維化：硬的疤痕組織", id: "Fibrosis: jaringan parut keras", ja: "線維化：硬い傷あと", fr: "Fibrose : tissu cicatriciel dur" },
  cirrh: { en: "Cirrhosis: hard & uneven", "zh-TW": "肝硬化：變硬變皺", id: "Sirosis: keras & nggak rata", ja: "肝硬変：硬くでこぼこ", fr: "Cirrhose : dur & irrégulier" },
  cancer: { en: "Higher liver cancer risk", "zh-TW": "肝癌風險提高", id: "Risiko kanker hati naik", ja: "肝臓がんの危険が高まる", fr: "Risque de cancer du foie plus élevé" },
  fib4: { en: "FIB-4: age + enzymes + platelets", "zh-TW": "FIB-4：年齡＋肝指數＋血小板", id: "FIB-4: usia + enzim + trombosit", ja: "FIB-4：年齢＋数値＋血小板", fr: "FIB-4 : âge + enzymes + plaquettes" },
  scan: { en: "Painless liver stiffness scan", "zh-TW": "無痛肝纖維化掃描", id: "Scan kekakuan hati tanpa sakit", ja: "痛くない肝臓の硬さ検査", fr: "Examen de dureté sans douleur" },
  early: { en: "Early finding: still time to act", "zh-TW": "早期發現：還來得及", id: "Ketemu awal: masih ada waktu", ja: "早く見つければ間に合う", fr: "Détection précoce : encore temps d'agir" },
  w5: { en: "−5% weight: liver fat clearly down", "zh-TW": "減重 5%：肝臟脂肪明顯減少", id: "−5% berat: lemak hati jelas turun", ja: "体重−5%：肝臓の脂肪がはっきり減る", fr: "−5 % de poids : graisse du foie en baisse" },
  w10: { en: "−7–10%: inflammation & early fibrosis improve", "zh-TW": "減重 7–10%：發炎與早期纖維化改善", id: "−7–10%: radang & fibrosis awal membaik", ja: "−7〜10%：炎症と早期の線維化が改善", fr: "−7–10 % : inflammation & fibrose précoce" },
  pace: { en: "Gentle pace: 0.5–1 kg a week", "zh-TW": "溫和速度：每週 0.5–1 公斤", id: "Pelan: 0,5–1 kg seminggu", ja: "ゆるやかに：週0.5〜1kg", fr: "Rythme doux : 0,5–1 kg par semaine" },
  drinks: { en: "Less bubble tea, juice, alcohol", "zh-TW": "少手搖飲、果汁、酒精", id: "Kurangi minuman manis, jus, alkohol", ja: "甘い飲み物・ジュース・お酒を減らす", fr: "Moins de boissons sucrées, jus, alcool" },
  plate: { en: "Veggies & protein first · brown rice", "zh-TW": "先吃蔬菜和蛋白質・換糙米", id: "Sayur & protein dulu · beras merah", ja: "野菜とたんぱく質を先に・玄米", fr: "Légumes & protéines d'abord · riz complet" },
  move: { en: "150 min/week + strength training", "zh-TW": "每週 150 分鐘＋肌力訓練", id: "150 menit/minggu + latihan kekuatan", ja: "週150分＋筋力トレーニング", fr: "150 min/semaine + renforcement" },
  herbs: { en: "Skip unknown liver herbs", "zh-TW": "不亂吃來路不明保肝草藥", id: "Jangan asal minum herbal hati", ja: "わからない肝臓の草は飲まない", fr: "Éviter les plantes inconnues" },
  follow: { en: "Blood test + ultrasound every 6–12 months", "zh-TW": "每 6–12 個月抽血＋超音波", id: "Tes darah + USG tiap 6–12 bulan", ja: "6〜12か月ごとに血液検査＋超音波", fr: "Prise de sang + échographie tous les 6–12 mois" },
};
const lbl = (k, l) => esc(T[k]?.[l] ?? T[k]?.en ?? k);

function liverShape(x, y, s, fill) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path d="M-46,-8 C-40,-28 10,-34 40,-22 C54,-16 50,6 34,16 C10,30 -30,26 -44,10 C-50,2 -50,-2 -46,-8 Z" fill="' + fill + '" stroke="#fde68a" stroke-width="1.4"/></g>';
}
function drops(list) {
  return list.map(([x, y, r]) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbbf24" opacity="0.85" class="lp"/>').join("");
}

export function liverSvg(art, l = "en") {
  const wrap = (inner) =>
    '<svg viewBox="0 0 360 220" width="100%" height="100%" role="img" xmlns="http://www.w3.org/2000/svg"><defs>' +
    '<linearGradient id="lvBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3b2508"/><stop offset="100%" stop-color="#160d03"/></linearGradient>' +
    '<style>.lt{font:600 10.5px system-ui,-apple-system,sans-serif;fill:#fffbeb}.ls{font:500 9px system-ui,-apple-system,sans-serif;fill:#fde68a}.lp{animation:lvp 2s ease-in-out infinite}@keyframes lvp{0%,100%{opacity:.5}50%{opacity:1}}.ld{stroke-dasharray:6 6;animation:lvd 1.6s linear infinite}@keyframes lvd{to{stroke-dashoffset:-24}}.lg{animation:lvg 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes lvg{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}</style>' +
    '<rect width="360" height="220" rx="12" fill="url(#lvBg)"/></defs>' + inner + "</svg>";
  const banner = (k, y) => '<rect x="16" y="' + y + '" width="328" height="26" rx="8" fill="#451a03" stroke="#f59e0b"/><text x="180" y="' + (y + 17) + '" text-anchor="middle" class="lt">' + lbl(k, l) + "</text>";
  const card = (x, y, w, h, stroke) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="#451a03" stroke="' + (stroke || "#f59e0b") + '"/>';

  if (art === "lv_factory") {
    return wrap(
      '<text x="180" y="22" text-anchor="middle" class="lt">' + lbl("factory", l) + "</text>" +
      liverShape(180, 100, 1.7, "#b45309") +
      '<g class="lp"><rect x="150" y="86" width="10" height="18" fill="#fde68a"/><rect x="170" y="78" width="10" height="26" fill="#fde68a"/><rect x="190" y="90" width="10" height="14" fill="#fde68a"/></g>' +
      '<text x="180" y="160" text-anchor="middle" class="ls">' + lbl("jobs", l) + "</text>" +
      banner("silent", 184)
    );
  }
  if (art === "lv_gotgpt") {
    return wrap(
      liverShape(100, 96, 1.5, "#b45309") +
      '<g class="lp"><circle cx="84" cy="90" r="5" fill="#fef3c7"/><circle cx="104" cy="100" r="5" fill="#fef3c7"/><circle cx="118" cy="86" r="5" fill="#fef3c7"/></g>' +
      '<path d="M160,96 H210 M204,90 L212,96 L204,102" stroke="#fde68a" stroke-width="2" fill="none" class="ld"/>' +
      card(222, 56, 116, 80) +
      '<text x="280" y="86" text-anchor="middle" class="bt lt" font-size="16">GOT · GPT</text>' +
      '<text x="280" y="112" text-anchor="middle" class="lt" fill="#fca5a5">&gt; 40 U/L</text>' +
      '<text x="180" y="156" text-anchor="middle" class="ls">' + lbl("leak", l) + "</text>" +
      '<text x="100" y="196" text-anchor="middle" class="ls">' + lbl("gpt", l) + "</text>" +
      '<text x="262" y="196" text-anchor="middle" class="ls">' + lbl("got", l) + "</text>" +
      '<text x="180" y="140" text-anchor="middle" class="ls" opacity="0">' + lbl("workers", l) + "</text>"
    );
  }
  if (art === "lv_ggt") {
    return wrap(
      card(18, 24, 156, 64) + '<text x="96" y="60" text-anchor="middle" class="ls">' + lbl("ggt", l) + "</text>" +
      card(186, 24, 156, 64) + '<text x="264" y="60" text-anchor="middle" class="ls">' + lbl("bili", l) + "</text>" +
      card(18, 102, 150, 70, "#34d399") + '<text x="93" y="132" text-anchor="middle" class="lt">GOT / GPT</text><text x="93" y="154" text-anchor="middle" class="ls">✔ normal</text>' +
      '<text x="180" y="142" text-anchor="middle" font-size="18" fill="#fde68a">≠</text>' +
      liverShape(262, 136, 1.1, "#d97706") + drops([[250, 132, 4], [266, 140, 5], [278, 128, 3]]) +
      banner("normal", 184)
    );
  }
  if (art === "lv_sugar") {
    return wrap(
      '<text x="180" y="22" text-anchor="middle" class="lt">' + lbl("sugar", l) + "</text>" +
      '<text x="60" y="80" text-anchor="middle" font-size="30">🧋</text>' +
      '<text x="60" y="130" text-anchor="middle" font-size="30">🍚</text>' +
      '<path d="M100,100 H160 M154,94 L162,100 L154,106" stroke="#fde68a" stroke-width="2" fill="none" class="ld"/>' +
      liverShape(240, 104, 1.6, "#b45309") +
      drops([[214, 98, 6], [236, 110, 7], [258, 96, 5], [246, 90, 4], [226, 112, 4]]) +
      '<text x="240" y="166" text-anchor="middle" class="ls">' + lbl("oil", l) + "</text>" +
      banner("thin", 186)
    );
  }
  if (art === "lv_grades") {
    const cols = [["mild", "#fcd9a0", 0.25], ["mod", "#fde68a", 0.55], ["sev", "#fffbeb", 0.9]];
    return wrap(
      cols.map(([k, c, o], i) => {
        const x = 64 + i * 116;
        return '<rect x="' + (x - 52) + '" y="24" width="104" height="120" rx="10" fill="#1c1917" stroke="#f59e0b"/>' +
          liverShape(x, 84, 0.95, c) +
          '<rect x="' + (x - 44) + '" y="104" width="88" height="' + (i === 2 ? 32 : 16) + '" fill="#0c0a09" opacity="' + (i === 0 ? 0.15 : i === 1 ? 0.45 : 0.8) + '"/>' +
          '<text x="' + x + '" y="166" text-anchor="middle" class="ls">' + lbl(k, l) + "</text>";
      }).join("") +
      banner("thin", 186)
    );
  }
  if (art === "lv_hepb") {
    return wrap(
      '<circle cx="110" cy="96" r="46" fill="#451a03" stroke="#f59e0b" stroke-width="2" class="lg"/>' +
      '<text x="110" y="106" text-anchor="middle" font-size="30" fill="#fde68a">B</text>' +
      '<circle cx="250" cy="96" r="46" fill="#451a03" stroke="#fbbf24" stroke-width="2" class="lg"/>' +
      '<text x="250" y="106" text-anchor="middle" font-size="30" fill="#fde68a">C</text>' +
      '<text x="180" y="166" text-anchor="middle" class="lt">' + lbl("hep", l) + "</text>" +
      banner("cure", 186)
    );
  }
  if (art === "lv_mash") {
    return wrap(
      card(20, 30, 150, 150, "#34d399") +
      liverShape(95, 92, 1.2, "#d97706") + drops([[84, 88, 4], [104, 96, 5]]) +
      '<text x="95" y="156" text-anchor="middle" class="ls">' + lbl("simple", l) + "</text>" +
      '<path d="M176,104 H186" stroke="#fde68a" stroke-width="2"/>' +
      card(190, 30, 150, 150, "#f97316") +
      liverShape(265, 92, 1.2, "#c2410c") +
      '<text x="265" y="70" text-anchor="middle" font-size="20" class="lp">🔥</text>' +
      '<text x="265" y="156" text-anchor="middle" class="ls">' + lbl("mash", l) + "</text>"
    );
  }
  if (art === "lv_fibrosis") {
    const stages = [["simple", "#d97706"], ["fibro", "#b45309"], ["cirrh", "#92400e"]];
    return wrap(
      stages.map(([k, c], i) => {
        const x = 64 + i * 116;
        const rough = i === 2 ? ' stroke-dasharray="3 2"' : "";
        return '<g' + rough + ">" + liverShape(x, 84, 0.95, c) + "</g>" +
          (i > 0 ? '<path d="M' + (x - 24) + ',84 L' + (x - 6) + ',76 L' + (x + 10) + ',88 L' + (x + 26) + ',78" stroke="#fef3c7" stroke-width="' + (i + 1) + '" fill="none" opacity="0.8"/>' : "") +
          '<text x="' + x + '" y="140" text-anchor="middle" class="ls">' + lbl(k, l) + "</text>" +
          (i < 2 ? '<path d="M' + (x + 44) + ',84 H' + (x + 66) + '" stroke="#fde68a" stroke-width="2" class="ld"/>' : "");
      }).join("") +
      banner("cancer", 184)
    );
  }
  if (art === "lv_fib4") {
    return wrap(
      card(18, 30, 156, 130) +
      '<text x="96" y="80" text-anchor="middle" class="lt" font-size="18">FIB-4</text>' +
      '<text x="96" y="112" text-anchor="middle" class="ls">' + lbl("fib4", l) + "</text>" +
      card(186, 30, 156, 130) +
      liverShape(264, 78, 0.9, "#b45309") +
      '<path d="M226,112 Q264,128 302,112" stroke="#67e8f9" stroke-width="2" fill="none" class="lp"/>' +
      '<text x="264" y="146" text-anchor="middle" class="ls">' + lbl("scan", l) + "</text>" +
      banner("early", 184)
    );
  }
  if (art === "lv_weight") {
    return wrap(
      card(18, 26, 324, 46, "#34d399") + '<text x="180" y="54" text-anchor="middle" class="lt">' + lbl("w5", l) + "</text>" +
      card(18, 82, 324, 46, "#2dd4bf") + '<text x="180" y="110" text-anchor="middle" class="lt">' + lbl("w10", l) + "</text>" +
      liverShape(180, 158, 0.8, "#b45309") +
      banner("pace", 186)
    );
  }
  if (art === "lv_food") {
    return wrap(
      '<text x="80" y="90" text-anchor="middle" font-size="34">🧋</text>' +
      '<text x="140" y="90" text-anchor="middle" font-size="34">🍷</text>' +
      '<path d="M56,60 L164,116 M164,60 L56,116" stroke="#f87171" stroke-width="3" opacity="0.8"/>' +
      '<text x="110" y="160" text-anchor="middle" class="ls">' + lbl("drinks", l) + "</text>" +
      '<text x="230" y="90" text-anchor="middle" font-size="30">🥬</text>' +
      '<text x="280" y="90" text-anchor="middle" font-size="30">🍠</text>' +
      '<text x="256" y="160" text-anchor="middle" class="ls">' + lbl("plate", l) + "</text>"
    );
  }
  if (art === "lv_follow") {
    const cols = [["🚶", "move"], ["🌿", "herbs"], ["📋", "follow"]];
    return wrap(
      cols.map(([ic, k], i) => {
        const x = 64 + i * 116;
        return '<rect x="' + (x - 52) + '" y="28" width="104" height="164" rx="12" fill="#451a03" stroke="#f59e0b"/>' +
          '<text x="' + x + '" y="96" text-anchor="middle" font-size="32" class="' + (i === 0 ? "lp" : "") + '">' + ic + "</text>" +
          '<text x="' + x + '" y="146" text-anchor="middle" class="ls">' + lbl(k, l) + "</text>";
      }).join("")
    );
  }
  return wrap("");
}
