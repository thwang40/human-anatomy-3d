// Lymphoma: 12 animated SVG explainers (emerald / sage lymphatic palette).
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const T = {
  patrol: { en: "Lymph vessels = patrol & drainage roads", "zh-TW": "淋巴管＝巡邏與排水道路", id: "Pembuluh limfa = jalan patroli", ja: "リンパ管＝パトロールの道", fr: "Vaisseaux lymphatiques = routes de patrouille" },
  nodes: { en: "Lymph nodes = guard checkpoints", "zh-TW": "淋巴結＝警衛哨站", id: "Kelenjar getah bening = pos jaga", ja: "リンパ節＝チェックポイント", fr: "Ganglions = postes de garde" },
  bases: { en: "Spleen & marrow = bases", "zh-TW": "脾臟、骨髓＝基地", id: "Limpa & sumsum = markas", ja: "脾臓・骨髄＝基地", fr: "Rate & moelle = bases" },
  guard: { en: "Lymphocyte guard", "zh-TW": "淋巴球警衛", id: "Penjaga limfosit", ja: "リンパ球の警備", fr: "Lymphocyte gardien" },
  mutant: { en: "Mutated guards multiply out of control", "zh-TW": "警衛突變、失控增生", id: "Penjaga bermutasi, berkembang liar", ja: "警備細胞が変化して増え続ける", fr: "Gardiens mutés, multiplication incontrôlée" },
  pile: { en: "Pile up in nodes → lump", "zh-TW": "在淋巴結越堆越大 → 腫塊", id: "Numpuk di kelenjar → benjolan", ja: "リンパ節にたまる → しこり", fr: "S'accumulent → masse" },
  cold: { en: "Cold · toothache · sore throat", "zh-TW": "感冒・牙痛・喉嚨發炎", id: "Pilek · sakit gigi · radang tenggorokan", ja: "かぜ・歯痛・のどの炎症", fr: "Rhume · mal de dents · angine" },
  busy: { en: "Checkpoint busy fighting germs", "zh-TW": "哨站加班打仗抓病菌", id: "Pos jaga sibuk lawan kuman", ja: "チェックポイントがばい菌と戦う", fr: "Le poste combat les microbes" },
  shrink: { en: "Shrinks back in 2–4 weeks ✔", "zh-TW": "2–4 週內會消 ✔", id: "Mengecil dalam 2–4 minggu ✔", ja: "2〜4週間で小さくなる ✔", fr: "Rétrécit en 2–4 semaines ✔" },
  fever: { en: "Fever", "zh-TW": "燒", id: "Demam", ja: "熱", fr: "Fièvre" },
  swell: { en: "Swelling", "zh-TW": "腫", id: "Bengkak", ja: "はれ", fr: "Gonflement" },
  itch: { en: "Itching", "zh-TW": "癢", id: "Gatal", ja: "かゆみ", fr: "Démangeaisons" },
  sweat: { en: "Night sweats", "zh-TW": "汗", id: "Keringat", ja: "汗", fr: "Sueurs" },
  cough: { en: "Cough", "zh-TW": "咳", id: "Batuk", ja: "せき", fr: "Toux" },
  thin: { en: "Weight loss > 10%", "zh-TW": "瘦 > 10%", id: "Kurus > 10%", ja: "やせ > 10%", fr: "Amaigrissement > 10 %" },
  inflamed: { en: "Inflamed: soft · tender · moves", "zh-TW": "發炎：偏軟・按了痛・會滑動", id: "Infeksi: lunak · sakit · gerak", ja: "炎症：やわらかい・押すと痛い", fr: "Inflammation : mou · douloureux" },
  lymph: { en: "Lymphoma: painless · firm · growing", "zh-TW": "淋巴癌：不痛・偏硬・持續變大", id: "Limfoma: nggak sakit · keras · membesar", ja: "リンパ腫：痛くない・かため・大きくなる", fr: "Lymphome : indolore · ferme · grossit" },
  weeks: { en: "2–4 weeks smaller ✔", "zh-TW": "2–4 週變小 ✔", id: "2–4 minggu mengecil ✔", ja: "2〜4週間で小さくなる ✔", fr: "Plus petit en 2–4 semaines ✔" },
  when: { en: "> 2 cm · > 2–4 weeks · fever / sweats / weight loss", "zh-TW": "> 2 公分・超過 2–4 週・發燒／盜汗／變瘦", id: "> 2 cm · > 2–4 minggu · demam / keringat / kurus", ja: "> 2 cm・2〜4週間以上・熱／汗／やせ", fr: "> 2 cm · > 2–4 semaines · fièvre / sueurs" },
  dept: { en: "Hematology-oncology · ENT · family doctor", "zh-TW": "血液腫瘤科・耳鼻喉科・家醫科", id: "Hematologi-onkologi · THT · dokter umum", ja: "血液の専門科・耳鼻科・かかりつけ医", fr: "Hématologie · ORL · médecin généraliste" },
  hodgkin: { en: "Hodgkin ≈ 10%", "zh-TW": "何杰金氏 約 1 成", id: "Hodgkin ≈ 10%", ja: "ホジキン 約1割", fr: "Hodgkin ≈ 10 %" },
  nonhodgkin: { en: "Non-Hodgkin ≈ 90%", "zh-TW": "非何杰金氏 約 9 成", id: "Non-Hodgkin ≈ 90%", ja: "非ホジキン 約9割", fr: "Non hodgkinien ≈ 90 %" },
  slow: { en: "Slow-growing", "zh-TW": "慢長型", id: "Tumbuh pelan", ja: "ゆっくり型", fr: "Croissance lente" },
  fast: { en: "Fast-growing: often responds well", "zh-TW": "快長型：常對藥物反應特別好", id: "Tumbuh cepat: sering respons baik", ja: "はやい型：薬がよく効くことが多い", fr: "Croissance rapide : répond souvent bien" },
  noblood: { en: "Blood test alone ✖", "zh-TW": "單靠抽血 ✖", id: "Cuma tes darah ✖", ja: "血液検査だけ ✖", fr: "Prise de sang seule ✖" },
  biopsy: { en: "Biopsy = gold standard", "zh-TW": "淋巴結切片＝黃金標準", id: "Biopsi = standar utama", ja: "リンパ節の生検＝基本", fr: "Biopsie = référence" },
  petct: { en: "PET-CT: map the whole body", "zh-TW": "PET-CT：看全身分布", id: "PET-CT: lihat seluruh badan", ja: "PET-CT：全身を見る", fr: "PET-CT : voir tout le corps" },
  diaphragm: { en: "Diaphragm", "zh-TW": "橫膈膜", id: "Diafragma", ja: "横隔膜", fr: "Diaphragme" },
  st1: { en: "I: one area", "zh-TW": "1 期：單一區域", id: "I: satu area", ja: "I：1か所", fr: "I : une zone" },
  st2: { en: "II: same side, 2+ areas", "zh-TW": "2 期：同側兩區以上", id: "II: sisi sama, 2+ area", ja: "II：同じ側で2か所以上", fr: "II : même côté, 2+ zones" },
  st3: { en: "III: both sides", "zh-TW": "3 期：上下兩側", id: "III: dua sisi", ja: "III：上下両方", fr: "III : deux côtés" },
  st4: { en: "IV: marrow, liver, lung", "zh-TW": "4 期：骨髓、肝、肺", id: "IV: sumsum, hati, paru", ja: "IV：骨髄・肝臓・肺", fr: "IV : moelle, foie, poumon" },
  hope: { en: "Stages III–IV: still often curable", "zh-TW": "第 3、4 期仍很有機會治癒", id: "Stadium III–IV: masih sering bisa sembuh", ja: "III・IVでも治る見込みあり", fr: "Stades III–IV : souvent encore curables" },
  gps: { en: "Antibody = GPS sticker on lymphoma cells", "zh-TW": "單株抗體＝貼在淋巴癌細胞上的 GPS 貼紙", id: "Antibodi = stiker GPS di sel limfoma", ja: "抗体＝リンパ腫細胞のGPSシール", fr: "Anticorps = autocollant GPS" },
  chemo: { en: "+ chemotherapy → clear abnormal cells", "zh-TW": "＋化療 → 清掉異常細胞", id: "+ kemoterapi → bersihkan sel abnormal", ja: "＋抗がん剤 → 異常な細胞をなくす", fr: "+ chimiothérapie → éliminer les cellules" },
  watch: { en: "Slow + no symptoms: watch & wait", "zh-TW": "慢長型無症狀：先觀察追蹤", id: "Pelan + tanpa gejala: pantau dulu", ja: "ゆっくり型で症状なし：様子を見る", fr: "Lent + sans symptômes : surveiller" },
  radio: { en: "Local radiotherapy", "zh-TW": "局部放射線治療", id: "Radioterapi lokal", ja: "部分的な放射線治療", fr: "Radiothérapie locale" },
  cart: { en: "CAR-T · stem cell transplant", "zh-TW": "CAR-T・幹細胞移植", id: "CAR-T · transplantasi sel punca", ja: "CAR-T・幹細胞移植", fr: "CAR-T · greffe de cellules souches" },
  hygiene: { en: "Wash hands · enough protein", "zh-TW": "勤洗手・補充足夠蛋白質", id: "Cuci tangan · cukup protein", ja: "手洗い・たんぱく質", fr: "Se laver les mains · protéines" },
  followup: { en: "Regular follow-up", "zh-TW": "規律回診追蹤", id: "Kontrol rutin", ja: "定期的な通院", fr: "Suivi régulier" },
  outlook: { en: "One of the most treatable cancers", "zh-TW": "治療進步最快、預後最好的癌症之一", id: "Salah satu kanker paling bisa diobati", ja: "治療がよく進んだがんのひとつ", fr: "Parmi les cancers les mieux traités" },
};
const lbl = (k, l) => esc(T[k]?.[l] ?? T[k]?.en ?? k);

const EMR = "#34d399", MINT = "#a7f3d0";
function node(x, y, r, fill, stroke) {
  return '<g transform="translate(' + x + "," + y + ')"><ellipse rx="' + r + '" ry="' + (r * 0.8).toFixed(1) + '" fill="' + (fill || "#065f46") + '" stroke="' + (stroke || MINT) + '" stroke-width="1.4"/><path d="M' + (-r * 0.4).toFixed(1) + ',0 Q0,' + (-r * 0.4).toFixed(1) + " " + (r * 0.4).toFixed(1) + ',0" stroke="' + MINT + '" stroke-width="1" fill="none" opacity="0.7"/></g>';
}
function bodyOutline(ox, oy, sc) {
  return '<g transform="translate(' + ox + "," + oy + ") scale(" + (sc || 1) + ')" fill="none" stroke="#6ee7b7" stroke-width="1.6" opacity="0.75">' +
    '<circle cx="0" cy="-78" r="13"/><path d="M-8,-66 L-8,-60 L-30,-52 Q-40,-48 -42,-30 L-46,10 M8,-66 L8,-60 L30,-52 Q40,-48 42,-30 L46,10"/>' +
    '<path d="M-26,-50 L-24,10 L-20,40 L-22,100 M26,-50 L24,10 L20,40 L22,100 M-24,10 Q0,18 24,10"/></g>';
}

export function lympSvg(art, l = "en") {
  const wrap = (inner) =>
    '<svg viewBox="0 0 360 220" width="100%" height="100%" role="img" xmlns="http://www.w3.org/2000/svg"><defs>' +
    '<linearGradient id="lyBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#06241c"/><stop offset="100%" stop-color="#02100c"/></linearGradient>' +
    '<radialGradient id="lyGlow"><stop offset="0%" stop-color="#34d399" stop-opacity="0.45"/><stop offset="100%" stop-color="#34d399" stop-opacity="0"/></radialGradient>' +
    '<style>.lt{font:600 10.5px system-ui,-apple-system,sans-serif;fill:#ecfdf5}.ls{font:500 9.2px system-ui,-apple-system,sans-serif;fill:#a7f3d0}.lp{animation:lyp 2s ease-in-out infinite}@keyframes lyp{0%,100%{opacity:.5}50%{opacity:1}}.ld{stroke-dasharray:6 6;animation:lyd 1.6s linear infinite}@keyframes lyd{to{stroke-dashoffset:-24}}.lg{animation:lyg 3s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes lyg{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}</style>' +
    '<rect width="360" height="220" rx="12" fill="url(#lyBg)"/></defs>' + inner + "</svg>";

  if (art === "ly_patrol") {
    return wrap(
      bodyOutline(110, 112, 1) +
      '<path d="M110,40 V150 M110,60 L84,52 M110,60 L136,52 M110,120 L92,150 M110,120 L128,150" stroke="#34d399" stroke-width="2" fill="none" class="ld"/>' +
      node(84, 50, 6) + node(136, 50, 6) + node(110, 84, 6) + node(92, 148, 6) + node(128, 148, 6) +
      '<g class="lp"><circle cx="110" cy="66" r="3" fill="#fde68a"/><circle cx="98" cy="56" r="3" fill="#fde68a"/><circle cx="122" cy="56" r="3" fill="#fde68a"/></g>' +
      '<ellipse cx="132" cy="104" rx="9" ry="14" fill="#7b2d4f" stroke="#f9a8d4"/>' +
      '<text x="236" y="40" text-anchor="middle" class="lt">' + lbl("patrol", l) + "</text>" +
      '<text x="236" y="86" text-anchor="middle" class="ls">' + lbl("nodes", l) + "</text>" +
      node(200, 108, 9) + node(236, 108, 9) + node(272, 108, 9) +
      '<text x="236" y="160" text-anchor="middle" class="ls" fill="#fbcfe8">' + lbl("bases", l) + "</text>" +
      '<ellipse cx="216" cy="184" rx="12" ry="16" fill="#7b2d4f" stroke="#f9a8d4"/><rect x="246" y="170" width="18" height="28" rx="8" fill="#f5f5f4" stroke="#d6d3d1"/><rect x="250" y="176" width="10" height="16" rx="4" fill="#fca5a5"/>'
    );
  }

  if (art === "ly_what") {
    return wrap(
      '<text x="90" y="22" text-anchor="middle" class="ls">' + lbl("guard", l) + "</text>" +
      '<g transform="translate(90,70)"><circle r="26" fill="#065f46" stroke="#6ee7b7" stroke-width="1.6"/><circle r="12" fill="#34d399"/><path d="M-6,-34 L0,-42 L6,-34" stroke="#fde68a" stroke-width="2" fill="none"/></g>' +
      '<path d="M124,70 H160 M154,64 L162,70 L154,76" stroke="#a7f3d0" stroke-width="2" fill="none" class="ld"/>' +
      '<text x="250" y="22" text-anchor="middle" class="lt">' + lbl("mutant", l) + "</text>" +
      '<g class="lg">' + [[214, 58], [244, 50], [274, 60], [226, 84], [258, 84], [288, 80], [240, 104]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="12" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1.3"/><circle cx="' + x + '" cy="' + y + '" r="5" fill="#ef4444"/>').join("") + "</g>" +
      '<rect x="20" y="140" width="320" height="60" rx="12" fill="#052e23" stroke="#34d399"/>' +
      node(70, 170, 18, "#7f1d1d", "#fca5a5") +
      '<text x="220" y="175" text-anchor="middle" class="lt">' + lbl("pile", l) + "</text>"
    );
  }

  if (art === "ly_benign") {
    return wrap(
      '<text x="180" y="22" text-anchor="middle" class="lt">' + lbl("cold", l) + "</text>" +
      '<text x="70" y="80" text-anchor="middle" font-size="30">🤧</text>' +
      '<path d="M104,76 H140 M134,70 L142,76 L134,82" stroke="#a7f3d0" stroke-width="2" fill="none" class="ld"/>' +
      '<g class="lg">' + node(180, 78, 24, "#b45309", "#fcd34d") + "</g>" +
      '<text x="180" y="126" text-anchor="middle" class="ls" fill="#fde68a">' + lbl("busy", l) + "</text>" +
      '<path d="M214,76 H250 M244,70 L252,76 L244,82" stroke="#a7f3d0" stroke-width="2" fill="none" class="ld"/>' +
      node(290, 78, 12) +
      '<rect x="40" y="150" width="280" height="44" rx="12" fill="#052e23" stroke="#6ee7b7"/>' +
      '<text x="180" y="177" text-anchor="middle" class="lt">' + lbl("shrink", l) + "</text>"
    );
  }

  if (art === "ly_six") {
    const items = [["🌡️", "fever"], ["🔵", "swell"], ["✋", "itch"], ["💦", "sweat"], ["😷", "cough"], ["⚖️", "thin"]];
    return wrap(
      items.map(([ic, k], i) => {
        const x = 64 + (i % 3) * 116, y = 62 + Math.floor(i / 3) * 92;
        return '<g transform="translate(' + x + "," + y + ')"><circle r="26" fill="#052e23" stroke="#34d399" stroke-width="1.4" class="' + (i % 2 ? "lp" : "") + '"/><text y="9" text-anchor="middle" font-size="24">' + ic + "</text></g>" +
          '<text x="' + x + '" y="' + (y + 42) + '" text-anchor="middle" class="ls">' + lbl(k, l) + "</text>";
      }).join("")
    );
  }

  if (art === "ly_compare") {
    return wrap(
      '<rect x="12" y="16" width="164" height="188" rx="12" fill="#052e23" stroke="#6ee7b7"/>' +
      '<rect x="184" y="16" width="164" height="188" rx="12" fill="#3b0a18" stroke="#fb7185"/>' +
      '<g transform="translate(94,80)"><ellipse rx="34" ry="24" fill="#b45309" stroke="#fcd34d" stroke-width="1.5"/><path d="M-50,-30 L-30,-14 M-36,-18 L-30,-14 L-34,-8" stroke="#fde68a" stroke-width="2" fill="none"/><text x="30" y="-22" font-size="14">😣</text></g>' +
      '<text x="94" y="140" text-anchor="middle" class="ls" fill="#fde68a">' + lbl("inflamed", l).split(":")[0] + "</text>" +
      '<text x="94" y="156" text-anchor="middle" class="ls">' + esc((lbl("inflamed", l).split(":")[1] || "").trim()) + "</text>" +
      '<text x="94" y="184" text-anchor="middle" class="lt">' + lbl("weeks", l) + "</text>" +
      '<g transform="translate(266,80)" class="lg"><ellipse rx="32" ry="26" fill="#9f1239" stroke="#fda4af" stroke-width="1.5"/><rect x="40" y="-34" width="18" height="12" rx="2" fill="#fbcfe8" stroke="#fff"/></g>' +
      '<text x="266" y="140" text-anchor="middle" class="ls" fill="#fecdd3">' + lbl("lymph", l).split(":")[0] + "</text>" +
      '<text x="266" y="156" text-anchor="middle" class="ls">' + esc((lbl("lymph", l).split(":")[1] || "").trim()) + "</text>" +
      '<text x="266" y="184" text-anchor="middle" class="lt" fill="#fecdd3">↗</text>'
    );
  }

  if (art === "ly_doctor") {
    return wrap(
      '<rect x="16" y="20" width="328" height="70" rx="12" fill="#052e23" stroke="#34d399"/>' +
      '<text x="180" y="60" text-anchor="middle" class="lt">' + lbl("when", l) + "</text>" +
      '<path d="M180,94 V120 M174,114 L180,122 L186,114" stroke="#a7f3d0" stroke-width="2" fill="none" class="ld"/>' +
      '<g transform="translate(180,160)"><circle r="30" fill="#065f46" stroke="#6ee7b7" stroke-width="1.5"/><text y="10" text-anchor="middle" font-size="28">🩺</text></g>' +
      '<rect x="16" y="140" width="110" height="0" fill="none"/>' +
      '<text x="180" y="210" text-anchor="middle" class="ls">' + lbl("dept", l) + "</text>"
    );
  }

  if (art === "ly_types") {
    return wrap(
      '<circle cx="100" cy="92" r="66" fill="#052e23" stroke="#34d399" stroke-width="1.5"/>' +
      '<path d="M100,26 A66,66 0 0,1 139,145 L100,92 Z" fill="#34d399" opacity="0.85"/>' +
      '<text x="100" y="180" text-anchor="middle" class="ls">' + lbl("nonhodgkin", l) + "</text>" +
      '<text x="100" y="196" text-anchor="middle" class="ls" fill="#6ee7b7">' + lbl("hodgkin", l) + "</text>" +
      '<rect x="186" y="26" width="160" height="76" rx="10" fill="#052e23" stroke="#6ee7b7"/>' +
      '<text x="266" y="56" text-anchor="middle" class="lt">' + lbl("slow", l) + "</text>" +
      '<text x="266" y="82" text-anchor="middle" font-size="20">🐢</text>' +
      '<rect x="186" y="114" width="160" height="80" rx="10" fill="#052e23" stroke="#fcd34d"/>' +
      '<text x="266" y="138" text-anchor="middle" class="ls" fill="#fde68a">' + lbl("fast", l).split(":")[0] + "</text>" +
      '<text x="266" y="154" text-anchor="middle" class="ls">' + esc((lbl("fast", l).split(":")[1] || "").trim()) + "</text>" +
      '<text x="266" y="182" text-anchor="middle" font-size="18" class="lp">🐇 ✔</text>'
    );
  }

  if (art === "ly_biopsy") {
    return wrap(
      '<g transform="translate(64,70)"><rect x="-22" y="-40" width="44" height="80" rx="8" fill="#7f1d1d" stroke="#fca5a5"/><path d="M-14,-20 L14,-20 M-14,0 L14,0" stroke="#fecaca" stroke-width="2"/><path d="M-18,-34 L18,34" stroke="#ef4444" stroke-width="3"/></g>' +
      '<text x="64" y="136" text-anchor="middle" class="ls" fill="#fecaca">' + lbl("noblood", l) + "</text>" +
      '<path d="M100,70 H128 M122,64 L130,70 L122,76" stroke="#a7f3d0" stroke-width="2" fill="none" class="ld"/>' +
      node(164, 70, 22) +
      '<g transform="translate(164,40) rotate(30)"><rect x="-3" y="-30" width="6" height="34" fill="#e5e7eb"/><path d="M-3,4 L3,4 L0,12 Z" fill="#9ca3af"/></g>' +
      '<text x="164" y="136" text-anchor="middle" class="lt">' + lbl("biopsy", l) + "</text>" +
      '<path d="M196,70 H222 M216,64 L224,70 L216,76" stroke="#a7f3d0" stroke-width="2" fill="none" class="ld"/>' +
      '<g transform="translate(290,76)"><circle r="44" fill="none" stroke="#6ee7b7" stroke-width="6"/><rect x="-14" y="-30" width="28" height="60" rx="12" fill="#064e3b" stroke="#a7f3d0"/><g class="lp"><circle cx="4" cy="-8" r="4" fill="#fbbf24"/><circle cx="-5" cy="12" r="3" fill="#fbbf24"/></g><line x1="-44" y1="0" x2="44" y2="0" stroke="#34d399" stroke-width="1.5" class="ld"/></g>' +
      '<text x="290" y="146" text-anchor="middle" class="ls">' + lbl("petct", l) + "</text>" +
      '<rect x="20" y="166" width="320" height="36" rx="10" fill="#052e23" stroke="#34d399"/>' +
      '<text x="180" y="189" text-anchor="middle" class="lt">🔬 → 🧫</text>'
    );
  }

  if (art === "ly_stages") {
    const mini = (ox, marks) => bodyOutline(ox, 92, 0.62) +
      '<line x1="' + (ox - 26) + '" y1="98" x2="' + (ox + 26) + '" y2="98" stroke="#fcd34d" stroke-width="1.6" stroke-dasharray="4 2"/>' +
      marks.map(([dx, dy]) => '<circle cx="' + (ox + dx) + '" cy="' + dy + '" r="4.5" fill="#f87171" class="lp"/>').join("");
    return wrap(
      mini(48, [[-8, 70]]) +
      mini(136, [[-8, 70], [8, 84]]) +
      mini(224, [[-8, 70], [8, 118]]) +
      mini(312, [[-8, 72], [6, 112], [-6, 124]]) +
      '<text x="48" y="176" text-anchor="middle" class="ls">' + lbl("st1", l) + "</text>" +
      '<text x="136" y="176" text-anchor="middle" class="ls">' + lbl("st2", l) + "</text>" +
      '<text x="224" y="176" text-anchor="middle" class="ls">' + lbl("st3", l) + "</text>" +
      '<text x="312" y="176" text-anchor="middle" class="ls">' + lbl("st4", l) + "</text>" +
      '<text x="180" y="30" text-anchor="middle" class="ls" fill="#fde68a">— ' + lbl("diaphragm", l) + " —</text>" +
      '<rect x="20" y="188" width="320" height="26" rx="8" fill="#052e23" stroke="#6ee7b7"/>' +
      '<text x="180" y="205" text-anchor="middle" class="lt">' + lbl("hope", l) + "</text>"
    );
  }

  if (art === "ly_target") {
    return wrap(
      '<text x="180" y="22" text-anchor="middle" class="lt">' + lbl("gps", l) + "</text>" +
      [[80, 80], [150, 70], [120, 120]].map(([x, y]) => '<g transform="translate(' + x + "," + y + ')"><circle r="22" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1.4"/><circle r="9" fill="#ef4444"/><g class="lp"><path d="M14,-22 C22,-22 26,-16 26,-10 C26,-2 14,10 14,10 C14,10 2,-2 2,-10 C2,-16 6,-22 14,-22 Z" fill="#22d3ee" stroke="#cffafe"/><text x="14" y="-8" text-anchor="middle" font-size="6" fill="#083344">GPS</text></g></g>').join("") +
      '<path d="M186,90 H226 M220,84 L228,90 L220,96" stroke="#a7f3d0" stroke-width="2" fill="none" class="ld"/>' +
      '<g transform="translate(280,90) rotate(-30)"><rect x="-34" y="-13" width="68" height="26" rx="13" fill="#f8fafc"/><rect x="0" y="-13" width="34" height="26" rx="13" fill="#34d399"/></g>' +
      '<text x="280" y="140" text-anchor="middle" class="ls">' + lbl("chemo", l) + "</text>" +
      '<rect x="20" y="166" width="320" height="36" rx="10" fill="#052e23" stroke="#22d3ee"/>' +
      '<text x="180" y="189" text-anchor="middle" class="lt">🎯 ✔</text>'
    );
  }

  if (art === "ly_watch") {
    const cols = [["👀", "watch"], ["☢️", "radio"], ["🧬", "cart"]];
    return wrap(
      cols.map(([ic, k], i) => {
        const x = 64 + i * 116;
        return '<rect x="' + (x - 52) + '" y="30" width="104" height="160" rx="12" fill="#052e23" stroke="#34d399"/>' +
          '<text x="' + x + '" y="100" text-anchor="middle" font-size="32" class="' + (i === 0 ? "lp" : "") + '">' + ic + "</text>" +
          '<text x="' + x + '" y="150" text-anchor="middle" class="ls">' + lbl(k, l) + "</text>";
      }).join("")
    );
  }

  // ly_care
  return wrap(
    '<g transform="translate(80,90)"><circle r="44" fill="#052e23" stroke="#34d399" stroke-width="1.5"/><text y="12" text-anchor="middle" font-size="36">🧼</text></g>' +
    '<text x="80" y="160" text-anchor="middle" class="ls">' + lbl("hygiene", l) + "</text>" +
    '<g transform="translate(200,90)"><rect x="-30" y="-34" width="60" height="68" rx="6" fill="#ecfdf5" stroke="#6ee7b7"/><path d="M-18,-16 H18 M-18,-4 H18 M-18,8 H10" stroke="#065f46" stroke-width="2"/><circle cx="20" cy="22" r="12" fill="#34d399"/><path d="M14,22 L18,26 L26,17" stroke="#fff" stroke-width="2.5" fill="none"/></g>' +
    '<text x="200" y="160" text-anchor="middle" class="ls">' + lbl("followup", l) + "</text>" +
    '<g transform="translate(300,90)" class="lg"><path d="M0,24 C-30,4 -26,-22 -10,-22 C-2,-22 0,-14 0,-12 C0,-14 2,-22 10,-22 C26,-22 30,4 0,24 Z" fill="#34d399" stroke="#a7f3d0"/></g>' +
    '<rect x="20" y="176" width="320" height="32" rx="10" fill="#052e23" stroke="#6ee7b7"/>' +
    '<text x="180" y="197" text-anchor="middle" class="lt">' + lbl("outlook", l) + "</text>"
  );
}
