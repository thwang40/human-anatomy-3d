// Animated SVG diagrams for the 12 Athlete's Foot & Nail Fungus steps (5 languages).

const L = (lang, zh, en, id, ja, fr) =>
  lang === "zh-TW" ? zh : lang === "id" ? id : lang === "ja" ? ja : lang === "fr" ? fr : en;

const WRAP = (inner) => `<svg viewBox="0 0 360 156" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img">
  <defs>
    <linearGradient id="ftBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#063d35"/>
      <stop offset="100%" stop-color="#071f24"/>
    </linearGradient>
    <linearGradient id="ftMint" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#2dd4bf"/>
    </linearGradient>
    <linearGradient id="ftWarn" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#f59e0b"/>
    </linearGradient>
    <style>
      svg text.lb{font:600 10px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;fill:#e2f8f1}
      svg text.sm{font:500 8.5px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;fill:#99d5c9}
      svg text.hi{font:700 11px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;fill:#5eead4}
      svg text.wa{font:700 10.5px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;fill:#fcd34d}
      svg text.rd{font:700 10.5px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;fill:#fda4af}
      @keyframes ftFloat{0%,100%{transform:translateY(0);opacity:.45}50%{transform:translateY(-6px);opacity:.95}}
      @keyframes ftPulse{0%,100%{opacity:.5;transform:scale(.96)}50%{opacity:1;transform:scale(1.04)}}
      @keyframes ftFlow{from{stroke-dashoffset:24}to{stroke-dashoffset:0}}
      .fl{animation:ftFloat 2.4s ease-in-out infinite}
      .fl2{animation:ftFloat 2.9s ease-in-out .6s infinite}
      .pu{animation:ftPulse 2.1s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
      .fw{stroke-dasharray:6 6;animation:ftFlow 1.5s linear infinite}
    </style>
  </defs>
  <rect width="360" height="156" rx="12" fill="url(#ftBg)"/>
  ${inner}
</svg>`;

export function footSvg(art, lang = "en") {
  switch (art) {
    case "ft_sauna":
      return WRAP(`
        <path d="M34 106 Q38 66 72 62 L116 64 Q142 74 166 90 Q186 98 184 114 L36 114 Z" fill="#134e4a" stroke="#5eead4" stroke-width="1.6"/>
        <path d="M40 114 L182 114 L180 124 L38 124 Z" fill="#0f766e" opacity=".85"/>
        <path class="fl" d="M72 55 Q68 45 74 36" stroke="#fbbf24" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path class="fl2" d="M98 53 Q94 42 100 33" stroke="#fbbf24" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path class="fl" d="M124 58 Q120 48 126 39" stroke="#fbbf24" stroke-width="2" fill="none" stroke-linecap="round"/>
        <circle class="pu" cx="144" cy="96" r="4" fill="#fcd34d"/>
        <circle class="pu" cx="156" cy="102" r="3.2" fill="#fb923c"/>
        <circle class="pu" cx="132" cy="103" r="2.8" fill="#fde68a"/>
        <rect x="202" y="24" width="140" height="108" rx="10" fill="#0d2f2d" stroke="#2dd4bf" stroke-opacity=".4"/>
        <text x="214" y="45" class="hi">${L(lang,"鞋子 = 黴菌三溫暖","Shoe = Fungus Sauna","Sepatu = Sauna Jamur","靴の中＝カビのサウナ","Chaussure = Sauna")}</text>
        <text x="214" y="68" class="lb">• ${L(lang,"悶熱（約 30–37°C）","Warmth","Panas terperangkap","あたたかい","Chaleur")}</text>
        <text x="214" y="88" class="lb">• ${L(lang,"流汗潮濕","Sweat & moisture","Lembap & keringat","汗と湿気","Humidité")}</text>
        <text x="214" y="108" class="lb">• ${L(lang,"專吃角蛋白","Feeds on keratin","Makan keratin","角質を食べる","Mange la kératine")}</text>
        <text x="38" y="142" class="sm">${L(lang,"皮癬菌在溫暖潮濕的趾縫最容易繁殖","Dermatophytes thrive in warm, damp toe webs","Jamur suka sela jari yang hangat & lembap","指の間の湿気でカビが増えやすい","Les dermatophytes adorent l'humidité")}</text>
      `);

    case "ft_types":
      return WRAP(`
        <rect x="14" y="20" width="104" height="116" rx="9" fill="#0d2f2d" stroke="#34d399" stroke-opacity=".55"/>
        <text x="66" y="38" text-anchor="middle" class="hi">${L(lang,"1. 趾間型","1. Interdigital","1. Sela jari","1. 趾間型","1. Interdigital")}</text>
        <g transform="translate(36,48)">
          <rect x="0" y="16" width="12" height="32" rx="6" fill="#d6b49c"/>
          <rect x="15" y="12" width="12" height="36" rx="6" fill="#d6b49c"/>
          <rect x="30" y="16" width="12" height="32" rx="6" fill="#d6b49c"/>
          <ellipse class="pu" cx="28" cy="34" rx="4" ry="9" fill="#f8fafc" opacity=".9"/>
        </g>
        <text x="66" y="114" text-anchor="middle" class="sm">${L(lang,"4–5 趾縫發白脫皮","4th–5th toe peeling","Putih & mengelupas","指の間が白くむける","Peau blanche qui pèle")}</text>
        <rect x="128" y="20" width="104" height="116" rx="9" fill="#0d2f2d" stroke="#fbbf24" stroke-opacity=".55"/>
        <text x="180" y="38" text-anchor="middle" class="wa">${L(lang,"2. 厚皮脫屑型","2. Moccasin","2. Telapak kering","2. 角質増殖型","2. Mocassin")}</text>
        <ellipse cx="180" cy="76" rx="22" ry="26" fill="#d6b49c"/>
        <path d="M164 68 L174 72 L166 80 M184 65 L194 70 L185 84 M172 86 L186 90" stroke="#fef3c7" stroke-width="1.6" fill="none"/>
        <text x="180" y="114" text-anchor="middle" class="sm">${L(lang,"整片腳底乾裂脫屑","Dry scaly sole","Telapak kering bersisik","足裏がカサカサ","Plante sèche squameuse")}</text>
        <rect x="242" y="20" width="104" height="116" rx="9" fill="#0d2f2d" stroke="#fb7185" stroke-opacity=".55"/>
        <text x="294" y="38" text-anchor="middle" class="rd">${L(lang,"3. 水泡型","3. Vesicular","3. Lepuh kecil","3. 小水疱型","3. Vésiculaire")}</text>
        <ellipse cx="294" cy="76" rx="22" ry="26" fill="#d6b49c"/>
        <circle class="pu" cx="286" cy="72" r="4.5" fill="#fda4af" stroke="#fff" stroke-width="1"/>
        <circle class="pu" cx="298" cy="68" r="3.8" fill="#fda4af" stroke="#fff" stroke-width="1"/>
        <circle class="pu" cx="294" cy="82" r="4.2" fill="#fda4af" stroke="#fff" stroke-width="1"/>
        <text x="294" y="114" text-anchor="middle" class="sm">${L(lang,"足弓側邊小水泡癢","Itchy small blisters","Bintik lepuh gatal","小さな水ぶくれ","Petites cloques")}</text>
      `);

    case "ft_spread":
      return WRAP(`
        <rect x="18" y="24" width="96" height="92" rx="10" fill="#0d2f2d" stroke="#fbbf24" stroke-opacity=".5"/>
        <text x="66" y="44" text-anchor="middle" class="wa">${L(lang,"潮濕地板","Damp Floors","Lantai Basah","ぬれた床","Sols humides")}</text>
        <rect x="34" y="54" width="64" height="44" rx="4" fill="#115e59" stroke="#5eead4" stroke-width="1"/>
        <line x1="66" y1="54" x2="66" y2="98" stroke="#5eead4" stroke-opacity=".4"/>
        <line x1="34" y1="76" x2="98" y2="76" stroke="#5eead4" stroke-opacity=".4"/>
        <circle class="pu" cx="50" cy="66" r="3" fill="#fcd34d"/>
        <circle class="pu" cx="80" cy="86" r="3" fill="#fcd34d"/>
        <path class="fw" d="M118 70 L146 70" stroke="#5eead4" stroke-width="2.4" fill="none"/>
        <polygon points="146,65 154,70 146,75" fill="#5eead4"/>
        <rect x="156" y="24" width="92" height="92" rx="10" fill="#0d2f2d" stroke="#fb7185" stroke-opacity=".5"/>
        <text x="202" y="44" text-anchor="middle" class="rd">${L(lang,"共用物品","Shared Items","Barang Bareng","共用アイテム","Objets partagés")}</text>
        <ellipse cx="188" cy="76" rx="10" ry="18" fill="#2dd4bf" opacity=".7"/>
        <rect x="206" y="60" width="24" height="32" rx="3" fill="#99f6e4" opacity=".75"/>
        <text x="202" y="106" text-anchor="middle" class="sm">${L(lang,"拖鞋・毛巾・腳墊","Slippers & towels","Sandal & handuk","スリッパ・タオル","Chaussons & serviettes")}</text>
        <path class="fw" d="M252 70 L276 70" stroke="#5eead4" stroke-width="2.4" fill="none"/>
        <polygon points="276,65 284,70 276,75" fill="#5eead4"/>
        <rect x="286" y="24" width="60" height="92" rx="10" fill="#0d2f2d" stroke="#34d399" stroke-opacity=".6"/>
        <text x="316" y="48" text-anchor="middle" class="hi">${L(lang,"家人","Family","Keluarga","家族","Famille")}</text>
        <circle cx="316" cy="74" r="14" fill="#134e4a" stroke="#5eead4" stroke-width="1.4"/>
        <text x="316" y="78" text-anchor="middle" font-size="14">🦶</text>
        <text x="180" y="140" text-anchor="middle" class="sm">${L(lang,"泳池、健身房更衣室與家中浴室最容易傳染","Pools, gym showers & home bathrooms spread spores fast","Kolam, ruang ganti gym & kamar mandi rumah mudah menular","プール・ジム・お風呂場でうつりやすい","Piscines, vestiaires et salles de bain")}</text>
      `);

    case "ft_nail":
      return WRAP(`
        <text x="90" y="24" text-anchor="middle" class="hi">${L(lang,"健康指甲（平貼瓦片）","Healthy Nail (Flat Tile)","Kuku Sehat","健康な爪","Ongle sain")}</text>
        <path d="M26 88 Q90 82 154 88 L154 114 L26 114 Z" fill="#d6b49c"/>
        <path d="M36 74 Q90 66 150 74 L150 86 Q90 80 36 86 Z" fill="#e2f8f1" stroke="#34d399" stroke-width="1.6"/>
        <text x="90" y="132" text-anchor="middle" class="sm">${L(lang,"透明平滑、緊貼甲床","Smooth, clear & flat","Bening & menempel rata","透明でなめらか","Lisse et transparent")}</text>
        <text x="270" y="24" text-anchor="middle" class="wa">${L(lang,"灰指甲（黴菌躲瓦片下）","Nail Fungus (Under Tile)","Jamur Kuku (Tebal)","爪水虫（厚く黄ばむ）","Mycose (Épaissi)")}</text>
        <path d="M206 94 Q270 90 334 96 L334 114 L206 114 Z" fill="#d6b49c"/>
        <path class="pu" d="M236 82 Q285 74 332 82 L332 95 Q285 90 236 94 Z" fill="#b45309" opacity=".85"/>
        <path d="M214 70 Q274 50 334 62 L332 80 Q274 72 214 84 Z" fill="#fde68a" stroke="#f59e0b" stroke-width="2"/>
        <text x="270" y="132" text-anchor="middle" class="sm">${L(lang,"變厚、變黃、脆裂、與甲床分離","Thick, yellow, crumbly & lifting","Tebal, kuning, rapuh & terangkat","厚い・黄ばむ・ボロボロ","Épais, jaune, friable")}</text>
      `);

    case "ft_lookalike":
      return WRAP(`
        <rect x="16" y="18" width="154" height="120" rx="10" fill="#0d2f2d" stroke="#2dd4bf" stroke-opacity=".45"/>
        <text x="93" y="38" text-anchor="middle" class="hi">${L(lang,"很像灰指甲的其他原因","Look-Alikes (Not Fungus)","Mirip Tapi Bukan Jamur","カビ以外の原因","Faux amis (pas mycose)")}</text>
        <text x="28" y="62" class="lb">• ${L(lang,"鞋子太緊／反覆撞傷","Tight shoes / trauma","Sepatu sempit / benturan","靴の圧迫・けが","Chaussures / chocs")}</text>
        <text x="28" y="82" class="lb">• ${L(lang,"乾癬（銀屑病）","Psoriasis","Psoriasis","乾癬","Psoriasis")}</text>
        <text x="28" y="102" class="lb">• ${L(lang,"濕疹或老化","Eczema / aging","Eksim / penuaan","湿疹・加齢","Eczéma")}</text>
        <text x="28" y="124" class="hi">→ ${L(lang,"刮甲屑 KOH 顯微鏡確認","KOH scraping test","Tes kerok KOH","顕微鏡検査で確認","Test KOH")}</text>
        <rect x="186" y="18" width="158" height="120" rx="10" fill="#2b121b" stroke="#fb7185" stroke-width="1.5"/>
        <text x="265" y="38" text-anchor="middle" class="rd">⚠ ${L(lang,"深黑色縱紋警訊","Dark Streak Warning","Garis Gelap di Kuku","黒い縦線に注意","Bande sombre")}</text>
        <rect x="242" y="48" width="46" height="46" rx="14" fill="#f1d5c5" stroke="#fda4af" stroke-width="1.4"/>
        <rect class="pu" x="261" y="49" width="8" height="44" fill="#1e1b24"/>
        <text x="265" y="110" text-anchor="middle" class="lb">${L(lang,"務必就醫排除黑色素瘤","Check to rule out melanoma","Cek dokter: cegah melanoma","必ず皮膚科で確認","Vérifier pour mélanome")}</text>
        <text x="265" y="126" text-anchor="middle" class="sm">${L(lang,"不要當成灰指甲自行擦藥","Do not self-treat as fungus","Jangan diobati sendiri","自己判断で放置しない","Ne pas traiter seul")}</text>
      `);

    case "ft_relapse":
      return WRAP(`
        <circle cx="180" cy="78" r="52" fill="none" stroke="#f59e0b" stroke-width="2.2" class="fw"/>
        <rect x="114" y="14" width="132" height="28" rx="8" fill="#0d2f2d" stroke="#fbbf24"/>
        <text x="180" y="32" text-anchor="middle" class="wa">${L(lang,"1. 不癢就太早停藥","1. Stop cream too early","1. Berhenti krim terlalu cepat","1. 薬を早くやめる","1. Arrêt trop tôt")}</text>
        <rect x="16" y="96" width="144" height="36" rx="8" fill="#0d2f2d" stroke="#fb7185"/>
        <text x="88" y="112" text-anchor="middle" class="rd">${L(lang,"2. 舊鞋＋灰指甲留菌","2. Shoes & nail reservoir","2. Sepatu & kuku simpan spora","2. 靴と爪にカビが残る","2. Chaussures & ongles")}</text>
        <text x="88" y="125" text-anchor="middle" class="sm">${L(lang,"孢子持續掉回腳皮","Spores re-seed skin","Spora balik ke kulit","再び皮膚にうつる","Réinfection continue")}</text>
        <rect x="200" y="96" width="144" height="36" rx="8" fill="#0d2f2d" stroke="#34d399"/>
        <text x="272" y="112" text-anchor="middle" class="hi">${L(lang,"3. 家人未同步治療","3. Household ping-pong","3. Saling tular di rumah","3. 家族でうつし合う","3. Contagion familiale")}</text>
        <text x="272" y="125" text-anchor="middle" class="sm">${L(lang,"浴室拖鞋互相傳染","Passed back at home","Kambuh lagi di rumah","家でまたうつる","Retour à la maison")}</text>
      `);

    case "ft_cream":
      return WRAP(`
        <text x="24" y="30" class="hi">${L(lang,"抗黴菌藥膏療程（通常 2–4 週）","Antifungal Cream Course (2–4 Weeks)","Pemakaian Krim Antijamur (2–4 Minggu)","塗り薬の目安（2〜4週間）","Crème antifongique (2 à 4 sem.)")}</text>
        <rect x="24" y="44" width="150" height="22" rx="6" fill="#34d399"/>
        <rect x="178" y="44" width="158" height="22" rx="6" fill="#2dd4bf" stroke="#99f6e4" stroke-dasharray="4 3"/>
        <text x="99" y="59" text-anchor="middle" font-size="9.5" font-weight="700" fill="#042f2e">${L(lang,"症狀消退（1–2 週）","Looks clear (1–2 wk)","Kelihatan bersih","見た目が改善","Semble guéri")}</text>
        <text x="257" y="59" text-anchor="middle" font-size="9.5" font-weight="700" fill="#042f2e">${L(lang,"★ 再多擦 1–2 週清孢子","★ +1–2 extra weeks!","★ +1–2 minggu lagi!","★ さらに1〜2週間継続","★ +1–2 sem. en plus")}</text>
        <rect x="24" y="84" width="312" height="54" rx="10" fill="#2b121b" stroke="#fb7185" stroke-width="1.4"/>
        <text x="40" y="106" class="rd">✕ ${L(lang,"不要單擦類固醇止癢膏！","Never use steroid cream alone!","Jangan pakai krim steroid sendirian!","ステロイドだけの薬はNG！","Jamais de cortisone seule !")}</text>
        <text x="40" y="125" class="sm">${L(lang,"類固醇暫時壓住發紅，卻會削弱局部抵抗力，讓黴菌越長越廣","Steroids hide redness while letting fungus spread faster","Steroid cuma redain merah tapi bikin jamur makin luas","赤みは引いてもカビがさらに広がります","La cortisone masque la rougeur et aggrave la mycose")}</text>
      `);

    case "ft_oral":
      return WRAP(`
        <rect x="16" y="18" width="154" height="120" rx="10" fill="#0d2f2d" stroke="#5eead4" stroke-opacity=".5"/>
        <text x="93" y="38" text-anchor="middle" class="hi">${L(lang,"外用抗黴菌指甲油","Topical Lacquer","Cat Kuku Antijamur","塗り薬タイプ","Vernis antifongique")}</text>
        <rect x="76" y="48" width="34" height="32" rx="6" fill="#2dd4bf" opacity=".8"/>
        <rect x="86" y="40" width="14" height="10" rx="2" fill="#0f766e"/>
        <text x="93" y="98" text-anchor="middle" class="lb">${L(lang,"適合：輕微、剛開始","Best for: mild, early","Cocok: kasus ringan","軽い・初期の爪向け","Formes légères")}</text>
        <text x="93" y="116" text-anchor="middle" class="sm">${L(lang,"滲透厚甲較有限","Harder to penetrate","Sulit tembus kuku tebal","厚い爪には届きにくい","Pénètre peu l'ongle épais")}</text>
        <rect x="186" y="18" width="158" height="120" rx="10" fill="#0d2f2d" stroke="#fbbf24" stroke-opacity=".6"/>
        <text x="265" y="38" text-anchor="middle" class="wa">${L(lang,"口服處方藥（中重度）","Oral Pills (Mod–Severe)","Obat Minum (Sedang–Berat)","飲み薬（医師処方）","Comprimés (Ordonnance)")}</text>
        <rect class="pu" x="240" y="50" width="50" height="22" rx="11" fill="#fbbf24"/>
        <line x1="265" y1="50" x2="265" y2="72" stroke="#78350f" stroke-width="1.5"/>
        <text x="265" y="92" text-anchor="middle" class="lb">${L(lang,"如 terbinafine 約 12 週","e.g. terbinafine ~12 wks","Terbinafine ~12 minggu","テルビナフィン約12週","Terbinafine ~12 sem.")}</text>
        <text x="265" y="110" text-anchor="middle" class="sm">${L(lang,"醫師視情況抽血看肝功能","Doctor may check liver","Dokter cek fungsi hati","必要に応じて肝機能検査","Bilan hépatique si besoin")}</text>
        <text x="265" y="126" text-anchor="middle" class="sm">${L(lang,"雷射實證較不一致","Laser: mixed evidence","Laser: bukti beragam","レーザーは結果に差","Laser : preuves mitigées")}</text>
      `);

    case "ft_timeline": {
      const stages = [
        { x: 26,  pct: 0.08, lbl: L(lang,"第 0 月","Mo 0","Bln 0","0か月","0 mois") },
        { x: 112, pct: 0.35, lbl: L(lang,"3–4 月","3–4 mo","3–4 bln","3〜4か月","3–4 mois") },
        { x: 198, pct: 0.68, lbl: L(lang,"8–9 月","8–9 mo","8–9 bln","8〜9か月","8–9 mois") },
        { x: 284, pct: 1.00, lbl: L(lang,"12–18 月","12–18 mo","12–18 bln","12〜18か月","12–18 mois") },
      ];
      const bars = stages.map(({ x, pct, lbl }) => {
        const h = 62, clearH = Math.round(h * pct), yBase = 108 - clearH;
        return `<rect x="${x}" y="46" width="50" height="${h}" rx="12" fill="#f59e0b" opacity=".85" stroke="#fcd34d" stroke-width="1.2"/>`
          + `<rect x="${x}" y="${yBase}" width="50" height="${clearH}" rx="10" fill="#a7f3d0" stroke="#34d399" stroke-width="1.4"/>`
          + `<text x="${x+25}" y="128" text-anchor="middle" class="lb">${lbl}</text>`;
      }).join("");
      return WRAP(`
        <text x="180" y="24" text-anchor="middle" class="hi">${L(lang,"像換新屋瓦：看根部透明新甲慢慢往外推","Replacing the Roof Tile: Watch Clear Nail Grow Out","Tunggu Kuku Baru Bening Tumbuh dari Pangkal","根元からきれいな爪が伸びて押し出す","Suivre la repousse saine depuis la base")}</text>
        ${bars}
        <text x="180" y="146" text-anchor="middle" class="sm">${L(lang,"綠色＝健康透明新甲｜黃色＝正被推出的舊甲","Mint = clear new nail | Amber = old nail pushed out","Hijau = kuku baru bening | Kuning = kuku lama","緑＝新しい爪｜黄＝押し出される古い爪","Vert = ongle neuf | Jaune = ancien ongle")}</text>
      `);
    }

    case "ft_dry":
      return WRAP(`
        <rect x="14" y="20" width="160" height="54" rx="9" fill="#0d2f2d" stroke="#34d399" stroke-opacity=".55"/>
        <text x="26" y="42" class="hi">1. ${L(lang,"擦乾腳趾縫","Dry between toes","Keringin sela jari","指の間を乾かす","Sécher les orteils")}</text>
        <text x="26" y="60" class="sm">${L(lang,"毛巾輕按或吹風機冷風","Towel or cool hair dryer","Handuk / angin dingin","タオルや冷風で乾燥","Serviette ou air frais")}</text>
        <rect x="186" y="20" width="160" height="54" rx="9" fill="#0d2f2d" stroke="#34d399" stroke-opacity=".55"/>
        <text x="198" y="42" class="hi">2. ${L(lang,"每天換透氣襪","Fresh breathable socks","Kaus kaki adem tiap hari","通気性のよい靴下","Chaussettes respirantes")}</text>
        <text x="198" y="60" class="sm">${L(lang,"流汗多就多換一雙","Change sooner if sweaty","Ganti lagi kalau basah","汗をかいたら交換","Changer chaque jour")}</text>
        <rect x="14" y="84" width="160" height="54" rx="9" fill="#0d2f2d" stroke="#2dd4bf" stroke-opacity=".55"/>
        <text x="26" y="106" class="hi">3. ${L(lang,"鞋子輪流穿","Rotate 2+ pairs of shoes","Ganti-ganti sepatu","靴を2足以上で交代","Alterner les chaussures")}</text>
        <text x="26" y="124" class="sm">${L(lang,"每雙風乾 24–48 小時","Dry each pair 24–48 h","Keringkan 24–48 jam","24〜48時間休ませる","Sécher 24 à 48 h")}</text>
        <rect x="186" y="84" width="160" height="54" rx="9" fill="#0d2f2d" stroke="#2dd4bf" stroke-opacity=".55"/>
        <text x="198" y="106" class="hi">4. ${L(lang,"抗黴菌鞋粉","Antifungal powder","Bedak antijamur","抗真菌パウダー","Poudre antifongique")}</text>
        <text x="198" y="124" class="sm">${L(lang,"腳汗多的人灑在鞋內","Helps keep shoes dry","Bantu sepatu tetap kering","汗が多い方に有効","Garde les chaussures sèches")}</text>
      `);

    case "ft_home":
      return WRAP(`
        <rect x="14" y="20" width="104" height="116" rx="10" fill="#0d2f2d" stroke="#34d399" stroke-opacity=".5"/>
        <text x="66" y="46" text-anchor="middle" font-size="22">🩴</text>
        <text x="66" y="72" text-anchor="middle" class="hi">${L(lang,"公共淋浴穿拖鞋","Public Slippers","Sandal Umum","公共場はサンダル","Sandales publiques")}</text>
        <text x="66" y="94" text-anchor="middle" class="sm">${L(lang,"泳池・健身房","Pools & gyms","Kolam & gym","プール・ジム","Piscines & gyms")}</text>
        <text x="66" y="112" text-anchor="middle" class="sm">${L(lang,"不赤腳踩濕地","Never barefoot","Jangan nyeker","はだしを避ける","Pas pieds nus")}</text>
        <rect x="128" y="20" width="104" height="116" rx="10" fill="#0d2f2d" stroke="#fbbf24" stroke-opacity=".5"/>
        <text x="180" y="46" text-anchor="middle" font-size="22">✂️</text>
        <text x="180" y="72" text-anchor="middle" class="wa">${L(lang,"指甲剪不共用","Own Nail Clipper","Gunting Sendiri","爪切りは専用","Coupe-ongles perso")}</text>
        <text x="180" y="94" text-anchor="middle" class="sm">${L(lang,"好甲壞甲分開剪","Separate healthy","Pisah kuku sehat","健康な爪と分ける","Séparer les ongles")}</text>
        <text x="180" y="112" text-anchor="middle" class="sm">${L(lang,"毛巾拖鞋分開用","Own towel/slipper","Handuk sendiri","タオルも別々に","Serviette personnelle")}</text>
        <rect x="242" y="20" width="104" height="116" rx="10" fill="#0d2f2d" stroke="#2dd4bf" stroke-opacity=".5"/>
        <text x="294" y="46" text-anchor="middle" font-size="22">☀️</text>
        <text x="294" y="72" text-anchor="middle" class="hi">${L(lang,"熱洗曝曬＋全家治","Hot Wash & Family","Cuci Panas & Keluarga","熱湯洗い・家族治療","Lavage chaud & famille")}</text>
        <text x="294" y="94" text-anchor="middle" class="sm">${L(lang,"襪子溫熱洗或曬太陽","Hot wash / sun dry","Air panas / jemur","お湯洗い・日光","Eau chaude / soleil")}</text>
        <text x="294" y="112" text-anchor="middle" class="sm">${L(lang,"家人同步治療","Treat household","Obati barengan","家族も一緒に治療","Traiter ensemble")}</text>
      `);

    case "ft_sugar":
    default:
      return WRAP(`
        <rect x="16" y="18" width="154" height="120" rx="10" fill="#0d2f2d" stroke="#34d399" stroke-opacity=".55"/>
        <text x="93" y="38" text-anchor="middle" class="hi">${L(lang,"每天十秒檢查雙腳","Daily 10-Sec Foot Check","Cek Kaki Tiap Hari","毎日10秒の足チェック","Vérifier chaque jour")}</text>
        <text x="28" y="62" class="lb">• ${L(lang,"血糖偏高：癒合較慢","Higher sugar → slow heal","Gula tinggi → lambat sembuh","高血糖は治りが遅い","Glycémie → cicatrisation lente")}</text>
        <text x="28" y="84" class="lb">• ${L(lang,"看腳底與每道趾縫","Check sole & toe webs","Cek telapak & sela jari","足裏と指の間を見る","Plante et orteils")}</text>
        <text x="28" y="106" class="lb">• ${L(lang,"及早處理小破皮","Treat tiny cracks early","Rawat luka retak cepat","小さなひびを早めに","Soigner tôt les fissures")}</text>
        <rect x="186" y="18" width="158" height="120" rx="10" fill="#2b121b" stroke="#fb7185" stroke-width="1.5"/>
        <text x="265" y="38" text-anchor="middle" class="rd">🚨 ${L(lang,"細菌感染紅旗警訊","Red Flags (Cellulitis)","Tanda Bahaya (Selulitis)","受診すべき危険サイン","Signes d'alerte")}</text>
        <text x="198" y="62" class="lb">• ${L(lang,"深裂口或流膿","Deep cracks / pus","Luka retak / nanah","深いひび割れ・膿","Fissures profondes / pus")}</text>
        <text x="198" y="82" class="lb">• ${L(lang,"紅腫範圍擴大","Spreading redness","Merah melebar","赤みや腫れの広がり","Rougeur qui s'étend")}</text>
        <text x="198" y="102" class="lb">• ${L(lang,"局部發熱、劇痛","Warmth & swelling","Terasa hangat & bengkak","熱っぽさ・強い痛み","Chaleur & gonflement")}</text>
        <text x="265" y="126" text-anchor="middle" class="rd">→ ${L(lang,"盡快看皮膚科或醫師","See a doctor promptly","Cepat ke dokter kulit","早めに皮膚科へ","Consulter rapidement")}</text>
      `);
  }
}