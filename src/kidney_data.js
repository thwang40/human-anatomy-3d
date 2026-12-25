// Kidney Function & Kidney Stones (腎臟功能與腎結石): 4 chapters, 12 steps, 5 languages.
// zh-TW: warm, plain everyday Taiwanese Mandarin for a non-medical reader.
// en: B2-C1 practical idiomatic health English.
// id: natural everyday spoken Indonesian (nggak, habis, biar, banget; never Anda).
// ja: N5/N4 natural spoken Japanese with [ふりがな] furigana on kanji only.
// fr: natural, clear French.
// Grounded in KDIGO CKD, Taiwan Society of Nephrology, and AUA/EAU kidney stone guidance.

export const KIDNEY_UI = {
  open: {
    en: "Kidney Function & Kidney Stones",
    "zh-TW": "腎臟功能與腎結石",
    id: "Fungsi Ginjal & Batu Ginjal",
    ja: "腎臓[じんぞう]の働[はたら]きと腎結石[じんけっせき]",
    fr: "Fonction rénale & calculs rénaux",
  },
  title: {
    en: "Kidney Function & Kidney Stones",
    "zh-TW": "腎臟功能與腎結石",
    id: "Fungsi Ginjal & Batu Ginjal",
    ja: "腎臓[じんぞう]の働[はたら]きと腎結石[じんけっせき]",
    fr: "Fonction rénale et calculs rénaux",
  },
  chapters: {
    filter: { en: "1. Kidney Filter & eGFR", "zh-TW": "1. 濾水廠與 eGFR", id: "1. Saringan Ginjal & eGFR", ja: "1. 腎臓[じんぞう]と eGFR", fr: "1. Filtre rénal & DFG" },
    signs: { en: "2. Five Warning Signs", "zh-TW": "2. 泡水高貧倦", id: "2. Lima Tanda Ginjal", ja: "2. 五[いつ]つのサイン", fr: "2. Cinq signes d'alerte" },
    stones: { en: "3. Kidney Stones", "zh-TW": "3. 腎結石怎麼來", id: "3. Batu Ginjal", ja: "3. 腎結石[じんけっせき]", fr: "3. Calculs rénaux" },
    protect: { en: "4. Protect Your Kidneys", "zh-TW": "4. 護腎習慣", id: "4. Jaga Ginjal", ja: "4. 腎臓[じんぞう]を守[まも]る", fr: "4. Protéger ses reins" },
  },
  play: { en: "Play narration", "zh-TW": "播放語音解說", id: "Putar narasi", ja: "音声[おんせい]を再生[さいせい]", fr: "Lire la narration" },
  pause: { en: "Pause", "zh-TW": "暫停", id: "Jeda", ja: "一時停止[いちじていし]", fr: "Pause" },
  prev: { en: "Previous", "zh-TW": "上一步", id: "Sebelumnya", ja: "前[まえ]へ", fr: "Précédent" },
  next: { en: "Next", "zh-TW": "下一步", id: "Berikutnya", ja: "次[つぎ]へ", fr: "Suivant" },
  close: { en: "Close", "zh-TW": "關閉", id: "Tutup", ja: "閉[と]じる", fr: "Fermer" },
  show3d: { en: "Focus 3D view", "zh-TW": "展開 3D 視角", id: "Lihat 3D", ja: "3Dを見[み]る", fr: "Voir la 3D" },
  hide3d: { en: "Show diagram", "zh-TW": "顯示動畫圖解", id: "Tampilkan gambar", ja: "図解[ずかい]を表示[ひょうじ]", fr: "Afficher le schéma" },
};

export const KIDNEY_STEPS = [
  {
    ch: "filter", art: "kd_plant",
    t: {
      en: "1. The 24-hour blood-filtering water plant: what the kidneys do",
      "zh-TW": "1. 24 小時血液濾水廠：腎臟在做什麼",
      id: "1. Pabrik saring darah 24 jam: apa kerja ginjal",
      ja: "1. 24 時間[じかん]の血液[けつえき]フィルター工場[こうじょう]：腎臓[じんぞう]の仕事[しごと]",
      fr: "1. La station de filtration du sang 24 heures sur 24 : le rôle des reins",
    },
    x: {
      en: "Your two *kidneys* are each about the size of a fist. Together they work like a water plant that filters the blood all day and night, about 180 liters a day. They clear out waste and extra water, help control blood pressure, and make a hormone that tells the body to make red blood cells. Like the liver, the kidneys have no pain nerves inside, so early decline is almost impossible to feel.",
      "zh-TW": "兩顆拳頭大小的*腎臟*，就像一座 24 小時不停運轉的血液濾水廠，裡面有上百萬個小小的咖啡濾網，叫做腎元。它們每天大約過濾 180 公升的血液，排掉代謝廢物和多餘水分，也幫忙調控血壓，並製造促進紅血球生成的荷爾蒙。腎臟內部同樣沒有痛覺神經，所以早期退化幾乎沒有感覺。",
      id: "Dua *ginjal* kamu masing-masing kira-kira sebesar kepalan tangan. Ginjal itu kayak pabrik air yang nyaring darah siang malam, sekitar 180 liter sehari. Di dalamnya ada jutaan saringan kecil kayak filter kopi. Ginjal buang sisa metabolisme dan air berlebih, bantu atur tekanan darah, dan bikin hormon yang nyuruh badan bikin sel darah merah. Bagian dalam ginjal juga nggak punya saraf nyeri, jadi penurunan di awal hampir nggak kerasa.",
      ja: "二[ふた]つの*腎臓[じんぞう]*は、それぞれ握[にぎ]りこぶしくらいの大[おお]きさです。腎臓[じんぞう]は、一日中[いちにちじゅう]血液[けつえき]をこす水[みず]の工場[こうじょう]のようなもので、一日[いちにち]に約[やく] 180 リットルの血液[けつえき]をこします。中[なか]には、コーヒーのフィルターのような小[ちい]さなふるいがたくさんあります。いらなくなったものと余分[よぶん]な水分[すいぶん]を出[だ]し、血圧[けつあつ]を整[ととの]え、赤血球[せっけっきゅう]を作[つく]る合図[あいず]のホルモンも作[つく]ります。腎臓[じんぞう]の中[なか]にも痛[いた]みを感[かん]じる神経[しんけい]がないので、初[はじ]めのころの弱[よわ]りはほとんど気[き]づきません。",
      fr: "Vos deux *reins* ont chacun à peu près la taille d'un poing. Ils fonctionnent comme une station qui filtre le sang jour et nuit, environ 180 litres par jour. À l'intérieur, des millions de petits filtres ressemblent à des filtres à café. Les reins éliminent les déchets et l'eau en trop, aident à régler la tension et fabriquent une hormone qui pousse le corps à produire des globules rouges. L'intérieur des reins n'a pas non plus de nerfs de la douleur, donc une baisse au début ne se sent presque pas.",
    },
  },
  {
    ch: "filter", art: "kd_crea",
    t: {
      en: "2. How to read the red creatinine and eGFR numbers",
      "zh-TW": "2. 健檢紅字「肌酸酐」與「eGFR」怎麼看",
      id: "2. Cara baca angka merah kreatinin dan eGFR",
      ja: "2. 健診[けんしん]の赤[あか]い「クレアチニン」と「eGFR」の見方[みかた]",
      fr: "2. Comment lire la créatinine et le DFG en rouge",
    },
    x: {
      en: "*Creatinine* is everyday waste from your muscles. A normal blood level is roughly 0.7 to 1.3 mg/dL in men and 0.6 to 1.1 mg/dL in women, and it changes with muscle mass. When creatinine climbs, it is like the filter screen slowing down. *eGFR* folds in age and sex and works like the kidney's filtration score out of about 100. In general, 90 or above is good, and below 60 deserves closer attention.",
      "zh-TW": "*肌酸酐*是肌肉日常代謝產生的廢物。抽血正常值大約是男性 0.7 到 1.3 mg/dL、女性 0.6 到 1.1 mg/dL，也會隨肌肉量不同。肌酸酐往上爬，就像濾網排得慢了。*eGFR* 把年齡和性別一起算進去，就像腎臟的「濾水效率分數」，滿分大約 100。一般來說 90 以上很好，60 以下就要特別留意。",
      id: "*Kreatinin* itu sisa biasa dari otot. Angka normal di darah kira-kira 0,7 sampai 1,3 mg/dL untuk pria, dan 0,6 sampai 1,1 mg/dL untuk wanita, dan bisa beda karena jumlah otot. Kalau kreatinin naik, kayak saringan yang buangnya makin pelan. *eGFR* ikut hitung umur dan jenis kelamin, kayak skor efisiensi saringan ginjal dari sekitar 100. Umumnya 90 ke atas itu bagus, dan di bawah 60 perlu lebih diperhatikan.",
      ja: "*クレアチニン*は、筋肉[きんにく]から毎日[まいにち]出[で]るいらなくなったものです。血液[けつえき]の正常[せいじょう]は、男性[だんせい]でだいたい 0.7 から 1.3 mg/dL、女性[じょせい]で 0.6 から 1.1 mg/dL で、筋肉[きんにく]の量[りょう]でも変[か]わります。クレアチニンが上[あ]がると、ふるいの出[だ]しが遅[おそ]くなったようなものです。*eGFR* は年齢[ねんれい]と性別[せいべつ]も入[い]れて計算[けいさん]し、腎臓[じんぞう]の「こす力[ちから]の点数[てんすう]」のようなもので、だいたい 100 が満点[まんてん]です。一般[いっぱん]に 90 以上[いじょう]ならよく、60 より低[ひく]いと特[とく]に注意[ちゅうい]が必要[ひつよう]です。",
      fr: "La *créatinine* est un déchet quotidien produit par les muscles. Le taux normal dans le sang est d'environ 0,7 à 1,3 mg/dL chez l'homme et 0,6 à 1,1 mg/dL chez la femme, et il varie avec la masse musculaire. Quand la créatinine monte, c'est comme si le filtre évacuait plus lentement. Le *DFG estimé* tient compte de l'âge et du sexe, comme une note d'efficacité du filtre, sur environ 100. En général, 90 ou plus est bon, et en dessous de 60, il faut être plus attentif.",
    },
  },
  {
    ch: "filter", art: "kd_stages",
    t: {
      en: "3. Read blood and urine together: chronic kidney disease stages 1 to 5",
      "zh-TW": "3. 抽血＋驗尿一起看：慢性腎臟病 1 到 5 期",
      id: "3. Tes darah dan urine dilihat bareng: penyakit ginjal kronis tahap 1 sampai 5",
      ja: "3. 血液[けつえき]と尿[にょう]をいっしょに見[み]る：慢性腎臓病[まんせいじんぞうびょう]の 1 から 5",
      fr: "3. Lire le sang et l'urine ensemble : maladie rénale chronique, stades 1 à 5",
    },
    x: {
      en: "Looking at eGFR alone is not enough. Protein in the urine is like protein leaking through torn holes in the filter. Even when eGFR is above 60, protein that keeps showing up, such as a urine albumin ratio of 30 mg/g or more, or protein on a dipstick, can still mean early kidney damage. If a low eGFR or ongoing urine protein lasts more than 3 months, the result is grouped into stages 1 to 5. With good control, stages 1 to 3 can often stay steady and not get worse.",
      "zh-TW": "光看 eGFR 不夠。尿蛋白就像濾網破洞，蛋白質漏了出去。就算 eGFR 還在 60 以上，只要尿蛋白持續出現，例如尿液白蛋白比值 30 mg/g 以上，或試紙驗出尿蛋白陽性，仍可能代表早期腎臟損傷，所以抽血和驗尿要一起看。如果 eGFR 偏低，或尿蛋白持續陽性超過 3 個月，會依分數分成第 1 到 5 期。第 1 到 3 期好好控制，多半能穩住、不惡化。",
      id: "Lihat eGFR aja belum cukup. Protein di urine itu kayak protein yang bocor lewat lubang saringan yang sobek. Walaupun eGFR masih di atas 60, protein yang terus muncul, misalnya rasio albumin urine 30 mg/g atau lebih, atau protein positif di stik urine, tetap bisa berarti ginjal mulai rusak. Jadi tes darah dan tes urine harus dilihat bareng. Kalau eGFR rendah atau protein urine terus positif lebih dari 3 bulan, hasilnya dibagi jadi tahap 1 sampai 5. Tahap 1 sampai 3 yang dikontrol baik biasanya bisa stabil dan nggak makin jelek.",
      ja: "eGFR だけを見[み]るのでは足[た]りません。尿[にょう]のたんぱくは、ふるいの穴[あな]が破[やぶ]れて、たんぱく質[しつ]が漏[も]れているようなものです。eGFR が 60 より上[うえ]でも、尿[にょう]のたんぱくが続[つづ]いて出[で]ると、早[はや]い段階[だんかい]の腎臓[じんぞう]の傷[きず]かもしれません。たとえば、尿[にょう]のアルブミンの比[ひ]が 30 mg/g 以上[いじょう]、または試験紙[しけんし]でたんぱくが陽性[ようせい]のときです。だから血液[けつえき]と尿[にょう]はいっしょに見[み]ます。eGFR が低[ひく]い、または尿[にょう]のたんぱくが 3 か月[かげつ]より長[なが]く続[つづ]くと、点数[てんすう]で 1 から 5 に分[わ]けます。1 から 3 は、しっかり整[ととの]えれば、悪[わる]くならずに落[お]ち着[つ]くことが多[おお]いです。",
      fr: "Regarder seulement le DFG ne suffit pas. Les protéines dans l'urine, c'est comme des protéines qui fuient par des trous du filtre. Même si le DFG est au-dessus de 60, des protéines qui reviennent, par exemple un rapport d'albumine urinaire de 30 mg/g ou plus, ou des protéines au test par bandelette, peuvent encore signaler un début d'atteinte des reins. Il faut donc lire le sang et l'urine ensemble. Si le DFG est bas, ou si les protéines urinaires restent positives plus de 3 mois, le résultat est classé en stades 1 à 5. Aux stades 1 à 3, un bon contrôle permet souvent de rester stable sans s'aggraver.",
    },
  },
  {
    ch: "signs", art: "kd_five",
    t: {
      en: "4. Five warning signs: foam, swelling, high blood pressure, anemia, tiredness",
      "zh-TW": "4. 五大警訊：泡、水、高、貧、倦",
      id: "4. Lima tanda peringatan: busa, bengkak, tensi tinggi, anemia, lelah",
      ja: "4. 五[いつ]つのサイン：泡[あわ]、むくみ、高血圧[こうけつあつ]、貧血[ひんけつ]、疲[つか]れ",
      fr: "4. Cinq signes d'alerte : mousse, gonflement, tension, anémie, fatigue",
    },
    x: {
      en: "Taiwan uses a simple five-word reminder. *Foam* means fine bubbles in the urine that stay for more than 5 to 10 minutes. *Swelling* means puffy eyelids or ankles that leave a dent when pressed. *High* means blood pressure going up. *Anemia* means unexplained low blood counts. *Tired* means feeling worn out even after a full night of sleep.",
      "zh-TW": "台灣腎臟醫學會常用五個字提醒大家。*泡*：小便的泡泡細細密密，超過 5 到 10 分鐘還不散。*水*：眼皮或腳踝腫起來，壓下去會凹陷。*高*：血壓變高。*貧*：找不出原因的貧血。*倦*：明明睡飽了，還是覺得很累。",
      id: "Di Taiwan ada lima kata pengingat yang gampang. *Busa*: busa di urine halus dan rapat, dan lebih dari 5 sampai 10 menit belum hilang. *Bengkak*: kelopak mata atau pergelangan kaki bengkak, dan kalau ditekan jadi cekung. *Tinggi*: tekanan darah naik. *Anemia*: kurang darah tanpa sebab yang jelas. *Lelah*: sudah tidur cukup, tapi tetap capek banget.",
      ja: "台湾[たいわん]では、五[いつ]つの言葉[ことば]で知[し]らせる覚[おぼ]え方[かた]があります。*泡[あわ]*：おしっこの泡[あわ]が細[こま]かく、5 から 10 分[ぷん]より長[なが]く消[き]えない。*むくみ*：まぶたや足首[あしくび]がむくみ、押[お]すとへこむ。*高血圧[こうけつあつ]*：血圧[けつあつ]が高[たか]くなる。*貧血[ひんけつ]*：理由[りゆう]がわからない貧血[ひんけつ]。*疲[つか]れ*：よく寝[ね]ても、まだとても疲[つか]れる。",
      fr: "À Taïwan, cinq mots simples servent de rappel. La *mousse* : de fines bulles dans l'urine qui restent plus de 5 à 10 minutes. Le *gonflement* : des paupières ou des chevilles gonflées, qui gardent une marque quand on appuie. La *tension* : une tension qui monte. L'*anémie* : un manque de globules rouges sans cause claire. La *fatigue* : se sentir épuisé même après une bonne nuit de sommeil.",
    },
  },
  {
    ch: "signs", art: "kd_foam",
    t: {
      en: "5. Does foamy urine always mean protein?",
      "zh-TW": "5. 泡泡尿一定是蛋白尿嗎？",
      id: "5. Apakah urine berbusa selalu berarti protein?",
      ja: "5. 泡[あわ]の多[おお]いおしっこは、必[かなら]ずたんぱく尿[にょう]？",
      fr: "5. Une urine mousseuse veut-elle toujours dire protéines ?",
    },
    x: {
      en: "Not always. Standing to urinate, a fast stream, or the first concentrated urine of the morning can also make bubbles, but those usually disappear in a few dozen seconds to 1 or 2 minutes. If the foam is fine and stays a long time, like the head on a beer, a simple urine test can confirm whether protein is leaking.",
      "zh-TW": "不一定。男生站著尿、水流比較急，或早上第一泡尿比較濃，也會出現泡泡，但通常幾十秒到 1、2 分鐘就散了。如果泡泡像啤酒泡沫一樣細密，而且久久不散，做一次簡單的尿液檢查，就能確認是不是蛋白質漏出來。",
      id: "Nggak selalu. Pria yang kencing sambil berdiri, aliran yang deras, atau urine pertama pagi yang pekat juga bisa bikin busa, tapi biasanya hilang dalam puluhan detik sampai 1 atau 2 menit. Kalau busanya halus dan lama banget nggak hilang, kayak busa bir, tes urine yang sederhana bisa mastiin ada protein yang bocor atau nggak.",
      ja: "必[かなら]ずそうとは限[かぎ]りません。男性[だんせい]が立[た]ってするとき、流[なが]れが強[つよ]いとき、朝[あさ]の初[はじ]めの濃[こ]いおしっこでも泡[あわ]が出[で]ますが、たいてい数十秒[すうじゅうびょう]から 1、2 分[ふん]で消[き]えます。ビールの泡[あわ]のように細[こま]かく、長[なが]く消[き]えないときは、簡単[かんたん]な尿検査[にょうけんさ]で、たんぱくが漏[も]れているか確[たし]かめられます。",
      fr: "Pas toujours. Uriner debout, un jet rapide, ou la première urine concentrée du matin peuvent aussi faire des bulles, mais elles disparaissent en général en quelques dizaines de secondes à 1 ou 2 minutes. Si la mousse est fine et reste longtemps, comme la mousse d'une bière, un simple examen d'urine peut confirmer si des protéines fuient.",
    },
  },
  {
    ch: "signs", art: "kd_risk",
    t: {
      en: "6. Who is most likely to harm the kidneys? High blood pressure and high blood sugar lead",
      "zh-TW": "6. 誰最容易傷到腎臟？高血壓與高血糖是前兩名",
      id: "6. Siapa yang paling gampang rusak ginjal? Tensi tinggi dan gula darah tinggi nomor satu dan dua",
      ja: "6. 腎臓[じんぞう]を傷[いた]めやすいのは？高血圧[こうけつあつ]と高血糖[こうけっとう]が上位[じょうい]",
      fr: "6. Qui abîme le plus les reins ? La tension et le sucre élevés arrivent en tête",
    },
    x: {
      en: "In Taiwan, the biggest reasons people end up on dialysis are not simply eating too much salt. They are long-term *diabetes* and *high blood pressure* that were not well controlled. It is like high pressure and sugary syrup slowly stretching and damaging the fine kidney filters. Keeping both numbers steady is one of the strongest ways to protect the kidneys.",
      "zh-TW": "在台灣，需要洗腎的最大宗原因，並不是單純吃太鹹，而是長期沒有控制好的*糖尿病*和*高血壓*。這就像高壓的水流和糖漿，慢慢把精細的腎臟濾網撐壞。把這兩項顧好，是保護腎臟很有力的方法。",
      id: "Di Taiwan, alasan paling besar orang sampai cuci darah bukan cuma karena makan terlalu asin. Penyebab utamanya adalah *diabetes* dan *tekanan darah tinggi* yang lama nggak dikontrol dengan baik. Itu kayak tekanan tinggi dan sirup gula yang pelan-pelan merusak saringan ginjal yang halus. Jaga dua angka ini adalah cara kuat buat lindungi ginjal.",
      ja: "台湾[たいわん]で透析[とうせき]になる一番[いちばん]多[おお]い理由[りゆう]は、塩[しお]をとりすぎることだけではありません。長[なが]くうまく整[ととの]えられていない*糖尿病[とうにょうびょう]*と*高血圧[こうけつあつ]*です。高[たか]い圧[あつ]と甘[あま]いシロップが、細[こま]かい腎臓[じんぞう]のふるいを少[すこ]しずつ傷[いた]めるようなものです。この二[ふた]つを落[お]ち着[つ]かせることが、腎臓[じんぞう]を守[まも]る強[つよ]い方法[ほうほう]です。",
      fr: "À Taïwan, les principales raisons d'arriver à la dialyse ne sont pas seulement de manger trop salé. Ce sont le *diabète* et l'*hypertension* mal contrôlés pendant longtemps. C'est comme une forte pression et un sirop sucré qui abîment peu à peu les filtres fins des reins. Bien stabiliser ces deux chiffres est l'un des moyens les plus forts de protéger les reins.",
    },
  },
  {
    ch: "stones", art: "kd_crystal",
    t: {
      en: "7. Too little water lets minerals crystallize into stones",
      "zh-TW": "7. 水喝太少，礦物質結晶變石頭",
      id: "7. Kurang minum, mineral mengkristal jadi batu",
      ja: "7. 水[みず]が足[た]りないと、ミネラルが結晶[けっしょう]して石[いし]になる",
      fr: "7. Pas assez d'eau : les minéraux cristallisent en calculs",
    },
    x: {
      en: "When urine gets too concentrated, minerals such as calcium oxalate or uric acid can form crystals that grow larger, a bit like salt crystallizing in a cup that has dried out. The most common *kidney stone* is calcium oxalate, about 70 to 80 percent of stones. Uric acid stones come next.",
      "zh-TW": "尿液太濃的時候，裡面的草酸鈣或尿酸就可能開始結晶，而且越滾越大，有點像一杯水蒸發後，鹽在杯底結晶。最常見的*腎結石*是草酸鈣結石，大約占七到八成，其次是尿酸結石。",
      id: "Kalau urine terlalu pekat, mineral seperti kalsium oksalat atau asam urat bisa mulai mengkristal dan makin besar, mirip garam yang mengkristal di gelas yang airnya menguap. *Batu ginjal* yang paling sering adalah kalsium oksalat, sekitar 70 sampai 80 persen. Berikutnya adalah batu asam urat.",
      ja: "尿[にょう]が濃[こ]すぎると、中[なか]のシュウ酸[さん]カルシウムや尿酸[にょうさん]が結晶[けっしょう]になり、だんだん大[おお]きくなることがあります。水[みず]が蒸発[じょうはつ]したコップに塩[しお]が結晶[けっしょう]するのと少[すこ]し似[に]ています。いちばん多[おお]い*腎結石[じんけっせき]*はシュウ酸[さん]カルシウムで、約[やく] 70 から 80 パーセントです。次[つぎ]に多[おお]いのは尿酸[にょうさん]の石[いし]です。",
      fr: "Quand l'urine devient trop concentrée, des minéraux comme l'oxalate de calcium ou l'acide urique peuvent former des cristaux qui grossissent, un peu comme du sel qui cristallise dans un verre dont l'eau s'est évaporée. Le *calcul rénal* le plus fréquent est l'oxalate de calcium, environ 70 à 80 pour cent. Viennent ensuite les calculs d'acide urique.",
    },
  },
  {
    ch: "stones", art: "kd_ureter",
    t: {
      en: "8. A stone stuck in the ureter: why the pain can be so sharp",
      "zh-TW": "8. 石頭卡在輸尿管：為什麼痛到冒冷汗",
      id: "8. Batu nyangkut di ureter: kenapa sakitnya sampai keringat dingin",
      ja: "8. 石[いし]が尿管[にょうかん]につまる：なぜ冷[ひ]や汗[あせ]が出[で]るほど痛[いた]いのか",
      fr: "8. Un calcul coincé dans l'uretère : pourquoi la douleur est si forte",
    },
    x: {
      en: "A stone sitting quietly in the kidney often causes no feeling at all. Once it drops into the narrow *ureter* and gets stuck, it can cause severe pain on one side of the lower back, pain that travels toward the groin, nausea, or blood in the urine. If this comes with fever and chills, go to the emergency department right away.",
      "zh-TW": "石頭安靜待在腎臟裡，常常完全沒有感覺。一旦掉進細細的*輸尿管*卡住，就會引起單側後腰劇烈疼痛，痛感可能延伸到鼠蹊部，也可能想吐或出現血尿。如果同時發燒、畏寒，要立刻到急診。",
      id: "Batu yang diam di ginjal sering nggak kerasa. Begitu jatuh ke *ureter* yang sempit dan nyangkut, bisa muncul nyeri hebat di satu sisi pinggang belakang, nyeri yang menjalar ke selangkangan, mual, atau urine berdarah. Kalau disertai demam dan menggigil, segera ke unit gawat darurat.",
      ja: "石[いし]が腎臓[じんぞう]の中[なか]で静[しず]かにしているときは、何[なに]も感[かん]じないことが多[おお]いです。細[ほそ]い*尿管[にょうかん]*に落[お]ちてつまると、片側[かたがわ]の腰[こし]の強[つよ]い痛[いた]み、足[あし]の付[つ]け根[ね]への痛[いた]み、吐[は]き気[け]、血[ち]の混[ま]じったおしっこが出[で]ることがあります。熱[ねつ]や寒気[さむけ]もあるときは、すぐに救急[きゅうきゅう]へ行[い]ってください。",
      fr: "Un calcul qui reste tranquillement dans le rein ne provoque souvent aucune sensation. Dès qu'il tombe dans l'*uretère* étroit et se coince, il peut causer une douleur forte d'un côté du bas du dos, une douleur qui descend vers l'aine, des nausées ou du sang dans l'urine. S'il y a aussi de la fièvre et des frissons, il faut aller tout de suite aux urgences.",
    },
  },
  {
    ch: "stones", art: "kd_treat",
    t: {
      en: "9. How stones are treated, and the calcium myth",
      "zh-TW": "9. 結石怎麼處理與防復發迷思",
      id: "9. Cara tangani batu, dan mitos soal kalsium",
      ja: "9. 石[いし]の治療[ちりょう]と、カルシウムの誤解[ごかい]",
      fr: "9. Comment traiter les calculs, et l'idée reçue sur le calcium",
    },
    x: {
      en: "Stones smaller than 0.5 cm often pass on their own if you drink enough water. Larger stones may be broken with shock waves from outside the body, or removed with a thin scope passed up the ureter. An important myth: do not deliberately cut out calcium. Calcium from normal food can bind oxalate in the gut, so less of it reaches the kidneys. What really helps is drinking enough water, about 2,000 to 2,500 mL a day to help prevent stones, eating less salt, and having some lemon or citrus for citrate.",
      "zh-TW": "小於 0.5 公分的結石，多半靠多喝水就能自己排出。比較大的結石，可以用體外震波打碎，或用輸尿管鏡取出。有一個重要迷思：不要刻意戒鈣！正常食物裡的鈣，反而能在腸道綁住草酸，讓比較少的草酸跑到腎臟。真正有幫助的是喝足水分，預防結石大約每天 2,000 到 2,500 毫升，讓尿液維持淡黃色，同時少吃太鹹，並適量喝檸檬水補充檸檬酸。",
      id: "Batu yang lebih kecil dari 0,5 cm biasanya bisa keluar sendiri kalau banyak minum air. Batu yang lebih besar bisa dipecah dengan gelombang kejut dari luar badan, atau diambil dengan kamera tipis lewat ureter. Ada mitos penting: jangan sengaja stop kalsium! Kalsium dari makanan biasa justru bisa mengikat oksalat di usus, jadi yang sampai ke ginjal lebih sedikit. Yang benar-benar membantu adalah minum cukup, sekitar 2.000 sampai 2.500 mL sehari buat cegah batu, kurangi garam, dan minum air lemon secukupnya buat dapat sitrat.",
      ja: "0.5 センチより小[ちい]さい石[いし]は、水[みず]をたくさん飲[の]めば自然[しぜん]に出[で]ることが多[おお]いです。もっと大[おお]きい石[いし]は、体[からだ]の外[そと]から衝撃波[しょうげきは]で砕[くだ]いたり、尿管[にょうかん]から細[ほそ]いカメラで取[と]り出[だ]したりします。大事[だいじ]な誤解[ごかい]があります。カルシウムをわざとやめないでください。普通[ふつう]の食[た]べ物[もの]のカルシウムは、腸[ちょう]でシュウ酸[さん]と結[むす]びつき、腎臓[じんぞう]へ行[い]く量[りょう]を減[へ]らします。本当[ほんとう]に役立[やくだ]つのは、石[いし]を防[ふせ]ぐために一日[いちにち]約[やく] 2,000 から 2,500 ミリリットルの水[みず]を飲[の]むこと、塩[しお]を減[へ]らすこと、レモンなどのかんきつでクエン酸[さん]をとることです。",
      fr: "Les calculs de moins de 0,5 cm sortent souvent tout seuls si l'on boit assez d'eau. Les plus gros peuvent être cassés par des ondes de choc depuis l'extérieur du corps, ou retirés avec une fine caméra passée par l'uretère. Une idée reçue importante : ne supprimez pas le calcium exprès. Le calcium des aliments habituels peut fixer l'oxalate dans l'intestin, donc moins d'oxalate arrive aux reins. Ce qui aide vraiment, c'est de boire assez, environ 2 000 à 2 500 mL par jour pour prévenir les calculs, de manger moins salé, et de prendre un peu de citron ou d'agrumes pour le citrate.",
    },
  },
  {
    ch: "protect", art: "kd_bp",
    t: {
      en: "10. Controlling blood pressure and blood sugar is the strongest kidney protection",
      "zh-TW": "10. 控好血壓與血糖，是最強的護腎藥",
      id: "10. Jaga tensi dan gula darah, itu pelindung ginjal paling kuat",
      ja: "10. 血圧[けつあつ]と血糖[けっとう]を整[ととの]えることが、いちばん強[つよ]い腎臓[じんぞう]の守[まも]り",
      fr: "10. Contrôler la tension et le sucre est la meilleure protection des reins",
    },
    x: {
      en: "Keeping blood pressure steadily under 130/80, and keeping HbA1c in the range your doctor suggests, greatly reduces the load on the kidney filters. These two controls do more for the kidneys than any unproven supplement.",
      "zh-TW": "把血壓穩定維持在 130/80 以下，並把糖化血色素控制在醫師建議的範圍，就能大大減輕腎臟濾網的負擔。把這兩項顧好，比任何沒有證實效果的補品更能保護腎臟。",
      id: "Jaga tekanan darah tetap di bawah 130/80, dan jaga HbA1c di rentang yang disarankan dokter, bisa sangat ngurangin beban saringan ginjal. Dua kontrol ini lebih berguna buat ginjal daripada suplemen yang belum terbukti.",
      ja: "血圧[けつあつ]を 130/80 より低[ひく]く安定[あんてい]させ、ヘモグロビンエーワンシーをお医者[いしゃ]さんがすすめる範囲[はんい]にすると、腎臓[じんぞう]のふるいの負担[ふたん]を大[おお]きく減[へ]らせます。この二[ふた]つを整[ととの]えることは、効果[こうか]がはっきりしないサプリより腎臓[じんぞう]を守[まも]ります。",
      fr: "Garder la tension stable sous 130/80, et garder l'HbA1c dans la zone conseillée par le médecin, réduit beaucoup la charge sur les filtres des reins. Ces deux contrôles protègent mieux les reins que n'importe quel complément non prouvé.",
    },
  },
  {
    ch: "protect", art: "kd_nsaid",
    t: {
      en: "11. Be careful with painkillers and unknown remedies",
      "zh-TW": "11. 小心止痛藥與來路不明偏方",
      id: "11. Hati-hati obat nyeri dan ramuan yang nggak jelas",
      ja: "11. 痛[いた]み止[ど]めと、よく分[わ]からない民間療法[みんかんりょうほう]に注意[ちゅうい]",
      fr: "11. Attention aux antidouleurs et aux remèdes inconnus",
    },
    x: {
      en: "Using NSAID *painkillers* for a long time or in large amounts, or swallowing herbal remedies with unknown ingredients, is one of the easiest ways to hurt the kidneys directly. Before seeing a doctor or buying medicine, tell the doctor or pharmacist about your kidney function.",
      "zh-TW": "長期或大量吃非類固醇消炎*止痛藥*，也就是常說的 NSAID，或吞下成分不明的草藥偏方，最容易直接傷到腎臟。看病或買成藥之前，先告訴醫師或藥師自己的腎功能狀況。",
      id: "Minum obat anti nyeri NSAID lama atau dalam jumlah banyak, atau nelan ramuan herbal yang nggak jelas isinya, paling gampang langsung nyakitin ginjal. Sebelum periksa atau beli obat, kasih tahu dokter atau apoteker soal fungsi ginjal kamu.",
      ja: "NSAID という種類[しゅるい]の*痛[いた]み止[ど]め*を長[なが]く、またはたくさん飲[の]むことや、中身[なかみ]のわからない漢方[かんぽう]や草[くさ]を飲[の]むことは、腎臓[じんぞう]を直接[ちょくせつ]傷[いた]めやすいです。診察[しんさつ]や薬[くすり]を買[か]う前[まえ]に、自分[じぶん]の腎臓[じんぞう]の状態[じょうたい]をお医者[いしゃ]さんか薬剤師[やくざいし]に伝[つた]えてください。",
      fr: "Prendre longtemps ou en grande quantité des *antidouleurs* anti-inflammatoires, les AINS, ou avaler des plantes dont on ne connaît pas la composition, peut abîmer directement les reins. Avant une consultation ou l'achat d'un médicament, dites au médecin ou au pharmacien où en est votre fonction rénale.",
    },
  },
  {
    ch: "protect", art: "kd_water",
    t: {
      en: "12. Drink the right amount, cut salt, and follow up regularly",
      "zh-TW": "12. 喝對水、減鹽與定期追蹤",
      id: "12. Minum air yang pas, kurangi garam, dan kontrol rutin",
      ja: "12. 水[みず]をほどよく飲[の]み、塩[しお]を減[へ]らし、定期的[ていきてき]に調[しら]べる",
      fr: "12. Boire juste, réduire le sel et faire un suivi régulier",
    },
    x: {
      en: "Aim to keep your urine pale yellow, and go easy on salty soups and strong sauces. Most people can eat a normal amount of good-quality protein. Only from stage 3b onward should protein be limited with a dietitian's advice. A regular blood test for eGFR plus a urine protein check is a calm way to keep watch.",
      "zh-TW": "平常讓尿液維持淡黃色，少喝太鹹的湯，也少沾重鹹醬料。一般人正常吃優質蛋白質就可以。只有到第 3b 期以上，才需要依照營養師的建議限制蛋白質。定期抽血看 eGFR，再加上驗尿蛋白，就能安心把關。",
      id: "Usahakan urine tetap kuning muda, dan kurangi kuah yang asin serta saus yang terlalu asin. Orang pada umumnya cukup makan protein berkualitas dalam jumlah biasa. Baru mulai tahap 3b ke atas, protein perlu dibatasi sesuai saran ahli gizi. Tes darah eGFR rutin plus cek protein urine bisa bantu pantau dengan tenang.",
      ja: "おしっこを薄[うす]い黄色[きいろ]に保[たも]つようにし、塩辛[しおから]いスープや濃[こ]いソースは控[ひか]えましょう。多[おお]くの人[ひと]は、質[しつ]のよいタンパクを普通[ふつう]の量[りょう]で大丈夫[だいじょうぶ]です。3b 以降[いこう]になってから、栄養士[えいようし]の助言[じょげん]で量[りょう]を調整[ちょうせい]します。定期的[ていきてき]に血液[けつえき]で eGFR を見[み]て、尿[にょう]のたんぱくも調[しら]べると、安心[あんしん]して見守[みまも]れます。",
      fr: "Gardez une urine jaune pâle, et limitez les soupes salées et les sauces trop salées. La plupart des gens peuvent manger une quantité normale de protéines de bonne qualité. Ce n'est qu'à partir du stade 3b qu'il faut limiter les protéines selon les conseils d'un diététicien. Une prise de sang régulière pour le DFG, plus un contrôle des protéines urinaires, permet de surveiller sereinement.",
    },
  },
];
