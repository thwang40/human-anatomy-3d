// How to Read Ultrasound (Abdomen, Shoulder & Guided PRP): 4 chapters, 12 steps, 5 languages.
// zh-TW: warm, plain everyday Taiwanese Mandarin for a non-medical reader.
// en: B2-C1 practical idiomatic health English.
// id: natural everyday spoken Indonesian (nggak, habis, biar, banget; never Anda).
// ja: N5/N4 natural spoken Japanese with [ふりがな] furigana on kanji only.
// fr: natural, clear French.

export const US_UI = {
  open: {
    en: "How to Read Ultrasound",
    "zh-TW": "看懂超音波",
    id: "Cara Baca USG",
    ja: "エコーの見方[みかた]",
    fr: "Lire une échographie",
  },
  title: {
    en: "How to Read Ultrasound",
    "zh-TW": "看懂超音波（腹部・肩膀・PRP）",
    id: "Cara Membaca USG (Perut & Bahu)",
    ja: "エコーの見方[みかた]（腹部[ふくぶ]・肩[かた]・PRP）",
    fr: "Lire une échographie",
  },
  chapters: {
    basics: {
      en: "1. Sound & Echoes",
      "zh-TW": "1. 聲波回音原理",
      id: "1. Cara Kerja USG",
      ja: "1. 超音波[ちょうおんぱ]のしくみ",
      fr: "1. Principes",
    },
    abdomen: {
      en: "2. Abdomen Scan",
      "zh-TW": "2. 腹部常見重點",
      id: "2. USG Perut",
      ja: "2. おなか（肝臓[かんぞう]・胆[たん]のう）",
      fr: "2. Abdomen",
    },
    shoulder: {
      en: "3. Shoulder Scan",
      "zh-TW": "3. 肩膀肌腱檢查",
      id: "3. USG Bahu",
      ja: "3. 肩[かた]と腱[けん]",
      fr: "3. Épaule",
    },
    prp: {
      en: "4. Guided PRP & Reports",
      "zh-TW": "4. PRP導引與報告",
      id: "4. PRP & Hasil",
      ja: "4. PRP注射[ちゅうしゃ]と選[えら]び方[かた]",
      fr: "4. PRP et bilan",
    },
  },
  play: { en: "Play narration", "zh-TW": "播放語音解說", id: "Putar narasi", ja: "音声[おんせい]を再生[さいせい]", fr: "Lire la narration" },
  pause: { en: "Pause", "zh-TW": "暫停", id: "Jeda", ja: "一時停止[いちじていし]", fr: "Pause" },
  prev: { en: "Previous", "zh-TW": "上一步", id: "Sebelumnya", ja: "前[まえ]へ", fr: "Précédent" },
  next: { en: "Next", "zh-TW": "下一步", id: "Berikutnya", ja: "次[つぎ]へ", fr: "Suivant" },
  close: { en: "Close", "zh-TW": "關閉", id: "Tutup", ja: "閉[と]じる", fr: "Fermer" },
  show3d: { en: "Focus 3D view", "zh-TW": "展開 3D 部位", id: "Lihat 3D", ja: "3Dを見[み]る", fr: "Voir la 3D" },
  hide3d: { en: "Show scan diagram", "zh-TW": "顯示超音波圖解", id: "Tampilkan gambar", ja: "図解[ずかい]を表示[ひょうじ]", fr: "Afficher le schéma" },
};

export const US_STEPS = [
  // ===================== CHAPTER 1: HOW ULTRASOUND WORKS =====================
  {
    ch: "basics",
    art: "us_sonar",
    t: {
      en: "1. Sound-wave echoes, zero radiation, and why gel is needed",
      "zh-TW": "1. 聲波回音、完全零輻射，還有為什麼要塗冰涼凝膠",
      id: "1. Pakai gema suara, nol radiasi, dan kenapa harus pakai gel",
      ja: "1. 音[おと]の反射[はんしゃ]で撮[と]る！放射線[ほうしゃせん]ゼロとゼリーの理由[りゆう]",
      fr: "1. Échos sonores, zéro radiation et rôle du gel",
    },
    x: {
      en: "Ultrasound works just like a submarine's sonar or a bat listening for echoes: a handheld *probe* sends gentle high-frequency sound waves into your body and turns the returning echoes into a live picture, with *zero radiation*. The cool *gel* is not medicine—it simply pushes out the tiny layer of air between the probe and your skin, because air bounces sound waves straight back.",
      "zh-TW": "超音波就像潛水艇的聲納或蝙蝠發聲聽回音：探頭送出人耳聽不見的高頻聲波，電腦把反彈回來的回音即時畫成影像，*完全沒有輻射*，孕婦也能安心做。塗那層冰涼的*凝膠*不是藥，而是要把探頭和皮膚之間的微小空氣趕走——因為空氣會把聲波全部彈回來，什麼都看不到。",
      id: "USG itu kerjanya kayak sonar kapal selam atau kelelawar yang dengerin gema: alat *probe* kirim gelombang suara halus ke badan, lalu pantulannya dibikin jadi gambar langsung, *nol radiasi* sama sekali. *Gel* dingin yang dioles bukan obat, tapi buat ngusir lapisan udara tipis di kulit, soalnya udara langsung mantulin balik gelombang suara.",
      ja: "超音波[ちょうおんぱ]（エコー）は、コウモリが音[おと]のはね返[かえ]りでまわりを知[し]るのと同じしくみで、*放射線[ほうしゃせん]はゼロ*です。ぬる冷[つめ]たい*ゼリー*は薬[くすり]ではなく、機械[きかい]と皮膚[ひふ]のあいだの空気[くうき]をなくして、音[おと]をきれいにとどけるために使[つか]います。",
      fr: "L'échographie fonctionne comme le sonar d'un sous-marin : la *sonde* envoie des ondes sonores et transforme leurs échos en image en direct, avec *zéro radiation*. Le *gel* froid chasse la fine couche d'air sur la peau, car l'air bloque totalement les ultrasons.",
    },
  },
  {
    ch: "basics",
    art: "us_shades",
    t: {
      en: "2. Black, gray, bright white, and the telltale dark shadow",
      "zh-TW": "2. 純黑、灰色、亮白，加上硬東西後面的「黑影」",
      id: "2. Hitam, abu, putih terang, plus bayangan gelap di belakangnya",
      ja: "2. 黒[くろ]・灰色[はいいろ]・白[しろ]、そして硬[かた]いものの「黒[くろ]い影[かげ]」",
      fr: "2. Noir, gris, blanc vif et l'ombre acoustique",
    },
    x: {
      en: "Remember three simple shades. *Pure black* means clear liquid—such as a cyst, the gallbladder, blood vessels, or joint fluid—because sound glides straight through with no echo. *Speckled gray* is soft tissue like liver, muscle, or tendon. *Bright white* with a dark streak behind it—called an *acoustic shadow*—means something hard like bone, a gallstone, or calcium blocked the sound.",
      "zh-TW": "看懂超音波只要記住三種顏色：*純黑*代表清澈液體（像水泡、膽囊、血管、關節積水），聲波直接穿過不反彈；*灰色顆粒*是軟組織（肝臟、肌肉、肌腱）；*亮白*且後面拖著一條暗暗的尾巴（叫*聲影*），就代表骨頭、結石或鈣化等硬東西把聲波全擋住了。",
      id: "Cukup inget tiga warna ini. *Hitam polos* itu cairan kayak kista, kantung empedu, pembuluh darah, atau cairan sendi, karena suara langsung lewat. *Abu-abu berbintik* itu jaringan lunak kayak hati, otot, atau urat tendon. *Putih terang* yang di belakangnya ada garis gelap panjang itu benda keras kayak tulang, batu empedu, atau kapur yang nahan suara.",
      ja: "色[いろ]は三[みっ]つだけ覚[おぼ]えれば大丈夫[だいじょうぶ]です。*まっ黒[くろ]*は水[みず]や液体[えきたい]（のう胞[ほう]や関節[かんせつ]の水[みず]）、*ざらっとした灰色[はいいろ]*は肝臓[かんぞう]や筋肉[きんにく]・腱[けん]です。*強[つよ]い白[しろ]*のうしろに*黒[くろ]い影[かげ]*が伸びていれば、骨[ほね]や石[いし]など硬[かた]いもののサインです。",
      fr: "Retenez trois teintes. Le *noir pur* montre un liquide clair (kyste, vésicule, épanchement). Le *gris granuleux* correspond aux tissus mous (foie, muscle, tendon). Un *blanc vif* suivi d'une bande sombre—l'*ombre acoustique*—signale un obstacle dur : os, calcul ou calcification.",
    },
  },
  {
    ch: "basics",
    art: "us_doppler",
    t: {
      en: "3. Color Doppler shows flow direction, not arteries versus veins",
      "zh-TW": "3. 彩色都卜勒的紅與藍：看血流方向，不是分動脈靜脈",
      id: "3. Warna merah-biru Doppler nunjukkin arah aliran darah",
      ja: "3. カラーの赤[あか]と青[あお]は、血[ち]が流[なが]れる向[む]きを表[あらわ]す",
      fr: "3. Le Doppler couleur montre le sens du flux sanguin",
    },
    x: {
      en: "When the screen lights up in *red and blue*, that is *Color Doppler* tracking moving blood. A common surprise: red does not automatically mean artery, and blue does not mean vein. *Red* simply means blood is flowing *toward* the probe, and *blue* means flowing *away*. Doctors use it to check inflammation, see if a lump has blood supply, and steer safely clear of vessels during an injection.",
      "zh-TW": "當螢幕突然跳出*紅色和藍色*，那就是追蹤血流的「*彩色都卜勒*」。很多人會誤會紅是動脈、藍是靜脈，其實不是！*紅色*代表血流「*朝向探頭*」，*藍色*代表「*遠離探頭*」。醫師常用它看發炎處有沒有充血、確認腫塊血流，或在打針時避開血管。",
      id: "Kalau layar tiba-tiba nyala *merah dan biru*, itu *Doppler warna* buat lihat aliran darah. Yang sering bikin kaget, merah nggak selalu arteri dan biru nggak selalu vena. *Merah* artinya darah mengalir *mendekat* ke alat, *biru* artinya *menjauh*. Dokter pakai ini buat cek radang, aliran darah benjolan, dan ngehindarin pembuluh darah pas nyuntik.",
      ja: "画面[がめん]に*赤[あか]と青[あお]*が出[で]るのは、血液[けつえき]の流[なが]れを見[み]るカラー表示[ひょうじ]です。動脈[どうみゃく]と静脈[じょうみゃく]ではなく、*赤[あか]*は機械[きかい]に*近[ちか]づく流[なが]れ*、*青[あお]*は*遠[とお]ざかる流[なが]れ*を示[しめ]します。炎症[えんしょう]の確認[かくにん]や、注射[ちゅうしゃ]で血管[けっかん]をさけるのに役立[やくだ]ちます。",
      fr: "Quand l'écran s'illumine en *rouge et bleu*, c'est le *Doppler couleur*. Le rouge ne veut pas dire artère : *rouge* signifie que le sang se rapproche de la sonde, *bleu* qu'il s'en éloigne. Cela aide à repérer une inflammation ou à éviter un vaisseau lors d'une injection.",
    },
  },

  // ===================== CHAPTER 2: ABDOMINAL ULTRASOUND =====================
  {
    ch: "abdomen",
    art: "us_liver",
    t: {
      en: "4. Normal liver versus fatty liver: why doctors say 'bright liver'",
      "zh-TW": "4. 正常肝臟 vs 脂肪肝：為什麼醫師說肝看起來「亮亮的」",
      id: "4. Hati normal vs perlemakan hati: kenapa kelihatan lebih terang",
      ja: "4. 正常[せいじょう]な肝臓[かんぞう]と脂肪肝[しぼうかん]：なぜ白[しろ]っぽく見[み]える？",
      fr: "4. Foie normal vs foie gras : pourquoi le foie paraît brillant",
    },
    x: {
      en: "A healthy *liver* looks like smooth, even medium gray—roughly the same brightness as the *right kidney* sitting right beside it. In *fatty liver*, tiny fat droplets scatter extra sound waves, making the whole liver look noticeably *brighter white* than the kidney while the deeper back part fades darker. It is very common and often reversible with diet and regular exercise.",
      "zh-TW": "健康的*肝臟*看起來是均勻細緻的中灰色，亮度跟緊貼在旁邊的*右腎*差不多。如果有*脂肪肝*，肝細胞裡堆滿微小油脂，會讓聲波一直反彈，整片肝臟會比旁邊腎臟*明顯亮白一階*，深處則變暗變模糊——這就是健檢醫師常說肝看起來「*亮亮的*」。",
      id: "Hati yang sehat kelihatan abu-abu halus dan rata, terangnya hampir sama kayak *ginjal kanan* di sebelahnya. Kalau ada *perlemakan hati*, butiran lemak bikin banyak pantulan suara, jadi seluruh hati kelihatan *jauh lebih terang* dibanding ginjal, terus bagian belakangnya agak redup. Ini sering banget ketemu dan biasanya bisa membaik lewat pola makan sama olahraga.",
      ja: "元気[げんき]な*肝臓[かんぞう]*はなめらかな灰色[はいいろ]で、となりの*腎臓[じんぞう]*とだいたい同じ明[あか]るさです。*脂肪肝[しぼうかん]*になると脂肪[しぼう]が音[おと]を強[つよ]くはね返[かえ]すため、肝臓[かんぞう]全体[ぜんたい]が腎臓[じんぞう]より*白[しろ]く明[あか]るく*うつります。",
      fr: "Un *foie* sain présente un gris moyen homogène, proche de celui du *rein droit* voisin. En cas de *stéatose* (foie gras), les gouttelettes de graisse renvoient plus d'échos : le foie paraît nettement *plus blanc et brillant* que le rein, tandis que le fond s'assombrit.",
    },
  },
  {
    ch: "abdomen",
    art: "us_gallbladder",
    t: {
      en: "5. Gallstones versus polyps: shadow and rolling tell them apart",
      "zh-TW": "5. 膽結石 vs 膽瘜肉：看有沒有「黑影」跟翻身會不會滾",
      id: "5. Batu empedu vs polip: beda di bayangan dan gerak pas miring",
      ja: "5. 胆石[たんせき]とポリープ：黒[くろ]い影[かげ]と、体[からだ]を傾[かたむ]けたときの動[うご]き",
      fr: "5. Calculs biliaires vs polypes : ombre et mobilité",
    },
    x: {
      en: "After fasting, your *gallbladder* is full of bile and looks like a clean black pear. A *gallstone* shows up as a *bright white pebble* casting a crisp *dark shadow* straight down behind it—and when you roll onto your side, the stone rolls with gravity. A *gallbladder polyp*, by contrast, stays stuck to the wall without moving and usually casts no shadow.",
      "zh-TW": "空腹檢查時，裝滿膽汁的*膽囊*像一顆乾淨的黑色小梨子。*膽結石*在裡面是*亮白小石頭*，後面拖著一道筆直的*黑影*，請你側躺翻身時石頭會跟著往下滾。相對地，*膽瘜肉*是長在膽囊內壁上的小肉芽，翻身時黏著不動，後面通常也沒有黑影。",
      id: "Pas puasa, *kantung empedu* penuh cairan dan kelihatan kayak buah pir hitam bersih. *Batu empedu* tampak kayak *kerikil putih terang* dengan *bayangan hitam* lurus di belakangnya, dan kalau kamu miring badan, batunya ikut bergeser. Beda sama *polip* yang nempel di dinding, nggak gerak, dan biasanya nggak ada bayangan gelap.",
      ja: "空腹[くうふく]のときの*胆[たん]のう*は黒[くろ]い袋[ふくろ]のように見[み]えます。*胆石[たんせき]*は白[しろ]く光[ひか]ってうしろに*黒[くろ]い影[かげ]*ができ、体[からだ]を横[よこ]に向[む]けるとコロッと動[うご]きます。*ポリープ*は壁[かべ]にくっついて動[うご]かず、影[かげ]もほとんど出[で]ません。",
      fr: "À jeun, la *vésicule biliaire* forme une poire noire. Un *calcul* apparaît comme un *caillou blanc vif* projetant une *ombre noire*, et il roule quand vous changez de côté. Un *polype*, lui, reste collé à la paroi sans ombre derrière.",
    },
  },
  {
    ch: "abdomen",
    art: "us_cyst_kidney",
    t: {
      en: "6. Simple cysts and checking the kidneys",
      "zh-TW": "6. 單純水泡（囊腫）與腎臟檢查：黑圓球後面反而更亮",
      id: "6. Kista air sederhana dan cek ginjal di layar USG",
      ja: "6. のう胞[ほう]（水[みず]ぶくろ）と腎臓[じんぞう]のチェック",
      fr: "6. Kystes simples et examen des reins",
    },
    x: {
      en: "Hearing you have a *cyst* in your liver or kidney can sound alarming, yet a *simple cyst* is just a harmless water balloon: a smooth, round *pure-black circle* with a slightly *brighter glow* behind it because sound passes through water so effortlessly. On the *kidneys*, ultrasound also checks for bright white *kidney stones* or dark trapped urine from a blocked tube.",
      "zh-TW": "健檢報告看到肝或腎有「*囊腫*」常讓人嚇一跳，其實單純囊腫就是無害的小水泡：在螢幕上是一顆邊界很圓滑的*純黑圓球*，因為聲波穿過水太輕鬆，球後面反而會*特別亮一塊*（多半良性定期追蹤即可）。看*腎臟*時，醫師也會順便檢查有沒有亮白*腎結石*或尿路塞住造成的黑色積水。",
      id: "Denger kata *kista* di hati atau ginjal memang suka bikin kaget, padahal *kista sederhana* itu cuma kayak balon air kecil yang jinak: bulat rapi, *hitam polos*, dan bagian belakangnya malah agak lebih terang karena suara gampang banget lewat air. Di *ginjal*, USG juga cek apakah ada *batu putih* atau penumpukan cairan gelap.",
      ja: "肝臓[かんぞう]や腎臓[じんぞう]の「*のう胞[ほう]*」と聞[き]くと驚[おどろ]きますが、多[おお]くは水[みず]のたまった良性[りょうせい]の袋[ふくろ]です。くっきりした*黒[くろ]い丸[まる]*に見[み]え、うしろが少し明[あか]るくなります。*腎臓[じんぞう]*では白[しろ]い*結石[けっせつ]*や尿[にょう]のたまりも確認[かくにん]します。",
      fr: "Un *kyste simple* du foie ou du rein ressemble à un petit ballon d'eau bénin : un *cercle noir net*, souvent plus clair juste derrière. Sur les *reins*, l'échographie recherche aussi un *calcul blanc* ou une poche sombre d'urine retenue.",
    },
  },

  // ===================== CHAPTER 3: SHOULDER ULTRASOUND =====================
  {
    ch: "shoulder",
    art: "us_sh_layers",
    t: {
      en: "7. Shoulder ultrasound layers: skin, deltoid, rotator cuff, and bone",
      "zh-TW": "7. 肩膀超音波從上到下看四層：皮膚、三角肌、旋轉肌腱、骨頭弧線",
      id: "7. Lapisan USG bahu dari atas ke bawah: otot, tendon, sampai tulang",
      ja: "7. 肩[かた]エコーの4つの層[そう]：筋肉[きんにく]・回転[かいてん]筋[きん]腱[けん]・骨[ほね]のライン",
      fr: "7. Les couches de l'épaule : peau, deltoïde, coiffe et os",
    },
    x: {
      en: "For the *shoulder*, doctors switch to a flat, high-frequency *linear probe* that gives razor-sharp rectangular images of shallow tendons. Reading from top to bottom, you see *skin and fat*, the thick *deltoid muscle*, the smooth bright-gray *rotator cuff tendon* (especially the *supraspinatus*, shaped like a bird's beak), and finally the *bright white curved rim* of the upper arm bone (*humeral head*) at the bottom.",
      "zh-TW": "照*肩膀*時，醫師會換成高頻率平頭的「*線性探頭*」，畫面變成超細緻的長方形。從螢幕最上面往下看，依序是：表層*皮膚脂肪* → 厚厚的*三角肌* → 像整齊鳥喙形狀的*旋轉肌腱*（最常受傷的是棘上肌） → 最底下彎成一道超亮的*白色骨頭弧線*（肱骨頭），骨頭底下全黑因為聲波穿不過去。",
      id: "Buat cek *bahu*, dokter ganti ke *probe lurus* frekuensi tinggi biar gambarnya tajam berbentuk kotak. Dari atas ke bawah urutannya: *kulit dan lemak*, *otot deltoid*, terus *urat tendon bahu* (rotator cuff) yang terang dan rapi kayak paruh burung, lalu paling bawah ada *garis putih melengkung* yang itu permukaan *tulang lengan atas*.",
      ja: "*肩[かた]*を診[み]るときは、表面[ひょうめん]がくっきり見[み]える平[たい]らな機械[きかい]を使[つか]います。上[うえ]から順[じゅん]に、皮膚[ひふ]・*三角筋[さんかくきん]*・鳥[とり]のくちばしのような*腱板[けんばん]*（回転[かいてん]筋[きん]の腱[けん]）、いちばん下[した]に*上腕骨[じょうわんこつ]*の*明[あか]るい白[しろ]いカーブ*がうつります。",
      fr: "Pour l'*épaule*, on utilise une *sonde linéaire* haute fréquence donnant une image rectangulaire très fine. De haut en bas : peau et graisse, muscle *deltoïde*, *tendon de la coiffe des rotateurs* (en bec d'oiseau), puis l'*arc blanc vif* de la tête de l'humérus en bas.",
    },
  },
  {
    ch: "shoulder",
    art: "us_sh_tear",
    t: {
      en: "8. Spotting tendonitis, rotator cuff tears, and bursa fluid",
      "zh-TW": "8. 旋轉肌腱發炎、撕裂與滑囊積水長怎樣？",
      id: "8. Bedain radang tendon, robekan, sama cairan di bantalan bahu",
      ja: "8. 腱[けん]の炎症[えんしょう]・断裂[だんれつ]・水[みず]たまり（滑液包[かつえきほう]）の見え方[みえかた]",
      fr: "8. Repérer tendinite, déchirure et épanchement de la bourse",
    },
    x: {
      en: "A healthy tendon looks like neatly combed, bright silver-gray *fibers*. With *tendonitis* (inflammation), the tendon swells thicker and looks darker and patchy. A *partial or full-thickness tear* shows up as a distinct *black fluid-filled gap* interrupting the tendon right where fibers pulled apart. Just above the tendon, an inflamed *bursa* (cushion sac) fills with excess fluid and shows as a *dark black band*.",
      "zh-TW": "健康的肌腱像梳理得整整齊齊的*亮灰細絲*。如果*肌腱發炎*，整條會腫厚、顏色變暗變糊；若有*部分或全層撕裂*，會在原本整齊的肌腱裡看到一塊明顯缺口的*黑色裂縫*（裡面滲入組織液）；而肌腱正上方的避震水袋「*滑囊*」若發炎積水，會多出一條細長或膨出的*純黑水帶*。",
      id: "Tendon yang sehat kelihatan kayak *serat abu terang* yang rapi banget. Kalau *radang*, tendonnya jadi bengkak lebih tebal dan warnanya lebih gelap. Kalau *robek sebagian atau penuh*, bakal muncul *celah hitam* berisi cairan yang motong garis serat tadi. Terus di atasnya, bantalan *bursa* yang meradang bakal kelihatan kayak *pita hitam* berisi cairan.",
      ja: "元気[げんき]な腱[けん]は、白[しろ]っぽい細[ほそ]い線[せん]がきれいに並[なら]んでいます。*炎症[えんしょう]*があると厚[あつ]く暗[くら]っぽくなり、*断裂[だんれつ]*（きれめ）があると腱[けん]の中[なか]に*黒[くろ]いすき間[ま]*が見[み]えます。すぐ上[うえ]のクッション（*滑液包[かつえきほう]*）に水[みず]がたまると、*黒[くろ]い帯[おび]*が出[で]ます。",
      fr: "Un tendon sain montre des *fibres* gris clair bien alignées. Une *tendinite* l'épaissit et l'assombrit. Une *déchirure* crée une *encoche noire* remplie de liquide dans le tendon, tandis qu'une *bursite* forme une *bande noire* de liquide juste au-dessus.",
    },
  },
  {
    ch: "shoulder",
    art: "us_sh_dynamic",
    t: {
      en: "9. Tendon calcification and the live arm-raise test",
      "zh-TW": "9. 肌腱鈣化與超音波獨門絕技：「邊舉手邊即時錄影」",
      id: "9. Pengapuran di bahu dan tes angkat lengan langsung di layar",
      ja: "9. 石灰[せっかい]たまりと、腕[うで]を動[うご]かしながら見[み]るチェック",
      fr: "9. Calcifications et test dynamique en levant le bras",
    },
    x: {
      en: "*Calcific tendonitis*—calcium deposits inside the tendon—jumps out as a *blinding bright white lump* with a dark shadow right underneath it. Even better, ultrasound has one superpower neither X-ray nor MRI can match: *dynamic scanning*. The doctor watches live on screen while you lift your arm, catching the exact moment a tendon bunches up or gets pinched under the bone (*impingement*).",
      "zh-TW": "如果肩膀痛到像卡住，*鈣化性肌腱炎*在螢幕上非常明顯：肌腱裡多出一團*超亮白塊*、底下拖出一片黑影。更厲害的是，超音波有一個 X 光和核磁共振都做不到的獨門優勢——「*動態檢查*」：醫師把探頭貼著你的肩膀，請你*慢慢舉手轉動*，螢幕當場就會拍到肌腱滑動時有沒有被上方骨頭夾到（*夾擠*）。",
      id: "*Pengapuran tendon* gampang banget kelihatan: ada *gumpalan putih terang* di dalam tendon dengan bayangan hitam di bawahnya. Lebih keren lagi, USG punya kelebihan yang rontgen sama MRI nggak punya: *tes gerak langsung*. Dokter lihat layar sambil kamu angkat lengan pelan-pelan, jadi ketahuan pas di sudut mana tendonnya kejepit tulang.",
      ja: "腱[けん]の中[なか]にカルシウムがたまる*石灰[せっかい]沈着[ちんちゃく]*は、*まぶしい白[しろ]いかたまり*と下[した]の黒[くろ]い影[かげ]ではっきりわかります。さらにエコーだけの強[つよ]みとして、*腕[うで]を挙[あ]げながらリアルタイム*で腱[けん]が骨[ほね]にぶつからないか確認[かくにん]できます。",
      fr: "Une *tendinite calcifiante* saute aux yeux : un *amas blanc vif* avec une ombre dessous. Surtout, l'échographie offre un atout unique : l'*examen dynamique*. Le médecin observe en direct votre tendon glisser pendant que vous levez le bras pour repérer un *conflit* sous l'os.",
    },
  },

  // ===================== CHAPTER 4: GUIDED PRP & REPORTS =====================
  {
    ch: "prp",
    art: "us_prp_needle",
    t: {
      en: "10. Ultrasound-guided PRP: watching the bright white needle hit the exact spot",
      "zh-TW": "10. 超音波導引打 PRP：盯著亮白針頭精準送到受損肌腱",
      id: "10. Suntik PRP pakai panduan USG: jarum putih kelihatan persis masuk ke target",
      ja: "10. エコーガイド下[か]PRP注射[ちゅうしゃ]：白[しろ]い針[はり]先[さき]を見[み]ながら正確[せいかく]にとどける",
      fr: "10. Injection de PRP guidée : suivre l'aiguille blanche en direct",
    },
    x: {
      en: "*PRP* (platelet-rich plasma) concentrates healing growth factors from your own blood to help an injured tendon repair itself. With *ultrasound guidance*, the doctor never injects blindly: the metal needle shows up as a crisp, *bright white diagonal line* moving live on screen. They steer around blood vessels and nerves, guide the tip straight into the exact *tear or inflamed fibers*, and watch the PRP fluid gently spread.",
      "zh-TW": "*PRP（高濃度血小板血漿）*是抽自己的血離心出富含修復因子的部分，幫受損肌腱啟動修復。透過*超音波即時導引*，醫師完全不是憑感覺盲打：金屬針頭在螢幕上是一條超清楚的*亮白斜線*，醫師全程盯著畫面避開血管與神經，把針尖精準送到*撕裂縫或發炎點*，螢幕上還能直接看到藥液在肌腱裡慢慢擴散開來。",
      id: "*PRP* itu plasma darah kita sendiri yang kaya faktor penyembuh buat bantu perbaiki tendon yang cedera. Pakai *panduan USG*, dokter nggak nyuntik nebak-nebak: jarum logam kelihatan kayak *garis miring putih terang* yang gerak langsung di layar. Dokter ngehindarin pembuluh darah dan saraf, arahin ujung jarum pas ke titik *robekan atau radang*, lalu lihat cairannya menyebar rata.",
      ja: "*PRP*は自分[じぶん]の血液[けつえき]から修復[しゅうふく]を助[たす]ける成分[せいぶん]を集[あつ]めた注射[ちゅうしゃ]です。*エコーで見[み]ながら*打[う]つと、金属[きんぞく]の針[はり]が画面[がめん]に*白[しろ]い斜[なな]めの線[せん]*としてはっきりうつるため、血管[けっかん]や神経[しんけい]をさけて、痛[いた]んだ腱[けん]のどまんなかに正確[せいかく]にとどけられます。",
      fr: "Le *PRP* concentre les plaquettes de votre propre sang pour aider le tendon à cicatriser. Sous *guidage échographique*, l'aiguille métallique dessine une *ligne oblique blanche* nette à l'écran : le médecin évite vaisseaux et nerfs et place le PRP exactement dans la zone lésée.",
    },
  },
  {
    ch: "prp",
    art: "us_prp_heal",
    t: {
      en: "11. Tracking shoulder healing after PRP: what changes on follow-up scans",
      "zh-TW": "11. 打完 PRP 後回診追蹤：肌腱修復時超音波怎麼變？",
      id: "11. Kontrol ulang habis suntik PRP: perubahan apa yang kelihatan di USG?",
      ja: "11. PRPのあとの経過[けいか]チェック：治[なお]ってくると画面[がめん]はどう変[か]わる？",
      fr: "11. Suivre la cicatrisation du tendon après le PRP",
    },
    x: {
      en: "PRP is not an instant painkiller—tendon remodeling typically unfolds over *weeks to several months*. On follow-up ultrasound scans, encouraging signs include a previously dark *tear gap shrinking and filling in*, excess dark *bursa fluid clearing up*, and messy dark patches gradually reorganizing into smoother, *brighter-gray tendon fibers*. Combining PRP with gradual *physical therapy* gives the strongest long-term recovery.",
      "zh-TW": "PRP 不是立刻止痛的類固醇，肌腱再生通常需要*數週到數個月*慢慢重塑。回診再照超音波時，變好的訊號會很直觀：原本明顯的*黑色撕裂縫變小變淺*、上方的*黑色滑囊積水消退*，雜亂偏暗的區域慢慢重新長出比較整齊的*亮灰纖維紋路*。搭配漸進式*物理治療與肌力訓練*，修復效果最穩固。",
      id: "PRP itu bukan obat pereda nyeri instan—perbaikan tendon biasanya jalan pelan dalam *beberapa minggu sampai bulan*. Pas kontrol ulang pakai USG, tanda bagusnya kelihatan dari *celah robekan hitam yang makin kecil*, *cairan gelap* yang surut, dan pola serat yang pelan-pelan balik lebih rapi dan *abu terang*. Dibarengin *fisioterapi* bertahap, hasilnya paling mantap.",
      ja: "PRPはすぐ痛[いた]みを止[と]める薬[くすり]ではなく、*数週間[すうしゅうかん]から数[すう]か月[げつ]*かけてゆっくり腱[けん]が整[ととの]います。その後のエコーでは、*黒[くろ]いすき間[ま]が小[ちい]さくなり*、水[みず]たまりが引[ひ]いて、*明[あか]るい繊維[せんい]の線[せん]*がそろってきます。無理[むり]のないリハビリと合[あ]わせるのが大切[たいせつ]です。",
      fr: "Le PRP n'est pas un antalgique immédiat : le tendon se remodèle sur *plusieurs semaines à quelques mois*. À l'échographie de contrôle, on observe l'*encoche noire qui se comble*, le liquide qui diminue et des *fibres gris clair* mieux organisées, surtout avec la kinésithérapie.",
    },
  },
  {
    ch: "prp",
    art: "us_compare",
    t: {
      en: "12. Ultrasound vs. X-ray vs. MRI, and smart questions for your doctor",
      "zh-TW": "12. 超音波 vs X 光 vs MRI 怎麼選？看診問這三句最實用",
      id: "12. Bedanya USG, rontgen, dan MRI, plus tiga pertanyaan buat dokter",
      ja: "12. エコー・レントゲン・MRIの違[ちが]いと、先生[せんせい]に聞[き]く三[みっ]つの質問[しつもん]",
      fr: "12. Échographie, radio ou IRM : comment choisir et quoi demander",
    },
    x: {
      en: "Each scan has its sweet spot. *Ultrasound* shines for soft tissues, tendons, fluid, live motion, and guided injections with zero radiation—though sound cannot pass through thick bone or gas. *X-ray* quickly maps bones and lungs, while *MRI* reveals deep joint cartilage and complete 3D detail. Next visit, ask: Is this *inflammation, fluid, or a tear*? Should we check it *while moving*, and when should we re-scan?",
      "zh-TW": "三種檢查各有專長：*超音波*看軟組織、肌腱、積水、動態舉手與導引打針最強又無輻射，但穿不過厚骨頭和腸氣；*X 光*看骨頭全貌與肺部最快；*MRI（核磁共振）*看深層關節軟骨與完整立體結構最細。下次看報告，直接問醫師三句：這是*發炎、積水還是撕裂*？需要*動著照*確認夾擠嗎？多久後再追蹤比較？",
      id: "Tiap alat punya jagoannya sendiri. *USG* paling oke buat jaringan lunak, tendon, cairan, gerak langsung, dan panduan suntik tanpa radiasi—cuma nggak bisa nembus tulang tebal atau gas. *Rontgen* cepat buat tulang dan paru, sedangkan *MRI* lihat tulang rawan dalam secara 3D lengkap. Pas kontrol, tanya aja: ini *radang, cairan, atau robek*? Perlu cek sambil gerak, dan kapan kontrol ulang?",
      ja: "三[みっ]つの検査[けんさ]には得意[とくい]分野[ぶんや]があります。*エコー*は腱[けん]・水[みず]・動き・注射[ちゅうしゃ]の案内[あんない]に強[つよ]く放射線[ほうしゃせん]ゼロですが、厚[あつ]い骨[ほね]や空気[くうき]は通[とお]りません。*レントゲン*は骨[ほね]や肺[はい]、*MRI*は深[ふか]い軟骨[なんこつ]まで詳[くわ]しく見[み]えます。診察[しんさつ]では「*炎症[えんしょう]・水[みず]・きれめのどれですか*」「いつ再[さい]チェックしますか」と聞[き]いてみましょう。",
      fr: "Chaque examen a son point fort. L'*échographie* excelle pour les tendons, les liquides, le mouvement et les injections guidées sans radiation, mais ne traverse pas l'os épais. La *radio* montre vite os et poumons ; l'*IRM* détaille le cartilage profond en 3D. Demandez : s'agit-il d'*inflammation, de liquide ou d'une déchirure*, et quand recontrôler ?",
    },
  },
];
