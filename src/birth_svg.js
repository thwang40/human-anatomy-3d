// 12 animated, localized SVG diagrams for Natural Birth vs C-section.
// ALL CSS rules are strictly scoped to .birth-svg so they never affect launcher buttons.

const T = {
  // Step 1
  uTitle: { "zh-TW": "子宮像有彈性的強力肌肉袋", en: "Uterus: Elastic Muscular Sac", id: "Rahim: Kantong Otot Elastis", ja: "風船のように広がる子宮", fr: "Utérus : sac musculaire élastique" },
  before: { "zh-TW": "懷孕前（小梨大小）", en: "Before (pear-sized)", id: "Sebelum (sebesar pir)", ja: "妊娠前（梨ほど）", fr: "Avant (taille poire)" },
  fullTerm: { "zh-TW": "足月（包覆寶寶＋羊水）", en: "Full term (baby + fluid)", id: "Cukup bulan (bayi + ketuban)", ja: "満期（赤ちゃん＋羊水）", fr: "À terme (bébé + liquide)" },
  // Step 2
  pTitle: { "zh-TW": "胎盤＝生命補給站", en: "Placenta = Baby's Lifeline", id: "Plasenta = Jalur Hidup Bayi", ja: "胎盤＝命の補給ステーション", fr: "Placenta = ligne de vie" },
  mom: { "zh-TW": "媽媽血流", en: "Mother's blood", id: "Darah ibu", ja: "母の血流", fr: "Sang maternel" },
  o2: { "zh-TW": "氧氣＋營養 →", en: "O₂ + Nutrients →", id: "O₂ + Nutrisi →", ja: "酸素＋栄養 →", fr: "O₂ + Nutriments →" },
  waste: { "zh-TW": "← 代謝廢物", en: "← Waste out", id: "← Sisa keluar", ja: "← 老廃物", fr: "← Déchets" },
  baby: { "zh-TW": "寶寶", en: "Baby", id: "Bayi", ja: "赤ちゃん", fr: "Bébé" },
  // Step 3
  cTitle: { "zh-TW": "子宮頸慢慢開到 10 公分", en: "Cervix Dilating to 10 cm", id: "Bukaan Leher Rahim ke 10 cm", ja: "子宮口が10cmまで開く", fr: "Dilatation du col jusqu'à 10 cm" },
  closed: { "zh-TW": "閉合", en: "Closed", id: "Tutup", ja: "閉鎖", fr: "Fermé" },
  open10: { "zh-TW": "全開 10 cm", en: "Full 10 cm", id: "Penuh 10 cm", ja: "全開 10 cm", fr: "Complet 10 cm" },
  // Step 4
  sTitle: { "zh-TW": "三大產兆：什麼時候去醫院？", en: "3 Labor Signs: When to Go?", id: "3 Tanda Lahiran: Kapan ke RS?", ja: "お産の3サイン・受診目安", fr: "3 signes : quand partir ?" },
  show: { "zh-TW": "見紅", en: "Bloody show", id: "Flek lendir", ja: "おしるし", fr: "Bouchon" },
  showSub: { "zh-TW": "先觀察", en: "Watch first", id: "Pantau dulu", ja: "様子見", fr: "Observer" },
  water: { "zh-TW": "破水", en: "Water breaks", id: "Ketuban pecah", ja: "破水", fr: "Perte eaux" },
  waterSub: { "zh-TW": "立刻就醫！", en: "Go now!", id: "Langsung RS!", ja: "すぐ病院へ！", fr: "Urgent !" },
  cont: { "zh-TW": "規律宮縮", en: "Regular pains", id: "Kontraksi rutin", ja: "規則的陣痛", fr: "Contractions" },
  contSub: { "zh-TW": "約每 5 分鐘", en: "~Every 5 min", id: "~Tiap 5 mnt", ja: "約5分おき", fr: "~Toutes 5 min" },
  // Step 5
  stTitle: { "zh-TW": "自然產三階段", en: "3 Stages of Natural Birth", id: "3 Tahap Lahir Normal", ja: "自然分娩の3段階", fr: "3 phases de l'accouchement" },
  st1: { "zh-TW": "1. 開指 10 cm", en: "1. Dilate 10cm", id: "1. Buka 10cm", ja: "1. 開口 10cm", fr: "1. Dilatation" },
  st2: { "zh-TW": "2. 旋轉滑出", en: "2. Rotate & push", id: "2. Mutar & lahir", ja: "2. 回転・誕生", fr: "2. Poussée" },
  st3: { "zh-TW": "3. 排出胎盤", en: "3. Placenta out", id: "3. Plasenta keluar", ja: "3. 胎盤娩出", fr: "3. Délivrance" },
  // Step 6
  epTitle: { "zh-TW": "無痛分娩與自然產優勢", en: "Epidural & Vaginal Birth Pros", id: "Epidural & Plus Lahir Normal", ja: "無痛分娩と自然分娩の利点", fr: "Péridurale & atouts voie basse" },
  epi: { "zh-TW": "背部細管減痛", en: "Back catheter", id: "Selang punggung", ja: "背中から減痛", fr: "Cathéter dos" },
  epiSub: { "zh-TW": "清醒配合用力", en: "Awake to push", id: "Sadar mengejan", ja: "意識あり", fr: "Éveillée" },
  pro1: { "zh-TW": "✓ 媽媽恢復快", en: "✓ Faster recovery", id: "✓ Cepat pulih", ja: "✓ 回復が早い", fr: "✓ Récup. rapide" },
  pro2: { "zh-TW": "✓ 擠出肺部液體", en: "✓ Lung squeeze", id: "✓ Paru bersih", ja: "✓ 肺の水排出", fr: "✓ Poumons aidés" },
  pro3: { "zh-TW": "✓ 獲得有益菌群", en: "✓ Good microbes", id: "✓ Bakteri baik", ja: "✓ 良い菌を獲得", fr: "✓ Bon microbiote" },
  // Step 7
  cwTitle: { "zh-TW": "剖腹產常見原因", en: "Common Reasons for C-section", id: "Alasan Umum Operasi Caesar", ja: "帝王切開の主な理由", fr: "Motifs fréquents de césarienne" },
  plan: { "zh-TW": "計畫性", en: "Planned", id: "Terencana", ja: "予定手術", fr: "Programmée" },
  planSub: { "zh-TW": "臀位・前置胎盤・前胎剖腹", en: "Breech · Previa · Prior C-sec", id: "Sungsang · Plasenta · Riwayat", ja: "逆子・前置胎盤・既往", fr: "Siège · Praevia · Antécédent" },
  emer: { "zh-TW": "緊急性", en: "Emergency", id: "Darurat", ja: "緊急手術", fr: "Urgence" },
  emerSub: { "zh-TW": "胎兒窘迫・產程遲滯", en: "Fetal distress · Stalled labor", id: "Gawat janin · Bukaan macet", ja: "胎児機能不全・進行停止", fr: "Souffrance fœtale · Stagnation" },
  // Step 8
  csTitle: { "zh-TW": "剖腹產：低位橫切（約 1 小時）", en: "C-section: Low Bikini Cut (~1 hr)", id: "Caesar: Sayatan Bikini (~1 jam)", ja: "帝王切開：横切開（約1時間）", fr: "Césarienne : incision basse (~1 h)" },
  spinal: { "zh-TW": "半身麻醉・清醒", en: "Spinal · Awake", id: "Bius separuh · Sadar", ja: "下半身麻酔・意識あり", fr: "Rachi · Éveillée" },
  bikini: { "zh-TW": "比基尼線橫切", en: "Low bikini cut", id: "Sayatan bikini", ja: "ビキニライン", fr: "Ligne bikini" },
  mins: { "zh-TW": "數分鐘抱出寶寶", en: "Baby out in mins", id: "Bayi keluar bbrp mnt", ja: "数分で誕生", fr: "Bébé en qq min" },
  // Step 9
  rkTitle: { "zh-TW": "剖腹產需留意的風險", en: "C-section Risks to Know", id: "Risiko Operasi Caesar", ja: "帝王切開の注意点", fr: "Risques à connaître" },
  rk1: { "zh-TW": "出血量較多", en: "More bleeding", id: "Perdarahan", ja: "出血量増", fr: "Saignement" },
  rk2: { "zh-TW": "傷口／子宮感染", en: "Infection", id: "Infeksi luka", ja: "感染リスク", fr: "Infection" },
  rk3: { "zh-TW": "下肢血栓風險", en: "Blood clots", id: "Gumpalan darah", ja: "血栓リスク", fr: "Caillots" },
  rk4: { "zh-TW": "未來胎盤問題", en: "Future placenta", id: "Plasenta nanti", ja: "次回胎盤注意", fr: "Placenta futur" },
  // Step 10
  cpTitle: { "zh-TW": "台灣常見比較：自然產 vs 剖腹產", en: "Typical Comparison (Taiwan)", id: "Perbandingan Umum (Taiwan)", ja: "比較：自然分娩 vs 帝王切開", fr: "Comparaison (Taïwan)" },
  nat: { "zh-TW": "自然產", en: "Natural", id: "Normal", ja: "自然分娩", fr: "Voie basse" },
  csc: { "zh-TW": "剖腹產", en: "C-section", id: "Caesar", ja: "帝王切開", fr: "Césarienne" },
  stayN: { "zh-TW": "住院約 3 天", en: "~3 days stay", id: "Rawat ~3 hari", ja: "入院 約3日", fr: "Séjour ~3 j" },
  stayC: { "zh-TW": "住院約 5–6 天", en: "~5–6 days stay", id: "Rawat ~5–6 hari", ja: "入院 約5〜6日", fr: "Séjour ~5–6 j" },
  recN: { "zh-TW": "2–4 週輕鬆", en: "2–4 wk easier", id: "2–4 mgg enak", ja: "2〜4週で楽に", fr: "2–4 sem mieux" },
  recC: { "zh-TW": "恢復約 6 週", en: "~6 wk recovery", id: "Pulih ~6 mgg", ja: "回復 約6週", fr: "Récup. ~6 sem" },
  // Step 11
  vcTitle: { "zh-TW": "VBAC 討論與產後三保養", en: "VBAC & 3 Postpartum Habits", id: "VBAC & 3 Perawatan Nifas", ja: "VBACと産後の3ケア", fr: "AVAC & 3 gestes post-partum" },
  walk: { "zh-TW": "早點慢走防血栓", en: "Walk early", id: "Jalan pelan", ja: "早めの歩行", fr: "Marche douce" },
  kegel: { "zh-TW": "凱格爾練骨盆底", en: "Kegel exercises", id: "Senam Kegel", ja: "骨盤底筋体操", fr: "Périnée (Kegel)" },
  wound: { "zh-TW": "傷口乾燥清潔", en: "Clean dry wound", id: "Jaga luka kering", ja: "傷を清潔に", fr: "Plaie propre" },
  // Step 12
  wnTitle: { "zh-TW": "產後警訊：有這些立刻就醫", en: "Postpartum Warning Signs", id: "Tanda Bahaya Habis Lahiran", ja: "産後の受診サイン", fr: "Signes d'alerte post-partum" },
  w1: { "zh-TW": "大量出血", en: "Heavy bleeding", id: "Darah banyak", ja: "大量出血", fr: "Saignement fort" },
  w2: { "zh-TW": "發燒／傷口紅腫", en: "Fever / red cut", id: "Demam / bengkak", ja: "発熱・傷の腫れ", fr: "Fièvre / rougeur" },
  w3: { "zh-TW": "單側小腿腫痛", en: "Calf swelling", id: "Betis bengkak", ja: "片足の腫れ", fr: "Mollet gonflé" },
  w4: { "zh-TW": "持續情緒低落", en: "Low mood >2wk", id: "Sedih >2 mgg", ja: "気分の落込み", fr: "Tristesse >2 sem" },
  safeMsg: { "zh-TW": "與醫師討論，母嬰平安第一 ♥", en: "Discuss with doctor — Safety first ♥", id: "Diskusi dokter — Ibu & bayi aman ♥", ja: "医師と相談・母子の安全第一 ♥", fr: "Avec votre médecin — Sécurité d'abord ♥" },
};

const tr = (k, l) => T[k]?.[l] || T[k]?.en || "";

const CSS = `<style>
.birth-svg{width:100%;height:auto;display:block;border-radius:10px;background:#101420;font-family:system-ui,-apple-system,sans-serif}
.birth-svg text{fill:#f1f5f9;font-size:11px}
.birth-svg .ttl{font-size:12.5px;font-weight:700;fill:#fda4af}
.birth-svg .sub{font-size:9.8px;fill:#cbd5e1}
.birth-svg .acc{fill:#fb7185;font-weight:700}
.birth-svg .ok{fill:#5eead4;font-weight:700}
.birth-svg .warn{fill:#fbbf24;font-weight:700}
@keyframes brPulse{0%,100%{opacity:.55;transform:scale(1)}50%{opacity:1;transform:scale(1.04)}}
@keyframes brFlow{0%{stroke-dashoffset:24}100%{stroke-dashoffset:0}}
@keyframes brDesc{0%{transform:translateY(-8px)}50%{transform:translateY(8px)}100%{transform:translateY(-8px)}}
.birth-svg .pulse{transform-box:fill-box;transform-origin:center;animation:brPulse 2.4s ease-in-out infinite}
.birth-svg .flow{stroke-dasharray:6 6;animation:brFlow 1.6s linear infinite}
.birth-svg .desc{animation:brDesc 3.2s ease-in-out infinite}
</style>`;

export function birthSvg(key, lang = "en") {
  const t = (k) => tr(k, lang);
  let body = "";

  if (key === "uterus") {
    body = `
      <text x="190" y="20" text-anchor="middle" class="ttl">${t("uTitle")}</text>
      <rect x="26" y="34" width="136" height="132" rx="10" fill="#182032" stroke="#334155"/>
      <ellipse cx="94" cy="96" rx="16" ry="22" fill="#f43f5e" opacity=".75"/>
      <text x="94" y="152" text-anchor="middle" class="sub">${t("before")}</text>
      <path d="M170 100 L198 100" stroke="#fda4af" stroke-width="2.5" class="flow"/>
      <polygon points="198,95 208,100 198,105" fill="#fda4af"/>
      <rect x="216" y="34" width="138" height="132" rx="10" fill="#182032" stroke="#fb7185"/>
      <ellipse cx="285" cy="96" rx="46" ry="48" fill="#fb7185" fill-opacity=".28" stroke="#fb7185" stroke-width="2.5" class="pulse"/>
      <circle cx="285" cy="116" r="14" fill="#fde68a" opacity=".9"/>
      <ellipse cx="286" cy="85" rx="18" ry="22" fill="#fed7aa" opacity=".88"/>
      <text x="285" y="155" text-anchor="middle" class="sub">${t("fullTerm")}</text>`;
  } else if (key === "placenta") {
    body = `
      <text x="190" y="20" text-anchor="middle" class="ttl">${t("pTitle")}</text>
      <rect x="24" y="42" width="84" height="114" rx="10" fill="#3b1d2e" stroke="#fb7185"/>
      <text x="66" y="102" text-anchor="middle" font-weight="700">${t("mom")}</text>
      <ellipse cx="152" cy="99" rx="26" ry="44" fill="#e11d48" fill-opacity=".65" stroke="#fda4af" stroke-width="2" class="pulse"/>
      <path d="M178 88 C215 74, 232 108, 266 96" fill="none" stroke="#38bdf8" stroke-width="3.5" class="flow"/>
      <path d="M266 108 C232 120, 215 88, 178 104" fill="none" stroke="#f59e0b" stroke-width="2.5" class="flow"/>
      <text x="222" y="68" text-anchor="middle" class="ok">${t("o2")}</text>
      <text x="222" y="136" text-anchor="middle" class="warn">${t("waste")}</text>
      <circle cx="310" cy="99" r="36" fill="#292536" stroke="#fde68a" stroke-width="2"/>
      <text x="310" y="103" text-anchor="middle" font-weight="700">${t("baby")}</text>`;
  } else if (key === "cervix_pelvis") {
    body = `
      <text x="190" y="20" text-anchor="middle" class="ttl">${t("cTitle")}</text>
      <circle cx="62" cy="98" r="6" fill="none" stroke="#fda4af" stroke-width="3"/>
      <text x="62" y="148" text-anchor="middle" class="sub">${t("closed")}</text>
      <circle cx="136" cy="98" r="16" fill="none" stroke="#fda4af" stroke-width="3"/>
      <text x="136" y="148" text-anchor="middle" class="sub">3–4 cm</text>
      <circle cx="218" cy="98" r="26" fill="none" stroke="#fb7185" stroke-width="3"/>
      <text x="218" y="148" text-anchor="middle" class="sub">6–7 cm</text>
      <circle cx="312" cy="98" r="38" fill="#fb7185" fill-opacity=".2" stroke="#f43f5e" stroke-width="3.5" class="pulse"/>
      <text x="312" y="102" text-anchor="middle" class="acc">10 cm</text>
      <text x="312" y="152" text-anchor="middle" class="sub">${t("open10")}</text>`;
  } else if (key === "labor_signs") {
    body = `
      <text x="190" y="20" text-anchor="middle" class="ttl">${t("sTitle")}</text>
      <rect x="18" y="38" width="106" height="128" rx="10" fill="#182032" stroke="#64748b"/>
      <circle cx="71" cy="78" r="18" fill="#fb7185" opacity=".35"/>
      <text x="71" y="83" text-anchor="middle" font-size="16">🩸</text>
      <text x="71" y="118" text-anchor="middle" font-weight="700">${t("show")}</text>
      <text x="71" y="140" text-anchor="middle" class="sub">${t("showSub")}</text>

      <rect x="137" y="38" width="106" height="128" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2" class="pulse"/>
      <circle cx="190" cy="78" r="18" fill="#38bdf8" opacity=".3"/>
      <text x="190" y="83" text-anchor="middle" font-size="16">💧</text>
      <text x="190" y="118" text-anchor="middle" font-weight="700">${t("water")}</text>
      <text x="190" y="140" text-anchor="middle" class="warn">${t("waterSub")}</text>

      <rect x="256" y="38" width="106" height="128" rx="10" fill="#182032" stroke="#fb7185" stroke-width="2"/>
      <circle cx="309" cy="78" r="18" fill="#f43f5e" opacity=".3"/>
      <text x="309" y="83" text-anchor="middle" font-size="16">⏱️</text>
      <text x="309" y="118" text-anchor="middle" font-weight="700">${t("cont")}</text>
      <text x="309" y="140" text-anchor="middle" class="acc">${t("contSub")}</text>`;
  } else if (key === "stages_rotation") {
    body = `
      <text x="190" y="20" text-anchor="middle" class="ttl">${t("stTitle")}</text>
      <rect x="16" y="38" width="108" height="128" rx="10" fill="#182032" stroke="#fb7185"/>
      <circle cx="70" cy="84" r="22" fill="none" stroke="#fda4af" stroke-width="3" stroke-dasharray="5 3"/>
      <text x="70" y="88" text-anchor="middle" class="acc">10cm</text>
      <text x="70" y="140" text-anchor="middle" class="sub">${t("st1")}</text>

      <rect x="136" y="38" width="108" height="128" rx="10" fill="#182032" stroke="#fbbf24"/>
      <g class="desc">
        <ellipse cx="190" cy="72" rx="14" ry="18" fill="#fed7aa"/>
        <circle cx="190" cy="96" r="12" fill="#fde68a"/>
      </g>
      <path d="M190 112 L190 124" stroke="#fbbf24" stroke-width="2.5"/>
      <text x="190" y="144" text-anchor="middle" class="sub">${t("st2")}</text>

      <rect x="256" y="38" width="108" height="128" rx="10" fill="#182032" stroke="#5eead4"/>
      <ellipse cx="310" cy="88" rx="22" ry="15" fill="#e11d48" fill-opacity=".7" stroke="#fda4af"/>
      <text x="310" y="140" text-anchor="middle" class="sub">${t("st3")}</text>`;
  } else if (key === "epidural_pros") {
    body = `
      <text x="190" y="20" text-anchor="middle" class="ttl">${t("epTitle")}</text>
      <rect x="20" y="38" width="154" height="128" rx="10" fill="#182032" stroke="#38bdf8"/>
      <path d="M62 56 L62 142" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
      <path d="M110 100 L66 100" stroke="#38bdf8" stroke-width="3" class="flow"/>
      <text x="116" y="88" text-anchor="middle" font-weight="700">${t("epi")}</text>
      <text x="116" y="122" text-anchor="middle" class="sub">${t("epiSub")}</text>

      <rect x="190" y="38" width="170" height="128" rx="10" fill="#182032" stroke="#5eead4"/>
      <text x="206" y="72" class="ok">${t("pro1")}</text>
      <text x="206" y="104" class="ok">${t("pro2")}</text>
      <text x="206" y="136" class="ok">${t("pro3")}</text>`;
  } else if (key === "csec_when") {
    body = `
      <text x="190" y="20" text-anchor="middle" class="ttl">${t("cwTitle")}</text>
      <rect x="20" y="38" width="162" height="128" rx="10" fill="#182032" stroke="#38bdf8"/>
      <text x="101" y="66" text-anchor="middle" font-weight="700" fill="#38bdf8">${t("plan")}</text>
      <text x="101" y="102" text-anchor="middle" font-size="22">📅</text>
      <text x="101" y="142" text-anchor="middle" class="sub">${t("planSub")}</text>

      <rect x="198" y="38" width="162" height="128" rx="10" fill="#2b1724" stroke="#fb7185" stroke-width="2" class="pulse"/>
      <text x="279" y="66" text-anchor="middle" class="acc">${t("emer")}</text>
      <text x="279" y="102" text-anchor="middle" font-size="22">🚨</text>
      <text x="279" y="142" text-anchor="middle" class="sub">${t("emerSub")}</text>`;
  } else if (key === "csec_steps") {
    body = `
      <text x="190" y="20" text-anchor="middle" class="ttl">${t("csTitle")}</text>
      <ellipse cx="130" cy="102" rx="64" ry="52" fill="#2b2135" stroke="#fda4af" stroke-width="2"/>
      <line x1="92" y1="126" x2="168" y2="126" stroke="#fbbf24" stroke-width="4" stroke-dasharray="6 4" class="flow"/>
      <text x="130" y="146" text-anchor="middle" class="warn">${t("bikini")}</text>
      <rect x="214" y="42" width="146" height="48" rx="8" fill="#182032" stroke="#38bdf8"/>
      <text x="287" y="70" text-anchor="middle" font-weight="700">${t("spinal")}</text>
      <rect x="214" y="104" width="146" height="48" rx="8" fill="#182032" stroke="#5eead4"/>
      <text x="287" y="132" text-anchor="middle" class="ok">${t("mins")}</text>`;
  } else if (key === "csec_risks") {
    body = `
      <text x="190" y="20" text-anchor="middle" class="ttl">${t("rkTitle")}</text>
      <rect x="20" y="38" width="162" height="56" rx="9" fill="#2b1724" stroke="#fb7185"/>
      <text x="101" y="70" text-anchor="middle" font-weight="700">🩸 ${t("rk1")}</text>
      <rect x="198" y="38" width="162" height="56" rx="9" fill="#261f18" stroke="#fbbf24"/>
      <text x="279" y="70" text-anchor="middle" font-weight="700">🦠 ${t("rk2")}</text>
      <rect x="20" y="106" width="162" height="56" rx="9" fill="#1e2438" stroke="#38bdf8"/>
      <text x="101" y="138" text-anchor="middle" font-weight="700">🦵 ${t("rk3")}</text>
      <rect x="198" y="106" width="162" height="56" rx="9" fill="#261c33" stroke="#c084fc"/>
      <text x="279" y="138" text-anchor="middle" font-weight="700">🤰 ${t("rk4")}</text>`;
  } else if (key === "compare") {
    body = `
      <text x="190" y="20" text-anchor="middle" class="ttl">${t("cpTitle")}</text>
      <rect x="20" y="38" width="162" height="128" rx="10" fill="#132a2e" stroke="#5eead4"/>
      <text x="101" y="64" text-anchor="middle" class="ok" font-size="13">${t("nat")}</text>
      <text x="101" y="102" text-anchor="middle" font-weight="700">🏥 ${t("stayN")}</text>
      <text x="101" y="136" text-anchor="middle" class="sub">✨ ${t("recN")}</text>

      <rect x="198" y="38" width="162" height="128" rx="10" fill="#2b1b26" stroke="#fda4af"/>
      <text x="279" y="64" text-anchor="middle" class="acc" font-size="13">${t("csc")}</text>
      <text x="279" y="102" text-anchor="middle" font-weight="700">🏥 ${t("stayC")}</text>
      <text x="279" y="136" text-anchor="middle" class="sub">🩹 ${t("recC")}</text>`;
  } else if (key === "vbac_care") {
    body = `
      <text x="190" y="20" text-anchor="middle" class="ttl">${t("vcTitle")}</text>
      <rect x="16" y="42" width="108" height="118" rx="10" fill="#182032" stroke="#5eead4"/>
      <text x="70" y="84" text-anchor="middle" font-size="22">🚶‍♀️</text>
      <text x="70" y="128" text-anchor="middle" font-weight="700">${t("walk")}</text>

      <rect x="136" y="42" width="108" height="118" rx="10" fill="#182032" stroke="#fda4af"/>
      <text x="190" y="84" text-anchor="middle" font-size="22">🧘‍♀️</text>
      <text x="190" y="128" text-anchor="middle" font-weight="700">${t("kegel")}</text>

      <rect x="256" y="42" width="108" height="118" rx="10" fill="#182032" stroke="#38bdf8"/>
      <text x="310" y="84" text-anchor="middle" font-size="22">🩹</text>
      <text x="310" y="128" text-anchor="middle" font-weight="700">${t("wound")}</text>`;
  } else {
    body = `
      <text x="190" y="20" text-anchor="middle" class="ttl">${t("wnTitle")}</text>
      <rect x="18" y="34" width="166" height="44" rx="8" fill="#2b1724" stroke="#fb7185"/>
      <text x="101" y="60" text-anchor="middle" font-weight="700">🩸 ${t("w1")}</text>
      <rect x="196" y="34" width="166" height="44" rx="8" fill="#261f18" stroke="#fbbf24"/>
      <text x="279" y="60" text-anchor="middle" font-weight="700">🌡️ ${t("w2")}</text>
      <rect x="18" y="86" width="166" height="44" rx="8" fill="#1e2438" stroke="#38bdf8"/>
      <text x="101" y="112" text-anchor="middle" font-weight="700">🦵 ${t("w3")}</text>
      <rect x="196" y="86" width="166" height="44" rx="8" fill="#261c33" stroke="#c084fc"/>
      <text x="279" y="112" text-anchor="middle" font-weight="700">💙 ${t("w4")}</text>
      <rect x="18" y="140" width="344" height="30" rx="8" fill="#132a2e" stroke="#5eead4"/>
      <text x="190" y="159" text-anchor="middle" class="ok">${t("safeMsg")}</text>`;
  }

  return `<svg class="birth-svg" viewBox="0 0 380 185" xmlns="http://www.w3.org/2000/svg" role="img">${CSS}${body}</svg>`;
}
