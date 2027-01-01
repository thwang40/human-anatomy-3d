// Understanding Glaucoma & Macular Degeneration — 4 chapters, 12 steps, 5 languages.
// Medical accuracy: AAO, NEI, NHS, Taiwan Ophthalmology Society.
// Audio: zh-TW (HsiaoChen), en (Aria), ja (Nanami), fr (Denise) via Edge TTS; id via Pocket TTS.

export const EYE_UI = {
  open: {
    en: "Glaucoma & Macular Degeneration",
    "zh-TW": "青光眼與黃斑部病變",
    id: "Glaukoma & Makula",
    ja: "緑内障[りょくないしょう]と黄斑変性[おうはんへんせい]",
    fr: "Glaucome & DMLA",
  },
  title: {
    en: "Glaucoma & Macular Degeneration",
    "zh-TW": "青光眼與黃斑部病變",
    id: "Glaukoma & Degenerasi Makula",
    ja: "緑内障[りょくないしょう]と黄斑変性[おうはんへんせい]",
    fr: "Glaucome et DMLA",
  },
  chapters: {
    1: {
      en: "1. Eye as a Camera",
      "zh-TW": "1. 眼睛像一台相機",
      id: "1. Mata Kayak Kamera",
      ja: "1. 目[め]はカメラのよう",
      fr: "1. L'œil, un appareil photo",
    },
    2: {
      en: "2. Glaucoma",
      "zh-TW": "2. 青光眼：偷走視野",
      id: "2. Glaukoma",
      ja: "2. 緑内障[りょくないしょう]",
      fr: "2. Le glaucome",
    },
    3: {
      en: "3. Macular Degeneration",
      "zh-TW": "3. 黃斑部病變",
      id: "3. Degenerasi Makula",
      ja: "3. 加齢黄斑変性[かれいおうはんへんせい]",
      fr: "3. La DMLA",
    },
    4: {
      en: "4. Exams & Protection",
      "zh-TW": "4. 檢查、治療與護眼",
      id: "4. Periksa & Jaga Mata",
      ja: "4. 検査[けんさ]・治療[ちりょう]・予防[よぼう]",
      fr: "4. Examens et protection",
    },
  },
  prev: { en: "Prev", "zh-TW": "上一步", id: "Sebelumnya", ja: "前[まえ]へ", fr: "Précédent" },
  next: { en: "Next", "zh-TW": "下一步", id: "Berikutnya", ja: "次[つぎ]へ", fr: "Suivant" },
  play: { en: "Play narration", "zh-TW": "播放語音解說", id: "Putar narasi", ja: "音声[おんせい]を再生[さいせい]", fr: "Lire la narration" },
  pause: { en: "Pause", "zh-TW": "暫停", id: "Jeda", ja: "一時停止[いちじていし]", fr: "Pause" },
  show3d: { en: "Show 3D view", "zh-TW": "只看 3D", id: "Lihat 3D", ja: "3Dを見[み]る", fr: "Voir en 3D" },
  hide3d: { en: "Show diagram", "zh-TW": "顯示圖解", id: "Lihat gambar", ja: "図解[ずかい]を見[み]る", fr: "Afficher le schéma" },
  mini: { en: "3D", "zh-TW": "3D", id: "3D", ja: "3D", fr: "3D" },
  full: { en: "Details", "zh-TW": "展開", id: "Detail", ja: "詳[くわ]しく", fr: "Détails" },
  close: { en: "Close", "zh-TW": "關閉", id: "Tutup", ja: "閉[と]じる", fr: "Fermer" },
  vocab: { en: "Vocab", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Vocabulaire" },
};

export const EYE_STEPS = [
  // ---------- Chapter 1: Eye as a Camera ----------
  {
    ch: 1, art: "anatomy",
    t: {
      en: "1. How the eye works: a living camera",
      "zh-TW": "1. 眼睛像一台精密相機：光線怎麼變成畫面",
      id: "1. Mata kayak kamera: gimana cahaya jadi gambar",
      ja: "1. 目[め]はカメラのよう：光[ひかり]が映像[えいぞう]になるまで",
      fr: "1. L'œil comme un appareil photo : de la lumière à l'image",
    },
    x: {
      en: "Light enters through the clear *cornea*, passes the colored *iris* and pupil, and is focused by the *lens* onto the *retina* at the back—just like a camera's sensor. At the retina's center sits the *macula*, our sharpest spot, and the *optic nerve* acts as the cable carrying every image to the brain.",
      "zh-TW": "眼睛就像一台精密相機：光線先穿過透明的*角膜*，經過決定進光量的*虹膜*與瞳孔，再由*水晶體*對焦，投射到眼球最內層像底片或感光元件一樣的*視網膜*。視網膜正中央最清晰的小點是*黃斑部*，最後由像傳輸線一樣的*視神經*把畫面送進大腦。",
      id: "Mata kita mirip banget sama kamera. Cahaya masuk lewat *kornea* yang bening, melewati *iris* dan pupil, lalu difokusin sama *lensa* ke *retina* di belakang kayak sensor kamera. Di tengah retina ada *makula* buat lihat paling tajam, lalu *saraf optik* kirim gambar ke otak kayak kabel data.",
      ja: "目[め]はカメラによく似[に]ています。光[ひかり]は透明[とうめい]な*角膜[かくまく]*から入[はい]り、*虹彩[こうさい]*と瞳孔[どうこう]を通[とお]って、*水晶体[すいしょうたい]*でピントを合[あ]わせ、奥[おく]の*網膜[もうまく]*に届[とど]きます。網膜[もうまく]の真[ま]ん中[なか]が*黄斑部[おうはんぶ]*で、映像[えいぞう]は*視神経[ししんけい]*を通[とお]って脳[のう]へ送[おく]られます。",
      fr: "L'œil fonctionne comme un appareil photo : la lumière traverse la *cornée* transparente, passe par l'*iris* et la pupille, puis le *cristallin* la focalise sur la *rétine*, véritable capteur au fond de l'œil. Au centre se trouve la *macula*, zone la plus nette, et le *nerf optique* transmet l'image au cerveau.",
    },
  },
  {
    ch: 1, art: "pressure",
    t: {
      en: "2. Eye pressure and the drainage system",
      "zh-TW": "2. 房水與排水溝：眼壓是怎麼來的？",
      id: "2. Cairan mata dan saluran buangnya: asal tekanan mata",
      ja: "2. 房水[ぼうすい]と排水[はいすい]のしくみ：眼圧[がんあつ]とは？",
      fr: "2. La pression oculaire et le système de drainage",
    },
    x: {
      en: "Inside the front of the eye, clear *aqueous fluid* flows continuously to nourish the lens and cornea, then drains out through a tiny *drainage angle*—much like water in a sink. Normal *eye pressure* is about 10 to 21 mmHg. If the drain slows or clogs, pressure builds up and squeezes the delicate *optic nerve* at the back.",
      "zh-TW": "眼球前半部不斷分泌透明的*房水*來滋養角膜與水晶體，再從虹膜根部的*房角排水口*流出去，就像洗手台開著水龍頭同時排水。正常*眼壓*大約在 10 到 21 毫米汞柱之間；如果排水口塞住、流得太慢，壓力就會往後推，壓迫脆弱的*視神經*。",
      id: "Di bagian depan mata ada *cairan mata* bening yang terus mengalir buat kasih nutrisi, lalu keluar lewat *saluran buang* kecil, persis kayak air di wastafel. *Tekanan mata* normal itu sekitar 10 sampai 21 mmHg. Kalau salurannya mampet, tekanan naik dan bisa nekan *saraf optik* di belakang.",
      ja: "目[め]の前[まえ]の方[ほう]では、*房水[ぼうすい]*という透明[とうめい]な水[みず]が作[つく]られ、*隅角[ぐうかく]*という細[ほそ]い排水口[はいすいこう]から流[なが]れ出[で]ます。洗面台[せんめんだい]の水[みず]と排水口[はいすいこう]と同[おな]じです。正常[せいじょう]な*眼圧[がんあつ]*は 10 から 21 mmHg ほどで、排水[はいすい]が詰[つ]まると*視神経[ししんけい]*を圧迫[あっぱく]します。",
      fr: "À l'avant de l'œil, l'*humeur aqueuse* circule sans cesse puis s'évacue par un minuscule *angle de drainage*, comme l'eau d'un lavabo. La *pression oculaire* normale est d'environ 10 à 21 mmHg. Si l'évacuation ralentit ou se bloque, la pression monte et comprime le *nerf optique*.",
    },
  },
  {
    ch: 1, art: "macula_vs_periph",
    t: {
      en: "3. Sharp center vs wide side vision",
      "zh-TW": "3. 中間看細節、兩旁看寬廣：黃斑部與周邊視野",
      id: "3. Tengah buat detail, samping buat luas: makula vs tepi",
      ja: "3. 真[ま]ん中[なか]の視力[しりょく]と周囲[しゅうい]の視野[しや]",
      fr: "3. Vision centrale nette et vision périphérique large",
    },
    x: {
      en: "Your vision has two jobs. The tiny *macula* handles sharp *central vision*—reading small text, recognizing faces, and seeing rich colors. The surrounding retina provides *peripheral vision*, keeping you aware of traffic, stairs, and doorways. Glaucoma and macular degeneration each target a different part of this view.",
      "zh-TW": "我們的視覺分工非常清楚：小小的*黃斑部*負責最精細的*中心視力*，看字、認人臉、分辨顏色都靠它；外圍視網膜則負責寬廣的*周邊視野*，幫我們注意旁邊來車和台階。青光眼常先偷走旁邊，黃斑部病變則直接模糊正中間。",
      id: "Penglihatan kita punya dua tugas. *Makula* yang kecil ngurus *penglihatan tengah* buat baca tulisan, kenal wajah, dan lihat warna jelas. Retina di pinggir ngurus *penglihatan samping* biar kita sadar ada mobil atau tangga. Glaukoma biasanya ganggu pinggir dulu, sedangkan makula bikin tengah jadi kabur.",
      ja: "見[み]え方[かた]には二[ふた]つの役割[やくわり]があります。小[ちい]さな*黄斑部[おうはんぶ]*は文字[もじ]を読[よ]んだり顔[かお]を見分[みわ]けたりする*中心視力[ちゅうしんしりょく]*を担当[たんとう]し、まわりは車[くるま]や段差[だんさ]に気[き]づく*周辺視野[しゅうへんしや]*を守[まも]ります。緑内障[りょくないしょう]は端[はし]から、黄斑変性[おうはんへんせい]は真[ま]ん中[なか]から影響[えいきょう]が出[で]ます。",
      fr: "Notre vue a deux rôles : la *macula* assure la *vision centrale* fine pour lire, reconnaître les visages et distinguer les couleurs, tandis que le reste de la rétine offre la *vision périphérique* pour repérer voitures et marches. Glaucome et DMLA touchent chacun une zone différente.",
    },
  },

  // ---------- Chapter 2: Glaucoma ----------
  {
    ch: 2, art: "glaucoma_open",
    t: {
      en: "4. Open-angle glaucoma: the silent sight thief",
      "zh-TW": "4. 隅角開放型青光眼：安靜偷走視野的小偷",
      id: "4. Glaukoma sudut terbuka: pencuri penglihatan yang diam-diam",
      ja: "4. 開放隅角緑内障[かいほうぐうかくりょくないしょう]：静[しず]かに狭[せま]くなる視野[しや]",
      fr: "4. Glaucome à angle ouvert : le voleur silencieux de la vue",
    },
    x: {
      en: "The most common form, *open-angle glaucoma*, damages the *optic nerve* slowly and painlessly. It steals *peripheral vision* from the outside in, like a gradually narrowing tunnel. Because the brain cleverly fills in the missing edges and both eyes overlap, most people notice nothing until significant nerve damage has already happened.",
      "zh-TW": "最常見的*隅角開放型青光眼*幾乎不痛不癢，會悄悄傷害*視神經*，從視野最外圍慢慢往內縮，就像透過越來越窄的隧道看世界。因為兩隻眼睛會互相補位、大腦又會自動幫你把缺角填起來，很多人直到視神經受損嚴重才發覺。",
      id: "Jenis paling sering itu *glaukoma sudut terbuka*. Penyakit ini pelan-pelan rusak *saraf optik* tanpa rasa sakit, bikin *penglihatan samping* makin sempit kayak ngintip dari terowongan. Karena otak pinter banget nutupin bagian yang hilang, banyak orang nggak sadar sampai kerusakannya udah lumayan parah.",
      ja: "もっとも多い*開放隅角緑内障[かいほうぐうかくりょくないしょう]*は、痛[いた]みがなく静[しず]かに*視神経[ししんけい]*が傷[きず]つきます。*周辺視野[しゅうへんしや]*が外[そと]から狭[せま]くなり、トンネルのようになりますが、脳[のう]が欠[か]けた部分[ぶぶん]を補[おぎな]うため、早[はや]い段階[だんかい]では気[き]づきにくいのが特徴[とくちょう]です。",
      fr: "Le *glaucome à angle ouvert*, le plus fréquent, abîme le *nerf optique* lentement et sans douleur. Il grignote la *vision périphérique* comme un tunnel qui se rétrécit. Comme le cerveau comble les zones manquantes, on ne s'en rend souvent compte que très tard.",
    },
  },
  {
    ch: 2, art: "glaucoma_acute",
    t: {
      en: "5. Acute angle-closure glaucoma: an eye emergency",
      "zh-TW": "5. 急性隅角閉鎖型青光眼：立刻掛急診的警訊",
      id: "5. Glaukoma akut sudut tertutup: kondisi darurat, langsung ke IGD",
      ja: "5. 急性緑内障発作[きゅうせいりょくないしょうほっさ]：すぐ救急受診[きゅうきゅうじゅしん]が必要[ひつよう]",
      fr: "5. Glaucome aigu par fermeture de l'angle : une urgence",
    },
    x: {
      en: "If the drainage angle suddenly snaps shut, pressure spikes fast. Watch for sudden *severe eye pain*, a *red eye*, blurred vision with *rainbow halos* around lights, headache, and nausea or vomiting. It is often mistaken for a migraine or stomach upset—go to the emergency room immediately. East Asians and people with high farsightedness face higher risk.",
      "zh-TW": "如果房角排水口突然整個關死，眼壓會瞬間飆高。警訊包含：突發*劇烈眼痛*、*眼睛充血發紅*、視力模糊、看燈光出現*彩虹光暈*，還常合併頭痛、噁心嘔吐，很容易被誤當成偏頭痛或腸胃炎，必須立刻掛急診！東亞族群與高度遠視者風險較高。",
      id: "Kalau saluran buang mata mendadak ketutup rapat, tekanan langsung melonjak tinggi. Tandanya *nyeri mata hebat* mendadak, *mata merah*, pandangan kabur ada *lingkaran pelangi* di sekitar lampu, sakit kepala, mual dan muntah. Sering dikira migrain atau masuk angin, padahal harus langsung ke IGD. Risiko lebih tinggi pada orang Asia Timur dan rabun dekat tinggi.",
      ja: "排水口[はいすいこう]が急[きゅう]にふさがると眼圧[がんあつ]が一気[いっき]に上[あ]がります。急[きゅう]な*強[つよ]い目[め]の痛[いた]み*、*充血[じゅうけつ]*、光[ひかり]のまわりに*虹[にじ]の輪[わ]*が見[み]える、頭痛[ずつう]や吐[は]き気[け]が出[で]たら、片頭痛[へんずつう]と思[おも]わずすぐ救急[きゅうきゅう]へ。東[ひがし]アジアの人[ひと]や強[つよ]い遠視[えんし]の人[ひと]は注意[ちゅうい]が必要[ひつよう]です。",
      fr: "Si l'angle se ferme brusquement, la pression grimpe en flèche : *douleur oculaire intense*, *œil rouge*, vue floue avec *halos colorés* autour des lumières, maux de tête et nausées ou vomissements. Souvent confondu avec une migraine, c'est une urgence absolue. Le risque est plus élevé en Asie de l'Est et en cas de forte hypermétropie.",
    },
  },
  {
    ch: 2, art: "glaucoma_risk",
    t: {
      en: "6. Glaucoma risk factors and normal-tension glaucoma",
      "zh-TW": "6. 誰比較容易得青光眼？眼壓正常也可能中招",
      id: "6. Siapa yang berisiko? Tekanan normal juga tetap bisa kena",
      ja: "6. 緑内障[りょくないしょう]のリスクと正常眼圧緑内障[せいじょうがんあつりょくないしょう]",
      fr: "6. Facteurs de risque et glaucome à pression normale",
    },
    x: {
      en: "A normal eye-pressure reading does not rule out glaucoma: *normal-tension glaucoma* is especially common in Asia, including Taiwan, where the optic nerve is damaged even at normal pressure. Major risk factors include age over 40, *family history*, *high myopia*, long-term *steroid eye drops*, and *diabetes*.",
      "zh-TW": "量眼壓正常不代表沒事！在亞洲包括台灣，*正常眼壓型青光眼*非常常見，就算眼壓在正常範圍，視神經還是可能慢慢受損。主要危險因子包含：年過 40 歲、*家族病史*、台灣常見的*高度近視*、長期使用*類固醇眼藥水*，以及*糖尿病*。",
      id: "Tekanan mata normal belum tentu aman! Di Asia termasuk Taiwan, *glaukoma tekanan normal* sering banget terjadi, jadi saraf optik tetap bisa rusak walau angkanya normal. Faktor risiko utamanya: umur di atas 40 tahun, *riwayat keluarga*, *minus tinggi*, pakai *obat tetes steroid* lama, dan *diabetes*.",
      ja: "眼圧[がんあつ]が正常[せいじょう]でも安心[あんしん]できません。アジアや台湾[たいわん]では*正常眼圧緑内障[せいじょうがんあつりょくないしょう]*が多[おお]く、正常[せいじょう]な眼圧[がんあつ]でも視神経[ししんけい]が傷[きず]みます。40歳[さい]以上[いじょう]、*家族歴[かぞくれき]*、*強度近視[きょうどきんし]*、*ステロイド点眼薬[てんがんやく]*の長期使用[ちょうきしよう]、*糖尿病[とうにょうびょう]*が主[おも]なリスクです。",
      fr: "Une pression normale n'exclut pas le glaucome : le *glaucome à pression normale* est très fréquent en Asie et à Taïwan. Les principaux facteurs de risque sont l'âge après 40 ans, les *antécédents familiaux*, la *forte myopie*, les *collyres corticoïdes* au long cours et le *diabète*.",
    },
  },

  // ---------- Chapter 3: Macular Degeneration ----------
  {
    ch: 3, art: "amd_types",
    t: {
      en: "7. Dry vs wet macular degeneration: blurred center",
      "zh-TW": "7. 乾性與濕性黃斑部病變：正中間變扭曲模糊",
      id: "7. Makula kering vs basah: bagian tengah jadi bergelombang",
      ja: "7. 萎縮型[いしゅくがた]と滲出型[しんしゅつがた]の黄斑変性[おうはんへんせい]：真[ま]ん中[なか]がゆがむ",
      fr: "7. DMLA sèche et humide : le centre devient flou et déformé",
    },
    x: {
      en: "Age-related macular degeneration (AMD) affects the sharp center while leaving side vision intact. About 85 to 90 percent is *dry AMD*, where tiny yellow deposits called *drusen* build up slowly. *Wet AMD* grows abnormal *leaky blood vessels* under the macula and can cause fast, severe central vision loss—making straight lines look *wavy*, colors faded, or a dark smudge appear on faces.",
      "zh-TW": "老年性黃斑部病變會影響正中央視力，但旁邊視野通常還在。約 85% 到 90% 是進展較慢的*乾性*，視網膜下出現叫*隱結*的淡黃沉積物；*濕性*則長出會滲漏出血的*異常新生血管*，可能讓中心視力快速惡化，看直線變得*扭曲波浪*、顏色變淡，或看人臉正中間有一塊黑影。",
      id: "Degenerasi makula (AMD) bikin bagian tengah kabur tapi pandangan samping tetap utuh. Sekitar 85 sampai 90 persen itu *AMD kering* yang jalan pelan karena endapan *drusen*. *AMD basah* tumbuh *pembuluh darah bocor* di bawah makula dan bisa bikin tengah cepat rusak: *garis lurus jadi bergelombang*, warna pudar, atau ada bercak gelap di tengah wajah.",
      ja: "加齢黄斑変性[かれいおうはんへんせい]は周辺[しゅうへん]の視野[しや]は残[のこ]り、真[ま]ん中[なか]が見[み]えにくくなります。約[やく] 85 から 90 パーセントはゆっくり進[すす]む*萎縮型[いしゅくがた]*です。*滲出型[しんしゅつがた]*は黄斑[おうはん]の下[した]に*もろい新生血管[しんせいけっかん]*ができて急[きゅう]に悪化[あっか]し、線[せん]が*ゆがんだり*中央[ちゅうおう]が暗[くら]く見[み]えたりします。",
      fr: "La DMLA touche le centre tout en préservant la vision périphérique. Dans 85 à 90 % des cas, la *forme sèche* évolue lentement avec des dépôts appelés *drusen*. La *forme humide* crée des *vaisseaux anormaux qui fuient*, causant une baisse rapide : lignes droites *ondulées*, couleurs ternes ou tache sombre au centre.",
    },
  },
  {
    ch: 3, art: "amsler",
    t: {
      en: "8. The Amsler grid: a 30-second home self-check",
      "zh-TW": "8. 阿姆斯勒方格表：在家 30 秒自我檢查",
      id: "8. Tes kotak Amsler: cek mata sendiri di rumah tiap minggu",
      ja: "8. アムスラーグリッド：家[いえ]でできる簡単[かんたん]チェック",
      fr: "8. La grille d'Amsler : l'autotest à la maison",
    },
    x: {
      en: "Check each eye weekly with an *Amsler grid* at normal reading distance—wearing your reading glasses if you use them. Cover one eye and stare at the *center dot*, then switch eyes. If straight lines suddenly look *wavy*, broken, blurry, or any square looks missing or dark, book an eye exam right away.",
      "zh-TW": "每週在家都可以用*阿姆斯勒方格表*自我檢查：戴上平常用的老花或閱讀眼鏡，在一般看書距離遮住一隻眼，盯著正中央的*黑點*看，再換另一隻眼。如果發現直線變得*彎曲波浪*、格線斷裂模糊，或某塊變暗缺角，要盡快找眼科醫師檢查。",
      id: "Tiap minggu cek mata pakai *kotak Amsler* dari jarak baca biasa, pakai kacamata baca kalau biasa pakai. Tutup satu mata, fokus lihat *titik tengah*, habis itu ganti mata sebelahnya. Kalau garis lurus kelihatan *bergelombang*, putus, kabur, atau ada kotak yang gelap, segera periksa ke dokter mata.",
      ja: "週[しゅう]に一度[いちど]、*アムスラーグリッド*でセルフチェックしましょう。老眼鏡[ろうがんきょう]がある人[ひと]はかけて、片目[かため]をかくし真[ま]ん中[なか]の*黒[くろ]い点[てん]*を見[み]ます。もう片方[かたほう]も同[おな]じように確認[かくにん]し、線[せん]が*ゆがむ*、欠[か]ける、暗[くら]い部分[ぶぶん]があれば早[はや]めに眼科[がんか]へ。",
      fr: "Chaque semaine, testez chaque œil séparément avec une *grille d'Amsler* à distance de lecture, avec vos lunettes habituelles. Cachez un œil et fixez le *point central*, puis changez. Si des lignes semblent *ondulées*, brisées, floues ou si une zone paraît sombre, consultez vite un ophtalmologiste.",
    },
  },
  {
    ch: 3, art: "diabetic_ret",
    t: {
      en: "9. Blood sugar and the retina: diabetic retinopathy",
      "zh-TW": "9. 血糖與視網膜：別忽略糖尿病視網膜病變",
      id: "9. Gula darah dan retina: jaga mata dengan cek tahunan",
      ja: "9. 血糖[けっとう]と網膜[もうまく]：糖尿病網膜症[とうにょうびょうもうまくしょう]にも注意[ちゅうい]",
      fr: "9. Glycémie et rétine : la rétinopathie diabétique",
    },
    x: {
      en: "Long-term *high blood sugar* damages the tiny, fragile blood vessels feeding the retina—a condition called *diabetic retinopathy*. Like glaucoma, it often causes zero symptoms early on. A *yearly dilated eye exam* lets the doctor spot tiny leaks before vision drops, and keeping *blood sugar and blood pressure* steady protects your eyes every day.",
      "zh-TW": "長期*高血糖*會傷害供應視網膜的細小微血管，造成*糖尿病視網膜病變*。和青光眼一樣，早期往往毫無症狀。只要安排*每年一次散瞳眼底檢查*，醫師就能在視力受影響前發現微血管滲漏；平常把*血糖和血壓*控制穩定，就是保護眼睛最好的方法。",
      id: "*Gula darah tinggi* yang lama bisa merusak pembuluh darah halus di retina, namanya *retinopati diabetik*. Sama kayak glaukoma, awalnya sering nggak ada gejala sama sekali. Makanya penting *cek mata dilatasi setahun sekali* biar dokter bisa lihat kebocoran sejak dini, sambil tetap jaga *gula darah dan tekanan darah* stabil.",
      ja: "*高血糖[こうけっとう]*が続[つづ]くと、網膜[もうまく]の細[ほそ]い血管[けっかん]が傷[きず]つく*糖尿病網膜症[とうにょうびょうもうまくしょう]*が起[お]こります。初期[しょき]はほとんど症状[しょうじょう]がありません。*年[ねん]に一度[いちど]の散瞳眼底検査[さんどうがんていけんさ]*を受[う]け、*血糖値[けっとうち]と血圧[けつあつ]*を安定[あんてい]させることが大切[たいせつ]です。",
      fr: "Une *glycémie élevée* durable fragilise les minuscules vaisseaux de la rétine : c'est la *rétinopathie diabétique*, souvent silencieuse au début. Un *fond d'œil dilaté chaque année* permet de la dépister tôt, et bien équilibrer *glycémie et tension artérielle* protège durablement la vue.",
    },
  },

  // ---------- Chapter 4: Exams, Treatments & Protection ----------
  {
    ch: 4, art: "exams",
    t: {
      en: "10. Four key eye tests and when to get checked",
      "zh-TW": "10. 完整眼科檢查有哪些？幾歲開始要定期做？",
      id: "10. Empat tes mata penting dan kapan harus periksa",
      ja: "10. 主[おも]な眼科検査[がんかけんさ]と受診[じゅしん]の目安[めやす]",
      fr: "10. Les quatre examens clés et quand consulter",
    },
    x: {
      en: "A thorough exam checks four things: *eye pressure* (IOP), the *optic disc* shape (cup-to-disc ratio) during a *dilated fundus exam*, a *visual field test* for side vision, and an *OCT scan* that maps retina and nerve layers in seconds. After age 40, get checked every 1 to 2 years—or earlier and more often if you have risk factors.",
      "zh-TW": "完整的青光眼與黃斑部檢查包含四項：量*眼壓*、*散瞳眼底檢查*看視神經盤凹陷比例、*視野檢查*確認周邊有沒有缺損，以及幾秒鐘就能掃描視網膜與視神經厚度的 *OCT 光學斷層掃描*。滿 40 歲建議每 1 到 2 年檢查一次；若有高度近視、家族史或糖尿病等風險，應提早且更規律追蹤。",
      id: "Pemeriksaan mata lengkap biasanya cek empat hal: *tekanan mata*, bentuk *saraf optik* lewat *cek mata dilatasi*, *tes lapang pandang* buat lihat sisi pinggir, dan *scan OCT* yang foto lapisan retina dalam hitungan detik. Habis umur 40 tahun, periksa tiap 1 sampai 2 tahun, atau lebih awal kalau punya faktor risiko.",
      ja: "眼科[がんか]では主[おも]に四[よっ]つを調[しら]べます。*眼圧[がんあつ]*、*散瞳眼底検査[さんどうがんていけんさ]*での視神経[ししんけい]の形[かたち]、*視野検査[しやけんさ]*、そして網膜[もうまく]の層[そう]を数秒[すうびょう]で写[うつ]す *OCT 検査[けんさ]*です。40歳[さい]を過[す]ぎたら 1 から 2 年[ねん]に一度[いちど]、リスクがある人[ひと]はもっと早[はや]めに受[う]けましょう。",
      fr: "Un bilan complet comprend quatre volets : la *pression oculaire*, l'observation du *nerf optique* au *fond d'œil dilaté*, le *champ visuel* et un *scanner OCT* des couches rétiniennes. Après 40 ans, consultez tous les 1 à 2 ans, et plus tôt en cas de facteurs de risque.",
    },
  },
  {
    ch: 4, art: "treatments",
    t: {
      en: "11. Modern treatments: protecting the sight you have",
      "zh-TW": "11. 治療目標是守住現有視力：點藥、雷射與眼內注射",
      id: "11. Pengobatan modern: jaga penglihatan yang masih ada",
      ja: "11. 治療[ちりょう]の目的[もくてき]：今[いま]ある視力[しりょく]を守[まも]る",
      fr: "11. Traitements modernes : préserver la vue restante",
    },
    x: {
      en: "Vision already lost to glaucoma or advanced AMD cannot be restored, so early treatment to stop progression is everything. Glaucoma is managed with *daily eye drops* used faithfully, *laser therapy* such as SLT or laser iridotomy for narrow angles, or surgery. Wet AMD is treated with *anti-VEGF injections* into the eye, given on a repeat schedule—starting early gives the best chance to save central sight.",
      "zh-TW": "青光眼或晚期黃斑部病變已經流失的視力無法挽回，因此及早治療、阻止惡化是最大關鍵。青光眼主要靠每天按時點*降眼壓眼藥水*、*雷射*（例如選擇性雷射或狹窄房角雷射虹膜穿孔術）或手術控制；濕性黃斑部病變則靠定期施打眼內*抗血管新生注射*，越早開始越有機會保住中心視力。",
      id: "Penglihatan yang udah hilang nggak bisa balik lagi, jadi deteksi dini dan pengobatan rutin itu penting banget biar nggak makin parah. Glaukoma ditangani pakai *obat tetes mata harian* yang nggak boleh bolong, *laser* seperti SLT atau iridotomi, atau operasi. Untuk AMD basah, dokter kasih *suntikan anti-VEGF* di mata secara berkala, makin cepat mulai makin bagus hasilnya.",
      ja: "一度[いちど]失[うしな]われた視力[しりょく]は元[もと]に戻[もど]らないため、早[はや]く進行[しんこう]を止[と]めることが大切[たいせつ]です。緑内障[りょくないしょう]は毎日[まいにち]の*点眼薬[てんがんやく]*、*レーザー治療[ちりょう]*、手術[しゅじゅつ]で眼圧[がんあつ]を下[さ]げます。滲出型[しんしゅつがた]の黄斑変性[おうはんへんせい]には目[め]の中[なか]への*抗[こう]VEGF注射[ちゅうしゃ]*をくり返[かえ]し行[おこな]います。",
      fr: "La vision déjà perdue ne revient pas : tout l'enjeu est de stopper l'évolution tôt. Le glaucome se traite par des *collyres quotidiens* pris avec régularité, le *laser* (SLT ou iridotomie) ou la chirurgie. La DMLA humide se traite par des *injections anti-VEGF* répétées dans l'œil, d'autant plus efficaces qu'elles débutent tôt.",
    },
  },
  {
    ch: 4, art: "protect",
    t: {
      en: "12. Everyday habits that protect your eyes",
      "zh-TW": "12. 日常護眼習慣：戒菸、飲食、太陽眼鏡與規律用藥",
      id: "12. Kebiasaan harian biar mata tetap sehat",
      ja: "12. 毎日[まいにち]の目[め]のケアと予防[よぼう]",
      fr: "12. Les bons réflexes quotidiens pour protéger vos yeux",
    },
    x: {
      en: "*Stopping smoking* is the single biggest preventable step against AMD. Eat *dark leafy greens* rich in lutein and zeaxanthin plus fish, wear *UV-blocking sunglasses*, keep blood sugar and blood pressure controlled, and never skip prescribed drops. Ask a doctor before taking *AREDS2* supplements—they only help intermediate or advanced AMD. For screen comfort, try the *20-20-20 rule*, though it eases fatigue rather than preventing glaucoma or AMD.",
      "zh-TW": "*戒菸*是預防黃斑部病變最有效、也最能自己掌握的一步。平常多吃富含葉黃素與玉米黃素的*深綠色蔬菜*和魚類、外出戴防 *UV 太陽眼鏡*、控制好血糖血壓，並按時點醫師開的眼藥水。*AREDS2 保健配方*只適合中晚期黃斑部病變且需經醫師評估，不是人人都要吃；看螢幕可用 *20-20-20 法則*舒緩疲勞，但那是為了舒適，不能取代定期檢查。",
      id: "*Berhenti merokok* adalah langkah terbesar yang bisa kita kontrol buat cegah AMD. Makan banyak *sayur hijau tua* yang kaya lutein dan ikan, pakai *kacamata anti UV*, jaga gula darah dan tekanan darah, serta jangan bolong pakai obat tetes. Suplemen *AREDS2* cuma bantu AMD sedang sampai lanjut atas saran dokter, bukan buat semua orang. Aturan *20-20-20* saat lihat layar bagus buat mata nyaman, tapi bukan buat cegah glaukoma atau AMD.",
      ja: "黄斑変性[おうはんへんせい]の予防[よぼう]で一番[いちばん]大事[だいじ]なのは*禁煙[きんえん]*です。ルテインが多[おお]い*濃[こ]い緑[みどり]の野菜[やさい]*や魚[さかな]を食[た]べ、*UVカットのサングラス*を使[つか]い、血糖[けっとう]と血圧[けつあつ]を整[ととの]え、点眼薬[てんがんやく]を続[つづ]けましょう。*AREDS2* は中等度以上[ちゅうとうどいじょう]の黄斑変性[おうはんへんせい]で医師[いし]と相談[そうだん]して使[つか]います。画面[がめん]の *20-20-20 ルール*は疲[つか]れ対策[たいさく]です。",
      fr: "*Arrêter de fumer* est le levier le plus efficace contre la DMLA. Mangez des *légumes verts foncés* (lutéine) et du poisson, portez des *lunettes anti-UV*, contrôlez glycémie et tension, et suivez vos collyres. Les compléments *AREDS2* ne servent qu'aux DMLA intermédiaires ou avancées sur avis médical. La règle *20-20-20* soulage la fatigue devant les écrans, sans prévenir le glaucome ni la DMLA.",
    },
  },
];
