// Glaucoma & Macular Degeneration — 12 custom localized SVG diagrams (5 languages).
// All styles strictly scoped to .eye-svg so they cannot affect launcher buttons or other UI.

const T = {
  // 1. anatomy
  camTitle: { en: "Eye = Living Camera", "zh-TW": "眼睛就像一台精密相機", id: "Mata Kayak Kamera", ja: "目はカメラのよう", fr: "L'œil : un appareil photo" },
  cornea: { en: "Cornea", "zh-TW": "角膜", id: "Kornea", ja: "角膜", fr: "Cornée" },
  lens: { en: "Lens", "zh-TW": "水晶體", id: "Lensa", ja: "水晶体", fr: "Cristallin" },
  retina: { en: "Retina (sensor)", "zh-TW": "視網膜（底片）", id: "Retina (sensor)", ja: "網膜（センサー）", fr: "Rétine (capteur)" },
  macula: { en: "Macula", "zh-TW": "黃斑部", id: "Makula", ja: "黄斑部", fr: "Macula" },
  optic: { en: "Optic nerve", "zh-TW": "視神經", id: "Saraf optik", ja: "視神経", fr: "Nerf optique" },
  light: { en: "Light", "zh-TW": "光線", id: "Cahaya", ja: "光", fr: "Lumière" },

  // 2. pressure
  pTitle: { en: "Aqueous Fluid = Water in a Sink", "zh-TW": "房水循環就像洗手台排水", id: "Cairan Mata = Air di Wastafel", ja: "房水は洗面台の排水と同じ", fr: "Humeur aqueuse = lavabo" },
  pNorm: { en: "Normal: 10–21 mmHg", "zh-TW": "正常眼壓：10–21 mmHg", id: "Normal: 10–21 mmHg", ja: "正常：10–21 mmHg", fr: "Normale : 10–21 mmHg" },
  pFlow: { en: "Open drain", "zh-TW": "排水順暢", id: "Saluran lancar", ja: "排水スムーズ", fr: "Drainage libre" },
  pClog: { en: "Clogged drain → high pressure", "zh-TW": "排水口堵住 → 壓迫視神經", id: "Mampet → tekan saraf optik", ja: "詰まる → 視神経を圧迫", fr: "Bouché → nerf comprimé" },

  // 3. macula vs peripheral
  mTitle: { en: "Two Jobs of Your Vision", "zh-TW": "視覺分工：中心細節 vs 周邊寬廣", id: "Dua Tugas Penglihatan", ja: "中心視力と周辺視野の役割", fr: "Vision centrale vs périphérique" },
  mCenter: { en: "Macula: Sharp Center", "zh-TW": "黃斑部：中心視力", id: "Makula: Tengah Tajam", ja: "黄斑部：中心視力", fr: "Macula : centre net" },
  mCenterSub: { en: "Reading · Faces · Colors", "zh-TW": "看字・認人臉・分辨顏色", id: "Baca · Wajah · Warna", ja: "文字・顔・色", fr: "Lire · Visages · Couleurs" },
  mSide: { en: "Side Retina: Wide View", "zh-TW": "外圍視網膜：周邊視野", id: "Tepi: Pandangan Luas", ja: "周辺視野：広い視界", fr: "Périphérie : champ large" },
  mSideSub: { en: "Traffic · Stairs · Doorways", "zh-TW": "來車・台階・走路安全", id: "Mobil · Tangga · Pintu", ja: "車・段差・安全", fr: "Voitures · Marches" },

  // 4. glaucoma open
  gTitle: { en: "Open-Angle Glaucoma: Silent Tunnel Vision", "zh-TW": "青光眼視野變化：從兩旁悄悄變窄", id: "Glaukoma: Makin Sempit Kayak Terowongan", ja: "緑内障：外側から静かに狭くなる", fr: "Glaucome : vision en tunnel" },
  gNorm: { en: "Normal wide view", "zh-TW": "正常寬廣視野", id: "Pandangan normal", ja: "正常な視野", fr: "Vue normale" },
  gTun: { en: "Narrowed tunnel view", "zh-TW": "周邊缺損（隧道視野）", id: "Sempit kayak terowongan", ja: "周辺が欠けた視野", fr: "Vision en tunnel" },
  gFoot: { en: "Brain fills in early gaps — often no symptoms until late", "zh-TW": "大腦會自動補位，早期幾乎無感！", id: "Otak nutupin bagian hilang — sering nggak sadar!", ja: "脳が補うため初期は気づきにくい", fr: "Le cerveau comble les manques : longtemps silencieux" },

  // 5. glaucoma acute
  acTitle: { en: "Acute Angle-Closure = ER Emergency!", "zh-TW": "🚨 急性青光眼發作＝立刻掛急診！", id: "🚨 Glaukoma Akut = Langsung ke IGD!", ja: "🚨 急性緑内障発作＝すぐ救急へ！", fr: "🚨 Glaucome aigu = Urgence !" },
  ac1: { en: "Severe eye pain + red eye", "zh-TW": "突發劇烈眼痛、眼紅", id: "Nyeri mata hebat + merah", ja: "強い目の痛み・充血", fr: "Douleur intense + œil rouge" },
  ac2: { en: "Rainbow halos around lights", "zh-TW": "看燈光出現彩虹光暈", id: "Lingkaran pelangi di lampu", ja: "光のまわりに虹の輪", fr: "Halos colorés autour des lumières" },
  ac3: { en: "Headache + nausea / vomiting", "zh-TW": "頭痛、噁心嘔吐（別當偏頭痛）", id: "Sakit kepala, mual, muntah", ja: "頭痛・吐き気（片頭痛に注意）", fr: "Maux de tête + nausées" },
  acRisk: { en: "Higher risk: East Asians · High farsightedness", "zh-TW": "東亞族群與高度遠視者風險較高", id: "Risiko tinggi: Asia Timur · Rabun dekat tinggi", ja: "東アジア人・強い遠視は注意", fr: "Risque accru : Asie de l'Est · Hypermétropie" },

  // 6. glaucoma risk
  rkTitle: { en: "Glaucoma Risk Factors", "zh-TW": "青光眼五大高風險族群", id: "Faktor Risiko Glaukoma", ja: "緑内障の主なリスク", fr: "Facteurs de risque du glaucome" },
  rk1: { en: "Age 40+", "zh-TW": "年過 40 歲", id: "Umur >40 thn", ja: "40歳以上", fr: "Âge > 40 ans" },
  rk2: { en: "Family history", "zh-TW": "家族病史", id: "Riwayat keluarga", ja: "家族歴", fr: "Antécédents" },
  rk3: { en: "High myopia", "zh-TW": "高度近視（台灣常見）", id: "Minus tinggi", ja: "強度近視", fr: "Forte myopie" },
  rk4: { en: "Steroid drops / Diabetes", "zh-TW": "長期類固醇藥水・糖尿病", id: "Steroid lama / Diabetes", ja: "ステロイド・糖尿病", fr: "Corticoïdes / Diabète" },
  rkNtg: { en: "Normal-tension glaucoma is common in Asia — normal IOP does NOT rule it out!", "zh-TW": "⚠️ 台灣常見「正常眼壓型青光眼」，眼壓正常仍可能受損", id: "⚠️ Di Asia sering glaukoma tekanan normal — angka normal belum tentu aman!", ja: "⚠️ アジアは正常眼圧緑内障が多く、眼圧正常でも安心できません", fr: "⚠️ Glaucome à pression normale fréquent en Asie !" },

  // 7. amd types
  amdTitle: { en: "Macular Degeneration: Center Blurs & Waves", "zh-TW": "黃斑部病變：直線變扭曲、中間有黑影", id: "AMD: Garis Bergelombang & Tengah Gelap", ja: "黄斑変性：線がゆがみ真ん中が暗い", fr: "DMLA : lignes ondulées et tache centrale" },
  amdDry: { en: "Dry AMD (85–90%)", "zh-TW": "乾性（85–90%）", id: "AMD Kering (85–90%)", ja: "萎縮型（85–90%）", fr: "Sèche (85–90 %)" },
  amdDryS: { en: "Drusen · Slow change", "zh-TW": "黃色隱結・進展慢", id: "Drusen · Pelan", ja: "ゆっくり進行", fr: "Drusen · Lente" },
  amdWet: { en: "Wet AMD (10–15%)", "zh-TW": "濕性（10–15%）", id: "AMD Basah (10–15%)", ja: "滲出型（10–15%）", fr: "Humide (10–15 %)" },
  amdWetS: { en: "Leaky vessels · Fast loss", "zh-TW": "異常血管滲漏・惡化快", id: "Pembuluh bocor · Cepat", ja: "新生血管・急な悪化", fr: "Vaisseaux qui fuient" },
  amdSim: { en: "Side vision stays intact", "zh-TW": "周邊仍在，正中間扭曲變暗", id: "Samping utuh, tengah gelap", ja: "周囲は残り中心がゆがむ", fr: "Périphérie intacte" },

  // 8. amsler
  amTitle: { en: "Amsler Grid: Weekly Home Check", "zh-TW": "阿姆斯勒方格表：每週在家自測", id: "Kotak Amsler: Cek Mingguan", ja: "アムスラーグリッド（週1回）", fr: "Grille d'Amsler : test hebdo" },
  am1: { en: "1. Reading glasses on", "zh-TW": "1. 戴閱讀眼鏡、正常距離", id: "1. Pakai kacamata baca", ja: "1. 老眼鏡をかける", fr: "1. Lunettes de lecture" },
  am2: { en: "2. Cover 1 eye, stare at dot", "zh-TW": "2. 遮一眼，盯正中央黑點", id: "2. Tutup 1 mata, lihat titik", ja: "2. 片目で中央の点を見る", fr: "2. Cacher 1 œil, fixer le point" },
  am3: { en: "3. Wavy / dark? See doctor", "zh-TW": "3. 歪曲、斷裂或黑影快就醫", id: "3. Bergelombang? Ke dokter", ja: "3. ゆがみ・欠けは受診", fr: "3. Ondulé / sombre ? Consulter" },

  // 9. diabetic retinopathy
  drTitle: { en: "Diabetic Retinopathy & Yearly Exam", "zh-TW": "血糖傷視網膜微血管：每年散瞳檢查", id: "Gula Darah & Retina: Cek Tahunan", ja: "糖尿病網膜症と年1回の眼底検査", fr: "Rétinopathie diabétique : examen annuel" },
  dr1: { en: "High blood sugar", "zh-TW": "長期高血糖", id: "Gula darah tinggi", ja: "高血糖が続く", fr: "Glycémie élevée" },
  dr2: { en: "Tiny retinal leaks", "zh-TW": "視網膜微血管滲漏", id: "Pembuluh retina bocor", ja: "網膜の血管が傷む", fr: "Micro-fuites rétiniennes" },
  dr3: { en: "Yearly dilated exam", "zh-TW": "每年一次散瞳眼底檢查", id: "Cek dilatasi 1×/tahun", ja: "年1回の散瞳検査", fr: "Fond d'œil 1×/an" },
  drFoot: { en: "Often silent early — steady blood sugar & BP protect your retina", "zh-TW": "早期常無症狀，控好血糖與血壓最護眼", id: "Awalnya tanpa gejala — jaga gula darah & tensi", ja: "初期は無症状・血糖と血圧の安定が大切", fr: "Souvent silencieuse : équilibrez glycémie et tension" },

  // 10. exams
  exTitle: { en: "4 Key Eye Exams (Every 1–2 yrs after 40)", "zh-TW": "四大關鍵檢查（滿 40 歲每 1–2 年一次）", id: "4 Tes Penting (Tiap 1–2 thn >40)", ja: "4つの主な検査（40歳から1〜2年毎）", fr: "4 examens clés (tous les 1–2 ans >40)" },
  ex1: { en: "Eye Pressure (IOP)", "zh-TW": "1. 眼壓測量", id: "1. Tekanan Mata", ja: "1. 眼圧検査", fr: "1. Pression oculaire" },
  ex2: { en: "Dilated Optic Disc", "zh-TW": "2. 散瞳眼底（視神經盤）", id: "2. Cek Dilatasi Saraf", ja: "2. 散瞳眼底検査", fr: "2. Fond d'œil dilaté" },
  ex3: { en: "Visual Field Test", "zh-TW": "3. 視野檢查", id: "3. Tes Lapang Pandang", ja: "3. 視野検査", fr: "3. Champ visuel" },
  ex4: { en: "OCT Retinal Scan", "zh-TW": "4. OCT 光學斷層掃描", id: "4. Scan OCT Retina", ja: "4. OCT 断層スキャン", fr: "4. Scanner OCT" },

  // 11. treatments
  txTitle: { en: "Lost Vision Can't Return — Stop Progression Early", "zh-TW": "流失視力無法挽回，及早治療才能守住現況", id: "Penglihatan Hilang Tak Kembali — Cegah Makin Parah", ja: "失った視力は戻らない・早めの治療で進行を止める", fr: "La vue perdue ne revient pas : traiter tôt" },
  txG: { en: "Glaucoma", "zh-TW": "青光眼治療", id: "Glaukoma", ja: "緑内障の治療", fr: "Glaucome" },
  txG1: { en: "• Daily eye drops (never skip)", "zh-TW": "• 每天按時點降眼壓藥水", id: "• Obat tetes rutin harian", ja: "• 毎日の点眼薬を継続", fr: "• Collyres chaque jour" },
  txG2: { en: "• Laser (SLT / iridotomy)", "zh-TW": "• 雷射（SLT／虹膜穿孔）", id: "• Laser (SLT / iridotomi)", ja: "• レーザー治療", fr: "• Laser (SLT / iridotomie)" },
  txG3: { en: "• Drainage surgery if needed", "zh-TW": "• 必要時排水手術", id: "• Operasi bila perlu", ja: "• 必要に応じ手術", fr: "• Chirurgie si besoin" },
  txA: { en: "Wet AMD", "zh-TW": "濕性黃斑部病變", id: "AMD Basah", ja: "滲出型 黄斑変性", fr: "DMLA humide" },
  txA1: { en: "• Anti-VEGF eye injections", "zh-TW": "• 眼內抗血管新生注射", id: "• Suntikan anti-VEGF", ja: "• 抗VEGF眼内注射", fr: "• Injections anti-VEGF" },
  txA2: { en: "• Given on a repeat schedule", "zh-TW": "• 需依療程定期施打", id: "• Diberikan berkala", ja: "• くり返し継続", fr: "• Séances répétées" },
  txA3: { en: "• Early start saves center sight", "zh-TW": "• 越早治療越保住中心視力", id: "• Mulai cepat hasil terbaik", ja: "• 早期開始が大切", fr: "• Plus efficace tôt" },

  // 12. protect
  prTitle: { en: "Daily Habits to Protect Your Eyes", "zh-TW": "日常護眼六大關鍵", id: "Kebiasaan Harian Jaga Mata", ja: "毎日の目の保護ポイント", fr: "Réflexes quotidiens pour vos yeux" },
  pr1: { en: "🚭 Quit smoking (#1 for AMD)", "zh-TW": "🚭 戒菸（預防黃斑部最有效）", id: "🚭 Berhenti merokok (#1 AMD)", ja: "🚭 禁煙（黄斑変性予防の要）", fr: "🚭 Arrêter de fumer" },
  pr2: { en: "🥬 Leafy greens & fish", "zh-TW": "🥬 深綠蔬菜（葉黃素）與魚", id: "🥬 Sayur hijau tua & ikan", ja: "🥬 濃い緑の野菜と魚", fr: "🥬 Légumes verts et poisson" },
  pr3: { en: "🕶️ UV-blocking sunglasses", "zh-TW": "🕶️ 戴防 UV 太陽眼鏡", id: "🕶️ Kacamata hitam anti UV", ja: "🕶️ UVカットサングラス", fr: "🕶️ Lunettes anti-UV" },
  pr4: { en: "💊 Drops + blood sugar & BP", "zh-TW": "💊 規律點藥・穩控血糖血壓", id: "💊 Obat rutin・gula & tensi", ja: "💊 点眼継続・血糖と血圧", fr: "💊 Collyres・glycémie & tension" },
  prNote: { en: "AREDS2: only for intermediate/advanced AMD per doctor · 20-20-20 rule: screen comfort, not prevention", "zh-TW": "AREDS2 僅中晚期依醫囑使用・20-20-20 法則舒緩疲勞，無法取代檢查", id: "AREDS2: khusus AMD sedang-lanjut atas saran dokter · 20-20-20: nyaman di layar", ja: "AREDS2は中等度以上で医師と相談・20-20-20は疲れ対策", fr: "AREDS2 : sur avis médical · 20-20-20 : confort écran uniquement" },
};

const tr = (k, l) => (T[k] && (T[k][l] || T[k].en)) || k;

const wrap = (inner) =>
  '<svg class="eye-svg" viewBox="0 0 380 185" xmlns="http://www.w3.org/2000/svg" role="img">' +
  "<style>" +
  ".eye-svg{width:100%;height:auto;display:block;border-radius:10px;background:linear-gradient(180deg,#082032,#0b1726)}" +
  ".eye-svg .et{fill:#e0f2fe;font:700 11px system-ui,sans-serif}" +
  ".eye-svg .es{fill:#94a3b8;font:500 9.5px system-ui,sans-serif}" +
  ".eye-svg .el{fill:#bae6fd;font:600 9.5px system-ui,sans-serif}" +
  ".eye-svg .eb{fill:rgba(14,116,144,.22);stroke:rgba(56,189,248,.45);stroke-width:1}" +
  ".eye-svg .ew{fill:rgba(225,29,72,.18);stroke:rgba(251,113,133,.65);stroke-width:1.1}" +
  ".eye-svg .ea{fill:rgba(245,158,11,.16);stroke:rgba(251,191,36,.6);stroke-width:1}" +
  "</style>" + inner + "</svg>";

export function eyeSvg(art, l = "en") {
  if (art === "anatomy") {
    return wrap(
      `<text x="190" y="18" text-anchor="middle" class="et">${tr("camTitle", l)}</text>
      <defs><radialGradient id="eyeg" cx="45%" cy="50%" r="55%"><stop offset="0%" stop-color="#0e7490" stop-opacity=".28"/><stop offset="100%" stop-color="#082f49" stop-opacity=".7"/></radialGradient></defs>
      <!-- incoming light -->
      <line x1="20" y1="74" x2="105" y2="96" stroke="#fde047" stroke-width="1.6" stroke-dasharray="4 3"/>
      <line x1="20" y1="98" x2="105" y2="98" stroke="#fde047" stroke-width="1.6" stroke-dasharray="4 3"/>
      <line x1="20" y1="122" x2="105" y2="100" stroke="#fde047" stroke-width="1.6" stroke-dasharray="4 3"/>
      <text x="38" y="64" class="el" fill="#fde047">${tr("light", l)}</text>
      <!-- globe -->
      <circle cx="195" cy="98" r="56" fill="url(#eyeg)" stroke="#e2e8f0" stroke-width="3"/>
      <!-- cornea bulge -->
      <path d="M148 68 Q122 98 148 128" fill="rgba(186,230,253,.22)" stroke="#7dd3fc" stroke-width="2.5"/>
      <!-- iris -->
      <line x1="150" y1="70" x2="150" y2="86" stroke="#0ea5e9" stroke-width="4" stroke-linecap="round"/>
      <line x1="150" y1="110" x2="150" y2="126" stroke="#0ea5e9" stroke-width="4" stroke-linecap="round"/>
      <!-- lens -->
      <ellipse cx="163" cy="98" rx="7" ry="18" fill="rgba(224,242,254,.55)" stroke="#bae6fd" stroke-width="1.5"/>
      <!-- focused rays -->
      <line x1="168" y1="84" x2="246" y2="98" stroke="#fde047" stroke-width="1.3" opacity=".85"/>
      <line x1="168" y1="112" x2="246" y2="98" stroke="#fde047" stroke-width="1.3" opacity=".85"/>
      <!-- retina inner arc -->
      <path d="M180 46 A52 52 0 1 1 180 150" fill="none" stroke="#fb923c" stroke-width="3"/>
      <!-- macula dot -->
      <circle cx="246" cy="98" r="5.5" fill="#facc15" stroke="#fff" stroke-width="1"/>
      <!-- optic nerve -->
      <path d="M245 112 L315 128 L312 140 L240 123 Z" fill="#fef08a" opacity=".85"/>
      <!-- labels -->
      <text x="116" y="50" text-anchor="end" class="el">${tr("cornea", l)}</text>
      <line x1="119" y1="48" x2="138" y2="75" stroke="#7dd3fc" stroke-width=".9"/>
      <text x="163" y="168" text-anchor="middle" class="el">${tr("lens", l)}</text>
      <line x1="163" y1="156" x2="163" y2="117" stroke="#bae6fd" stroke-width=".9"/>
      <text x="274" y="50" class="el" fill="#fdba74">${tr("retina", l)}</text>
      <line x1="270" y1="48" x2="236" y2="68" stroke="#fb923c" stroke-width=".9"/>
      <text x="274" y="96" class="el" fill="#fde047">${tr("macula", l)}</text>
      <line x1="270" y1="94" x2="252" y2="98" stroke="#facc15" stroke-width=".9"/>
      <text x="274" y="156" class="el" fill="#fef08a">${tr("optic", l)}</text>`
    );
  }

  if (art === "pressure") {
    return wrap(
      `<text x="190" y="18" text-anchor="middle" class="et">${tr("pTitle", l)}</text>
      <!-- Left: open drain -->
      <rect x="14" y="28" width="168" height="120" rx="10" class="eb"/>
      <text x="98" y="45" text-anchor="middle" class="el" fill="#5eead4">${tr("pFlow", l)}</text>
      <circle cx="98" cy="94" r="34" fill="rgba(20,184,166,.16)" stroke="#5eead4" stroke-width="2"/>
      <path d="M74 86 Q86 72 104 78" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="4 3"/>
      <path d="M74 102 Q86 116 104 110" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="4 3"/>
      <circle cx="72" cy="79" r="3.5" fill="#2dd4bf"/><circle cx="72" cy="109" r="3.5" fill="#2dd4bf"/>
      <text x="98" y="140" text-anchor="middle" class="es">${tr("pNorm", l)}</text>
      <!-- Right: clogged drain -->
      <rect x="198" y="28" width="168" height="120" rx="10" class="ew"/>
      <text x="282" y="45" text-anchor="middle" class="el" fill="#fda4af">${tr("pClog", l)}</text>
      <circle cx="282" cy="94" r="34" fill="rgba(244,63,94,.2)" stroke="#fb7185" stroke-width="2.4"/>
      <text x="257" y="83" class="et" fill="#fb7185">✕</text><text x="257" y="113" class="et" fill="#fb7185">✕</text>
      <path d="M276 94 L308 94" stroke="#f43f5e" stroke-width="2.5"/><polygon points="313,94 304,89 304,99" fill="#f43f5e"/>
      <rect x="315" y="86" width="22" height="16" rx="4" fill="#fde047" opacity=".85"/>
      <text x="282" y="140" text-anchor="middle" class="es" fill="#fda4af">&gt;21 mmHg</text>
      <text x="190" y="170" text-anchor="middle" class="es">${tr("pNorm", l)}</text>`
    );
  }

  if (art === "macula_vs_periph") {
    return wrap(
      `<text x="190" y="18" text-anchor="middle" class="et">${tr("mTitle", l)}</text>
      <rect x="14" y="28" width="168" height="142" rx="10" class="ea"/>
      <text x="98" y="46" text-anchor="middle" class="el" fill="#fde68a">${tr("mCenter", l)}</text>
      <circle cx="98" cy="96" r="36" fill="rgba(15,23,42,.55)" stroke="#475569" stroke-width="1"/>
      <circle cx="98" cy="96" r="18" fill="rgba(250,204,21,.22)" stroke="#facc15" stroke-width="2.2"/>
      <text x="98" y="100" text-anchor="middle" class="et" fill="#fef08a">Aa</text>
      <text x="98" y="154" text-anchor="middle" class="es">${tr("mCenterSub", l)}</text>

      <rect x="198" y="28" width="168" height="142" rx="10" class="eb"/>
      <text x="282" y="46" text-anchor="middle" class="el" fill="#7dd3fc">${tr("mSide", l)}</text>
      <circle cx="282" cy="96" r="36" fill="rgba(56,189,248,.22)" stroke="#38bdf8" stroke-width="2.2"/>
      <circle cx="282" cy="96" r="16" fill="rgba(15,23,42,.75)" stroke="#475569" stroke-width="1" stroke-dasharray="3 2"/>
      <text x="255" y="100" text-anchor="middle" class="es" fill="#bae6fd">◀</text>
      <text x="309" y="100" text-anchor="middle" class="es" fill="#bae6fd">▶</text>
      <text x="282" y="154" text-anchor="middle" class="es">${tr("mSideSub", l)}</text>`
    );
  }

  if (art === "glaucoma_open") {
    return wrap(
      `<text x="190" y="18" text-anchor="middle" class="et">${tr("gTitle", l)}</text>
      <!-- Left: normal view -->
      <rect x="18" y="30" width="158" height="110" rx="8" fill="#0f3460" stroke="#38bdf8" stroke-width="1.2"/>
      <rect x="18" y="96" width="158" height="44" rx="4" fill="#1e3a5f"/>
      <circle cx="48" cy="64" r="10" fill="#fde047" opacity=".8"/>
      <rect x="34" y="84" width="16" height="32" rx="2" fill="#34d399"/><rect x="142" y="80" width="18" height="36" rx="2" fill="#60a5fa"/>
      <circle cx="97" cy="84" r="11" fill="#f8fafc"/><rect x="85" y="97" width="24" height="26" rx="6" fill="#38bdf8"/>
      <text x="97" y="154" text-anchor="middle" class="el">${tr("gNorm", l)}</text>

      <!-- Right: tunnel vision -->
      <defs><radialGradient id="tun" cx="50%" cy="50%" r="52%"><stop offset="0%" stop-color="#000" stop-opacity="0"/><stop offset="46%" stop-color="#020617" stop-opacity=".18"/><stop offset="70%" stop-color="#020617" stop-opacity=".92"/><stop offset="100%" stop-color="#020617" stop-opacity="1"/></radialGradient></defs>
      <rect x="204" y="30" width="158" height="110" rx="8" fill="#0f3460" stroke="#fb7185" stroke-width="1.4"/>
      <rect x="204" y="96" width="158" height="44" rx="4" fill="#1e3a5f"/>
      <circle cx="234" cy="64" r="10" fill="#fde047" opacity=".8"/>
      <rect x="220" y="84" width="16" height="32" rx="2" fill="#34d399"/><rect x="328" y="80" width="18" height="36" rx="2" fill="#60a5fa"/>
      <circle cx="283" cy="84" r="11" fill="#f8fafc"/><rect x="271" y="97" width="24" height="26" rx="6" fill="#38bdf8"/>
      <rect x="204" y="30" width="158" height="110" rx="8" fill="url(#tun)"/>
      <text x="283" y="154" text-anchor="middle" class="el" fill="#fda4af">${tr("gTun", l)}</text>
      <text x="190" y="174" text-anchor="middle" class="es">${tr("gFoot", l)}</text>`
    );
  }

  if (art === "glaucoma_acute") {
    return wrap(
      `<rect x="12" y="10" width="356" height="165" rx="12" class="ew"/>
      <text x="190" y="32" text-anchor="middle" class="et" fill="#fecdd3">${tr("acTitle", l)}</text>
      <!-- halo icon -->
      <circle cx="72" cy="96" r="28" fill="none" stroke="#f43f5e" stroke-width="3" opacity=".6"/>
      <circle cx="72" cy="96" r="21" fill="none" stroke="#facc15" stroke-width="2.5" opacity=".75"/>
      <circle cx="72" cy="96" r="14" fill="none" stroke="#38bdf8" stroke-width="2" opacity=".8"/>
      <circle cx="72" cy="96" r="7" fill="#fff"/>
      <!-- 3 warning pills -->
      <rect x="124" y="48" width="228" height="26" rx="7" fill="rgba(15,23,42,.65)" stroke="rgba(251,113,133,.5)"/>
      <text x="136" y="65" class="el" fill="#fecdd3">1. ${tr("ac1", l)}</text>
      <rect x="124" y="81" width="228" height="26" rx="7" fill="rgba(15,23,42,.65)" stroke="rgba(251,113,133,.5)"/>
      <text x="136" y="98" class="el" fill="#fde68a">2. ${tr("ac2", l)}</text>
      <rect x="124" y="114" width="228" height="26" rx="7" fill="rgba(15,23,42,.65)" stroke="rgba(251,113,133,.5)"/>
      <text x="136" y="131" class="el" fill="#fecdd3">3. ${tr("ac3", l)}</text>
      <text x="190" y="162" text-anchor="middle" class="es" fill="#fda4af">${tr("acRisk", l)}</text>`
    );
  }

  if (art === "glaucoma_risk") {
    return wrap(
      `<text x="190" y="20" text-anchor="middle" class="et">${tr("rkTitle", l)}</text>
      <rect x="16" y="32" width="168" height="36" rx="8" class="eb"/><text x="100" y="54" text-anchor="middle" class="el">🎂 ${tr("rk1", l)}</text>
      <rect x="196" y="32" width="168" height="36" rx="8" class="eb"/><text x="280" y="54" text-anchor="middle" class="el">👨‍👩‍👧 ${tr("rk2", l)}</text>
      <rect x="16" y="76" width="168" height="36" rx="8" class="eb"/><text x="100" y="98" text-anchor="middle" class="el">👓 ${tr("rk3", l)}</text>
      <rect x="196" y="76" width="168" height="36" rx="8" class="eb"/><text x="280" y="98" text-anchor="middle" class="el">💧 ${tr("rk4", l)}</text>
      <rect x="16" y="124" width="348" height="46" rx="9" class="ea"/>
      <text x="190" y="151" text-anchor="middle" class="el" fill="#fde68a">${tr("rkNtg", l)}</text>`
    );
  }

  if (art === "amd_types") {
    return wrap(
      `<text x="190" y="18" text-anchor="middle" class="et">${tr("amdTitle", l)}</text>
      <!-- Left: Dry vs Wet boxes -->
      <rect x="14" y="28" width="164" height="58" rx="8" class="ea"/>
      <text x="96" y="48" text-anchor="middle" class="el" fill="#fde68a">${tr("amdDry", l)}</text>
      <circle cx="50" cy="68" r="3" fill="#facc15"/><circle cx="62" cy="72" r="2.5" fill="#facc15"/><circle cx="74" cy="67" r="3" fill="#facc15"/>
      <text x="122" y="72" text-anchor="middle" class="es">${tr("amdDryS", l)}</text>

      <rect x="14" y="94" width="164" height="58" rx="8" class="ew"/>
      <text x="96" y="114" text-anchor="middle" class="el" fill="#fda4af">${tr("amdWet", l)}</text>
      <path d="M36 138 Q48 126 60 136 T82 132" fill="none" stroke="#f43f5e" stroke-width="2.2"/>
      <text x="126" y="138" text-anchor="middle" class="es" fill="#fecdd3">${tr("amdWetS", l)}</text>

      <!-- Right: Simulated AMD wavy + central smudge -->
      <rect x="196" y="28" width="170" height="124" rx="9" fill="#0f172a" stroke="#f59e0b" stroke-width="1.3"/>
      <path d="M214 52 Q281 44 348 52 M214 72 Q265 82 281 72 T348 72 M214 92 Q262 78 281 94 T348 92 M214 112 Q265 124 281 112 T348 112 M214 132 Q281 128 348 132" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
      <path d="M235 38 Q232 90 235 142 M258 38 Q266 90 258 142 M281 38 Q272 90 281 142 M304 38 Q312 90 304 142 M327 38 Q324 90 327 142" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
      <defs><radialGradient id="smudge"><stop offset="0%" stop-color="#020617" stop-opacity=".95"/><stop offset="65%" stop-color="#1e293b" stop-opacity=".75"/><stop offset="100%" stop-color="#1e293b" stop-opacity="0"/></radialGradient></defs>
      <circle cx="281" cy="90" r="28" fill="url(#smudge)"/>
      <text x="190" y="172" text-anchor="middle" class="es">${tr("amdSim", l)}</text>`
    );
  }

  if (art === "amsler") {
    let lines = "";
    for (let i = 0; i <= 8; i++) {
      const p = 24 + i * 16;
      lines += `<line x1="${p}" y1="30" x2="${p}" y2="158" stroke="#334155" stroke-width="1"/>`;
      const y = 30 + i * 16;
      lines += `<line x1="24" y1="${y}" x2="152" y2="${y}" stroke="#334155" stroke-width="1"/>`;
    }
    return wrap(
      `<text x="190" y="18" text-anchor="middle" class="et">${tr("amTitle", l)}</text>
      <rect x="24" y="30" width="128" height="128" fill="#f8fafc" stroke="#38bdf8" stroke-width="1.6"/>
      ${lines}
      <circle cx="88" cy="94" r="4" fill="#0f172a"/>
      <rect x="174" y="36" width="190" height="32" rx="8" class="eb"/><text x="186" y="56" class="el">${tr("am1", l)}</text>
      <rect x="174" y="78" width="190" height="32" rx="8" class="eb"/><text x="186" y="98" class="el">${tr("am2", l)}</text>
      <rect x="174" y="120" width="190" height="32" rx="8" class="ea"/><text x="186" y="140" class="el" fill="#fde68a">${tr("am3", l)}</text>`
    );
  }

  if (art === "diabetic_ret") {
    return wrap(
      `<text x="190" y="20" text-anchor="middle" class="et">${tr("drTitle", l)}</text>
      <rect x="18" y="42" width="100" height="72" rx="10" class="ea"/>
      <text x="68" y="72" text-anchor="middle" class="et" fill="#fde68a">🩸</text>
      <text x="68" y="96" text-anchor="middle" class="el">${tr("dr1", l)}</text>
      <text x="131" y="82" text-anchor="middle" class="et" fill="#38bdf8">→</text>
      <rect x="144" y="42" width="100" height="72" rx="10" class="ew"/>
      <path d="M166 72 Q194 58 222 76" fill="none" stroke="#f43f5e" stroke-width="2.2"/>
      <circle cx="192" cy="70" r="3" fill="#fb7185"/><circle cx="206" cy="77" r="2.5" fill="#fb7185"/>
      <text x="194" y="98" text-anchor="middle" class="el" fill="#fecdd3">${tr("dr2", l)}</text>
      <text x="257" y="82" text-anchor="middle" class="et" fill="#38bdf8">→</text>
      <rect x="270" y="42" width="96" height="72" rx="10" class="eb"/>
      <text x="318" y="72" text-anchor="middle" class="et">📅 1×</text>
      <text x="318" y="96" text-anchor="middle" class="el">${tr("dr3", l)}</text>
      <text x="190" y="150" text-anchor="middle" class="es">${tr("drFoot", l)}</text>`
    );
  }

  if (art === "exams") {
    return wrap(
      `<text x="190" y="20" text-anchor="middle" class="et">${tr("exTitle", l)}</text>
      <rect x="18" y="34" width="166" height="58" rx="9" class="eb"/><text x="101" y="68" text-anchor="middle" class="el">💨 ${tr("ex1", l)}</text>
      <rect x="196" y="34" width="166" height="58" rx="9" class="eb"/><text x="279" y="68" text-anchor="middle" class="el">🔦 ${tr("ex2", l)}</text>
      <rect x="18" y="106" width="166" height="58" rx="9" class="eb"/><text x="101" y="140" text-anchor="middle" class="el">🎯 ${tr("ex3", l)}</text>
      <rect x="196" y="106" width="166" height="58" rx="9" class="eb"/><text x="279" y="140" text-anchor="middle" class="el">📊 ${tr("ex4", l)}</text>`
    );
  }

  if (art === "treatments") {
    return wrap(
      `<text x="190" y="18" text-anchor="middle" class="et" fill="#fde68a">${tr("txTitle", l)}</text>
      <rect x="14" y="30" width="170" height="140" rx="10" class="eb"/>
      <text x="99" y="52" text-anchor="middle" class="et" fill="#7dd3fc">${tr("txG", l)}</text>
      <text x="26" y="80" class="el">${tr("txG1", l)}</text>
      <text x="26" y="110" class="el">${tr("txG2", l)}</text>
      <text x="26" y="140" class="el">${tr("txG3", l)}</text>

      <rect x="196" y="30" width="170" height="140" rx="10" class="ea"/>
      <text x="281" y="52" text-anchor="middle" class="et" fill="#fde68a">${tr("txA", l)}</text>
      <text x="208" y="80" class="el">${tr("txA1", l)}</text>
      <text x="208" y="110" class="el">${tr("txA2", l)}</text>
      <text x="208" y="140" class="el">${tr("txA3", l)}</text>`
    );
  }

  // protect
  return wrap(
    `<text x="190" y="20" text-anchor="middle" class="et">${tr("prTitle", l)}</text>
    <rect x="16" y="32" width="168" height="44" rx="8" class="eb"/><text x="100" y="58" text-anchor="middle" class="el">${tr("pr1", l)}</text>
    <rect x="196" y="32" width="168" height="44" rx="8" class="eb"/><text x="280" y="58" text-anchor="middle" class="el">${tr("pr2", l)}</text>
    <rect x="16" y="84" width="168" height="44" rx="8" class="eb"/><text x="100" y="110" text-anchor="middle" class="el">${tr("pr3", l)}</text>
    <rect x="196" y="84" width="168" height="44" rx="8" class="eb"/><text x="280" y="110" text-anchor="middle" class="el">${tr("pr4", l)}</text>
    <text x="190" y="156" text-anchor="middle" class="es">${tr("prNote", l)}</text>`
  );
}
