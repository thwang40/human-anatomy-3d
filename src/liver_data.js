// Fatty Liver & Liver Function (脂肪肝與肝功能): 4 chapters, 12 steps, 5 languages.
// zh-TW: warm, plain everyday Taiwanese Mandarin for a non-medical reader.
// en: B2-C1 practical idiomatic health English.
// id: natural everyday spoken Indonesian (nggak, habis, biar, banget; never Anda).
// ja: N5/N4 natural spoken Japanese with [ふりがな] furigana on kanji only.
// fr: natural, clear French.
// Grounded in AASLD / EASL / Taiwan Liver Disease Prevention & Treatment Research Foundation guidance.

export const LIVER_UI = {
  open: {
    en: "Fatty Liver & Liver Function",
    "zh-TW": "脂肪肝與肝功能",
    id: "Perlemakan Hati & Fungsi Hati",
    ja: "脂肪肝[しぼうかん]と肝臓[かんぞう]",
    fr: "Stéatose & fonction du foie",
  },
  title: {
    en: "Fatty Liver & Liver Function",
    "zh-TW": "脂肪肝與肝功能",
    id: "Perlemakan Hati & Fungsi Hati",
    ja: "脂肪肝[しぼうかん]と肝臓[かんぞう]の働[はたら]き",
    fr: "Stéatose hépatique et fonction du foie",
  },
  chapters: {
    liver: { en: "1. Liver & GOT/GPT", "zh-TW": "1. 肝臟與 GOT／GPT", id: "1. Hati & GOT/GPT", ja: "1. 肝臓[かんぞう]と GOT/GPT", fr: "1. Foie & GOT/GPT" },
    cause: { en: "2. How Fatty Liver Starts", "zh-TW": "2. 脂肪肝怎麼來的", id: "2. Asal Perlemakan Hati", ja: "2. 脂肪肝[しぼうかん]の原因[げんいん]", fr: "2. Origine de la stéatose" },
    progress: { en: "3. Inflammation to Cirrhosis", "zh-TW": "3. 發炎到肝硬化", id: "3. Radang sampai Sirosis", ja: "3. 炎症[えんしょう]から肝硬変[かんこうへん]", fr: "3. De l'inflammation à la cirrhose" },
    reverse: { en: "4. Reversing Fatty Liver", "zh-TW": "4. 逆轉脂肪肝", id: "4. Balikkan Perlemakan Hati", ja: "4. 脂肪肝[しぼうかん]を戻[もど]す", fr: "4. Inverser la stéatose" },
  },
  play: { en: "Play narration", "zh-TW": "播放語音解說", id: "Putar narasi", ja: "音声[おんせい]を再生[さいせい]", fr: "Lire la narration" },
  pause: { en: "Pause", "zh-TW": "暫停", id: "Jeda", ja: "一時停止[いちじていし]", fr: "Pause" },
  prev: { en: "Previous", "zh-TW": "上一步", id: "Sebelumnya", ja: "前[まえ]へ", fr: "Précédent" },
  next: { en: "Next", "zh-TW": "下一步", id: "Berikutnya", ja: "次[つぎ]へ", fr: "Suivant" },
  close: { en: "Close", "zh-TW": "關閉", id: "Tutup", ja: "閉[と]じる", fr: "Fermer" },
  show3d: { en: "Focus 3D view", "zh-TW": "展開 3D 視角", id: "Lihat 3D", ja: "3Dを見[み]る", fr: "Voir la 3D" },
  hide3d: { en: "Show diagram", "zh-TW": "顯示動畫圖解", id: "Tampilkan gambar", ja: "図解[ずかい]を表示[ひょうじ]", fr: "Afficher le schéma" },
};

export const LIVER_STEPS = [
  {
    ch: "liver", art: "lv_factory",
    t: {
      en: "1. The body's 24-hour chemical plant: what the liver does",
      "zh-TW": "1. 身體的 24 小時化工廠：肝臟在做什麼",
      id: "1. Pabrik kimia 24 jam di badan: apa kerja hati",
      ja: "1. 体[からだ]の 24 時間[じかん]化学工場[かがくこうじょう]：肝臓[かんぞう]の仕事[しごと]",
      fr: "1. L'usine chimique 24 heures du corps : le rôle du foie",
    },
    x: {
      en: "The *liver* works like a chemical plant that never closes, and like an energy warehouse. It breaks down alcohol, medicines and other substances, stores and shares out energy, and makes proteins and *bile*, which helps digest fat. The inside of the liver has no pain nerves, so early liver trouble usually does not hurt at all. That is why it is called a silent organ.",
      "zh-TW": "*肝臟*就像一座全年無休的化工廠，也像一座能量倉庫。它負責分解酒精、藥物和其他物質，儲存並分配能量，還會製造蛋白質和幫助消化脂肪的*膽汁*。肝臟內部沒有痛覺神經，所以生病初期通常完全不痛，因此被叫做「沉默的器官」。",
      id: "*Hati* itu kayak pabrik kimia yang nggak pernah tutup, sekaligus gudang energi. Hati ngurai alkohol, obat, dan zat lain, nyimpan dan bagi energi, serta bikin protein dan *empedu* yang bantu cerna lemak. Bagian dalam hati nggak punya saraf nyeri, jadi gangguan hati di awal biasanya nggak terasa sakit. Makanya hati disebut organ yang diam.",
      ja: "*肝臓[かんぞう]*は、休[やす]まず働[はたら]く化学工場[かがくこうじょう]であり、エネルギーの倉庫[そうこ]でもあります。アルコール、薬[くすり]、ほかの物質[ぶっしつ]を分解[ぶんかい]し、エネルギーをためて配[くば]り、たんぱく質[しつ]や、脂肪[しぼう]の消化[しょうか]を助[たす]ける*胆汁[たんじゅう]*を作[つく]ります。肝臓[かんぞう]の中[なか]には痛[いた]みを感[かん]じる神経[しんけい]がないので、病気[びょうき]の初[はじ]めはたいていまったく痛[いた]みません。そのため「静[しず]かな臓器[ぞうき]」と呼[よ]ばれます。",
      fr: "Le *foie* fonctionne comme une usine chimique qui ne ferme jamais, et comme un entrepôt d'énergie. Il dégrade l'alcool, les médicaments et d'autres substances, stocke et répartit l'énergie, et fabrique des protéines ainsi que la *bile*, qui aide à digérer les graisses. L'intérieur du foie n'a pas de nerfs de la douleur, donc un problème de foie au début ne fait généralement pas mal du tout. C'est pourquoi on l'appelle un organe silencieux.",
    },
  },
  {
    ch: "liver", art: "lv_gotgpt",
    t: {
      en: "2. What the red GOT (AST) and GPT (ALT) numbers mean",
      "zh-TW": "2. 健檢紅字 GOT（AST）與 GPT（ALT）是什麼",
      id: "2. Apa arti angka merah GOT (AST) dan GPT (ALT)",
      ja: "2. 健診[けんしん]の赤[あか]い数字[すうじ] GOT（AST）と GPT（ALT）とは",
      fr: "2. Que signifient les chiffres GOT (AST) et GPT (ALT)",
    },
    x: {
      en: "*GOT* and *GPT* are enzymes that normally stay inside liver cells, like workers inside a factory. A normal result is roughly under 40 U/L, though the exact cutoff differs a little between labs. When the blood number rises above that, it is like workers leaking out because liver cells are bruised or inflamed. *GPT* is more specific to the liver. *GOT* is also found in muscle and the heart, so it can rise for a short time after hard exercise.",
      "zh-TW": "*GOT* 和 *GPT* 是原本住在肝細胞裡面的酵素，就像工廠裡的工人。正常值大約低於 40 U/L，不過每個檢驗單位的標準會稍有不同。抽血看到數字超過這個範圍，就像肝細胞受傷或發炎，「工人漏出來了」。其中 *GPT* 比較專一代表肝臟；*GOT* 在肌肉和心臟裡也有，所以劇烈運動後也可能短暫升高。",
      id: "*GOT* dan *GPT* itu enzim yang biasanya tinggal di dalam sel hati, kayak pekerja di dalam pabrik. Hasil normal kira-kira di bawah 40 U/L, tapi batas pastinya sedikit beda antar lab. Kalau angka di darah naik lewat batas itu, kayak pekerja yang bocor keluar karena sel hati luka atau meradang. *GPT* lebih khusus nunjukkin hati. *GOT* juga ada di otot dan jantung, jadi bisa naik sebentar habis olahraga berat.",
      ja: "*GOT* と *GPT* は、ふだん肝細胞[かんさいぼう]の中[なか]にいる酵素[こうそ]で、工場[こうじょう]の中[なか]の作業員[さぎょういん]のようなものです。正常[せいじょう]はだいたい 40 U/L より低[ひく]いですが、正確[せいかく]な基準[きじゅん]は検査[けんさ]の施設[しせつ]で少[すこ]し違[ちが]います。血液[けつえき]の数字[すうじ]がそれより高[たか]いと、肝細胞[かんさいぼう]が傷[いた]んだり炎症[えんしょう]を起[お]こしたりして、作業員[さぎょういん]が外[そと]に漏[も]れ出[だ]したようなものです。*GPT* は肝臓[かんぞう]をよりよく表[あらわ]します。*GOT* は筋肉[きんにく]や心臓[しんぞう]にもあるので、激[はげ]しい運動[うんどう]のあとで一時的[いちじてき]に上[あ]がることがあります。",
      fr: "Les *GOT* et *GPT* sont des enzymes qui restent normalement à l'intérieur des cellules du foie, comme des ouvriers dans une usine. Un résultat normal est à peu près inférieur à 40 U/L, mais le seuil exact varie un peu selon le laboratoire. Quand le chiffre sanguin dépasse cette limite, c'est comme si des ouvriers s'échappaient parce que les cellules du foie sont abîmées ou enflammées. La *GPT* est plus spécifique du foie. La *GOT* se trouve aussi dans les muscles et le cœur, donc elle peut monter un moment après un exercice intense.",
    },
  },
  {
    ch: "liver", art: "lv_ggt",
    t: {
      en: "3. γ-GT, bilirubin, and why normal numbers do not rule out fatty liver",
      "zh-TW": "3. γ-GT、膽紅素與「數字正常不等於沒脂肪肝」",
      id: "3. γ-GT, bilirubin, dan kenapa angka normal belum tentu bebas perlemakan hati",
      ja: "3. γ-GT、ビリルビン、そして「数字[すうじ]が正常[せいじょう]でも脂肪肝[しぼうかん]がないとは限[かぎ]らない」",
      fr: "3. γ-GT, bilirubine, et pourquoi des chiffres normaux n'excluent pas une stéatose",
    },
    x: {
      en: "*γ-GT*, also called GGT, often rises with alcohol, fatty liver, or stress on the bile ducts. *Bilirubin* is a yellow pigment, and when it is high it can turn the skin and eyes yellow, which is jaundice. Here is the key point: many people with mild or moderate *fatty liver* have completely normal GOT and GPT. So a normal blood test does not rule it out. Blood tests and an abdominal *ultrasound* should be read together.",
      "zh-TW": "*γ-GT* 也叫 GGT，常和喝酒、脂肪肝或膽道受到壓力有關。*膽紅素*是一種黃色色素，太高時皮膚和眼睛可能變黃，也就是黃疸。重點是：很多輕度或中度*脂肪肝*的人，抽血 GOT、GPT 完全正常。所以抽血正常，不代表沒有脂肪肝。抽血和腹部*超音波*要一起看。",
      id: "*γ-GT*, atau GGT, sering naik karena alkohol, perlemakan hati, atau saluran empedu yang tertekan. *Bilirubin* itu pigmen kuning, dan kalau tinggi, kulit dan mata bisa jadi kuning, namanya penyakit kuning. Poin pentingnya: banyak orang dengan *perlemakan hati* ringan atau sedang punya GOT dan GPT yang normal banget. Jadi tes darah normal belum tentu bebas perlemakan hati. Tes darah dan *USG* perut sebaiknya dilihat bareng.",
      ja: "*γ-GT*（GGT）は、お酒[さけ]、脂肪肝[しぼうかん]、または胆管[たんかん]への負担[ふたん]で上[あ]がりやすいです。*ビリルビン*は黄色[きいろ]い色素[しきそ]で、高[たか]くなると皮膚[ひふ]や目[め]が黄色[きいろ]くなることがあります。これを黄疸[おうだん]といいます。大事[だいじ]なのは、軽[かる]い、または中[ちゅう]くらいの*脂肪肝[しぼうかん]*がある人[ひと]でも、GOT と GPT がまったく正常[せいじょう]なことがよくある、という点[てん]です。だから血液検査[けつえきけんさ]が正常[せいじょう]でも、脂肪肝[しぼうかん]がないとは限[かぎ]りません。血液検査[けつえきけんさ]とお腹[なか]の*超音波[ちょうおんぱ]*は、いっしょに見[み]ましょう。",
      fr: "La *γ-GT*, aussi appelée GGT, monte souvent avec l'alcool, la stéatose, ou une souffrance des voies biliaires. La *bilirubine* est un pigment jaune, et quand elle est élevée, la peau et les yeux peuvent jaunir : c'est la jaunisse. Le point clé : beaucoup de personnes avec une *stéatose* légère ou modérée ont des GOT et GPT tout à fait normaux. Un bilan sanguin normal ne l'exclut donc pas. Les analyses de sang et l'*échographie* abdominale doivent être lues ensemble.",
    },
  },
  {
    ch: "cause", art: "lv_sugar",
    t: {
      en: "4. Fatty liver is not only about greasy food: sugar and starch pile up too",
      "zh-TW": "4. 脂肪肝不只是吃太油，更是「糖和澱粉」堆出來的",
      id: "4. Perlemakan hati bukan cuma karena makanan berminyak: gula dan tepung juga numpuk",
      ja: "4. 脂肪肝[しぼうかん]は油[あぶら]っぽい食事[しょくじ]だけではない：糖[とう]とでんぷんもたまる",
      fr: "4. La stéatose ne vient pas seulement des aliments gras : le sucre et l'amidon s'accumulent aussi",
    },
    x: {
      en: "Many people think fatty liver only comes from eating fatty meat. In fact, *sugary drinks*, *fructose*, white rice, bread and late-night snacks play a big part. When there is too much sugar, the liver turns the extra into triglyceride fat and stores it, like a warehouse filling up with oil droplets. Belly fat and insulin resistance push this along too. Even slim people can get fatty liver if they carry a lot of fat around the organs.",
      "zh-TW": "很多人以為脂肪肝只是因為吃太油。其實*含糖飲料*、*果糖*、白飯、麵包和宵夜占了很大一部分。糖分太多時，肝臟會把多餘的糖轉成三酸甘油酯存起來，就像倉庫裡塞滿一滴滴的油。肚子裡的內臟脂肪和胰島素阻抗也會推波助瀾。就算是瘦子，只要內臟脂肪高，也可能有脂肪肝。",
      id: "Banyak orang kira perlemakan hati cuma karena makan daging berlemak. Padahal *minuman manis*, *fruktosa*, nasi putih, roti, dan camilan tengah malam punya peran besar. Kalau gula kebanyakan, hati ngubah kelebihan gula jadi lemak trigliserida dan nyimpannya, kayak gudang yang penuh tetesan minyak. Lemak perut dan resistensi insulin juga ikut mendorong. Orang kurus pun bisa kena perlemakan hati kalau lemak di sekitar organ dalamnya banyak.",
      ja: "脂肪肝[しぼうかん]は、脂[あぶら]の多[おお]い肉[にく]を食[た]べるからだと思[おも]う人[ひと]が多[おお]いです。でも、*甘[あま]い飲[の]み物[もの]*、*果糖[かとう]*、白[しろ]いごはん、パン、夜食[やしょく]も大[おお]きく関係[かんけい]します。糖[とう]が多[おお]すぎると、肝臓[かんぞう]は余[あま]った糖[とう]を中性脂肪[ちゅうせいしぼう]に変[か]えてためます。倉庫[そうこ]に油[あぶら]のしずくがいっぱいになるようなものです。お腹[なか]の脂肪[しぼう]やインスリンの効[き]きにくさも、これを進[すす]めます。やせている人[ひと]でも、内臓[ないぞう]のまわりの脂肪[しぼう]が多[おお]ければ脂肪肝[しぼうかん]になることがあります。",
      fr: "Beaucoup de gens pensent que la stéatose vient seulement de la viande grasse. En fait, les *boissons sucrées*, le *fructose*, le riz blanc, le pain et les grignotages tardifs jouent un grand rôle. Quand il y a trop de sucre, le foie transforme le surplus en triglycérides et le stocke, comme un entrepôt qui se remplit de gouttes d'huile. La graisse du ventre et la résistance à l'insuline aggravent aussi cela. Même une personne mince peut avoir une stéatose si elle a beaucoup de graisse autour des organes.",
    },
  },
  {
    ch: "cause", art: "lv_grades",
    t: {
      en: "5. Mild, moderate and severe fatty liver on ultrasound",
      "zh-TW": "5. 輕度、中度、重度脂肪肝怎麼分",
      id: "5. Perlemakan hati ringan, sedang, dan berat di USG",
      ja: "5. 超音波[ちょうおんぱ]で見[み]る軽度[けいど]・中等度[ちゅうとうど]・重度[じゅうど]の脂肪肝[しぼうかん]",
      fr: "5. Stéatose légère, modérée et sévère à l'échographie",
    },
    x: {
      en: "On an *ultrasound*, the more fat the liver holds, the brighter it looks. *Mild* fatty liver looks like a thin mist. *Moderate* fatty liver is brighter, and the deeper part looks a little darker. *Severe* fatty liver is so bright that the deep part is hard to see. It is especially common in people with a larger waist, or with higher blood sugar or triglycerides. But a slim person with a lot of visceral fat can have it too.",
      "zh-TW": "在*超音波*下，肝臟囤的油越多，看起來就越亮白。*輕度*脂肪肝像一層薄霧。*中度*脂肪肝變亮，而且後方會微微變暗。*重度*脂肪肝亮到深處都看不清楚。腰圍偏粗，或血糖、三酸甘油酯偏高的人特別常見。不過瘦子如果內臟脂肪高，也可能有。",
      id: "Di *USG*, makin banyak lemak di hati, makin terang kelihatannya. Perlemakan hati *ringan* kelihatan kayak kabut tipis. Yang *sedang* lebih terang, dan bagian dalamnya agak gelap. Yang *berat* terang banget sampai bagian dalam susah dilihat. Ini sering ada pada orang dengan lingkar pinggang besar, atau gula darah maupun trigliserida yang tinggi. Tapi orang kurus dengan lemak organ dalam yang banyak juga bisa kena.",
      ja: "*超音波[ちょうおんぱ]*では、肝臓[かんぞう]に油[あぶら]が多[おお]いほど、白[しろ]く明[あか]るく見[み]えます。*軽度[けいど]*の脂肪肝[しぼうかん]は、薄[うす]い霧[きり]のように見[み]えます。*中等度[ちゅうとうど]*はもっと明[あか]るくなり、奥[おく]のほうは少[すこ]し暗[くら]く見[み]えます。*重度[じゅうど]*は明[あか]るすぎて、奥[おく]が見[み]えにくくなります。ウエストが太[ふと]めの人[ひと]や、血糖[けっとう]や中性脂肪[ちゅうせいしぼう]が高[たか]めの人[ひと]に多[おお]いです。でも、やせていても内臓[ないぞう]の脂肪[しぼう]が多[おお]ければなることがあります。",
      fr: "À l'*échographie*, plus le foie contient de graisse, plus il paraît clair. Une stéatose *légère* ressemble à une brume fine. Une stéatose *modérée* est plus claire, et la partie profonde paraît un peu plus sombre. Une stéatose *sévère* est si claire que la partie profonde devient difficile à voir. C'est particulièrement fréquent chez les personnes avec un tour de taille élevé, ou une glycémie ou des triglycérides élevés. Mais une personne mince avec beaucoup de graisse viscérale peut aussi en avoir.",
    },
  },
  {
    ch: "cause", art: "lv_hepb",
    t: {
      en: "6. In Taiwan, it is also worth checking hepatitis B and C",
      "zh-TW": "6. 台灣人也要順便確認 B、C 型肝炎",
      id: "6. Di Taiwan, perlu juga cek hepatitis B dan C",
      ja: "6. 台湾[たいわん]では、B 型[がた]・C 型[がた]肝炎[かんえん]も確[たし]かめておく",
      fr: "6. À Taïwan, il faut aussi vérifier les hépatites B et C",
    },
    x: {
      en: "Besides metabolic fatty liver and alcohol, hepatitis B and hepatitis C are important causes of liver trouble in Taiwan. When a checkup finds high liver enzymes, doctors usually check whether hepatitis B or C is present. The good news is that modern medicines cure more than 95% of hepatitis C. Knowing your status helps the doctor plan the right follow-up.",
      "zh-TW": "除了代謝性脂肪肝和喝酒，B 型肝炎和 C 型肝炎也是台灣肝臟問題的重要原因。健檢發現肝指數偏高時，醫師通常會確認有沒有 B 型或 C 型肝炎。好消息是，現代藥物治療 C 型肝炎的治癒率已經超過 95%。知道自己的狀況，醫師比較能安排適合的追蹤。",
      id: "Selain perlemakan hati metabolik dan alkohol, hepatitis B dan hepatitis C juga penyebab penting masalah hati di Taiwan. Kalau hasil cek kesehatan nunjukkin enzim hati tinggi, dokter biasanya mastiin ada hepatitis B atau C atau nggak. Kabar baiknya, obat modern bisa nyembuhin lebih dari 95% hepatitis C. Tahu status sendiri bikin dokter lebih gampang atur kontrol yang pas.",
      ja: "代謝[たいしゃ]による脂肪肝[しぼうかん]やお酒[さけ]のほかに、B 型[がた]肝炎[かんえん]と C 型[がた]肝炎[かんえん]も、台湾[たいわん]では肝臓[かんぞう]の問題[もんだい]の大事[だいじ]な原因[げんいん]です。健診[けんしん]で肝臓[かんぞう]の数値[すうち]が高[たか]いと、お医者[いしゃ]さんはたいてい B 型[がた]や C 型[がた]肝炎[かんえん]があるか確[たし]かめます。よいニュースは、今[いま]の薬[くすり]で C 型[がた]肝炎[かんえん]の 95% 以上[いじょう]が治[なお]ることです。自分[じぶん]の状態[じょうたい]を知[し]っておくと、お医者[いしゃ]さんが合[あ]った経過観察[けいかかんさつ]を立[た]てやすくなります。",
      fr: "En plus de la stéatose métabolique et de l'alcool, les hépatites B et C sont des causes importantes de problèmes de foie à Taïwan. Quand un bilan trouve des enzymes du foie élevées, le médecin vérifie en général s'il y a une hépatite B ou C. La bonne nouvelle, c'est que les médicaments actuels guérissent plus de 95 % des hépatites C. Connaître son statut aide le médecin à organiser le bon suivi.",
    },
  },
  {
    ch: "progress", art: "lv_mash",
    t: {
      en: "7. Simple fatty liver vs fatty liver with inflammation",
      "zh-TW": "7. 單純脂肪肝 vs 脂肪性肝炎",
      id: "7. Perlemakan hati biasa vs perlemakan hati yang meradang",
      ja: "7. 単純[たんじゅん]な脂肪肝[しぼうかん]と、炎症[えんしょう]のある脂肪肝[しぼうかん]",
      fr: "7. Stéatose simple et stéatose avec inflammation",
    },
    x: {
      en: "When the liver is only storing fat, it has not caught fire yet. This *simple fatty liver* is fully *reversible*. If inflammation keeps going and the liver enzymes stay high again and again, it becomes *steatohepatitis*, also called MASH. At that stage, the liver can start to leave scars.",
      "zh-TW": "肝臟只是囤油的時候，還沒有發炎，這叫*單純脂肪肝*，是完全可以*逆轉*的。如果發炎一直持續，肝指數也反覆偏高，就進入*脂肪性肝炎*，也叫 MASH。到了這個階段，肝臟可能開始留下疤痕。",
      id: "Waktu hati cuma nyimpen lemak, hati belum meradang. Ini *perlemakan hati biasa*, dan masih bisa *pulih* sepenuhnya. Kalau radang terus jalan dan enzim hati bolak-balik tinggi, ini jadi *steatohepatitis*, atau MASH. Di tahap itu, hati bisa mulai ninggalin bekas luka.",
      ja: "肝臓[かんぞう]が脂肪[しぼう]をためているだけなら、まだ炎症[えんしょう]は起[お]きていません。これは*単純[たんじゅん]な脂肪肝[しぼうかん]*で、完全[かんぜん]に*元[もと]に戻[もど]せます*。炎症[えんしょう]が続[つづ]き、肝臓[かんぞう]の数値[すうち]が高[たか]い状態[じょうたい]を繰[く]り返[かえ]すと、*脂肪肝炎[しぼうかんえん]*、つまり MASH になります。この段階[だんかい]では、肝臓[かんぞう]に傷[きず]あとが残[のこ]り始[はじ]めることがあります。",
      fr: "Quand le foie ne fait que stocker de la graisse, il n'est pas encore enflammé. Cette *stéatose simple* est entièrement *réversible*. Si l'inflammation continue et que les enzymes du foie restent élevées à répétition, cela devient une *stéatohépatite*, aussi appelée MASH. À ce stade, le foie peut commencer à laisser des cicatrices.",
    },
  },
  {
    ch: "progress", art: "lv_fibrosis",
    t: {
      en: "8. How fibrosis and cirrhosis form",
      "zh-TW": "8. 纖維化與肝硬化怎麼形成",
      id: "8. Bagaimana fibrosis dan sirosis terbentuk",
      ja: "8. 線維化[せんいか]と肝硬変[かんこうへん]はどうできるか",
      fr: "8. Comment se forment la fibrose et la cirrhose",
    },
    x: {
      en: "Repeated inflammation is like skin that keeps getting hurt and forming scabs. The soft liver slowly grows hard scar tissue. This is called *fibrosis*. If it goes on for a long time, the liver becomes hard and uneven, which is *cirrhosis*. Cirrhosis also raises the risk of liver cancer. The earlier the process is slowed, the better.",
      "zh-TW": "反覆發炎，就像皮膚一直受傷、一直結痂。原本軟嫩的肝臟會慢慢長出硬的疤痕組織，這叫*纖維化*。如果拖很久，肝臟變硬、表面變得不平整，就是*肝硬化*。肝硬化也會提高肝癌的風險。越早讓這個過程慢下來越好。",
      id: "Radang yang berulang itu kayak kulit yang terus luka dan berkeropeng. Hati yang lembut pelan-pelan tumbuh jaringan parut yang keras. Ini disebut *fibrosis*. Kalau dibiarkan lama, hati jadi keras dan nggak rata, namanya *sirosis*. Sirosis juga naikin risiko kanker hati. Makin awal proses ini diperlambat, makin baik.",
      ja: "炎症[えんしょう]を繰[く]り返[かえ]すのは、皮膚[ひふ]が何度[なんど]も傷[きず]ついて、かさぶたができるようなものです。やわらかい肝臓[かんぞう]に、少[すこ]しずつ硬[かた]い傷[きず]あとができます。これを*線維化[せんいか]*といいます。長[なが]く続[つづ]くと、肝臓[かんぞう]が硬[かた]く、でこぼこになります。これが*肝硬変[かんこうへん]*です。肝硬変[かんこうへん]は、肝臓[かんぞう]のがんの危険[きけん]も高[たか]めます。この流[なが]れは、早[はや]く遅[おそ]くするほどよいです。",
      fr: "Une inflammation répétée, c'est comme une peau qui se blesse sans cesse et forme des croûtes. Le foie souple développe peu à peu un tissu cicatriciel dur. On appelle cela la *fibrose*. Si cela dure longtemps, le foie devient dur et irrégulier : c'est la *cirrhose*. La cirrhose augmente aussi le risque de cancer du foie. Plus ce processus est ralenti tôt, mieux c'est.",
    },
  },
  {
    ch: "progress", art: "lv_fib4",
    t: {
      en: "9. Tests that can catch fibrosis earlier",
      "zh-TW": "9. 哪些檢查可以早點抓出纖維化",
      id: "9. Pemeriksaan yang bisa nemuin fibrosis lebih awal",
      ja: "9. 線維化[せんいか]を早[はや]めに見[み]つける検査[けんさ]",
      fr: "9. Les examens qui peuvent repérer la fibrose plus tôt",
    },
    x: {
      en: "Besides a regular abdominal ultrasound, doctors often use a blood score called *FIB-4*, which combines age, liver enzymes and platelet count. Another option is a painless *liver stiffness scan*, which measures how firm the liver is, a bit like checking whether a fruit is soft or hard. Finding fibrosis early still leaves time to act.",
      "zh-TW": "除了一般的腹部超音波，醫師常用一個抽血算出來的指標叫 *FIB-4*，會把年齡、肝指數和血小板數量一起計算。另一種是無痛的*肝纖維化掃描*，用來量肝臟的軟硬度，有點像摸摸水果是軟還是硬。早期發現纖維化，都還來得及處理。",
      id: "Selain USG perut biasa, dokter sering pakai skor dari tes darah yang namanya *FIB-4*, yang gabungin usia, enzim hati, dan jumlah trombosit. Pilihan lain adalah *scan kekakuan hati* yang nggak sakit, buat ngukur seberapa keras hatinya, mirip ngecek buah itu lembut atau keras. Kalau fibrosis ketemu lebih awal, masih ada waktu buat bertindak.",
      ja: "普通[ふつう]のお腹[なか]の超音波[ちょうおんぱ]のほかに、お医者[いしゃ]さんは *FIB-4* という血液[けつえき]から計算[けいさん]する点数[てんすう]をよく使[つか]います。年齢[ねんれい]、肝臓[かんぞう]の数値[すうち]、血小板[けっしょうばん]の数[かず]をいっしょに計算[けいさん]します。もうひとつの方法[ほうほう]は、痛[いた]くない*肝臓[かんぞう]の硬[かた]さを測[はか]る検査[けんさ]*です。果物[くだもの]がやわらかいか硬[かた]いかを確[たし]かめるのに少[すこ]し似[に]ています。線維化[せんいか]を早[はや]く見[み]つければ、まだ対応[たいおう]する時間[じかん]があります。",
      fr: "En plus de l'échographie abdominale habituelle, les médecins utilisent souvent un score sanguin appelé *FIB-4*, qui combine l'âge, les enzymes du foie et le nombre de plaquettes. Une autre option est un *examen de la dureté du foie*, sans douleur, qui mesure si le foie est souple ou ferme, un peu comme vérifier si un fruit est mou ou dur. Repérer la fibrose tôt laisse encore le temps d'agir.",
    },
  },
  {
    ch: "reverse", art: "lv_weight",
    t: {
      en: "10. Losing 5% to 10% of body weight works better than liver pills",
      "zh-TW": "10. 減重 5% 到 10%，效果比吃保肝丸好",
      id: "10. Turun berat badan 5% sampai 10% lebih manjur daripada pil hati",
      ja: "10. 体重[たいじゅう]を 5% から 10% 減[へ]らすほうが、肝臓[かんぞう]の薬[くすり]より効果的[こうかてき]",
      fr: "10. Perdre 5 % à 10 % du poids agit mieux que des pilules pour le foie",
    },
    x: {
      en: "Studies show that losing about *5%* of body weight can clearly reduce fat in the liver. Losing *7% to 10%* can also improve inflammation and early fibrosis. A gentle pace is best, about 0.5 to 1 kilogram a week. This works better than relying on unproven liver supplements.",
      "zh-TW": "研究顯示，減去大約 *5%* 的體重，就能明顯減少肝臟裡的脂肪。減去 *7% 到 10%*，還能改善發炎和早期纖維化。速度以溫和最好，大約每週 0.5 到 1 公斤。這比依賴沒有證實效果的保肝補充品更有效。",
      id: "Penelitian nunjukkin, turun sekitar *5%* berat badan bisa ngurangin lemak di hati dengan jelas. Turun *7% sampai 10%* juga bisa memperbaiki radang dan fibrosis awal. Kecepatan yang lembut paling bagus, sekitar 0,5 sampai 1 kilogram seminggu. Ini lebih manjur daripada ngandelin suplemen hati yang belum terbukti.",
      ja: "研究[けんきゅう]では、体重[たいじゅう]を約[やく] *5%* 減[へ]らすと、肝臓[かんぞう]の脂肪[しぼう]がはっきり減[へ]ることが分[わ]かっています。*7% から 10%* 減[へ]らすと、炎症[えんしょう]や早[はや]い段階[だんかい]の線維化[せんいか]もよくなります。ペースはゆるやかがよく、1 週間[しゅうかん]に約[やく] 0.5 から 1 キログラムです。これは、効果[こうか]がはっきりしない肝臓[かんぞう]のサプリに頼[たよ]るより効果的[こうかてき]です。",
      fr: "Des études montrent que perdre environ *5 %* du poids peut nettement réduire la graisse dans le foie. Perdre *7 % à 10 %* peut aussi améliorer l'inflammation et la fibrose précoce. Un rythme doux est préférable, environ 0,5 à 1 kilogramme par semaine. C'est plus efficace que de compter sur des compléments pour le foie dont l'effet n'est pas prouvé.",
    },
  },
  {
    ch: "reverse", art: "lv_food",
    t: {
      en: "11. Cut sugary drinks and alcohol, and choose whole foods",
      "zh-TW": "11. 戒含糖飲與酒精、換原型食物",
      id: "11. Kurangi minuman manis dan alkohol, pilih makanan asli",
      ja: "11. 甘[あま]い飲[の]み物[もの]とお酒[さけ]を減[へ]らし、素材[そざい]に近[ちか]い食[た]べ物[もの]へ",
      fr: "11. Réduire les boissons sucrées et l'alcool, choisir des aliments peu transformés",
    },
    x: {
      en: "Cut back on bubble tea, juice and refined snacks, and drink as little alcohol as possible. At each meal, eat vegetables and enough protein first, reduce the starch, and swap white rice for brown rice or sweet potato. This takes pressure off the liver so it stores less fat.",
      "zh-TW": "少喝手搖飲和果汁，少吃精緻點心，酒則越少越好。每一餐先吃蔬菜和足夠的蛋白質，澱粉減量，並把白飯換成糙米或地瓜。這樣可以幫肝臟減輕負擔，少囤一些油。",
      id: "Kurangi minuman manis, jus, dan camilan olahan, dan alkohol sebaiknya sesedikit mungkin. Tiap makan, makan sayur dan protein yang cukup dulu, kurangi tepung atau nasi, dan ganti nasi putih dengan beras merah atau ubi. Ini ngurangin beban hati biar nggak numpuk lemak.",
      ja: "タピオカなどの甘[あま]い飲[の]み物[もの]、ジュース、加工[かこう]したお菓子[かし]を減[へ]らし、お酒[さけ]は少[すく]ないほどよいです。毎食[まいしょく]、野菜[やさい]と十分[じゅうぶん]なたんぱく質[しつ]を先[さき]に食[た]べ、でんぷんを減[へ]らし、白[しろ]いごはんを玄米[げんまい]やさつまいもに替[か]えましょう。こうすると肝臓[かんぞう]の負担[ふたん]が減[へ]り、脂肪[しぼう]をためにくくなります。",
      fr: "Réduisez les bubble teas, les jus et les snacks raffinés, et buvez le moins d'alcool possible. À chaque repas, mangez d'abord des légumes et assez de protéines, réduisez les féculents, et remplacez le riz blanc par du riz complet ou de la patate douce. Cela soulage le foie, qui stocke alors moins de graisse.",
    },
  },
  {
    ch: "reverse", art: "lv_follow",
    t: {
      en: "12. Exercise, skip unproven remedies, and follow up regularly",
      "zh-TW": "12. 運動、不亂吃偏方與定期追蹤",
      id: "12. Olahraga, jangan asal minum obat herbal, dan kontrol rutin",
      ja: "12. 運動[うんどう]、よく分[わ]からない民間療法[みんかんりょうほう]を避[さ]けること、定期的[ていきてき]な検査[けんさ]",
      fr: "12. Exercice, éviter les remèdes non prouvés, et suivi régulier",
    },
    x: {
      en: "Aim for about 150 minutes a week of brisk walking or cycling, plus strength training. Even before the weight drops, liver fat can start to fall. Do not take unknown herbal liver remedies, because some of them can harm the liver. Follow your doctor's advice for a blood test and an ultrasound every 6 to 12 months.",
      "zh-TW": "每週安排大約 150 分鐘的快走或騎車，再搭配肌力訓練。就算體重還沒掉下來，肝臟裡的脂肪也可能先開始減少。不要亂吃來路不明的保肝草藥，因為有些反而會傷肝。依照醫師建議，每 6 到 12 個月抽血並照超音波追蹤。",
      id: "Usahakan sekitar 150 menit seminggu jalan cepat atau naik sepeda, plus latihan kekuatan. Bahkan sebelum berat badan turun, lemak di hati bisa mulai berkurang. Jangan minum obat herbal hati yang nggak jelas asalnya, karena sebagian justru bisa nyakitin hati. Ikuti saran dokter buat tes darah dan USG tiap 6 sampai 12 bulan.",
      ja: "1 週間[しゅうかん]に約[やく] 150 分[ぷん]、速歩[はやある]きや自転車[じてんしゃ]をして、筋力[きんりょく]トレーニングも組[く]み合[あ]わせましょう。体重[たいじゅう]がまだ落[お]ちていなくても、肝臓[かんぞう]の脂肪[しぼう]は先[さき]に減[へ]り始[はじ]めることがあります。出どころのわからない肝臓[かんぞう]の漢方[かんぽう]や草[くさ]は飲[の]まないでください。かえって肝臓[かんぞう]を傷[いた]めるものもあります。お医者[いしゃ]さんの指示[しじ]に沿[そ]って、6 から 12 か月[かげつ]ごとに血液検査[けつえきけんさ]と超音波[ちょうおんぱ]を受[う]けましょう。",
      fr: "Visez environ 150 minutes par semaine de marche rapide ou de vélo, avec du renforcement musculaire. Même avant que le poids baisse, la graisse du foie peut commencer à diminuer. Ne prenez pas de remèdes à base de plantes d'origine inconnue, car certains peuvent abîmer le foie. Suivez l'avis du médecin pour une prise de sang et une échographie tous les 6 à 12 mois.",
    },
  },
];
