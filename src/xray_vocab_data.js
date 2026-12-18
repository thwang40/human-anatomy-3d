// Vocabulary cards for the How to Read X-Rays topic (exact schema matching colon_vocab.js).
import { plainJa, rubyJa } from "./vocab_beg.js";

const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export const XRAY_VOCAB_EN = [
  {
    key: "xen-01", num: 1, word: "X-ray", ipa: "/ˈeks.reɪ/", pos: "noun", match: "X-rays?",
    zh: "X 光（檢查／片子）",
    meaning: { en: "A quick medical image using passing rays to show bones and organs." },
    ex: [[
      "The doctor ordered a chest X-ray to check why my cough lasted three weeks.",
      "quick medical scan",
      "醫生安排照一張胸部 X 光，確認為什麼我咳嗽了三個星期。",
      "Dokter minta foto rontgen dada buat cek kenapa batuk aku udah tiga minggu.",
      "医者は3週間続くせきを調べるため、胸のレントゲンを撮りました。",
      "Le médecin a demandé une radio du thorax pour vérifier ma toux persistante.",
    ]],
  },
  {
    key: "xen-02", num: 2, word: "density", ipa: "/ˈden.sə.ti/", pos: "noun", match: "densit(?:y|ies)",
    zh: "密度（組織越緻密越擋光、越白）",
    meaning: { en: "How tightly packed a tissue is; denser bone blocks more rays and looks white." },
    ex: [[
      "Bone has a much higher density than air, which is why ribs stand out in bright white.",
      "how packed a material is",
      "骨頭的密度比空氣高得多，所以肋骨會呈現亮白色。",
      "Tulang jauh lebih padat daripada udara, makanya rusuk kelihatan putih terang.",
      "骨は空気よりずっと密度が高いので、ろっ骨は明るく白くうつります。",
      "L'os a une densité bien supérieure à l'air, d'où la blancheur des côtes.",
    ]],
  },
  {
    key: "xen-03", num: 3, word: "fracture", ipa: "/ˈfræk.tʃər/", pos: "noun", match: "fractures?",
    zh: "骨折、骨裂",
    meaning: { en: "A crack or break in a bone, from a tiny hairline split to a full break." },
    ex: [[
      "Fortunately, the ankle X-ray showed no fracture—just a mild sprain.",
      "bone break or crack",
      "還好腳踝 X 光沒有看到骨折，只是輕微扭傷。",
      "Untung foto pergelangan kaki nggak ada retak, cuma keseleo ringan.",
      "幸い足首のレントゲンに骨折はなく、軽いねんざだけでした。",
      "Heureusement, la radio de la cheville n'a montré aucune fracture, juste une entorse.",
    ]],
  },
  {
    key: "xen-04", num: 4, word: "pneumonia", ipa: "/njuːˈmoʊ.ni.ə/", pos: "noun", match: "pneumonia",
    zh: "肺炎（肺裡積發炎液體呈白霧）",
    meaning: { en: "A lung infection that fills air sacs with fluid, appearing as a cloudy white patch." },
    ex: [[
      "The cloudy patch in her lower right lung pointed to mild pneumonia.",
      "lung infection",
      "她右下肺那塊白霧狀陰影顯示有輕微肺炎。",
      "Bercak putih berkabut di paru kanan bawahnya nunjukkin radang paru ringan.",
      "右肺の下の白いもやは、軽い肺炎を示していました。",
      "Le voile blanc dans le bas du poumon droit évoquait une pneumonie légère.",
    ]],
  },
  {
    key: "xen-05", num: 5, word: "diaphragm", ipa: "/ˈdaɪ.ə.fræm/", pos: "noun", match: "diaphragms?",
    zh: "橫膈膜（肺底下圓拱形呼吸肌）",
    meaning: { en: "The dome-shaped breathing muscle below the lungs separating chest and belly." },
    ex: [[
      "On a normal chest X-ray, the right side of the diaphragm sits slightly higher above the liver.",
      "main breathing muscle",
      "在正常的胸部 X 光上，橫膈膜右側因為底下有肝臟而稍微高一點。",
      "Di foto dada normal, sisi kanan diafragma agak lebih tinggi di atas hati.",
      "正常な胸部レントゲンでは、肝臓の上にある右の横隔膜が少し高めです。",
      "Sur une radio normale, la coupole droite du diaphragme est un peu plus haute.",
    ]],
  },
  {
    key: "xen-06", num: 6, word: "ribcage", ipa: "/ˈrɪb.keɪdʒ/", pos: "noun", match: "ribcages?",
    zh: "胸廓、肋骨籠",
    meaning: { en: "The curved cage of bones around the chest protecting the heart and lungs." },
    ex: [[
      "Radiologists trace every curve of the ribcage to check for hidden cracks after a fall.",
      "chest bone frame",
      "放射科醫師會沿著每一根肋骨的弧度檢查跌倒後有沒有細微裂痕。",
      "Dokter ngecek tiap lengkungan tulang rusuk buat cari retak tersembunyi habis jatuh.",
      "転倒のあと、医師はろっ骨のカーブを一つずつたどってひびを探します。",
      "Les radiologues suivent chaque courbe de la cage thoracique après une chute.",
    ]],
  },
  {
    key: "xen-07", num: 7, word: "joint space", ipa: "/dʒɔɪnt speɪs/", pos: "noun", match: "joint spaces?",
    zh: "關節間隙（X 光上代表軟骨的黑縫）",
    meaning: { en: "The dark gap between two bones on an X-ray where invisible cartilage sits." },
    ex: [[
      "A narrowing joint space in the knee often signals that the cartilage is wearing thin.",
      "cartilage gap between bones",
      "膝蓋的關節黑縫變窄，通常代表軟骨正在磨薄。",
      "Celah sendi yang makin sempit di lutut sering jadi tanda tulang rawannya mulai tipis.",
      "ひざの関節のすき間がせまくなると、軟骨がすり減っているサインです。",
      "Un pincement de l'espace articulaire au genou signale l'usure du cartilage.",
    ]],
  },
  {
    key: "xen-08", num: 8, word: "nodule", ipa: "/ˈnɒd.juːl/", pos: "noun", match: "nodules?",
    zh: "結節（影像上的小圓點）",
    meaning: { en: "A small round spot on a scan; many are old benign scars, new ones are checked on CT." },
    ex: [[
      "The tiny lung nodule had not changed in two years, which was very reassuring.",
      "small round spot",
      "那個小小的肺結節兩年來完全沒變化，讓人安心許多。",
      "Titik kecil di paru itu nggak berubah selama dua tahun, bikin lega banget.",
      "小さな肺の結節は2年間まったく変化がなく、とても安心できました。",
      "Le petit nodule pulmonaire n'avait pas bougé en deux ans, ce qui rassurait.",
    ]],
  },
  {
    key: "xen-09", num: 9, word: "radiation", ipa: "/ˌreɪ.diˈeɪ.ʃən/", pos: "noun", match: "radiation",
    zh: "輻射（一張胸部 X 光劑量極低）",
    meaning: { en: "Energy waves used in X-rays; a chest film uses only a tiny dose like a few days of background exposure." },
    ex: [[
      "A routine chest X-ray exposes you to less radiation than a long international flight.",
      "tiny energy dose",
      "一張常規胸部 X 光的輻射量，甚至比搭一趟長途國際班機還低。",
      "Radiasi satu foto dada biasa bahkan lebih kecil daripada naik pesawat jarak jauh.",
      "通常の胸部レントゲンの放射線量は、長距離の国際線フライトより少ないほどです。",
      "Une radio thoracique expose à moins de rayonnement qu'un vol long-courrier.",
    ]],
  },
];

const ID_RAW = [
  // level 1: 初階 (7)
  ["xid-01", 1, "foto rontgen", "X-ray photo", "X 光片", "n.", "Kemarin aku ambil foto rontgen dada di klinik, dan hasilnya cepat banget keluar.", "Yesterday I got a chest X-ray at the clinic, and the result came out super fast."],
  ["xid-02", 1, "hitam", "black", "黑色的", "adj.", "Di foto dada yang sehat, bagian paru-paru kelihatan hitam rata karena penuh udara.", "On a healthy chest X-ray, the lungs look evenly black because they are full of air."],
  ["xid-03", 1, "putih", "white", "白色的", "adj.", "Tulang kelihatan putih terang di foto karena padat dan nahan sinar.", "Bones look bright white on the film because they are dense and block the rays."],
  ["xid-04", 1, "tulang", "bone", "骨頭", "n.", "Habis jatuh dari sepeda, aku langsung cek biar yakin tulang tangan nggak retak.", "After falling off my bike, I got checked right away to be sure my arm bone wasn't cracked."],
  ["xid-05", 1, "dada", "chest", "胸部", "n.", "Waktu difoto, perawat minta aku tarik napas panjang lalu tahan sebentar biar dada kelihatan jelas.", "During the scan, the nurse asked me to take a deep breath and hold it briefly so my chest looked clear."],
  ["xid-06", 1, "udara", "air", "空氣", "n.", "Karena udara gampang ditembus sinar, paru yang penuh udara selalu kelihatan gelap.", "Because rays pass easily through air, air-filled lungs always look dark."],
  ["xid-07", 1, "bayangan", "shadow", "影子、陰影", "n.", "Dokter bilang nggak semua bayangan putih di foto itu bahaya, kadang cuma bekas lama.", "The doctor said not every white shadow on the film is dangerous—sometimes it's just an old mark."],
  // level 2: 初中階 (8)
  ["xid-08", 2, "paru-paru", "lungs", "肺部", "n.", "Kalau paru-paru bersih, dokter bisa langsung lihat garis pembuluh yang halus di kiri dan kanan.", "When the lungs are clear, the doctor can easily see fine vessel lines on both sides."],
  ["xid-09", 2, "jantung", "heart", "心臟", "n.", "Di foto dada berdiri, ukuran jantung yang normal itu nggak sampai setengah lebar dada.", "On a standing chest X-ray, a normal heart is less than half the width of the chest."],
  ["xid-10", 2, "retak", "cracked", "裂開、骨裂", "adj.", "Untung nggak patah, cuma retak kecil aja, jadi pakai penyangga beberapa minggu udah sembuh.", "Luckily it wasn't broken—just a small crack, so wearing a brace for a few weeks healed it."],
  ["xid-11", 2, "sendi", "joint", "關節", "n.", "Kalau lutut sering bunyi pas naik tangga, dokter biasanya lihat celah sendi di foto rontgen.", "If your knee often clicks going up stairs, the doctor usually checks the joint gap on an X-ray."],
  ["xid-12", 2, "cairan", "fluid", "液體、積水", "n.", "Kalau ada cairan ngumpul di bawah paru, sudut bawah yang harusnya lancip jadi kelihatan rata.", "When fluid collects below the lung, the sharp bottom corner turns flat."],
  ["xid-13", 2, "jelas", "clear", "清楚的", "adj.", "Sebelum difoto, lepas dulu kalung sama jam biar hasilnya kelihatan jelas dan nggak ketutup logam.", "Before the scan, take off your necklace and watch so the image looks clear without metal blocking it."],
  ["xid-14", 2, "samping", "side", "側面、旁邊", "n.", "Selain foto dari depan, kadang perawat minta foto dari samping biar tulang belakang kelihatan terpisah.", "Besides a front shot, sometimes the nurse takes a side view so the spine shows separately."],
  ["xid-15", 2, "bekas", "scar / old mark", "疤痕、舊痕", "n.", "Titik putih kecil di paru kanan aku ternyata cuma bekas radang lama waktu kecil, jadi nggak usah khawatir.", "The tiny white spot in my right lung turned out to be just an old childhood scar, so no need to worry."],
];

export const XRAY_VOCAB_ID = ID_RAW.map(([key, level, word, en, zh, sub, exId, exEn], i) => ({
  key, num: i + 1, deck: "id", level, word, html: escH(word), sub, en, zh,
  ex: [[exId, "", exEn, escH(exId)]],
}));

const JA_RAW = [
  ["xja-01", "レントゲン", "X-ray", "X 光", "n.", "毎年[まいとし]、健康[けんこう]診断[しんだん]で胸[むね]のレントゲンを撮[と]ります。", "Every year I get a chest X-ray at my health checkup."],
  ["xja-02", "骨[ほね]", "bone", "骨頭", "n.", "写真[しゃしん]を見[み]たら、骨[ほね]は白[しろ]くはっきりうつっていました。", "When I looked at the photo, the bones showed up clearly in white."],
  ["xja-03", "肺[はい]", "lungs", "肺部", "n.", "元気[げんき]な肺[はい]には空気[くうき]がたくさん入[はい]っているので、黒[くろ]く見[み]えます。", "Healthy lungs are full of air, so they look dark."],
  ["xja-04", "心臓[しんぞう]", "heart", "心臟", "n.", "心臓[しんぞう]の大[おお]きさはちょうどよくて、問題[もんだい]ないと言[い]われました。", "They told me my heart size was just right and completely fine."],
  ["xja-05", "影[かげ]", "shadow", "陰影、影子", "n.", "先生[せんせい]が「前[まえ]の写真[しゃしん]と比[くら]べて、新[あたら]しい影[かげ]はないですよ」と教[おし]えてくれました。", "The doctor told me there were no new shadows compared to my previous film."],
  ["xja-06", "空気[くうき]", "air", "空氣", "n.", "撮[と]るまえに、空気[くうき]をゆっくり吸[す]って息[いき]を止[と]めます。", "Before the shot, you slowly breathe in air and hold your breath."],
  ["xja-07", "息[いき]", "breath", "呼吸、氣息", "n.", "「はい、息[いき]を止[と]めてください」と言[い]われて、三秒[さんびょう]だけじっとしました。", "They said 'Hold your breath,' and I stayed still for just three seconds."],
  ["xja-08", "関節[かんせつ]", "joint", "關節", "n.", "ひざの関節[かんせつ]のすき間[ま]がせまくなっていないか、写真[しゃしん]で確認[かくにん]しました。", "We checked the X-ray to see if the gap in my knee joint had narrowed."],
];

export const XRAY_VOCAB_JA = JA_RAW.map(([key, raw, en, zh, sub, exJa, exEn], i) => ({
  key, num: i + 1, deck: "ja", word: plainJa(raw), html: rubyJa(raw), sub, en, zh,
  ex: [[plainJa(exJa), "", exEn, rubyJa(exJa)]],
}));

const COLLOC_ID = [
  [["ambil foto rontgen", "clinic", "get an X-ray taken"], ["lihat hasil rontgen", "clinic", "look at the X-ray result"], ["foto rontgen dada", "clinic", "chest X-ray"]],
  [["warna hitam", "daily", "black color"], ["kopi hitam", "food", "black coffee"], ["baju hitam", "daily", "black shirt"]],
  [["putih terang", "daily", "bright white"], ["nasi putih", "food", "white rice"], ["kertas putih", "work", "white paper"]],
  [["tulang tangan", "body", "arm bone"], ["tulang kuat", "health", "strong bones"], ["sakit tulang", "health", "bone ache"]],
  [["sakit dada", "health", "chest pain"], ["dada sesak", "health", "tight chest"], ["foto dada", "clinic", "chest scan"]],
  [["udara segar", "daily", "fresh air"], ["udara dingin", "daily", "cold air"], ["penuh udara", "daily", "full of air"]],
  [["bayangan hitam", "daily", "dark shadow"], ["bayangan pohon", "daily", "tree shadow"], ["ada bayangan", "daily", "there is a shadow"]],
  [["paru-paru bersih", "health", "clear lungs"], ["paru-paru sehat", "health", "healthy lungs"], ["cek paru-paru", "clinic", "check the lungs"]],
  [["detak jantung", "body", "heartbeat"], ["jantung sehat", "health", "healthy heart"], ["ukuran jantung", "clinic", "heart size"]],
  [["tulang retak", "clinic", "cracked bone"], ["gelas retak", "daily", "cracked glass"], ["retak kecil", "daily", "small crack"]],
  [["nyeri sendi", "health", "joint pain"], ["sendi lutut", "body", "knee joint"], ["gerak sendi", "body", "joint movement"]],
  [["minum cairan", "health", "drink fluids"], ["banyak cairan", "daily", "lots of fluid"], ["cairan bening", "daily", "clear liquid"]],
  [["kelihatan jelas", "daily", "looks clear"], ["suara jelas", "daily", "clear voice"], ["penjelasan jelas", "work", "clear explanation"]],
  [["dari samping", "daily", "from the side"], ["di samping rumah", "daily", "beside the house"], ["duduk di samping", "daily", "sit next to"]],
  [["bekas luka", "health", "scar"], ["buku bekas", "daily", "used book"], ["bekas lama", "daily", "old mark"]],
];

const COLLOC_JA = [
  [["レントゲンを撮[と]る", "clinic", "take an X-ray"], ["胸[むね]のレントゲン", "clinic", "chest X-ray"], ["レントゲンの結果[けっか]", "clinic", "X-ray result"]],
  [["骨[ほね]が強[つよ]い", "health", "strong bones"], ["魚[さかな]の骨[ほね]", "food", "fish bone"], ["骨[ほね]が折[お]れる", "health", "break a bone"]],
  [["右[みぎ]の肺[はい]", "body", "right lung"], ["肺[はい]がきれい", "health", "clear lungs"], ["肺[はい]の検査[けんさ]", "clinic", "lung exam"]],
  [["心臓[しんぞう]の音[おと]", "body", "heart sound"], ["心臓[しんぞう]が速[はや]い", "health", "fast heartbeat"], ["心臓[しんぞう]の検査[けんさ]", "clinic", "heart check"]],
  [["白[しろ]い影[かげ]", "clinic", "white shadow"], ["木[き]の影[かげ]", "daily", "shade of a tree"], ["影[かげ]が見[み]える", "daily", "a shadow is visible"]],
  [["きれいな空気[くうき]", "daily", "clean air"], ["空気[くうき]を吸[す]う", "health", "breathe in air"], ["冷[つめ]たい空気[くうき]", "daily", "cold air"]],
  [["息[いき]を止[と]める", "clinic", "hold one's breath"], ["深[ふか]い息[いき]", "health", "deep breath"], ["息[いき]を吐[は]く", "health", "breathe out"]],
  [["ひざの関節[かんせつ]", "body", "knee joint"], ["関節[かんせつ]が痛[いた]い", "health", "joint hurts"], ["肩[かた]の関節[かんせつ]", "body", "shoulder joint"]],
];

const parseC = (list, rawList, ja) => rawList.forEach((arr, i) => {
  list[i].colloc = arr.map(([raw, dom, en], k) => ({
    key: list[i].key + "-c" + (k + 1),
    text: ja ? plainJa(raw) : raw,
    html: ja ? rubyJa(raw) : escH(raw),
    dom,
    en,
  }));
});
parseC(XRAY_VOCAB_ID, COLLOC_ID, false);
parseC(XRAY_VOCAB_JA, COLLOC_JA, true);

export const XRAY_VOCAB_DECKS = { en: XRAY_VOCAB_EN, id: XRAY_VOCAB_ID, ja: XRAY_VOCAB_JA };

export const XV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: { en: "X-Ray vocabulary", "zh-TW": "看懂 X 光片單字", id: "Kosakata foto rontgen", ja: "レントゲンの単語[たんご]", fr: "Vocabulaire radio" },
  back: { en: "Back", "zh-TW": "返回", id: "Kembali", ja: "戻[もど]る", fr: "Retour" },
  basic: { en: "Beginner", "zh-TW": "初階", id: "Dasar", ja: "初級[しょきゅう]", fr: "Débutant" },
  mid: { en: "Lower-intermediate", "zh-TW": "初中階", id: "Dasar-menengah", ja: "初中級[しょちゅうきゅう]", fr: "Pré-intermédiaire" },
};
