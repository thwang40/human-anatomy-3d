// 12 authentic dark-film X-ray animated SVG diagrams (viewBox="0 0 360 220") with 5-language labels.
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const T = {
  tube: { en: "X-ray source", "zh-TW": "X 光源", id: "Sumber sinar", ja: "X線源", fr: "Source X" },
  film: { en: "Detector / Film", "zh-TW": "感光底片", id: "Layar / Film", ja: "フィルム", fr: "Capteur" },
  airPass: { en: "Air -> Black", "zh-TW": "空氣穿過→黑", id: "Udara -> Hitam", ja: "空気→黒", fr: "Air -> Noir" },
  softGray: { en: "Tissue -> Gray", "zh-TW": "軟組織→灰", id: "Otot -> Abu", ja: "筋肉→灰", fr: "Tissu -> Gris" },
  boneBlock: { en: "Bone -> White", "zh-TW": "骨頭擋光→白", id: "Tulang -> Putih", ja: "骨→白", fr: "Os -> Blanc" },
  sh1: { en: "Air", "zh-TW": "空氣", id: "Udara", ja: "空気", fr: "Air" },
  sh2: { en: "Fat", "zh-TW": "脂肪", id: "Lemak", ja: "脂肪", fr: "Graisse" },
  sh3: { en: "Muscle/Fluid", "zh-TW": "肌肉/水", id: "Otot/Air", ja: "筋肉・水", fr: "Muscle/Eau" },
  sh4: { en: "Bone", "zh-TW": "骨頭", id: "Tulang", ja: "骨", fr: "Os" },
  sh5: { en: "Metal", "zh-TW": "金屬", id: "Logam", ja: "金属", fr: "Métal" },
  shLow: { en: "Lowest density (Black)", "zh-TW": "密度最低（純黑）", id: "Paling renggang (Hitam)", ja: "密度が低い（黒）", fr: "Moins dense (Noir)" },
  shHigh: { en: "Highest density (Pure white)", "zh-TW": "密度最高（死白）", id: "Paling padat (Putih)", ja: "密度が高い（白）", fr: "Plus dense (Blanc)" },
  paView: { en: "Front (PA) — Flipped", "zh-TW": "正面照（左右相反）", id: "Depan (Kiri-Kanan Kebalik)", ja: "正面（左右は逆）", fr: "Face (Inversée)" },
  latView: { en: "Side (Lateral) — Depth", "zh-TW": "側面照（前後分開）", id: "Samping (Depan-Belakang)", ja: "横向き（前後を分離）", fr: "Profil (Profondeur)" },
  patR: { en: "Patient's R", "zh-TW": "你的右側", id: "Kanan badan", ja: "体の右", fr: "Droite" },
  patL: { en: "Patient's L", "zh-TW": "你的左側", id: "Kiri badan", ja: "体の左", fr: "Gauche" },
  heart: { en: "Heart", "zh-TW": "心臟", id: "Jantung", ja: "心臓", fr: "Cœur" },
  spine: { en: "Spine", "zh-TW": "脊椎", id: "Tulang belakang", ja: "背骨", fr: "Colonne" },
  trachea: { en: "Centered trachea", "zh-TW": "氣管正中（黑吸管）", id: "Batang napas lurus", ja: "まっすぐな気管", fr: "Trachée centrée" },
  darkLung: { en: "Even dark airy lungs", "zh-TW": "均勻偏黑＋細血管紋", id: "Paru hitam rata", ja: "均等に黒い肺", fr: "Poumons noirs" },
  sharpCorner: { en: "Sharp bottom angles", "zh-TW": "尖銳清楚的肋膈角", id: "Sudut bawah lancip", ja: "とがった下の角", fr: "Angles pointus" },
  ctr: { en: "Heart A < 50% of Chest B", "zh-TW": "心臟寬度 A ＜ 胸腔 B 的一半", id: "Lebar jantung A < 50% dada B", ja: "心臓 A ＜ 胸 B の半分", fr: "Cœur A < 50 % du thorax B" },
  crispBorder: { en: "Crisp borders", "zh-TW": "心臟邊緣清晰", id: "Garis tepi rapi", ja: "くっきり輪郭", fr: "Bords nets" },
  clavicle: { en: "Collarbones", "zh-TW": "鎖骨對稱", id: "Tulang selangka", ja: "鎖骨", fr: "Clavicules" },
  ribs: { en: "Paired ribs", "zh-TW": "一對對肋骨", id: "Tulang rusuk", ja: "ろっ骨", fr: "Côtes" },
  rDome: { en: "Right dome higher (liver)", "zh-TW": "右橫膈膜較高（下有肝臟）", id: "Kanan lebih tinggi (hati)", ja: "右が少し高い（肝臓）", fr: "Coupole D + haute (foie)" },
  clearLung: { en: "Clear air sponge", "zh-TW": "正常黑海綿", id: "Paru bersih", ja: "正常な黒さ", fr: "Poumon clair" },
  cloudy: { en: "Cloudy patch (Infiltrate)", "zh-TW": "模糊白霧（發炎／浸潤）", id: "Bercak putih berkabut", ja: "白いもや（肺炎など）", fr: "Voile blanc (Infiltrat)" },
  effusion: { en: "Fluid: Blunted white corner", "zh-TW": "肋膜積水：尖角變平變白", id: "Cairan: Sudut tumpul putih", ja: "胸水：下の角が白く平ら", fr: "Liquide : Angle effacé" },
  pneumo: { en: "Air leak: Bare black rim", "zh-TW": "氣胸：外圈無紋路純黑", id: "Paru bocor: Pinggir hitam polos", ja: "気胸：外側に線のない黒", fr: "Air : Bande noire pure" },
  oldScar: { en: "Thin line: Old scar", "zh-TW": "細白線：常是舊疤痕", id: "Garis halus: Bekas lama", ja: "細い線：古いあと", fr: "Ligne : Vieille cicatrice" },
  nodule: { en: "Round spot -> Check CT", "zh-TW": "較圓白點→對照舊片或 CT", id: "Titik bulat -> Cek CT", ja: "丸い点→比較やCT確認", fr: "Point rond -> Scanner CT" },
  ct3d: { en: "3D CT slice", "zh-TW": "立體 CT 切面", id: "CT scan 3D", ja: "CTの輪切り", fr: "Coupe CT 3D" },
  normBone: { en: "Smooth white edge", "zh-TW": "正常：滑順連續白邊", id: "Normal: Garis putih mulus", ja: "正常：なめらかな白線", fr: "Normal : Bord lisse" },
  fracBone: { en: "Fracture: Dark crack & step", "zh-TW": "骨折：黑色裂縫與錯位", id: "Retak: Celah hitam & geser", ja: "骨折：黒いひびと段差", fr: "Fracture : Fissure noire" },
  normJoint: { en: "Healthy: Wide dark gap", "zh-TW": "正常：均勻黑縫（軟骨）", id: "Normal: Celah hitam rata", ja: "正常：均等な黒いすき間", fr: "Sain : Espace noir large" },
  oaJoint: { en: "Wear: Narrow gap + spurs", "zh-TW": "退化：黑縫變窄＋骨刺", id: "Aus: Celah sempit + taji", ja: "すり減り：狭い＋トゲ", fr: "Arthrose : Pincement" },
  radTitle: { en: "1 Chest X-Ray ≈ 0.02–0.1 mSv", "zh-TW": "1 張胸部 X 光 ≈ 0.02–0.1 毫西弗", id: "1 Rontgen Dada ≈ 0,02–0,1 mSv", ja: "胸レントゲン1回 ≈ 0.02–0.1 mSv", fr: "1 Radio thorax ≈ 0,02–0,1 mSv" },
  radSub: { en: "≈ Just a few days of natural background radiation", "zh-TW": "≈ 僅約日常生活「幾天」的自然背景輻射", id: "≈ Cuma setara beberapa hari radiasi alami", ja: "≈ ふだんの自然放射線「数日ぶん」ほど", fr: "≈ Quelques jours de rayonnement naturel" },
  ask1: { en: "1. New change or old scar?", "zh-TW": "1. 這是新變化還是陳年舊疤？", id: "1. Perubahan baru atau bekas lama?", ja: "1. 新しい変化？古いあと？", fr: "1. Nouveau ou ancien ?" },
  ask2: { en: "2. Matches my symptoms?", "zh-TW": "2. 跟我的症狀有關聯嗎？", id: "2. Cocok sama keluhan aku?", ja: "2. 今の症状と関係ある？", fr: "2. Lié à mes symptômes ?" },
  ask3: { en: "3. Follow-up or CT needed?", "zh-TW": "3. 需要追蹤或加做 CT 嗎？", id: "3. Perlu kontrol atau CT scan?", ja: "3. 経過観察やCTが必要？", fr: "3. Suivi ou scanner utile ?" },
};

const lbl = (k, l) => esc(T[k]?.[l] ?? T[k]?.en ?? k);

function chestSilhouette(x = 90, y = 16, sc = 1) {
  return '<g transform="translate(' + x + ',' + y + ') scale(' + sc + ')">' +
    '<rect x="0" y="0" width="180" height="176" rx="10" fill="#06090e" stroke="#2c445c" stroke-width="1.5"/>' +
    '<g stroke="rgba(220,236,250,0.22)" stroke-width="3.2" fill="none" stroke-linecap="round">' +
    '<path d="M90,34 C62,32 38,44 34,62"/><path d="M90,34 C118,32 142,44 146,62"/>' +
    '<path d="M90,52 C58,50 32,64 28,84"/><path d="M90,52 C122,50 148,64 152,84"/>' +
    '<path d="M90,72 C55,70 28,86 24,108"/><path d="M90,72 C125,70 152,86 156,108"/>' +
    '<path d="M90,94 C55,92 28,108 25,130"/><path d="M90,94 C125,92 152,108 155,130"/>' +
    '<path d="M90,116 C58,114 34,128 32,146"/><path d="M90,116 C122,114 146,128 148,146"/></g>' +
    '<rect x="83" y="14" width="14" height="154" rx="5" fill="rgba(210,228,244,0.22)"/>' +
    '<path d="M84,26 Q56,18 28,30" stroke="rgba(235,245,255,0.52)" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<path d="M96,26 Q124,18 152,30" stroke="rgba(235,245,255,0.52)" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<path d="M80,34 C54,36 32,68 28,142 Q55,126 80,136 Z" fill="#05080d" stroke="rgba(160,200,235,0.22)" stroke-width="1"/>' +
    '<path d="M100,34 C126,36 148,68 152,148 Q125,134 100,142 Z" fill="#05080d" stroke="rgba(160,200,235,0.22)" stroke-width="1"/>' +
    '<g stroke="rgba(180,210,235,0.16)" stroke-width="1.2" fill="none">' +
    '<path d="M78,76 Q58,68 44,58"/><path d="M78,84 Q56,88 38,98"/><path d="M78,94 Q58,108 42,126"/>' +
    '<path d="M102,76 Q122,68 136,58"/><path d="M102,84 Q124,88 142,98"/><path d="M102,94 Q122,108 138,126"/></g>' +
    '<rect x="86" y="12" width="8" height="52" rx="3" fill="#030508" stroke="rgba(160,205,240,0.35)" stroke-width="1"/>' +
    '<path d="M84,82 C72,90 72,122 84,136 C96,144 120,142 124,126 C126,110 112,86 98,80 Z" fill="rgba(218,232,246,0.58)" stroke="rgba(240,248,255,0.45)" stroke-width="1.2"/>' +
    '<path d="M26,144 Q54,124 84,138" stroke="rgba(225,240,252,0.65)" stroke-width="2.4" fill="none"/>' +
    '<path d="M96,144 Q124,132 154,150" stroke="rgba(225,240,252,0.65)" stroke-width="2.4" fill="none"/></g>';
}

export function xraySvg(art, l = "en") {
  const wrap = (inner) =>
    '<svg viewBox="0 0 360 220" width="100%" height="100%" role="img" xmlns="http://www.w3.org/2000/svg"><defs>' +
    '<linearGradient id="xrBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#09111b"/><stop offset="100%" stop-color="#05090f"/></linearGradient>' +
    '<radialGradient id="xrCloud" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#e8f3ff" stop-opacity="0.88"/><stop offset="65%" stop-color="#b9d6f2" stop-opacity="0.45"/><stop offset="100%" stop-color="#8bb8e8" stop-opacity="0"/></radialGradient>' +
    '<style>.xt{font:600 10.5px system-ui,-apple-system,sans-serif;fill:#d9eeff}.xs{font:500 9.5px system-ui,-apple-system,sans-serif;fill:#99c2e6}.xp{animation:xrp 2.2s ease-in-out infinite}@keyframes xrp{0%,100%{opacity:.45}50%{opacity:1}}.xbeam{stroke-dasharray:6 5;animation:xrb 1.4s linear infinite}@keyframes xrb{to{stroke-dashoffset:-22}}</style>' +
    '</defs><rect width="360" height="220" rx="12" fill="url(#xrBg)"/>' + inner + "</svg>";

  if (art === "xray_shadow") {
    return wrap(
      '<rect x="16" y="72" width="46" height="76" rx="8" fill="#16283d" stroke="#5cc8ff" stroke-width="1.5"/>' +
      '<circle cx="56" cy="110" r="9" fill="#5cc8ff" class="xp"/>' +
      '<text x="39" y="166" text-anchor="middle" class="xt">' + lbl("tube", l) + '</text>' +
      '<line x1="65" y1="84" x2="296" y2="48" stroke="#5cc8ff" stroke-width="2" class="xbeam"/>' +
      '<line x1="65" y1="110" x2="296" y2="110" stroke="#7dd3fc" stroke-width="2" class="xbeam" opacity="0.72"/>' +
      '<line x1="65" y1="136" x2="178" y2="164" stroke="#bae6fd" stroke-width="2.2" class="xbeam"/>' +
      '<line x1="202" y1="168" x2="296" y2="174" stroke="#bae6fd" stroke-width="1" stroke-dasharray="2 5" opacity="0.28"/>' +
      '<rect x="145" y="34" width="76" height="32" rx="6" fill="none" stroke="#38bdf8" stroke-dasharray="3 3"/>' +
      '<text x="183" y="54" text-anchor="middle" class="xs">' + lbl("airPass", l) + '</text>' +
      '<rect x="145" y="94" width="76" height="32" rx="6" fill="#475569" stroke="#94a3b8"/>' +
      '<text x="183" y="114" text-anchor="middle" class="xs">' + lbl("softGray", l) + '</text>' +
      '<rect x="145" y="152" width="76" height="32" rx="6" fill="#e2e8f0" stroke="#ffffff"/>' +
      '<text x="183" y="172" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">' + lbl("boneBlock", l) + '</text>' +
      '<rect x="298" y="24" width="38" height="172" rx="6" fill="#03060a" stroke="#5cc8ff" stroke-width="1.5"/>' +
      '<rect x="303" y="34" width="28" height="34" rx="4" fill="#05080d" stroke="#1e293b"/>' +
      '<rect x="303" y="93" width="28" height="34" rx="4" fill="#64748b"/>' +
      '<rect x="303" y="152" width="28" height="34" rx="4" fill="#f8fafc"/>' +
      '<text x="317" y="210" text-anchor="middle" class="xt">' + lbl("film", l) + '</text>'
    );
  }

  if (art === "xray_shades") {
    const shades = [
      { k: "sh1", fill: "#05080d", stroke: "#38bdf8", tc: "#e2f1ff", icon: "◯" },
      { k: "sh2", fill: "#2b3645", stroke: "#64748b", tc: "#e2f1ff", icon: "≈" },
      { k: "sh3", fill: "#6b7c93", stroke: "#94a3b8", tc: "#ffffff", icon: "♥" },
      { k: "sh4", fill: "#d7e3f0", stroke: "#f8fafc", tc: "#0f172a", icon: "🦴" },
      { k: "sh5", fill: "#ffffff", stroke: "#7dd3fc", tc: "#0f172a", icon: "★" },
    ];
    return wrap(
      shades.map((s, i) => {
        const x = 18 + i * 66;
        return '<rect x="' + x + '" y="34" width="58" height="114" rx="10" fill="' + s.fill + '" stroke="' + s.stroke + '" stroke-width="' + (i === 4 ? 2.2 : 1.3) + '"/>' +
          '<text x="' + (x + 29) + '" y="84" text-anchor="middle" font-size="20" fill="' + s.tc + '">' + s.icon + '</text>' +
          '<text x="' + (x + 29) + '" y="130" text-anchor="middle" font-size="9.2" font-weight="700" fill="' + s.tc + '">' + lbl(s.k, l) + '</text>';
      }).join("") +
      '<line x1="28" y1="174" x2="332" y2="174" stroke="#5cc8ff" stroke-width="2"/>' +
      '<polygon points="332,170 342,174 332,178" fill="#5cc8ff"/>' +
      '<text x="24" y="198" class="xs">' + lbl("shLow", l) + '</text>' +
      '<text x="336" y="198" text-anchor="end" class="xs">' + lbl("shHigh", l) + '</text>'
    );
  }

  if (art === "xray_views") {
    return wrap(
      chestSilhouette(16, 26, 0.88) +
      '<rect x="26" y="34" width="20" height="18" rx="4" fill="#0ea5e9"/><text x="36" y="47" text-anchor="middle" font-size="11" font-weight="800" fill="#03111c">R</text>' +
      '<rect x="146" y="34" width="20" height="18" rx="4" fill="#38bdf8" opacity="0.85"/><text x="156" y="47" text-anchor="middle" font-size="11" font-weight="800" fill="#03111c">L</text>' +
      '<text x="95" y="18" text-anchor="middle" class="xt">' + lbl("paView", l) + '</text>' +
      '<text x="52" y="196" text-anchor="middle" class="xs">' + lbl("patR", l) + '</text>' +
      '<text x="140" y="196" text-anchor="middle" class="xs">' + lbl("patL", l) + '</text>' +
      '<g transform="translate(202,26)"><rect x="0" y="0" width="142" height="155" rx="10" fill="#06090e" stroke="#2c445c" stroke-width="1.5"/>' +
      '<rect x="104" y="16" width="16" height="126" rx="5" fill="rgba(225,240,255,0.48)"/>' +
      '<path d="M36,26 C72,18 100,32 102,126 Q66,118 32,128 C26,90 28,52 36,26 Z" fill="#05080d" stroke="rgba(160,200,235,0.28)"/>' +
      '<path d="M32,30 L28,108" stroke="rgba(235,245,255,0.58)" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="52" cy="100" rx="22" ry="26" fill="rgba(218,232,246,0.62)" stroke="#7dd3fc" stroke-width="1.3"/>' +
      '<text x="52" y="104" text-anchor="middle" font-size="9" font-weight="700" fill="#07131f">' + lbl("heart", l) + '</text>' +
      '<text x="112" y="149" text-anchor="middle" font-size="8.5" fill="#bae6fd">' + lbl("spine", l) + '</text></g>' +
      '<text x="273" y="18" text-anchor="middle" class="xt">' + lbl("latView", l) + '</text>'
    );
  }

  if (art === "xray_lungs") {
    return wrap(
      chestSilhouette(90, 16, 1) +
      '<rect x="174" y="26" width="12" height="56" rx="4" fill="none" stroke="#38bdf8" stroke-width="2" class="xp"/>' +
      '<line x1="174" y1="42" x2="86" y2="42" stroke="#38bdf8" stroke-width="1.2"/>' +
      '<text x="8" y="38" class="xt" font-size="9.5">' + lbl("trachea", l) + '</text>' +
      '<circle cx="222" cy="96" r="18" fill="none" stroke="#34d399" stroke-width="1.6" stroke-dasharray="4 3"/>' +
      '<line x1="240" y1="96" x2="274" y2="86" stroke="#34d399" stroke-width="1.2"/>' +
      '<text x="276" y="88" class="xt" font-size="9.2">' + lbl("darkLung", l) + '</text>' +
      '<circle cx="118" cy="158" r="10" fill="none" stroke="#fbbf24" stroke-width="2" class="xp"/>' +
      '<circle cx="242" cy="164" r="10" fill="none" stroke="#fbbf24" stroke-width="2" class="xp"/>' +
      '<text x="180" y="209" text-anchor="middle" class="xt" fill="#fde68a">' + lbl("sharpCorner", l) + '</text>'
    );
  }

  if (art === "xray_heart") {
    return wrap(
      chestSilhouette(90, 16, 1) +
      '<line x1="164" y1="132" x2="214" y2="132" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<line x1="164" y1="126" x2="164" y2="138" stroke="#fbbf24" stroke-width="2"/>' +
      '<line x1="214" y1="126" x2="214" y2="138" stroke="#fbbf24" stroke-width="2"/>' +
      '<text x="189" y="126" text-anchor="middle" font-size="11" font-weight="800" fill="#fde68a">A</text>' +
      '<line x1="118" y1="166" x2="242" y2="166" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<line x1="118" y1="160" x2="118" y2="172" stroke="#38bdf8" stroke-width="2"/>' +
      '<line x1="242" y1="160" x2="242" y2="172" stroke="#38bdf8" stroke-width="2"/>' +
      '<text x="180" y="181" text-anchor="middle" font-size="11" font-weight="800" fill="#7dd3fc">B</text>' +
      '<path d="M174,98 C162,106 162,138 174,152 C186,160 210,158 214,142 C216,126 202,102 188,96 Z" fill="none" stroke="#34d399" stroke-width="2" class="xp"/>' +
      '<text x="10" y="114" class="xt" fill="#6ee7b7">' + lbl("crispBorder", l) + '</text>' +
      '<line x1="84" y1="110" x2="162" y2="118" stroke="#34d399" stroke-width="1.2"/>' +
      '<text x="180" y="209" text-anchor="middle" class="xt">' + lbl("ctr", l) + '</text>'
    );
  }

  if (art === "xray_bones") {
    return wrap(
      chestSilhouette(90, 16, 1) +
      '<path d="M174,42 Q146,34 118,46" stroke="#38bdf8" stroke-width="3" fill="none" class="xp"/>' +
      '<path d="M186,42 Q214,34 242,46" stroke="#38bdf8" stroke-width="3" fill="none" class="xp"/>' +
      '<text x="12" y="42" class="xt">' + lbl("clavicle", l) + '</text>' +
      '<line x1="80" y1="39" x2="120" y2="43" stroke="#38bdf8" stroke-width="1.2"/>' +
      '<text x="276" y="88" class="xt">' + lbl("ribs", l) + '</text>' +
      '<line x1="242" y1="88" x2="272" y2="86" stroke="#bae6fd" stroke-width="1.2"/>' +
      '<path d="M116,160 Q144,140 174,154" stroke="#fbbf24" stroke-width="3.2" fill="none" class="xp"/>' +
      '<path d="M186,160 Q214,148 244,166" stroke="#f59e0b" stroke-width="2.6" fill="none"/>' +
      '<text x="180" y="209" text-anchor="middle" class="xt" fill="#fde68a">' + lbl("rDome", l) + '</text>'
    );
  }

  if (art === "xray_pneumonia") {
    return wrap(
      chestSilhouette(90, 16, 1) +
      '<ellipse cx="144" cy="126" rx="26" ry="22" fill="url(#xrCloud)"/>' +
      '<circle cx="144" cy="126" r="24" fill="none" stroke="#f87171" stroke-width="2" stroke-dasharray="4 3" class="xp"/>' +
      '<line x1="120" y1="126" x2="86" y2="126" stroke="#f87171" stroke-width="1.4"/>' +
      '<text x="6" y="114" class="xt" font-size="9.2" fill="#fca5a5">' + lbl("cloudy", l) + '</text>' +
      '<circle cx="220" cy="108" r="18" fill="none" stroke="#34d399" stroke-width="1.5"/>' +
      '<line x1="238" y1="108" x2="274" y2="108" stroke="#34d399" stroke-width="1.3"/>' +
      '<text x="276" y="111" class="xt" font-size="9.2" fill="#6ee7b7">' + lbl("clearLung", l) + '</text>'
    );
  }

  if (art === "xray_fluid_air") {
    return wrap(
      '<g transform="translate(18,22)"><rect x="0" y="0" width="152" height="162" rx="10" fill="#06090e" stroke="#2c445c" stroke-width="1.5"/>' +
      '<path d="M126,22 C74,24 28,62 24,140 L126,140 Z" fill="#05080d" stroke="rgba(160,200,235,0.28)"/>' +
      '<path d="M24,104 Q76,120 126,116 L126,142 L24,142 Z" fill="rgba(226,238,250,0.86)" class="xp"/>' +
      '<path d="M24,104 Q76,120 126,116" stroke="#38bdf8" stroke-width="2" fill="none"/></g>' +
      '<text x="94" y="204" text-anchor="middle" class="xt" font-size="9.5" fill="#7dd3fc">' + lbl("effusion", l) + '</text>' +
      '<g transform="translate(190,22)"><rect x="0" y="0" width="152" height="162" rx="10" fill="#030508" stroke="#2c445c" stroke-width="1.5"/>' +
      '<path d="M28,36 C56,42 74,74 72,134 L28,134 Z" fill="#182636" stroke="#fbbf24" stroke-width="2.2" class="xp"/>' +
      '<g stroke="rgba(180,210,235,0.35)" stroke-width="1.1" fill="none"><path d="M32,68 L56,60"/><path d="M32,88 L62,90"/><path d="M32,108 L58,118"/></g>' +
      '<path d="M84,48 L128,48" stroke="#f87171" stroke-width="1.8" stroke-dasharray="3 3"/>' +
      '<text x="108" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#fca5a5">AIR</text></g>' +
      '<text x="266" y="204" text-anchor="middle" class="xt" font-size="9.5" fill="#fca5a5">' + lbl("pneumo", l) + '</text>'
    );
  }

  if (art === "xray_nodule") {
    return wrap(
      '<g transform="translate(18,22)"><rect x="0" y="0" width="166" height="166" rx="10" fill="#05080d" stroke="#2c445c" stroke-width="1.5"/>' +
      '<path d="M30,118 L66,126" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>' +
      '<text x="48" y="148" text-anchor="middle" class="xs">' + lbl("oldScar", l) + '</text>' +
      '<circle cx="116" cy="64" r="9" fill="#e2effa"/>' +
      '<circle cx="116" cy="64" r="16" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4 3" class="xp"/></g>' +
      '<line x1="188" y1="86" x2="218" y2="86" stroke="#fbbf24" stroke-width="2"/><polygon points="218,82 227,86 218,90" fill="#fbbf24"/>' +
      '<g transform="translate(232,32)"><rect x="0" y="0" width="110" height="130" rx="10" fill="#04070c" stroke="#38bdf8" stroke-width="1.5"/>' +
      '<ellipse cx="55" cy="64" rx="44" ry="38" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>' +
      '<ellipse cx="38" cy="64" rx="18" ry="26" fill="#04070c"/><ellipse cx="72" cy="64" rx="18" ry="26" fill="#04070c"/>' +
      '<circle cx="74" cy="58" r="6" fill="#f8fafc" stroke="#fbbf24" stroke-width="1.5" class="xp"/>' +
      '<text x="55" y="118" text-anchor="middle" class="xt" fill="#7dd3fc">' + lbl("ct3d", l) + '</text></g>' +
      '<text x="180" y="208" text-anchor="middle" class="xt" fill="#fde68a">' + lbl("nodule", l) + '</text>'
    );
  }

  if (art === "xray_fracture") {
    return wrap(
      '<g transform="translate(26,24)"><rect x="0" y="0" width="142" height="156" rx="10" fill="#05080d" stroke="#2c445c" stroke-width="1.5"/>' +
      '<path d="M56,16 C52,28 58,42 58,78 C58,114 52,128 56,140 L86,140 C90,128 84,114 84,78 C84,42 90,28 86,16 Z" fill="#cbd5e1" stroke="#ffffff" stroke-width="3"/>' +
      '<rect x="65" y="32" width="12" height="92" rx="5" fill="#64748b"/></g>' +
      '<text x="97" y="202" text-anchor="middle" class="xt" font-size="9.5" fill="#6ee7b7">' + lbl("normBone", l) + '</text>' +
      '<g transform="translate(192,24)"><rect x="0" y="0" width="142" height="156" rx="10" fill="#05080d" stroke="#2c445c" stroke-width="1.5"/>' +
      '<path d="M52,16 C48,28 54,42 54,74 L82,66 C82,42 86,28 82,16 Z" fill="#cbd5e1" stroke="#ffffff" stroke-width="3"/>' +
      '<path d="M60,82 L88,74 C88,114 94,128 90,140 L60,140 C56,128 60,114 60,82 Z" fill="#cbd5e1" stroke="#ffffff" stroke-width="3"/>' +
      '<line x1="46" y1="78" x2="96" y2="66" stroke="#030508" stroke-width="4.5"/>' +
      '<line x1="46" y1="78" x2="96" y2="66" stroke="#f87171" stroke-width="2" stroke-dasharray="4 3" class="xp"/></g>' +
      '<text x="263" y="202" text-anchor="middle" class="xt" font-size="9.5" fill="#fca5a5">' + lbl("fracBone", l) + '</text>'
    );
  }

  if (art === "xray_joint") {
    return wrap(
      '<g transform="translate(26,24)"><rect x="0" y="0" width="142" height="156" rx="10" fill="#05080d" stroke="#2c445c" stroke-width="1.5"/>' +
      '<path d="M44,14 L98,14 L104,58 Q71,72 38,58 Z" fill="#dce7f2" stroke="#ffffff" stroke-width="2.5"/>' +
      '<rect x="34" y="66" width="74" height="18" rx="4" fill="rgba(52,211,153,0.18)" stroke="#34d399" stroke-width="1.5" stroke-dasharray="3 2"/>' +
      '<path d="M38,92 Q71,86 104,92 L96,142 L46,142 Z" fill="#dce7f2" stroke="#ffffff" stroke-width="2.5"/></g>' +
      '<text x="97" y="202" text-anchor="middle" class="xt" font-size="9.5" fill="#6ee7b7">' + lbl("normJoint", l) + '</text>' +
      '<g transform="translate(192,24)"><rect x="0" y="0" width="142" height="156" rx="10" fill="#05080d" stroke="#2c445c" stroke-width="1.5"/>' +
      '<path d="M44,14 L98,14 L106,68 L115,74 L102,75 Q71,80 40,75 L28,74 L36,68 Z" fill="#dce7f2" stroke="#ffffff" stroke-width="2.5"/>' +
      '<line x1="36" y1="80" x2="106" y2="80" stroke="#f87171" stroke-width="2.5" class="xp"/>' +
      '<path d="M36,84 L28,86 L40,90 Q71,86 102,90 L114,86 L106,84 L96,142 L46,142 Z" fill="#dce7f2" stroke="#ffffff" stroke-width="2.5"/></g>' +
      '<text x="263" y="202" text-anchor="middle" class="xt" font-size="9.5" fill="#fca5a5">' + lbl("oaJoint", l) + '</text>'
    );
  }

  return wrap(
    '<rect x="20" y="18" width="320" height="58" rx="10" fill="#0e1e30" stroke="#38bdf8" stroke-width="1.5"/>' +
    '<text x="180" y="42" text-anchor="middle" class="xt" fill="#7dd3fc">' + lbl("radTitle", l) + '</text>' +
    '<text x="180" y="62" text-anchor="middle" class="xs">' + lbl("radSub", l) + '</text>' +
    '<rect x="20" y="92" width="320" height="110" rx="10" fill="#0c1724" stroke="#34d399" stroke-width="1.4"/>' +
    '<text x="36" y="122" class="xt" fill="#a7f3d0">' + lbl("ask1", l) + '</text>' +
    '<text x="36" y="152" class="xt" fill="#fde68a">' + lbl("ask2", l) + '</text>' +
    '<text x="36" y="182" class="xt" fill="#7dd3fc">' + lbl("ask3", l) + '</text>'
  );
}