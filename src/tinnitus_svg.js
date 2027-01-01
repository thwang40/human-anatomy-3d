// Animated SVG diagrams for the 12 Understanding Tinnitus steps (5 languages).

const L = (lang, zh, en, id, ja, fr) =>
  lang === "zh-TW" ? zh : lang === "id" ? id : lang === "ja" ? ja : lang === "fr" ? fr : en;

const WRAP = (inner) => `<svg viewBox="0 0 360 156" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img">
  <defs>
    <linearGradient id="tnBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3b1d0c"/>
      <stop offset="100%" stop-color="#191321"/>
    </linearGradient>
    <linearGradient id="tnGold" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#f97316"/>
    </linearGradient>
    <linearGradient id="tnCalm" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#38bdf8"/>
    </linearGradient>
    <style>
      #tinnitus-art svg text.tn-lb{font:600 10px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;fill:#fef3c7}
      #tinnitus-art svg text.tn-sm{font:500 8.5px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;fill:#fcd34d}
      #tinnitus-art svg text.tn-hi{font:700 11px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;fill:#fde68a}
      #tinnitus-art svg text.tn-ok{font:700 10.5px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;fill:#6ee7b7}
      #tinnitus-art svg text.tn-rd{font:700 10.5px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;fill:#fda4af}
      @keyframes tnWave{0%,100%{opacity:.3;transform:scale(.94)}50%{opacity:1;transform:scale(1.06)}}
      @keyframes tnPulse{0%,100%{opacity:.55;transform:scale(.96)}50%{opacity:1;transform:scale(1.05)}}
      @keyframes tnFlow{from{stroke-dashoffset:24}to{stroke-dashoffset:0}}
      #tinnitus-art svg .tn-wv{animation:tnWave 1.9s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
      #tinnitus-art svg .tn-wv2{animation:tnWave 1.9s ease-in-out .5s infinite;transform-box:fill-box;transform-origin:center}
      #tinnitus-art svg .tn-pu{animation:tnPulse 2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
      #tinnitus-art svg .tn-fw{stroke-dasharray:6 6;animation:tnFlow 1.4s linear infinite}
    </style>
  </defs>
  <rect width="360" height="156" rx="12" fill="url(#tnBg)"/>
  ${inner}
</svg>`;

export function tinnitusSvg(art, lang) {
  switch (art) {
    case "tn_pathway":
      return WRAP(`
        <text x="180" y="20" text-anchor="middle" class="tn-hi">${L(lang,"聲音進大腦的四站旅程","Sound's 4-Stop Journey to the Brain","4 Tahap Perjalanan Suara","音が脳に届く4つのステップ","Les 4 étapes du son vers le cerveau")}</text>
        <g class="tn-wv" fill="none" stroke="#fbbf24" stroke-width="2" stroke-linecap="round">
          <path d="M22,68 Q30,78 22,88"/><path d="M32,62 Q43,78 32,94"/>
        </g>
        <rect x="46" y="64" width="60" height="28" rx="10" fill="rgba(251,191,36,.16)" stroke="#fbbf24"/>
        <text x="76" y="81" text-anchor="middle" class="tn-lb">${L(lang,"外耳道","Ear canal","Saluran","外耳道","Conduit")}</text>
        <line x1="106" y1="78" x2="122" y2="78" stroke="#fde68a" stroke-width="2" class="tn-fw"/>
        <ellipse cx="136" cy="78" rx="12" ry="20" fill="rgba(249,115,22,.28)" stroke="#fb923c" stroke-width="2" class="tn-pu"/>
        <text x="136" y="114" text-anchor="middle" class="tn-sm">${L(lang,"鼓膜＋聽小骨","Eardrum + 3 bones","Gendang + 3 tulang","鼓膜＋耳小骨","Tympan + osselets")}</text>
        <line x1="150" y1="78" x2="178" y2="78" stroke="#fde68a" stroke-width="2" class="tn-fw"/>
        <g transform="translate(204,78)">
          <circle r="22" fill="rgba(251,191,36,.18)" stroke="#fbbf24" stroke-width="2"/>
          <path d="M0,-14 A14,14 0 1,1 -12,6 A9,9 0 1,1 5,4 A4,4 0 1,1 -1,-1" fill="none" stroke="#fde68a" stroke-width="2.5" stroke-linecap="round"/>
        </g>
        <text x="204" y="114" text-anchor="middle" class="tn-sm">${L(lang,"耳蝸（毛細胞）","Cochlea (hair cells)","Koklea (sel rambut)","蝸牛（有毛細胞）","Cochlée (cellules)")}</text>
        <line x1="228" y1="78" x2="262" y2="78" stroke="#fde68a" stroke-width="2.5" class="tn-fw"/>
        <text x="245" y="68" text-anchor="middle" class="tn-sm">${L(lang,"聽神經","Nerve","Saraf","聴神経","Nerf")}</text>
        <ellipse cx="304" cy="78" rx="36" ry="26" fill="rgba(251,146,60,.22)" stroke="#fdba74" stroke-width="2" class="tn-pu"/>
        <text x="304" y="76" text-anchor="middle" class="tn-lb">${L(lang,"大腦","Brain","Otak","脳の","Cerveau")}</text>
        <text x="304" y="90" text-anchor="middle" class="tn-sm">${L(lang,"聽覺區","Hearing area","Area dengar","聴覚エリア","Audition")}</text>
        <text x="180" y="142" text-anchor="middle" class="tn-sm">${L(lang,"毛細胞像鋼琴琴鍵，把震動轉成大腦聽得懂的電訊號","Hair cells act like piano keys turning vibration into nerve signals","Sel rambut kayak tuts piano yang ubah getaran jadi sinyal listrik","有毛細胞がピアノの鍵盤のように振動を電気に変えます","Les cellules ciliées agissent comme des touches de piano")}</text>
      `);

    case "tn_what":
      return WRAP(`
        <text x="180" y="20" text-anchor="middle" class="tn-hi">${L(lang,"常見耳鳴聲音與盛行率","Common Tinnitus Sounds & Prevalence","Jenis Bunyi Tinitus & Seberapa Umum","よくある耳鳴りの音と割合","Sons courants et fréquence")}</text>
        <rect x="16" y="34" width="160" height="106" rx="10" fill="rgba(251,191,36,.10)" stroke="rgba(251,191,36,.5)"/>
        <text x="96" y="54" text-anchor="middle" class="tn-lb">${L(lang,"主觀性耳鳴（最常見）","Subjective (Most Common)","Subjektif (Paling Umum)","自覚的耳鳴り（多い）","Subjectif (le plus courant)")}</text>
        <text x="96" y="76" text-anchor="middle" class="tn-hi">10 – 15%</text>
        <text x="96" y="94" text-anchor="middle" class="tn-sm">${L(lang,"大人有過經驗・多數良性","of adults · mostly harmless","orang dewasa · umumnya aman","の大人が経験・多くは良性","des adultes · souvent bénin")}</text>
        <text x="96" y="114" text-anchor="middle" class="tn-lb">${L(lang,"蟬叫・嗡嗡・滋滋・高音","Ringing · Buzz · Hiss · Cicada","Denging · Dengung · Desis","キーン・ジー・セミの声","Sifflement · Bourdonnement")}</text>
        <rect x="186" y="34" width="158" height="106" rx="10" fill="rgba(244,63,94,.14)" stroke="rgba(251,113,133,.65)"/>
        <text x="265" y="54" text-anchor="middle" class="tn-rd">${L(lang,"搏動性耳鳴（需檢查）","Pulsatile (Needs Check)","Pulsatil (Cek Dokter)","拍動性（受診が必要）","Pulsatile (à vérifier)")}</text>
        <path d="M204,88 L224,88 L234,68 L244,104 L254,78 L266,88 L326,88" fill="none" stroke="#fda4af" stroke-width="2.5" class="tn-fw"/>
        <text x="265" y="122" text-anchor="middle" class="tn-sm">${L(lang,"跟著心跳一拍一拍跳動","Beats in sync with your pulse","Berdenyut ikut detak jantung","心臓の脈と同じリズム","Suit le rythme du pouls")}</text>
      `);

    case "tn_volume":
      return WRAP(`
        <text x="180" y="20" text-anchor="middle" class="tn-hi">${L(lang,"為什麼晚上特別大聲？大腦「音量旋鈕」","Why It's Louder at Night: The Brain's Volume Knob","Kenapa Malam Makin Kenceng? Tombol Volume Otak","夜に大きく聞こえる理由：脳のボリューム","Pourquoi c'est plus fort la nuit")}</text>
        <rect x="18" y="36" width="100" height="96" rx="10" fill="rgba(255,255,255,.05)" stroke="rgba(251,191,36,.45)"/>
        <text x="68" y="56" text-anchor="middle" class="tn-lb">${L(lang,"毛細胞受損","Hair Cells Down","Sel Rambut Aus","有毛細胞が減る","Cellules usées")}</text>
        <line x1="36" y1="108" x2="100" y2="108" stroke="#fbbf24" stroke-width="2"/>
        <path d="M44,108 L44,82 M56,108 L56,84 M68,108 L78,98 M82,108 L92,100" stroke="#fde68a" stroke-width="3" stroke-linecap="round"/>
        <text x="68" y="124" text-anchor="middle" class="tn-sm">${L(lang,"訊號變少","Fewer signals","Sinyal kurang","信号が減る","Moins de signaux")}</text>
        <line x1="120" y1="84" x2="138" y2="84" stroke="#fbbf24" stroke-width="2.5" class="tn-fw"/>
        <g transform="translate(180,84)">
          <circle r="32" fill="rgba(249,115,22,.22)" stroke="#fb923c" stroke-width="2.5" class="tn-pu"/>
          <line x1="0" y1="0" x2="18" y2="-16" stroke="#fef3c7" stroke-width="3.5" stroke-linecap="round"/>
          <text x="0" y="48" text-anchor="middle" class="tn-lb">${L(lang,"大腦轉大音量","Brain Turns Up Gain","Otak Naikin Volume","脳が音量UP","Le cerveau monte")}</text>
        </g>
        <line x1="218" y1="84" x2="236" y2="84" stroke="#fbbf24" stroke-width="2.5" class="tn-fw"/>
        <rect x="240" y="36" width="104" height="96" rx="10" fill="rgba(56,189,248,.10)" stroke="rgba(125,211,252,.5)"/>
        <text x="292" y="56" text-anchor="middle" class="tn-lb">${L(lang,"夜晚房間安靜","Quiet Bedroom","Kamar Sepi","静かな夜","Chambre calme")}</text>
        <text x="292" y="84" text-anchor="middle" class="tn-hi">📻 ~~~~</text>
        <text x="292" y="106" text-anchor="middle" class="tn-sm">${L(lang,"少了背景音遮蓋","No background noise","Suara latar hilang","環境音がない","Sans bruit de fond")}</text>
        <text x="292" y="122" text-anchor="middle" class="tn-sm">${L(lang,"收音機沙沙聲浮現","Radio hiss stands out","Desis makin jelas","雑音が目立つ","Le grésillement ressort")}</text>
      `);

    case "tn_noise_age":
      return WRAP(`
        <text x="180" y="20" text-anchor="middle" class="tn-hi">${L(lang,"兩大主因：噪音傷害 vs 年齡退化","Top 2 Causes: Noise Exposure vs Aging","2 Penyebab Utama: Bising vs Usia","2大原因：大きな音と年齢","2 causes majeures : bruit et âge")}</text>
        <rect x="18" y="34" width="156" height="106" rx="10" fill="rgba(249,115,22,.16)" stroke="#fb923c"/>
        <text x="96" y="56" text-anchor="middle" class="tn-lb">${L(lang,"🔊 噪音暴露","🔊 Loud Noise","🔊 Suara Bising","🔊 大きな音","🔊 Bruit fort")}</text>
        <text x="96" y="78" text-anchor="middle" class="tn-sm">${L(lang,"耳機過大聲・演唱會・機械","Loud earphones · concerts · tools","Earphone kenceng · konser · mesin","大音量イヤホン・ライブ・工事","Écouteurs · concerts · outils")}</text>
        <path d="M40,118 L152,118" stroke="#fbbf24" stroke-width="2"/>
        <path d="M52,118 L52,96 M72,118 L86,108 M96,118 L112,110 M122,118 L138,112" stroke="#fda4af" stroke-width="3" stroke-linecap="round"/>
        <text x="96" y="133" text-anchor="middle" class="tn-sm">${L(lang,"像草皮被用力踩扁","Flattens hair cells like grass","Sel rambut rebah keinjek","有毛細胞が倒れる","Couche les cellules ciliées")}</text>
        <rect x="186" y="34" width="156" height="106" rx="10" fill="rgba(251,191,36,.12)" stroke="#fbbf24"/>
        <text x="264" y="56" text-anchor="middle" class="tn-lb">${L(lang,"⏳ 年齡聽力退化","⏳ Age-Related Loss","⏳ Faktor Usia","⏳ 年齢による変化","⏳ Vieillissement")}</text>
        <text x="264" y="78" text-anchor="middle" class="tn-sm">${L(lang,"高頻毛細胞最先自然磨損","High-frequency cells wear first","Nada tinggi aus duluan","高い音から先に減る","Aigus usés en premier")}</text>
        <path d="M206,100 Q245,102 285,114 T326,124" fill="none" stroke="#fde68a" stroke-width="2.5"/>
        <text x="264" y="133" text-anchor="middle" class="tn-sm">${L(lang,"最常見的慢性耳鳴原因","Most common chronic cause","Penyebab paling umum","いちばん多い原因","Cause chronique n°1")}</text>
      `);

    case "tn_ear_meds":
      return WRAP(`
        <text x="180" y="20" text-anchor="middle" class="tn-hi">${L(lang,"其他常見原因（許多可治療）","Other Common Causes (Many Treatable)","Penyebab Lain (Banyak yang Bisa Diobati)","その他の原因（治せるものも）","Autres causes fréquentes")}</text>
        <g>
          <rect x="16" y="34" width="158" height="50" rx="8" fill="rgba(251,191,36,.12)" stroke="rgba(251,191,36,.55)"/>
          <text x="95" y="54" text-anchor="middle" class="tn-lb">${L(lang,"🟡 耳垢塞住 / 中耳積水","🟡 Earwax / Middle-Ear Fluid","🟡 Kotoran / Cairan Telinga","🟡 耳あか・中耳の水","🟡 Cérumen / Otite")}</text>
          <text x="95" y="72" text-anchor="middle" class="tn-sm">${L(lang,"擋住外界聲音・清除常改善","Blocks sound · easy to fix","Tutup suara luar · mudah beres","外音をふさぐ・治りやすい","Bloque le son · réversible")}</text>
        </g>
        <g>
          <rect x="186" y="34" width="158" height="50" rx="8" fill="rgba(249,115,22,.14)" stroke="rgba(251,146,60,.6)"/>
          <text x="265" y="54" text-anchor="middle" class="tn-lb">${L(lang,"🌀 梅尼爾氏症","🌀 Ménière's Disease","🌀 Penyakit Ménière","🌀 メニエール病","🌀 Maladie de Ménière")}</text>
          <text x="265" y="72" text-anchor="middle" class="tn-sm">${L(lang,"暈眩＋聽力起伏＋耳悶脹","Vertigo + hearing swings + full","Pusing putar + penuh + naik-turun","めまい＋耳詰まり＋難聴","Vertiges + oreille bouchée")}</text>
        </g>
        <g>
          <rect x="16" y="92" width="328" height="50" rx="8" fill="rgba(244,63,94,.12)" stroke="rgba(251,113,133,.5)"/>
          <text x="180" y="112" text-anchor="middle" class="tn-lb">${L(lang,"💊 部分藥物（高劑量阿斯匹靈、某些抗生素／利尿劑／化療藥）","💊 Certain Medicines (High-dose aspirin, some antibiotics/diuretics/chemo)","💊 Obat Tertentu (Aspirin dosis tinggi, beberapa antibiotik/diuretik/kemo)","💊 一部の薬（高用量アスピリン・特定の抗生剤・利尿薬など）","💊 Certains médicaments (aspirine forte dose, antibiotiques, diurétiques)")}</text>
          <text x="180" y="130" text-anchor="middle" class="tn-rd">${L(lang,"⚠️ 千萬別自行停藥，請先和開藥醫師討論","⚠️ Never stop prescriptions yourself—ask your doctor first","⚠️ Jangan hentiin obat dokter sendiri—tanya dokter dulu","⚠️ 自己判断でやめず、必ず医師に相談しましょう","⚠️ N'arrêtez jamais un traitement sans avis médical")}</text>
        </g>
      `);

    case "tn_amplifiers":
      return WRAP(`
        <text x="180" y="20" text-anchor="middle" class="tn-hi">${L(lang,"把耳鳴音量「放大」的生活幫兇","Everyday Factors That Turn Tinnitus Up","Faktor yang Bikin Tinitus Makin Kenceng","耳鳴りを強くしやすい要因","Facteurs qui amplifient l'acouphène")}</text>
        <circle cx="180" cy="88" r="28" fill="rgba(249,115,22,.28)" stroke="#fb923c" stroke-width="2.5" class="tn-pu"/>
        <text x="180" y="85" text-anchor="middle" class="tn-lb">${L(lang,"大腦警報","Brain","Alarm","脳の警報","Alarme")}</text>
        <text x="180" y="99" text-anchor="middle" class="tn-sm">${L(lang,"放大耳鳴","Alarm UP","Otak Naik","過敏に","du cerveau")}</text>
        <rect x="18" y="38" width="110" height="36" rx="8" fill="rgba(251,191,36,.12)" stroke="#fbbf24"/>
        <text x="73" y="60" text-anchor="middle" class="tn-lb">${L(lang,"😣 壓力與焦慮","😣 Stress & Anxiety","😣 Stres & Cemas","😣 ストレス","😣 Stress")}</text>
        <rect x="232" y="38" width="110" height="36" rx="8" fill="rgba(251,191,36,.12)" stroke="#fbbf24"/>
        <text x="287" y="60" text-anchor="middle" class="tn-lb">${L(lang,"🌙 失眠與疲勞","🌙 Poor Sleep","🌙 Kurang Tidur","🌙 寝不足","🌙 Manque de sommeil")}</text>
        <rect x="18" y="104" width="110" height="36" rx="8" fill="rgba(251,191,36,.12)" stroke="#fbbf24"/>
        <text x="73" y="126" text-anchor="middle" class="tn-lb">${L(lang,"☕ 咖啡因／酒精","☕ Caffeine / Alcohol","☕ Kafein / Alkohol","☕ カフェイン・お酒","☕ Caféine / Alcool")}</text>
        <rect x="232" y="104" width="110" height="36" rx="8" fill="rgba(251,191,36,.12)" stroke="#fbbf24"/>
        <text x="287" y="126" text-anchor="middle" class="tn-lb">${L(lang,"😬 顳顎關節／肩頸","😬 TMJ & Neck","😬 Rahang & Leher","😬 あご・首こり","😬 Mâchoire / Cou")}</text>
        <line x1="128" y1="62" x2="154" y2="76" stroke="#fde68a" stroke-width="1.8" class="tn-fw"/>
        <line x1="232" y1="62" x2="206" y2="76" stroke="#fde68a" stroke-width="1.8" class="tn-fw"/>
        <line x1="128" y1="114" x2="154" y2="100" stroke="#fde68a" stroke-width="1.8" class="tn-fw"/>
        <line x1="232" y1="114" x2="206" y2="100" stroke="#fde68a" stroke-width="1.8" class="tn-fw"/>
      `);

    case "tn_sudden":
      return WRAP(`
        <rect x="14" y="14" width="332" height="128" rx="12" fill="rgba(244,63,94,.16)" stroke="#fb7185" stroke-width="2"/>
        <text x="180" y="38" text-anchor="middle" class="tn-rd">${L(lang,"🚨 單耳突發性耳聾＝耳鼻喉科急症！","🚨 Sudden One-Ear Hearing Loss = Emergency!","🚨 Tuli Mendadak Satu Telinga = Darurat!","🚨 片耳の突発性難聴＝すぐ耳鼻科へ！","🚨 Surdité brusque d'une oreille = Urgence !")}</text>
        <g transform="translate(88,88)">
          <circle r="30" fill="rgba(244,63,94,.26)" stroke="#fda4af" stroke-width="2.5" class="tn-pu"/>
          <text x="0" y="4" text-anchor="middle" class="tn-hi">72h</text>
          <text x="0" y="18" text-anchor="middle" class="tn-sm">${L(lang,"理想就醫","Ideal ENT","Ideal THT","理想の受診","Idéal ORL")}</text>
        </g>
        <line x1="124" y1="88" x2="162" y2="88" stroke="#fda4af" stroke-width="2.5" class="tn-fw"/>
        <rect x="168" y="56" width="164" height="66" rx="10" fill="rgba(15,23,42,.5)" stroke="rgba(253,164,175,.55)"/>
        <text x="250" y="76" text-anchor="middle" class="tn-lb">${L(lang,"類固醇治療黃金期：約 2 週內","Best steroid window: ~2 weeks","Steroid paling efektif: ~2 minggu","早めの治療（約2週間以内）","Corticoïdes tôt : ~2 semaines")}</text>
        <text x="250" y="96" text-anchor="middle" class="tn-sm">${L(lang,"單耳突然聽不見、悶脹、大聲耳鳴","Sudden drop + fullness + loud ring","Tiba-tiba hilang + penuh + denging","急な難聴＋詰まり＋強い耳鳴り","Baisse brutale + acouphène fort")}</text>
        <text x="250" y="112" text-anchor="middle" class="tn-rd">${L(lang,"別當成感冒拖延！","Don't wait it out!","Jangan ditunggu sembuh!","様子見しないで！","N'attendez pas !")}</text>
      `);

    case "tn_redflags":
      return WRAP(`
        <text x="180" y="20" text-anchor="middle" class="tn-rd">${L(lang,"四個需要盡快看醫生的紅旗警訊","4 Red Flags That Need a Prompt ENT Check","4 Tanda Bahaya Perlu Cepat ke Dokter","早めに受診したい4つのサイン","4 signes d'alerte à vérifier vite")}</text>
        <rect x="16" y="34" width="158" height="48" rx="8" fill="rgba(244,63,94,.16)" stroke="#fb7185"/>
        <text x="95" y="54" text-anchor="middle" class="tn-lb">${L(lang,"1. 單側持續耳鳴／聽損","1. One-Sided Persistent","1. Satu Sisi Terus","1. 片側だけ続く","1. Un seul côté persistant")}</text>
        <text x="95" y="71" text-anchor="middle" class="tn-sm">${L(lang,"評估 MRI 排除聽神經瘤","MRI rules out nerve growth","MRI cek saraf pendengaran","必要に応じMRIで確認","IRM pour écarter neurinome")}</text>
        <rect x="186" y="34" width="158" height="48" rx="8" fill="rgba(244,63,94,.16)" stroke="#fb7185"/>
        <text x="265" y="54" text-anchor="middle" class="tn-lb">${L(lang,"2. 搏動性耳鳴（同步心跳）","2. Pulsatile (Heartbeat)","2. Berdenyut Ikut Nadi","2. 脈に合う拍動性","2. Pulsatile (pouls)")}</text>
        <text x="265" y="71" text-anchor="middle" class="tn-sm">${L(lang,"檢查耳周血管血流","Check blood flow near ear","Cek aliran darah telinga","血管の音を調べる","Vérifier les vaisseaux")}</text>
        <rect x="16" y="92" width="158" height="48" rx="8" fill="rgba(244,63,94,.16)" stroke="#fb7185"/>
        <text x="95" y="112" text-anchor="middle" class="tn-lb">${L(lang,"3. 合併暈眩或臉部無力","3. Vertigo or Neuro Signs","3. Pusing Putar / Saraf","3. 強いめまい・顔面麻痺","3. Vertiges / signes neuro")}</text>
        <text x="95" y="129" text-anchor="middle" class="tn-sm">${L(lang,"平衡異常、嘴歪眼斜","Balance loss, facial droop","Susah seimbang, wajah lemah","ふらつき・顔の動きにくさ","Troubles d'équilibre")}</text>
        <rect x="186" y="92" width="158" height="48" rx="8" fill="rgba(251,191,36,.15)" stroke="#fbbf24"/>
        <text x="265" y="112" text-anchor="middle" class="tn-lb">${L(lang,"4. 嚴重焦慮、失眠、憂鬱","4. Severe Distress / Mood","4. Cemas Berat / Susah Tidur","4. 強い不安・不眠","4. Anxiété / Insomnie sévère")}</text>
        <text x="265" y="129" text-anchor="middle" class="tn-sm">${L(lang,"專業協助能大幅減輕負擔","Support brings real relief","Bantuan medis sangat menolong","早めの相談で楽になります","Un soutien aide vraiment")}</text>
      `);

    case "tn_ent":
      return WRAP(`
        <text x="180" y="20" text-anchor="middle" class="tn-hi">${L(lang,"耳鼻喉科檢查流程：簡單又不痛","ENT Checkup Steps: Simple & Painless","Pemeriksaan di Dokter THT: Cepat & Nggak Sakit","耳鼻科の検査：痛くありません","Le bilan ORL : simple et indolore")}</text>
        <rect x="14" y="42" width="76" height="82" rx="10" fill="rgba(251,191,36,.14)" stroke="#fbbf24"/>
        <text x="52" y="66" text-anchor="middle" class="tn-hi">🔦</text>
        <text x="52" y="88" text-anchor="middle" class="tn-lb">${L(lang,"耳鏡檢查","Otoscope","Otoskop","耳鏡","Otoscope")}</text>
        <text x="52" y="106" text-anchor="middle" class="tn-sm">${L(lang,"看耳垢鼓膜","Wax & drum","Cek kotoran","耳の中を見る","Cérumen")}</text>
        <line x1="92" y1="83" x2="102" y2="83" stroke="#fde68a" stroke-width="2"/>
        <rect x="104" y="42" width="76" height="82" rx="10" fill="rgba(251,191,36,.14)" stroke="#fbbf24"/>
        <text x="142" y="66" text-anchor="middle" class="tn-hi">🎧</text>
        <text x="142" y="88" text-anchor="middle" class="tn-lb">${L(lang,"純音聽力","Audiogram","Tes Dengar","聴力検査","Audiogramme")}</text>
        <text x="142" y="106" text-anchor="middle" class="tn-sm">${L(lang,"測各頻率","Pitch & dB","Nada & dB","各音域を確認","Fréquences")}</text>
        <line x1="182" y1="83" x2="192" y2="83" stroke="#fde68a" stroke-width="2"/>
        <rect x="194" y="42" width="76" height="82" rx="10" fill="rgba(251,191,36,.14)" stroke="#fbbf24"/>
        <text x="232" y="66" text-anchor="middle" class="tn-hi">📈</text>
        <text x="232" y="88" text-anchor="middle" class="tn-lb">${L(lang,"鼓室圖","Tympanom.","Timpanometri","鼓室図","Tympano.")}</text>
        <text x="232" y="106" text-anchor="middle" class="tn-sm">${L(lang,"測鼓膜彈性","Drum flex","Gerak gendang","鼓膜の動き","Mobilité")}</text>
        <line x1="272" y1="83" x2="282" y2="83" stroke="#fde68a" stroke-width="2"/>
        <rect x="284" y="42" width="64" height="82" rx="10" fill="rgba(56,189,248,.12)" stroke="#38bdf8" stroke-dasharray="4 3"/>
        <text x="316" y="66" text-anchor="middle" class="tn-hi">🧲</text>
        <text x="316" y="88" text-anchor="middle" class="tn-lb">MRI</text>
        <text x="316" y="106" text-anchor="middle" class="tn-sm">${L(lang,"必要才做","If needed","Bila perlu","必要時のみ","Si besoin")}</text>
        <text x="180" y="142" text-anchor="middle" class="tn-sm">${L(lang,"影像檢查只針對有單側或搏動等警訊者安排","Imaging is only ordered when red flags are present","Foto MRI cuma buat kasus dengan tanda bahaya","MRIは片側性など必要な場合のみ行います","L'IRM n'est faite qu'en cas de signe d'alerte")}</text>
      `);

    case "tn_sound_therapy":
      return WRAP(`
        <text x="180" y="20" text-anchor="middle" class="tn-ok">${L(lang,"讓耳鳴退居背景：助聽器與聲音治療","Softening Tinnitus: Hearing Aids & Sound Therapy","Alat Bantu Dengar & Terapi Suara","補聴器と音のケア：無音をさける","Aides auditives & thérapie sonore")}</text>
        <rect x="16" y="34" width="156" height="106" rx="10" fill="rgba(52,211,153,.12)" stroke="#34d399"/>
        <text x="94" y="56" text-anchor="middle" class="tn-ok">${L(lang,"🦻 補回外界聲音","🦻 Restore Outside Sound","🦻 Kembalikan Suara Luar","🦻 外の音を取り戻す","🦻 Ramener les sons")}</text>
        <text x="94" y="78" text-anchor="middle" class="tn-lb">${L(lang,"清耳垢・治中耳炎","Clear wax / treat fluid","Bersihin kotoran / infeksi","耳あか・中耳炎を治療","Cérumen / otite traités")}</text>
        <text x="94" y="100" text-anchor="middle" class="tn-lb">${L(lang,"合適助聽器","Fitted hearing aid","Alat bantu dengar pas","合った補聴器を使う","Appareil auditif réglé")}</text>
        <text x="94" y="122" text-anchor="middle" class="tn-sm">${L(lang,"大腦不必一直轉大音量","Brain stops turning gain up","Otak nggak naikin volume","脳が音量を上げずに済む","Le cerveau baisse le gain")}</text>
        <rect x="186" y="34" width="158" height="106" rx="10" fill="rgba(56,189,248,.12)" stroke="#38bdf8"/>
        <text x="265" y="56" text-anchor="middle" class="tn-hi">${L(lang,"🌧️ 柔和背景音","🌧️ Gentle Sound Therapy","🌧️ Suara Latar Lembut","🌧️ やさしい環境音","🌧️ Bruit de fond doux")}</text>
        <g class="tn-wv" fill="none" stroke="#6ee7b7" stroke-width="2">
          <path d="M214,88 Q230,74 246,88 T278,88 T310,88"/>
        </g>
        <text x="265" y="110" text-anchor="middle" class="tn-lb">${L(lang,"電風扇・下雨聲・輕音樂","Fan · Rain · Soft music","Kipas · Hujan · Musik pelan","扇風機・雨の音・音楽","Ventilateur · Pluie · Musique")}</text>
        <text x="265" y="128" text-anchor="middle" class="tn-sm">${L(lang,"避免完全死寂的房間","Avoid total silence at night","Hindari kamar sepi total","完全な無音をさける","Éviter le silence total")}</text>
      `);

    case "tn_cbt_habituation":
      return WRAP(`
        <text x="180" y="20" text-anchor="middle" class="tn-ok">${L(lang,"大腦會慢慢「習慣化」＋避開偏方","Brain Habituation Over Months + Skip 'Miracle Cures'","Otak Lama-Lama Terbiasa + Hindari 'Obat Ajaib'","脳は少しずつ慣れる＋根拠のない商品に注意","Habituation cérébrale & vigilance")}</text>
        <rect x="16" y="36" width="212" height="104" rx="10" fill="rgba(52,211,153,.10)" stroke="#34d399"/>
        <text x="122" y="54" text-anchor="middle" class="tn-lb">${L(lang,"CBT 認知行為療法・好眠・運動","CBT · Good Sleep · Stress Relief · Exercise","CBT · Tidur Cukup · Kelola Stres · Olahraga","CBT・よい睡眠・リラックス・運動","TCC · Sommeil · Détente · Sport")}</text>
        <path d="M34,76 Q104,80 144,104 T212,122" fill="none" stroke="#6ee7b7" stroke-width="3" stroke-linecap="round"/>
        <text x="58" y="72" text-anchor="middle" class="tn-sm">${L(lang,"初期很在意","Noticeable","Kerasa jelas","気になる","Gênant")}</text>
        <text x="184" y="114" text-anchor="middle" class="tn-ok">${L(lang,"數月後退為背景","Fades to background","Lama-lama terbiasa","数か月で慣れる","Passe en fond")}</text>
        <rect x="238" y="36" width="106" height="104" rx="10" fill="rgba(244,63,94,.14)" stroke="#fb7185"/>
        <text x="291" y="58" text-anchor="middle" class="tn-rd">${L(lang,"🚫 沒有根治神藥","🚫 No Miracle Pill","🚫 Nggak Ada Obat Ajaib","🚫 特効薬はなし","🚫 Aucune pilule miracle")}</text>
        <text x="291" y="84" text-anchor="middle" class="tn-sm">${L(lang,"目前無實證保健品","No proven supplement","Belum ada suplemen","根拠のあるサプリや","Aucun complément")}</text>
        <text x="291" y="100" text-anchor="middle" class="tn-sm">${L(lang,"能直接消除耳鳴","cures tinnitus","penyembuh tinitus","薬はありません","ne guérit l'acouphène")}</text>
        <text x="291" y="122" text-anchor="middle" class="tn-rd">${L(lang,"別花冤枉錢！","Skip costly ads","Hati-hati iklan mahal","高額広告に注意","Méfiance !")}</text>
      `);

    case "tn_prevent":
    default:
      return WRAP(`
        <text x="180" y="20" text-anchor="middle" class="tn-hi">${L(lang,"一生受用的護耳三招","3 Everyday Habits to Protect Your Hearing","3 Kebiasaan Simpel Jaga Pendengaran","耳を守る3つの習慣","3 réflexes pour protéger ses oreilles")}</text>
        <rect x="14" y="36" width="106" height="104" rx="10" fill="rgba(251,191,36,.15)" stroke="#fbbf24"/>
        <text x="67" y="64" text-anchor="middle" class="tn-hi">60 / 60</text>
        <text x="67" y="86" text-anchor="middle" class="tn-lb">${L(lang,"耳機守則","Earphone Rule","Aturan Earphone","イヤホン","Écouteurs")}</text>
        <text x="67" y="105" text-anchor="middle" class="tn-sm">${L(lang,"音量 ≤ 60%","Volume ≤ 60%","Volume ≤ 60%","音量60%以下","Volume ≤ 60 %")}</text>
        <text x="67" y="121" text-anchor="middle" class="tn-sm">${L(lang,"單次 ≤ 60 分鐘","≤ 60 min at once","≤ 60 menit sekali","1回60分以内","≤ 60 min d'affilée")}</text>
        <rect x="127" y="36" width="106" height="104" rx="10" fill="rgba(52,211,153,.13)" stroke="#34d399"/>
        <text x="180" y="64" text-anchor="middle" class="tn-hi">🛡️ 👂</text>
        <text x="180" y="86" text-anchor="middle" class="tn-lb">${L(lang,"戴耳塞","Wear Earplugs","Pakai Penyumbat","耳栓を使う","Bouchons")}</text>
        <text x="180" y="105" text-anchor="middle" class="tn-sm">${L(lang,"演唱會・KTV","Concerts · Clubs","Konser · Mesin","ライブ・工事","Concerts · Travail")}</text>
        <text x="180" y="121" text-anchor="middle" class="tn-sm">${L(lang,"吵雜工作環境","Loud workplaces","Tempat bising","うるさい場所","Lieux bruyants")}</text>
        <rect x="240" y="36" width="106" height="104" rx="10" fill="rgba(56,189,248,.13)" stroke="#38bdf8"/>
        <text x="293" y="64" text-anchor="middle" class="tn-hi">🎧 ✨</text>
        <text x="293" y="86" text-anchor="middle" class="tn-lb">${L(lang,"降噪耳機","Noise-Cancelling","Peredam Bising","ノイキャン","Réduction bruit")}</text>
        <text x="293" y="105" text-anchor="middle" class="tn-sm">${L(lang,"捷運・飛機上","Trains & planes","Kereta & pesawat","電車・飛行機","Train & avion")}</text>
        <text x="293" y="121" text-anchor="middle" class="tn-sm">${L(lang,"不必越開越大聲","Keep volume low","Volume tetap aman","音量を上げすぎない","Volume modéré")}</text>
      `);
  }
}
