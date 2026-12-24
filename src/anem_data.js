// Anemia (認識貧血): 4 chapters, 12 steps, 5 languages.
// zh-TW: warm, plain everyday Taiwanese Mandarin for a non-medical reader.
// en: B2-C1 practical idiomatic health English.
// id: natural everyday spoken Indonesian (nggak, habis, biar, banget; never Anda).
// ja: N5/N4 natural spoken Japanese with [ふりがな] furigana on kanji only.
// fr: natural, clear French.

export const ANEM_UI = {
  open: {
    en: "Understanding Anemia",
    "zh-TW": "認識貧血",
    id: "Kenalan sama Anemia",
    ja: "貧血[ひんけつ]を知[し]ろう",
    fr: "Comprendre l'anémie",
  },
  title: {
    en: "Understanding Anemia",
    "zh-TW": "認識貧血",
    id: "Kenalan sama Anemia",
    ja: "貧血[ひんけつ]を知[し]ろう",
    fr: "Comprendre l'anémie",
  },
  chapters: {
    what: { en: "1. What Anemia Is", "zh-TW": "1. 什麼是貧血", id: "1. Apa Itu Anemia", ja: "1. 貧血[ひんけつ]って何[なに]", fr: "1. Qu'est-ce que l'anémie" },
    cbc: { en: "2. Reading Your Blood Count", "zh-TW": "2. 看懂抽血報告", id: "2. Baca Hasil Darah", ja: "2. 血液[けつえき]検査[けんさ]を読[よ]む", fr: "2. Lire sa prise de sang" },
    causes: { en: "3. Common Causes", "zh-TW": "3. 常見的貧血原因", id: "3. Penyebab Umum", ja: "3. よくある原因[げんいん]", fr: "3. Causes fréquentes" },
    care: { en: "4. Cause, Iron & Care", "zh-TW": "4. 找原因、補鐵與就醫", id: "4. Cari Sebab & Zat Besi", ja: "4. 原因[げんいん]と鉄分[てつぶん]", fr: "4. Cause, fer & suivi" },
  },
  play: { en: "Play narration", "zh-TW": "播放語音解說", id: "Putar narasi", ja: "音声[おんせい]を再生[さいせい]", fr: "Lire la narration" },
  pause: { en: "Pause", "zh-TW": "暫停", id: "Jeda", ja: "一時停止[いちじていし]", fr: "Pause" },
  prev: { en: "Previous", "zh-TW": "上一步", id: "Sebelumnya", ja: "前[まえ]へ", fr: "Précédent" },
  next: { en: "Next", "zh-TW": "下一步", id: "Berikutnya", ja: "次[つぎ]へ", fr: "Suivant" },
  close: { en: "Close", "zh-TW": "關閉", id: "Tutup", ja: "閉[と]じる", fr: "Fermer" },
  show3d: { en: "Focus 3D view", "zh-TW": "展開 3D 視角", id: "Lihat 3D", ja: "3Dを見[み]る", fr: "Voir la 3D" },
  hide3d: { en: "Show diagram", "zh-TW": "顯示動畫圖解", id: "Tampilkan gambar", ja: "図解[ずかい]を表示[ひょうじ]", fr: "Afficher le schéma" },
};

export const ANEM_STEPS = [
  // ===================== CHAPTER 1: WHAT ANEMIA IS =====================
  {
    ch: "what", art: "an_rbc",
    t: {
      en: "1. Red blood cells and hemoglobin: the body's oxygen delivery fleet",
      "zh-TW": "1. 紅血球與血紅素：身體的送氧車隊",
      id: "1. Sel darah merah dan hemoglobin: armada pengantar oksigen",
      ja: "1. 赤血球[せっけっきゅう]とヘモグロビン：酸素[さんそ]を運[はこ]ぶトラック",
      fr: "1. Globules rouges et hémoglobine : la flotte qui livre l'oxygène",
    },
    x: {
      en: "Think of *red blood cells* as delivery trucks driving through your blood vessels. Inside each truck, *hemoglobin* acts like an iron-powered seat that grabs oxygen in the lungs and carries it everywhere. *Anemia* simply means there are too few trucks, or each truck carries too little oxygen, so your body runs short on energy.",
      "zh-TW": "可以把*紅血球*想像成在血管裡跑來跑去的「送氧卡車」。每台卡車裡面都坐著*血紅素*，它靠「*鐵*」抓住氧氣，從肺一路送到全身。所謂*貧血*，就是送氧的車子太少，或是每台車載的氧氣不夠，身體因此容易沒力氣。",
      id: "Bayangin *sel darah merah* itu kayak truk yang nganter oksigen di dalam pembuluh darah. Di dalam tiap truk ada *hemoglobin*, kursi yang pakai *zat besi* buat megang oksigen dari paru-paru terus dikirim ke seluruh badan. *Anemia* artinya truknya kurang banyak, atau tiap truk bawa oksigennya kurang, jadi badan gampang capek.",
      ja: "*赤血球[せっけっきゅう]*は、血管[けっかん]の中[なか]を走[はし]る「酸素[さんそ]を運[はこ]ぶトラック」だと考[かんが]えてください。トラックの中[なか]には*ヘモグロビン*がいて、*鉄[てつ]*の力[ちから]で酸素[さんそ]をつかんで、肺[はい]から体[からだ]じゅうに届[とど]けます。*貧血[ひんけつ]*とは、トラックが少[すく]ないか、一台[いちだい]が運[はこ]ぶ酸素[さんそ]が足[た]りない状態[じょうたい]です。",
      fr: "Imaginez les *globules rouges* comme des camions de livraison qui circulent dans les vaisseaux. Dans chaque camion, l'*hémoglobine* est comme un siège alimenté par le *fer* : elle attrape l'oxygène dans les poumons et le transporte partout. L'*anémie*, c'est quand il y a trop peu de camions, ou que chaque camion transporte trop peu d'oxygène.",
    },
  },
  {
    ch: "what", art: "an_factory",
    t: {
      en: "2. Bone marrow, the blood-cell factory, and the spleen, the recycling plant",
      "zh-TW": "2. 骨髓造血工廠與脾臟回收站",
      id: "2. Sumsum tulang, pabrik darah, dan limpa, tempat daur ulang",
      ja: "2. 血液[けつえき]の工場[こうじょう]の骨髄[こつずい]と、リサイクル工場[こうじょう]の脾臓[ひぞう]",
      fr: "2. La moelle osseuse, usine du sang, et la rate, centre de recyclage",
    },
    x: {
      en: "The *bone marrow* inside the breastbone, pelvis and other large bones works like a factory that makes new red blood cells every day. Each red blood cell lives for about *120 days*. When it gets old and worn out, the *spleen* takes it apart and recycles its iron, so the factory can use it again.",
      "zh-TW": "胸骨、骨盆和大骨頭裡面的*骨髓*，就像一座每天製造新紅血球的「造血工廠」。一顆紅血球的壽命大約*120 天*，老了以後會送到*脾臟*這座「回收站」拆解，把裡面的鐵回收再利用，讓工廠繼續做新的紅血球。",
      id: "*Sumsum tulang* di dalam tulang dada, panggul, dan tulang besar lainnya itu kayak pabrik yang tiap hari bikin sel darah merah baru. Umur satu sel darah merah sekitar *120 hari*. Kalau udah tua, *limpa* bakal bongkar dan daur ulang zat besinya, biar pabrik bisa pakai lagi.",
      ja: "胸[むね]の骨[ほね]、骨盤[こつばん]、大[おお]きな骨[ほね]の中[なか]にある*骨髄[こつずい]*は、毎日[まいにち]新[あたら]しい赤血球[せっけっきゅう]を作[つく]る工場[こうじょう]です。赤血球[せっけっきゅう]の寿命[じゅみょう]は約[やく]*120日[にち]*です。古[ふる]くなると、*脾臓[ひぞう]*というリサイクル工場[こうじょう]で分解[ぶんかい]されて、鉄[てつ]はまた使[つか]われます。",
      fr: "La *moelle osseuse*, à l'intérieur du sternum, du bassin et des gros os, fonctionne comme une usine qui fabrique chaque jour de nouveaux globules rouges. Un globule rouge vit environ *120 jours*. Quand il vieillit, la *rate* le démonte et recycle son fer, pour que l'usine puisse le réutiliser.",
    },
  },
  {
    ch: "what", art: "an_symptoms",
    t: {
      en: "3. Common symptoms: not just dizziness",
      "zh-TW": "3. 常見症狀：不只頭暈",
      id: "3. Gejala umum: bukan cuma pusing",
      ja: "3. よくある症状[しょうじょう]：めまいだけじゃない",
      fr: "3. Symptômes fréquents : pas seulement des vertiges",
    },
    x: {
      en: "Anemia isn't only about dizziness. You may tire easily, get short of breath climbing stairs, or feel your heart beating faster. The inside of your lower eyelid or your lips may look *pale*, and your hands and feet may feel cold. Mild anemia often causes no symptoms at all, because the body slowly gets used to it.",
      "zh-TW": "貧血不只是頭暈而已。常見的還有容易累、爬樓梯容易喘、心跳加快，下眼瞼內側或嘴唇看起來*偏白*，以及手腳冰冷。輕度貧血因為身體是慢慢習慣的，常常*完全沒有感覺*，所以要靠抽血才知道。",
      id: "Anemia itu bukan cuma bikin pusing. Biasanya juga gampang capek, naik tangga gampang ngos-ngosan, jantung berdebar lebih cepat, bagian dalam kelopak mata bawah atau bibir kelihatan *pucat*, dan tangan kaki dingin. Anemia ringan sering *nggak kerasa sama sekali*, karena badan pelan-pelan udah terbiasa.",
      ja: "貧血[ひんけつ]は、めまいだけではありません。疲[つか]れやすい、階段[かいだん]で息切[いきぎ]れがする、心臓[しんぞう]がどきどきする、下[した]まぶたの内側[うちがわ]やくちびるが*白[しろ]っぽい*、手足[てあし]が冷[つめ]たい、などがあります。軽[かる]い貧血[ひんけつ]は、体[からだ]がゆっくり慣[な]れてしまうので、*何[なに]も感[かん]じない*こともよくあります。",
      fr: "L'anémie ne se résume pas aux vertiges. On peut se fatiguer vite, être essoufflé en montant les escaliers, sentir son cœur battre plus vite, avoir l'intérieur de la paupière inférieure ou les lèvres *pâles*, et les mains et les pieds froids. Une anémie légère passe souvent *totalement inaperçue*, car le corps s'y habitue peu à peu.",
    },
  },
  // ===================== CHAPTER 2: READING YOUR BLOOD COUNT =====================
  {
    ch: "cbc", art: "an_hb",
    t: {
      en: "4. Hemoglobin (Hb): the key number on your blood count",
      "zh-TW": "4. 血紅素 Hb：抽血報告上的關鍵數字",
      id: "4. Hemoglobin (Hb): angka penting di hasil cek darah",
      ja: "4. ヘモグロビン（Hb）：血液[けつえき]検査[けんさ]の大事[だいじ]な数字[すうじ]",
      fr: "4. L'hémoglobine (Hb) : le chiffre clé de la prise de sang",
    },
    x: {
      en: "The blood count, called a *CBC*, measures *hemoglobin (Hb)*. In general, anemia means Hb below *13.0 g/dL* in men, or below *12.0 g/dL* in non-pregnant women. The lower the number, the bigger the oxygen gap, like a delivery fleet that is badly short of trucks.",
      "zh-TW": "抽血報告裡的「全血球計數」（*CBC*）會量*血紅素（Hb）*。一般來說，男性 Hb 低於 *13.0 g/dL*、沒有懷孕的女性低於 *12.0 g/dL*，就算是貧血。數字越低，代表送氧的缺口越大，就像車隊缺的卡車越多。",
      id: "Di hasil cek darah lengkap (*CBC*), ada angka *hemoglobin (Hb)*. Umumnya, pria dengan Hb di bawah *13.0 g/dL*, atau wanita yang nggak hamil dengan Hb di bawah *12.0 g/dL*, disebut anemia. Makin rendah angkanya, makin besar kekurangan oksigennya, kayak armada yang kekurangan truk.",
      ja: "血液[けつえき]検査[けんさ]（*CBC*）では、*ヘモグロビン（Hb）*をはかります。一般[いっぱん]に、男性[だんせい]は *13.0 g/dL* 未満[みまん]、妊娠[にんしん]していない女性[じょせい]は *12.0 g/dL* 未満[みまん]だと貧血[ひんけつ]とされます。数字[すうじ]が低[ひく]いほど、酸素[さんそ]の不足[ふそく]が大[おお]きいということです。",
      fr: "La numération sanguine (*CBC*) mesure l'*hémoglobine (Hb)*. En général, on parle d'anémie quand l'Hb est inférieure à *13,0 g/dL* chez l'homme, ou à *12,0 g/dL* chez la femme non enceinte. Plus le chiffre est bas, plus le manque d'oxygène est important.",
    },
  },
  {
    ch: "cbc", art: "an_mcv",
    t: {
      en: "5. MCV: a clue from the size of the red blood cells",
      "zh-TW": "5. MCV：從紅血球「車體大小」找線索",
      id: "5. MCV: petunjuk dari ukuran sel darah merah",
      ja: "5. MCV：赤血球[せっけっきゅう]の「大[おお]きさ」からのヒント",
      fr: "5. Le VGM (MCV) : un indice donné par la taille des globules rouges",
    },
    x: {
      en: "*MCV* tells you the average size of your red blood cells, like the size of each truck. Below *80 fL*, the cells are small, most often from iron deficiency or thalassemia. Between *80 and 100 fL*, they are normal size, which can point to chronic illness, kidney problems or sudden blood loss. Above *100 fL*, they are large, often from a lack of vitamin *B12* or folate.",
      "zh-TW": "*MCV* 代表紅血球的平均大小，就像每台卡車的「車體大小」。*小於 80 fL* 是偏小，最常見的原因是缺鐵或地中海型貧血；*80–100 fL* 是正常大小，可能和慢性病、腎臟問題或急性失血有關；*大於 100 fL* 是偏大，常見原因是缺乏維生素 *B12* 或葉酸。",
      id: "*MCV* nunjukin rata-rata ukuran sel darah merah, kayak ukuran badan truknya. Kalau di bawah *80 fL*, selnya kecil, paling sering karena kurang zat besi atau talasemia. Kalau *80–100 fL*, ukurannya normal, bisa karena penyakit kronis, masalah ginjal, atau pendarahan mendadak. Kalau di atas *100 fL*, selnya besar, sering karena kurang vitamin *B12* atau asam folat.",
      ja: "*MCV* は、赤血球[せっけっきゅう]の平均[へいきん]の大[おお]きさで、トラックの大[おお]きさのようなものです。*80 fL* より小[ちい]さいと、鉄[てつ]不足[ぶそく]やサラセミアが多[おお]いです。*80〜100 fL* は普通[ふつう]の大[おお]きさで、慢性[まんせい]の病気[びょうき]、腎臓[じんぞう]、急[きゅう]な出血[しゅっけつ]などが考[かんが]えられます。*100 fL* より大[おお]きいと、ビタミン *B12* や葉酸[ようさん]の不足[ふそく]が多[おお]いです。",
      fr: "Le *VGM (MCV)* indique la taille moyenne des globules rouges, comme la taille de chaque camion. En dessous de *80 fL*, ils sont petits, le plus souvent par manque de fer ou thalassémie. Entre *80 et 100 fL*, la taille est normale, ce qui peut évoquer une maladie chronique, un problème rénal ou une perte de sang soudaine. Au-dessus de *100 fL*, ils sont grands, souvent par manque de vitamine *B12* ou d'acide folique.",
    },
  },
  {
    ch: "cbc", art: "an_ferritin",
    t: {
      en: "6. Ferritin: the body's iron warehouse",
      "zh-TW": "6. 鐵蛋白 Ferritin：身體的「存鐵倉庫」",
      id: "6. Feritin: gudang simpanan zat besi di badan",
      ja: "6. フェリチン：体[からだ]の「鉄[てつ]の倉庫[そうこ]」",
      fr: "6. La ferritine : l'entrepôt de fer du corps",
    },
    x: {
      en: "*Ferritin* shows how much iron your body has stored. Think of hemoglobin as the cash in your wallet, and ferritin as your savings in the bank. Often the savings run out first, and only later does the cash start to drop. So checking ferritin can catch iron deficiency earlier.",
      "zh-TW": "*鐵蛋白（Ferritin）*可以看出身體存了多少鐵。血紅素就像你手上的「現金」，鐵蛋白則是銀行裡的「存款」。常常是存款已經見底了，手上的現金才開始變少，所以看鐵蛋白能*更早抓出缺鐵*。",
      id: "*Feritin* nunjukin berapa banyak simpanan zat besi di badan. Bayangin hemoglobin itu kayak uang tunai di dompet, dan feritin itu kayak tabungan di bank. Seringnya tabungan udah habis duluan, baru uang tunainya mulai berkurang. Jadi cek feritin bisa nemuin kekurangan zat besi *lebih awal*.",
      ja: "*フェリチン*は、体[からだ]にたくわえられた鉄[てつ]の量[りょう]を表[あらわ]します。ヘモグロビンは財布[さいふ]の「現金[げんきん]」、フェリチンは銀行[ぎんこう]の「貯金[ちょきん]」のようなものです。多[おお]くの場合[ばあい]、先[さき]に貯金[ちょきん]がなくなり、そのあとで現金[げんきん]が減[へ]り始[はじ]めます。だからフェリチンを見[み]ると、鉄[てつ]不足[ぶそく]を*早[はや]く見[み]つけられます*。",
      fr: "La *ferritine* indique la quantité de fer stockée dans le corps. Imaginez l'hémoglobine comme l'argent liquide dans votre portefeuille, et la ferritine comme vos économies à la banque. Souvent, les économies s'épuisent d'abord, et le liquide ne baisse qu'ensuite. Vérifier la ferritine permet donc de repérer un manque de fer *plus tôt*.",
    },
  },
  // ===================== CHAPTER 3: COMMON CAUSES =====================
  {
    ch: "causes", art: "an_iron",
    t: {
      en: "7. Iron-deficiency anemia: the most common type",
      "zh-TW": "7. 缺鐵性貧血：最常見的一種",
      id: "7. Anemia kurang zat besi: jenis yang paling sering",
      ja: "7. 鉄欠乏性貧血[てつけつぼうせいひんけつ]：いちばん多[おお]いタイプ",
      fr: "7. L'anémie ferriprive : la plus fréquente",
    },
    x: {
      en: "The most common anemia happens when there isn't enough *iron* to build hemoglobin. In women, heavy periods are a frequent cause. In men and older adults, doctors pay close attention to slow, unnoticed *bleeding in the digestive tract*, such as from a stomach ulcer, hemorrhoids or a colon polyp.",
      "zh-TW": "最常見的貧血是*缺鐵性貧血*：鐵不夠，就做不出足夠的血紅素。女性常常是因為*經血量多*；男性與熟齡族群，則要特別留意有沒有不知不覺的*腸胃慢性出血*，例如胃潰瘍、痔瘡或大腸瘜肉。",
      id: "Anemia yang paling sering adalah *kurang zat besi*: zat besi nggak cukup buat bikin hemoglobin. Pada wanita, penyebabnya sering *haid yang banyak*. Pada pria dan orang yang lebih tua, dokter bakal lebih hati-hati sama *pendarahan pelan di saluran cerna* yang nggak kerasa, misalnya dari tukak lambung, ambeien, atau polip usus besar.",
      ja: "いちばん多[おお]いのは*鉄欠乏性貧血[てつけつぼうせいひんけつ]*で、*鉄[てつ]*が足[た]りないのでヘモグロビンをうまく作[つく]れません。女性[じょせい]では、*生理[せいり]の量[りょう]が多[おお]い*ことがよくあります。男性[だんせい]や年[とし]をとった人[ひと]では、胃潰瘍[いかいよう]、痔[じ]、大腸[だいちょう]ポリープなど、気[き]づかないうちに*胃腸[いちょう]から少[すこ]しずつ血[ち]が出[で]ている*ことに注意[ちゅうい]します。",
      fr: "L'anémie la plus fréquente est l'*anémie ferriprive* : faute de *fer*, le corps ne fabrique pas assez d'hémoglobine. Chez les femmes, des règles abondantes en sont souvent la cause. Chez les hommes et les personnes âgées, les médecins surveillent de près un *saignement digestif lent* et discret, par exemple dû à un ulcère, des hémorroïdes ou un polype du côlon.",
    },
  },
  {
    ch: "causes", art: "an_thal",
    t: {
      en: "8. Thalassemia: common in Taiwan, and not iron deficiency",
      "zh-TW": "8. 台灣常見的「地中海型貧血」",
      id: "8. Talasemia: cukup umum, dan bukan kekurangan zat besi",
      ja: "8. サラセミア：よく見[み]られる、鉄[てつ]不足[ぶそく]ではないタイプ",
      fr: "8. La thalassémie : fréquente, et ce n'est pas un manque de fer",
    },
    x: {
      en: "*Thalassemia* is an inherited trait that makes red blood cells smaller than usual, and it is fairly common in Taiwan. People with the *trait* usually have no symptoms. The key point: it is *not* iron deficiency, so don't take high-dose iron pills on your own, because extra iron can build up and harm the body.",
      "zh-TW": "*地中海型貧血*是一種遺傳體質，會讓紅血球長得比較小顆，在台灣相當常見。輕型的人平常多半沒有症狀。重點是：它*不是缺鐵*，*千萬別自己亂吃高劑量鐵劑*，免得鐵質在身體裡沉積，反而傷身。",
      id: "*Talasemia* itu sifat keturunan yang bikin sel darah merah lebih kecil dari biasanya, dan cukup sering ditemui. Orang dengan talasemia ringan biasanya nggak ada gejala. Yang penting: ini *bukan* kekurangan zat besi, jadi *jangan minum pil zat besi dosis tinggi sendiri*, karena zat besi bisa numpuk dan malah bahaya buat badan.",
      ja: "*サラセミア*は、赤血球[せっけっきゅう]が普通[ふつう]より小[ちい]さくなる遺伝[いでん]の体質[たいしつ]です。軽[かる]いタイプの人[ひと]は、ふだん症状[しょうじょう]がないことが多[おお]いです。大事[だいじ]なのは、これは鉄[てつ]不足[ぶそく]では*ない*ということです。自分[じぶん]で高[たか]い量[りょう]の鉄[てつ]の薬[くすり]を飲[の]まないでください。鉄[てつ]がたまって、かえって体[からだ]に悪[わる]いことがあります。",
      fr: "La *thalassémie* est un trait héréditaire qui rend les globules rouges plus petits que la normale, et elle est assez fréquente. Les personnes porteuses d'une forme *mineure* n'ont généralement pas de symptômes. Point important : ce n'est *pas* un manque de fer, alors ne prenez pas de fer à forte dose de vous-même, car le fer peut s'accumuler et nuire au corps.",
    },
  },
  {
    ch: "causes", art: "an_b12",
    t: {
      en: "9. Low B12 or folate, kidneys and long-term inflammation",
      "zh-TW": "9. 缺乏 B12／葉酸，以及腎臟與慢性發炎",
      id: "9. Kurang B12 atau folat, ginjal, dan radang jangka panjang",
      ja: "9. B12や葉酸[ようさん]の不足[ぶそく]、腎臓[じんぞう]、長[なが]い炎症[えんしょう]",
      fr: "9. Manque de B12 ou de folates, reins et inflammation chronique",
    },
    x: {
      en: "Eating a strict vegan diet for years, or having a stomach that absorbs nutrients poorly, can lead to low vitamin *B12*. The *kidneys* also release a hormone called *erythropoietin (EPO)* that tells the bone marrow to make red blood cells. When kidney function declines, the factory gets fewer orders, and anemia becomes more likely.",
      "zh-TW": "長期吃全素，或是胃的吸收能力變差，容易缺乏維生素 *B12* 或葉酸，紅血球就會變得偏大。另外，*腎臟*會分泌一種叫「*促紅血球生成素（EPO）*」的荷爾蒙，負責催骨髓這座工廠造血。腎功能變差時，工廠收到的訂單變少，也就容易貧血。",
      id: "Kalau bertahun-tahun makan vegan ketat, atau lambung susah nyerap nutrisi, vitamin *B12* atau asam folat bisa kurang. Selain itu, *ginjal* ngeluarin hormon namanya *eritropoietin (EPO)* yang nyuruh sumsum tulang bikin sel darah merah. Kalau fungsi ginjal menurun, pabriknya dapat pesanan lebih sedikit, jadi gampang anemia.",
      ja: "長[なが]い間[あいだ]完全[かんぜん]な菜食[さいしょく]を続[つづ]けたり、胃[い]の吸収[きゅうしゅう]が悪[わる]かったりすると、ビタミン *B12* や葉酸[ようさん]が足[た]りなくなりやすいです。また、*腎臓[じんぞう]*は*エリスロポエチン（EPO）*というホルモンを出[だ]して、骨髄[こつずい]に赤血球[せっけっきゅう]を作[つく]るよう伝[つた]えます。腎臓[じんぞう]の働[はたら]きが悪[わる]くなると、注文[ちゅうもん]が減[へ]るので、貧血[ひんけつ]になりやすくなります。",
      fr: "Un régime végétalien strict pendant des années, ou un estomac qui absorbe mal les nutriments, peut entraîner un manque de vitamine *B12* ou de folates. Par ailleurs, les *reins* sécrètent une hormone, l'*érythropoïétine (EPO)*, qui demande à la moelle osseuse de fabriquer des globules rouges. Quand les reins fonctionnent moins bien, l'usine reçoit moins de commandes, et l'anémie devient plus probable.",
    },
  },
  // ===================== CHAPTER 4: FINDING THE CAUSE, IRON & CARE =====================
  {
    ch: "care", art: "an_clue",
    t: {
      en: "10. Anemia is a clue, not the final diagnosis",
      "zh-TW": "10. 貧血是「線索」，不是最終診斷",
      id: "10. Anemia itu petunjuk, bukan diagnosis akhir",
      ja: "10. 貧血[ひんけつ]は「ヒント」で、最終的[さいしゅうてき]な診断[しんだん]ではない",
      fr: "10. L'anémie est un indice, pas le diagnostic final",
    },
    x: {
      en: "Finding anemia is the start, not the end. Especially when an adult man or a woman after menopause suddenly develops iron-deficiency anemia, doctors often suggest a *stool test for hidden blood*, a *gastroscopy* or a *colonoscopy*. Finding the cause behind it is the safe way to go.",
      "zh-TW": "發現貧血只是開始，不是結束。特別是*成年男性*或*停經後女性*突然出現缺鐵性貧血時，醫師常會建議做*糞便潛血*檢查、*胃鏡*或*大腸鏡*，把背後的原因找出來，這樣才安全。",
      id: "Ketemu anemia itu baru awal, bukan akhir. Apalagi kalau pria dewasa atau wanita yang udah menopause tiba-tiba kena anemia kurang zat besi, dokter sering nyaranin *tes darah samar di tinja*, *endoskopi lambung*, atau *kolonoskopi*. Cari tahu penyebab di baliknya itu cara yang paling aman.",
      ja: "貧血[ひんけつ]が見[み]つかるのは、ゴールではなくスタートです。特[とく]に、大人[おとな]の男性[だんせい]や閉経[へいけい]した女性[じょせい]に急[きゅう]に鉄欠乏性貧血[てつけつぼうせいひんけつ]が出[で]たときは、お医者[いしゃ]さんが*便[べん]に血[ち]が混[ま]じっていないかの検査[けんさ]*、*胃[い]カメラ*、*大腸[だいちょう]カメラ*をすすめることがよくあります。裏[うら]にある原因[げんいん]を見[み]つけるのが安心[あんしん]です。",
      fr: "Découvrir une anémie, c'est le début, pas la fin. En particulier quand un homme adulte ou une femme ménopausée développe soudain une anémie ferriprive, les médecins proposent souvent une *recherche de sang dans les selles*, une *gastroscopie* ou une *coloscopie*. Trouver la cause cachée est la démarche la plus sûre.",
    },
  },
  {
    ch: "care", art: "an_food",
    t: {
      en: "11. Eating iron smartly, without common mistakes",
      "zh-TW": "11. 聰明吃鐵不踩雷",
      id: "11. Makan zat besi dengan pintar",
      ja: "11. 鉄分[てつぶん]をかしこく食[た]べるコツ",
      fr: "11. Bien manger du fer, sans les pièges courants",
    },
    x: {
      en: "The iron in red meat, clams, pork liver and duck blood is the easiest for your body to absorb. Pairing these foods with vitamin C from guava, kiwi or citrus fruit can greatly boost absorption. But keep *tea, coffee and high-calcium milk* away from iron-rich meals or iron pills, and leave a gap of *1–2 hours*.",
      "zh-TW": "紅肉、蛤蜊、豬肝、鴨血裡的鐵最好吸收。吃的時候搭配芭樂、奇異果、柑橘類這些富含*維生素 C* 的水果，能大幅提升鐵的吸收率。不過*茶、咖啡、高鈣牛奶*別跟補鐵的食物或鐵劑同時吃，最好*隔開 1–2 小時*。",
      id: "Zat besi dari daging merah, kerang, hati babi, dan darah bebek paling gampang diserap badan. Kalau dimakan bareng jambu, kiwi, atau jeruk yang banyak *vitamin C*, penyerapannya bisa naik banyak. Tapi *teh, kopi, dan susu tinggi kalsium* jangan diminum bareng makanan atau pil zat besi, lebih baik *kasih jeda 1–2 jam*.",
      ja: "赤[あか]い肉[にく]、あさり、豚[ぶた]レバー、アヒルの血[ち]に入[はい]っている鉄[てつ]は、体[からだ]に吸収[きゅうしゅう]されやすいです。グアバ、キウイ、みかんなど*ビタミンC*の多[おお]い果物[くだもの]といっしょに食[た]べると、吸収[きゅうしゅう]がぐんとよくなります。でも、*お茶[ちゃ]、コーヒー、カルシウムの多[おお]い牛乳[ぎゅうにゅう]*は、鉄分[てつぶん]の食事[しょくじ]や鉄[てつ]の薬[くすり]といっしょに取[と]らないで、*1〜2時間[じかん]あけましょう*。",
      fr: "Le fer de la viande rouge, des palourdes, du foie de porc et du sang de canard est le plus facile à absorber. L'associer à la vitamine C de la goyave, du kiwi ou des agrumes améliore nettement l'absorption. En revanche, évitez de prendre *thé, café ou lait riche en calcium* en même temps que les aliments ou les compléments riches en fer : laissez *1 à 2 heures* d'écart.",
    },
  },
  {
    ch: "care", art: "an_pills",
    t: {
      en: "12. Iron pills, follow-up and warning signs",
      "zh-TW": "12. 補鐵藥物、追蹤與警訊",
      id: "12. Pil zat besi, kontrol ulang, dan tanda bahaya",
      ja: "12. 鉄[てつ]の薬[くすり]、経過[けいか]チェック、注意[ちゅうい]サイン",
      fr: "12. Fer en comprimés, suivi et signes d'alerte",
    },
    x: {
      en: "Iron pills can sometimes turn stools *black* or cause mild constipation, which is usually nothing to panic about. Treatment often lasts several months to refill the iron warehouse, with a *CBC* and *ferritin* recheck after *1–3 months*. If you have chest pain, severe breathlessness, or black or bloody stools, see a doctor promptly.",
      "zh-TW": "口服鐵劑有時會讓大便*變黑*，或造成輕微便秘，通常不用慌張。補鐵一般要*連續補充幾個月*，才能把「鐵倉庫」補滿，並在 *1–3 個月*後複驗 *CBC* 與鐵蛋白。如果出現*胸痛、嚴重喘、解黑便或血便*，要儘快就醫。",
      id: "Pil zat besi kadang bikin tinja jadi *hitam* atau sembelit ringan, biasanya nggak perlu panik. Biasanya harus diminum *beberapa bulan* terus biar gudang zat besinya penuh lagi, lalu *CBC* dan feritin dicek ulang habis *1–3 bulan*. Kalau ada *nyeri dada, napas sesak berat, tinja hitam atau berdarah*, cepat periksa ke dokter.",
      ja: "鉄[てつ]の薬[くすり]を飲[の]むと、うんちが*黒[くろ]く*なったり、少[すこ]し便秘[べんぴ]になったりすることがありますが、ふつうは心配[しんぱい]いりません。鉄[てつ]の倉庫[そうこ]を満[み]たすには、*何[なん]か月[げつ]も続[つづ]けて*飲[の]むことが多[おお]く、*1〜3か月[げつ]*あとに *CBC* とフェリチンをもう一度[いちど]検査[けんさ]します。*胸[むね]の痛[いた]み、ひどい息切[いきぎ]れ、黒[くろ]いうんちや血[ち]の混[ま]じったうんち*があるときは、早[はや]めにお医者[いしゃ]さんに行[い]きましょう。",
      fr: "Le fer en comprimés peut parfois rendre les selles *noires* ou provoquer une légère constipation, ce qui n'est généralement pas inquiétant. Le traitement dure souvent *plusieurs mois* pour remplir l'entrepôt de fer, avec un contrôle de la *CBC* et de la ferritine après *1 à 3 mois*. En cas de *douleur thoracique, d'essoufflement important, de selles noires ou sanglantes*, consultez rapidement.",
    },
  },
];
