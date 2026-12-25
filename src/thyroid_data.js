// Thyroid Nodules & Hyper/Hypothyroidism (甲狀腺與結節): 4 chapters, 12 steps, 5 languages.
// zh-TW: warm, plain everyday Taiwanese Mandarin for a non-medical reader.
// en: B2-C1 practical idiomatic health English.
// id: natural everyday spoken Indonesian (nggak, habis, biar, banget; never Anda).
// ja: N5/N4 natural spoken Japanese with [ふりがな] furigana on kanji only.
// fr: natural, clear French.
// Grounded in ATA and Taiwan Endocrine Society guidance.

export const THYROID_UI = {
  open: {
    en: "Thyroid & Nodules",
    "zh-TW": "甲狀腺與結節",
    id: "Tiroid & Nodul",
    ja: "甲状腺[こうじょうせん]と結節[けっせつ]",
    fr: "Thyroïde & nodules",
  },
  title: {
    en: "Thyroid Nodules & Hyper/Hypothyroidism",
    "zh-TW": "甲狀腺與結節",
    id: "Tiroid & Nodul",
    ja: "甲状腺[こうじょうせん]と結節[けっせつ]",
    fr: "Nodules thyroïdiens et hyper/hypothyroïdie",
  },
  chapters: {
    butterfly: { en: "1. Thyroid & TSH", "zh-TW": "1. 蝴蝶油門與 TSH", id: "1. Tiroid & TSH", ja: "1. 甲状腺[こうじょうせん]と TSH", fr: "1. Thyroïde & TSH" },
    hyper: { en: "2. Hyper vs Hypo", "zh-TW": "2. 甲亢與甲減", id: "2. Hipertiroid vs Hipotiroid", ja: "2. 甲状腺[こうじょうせん]の働[はたら]きすぎと不足[ふそく]", fr: "2. Hyper vs hypo" },
    nodule: { en: "3. Thyroid Nodules", "zh-TW": "3. 甲狀腺結節", id: "3. Nodul Tiroid", ja: "3. 甲状腺[こうじょうせん]の結節[けっせつ]", fr: "3. Nodules thyroïdiens" },
    care: { en: "4. Treatment & Follow-up", "zh-TW": "4. 治療與追蹤", id: "4. Pengobatan & Kontrol", ja: "4. 治療[ちりょう]と経過[けいか]を見[み]ること", fr: "4. Traitement & suivi" },
  },
  play: { en: "Play narration", "zh-TW": "播放語音解說", id: "Putar narasi", ja: "音声[おんせい]を再生[さいせい]", fr: "Lire la narration" },
  pause: { en: "Pause", "zh-TW": "暫停", id: "Jeda", ja: "一時停止[いちじていし]", fr: "Pause" },
  prev: { en: "Previous", "zh-TW": "上一步", id: "Sebelumnya", ja: "前[まえ]へ", fr: "Précédent" },
  next: { en: "Next", "zh-TW": "下一步", id: "Berikutnya", ja: "次[つぎ]へ", fr: "Suivant" },
  close: { en: "Close", "zh-TW": "關閉", id: "Tutup", ja: "閉[と]じる", fr: "Fermer" },
  show3d: { en: "Focus 3D view", "zh-TW": "展開 3D 視角", id: "Lihat 3D", ja: "3Dを見[み]る", fr: "Voir la 3D" },
  hide3d: { en: "Show diagram", "zh-TW": "顯示動畫圖解", id: "Tampilkan gambar", ja: "図解[ずかい]を表示[ひょうじ]", fr: "Afficher le schéma" },
};

export const THYROID_STEPS = [
  {
    ch: "butterfly", art: "th_butterfly",
    t: {
      en: "1. The butterfly gas pedal in the front of the neck: where the thyroid is and what it does",
      "zh-TW": "1. 脖子前方的蝴蝶油門：甲狀腺在哪裡、做什麼",
      id: "1. Pedal gas berbentuk kupu-kupu di depan leher: di mana tiroid dan apa kerjanya",
      ja: "1. 首[くび]の前[まえ]の蝶[ちょう]のアクセル：甲状腺[こうじょうせん]はどこにあり、何[なに]をするか",
      fr: "1. La pédale d'accélérateur en forme de papillon à l'avant du cou : où se trouve la thyroïde et ce qu'elle fait",
    },
    x: {
      en: "The *thyroid* sits below the Adam's apple, on both sides of the windpipe, and looks like a small butterfly. It makes thyroid *hormone*, which sets how fast the body uses energy. It works like the body's gas pedal and thermostat, helping control metabolism, heartbeat, body temperature and energy.",
      "zh-TW": "*甲狀腺*位在喉結下方、氣管兩側，形狀像一隻小蝴蝶。它分泌甲狀腺素，決定全身使用能量的快慢，就像身體的「油門與恆溫器」，幫忙控制新陳代謝、心跳、體溫和精神。",
      id: "*Tiroid* ada di bawah jakun, di dua sisi batang tenggorokan, dan bentuknya kayak kupu-kupu kecil. Tiroid bikin *hormon* tiroid yang ngatur seberapa cepat badan pakai energi. Tiroid itu kayak pedal gas dan pengatur suhu badan, bantu atur metabolisme, detak jantung, suhu badan, dan semangat.",
      ja: "*甲状腺[こうじょうせん]*は、のどぼとけの下[した]、気管[きかん]の両側[りょうがわ]にあり、小[ちい]さな蝶[ちょう]のような形[かたち]です。甲状腺[こうじょうせん]は*ホルモン*を出[だ]し、体[からだ]がエネルギーを使[つか]う速[はや]さを決[き]めます。体[からだ]のアクセルと温度[おんど]の調整役[ちょうせいやく]のように、代謝[たいしゃ]、心臓[しんぞう]の動[うご]き、体温[たいおん]、元気[げんき]を整[ととの]えます。",
      fr: "La *thyroïde* se trouve sous la pomme d'Adam, de chaque côté de la trachée, et ressemble à un petit papillon. Elle fabrique l'*hormone* thyroïdienne, qui règle la vitesse à laquelle le corps utilise l'énergie. Elle agit comme la pédale d'accélérateur et le thermostat du corps, et aide à régler le métabolisme, le rythme du cœur, la température et l'énergie.",
    },
  },
  {
    ch: "butterfly", art: "th_seesaw",
    t: {
      en: "2. Reading the red numbers: the TSH and Free T4 seesaw",
      "zh-TW": "2. 健檢紅字怎麼看：TSH 與 Free T4 的「蹺蹺板原理」",
      id: "2. Cara baca angka merah: jungkat-jungkit TSH dan Free T4",
      ja: "2. 健診[けんしん]の赤[あか]い数字[すうじ]：TSH と Free T4 のシーソー",
      fr: "2. Lire les chiffres en rouge : la balançoire entre TSH et T4 libre",
    },
    x: {
      en: "*Free T4* is the hormone the thyroid releases. *TSH* is the instruction from the pituitary gland in the brain, like a manager telling the thyroid to press the gas pedal. The two move like a seesaw, in opposite directions. When thyroid hormone is too high, TSH drops low. When thyroid hormone is too low, TSH shoots up. A usual TSH range is about 0.4 to 4.0 mIU/L, and Free T4 about 0.8 to 1.8 ng/dL, though labs can differ a little.",
      "zh-TW": "*Free T4* 是甲狀腺分泌的荷爾蒙。*TSH* 是大腦裡腦下垂體下達的指令，就像主管對甲狀腺喊「催油門」。兩者像蹺蹺板，會反向移動：荷爾蒙太多時，TSH 會降得很低；荷爾蒙太少時，TSH 會飆得很高。TSH 正常大約 0.4 到 4.0 mIU/L，Free T4 大約 0.8 到 1.8 ng/dL，各檢驗單位可能稍有不同。",
      id: "*Free T4* itu hormon yang dikeluarin tiroid. *TSH* itu perintah dari kelenjar pituitari di otak, kayak manajer yang nyuruh tiroid injak pedal gas. Dua angka ini kayak jungkat-jungkit, geraknya kebalikan. Kalau hormon tiroid kebanyakan, TSH turun rendah. Kalau hormon tiroid kurang, TSH naik tinggi. TSH normal kira-kira 0,4 sampai 4,0 mIU/L, dan Free T4 kira-kira 0,8 sampai 1,8 ng/dL, tapi tiap lab bisa sedikit beda.",
      ja: "*Free T4* は、甲状腺[こうじょうせん]が出[だ]すホルモンです。*TSH* は、脳[のう]の下垂体[かすいたい]からの指示[しじ]で、上司[じょうし]が甲状腺[こうじょうせん]にアクセルを踏[ふ]むよう言[い]うようなものです。二[ふた]つはシーソーのように、反対[はんたい]の向[む]きに動[うご]きます。ホルモンが多[おお]すぎると TSH は低[ひく]くなり、ホルモンが足[た]りないと TSH は高[たか]くなります。TSH の普通[ふつう]の範囲[はんい]はだいたい 0.4 から 4.0 mIU/L、Free T4 はだいたい 0.8 から 1.8 ng/dL ですが、検査[けんさ]の施設[しせつ]で少[すこ]し違[ちが]います。",
      fr: "La *T4 libre* est l'hormone libérée par la thyroïde. La *TSH* est l'ordre envoyé par l'hypophyse, dans le cerveau, comme un responsable qui dit à la thyroïde d'appuyer sur l'accélérateur. Les deux bougent comme une balançoire, en sens inverse. Quand l'hormone thyroïdienne est trop haute, la TSH baisse. Quand elle est trop basse, la TSH monte. La TSH habituelle est d'environ 0,4 à 4,0 mUI/L, et la T4 libre d'environ 0,8 à 1,8 ng/dL, avec de petites différences selon le laboratoire.",
    },
  },
  {
    ch: "butterfly", art: "th_subclinical",
    t: {
      en: "3. Early changes, and why a normal blood test does not replace an ultrasound",
      "zh-TW": "3. 亞臨床異常與抽血正常也別忘記照超音波",
      id: "3. Perubahan awal, dan kenapa tes darah normal belum ganti USG",
      ja: "3. 早[はや]い変化[へんか]と、血液[けつえき]が正常[せいじょう]でも超音波[ちょうおんぱ]を忘[わす]れないこと",
      fr: "3. Les changements précoces, et pourquoi une prise de sang normale ne remplace pas l'échographie",
    },
    x: {
      en: "Sometimes TSH is already high or low while Free T4 is still normal. This early change is called subclinical. Also, normal thyroid function and a thyroid nodule are two different things. The blood test looks at function, and the ultrasound looks at the shape.",
      "zh-TW": "有時候 TSH 已經偏高或偏低，Free T4 卻還正常，這叫做早期的「亞臨床」變化。另外，甲狀腺「功能正常」和有沒有「結節」是兩回事。抽血看的是功能，超音波看的是長相。",
      id: "Kadang TSH sudah tinggi atau rendah, tapi Free T4 masih normal. Perubahan awal ini disebut subklinis. Selain itu, fungsi tiroid yang normal dan ada nggaknya nodul itu dua hal beda. Tes darah lihat fungsinya, USG lihat bentuknya.",
      ja: "TSH はもう高[たか]い、または低[ひく]いのに、Free T4 はまだ正常[せいじょう]なことがあります。この早[はや]い変化[へんか]を「潜在性[せんざいせい]」といいます。また、甲状腺[こうじょうせん]の働[はたら]きが正常[せいじょう]なことと、結節[けっせつ]があるかどうかは別[べつ]の話[はなし]です。血液検査[けつえきけんさ]は働[はたら]きを見[み]て、超音波[ちょうおんぱ]は形[かたち]を見[み]ます。",
      fr: "Parfois, la TSH est déjà haute ou basse alors que la T4 libre est encore normale. Ce changement précoce s'appelle une forme infraclinique. De plus, une thyroïde qui fonctionne normalement et la présence d'un nodule sont deux choses différentes. La prise de sang regarde le fonctionnement, et l'échographie regarde la forme.",
    },
  },
  {
    ch: "hyper", art: "th_hyper",
    t: {
      en: "4. Hyperthyroidism: the gas pedal pressed too hard",
      "zh-TW": "4. 甲狀腺亢進（甲亢）：油門踩太重",
      id: "4. Hipertiroid: pedal gas diinjak terlalu dalam",
      ja: "4. 甲状腺[こうじょうせん]の働[はたら]きすぎ：アクセルを踏[ふ]みすぎ",
      fr: "4. Hyperthyroïdie : la pédale d'accélérateur trop enfoncée",
    },
    x: {
      en: "In *hyperthyroidism*, the thyroid makes too much hormone, so the body runs too fast. The most common cause is Graves' disease. People may notice a fast heartbeat or *palpitations*, shaky hands, feeling hot and sweating, losing weight even while eating more, anxiety or poor sleep, and sometimes bulging eyes. On the seesaw, TSH is low and Free T4 is high.",
      "zh-TW": "*甲狀腺亢進*是甲狀腺分泌太多荷爾蒙，身體像油門踩太重，跑得太快。最常見的原因是葛瑞夫茲氏病。可能出現心跳快、*心悸*、手抖、怕熱愛流汗、吃很多卻變瘦、容易焦慮或失眠，有些人眼睛會微凸。在蹺蹺板上，TSH 偏低，Free T4 偏高。",
      id: "*Hipertiroid* artinya tiroid bikin hormon kebanyakan, jadi badan jalan terlalu cepat, kayak pedal gas diinjak terlalu dalam. Penyebab paling sering adalah penyakit Graves. Bisa muncul detak jantung cepat atau *berdebar*, tangan gemetar, gampang panas dan keringetan, makan banyak tapi berat badan turun, gampang cemas atau susah tidur, dan sebagian orang matanya agak menonjol. Di jungkat-jungkit, TSH rendah dan Free T4 tinggi.",
      ja: "*甲状腺機能亢進[こうじょうせんきのうこうしん]*は、甲状腺[こうじょうせん]がホルモンを出[だ]しすぎて、体[からだ]が速[はや]く動[うご]きすぎる状態[じょうたい]です。アクセルを踏[ふ]みすぎたようなものです。いちばん多[おお]い原因[げんいん]はバセドウ病[びょう]です。心臓[しんぞう]が速[はや]く打[う]つ、*動悸[どうき]*、手[て]のふるえ、暑[あつ]がりや汗[あせ]、よく食[た]べるのにやせる、不安[ふあん]や眠[ねむ]れないこと、目[め]が少[すこ]し出[で]ることがあります。シーソーでは、TSH が低[ひく]く、Free T4 が高[たか]いです。",
      fr: "Dans l'*hyperthyroïdie*, la thyroïde fabrique trop d'hormone, donc le corps tourne trop vite, comme si l'on appuyait trop sur l'accélérateur. La cause la plus fréquente est la maladie de Basedow. On peut remarquer un cœur rapide ou des *palpitations*, des mains qui tremblent, une sensation de chaleur et de la transpiration, une perte de poids même en mangeant plus, de l'anxiété ou un mauvais sommeil, et parfois des yeux un peu saillants. Sur la balançoire, la TSH est basse et la T4 libre est haute.",
    },
  },
  {
    ch: "hyper", art: "th_hypo",
    t: {
      en: "5. Hypothyroidism: the gas pedal not pressed enough",
      "zh-TW": "5. 甲狀腺低下（甲減）：油門踩不夠",
      id: "5. Hipotiroid: pedal gas kurang diinjak",
      ja: "5. 甲状腺[こうじょうせん]の働[はたら]き不足[ふそく]：アクセルが足[た]りない",
      fr: "5. Hypothyroïdie : la pédale d'accélérateur pas assez enfoncée",
    },
    x: {
      en: "In *hypothyroidism*, the thyroid makes too little hormone, so the body slows down. The most common cause is Hashimoto's thyroiditis. People may feel tired and sleepy even after enough sleep, feel cold easily, gain weight or look puffy without eating more, have dry skin or hair loss, constipation, and a slow pulse. On the seesaw, TSH is high and Free T4 is low.",
      "zh-TW": "*甲狀腺低下*是甲狀腺分泌的荷爾蒙不夠，身體像油門踩不夠，整個慢下來。最常見的原因是橋本氏甲狀腺炎。可能明明睡飽還是很累、特別怕冷、沒吃多卻變胖或水腫、皮膚乾燥或掉髮、便祕，心跳也變慢。在蹺蹺板上，TSH 偏高，Free T4 偏低。",
      id: "*Hipotiroid* artinya tiroid bikin hormon kurang, jadi badan melambat, kayak pedal gas kurang diinjak. Penyebab paling sering adalah tiroiditis Hashimoto. Bisa terasa capek dan ngantuk walaupun sudah tidur cukup, gampang kedinginan, berat badan naik atau badan bengkak padahal nggak makan lebih banyak, kulit kering atau rambut rontok, sembelit, dan denyut jadi lambat. Di jungkat-jungkit, TSH tinggi dan Free T4 rendah.",
      ja: "*甲状腺機能低下[こうじょうせんきのうていか]*は、甲状腺[こうじょうせん]のホルモンが足[た]りず、体[からだ]の動[うご]きがゆっくりになる状態[じょうたい]です。アクセルが足[た]りないようなものです。いちばん多[おお]い原因[げんいん]は橋本病[はしもとびょう]です。よく寝[ね]ても疲[つか]れる、寒[さむ]がり、食[た]べすぎていないのに太[ふと]る、またはむくむ、皮膚[ひふ]が乾[かわ]く、髪[かみ]が抜[ぬ]ける、便秘[べんぴ]、脈[みゃく]が遅[おそ]くなることがあります。シーソーでは、TSH が高[たか]く、Free T4 が低[ひく]いです。",
      fr: "Dans l'*hypothyroïdie*, la thyroïde fabrique trop peu d'hormone, donc le corps ralentit, comme si l'on n'appuyait pas assez sur l'accélérateur. La cause la plus fréquente est la thyroïdite de Hashimoto. On peut se sentir fatigué et somnolent même après assez de sommeil, avoir facilement froid, prendre du poids ou gonfler sans manger plus, avoir la peau sèche ou perdre des cheveux, être constipé, et avoir un pouls lent. Sur la balançoire, la TSH est haute et la T4 libre est basse.",
    },
  },
  {
    ch: "hyper", art: "th_compare",
    t: {
      en: "6. Hyperthyroidism and hypothyroidism side by side, plus everyday food notes",
      "zh-TW": "6. 一張圖對照甲亢與甲減，以及日常飲食重點",
      id: "6. Hipertiroid dan hipotiroid berdampingan, plus catatan makan sehari-hari",
      ja: "6. 働[はたら]きすぎと不足[ふそく]を並[なら]べて見[み]る、毎日[まいにち]の食[た]べ方[かた]",
      fr: "6. Hyperthyroïdie et hypothyroïdie côte à côte, et quelques repères alimentaires",
    },
    x: {
      en: "Side by side, hyperthyroidism means low TSH and high Free T4, with a fast, hot, restless body. Hypothyroidism means high TSH and low Free T4, with a slow, cold, tired body. During an active hyperthyroid flare, it helps to limit high-iodine foods such as kelp, seaweed and kombu, and to cut back on strong tea and coffee. For hypothyroidism, the daily pill is taken on an empty stomach with plain water, and kept apart from coffee, calcium or iron.",
      "zh-TW": "把兩邊放在一起看：甲亢是 TSH 偏低、Free T4 偏高，身體偏快、怕熱、坐不住。甲減是 TSH 偏高、Free T4 偏低，身體偏慢、怕冷、容易累。甲亢發作期間，海帶、紫菜、昆布這類高碘食物要少吃，濃茶和咖啡也要減少。甲減的藥則要空腹配白開水吃，並和咖啡、鈣片或鐵劑錯開。",
      id: "Kalau dilihat berdampingan, hipertiroid artinya TSH rendah dan Free T4 tinggi, badan cepat, panas, dan gelisah. Hipotiroid artinya TSH tinggi dan Free T4 rendah, badan lambat, dingin, dan gampang capek. Waktu hipertiroid lagi kambuh, kurangi makanan tinggi yodium seperti rumput laut, nori, dan kombu, dan kurangi teh kental serta kopi. Obat hipotiroid diminum saat perut kosong dengan air putih, dan dijauhkan dari kopi, kalsium, atau zat besi.",
      ja: "並[なら]べて見[み]ると、働[はたら]きすぎは TSH が低[ひく]く Free T4 が高[たか]く、体[からだ]が速[はや]く、暑[あつ]く、落[お]ち着[つ]きません。不足[ふそく]は TSH が高[たか]く Free T4 が低[ひく]く、体[からだ]がゆっくりで、寒[さむ]く、疲[つか]れやすいです。働[はたら]きすぎが強[つよ]いときは、昆布[こんぶ]や海苔[のり]などヨウ素[そ]の多[おお]い食[た]べ物[もの]を控[ひか]え、濃[こ]いお茶[ちゃ]やコーヒーも減[へ]らします。不足[ふそく]の薬[くすり]は、空腹[くうふく]のときに水[みず]で飲[の]み、コーヒー、カルシウム、鉄[てつ]とは時間[じかん]をあけます。",
      fr: "Côte à côte, l'hyperthyroïdie veut dire TSH basse et T4 libre haute, avec un corps rapide, chaud et agité. L'hypothyroïdie veut dire TSH haute et T4 libre basse, avec un corps lent, frileux et fatigué. Pendant une poussée d'hyperthyroïdie, il vaut mieux limiter les aliments riches en iode comme le varech, les algues et le kombu, et réduire le thé fort et le café. Pour l'hypothyroïdie, le comprimé se prend à jeun avec de l'eau, à distance du café, du calcium ou du fer.",
    },
  },
  {
    ch: "nodule", art: "th_common",
    t: {
      en: "7. Why do so many people have thyroid nodules? More than nine in ten are benign",
      "zh-TW": "7. 為什麼這麼多人有甲狀腺結節？九成以上是良性",
      id: "7. Kenapa banyak orang punya nodul tiroid? Lebih dari sembilan dari sepuluh jinak",
      ja: "7. なぜ多[おお]くの人[ひと]に甲状腺[こうじょうせん]の結節[けっせつ]がある？10 のうち 9 以上[いじょう]は良性[りょうせい]",
      fr: "7. Pourquoi tant de personnes ont des nodules thyroïdiens ? Plus de neuf sur dix sont bénins",
    },
    x: {
      en: "Modern high-resolution neck ultrasound is very sensitive. About 30 to 50 percent of adults, and sometimes more, have a small *nodule* or cyst found this way. Yet 90 to 95 percent are completely *benign*. Most cause no pain and do not affect daily health.",
      "zh-TW": "現代高解析度的頸部超音波很靈敏，成年人裡大約有三到五成，甚至更多，會掃到小小的*結節*或水泡。不過其中 90% 到 95% 都是完全*良性*的，多半不痛不癢，也不影響健康。",
      id: "USG leher resolusi tinggi sekarang sangat peka. Sekitar 30 sampai 50 persen orang dewasa, kadang lebih, ketemu *nodul* kecil atau kista. Tapi 90 sampai 95 persen benar-benar *jinak*. Kebanyakan nggak sakit dan nggak ganggu kesehatan sehari-hari.",
      ja: "今[いま]の細[こま]かい首[くび]の超音波[ちょうおんぱ]は、とてもよく見[み]えます。大人[おとな]の約[やく] 30 から 50 パーセント、ときにはそれ以上[いじょう]で、小[ちい]さな*結節[けっせつ]*や水[みず]の袋[ふくろ]が見[み]つかります。でも、90 から 95 パーセントは完全[かんぜん]に*良性[りょうせい]*です。たいてい痛[いた]くなく、毎日[まいにち]の健康[けんこう]にも影響[えいきょう]しません。",
      fr: "L'échographie du cou à haute résolution est très sensible. Environ 30 à 50 pour cent des adultes, parfois plus, ont un petit *nodule* ou un kyste découvert ainsi. Pourtant, 90 à 95 pour cent sont tout à fait *bénins*. La plupart ne font pas mal et ne gênent pas la santé au quotidien.",
    },
  },
  {
    ch: "nodule", art: "th_tirads",
    t: {
      en: "8. How ultrasound tells a quiet nodule from one that needs a closer look",
      "zh-TW": "8. 超音波怎麼分「乖結節」與「要小心的結節」",
      id: "8. Cara USG bedain nodul yang tenang dan nodul yang perlu dicek lebih jauh",
      ja: "8. 超音波[ちょうおんぱ]で、おとなしい結節[けっせつ]と注意[ちゅうい]が必要[ひつよう]な結節[けっせつ]を見分[みわ]ける",
      fr: "8. Comment l'échographie distingue un nodule tranquille d'un nodule à surveiller de près",
    },
    x: {
      en: "The doctor looks at the shape, the edges, whether the inside is fluid or solid, and whether there are tiny bright calcium spots. A scoring system called TI-RADS helps decide whether the nodule only needs follow-up, or whether a further check is useful.",
      "zh-TW": "醫師會看結節的形狀、邊界、裡面是水泡還是實心，以及有沒有小小的亮亮鈣化點。再用 TI-RADS 分級，決定只要追蹤，還是需要進一步檢查。",
      id: "Dokter lihat bentuk, tepi, apakah dalamnya cairan atau padat, dan ada titik kapur kecil yang terang atau nggak. Sistem nilai yang namanya TI-RADS bantu putuskan cukup kontrol, atau perlu pemeriksaan lanjutan.",
      ja: "お医者[いしゃ]さんは、形[かたち]、ふち、中[なか]が水[みず]か固[かた]いか、小[ちい]さな白[しろ]いカルシウムの点[てん]があるかを見[み]ます。TI-RADS という点数[てんすう]で、経過[けいか]を見[み]るだけでよいか、もう少[すこ]し調[しら]べるか決[き]めます。",
      fr: "Le médecin regarde la forme, les bords, si l'intérieur est liquide ou solide, et s'il y a de petits points de calcium brillants. Un score appelé TI-RADS aide à décider s'il suffit de surveiller, ou si un examen de plus est utile.",
    },
  },
  {
    ch: "nodule", art: "th_fna",
    t: {
      en: "9. Ultrasound-guided fine-needle aspiration is not something to fear",
      "zh-TW": "9. 超音波導引細針穿刺（FNA）一點都不可怕",
      id: "9. Biopsi jarum halus dengan panduan USG nggak perlu ditakuti",
      ja: "9. 超音波[ちょうおんぱ]を見[み]ながらの細[ほそ]い針[はり]の検査[けんさ]は、こわがらなくて大丈夫[だいじょうぶ]",
      fr: "9. La ponction à l'aiguille fine guidée par échographie n'a rien d'effrayant",
    },
    x: {
      en: "If a nodule is larger than about 1 cm, or looks more suspicious, the doctor may do a fine-needle aspiration, called FNA. The needle is thinner than the one used for a blood draw. Under the ultrasound picture, a tiny sample of cells is taken for testing. It takes a few minutes, is close to painless, and almost never needs a hospital stay.",
      "zh-TW": "如果結節大於約 1 公分，或長相比較可疑，醫師可能安排細針穿刺，也就是 FNA。針比抽血用的針還細，在超音波畫面下取一點點細胞化驗。整個過程幾分鐘就完成，幾乎不太痛，也幾乎不需要住院。",
      id: "Kalau nodul lebih besar dari sekitar 1 cm, atau kelihatan lebih mencurigakan, dokter bisa lakukan biopsi jarum halus, namanya FNA. Jarumnya lebih tipis daripada jarum ambil darah. Di bawah gambar USG, sedikit sel diambil buat diperiksa. Prosesnya beberapa menit, hampir nggak sakit, dan hampir nggak perlu rawat inap.",
      ja: "結節[けっせつ]が約[やく] 1 センチより大[おお]きい、または少[すこ]し気[き]になる形[かたち]のときは、細[ほそ]い針[はり]で細胞[さいぼう]をとる検査[けんさ]、FNA をすることがあります。針[はり]は採血[さいけつ]の針[はり]より細[ほそ]いです。超音波[ちょうおんぱ]の画面[がめん]を見[み]ながら、少[すこ]しだけ細胞[さいぼう]をとります。数分[すうふん]で終[お]わり、ほとんど痛[いた]くなく、入院[にゅういん]もほとんどいりません。",
      fr: "Si un nodule mesure plus d'environ 1 cm, ou paraît plus suspect, le médecin peut proposer une ponction à l'aiguille fine, appelée FNA. L'aiguille est plus fine que celle d'une prise de sang. Sous l'image de l'échographie, un tout petit échantillon de cellules est prélevé. Cela prend quelques minutes, fait presque pas mal, et ne demande presque jamais d'hospitalisation.",
    },
  },
  {
    ch: "care", art: "th_treat",
    t: {
      en: "10. How hyperthyroidism and hypothyroidism are treated",
      "zh-TW": "10. 甲亢與甲減怎麼治療",
      id: "10. Cara obati hipertiroid dan hipotiroid",
      ja: "10. 働[はたら]きすぎと不足[ふそく]の治療[ちりょう]",
      fr: "10. Comment traiter l'hyperthyroïdie et l'hypothyroïdie",
    },
    x: {
      en: "Hyperthyroidism is often controlled first with anti-thyroid tablets, usually taken steadily for 1 to 2 years. If needed, radioactive iodine or surgery can be options. Hypothyroidism is treated with one thyroid hormone pill each morning on an empty stomach, about 30 to 60 minutes before breakfast, coffee, calcium or iron. It is simple and usually easy to keep steady.",
      "zh-TW": "甲亢多半先用口服抗甲狀腺藥物控制，通常需要穩定服藥 1 到 2 年。必要時，也可以選擇放射碘或手術。甲減則是每天早上空腹補一顆甲狀腺素，大約在早餐、咖啡、鈣片或鐵劑之前 30 到 60 分鐘吃。做法單純，通常也容易穩住。",
      id: "Hipertiroid sering dikontrol dulu dengan obat anti tiroid, biasanya diminum teratur selama 1 sampai 2 tahun. Kalau perlu, yodium radioaktif atau operasi bisa jadi pilihan. Hipotiroid diobati dengan satu pil hormon tiroid tiap pagi saat perut kosong, sekitar 30 sampai 60 menit sebelum sarapan, kopi, kalsium, atau zat besi. Caranya sederhana dan biasanya gampang dijaga stabil.",
      ja: "働[はたら]きすぎは、まず飲[の]み薬[ぐすり]で落[お]ち着[つ]かせることが多[おお]く、たいてい 1 から 2 年[ねん]、決[き]めて飲[の]みます。必要[ひつよう]なら、放射性[ほうしゃせい]ヨウ素[そ]や手術[しゅじゅつ]も選[えら]べます。不足[ふそく]は、毎朝[まいあさ]空腹[くうふく]のときに甲状腺[こうじょうせん]のホルモンの薬[くすり]を一[ひと]つ飲[の]みます。朝[あさ]ごはん、コーヒー、カルシウム、鉄[てつ]の 30 から 60 分[ぷん]前[まえ]です。簡単[かんたん]で、安定[あんてい]させやすいです。",
      fr: "L'hyperthyroïdie est souvent contrôlée d'abord par des comprimés antithyroïdiens, en général pris régulièrement pendant 1 à 2 ans. Si besoin, l'iode radioactif ou la chirurgie peuvent être proposés. L'hypothyroïdie se traite avec un comprimé d'hormone thyroïdienne chaque matin à jeun, environ 30 à 60 minutes avant le petit-déjeuner, le café, le calcium ou le fer. C'est simple et en général facile à stabiliser.",
    },
  },
  {
    ch: "care", art: "th_follow",
    t: {
      en: "11. How benign nodules are followed, and when to see a doctor sooner",
      "zh-TW": "11. 良性結節怎麼追蹤？何時要看醫師",
      id: "11. Cara pantau nodul jinak, dan kapan harus lebih cepat ke dokter",
      ja: "11. 良性[りょうせい]の結節[けっせつ]はどう見[み]るか、いつ早[はや]めにお医者[いしゃ]さんへ行[い]くか",
      fr: "11. Comment suivre un nodule bénin, et quand consulter plus tôt",
    },
    x: {
      en: "A small benign nodule is usually checked with an ultrasound every 6 to 12 months, to see whether its size changes. See a doctor sooner if you feel a neck lump that grows quickly and feels hard, if hoarseness lasts more than two weeks, or if swallowing or breathing feels pressed.",
      "zh-TW": "良性的小結節，通常每 6 到 12 個月照一次超音波，看看大小有沒有變化。如果脖子摸到快速變大的硬塊、聲音沙啞持續兩週以上，或吞嚥、呼吸有壓迫感，就要提早回診新陳代謝科或內分泌科。",
      id: "Nodul kecil yang jinak biasanya dicek dengan USG tiap 6 sampai 12 bulan, buat lihat ukurannya berubah atau nggak. Lebih cepat ke dokter kalau leher teraba benjolan keras yang cepat membesar, suara serak lebih dari dua minggu, atau menelan maupun bernapas terasa tertekan.",
      ja: "良性[りょうせい]の小[ちい]さな結節[けっせつ]は、たいてい 6 から 12 か月[かげつ]ごとに超音波[ちょうおんぱ]で、大[おお]きさが変[か]わるか見[み]ます。首[くび]に急[きゅう]に大[おお]きくなる硬[かた]いしこりを触[さわ]る、声[こえ]のかすれが 2 週間[しゅうかん]より長[なが]く続[つづ]く、飲[の]み込[こ]みや息[いき]が押[お]される感[かん]じがするときは、早[はや]めにお医者[いしゃ]さんへ行[い]ってください。",
      fr: "Un petit nodule bénin est en général contrôlé par échographie tous les 6 à 12 mois, pour voir si sa taille change. Consultez plus tôt si vous sentez dans le cou une masse dure qui grossit vite, si une voix rauque dure plus de deux semaines, ou si avaler ou respirer donne une sensation de pression.",
    },
  },
  {
    ch: "care", art: "th_outlook",
    t: {
      en: "12. Even thyroid cancer usually has a very hopeful outlook",
      "zh-TW": "12. 就算真的遇到甲狀腺癌，預後也非常樂觀",
      id: "12. Bahkan kanker tiroid biasanya punya harapan yang sangat baik",
      ja: "12. 甲状腺[こうじょうせん]のがんでも、見通[みとお]しはとてもよいことが多[おお]い",
      fr: "12. Même un cancer de la thyroïde a en général un pronostic très favorable",
    },
    x: {
      en: "The most common thyroid cancer is papillary cancer, about 80 to 85 percent of cases. It usually grows slowly, and treatment is well established. The 10-year survival rate is above 95 percent, often quoted as 95 to 98 percent. With regular follow-up, steady medicine and a stable routine, most people go on to live a completely normal life.",
      "zh-TW": "最常見的甲狀腺癌是乳突癌，大約占八成到八成五。它通常進展緩慢，治療也很成熟，十年存活率高達 95% 以上，常被提到約 95% 到 98%。只要定期追蹤、規律服藥、保持作息穩定，絕大多數人都能過完全正常的生活。",
      id: "Kanker tiroid yang paling sering adalah kanker papiler, sekitar 80 sampai 85 persen. Biasanya tumbuh pelan, dan pengobatannya sudah mapan. Angka bertahan hidup 10 tahun di atas 95 persen, sering disebut sekitar 95 sampai 98 persen. Dengan kontrol rutin, obat yang teratur, dan pola hidup yang stabil, kebanyakan orang bisa jalani hidup yang sepenuhnya normal.",
      ja: "いちばん多[おお]い甲状腺[こうじょうせん]のがんは乳頭[にゅうとう]がんで、約[やく] 80 から 85 パーセントです。たいていゆっくり進[すす]み、治療[ちりょう]もよく整[ととの]っています。10 年[ねん]の生存率[せいぞんりつ]は 95 パーセント以上[いじょう]で、95 から 98 パーセントと言[い]われることも多[おお]いです。定期的[ていきてき]に調[しら]べ、薬[くすり]をきちんと飲[の]み、生活[せいかつ]を安定[あんてい]させれば、ほとんどの人[ひと]がまったく普通[ふつう]の生活[せいかつ]を送[おく]れます。",
      fr: "Le cancer de la thyroïde le plus fréquent est le cancer papillaire, environ 80 à 85 pour cent des cas. Il évolue en général lentement, et le traitement est bien établi. La survie à 10 ans dépasse 95 pour cent, souvent citée autour de 95 à 98 pour cent. Avec un suivi régulier, un traitement pris régulièrement et un rythme de vie stable, la plupart des personnes mènent une vie tout à fait normale.",
    },
  },
];
