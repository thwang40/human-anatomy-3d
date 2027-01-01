// 12 authentic dark ultrasound-screen animated SVGs (curved sector for abdomen, linear probe for shoulder & PRP).
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const T = {
  probe: { en: "Probe", "zh-TW": "探頭", id: "Probe", ja: "プローブ", fr: "Sonde" },
  gel: { en: "Gel (blocks air)", "zh-TW": "凝膠（趕走空氣）", id: "Gel (usir udara)", ja: "ゼリー（空気を除去）", fr: "Gel (chasse l'air)" },
  echo: { en: "Sound echoes · Zero radiation", "zh-TW": "聲波來回成像・完全零輻射", id: "Gema suara · Nol radiasi", ja: "音の反射で成像・放射線ゼロ", fr: "Échos sonores · Zéro radiation" },
  shFluid: { en: "Fluid -> Pure black", "zh-TW": "液體→純黑", id: "Cairan -> Hitam polos", ja: "液体→まっ黒", fr: "Liquide -> Noir pur" },
  shSoft: { en: "Soft tissue -> Gray", "zh-TW": "軟組織→灰色顆粒", id: "Jaringan -> Abu-abu", ja: "軟部組織→灰色", fr: "Tissu mou -> Gris" },
  shHard: { en: "Bone/Stone -> White + Shadow", "zh-TW": "骨頭／結石→亮白＋黑影", id: "Tulang/Batu -> Putih + Bayangan", ja: "骨・石→白＋黒い影", fr: "Os/Calcul -> Blanc + Ombre" },
  shadow: { en: "Acoustic shadow", "zh-TW": "聲影（黑尾巴）", id: "Bayangan gelap", ja: "黒い影", fr: "Ombre acoustique" },
  redToward: { en: "Red = Toward probe", "zh-TW": "紅＝血流朝向探頭", id: "Merah = Mendekat ke probe", ja: "赤＝近づく血流", fr: "Rouge = Vers la sonde" },
  blueAway: { en: "Blue = Away from probe", "zh-TW": "藍＝血流遠離探頭", id: "Biru = Menjauh dari probe", ja: "青＝遠ざかる血流", fr: "Bleu = S'éloigne" },
  normLiv: { en: "Normal liver ≈ Kidney", "zh-TW": "正常肝臟≈腎臟亮度", id: "Hati normal ≈ Ginjal", ja: "正常な肝臓 ≈ 腎臓", fr: "Foie normal ≈ Rein" },
  fatLiv: { en: "Fatty liver = Bright white", "zh-TW": "脂肪肝＝明顯偏亮白", id: "Perlemakan = Lebih terang", ja: "脂肪肝＝白っぽく明るい", fr: "Foie gras = Plus blanc" },
  kidney: { en: "Kidney", "zh-TW": "腎臟", id: "Ginjal", ja: "腎臓", fr: "Rein" },
  stone: { en: "Gallstone (rolls + shadow)", "zh-TW": "膽結石（會滾＋黑影）", id: "Batu (geser + bayangan)", ja: "胆石（動く＋黒い影）", fr: "Calcul (roule + ombre)" },
  polyp: { en: "Polyp (fixed, no shadow)", "zh-TW": "膽瘜肉（固定、無黑影）", id: "Polip (nempel, tanpa bayangan)", ja: "ポリープ（動かない）", fr: "Polype (fixe, sans ombre)" },
  cyst: { en: "Simple cyst (black + bright back)", "zh-TW": "單純水泡（純黑＋後方變亮）", id: "Kista air (hitam + belakang terang)", ja: "のう胞（黒＋後ろが明るい）", fr: "Kyste (noir + renforcement)" },
  kStone: { en: "Kidney stone + shadow", "zh-TW": "腎結石（亮白＋黑影）", id: "Batu ginjal + bayangan", ja: "腎結石（白＋影）", fr: "Calcul rénal + ombre" },
  lSkin: { en: "Skin & fat", "zh-TW": "皮膚與脂肪", id: "Kulit & lemak", ja: "皮膚・脂肪", fr: "Peau & graisse" },
  lDelt: { en: "Deltoid muscle", "zh-TW": "三角肌", id: "Otot deltoid", ja: "三角筋", fr: "Deltoïde" },
  lCuff: { en: "Rotator cuff tendon", "zh-TW": "旋轉肌腱（鳥喙狀）", id: "Tendon rotator cuff", ja: "回転筋腱（腱板）", fr: "Tendon de la coiffe" },
  lBone: { en: "Humeral head (white arc)", "zh-TW": "肱骨頭（亮白骨頭弧線）", id: "Tulang lengan (garis putih)", ja: "上腕骨（白いカーブ）", fr: "Humérus (arc blanc)" },
  bursa: { en: "Bursa fluid (dark band)", "zh-TW": "滑囊積水（黑色水帶）", id: "Cairan bursa (pita hitam)", ja: "滑液包の水（黒い帯）", fr: "Bursite (bande noire)" },
  tear: { en: "Tendon tear (dark gap)", "zh-TW": "肌腱撕裂（黑色缺口）", id: "Robekan tendon (celah hitam)", ja: "腱のきれめ（黒いすき間）", fr: "Déchirure (encoche noire)" },
  calc: { en: "Calcium lump + shadow", "zh-TW": "鈣化亮白塊＋黑影", id: "Kapur putih + bayangan", ja: "石灰のかたまり＋影", fr: "Calcification + ombre" },
  dyn: { en: "Live arm-raise check", "zh-TW": "邊舉手邊即時錄影看夾擠", id: "Tes angkat lengan langsung", ja: "腕を挙げて動きを確認", fr: "Test dynamique en levant le bras" },
  needle: { en: "Bright white needle", "zh-TW": "螢幕上的亮白針頭", id: "Jarum putih terang", ja: "白い針先", fr: "Aiguille blanche" },
  prpSpread: { en: "PRP spreading in tendon", "zh-TW": "PRP 精準注入受損處", id: "PRP menyebar di target", ja: "PRPが痛んだ腱に広がる", fr: "Diffusion du PRP" },
  before: { en: "Before PRP: Dark tear & fluid", "zh-TW": "施打前：黑色撕裂與積水", id: "Sebelum: Robek & cairan gelap", ja: "注射前：黒いすき間・水", fr: "Avant : Encoche & liquide" },
  after: { en: "After PRP: Smoother fibers", "zh-TW": "追蹤後：缺口縮小、纖維變整齊", id: "Sesudah: Serat lebih rapi", ja: "経過後：繊維が整う", fr: "Après : Fibres mieux alignées" },
  cmp1: { en: "Ultrasound: Tendons, fluid, live motion & PRP (0 rad)", "zh-TW": "超音波：肌腱／積水／動態舉手／導引打針（零輻射）", id: "USG: Tendon, cairan, gerak & PRP (nol radiasi)", ja: "エコー：腱・水・動き・注射（放射線ゼロ）", fr: "Écho : Tendons, liquide, mouvement & PRP (0 rad)" },
  cmp2: { en: "X-Ray: Quick bones & lungs", "zh-TW": "X 光：骨頭全貌與肺部最快", id: "Rontgen: Cepat lihat tulang & paru", ja: "レントゲン：骨の全体像と肺", fr: "Radio : Os et poumons rapides" },
  cmp3: { en: "MRI: Deep cartilage & full 3D detail", "zh-TW": "MRI：深層軟骨與完整立體細節", id: "MRI: Tulang rawan dalam & 3D lengkap", ja: "MRI：深い軟骨と詳しい3D画像", fr: "IRM : Cartilage profond & 3D" },
};

const lbl = (k, l) => esc(T[k]?.[l] ?? T[k]?.en ?? k);

export function usSvg(art, l = "en") {
  const wrap = (inner) =>
    '<svg viewBox="0 0 360 220" width="100%" height="100%" role="img" xmlns="http://www.w3.org/2000/svg"><defs>' +
    '<linearGradient id="usBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#071217"/><stop offset="100%" stop-color="#04090c"/></linearGradient>' +
    '<radialGradient id="usSector" cx="50%" cy="6%" r="92%"><stop offset="0%" stop-color="#2c444d"/><stop offset="65%" stop-color="#142329"/><stop offset="100%" stop-color="#070e12"/></radialGradient>' +
    '<style>.ut{font:600 10.2px system-ui,-apple-system,sans-serif;fill:#d6f5f2}svg text.us{font:500 9.2px system-ui,-apple-system,sans-serif;fill:#8ecac4}.up{animation:usp 2s ease-in-out infinite}@keyframes usp{0%,100%{opacity:.45}50%{opacity:1}}.uw{stroke-dasharray:5 5;animation:usw 1.6s linear infinite}@keyframes usw{to{stroke-dashoffset:-20}}</style>' +
    '</defs><rect width="360" height="220" rx="12" fill="url(#usBg)"/>' + inner + "</svg>";

  if (art === "us_sonar") {
    return wrap(
      '<rect x="150" y="14" width="60" height="24" rx="7" fill="#1b3a44" stroke="#2dd4bf" stroke-width="1.6"/>' +
      '<text x="180" y="30" text-anchor="middle" class="ut">' + lbl("probe", l) + '</text>' +
      '<rect x="138" y="39" width="84" height="9" rx="4" fill="#38bdf8" opacity="0.65"/>' +
      '<text x="292" y="47" text-anchor="middle" class="us" fill="#7dd3fc">' + lbl("gel", l) + '</text>' +
      '<line x1="224" y1="43" x2="244" y2="43" stroke="#7dd3fc" stroke-width="1.1"/>' +
      '<path d="M148,48 L48,184 A176,176 0 0,0 312,184 L212,48 Z" fill="url(#usSector)" stroke="#1e4b52" stroke-width="1.2"/>' +
      '<path d="M138,76 Q180,92 222,76" fill="none" stroke="#2dd4bf" stroke-width="2" class="up"/>' +
      '<path d="M114,108 Q180,130 246,108" fill="none" stroke="#2dd4bf" stroke-width="2" opacity="0.7" class="up"/>' +
      '<path d="M90,140 Q180,168 270,140" fill="none" stroke="#2dd4bf" stroke-width="2" opacity="0.45" class="up"/>' +
      '<ellipse cx="180" cy="144" rx="34" ry="18" fill="#4b6973" stroke="#99f6e4" stroke-width="1.3"/>' +
      '<text x="180" y="207" text-anchor="middle" class="ut" fill="#5eead4">' + lbl("echo", l) + '</text>'
    );
  }

  if (art === "us_shades") {
    return wrap(
      '<g transform="translate(16,24)"><rect width="102" height="148" rx="10" fill="#102026" stroke="#2dd4bf" stroke-width="1.3"/>' +
      '<circle cx="51" cy="70" r="28" fill="#020507" stroke="#38bdf8" stroke-width="1.6"/></g>' +
      '<text x="67" y="194" text-anchor="middle" class="ut" font-size="9.2">' + lbl("shFluid", l) + '</text>' +
      '<g transform="translate(129,24)"><rect width="102" height="148" rx="10" fill="#102026" stroke="#64748b" stroke-width="1.3"/>' +
      '<rect x="14" y="24" width="74" height="96" rx="8" fill="#4d626b" stroke="#94a3b8" stroke-dasharray="2 2"/></g>' +
      '<text x="180" y="194" text-anchor="middle" class="ut" font-size="9.2">' + lbl("shSoft", l) + '</text>' +
      '<g transform="translate(242,24)"><rect width="102" height="148" rx="10" fill="#102026" stroke="#fbbf24" stroke-width="1.3"/>' +
      '<polygon points="32,62 70,62 78,144 24,144" fill="#020406"/>' +
      '<path d="M30,62 Q51,48 72,62" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round" class="up"/>' +
      '<text x="51" y="116" text-anchor="middle" class="us" fill="#fde68a">' + lbl("shadow", l) + '</text></g>' +
      '<text x="293" y="194" text-anchor="middle" class="ut" font-size="8.8">' + lbl("shHard", l) + '</text>'
    );
  }

  if (art === "us_doppler") {
    return wrap(
      '<rect x="150" y="12" width="60" height="20" rx="6" fill="#1b3a44" stroke="#2dd4bf" stroke-width="1.4"/>' +
      '<text x="180" y="26" text-anchor="middle" class="ut" font-size="9.5">' + lbl("probe", l) + '</text>' +
      '<rect x="34" y="40" width="292" height="132" rx="10" fill="#0d1b21" stroke="#274b54" stroke-width="1.4"/>' +
      '<path d="M56,144 Q114,90 170,66" stroke="#ef4444" stroke-width="16" fill="none" stroke-linecap="round" opacity="0.85"/>' +
      '<path d="M56,144 Q114,90 170,66" stroke="#fecaca" stroke-width="3" fill="none" class="uw"/>' +
      '<path d="M190,66 Q246,90 304,144" stroke="#3b82f6" stroke-width="16" fill="none" stroke-linecap="round" opacity="0.85"/>' +
      '<path d="M190,66 Q246,90 304,144" stroke="#bfdbfe" stroke-width="3" fill="none" class="uw"/>' +
      '<text x="98" y="196" text-anchor="middle" class="ut" fill="#fca5a5">' + lbl("redToward", l) + '</text>' +
      '<text x="262" y="196" text-anchor="middle" class="ut" fill="#93c5fd">' + lbl("blueAway", l) + '</text>'
    );
  }

  if (art === "us_liver") {
    return wrap(
      '<g transform="translate(18,22)"><rect width="154" height="156" rx="10" fill="#081217" stroke="#2dd4bf" stroke-width="1.3"/>' +
      '<path d="M56,10 L14,140 A130,130 0 0,0 140,140 L98,10 Z" fill="#4f646d"/>' +
      '<ellipse cx="96" cy="112" rx="30" ry="20" fill="#3a4c54" stroke="#94a3b8" stroke-width="1.2"/>' +
      '<text x="96" y="116" text-anchor="middle" class="us">' + lbl("kidney", l) + '</text></g>' +
      '<text x="95" y="198" text-anchor="middle" class="ut" fill="#6ee7b7">' + lbl("normLiv", l) + '</text>' +
      '<g transform="translate(188,22)"><rect width="154" height="156" rx="10" fill="#081217" stroke="#fbbf24" stroke-width="1.3"/>' +
      '<path d="M56,10 L14,140 A130,130 0 0,0 140,140 L98,10 Z" fill="#cbd9e0"/>' +
      '<path d="M24,116 L130,116 L140,140 A130,130 0 0,1 14,140 Z" fill="#2a3840" opacity="0.72"/>' +
      '<ellipse cx="96" cy="112" rx="30" ry="20" fill="#3a4c54" stroke="#fbbf24" stroke-width="1.4"/>' +
      '<text x="96" y="116" text-anchor="middle" class="us">' + lbl("kidney", l) + '</text></g>' +
      '<text x="265" y="198" text-anchor="middle" class="ut" fill="#fde68a">' + lbl("fatLiv", l) + '</text>'
    );
  }

  if (art === "us_gallbladder") {
    return wrap(
      '<g transform="translate(18,22)"><rect width="154" height="156" rx="10" fill="#0e1e24" stroke="#fbbf24" stroke-width="1.3"/>' +
      '<ellipse cx="77" cy="64" rx="52" ry="30" fill="#030608" stroke="#64748b" stroke-width="1.4"/>' +
      '<polygon points="56,74 90,74 98,150 48,150" fill="#010304"/>' +
      '<ellipse cx="73" cy="74" rx="16" ry="8" fill="#ffffff" class="up"/>' +
      '<text x="73" y="128" text-anchor="middle" class="us" fill="#fde68a">' + lbl("shadow", l) + '</text></g>' +
      '<text x="95" y="198" text-anchor="middle" class="ut" font-size="9.2" fill="#fde68a">' + lbl("stone", l) + '</text>' +
      '<g transform="translate(188,22)"><rect width="154" height="156" rx="10" fill="#0e1e24" stroke="#2dd4bf" stroke-width="1.3"/>' +
      '<ellipse cx="77" cy="64" rx="52" ry="30" fill="#030608" stroke="#64748b" stroke-width="1.4"/>' +
      '<circle cx="94" cy="44" r="8" fill="#cbd5e1" stroke="#2dd4bf" stroke-width="1.4"/>' +
      '<rect x="34" y="106" width="86" height="36" rx="6" fill="#2c414a" opacity="0.55"/></g>' +
      '<text x="265" y="198" text-anchor="middle" class="ut" font-size="9.2" fill="#5eead4">' + lbl("polyp", l) + '</text>'
    );
  }

  if (art === "us_cyst_kidney") {
    return wrap(
      '<g transform="translate(18,22)"><rect width="154" height="156" rx="10" fill="#16272e" stroke="#38bdf8" stroke-width="1.3"/>' +
      '<polygon points="50,94 104,94 114,150 40,150" fill="#94b8c8" opacity="0.45"/>' +
      '<circle cx="77" cy="68" r="28" fill="#020507" stroke="#38bdf8" stroke-width="1.8" class="up"/></g>' +
      '<text x="95" y="198" text-anchor="middle" class="ut" font-size="8.8" fill="#7dd3fc">' + lbl("cyst", l) + '</text>' +
      '<g transform="translate(188,22)"><rect width="154" height="156" rx="10" fill="#122127" stroke="#fbbf24" stroke-width="1.3"/>' +
      '<ellipse cx="77" cy="76" rx="54" ry="34" fill="#32464f" stroke="#94a3b8" stroke-width="1.5"/>' +
      '<polygon points="74,78 96,78 102,150 68,150" fill="#020406"/>' +
      '<circle cx="85" cy="76" r="8" fill="#ffffff" class="up"/></g>' +
      '<text x="265" y="198" text-anchor="middle" class="ut" font-size="9.2" fill="#fde68a">' + lbl("kStone", l) + '</text>'
    );
  }

  if (art === "us_sh_layers") {
    return wrap(
      '<rect x="34" y="16" width="212" height="186" rx="10" fill="#060d11" stroke="#2dd4bf" stroke-width="1.5"/>' +
      '<rect x="36" y="18" width="208" height="24" fill="#233740"/>' +
      '<rect x="36" y="42" width="208" height="40" fill="#364e59"/>' +
      '<path d="M36,108 Q138,76 244,108 L244,132 Q138,104 36,132 Z" fill="#9fb5bf" stroke="#e2f1f8" stroke-width="1.4"/>' +
      '<path d="M52,146 Q140,104 228,146" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" class="up"/>' +
      '<path d="M52,150 Q140,110 228,150 L228,200 L52,200 Z" fill="#020406"/>' +
      '<line x1="246" y1="30" x2="260" y2="30" stroke="#94a3b8"/><text x="264" y="34" class="us">' + lbl("lSkin", l) + '</text>' +
      '<line x1="246" y1="62" x2="260" y2="62" stroke="#94a3b8"/><text x="264" y="66" class="ut">' + lbl("lDelt", l) + '</text>' +
      '<line x1="246" y1="104" x2="260" y2="104" stroke="#2dd4bf"/><text x="264" y="108" class="ut" fill="#5eead4">' + lbl("lCuff", l) + '</text>' +
      '<line x1="228" y1="146" x2="260" y2="146" stroke="#ffffff"/><text x="264" y="150" class="ut">' + lbl("lBone", l) + '</text>'
    );
  }

  if (art === "us_sh_tear") {
    return wrap(
      '<rect x="28" y="16" width="304" height="158" rx="10" fill="#070f14" stroke="#f87171" stroke-width="1.4"/>' +
      '<rect x="30" y="18" width="300" height="40" fill="#324852"/>' +
      '<path d="M36,64 Q180,46 324,64 L324,78 Q180,62 36,78 Z" fill="#020507" stroke="#38bdf8" stroke-width="1.5" class="up"/>' +
      '<path d="M36,84 Q180,64 324,84 L324,118 Q180,98 36,118 Z" fill="#8ea5b0"/>' +
      '<path d="M160,76 L196,76 L186,108 L170,108 Z" fill="#020406" stroke="#f87171" stroke-width="1.8" class="up"/>' +
      '<path d="M56,138 Q180,98 304,138" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>' +
      '<text x="98" y="196" text-anchor="middle" class="ut" fill="#7dd3fc">' + lbl("bursa", l) + '</text>' +
      '<text x="262" y="196" text-anchor="middle" class="ut" fill="#fca5a5">' + lbl("tear", l) + '</text>'
    );
  }

  if (art === "us_sh_dynamic") {
    return wrap(
      '<rect x="28" y="18" width="304" height="156" rx="10" fill="#070f14" stroke="#fbbf24" stroke-width="1.4"/>' +
      '<rect x="30" y="20" width="300" height="36" fill="#2f454f"/>' +
      '<path d="M36,68 Q180,52 324,68 L324,108 Q180,90 36,108 Z" fill="#8da4af"/>' +
      '<polygon points="104,84 146,84 156,172 94,172" fill="#010304"/>' +
      '<ellipse cx="125" cy="80" rx="20" ry="10" fill="#ffffff" stroke="#fbbf24" stroke-width="2" class="up"/>' +
      '<path d="M236,42 L316,42 L316,66 L252,66 Z" fill="#e2e8f0"/>' +
      '<path d="M180,104 L236,78" stroke="#2dd4bf" stroke-width="2.5" class="uw"/>' +
      '<polygon points="234,73 244,75 238,83" fill="#2dd4bf"/>' +
      '<text x="104" y="196" text-anchor="middle" class="ut" fill="#fde68a">' + lbl("calc", l) + '</text>' +
      '<text x="262" y="196" text-anchor="middle" class="ut" fill="#5eead4">' + lbl("dyn", l) + '</text>'
    );
  }

  if (art === "us_prp_needle") {
    return wrap(
      '<rect x="26" y="16" width="308" height="160" rx="10" fill="#071015" stroke="#2dd4bf" stroke-width="1.6"/>' +
      '<rect x="28" y="18" width="304" height="38" fill="#2c414b"/>' +
      '<path d="M32,68 Q180,50 328,68 L328,112 Q180,94 32,112 Z" fill="#89a0ab"/>' +
      '<ellipse cx="182" cy="86" rx="22" ry="12" fill="#0b1820" stroke="#f87171" stroke-width="1.3"/>' +
      '<ellipse cx="182" cy="86" rx="28" ry="16" fill="#fbbf24" opacity="0.32" class="up"/>' +
      '<path d="M54,142 Q180,100 306,142" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="42" y1="22" x2="178" y2="85" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/>' +
      '<circle cx="179" cy="86" r="5" fill="#fde047" class="up"/>' +
      '<text x="98" y="198" text-anchor="middle" class="ut" fill="#ffffff">' + lbl("needle", l) + '</text>' +
      '<text x="256" y="198" text-anchor="middle" class="ut" fill="#fde68a">' + lbl("prpSpread", l) + '</text>'
    );
  }

  if (art === "us_prp_heal") {
    return wrap(
      '<g transform="translate(18,22)"><rect width="154" height="154" rx="10" fill="#071015" stroke="#f87171" stroke-width="1.4"/>' +
      '<path d="M10,58 Q77,44 144,58 L144,96 Q77,82 10,96 Z" fill="#6f8590"/>' +
      '<rect x="56" y="54" width="38" height="32" rx="6" fill="#020507" stroke="#f87171" stroke-width="1.5"/>' +
      '<path d="M22,126 Q77,98 132,126" fill="none" stroke="#ffffff" stroke-width="4"/></g>' +
      '<text x="95" y="196" text-anchor="middle" class="ut" font-size="9" fill="#fca5a5">' + lbl("before", l) + '</text>' +
      '<g transform="translate(188,22)"><rect width="154" height="154" rx="10" fill="#071015" stroke="#34d399" stroke-width="1.5"/>' +
      '<path d="M10,58 Q77,44 144,58 L144,96 Q77,82 10,96 Z" fill="#9fb8c2"/>' +
      '<g stroke="#e2f8f5" stroke-width="1.3" opacity="0.75"><path d="M18,68 Q77,56 136,68"/><path d="M18,78 Q77,66 136,78"/><path d="M18,86 Q77,74 136,86"/></g>' +
      '<path d="M22,126 Q77,98 132,126" fill="none" stroke="#ffffff" stroke-width="4"/></g>' +
      '<text x="265" y="196" text-anchor="middle" class="ut" font-size="9" fill="#6ee7b7">' + lbl("after", l) + '</text>'
    );
  }

  return wrap(
    '<rect x="18" y="20" width="324" height="52" rx="10" fill="#0c262b" stroke="#2dd4bf" stroke-width="1.6"/>' +
    '<text x="180" y="50" text-anchor="middle" class="ut" fill="#5eead4">' + lbl("cmp1", l) + '</text>' +
    '<rect x="18" y="84" width="324" height="52" rx="10" fill="#0f1e2e" stroke="#38bdf8" stroke-width="1.4"/>' +
    '<text x="180" y="114" text-anchor="middle" class="ut" fill="#7dd3fc">' + lbl("cmp2", l) + '</text>' +
    '<rect x="18" y="148" width="324" height="52" rx="10" fill="#1b1830" stroke="#a78bfa" stroke-width="1.4"/>' +
    '<text x="180" y="178" text-anchor="middle" class="ut" fill="#c4b5fd">' + lbl("cmp3", l) + '</text>'
  );
}