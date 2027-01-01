// Natural Birth vs C-section (自然產與剖腹產) — 4 chapters, 12 steps, 5 languages.
// Medical basis: ACOG, NHS, Taiwan Ministry of Health & Welfare / NHI typical stays.

export const BIRTH_UI = {
  open: {
    en: "Natural Birth vs C-section",
    "zh-TW": "自然產與剖腹產",
    id: "Lahir Normal vs Caesar",
    ja: "自然分娩[しぜんぶんべん]と帝王切開[ていおうせっかい]",
    fr: "Accouchement & Césarienne",
  },
  title: {
    en: "Natural Birth vs C-section",
    "zh-TW": "自然產與剖腹產",
    id: "Lahir Normal vs Caesar",
    ja: "自然分娩[しぜんぶんべん]と帝王切開[ていおうせっかい]",
    fr: "Accouchement naturel vs césarienne",
  },
  chapters: {
    1: { en: "1. Pregnancy Anatomy", "zh-TW": "1. 懷孕的身體與產道", id: "1. Tubuh Ibu Hamil", ja: "1. 妊娠[にんしん]のからだ", fr: "1. Anatomie" },
    2: { en: "2. Natural Birth", "zh-TW": "2. 自然產怎麼生", id: "2. Lahir Normal", ja: "2. 自然分娩[しぜんぶんべん]", fr: "2. Voie basse" },
    3: { en: "3. C-section", "zh-TW": "3. 剖腹產怎麼做", id: "3. Operasi Caesar", ja: "3. 帝王切開[ていおうせっかい]", fr: "3. Césarienne" },
    4: { en: "4. Compare & Recovery", "zh-TW": "4. 比較與產後恢復", id: "4. Banding & Pemulihan", ja: "4. 比較[ひかく]と回復[かいふく]", fr: "4. Comparaison" },
  },
  prev: { en: "Prev", "zh-TW": "上一步", id: "Mundur", ja: "前[まえ]へ", fr: "Préc." },
  next: { en: "Next", "zh-TW": "下一步", id: "Lanjut", ja: "次[つぎ]へ", fr: "Suiv." },
  play: { en: "Play audio guide", "zh-TW": "播放語音解說", id: "Putar panduan suara", ja: "音声[おんせい]ガイドを再生[さいせい]", fr: "Lire le guide audio" },
  pause: { en: "Pause", "zh-TW": "暫停", id: "Jeda", ja: "一時停止[いちじていし]", fr: "Pause" },
  close: { en: "Close", "zh-TW": "關閉", id: "Tutup", ja: "閉[と]じる", fr: "Fermer" },
  show3d: { en: "3D", "zh-TW": "3D", id: "3D", ja: "3D", fr: "3D" },
  hide3d: { en: "Full", "zh-TW": "展開", id: "Penuh", ja: "戻[もど]す", fr: "Plein" },
  vocab: { en: "Vocab", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Vocab." },
};

export const BIRTH_STEPS = [
  // ================= CHAPTER 1: PREGNANCY ANATOMY =================
  {
    ch: 1, key: "uterus",
    t: {
      "zh-TW": "1. 子宮：像氣球般展開的強力肌肉袋",
      en: "1. The Uterus: A Balloon-Like Muscle That Grows With Baby",
      id: "1. Rahim: Kantong Otot yang Bisa Melar Kayak Balon",
      ja: "1. 子宮[しきゅう]：風船[ふうせん]のように広[ひろ]がる筋肉[きんにく]の袋[ふくろ]",
      fr: "1. L'utérus : un muscle qui s'agrandit comme un ballon",
    },
    x: {
      "zh-TW": "平常*子宮*只有一顆小梨子那麼大，懷孕後會像彈性極佳的厚氣球一樣慢慢撐大，裝進足月的寶寶與溫熱的羊水。它不只是保護袋，更是一塊非常有力的肌肉，到了生產時會規律收縮，把寶寶一步步溫柔地往下推。",
      en: "Before pregnancy, the *uterus* is roughly the size of a small pear, yet over nine months it stretches like a thick, elastic balloon to hold a full-term baby and warm amniotic fluid. It is not just a protective sac—it is a remarkably strong muscle that contracts rhythmically during labor to guide the baby downward.",
      id: "Sebelum hamil, *rahim* cuma sebesar buah pir kecil, tapi pas hamil bisa melar banget kayak balon tebal biar muat bayi dan air ketuban. Rahim itu bukan cuma kantong pelindung, tapi otot yang kuat banget. Pas mau lahiran, otot ini bakal kontraksi teratur buat dorong bayi pelan-pelan ke bawah.",
      ja: "ふだんの*子宮[しきゅう]*は小[ちい]さな梨[なし]くらいですが、妊娠[にんしん]すると厚[あつ]い風船[ふうせん]のように大[おお]きく広[ひろ]がり、赤[あか]ちゃんと羊水[ようすい]を守[まも]ります。とても強[つよ]い筋肉[きんにく]なので、出産[しゅっさん]のときは規則的[きそくてき]に縮[ちぢ]んで赤[あか]ちゃんを少[すこ]しずつ下[した]へ押[お]します。",
      fr: "Avant la grossesse, l'*utérus* a la taille d'une petite poire, mais il s'étire comme un ballon souple et solide pour accueillir le bébé et le liquide amniotique. C'est aussi un muscle puissant qui se contracte régulièrement le jour J pour guider le bébé vers la sortie.",
    },
  },
  {
    ch: 1, key: "placenta",
    t: {
      "zh-TW": "2. 胎盤與臍帶：寶寶專屬的生命補給線",
      en: "2. The Placenta and Umbilical Cord: Baby's Lifeline",
      id: "2. Plasenta dan Tali Pusar: Jalur Makan buat Bayi",
      ja: "2. 胎盤[たいばん]とへその緒[お]：赤[あか]ちゃんの命[いのち]の補給線[ほきゅうせん]",
      fr: "2. Le placenta et le cordon : la ligne de vie du bébé",
    },
    x: {
      "zh-TW": "*胎盤*緊貼在子宮內壁上，就像一座專屬的中繼站，透過*臍帶*這條補給線，源源不絕把媽媽血液裡的氧氣和營養送給寶寶，同時帶走代謝廢物。寶寶出生後不久，胎盤也會功成身退，跟著排出體外。",
      en: "Attached to the inner wall of the uterus, the *placenta* works like a dedicated supply station. Through the *umbilical cord*—the baby's lifeline—it delivers oxygen and nutrients from the mother's bloodstream while carrying waste away. Shortly after the baby is born, the placenta finishes its job and is delivered as well.",
      id: "*Plasenta* nempel di dinding dalam rahim, kayak pos suplai khusus buat bayi. Lewat *tali pusar*, oksigen dan makanan dari ibu dikirim terus ke bayi, sekaligus buang sisa-sisa yang nggak dipakai. Habis bayi lahir, plasenta ini juga ikut keluar karena tugasnya sudah selesai.",
      ja: "*胎盤[たいばん]*は子宮[しきゅう]の壁[かべ]にぴったりついていて、*へその緒[お]*を通[とお]して母[はは]から赤[あか]ちゃんへ酸素[さんそ]と栄養[えいよう]を届[とど]けます。いらなくなったものも運[はこ]び出[だ]します。赤[あか]ちゃんが生[う]まれたあと、胎盤[たいばん]も役目[やくめ]を終[お]えて外[そと]へ出[で]ます。",
      fr: "Fixé à la paroi de l'utérus, le *placenta* agit comme une station de ravitaillement. Grâce au *cordon ombilical*, il apporte oxygène et nutriments au bébé et évacue ses déchets. Peu après la naissance, le placenta est expulsé à son tour.",
    },
  },
  {
    ch: 1, key: "cervix_pelvis",
    t: {
      "zh-TW": "3. 子宮頸與骨盆：打開 10 公分的門與隧道",
      en: "3. Cervix and Pelvis: A Door Opening to 10 cm and a Curved Tunnel",
      id: "3. Leher Rahim dan Panggul: Pintu 10 cm dan Terowongan Lahir",
      ja: "3. 子宮頸管[しきゅうけいかん]と骨盤[こつばん]：10センチ開[ひら]く扉[とびら]とトンネル",
      fr: "3. Le col et le bassin : une porte de 10 cm et un tunnel",
    },
    x: {
      "zh-TW": "*子宮頸*是子宮最下方的守門員，懷孕時緊緊閉合托住寶寶；臨產時會慢慢變軟、變薄，一路打開到約 *10 公分*寬（俗稱開五指）。門一開，頭朝下的寶寶就會順著*骨盆*圍出的彎曲產道隧道前進。",
      en: "The *cervix* sits at the base of the uterus like a firm gatekeeper that stays closed throughout pregnancy. When labor begins, it softens, thins, and gradually dilates to about *10 centimeters*. Once that doorway is fully open, a head-down baby moves through the curved tunnel formed by the *pelvis*.",
      id: "*Leher rahim* itu kayak pintu di bawah rahim yang nutup rapat selama hamil biar bayi aman. Pas mulai kontraksi, pintu ini pelan-pelan melunak, menipis, terus kebuka sampai sekitar *10 cm*. Habis pintunya kebuka penuh, bayi yang kepalanya di bawah bakal lewat terowongan *panggul*.",
      ja: "*子宮頸管[しきゅうけいかん]*は子宮[しきゅう]の出口[でぐち]の扉[とびら]で、妊娠中[にんしんちゅう]はしっかり閉[と]じています。出産[しゅっさん]が近[ちか]づくとやわらかく薄[うす]くなり、約[やく]*10センチ*まで開[ひら]きます。扉[とびら]が開[ひら]くと、頭[あたま]が下[した]の赤[あか]ちゃんは*骨盤[こつばん]*のトンネルを通[とお]ります。",
      fr: "Le *col de l'utérus* agit comme une porte fermée pendant toute la grossesse. Au début du travail, il s'assouplit, s'efface et se dilate progressivement jusqu'à environ *10 centimètres*. Le bébé, tête en bas, peut alors s'engager dans le tunnel courbé du *bassin*.",
    },
  },

  // ================= CHAPTER 2: NATURAL BIRTH =================
  {
    ch: 2, key: "labor_signs",
    t: {
      "zh-TW": "4. 產兆三訊號：見紅、破水、規律宮縮",
      en: "4. Three Signs of Labor: Show, Water Breaking, and Regular Contractions",
      id: "4. Tiga Tanda Mau Lahiran: Flek, Ketuban Pecah, dan Kontraksi Teratur",
      ja: "4. 出産[しゅっさん]のサイン：おしるし・破水[はすい]・規則的[きそくてき]な陣痛[じんつう]",
      fr: "4. Trois signes du travail : bouchon muqueux, eaux et contractions",
    },
    x: {
      "zh-TW": "快生時身體會給三個訊號：帶血絲黏液的*見紅*、溫熱液體流出的*破水*，以及越來越密、越來越強的*規律宮縮*。單純見紅通常可以先觀察；但只要*破水*、初產婦約每 5 分鐘宮縮一次（經產婦更早），或胎動明顯變少，就要立刻去醫院。",
      en: "Labor usually announces itself with three signs: a mucus-tinged *bloody show*, your *water breaking*, and *regular contractions* that grow closer and stronger. A light show alone can often be watched at home, but go to the hospital right away if your water breaks, contractions come regularly about every 5 minutes (earlier if you have given birth before), or fetal movement drops.",
      id: "Mau lahiran biasanya ada tiga tanda: keluar lendir bercampur darah (*flek*), *air ketuban pecah*, dan *kontraksi teratur* yang makin sering dan makin kencang. Kalau cuma flek sedikit biasanya masih bisa tunggu dulu. Tapi kalau air ketuban pecah, kontraksi teratur tiap sekitar 5 menit, atau gerakan bayi berkurang, langsung aja ke rumah sakit.",
      ja: "お産[さん]のサインは3つあります。血[ち]の混[ま]じったおりもの（*おしるし*）、温[あたた]かい水[みず]が出[で]る*破水[はすい]*、そして間隔[かんかく]が短[みじか]くなる*規則的[きそくてき]な陣痛[じんつう]*です。破水[はすい]したとき、陣痛[じんつう]が5分[ふん]おきくらいになったとき、胎動[たいどう]が減[へ]ったときはすぐ病院[びょういん]へ行[い]きましょう。",
      fr: "Le travail s'annonce par trois signes : le *bouchon muqueux* rosé, la *perte des eaux* et des *contractions régulières* de plus en plus rapprochées. Rendez-vous aussitôt à la maternité si la poche des eaux se rompt, si les contractions reviennent toutes les 5 minutes environ, ou si le bébé bouge moins.",
    },
  },
  {
    ch: 2, key: "stages_rotation",
    t: {
      "zh-TW": "5. 產程三階段：開指、轉身下降與娩出胎盤",
      en: "5. The Three Stages of Labor and Baby's Pelvic Rotation",
      id: "5. Tiga Tahap Lahir Normal dan Bayi Mutar di Panggul",
      ja: "5. お産[さん]の3つの段階[だんかい]と赤[あか]ちゃんの回転[かいてん]",
      fr: "5. Les trois phases du travail et la rotation du bébé",
    },
    x: {
      "zh-TW": "自然產分三階段：第一產程最花時間，子宮頸從 0 開到 *10 公分*；第二產程媽媽配合宮縮用力，寶寶像轉鑰匙一樣在骨盆裡微微*旋轉*，順著彎道滑出；第三產程則是幾分鐘到半小時內順利排出*胎盤*。",
      en: "Natural birth unfolds in three stages. First, the cervix gradually dilates to *10 cm*—usually the longest phase. Second, you push with each contraction while the baby *rotates* like a key turning through the curved pelvic canal until birth. Third, the *placenta* separates and is delivered within minutes to about half an hour.",
      id: "Lahir normal ada tiga tahap. Pertama, leher rahim pelan-pelan buka sampai *10 cm*—ini yang paling lama. Kedua, ibu mengejan pas kontraksi, dan bayi *mutar* pelan kayak kunci masuk lubang biar pas lewat panggul sampai lahir. Ketiga, habis bayi keluar, *plasenta* juga ikut keluar dalam beberapa menit sampai setengah jam.",
      ja: "自然分娩[しぜんぶんべん]は3段階[だんかい]です。第1期[だいいっき]は子宮口[しきゅうこう]が*10センチ*まで開[ひら]く一番[いちばん]長[なが]い時間[じかん]です。第2期[だいにき]は赤[あか]ちゃんが鍵[かぎ]のように少[すこ]し*回転[かいてん]*しながら骨盤[こつばん]を通[とお]って生[う]まれます。第3期[だいさんき]は最後[さいご]に*胎盤[たいばん]*が出[で]ます。",
      fr: "L'accouchement comporte trois phases : d'abord la dilatation du col jusqu'à *10 cm*, la plus longue ; ensuite la poussée, pendant laquelle le bébé *pivote* comme une clé dans le bassin jusqu'à la naissance ; enfin la délivrance du *placenta* quelques minutes plus tard.",
    },
  },
  {
    ch: 2, key: "epidural_pros",
    t: {
      "zh-TW": "6. 無痛分娩、會陰照護與自然產的好處",
      en: "6. Epidural Relief, Perineal Care, and Benefits of Vaginal Birth",
      id: "6. Bius Tanpa Sakit, Perawatan Jahitan, dan Kelebihan Lahir Normal",
      ja: "6. 無痛分娩[むつうぶんべん]・会陰[えいん]ケア・自然分娩[しぜんぶんべん]のメリット",
      fr: "6. Péridurale, périnée et bénéfices de la voie basse",
    },
    x: {
      "zh-TW": "怕痛可以選擇*無痛分娩*（減痛分娩），由麻醉醫師在背部放細管止痛，同時保持清醒配合用力。生產時可能出現會陰自然裂傷或視需要剪會陰，縫合後多能癒合。自然產的好處是*恢復快*，寶寶經過產道擠壓能幫肺部排液，並接觸媽媽的有益菌群。",
      en: "An *epidural* places a thin catheter in the lower back to ease labor pain while keeping you awake to push. Minor perineal tears—or an episiotomy when clinically needed—are stitched and usually heal well. Vaginal birth generally offers *faster recovery*, and passing through the birth canal helps squeeze fluid from the baby's lungs while introducing beneficial maternal microbes.",
      id: "Kalau takut sakit banget, bisa pilih *bius tanpa sakit* (epidural) di punggung biar nggak terlalu sakit tapi tetap sadar buat mengejan. Kadang jalan lahir robek sedikit atau perlu digunting lalu dijahit, tapi biasanya cepat sembuh. Enaknya lahir normal itu *pulihnya cepat*, paru-paru bayi ikut terperas bersih, dan bayi dapat bakteri baik dari ibu.",
      ja: "痛[いた]みが心配[しんぱい]なら、背中[せなか]から薬[くすり]を入[い]れる*無痛分娩[むつうぶんべん]*で意識[いしき]を保[たも]ったまま楽[らく]にできます。会陰[えいん]が少[すこ]し切[き]れても縫[ぬ]えばきれいに治[なお]ります。自然分娩[しぜんぶんべん]は*回復[かいふく]が早[はや]く*、産道[さんどう]を通[とお]ることで赤[あか]ちゃんの肺[はい]の水[みず]が出[で]やすく、よい菌[きん]ももらえます。",
      fr: "La *péridurale* soulage fortement la douleur tout en vous laissant éveillée pour pousser. Une petite déchirure ou une épisiotomie, si nécessaire, cicatrise en général bien. La voie basse offre une *récupération plus rapide* et aide le bébé à évacuer le liquide pulmonaire tout en recevant le microbiote maternel.",
    },
  },

  // ================= CHAPTER 3: C-SECTION =================
  {
    ch: 3, key: "csec_when",
    t: {
      "zh-TW": "7. 什麼時候需要剖腹產？計畫與緊急",
      en: "7. When Is a C-section Needed? Planned vs Emergency",
      id: "7. Kapan Perlu Operasi Caesar? Terencana vs Darurat",
      ja: "7. 帝王切開[ていおうせっかい]が必要[ひつよう]なとき：予定[よてい]と緊急[きんきゅう]",
      fr: "7. Quand faut-il une césarienne ? Programmée ou en urgence",
    },
    x: {
      "zh-TW": "當自然產對媽媽或寶寶不夠安全時，醫師會建議*剖腹產*。常見原因包括*胎位不正*（如臀位）、*前置胎盤*擋住出口、部分多胞胎或曾剖腹產等「計畫性剖腹」；若待產中出現*胎兒窘迫*或產程遲滯，則會改為「緊急剖腹」搶時間護母嬰。",
      en: "A *C-section* is recommended whenever vaginal delivery is less safe for mother or baby. Planned C-sections often involve a *breech* position, *placenta previa* covering the cervix, certain twin pregnancies, or a prior C-section. Emergency C-sections happen during labor if the baby shows signs of *fetal distress* or labor stops progressing.",
      id: "*Operasi caesar* disarankan kalau lahir normal kurang aman buat ibu atau bayi. Caesar terencana biasanya karena bayi *sungsang*, *plasenta nutupin jalan lahir*, sebagian kehamilan kembar, atau pernah caesar sebelumnya. Kalau lagi nunggu lahiran terus detak jantung bayi melemah atau bukaan nggak maju-maju, dokter bakal lakukan caesar darurat biar ibu dan bayi aman.",
      ja: "自然分娩[しぜんぶんべん]が安全[あんぜん]でないときは*帝王切開[ていおうせっかい]*を選[えら]びます。*逆子[さかご]*、*前置胎盤[ぜんちたいばん]*、双子[ふたご]の一部[いちぶ]、前[まえ]に帝王切開[ていおうせっかい]をした場合[ばあい]は予定[よてい]手術[しゅじゅつ]になります。出産中[しゅっさんちゅう]に赤[あか]ちゃんが苦[くる]しくなったりお産[さん]が進[すす]まないときは緊急[きんきゅう]で行[おこな]います。",
      fr: "Une *césarienne* est proposée si la voie basse présente un risque. Elle est programmée en cas de *siège*, de *placenta praevia* recouvrant le col, de certaines grossesses gémellaires ou d'antécédent de césarienne. En cours de travail, une césarienne d'urgence est décidée en cas de souffrance fœtale ou de stagnation.",
    },
  },
  {
    ch: 3, key: "csec_steps",
    t: {
      "zh-TW": "8. 剖腹產流程：半身麻醉、下腹橫切約 1 小時",
      en: "8. Inside a C-section: Spinal Anesthesia, Bikini Cut, About 1 Hour",
      id: "8. Proses Operasi Caesar: Bius Separuh, Sadar, Sekitar 1 Jam",
      ja: "8. 帝王切開[ていおうせっかい]の流[なが]れ：下半身[かはんしん]麻酔[ますい]で約[やく]1時間[じかん]",
      fr: "8. Déroulement de la césarienne : rachianesthésie et environ 1 heure",
    },
    x: {
      "zh-TW": "多數剖腹產採用*半身麻醉*（脊椎麻醉），媽媽全程清醒不會痛，還能第一時間聽到寶寶哭聲。醫師在恥骨上方劃開一道低位橫切（俗稱*比基尼線*），依序分開皮膚、筋膜、腹壁與子宮，幾分鐘就能抱出寶寶，加上取出胎盤與層層縫合，全程大約 *1 小時*。",
      en: "Most C-sections use *spinal anesthesia*, so you stay awake and pain-free—hearing your baby's first cry right away. The surgeon makes a low horizontal *bikini-line incision* above the pubic bone, gently opening the tissue layers and lower uterus. The baby is usually delivered within minutes, while placenta removal and layered closure bring the total procedure to about *1 hour*.",
      id: "Kebanyakan operasi caesar pakai *bius separuh badan*, jadi ibu tetap sadar dan nggak sakit, langsung dengar tangisan pertama bayi. Dokter bikin sayatan mendatar rendah di bawah perut (*garis bikini*), buka lapisan demi lapisan sampai rahim. Bayinya cuma butuh beberapa menit buat keluar, habis itu plasenta diambil dan dijahit rapi, totalnya sekitar *1 jam*.",
      ja: "多[おお]くは*下半身[かはんしん]麻酔[ますい]*で行[おこな]うので、痛[いた]みはなく意識[いしき]もあり、赤[あか]ちゃんの産声[うぶごえ]をすぐ聞[き]けます。下腹部[かふくぶ]を横[よこ]に切[き]り（*ビキニライン*）、皮膚[ひふ]から子宮[しきゅう]まで開[ひら]きます。数分[すうふん]で赤[あか]ちゃんが生[う]まれ、縫合[ほうごう]まで全体[ぜんたい]で約[やく]*1時間[じかん]*です。",
      fr: "La plupart des césariennes se font sous *rachianesthésie* : vous restez éveillée, sans douleur, et entendez le premier cri. Le chirurgien pratique une incision horizontale basse (*ligne du bikini*) et ouvre les plans jusqu'à l'utérus. Le bébé naît en quelques minutes, et la suture complète dure au total environ *1 heure*.",
    },
  },
  {
    ch: 3, key: "csec_risks",
    t: {
      "zh-TW": "9. 剖腹產的風險與未來懷孕考量",
      en: "9. C-section Risks and Future Pregnancy Considerations",
      id: "9. Risiko Operasi Caesar dan Kehamilan Berikutnya",
      ja: "9. 帝王切開[ていおうせっかい]のリスクと次[つぎ]の妊娠[にんしん]",
      fr: "9. Risques de la césarienne et grossesses futures",
    },
    x: {
      "zh-TW": "剖腹產屬於正式的腹部大手術，常見風險包括*出血量較多*、傷口或子宮*感染*，以及術後活動少帶來的下肢*血栓*風險。此外，子宮留下疤痕後，未來懷孕發生*前置胎盤*或*植入性胎盤*的機率會略微上升，因此醫師通常不會在無醫療必要時貿然開刀。",
      en: "Because a C-section is major abdominal surgery, it carries higher risks of *bleeding*, wound or uterine *infection*, and leg *blood clots* if mobility is delayed. A uterine scar also slightly raises the chance of *placenta previa* or abnormal placental attachment in future pregnancies, which is why doctors weigh surgical benefits carefully.",
      id: "Karena caesar itu operasi perut besar, risikonya lebih tinggi buat *perdarahan*, *infeksi* luka, atau *penggumpalan darah* di kaki kalau kelamaan nggak gerak. Selain itu, bekas luka di rahim sedikit naikin risiko masalah *plasenta* di kehamilan berikutnya. Makanya dokter selalu mikir matang-matang sebelum memutuskan caesar.",
      ja: "帝王切開[ていおうせっかい]はお腹[なか]の手術[しゅじゅつ]なので、*出血[しゅっけつ]*や傷[きず]の*感染[かんせん]*、足[あし]の*血栓[けっせん]*などのリスクが少[すこ]し高[たか]くなります。また子宮[しきゅう]に傷跡[きずあと]が残[のこ]るため、次[つぎ]の妊娠[にんしん]で*前置胎盤[ぜんちたいばん]*などの確率[かくりつ]が少[すこ]し上[あ]がります。",
      fr: "La césarienne étant une chirurgie abdominale, elle comporte un risque accru de *saignement*, d'*infection* ou de *caillot sanguin* dans les jambes. La cicatrice utérine augmente aussi légèrement le risque d'anomalie du *placenta* lors des grossesses suivantes.",
    },
  },

  // ================= CHAPTER 4: COMPARISON & RECOVERY =================
  {
    ch: 4, key: "compare",
    t: {
      "zh-TW": "10. 自然產 vs 剖腹產：住院、疼痛與恢復",
      en: "10. Side-by-Side: Hospital Stay, Pain, and Recovery",
      id: "10. Bandingan: Lama Rawat, Nyeri, dan Pemulihan",
      ja: "10. 比較[ひかく]：入院[にゅういん]・痛[いた]み・回復[かいふく]スピード",
      fr: "10. Comparaison : séjour, douleur et récupération",
    },
    x: {
      "zh-TW": "在台灣，自然產通常住院約 *3 天*，產前陣痛辛苦但產後很快能下床，多在 2 到 4 週感覺明顯輕鬆；剖腹產一般住院約 *5 到 6 天*，手術當下不痛，但術後傷口疼痛較明顯，完整恢復常需 *6 週左右*，且再次懷孕間隔也需與醫師討論。",
      en: "In Taiwan, a typical hospital stay is about *3 days* for natural birth versus *5 to 6 days* for a C-section. Vaginal birth brings labor pain beforehand but quicker mobility afterward, with many mothers feeling much better within 2 to 4 weeks. A C-section avoids labor pain upfront, yet incisional soreness lasts longer and full recovery often takes about *6 weeks*.",
      id: "Di Taiwan, lahir normal biasanya rawat inap sekitar *3 hari*, sakitnya pas sebelum lahir tapi habis itu cepat bisa jalan, 2 sampai 4 minggu sudah enak banget. Kalau caesar biasanya rawat *5 sampai 6 hari*, pas operasi nggak sakit tapi luka perutnya nyeri habis itu, dan pulih penuhnya sering butuh sekitar *6 minggu*.",
      ja: "台湾[たいわん]では自然分娩[しぜんぶんべん]の入院[にゅういん]は約[やく]*3日[みっか]*、産後[さんご]すぐ動[うご]けて2〜4週間[しゅうかん]でかなり楽[らく]になります。帝王切開[ていおうせっかい]は約[やく]*5〜6日[むいか]*入院[にゅういん]し、術後[じゅつご]の傷[きず]の痛[いた]みがあり、しっかり回復[かいふく]するまで*6週間[しゅうかん]*ほどかかります。",
      fr: "À Taïwan, l'hospitalisation dure en moyenne *3 jours* après une voie basse contre *5 à 6 jours* après une césarienne. La voie basse permet de remarcher vite, avec un vrai mieux en 2 à 4 semaines, tandis qu'après une césarienne la cicatrice tire davantage et la récupération complète demande souvent *6 semaines*.",
    },
  },
  {
    ch: 4, key: "vbac_care",
    t: {
      "zh-TW": "11. 剖腹後自然產（VBAC）與產後保養",
      en: "11. VBAC Options and Smart Postpartum Care",
      id: "11. Lahir Normal Habis Caesar (VBAC) dan Perawatan Nifas",
      ja: "11. 帝王切開後[ていおうせっかいご]の自然分娩[しぜんぶんべん]（VBAC）と産後[さんご]ケア",
      fr: "11. AVAC et bons gestes après l'accouchement",
    },
    x: {
      "zh-TW": "第一胎剖腹不代表以後都不能自然產，部分條件合適的媽媽可以和醫師討論*剖腹後自然產（VBAC）*。不論哪種生法，產後在體力許可下*早點下床慢慢走*能預防血栓；保持傷口乾燥清潔，等醫師確認後開始溫和的*凱格爾運動*，能幫骨盆底肌找回彈性。",
      en: "Having one C-section does not always rule out a future vaginal birth—some mothers are good candidates for *VBAC* after discussing scar type and hospital support with their doctor. Either way, *gentle early walking* helps prevent blood clots, clean dry wound care prevents infection, and *pelvic floor (Kegel) exercises* rebuild core support once cleared.",
      id: "Pernah caesar bukan berarti nggak bisa lahir normal lagi—sebagian ibu bisa coba *VBAC* habis ngobrol sama dokter. Mau normal atau caesar, kalau badan sudah kuat, *cepat bangun dan jalan pelan* biar nggak ada gumpalan darah. Jaga luka tetap kering dan bersih, lalu latihan *senam Kegel* pelan-pelan biar otot panggul kuat lagi.",
      ja: "一度[いちど]帝王切開[ていおうせっかい]をしても、条件[じょうけん]が合[あ]えば次[つぎ]に自然分娩[しぜんぶんべん]（*VBAC*）を医師[いし]と相談[そうだん]できます。どちらの出産[しゅっさん]でも、無理[むり]のない範囲[はんい]で*早[はや]めに歩[ある]く*と血栓[けっせん]予防[よぼう]になり、傷[きず]を清潔[せいけつ]に保[たも]ち、落[お]ち着[つ]いたら*骨盤底筋[こつばんていきん]体操[たいそう]*を始[はじ]めましょう。",
      fr: "Une première césarienne n'exclut pas toujours un accouchement par voie basse ensuite (*AVAC*), à évaluer avec votre médecin. Dans tous les cas, *marcher doucement assez tôt* limite le risque de caillot, garder la plaie propre aide à cicatriser, et les exercices du *périnée* redonnent du tonus.",
    },
  },
  {
    ch: 4, key: "warnings_safe",
    t: {
      "zh-TW": "12. 產後警訊與結語：母嬰平安最重要",
      en: "12. Warning Signs and One Golden Rule: Safety First",
      id: "12. Tanda Bahaya Nifas dan Pesan Penting: Ibu dan Bayi Aman",
      ja: "12. 産後[さんご]の注意[ちゅうい]サインと大切[たいせつ]なこと：母子[ぼし]の安全[あんぜん]が第一[だいいち]",
      fr: "12. Signes d'alerte et l'essentiel : la sécurité avant tout",
    },
    x: {
      "zh-TW": "回家後若出現*惡露大量出血*（每小時濕透一片以上）、*發燒*、傷口紅腫流膿、*單側小腿腫痛*，或持續超過兩週的*情緒低落*與產後憂鬱，請立刻就醫或求助。自然產和剖腹產沒有高低之分，和產檢醫師充分討論，*媽媽和寶寶都平安*才是最好的選擇。",
      en: "Seek medical care promptly if you notice *heavy bleeding* (soaking more than a pad per hour), *fever*, worsening wound redness, *one-sided calf swelling or pain*, or *persistent low mood* and postpartum depression. Natural birth and C-section are not a competition—discuss your options with your doctor, because a *safe mother and baby* always come first.",
      id: "Habis pulang ke rumah, langsung ke dokter kalau *darah keluar banyak banget*, *demam*, luka bengkak bernanah, *betis sebelah bengkak dan nyeri*, atau *sedih terus* lebih dari dua minggu (depresi pascamelahirkan). Lahir normal atau caesar nggak ada yang lebih hebat—ngobrol bareng dokter, yang paling penting *ibu dan bayi sama-sama selamat*.",
      ja: "退院後[たいいんご]に*大量[たいりょう]の出血[しゅっけつ]*、*発熱[はつねつ]*、傷[きず]の赤[あか]みや膿[うみ]、*片足[かたあし]のふくらはぎの腫[は]れ*、2週間[しゅうかん]以上[いじょう]続[つづ]く*強[つよ]い落[お]ち込[こ]み*があればすぐ相談[そうだん]してください。自然分娩[しぜんぶんべん]も帝王切開[ていおうせっかい]も、医師[いし]とよく話[はな]して*母子[ぼし]の安全[あんぜん]が一番[いちばん]*です。",
      fr: "Consultez rapidement en cas de *saignement abondant*, de *fièvre*, de plaie rouge ou suintante, de *mollet gonflé et douloureux*, ou de *tristesse persistante* (dépression post-partum). Voie basse ou césarienne, le choix se discute avec votre médecin : la *sécurité de la mère et du bébé* passe toujours en premier.",
    },
  },
];
