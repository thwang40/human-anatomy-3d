// Thyroid: 12 animated SVG explainers (orchid-violet / lavender-magenta palette).
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const T = {
  butterfly: { en: "Thyroid: a small butterfly, the body's gas pedal", "zh-TW": "甲狀腺：小蝴蝶，身體的油門", id: "Tiroid: kupu-kupu kecil, pedal gas badan", ja: "甲状腺：小さな蝶、体のアクセル", fr: "Thyroïde : petit papillon, pédale du corps" },
  where: { en: "Below the Adam's apple, beside the windpipe", "zh-TW": "喉結下方、氣管兩側", id: "Di bawah jakun, di sisi batang tenggorokan", ja: "のどぼとけの下、気管の両側", fr: "Sous la pomme d'Adam, près de la trachée" },
  jobs: { en: "Metabolism · heartbeat · temperature · energy", "zh-TW": "新陳代謝・心跳・體溫・精神", id: "Metabolisme · detak jantung · suhu · semangat", ja: "代謝・心拍・体温・元気", fr: "Métabolisme · cœur · température · énergie" },
  seesaw: { en: "TSH and Free T4 move like a seesaw", "zh-TW": "TSH 與 Free T4 像蹺蹺板", id: "TSH dan Free T4 kayak jungkat-jungkit", ja: "TSH と Free T4 はシーソー", fr: "TSH et T4 libre comme une balançoire" },
  highH: { en: "Hormone high → TSH low", "zh-TW": "荷爾蒙太多 → TSH 降低", id: "Hormon tinggi → TSH rendah", ja: "ホルモン多い → TSH 低い", fr: "Hormone haute → TSH basse" },
  lowH: { en: "Hormone low → TSH high", "zh-TW": "荷爾蒙太少 → TSH 升高", id: "Hormon kurang → TSH tinggi", ja: "ホルモン少ない → TSH 高い", fr: "Hormone basse → TSH haute" },
  sub: { en: "Subclinical: TSH off, Free T4 still normal", "zh-TW": "亞臨床：TSH 已偏，Free T4 仍正常", id: "Subklinis: TSH berubah, Free T4 masih normal", ja: "潜在性：TSH は変化、Free T4 は正常", fr: "Infraclinique : TSH changée, T4 libre normale" },
  two: { en: "Blood test = function · ultrasound = shape", "zh-TW": "抽血看功能・超音波看長相", id: "Tes darah = fungsi · USG = bentuk", ja: "血液は働き・超音波は形", fr: "Sang = fonction · échographie = forme" },
  hyper: { en: "Hyper: gas pedal too hard", "zh-TW": "甲亢：油門踩太重", id: "Hipertiroid: pedal terlalu dalam", ja: "働きすぎ：アクセル踏みすぎ", fr: "Hyper : accélérateur trop fort" },
  hypo: { en: "Hypo: gas pedal not enough", "zh-TW": "甲減：油門踩不夠", id: "Hipotiroid: pedal kurang", ja: "不足：アクセル足りない", fr: "Hypo : accélérateur pas assez" },
  graves: { en: "Most common: Graves' disease", "zh-TW": "最常見：葛瑞夫茲氏病", id: "Paling sering: penyakit Graves", ja: "多い原因：バセドウ病", fr: "Plus fréquent : maladie de Basedow" },
  hashi: { en: "Most common: Hashimoto's", "zh-TW": "最常見：橋本氏甲狀腺炎", id: "Paling sering: Hashimoto", ja: "多い原因：橋本病", fr: "Plus fréquent : Hashimoto" },
  hyperLabs: { en: "TSH ↓   Free T4 ↑", "zh-TW": "TSH ↓　Free T4 ↑", id: "TSH ↓   Free T4 ↑", ja: "TSH ↓   Free T4 ↑", fr: "TSH ↓   T4 libre ↑" },
  hypoLabs: { en: "TSH ↑   Free T4 ↓", "zh-TW": "TSH ↑　Free T4 ↓", id: "TSH ↑   Free T4 ↓", ja: "TSH ↑   Free T4 ↓", fr: "TSH ↑   T4 libre ↓" },
  iodine: { en: "Flare: less kelp, seaweed, strong tea, coffee", "zh-TW": "發作期：少吃海帶紫菜，少喝濃茶咖啡", id: "Kambuh: kurangi rumput laut, teh, kopi", ja: "強いとき：昆布・海苔・濃い茶・コーヒーを控える", fr: "Poussée : moins d'algues, de thé fort, de café" },
  empty: { en: "Hypo pill: empty stomach, away from coffee", "zh-TW": "甲減藥：空腹吃，和咖啡鈣鐵錯開", id: "Obat hipotiroid: perut kosong, jauh dari kopi", ja: "不足の薬：空腹で、コーヒーと時間をあける", fr: "Comprimé hypo : à jeun, loin du café" },
  common: { en: "Nodules in about 30–50% of adults", "zh-TW": "成年人約 3 到 5 成有結節", id: "Nodul pada sekitar 30–50% orang dewasa", ja: "大人の約30〜50%に結節", fr: "Nodules chez environ 30–50 % des adultes" },
  benign: { en: "90–95% are benign", "zh-TW": "90–95% 是良性", id: "90–95% jinak", ja: "90〜95%は良性", fr: "90–95 % sont bénins" },
  quiet: { en: "Quiet nodule: smooth edges", "zh-TW": "乖結節：邊界平滑", id: "Nodul tenang: tepi halus", ja: "おとなしい結節：ふちが滑らか", fr: "Nodule tranquille : bords lisses" },
  watch: { en: "Closer look: irregular edges or tiny calcium", "zh-TW": "要小心：邊界不規則或微鈣化", id: "Perlu dicek: tepi nggak rata atau titik kapur", ja: "注意：ふちが不規則、小さな石灰化", fr: "À surveiller : bords irréguliers ou calcium" },
  tirads: { en: "TI-RADS decides follow-up or further check", "zh-TW": "TI-RADS 決定追蹤或進一步檢查", id: "TI-RADS tentukan kontrol atau cek lanjutan", ja: "TI-RADSで経過観察か追加検査か決める", fr: "TI-RADS décide suivi ou examen de plus" },
  fna: { en: "FNA: a needle thinner than a blood draw", "zh-TW": "FNA：比抽血更細的針", id: "FNA: jarum lebih tipis dari ambil darah", ja: "FNA：採血より細い針", fr: "FNA : aiguille plus fine qu'une prise de sang" },
  mins: { en: "A few minutes · almost painless", "zh-TW": "幾分鐘完成・幾乎不痛", id: "Beberapa menit · hampir nggak sakit", ja: "数分・ほとんど痛くない", fr: "Quelques minutes · presque indolore" },
  hyperRx: { en: "Hyper: tablets for 1–2 years, sometimes iodine or surgery", "zh-TW": "甲亢：藥物 1–2 年，必要時放射碘或手術", id: "Hipertiroid: obat 1–2 tahun, kadang yodium atau operasi", ja: "働きすぎ：薬を1〜2年、必要ならヨウ素か手術", fr: "Hyper : comprimés 1–2 ans, parfois iode ou chirurgie" },
  hypoRx: { en: "Hypo: one morning pill on an empty stomach", "zh-TW": "甲減：每天早上空腹一顆", id: "Hipotiroid: satu pil pagi saat perut kosong", ja: "不足：毎朝空腹で薬を一つ", fr: "Hypo : un comprimé le matin à jeun" },
  us612: { en: "Benign nodule: ultrasound every 6–12 months", "zh-TW": "良性結節：每 6–12 個月超音波", id: "Nodul jinak: USG tiap 6–12 bulan", ja: "良性の結節：6〜12か月ごとに超音波", fr: "Nodule bénin : échographie tous les 6–12 mois" },
  sooner: { en: "Fast hard lump · hoarseness > 2 weeks · pressure", "zh-TW": "快速變大硬塊・沙啞超過兩週・壓迫感", id: "Benjolan keras cepat besar · serak > 2 minggu · tertekan", ja: "急に大きくなる硬いしこり・2週間以上のかすれ・圧迫感", fr: "Masse dure rapide · voix rauque > 2 semaines · pression" },
  pap: { en: "Papillary cancer: slow, often very treatable", "zh-TW": "乳突癌：進展慢，治療成熟", id: "Kanker papiler: pelan, pengobatan mapan", ja: "乳頭がん：ゆっくり、治療は確立", fr: "Cancer papillaire : lent, bien traitable" },
  rxPlan: { en: "Steady treatment, then regular blood checks", "zh-TW": "穩定治療，再定期抽血追蹤", id: "Obat rutin, lalu cek darah berkala", ja: "治療を続けて、定期的に血液検査", fr: "Traitement régulier, puis bilans sanguins" },
  watchSigns: { en: "See the doctor sooner if warning signs appear", "zh-TW": "出現警訊就提早回診", id: "Lebih cepat ke dokter kalau ada tanda bahaya", ja: "注意サインがあれば早めに受診", fr: "Consulter plus tôt si un signe d'alerte apparaît" },
  surv: { en: "10-year survival above 95%", "zh-TW": "十年存活率 95% 以上", id: "Bertahan hidup 10 tahun di atas 95%", ja: "10年生存率 95%以上", fr: "Survie à 10 ans au-dessus de 95 %" },
};

const lbl = (k, l) => esc(T[k]?.[l] ?? T[k]?.en ?? k);

function butterfly(x, y, s, fill) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')">' +
    '<path d="M-2,-2 C-10,-34 -48,-40 -54,-16 C-58,-2 -40,2 -22,0 C-40,8 -52,28 -36,36 C-22,42 -8,22 -2,6 Z" fill="' + fill + '" stroke="#f5d0fe" stroke-width="1.4"/>' +
    '<path d="M2,-2 C10,-34 48,-40 54,-16 C58,-2 40,2 22,0 C40,8 52,28 36,36 C22,42 8,22 2,6 Z" fill="' + fill + '" stroke="#f5d0fe" stroke-width="1.4"/>' +
    '<ellipse cx="0" cy="2" rx="5" ry="16" fill="#a21caf" opacity="0.85"/></g>';
}

export function thyroidSvg(art, l = "en") {
  const wrap = (inner) =>
    '<svg viewBox="0 0 360 220" width="100%" height="100%" role="img" xmlns="http://www.w3.org/2000/svg"><defs>' +
    '<linearGradient id="thBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3b0764"/><stop offset="100%" stop-color="#1a0528"/></linearGradient>' +
    '<style>.tt{font:600 10.5px system-ui,-apple-system,sans-serif;fill:#fdf4ff}.ts{font:500 9px system-ui,-apple-system,sans-serif;fill:#f5d0fe}.tp{animation:thp 2s ease-in-out infinite}@keyframes thp{0%,100%{opacity:.45}50%{opacity:1}}.td{stroke-dasharray:6 6;animation:thd 1.6s linear infinite}@keyframes thd{to{stroke-dashoffset:-24}}.tg{animation:thg 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes thg{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}</style>' +
    '<rect width="360" height="220" rx="12" fill="url(#thBg)"/></defs>' + inner + "</svg>";
  const banner = (k, y) => '<rect x="16" y="' + y + '" width="328" height="26" rx="8" fill="#4a044e" stroke="#e879f9"/><text x="180" y="' + (y + 17) + '" text-anchor="middle" class="tt">' + lbl(k, l) + "</text>";
  const card = (x, y, w, h, stroke) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="#4a044e" stroke="' + (stroke || "#e879f9") + '"/>';

  if (art === "th_butterfly") {
    return wrap(
      '<text x="180" y="22" text-anchor="middle" class="tt">' + lbl("butterfly", l) + "</text>" +
      '<rect x="168" y="48" width="24" height="100" rx="10" fill="#6b21a8" opacity="0.55"/>' +
      butterfly(180, 100, 1.15, "#c026d3") +
      '<circle cx="150" cy="92" r="4" fill="#f0abfc" class="tp"/><circle cx="210" cy="108" r="4" fill="#f5d0fe" class="tp"/>' +
      '<text x="180" y="168" text-anchor="middle" class="ts">' + lbl("where", l) + "</text>" +
      banner("jobs", 184)
    );
  }
  if (art === "th_seesaw") {
    return wrap(
      '<text x="180" y="22" text-anchor="middle" class="tt">' + lbl("seesaw", l) + "</text>" +
      '<line x1="70" y1="118" x2="290" y2="78" stroke="#f0abfc" stroke-width="4"/>' +
      '<polygon points="180,128 160,158 200,158" fill="#a21caf"/>' +
      card(28, 48, 110, 42) + '<text x="83" y="74" text-anchor="middle" class="tt">TSH</text>' +
      card(222, 96, 110, 42, "#f0abfc") + '<text x="277" y="122" text-anchor="middle" class="tt">Free T4</text>' +
      '<text x="180" y="178" text-anchor="middle" class="ts">' + lbl("highH", l) + "　" + lbl("lowH", l) + "</text>"
    );
  }
  if (art === "th_subclinical") {
    return wrap(
      card(18, 24, 324, 58, "#f0abfc") + '<text x="180" y="58" text-anchor="middle" class="tt">' + lbl("sub", l) + "</text>" +
      card(18, 98, 150, 62, "#67e8f9") + '<text x="93" y="134" text-anchor="middle" class="tt">TSH</text>' +
      card(192, 98, 150, 62, "#86efac") + '<text x="267" y="134" text-anchor="middle" class="tt">Free T4 ✓</text>' +
      banner("two", 184)
    );
  }
  if (art === "th_hyper") {
    return wrap(
      '<text x="180" y="24" text-anchor="middle" class="tt">' + lbl("hyper", l) + "</text>" +
      butterfly(180, 96, 1.2, "#e11d48") +
      '<circle cx="180" cy="96" r="58" fill="none" stroke="#fb7185" stroke-width="2" class="tg"/>' +
      '<text x="180" y="160" text-anchor="middle" class="ts">' + lbl("graves", l) + "</text>" +
      banner("hyperLabs", 184)
    );
  }
  if (art === "th_hypo") {
    return wrap(
      '<text x="180" y="24" text-anchor="middle" class="tt">' + lbl("hypo", l) + "</text>" +
      butterfly(180, 96, 1.2, "#2563eb") +
      '<circle cx="180" cy="96" r="52" fill="none" stroke="#93c5fd" stroke-width="2" class="tp"/>' +
      '<text x="180" y="160" text-anchor="middle" class="ts">' + lbl("hashi", l) + "</text>" +
      banner("hypoLabs", 184)
    );
  }
  if (art === "th_compare") {
    return wrap(
      card(16, 16, 158, 100, "#fb7185") + '<text x="95" y="42" text-anchor="middle" class="tt">' + lbl("hyper", l) + "</text>" +
      '<text x="95" y="72" text-anchor="middle" class="ts">' + lbl("hyperLabs", l) + "</text>" +
      '<text x="95" y="96" text-anchor="middle" class="ts">' + lbl("graves", l) + "</text>" +
      card(186, 16, 158, 100, "#93c5fd") + '<text x="265" y="42" text-anchor="middle" class="tt">' + lbl("hypo", l) + "</text>" +
      '<text x="265" y="72" text-anchor="middle" class="ts">' + lbl("hypoLabs", l) + "</text>" +
      '<text x="265" y="96" text-anchor="middle" class="ts">' + lbl("hashi", l) + "</text>" +
      '<text x="180" y="142" text-anchor="middle" class="ts">' + lbl("iodine", l) + "</text>" +
      banner("rxPlan", 184)
    );
  }
  if (art === "th_common") {
    return wrap(
      '<text x="180" y="24" text-anchor="middle" class="tt">' + lbl("common", l) + "</text>" +
      butterfly(180, 100, 1.25, "#c026d3") +
      '<circle cx="158" cy="104" r="7" fill="#fde68a" class="tg"/>' +
      '<text x="180" y="164" text-anchor="middle" class="ts">' + lbl("benign", l) + "</text>" +
      banner("benign", 184)
    );
  }
  if (art === "th_tirads") {
    return wrap(
      card(16, 22, 158, 130, "#86efac") + '<circle cx="95" cy="78" r="28" fill="#bbf7d0" stroke="#ecfdf5"/>' +
      '<text x="95" y="132" text-anchor="middle" class="ts">' + lbl("quiet", l) + "</text>" +
      card(186, 22, 158, 130, "#fbbf24") + '<path d="M250,52 C278,48 292,78 270,100 C248,118 222,96 232,70 C236,58 242,54 250,52 Z" fill="#fde68a" stroke="#fff7ed"/>' +
      '<circle cx="256" cy="78" r="2.2" fill="#fff"/><circle cx="264" cy="86" r="2" fill="#fff"/>' +
      '<text x="265" y="132" text-anchor="middle" class="ts">' + lbl("watch", l) + "</text>" +
      banner("tirads", 184)
    );
  }
  if (art === "th_fna") {
    return wrap(
      butterfly(130, 108, 1.15, "#c026d3") +
      '<circle cx="112" cy="112" r="7" fill="#fde68a"/>' +
      '<line x1="250" y1="48" x2="124" y2="108" stroke="#f5d0fe" stroke-width="2" class="td"/>' +
      '<text x="250" y="150" text-anchor="middle" class="ts">' + lbl("mins", l) + "</text>" +
      banner("fna", 184)
    );
  }
  if (art === "th_treat") {
    return wrap(
      card(16, 28, 328, 58, "#fb7185") + '<text x="180" y="62" text-anchor="middle" class="tt">' + lbl("hyperRx", l) + "</text>" +
      card(16, 104, 328, 58, "#93c5fd") + '<text x="180" y="138" text-anchor="middle" class="tt">' + lbl("hypoRx", l) + "</text>" +
      banner("rxPlan", 184)
    );
  }
  if (art === "th_follow") {
    return wrap(
      card(16, 28, 328, 58, "#86efac") + '<text x="180" y="62" text-anchor="middle" class="tt">' + lbl("us612", l) + "</text>" +
      card(16, 104, 328, 58, "#fbbf24") + '<text x="180" y="138" text-anchor="middle" class="tt">' + lbl("sooner", l) + "</text>" +
      banner("watchSigns", 184)
    );
  }
  return wrap(
    butterfly(180, 78, 1.05, "#a855f7") +
    '<text x="180" y="140" text-anchor="middle" class="tt">' + lbl("pap", l) + "</text>" +
    banner("surv", 184)
  );
}
