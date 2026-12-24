// Vocabulary cards for the Cholesterol & LDL topic.
import { plainJa, rubyJa } from "./vocab_beg.js";

const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export const CHOL_VOCAB_EN = [
  { key: "ken-01", num: 1, word: "cholesterol", ipa: "/kəˈles.tə.rɔːl/", pos: "noun", match: "cholesterol",
    zh: "膽固醇；身體用來做細胞膜、荷爾蒙的蠟狀原料",
    meaning: { en: "A waxy substance the body needs to build cell walls and make hormones." },
    ex: [["Most of the cholesterol in your blood is made by your liver, not eaten at dinner.", "waxy body fat",
      "血液裡大部分的膽固醇是肝臟自己做的，不是晚餐吃進來的。",
      "Kebanyakan kolesterol di darah kamu dibikin sama hati sendiri, bukan dari makan malam.",
      "血液[けつえき]のコレステロールの多[おお]くは、夕食[ゆうしょく]ではなく肝臓[かんぞう]が作[つく]ります。",
      "La plupart du cholestérol dans le sang est fabriqué par le foie, pas mangé au dîner."]] },
  { key: "ken-02", num: 2, word: "lipoprotein", ipa: "/ˌlɪp.oʊˈproʊ.tiːn/", pos: "noun", match: "lipoproteins?",
    zh: "脂蛋白；在血液裡載運膽固醇的小貨車（LDL、HDL 都是）",
    meaning: { en: "A tiny carrier that transports fats like cholesterol through the blood." },
    ex: [["Since fat can't dissolve in water, lipoproteins act like trucks that carry cholesterol around.", "fat-carrying particle",
      "因為油不溶於水，脂蛋白就像貨車一樣把膽固醇載來載去。",
      "Karena lemak nggak bisa larut di air, lipoprotein jadi kayak truk yang bawa kolesterol ke mana-mana.",
      "脂肪[しぼう]は水[みず]にとけないので、リポたんぱくがトラックのようにコレステロールを運[はこ]びます。",
      "Comme la graisse ne se dissout pas dans l'eau, les lipoprotéines transportent le cholestérol."]] },
  { key: "ken-03", num: 3, word: "plaque", ipa: "/plæk/", pos: "noun", match: "plaques?",
    zh: "斑塊；堆在血管內壁的黃白色油垢狀堆積",
    meaning: { en: "A build-up of fat, cholesterol and cells inside an artery wall." },
    ex: [["Over the years, plaque buildup can make an artery narrower, a bit like grime inside a pipe.", "artery deposit",
      "經過好幾年，斑塊堆積會讓血管變窄，有點像水管內壁的油垢。",
      "Bertahun-tahun, plak yang numpuk bisa bikin pembuluh makin sempit, mirip kerak di dalam pipa.",
      "何年[なんねん]もかけてプラークがたまると、血管[けっかん]がせまくなります。",
      "Au fil des années, l'accumulation de plaque peut rétrécir une artère."]] },
  { key: "ken-04", num: 4, word: "artery", ipa: "/ˈɑːr.t̬ɚ.i/", pos: "noun", match: "arter(y|ies)",
    zh: "動脈；把血液從心臟送到全身的血管",
    meaning: { en: "A blood vessel that carries blood away from the heart to the rest of the body." },
    ex: [["The coronary arteries supply the heart muscle itself with oxygen-rich blood.", "blood vessel from the heart",
      "冠狀動脈負責把含氧豐富的血液送到心臟肌肉本身。",
      "Pembuluh koroner ngasih darah penuh oksigen ke otot jantung sendiri.",
      "冠動脈[かんどうみゃく]は心臓[しんぞう]の筋肉[きんにく]に血液[けつえき]を送[おく]ります。",
      "Les artères coronaires apportent du sang riche en oxygène au muscle cardiaque."]] },
  { key: "ken-05", num: 5, word: "saturated fat", ipa: "/ˌsætʃ.ə.reɪ.t̬ɪd ˈfæt/", pos: "noun", match: "saturated fats?",
    zh: "飽和脂肪；肥肉、奶油、酥皮裡常見、會讓 LDL 上升的脂肪",
    meaning: { en: "A type of fat, common in fatty meat, butter and pastries, that tends to raise LDL." },
    ex: [["Cutting back on saturated fat helps your liver clear out more LDL from the blood.", "fat in fatty meat & butter",
      "少吃飽和脂肪，能幫肝臟從血液裡清掉更多 LDL。",
      "Kurangin lemak jenuh bantu hati kamu buang lebih banyak LDL dari darah.",
      "飽和[ほうわ]脂肪[しぼう]をへらすと、肝臓[かんぞう]がLDLをよく取[と]りのぞけます。",
      "Réduire les graisses saturées aide le foie à éliminer plus de LDL du sang."]] },
  { key: "ken-06", num: 6, word: "soluble fiber", ipa: "/ˌsɑːl.jə.bəl ˈfaɪ.bɚ/", pos: "noun", match: "soluble fib(er|re)s?",
    zh: "水溶性膳食纖維；燕麥、豆類裡能在腸道吸住膽酸的纖維",
    meaning: { en: "Fiber that forms a gel in the gut and helps carry cholesterol out of the body." },
    ex: [["Oatmeal is rich in soluble fiber, which works like a sponge soaking up cholesterol in your gut.", "gel-forming fiber",
      "燕麥富含水溶性纖維，在腸道裡像海綿一樣吸住膽固醇。",
      "Oatmeal kaya serat larut, yang kerja kayak spons nyerap kolesterol di usus.",
      "オートミールには水溶性[すいようせい]の食物繊維[しょくもつせんい]が多[おお]く、スポンジのように働[はたら]きます。",
      "Les flocons d'avoine sont riches en fibres solubles, qui agissent comme une éponge."]] },
  { key: "ken-07", num: 7, word: "triglyceride", ipa: "/traɪˈɡlɪs.ə.raɪd/", pos: "noun", match: "triglycerides?",
    zh: "三酸甘油酯；血液裡的另一種脂肪，常因甜食、酒精、高血糖而上升",
    meaning: { en: "A type of fat in the blood, often raised by sugar, alcohol or high blood sugar." },
    ex: [["Your triglyceride level should stay under 150 mg/dL, and it often rises when blood sugar is high.", "blood fat",
      "三酸甘油酯最好維持在 150 mg/dL 以下，血糖偏高時常常會跟著上升。",
      "Trigliserida sebaiknya di bawah 150 mg/dL, dan sering naik pas gula darah tinggi.",
      "中性脂肪[ちゅうせいしぼう]は150 mg/dL未満[みまん]が目安[めやす]で、血糖[けっとう]が高[たか]いと上[あ]がりやすいです。",
      "Le taux de triglycérides doit rester sous 150 mg/dL, et il monte souvent quand la glycémie est élevée."]] },
  { key: "ken-08", num: 8, word: "blood clot", ipa: "/ˈblʌd ˌklɑːt/", pos: "noun", match: "blood clots?",
    zh: "血塊、血栓；血液凝結成的團塊，可能堵住血管",
    meaning: { en: "A thickened lump of blood that can form suddenly and block a vessel." },
    ex: [["If a thin-capped plaque cracks open, a blood clot can form and block the artery within minutes.", "clump of thickened blood",
      "如果薄皮斑塊裂開，可能形成血塊，幾分鐘內堵住血管。",
      "Kalau plak yang kulitnya tipis pecah, gumpalan darah bisa kebentuk dan nutup pembuluh dalam beberapa menit.",
      "うすいふたのプラークが破[やぶ]れると、血[ち]のかたまりができて血管[けっかん]をふさぐことがあります。",
      "Si une plaque à fine coque se fissure, un caillot peut se former et boucher l'artère."]] },
  { key: "ken-09", num: 9, word: "circulation", ipa: "/ˌsɝː.kjəˈleɪ.ʃən/", pos: "noun", match: "circulation",
    zh: "血液循環；血液在心臟與全身血管之間流動",
    meaning: { en: "The movement of blood around the body, driven by the heart." },
    ex: [["Regular walking keeps your circulation healthy and helps raise your good cholesterol, HDL.", "blood flow around the body",
      "規律走路能讓血液循環保持健康，也有助於拉高好膽固醇 HDL。",
      "Jalan kaki rutin bikin sirkulasi darah sehat dan bantu naikin kolesterol baik, HDL.",
      "毎日[まいにち]歩[ある]くと、血液[けつえき]の流[なが]れがよくなり、HDLも上[あ]がりやすくなります。",
      "Marcher régulièrement garde une bonne circulation et aide à augmenter le bon cholestérol, le HDL."]] },
];

const ID_RAW = [
  // level 1: 初階 (7)
  ["kid-01", 1, "lemak", "fat", "脂肪、油脂", "n.", "Makanan yang banyak lemak jenuh, kayak daging berlemak sama mentega, bisa bikin LDL naik.", "Foods high in saturated fat, like fatty meat and butter, can make LDL go up."],
  ["kid-02", 1, "darah", "blood", "血液", "n.", "Buat cek kolesterol, kamu cuma perlu ambil sedikit darah di lab, biasanya pas lagi puasa.", "To check cholesterol, you only need a small blood sample at the lab, usually while fasting."],
  ["kid-03", 1, "hati", "liver", "肝臟", "n.", "Hati kita bikin sekitar tujuh sampai delapan puluh persen kolesterol di badan.", "Our liver makes about seventy to eighty percent of the cholesterol in the body."],
  ["kid-04", 1, "jantung", "heart", "心臟", "n.", "Kalau pembuluh di jantung tersumbat, itu bisa bikin serangan jantung, jadi LDL perlu dijaga.", "If an artery in the heart gets blocked, it can cause a heart attack, so LDL needs to be watched."],
  ["kid-05", 1, "telur", "egg", "蛋", "n.", "Buat kebanyakan orang, kuning telur nggak sepengaruh lemak jenuh buat naikin LDL.", "For most people, egg yolk doesn't raise LDL as much as saturated fat does."],
  ["kid-06", 1, "sayur", "vegetables", "蔬菜", "n.", "Makan sayur tiap hari itu enak banget buat nurunin kolesterol karena seratnya banyak.", "Eating vegetables every day is great for lowering cholesterol because they have lots of fiber."],
  ["kid-07", 1, "olahraga", "exercise / sport", "運動", "n.", "Olahraga kayak jalan cepat atau renang rutin bisa bantu naikin HDL, kolesterol baik.", "Exercise like regular brisk walking or swimming can help raise HDL, the good cholesterol."],
  // level 2: 初中階 (8)
  ["kid-08", 2, "pembuluh", "blood vessel", "血管", "n.", "LDL yang kebanyakan bisa nyelip ke dinding pembuluh dan lama-lama numpuk jadi plak.", "Too much LDL can slip into the vessel wall and slowly pile up into plaque."],
  ["kid-09", 2, "sumbat", "block / clog", "堵住、阻塞", "v.", "Kalau plak pecah, gumpalan darah bisa sumbat pembuluh dalam beberapa menit saja.", "If plaque ruptures, a blood clot can block the vessel in just a few minutes."],
  ["kid-10", 2, "sempit", "narrow", "狹窄", "adj.", "Makin tebal plaknya, jalan di dalam pembuluh makin sempit dan aliran darah makin pelan.", "The thicker the plaque, the narrower the passage inside the vessel and the slower the blood flow."],
  ["kid-11", 2, "serat", "fiber", "纖維", "n.", "Serat larut di havermut sama apel kerja kayak spons yang bawa kolesterol keluar dari usus.", "Soluble fiber in oats and apples works like a sponge that carries cholesterol out of the gut."],
  ["kid-12", 2, "turun", "go down / drop", "下降", "v.", "Habis tiga bulan jaga makan dan rutin jalan kaki, LDL aku turun cukup banyak.", "After three months of watching my diet and walking regularly, my LDL dropped quite a lot."],
  ["kid-13", 2, "obat", "medicine", "藥", "n.", "Kalau LDL tetap tinggi walau udah jaga makan, dokter bisa kasih obat kayak statin.", "If LDL stays high even after watching your diet, the doctor may give medicine like a statin."],
  ["kid-14", 2, "hasil", "result", "結果、報告", "n.", "Hasil cek darah nunjukin empat angka: kolesterol total, LDL, HDL, sama trigliserida.", "The blood test results show four numbers: total cholesterol, LDL, HDL, and triglycerides."],
  ["kid-15", 2, "keturunan", "heredity / family trait", "遺傳、體質", "n.", "Ada orang yang makannya udah ringan tapi LDL tetap tinggi karena faktor keturunan.", "Some people eat lightly but still have high LDL because of heredity."],
];

export const CHOL_VOCAB_ID = ID_RAW.map(([key, level, word, en, zh, sub, exId, exEn], i) => ({
  key, num: i + 1, deck: "id", level, word, html: escH(word), sub, en, zh,
  ex: [[exId, "", exEn, escH(exId)]],
}));

const JA_RAW = [
  ["kja-01", "コレステロール", "cholesterol", "膽固醇", "n.", "コレステロールは、体[からだ]の細胞[さいぼう]を作[つく]るのに必要[ひつよう]なものです。", "Cholesterol is something the body needs to build its cells."],
  ["kja-02", "血液[けつえき]", "blood", "血液", "n.", "血液[けつえき]の検査[けんさ]で、LDLやHDLの数字[すうじ]がわかります。", "A blood test shows your LDL and HDL numbers."],
  ["kja-03", "肝臓[かんぞう]", "liver", "肝臟", "n.", "肝臓[かんぞう]は、体[からだ]の中[なか]のコレステロールの多[おお]くを作[つく]っています。", "The liver makes most of the cholesterol in the body."],
  ["kja-04", "血管[けっかん]", "blood vessel", "血管", "n.", "LDLが多[おお]すぎると、血管[けっかん]のかべにたまりやすくなります。", "When there is too much LDL, it tends to build up in the vessel wall."],
  ["kja-05", "心臓[しんぞう]", "heart", "心臟", "n.", "心臓[しんぞう]の血管[けっかん]がつまると、心臓[しんぞう]がとても危[あぶ]なくなります。", "If an artery of the heart gets blocked, the heart is in great danger."],
  ["kja-06", "油[あぶら]", "oil / fat", "油、油脂", "n.", "バターよりオリーブオイルのような良[よ]い油[あぶら]を使[つか]うといいです。", "It's good to use healthy oils like olive oil instead of butter."],
  ["kja-07", "薬[くすり]", "medicine", "藥", "n.", "生活[せいかつ]を変[か]えてもLDLが高[たか]いときは、お医者[いしゃ]さんが薬[くすり]を出[だ]します。", "When LDL stays high even after changing your lifestyle, the doctor prescribes medicine."],
  ["kja-08", "運動[うんどう]", "exercise", "運動", "n.", "毎日[まいにち]の運動[うんどう]は、HDLを上[あ]げるのに役立[やくだ]ちます。", "Daily exercise helps raise HDL."],
];

export const CHOL_VOCAB_JA = JA_RAW.map(([key, raw, en, zh, sub, exJa, exEn], i) => ({
  key, num: i + 1, deck: "ja", word: plainJa(raw), html: rubyJa(raw), sub, en, zh,
  ex: [[plainJa(exJa), "", exEn, rubyJa(exJa)]],
}));

const COLLOC_ID = [
  [["lemak jenuh", "health", "saturated fat"], ["lemak perut", "body", "belly fat"], ["kurangi lemak", "health", "cut down fat"]],
  [["cek darah", "clinic", "blood test"], ["golongan darah", "body", "blood type"], ["donor darah", "clinic", "donate blood"]],
  [["hati sehat", "health", "healthy liver"], ["sakit hati", "daily", "hurt feelings / resentful"], ["hati ayam", "food", "chicken liver"]],
  [["jantung sehat", "health", "healthy heart"], ["detak jantung", "body", "heartbeat"], ["sakit jantung", "health", "heart disease"]],
  [["telur rebus", "food", "boiled egg"], ["telur goreng", "food", "fried egg"], ["putih telur", "food", "egg white"]],
  [["sayur hijau", "food", "green vegetables"], ["tumis sayur", "food", "stir-fried vegetables"], ["makan sayur", "daily", "eat vegetables"]],
  [["olahraga pagi", "daily", "morning exercise"], ["rutin olahraga", "health", "exercise regularly"], ["baju olahraga", "daily", "sportswear"]],
  [["pembuluh darah", "body", "blood vessel"], ["pembuluh kecil", "body", "small vessel"], ["pembuluh tersumbat", "health", "blocked vessel"]],
  [["saluran tersumbat", "daily", "clogged drain"], ["hidung tersumbat", "health", "stuffy nose"], ["sumbat botol", "daily", "bottle stopper"]],
  [["jalan sempit", "daily", "narrow road"], ["baju sempit", "daily", "tight clothes"], ["sempit sekali", "daily", "very narrow"]],
  [["serat makanan", "health", "dietary fiber"], ["banyak serat", "food", "high in fiber"], ["serat buah", "food", "fruit fiber"]],
  [["turun tangga", "daily", "go down the stairs"], ["harga turun", "daily", "price drops"], ["turun berat badan", "health", "lose weight"]],
  [["minum obat", "health", "take medicine"], ["obat batuk", "clinic", "cough medicine"], ["beli obat", "daily", "buy medicine"]],
  [["hasil bagus", "daily", "good result"], ["hasil ujian", "school", "exam result"], ["hasil lab", "clinic", "lab result"]],
  [["dari keturunan", "health", "hereditary"], ["penyakit keturunan", "health", "hereditary disease"], ["keturunan keluarga", "daily", "family lineage"]],
];

const COLLOC_JA = [
  [["コレステロールが高[たか]い", "health", "high cholesterol"], ["コレステロールの検査[けんさ]", "clinic", "cholesterol test"], ["コレステロールを下[さ]げる", "health", "lower cholesterol"]],
  [["血液[けつえき]検査[けんさ]", "clinic", "blood test"], ["血液[けつえき]の流[なが]れ", "body", "blood flow"], ["血液[けつえき]型[がた]", "body", "blood type"]],
  [["肝臓[かんぞう]の検査[けんさ]", "clinic", "liver exam"], ["元気[げんき]な肝臓[かんぞう]", "health", "healthy liver"], ["肝臓[かんぞう]を守[まも]る", "health", "protect the liver"]],
  [["細[ほそ]い血管[けっかん]", "body", "thin blood vessel"], ["血管[けっかん]がつまる", "health", "a vessel gets blocked"], ["心臓[しんぞう]の血管[けっかん]", "body", "heart artery"]],
  [["心臓[しんぞう]の音[おと]", "body", "heartbeat sound"], ["心臓[しんぞう]が強[つよ]い", "daily", "have strong nerves"], ["心臓[しんぞう]の病気[びょうき]", "health", "heart disease"]],
  [["油[あぶら]で揚[あ]げる", "food", "deep-fry in oil"], ["油[あぶら]が多[おお]い", "food", "oily / lots of fat"], ["油[あぶら]を使[つか]う", "daily", "use oil"]],
  [["薬[くすり]を飲[の]む", "health", "take medicine"], ["かぜ薬[ぐすり]", "clinic", "cold medicine"], ["薬[くすり]を買[か]う", "daily", "buy medicine"]],
  [["運動[うんどう]をする", "health", "exercise"], ["朝[あさ]の運動[うんどう]", "daily", "morning exercise"], ["毎日[まいにち]運動[うんどう]する", "health", "exercise every day"]],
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
parseC(CHOL_VOCAB_ID, COLLOC_ID, false);
parseC(CHOL_VOCAB_JA, COLLOC_JA, true);

export const CHOL_VOCAB_DECKS = { en: CHOL_VOCAB_EN, id: CHOL_VOCAB_ID, ja: CHOL_VOCAB_JA };

export const CHV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: { en: "Cholesterol & LDL vocabulary", "zh-TW": "膽固醇與 LDL 單字", id: "Kosakata Kolesterol & LDL", ja: "コレステロールの単語[たんご]", fr: "Vocabulaire cholestérol & LDL" },
  back: { en: "Back", "zh-TW": "返回", id: "Kembali", ja: "戻[もど]る", fr: "Retour" },
  basic: { en: "Beginner", "zh-TW": "初階", id: "Dasar", ja: "初級[しょきゅう]", fr: "Débutant" },
  mid: { en: "Lower-intermediate", "zh-TW": "初中階", id: "Dasar-menengah", ja: "初中級[しょちゅうきゅう]", fr: "Pré-intermédiaire" },
};
