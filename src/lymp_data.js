// Lymphoma (認識淋巴癌): 4 chapters, 12 steps, 5 languages.
// zh-TW: warm, plain everyday Taiwanese Mandarin for a non-medical reader.
// en: B2-C1 practical idiomatic health English.
// id: natural everyday spoken Indonesian (nggak, habis, biar, banget; never Anda).
// ja: N5/N4 natural spoken Japanese with [ふりがな] furigana on kanji only.
// fr: natural, clear French.

export const LYMP_UI = {
  open: {
    en: "Understanding Lymphoma",
    "zh-TW": "認識淋巴癌",
    id: "Kenalan sama Limfoma",
    ja: "リンパ腫[しゅ]を知[し]ろう",
    fr: "Comprendre le lymphome",
  },
  title: {
    en: "Understanding Lymphoma",
    "zh-TW": "認識淋巴癌",
    id: "Kenalan sama Limfoma",
    ja: "リンパ腫[しゅ]を知[し]ろう",
    fr: "Comprendre le lymphome",
  },
  chapters: {
    system: { en: "1. Lymph System & Lymphoma", "zh-TW": "1. 淋巴系統與淋巴癌", id: "1. Sistem Limfa & Limfoma", ja: "1. リンパとリンパ腫[しゅ]", fr: "1. Système lymphatique & lymphome" },
    signs: { en: "2. Warning Signs", "zh-TW": "2. 六大警訊怎麼分", id: "2. Tanda Peringatan", ja: "2. 注意[ちゅうい]サイン", fr: "2. Signes d'alerte" },
    stages: { en: "3. Types, Biopsy & Stages", "zh-TW": "3. 分類、切片與分期", id: "3. Jenis, Biopsi & Stadium", ja: "3. 種類[しゅるい]と検査[けんさ]", fr: "3. Types, biopsie & stades" },
    treat: { en: "4. Treatment & Outlook", "zh-TW": "4. 治療與樂觀前景", id: "4. Pengobatan & Harapan", ja: "4. 治療[ちりょう]と見通[みとお]し", fr: "4. Traitements & perspectives" },
  },
  play: { en: "Play narration", "zh-TW": "播放語音解說", id: "Putar narasi", ja: "音声[おんせい]を再生[さいせい]", fr: "Lire la narration" },
  pause: { en: "Pause", "zh-TW": "暫停", id: "Jeda", ja: "一時停止[いちじていし]", fr: "Pause" },
  prev: { en: "Previous", "zh-TW": "上一步", id: "Sebelumnya", ja: "前[まえ]へ", fr: "Précédent" },
  next: { en: "Next", "zh-TW": "下一步", id: "Berikutnya", ja: "次[つぎ]へ", fr: "Suivant" },
  close: { en: "Close", "zh-TW": "關閉", id: "Tutup", ja: "閉[と]じる", fr: "Fermer" },
  show3d: { en: "Focus 3D view", "zh-TW": "展開 3D 視角", id: "Lihat 3D", ja: "3Dを見[み]る", fr: "Voir la 3D" },
  hide3d: { en: "Show diagram", "zh-TW": "顯示動畫圖解", id: "Tampilkan gambar", ja: "図解[ずかい]を表示[ひょうじ]", fr: "Afficher le schéma" },
};

export const LYMP_STEPS = [
  // ===================== CHAPTER 1 =====================
  {
    ch: "system", art: "ly_patrol",
    t: {
      en: "1. The body's patrol network: the lymphatic system and lymph nodes",
      "zh-TW": "1. 身體的巡邏網：淋巴系統與淋巴結",
      id: "1. Jaringan patroli badan: sistem limfa dan kelenjar getah bening",
      ja: "1. 体[からだ]のパトロール網[もう]：リンパとリンパ節[せつ]",
      fr: "1. Le réseau de patrouille du corps : système lymphatique et ganglions",
    },
    x: {
      en: "The *lymphatic system* works like the body's security patrol and drainage network. Thin lymph vessels run everywhere, carrying fluid and immune cells. Along the way, *lymph nodes* in the neck, armpits, chest, belly and groin act like guard checkpoints. The *spleen* and *bone marrow* are important bases for these guard cells too.",
      "zh-TW": "*淋巴系統*就像身體的「保全巡邏隊」加上「排水網」。細細的淋巴管像全身的巡邏道路，把多餘的水分和免疫細胞帶走。沿路在脖子、腋下、胸腔、腹部和鼠蹊部的*淋巴結*，就像一個個「警衛哨站」。*脾臟*和*骨髓*也是這些警衛細胞的重要基地。",
      id: "*Sistem limfa* itu kayak tim patroli keamanan plus jaringan pembuangan air di badan. Pembuluh limfa yang kecil jalan ke seluruh badan, bawa cairan dan sel imun. Di sepanjang jalan, *kelenjar getah bening* di leher, ketiak, dada, perut, dan selangkangan itu kayak pos jaga. *Limpa* dan *sumsum tulang* juga jadi markas penting buat sel penjaga ini.",
      ja: "*リンパ*のしくみは、体[からだ]の「警備[けいび]パトロール」と「水[みず]はけ」のネットワークのようなものです。細[ほそ]いリンパ管[かん]が体[からだ]じゅうを走[はし]り、余分[よぶん]な水分[すいぶん]や免疫[めんえき]の細胞[さいぼう]を運[はこ]びます。その途中[とちゅう]にある、首[くび]、わきの下[した]、胸[むね]、お腹[なか]、足[あし]の付[つ]け根[ね]の*リンパ節[せつ]*は、警備[けいび]のチェックポイントのようなものです。*脾臓[ひぞう]*や*骨髄[こつずい]*も、この警備[けいび]の細胞[さいぼう]の大事[だいじ]な基地[きち]です。",
      fr: "Le *système lymphatique* fonctionne comme le réseau de patrouille et de drainage du corps. De fins vaisseaux lymphatiques parcourent tout le corps et transportent le liquide et les cellules immunitaires. Sur leur trajet, les *ganglions lymphatiques* du cou, des aisselles, du thorax, du ventre et de l'aine sont comme des postes de garde. La *rate* et la *moelle osseuse* sont aussi des bases importantes pour ces cellules gardiennes.",
    },
  },
  {
    ch: "system", art: "ly_what",
    t: {
      en: "2. What lymphoma is",
      "zh-TW": "2. 什麼是淋巴癌",
      id: "2. Apa itu limfoma",
      ja: "2. リンパ腫[しゅ]とは",
      fr: "2. Qu'est-ce que le lymphome",
    },
    x: {
      en: "*Lymphoma* starts when the guard cells called *lymphocytes*, whose job is to catch germs, change in an abnormal way. They begin to multiply out of control and ignore the signal to retire. As they pile up, they form growing lumps in lymph nodes or sometimes in other organs.",
      "zh-TW": "*淋巴癌*（醫學上叫淋巴癌或淋巴瘤）是原本負責抓病菌的「*淋巴球*警衛」發生了突變。它們開始失控地大量增生，也不聽「該退休」的指令，於是在淋巴結或器官裡越堆越多、越長越大。",
      id: "*Limfoma* mulai waktu sel penjaga yang namanya *limfosit*, yang tugasnya nangkap kuman, berubah jadi nggak normal. Mereka mulai berkembang biak tanpa kendali dan nggak mau berhenti. Lama-lama mereka numpuk dan bikin benjolan yang makin besar di kelenjar getah bening atau kadang di organ lain.",
      ja: "*リンパ腫[しゅ]*は、ばい菌[きん]をつかまえる役目[やくめ]の「*リンパ球[きゅう]*」という警備[けいび]の細胞[さいぼう]が、異常[いじょう]に変[か]わってしまうことから始[はじ]まります。この細胞[さいぼう]が止[と]まらずに増[ふ]え続[つづ]け、引退[いんたい]の合図[あいず]も聞[き]きません。そのため、リンパ節[せつ]やほかの臓器[ぞうき]でだんだん大[おお]きくなっていきます。",
      fr: "Le *lymphome* commence quand les cellules gardiennes appelées *lymphocytes*, chargées d'attraper les microbes, se transforment de façon anormale. Elles se multiplient sans contrôle et ignorent le signal de prendre leur retraite. En s'accumulant, elles forment des masses qui grossissent dans les ganglions ou parfois dans d'autres organes.",
    },
  },
  {
    ch: "system", art: "ly_benign",
    t: {
      en: "3. Most swollen lymph nodes are not cancer",
      "zh-TW": "3. 為什麼大多數淋巴腫大不是癌症",
      id: "3. Kebanyakan kelenjar yang bengkak bukan kanker",
      ja: "3. リンパ節[せつ]のはれの多[おお]くは、がんではない",
      fr: "3. La plupart des ganglions gonflés ne sont pas un cancer",
    },
    x: {
      en: "First, some reassurance: when you have a cold, a toothache or a sore throat, nearby lymph nodes often swell too. That simply means the guard checkpoint is busy fighting germs. Once the infection settles, the node usually shrinks back within *2–4 weeks*.",
      "zh-TW": "先讓大家安心：感冒、牙痛、喉嚨發炎的時候，附近的淋巴結也常常會腫起來。那只是警衛哨站正在「加班打仗」抓病菌的正常反應。等發炎退了，淋巴結通常在 *2–4 週*內就會慢慢消下去。",
      id: "Pertama, biar tenang dulu: waktu lagi pilek, sakit gigi, atau radang tenggorokan, kelenjar getah bening di dekatnya juga sering ikut bengkak. Itu artinya pos jaga lagi sibuk lawan kuman. Habis infeksinya reda, kelenjarnya biasanya mengecil lagi dalam *2–4 minggu*.",
      ja: "まず安心[あんしん]してください。かぜ、歯[は]の痛[いた]み、のどの炎症[えんしょう]のときも、近[ちか]くのリンパ節[せつ]がはれることがよくあります。それは、警備[けいび]のチェックポイントがばい菌[きん]と一生懸命[いっしょうけんめい]戦[たたか]っている、普通[ふつう]の反応[はんのう]です。炎症[えんしょう]がおさまると、ふつう *2〜4週間[しゅうかん]* で小[ちい]さくなります。",
      fr: "D'abord, de quoi vous rassurer : lors d'un rhume, d'un mal de dents ou d'une angine, les ganglions voisins gonflent souvent aussi. Cela veut simplement dire que le poste de garde est occupé à combattre les microbes. Une fois l'infection passée, le ganglion rétrécit généralement en *2 à 4 semaines*.",
    },
  },
  // ===================== CHAPTER 2 =====================
  {
    ch: "signs", art: "ly_six",
    t: {
      en: "4. Six warning signs people in Taiwan often talk about",
      "zh-TW": "4. 台灣常說的六大警訊：燒、腫、癢、汗、咳、瘦",
      id: "4. Enam tanda peringatan yang sering disebut",
      ja: "4. よく言[い]われる6つの注意[ちゅうい]サイン",
      fr: "4. Six signes d'alerte souvent cités",
    },
    x: {
      en: "In Taiwan, people remember six warning signs: *fever, swelling, itching, sweating, coughing and weight loss*. That means unexplained fevers that keep coming back, *painless* swollen lymph nodes, itching all over the body that lasts, night sweats that soak clothes, a cough or chest tightness that won't go away, and losing more than *10%* of body weight within six months without trying.",
      "zh-TW": "台灣常把淋巴癌的警訊記成六個字：「*燒、腫、癢、汗、咳、瘦*」。也就是莫名反覆發燒、*無痛*的淋巴結腫大、全身持續發癢、半夜盜汗到衣服濕透、持續咳嗽或胸悶，以及半年內沒有刻意減肥卻瘦了超過 *10%*。",
      id: "Ada enam tanda peringatan yang sering disebut: *demam, bengkak, gatal, keringat, batuk, dan kurus*. Artinya demam yang datang lagi tanpa sebab jelas, kelenjar getah bening bengkak tapi *nggak sakit*, gatal di seluruh badan yang terus-terusan, keringat malam sampai baju basah, batuk atau dada sesak yang nggak hilang, dan berat badan turun lebih dari *10%* dalam enam bulan padahal nggak diet.",
      ja: "注意[ちゅうい]サインとしてよく挙[あ]げられるのは、「*熱[ねつ]、はれ、かゆみ、汗[あせ]、せき、やせ*」の6つです。つまり、理由[りゆう]がわからない熱[ねつ]をくり返[かえ]す、*痛[いた]くない*リンパ節[せつ]のはれ、体[からだ]じゅうのかゆみが続[つづ]く、夜中[よなか]に服[ふく]がびしょびしょになるほどの汗[あせ]、せきや胸[むね]の苦[くる]しさが続[つづ]く、ダイエットしていないのに半年[はんとし]で体重[たいじゅう]が *10%* 以上[いじょう]減[へ]る、ということです。",
      fr: "On retient souvent six signes d'alerte : *fièvre, gonflement, démangeaisons, sueurs, toux et amaigrissement*. Autrement dit, des fièvres inexpliquées qui reviennent, des ganglions gonflés mais *indolores*, des démangeaisons sur tout le corps qui durent, des sueurs nocturnes qui trempent les vêtements, une toux ou une oppression thoracique persistante, et une perte de plus de *10 %* du poids en six mois sans régime.",
    },
  },
  {
    ch: "signs", art: "ly_compare",
    t: {
      en: "5. Telling an ordinary inflamed node from a lump to watch",
      "zh-TW": "5. 一眼分辨「普通發炎」和「要小心的腫塊」",
      id: "5. Bedain bengkak biasa dan benjolan yang perlu diwaspadai",
      ja: "5. 「普通[ふつう]の炎症[えんしょう]」と「注意[ちゅうい]したいしこり」の見分[みわ]け方[かた]",
      fr: "5. Distinguer une inflammation banale d'une masse à surveiller",
    },
    x: {
      en: "A node swollen by infection is usually fairly soft, *tender* when pressed, and moves under the fingers, and it gets smaller within *2–4 weeks*. A lymphoma lump is more often *painless*, feels firm like a rubber eraser, and keeps getting bigger. These are general clues only, so a doctor should check anything that worries you.",
      "zh-TW": "發炎造成的腫塊通常偏軟、*按了會痛*、可以滑動，而且 *2–4 週*內會變小。淋巴癌常見的腫塊則是*不痛*、摸起來像橡皮擦一樣*偏硬*，而且會*持續變大*。這些只是大概的線索，只要有擔心的腫塊，還是要請醫師檢查。",
      id: "Bengkak karena infeksi biasanya agak lunak, *sakit kalau ditekan*, bisa digerakkan, dan mengecil dalam *2–4 minggu*. Benjolan limfoma lebih sering *nggak sakit*, terasa keras kayak penghapus karet, dan terus membesar. Ini cuma petunjuk umum, jadi kalau ada benjolan yang bikin khawatir, tetap minta dokter periksa.",
      ja: "炎症[えんしょう]によるはれは、たいてい少[すこ]しやわらかく、*押[お]すと痛[いた]く*、指[ゆび]で動[うご]かすことができ、*2〜4週間[しゅうかん]* で小[ちい]さくなります。リンパ腫[しゅ]のしこりは、*痛[いた]くなく*、消しゴム[けしごむ]のように*かため*で、だんだん大[おお]きくなることが多[おお]いです。これはだいたいの目安[めやす]なので、心配[しんぱい]なしこりがあればお医者[いしゃ]さんに見[み]てもらいましょう。",
      fr: "Un ganglion gonflé par une infection est en général assez mou, *douloureux* quand on appuie, mobile sous les doigts, et il diminue en *2 à 4 semaines*. Une masse de lymphome est plus souvent *indolore*, ferme comme une gomme, et continue de grossir. Ce ne sont que des indices généraux : faites examiner par un médecin toute masse qui vous inquiète.",
    },
  },
  {
    ch: "signs", art: "ly_doctor",
    t: {
      en: "6. When to see a doctor, and which department",
      "zh-TW": "6. 什麼時候該掛號、看哪一科",
      id: "6. Kapan harus ke dokter, dan ke bagian mana",
      ja: "6. いつ、どの科[か]を受診[じゅしん]すればいい？",
      fr: "6. Quand consulter, et quel service",
    },
    x: {
      en: "See a doctor if a lump is bigger than about *2 cm*, stays for more than *2–4 weeks* without shrinking, or comes with fever, night sweats or sudden weight loss. In Taiwan, you can book the *hematology-oncology* department, or start with an ENT or family doctor who can assess it and refer you.",
      "zh-TW": "如果腫塊*超過 2 公分*、*持續超過 2–4 週*都沒消，或同時有發燒、盜汗、突然變瘦，就建議去看醫師。可以掛「*血液腫瘤科*」，或先看耳鼻喉科、家醫科，請醫師評估後再轉診。",
      id: "Pergi ke dokter kalau benjolan lebih besar dari sekitar *2 cm*, bertahan lebih dari *2–4 minggu* dan nggak mengecil, atau bareng demam, keringat malam, atau berat badan turun mendadak. Bisa langsung ke bagian *hematologi-onkologi*, atau mulai dari dokter THT atau dokter umum yang bisa nilai dan rujuk.",
      ja: "しこりが約[やく]*2 cm* より大[おお]きい、*2〜4週間[しゅうかん]* 以上[いじょう]小[ちい]さくならない、または熱[ねつ]、夜中[よなか]の汗[あせ]、急[きゅう]な体重[たいじゅう]減少[げんしょう]がいっしょにあるときは、お医者[いしゃ]さんに行[い]きましょう。*血液[けつえき]の専門[せんもん]*の科[か]でもいいですし、まず耳鼻[じび]科[か]やかかりつけ医[い]に見[み]てもらうのもいいです。",
      fr: "Consultez si une masse dépasse environ *2 cm*, reste plus de *2 à 4 semaines* sans diminuer, ou s'accompagne de fièvre, de sueurs nocturnes ou d'un amaigrissement soudain. Vous pouvez prendre rendez-vous en *hématologie-oncologie*, ou commencer par un ORL ou un médecin généraliste qui pourra l'évaluer et vous orienter.",
    },
  },
  // ===================== CHAPTER 3 =====================
  {
    ch: "stages", art: "ly_types",
    t: {
      en: "7. Two big families, and slow-growing versus fast-growing",
      "zh-TW": "7. 兩大家族與快慢節奏",
      id: "7. Dua keluarga besar, dan yang tumbuh pelan vs cepat",
      ja: "7. 2つの大[おお]きなグループと、ゆっくり型[がた]・はやい型[がた]",
      fr: "7. Deux grandes familles, formes lentes et formes rapides",
    },
    x: {
      en: "Lymphoma has two big families: *Hodgkin lymphoma*, about *10%* of cases, and *non-Hodgkin lymphoma*, about *90%*. Doctors also group them by speed: *slow-growing* (indolent) or *fast-growing* (aggressive). Surprisingly, fast-growing lymphomas often respond especially well to modern medicines, so the chance of a cure is high.",
      "zh-TW": "淋巴癌分成兩大家族：*何杰金氏淋巴癌*約占 *1 成*，*非何杰金氏淋巴癌*約占 *9 成*。臨床上也會分成「*慢長型*」和「*快長型*」。奇妙的是，快長型淋巴癌對現代藥物的反應往往特別好，治癒的機會反而很高。",
      id: "Limfoma punya dua keluarga besar: *limfoma Hodgkin*, sekitar *10%* kasus, dan *limfoma non-Hodgkin*, sekitar *90%*. Dokter juga bagi berdasarkan kecepatannya: *tumbuh pelan* atau *tumbuh cepat*. Anehnya, limfoma yang tumbuh cepat sering justru bereaksi sangat baik sama obat modern, jadi peluang sembuhnya tinggi.",
      ja: "リンパ腫[しゅ]には2つの大[おお]きなグループがあります。約[やく]*1割[わり]*の*ホジキンリンパ腫[しゅ]*と、約[やく]*9割[わり]*の*非[ひ]ホジキンリンパ腫[しゅ]*です。また、進[すす]み方[かた]で「*ゆっくり型[がた]*」と「*はやい型[がた]*」にも分[わ]けます。不思議[ふしぎ]なことに、はやい型[がた]は今[いま]の薬[くすり]がよく効[き]くことが多[おお]く、治[なお]る見込[みこ]みが高[たか]いです。",
      fr: "Le lymphome compte deux grandes familles : le *lymphome de Hodgkin*, environ *10 %* des cas, et le *lymphome non hodgkinien*, environ *90 %*. Les médecins les classent aussi selon leur vitesse : *à croissance lente* ou *à croissance rapide*. Étonnamment, les lymphomes rapides répondent souvent particulièrement bien aux médicaments modernes, et les chances de guérison sont élevées.",
    },
  },
  {
    ch: "stages", art: "ly_biopsy",
    t: {
      en: "8. How it is confirmed: a lymph node biopsy",
      "zh-TW": "8. 怎麼確診：一定要做「淋巴結切片」",
      id: "8. Cara memastikan: biopsi kelenjar getah bening",
      ja: "8. どうやって確[たし]かめる？「リンパ節[せつ]の生検[せいけん]」",
      fr: "8. Comment confirmer : la biopsie d'un ganglion",
    },
    x: {
      en: "A blood test alone cannot diagnose lymphoma. The gold standard is a *biopsy*: the doctor removes a whole swollen lymph node, or part of it, and a pathologist examines it to confirm the type. A *PET-CT* scan is then used to see where the lymphoma is in the body.",
      "zh-TW": "單靠抽血是看不出淋巴癌的。確診的黃金標準是「*淋巴結切片*」：醫師取出整顆或部分腫大的淋巴結，送病理科化驗，確認是哪一種類型。之後再搭配「*正子攝影（PET-CT）*」掃描全身，看淋巴癌分布在哪些地方。",
      id: "Cuma dari tes darah, limfoma nggak bisa dipastiin. Standar utamanya adalah *biopsi*: dokter ambil seluruh atau sebagian kelenjar getah bening yang bengkak, terus diperiksa di lab patologi buat mastiin jenisnya. Habis itu dipakai *PET-CT* buat lihat di mana aja limfomanya ada di badan.",
      ja: "血液[けつえき]検査[けんさ]だけでは、リンパ腫[しゅ]かどうかはわかりません。確[たし]かめるための一番[いちばん]大事[だいじ]な検査[けんさ]は「*リンパ節[せつ]の生検[せいけん]*」です。お医者[いしゃ]さんがはれたリンパ節[せつ]を全部[ぜんぶ]か一部[いちぶ]取[と]り出[だ]して、種類[しゅるい]を調[しら]べます。そのあと、*PET-CT* という検査[けんさ]で、体[からだ]のどこにあるかを見[み]ます。",
      fr: "Une prise de sang seule ne permet pas de diagnostiquer un lymphome. La référence est la *biopsie* : le médecin retire tout ou partie d'un ganglion gonflé, et un pathologiste l'examine pour confirmer le type. Un *TEP-scan (PET-CT)* sert ensuite à voir où se trouve le lymphome dans le corps.",
    },
  },
  {
    ch: "stages", art: "ly_stages",
    t: {
      en: "9. Understanding stages I to IV",
      "zh-TW": "9. 1 到 4 期怎麼看",
      id: "9. Cara baca stadium I sampai IV",
      ja: "9. ステージIからIVの見[み]方[かた]",
      fr: "9. Comprendre les stades I à IV",
    },
    x: {
      en: "Staging uses the *diaphragm*, the muscle between chest and belly, as a dividing line. *Stage I* is one lymph node area. *Stage II* is two or more areas on the same side of the diaphragm. *Stage III* is on both sides of the diaphragm. *Stage IV* has spread widely into organs such as the bone marrow, liver or lungs. Importantly, unlike most solid cancers, lymphoma at stage III or IV is still very often able to reach complete remission or even be cured.",
      "zh-TW": "淋巴癌分期以胸腔和腹部之間的「*橫膈膜*」當界線。*第 1 期*是只有一個淋巴區域；*第 2 期*是橫膈膜同一側有兩個以上區域；*第 3 期*是橫膈膜上下兩側都有；*第 4 期*是影響到骨髓、肝或肺等器官。重點提醒：淋巴癌不像多數實體癌症，就算是*第 3、4 期*，依然非常有機會達到完全緩解，甚至治癒。",
      id: "Stadium limfoma pakai *diafragma*, otot di antara dada dan perut, sebagai garis pembatas. *Stadium I* cuma satu area kelenjar. *Stadium II* dua area atau lebih di sisi diafragma yang sama. *Stadium III* ada di dua sisi diafragma. *Stadium IV* udah nyebar ke organ kayak sumsum tulang, hati, atau paru-paru. Yang penting, beda sama kebanyakan kanker padat, limfoma stadium III atau IV masih sangat mungkin capai remisi total atau bahkan sembuh.",
      ja: "リンパ腫[しゅ]のステージは、胸[むね]とお腹[なか]の間[あいだ]にある「*横隔膜[おうかくまく]*」を境目[さかいめ]にして考[かんが]えます。*ステージI* は1つの場所[ばしょ]だけ。*ステージII* は横隔膜[おうかくまく]の同[おな]じ側[がわ]で2つ以上[いじょう]の場所[ばしょ]。*ステージIII* は横隔膜[おうかくまく]の上下[じょうげ]両方[りょうほう]。*ステージIV* は骨髄[こつずい]、肝臓[かんぞう]、肺[はい]などの臓器[ぞうき]にも広[ひろ]がった状態[じょうたい]です。大事[だいじ]なのは、多[おお]くのほかのがんと違[ちが]って、ステージIIIやIVでも、完全[かんぜん]に落[お]ち着[つ]いたり、治[なお]ったりする見込[みこ]みが十分[じゅうぶん]あるということです。",
      fr: "La stadification utilise le *diaphragme*, le muscle entre le thorax et le ventre, comme ligne de séparation. Le *stade I* touche une seule zone ganglionnaire. Le *stade II* touche deux zones ou plus du même côté du diaphragme. Le *stade III* touche les deux côtés du diaphragme. Le *stade IV* atteint des organes comme la moelle osseuse, le foie ou les poumons. Point important : contrairement à la plupart des cancers solides, un lymphome de stade III ou IV a encore très souvent de bonnes chances d'obtenir une rémission complète, voire une guérison.",
    },
  },
  // ===================== CHAPTER 4 =====================
  {
    ch: "treat", art: "ly_target",
    t: {
      en: "10. Targeted therapy plus chemotherapy: a precise strike",
      "zh-TW": "10. 標靶＋化療：精準打擊",
      id: "10. Terapi target plus kemoterapi: serangan tepat sasaran",
      ja: "10. 分子標的薬[ぶんしひょうてきやく]＋抗[こう]がん剤[ざい]：ねらって攻撃[こうげき]",
      fr: "10. Thérapie ciblée et chimiothérapie : une frappe précise",
    },
    x: {
      en: "A common targeted medicine is a *monoclonal antibody*. It works like a *GPS* sticker that attaches to the surface of lymphoma cells, so the immune system and the medicine can find them precisely. Combined with *chemotherapy*, it clears the abnormal cells and greatly improves the chance of complete remission.",
      "zh-TW": "常見的標靶藥是「*單株抗體*」，它就像一張 *GPS* 貼紙，精準貼在淋巴癌細胞表面，讓身體的免疫系統和藥物能準確找到它們。再搭配*化療*，把異常細胞清掉，大幅提高達到完全緩解的機會。",
      id: "Obat target yang sering dipakai adalah *antibodi monoklonal*. Kerjanya kayak stiker *GPS* yang nempel di permukaan sel limfoma, biar sistem imun dan obat bisa nemuin mereka dengan tepat. Digabung sama *kemoterapi*, sel yang nggak normal dibersihkan, dan peluang remisi total jadi jauh lebih besar.",
      ja: "よく使[つか]われる標的[ひょうてき]の薬[くすり]は「*抗体[こうたい]医薬[いやく]品[ひん]*」です。リンパ腫[しゅ]の細胞[さいぼう]の表面[ひょうめん]に*GPS*のシールのようにつき、免疫[めんえき]や薬[くすり]がその細胞[さいぼう]を正確[せいかく]に見[み]つけられるようにします。*抗[こう]がん剤[ざい]*といっしょに使[つか]うと、異常[いじょう]な細胞[さいぼう]をなくし、完全[かんぜん]に落[お]ち着[つ]く見込[みこ]みが大[おお]きく上[あ]がります。",
      fr: "Un médicament ciblé courant est un *anticorps monoclonal*. Il agit comme un autocollant *GPS* qui se fixe à la surface des cellules du lymphome, pour que le système immunitaire et le traitement les trouvent précisément. Associé à la *chimiothérapie*, il élimine les cellules anormales et augmente nettement les chances de rémission complète.",
    },
  },
  {
    ch: "treat", art: "ly_watch",
    t: {
      en: "11. Watchful waiting, radiotherapy and advanced immune treatments",
      "zh-TW": "11. 觀察追蹤、放療與進階免疫治療",
      id: "11. Pantau dulu, radioterapi, dan imunoterapi lanjutan",
      ja: "11. 様子見[ようすみ]、放射線[ほうしゃせん]、新[あたら]しい免疫[めんえき]治療[ちりょう]",
      fr: "11. Surveillance, radiothérapie et immunothérapies avancées",
    },
    x: {
      en: "Some slow-growing lymphomas cause no symptoms, so doctors may simply *watch and wait* with regular check-ups. When treatment is needed, options include local *radiotherapy*, and advanced immune treatments such as *CAR-T cell therapy* or an *autologous stem cell transplant*, often for lymphoma that comes back.",
      "zh-TW": "有些慢長型淋巴癌沒有症狀，醫師可能先安排定期追蹤，和它「*和平共處*」。需要治療時，除了局部*放射線治療*，還有進階的免疫治療，例如 *CAR-T 細胞療法*或*自體幹細胞移植*，常用在淋巴癌復發的時候。",
      id: "Beberapa limfoma yang tumbuh pelan nggak bikin gejala, jadi dokter bisa pilih *pantau dulu* dengan kontrol rutin. Kalau perlu pengobatan, pilihannya ada *radioterapi* lokal, dan imunoterapi lanjutan kayak *terapi sel CAR-T* atau *transplantasi sel punca* dari badan sendiri, sering buat limfoma yang kambuh.",
      ja: "ゆっくり型[がた]のリンパ腫[しゅ]で症状[しょうじょう]がないときは、お医者[いしゃ]さんが定期的[ていきてき]に検査[けんさ]しながら*様子[ようす]を見[み]る*ことがあります。治療[ちりょう]が必要[ひつよう]なときは、部分的[ぶぶんてき]な*放射線[ほうしゃせん]治療[ちりょう]*や、*CAR-T細胞[さいぼう]療法[りょうほう]*、自分[じぶん]の*幹細胞[かんさいぼう]移植[いしょく]*などの新[あたら]しい免疫[めんえき]治療[ちりょう]もあります。",
      fr: "Certains lymphomes à croissance lente ne donnent pas de symptômes : le médecin peut alors proposer une *surveillance* avec des contrôles réguliers. Quand un traitement est nécessaire, il existe la *radiothérapie* locale, et des immunothérapies avancées comme la *thérapie cellulaire CAR-T* ou l'*autogreffe de cellules souches*, souvent en cas de rechute.",
    },
  },
  {
    ch: "treat", art: "ly_care",
    t: {
      en: "12. Daily care during treatment and a hopeful outlook",
      "zh-TW": "12. 治療期間的日常照顧與樂觀前景",
      id: "12. Perawatan harian selama pengobatan dan harapan baik",
      ja: "12. 治療中[ちりょうちゅう]の毎日[まいにち]のケアと、明[あか]るい見通[みとお]し",
      fr: "12. Vie quotidienne pendant le traitement et perspectives encourageantes",
    },
    x: {
      en: "Lymphoma is one of the cancers where treatment has improved the most, and the outlook is often good. During treatment, wash your hands often to avoid infections, and eat enough *protein* and nutritious food. After treatment, keep going to regular follow-up visits.",
      "zh-TW": "淋巴癌是所有癌症中治療進步最快、預後最好的類型之一。治療期間要注意*勤洗手*、避免感染，並補充足夠的*蛋白質*與營養。療程結束後，也要記得規律回診追蹤。",
      id: "Limfoma termasuk jenis kanker yang pengobatannya paling cepat maju, dan harapannya sering bagus. Selama pengobatan, rajin *cuci tangan* biar nggak kena infeksi, dan makan cukup *protein* serta makanan bergizi. Habis pengobatan, jangan lupa kontrol rutin.",
      ja: "リンパ腫[しゅ]は、がんの中[なか]でも治療[ちりょう]がとても進歩[しんぽ]していて、見通[みとお]しがよいことが多[おお]い病気[びょうき]です。治療中[ちりょうちゅう]は、感染[かんせん]を防[ふせ]ぐためにこまめに*手[て]を洗[あら]い*、*たんぱく質[しつ]*や栄養[えいよう]をしっかり取[と]りましょう。治療[ちりょう]が終[お]わったあとも、定期的[ていきてき]に通院[つういん]してください。",
      fr: "Le lymphome fait partie des cancers dont le traitement a le plus progressé, et les perspectives sont souvent bonnes. Pendant le traitement, *lavez-vous souvent les mains* pour éviter les infections, et mangez assez de *protéines* et d'aliments nutritifs. Après le traitement, continuez les visites de suivi régulières.",
    },
  },
];
