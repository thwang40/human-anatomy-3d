// Yellow Nails & Jaundice — topic vocabulary
// EN (9 words, CEFR B2-C1), ID (15 words: 7 level-1 + 8 level-2, spoken beginner), JA (8 words: N5/N4 with furigana)
import { rubyJa, plainJa } from "./vocab_beg.js";

const escH = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export const YELLOW_VOCAB_EN = [
  { key: "ylen-01", num: 1, word: "bilirubin", ipa: "/ˌbɪl.ɪˈruː.bɪn/", pos: "noun", match: "bilirubin",
    zh: "膽紅素",
    meaning: { en: "The yellow pigment left when old red blood cells are broken down." },
    ex: [["The liver processes bilirubin and sends it into bile.", "yellow pigment from old red cells",
      "肝臟會處理膽紅素，再把它送進膽汁裡。",
      "Hati mengolah bilirubin lalu memasukkannya ke empedu.",
      "肝臓[かんぞう]はビリルビンを処理[しょり]して胆汁[たんじゅう]に入[い]れます。",
      "Le foie traite la bilirubine et la met dans la bile."]] },
  { key: "ylen-02", num: 2, word: "jaundice", ipa: "/ˈdʒɔːn.dɪs/", pos: "noun", match: "jaundice",
    zh: "黃疸",
    meaning: { en: "A yellow colour of the skin and the whites of the eyes when bilirubin builds up." },
    ex: [["Jaundice is often easier to notice in the whites of the eyes in daylight.", "yellowing of skin and eye whites",
      "黃疸常常在白天看眼白時比較容易發現。",
      "Penyakit kuning sering lebih gampang kelihatan di bagian putih mata saat siang.",
      "黄疸[おうだん]は昼[ひる]の光[ひかり]で白目[しろめ]を見[み]ると気[き]づきやすいです。",
      "La jaunisse se voit souvent mieux dans le blanc des yeux à la lumière du jour."]] },
  { key: "ylen-03", num: 3, word: "bile", ipa: "/baɪl/", pos: "noun", match: "bile",
    zh: "膽汁",
    meaning: { en: "The fluid made by the liver that carries bilirubin into the intestine." },
    ex: [["Bile carries bilirubin from the liver into the intestine.", "fluid that carries bilirubin",
      "膽汁把膽紅素從肝臟送到腸子。",
      "Empedu membawa bilirubin dari hati ke usus.",
      "胆汁[たんじゅう]はビリルビンを肝臓[かんぞう]から腸[ちょう]へ運[はこ]びます。",
      "La bile transporte la bilirubine du foie vers l'intestin."]] },
  { key: "ylen-04", num: 4, word: "gallbladder", ipa: "/ˈɡɔːlˌblæd.ər/", pos: "noun", match: "gallbladder",
    zh: "膽囊",
    meaning: { en: "The small sac under the liver that stores bile." },
    ex: [["The gallbladder stores bile until it is needed for digestion.", "sac that stores bile",
      "膽囊會把膽汁存起來，等到消化需要時再放出。",
      "Kantung empedu menyimpan empedu sampai dibutuhkan untuk pencernaan.",
      "胆[たん]のうは消化[しょうか]に必要[ひつよう]になるまで胆汁[たんじゅう]をためます。",
      "La vésicule stocke la bile jusqu'à ce que la digestion en ait besoin."]] },
  { key: "ylen-05", num: 5, word: "sclera", ipa: "/ˈsklɪə.rə/", pos: "noun", match: "sclera|eye whites|whites of the eyes",
    zh: "眼白（鞏膜）",
    meaning: { en: "The white outer coat of the eye, which can turn yellow in jaundice." },
    ex: [["In jaundice, the sclera, or white of the eye, may look yellow.", "white outer coat of the eye",
      "黃疸時，眼白（鞏膜）可能看起來變黃。",
      "Saat penyakit kuning, sklera atau bagian putih mata bisa terlihat kuning.",
      "黄疸[おうだん]では、白目[しろめ]が黄色[きいろ]く見[み]えることがあります。",
      "Dans la jaunisse, la sclère, ou blanc de l'œil, peut paraître jaune."]] },
  { key: "ylen-06", num: 6, word: "pigment", ipa: "/ˈpɪɡ.mənt/", pos: "noun", match: "pigments?",
    zh: "色素",
    meaning: { en: "A substance that gives colour to skin, bile, or other tissues." },
    ex: [["Bilirubin is a yellow pigment produced when red blood cells break down.", "substance that gives colour",
      "膽紅素是紅血球分解時產生的黃色色素。",
      "Bilirubin adalah pigmen kuning yang muncul saat sel darah merah dibongkar.",
      "ビリルビンは赤血球[せっけっきゅう]が分解[ぶんかい]されるときにできる黄色[きいろ]い色素[しきそ]です。",
      "La bilirubine est un pigment jaune produit quand les globules rouges se dégradent."]] },
  { key: "ylen-07", num: 7, word: "obstruction", ipa: "/əbˈstrʌk.ʃən/", pos: "noun", match: "obstruction|obstruct",
    zh: "阻塞",
    meaning: { en: "A blockage that stops fluid, such as bile, from flowing normally." },
    ex: [["A gallstone can cause an obstruction in the bile duct.", "a blockage",
      "膽結石可能造成膽管阻塞。",
      "Batu empedu bisa bikin sumbatan di saluran empedu.",
      "胆石[たんせき]が胆管[たんかん]の閉塞[へいそく]を起[お]こすことがあります。",
      "Un calcul biliaire peut provoquer une obstruction du canal biliaire."]] },
  { key: "ylen-08", num: 8, word: "psoriasis", ipa: "/səˈraɪ.ə.sɪs/", pos: "noun", match: "psoriasis",
    zh: "乾癬",
    meaning: { en: "A skin condition that can also thicken and yellow the nails." },
    ex: [["Psoriasis can make nails thick, pitted, and yellow.", "skin condition that can affect nails",
      "乾癬可能讓指甲變厚、出現小凹點並變黃。",
      "Psoriasis bisa bikin kuku tebal, ada lekukan kecil, dan kuning.",
      "乾癬[かんせん]で爪[つめ]が厚[あつ]く、へこみ、黄色[きいろ]くなることがあります。",
      "Le psoriasis peut rendre les ongles épais, ponctués et jaunes."]] },
  { key: "ylen-09", num: 9, word: "dermatologist", ipa: "/ˌdɜː.məˈtɒl.ə.dʒɪst/", pos: "noun", match: "dermatologists?",
    zh: "皮膚科醫師",
    meaning: { en: "A doctor who specialises in skin, hair, and nails." },
    ex: [["A dermatologist can check a thick or crumbly nail.", "doctor for skin and nails",
      "皮膚科醫師可以檢查變厚或容易碎的指甲。",
      "Dokter kulit bisa memeriksa kuku yang tebal atau gampang remuk.",
      "皮膚科[ひふか]の医師[いし]は、厚[あつ]いまたはもろい爪[つめ]を確認[かくにん]できます。",
      "Un dermatologue peut examiner un ongle épais ou friable."]] },
];

// ID: 15 words (7 level-1 beginner + 8 level-2 high-beginner), natural spoken Indonesian, NEVER "Anda", no Chinese in reveal
const ID_RAW = [
  ["ylid-01", 1, "kuning", "yellow", "黃色", "adj.", "Kalau putih mata kelihatan kuning, lebih baik dicek ke dokter.", "If the whites of the eyes look yellow, it is better to get checked by a doctor."],
  ["ylid-02", 1, "kuku", "nail", "指甲", "n.", "Kuku yang kuning belum tentu tanda penyakit kuning.", "Yellow nails are not necessarily a sign of jaundice."],
  ["ylid-03", 1, "hati", "liver", "肝臟", "n.", "Hati olah pigmen kuning lalu kirim lewat empedu ke usus.", "The liver processes the yellow pigment and sends it through bile to the intestine."],
  ["ylid-04", 1, "mata", "eye", "眼睛", "n.", "Lihat bagian putih mata di cahaya siang biar lebih jelas.", "Look at the whites of the eyes in daylight so it is clearer."],
  ["ylid-05", 1, "kulit", "skin", "皮膚", "n.", "Kulit bisa kelihatan kuning, tapi cek juga bagian putih mata.", "The skin can look yellow, but check the whites of the eyes too."],
  ["ylid-06", 1, "darah", "blood", "血液", "n.", "Tes darah bisa lihat kadar bilirubin dan fungsi hati.", "A blood test can show the bilirubin level and liver function."],
  ["ylid-07", 1, "dokter", "doctor", "醫師", "n.", "Kalau kuku tebal atau rapuh, lebih baik tanya dokter.", "If a nail is thick or crumbly, it is better to ask a doctor."],
  ["ylid-08", 2, "empedu", "bile", "膽汁", "n.", "Empedu bawa bilirubin dari hati ke usus.", "Bile carries bilirubin from the liver to the intestine."],
  ["ylid-09", 2, "kantung empedu", "gallbladder", "膽囊", "n.", "Kantung empedu nyimpen empedu di bawah hati.", "The gallbladder stores bile under the liver."],
  ["ylid-10", 2, "saluran empedu", "bile duct", "膽管", "n.", "Kalau saluran empedu tersumbat, empedu nggak bisa mengalir.", "If the bile duct is blocked, bile cannot flow."],
  ["ylid-11", 2, "penyakit kuning", "jaundice", "黃疸", "n.", "Penyakit kuning bikin kulit dan putih mata jadi kuning.", "Jaundice makes the skin and the whites of the eyes yellow."],
  ["ylid-12", 2, "bilirubin", "bilirubin", "膽紅素", "n.", "Bilirubin itu pigmen kuning dari sel darah merah yang tua.", "Bilirubin is the yellow pigment from old red blood cells."],
  ["ylid-13", 2, "batu empedu", "gallstone", "膽結石", "n.", "Batu empedu bisa nyumbat saluran empedu.", "A gallstone can block the bile duct."],
  ["ylid-14", 2, "hepatitis", "hepatitis", "肝炎", "n.", "Hepatitis B atau C bisa ganggu kerja hati.", "Hepatitis B or C can interfere with how the liver works."],
  ["ylid-15", 2, "jamur kuku", "nail fungus", "灰指甲", "n.", "Jamur kuku bisa bikin kuku kuning dan menebal.", "Nail fungus can make a nail yellow and thick."],
];

export const YELLOW_VOCAB_ID = ID_RAW.map(([key, level, word, en, zh, sub, exId, exEn], i) => ({
  key, num: i + 1, deck: "id", level, word, html: escH(word), sub, en, zh,
  ex: [[exId, "", exEn, escH(exId)]],
}));

const JA_RAW = [
  ["ylja-01", "黄色[きいろ]い", "yellow", "黃色的", "i-adj.", "白目[しろめ]が黄色[きいろ]いときは、昼[ひる]の光[ひかり]で見[み]ます。", "When the whites of the eyes are yellow, look in daylight."],
  ["ylja-02", "爪[つめ]", "nail", "指甲", "n.", "爪[つめ]が黄色[きいろ]くても、黄疸[おうだん]とは限[かぎ]りません。", "Even if a nail is yellow, it is not necessarily jaundice."],
  ["ylja-03", "肝臓[かんぞう]", "liver", "肝臟", "n.", "肝臓[かんぞう]は黄色[きいろ]い色素[しきそ]を処理[しょり]します。", "The liver processes the yellow pigment."],
  ["ylja-04", "目[め]", "eye", "眼睛", "n.", "目[め]の白[しろ]いところを明[あか]るいところで見[み]ます。", "Look at the white part of the eye in a bright place."],
  ["ylja-05", "皮膚[ひふ]", "skin", "皮膚", "n.", "皮膚[ひふ]が黄色[きいろ]いときは、白目[しろめ]も見[み]ます。", "When the skin is yellow, also look at the whites of the eyes."],
  ["ylja-06", "病院[びょういん]", "hospital", "醫院", "n.", "黄疸[おうだん]に熱[ねつ]と痛[いた]みがあるときは、すぐ病院[びょういん]へ行[い]きます。", "If jaundice comes with fever and pain, go to the hospital right away."],
  ["ylja-07", "検査[けんさ]", "test / examination", "檢查", "n.", "血液[けつえき]の検査[けんさ]でビリルビンを調[しら]べます。", "A blood test checks bilirubin."],
  ["ylja-08", "薬[くすり]", "medicine", "藥", "n.", "知[し]らない薬[くすり]や民間薬[みんかんやく]は、勝手[かって]に飲[の]まないでください。", "Please do not take unknown medicines or herbal remedies on your own."],
];

export const YELLOW_VOCAB_JA = JA_RAW.map(([key, raw, en, zh, sub, exRaw, exEn], i) => ({
  key, num: i + 1, deck: "ja", word: plainJa(raw), html: rubyJa(raw), sub, en, zh,
  ex: [[plainJa(exRaw), "", exEn, rubyJa(exRaw)]],
}));

const COLLOC_ID = [
  [["warna kuning", "body", "yellow colour"], ["kuku kuning", "health", "yellow nail"], ["putih mata kuning", "health", "yellow eye whites"]],
  [["kuku tangan", "body", "fingernail"], ["potong kuku", "daily", "cut nails"], ["kuku tebal", "health", "thick nail"]],
  [["hati sehat", "health", "healthy liver"], ["fungsi hati", "clinic", "liver function"], ["sakit hati", "health", "liver trouble"]],
  [["putih mata", "body", "white of the eye"], ["mata kuning", "health", "yellow eye"], ["cek mata", "clinic", "check the eyes"]],
  [["kulit kuning", "health", "yellow skin"], ["kulit gatal", "health", "itchy skin"], ["warna kulit", "body", "skin colour"]],
  [["tes darah", "clinic", "blood test"], ["cek darah", "clinic", "check blood"], ["sel darah merah", "body", "red blood cell"]],
  [["tanya dokter", "clinic", "ask a doctor"], ["ke dokter", "clinic", "go to the doctor"], ["dokter kulit", "clinic", "skin doctor"]],
  [["cairan empedu", "body", "bile fluid"], ["empedu kuning", "body", "yellow bile"], ["aliran empedu", "body", "bile flow"]],
  [["batu kantung empedu", "health", "gallbladder stone"], ["kantung empedu sakit", "health", "painful gallbladder"], ["cek kantung empedu", "clinic", "check the gallbladder"]],
  [["saluran empedu tersumbat", "health", "blocked bile duct"], ["saluran empedu sempit", "health", "narrow bile duct"], ["cek saluran empedu", "clinic", "check the bile duct"]],
  [["gejala penyakit kuning", "health", "jaundice symptoms"], ["bayi penyakit kuning", "health", "newborn jaundice"], ["cek penyakit kuning", "clinic", "check for jaundice"]],
  [["kadar bilirubin", "clinic", "bilirubin level"], ["bilirubin tinggi", "health", "high bilirubin"], ["tes bilirubin", "clinic", "bilirubin test"]],
  [["batu empedu kecil", "health", "small gallstone"], ["nyeri batu empedu", "health", "gallstone pain"], ["operasi batu empedu", "clinic", "gallstone surgery"]],
  [["tes hepatitis", "clinic", "hepatitis test"], ["hepatitis B", "health", "hepatitis B"], ["hepatitis C", "health", "hepatitis C"]],
  [["obat jamur kuku", "clinic", "nail fungus medicine"], ["kuku kena jamur", "health", "nail with fungus"], ["cegah jamur kuku", "daily", "prevent nail fungus"]],
];

YELLOW_VOCAB_ID.forEach((v, i) => {
  v.colloc = COLLOC_ID[i].map(([text, dom, en], j) => ({ key: v.key + "-c" + (j + 1), text, html: escH(text), dom, en }));
});

const COLLOC_JA = [
  [["黄色[きいろ]い色[いろ]", "body", "yellow colour"], ["黄色[きいろ]い爪[つめ]", "health", "yellow nail"], ["黄色[きいろ]くなる", "health", "become yellow"]],
  [["爪[つめ]を切[き]る", "daily", "cut nails"], ["手[て]の爪[つめ]", "body", "fingernail"], ["爪[つめ]が厚[あつ]い", "health", "thick nail"]],
  [["肝臓[かんぞう]の検査[けんさ]", "clinic", "liver test"], ["肝臓[かんぞう]が疲[つか]れる", "health", "liver is tired"], ["肝臓[かんぞう]の働[はたら]き", "body", "liver function"]],
  [["目[め]が黄色[きいろ]い", "health", "eyes look yellow"], ["目[め]を見[み]る", "daily", "look at the eyes"], ["白[しろ]い目[め]", "body", "white of the eye"]],
  [["皮膚[ひふ]が黄色[きいろ]い", "health", "yellow skin"], ["皮膚[ひふ]がかゆい", "health", "itchy skin"], ["皮膚[ひふ]の色[いろ]", "body", "skin colour"]],
  [["病院[びょういん]へ行[い]く", "clinic", "go to the hospital"], ["近[ちか]くの病院[びょういん]", "daily", "nearby hospital"], ["病院[びょういん]で検査[けんさ]", "clinic", "test at the hospital"]],
  [["検査[けんさ]を受[う]ける", "clinic", "have a test"], ["血液[けつえき]の検査[けんさ]", "clinic", "blood test"], ["検査[けんさ]の結果[けっか]", "clinic", "test result"]],
  [["薬[くすり]を飲[の]む", "daily", "take medicine"], ["薬[くすり]の相談[そうだん]", "clinic", "ask about medicine"], ["知[し]らない薬[くすり]", "health", "unknown medicine"]],
];

YELLOW_VOCAB_JA.forEach((v, i) => {
  v.colloc = COLLOC_JA[i].map(([raw, dom, en], j) => ({ key: v.key + "-c" + (j + 1), text: plainJa(raw), html: rubyJa(raw), dom, en }));
});

export const YELLOW_VOCAB_DECKS = { en: YELLOW_VOCAB_EN, id: YELLOW_VOCAB_ID, ja: YELLOW_VOCAB_JA };

export const YELLOWV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: { en: "Yellow Nails & Jaundice vocabulary", "zh-TW": "黃指甲與黃疸單字", id: "Kosakata Kuku Kuning & Penyakit Kuning", ja: "黄色[きいろ]い爪[つめ]と黄疸[おうだん]の単語[たんご]", fr: "Vocabulaire ongles jaunes & jaunisse" },
  back: { en: "Back", "zh-TW": "返回", id: "Kembali", ja: "戻[もど]る", fr: "Retour" },
  basic: { en: "Beginner", "zh-TW": "初階", id: "Dasar", ja: "初級[しょきゅう]", fr: "Débutant" },
  mid: { en: "Lower-intermediate", "zh-TW": "初中階", id: "Dasar-menengah", ja: "初中級[しょちゅうきゅう]", fr: "Pré-intermédiaire" },
};
