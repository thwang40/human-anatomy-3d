// Hypertension & Cardiovascular Health (高血壓與心血管): 4 chapters, 12 steps, 5 languages.
// zh-TW: warm, plain everyday Taiwanese Mandarin for a non-medical reader.
// en: B2-C1 practical idiomatic health English.
// id: natural everyday spoken Indonesian (nggak, habis, biar, banget; never Anda).
// ja: N5/N4 natural spoken Japanese with [ふりがな] furigana on kanji only.
// fr: natural, clear French.
// Standards: 2022 Taiwan Hypertension Guidelines (TSOC/THS) and AHA/ACC.

export const BP_UI = {
  open: {
    en: "Hypertension & Heart Health",
    "zh-TW": "高血壓與心血管",
    id: "Darah Tinggi & Jantung",
    ja: "高血圧[こうけつあつ]と心臓[しんぞう]",
    fr: "Hypertension & cœur",
  },
  title: {
    en: "Hypertension & Cardiovascular Health",
    "zh-TW": "高血壓與心血管",
    id: "Darah Tinggi & Kesehatan Jantung",
    ja: "高血圧[こうけつあつ]と心臓[しんぞう]の健康[けんこう]",
    fr: "Hypertension et santé cardiovasculaire",
  },
  chapters: {
    numbers: { en: "1. Reading the Numbers", "zh-TW": "1. 血壓數字怎麼看", id: "1. Baca Angka Tensi", ja: "1. 血圧[けつあつ]の数字[すうじ]", fr: "1. Lire les chiffres" },
    measure: { en: "2. The 722 Rule", "zh-TW": "2. 722 原則怎麼量", id: "2. Aturan 722", ja: "2. 正[ただ]しい測[はか]り方[かた]", fr: "2. La règle 722" },
    silent: { en: "3. Silent Damage & Alerts", "zh-TW": "3. 沉默傷害與急症", id: "3. Bahaya Diam & Darurat", ja: "3. 静[しず]かな危険[きけん]", fr: "3. Dégâts silencieux" },
    habits: { en: "4. Daily Habits & Medicine", "zh-TW": "4. 日常做法與用藥", id: "4. Kebiasaan & Obat", ja: "4. 毎日[まいにち]の習慣[しゅうかん]", fr: "4. Habitudes & médicaments" },
  },
  play: { en: "Play narration", "zh-TW": "播放語音解說", id: "Putar narasi", ja: "音声[おんせい]を再生[さいせい]", fr: "Lire la narration" },
  pause: { en: "Pause", "zh-TW": "暫停", id: "Jeda", ja: "一時停止[いちじていし]", fr: "Pause" },
  prev: { en: "Previous", "zh-TW": "上一步", id: "Sebelumnya", ja: "前[まえ]へ", fr: "Précédent" },
  next: { en: "Next", "zh-TW": "下一步", id: "Berikutnya", ja: "次[つぎ]へ", fr: "Suivant" },
  close: { en: "Close", "zh-TW": "關閉", id: "Tutup", ja: "閉[と]じる", fr: "Fermer" },
  show3d: { en: "Focus 3D view", "zh-TW": "展開 3D 視角", id: "Lihat 3D", ja: "3Dを見[み]る", fr: "Voir la 3D" },
  hide3d: { en: "Show diagram", "zh-TW": "顯示動畫圖解", id: "Tampilkan gambar", ja: "図解[ずかい]を表示[ひょうじ]", fr: "Afficher le schéma" },
};

export const BP_STEPS = [
  {
    ch: "numbers", art: "bp_sysdia",
    t: {
      en: "1. What systolic and diastolic pressure mean",
      "zh-TW": "1. 收縮壓與舒張壓是什麼",
      id: "1. Apa itu tensi atas dan tensi bawah",
      ja: "1. 上[うえ]の血圧[けつあつ]と下[した]の血圧[けつあつ]とは",
      fr: "1. Que signifient la pression systolique et diastolique",
    },
    x: {
      en: "Think of *blood pressure* as the water pressure inside a garden hose. The top number, *systolic* pressure, is the peak when the heart squeezes and pushes blood out. The bottom number, *diastolic* pressure, is the pressure that stays in the arteries while the heart relaxes and fills up again. So 120/80 simply means a peak of 120 and a resting pressure of 80.",
      "zh-TW": "可以把*血壓*想成花園水管裡的水壓。上面那個數字叫*收縮壓*，是心臟用力一縮、把血打出去時的最高壓力。下面那個數字叫*舒張壓*，是心臟放鬆、重新裝血時，血管裡還撐著的壓力。所以 120/80 就是最高壓 120、休息時的壓力 80。",
      id: "Bayangin *tekanan darah* itu kayak tekanan air di selang taman. Angka atas, *tensi atas*, itu tekanan paling tinggi waktu jantung nguncup dan ngedorong darah keluar. Angka bawah, *tensi bawah*, itu tekanan yang masih ada di pembuluh waktu jantung rileks dan ngisi darah lagi. Jadi 120/80 artinya puncaknya 120, dan waktu istirahat 80.",
      ja: "*血圧[けつあつ]*は、庭[にわ]のホースの中[なか]の水[みず]の圧力[あつりょく]のようなものです。上[うえ]の数字[すうじ]は*収縮期[しゅうしゅくき]血圧[けつあつ]*で、心臓[しんぞう]が縮[ちぢ]んで血[ち]を押[お]し出[だ]すときの一番[いちばん]高[たか]い圧力[あつりょく]です。下[した]の数字[すうじ]は*拡張期[かくちょうき]血圧[けつあつ]*で、心臓[しんぞう]がゆるんで血[ち]を入[い]れ直[なお]すときに、血管[けっかん]に残[のこ]っている圧力[あつりょく]です。120/80 は、一番[いちばん]高[たか]いときが 120、休[やす]んでいるときが 80 という意味[いみ]です。",
      fr: "Imaginez la *tension artérielle* comme la pression de l'eau dans un tuyau d'arrosage. Le chiffre du haut, la pression *systolique*, est le pic quand le cœur se contracte et pousse le sang. Le chiffre du bas, la pression *diastolique*, est la pression qui reste dans les artères quand le cœur se relâche et se remplit à nouveau. Ainsi, 120/80 veut dire un pic à 120 et une pression de repos à 80.",
    },
  },
  {
    ch: "numbers", art: "bp_levels",
    t: {
      en: "2. Taiwan's latest blood pressure ranges: 130/80 is the key line",
      "zh-TW": "2. 台灣最新血壓標準：130／80 是關鍵門檻",
      id: "2. Standar tensi terbaru: 130/80 itu batas penting",
      ja: "2. 最新[さいしん]の血圧[けつあつ]の基準[きじゅん]：130/80 が大事[だいじ]な境目[さかいめ]",
      fr: "2. Les dernières normes de tension : 130/80 est le seuil clé",
    },
    x: {
      en: "Under the 2022 Taiwan guidelines, *normal* is below 120/80. *Elevated* is 120 to 129 on top, with the bottom still under 80. *Hypertension* starts at 130/80 or higher, and 140/90 or higher is a higher stage. Taiwan lowered the line from 140/90 to 130/80 so people can protect the brain and heart earlier, before damage builds up.",
      "zh-TW": "依照台灣 2022 年的高血壓指引，*正常*是低於 120/80。*偏高*是上面 120 到 129、下面仍低於 80。*高血壓*從 130/80 以上開始，140/90 以上則是更高的一期。台灣把標準從 140/90 下修到 130/80，就是希望大家提早保護大腦和心臟，不要等到血管已經受傷。",
      id: "Menurut panduan Taiwan tahun 2022, *normal* itu di bawah 120/80. *Agak tinggi* itu angka atas 120 sampai 129, dan angka bawah masih di bawah 80. *Darah tinggi* mulai dari 130/80 ke atas, dan 140/90 ke atas itu tahap yang lebih tinggi. Taiwan nurunin batas dari 140/90 ke 130/80 biar orang bisa jaga otak dan jantung lebih awal, sebelum pembuluhnya rusak.",
      ja: "台湾[たいわん]の 2022 年[ねん]のガイドラインでは、*正常[せいじょう]*は 120/80 より低[ひく]いことです。*やや高[たか]め*は、上[うえ]が 120 から 129 で、下[した]はまだ 80 より低[ひく]いことです。*高血圧[こうけつあつ]*は 130/80 以上[いじょう]からで、140/90 以上[いじょう]はさらに高[たか]い段階[だんかい]です。基準[きじゅん]を 140/90 から 130/80 に下[さ]げたのは、血管[けっかん]が傷[いた]む前[まえ]に、脳[のう]と心臓[しんぞう]を早[はや]めに守[まも]るためです。",
      fr: "Selon les recommandations taïwanaises de 2022, une tension *normale* est inférieure à 120/80. Une tension *élevée* se situe entre 120 et 129 en haut, le bas restant sous 80. L'*hypertension* commence à 130/80 ou plus, et 140/90 ou plus correspond à un stade plus élevé. Taïwan a abaissé le seuil de 140/90 à 130/80 pour protéger le cerveau et le cœur plus tôt, avant que les vaisseaux ne s'abîment.",
    },
  },
  {
    ch: "numbers", art: "bp_pulse",
    t: {
      en: "3. Pulse pressure and heart rate, read together",
      "zh-TW": "3. 脈壓差與心跳一起看",
      id: "3. Selisih tensi dan detak jantung dilihat bareng",
      ja: "3. 脈圧[みゃくあつ]と脈拍[みゃくはく]をいっしょに見[み]る",
      fr: "3. Pression pulsée et rythme cardiaque, à lire ensemble",
    },
    x: {
      en: "*Pulse pressure* is the top number minus the bottom number. It is usually about 30 to 50. If it stays above 60 for a long time, the large arteries may be getting stiffer, less springy like an old hose. Also glance at the resting heart rate, usually 60 to 100 beats a minute, and at any irregular-heartbeat symbol on the monitor.",
      "zh-TW": "*脈壓差*就是上面的收縮壓減掉下面的舒張壓，正常大約 30 到 50。如果長期大於 60，往往代表大動脈比較沒彈性、變硬了，就像用久變硬的水管。同時也看一下休息時的心跳，一般每分鐘 60 到 100 下，以及血壓計上有沒有心律不整的警示符號。",
      id: "*Selisih tekanan nadi* itu angka atas dikurangi angka bawah. Biasanya sekitar 30 sampai 50. Kalau lama-lama lebih dari 60, pembuluh besar mungkin makin kaku, kayak selang lama yang udah nggak lentur. Lihat juga detak jantung waktu istirahat, biasanya 60 sampai 100 kali semenit, dan simbol irama jantung yang nggak teratur di alat tensi.",
      ja: "*脈圧[みゃくあつ]*は、上[うえ]の数字[すうじ]から下[した]の数字[すうじ]を引[ひ]いた差[さ]です。ふつうは 30 から 50 くらいです。長[なが]い間[あいだ] 60 より大[おお]きいと、太[ふと]い血管[けっかん]が硬[かた]くなっていることがあります。古[ふる]いホースが硬[かた]くなるようなものです。休[やす]んでいるときの脈拍[みゃくはく]も見[み]ましょう。ふつうは 1 分[ぷん]に 60 から 100 回[かい]です。血圧計[けつあつけい]に、脈[みゃく]が乱[みだ]れている印[しるし]が出[で]ていないかも見[み]てください。",
      fr: "La *pression pulsée* est le chiffre du haut moins le chiffre du bas. Elle se situe en général entre 30 et 50. Si elle reste longtemps au-dessus de 60, les grosses artères deviennent peut-être plus rigides, comme un vieux tuyau moins souple. Regardez aussi le pouls au repos, en général de 60 à 100 battements par minute, et tout symbole de rythme irrégulier sur le tensiomètre.",
    },
  },
  {
    ch: "measure", art: "bp_722",
    t: {
      en: "4. The home blood pressure 722 rule",
      "zh-TW": "4. 居家量血壓「722 原則」",
      id: "4. Aturan 722 buat ukur tensi di rumah",
      ja: "4. 家[いえ]で血圧[けつあつ]を測[はか]る「722」のルール",
      fr: "4. La règle 722 pour mesurer la tension à la maison",
    },
    x: {
      en: "Home readings are more useful when you follow the *722 rule*. Measure for *7* days in a row. Each day, measure in *2* periods: in the morning after you pee and before breakfast, and again before bed. Each time, sit quietly for 5 minutes, then take *2* readings one minute apart and use the average.",
      "zh-TW": "在家量血壓，照*722 原則*最有參考價值。連續量 *7* 天。每天量 *2* 個時段：早上起床排尿後、吃早餐前，以及晚上睡前。每次先安靜坐 5 分鐘，再間隔 1 分鐘量 *2* 次，取平均。",
      id: "Hasil tensi di rumah lebih berguna kalau ikut *aturan 722*. Ukur *7* hari berturut-turut. Tiap hari ukur *2* waktu: pagi habis pipis dan sebelum sarapan, lalu lagi sebelum tidur. Tiap kali, duduk tenang 5 menit, terus ukur *2* kali dengan jeda 1 menit, lalu ambil rata-ratanya.",
      ja: "家[いえ]で測[はか]る血圧[けつあつ]は、*722* のルールに沿[そ]うと役[やく]に立[た]ちます。*7* 日[か]続[つづ]けて測[はか]ります。毎日[まいにち] *2* 回[かい]、朝[あさ]はトイレのあと朝[あさ]ごはんの前[まえ]、夜[よる]は寝[ね]る前[まえ]に測[はか]ります。毎回[まいかい]、5 分[ふん]静[しず]かに座[すわ]ってから、1 分[ぷん]あけて *2* 回[かい]測[はか]り、平均[へいきん]を出[だ]します。",
      fr: "Les mesures à la maison sont plus utiles si vous suivez la *règle 722*. Mesurez pendant *7* jours de suite. Chaque jour, mesurez à *2* moments : le matin après être allé aux toilettes et avant le petit-déjeuner, puis avant le coucher. À chaque fois, restez assis calmement 5 minutes, puis faites *2* mesures à une minute d'intervalle et prenez la moyenne.",
    },
  },
  {
    ch: "measure", art: "bp_posture",
    t: {
      en: "5. A small posture mistake can change the number by 10 or more",
      "zh-TW": "5. 姿勢錯一點，數字就差 10 以上",
      id: "5. Posisi sedikit salah, angkanya bisa beda 10 lebih",
      ja: "5. 姿勢[しせい]が少[すこ]し違[ちが]うだけで、数字[すうじ]が 10 以上[いじょう]変[か]わる",
      fr: "5. Une petite erreur de posture peut changer le chiffre de 10 ou plus",
    },
    x: {
      en: "Put the *cuff* on the bare upper arm, level with the heart. Sit with your back against the chair and both feet flat on the floor, not crossed. For 30 minutes before measuring, skip coffee, smoking and exercise. And don't talk while the cuff is working, because talking can push the reading up.",
      "zh-TW": "*壓脈帶*要綁在裸露的上臂，高度和心臟一樣。背要靠著椅背，雙腳平放在地上，不要翹腳。量之前 30 分鐘，不要喝咖啡、抽菸或運動。量的時候也不要講話，因為講話會讓數字偏高。",
      id: "Pasang *manset* di lengan atas yang terbuka, sejajar sama jantung. Duduk dengan punggung nempel sandaran kursi, dan dua kaki rata di lantai, jangan nyilang. 30 menit sebelum ukur, jangan minum kopi, jangan merokok, dan jangan olahraga. Waktu ngukur juga jangan ngomong, karena ngomong bisa bikin angkanya naik.",
      ja: "*カフ*は、はだかの二[に]の腕[うで]に、心臓[しんぞう]と同[おな]じ高[たか]さで巻[ま]きます。背中[せなか]をいすにつけて、両足[りょうあし]を床[ゆか]に平[たい]らに置[お]き、足[あし]を組[く]みません。測[はか]る 30 分[ぷん]前[まえ]からは、コーヒー、たばこ、運動[うんどう]をやめます。測[はか]っている間[あいだ]は話[はな]さないでください。話[はな]すと数字[すうじ]が上[あ]がることがあります。",
      fr: "Placez le *brassard* sur le bras nu, à hauteur du cœur. Asseyez-vous le dos contre le dossier, les deux pieds à plat, sans croiser les jambes. Dans les 30 minutes avant la mesure, évitez le café, la cigarette et l'exercice. Ne parlez pas pendant la mesure, car parler peut faire monter le chiffre.",
    },
  },
  {
    ch: "measure", art: "bp_white",
    t: {
      en: "6. White-coat hypertension vs hidden hypertension",
      "zh-TW": "6. 白袍高血壓 vs 隱匿型高血壓",
      id: "6. Tensi naik di klinik vs tensi tinggi yang tersembunyi",
      ja: "6. 病院[びょういん]だけ高[たか]い場合[ばあい]と、家[いえ]だけ高[たか]い場合[ばあい]",
      fr: "6. Hypertension blouse blanche et hypertension masquée",
    },
    x: {
      en: "Some people get nervous in a clinic, so the reading shoots up, while at home it is normal. This is called *white-coat hypertension*. Others look fine in the clinic, but are high at home or early in the morning. This is *masked hypertension*. That is why a home record is more reliable than one reading in the doctor's office.",
      "zh-TW": "有些人一進醫院就緊張，數字一下子飆高，回家量卻正常，這叫*白袍高血壓*。也有人在醫院看起來正常，在家或清晨卻偏高，這叫*隱匿型高血壓*。所以一份居家紀錄，比診間量的那一次更準確。",
      id: "Ada orang yang gugup begitu masuk klinik, jadi angkanya naik, padahal di rumah normal. Ini disebut *hipertensi jas putih*. Ada juga yang di klinik kelihatan normal, tapi di rumah atau pagi-pagi justru tinggi. Ini *hipertensi tersembunyi*. Makanya catatan di rumah lebih bisa dipercaya daripada satu kali ukur di klinik.",
      ja: "病院[びょういん]に入[はい]ると緊張[きんちょう]して数字[すうじ]が上[あ]がり、家[いえ]では正常[せいじょう]な人[ひと]がいます。これを*白衣[はくい]高血圧[こうけつあつ]*といいます。反対[はんたい]に、病院[びょういん]では正常[せいじょう]でも、家[いえ]や朝早[あさはや]くは高[たか]い人[ひと]もいます。これを*仮面[かめん]高血圧[こうけつあつ]*といいます。だから、家[いえ]の記録[きろく]のほうが、病院[びょういん]で 1 回[かい]測[はか]った数字[すうじ]より正[ただ]しく分[わ]かります。",
      fr: "Certaines personnes deviennent nerveuses en clinique, et le chiffre monte, alors qu'à la maison il est normal. On parle d'*hypertension blouse blanche*. D'autres semblent normales en clinique, mais sont élevées à la maison ou tôt le matin. C'est l'*hypertension masquée*. C'est pourquoi un relevé à domicile est plus fiable qu'une seule mesure au cabinet.",
    },
  },
  {
    ch: "silent", art: "bp_silent",
    t: {
      en: "7. Why high blood pressure is called a silent killer",
      "zh-TW": "7. 為什麼高血壓叫「沉默殺手」",
      id: "7. Kenapa darah tinggi disebut pembunuh diam-diam",
      ja: "7. 高血圧[こうけつあつ]が「静[しず]かな殺し屋[ころしや]」と呼[よ]ばれるわけ",
      fr: "7. Pourquoi l'hypertension est appelée un tueur silencieux",
    },
    x: {
      en: "Most people with high blood pressure feel completely fine. There may be no dizziness and no tight neck. But year after year, the high pressure slowly wears down the inner lining of the arteries, like water wearing away the inside of a pipe. The walls can thicken, and the heart has to work harder, so the heart muscle can grow thicker.",
      "zh-TW": "大多數高血壓的人完全沒感覺，不一定會頭暈，也不一定脖子緊。可是年復一年，偏高的壓力會慢慢磨損血管內壁，就像水流一直沖刷水管內側。血管壁可能變厚，心臟也要更用力打，久了心肌就可能變厚。",
      id: "Kebanyakan orang yang darahnya tinggi ngerasa baik-baik aja. Nggak selalu pusing, dan leher juga nggak selalu kaku. Tapi tahun demi tahun, tekanan yang tinggi pelan-pelan ngikis dinding dalam pembuluh, kayak air yang terus mengikis bagian dalam pipa. Dindingnya bisa menebal, dan jantung harus kerja lebih keras, jadi otot jantung bisa ikut menebal.",
      ja: "血圧[けつあつ]が高[たか]い人[ひと]の多[おお]くは、まったく平気[へいき]に感[かん]じます。必[かなら]ずしもめまいもなく、首[くび]もこわばりません。でも何年[なんねん]も続[つづ]くと、高[たか]い圧力[あつりょく]が血管[けっかん]の内側[うちがわ]を少[すこ]しずつ傷[いた]めます。水[みず]がパイプの内側[うちがわ]を削[けず]るようなものです。壁[かべ]が厚[あつ]くなり、心臓[しんぞう]はもっと頑張[がんば]って動[うご]くので、心臓[しんぞう]の筋肉[きんにく]も厚[あつ]くなることがあります。",
      fr: "La plupart des personnes hypertendues se sentent tout à fait bien. Il n'y a pas forcément de vertige ni de nuque raide. Mais année après année, la pression élevée abîme peu à peu la paroi interne des artères, comme l'eau qui use l'intérieur d'un tuyau. La paroi peut s'épaissir, et le cœur doit travailler plus fort, si bien que le muscle cardiaque peut lui aussi s'épaissir.",
    },
  },
  {
    ch: "silent", art: "bp_organs",
    t: {
      en: "8. Four organs that take the hit: brain, heart, kidneys and eyes",
      "zh-TW": "8. 四大受波及器官：腦、心、腎、眼",
      id: "8. Empat organ yang kena: otak, jantung, ginjal, dan mata",
      ja: "8. 影響[えいきょう]を受[う]ける 4 つの臓器[ぞうき]：脳[のう]、心臓[しんぞう]、腎臓[じんぞう]、目[め]",
      fr: "8. Quatre organes touchés : cerveau, cœur, reins et yeux",
    },
    x: {
      en: "If high blood pressure stays uncontrolled, it raises the risk of trouble in four places. In the *brain*, the risk of stroke goes up. In the *heart*, coronary artery disease and heart failure become more likely. The *kidneys* can slowly lose function. And the tiny vessels in the *eyes* can be damaged.",
      "zh-TW": "如果高血壓一直沒控制好，會增加四個地方出問題的風險。*大腦*比較容易中風。*心臟*比較容易有冠心病或心衰竭。*腎臟*的功能可能慢慢變差。*眼睛*裡細小的血管也可能受傷，造成視網膜病變。",
      id: "Kalau darah tinggi terus nggak dikontrol, risiko masalah di empat tempat jadi naik. Di *otak*, risiko stroke naik. Di *jantung*, penyakit pembuluh jantung dan gagal jantung lebih mungkin terjadi. *Ginjal* bisa pelan-pelan menurun fungsinya. Dan pembuluh kecil di *mata* juga bisa rusak.",
      ja: "高血圧[こうけつあつ]をコントロールしないままだと、4 つの場所[ばしょ]で問題[もんだい]が起[お]きやすくなります。*脳[のう]*では、脳卒中[のうそっちゅう]の危険[きけん]が高[たか]くなります。*心臓[しんぞう]*では、冠動脈[かんどうみゃく]の病気[びょうき]や心不全[しんふぜん]が起[お]こりやすくなります。*腎臓[じんぞう]*の働[はたら]きは少[すこ]しずつ落[お]ちることがあります。*目[め]*の細[ほそ]い血管[けっかん]も傷[いた]むことがあります。",
      fr: "Si l'hypertension reste mal contrôlée, le risque de problème augmente à quatre endroits. Dans le *cerveau*, le risque d'AVC augmente. Pour le *cœur*, la maladie des artères coronaires et l'insuffisance cardiaque deviennent plus probables. Les *reins* peuvent perdre peu à peu leur fonction. Et les petits vaisseaux des *yeux* peuvent être abîmés.",
    },
  },
  {
    ch: "silent", art: "bp_fast",
    t: {
      en: "9. Two emergencies that cannot wait: stroke FAST and a heart attack",
      "zh-TW": "9. 兩個絕不能等的急症警訊：中風「FAST」與心肌梗塞",
      id: "9. Dua keadaan darurat yang nggak boleh ditunda: stroke FAST dan serangan jantung",
      ja: "9. 待[ま]ってはいけない 2 つの緊急[きんきゅう]サイン：脳卒中[のうそっちゅう]の FAST と心筋梗塞[しんきんこうそく]",
      fr: "9. Deux urgences à ne pas attendre : l'AVC avec FAST et l'infarctus",
    },
    x: {
      en: "For a stroke, remember *FAST*. *Face*: ask the person to smile, and see if one side droops. *Arms*: ask them to raise both arms, and see if one drifts down. *Speech*: ask them to say a simple sentence, and listen for slurred speech. *Time*: note when it started and call emergency services right away. A heart attack can feel like a heavy stone pressing on the chest, with cold sweat, and pain spreading to the left shoulder or jaw. Go to the emergency room immediately.",
      "zh-TW": "懷疑中風時，記住 *FAST*。*微笑*：請對方笑一下，看嘴角有沒有一邊歪掉。*舉手*：請對方雙手平舉，看有沒有一邊無力垂下。*說你好*：請對方說一句簡單的話，聽有沒有含糊不清。*記下時間*：記下開始的時間，立刻打 119 送醫。心肌梗塞則可能覺得胸口像被大石頭壓住、冒冷汗，疼痛延伸到左肩或下巴，要馬上送急診。",
      id: "Kalau curiga stroke, ingat *FAST*. *Wajah*: minta orang itu senyum, lihat apakah satu sisi turun. *Lengan*: minta angkat dua tangan, lihat apakah satu sisi lemas turun. *Bicara*: minta bilang kalimat sederhana, dengar apakah bicaranya pelo. *Waktu*: catat kapan mulainya, dan segera telepon ambulans. Serangan jantung bisa terasa kayak batu besar menekan dada, keluar keringat dingin, dan nyeri menjalar ke bahu kiri atau rahang. Langsung ke UGD.",
      ja: "脳卒中[のうそっちゅう]かもしれないときは、*FAST* を思[おも]い出[だ]してください。*顔[かお]*：笑[わら]ってもらい、片側[かたがわ]が下[さ]がっていないか見[み]ます。*腕[うで]*：両手[りょうて]を上[あ]げてもらい、片側[かたがわ]が下[さ]がらないか見[み]ます。*言葉[ことば]*：簡単[かんたん]な文[ぶん]を言[い]ってもらい、ろれつが回[まわ]っているか聞[き]きます。*時間[じかん]*：始[はじ]まった時間[じかん]をメモして、すぐ救急[きゅうきゅう]に電話[でんわ]します。心筋梗塞[しんきんこうそく]では、胸[むね]に大[おお]きな石[いし]がのっているように感[かん]じ、冷[ひ]や汗[あせ]が出[で]て、左[ひだり]の肩[かた]やあごまで痛[いた]むことがあります。すぐに救急[きゅうきゅう]へ行[い]ってください。",
      fr: "En cas de suspicion d'AVC, retenez *FAST*. *Visage* : demandez à la personne de sourire, et voyez si un côté tombe. *Bras* : demandez-lui de lever les deux bras, et voyez si un côté retombe. *Parole* : demandez-lui de dire une phrase simple, et écoutez si les mots sont mal articulés. *Temps* : notez l'heure de début et appelez tout de suite les secours. Un infarctus peut donner l'impression qu'une grosse pierre écrase la poitrine, avec des sueurs froides, et une douleur qui va vers l'épaule gauche ou la mâchoire. Allez immédiatement aux urgences.",
    },
  },
  {
    ch: "habits", art: "bp_sodium",
    t: {
      en: "10. Less sodium, more potassium: food that keeps arteries springy",
      "zh-TW": "10. 減鈉加鉀：吃出彈性的血管",
      id: "10. Kurangi natrium, tambah kalium: makanan buat pembuluh yang lentur",
      ja: "10. 塩分[えんぶん]を減[へ]らし、カリウムを取[と]る：しなやかな血管[けっかん]の食[た]べ方[かた]",
      fr: "10. Moins de sodium, plus de potassium : manger pour des artères souples",
    },
    x: {
      en: "Cut back on salty soup, dipping sauces and processed food. Aim to keep sodium under about 2,000 to 2,400 milligrams a day. If your kidneys are healthy, eat more potassium-rich foods such as dark green vegetables, bananas and tomatoes. The *DASH* eating pattern, rich in vegetables, fruit and low-fat foods, helps blood vessels relax.",
      "zh-TW": "少喝太鹹的湯，少沾醬，少吃加工食品。每天的鈉最好控制在大約 2,000 到 2,400 毫克以下。如果腎功能正常，可以多吃深綠蔬菜、香蕉、番茄這些含鉀的蔬果。*得舒飲食*多吃蔬菜、水果和低脂食物，有助於讓血管放鬆。",
      id: "Kurangi kuah yang asin, saus celup, dan makanan olahan. Usahakan natrium di bawah sekitar 2.000 sampai 2.400 miligram sehari. Kalau ginjal sehat, makan lebih banyak sayur hijau tua, pisang, dan tomat yang kaya kalium. Pola makan *DASH*, yang banyak sayur, buah, dan makanan rendah lemak, bantu pembuluh darah lebih rileks.",
      ja: "塩辛[しおから]いスープ、つけだれ、加工食品[かこうしょくひん]を減[へ]らしましょう。1 日[にち]のナトリウムは、だいたい 2,000 から 2,400 ミリグラムより少[すく]なくするのが目標[もくひょう]です。腎臓[じんぞう]が元気[げんき]なら、濃[こ]い緑[みどり]の野菜[やさい]、バナナ、トマトなど、カリウムの多[おお]い食[た]べ物[もの]を取[と]りましょう。野菜[やさい]、果物[くだもの]、低脂肪[ていしぼう]の食[た]べ物[もの]が多[おお]い *DASH* 食[しょく]は、血管[けっかん]をリラックスさせます。",
      fr: "Réduisez les soupes trop salées, les sauces et les aliments transformés. Essayez de garder le sodium sous environ 2 000 à 2 400 milligrammes par jour. Si vos reins vont bien, mangez davantage d'aliments riches en potassium, comme les légumes vert foncé, les bananes et les tomates. Le régime *DASH*, riche en légumes, en fruits et en aliments pauvres en graisses, aide les vaisseaux à se détendre.",
    },
  },
  {
    ch: "habits", art: "bp_move",
    t: {
      en: "11. Weight, aerobic exercise and good sleep",
      "zh-TW": "11. 減重、有氧運動與睡好覺",
      id: "11. Turun berat badan, olahraga, dan tidur cukup",
      ja: "11. 減量[げんりょう]、有酸素[ゆうさんそ]運動[うんどう]、よく眠[ねむ]ること",
      fr: "11. Poids, exercice d'endurance et bon sommeil",
    },
    x: {
      en: "Losing weight helps: for each kilogram lost, systolic pressure can fall by about 1 mmHg. Aim for about 150 minutes a week of brisk walking or cycling. Try not to stay up late, and cut down on smoking and alcohol. On cold mornings, put on an extra layer before getting up, so a sudden temperature change does not make blood pressure jump.",
      "zh-TW": "減重有幫助：每減 1 公斤，收縮壓大約可以下降 1 mmHg。每週可以安排大約 150 分鐘的快走或騎車。盡量少熬夜，並減少抽菸和喝酒。冬天早上起床前多加一件外套，避免溫差讓血壓一下子飆高。",
      id: "Turun berat badan itu membantu: tiap turun 1 kilogram, tensi atas bisa turun sekitar 1 mmHg. Usahakan sekitar 150 menit seminggu jalan cepat atau naik sepeda. Jangan begadang, dan kurangi rokok serta alkohol. Pagi yang dingin, pakai baju tambahan sebelum bangun, biar perubahan suhu nggak bikin tensi naik mendadak.",
      ja: "体重[たいじゅう]を減[へ]らすと助[たす]かります。1 キログラム減[へ]るごとに、上[うえ]の血圧[けつあつ]は約[やく] 1 mmHg 下[さ]がることがあります。1 週間[しゅうかん]に約[やく] 150 分[ぷん]、速歩[はやある]きや自転車[じてんしゃ]をしましょう。夜更[よふ]かしを減[へ]らし、たばことお酒[さけ]も控[ひか]えましょう。寒[さむ]い朝[あさ]は、起[お]きる前[まえ]に上着[うわぎ]を 1 枚[まい]多[おお]く着[き]て、温度[おんど]の差[さ]で血圧[けつあつ]が急[きゅう]に上[あ]がらないようにしましょう。",
      fr: "Perdre du poids aide : pour chaque kilogramme perdu, la pression systolique peut baisser d'environ 1 mmHg. Visez environ 150 minutes par semaine de marche rapide ou de vélo. Évitez de vous coucher tard, et réduisez le tabac et l'alcool. Les matins froids, ajoutez une couche avant de vous lever, pour qu'un changement brusque de température ne fasse pas monter la tension d'un coup.",
    },
  },
  {
    ch: "habits", art: "bp_meds",
    t: {
      en: "12. Blood pressure medicine is not automatically for life",
      "zh-TW": "12. 降壓藥不是「一吃就一輩子停不掉」",
      id: "12. Obat tensi bukan berarti harus diminum seumur hidup",
      ja: "12. 血圧[けつあつ]の薬[くすり]は「一度[いちど]飲[の]んだらずっとやめられない」わけではない",
      fr: "12. Un médicament contre l'hypertension n'est pas forcément à vie",
    },
    x: {
      en: "Blood pressure medicine is there to take pressure off the arteries and the heart, and to lower the chance of stroke or kidney failure. It is not a life sentence. If lifestyle changes work well, your doctor can look at your home 722 record and decide whether the dose can be reduced. Do not stop on your own just because you feel fine.",
      "zh-TW": "降壓藥是幫血管和心臟減壓，降低中風和腎臟衰竭的機會，不是一吃就註定一輩子停不掉。如果生活調整得很好，醫師可以看你的居家 722 紀錄，評估能不能減藥。千萬不要因為自己覺得沒有不舒服，就自己停藥。",
      id: "Obat tekanan darah itu buat ngurangin beban di pembuluh dan jantung, dan nurunin kemungkinan stroke atau gagal ginjal. Bukan berarti kalau udah minum harus terus seumur hidup. Kalau kebiasaan hidup udah bagus, dokter bisa lihat catatan 722 di rumah dan nilai apakah dosisnya bisa dikurangi. Jangan berhenti sendiri cuma karena ngerasa nggak apa-apa.",
      ja: "血圧[けつあつ]の薬[くすり]は、血管[けっかん]と心臓[しんぞう]の負担[ふたん]を減[へ]らし、脳卒中[のうそっちゅう]や腎臓[じんぞう]が悪[わる]くなる可能性[かのうせい]を下[さ]げるためのものです。一度[いちど]飲[の]んだらずっとやめられない、という意味[いみ]ではありません。生活[せいかつ]の改善[かいぜん]がうまくいけば、お医者[いしゃ]さんが家[いえ]の 722 の記録[きろく]を見[み]て、薬[くすり]を減[へ]らせるか判断[はんだん]します。平気[へいき]だからといって、自分[じぶん]でやめないでください。",
      fr: "Les médicaments contre l'hypertension servent à soulager les artères et le cœur, et à réduire le risque d'AVC ou d'insuffisance rénale. Ce n'est pas une obligation à vie. Si les changements de mode de vie marchent bien, le médecin peut regarder votre relevé 722 à domicile et voir si la dose peut être réduite. N'arrêtez pas tout seul simplement parce que vous vous sentez bien.",
    },
  },
];
