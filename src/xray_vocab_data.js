// Vocabulary cards for the How to Read X-Rays topic.
// EN: 9 B2-C1 practical words (xen-01..09).
// ID: 15 natural everyday spoken Indonesian words (7 初階 + 8 初中階, xid-01..15) with 3 A1 collocations each, NO Chinese in examples/collocations.
// JA: 8 N5/N4 words with furigana (xja-01..08) with 3 N5 collocations each, NO Chinese in examples/collocations.

export const XV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: {
    en: "X-Ray Vocabulary",
    "zh-TW": "看懂 X 光片單字",
    id: "Kosakata Foto Rontgen",
    ja: "レントゲン単語[たんご]",
    fr: "Vocabulaire radio",
  },
};

export const XRAY_VOCAB_EN = [
  {
    key: "xen-01",
    word: "X-ray",
    pos: "noun",
    def: {
      en: "A quick medical image made by passing invisible rays through the body to show bones and organs.",
      "zh-TW": "X 光（檢查／片子）；用穿透光線拍出身體內部的影像",
      id: "Foto medis cepat pakai sinar tembus untuk lihat tulang dan organ.",
      ja: "レントゲン写真[しゃしん]・X線[えっくすせん]検査[けんさ]",
      fr: "Radiographie utilisant des rayons pour voir os et organes.",
    },
    ex: [["The doctor ordered a chest X-ray to check why my cough lasted three weeks.", "醫生安排照一張胸部 X 光，確認為什麼我咳嗽了三個星期。"]],
  },
  {
    key: "xen-02",
    word: "density",
    pos: "noun",
    def: {
      en: "How tightly packed a material is; denser tissues like bone block more X-rays and look brighter white.",
      "zh-TW": "密度；組織越緻密（如骨頭）越擋光，在 X 光上越白",
      id: "Kepadatan jaringan; makin padat kayak tulang, makin putih di foto.",
      ja: "密度[みつど]（かたいほど白[しろ]くうつる）",
      fr: "Densité d'un tissu : plus il est dense, plus il apparaît blanc.",
    },
    ex: [["Bone has a much higher density than air, which is why ribs stand out in bright white.", "骨頭的密度比空氣高得多，所以肋骨會呈現亮白色。"]],
  },
  {
    key: "xen-03",
    word: "fracture",
    pos: "noun",
    def: {
      en: "A crack or complete break in a bone, ranging from a tiny hairline split to a full break.",
      "zh-TW": "骨折、骨裂（從細微裂縫到完全斷裂都算）",
      id: "Retak atau patah pada tulang, dari retak halus sampai patah penuh.",
      ja: "骨折[こっせつ]・骨[ほね]のひび",
      fr: "Fracture ou fissure d'un os.",
    },
    ex: [["Fortunately, the ankle X-ray showed no fracture—just a mild sprain.", "還好腳踝 X 光沒有看到骨折，只是輕微扭傷。"]],
  },
  {
    key: "xen-04",
    word: "pneumonia",
    pos: "noun",
    def: {
      en: "A lung infection that fills tiny air sacs with fluid, showing up as a cloudy white patch on an X-ray.",
      "zh-TW": "肺炎；肺部感染積液，在 X 光上會出現白霧狀陰影",
      id: "Infeksi paru yang bikin kantung udara keisi cairan dan tampak berkabut.",
      ja: "肺炎[はいえん]（肺[はい]に白[しろ]いもやが出[で]る病気[びょうき]）",
      fr: "Infection pulmonaire créant une tache blanche floue à la radio.",
    },
    ex: [["The cloudy patch in her lower right lung pointed to mild pneumonia.", "她右下肺那塊白霧狀陰影顯示有輕微肺炎。"]],
  },
  {
    key: "xen-05",
    word: "diaphragm",
    pos: "noun",
    def: {
      en: "The dome-shaped breathing muscle below the lungs that separates the chest from the abdomen.",
      "zh-TW": "橫膈膜；位於肺部下方、像圓拱屋頂一樣的呼吸肌肉",
      id: "Otot napas berbentuk kubah di bawah paru yang memisahkan dada dan perut.",
      ja: "横隔膜[おうかくまく]（肺[はい]の下[した]の呼吸[こきゅう]の筋肉[きんにく]）",
      fr: "Muscle respiratoire en dôme sous les poumons.",
    },
    ex: [["On a normal chest X-ray, the right side of the diaphragm sits slightly higher above the liver.", "在正常的胸部 X 光上，橫膈膜右側因為底下有肝臟而稍微高一點。"]],
  },
  {
    key: "xen-06",
    word: "ribcage",
    pos: "noun",
    def: {
      en: "The curved cage of bones around the chest that shields the heart and lungs.",
      "zh-TW": "胸廓、肋骨籠；包圍並保護心臟與肺部的骨架",
      id: "Rangka tulang rusuk yang melindungi jantung dan paru-paru.",
      ja: "胸郭[きょうかく]・ろっ骨[こつ]のわく",
      fr: "Cage thoracique protégeant le cœur et les poumons.",
    },
    ex: [["Radiologists trace every curve of the ribcage to check for hidden cracks after a fall.", "放射科醫師會沿著每一根肋骨的弧度檢查跌倒後有沒有細微裂痕。"]],
  },
  {
    key: "xen-07",
    word: "joint space",
    pos: "noun",
    def: {
      en: "The dark gap between two bones on an X-ray where invisible cartilage cushions the joint.",
      "zh-TW": "關節間隙；X 光上兩塊骨頭中間代表軟骨厚度的黑縫",
      id: "Celah hitam di antara dua tulang tempat tulang rawan berada.",
      ja: "関節[かんせつ]のすき間[ま]（軟骨[なんこつ]の厚[あつ]みを見[み]る場所[ばしょ]）",
      fr: "Interligne articulaire : espace noir correspondant au cartilage.",
    },
    ex: [["A narrowing joint space in the knee often signals that the cartilage is wearing thin.", "膝蓋的關節黑縫變窄，通常代表軟骨正在磨薄。"]],
  },
  {
    key: "xen-08",
    word: "nodule",
    pos: "noun",
    def: {
      en: "A small round spot seen on a scan; many are harmless old scars, while new ones are checked with a CT.",
      "zh-TW": "結節；影像上看到的小圓點，很多是良性舊疤，新的會再追蹤或做 CT",
      id: "Titik bulat kecil di hasil foto; banyak yang jinak, tapi perlu dicek kalau baru.",
      ja: "結節[けっせつ]（写真[しゃしん]にうつる小[ちい]さな丸[まる]い影[かげ]）",
      fr: "Petit point rond sur une image, souvent bénin mais parfois suivi au scanner.",
    },
    ex: [["The tiny lung nodule had not changed in two years, which was very reassuring.", "那個小小的肺結節兩年來完全沒變化，讓人安心許多。"]],
  },
  {
    key: "xen-09",
    word: "radiation",
    pos: "noun",
    def: {
      en: "Energy waves used in X-rays; a standard chest film uses only a tiny dose, like a few days of natural background exposure.",
      "zh-TW": "輻射；一張標準胸部 X 光的劑量極低，約等於幾天的自然背景輻射",
      id: "Gelombang energi pada rontgen; dosis foto dada sangat kecil.",
      ja: "放射線[ほうしゃせん]（胸[むね]の撮影[さつえい]ではごく少量[しょうりょう]）",
      fr: "Rayonnement ; une radio thoracique n'utilise qu'une dose infime.",
    },
    ex: [["A routine chest X-ray exposes you to less radiation than a long international flight.", "一張常規胸部 X 光的輻射量，甚至比搭一趟長途國際班機還低。"]],
  },
];

export const XRAY_VOCAB_ID = [
  // ---- 初階 (7) ----
  {
    key: "xid-01", level: "初階", word: "foto rontgen",
    ex: [["Kemarin aku ambil foto rontgen dada di klinik, dan hasilnya cepat banget keluar."]],
    colloc: [
      { key: "xid-01-c1", text: "ambil foto rontgen", en: "get an X-ray taken" },
      { key: "xid-01-c2", text: "lihat hasil rontgen", en: "look at the X-ray result" },
      { key: "xid-01-c3", text: "foto rontgen dada", en: "chest X-ray" },
    ],
  },
  {
    key: "xid-02", level: "初階", word: "hitam",
    ex: [["Di foto dada yang sehat, bagian paru-paru kelihatan hitam rata karena penuh udara."]],
    colloc: [
      { key: "xid-02-c1", text: "warna hitam", en: "black color" },
      { key: "xid-02-c2", text: "kopi hitam", en: "black coffee" },
      { key: "xid-02-c3", text: "baju hitam", en: "black shirt" },
    ],
  },
  {
    key: "xid-03", level: "初階", word: "putih",
    ex: [["Tulang kelihatan putih terang di foto karena padat dan nahan sinar."]],
    colloc: [
      { key: "xid-03-c1", text: "putih terang", en: "bright white" },
      { key: "xid-03-c2", text: "nasi putih", en: "white rice" },
      { key: "xid-03-c3", text: "kertas putih", en: "white paper" },
    ],
  },
  {
    key: "xid-04", level: "初階", word: "tulang",
    ex: [["Habis jatuh dari sepeda, aku langsung cek biar yakin tulang tangan nggak retak."]],
    colloc: [
      { key: "xid-04-c1", text: "tulang tangan", en: "arm bone" },
      { key: "xid-04-c2", text: "tulang kuat", en: "strong bones" },
      { key: "xid-04-c3", text: "sakit tulang", en: "bone ache" },
    ],
  },
  {
    key: "xid-05", level: "初階", word: "dada",
    ex: [["Waktu difoto, perawat minta aku tarik napas panjang lalu tahan sebentar biar dada kelihatan jelas."]],
    colloc: [
      { key: "xid-05-c1", text: "sakit dada", en: "chest pain" },
      { key: "xid-05-c2", text: "dada sesak", en: "tight chest" },
      { key: "xid-05-c3", text: "foto dada", en: "chest scan" },
    ],
  },
  {
    key: "xid-06", level: "初階", word: "udara",
    ex: [["Karena udara gampang ditembus sinar, paru yang penuh udara selalu kelihatan gelap."]],
    colloc: [
      { key: "xid-06-c1", text: "udara segar", en: "fresh air" },
      { key: "xid-06-c2", text: "udara dingin", en: "cold air" },
      { key: "xid-06-c3", text: "penuh udara", en: "full of air" },
    ],
  },
  {
    key: "xid-07", level: "初階", word: "bayangan",
    ex: [["Dokter bilang nggak semua bayangan putih di foto itu bahaya, kadang cuma bekas lama."]],
    colloc: [
      { key: "xid-07-c1", text: "bayangan hitam", en: "dark shadow" },
      { key: "xid-07-c2", text: "bayangan pohon", en: "tree shadow" },
      { key: "xid-07-c3", text: "ada bayangan", en: "there is a shadow" },
    ],
  },
  // ---- 初中階 (8) ----
  {
    key: "xid-08", level: "初中階", word: "paru-paru",
    ex: [["Kalau paru-paru bersih, dokter bisa langsung lihat garis pembuluh yang halus di kiri dan kanan."]],
    colloc: [
      { key: "xid-08-c1", text: "paru-paru bersih", en: "clear lungs" },
      { key: "xid-08-c2", text: "paru-paru sehat", en: "healthy lungs" },
      { key: "xid-08-c3", text: "cek paru-paru", en: "check the lungs" },
    ],
  },
  {
    key: "xid-09", level: "初中階", word: "jantung",
    ex: [["Di foto dada berdiri, ukuran jantung yang normal itu nggak sampai setengah lebar dada."]],
    colloc: [
      { key: "xid-09-c1", text: "detak jantung", en: "heartbeat" },
      { key: "xid-09-c2", text: "jantung sehat", en: "healthy heart" },
      { key: "xid-09-c3", text: "ukuran jantung", en: "heart size" },
    ],
  },
  {
    key: "xid-10", level: "初中階", word: "retak",
    ex: [["Untung nggak patah, cuma retak kecil aja, jadi pakai penyangga beberapa minggu udah sembuh."]],
    colloc: [
      { key: "xid-10-c1", text: "tulang retak", en: "cracked bone" },
      { key: "xid-10-c2", text: "gelas retak", en: "cracked glass" },
      { key: "xid-10-c3", text: "retak kecil", en: "small crack" },
    ],
  },
  {
    key: "xid-11", level: "初中階", word: "sendi",
    ex: [["Kalau lutut sering bunyi pas naik tangga, dokter biasanya lihat celah sendi di foto rontgen."]],
    colloc: [
      { key: "xid-11-c1", text: "nyeri sendi", en: "joint pain" },
      { key: "xid-11-c2", text: "sendi lutut", en: "knee joint" },
      { key: "xid-11-c3", text: "gerak sendi", en: "joint movement" },
    ],
  },
  {
    key: "xid-12", level: "初中階", word: "cairan",
    ex: [["Kalau ada cairan ngumpul di bawah paru, sudut bawah yang harusnya lancip jadi kelihatan rata."]],
    colloc: [
      { key: "xid-12-c1", text: "minum cairan", en: "drink fluids" },
      { key: "xid-12-c2", text: "banyak cairan", en: "lots of fluid" },
      { key: "xid-12-c3", text: "cairan bening", en: "clear liquid" },
    ],
  },
  {
    key: "xid-13", level: "初中階", word: "jelas",
    ex: [["Sebelum difoto, lepas dulu kalung sama jam biar hasilnya kelihatan jelas dan nggak ketutup logam."]],
    colloc: [
      { key: "xid-13-c1", text: "kelihatan jelas", en: "looks clear" },
      { key: "xid-13-c2", text: "suara jelas", en: "clear voice" },
      { key: "xid-13-c3", text: "penjelasan jelas", en: "clear explanation" },
    ],
  },
  {
    key: "xid-14", level: "初中階", word: "samping",
    ex: [["Selain foto dari depan, kadang perawat minta foto dari samping biar tulang belakang kelihatan terpisah."]],
    colloc: [
      { key: "xid-14-c1", text: "dari samping", en: "from the side" },
      { key: "xid-14-c2", text: "di samping rumah", en: "beside the house" },
      { key: "xid-14-c3", text: "duduk di samping", en: "sit next to" },
    ],
  },
  {
    key: "xid-15", level: "初中階", word: "bekas",
    ex: [["Titik putih kecil di paru kanan aku ternyata cuma bekas radang lama waktu kecil, jadi nggak usah khawatir."]],
    colloc: [
      { key: "xid-15-c1", text: "bekas luka", en: "scar" },
      { key: "xid-15-c2", text: "buku bekas", en: "used book" },
      { key: "xid-15-c3", text: "bekas lama", en: "old mark" },
    ],
  },
];

export const XRAY_VOCAB_JA = [
  {
    key: "xja-01", word: "レントゲン",
    ex: [["毎年[まいとし]、健康[けんこう]診断[しんだん]で胸[むね]のレントゲンを撮[と]ります。"]],
    colloc: [
      { key: "xja-01-c1", text: "レントゲンを撮[と]る", en: "take an X-ray" },
      { key: "xja-01-c2", text: "胸[むね]のレントゲン", en: "chest X-ray" },
      { key: "xja-01-c3", text: "レントゲンの結果[けっか]", en: "X-ray result" },
    ],
  },
  {
    key: "xja-02", word: "骨[ほね]",
    ex: [["写真[しゃしん]を見[み]たら、骨[ほね]は白[しろ]くはっきりうつっていました。"]],
    colloc: [
      { key: "xja-02-c1", text: "骨[ほね]が強[つよ]い", en: "strong bones" },
      { key: "xja-02-c2", text: "魚[さかな]の骨[ほね]", en: "fish bone" },
      { key: "xja-02-c3", text: "骨[ほね]が折[お]れる", en: "break a bone" },
    ],
  },
  {
    key: "xja-03", word: "肺[はい]",
    ex: [["元気[げんき]な肺[はい]には空気[くうき]がたくさん入[はい]っているので、黒[くろ]く見[み]えます。"]],
    colloc: [
      { key: "xja-03-c1", text: "右[みぎ]の肺[はい]", en: "right lung" },
      { key: "xja-03-c2", text: "肺[はい]がきれい", en: "clear lungs" },
      { key: "xja-03-c3", text: "肺[はい]の検査[けんさ]", en: "lung exam" },
    ],
  },
  {
    key: "xja-04", word: "心臓[しんぞう]",
    ex: [["心臓[しんぞう]の大[おお]きさはちょうどよくて、問題[もんだい]ないと言[い]われました。"]],
    colloc: [
      { key: "xja-04-c1", text: "心臓[しんぞう]の音[おと]", en: "heart sound" },
      { key: "xja-04-c2", text: "心臓[しんぞう]が速[はや]い", en: "fast heartbeat" },
      { key: "xja-04-c3", text: "心臓[しんぞう]の検査[けんさ]", en: "heart check" },
    ],
  },
  {
    key: "xja-05", word: "影[かげ]",
    ex: [["先生[せんせい]が「前[まえ]の写真[しゃしん]と比[くら]べて、新[あたら]しい影[かげ]はないですよ」と教[おし]えてくれました。"]],
    colloc: [
      { key: "xja-05-c1", text: "白[しろ]い影[かげ]", en: "white shadow" },
      { key: "xja-05-c2", text: "木[き]の影[かげ]", en: "shade of a tree" },
      { key: "xja-05-c3", text: "影[かげ]が見[み]える", en: "a shadow is visible" },
    ],
  },
  {
    key: "xja-06", word: "空気[くうき]",
    ex: [["撮[と]るまえに、空気[くうき]をゆっくり吸[す]って息[いき]を止[と]めます。"]],
    colloc: [
      { key: "xja-06-c1", text: "きれいな空気[くうき]", en: "clean air" },
      { key: "xja-06-c2", text: "空気[くうき]を吸[す]う", en: "breathe in air" },
      { key: "xja-06-c3", text: "冷[つめ]たい空気[くうき]", en: "cold air" },
    ],
  },
  {
    key: "xja-07", word: "息[いき]",
    ex: [["「はい、息[いき]を止[と]めてください」と言[い]われて、三秒[さんびょう]だけじっとしました。"]],
    colloc: [
      { key: "xja-07-c1", text: "息[いき]を止[と]める", en: "hold one's breath" },
      { key: "xja-07-c2", text: "深[ふか]い息[いき]", en: "deep breath" },
      { key: "xja-07-c3", text: "息[いき]を吐[は]く", en: "breathe out" },
    ],
  },
  {
    key: "xja-08", word: "関節[かんせつ]",
    ex: [["ひざの関節[かんせつ]のすき間[ま]がせまくなっていないか、写真[しゃしん]で確認[かくにん]しました。"]],
    colloc: [
      { key: "xja-08-c1", text: "ひざの関節[かんせつ]", en: "knee joint" },
      { key: "xja-08-c2", text: "関節[かんせつ]が痛[いた]い", en: "joint hurts" },
      { key: "xja-08-c3", text: "肩[かた]の関節[かんせつ]", en: "shoulder joint" },
    ],
  },
];

export const XRAY_VOCAB_DECKS = {
  en: XRAY_VOCAB_EN,
  id: XRAY_VOCAB_ID,
  ja: XRAY_VOCAB_JA,
};
