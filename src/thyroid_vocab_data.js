// Vocabulary cards for the Thyroid topic.
import { plainJa, rubyJa } from "./vocab_beg.js";

const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export const THYROID_VOCAB_EN = [
  { key: "then-01", num: 1, word: "thyroid", ipa: "/ˈθaɪ.rɔɪd/", pos: "noun", match: "thyroid",
    zh: "甲狀腺",
    meaning: { en: "A small butterfly-shaped gland in the front of the neck that controls how fast the body uses energy." },
    ex: [["The thyroid sits in the front of the neck and works like a gas pedal.", "the neck gland",
      "甲狀腺位在脖子前方，作用就像油門。",
      "Tiroid ada di depan leher dan kerjanya kayak pedal gas.",
      "甲状腺[こうじょうせん]は首[くび]の前[まえ]にあり、アクセルのように働[はたら]きます。",
      "La thyroïde se trouve à l'avant du cou et agit comme une pédale d'accélérateur."]] },
  { key: "then-02", num: 2, word: "nodule", ipa: "/ˈnɒd.juːl/", pos: "noun", match: "nodules?",
    zh: "結節",
    meaning: { en: "A small lump or bump, often found on an ultrasound." },
    ex: [["A thyroid nodule is common, and most nodules are benign.", "a small lump",
      "甲狀腺結節很常見，而且大多數結節是良性的。",
      "Nodul tiroid itu umum, dan kebanyakan nodul jinak.",
      "甲状腺[こうじょうせん]の結節[けっせつ]はよくあり、多[おお]くは良性[りょうせい]です。",
      "Un nodule thyroïdien est fréquent, et la plupart des nodules sont bénins."]] },
  { key: "then-03", num: 3, word: "hormone", ipa: "/ˈhɔː.məʊn/", pos: "noun", match: "hormones?",
    zh: "荷爾蒙",
    meaning: { en: "A chemical messenger that tells organs how to work." },
    ex: [["Thyroid hormone helps set the speed of the body's metabolism.", "a chemical messenger",
      "甲狀腺荷爾蒙幫忙決定身體新陳代謝的速度。",
      "Hormon tiroid bantu atur kecepatan metabolisme badan.",
      "甲状腺[こうじょうせん]のホルモンは、体[からだ]の代謝[たいしゃ]の速[はや]さを決[き]めるのを助[たす]けます。",
      "L'hormone thyroïdienne aide à régler la vitesse du métabolisme."]] },
  { key: "then-04", num: 4, word: "metabolism", ipa: "/məˈtæb.ə.lɪ.zəm/", pos: "noun", match: "metabolism",
    zh: "新陳代謝",
    meaning: { en: "The way the body turns food into energy and uses it." },
    ex: [["When metabolism speeds up, people may feel hot and lose weight.", "how the body uses energy",
      "新陳代謝加快時，人可能會怕熱並變瘦。",
      "Kalau metabolisme makin cepat, orang bisa merasa panas dan berat badan turun.",
      "代謝[たいしゃ]が速[はや]くなると、暑[あつ]く感[かん]じたり、やせたりすることがあります。",
      "Quand le métabolisme s'accélère, on peut avoir chaud et perdre du poids."]] },
  { key: "then-05", num: 5, word: "palpitation", ipa: "/ˌpæl.pɪˈteɪ.ʃən/", pos: "noun", match: "palpitations?",
    zh: "心悸",
    meaning: { en: "A feeling that the heart is beating fast, hard, or unevenly." },
    ex: [["A palpitation can be a sign that the thyroid is working too hard.", "a racing heartbeat",
      "心悸可能代表甲狀腺工作得太努力。",
      "Jantung berdebar bisa jadi tanda tiroid kerja terlalu keras.",
      "動悸[どうき]は、甲状腺[こうじょうせん]が働[はたら]きすぎているサインかもしれません。",
      "Une palpitation peut être un signe que la thyroïde travaille trop."]] },
  { key: "then-06", num: 6, word: "fatigue", ipa: "/fəˈtiːɡ/", pos: "noun", match: "fatigue",
    zh: "疲倦",
    meaning: { en: "A strong feeling of tiredness that does not go away with rest." },
    ex: [["Ongoing fatigue, even after a full night of sleep, can happen with an underactive thyroid.", "deep tiredness",
      "即使睡了一整夜仍然持續疲倦，可能和甲狀腺功能低下有關。",
      "Capek yang terus ada, walaupun sudah tidur cukup, bisa terjadi waktu tiroid kurang aktif.",
      "よく寝[ね]ても疲[つか]れが続[つづ]くのは、甲状腺[こうじょうせん]の働[はたら]きが弱[よわ]いときにも起[お]こります。",
      "Une fatigue qui continue, même après une nuit complète, peut arriver quand la thyroïde est peu active."]] },
  { key: "then-07", num: 7, word: "benign", ipa: "/bɪˈnaɪn/", pos: "adjective", match: "benign",
    zh: "良性的",
    meaning: { en: "Not cancer, and not likely to cause serious harm." },
    ex: [["Most thyroid nodules are benign and only need regular follow-up.", "not cancer",
      "大多數甲狀腺結節是良性的，只需要定期追蹤。",
      "Kebanyakan nodul tiroid jinak dan cuma perlu kontrol rutin.",
      "甲状腺[こうじょうせん]の結節[けっせつ]の多[おお]くは良性[りょうせい]で、定期的[ていきてき]に見[み]るだけで足[た]ります。",
      "La plupart des nodules thyroïdiens sont bénins et demandent seulement un suivi régulier."]] },
  { key: "then-08", num: 8, word: "biopsy", ipa: "/ˈbaɪ.ɒp.si/", pos: "noun", match: "biops(?:y|ies)",
    zh: "切片、穿刺檢查",
    meaning: { en: "A test that takes a tiny sample of cells to look at more closely." },
    ex: [["A fine-needle biopsy can check a suspicious thyroid nodule in a few minutes.", "a small cell sample",
      "細針切片可以在幾分鐘內檢查可疑的甲狀腺結節。",
      "Biopsi jarum halus bisa cek nodul tiroid yang mencurigakan dalam beberapa menit.",
      "細[ほそ]い針[はり]の検査[けんさ]で、気[き]になる甲状腺[こうじょうせん]の結節[けっせつ]を数分[すうふん]で調[しら]べられます。",
      "Une biopsie à l'aiguille fine peut vérifier un nodule thyroïdien suspect en quelques minutes."]] },
  { key: "then-09", num: 9, word: "iodine", ipa: "/ˈaɪ.ə.diːn/", pos: "noun", match: "iodine",
    zh: "碘",
    meaning: { en: "A mineral the thyroid uses to make its hormone, found in seaweed and iodized salt." },
    ex: [["During a hyperthyroid flare, foods high in iodine are often limited.", "a mineral for thyroid hormone",
      "甲亢發作期間，通常會限制高碘食物。",
      "Waktu hipertiroid kambuh, makanan tinggi yodium biasanya dikurangi.",
      "甲状腺[こうじょうせん]が働[はたら]きすぎるときは、ヨウ素[そ]の多[おお]い食[た]べ物[もの]を控[ひか]えることが多[おお]いです。",
      "Pendant une poussée d'hyperthyroïdie, les aliments riches en iode sont souvent limités."]] },
];

const ID_RAW = [
  ["thid-01", 1, "leher", "neck", "脖子", "n.", "Tiroid ada di depan leher, bentuknya kayak kupu-kupu.", "The thyroid is in the front of the neck and looks like a butterfly."],
  ["thid-02", 1, "tiroid", "thyroid", "甲狀腺", "n.", "Tiroid ngatur seberapa cepat badan pakai energi.", "The thyroid sets how fast the body uses energy."],
  ["thid-03", 1, "lelah", "tired", "累", "adj.", "Kalau tiroid kurang aktif, badan bisa terasa lelah.", "When the thyroid is underactive, the body can feel tired."],
  ["thid-04", 1, "panas", "hot", "熱", "adj.", "Waktu tiroid terlalu aktif, badan gampang panas.", "When the thyroid is overactive, the body gets hot easily."],
  ["thid-05", 1, "dingin", "cold", "冷", "adj.", "Waktu tiroid kurang aktif, badan gampang dingin.", "When the thyroid is underactive, the body gets cold easily."],
  ["thid-06", 1, "berat", "weight", "體重", "n.", "Berat badan bisa turun walaupun makan banyak.", "Weight can go down even when you eat a lot."],
  ["thid-07", 1, "sehat", "healthy", "健康的", "adj.", "Nodul jinak biasanya nggak ganggu badan yang sehat.", "A benign nodule usually does not bother a healthy body."],
  ["thid-08", 2, "hormon", "hormone", "荷爾蒙", "n.", "Hormon tiroid kayak pedal gas untuk metabolisme.", "Thyroid hormone is like a gas pedal for metabolism."],
  ["thid-09", 2, "nodul", "nodule", "結節", "n.", "Nodul tiroid sering ketemu waktu USG leher.", "Thyroid nodules are often found during a neck ultrasound."],
  ["thid-10", 2, "jinak", "benign", "良性", "adj.", "Kebanyakan nodul tiroid jinak.", "Most thyroid nodules are benign."],
  ["thid-11", 2, "metabolisme", "metabolism", "新陳代謝", "n.", "Metabolisme bisa terlalu cepat atau terlalu lambat.", "Metabolism can be too fast or too slow."],
  ["thid-12", 2, "yodium", "iodine", "碘", "n.", "Yodium dipakai tiroid buat bikin hormon.", "Iodine is used by the thyroid to make hormone."],
  ["thid-13", 2, "biopsi", "biopsy", "切片檢查", "n.", "Biopsi jarum halus ambil sedikit sel buat dicek.", "A fine-needle biopsy takes a few cells to check."],
  ["thid-14", 2, "jantung", "heart", "心臟", "n.", "Jantung bisa berdebar kalau hormon tiroid kebanyakan.", "The heart can race when there is too much thyroid hormone."],
  ["thid-15", 2, "kontrol", "follow-up", "追蹤", "n.", "Kontrol rutin cukup untuk banyak nodul jinak.", "Regular follow-up is enough for many benign nodules."],
];

export const THYROID_VOCAB_ID = ID_RAW.map(([key, level, word, en, zh, sub, exId, exEn], i) => ({
  key, num: i + 1, deck: "id", level, word, html: escH(word), sub, en, zh,
  ex: [[exId, "", exEn, escH(exId)]],
}));

const JA_RAW = [
  ["thja-01", "首[くび]", "neck", "脖子", "n.", "甲状腺[こうじょうせん]は首[くび]の前[まえ]にあります。", "The thyroid is in the front of the neck."],
  ["thja-02", "甲状腺[こうじょうせん]", "thyroid", "甲狀腺", "n.", "甲状腺[こうじょうせん]は小[ちい]さな蝶[ちょう]のような形[かたち]です。", "The thyroid is shaped like a small butterfly."],
  ["thja-03", "疲[つか]れる", "to get tired", "疲倦", "v.", "よく寝[ね]ても疲[つか]れることがあります。", "You may feel tired even after sleeping well."],
  ["thja-04", "暑[あつ]い", "hot", "熱", "adj.", "暑[あつ]い日[ひ]は汗[あせ]をかきます。", "On a hot day, you sweat."],
  ["thja-05", "寒[さむ]い", "cold", "冷", "adj.", "寒[さむ]い日[ひ]は上着[うわぎ]を着[き]ます。", "On a cold day, you wear a jacket."],
  ["thja-06", "検査[けんさ]", "test / examination", "檢查", "n.", "甲状腺[こうじょうせん]の検査[けんさ]では血液[けつえき]を見[み]ます。", "A thyroid test looks at the blood."],
  ["thja-07", "薬[くすり]", "medicine", "藥", "n.", "薬[くすり]は朝[あさ]、空腹[くうふく]のときに飲[の]みます。", "The medicine is taken in the morning on an empty stomach."],
  ["thja-08", "結節[けっせつ]", "nodule", "結節", "n.", "結節[けっせつ]の多[おお]くは良性[りょうせい]です。", "Most nodules are benign."],
];

export const THYROID_VOCAB_JA = JA_RAW.map(([key, raw, en, zh, sub, exJa, exEn], i) => ({
  key, num: i + 1, deck: "ja", word: plainJa(raw), html: rubyJa(raw), sub, en, zh,
  ex: [[plainJa(exJa), "", exEn, rubyJa(exJa)]],
}));

const COLLOC_ID = [
  [["leher panjang", "body", "long neck"], ["sakit leher", "health", "neck pain"], ["leher baju", "daily", "shirt collar"]],
  [["cek tiroid", "clinic", "thyroid check"], ["tiroid sehat", "health", "healthy thyroid"], ["hormon tiroid", "health", "thyroid hormone"]],
  [["badan lelah", "health", "tired body"], ["cepat lelah", "health", "tire quickly"], ["lelah banget", "daily", "very tired"]],
  [["air panas", "daily", "hot water"], ["cuaca panas", "daily", "hot weather"], ["nasi panas", "food", "hot rice"]],
  [["air dingin", "daily", "cold water"], ["cuaca dingin", "daily", "cold weather"], ["minuman dingin", "food", "cold drink"]],
  [["berat badan", "body", "body weight"], ["tas berat", "daily", "heavy bag"], ["badan berat", "body", "heavy body"]],
  [["badan sehat", "health", "healthy body"], ["makanan sehat", "food", "healthy food"], ["hidup sehat", "daily", "healthy life"]],
  [["hormon tubuh", "health", "body hormone"], ["cek hormon", "clinic", "hormone test"], ["hormon tinggi", "health", "high hormone"]],
  [["nodul kecil", "health", "small nodule"], ["nodul jinak", "health", "benign nodule"], ["cek nodul", "clinic", "nodule check"]],
  [["tumor jinak", "health", "benign tumor"], ["hasil jinak", "clinic", "benign result"], ["jinak saja", "health", "just benign"]],
  [["metabolisme tubuh", "health", "body metabolism"], ["metabolisme cepat", "health", "fast metabolism"], ["cek metabolisme", "clinic", "metabolism check"]],
  [["garam yodium", "food", "iodized salt"], ["yodium tinggi", "food", "high iodine"], ["cek yodium", "clinic", "iodine test"]],
  [["hasil biopsi", "clinic", "biopsy result"], ["biopsi jarum", "clinic", "needle biopsy"], ["jadwal biopsi", "clinic", "biopsy appointment"]],
  [["detak jantung", "health", "heartbeat"], ["sakit jantung", "health", "heart trouble"], ["jantung sehat", "health", "healthy heart"]],
  [["kontrol rutin", "clinic", "regular checkup"], ["jadwal kontrol", "clinic", "checkup schedule"], ["kontrol gula", "health", "sugar check"]],
];

const COLLOC_JA = [
  [["首[くび]が長[なが]い", "body", "long neck"], ["首[くび]が痛[いた]い", "health", "neck pain"], ["首[くび]を回[まわ]す", "daily", "turn the neck"]],
  [["甲状腺[こうじょうせん]の検査[けんさ]", "clinic", "thyroid test"], ["甲状腺[こうじょうせん]の病気[びょうき]", "health", "thyroid disease"], ["甲状腺[こうじょうせん]の薬[くすり]", "health", "thyroid medicine"]],
  [["すぐ疲[つか]れる", "health", "get tired quickly"], ["体[からだ]が疲[つか]れる", "health", "the body gets tired"], ["疲[つか]れて寝[ね]る", "daily", "go to sleep tired"]],
  [["暑[あつ]い日[ひ]", "daily", "hot day"], ["暑[あつ]いお茶[ちゃ]", "food", "hot tea"], ["今日[きょう]は暑[あつ]い", "daily", "it is hot today"]],
  [["寒[さむ]い日[ひ]", "daily", "cold day"], ["寒[さむ]い朝[あさ]", "daily", "cold morning"], ["今日[きょう]は寒[さむ]い", "daily", "it is cold today"]],
  [["病院[びょういん]で検査[けんさ]", "clinic", "test at the hospital"], ["検査[けんさ]の結果[けっか]", "clinic", "test result"], ["検査[けんさ]を受[う]ける", "clinic", "have a test"]],
  [["薬[くすり]を飲[の]む", "health", "take medicine"], ["薬[くすり]を買[か]う", "daily", "buy medicine"], ["かぜの薬[くすり]", "health", "cold medicine"]],
  [["小[ちい]さい結節[けっせつ]", "health", "small nodule"], ["結節[けっせつ]の検査[けんさ]", "clinic", "nodule test"], ["良性[りょうせい]の結節[けっせつ]", "health", "benign nodule"]],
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
parseC(THYROID_VOCAB_ID, COLLOC_ID, false);
parseC(THYROID_VOCAB_JA, COLLOC_JA, true);

export const THYROID_VOCAB_DECKS = { en: THYROID_VOCAB_EN, id: THYROID_VOCAB_ID, ja: THYROID_VOCAB_JA };

export const THYROIDV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: { en: "Thyroid vocabulary", "zh-TW": "甲狀腺與結節單字", id: "Kosakata Tiroid", ja: "甲状腺[こうじょうせん]の単語[たんご]", fr: "Vocabulaire de la thyroïde" },
  back: { en: "Back", "zh-TW": "返回", id: "Kembali", ja: "戻[もど]る", fr: "Retour" },
  basic: { en: "Beginner", "zh-TW": "初階", id: "Dasar", ja: "初級[しょきゅう]", fr: "Débutant" },
  mid: { en: "Lower-intermediate", "zh-TW": "初中階", id: "Dasar-menengah", ja: "初中級[しょちゅうきゅう]", fr: "Pré-intermédiaire" },
};
