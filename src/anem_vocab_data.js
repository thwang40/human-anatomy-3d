// Vocabulary cards for the Anemia topic.
import { plainJa, rubyJa } from "./vocab_beg.js";

const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export const ANEM_VOCAB_EN = [
  { key: "anen-01", num: 1, word: "anemia", ipa: "/əˈniː.mi.ə/", pos: "noun", match: "anemia",
    zh: "貧血；紅血球或血紅素不足，身體送氧能力下降",
    meaning: { en: "A condition in which the blood has too few red blood cells or too little hemoglobin to carry enough oxygen." },
    ex: [["Her doctor said her tiredness and dizziness were caused by anemia.", "low red blood cells or hemoglobin",
      "醫師說她的疲倦和頭暈是貧血造成的。",
      "Dokternya bilang rasa capek dan pusingnya disebabkan oleh anemia.",
      "お医者[いしゃ]さんは、彼女[かのじょ]の疲[つか]れやめまいは貧血[ひんけつ]が原因[げんいん]だと言[い]いました。",
      "Son médecin a dit que sa fatigue et ses vertiges étaient dus à l'anémie."]] },
  { key: "anen-02", num: 2, word: "hemoglobin", ipa: "/ˌhiː.məˈɡloʊ.bɪn/", pos: "noun", match: "hemoglobin",
    zh: "血紅素；紅血球裡靠鐵抓住氧氣的蛋白質",
    meaning: { en: "The iron-containing protein in red blood cells that carries oxygen around the body." },
    ex: [["Hemoglobin uses iron to grab oxygen in the lungs and deliver it to the rest of the body.", "oxygen-carrying protein",
      "血紅素利用鐵在肺部抓住氧氣，再送到全身。",
      "Hemoglobin pakai zat besi buat megang oksigen di paru-paru dan ngirimnya ke seluruh badan.",
      "ヘモグロビンは鉄[てつ]を使[つか]って肺[はい]で酸素[さんそ]をつかみ、体[からだ]じゅうに運[はこ]びます。",
      "L'hémoglobine utilise le fer pour capter l'oxygène dans les poumons et le distribuer dans tout le corps."]] },
  { key: "anen-03", num: 3, word: "iron deficiency", ipa: "/ˈaɪ.ərn dɪˌfɪʃ.ən.si/", pos: "noun", match: "iron deficiency",
    zh: "缺鐵；身體儲存的鐵不夠",
    meaning: { en: "A lack of iron in the body, the most common cause of anemia." },
    ex: [["Iron deficiency can show up in a ferritin test before the hemoglobin level starts to fall.", "not enough iron",
      "缺鐵可以在血紅素開始下降之前，就從鐵蛋白檢查看出來。",
      "Kekurangan zat besi bisa kelihatan di tes feritin sebelum angka hemoglobin mulai turun.",
      "鉄[てつ]不足[ぶそく]は、ヘモグロビンが下[さ]がり始[はじ]める前[まえ]に、フェリチンの検査[けんさ]でわかることがあります。",
      "Une carence en fer peut apparaître dans un dosage de la ferritine avant que l'hémoglobine ne commence à baisser."]] },
  { key: "anen-04", num: 4, word: "fatigue", ipa: "/fəˈtiːɡ/", pos: "noun", match: "fatigue",
    zh: "疲倦、疲勞",
    meaning: { en: "A strong feeling of tiredness that does not go away with a little rest." },
    ex: [["Constant fatigue and getting out of breath on the stairs can be early signs of anemia.", "deep tiredness",
      "一直疲倦、爬樓梯就喘，可能是貧血的早期徵兆。",
      "Rasa capek terus-menerus dan ngos-ngosan pas naik tangga bisa jadi tanda awal anemia.",
      "いつも疲[つか]れている、階段[かいだん]で息切[いきぎ]れがする、というのは貧血[ひんけつ]の早[はや]いサインかもしれません。",
      "Une fatigue constante et un essoufflement dans les escaliers peuvent être des signes précoces d'anémie."]] },
  { key: "anen-05", num: 5, word: "bone marrow", ipa: "/boʊn ˈmer.oʊ/", pos: "noun", match: "bone marrow",
    zh: "骨髓；骨頭裡製造血球的柔軟組織",
    meaning: { en: "The soft tissue inside bones where new blood cells are made." },
    ex: [["Bone marrow works like a factory that produces new red blood cells every day.", "blood-cell factory inside bones",
      "骨髓就像一座工廠，每天製造新的紅血球。",
      "Sumsum tulang kerja kayak pabrik yang tiap hari bikin sel darah merah baru.",
      "骨髄[こつずい]は、毎日[まいにち]新[あたら]しい赤血球[せっけっきゅう]を作[つく]る工場[こうじょう]のように働[はたら]きます。",
      "La moelle osseuse fonctionne comme une usine qui produit chaque jour de nouveaux globules rouges."]] },
  { key: "anen-06", num: 6, word: "dizziness", ipa: "/ˈdɪz.i.nəs/", pos: "noun", match: "dizziness",
    zh: "頭暈",
    meaning: { en: "A feeling that you or the room is spinning, or that you might faint." },
    ex: [["Sudden dizziness when you stand up is worth mentioning to your doctor.", "feeling faint or spinning",
      "站起來時突然頭暈，值得跟醫師提一下。",
      "Pusing mendadak pas berdiri itu perlu diceritain ke dokter.",
      "立[た]ち上[あ]がったときに急[きゅう]にめまいがしたら、お医者[いしゃ]さんに話[はな]しましょう。",
      "Des vertiges soudains quand vous vous levez méritent d'être signalés à votre médecin."]] },
  { key: "anen-07", num: 7, word: "pale", ipa: "/peɪl/", pos: "adjective", match: "pale",
    zh: "蒼白的、偏白的",
    meaning: { en: "Lighter in color than usual, often used for skin, lips or the inside of the eyelid." },
    ex: [["The inside of her lower eyelid looked pale, which can be a sign of anemia.", "lighter than normal",
      "她下眼瞼內側看起來偏白，這可能是貧血的徵兆。",
      "Bagian dalam kelopak mata bawahnya kelihatan pucat, dan itu bisa jadi tanda anemia.",
      "彼女[かのじょ]の下[した]まぶたの内側[うちがわ]は白[しろ]っぽく、貧血[ひんけつ]のサインかもしれません。",
      "L'intérieur de sa paupière inférieure paraissait pâle, ce qui peut être un signe d'anémie."]] },
  { key: "anen-08", num: 8, word: "ferritin", ipa: "/ˈfer.ɪ.tɪn/", pos: "noun", match: "ferritin",
    zh: "鐵蛋白；反映身體儲存鐵量的指標",
    meaning: { en: "A protein that stores iron; a blood test for it shows how much iron the body has saved." },
    ex: [["A low ferritin level means the body's iron warehouse is running empty.", "iron-storage marker",
      "鐵蛋白偏低，代表身體的存鐵倉庫快要空了。",
      "Angka feritin yang rendah artinya gudang zat besi di badan mulai kosong.",
      "フェリチンが低[ひく]いと、体[からだ]の鉄[てつ]の倉庫[そうこ]が空[から]になりかけているということです。",
      "Un taux de ferritine bas signifie que les réserves de fer du corps sont presque vides."]] },
  { key: "anen-09", num: 9, word: "supplement", ipa: "/ˈsʌp.lɪ.mənt/", pos: "noun", match: "supplements?",
    zh: "補充品、補充劑",
    meaning: { en: "A pill or product taken to add a nutrient, such as iron, that the diet or body lacks." },
    ex: [["Take an iron supplement only as your doctor advises, because not every anemia is caused by low iron.", "extra nutrient in pill form",
      "鐵劑補充品要照醫師建議吃，因為不是每種貧血都是缺鐵造成的。",
      "Minum suplemen zat besi cuma sesuai saran dokter, karena nggak semua anemia disebabkan kurang besi.",
      "鉄[てつ]のサプリメントは、お医者[いしゃ]さんの言[い]うとおりに飲[の]みましょう。貧血[ひんけつ]は全部[ぜんぶ]が鉄[てつ]不足[ぶそく]ではないからです。",
      "Ne prenez un complément de fer que sur avis médical, car toutes les anémies ne viennent pas d'un manque de fer."]] },
];

const ID_RAW = [
  // level 1: 初階 (7)
  ["anid-01", 1, "darah", "blood", "血液", "n.", "Darah bawa oksigen ke seluruh badan lewat sel darah merah.", "Blood carries oxygen to the whole body through red blood cells."],
  ["anid-02", 1, "capek", "tired", "累、疲倦", "adj.", "Kalau gampang capek dan naik tangga ngos-ngosan, mungkin itu tanda anemia.", "If you get tired easily and are out of breath on stairs, it may be a sign of anemia."],
  ["anid-03", 1, "pusing", "dizzy", "頭暈", "adj.", "Dia sering pusing pas berdiri, jadi dia pergi cek darah ke dokter.", "She often feels dizzy when standing up, so she went to the doctor for a blood test."],
  ["anid-04", 1, "pucat", "pale", "蒼白", "adj.", "Bibir dan kelopak mata bagian dalam yang pucat bisa jadi tanda anemia.", "Pale lips and pale inner eyelids can be a sign of anemia."],
  ["anid-05", 1, "tulang", "bone", "骨頭", "n.", "Di dalam tulang besar ada sumsum yang bikin sel darah baru.", "Inside big bones there is marrow that makes new blood cells."],
  ["anid-06", 1, "oksigen", "oxygen", "氧氣", "n.", "Hemoglobin di sel darah merah bawa oksigen dari paru-paru ke seluruh badan.", "Hemoglobin in red blood cells carries oxygen from the lungs to the whole body."],
  ["anid-07", 1, "besi", "iron", "鐵", "n.", "Zat besi penting banget buat bikin hemoglobin, jadi jangan sampai kurang.", "Iron is very important for making hemoglobin, so don't let it run low."],
  // level 2: 初中階 (8)
  ["anid-08", 2, "anemia", "anemia", "貧血", "n.", "Anemia itu bukan penyakit akhir, tapi petunjuk kalau ada sesuatu yang perlu dicari.", "Anemia is not the final diagnosis, but a clue that something needs to be found."],
  ["anid-09", 2, "sumsum", "marrow", "骨髓", "n.", "Sumsum tulang itu kayak pabrik yang tiap hari bikin sel darah merah baru.", "Bone marrow is like a factory that makes new red blood cells every day."],
  ["anid-10", 2, "limpa", "spleen", "脾臟", "n.", "Limpa bongkar sel darah merah yang udah tua dan daur ulang zat besinya.", "The spleen breaks down old red blood cells and recycles their iron."],
  ["anid-11", 2, "feritin", "ferritin", "鐵蛋白", "n.", "Feritin nunjukin simpanan zat besi, jadi bisa ketemu kekurangan besi lebih awal.", "Ferritin shows iron stores, so iron deficiency can be found earlier."],
  ["anid-12", 2, "talasemia", "thalassemia", "地中海型貧血", "n.", "Talasemia ringan biasanya nggak ada gejala dan bukan karena kurang zat besi.", "Mild thalassemia usually has no symptoms and is not caused by a lack of iron."],
  ["anid-13", 2, "kurang", "lacking / not enough", "缺少、不足", "adj.", "Kalau zat besi kurang, badan nggak bisa bikin cukup hemoglobin.", "When iron is lacking, the body can't make enough hemoglobin."],
  ["anid-14", 2, "suplemen", "supplement", "補充品", "n.", "Suplemen zat besi diminum sesuai saran dokter, jangan dosis tinggi sendiri.", "Iron supplements should be taken as the doctor advises, not at a high dose on your own."],
  ["anid-15", 2, "napas", "breath", "呼吸、氣息", "n.", "Kalau napas sesak berat atau dada nyeri, cepat pergi ke dokter.", "If you have severe shortness of breath or chest pain, go to the doctor quickly."],
];

export const ANEM_VOCAB_ID = ID_RAW.map(([key, level, word, en, zh, sub, exId, exEn], i) => ({
  key, num: i + 1, deck: "id", level, word, html: escH(word), sub, en, zh,
  ex: [[exId, "", exEn, escH(exId)]],
}));

const JA_RAW = [
  ["anaja-01", "貧血[ひんけつ]", "anemia", "貧血", "n.", "貧血[ひんけつ]のときは、疲[つか]れやすくなります。", "When you have anemia, you tire easily."],
  ["anaja-02", "血[ち]", "blood", "血", "n.", "血[ち]は、体[からだ]じゅうに酸素[さんそ]を運[はこ]びます。", "Blood carries oxygen around the body."],
  ["anaja-03", "鉄[てつ]", "iron", "鐵", "n.", "鉄[てつ]が足[た]りないと、貧血[ひんけつ]になりやすいです。", "When iron is lacking, anemia is more likely."],
  ["anaja-04", "疲[つか]れる", "to get tired", "累、疲倦", "v.", "最近[さいきん]、階段[かいだん]を上[のぼ]るとすぐ疲[つか]れます。", "Recently, I get tired quickly when I go up the stairs."],
  ["anaja-05", "骨[ほね]", "bone", "骨頭", "n.", "骨[ほね]の中[なか]で、新[あたら]しい血[ち]が作[つく]られます。", "New blood is made inside the bones."],
  ["anaja-06", "白[しろ]い", "white / pale", "白的、蒼白", "adj.", "貧血[ひんけつ]のときは、くちびるが白[しろ]っぽくなります。", "With anemia, the lips can look pale."],
  ["anaja-07", "検査[けんさ]", "test / examination", "檢查", "n.", "血液[けつえき]の検査[けんさ]で、貧血[ひんけつ]かどうかがわかります。", "A blood test shows whether you have anemia."],
  ["anaja-08", "薬[くすり]", "medicine", "藥", "n.", "鉄[てつ]の薬[くすり]は、お医者[いしゃ]さんの言[い]うとおりに飲[の]みます。", "Take iron medicine exactly as the doctor says."],
];

export const ANEM_VOCAB_JA = JA_RAW.map(([key, raw, en, zh, sub, exJa, exEn], i) => ({
  key, num: i + 1, deck: "ja", word: plainJa(raw), html: rubyJa(raw), sub, en, zh,
  ex: [[plainJa(exJa), "", exEn, rubyJa(exJa)]],
}));

const COLLOC_ID = [
  [["donor darah", "health", "blood donation"], ["golongan darah", "health", "blood type"], ["darah merah", "body", "red blood"]],
  [["capek banget", "daily", "very tired"], ["capek kerja", "work", "tired from work"], ["capek jalan", "travel", "tired from walking"]],
  [["pusing kepala", "health", "dizzy head"], ["pusing dikit", "health", "a little dizzy"], ["obat pusing", "clinic", "medicine for dizziness"]],
  [["wajah pucat", "body", "pale face"], ["pucat banget", "health", "very pale"], ["kulit pucat", "body", "pale skin"]],
  [["tulang kaki", "body", "leg bone"], ["tulang patah", "health", "broken bone"], ["tulang ikan", "food", "fish bone"]],
  [["oksigen di udara", "daily", "oxygen in the air"], ["tabung oksigen", "clinic", "oxygen tank"], ["butuh oksigen", "health", "need oxygen"]],
  [["pagar besi", "home", "iron fence"], ["pintu besi", "home", "iron door"], ["besi tua", "daily", "scrap iron"]],
  [["kena anemia", "health", "have anemia"], ["anemia ringan", "health", "mild anemia"], ["cek anemia", "clinic", "check for anemia"]],
  [["sumsum tulang", "body", "bone marrow"], ["sumsum tulang belakang", "body", "spinal cord"], ["makan sumsum", "food", "eat marrow"]],
  [["limpa besar", "clinic", "enlarged spleen"], ["sakit di limpa", "health", "pain in the spleen"], ["periksa limpa", "clinic", "examine the spleen"]],
  [["cek feritin", "clinic", "check ferritin"], ["feritin rendah", "health", "low ferritin"], ["hasil feritin", "clinic", "ferritin result"]],
  [["tes talasemia", "clinic", "thalassemia test"], ["talasemia ringan", "health", "mild thalassemia"], ["pembawa talasemia", "health", "thalassemia carrier"]],
  [["uang kurang", "daily", "not enough money"], ["kurang tidur", "daily", "lack of sleep"], ["kurang air", "daily", "lack of water"]],
  [["suplemen vitamin", "health", "vitamin supplement"], ["beli suplemen", "daily", "buy a supplement"], ["minum suplemen", "health", "take a supplement"]],
  [["tarik napas", "daily", "breathe in"], ["napas panjang", "daily", "deep breath"], ["sesak napas", "health", "shortness of breath"]],
];

const COLLOC_JA = [
  [["貧血[ひんけつ]の検査[けんさ]", "clinic", "anemia test"], ["貧血[ひんけつ]になる", "health", "become anemic"], ["軽[かる]い貧血[ひんけつ]", "health", "mild anemia"]],
  [["血[ち]が出[で]る", "health", "bleed"], ["血[ち]の色[いろ]", "body", "color of blood"], ["血[ち]を止[と]める", "health", "stop the bleeding"]],
  [["鉄[てつ]の橋[はし]", "daily", "iron bridge"], ["鉄[てつ]が足[た]りない", "health", "not enough iron"], ["鉄[てつ]の箱[はこ]", "daily", "iron box"]],
  [["仕事[しごと]で疲[つか]れる", "work", "get tired from work"], ["とても疲[つか]れる", "daily", "get very tired"], ["疲[つか]れた顔[かお]", "daily", "tired face"]],
  [["骨[ほね]が折[お]れる", "health", "break a bone"], ["魚[さかな]の骨[ほね]", "food", "fish bone"], ["強[つよ]い骨[ほね]", "body", "strong bones"]],
  [["白[しろ]いシャツ", "daily", "white shirt"], ["白[しろ]い花[はな]", "daily", "white flower"], ["白[しろ]い紙[かみ]", "daily", "white paper"]],
  [["病院[びょういん]で検査[けんさ]", "clinic", "test at the hospital"], ["検査[けんさ]の結果[けっか]", "clinic", "test result"], ["検査[けんさ]を受[う]ける", "clinic", "have a test"]],
  [["薬[くすり]を飲[の]む", "health", "take medicine"], ["かぜ薬[ぐすり]", "clinic", "cold medicine"], ["薬[くすり]を買[か]う", "daily", "buy medicine"]],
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
parseC(ANEM_VOCAB_ID, COLLOC_ID, false);
parseC(ANEM_VOCAB_JA, COLLOC_JA, true);

export const ANEM_VOCAB_DECKS = { en: ANEM_VOCAB_EN, id: ANEM_VOCAB_ID, ja: ANEM_VOCAB_JA };

export const ANEMV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: { en: "Anemia vocabulary", "zh-TW": "認識貧血單字", id: "Kosakata Anemia", ja: "貧血[ひんけつ]の単語[たんご]", fr: "Vocabulaire de l'anémie" },
  back: { en: "Back", "zh-TW": "返回", id: "Kembali", ja: "戻[もど]る", fr: "Retour" },
  basic: { en: "Beginner", "zh-TW": "初階", id: "Dasar", ja: "初級[しょきゅう]", fr: "Débutant" },
  mid: { en: "Lower-intermediate", "zh-TW": "初中階", id: "Dasar-menengah", ja: "初中級[しょちゅうきゅう]", fr: "Pré-intermédiaire" },
};
