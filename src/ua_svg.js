// Uric Acid & Gout: 12 animated SVG explainers (violet-indigo crystal palette).
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const T = {
  cells: { en: "Old cells break down", "zh-TW": "老細胞分解", id: "Sel lama pecah", ja: "古い細胞がこわれる", fr: "Vieilles cellules dégradées" },
  purine: { en: "Purine scraps", "zh-TW": "普林碎片", id: "Sisa purin", ja: "プリン体", fr: "Résidus de purines" },
  bodyP: { en: "Own body 70–80%", "zh-TW": "身體自己 7–8 成", id: "Dari badan 70–80%", ja: "体から 7〜8割", fr: "Corps 70–80 %" },
  foodP: { en: "Food 20–30%", "zh-TW": "食物 2–3 成", id: "Dari makanan 20–30%", ja: "食べ物から 2〜3割", fr: "Alimentation 20–30 %" },
  liver: { en: "Liver → uric acid", "zh-TW": "肝臟 → 尿酸", id: "Hati → asam urat", ja: "肝臓 → 尿酸", fr: "Foie → acide urique" },
  kidney70: { en: "Kidneys → urine ≈ 70%", "zh-TW": "腎臟 → 尿液 約 7 成", id: "Ginjal → air kencing ≈ 70%", ja: "腎臓 → おしっこ 約7割", fr: "Reins → urine ≈ 70 %" },
  gut30: { en: "Gut ≈ 30%", "zh-TW": "腸道 約 3 成", id: "Usus ≈ 30%", ja: "腸 約3割", fr: "Intestin ≈ 30 %" },
  blood: { en: "Uric acid in blood", "zh-TW": "血液裡的尿酸", id: "Asam urat di darah", ja: "血液の尿酸", fr: "Acide urique dans le sang" },
  slow: { en: "~90%: kidneys drain too slowly", "zh-TW": "近 9 成：腎臟排得太慢", id: "~90%: ginjal buang terlalu lambat", ja: "9割近く：腎臓から出にくい", fr: "~90 % : reins trop lents" },
  slows: { en: "Less water · weight · alcohol · sugary drinks", "zh-TW": "水少・體重・酒・含糖飲料", id: "Kurang air · berat · alkohol · manis", ja: "水不足・体重・酒・甘い飲み物", fr: "Peu d'eau · poids · alcool · sucre" },
  men: { en: "Men < 7.0", "zh-TW": "男性 < 7.0", id: "Pria < 7.0", ja: "男性 < 7.0", fr: "Hommes < 7,0" },
  women: { en: "Women < 6.0", "zh-TW": "女性 < 6.0", id: "Wanita < 6.0", ja: "女性 < 6.0", fr: "Femmes < 6,0" },
  sat: { en: "6.8 saturation line", "zh-TW": "6.8 飽和線", id: "Garis jenuh 6.8", ja: "6.8 の線", fr: "Ligne 6,8" },
  sugar: { en: "Like over-sweet sugar water", "zh-TW": "像糖水太濃溶不下", id: "Kayak air gula terlalu pekat", ja: "濃すぎる砂糖水のように", fr: "Comme une eau trop sucrée" },
  quiet: { en: "Tiny crystals quietly deposit", "zh-TW": "微結晶悄悄沉積", id: "Kristal kecil numpuk diam-diam", ja: "小さな結晶が静かにたまる", fr: "Petits cristaux discrets" },
  companions: { en: "Often with: prediabetes · cholesterol · BP", "zh-TW": "常結伴：前期糖尿病・高血脂・高血壓", id: "Sering bareng: pra-diabetes · kolesterol · tensi", ja: "いっしょに：糖尿病前・脂質・血圧", fr: "Souvent avec : prédiabète · cholestérol · tension" },
  oneHigh: { en: "One slightly high result", "zh-TW": "單次略高", id: "Sekali sedikit tinggi", ja: "1回少し高い", fr: "Un résultat un peu élevé" },
  triggers1: { en: "Big dinner · alcohol · hard exercise · little water", "zh-TW": "大餐・喝酒・劇烈運動・水少", id: "Makan besar · alkohol · olahraga berat · kurang air", ja: "ごちそう・酒・激しい運動・水不足", fr: "Gros repas · alcool · effort · peu d'eau" },
  recheck: { en: "Water + diet → recheck", "zh-TW": "多喝水＋調整飲食 → 複驗", id: "Minum air + atur makan → cek ulang", ja: "水分＋食事 → 再検査", fr: "Eau + alimentation → recontrôle" },
  needles: { en: "Needle-shaped crystals", "zh-TW": "針狀結晶", id: "Kristal bentuk jarum", ja: "針のような結晶", fr: "Cristaux en aiguille" },
  toe: { en: "Big toe (coolest, farthest)", "zh-TW": "腳大拇指（最遠、偏涼）", id: "Jempol kaki (paling jauh, dingin)", ja: "足の親指（遠くて冷たい）", fr: "Gros orteil (loin, plus froid)" },
  ankle: { en: "Ankle", "zh-TW": "腳踝", id: "Pergelangan kaki", ja: "足首", fr: "Cheville" },
  knee: { en: "Knee", "zh-TW": "膝蓋", id: "Lutut", ja: "ひざ", fr: "Genou" },
  wbc: { en: "White blood cells attack crystals", "zh-TW": "白血球攻擊結晶", id: "Sel darah putih nyerang kristal", ja: "白血球が結晶を攻撃", fr: "Les globules blancs attaquent" },
  signs: { en: "Red · swollen · hot · very painful", "zh-TW": "紅・腫・熱・劇痛", id: "Merah · bengkak · panas · sakit banget", ja: "赤い・はれる・熱い・激痛", fr: "Rouge · gonflé · chaud · très douloureux" },
  night: { en: "Often at night", "zh-TW": "常在半夜發作", id: "Sering tengah malam", ja: "夜中に多い", fr: "Souvent la nuit" },
  tophi: { en: "Tophi (hard lumps)", "zh-TW": "痛風石（硬塊）", id: "Tofus (benjolan keras)", ja: "痛風結節（かたまり）", fr: "Tophus (bosses dures)" },
  kstone: { en: "Uric acid kidney stone", "zh-TW": "尿酸腎結石", id: "Batu ginjal asam urat", ja: "尿酸の石", fr: "Calcul d'acide urique" },
  water: { en: "≈ 2000 mL water / day", "zh-TW": "每天約 2000 毫升白開水", id: "≈ 2000 mL air putih / hari", ja: "1日 約2000 mL の水", fr: "≈ 2000 mL d'eau / jour" },
  avoid: { en: "Avoid: sugary drinks, beer, spirits, organ meats", "zh-TW": "避開：含糖飲料、啤酒烈酒、內臟", id: "Hindari: minuman manis, bir, alkohol, jeroan", ja: "さける：甘い飲み物・ビール・内臓", fr: "Éviter : boissons sucrées, bière, abats" },
  okFood: { en: "OK: tofu, soy milk, vegetables", "zh-TW": "可以：豆腐、豆漿、蔬菜", id: "Aman: tahu, susu kedelai, sayur", ja: "OK：豆腐・豆乳・野菜", fr: "OK : tofu, lait de soja, légumes" },
  gentle: { en: "Gradual weight loss ✔", "zh-TW": "慢慢減重 ✔", id: "Turun berat pelan-pelan ✔", ja: "ゆっくり減量 ✔", fr: "Perte de poids progressive ✔" },
  crash: { en: "Crash diet / dehydration ✖ → spike", "zh-TW": "極端節食／脫水 ✖ → 飆高", id: "Diet ekstrem / dehidrasi ✖ → naik", ja: "極端な減量・脱水 ✖ → 急上昇", fr: "Régime extrême / déshydratation ✖" },
  acute: { en: "Flare: anti-inflammatory pain relief", "zh-TW": "發作：消炎止痛", id: "Kambuh: obat anti radang", ja: "発作：炎症を抑える痛み止め", fr: "Crise : anti-inflammatoires" },
  longterm: { en: "Long-term: keep < 6.0", "zh-TW": "長期：穩定 < 6.0", id: "Jangka panjang: jaga < 6.0", ja: "長期：6.0未満を保つ", fr: "Long terme : rester < 6,0" },
  dissolve: { en: "Crystals slowly dissolve", "zh-TW": "結晶慢慢融化消失", id: "Kristal pelan-pelan larut", ja: "結晶がゆっくりとける", fr: "Les cristaux se dissolvent" },
};
const lbl = (k, l) => esc(T[k]?.[l] ?? T[k]?.en ?? k);

const VIO = "#a78bfa", LAV = "#c4b5fd";

function crystal(x, y, len, rot, c) {
  return '<g transform="translate(' + x + "," + y + ") rotate(" + (rot || 0) + ')"><path d="M0,' + (-len / 2) + " L" + (len / 7) + ",0 L0," + (len / 2) + " L" + (-len / 7) + ',0 Z" fill="' + (c || LAV) + '" stroke="#ede9fe" stroke-width="0.8"/></g>';
}
function liverShape(x, y, sc) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + (sc || 1) + ')"><path d="M-60,0 C-60,-30 -10,-40 40,-32 C70,-28 72,-2 50,14 C20,32 -40,30 -60,0 Z" fill="#9a3b2e" stroke="#f5b27a" stroke-width="1.5"/></g>';
}
function kidney(x, y, sc, flip) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + (flip ? -sc : sc) + "," + sc + ')"><path d="M0,-26 C18,-26 24,-8 18,10 C14,24 -2,28 -10,18 C-4,10 -4,-10 -10,-18 C-6,-24 -4,-26 0,-26 Z" fill="#a1503f" stroke="#fca5a5" stroke-width="1.4"/></g>';
}
function foot(ox, oy) {
  // side-view foot outline pointing right, big toe at right
  return '<g transform="translate(' + ox + "," + oy + ')"><path d="M10,120 L14,40 Q16,22 34,22 L70,24 Q90,26 104,44 L150,70 Q176,80 172,98 Q168,112 140,112 L30,124 Q12,126 10,120 Z" fill="#3b2a3f" stroke="#f0abfc" stroke-width="1.6"/>' +
    '<path d="M40,46 L44,112 M64,34 L62,110" stroke="#e9d5ff" stroke-width="5" stroke-linecap="round" opacity="0.8"/>' +
    '<path d="M112,76 L150,90" stroke="#e9d5ff" stroke-width="6" stroke-linecap="round" opacity="0.85"/><path d="M150,90 L166,94" stroke="#e9d5ff" stroke-width="5" stroke-linecap="round"/></g>';
}

export function uaSvg(art, l = "en") {
  const wrap = (inner) =>
    '<svg viewBox="0 0 360 220" width="100%" height="100%" role="img" xmlns="http://www.w3.org/2000/svg"><defs>' +
    '<linearGradient id="uaBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#15102a"/><stop offset="100%" stop-color="#080612"/></linearGradient>' +
    '<radialGradient id="uaGlow"><stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.45"/><stop offset="100%" stop-color="#8b5cf6" stop-opacity="0"/></radialGradient>' +
    '<style>.ut{font:600 10.5px system-ui,-apple-system,sans-serif;fill:#ede9fe}svg text.us{font:500 9.2px system-ui,-apple-system,sans-serif;fill:#c4b5fd}.up{animation:uap 2s ease-in-out infinite}@keyframes uap{0%,100%{opacity:.5}50%{opacity:1}}.ud{stroke-dasharray:6 6;animation:uad 1.6s linear infinite}@keyframes uad{to{stroke-dashoffset:-24}}.utw{transform-box:fill-box;transform-origin:center;animation:uat 3s ease-in-out infinite}@keyframes uat{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}</style>' +
    '<rect width="360" height="220" rx="12" fill="url(#uaBg)"/></defs>' + inner + "</svg>";

  if (art === "ua_waste") {
    return wrap(
      // old cells
      '<g transform="translate(52,70)"><circle r="24" fill="#312e81" stroke="#a5b4fc" stroke-width="1.5"/><circle r="9" fill="#6366f1"/><path d="M14,-20 L22,-28 M-18,16 L-26,24" stroke="#a5b4fc" stroke-width="1.5"/></g>' +
      '<text x="52" y="116" text-anchor="middle" class="us">' + lbl("cells", l) + "</text>" +
      '<g class="utw" transform="translate(130,70)">' + crystal(0, 0, 18, 20) + crystal(12, 10, 14, -30) + crystal(-10, 12, 12, 50) + "</g>" +
      '<text x="130" y="116" text-anchor="middle" class="us" fill="#ddd6fe">' + lbl("purine", l) + "</text>" +
      '<path d="M80,70 H104 M98,65 L104,70 L98,75" stroke="#c4b5fd" stroke-width="1.6" fill="none"/>' +
      '<path d="M150,70 H190 M184,65 L190,70 L184,75" stroke="#c4b5fd" stroke-width="1.6" fill="none" class="ud"/>' +
      '<circle cx="262" cy="76" r="78" fill="url(#uaGlow)"/>' +
      liverShape(258, 74, 0.95) +
      '<text x="258" y="126" text-anchor="middle" class="ut">' + lbl("liver", l) + "</text>" +
      '<g class="up">' + crystal(318, 128, 14, 15, "#e9d5ff") + crystal(330, 142, 12, -25, "#e9d5ff") + "</g>" +
      '<g transform="translate(20,160)"><rect width="320" height="16" rx="8" fill="#2e2350"/><rect width="240" height="16" rx="8" fill="#8b5cf6" class="up"/><rect x="240" width="80" height="16" rx="8" fill="#38bdf8"/></g>' +
      '<text x="20" y="196" class="us" fill="#ddd6fe">' + lbl("bodyP", l) + "</text>" +
      '<text x="340" y="196" text-anchor="end" class="us" fill="#7dd3fc">' + lbl("foodP", l) + "</text>"
    );
  }

  if (art === "ua_drain") {
    return wrap(
      '<text x="180" y="20" text-anchor="middle" class="ut">' + lbl("blood", l) + "</text>" +
      '<rect x="20" y="28" width="320" height="30" rx="14" fill="#7f1d1d" opacity="0.8"/>' +
      '<g class="up">' + crystal(60, 43, 12, 20) + crystal(120, 43, 12, -20) + crystal(180, 43, 12, 40) + crystal(240, 43, 12, 10) + crystal(300, 43, 12, -40) + "</g>" +
      kidney(120, 112, 1.2, false) + kidney(240, 112, 1.2, true) +
      '<path d="M124,136 Q130,160 150,176" stroke="#fcd34d" stroke-width="3" fill="none" class="ud"/>' +
      '<path d="M236,136 Q230,160 210,176" stroke="#fcd34d" stroke-width="3" fill="none" class="ud"/>' +
      '<ellipse cx="180" cy="186" rx="30" ry="16" fill="#ca8a04" stroke="#fde68a" stroke-width="1.4"/>' +
      '<path d="M150,60 V84 M145,78 L150,85 L155,78 M210,60 V84 M205,78 L210,85 L215,78" stroke="#c4b5fd" stroke-width="1.6" fill="none"/>' +
      '<text x="14" y="214" class="us" fill="#fde68a">' + lbl("kidney70", l) + "</text>" +
      // gut
      '<g transform="translate(306,120)"><path d="M-18,-20 Q18,-20 18,0 Q18,20 -18,20" fill="none" stroke="#f9a8d4" stroke-width="6" stroke-linecap="round"/></g>' +
      '<text x="346" y="170" text-anchor="end" class="us" fill="#f9a8d4">' + lbl("gut30", l) + "</text>"
    );
  }

  if (art === "ua_slow") {
    return wrap(
      '<text x="180" y="20" text-anchor="middle" class="ut">' + lbl("slow", l) + "</text>" +
      kidney(120, 100, 1.7, false) +
      // clogged funnel/drain
      '<path d="M170,80 L250,80 L222,124 L222,160 L198,160 L198,124 Z" fill="#312e81" stroke="#a78bfa" stroke-width="1.6"/>' +
      '<g class="up">' + crystal(196, 92, 16, 60) + crystal(214, 96, 16, -50) + crystal(206, 86, 14, 10) + "</g>" +
      '<path d="M210,164 V186" stroke="#818cf8" stroke-width="2" stroke-dasharray="3 5"/>' +
      '<g>' + crystal(60, 62, 14, 30) + crystal(72, 130, 14, -20) + crystal(180, 60, 12, 10) + "</g>" +
      '<rect x="20" y="192" width="320" height="22" rx="8" fill="#2e2350" stroke="#8b5cf6"/>' +
      '<text x="180" y="207" text-anchor="middle" class="us" fill="#ddd6fe">' + lbl("slows", l) + "</text>" +
      '<g transform="translate(290,110)"><path d="M-16,-16 L0,-26 L16,-16 L16,10 L0,22 L-16,10 Z" fill="#1e3a8a" stroke="#93c5fd"/><path d="M0,-18 C-8,-4 -8,6 0,10 C8,6 8,-4 0,-18 Z" fill="#60a5fa" opacity="0.7"/></g>'
    );
  }

  if (art === "ua_levels") {
    // vertical gauge
    const y = (v) => 190 - (v - 3) * 30; // 3..8.5
    return wrap(
      '<rect x="40" y="24" width="34" height="172" rx="8" fill="#2e2350" stroke="#8b5cf6"/>' +
      '<rect x="44" y="' + y(6.5).toFixed(1) + '" width="26" height="' + (190 - y(6.5)).toFixed(1) + '" rx="6" fill="#8b5cf6"/>' +
      '<rect x="44" y="' + y(8.3).toFixed(1) + '" width="26" height="' + (y(6.8) - y(8.3)).toFixed(1) + '" fill="#a78bfa" class="up"/>' +
      [4, 5, 6, 7, 8].map((v) => '<text x="34" y="' + (y(v) + 3).toFixed(1) + '" text-anchor="end" class="us">' + v + "</text>").join("") +
      '<line x1="36" y1="' + y(6.8).toFixed(1) + '" x2="200" y2="' + y(6.8).toFixed(1) + '" stroke="#f472b6" stroke-width="1.8" stroke-dasharray="5 3"/>' +
      '<text x="204" y="' + (y(6.8) - 4).toFixed(1) + '" class="ut" fill="#f9a8d4">' + lbl("sat", l) + "</text>" +
      '<line x1="76" y1="' + y(7.0).toFixed(1) + '" x2="190" y2="' + y(7.0).toFixed(1) + '" stroke="#93c5fd" stroke-width="1.2"/>' +
      '<text x="100" y="' + (y(7.0) - 4).toFixed(1) + '" class="us" fill="#93c5fd">♂ ' + lbl("men", l) + "</text>" +
      '<line x1="76" y1="' + y(6.0).toFixed(1) + '" x2="190" y2="' + y(6.0).toFixed(1) + '" stroke="#f9a8d4" stroke-width="1.2"/>' +
      '<text x="100" y="' + (y(6.0) + 12).toFixed(1) + '" class="us" fill="#f9a8d4">♀ ' + lbl("women", l) + "</text>" +
      '<text x="40" y="214" class="us">mg/dL</text>' +
      // sugar glass
      '<g transform="translate(280,120)"><path d="M-26,-46 L26,-46 L20,50 L-20,50 Z" fill="#1e1b4b" stroke="#c4b5fd" stroke-width="1.6"/><path d="M-23,-24 L23,-24 L20,48 L-20,48 Z" fill="#7c3aed" opacity="0.45"/>' +
      '<g class="up">' + crystal(-8, 36, 16, 20, "#f5f3ff") + crystal(8, 40, 14, -30, "#f5f3ff") + crystal(0, 30, 12, 70, "#f5f3ff") + "</g></g>" +
      '<text x="280" y="200" text-anchor="middle" class="us">' + lbl("sugar", l) + "</text>"
    );
  }

  if (art === "ua_silent") {
    return wrap(
      foot(20, 10) +
      '<g class="up">' + crystal(176, 100, 12, 30) + crystal(184, 106, 10, -20) + crystal(170, 108, 9, 60) + "</g>" +
      '<text x="120" y="170" text-anchor="middle" class="us" fill="#ddd6fe">' + lbl("quiet", l) + "</text>" +
      '<text x="250" y="196" class="us"></text>' +
      // companions
      '<g transform="translate(236,30)"><rect width="112" height="34" rx="8" fill="#2e2350" stroke="#f472b6"/><text x="56" y="21" text-anchor="middle" class="us" fill="#fbcfe8">🩸 🍬</text></g>' +
      '<g transform="translate(236,72)"><rect width="112" height="34" rx="8" fill="#2e2350" stroke="#fbbf24"/><text x="56" y="21" text-anchor="middle" class="us" fill="#fde68a">🫀 🧈</text></g>' +
      '<g transform="translate(236,114)"><rect width="112" height="34" rx="8" fill="#2e2350" stroke="#60a5fa"/><text x="56" y="21" text-anchor="middle" class="us" fill="#bfdbfe">💓 📈</text></g>' +
      '<foreignObject x="0" y="0" width="0" height="0"/>' +
      '<text x="180" y="214" text-anchor="middle" class="us">' + lbl("companions", l) + "</text>"
    );
  }

  if (art === "ua_recheck") {
    return wrap(
      '<text x="180" y="20" text-anchor="middle" class="ut">' + lbl("oneHigh", l) + "</text>" +
      // chart with a spike then back down
      '<path d="M24,40 V170 H340" stroke="#6d5fa8" stroke-width="1.4" fill="none"/>' +
      '<line x1="24" y1="96" x2="340" y2="96" stroke="#f472b6" stroke-width="1.2" stroke-dasharray="5 3"/>' +
      '<text x="338" y="92" text-anchor="end" class="us" fill="#f9a8d4">6.8</text>' +
      '<path d="M30,140 L90,134 L140,80 L190,128 L250,136 L320,138" stroke="#c4b5fd" stroke-width="2.5" fill="none"/>' +
      '<circle cx="140" cy="80" r="6" fill="#f472b6" class="up"/>' +
      '<circle cx="320" cy="138" r="5" fill="#34d399"/>' +
      '<text x="180" y="190" text-anchor="middle" class="us">' + lbl("triggers1", l) + "</text>" +
      '<text x="180" y="210" text-anchor="middle" class="ut" fill="#6ee7b7">' + lbl("recheck", l) + "</text>"
    );
  }

  if (art === "ua_toe") {
    return wrap(
      foot(40, 20) +
      '<circle cx="206" cy="114" r="16" fill="none" stroke="#f0abfc" stroke-width="2" class="up"/>' +
      '<g class="utw" transform="translate(206,114)">' + crystal(0, 0, 16, 30) + crystal(5, 2, 12, -40) + crystal(-5, 3, 11, 70) + "</g>" +
      '<text x="206" y="160" text-anchor="middle" class="ut" fill="#f5d0fe">' + lbl("toe", l) + "</text>" +
      '<circle cx="110" cy="66" r="7" fill="none" stroke="#a5b4fc" stroke-width="1.6"/><text x="122" y="70" class="us">' + lbl("ankle", l) + "</text>" +
      '<text x="206" y="184" text-anchor="middle" class="us">' + lbl("needles", l) + "</text>" +
      '<g transform="translate(280,40)"><circle r="14" fill="#fde68a" class="up"/><path d="M0,20 V70" stroke="#fca5a5" stroke-width="2" stroke-dasharray="4 4"/><text x="0" y="90" text-anchor="middle" font-size="18">❄</text></g>'
    );
  }

  if (art === "ua_flare") {
    return wrap(
      '<circle cx="120" cy="110" r="80" fill="url(#uaGlow)"/>' +
      foot(0, 20) +
      '<circle cx="166" cy="114" r="26" fill="#ef4444" opacity="0.55" class="up"/>' +
      '<circle cx="166" cy="114" r="16" fill="#f87171" opacity="0.8" class="up"/>' +
      '<g>' + crystal(166, 114, 14, 30, "#fef2f2") + "</g>" +
      '<g class="up"><circle cx="140" cy="92" r="7" fill="#f8fafc" stroke="#94a3b8"/><circle cx="192" cy="94" r="7" fill="#f8fafc" stroke="#94a3b8"/><circle cx="146" cy="138" r="7" fill="#f8fafc" stroke="#94a3b8"/><circle cx="190" cy="136" r="7" fill="#f8fafc" stroke="#94a3b8"/></g>' +
      '<text x="280" y="60" text-anchor="middle" font-size="26">🌙</text>' +
      '<text x="280" y="90" text-anchor="middle" class="us">' + lbl("night", l) + "</text>" +
      '<rect x="214" y="110" width="136" height="50" rx="8" fill="#3b0d1a" stroke="#f87171"/>' +
      '<text x="282" y="140" text-anchor="middle" class="us" fill="#fecaca">' + lbl("signs", l) + "</text>" +
      '<text x="180" y="206" text-anchor="middle" class="ut">' + lbl("wbc", l) + "</text>"
    );
  }

  if (art === "ua_tophi") {
    return wrap(
      foot(0, 16) +
      '<g><circle cx="168" cy="108" r="13" fill="#e9d5ff" stroke="#a78bfa" stroke-width="1.5"/><circle cx="184" cy="116" r="9" fill="#ddd6fe" stroke="#a78bfa" stroke-width="1.2"/></g>' +
      '<text x="110" y="196" text-anchor="middle" class="us" fill="#ddd6fe">' + lbl("tophi", l) + "</text>" +
      // kidney with stone
      kidney(270, 100, 2.2, false) +
      '<g class="up">' + crystal(262, 104, 18, 20, "#fde68a") + crystal(270, 110, 14, -30, "#fde68a") + "</g>" +
      '<text x="270" y="196" text-anchor="middle" class="us" fill="#fde68a">' + lbl("kstone", l) + "</text>"
    );
  }

  if (art === "ua_water") {
    return wrap(
      // water glass
      '<g transform="translate(60,100)"><path d="M-28,-56 L28,-56 L22,60 L-22,60 Z" fill="#0c2340" stroke="#7dd3fc" stroke-width="1.8"/><path d="M-25,-30 Q0,-36 25,-30 L22,58 L-22,58 Z" fill="#38bdf8" opacity="0.55" class="up"/></g>' +
      '<text x="60" y="190" text-anchor="middle" class="ut" fill="#bae6fd">' + lbl("water", l) + "</text>" +
      // avoid
      '<rect x="116" y="22" width="232" height="92" rx="10" fill="#3b0d1a" stroke="#f87171"/>' +
      '<text x="232" y="40" text-anchor="middle" class="us" fill="#fca5a5">✖</text>' +
      '<g transform="translate(150,76)"><path d="M-12,-16 H12 L9,18 H-9 Z" fill="#f9a8d4"/><path d="M4,-16 L10,-28" stroke="#fbcfe8" stroke-width="2"/></g>' +
      '<g transform="translate(210,76)"><rect x="-10" y="-18" width="20" height="36" rx="3" fill="#f59e0b"/><rect x="-10" y="-18" width="20" height="8" fill="#fef3c7"/></g>' +
      '<g transform="translate(262,76)"><path d="M-6,-20 H6 V-8 L12,0 V20 H-12 V0 L-6,-8 Z" fill="#a16207"/></g>' +
      '<g transform="translate(312,76)"><ellipse rx="16" ry="11" fill="#7f1d1d"/><ellipse rx="7" ry="5" fill="#450a0a"/></g>' +
      '<text x="232" y="108" text-anchor="middle" class="us" fill="#fecaca">' + lbl("avoid", l) + "</text>" +
      // ok foods
      '<rect x="116" y="122" width="232" height="80" rx="10" fill="#0f2a26" stroke="#34d399"/>' +
      '<text x="232" y="140" text-anchor="middle" class="us" fill="#6ee7b7">✔</text>' +
      '<g transform="translate(160,166)"><rect x="-16" y="-12" width="32" height="24" rx="3" fill="#f8fafc" stroke="#cbd5e1"/></g>' +
      '<g transform="translate(232,166)"><path d="M-9,-18 H9 V18 H-9 Z" fill="#f1f5f9" stroke="#cbd5e1"/><rect x="-9" y="-4" width="18" height="10" fill="#e0f2fe"/></g>' +
      '<g transform="translate(304,166)"><path d="M0,16 Q-20,0 -10,-16 Q0,-8 0,-16 Q0,-8 10,-16 Q20,0 0,16 Z" fill="#4ade80"/></g>' +
      '<text x="232" y="196" text-anchor="middle" class="us" fill="#bbf7d0">' + lbl("okFood", l) + "</text>"
    );
  }

  if (art === "ua_weight") {
    const y = (v) => 180 - v * 16;
    return wrap(
      '<rect x="16" y="20" width="158" height="182" rx="10" fill="#0f2a26" stroke="#34d399"/>' +
      '<text x="95" y="40" text-anchor="middle" class="us" fill="#bbf7d0">' + lbl("gentle", l) + "</text>" +
      '<path d="M32,70 L70,84 L110,98 L156,112" stroke="#34d399" stroke-width="3" fill="none"/>' +
      '<g transform="translate(96,150)"><circle cy="-16" r="7" fill="#a7f3d0"/><path d="M0,-8 L-3,8 L-12,22 M-3,8 L8,20 M-1,-2 L-12,4 M-1,-2 L10,-6" stroke="#a7f3d0" stroke-width="3" fill="none" stroke-linecap="round"/></g>' +
      '<rect x="186" y="20" width="158" height="182" rx="10" fill="#3b0d1a" stroke="#f87171"/>' +
      '<text x="265" y="40" text-anchor="middle" class="us" fill="#fecaca">' + lbl("crash", l) + "</text>" +
      '<path d="M200,120 L226,116 L246,70 L262,150 L290,140 L330,136" stroke="#f87171" stroke-width="3" fill="none"/>' +
      '<circle cx="246" cy="70" r="5" fill="#fca5a5" class="up"/>' +
      '<g transform="translate(300,172)"><path d="M-10,-10 L10,-10 L7,10 L-7,10 Z" fill="#1e3a8a" stroke="#93c5fd"/><path d="M-6,12 L6,12" stroke="#f87171" stroke-width="2"/><path d="M-9,15 L9,-13" stroke="#f87171" stroke-width="2"/></g>'
    );
  }

  // ua_medicine
  return wrap(
    '<rect x="14" y="20" width="150" height="180" rx="10" fill="#3b0d1a" stroke="#f87171"/>' +
    '<text x="89" y="40" text-anchor="middle" class="us" fill="#fecaca">' + lbl("acute", l).split(":")[0] + "</text>" +
    '<text x="89" y="56" text-anchor="middle" class="us">' + (lbl("acute", l).split(":")[1] || "") + "</text>" +
    '<g transform="translate(89,110) rotate(-30)"><rect x="-34" y="-12" width="68" height="24" rx="12" fill="#f8fafc"/><rect x="0" y="-12" width="34" height="24" rx="12" fill="#f87171"/></g>' +
    '<circle cx="89" cy="160" r="18" fill="#ef4444" opacity="0.4"/><text x="89" y="166" text-anchor="middle" font-size="16">🔥</text>' +
    '<rect x="180" y="20" width="166" height="180" rx="10" fill="#0f2a26" stroke="#34d399"/>' +
    '<text x="263" y="40" text-anchor="middle" class="us" fill="#bbf7d0">' + lbl("longterm", l) + "</text>" +
    '<g transform="translate(214,76) rotate(20)"><rect x="-22" y="-9" width="44" height="18" rx="9" fill="#f8fafc"/><rect x="0" y="-9" width="22" height="18" rx="9" fill="#34d399"/></g>' +
    '<line x1="196" y1="112" x2="330" y2="112" stroke="#6ee7b7" stroke-width="1.4" stroke-dasharray="5 3"/><text x="330" y="108" text-anchor="end" class="us" fill="#6ee7b7">6.0</text>' +
    '<g class="up" opacity="0.8">' + crystal(232, 146, 22, 30, "#a7f3d0") + crystal(262, 150, 20, -20, "#a7f3d0") + crystal(292, 144, 18, 60, "#a7f3d0") + "</g>" +
    '<text x="263" y="188" text-anchor="middle" class="us" fill="#bbf7d0">' + lbl("dissolve", l) + "</text>"
  );
}
