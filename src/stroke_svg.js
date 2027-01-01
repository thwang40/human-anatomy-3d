// Stroke: 12 animated SVG explainers (deep indigo / steel-blue neuro palette).
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const T = {
  pipes: { en: "Carotid & vertebral arteries feed the brain", "zh-TW": "頸動脈與椎動脈日夜送血進大腦", id: "Arteri karotis & vertebralis alirkan darah ke otak", ja: "頸動脈と椎骨動脈が脳へ血を送る", fr: "Carotides et vertébrales nourrissent le cerveau" },
  timeBrain: { en: "No oxygen = cells die in minutes · Time is brain", "zh-TW": "缺氧幾分鐘細胞就受傷・時間就是大腦", id: "Tanpa oksigen, sel rusak dalam hitungan menit", ja: "酸素不足は数分で危険・時間が命", fr: "Sans oxygène, chaque minute compte" },
  ischTitle: { en: "Ischemic (~80%): clogged pipe", "zh-TW": "缺血性中風（約 80%）：水管塞住", id: "Iskemik (~80%): pipa mampet", ja: "脳梗塞（約80%）：血管がつまる", fr: "Ischémique (~80 %) : conduit bouché" },
  ischSrc: { en: "Local plaque clot or heart AF clot", "zh-TW": "血管油垢血栓，或心房顫動血塊飛上去", id: "Plak lokal atau gumpalan dari jantung (AF)", ja: "血管のよごれや心房細動の血栓", fr: "Plaque locale ou caillot venu du cœur (AF)" },
  hemTitle: { en: "Hemorrhagic (~20%): burst pipe", "zh-TW": "出血性中風（約 20%）：水管爆裂", id: "Hemoragik (~20%): pipa pecah", ja: "脳出血（約20%）：血管が破れる", fr: "Hémorragique (~20 %) : conduit éclaté" },
  hemCause: { en: "Most often long-term high BP · sudden severe headache", "zh-TW": "多因長期高血壓・突發劇烈頭痛嘔吐", id: "Sering karena tensi tinggi lama · sakit kepala berat", ja: "多い原因は高血圧・急な強い頭痛や嘔吐", fr: "Souvent hypertension longue · mal de tête brutal" },
  befast: { en: "BE-FAST: Balance · Eyes · Face · Arm · Speech · Time", "zh-TW": "BE-FAST：平衡・眼睛・嘴歪・手無力・口齒不清・搶時間", id: "BE-FAST: Seimbang · Mata · Wajah · Tangan · Bicara · Waktu", ja: "BE-FAST：ふらつき・目・顔・腕・言葉・時間", fr: "BE-FAST : Équilibre · Yeux · Visage · Bras · Parole · Temps" },
  twSlogan: { en: "Smile · Raise arms · Say hello · Note time · Call 119", "zh-TW": "微笑・舉手・說你好・記時間・打 119", id: "Senyum · Angkat tangan · Bilang halo · Catat jam · 119", ja: "笑顔・腕上げ・話す・時間メモ・すぐ救急", fr: "Sourire · Lever les bras · Parler · Noter l'heure · 119" },
  tiaTop: { en: "TIA: brief warning tremor before a big earthquake", "zh-TW": "TIA：大地震前的預警小震動", id: "TIA: getaran kecil sebelum gempa besar", ja: "TIA：大きな地震の前のゆれ", fr: "AIT : secousse d'alerte avant le séisme" },
  tiaGo: { en: "Symptoms fade fast, but go to the hospital today", "zh-TW": "症狀幾分鐘消失，仍要當天立刻就醫", id: "Gejala cepat hilang, tapi tetap ke RS hari ini", ja: "数分で消えても、その日のうちに受診", fr: "Signes brefs, mais urgence le jour même" },
  call119: { en: "Call 119 right away — never drive yourself or wait", "zh-TW": "立刻打 119 — 別自己開車，別等它好", id: "Telepon 119 sekarang — jangan nyetir sendiri", ja: "すぐ救急車を呼ぶ・自分で運転しない", fr: "Appeler le 119 — ne pas conduire ni attendre" },
  act1: { en: "Note onset time", "zh-TW": "記下發病時間", id: "Catat jam mulai", ja: "時刻をメモ", fr: "Noter l'heure" },
  act2: { en: "No food, water, pills", "zh-TW": "不吃喝不自行服藥", id: "Jangan makan/minum", ja: "水や薬は控える", fr: "Rien par la bouche" },
  act3: { en: "Side position if vomiting", "zh-TW": "嘔吐時側躺", id: "Miring bila muntah", ja: "吐くときは横向き", fr: "Sur le côté si nausée" },
  ctTop: { en: "ER step 1: fast head CT scan", "zh-TW": "急診第一步：先照頭部 CT", id: "Langkah 1 di IGD: CT kepala cepat", ja: "最初の検査：まず頭部CT", fr: "Étape 1 : scanner CT rapide" },
  ctRule: { en: "Rule out bleeding first, then MRI / vessel scan", "zh-TW": "先排除出血，再安排 MRI 或腦血管攝影", id: "Pastikan nggak ada perdarahan, lalu MRI / cek pipa", ja: "出血を除外してからMRIや血管検査", fr: "Écarter l'hémorragie, puis IRM / artères" },
  tpaTop: { en: "IV clot-buster (tPA) within 4.5 hours", "zh-TW": "靜脈血栓溶解劑（tPA）：4.5 小時內", id: "Obat infus tPA dalam 4,5 jam", ja: "点滴の血栓溶解薬（tPA）：4.5時間以内", fr: "Traitement IV (tPA) dans les 4,5 h" },
  tpaEarly: { en: "Earlier treatment saves more brain cells", "zh-TW": "越早施打，救回的腦細胞越多", id: "Makin cepat dimulai, makin banyak sel tertolong", ja: "早いほど脳の細胞を多く守れる", fr: "Plus c'est tôt, mieux on récupère" },
  clotTop: { en: "Large vessel: catheter clot removal (6–24 h)", "zh-TW": "大血管阻塞：動脈導管取栓（6–24 小時）", id: "Pipa besar: ambil gumpalan pakai kateter (6–24 jam)", ja: "太い血管：カテーテルで血栓を取る（6〜24時間）", fr: "Grosse artère : retrait par cathéter (6–24 h)" },
  bleedRx: { en: "Bleed care: careful BP control, surgery if needed", "zh-TW": "出血處理：嚴格控血壓，必要時手術減壓", id: "Perdarahan: kontrol tensi ketat, operasi bila perlu", ja: "出血のケア：血圧管理、必要なら手術", fr: "Saignement : contrôle tension, chirurgie si besoin" },
  rehabTop: { en: "Golden rehab window: first 3–6 months", "zh-TW": "復健黃金期：前 3 到 6 個月", id: "Masa emas rehabilitasi: 3–6 bulan pertama", ja: "リハビリの大切な時期：最初の3〜6か月", fr: "Fenêtre clé : les 3 à 6 premiers mois" },
  rewire: { en: "PT · OT · Speech therapy help the brain rewire", "zh-TW": "物理・職能・語言治療幫大腦重新接線", id: "Fisioterapi · okupasi · wicara bantu otak bikin jalur baru", ja: "運動・生活・言葉の練習で脳が新しい道をつくる", fr: "Kiné · ergo · orthophonie : le cerveau se recâble" },
  riskTop: { en: "Risk scoreboard: BP #1 · Sugar · LDL · AF", "zh-TW": "風險計分板：高血壓第一・血糖・LDL・心房顫動", id: "Faktor risiko: Tensi #1 · Gula · LDL · AF", ja: "リスク：高血圧・血糖・LDL・心房細動", fr: "Risques : Tension #1 · Glycémie · LDL · AF" },
  pulse: { en: "Check wrist pulse for uneven beats · quit smoking", "zh-TW": "摸手腕脈搏看有無亂跳・戒菸節酒多活動", id: "Raba nadi cek irama · stop rokok & rajin gerak", ja: "手首の脈を確認・禁煙と運動", fr: "Vérifier le pouls · arrêter le tabac" },
  prevTop: { en: "BP < 130/80 · steady sugar & LDL · take meds", "zh-TW": "血壓 < 130/80・控血糖與 LDL・規律服藥不停藥", id: "Tensi < 130/80 · jaga gula & LDL · rutin minum obat", ja: "血圧130/80未満・血糖とLDL管理・薬を続ける", fr: "Tension < 130/80 · glycémie & LDL · traitement suivi" },
  prevBot: { en: "Low salt · 150 min/wk exercise · keep warm on cold mornings", "zh-TW": "少鹽・每週運動 150 分鐘・天冷清晨先保暖", id: "Kurangi garam · gerak 150 mnt/mgg · hangat di pagi dingin", ja: "減塩・週150分の運動・寒い朝は保温", fr: "Moins de sel · 150 min/sem · se couvrir le matin froid" },
};

const lbl = (k, l) => esc(T[k]?.[l] ?? T[k]?.en ?? k);

function brainShape(x, y, s, fill, stroke) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')">' +
    '<path d="M-28,6 C-38,-6 -34,-26 -16,-30 C-6,-36 10,-36 20,-28 C36,-24 40,-4 28,10 C22,18 10,20 2,16 C-8,22 -22,18 -28,6 Z" fill="' + fill + '" stroke="' + (stroke || "#93c5fd") + '" stroke-width="1.6"/>' +
    '<path d="M-12,-24 C-6,-14 -16,-6 -8,4 M8,-24 C14,-14 4,-4 12,6" fill="none" stroke="' + (stroke || "#bfdbfe") + '" stroke-width="1.2" opacity="0.65"/></g>';
}

export function strokeSvg(art, l = "en") {
  const wrap = (inner) =>
    '<svg viewBox="0 0 360 220" width="100%" height="100%" role="img" xmlns="http://www.w3.org/2000/svg"><defs>' +
    '<linearGradient id="stBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="100%" stop-color="#0f172a"/></linearGradient>' +
    '<style>.st{font:600 10.5px system-ui,-apple-system,sans-serif;fill:#eef2ff}.ss{font:500 9px system-ui,-apple-system,sans-serif;fill:#c7d2fe}.sp{animation:stp 2s ease-in-out infinite}@keyframes stp{0%,100%{opacity:.45}50%{opacity:1}}.sd{stroke-dasharray:6 6;animation:std 1.5s linear infinite}@keyframes std{to{stroke-dashoffset:-24}}.sg{animation:stg 2.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes stg{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}</style>' +
    '<rect width="360" height="220" rx="12" fill="url(#stBg)"/></defs>' + inner + "</svg>";
  const banner = (k, y) => '<rect x="16" y="' + y + '" width="328" height="26" rx="8" fill="#1e293b" stroke="#818cf8"/><text x="180" y="' + (y + 17) + '" text-anchor="middle" class="st">' + lbl(k, l) + "</text>";
  const card = (x, y, w, h, stroke) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="#1e293b" stroke="' + (stroke || "#818cf8") + '"/>';

  if (art === "st_pipes") {
    return wrap(
      '<text x="180" y="22" text-anchor="middle" class="st">' + lbl("pipes", l) + "</text>" +
      '<line x1="164" y1="166" x2="164" y2="104" stroke="#f87171" stroke-width="5" class="sd"/>' +
      '<line x1="196" y1="166" x2="196" y2="104" stroke="#60a5fa" stroke-width="4" class="sd"/>' +
      brainShape(180, 82, 1.35, "#312e81", "#93c5fd") +
      '<circle cx="164" cy="134" r="4" fill="#fca5a5" class="sp"/><circle cx="196" cy="126" r="3.5" fill="#93c5fd" class="sp"/>' +
      banner("timeBrain", 184)
    );
  }
  if (art === "st_ischemic") {
    return wrap(
      '<text x="180" y="22" text-anchor="middle" class="st">' + lbl("ischTitle", l) + "</text>" +
      '<rect x="36" y="74" width="288" height="36" rx="18" fill="#1e293b" stroke="#60a5fa" stroke-width="2"/>' +
      '<line x1="48" y1="92" x2="162" y2="92" stroke="#f87171" stroke-width="6" class="sd"/>' +
      '<ellipse cx="184" cy="92" rx="22" ry="13" fill="#450a0a" stroke="#fb7185" stroke-width="2" class="sg"/>' +
      '<line x1="216" y1="92" x2="310" y2="92" stroke="#475569" stroke-width="4" stroke-dasharray="4 6"/>' +
      '<text x="180" y="142" text-anchor="middle" class="ss">~80% · ' + lbl("ischSrc", l) + "</text>" +
      banner("ischSrc", 184)
    );
  }
  if (art === "st_hemorrhagic") {
    return wrap(
      '<text x="180" y="22" text-anchor="middle" class="st">' + lbl("hemTitle", l) + "</text>" +
      brainShape(180, 96, 1.4, "#312e81", "#93c5fd") +
      '<circle cx="198" cy="88" r="18" fill="#e11d48" opacity="0.72" class="sg"/>' +
      '<circle cx="198" cy="88" r="28" fill="none" stroke="#fb7185" stroke-width="2" class="sp"/>' +
      '<text x="180" y="160" text-anchor="middle" class="ss">~20%</text>' +
      banner("hemCause", 184)
    );
  }
  if (art === "st_befast") {
    const items = [["B", "#818cf8"], ["E", "#60a5fa"], ["F", "#38bdf8"], ["A", "#fbbf24"], ["S", "#fb923c"], ["T", "#fb7185"]];
    const boxes = items.map(([ch, c], i) => {
      const x = 18 + i * 55;
      return card(x, 52, 48, 66, c) + '<text x="' + (x + 24) + '" y="94" text-anchor="middle" style="font:700 22px system-ui,sans-serif;fill:' + c + '">' + ch + "</text>";
    }).join("");
    return wrap(
      '<text x="180" y="28" text-anchor="middle" class="st">' + lbl("befast", l) + "</text>" +
      boxes +
      banner("twSlogan", 184)
    );
  }
  if (art === "st_tia") {
    return wrap(
      '<text x="180" y="24" text-anchor="middle" class="st">' + lbl("tiaTop", l) + "</text>" +
      '<polyline points="24,116 74,116 86,98 98,132 110,104 122,116 176,116 192,62 210,154 228,50 246,144 264,116 336,116" fill="none" stroke="#fbbf24" stroke-width="3" class="sp"/>' +
      '<text x="98" y="156" text-anchor="middle" class="ss">TIA</text>' +
      '<text x="220" y="170" text-anchor="middle" class="ss" fill="#fb7185">!</text>' +
      banner("tiaGo", 184)
    );
  }
  if (art === "st_119") {
    return wrap(
      '<circle cx="180" cy="64" r="34" fill="#9f1239" stroke="#fb7185" stroke-width="2.5" class="sg"/>' +
      '<text x="180" y="72" text-anchor="middle" style="font:700 22px system-ui,sans-serif;fill:#fff">119</text>' +
      card(16, 114, 102, 50, "#818cf8") + '<text x="67" y="143" text-anchor="middle" class="ss">' + lbl("act1", l) + "</text>" +
      card(129, 114, 102, 50, "#fbbf24") + '<text x="180" y="143" text-anchor="middle" class="ss">' + lbl("act2", l) + "</text>" +
      card(242, 114, 102, 50, "#38bdf8") + '<text x="293" y="143" text-anchor="middle" class="ss">' + lbl("act3", l) + "</text>" +
      banner("call119", 184)
    );
  }
  if (art === "st_ct") {
    return wrap(
      '<text x="180" y="22" text-anchor="middle" class="st">' + lbl("ctTop", l) + "</text>" +
      '<circle cx="180" cy="96" r="54" fill="none" stroke="#38bdf8" stroke-width="8" opacity="0.55"/>' +
      '<circle cx="180" cy="96" r="46" fill="none" stroke="#818cf8" stroke-width="2" class="sd"/>' +
      brainShape(180, 96, 0.95, "#312e81", "#93c5fd") +
      banner("ctRule", 184)
    );
  }
  if (art === "st_tpa") {
    return wrap(
      '<text x="180" y="22" text-anchor="middle" class="st">' + lbl("tpaTop", l) + "</text>" +
      '<circle cx="110" cy="100" r="42" fill="#1e293b" stroke="#fbbf24" stroke-width="3"/>' +
      '<line x1="110" y1="100" x2="110" y2="72" stroke="#fde68a" stroke-width="3"/><line x1="110" y1="100" x2="132" y2="112" stroke="#fbbf24" stroke-width="3"/>' +
      '<text x="110" y="158" text-anchor="middle" class="ss">4.5 h</text>' +
      card(184, 62, 146, 76, "#38bdf8") + '<text x="257" y="96" text-anchor="middle" style="font:700 18px system-ui,sans-serif;fill:#7dd3fc">IV tPA</text>' +
      '<circle cx="257" cy="120" r="6" fill="#34d399" class="sp"/>' +
      banner("tpaEarly", 184)
    );
  }
  if (art === "st_clot") {
    return wrap(
      card(16, 22, 328, 68, "#38bdf8") + '<text x="180" y="48" text-anchor="middle" class="st">' + lbl("clotTop", l) + "</text>" +
      '<line x1="48" y1="70" x2="292" y2="70" stroke="#7dd3fc" stroke-width="3" class="sd"/><circle cx="296" cy="70" r="7" fill="#fb7185" class="sg"/>' +
      card(16, 106, 328, 60, "#fb7185") + '<text x="180" y="140" text-anchor="middle" class="st">' + lbl("bleedRx", l) + "</text>" +
      banner("tpaEarly", 184)
    );
  }
  if (art === "st_rehab") {
    return wrap(
      '<text x="180" y="22" text-anchor="middle" class="st">' + lbl("rehabTop", l) + "</text>" +
      brainShape(180, 96, 1.4, "#1e3a8a", "#6ee7b7") +
      '<path d="M148,96 Q180,60 212,96" fill="none" stroke="#34d399" stroke-width="3" class="sd"/>' +
      '<circle cx="148" cy="96" r="4.5" fill="#6ee7b7" class="sp"/><circle cx="212" cy="96" r="4.5" fill="#6ee7b7" class="sp"/>' +
      '<text x="180" y="160" text-anchor="middle" class="ss">3–6 mo</text>' +
      banner("rewire", 184)
    );
  }
  if (art === "st_risks") {
    return wrap(
      card(16, 20, 328, 52, "#fb7185") + '<text x="180" y="50" text-anchor="middle" class="st">' + lbl("riskTop", l) + "</text>" +
      card(16, 86, 156, 76, "#fbbf24") + '<text x="94" y="118" text-anchor="middle" style="font:700 16px system-ui,sans-serif;fill:#fde68a">BP · Sugar · LDL</text><text x="94" y="144" text-anchor="middle" class="ss">#1–#3</text>' +
      card(188, 86, 156, 76, "#818cf8") + '<polyline points="204,132 232,132 242,108 254,146 268,122 284,132 302,114 316,132 330,132" fill="none" stroke="#a5b4fc" stroke-width="2.5" class="sp"/><text x="266" y="152" text-anchor="middle" class="ss">AF</text>' +
      banner("pulse", 184)
    );
  }
  return wrap(
    card(16, 26, 328, 62, "#34d399") + '<text x="180" y="61" text-anchor="middle" class="st">' + lbl("prevTop", l) + "</text>" +
    '<circle cx="180" cy="134" r="30" fill="#064e3b" stroke="#6ee7b7" stroke-width="2" class="sg"/>' +
    '<text x="180" y="139" text-anchor="middle" style="font:700 13px system-ui,sans-serif;fill:#a7f3d0">&lt;130/80</text>' +
    banner("prevBot", 184)
  );
}
