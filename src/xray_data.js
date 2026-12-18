// How to Read X-Rays: 4 chapters, 12 steps, 5 languages.
// zh-TW: warm, plain everyday Taiwanese Mandarin for a non-medical reader.
// en: B2-C1 practical idiomatic health English.
// id: natural everyday spoken Indonesian (nggak, habis, biar, banget; never Anda).
// ja: N5/N4 natural spoken Japanese with [ふりがな] furigana.
// fr: natural, clear French.

export const XRAY_UI = {
  open: {
    en: "How to Read X-Rays",
    "zh-TW": "看懂 X 光片",
    id: "Baca Foto Rontgen",
    ja: "レントゲンの見方[みかた]",
    fr: "Lire une radio",
  },
  title: {
    en: "How to Read X-Rays",
    "zh-TW": "看懂 X 光片",
    id: "Cara Membaca Foto Rontgen",
    ja: "レントゲン[れんとげん]の見方[みかた]",
    fr: "Lire une radiographie",
  },
  chapters: {
    basics: {
      en: "1. Black & White Logic",
      "zh-TW": "1. 黑白灰邏輯",
      id: "1. Logika Hitam-Putih",
      ja: "1. 白黒[しろくろ]のしくみ",
      fr: "1. Logique noir et blanc",
    },
    chest: {
      en: "2. Normal Chest X-Ray",
      "zh-TW": "2. 胸部4步掃描",
      id: "2. Dada Normal",
      ja: "2. 胸[むね]の4ステップ",
      fr: "2. Thorax normal",
    },
    findings: {
      en: "3. Common Chest Signs",
      "zh-TW": "3. 胸部常見異常",
      id: "3. Tanda di Paru",
      ja: "3. よくある変化[へんか]",
      fr: "3. Signes courants",
    },
    bones: {
      en: "4. Bones & Reports",
      "zh-TW": "4. 骨骼與看報告",
      id: "4. Tulang & Hasil",
      ja: "4. 骨[ほね]・関節[かんせつ]と報告[ほうこく]",
      fr: "4. Os et compte rendu",
    },
  },
  play: { en: "Play narration", "zh-TW": "播放語音解說", id: "Putar narasi", ja: "音声[おんせい]を再生[さいせい]", fr: "Lire la narration" },
  pause: { en: "Pause", "zh-TW": "暫停", id: "Jeda", ja: "一時停止[いちじていし]", fr: "Pause" },
  prev: { en: "Previous", "zh-TW": "上一步", id: "Sebelumnya", ja: "前[まえ]へ", fr: "Précédent" },
  next: { en: "Next", "zh-TW": "下一步", id: "Berikutnya", ja: "次[つぎ]へ", fr: "Suivant" },
  close: { en: "Close", "zh-TW": "關閉", id: "Tutup", ja: "閉[と]じる", fr: "Fermer" },
  show3d: { en: "Focus 3D thorax", "zh-TW": "展開 3D 胸腔", id: "Lihat 3D dada", ja: "3Dの胸[むね]を見[み]る", fr: "Voir le thorax 3D" },
  hide3d: { en: "Show diagram", "zh-TW": "顯示 X 光示意圖", id: "Tampilkan gambar", ja: "図解[ずかい]を表示[ひょうじ]", fr: "Afficher le schéma" },
};

export const XRAY_STEPS = [
  // ===================== CHAPTER 1: BLACK & WHITE LOGIC =====================
  {
    ch: "basics",
    art: "xray_shadow",
    t: {
      en: "1. An X-ray is a shadow made by passing rays",
      "zh-TW": "1. X 光其實是一張「穿透影子」",
      id: "1. Rontgen itu sebenarnya foto bayangan",
      ja: "1. レントゲンは「光[ひかり]の影[かげ]」の写真[しゃしん]",
      fr: "1. Une radio est une ombre créée par des rayons",
    },
    x: {
      en: "Think of an X-ray like shining a bright flashlight through your body onto a dark screen behind you. Wherever the rays pass straight through easily, the film turns *dark black*. Wherever dense tissue blocks the rays, it casts a *bright white shadow*.",
      "zh-TW": "把 X 光想像成拿一支超強手電筒照穿身體，後面放一塊感光底片。光線越容易穿過的地方，底片被照得越足，就會呈現*黑色*；光線被擋住越多、越穿不過去的地方，就會留下*白色影子*。",
      id: "Bayangin foto rontgen kayak senter terang yang disorot nembus badan kita ke layar di belakang. Bagian yang gampang ditembus sinar bakal kelihatan *hitam gelap*. Bagian yang padat dan nahan sinar bakal kelihatan *putih terang*.",
      ja: "レントゲンは、強[つよ]い光[ひかり]を体[からだ]に当[あ]てて、うしろの板[いた]に影[かげ]をうつす写真[しゃしん]です。光[ひかり]がすっと通[とお]る場所[ばしょ]は*黒[くろ]く*なり、かたくて光[ひかり]を止[と]める場所[ばしょ]は*白[しろ]く*うつります。",
      fr: "Imaginez une radio comme une lampe torche très puissante qui traverse votre corps vers un capteur derrière vous. Là où les rayons passent facilement, l'image devient *noire*. Là où un tissu dense les bloque, il projette une *ombre blanche*.",
    },
  },
  {
    ch: "basics",
    art: "xray_shades",
    t: {
      en: "2. Five shades of gray tell you what you are looking at",
      "zh-TW": "2. 五種黑白灰，一眼分辨是什麼東西",
      id: "2. Lima warna abu-abu bikin gampang nebak isinya",
      ja: "2. 五[いつ]つの白黒[しろくろ]で中身[なかみ]がわかる",
      fr: "2. Cinq nuances de gris pour tout reconnaître",
    },
    x: {
      en: "Radiologists sort every X-ray into *five basic shades* by density. *Pitch black* is air (lungs and bowel gas), *dark gray* is fat, and *medium gray* is muscle and fluid like the heart or liver. *Bright white* is bone or calcium, and *blinding pure white* is metal such as dental fillings, screws, or a zipper.",
      "zh-TW": "看 X 光最實用的口訣就是「五種灰階」：*純黑*是空氣（肺和腸氣），*深灰*是脂肪，*中灰*是肌肉跟液體（像心臟、肝臟）。*亮白*是骨頭或鈣化點，最*死白*發亮的則是金屬（像假牙、鋼釘或衣服拉鍊）。",
      id: "Di foto rontgen ada *lima warna utama* sesuai kepadatannya. *Hitam pekat* itu udara di paru atau perut, *abu tua* itu lemak, dan *abu sedang* itu otot atau cairan kayak jantung dan hati. *Putih terang* itu tulang, terus yang *putih banget* itu logam kayak pen, tambalan gigi, atau resleting.",
      ja: "レントゲンは*五[いつ]つの色[いろ]*で見分[みわ]けます。*まっ黒[くろ]*は空気[くうき]（肺[はい]やガス）、*こい灰色[はいいろ]*は脂肪[しぼう]、*ふつうの灰色[はいいろ]*は筋肉[きんにく]や水[みず]（心臓[しんぞう]など）です。*明[あか]るい白[しろ]*は骨[ほね]、*とても強[つよ]い白[しろ]*は金属[きんぞく]です。",
      fr: "On lit toute radio grâce à *cinq nuances*. Le *noir pur* montre l'air (poumons, gaz), le *gris foncé* la graisse, et le *gris moyen* les muscles et les liquides comme le cœur. Le *blanc vif* correspond aux os, et le *blanc éclatant* au métal comme une vis ou une fermeture éclair.",
    },
  },
  {
    ch: "basics",
    art: "xray_views",
    t: {
      en: "3. Left and right are flipped, and two angles reveal depth",
      "zh-TW": "3. 左右相反像面對朋友，正面加側面才有立體感",
      id: "3. Kiri-kanan kebalik, dan dua sudut kasih lihat kedalaman",
      ja: "3. 左右[さゆう]は逆[ぎゃく]！正面[しょうめん]と横[よこ]の二枚[にまい]で見[み]る",
      fr: "3. Droite et gauche sont inversées, deux vues donnent du relief",
    },
    x: {
      en: "Reading a chest X-ray is like standing face-to-face with a friend: the *left side of the image* is actually the patient's *right side*, so always check the L or R marker. Because a single front view flattens overlapping organs, doctors often add a *side (lateral) view* to separate the heart, lungs, and spine from front to back.",
      "zh-TW": "看片子就像面對面看著朋友：照片的*左邊其實是你的右側*，心臟通常偏在照片的右下方，先找角落的 L 或 R 標記最保險。另外，正面照會把前後器官壓疊在一起，所以醫師有時會多拍一張*側面照*，把心臟、肺和脊椎前後分開看清楚。",
      id: "Baca foto rontgen itu kayak lagi hadap-hadapan sama teman: sisi *kiri di foto* sebenarnya sisi *kanan badan kita*, jadi selalu cek tanda L atau R dulu. Karena foto depan cuma datar dan organ bisa ketumpuk, dokter sering tambah *foto samping* biar jantung, paru, sama tulang belakang kelihatan jelas depan-belakangnya.",
      ja: "写真[しゃしん]を見[み]るときは、友[とも]だちと向[む]き合[あ]うイメージです。写真[しゃしん]の*左[ひだり]*が体[からだ]の*右[みぎ]*なので、LやRのマークを確認[かくにん]します。正面[しょうめん]だけだと重[かさ]なるので、*横[よこ]からの写真[しゃしん]*で前後[ぜんご]を分[わ]けて見[み]ることもあります。",
      fr: "Lire une radio, c'est comme regarder un ami en face : le *côté gauche de l'image* est le *côté droit* du patient, d'où les repères L et R. Comme une vue de face superpose les organes, on ajoute souvent une *vue de profil* pour séparer le cœur, les poumons et la colonne.",
    },
  },

  // ===================== CHAPTER 2: NORMAL CHEST X-RAY =====================
  {
    ch: "chest",
    art: "xray_lungs",
    t: {
      en: "4. Step 1 & 2: Check the centered windpipe and dark airy lungs",
      "zh-TW": "4. 先看氣管有沒有正、兩邊肺部黑不黑",
      id: "4. Cek batang napas di tengah dan paru yang hitam rata",
      ja: "4. まっすぐな気管[きかん]と、黒[くろ]い肺[はい]をチェック",
      fr: "4. Vérifier la trachée centrée et des poumons bien noirs",
    },
    x: {
      en: "Start at the top middle: the *trachea* (windpipe) should look like a straight dark straw running right down the center. Both *lungs* should look evenly dark with delicate, tree-like vessel lines, and the two bottom outer corners—the *costophrenic angles*—should come to a crisp, sharp point.",
      "zh-TW": "拿到胸部 X 光先看最上面正中間：*氣管*要像一根筆直的黑色吸管。接著看左右兩片*肺部*，健康時裝滿空氣，應該均勻偏黑、帶著像樹枝一樣細細的血管紋路；肺底部左右最外側那兩個「*尖尖的角*」（肋膈角）也要銳利清楚。",
      id: "Mulai dari atas tengah: *saluran napas* harus kelihatan kayak sedotan hitam lurus di tengah. Kedua *paru-paru* sehat harusnya hitam merata dengan garis pembuluh halus kayak ranting pohon, dan dua sudut paling bawah di kiri-kanan harus lancip dan rapi.",
      ja: "まず上[うえ]のまんなかを見[み]ます。*気管[きかん]*が黒[くろ]いストローのようにまっすぐ下[さが]っているのが正常[せいじょう]です。左右[さゆう]の*肺[はい]*は空気[くうき]がいっぱいで均等[きんとう]に黒[くろ]く、下[した]の両端[りょうはし]の*角[かど]*がピンととがっています。",
      fr: "Commencez en haut au centre : la *trachée* forme une paille noire bien droite. Les deux *poumons* doivent être uniformément noirs avec de fines lignes vasculaires, et les deux angles tout en bas, les *culs-de-sac pleuraux*, doivent rester nets et pointus.",
    },
  },
  {
    ch: "chest",
    art: "xray_heart",
    t: {
      en: "5. Step 3: Check heart size and crisp borders",
      "zh-TW": "5. 看心臟寬度不到胸腔一半，邊緣要清楚",
      id: "5. Cek ukuran jantung nggak sampai setengah lebar dada",
      ja: "5. 心臓[しんぞう]の大[おお]きさと、くっきりした線[せん]を見[み]る",
      fr: "5. Vérifier la taille du cœur et la netteté de ses contours",
    },
    x: {
      en: "Next, look at the pale gray shadow in the lower middle: that is your *heart*. On a standard standing chest X-ray, the widest part of the heart should be *less than half (under 50%)* of the inner width of your chest, and its left and right outlines should look sharp rather than blurry.",
      "zh-TW": "接著看胸口中下方那塊偏白的影子，那就是*心臟*。一般站著拍正面照時，心臟最寬的地方應該*不到整個胸腔寬度的一半（小於 50%）*，而且心臟左右兩側的輪廓線要清楚分明，不能糊成一團。",
      id: "Habis itu, lihat bayangan abu terang di tengah bawah, itu *jantung* kita. Di foto dada berdiri normal, lebar jantung paling besar harusnya *kurang dari setengah* lebar rongga dada, dan garis pinggir kiri-kanannya kelihatan rapi, nggak kabur.",
      ja: "次[つぎ]に、まんなか下[した]の白[しろ]っぽい影[かげ]が*心臓[しんぞう]*です。立[た]って撮[と]った正面[しょうめん]写真[しゃしん]では、心臓[しんぞう]の横幅[よこはば]が胸[むね]の幅[はば]の*半分[はんぶん]より小[ちい]さい*のが目安[めやす]で、輪郭[りんかく]もはっきり見[み]えます。",
      fr: "Regardez ensuite l'ombre gris clair au centre : c'est le *cœur*. Sur une radio debout de face, sa largeur maximale doit rester *inférieure à la moitié* de celle du thorax, avec des contours bien nets à droite comme à gauche.",
    },
  },
  {
    ch: "chest",
    art: "xray_bones",
    t: {
      en: "6. Step 4: Sweep the diaphragm domes and bony frame",
      "zh-TW": "6. 掃描橫膈膜屋頂與鎖骨、肋骨外框",
      id: "6. Cek kubah diafragma lalu tulang selangka dan rusuk",
      ja: "6. 横隔膜[おうかくまく]のカーブと、骨[ほね]のわくをぐるっと確認[かくにん]",
      fr: "6. Balayer les coupoles du diaphragme et la cage thoracique",
    },
    x: {
      en: "Under the lungs sit two smooth, rounded domes—the *diaphragm*, the main breathing muscle. The *right dome* normally sits slightly higher because the solid *liver* pushes up beneath it. Finally, trace the *collarbones*, symmetrical *ribs*, and *spine* around the frame to make sure nothing looks broken or out of line.",
      "zh-TW": "肺底下像兩座平滑圓拱屋頂的線條是*橫膈膜*；*右邊屋頂通常稍微高一點*，因為下面頂著一整顆實心的*肝臟*，這是完全正常的。最後沿著*鎖骨*、一對對*肋骨*和中間*脊椎*繞一圈，看左右對不對稱、有沒有斷裂。",
      id: "Di bawah paru ada dua lengkungan halus kayak atap kubah, itu *diafragma* buat napas. Sisi *kanan* biasanya agak lebih tinggi karena di bawahnya ada *hati*, dan itu normal banget. Terakhir, ikutin garis *tulang selangka*, *tulang rusuk*, sama *tulang belakang* biar yakin semuanya rapi dan nggak patah.",
      ja: "肺[はい]の下[した]には丸[まる]い屋根[やね]のような*横隔膜[おうかくまく]*があります。下[した]に*肝臓[かんぞう]*があるので、*右側[みぎがわ]*が少し高[たか]いのがふつうです。最後[さいご]に*鎖骨[さこつ]*、*ろっ骨[こつ]*、*背骨[せぼね]*をぐるっと見[み]て左右[さゆう]のバランスを確[たし]かめます。",
      fr: "Sous les poumons, deux coupoles lisses dessinent le *diaphragme*. La *coupole droite* est normalement un peu plus haute à cause du *foie* juste dessous. Terminez en suivant les *clavicules*, les *côtes* et la *colonne* pour vérifier leur symétrie.",
    },
  },

  // ===================== CHAPTER 3: COMMON CHEST FINDINGS =====================
  {
    ch: "findings",
    art: "xray_pneumonia",
    t: {
      en: "7. Pneumonia or infection turns dark air spaces cloudy white",
      "zh-TW": "7. 肺炎或發炎：原本黑的海綿出現一塊白霧",
      id: "7. Radang paru bikin area hitam jadi putih berkabut",
      ja: "7. 肺炎[はいえん]など：黒[くろ]い肺[はい]に白[しろ]いもやが出[で]る",
      fr: "7. Une pneumonie crée un voile blanc dans le poumon noir",
    },
    x: {
      en: "Healthy lungs are like dry, airy sponges, so they look dark on film. When *pneumonia* or an infection fills those tiny air sacs with fluid and mucus, X-rays get blocked and a *cloudy white patch* appears—often described on reports as an *infiltrate* or *consolidation*.",
      "zh-TW": "健康的肺就像充滿空氣的乾海綿，拍起來是黑的。當*肺炎*或發炎讓小氣泡被發炎液體和痰液填滿時，光線穿不過去，就會在黑肺裡冒出一塊邊界模糊的*白霧*——健檢或病歷報告上常寫的「*浸潤*」或「*斑塊*」，指的就是這個畫面。",
      id: "Paru sehat itu kayak spons kering penuh udara, makanya kelihatan hitam. Kalau kena *radang paru* atau infeksi, kantung udara keisi cairan dan lendir, jadi sinar kehalang dan muncul *bercak putih berkabut* di dalam paru.",
      ja: "元気[げんき]な肺[はい]は空気[くうき]のスポンジなので黒[くろ]くうつります。でも*肺炎[はいえん]*などで水[みず]やたんがたまると光[ひかり]が通[とお]りにくくなり、黒[くろ]い肺[はい]の中[なか]に*白[しろ]いもや*のような影[かげ]が見[み]えます。",
      fr: "Un poumon sain ressemble à une éponge pleine d'air, donc noire. En cas de *pneumonie*, les alvéoles se remplissent de liquide : les rayons sont freinés et une *tache blanche floue* apparaît, souvent appelée *infiltrat* ou *opacité*.",
    },
  },
  {
    ch: "findings",
    art: "xray_fluid_air",
    t: {
      en: "8. Fluid blunts the bottom corner; trapped air creates a bare black rim",
      "zh-TW": "8. 肋膜積水「尖角變平變白」，氣胸「外圈一片純黑」",
      id: "8. Cairan bikin sudut bawah tumpul; udara bocor bikin pinggir kosong",
      ja: "8. 水[みず]がたまると角[かど]が消[き]え、気胸[ききょう]は外[そと]がまっ黒[くろ]",
      fr: "8. Liquide qui efface l'angle, ou air libre sans vaisseaux",
    },
    x: {
      en: "Two classic space problems sit right around the lung. With *pleural effusion* (fluid around the lung), gravity pools liquid at the bottom, turning that sharp outer corner *blunt and flat white*. With a *pneumothorax* (collapsed lung), air leaks outside the lung, squeezing it inward and leaving a *pure black outer band* with zero vessel lines.",
      "zh-TW": "肺部外面這層空間最常見兩種狀況：*肋膜積水*時，水往低處流，會把肺底下原本尖尖的角淹成*鈍鈍平平的一片白*。相反地，*氣胸*是空氣漏到肺外面把肺壓小，會在胸腔最外圈留下一塊*完全沒有血管紋路的純黑區域*。",
      id: "Ada dua masalah klasik di luar paru. Kalau ada *cairan di selaput paru*, cairan ngumpul di bawah dan bikin sudut lancip tadi jadi *tumpul dan putih rata*. Kalau *paru bocor* atau pneumotoraks, udara keluar nekan paru sampai mengecil, lalu pinggir luarnya kelihatan *hitam polos* tanpa garis pembuluh sama sekali.",
      ja: "肺[はい]の外側[そとがわ]のトラブルは二[ふた]つあります。*胸水[きょうすい]*（水[みず]がたまる）では、下[した]の尖[とが]った角[かど]が*白[しろ]く平[たい]ら*になります。逆[ぎゃく]に*気胸[ききょう]*では外[そと]に空気[くうき]がもれ、肺[はい]が縮[ちぢ]んで外側[そとがわ]に線[せん]のない*まっ黒[くろ]なすき間[ま]*が出[で]ます。",
      fr: "Deux anomalies touchent l'enveloppe du poumon. En cas d'*épanchement pleural*, le liquide s'accumule en bas et *efface l'angle pointu* en blanc. En cas de *pneumothorax*, l'air comprimant le poumon laisse une *bande noire pure*, sans aucune ligne vasculaire.",
    },
  },
  {
    ch: "findings",
    art: "xray_nodule",
    t: {
      en: "9. Tiny white dots and lines: old scars versus nodules",
      "zh-TW": "9. 肺裡的小白點與白線：陳年舊疤 vs 需要追蹤的結節",
      id: "9. Titik dan garis putih kecil: bekas luka lama atau benjolan kecil",
      ja: "9. 小[ちい]さな白[しろ]い点[てん]や線[せん]：古[ふる]いあとと結節[けっせつ]",
      fr: "9. Petits points blancs : anciennes cicatrices ou nodules",
    },
    x: {
      en: "Seeing a *small white spot or thin line* on a report sounds scary, yet many are harmless *old scars or calcium spots* left behind by a mild infection years ago. If a spot looks *round, new, or larger*, doctors do not guess from an X-ray alone—they compare it with older films or order a 3D *CT scan* for a closer look.",
      "zh-TW": "健檢報告寫到「*肺結節*」、「*鈣化點*」或「*纖維化條紋*」常讓人嚇一跳，其實很多都是以前輕微發炎或感冒癒合後留下的*良性舊疤痕*。如果小白點比較圓、或是比舊片新長出來，醫師不會光憑一張平面 X 光亂猜，通常會對照舊片或安排立體的*電腦斷層（CT）*確認。",
      id: "Lihat tulisan *titik putih* atau *garis halus* di hasil rontgen memang suka bikin kaget, padahal banyak yang cuma *bekas luka lama* atau kapur jinak dari infeksi ringan dulu. Kalau titiknya bulat, baru muncul, atau agak besar, dokter nggak bakal nebak dari rontgen aja, tapi dibandingin sama foto lama atau lanjut *CT scan* biar kelihatan detail 3D-nya.",
      ja: "結果[けっか]に「*白[しろ]い点[てん]*」や「*結節[けっせつ]*」と書[か]いてあると驚[おどろ]きますが、昔[むかし]の軽[かる]い炎症[えんしょう]の*古[ふる]いあと*や石灰化[せっかいか]のことも多[おお]いです。丸[まる]くて新[あたら]しい影[かげ]があるときは、前[まえ]の写真[しゃしん]と比[くら]べたり*CT検査[けんさ]*で詳[くわ]しく調[しら]べます。",
      fr: "Lire *nodule* ou *cicatrice* sur un compte rendu inquiète souvent, mais beaucoup sont d'anciennes *cicatrices bénignes* ou des calcifications d'une vieille infection. Si une tache est *ronde ou nouvelle*, le médecin la compare aux anciennes radios ou demande un *scanner (CT)* en 3D.",
    },
  },

  // ===================== CHAPTER 4: BONES, JOINTS & REPORTS =====================
  {
    ch: "bones",
    art: "xray_fracture",
    t: {
      en: "10. Spotting a fracture: trace the smooth white bone outline",
      "zh-TW": "10. 骨頭有沒有斷或裂？沿著「滑順白邊」找黑縫",
      id: "10. Cek tulang patah atau retak: ikutin garis putih halusnya",
      ja: "10. 骨折[こっせつ]の見[み]つけ方[かた]：白[しろ]いふちの「黒[くろ]いひび」を探[さが]す",
      fr: "10. Repérer une fracture : suivre le bord blanc lisse de l'os",
    },
    x: {
      en: "A healthy bone has a *smooth, unbroken bright white outer edge*—like a clean chalk outline. A *fracture* interrupts that line with a sudden *dark crack*, a jagged step-off, or an unusual bend. Hairline cracks can be tiny, which is why doctors always shoot at least two angles.",
      "zh-TW": "健康的骨頭外圈是一條*滑順、連續不斷的亮白線*，像用粉筆畫得很順的輪廓。如果發生*骨折或骨裂*，這條白線會突然中斷，出現一道穿過去的*黑色裂縫*、像階梯一樣錯開，或是骨頭歪掉。細微裂縫有時只有特定角度看得到，所以骨科常會拍兩三個角度。",
      id: "Tulang yang sehat punya *garis pinggir putih yang mulus dan nyambung* terus. Kalau *patah atau retak*, garis putih itu tiba-tiba kepotong *celah hitam*, geser kayak anak tangga, atau bengkok. Retak rambut kadang tipis banget, makanya dokter selalu foto dari minimal dua sudut.",
      ja: "元気[げんき]な骨[ほね]は、外側[そとがわ]が*なめらかな一本の白[しろ]い線[せん]*になっています。*骨折[こっせつ]*やひびがあると、その線[せん]が途切[とぎ]れて*黒[くろ]いすじ*が入[はい]ったり、段差[だんさ]ができたりします。細[ほそ]いひびを見逃[みのが]さないよう、二方向[にほうこう]から撮[と]るのが基本[きほん]です。",
      fr: "Un os sain montre un *bord blanc lisse et continu*. Une *fracture* coupe cette ligne par une *fissure noire* nette, un décalage en marche d'escalier ou une angulation. Les fissures fines étant discrètes, on prend toujours au moins deux angles.",
    },
  },
  {
    ch: "bones",
    art: "xray_joint",
    t: {
      en: "11. Joint wear shows up as a narrowing dark gap",
      "zh-TW": "11. 關節退化怎麼看？看兩塊骨頭中間的「黑縫寬度」",
      id: "11. Sendi aus kelihatan dari celah hitam yang makin sempit",
      ja: "11. 関節[かんせつ]のすり減[へ]りは、骨[ほね]のあいだの「黒[くろ]いすき間[ま]」で見[み]る",
      fr: "11. L'arthrose se voit quand l'espace noir du joint rétrécit",
    },
    x: {
      en: "Smooth *cartilage* cushions your knee or hip, yet cartilage is almost invisible on an X-ray—so it appears as an *even dark gap* between the white bones. In *osteoarthritis* (wear-and-tear), that cushion thins out: the dark gap *narrows* until bone nearly touches bone, and tiny pointed *bone spurs* may sprout at the edges.",
      "zh-TW": "膝蓋或髖關節中間有軟軟的*軟骨*當避震墊，但軟骨在 X 光下看不見，所以健康關節的兩塊白骨頭之間，應該會有一道寬度均勻的*黑色空隙*。當*退化性關節炎*讓軟骨磨薄，這道黑縫會變窄甚至骨頭快磨在一起，邊緣還可能長出尖尖的*骨刺*。",
      id: "Di antara tulang lutut ada *tulang rawan* buat bantalan, tapi di foto rontgen nggak kelihatan, jadi muncul sebagai *celah hitam yang rata*. Kalau sendi mulai *aus*, bantalan ini menipis: celah hitamnya makin *sempit* sampai tulang hampir ketemu tulang, dan pinggirnya bisa tumbuh *taji tulang* kecil yang runcing.",
      ja: "ひざなどの関節[かんせつ]にはクッションの*軟骨[なんこつ]*がありますが、レントゲンにはうつらず、骨[ほね]と骨[ほね]のあいだの*黒[くろ]いすき間[ま]*に見[み]えます。軟骨[なんこつ]がすり減[へ]ると、このすき間[ま]が*せまく*なり、ふちに小さなトゲ（*骨棘[こっきょく]*）が出[で]ることがあります。",
      fr: "Le *cartilage* qui amortit le genou ou la hanche est invisible aux rayons X : il forme un *espace noir régulier* entre les os blancs. Avec l'*arthrose*, ce coussin s'amincit, l'espace *se rétrécit* et de petits *becs osseux* peuvent pousser sur les bords.",
    },
  },
  {
    ch: "bones",
    art: "xray_report",
    t: {
      en: "12. Low radiation, 2D limits, and smart questions for your doctor",
      "zh-TW": "12. 輻射其實很低，這樣問醫師最有用",
      id: "12. Radiasinya rendah banget, dan ini pertanyaan pintar buat dokter",
      ja: "12. 放射線[ほうしゃせん]はごく少量[しょうりょう]！先生[せんせい]に聞[き]くコツ",
      fr: "12. Faible dose, limites 2D et bonnes questions au médecin",
    },
    x: {
      en: "Many people worry about radiation, yet a single standard chest X-ray is tiny—roughly *0.02 to 0.1 mSv*, about the same as *a few days of natural background radiation* from everyday life. Remember an X-ray is a quick *2D shadow snapshot*, not the whole story. At your visit, ask: Is this a *new change or an old scar*? Does it match my symptoms, and do I need a follow-up or CT?",
      "zh-TW": "很多人擔心照 X 光輻射太高，其實拍一張標準胸部 X 光大約只有 *0.02 到 0.1 毫西弗*，差不多就跟你在日常生活裡待個*幾天*接觸到的自然背景輻射一樣，非常低。但別忘了 X 光只是「*平面影子快照*」，看報告時最實用的是問醫師三句話：這是*新變化還是舊疤痕*？跟我的症狀有關嗎？需要定期追蹤或加做電腦斷層嗎？",
      id: "Banyak orang takut radiasi, padahal satu foto rontgen dada itu kecil banget, sekitar *0,02 sampai 0,1 mSv*, kira-kira sama kayak *radiasi alami beberapa hari* di hidup sehari-hari. Inget ya, rontgen itu cuma *foto bayangan datar*, bukan cerita lengkap. Pas kontrol, tanya aja ke dokter: ini *perubahan baru atau bekas lama*? Cocok nggak sama keluhan aku, dan perlu kontrol ulang atau CT scan?",
      ja: "放射線[ほうしゃせん]を心配[しんぱい]する人[ひと]も多[おお]いですが、胸[むね]のレントゲン一回[いっかい]はごくわずかで、ふだんの生活[せいかつ]で*数日[すうじつ]ぶん*受[う]ける自然[しぜん]の放射線[ほうしゃせん]と同[おな]じくらいです。ただ平面[へいめん]の影[かげ]なので、診察[しんさつ]では「*新[あたら]しい変化[へんか]ですか、古[ふる]いあとですか*」「CTや経過観察[けいかかんさつ]が必要[ひつよう]ですか」と聞[き]くと安心[あんしん]です。",
      fr: "Une radio thoracique délivre une dose minuscule—environ *0,02 à 0,1 mSv*, soit *quelques jours de rayonnement naturel*. Mais elle reste une simple *ombre en 2D*. En consultation, demandez : est-ce *nouveau ou ancien* ? Cela correspond-il à mes symptômes, et faut-il un suivi ou un scanner ?",
    },
  },
];
