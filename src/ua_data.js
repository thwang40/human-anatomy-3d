// Uric Acid & Gout: 4 chapters, 12 steps, 5 languages.
// zh-TW: warm, plain everyday Taiwanese Mandarin for a non-medical reader.
// en: B2-C1 practical idiomatic health English.
// id: natural everyday spoken Indonesian (nggak, habis, biar, banget; never Anda).
// ja: N5/N4 natural spoken Japanese with [ふりがな] furigana on kanji only.
// fr: natural, clear French.

export const UA_UI = {
  open: {
    en: "Uric Acid & Gout",
    "zh-TW": "尿酸與痛風",
    id: "Asam Urat & Encok",
    ja: "尿酸[にょうさん]と痛風[つうふう]",
    fr: "Acide urique & goutte",
  },
  title: {
    en: "Uric Acid & Gout",
    "zh-TW": "尿酸與痛風",
    id: "Asam Urat & Encok",
    ja: "尿酸[にょうさん]と痛風[つうふう]",
    fr: "Acide urique & goutte",
  },
  chapters: {
    source: { en: "1. Where It Comes From", "zh-TW": "1. 尿酸從哪裡來", id: "1. Dari Mana Asam Urat", ja: "1. 尿酸[にょうさん]はどこから", fr: "1. D'où vient l'acide urique" },
    labs: { en: "2. Numbers & Silent Risk", "zh-TW": "2. 健檢數值與無症狀", id: "2. Angka Cek & Diam-diam", ja: "2. 検査[けんさ]の数字[すうじ]", fr: "2. Chiffres & risque silencieux" },
    gout: { en: "3. Crystals, Gout & Stones", "zh-TW": "3. 結晶、痛風與腎結石", id: "3. Kristal, Encok & Batu", ja: "3. 結晶[けっしょう]と痛風[つうふう]", fr: "3. Cristaux, goutte & calculs" },
    lower: { en: "4. Lowering Uric Acid", "zh-TW": "4. 降尿酸與預防發作", id: "4. Turunin Asam Urat", ja: "4. 尿酸[にょうさん]を下[さ]げる", fr: "4. Faire baisser l'acide urique" },
  },
  play: { en: "Play narration", "zh-TW": "播放語音解說", id: "Putar narasi", ja: "音声[おんせい]を再生[さいせい]", fr: "Lire la narration" },
  pause: { en: "Pause", "zh-TW": "暫停", id: "Jeda", ja: "一時停止[いちじていし]", fr: "Pause" },
  prev: { en: "Previous", "zh-TW": "上一步", id: "Sebelumnya", ja: "前[まえ]へ", fr: "Précédent" },
  next: { en: "Next", "zh-TW": "下一步", id: "Berikutnya", ja: "次[つぎ]へ", fr: "Suivant" },
  close: { en: "Close", "zh-TW": "關閉", id: "Tutup", ja: "閉[と]じる", fr: "Fermer" },
  show3d: { en: "Focus 3D view", "zh-TW": "展開 3D 視角", id: "Lihat 3D", ja: "3Dを見[み]る", fr: "Voir la 3D" },
  hide3d: { en: "Show diagram", "zh-TW": "顯示動畫圖解", id: "Tampilkan gambar", ja: "図解[ずかい]を表示[ひょうじ]", fr: "Afficher le schéma" },
};

export const UA_STEPS = [
  // ===================== CHAPTER 1: WHERE URIC ACID COMES FROM =====================
  {
    ch: "source", art: "ua_waste",
    t: {
      en: "1. Uric acid is simply the body's waste from cell turnover",
      "zh-TW": "1. 尿酸其實是身體汰舊換新產生的代謝廢物",
      id: "1. Asam urat itu sebenarnya sampah dari sel yang ganti baru",
      ja: "1. 尿酸[にょうさん]は、細胞[さいぼう]の入[い]れ替[か]えで出[で]るごみです",
      fr: "1. L'acide urique est un déchet du renouvellement des cellules",
    },
    x: {
      en: "Every day, old cells break down and new ones replace them. That normal turnover leaves behind scraps called *purines*. About *70–80%* of these purines come from your own body, and only *20–30%* from food. The *liver* then turns purines into *uric acid* and releases it into the blood.",
      "zh-TW": "身體的細胞每天都在汰舊換新，老細胞分解後會留下一種叫「*普林*」的小碎片。這些普林大約*七到八成*是身體自己產生的，只有*兩到三成*來自食物。接著*肝臟*會把普林轉成*尿酸*，再放進血液裡。所以尿酸不是什麼外來的毒物，而是人人都有的代謝廢物。",
      id: "Tiap hari, sel lama di badan kita pecah dan diganti sel baru. Sisa dari proses ini namanya *purin*. Sekitar *70–80%* purin datang dari badan sendiri, dan cuma *20–30%* dari makanan. Habis itu, *hati* ngubah purin jadi *asam urat* lalu melepasnya ke darah.",
      ja: "毎日[まいにち]、古[ふる]い細胞[さいぼう]はこわれて、新[あたら]しい細胞[さいぼう]に入[い]れ替[か]わります。このときに出[で]る小[ちい]さなごみが「*プリン体[たい]*」です。プリン体[たい]の*7〜8割[わり]*は体[からだ]の中[なか]から、*2〜3割[わり]*だけが食[た]べ物[もの]から来[き]ます。*肝臓[かんぞう]*はプリン体[たい]を*尿酸[にょうさん]*に変[か]えて、血液[けつえき]に出[だ]します。",
      fr: "Chaque jour, les vieilles cellules se dégradent et sont remplacées. Ce renouvellement laisse des résidus appelés *purines*. Environ *70 à 80 %* de ces purines viennent du corps lui-même, et seulement *20 à 30 %* de l'alimentation. Le *foie* transforme ensuite les purines en *acide urique*, qu'il libère dans le sang.",
    },
  },
  {
    ch: "source", art: "ua_drain",
    t: {
      en: "2. The kidneys are the main drain for uric acid",
      "zh-TW": "2. 腎臟是排掉尿酸的主要排水孔",
      id: "2. Ginjal itu saluran pembuangan utama buat asam urat",
      ja: "2. 腎臓[じんぞう]は尿酸[にょうさん]を出[だ]すメインの排水口[はいすいこう]",
      fr: "2. Les reins sont l'évacuation principale de l'acide urique",
    },
    x: {
      en: "Uric acid has to leave the body somehow. About *70%* is filtered out by the *kidneys* and flushed away in *urine*, while the remaining *30%* or so leaves through the *gut*. So healthy kidneys and good *hydration* are the key to keeping uric acid flowing out.",
      "zh-TW": "尿酸一定要排出去，身體才不會越積越多。大約*七成*的尿酸靠*腎臟*過濾，跟著*尿液*排出；剩下大約*三成*則從*腸道*排掉。所以腎臟功能好不好、水喝得夠不夠，是尿酸排得順不順的關鍵。",
      id: "Asam urat harus keluar dari badan. Sekitar *70%* disaring sama *ginjal* lalu dibuang lewat *air kencing*, dan sisanya sekitar *30%* keluar lewat *usus*. Jadi ginjal yang sehat dan minum air yang cukup itu kunci biar asam urat lancar keluar.",
      ja: "尿酸[にょうさん]は体[からだ]の外[そと]に出[だ]さないといけません。約[やく]*7割[わり]*は*腎臓[じんぞう]*でこされて*おしっこ*といっしょに出[で]て、残[のこ]りの約[やく]*3割[わり]*は*腸[ちょう]*から出[で]ます。だから、腎臓[じんぞう]が元気[げんき]なことと、水[みず]をしっかり飲[の]むことが大切[たいせつ]です。",
      fr: "L'acide urique doit sortir du corps. Environ *70 %* est filtré par les *reins* et éliminé dans l'*urine*, et les *30 %* restants passent par l'*intestin*. Des reins en bonne santé et une bonne *hydratation* sont donc essentiels pour l'évacuer.",
    },
  },
  {
    ch: "source", art: "ua_slow",
    t: {
      en: "3. Why uric acid rises: usually slow drainage, not just seafood",
      "zh-TW": "3. 為什麼尿酸會升高：多半是排得慢，不只是吃海鮮",
      id: "3. Kenapa asam urat naik: biasanya karena keluarnya lambat, bukan cuma seafood",
      ja: "3. 尿酸[にょうさん]が高[たか]くなる理由[りゆう]：多[おお]くは出[で]にくいから",
      fr: "3. Pourquoi l'acide urique monte : souvent une élimination trop lente",
    },
    x: {
      en: "Many people blame seafood, but in nearly *90%* of people with high uric acid, the real issue is that the *kidneys clear it too slowly*. Drinking too little water, extra body weight, alcohol and sugary drinks can all *slow that drainage* even more. So cutting seafood alone often isn't enough.",
      "zh-TW": "很多人以為尿酸高就是海鮮吃太多，其實將近*九成*尿酸偏高的人，真正的原因是*腎臟排得太慢*。水喝太少、體重偏重、喝酒或含糖飲料，都會讓腎臟的排水*變得更慢*。所以只戒海鮮，常常還是降不下來。",
      id: "Banyak orang nyalahin seafood, padahal hampir *90%* orang dengan asam urat tinggi itu masalahnya *ginjal ngeluarinnya terlalu lambat*. Kurang minum air, berat badan berlebih, alkohol, dan minuman manis bisa bikin pembuangan itu *makin lambat*. Jadi cuma berhenti makan seafood seringnya belum cukup.",
      ja: "海鮮[かいせん]の食[た]べすぎだと思[おも]う人[ひと]が多[おお]いですが、尿酸[にょうさん]が高[たか]い人[ひと]の*9割近[わりちか]く*は、*腎臓[じんぞう]から出[で]るのがおそい*ことが原因[げんいん]です。水[みず]をあまり飲[の]まない、体重[たいじゅう]が重[おも]い、お酒[さけ]や甘[あま]い飲[の]み物[もの]は、出[で]るのを*もっとおそく*します。",
      fr: "Beaucoup accusent les fruits de mer, mais chez près de *90 %* des personnes ayant un acide urique élevé, le vrai problème est que les *reins l'éliminent trop lentement*. Boire trop peu, un excès de poids, l'alcool et les boissons sucrées peuvent *ralentir encore* cette évacuation.",
    },
  },

  // ===================== CHAPTER 2: LAB NUMBERS & SILENT HIGH URIC ACID =====================
  {
    ch: "labs", art: "ua_levels",
    t: {
      en: "4. Your uric acid number and the 6.8 saturation line",
      "zh-TW": "4. 健檢尿酸標準值，和「6.8 飽和線」",
      id: "4. Angka asam urat dan garis jenuh 6.8",
      ja: "4. 尿酸[にょうさん]の基準[きじゅん]と「6.8の線[せん]」",
      fr: "4. Votre taux d'acide urique et la ligne de saturation à 6,8",
    },
    x: {
      en: "On a health check, the usual upper limit is about *7.0 mg/dL for men* and *6.0 mg/dL for women*. There's also a physical tipping point: at body temperature, once blood uric acid passes about *6.8 mg/dL*, it is like *sugar water that is too concentrated to dissolve*. Tiny crystals can start to form.",
      "zh-TW": "健檢的尿酸，一般參考上限大約是*男性 7.0 mg/dL*、*女性 6.0 mg/dL*。另外還有一條物理上的界線：在體溫下，血中尿酸大約超過 *6.8 mg/dL*，就像*糖水太濃溶不下*一樣，開始析出細小的結晶。",
      id: "Di cek kesehatan, batas atas biasanya sekitar *7.0 mg/dL buat laki-laki* dan *6.0 mg/dL buat perempuan*. Ada juga batas fisik: di suhu badan, kalau asam urat darah lewat sekitar *6.8 mg/dL*, itu kayak *air gula yang terlalu pekat sampai nggak larut lagi*. Kristal kecil bisa mulai terbentuk.",
      ja: "健康[けんこう]診断[しんだん]では、ふつう*男性[だんせい]は 7.0 mg/dL*、*女性[じょせい]は 6.0 mg/dL* までが目安[めやす]です。もうひとつの境目[さかいめ]もあります。体温[たいおん]では、血液[けつえき]の尿酸[にょうさん]が約[やく]*6.8 mg/dL* をこえると、*砂糖水[さとうみず]が濃[こ]すぎてとけなくなる*ように、小[ちい]さな結晶[けっしょう]ができはじめます。",
      fr: "Lors d'un bilan, la limite haute habituelle est d'environ *7,0 mg/dL chez l'homme* et *6,0 mg/dL chez la femme*. Il existe aussi un seuil physique : à la température du corps, au-delà d'environ *6,8 mg/dL*, c'est comme une *eau sucrée trop concentrée pour tout dissoudre*. De petits cristaux peuvent se former.",
    },
  },
  {
    ch: "labs", art: "ua_silent",
    t: {
      en: "5. No pain doesn't mean no problem: silent high uric acid",
      "zh-TW": "5. 沒痛不代表沒事：無症狀的高尿酸",
      id: "5. Nggak sakit bukan berarti aman: asam urat tinggi tanpa gejala",
      ja: "5. 痛[いた]くなくても安心[あんしん]じゃない：症状[しょうじょう]のない高尿酸[こうにょうさん]",
      fr: "5. Pas de douleur ne veut pas dire pas de problème",
    },
    x: {
      en: "Even before a gout attack ever happens, uric acid that stays high for years can quietly leave *tiny crystal deposits* in the joints. High uric acid also often travels with *prediabetes, high cholesterol and high blood pressure*, adding strain on the kidneys and blood vessels.",
      "zh-TW": "就算還沒痛風發作，尿酸長期偏高，也可能悄悄在關節裡*沉積細小的結晶*。高尿酸也常常和*前期糖尿病、高血脂、高血壓*結伴出現，讓腎臟和血管的負擔變重。所以就算不痛，也值得把它記下來追蹤。",
      id: "Walaupun belum pernah kena encok, asam urat yang tinggi bertahun-tahun bisa diam-diam *ninggalin kristal kecil* di sendi. Asam urat tinggi juga sering datang bareng *pra-diabetes, kolesterol tinggi, dan darah tinggi*, jadi beban ginjal dan pembuluh darah ikut nambah.",
      ja: "痛風[つうふう]がまだ起[お]きていなくても、尿酸[にょうさん]が高[たか]いまま何年[なんねん]もたつと、関節[かんせつ]に*小[ちい]さな結晶[けっしょう]*がたまっていくことがあります。高[たか]い尿酸[にょうさん]は、*糖尿病[とうにょうびょう]の前[まえ]の段階[だんかい]、高[たか]い脂質[ししつ]、高血圧[こうけつあつ]*といっしょに出[で]やすく、腎臓[じんぞう]や血管[けっかん]に負担[ふたん]をかけます。",
      fr: "Même avant toute crise de goutte, un acide urique élevé pendant des années peut laisser discrètement de *petits dépôts de cristaux* dans les articulations. Il s'accompagne aussi souvent de *prédiabète, de cholestérol élevé et d'hypertension*, ce qui fatigue les reins et les vaisseaux.",
    },
  },
  {
    ch: "labs", art: "ua_recheck",
    t: {
      en: "6. One high result? Don't panic—recheck after adjusting",
      "zh-TW": "6. 驗一次偏高怎麼辦：先別慌，調整後再複驗",
      id: "6. Sekali hasil tinggi? Jangan panik, cek ulang habis diatur",
      ja: "6. 1回[いっかい]高[たか]かったら？あわてずに、見直[みなお]して再検査[さいけんさ]",
      fr: "6. Un seul résultat élevé ? Pas de panique, recontrôlez",
    },
    x: {
      en: "Uric acid can swing with the night before: a big dinner, alcohol, hard exercise or *not drinking enough water* can all push it up for a while. If one result is only slightly high, there's no need to panic. *Drink more water*, adjust your diet, and *recheck* in a few weeks.",
      "zh-TW": "尿酸會受前一天的狀況影響：前晚吃大餐、喝酒、做劇烈運動，或*水喝太少*，都可能讓它暫時升高。如果只有一次稍微偏高，先別急著恐慌，*多喝水*、調整飲食，過幾週再*抽血複驗*看看。",
      id: "Asam urat bisa berubah karena kondisi sehari sebelumnya: makan besar malam sebelumnya, minum alkohol, olahraga berat, atau *kurang minum air* bisa bikin angkanya naik sebentar. Kalau cuma sekali dan sedikit tinggi, nggak usah panik. *Minum air lebih banyak*, atur makanan, lalu *cek ulang* beberapa minggu kemudian.",
      ja: "尿酸[にょうさん]は前[まえ]の日[ひ]のことで変[か]わります。前[まえ]の夜[よる]のごちそう、お酒[さけ]、きつい運動[うんどう]、*水[みず]をあまり飲[の]まない*ことで、しばらく高[たか]くなることがあります。1回[いっかい]少[すこ]し高[たか]いだけなら、あわてなくて大丈夫[だいじょうぶ]です。*水[みず]を多[おお]めに飲[の]み*、食事[しょくじ]を見直[みなお]して、数週間後[すうしゅうかんご]に*もう一度[いちど]検査[けんさ]*しましょう。",
      fr: "L'acide urique varie selon la veille : un gros repas, de l'alcool, un effort intense ou *pas assez d'eau* peuvent le faire monter un moment. Si un seul résultat est un peu élevé, inutile de paniquer : *buvez plus d'eau*, ajustez votre alimentation et *refaites un contrôle* quelques semaines plus tard.",
    },
  },

  // ===================== CHAPTER 3: FROM CRYSTALS TO GOUT & KIDNEY STONES =====================
  {
    ch: "gout", art: "ua_toe",
    t: {
      en: "7. Why the big toe hurts most often",
      "zh-TW": "7. 為什麼最常痛在腳大拇指",
      id: "7. Kenapa paling sering sakit di jempol kaki",
      ja: "7. なぜ足[あし]の親指[おやゆび]が一番[いちばん]痛[いた]くなりやすいの？",
      fr: "7. Pourquoi le gros orteil fait le plus souvent mal",
    },
    x: {
      en: "When uric acid in the blood is oversaturated, it forms tiny *needle-shaped crystals*. These crystals settle most easily in *cooler joints far from the heart*, especially the *big toe*, followed by the ankle and the knee.",
      "zh-TW": "血液裡的尿酸一旦過飽和，就會變成細小的*針狀結晶*。這些結晶最容易卡在*離心臟最遠、溫度比較低*的關節，尤其是*腳大拇指*，其次是腳踝和膝蓋。",
      id: "Kalau asam urat di darah udah terlalu jenuh, dia berubah jadi *kristal kecil berbentuk jarum*. Kristal ini paling gampang nyangkut di *sendi yang jauh dari jantung dan lebih dingin*, terutama *jempol kaki*, lalu pergelangan kaki dan lutut.",
      ja: "血液[けつえき]の尿酸[にょうさん]がとけきれなくなると、小[ちい]さな*針[はり]のような結晶[けっしょう]*になります。この結晶[けっしょう]は、*心臓[しんぞう]から遠[とお]くて温度[おんど]が低[ひく]い関節[かんせつ]*にたまりやすく、特[とく]に*足[あし]の親指[おやゆび]*、次[つぎ]に足首[あしくび]やひざに多[おお]いです。",
      fr: "Quand l'acide urique du sang est sursaturé, il forme de petits *cristaux en forme d'aiguille*. Ces cristaux se déposent surtout dans les *articulations plus froides, loin du cœur*, en particulier le *gros orteil*, puis la cheville et le genou.",
    },
  },
  {
    ch: "gout", art: "ua_flare",
    t: {
      en: "8. An acute gout flare-up: sudden pain, often overnight",
      "zh-TW": "8. 急性痛風發作：常常半夜突然痛起來",
      id: "8. Encok kambuh mendadak: sering muncul tengah malam",
      ja: "8. 痛風[つうふう]の発作[ほっさ]：夜中[よなか]に急[きゅう]に痛[いた]くなる",
      fr: "8. La crise de goutte aiguë : une douleur soudaine, souvent la nuit",
    },
    x: {
      en: "White blood cells spot these sharp crystals and rush in to attack them, setting off intense inflammation. The joint suddenly becomes *red, swollen, warm and extremely painful*—even the touch of a bedsheet can hurt. Attacks often start *at night or early in the morning*.",
      "zh-TW": "白血球發現這些尖銳的結晶，會衝過去把它們吞掉，結果引發劇烈發炎。關節會突然變得*紅、腫、熱、劇痛*，連棉被碰到都會痛。發作常常在*半夜或清晨*突然開始。",
      id: "Sel darah putih nemuin kristal tajam ini, lalu datang nyerang dan nelan dia, sampai muncul radang hebat. Sendi tiba-tiba jadi *merah, bengkak, panas, dan sakit banget*—kena selimut aja bisa sakit. Serangan sering mulai *tengah malam atau pagi-pagi buta*.",
      ja: "白血球[はっけっきゅう]がこのとがった結晶[けっしょう]を見[み]つけて集[あつ]まり、強[つよ]い炎症[えんしょう]が起[お]きます。関節[かんせつ]は急[きゅう]に*赤[あか]く、はれて、熱[あつ]く、とても痛[いた]く*なり、ふとんが触[ふ]れても痛[いた]いほどです。発作[ほっさ]は*夜中[よなか]や朝早[あさはや]く*に始[はじ]まることが多[おお]いです。",
      fr: "Les globules blancs repèrent ces cristaux pointus et se précipitent pour les attaquer, ce qui déclenche une forte inflammation. L'articulation devient soudain *rouge, gonflée, chaude et très douloureuse*, au point que le drap fait mal. Les crises commencent souvent *la nuit ou au petit matin*.",
    },
  },
  {
    ch: "gout", art: "ua_tophi",
    t: {
      en: "9. Left untreated for years: tophi and kidney stones",
      "zh-TW": "9. 長期不處理：痛風石與腎結石",
      id: "9. Kalau dibiarkan bertahun-tahun: benjolan tofus dan batu ginjal",
      ja: "9. 長[なが]く放[ほう]っておくと：痛風結節[つうふうけっせつ]と腎臓[じんぞう]の石[いし]",
      fr: "9. Sans traitement pendant des années : tophus et calculs rénaux",
    },
    x: {
      en: "If crystals keep building up for years, they can form hard lumps called *tophi* around the joints and slowly wear away bone. When urine is too concentrated and too acidic, crystals can also form *uric acid kidney stones*, causing severe back or side pain, or blood in the urine.",
      "zh-TW": "如果結晶長年反覆堆積，會在關節周圍結成硬塊，叫做「*痛風石*」，還會慢慢侵蝕骨頭。如果尿液太濃、太酸，結晶也可能在腎臟裡結成*尿酸腎結石*，引起腰背或側腰劇痛，或出現血尿。",
      id: "Kalau kristal terus numpuk bertahun-tahun, dia bisa jadi benjolan keras namanya *tofus* di sekitar sendi dan pelan-pelan ngikis tulang. Kalau air kencing terlalu pekat dan terlalu asam, kristal juga bisa jadi *batu ginjal asam urat*, yang bikin sakit pinggang hebat atau kencing berdarah.",
      ja: "結晶[けっしょう]が何年[なんねん]もたまると、関節[かんせつ]のまわりに*痛風結節[つうふうけっせつ]*というかたいかたまりができ、骨[ほね]を少[すこ]しずつ傷[きず]つけます。おしっこが濃[こ]く酸性[さんせい]だと、腎臓[じんぞう]に*尿酸[にょうさん]の石[いし]*ができて、腰[こし]や背中[せなか]がひどく痛[いた]んだり、血[ち]が混[ま]じったりします。",
      fr: "Si les cristaux s'accumulent pendant des années, ils peuvent former des bosses dures appelées *tophus* autour des articulations et abîmer peu à peu l'os. Quand l'urine est trop concentrée et trop acide, des cristaux peuvent aussi former des *calculs rénaux d'acide urique*, avec une forte douleur au dos ou du sang dans les urines.",
    },
  },

  // ===================== CHAPTER 4: LOWERING URIC ACID =====================
  {
    ch: "lower", art: "ua_water",
    t: {
      en: "10. Step one: drink more water and avoid the real triggers",
      "zh-TW": "10. 第一招：多喝水，避開真正的地雷食物",
      id: "10. Langkah pertama: minum air lebih banyak dan hindari pemicu asli",
      ja: "10. まずは水[みず]を飲[の]む、本当[ほんとう]の要注意[ようちゅうい]をさける",
      fr: "10. Première étape : boire plus d'eau et éviter les vrais pièges",
    },
    x: {
      en: "Aim for about *2,000 mL of plain water* a day to help the kidneys flush out uric acid. The real triggers are *sugary fructose drinks* like bubble tea, soda and juice, *beer and spirits*, organ meats, rich meat broths and some shellfish. Surprisingly, *tofu, soy milk and ordinary vegetables* generally do not raise gout risk.",
      "zh-TW": "每天喝足大約 *2000 毫升白開水*，幫腎臟把尿酸沖走。真正的飲食大地雷是*含糖果糖飲料*（手搖飲、汽水、果汁）、*啤酒與烈酒*、動物內臟、濃肉湯和部分帶殼海鮮。反而*豆腐、豆漿和一般蔬菜*，通常不會增加痛風風險！",
      id: "Usahain minum sekitar *2000 mL air putih* sehari biar ginjal bantu buang asam urat. Pemicu aslinya itu *minuman manis berfruktosa* kayak minuman boba, soda, dan jus, *bir dan minuman keras*, jeroan, kuah kaldu kental, dan sebagian seafood bercangkang. Eh, *tahu, susu kedelai, dan sayur biasa* biasanya nggak naikin risiko encok!",
      ja: "毎日[まいにち]*2000 mLくらいの水[みず]*を飲[の]んで、腎臓[じんぞう]から尿酸[にょうさん]を流[なが]しましょう。本当[ほんとう]に気[き]をつけたいのは、タピオカドリンク、ソーダ、ジュースのような*果糖[かとう]の入[はい]った甘[あま]い飲[の]み物[もの]*、*ビールや強[つよ]いお酒[さけ]*、レバーなどの内臓[ないぞう]、濃[こ]いスープ、一部[いちぶ]の貝[かい]です。*豆腐[とうふ]、豆乳[とうにゅう]、ふつうの野菜[やさい]*は、ふつう痛風[つうふう]のリスクを上[あ]げません。",
      fr: "Visez environ *2 000 mL d'eau* par jour pour aider les reins à éliminer l'acide urique. Les vrais pièges sont les *boissons sucrées au fructose* comme les bubble teas, sodas et jus, la *bière et les alcools forts*, les abats, les bouillons de viande concentrés et certains coquillages. En revanche, le *tofu, le lait de soja et les légumes ordinaires* n'augmentent généralement pas le risque de goutte.",
    },
  },
  {
    ch: "lower", art: "ua_weight",
    t: {
      en: "11. Weight and exercise: go gently, never crash diet",
      "zh-TW": "11. 減重與運動的眉角：慢慢來，千萬別極端節食",
      id: "11. Berat badan dan olahraga: pelan-pelan, jangan diet ekstrem",
      ja: "11. 減量[げんりょう]と運動[うんどう]：ゆっくり、極端[きょくたん]なダイエットはダメ",
      fr: "11. Poids et exercice : en douceur, jamais de régime extrême",
    },
    x: {
      en: "*Gradual weight loss* and regular, moderate exercise help the body handle uric acid. But *crash dieting* or sweating heavily without replacing fluids can backfire: breaking down fat quickly and becoming dehydrated can make uric acid *spike* and set off a gout flare.",
      "zh-TW": "*慢慢減重*和規律、溫和的運動，能幫身體代謝尿酸。但是*極端節食*，或突然大量流汗卻沒補水，反而會弄巧成拙：快速分解脂肪加上脫水，會讓尿酸*瞬間飆高*，誘發痛風發作。",
      id: "*Turun berat badan pelan-pelan* dan olahraga rutin yang nggak terlalu berat bantu badan ngatur asam urat. Tapi *diet ekstrem* atau keringetan banyak tanpa ganti cairan bisa kebalik: lemak yang kebakar cepat plus dehidrasi bisa bikin asam urat *naik mendadak* dan micu encok.",
      ja: "*ゆっくり減量[げんりょう]*することと、無理[むり]のない運動[うんどう]を続[つづ]けることは、尿酸[にょうさん]の代謝[たいしゃ]を助[たす]けます。でも*極端[きょくたん]なダイエット*や、汗[あせ]をたくさんかいたのに水[みず]を飲[の]まないことは逆効果[ぎゃくこうか]です。脂肪[しぼう]が急[きゅう]に減[へ]り、水分[すいぶん]が足[た]りないと、尿酸[にょうさん]が*急[きゅう]に上[あ]がって*発作[ほっさ]を起[お]こすことがあります。",
      fr: "Une *perte de poids progressive* et une activité régulière et modérée aident le corps à gérer l'acide urique. Mais un *régime extrême*, ou beaucoup de sueur sans boire, peut avoir l'effet inverse : brûler vite les graisses et se déshydrater peut faire *grimper* l'acide urique et déclencher une crise.",
    },
  },
  {
    ch: "lower", art: "ua_medicine",
    t: {
      en: "12. Pain relief during a flare vs long-term uric-acid-lowering medicine",
      "zh-TW": "12. 急性止痛 vs 長期降尿酸用藥",
      id: "12. Obat pereda nyeri pas kambuh vs obat penurun asam urat jangka panjang",
      ja: "12. 発作[ほっさ]のときの痛[いた]み止[ど]めと、長[なが]く飲[の]む尿酸[にょうさん]の薬[くすり]",
      fr: "12. Soulager une crise ou baisser l'acide urique sur le long terme",
    },
    x: {
      en: "During a flare, anti-inflammatory painkillers calm the inflammation and ease the pain. If attacks keep coming back, or there are tophi or kidney stones, doctors prescribe *long-term uric-acid-lowering medicine* to keep blood uric acid steadily *below 6.0 mg/dL*. Below that line, the crystals stuck in the joints slowly *dissolve away*.",
      "zh-TW": "痛風發作時，先靠消炎止痛藥把發炎壓住、減輕疼痛。如果反覆發作，或已經有痛風石、腎結石，醫師會開*長期降尿酸藥*，把血中尿酸穩穩控制在 *6.0 mg/dL 以下*。低於這條線，原本卡在關節裡的結晶就會慢慢*融化消失*。",
      id: "Pas encok kambuh, obat anti radang dan pereda nyeri dipakai dulu buat nenangin radangnya. Kalau sering kambuh, atau udah ada tofus atau batu ginjal, dokter kasih *obat penurun asam urat jangka panjang* biar asam urat darah stabil *di bawah 6.0 mg/dL*. Di bawah garis ini, kristal yang nyangkut di sendi pelan-pelan *larut dan hilang*.",
      ja: "発作[ほっさ]のときは、まず炎症[えんしょう]を抑[おさ]える痛[いた]み止[ど]めで炎症[えんしょう]と痛[いた]みを落[お]ち着[つ]かせます。何度[なんど]も発作[ほっさ]が起[お]きたり、痛風結節[つうふうけっせつ]や腎臓[じんぞう]の石[いし]があったりするときは、お医者[いしゃ]さんが*長[なが]く飲[の]む尿酸[にょうさん]を下[さ]げる薬[くすり]*を出[だ]して、血液[けつえき]の尿酸[にょうさん]を*6.0 mg/dL未満[みまん]*に保[たも]ちます。そうすると、関節[かんせつ]の結晶[けっしょう]がゆっくり*とけてなくなります*。",
      fr: "Pendant une crise, les anti-inflammatoires calment l'inflammation et soulagent la douleur. Si les crises reviennent souvent, ou en cas de tophus ou de calculs, le médecin prescrit un *traitement de fond* pour maintenir l'acide urique du sang *sous 6,0 mg/dL*. Sous ce seuil, les cristaux coincés dans les articulations *se dissolvent* peu à peu.",
    },
  },
];
