// Vocabulary cards for the Fatty Liver topic.
import { plainJa, rubyJa } from "./vocab_beg.js";

const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export const LIVER_VOCAB_EN = [
  { key: "lven-01", num: 1, word: "fatty liver", ipa: "/ˌfæt.i ˈlɪv.ɚ/", pos: "noun", match: "fatty liver",
    zh: "脂肪肝；肝臟囤積過多脂肪",
    meaning: { en: "A condition in which too much fat builds up inside the liver." },
    ex: [["Fatty liver often causes no pain, so many people only find it during a checkup.", "too much fat in the liver",
      "脂肪肝通常不會痛，所以很多人是在健檢時才發現。",
      "Perlemakan hati sering nggak bikin sakit, jadi banyak orang baru tahu waktu cek kesehatan.",
      "脂肪肝[しぼうかん]は痛[いた]くないことが多[おお]いので、健診[けんしん]で見[み]つかる人[ひと]が多[おお]いです。",
      "La stéatose ne fait souvent pas mal, donc beaucoup de gens la découvrent lors d'un bilan."]] },
  { key: "lven-02", num: 2, word: "enzyme", ipa: "/ˈen.zaɪm/", pos: "noun", match: "enzymes?",
    zh: "酵素；幫助身體進行化學反應的蛋白質",
    meaning: { en: "A protein that helps chemical reactions happen in the body." },
    ex: [["GOT and GPT are enzymes that normally stay inside liver cells.", "protein that drives body reactions",
      "GOT 和 GPT 是原本待在肝細胞裡的酵素。",
      "GOT dan GPT itu enzim yang biasanya ada di dalam sel hati.",
      "GOT と GPT は、ふだん肝細胞[かんさいぼう]の中[なか]にある酵素[こうそ]です。",
      "Les GOT et GPT sont des enzymes qui restent normalement dans les cellules du foie."]] },
  { key: "lven-03", num: 3, word: "inflammation", ipa: "/ˌɪn.fləˈmeɪ.ʃən/", pos: "noun", match: "inflammation",
    zh: "發炎、炎症",
    meaning: { en: "The body's response to injury or irritation, often with swelling or damage to tissue." },
    ex: [["Long-lasting inflammation can slowly damage the liver.", "the body's reaction to injury",
      "長期的發炎會慢慢傷害肝臟。",
      "Radang yang lama bisa pelan-pelan ngerusak hati.",
      "長[なが]く続[つづ]く炎症[えんしょう]は、肝臓[かんぞう]を少[すこ]しずつ傷[いた]めます。",
      "Une inflammation qui dure peut abîmer le foie peu à peu."]] },
  { key: "lven-04", num: 4, word: "fibrosis", ipa: "/faɪˈbroʊ.sɪs/", pos: "noun", match: "fibrosis",
    zh: "纖維化；組織反覆受傷後形成的疤痕",
    meaning: { en: "The build-up of scar tissue after repeated injury or inflammation." },
    ex: [["Fibrosis means scar tissue has started to form in the liver.", "scar tissue forming",
      "纖維化代表肝臟已經開始形成疤痕組織。",
      "Fibrosis artinya jaringan parut mulai terbentuk di hati.",
      "線維化[せんいか]とは、肝臓[かんぞう]に傷[きず]あとができ始[はじ]めたということです。",
      "La fibrose signifie que du tissu cicatriciel a commencé à se former dans le foie."]] },
  { key: "lven-05", num: 5, word: "metabolism", ipa: "/məˈtæb.ə.lɪ.zəm/", pos: "noun", match: "metabolism",
    zh: "新陳代謝；身體把食物轉成能量並處理物質的過程",
    meaning: { en: "The chemical processes that turn food into energy and handle substances in the body." },
    ex: [["The liver plays a central role in the body's metabolism.", "how the body processes energy and substances",
      "肝臟在身體的新陳代謝中扮演核心角色。",
      "Hati punya peran utama dalam metabolisme badan.",
      "肝臓[かんぞう]は、体[からだ]の代謝[たいしゃ]で中心[ちゅうしん]の役割[やくわり]を持[も]ちます。",
      "Le foie joue un rôle central dans le métabolisme du corps."]] },
  { key: "lven-06", num: 6, word: "fructose", ipa: "/ˈfrʌk.toʊs/", pos: "noun", match: "fructose",
    zh: "果糖；水果和許多含糖飲料中的糖",
    meaning: { en: "A type of sugar found in fruit and often added to sweet drinks." },
    ex: [["Too much fructose from sweet drinks can end up as fat in the liver.", "a sugar in fruit and sweet drinks",
      "含糖飲料裡過多的果糖，可能最後變成肝臟裡的脂肪。",
      "Fruktosa yang kebanyakan dari minuman manis bisa jadi lemak di hati.",
      "甘[あま]い飲[の]み物[もの]の果糖[かとう]が多[おお]すぎると、肝臓[かんぞう]の脂肪[しぼう]になることがあります。",
      "Trop de fructose venant des boissons sucrées peut finir en graisse dans le foie."]] },
  { key: "lven-07", num: 7, word: "reversible", ipa: "/rɪˈvɝː.sə.bəl/", pos: "adjective", match: "reversible",
    zh: "可逆的；可以恢復原狀的",
    meaning: { en: "Able to be changed back to the earlier, healthier state." },
    ex: [["Simple fatty liver is often reversible with weight loss and better habits.", "able to go back to normal",
      "單純脂肪肝常常可以透過減重和改善習慣而逆轉。",
      "Perlemakan hati biasa sering bisa pulih dengan turun berat badan dan kebiasaan yang lebih baik.",
      "単純[たんじゅん]な脂肪肝[しぼうかん]は、減量[げんりょう]や生活[せいかつ]の改善[かいぜん]で元[もと]に戻[もど]せることが多[おお]いです。",
      "Une stéatose simple est souvent réversible grâce à une perte de poids et de meilleures habitudes."]] },
  { key: "lven-08", num: 8, word: "cirrhosis", ipa: "/səˈroʊ.sɪs/", pos: "noun", match: "cirrhosis",
    zh: "肝硬化；肝臟長期受傷後變硬、結疤",
    meaning: { en: "Advanced scarring that makes the liver hard and stops it from working well." },
    ex: [["If fibrosis continues for many years, it can lead to cirrhosis.", "advanced scarring of the liver",
      "如果纖維化持續很多年，可能發展成肝硬化。",
      "Kalau fibrosis jalan terus bertahun-tahun, bisa jadi sirosis.",
      "線維化[せんいか]が何年[なんねん]も続[つづ]くと、肝硬変[かんこうへん]になることがあります。",
      "Si la fibrose continue pendant de nombreuses années, elle peut mener à une cirrhose."]] },
  { key: "lven-09", num: 9, word: "ultrasound", ipa: "/ˈʌl.trə.saʊnd/", pos: "noun", match: "ultrasounds?",
    zh: "超音波檢查",
    meaning: { en: "An imaging test that uses sound waves to look inside the body." },
    ex: [["An abdominal ultrasound can show whether the liver looks fatty.", "scan using sound waves",
      "腹部超音波可以看出肝臟是否看起來有脂肪堆積。",
      "USG perut bisa nunjukkin apakah hati kelihatan berlemak.",
      "お腹[なか]の超音波[ちょうおんぱ]で、肝臓[かんぞう]に脂肪[しぼう]があるかどうかがわかります。",
      "Une échographie abdominale peut montrer si le foie paraît gras."]] },
];

const ID_RAW = [
  ["lvid-01", 1, "hati", "liver", "肝臟", "n.", "Hati itu kayak pabrik kimia yang kerja 24 jam.", "The liver is like a chemical plant that works 24 hours."],
  ["lvid-02", 1, "lemak", "fat", "脂肪", "n.", "Lemak bisa numpuk di hati kalau gula kebanyakan.", "Fat can pile up in the liver when there is too much sugar."],
  ["lvid-03", 1, "gula", "sugar", "糖", "n.", "Gula di minuman manis bisa diubah jadi lemak oleh hati.", "Sugar in sweet drinks can be turned into fat by the liver."],
  ["lvid-04", 1, "minum", "to drink", "喝", "v.", "Kurangi minum minuman manis biar hati nggak numpuk lemak.", "Cut down on sweet drinks so the liver does not store fat."],
  ["lvid-05", 1, "berat", "weight / heavy", "體重、重的", "n.", "Turun berat badan lima persen bisa ngurangin lemak di hati.", "Losing five percent of body weight can reduce fat in the liver."],
  ["lvid-06", 1, "perut", "belly / stomach", "肚子", "n.", "Lemak di perut juga bisa bikin lemak numpuk di hati.", "Belly fat can also make fat pile up in the liver."],
  ["lvid-07", 1, "sehat", "healthy", "健康的", "adj.", "Hati yang sehat biasanya nggak terasa sakit.", "A healthy liver usually does not feel painful."],
  ["lvid-08", 2, "enzim", "enzyme", "酵素", "n.", "Enzim hati bisa bocor ke darah waktu sel hati meradang.", "Liver enzymes can leak into the blood when liver cells are inflamed."],
  ["lvid-09", 2, "radang", "inflammation", "發炎", "n.", "Radang yang terus-terusan bisa ninggalin bekas luka di hati.", "Ongoing inflammation can leave scars in the liver."],
  ["lvid-10", 2, "fibrosis", "fibrosis", "纖維化", "n.", "Fibrosis artinya hati mulai punya jaringan parut.", "Fibrosis means the liver is starting to have scar tissue."],
  ["lvid-11", 2, "sirosis", "cirrhosis", "肝硬化", "n.", "Sirosis bikin hati keras dan naikin risiko kanker hati.", "Cirrhosis makes the liver hard and raises the risk of liver cancer."],
  ["lvid-12", 2, "fruktosa", "fructose", "果糖", "n.", "Fruktosa di minuman manis bisa jadi lemak di hati.", "Fructose in sweet drinks can become fat in the liver."],
  ["lvid-13", 2, "metabolisme", "metabolism", "新陳代謝", "n.", "Hati punya peran besar dalam metabolisme badan.", "The liver has a big role in the body's metabolism."],
  ["lvid-14", 2, "USG", "ultrasound", "超音波", "n.", "USG perut bisa nunjukkin perlemakan hati.", "An abdominal ultrasound can show fatty liver."],
  ["lvid-15", 2, "pulih", "to recover", "恢復、逆轉", "v.", "Perlemakan hati biasa masih bisa pulih kalau kebiasaan diperbaiki.", "Simple fatty liver can still recover if habits are improved."],
];

export const LIVER_VOCAB_ID = ID_RAW.map(([key, level, word, en, zh, sub, exId, exEn], i) => ({
  key, num: i + 1, deck: "id", level, word, html: escH(word), sub, en, zh,
  ex: [[exId, "", exEn, escH(exId)]],
}));

const JA_RAW = [
  ["lvja-01", "肝臓[かんぞう]", "liver", "肝臟", "n.", "肝臓[かんぞう]は、体[からだ]の化学工場[かがくこうじょう]のような臓器[ぞうき]です。", "The liver is an organ like the body's chemical plant."],
  ["lvja-02", "脂肪[しぼう]", "fat", "脂肪", "n.", "脂肪[しぼう]が肝臓[かんぞう]にたまることがあります。", "Fat can build up in the liver."],
  ["lvja-03", "砂糖[さとう]", "sugar", "糖、砂糖", "n.", "砂糖[さとう]の多[おお]い飲[の]み物[もの]は、肝臓[かんぞう]の負担[ふたん]になります。", "Drinks with a lot of sugar are a burden on the liver."],
  ["lvja-04", "飲[の]む", "to drink", "喝", "v.", "甘[あま]い飲[の]み物[もの]を飲[の]みすぎないようにしましょう。", "Try not to drink too many sweet drinks."],
  ["lvja-05", "体重[たいじゅう]", "body weight", "體重", "n.", "体重[たいじゅう]を少[すこ]し減[へ]らすと、肝臓[かんぞう]の脂肪[しぼう]も減[へ]ります。", "Losing a little weight also reduces fat in the liver."],
  ["lvja-06", "お腹[なか]", "belly / stomach", "肚子", "n.", "お腹[なか]の脂肪[しぼう]は、肝臓[かんぞう]にも関係[かんけい]します。", "Belly fat is also related to the liver."],
  ["lvja-07", "検査[けんさ]", "test / examination", "檢查", "n.", "肝臓[かんぞう]の検査[けんさ]では、血液検査[けつえきけんさ]と超音波[ちょうおんぱ]を使[つか]います。", "Liver checks use blood tests and ultrasound."],
  ["lvja-08", "治[なお]る", "to get better / recover", "恢復、痊癒", "v.", "脂肪肝[しぼうかん]は、早[はや]いうちなら治[なお]りやすいです。", "Fatty liver is easier to reverse when it is found early."],
];

export const LIVER_VOCAB_JA = JA_RAW.map(([key, raw, en, zh, sub, exJa, exEn], i) => ({
  key, num: i + 1, deck: "ja", word: plainJa(raw), html: rubyJa(raw), sub, en, zh,
  ex: [[plainJa(exJa), "", exEn, rubyJa(exJa)]],
}));

const COLLOC_ID = [
  [["hati ayam", "food", "chicken liver"], ["sakit hati", "health", "liver trouble / hurt feelings"], ["hati sehat", "health", "healthy liver"]],
  [["lemak perut", "body", "belly fat"], ["daging lemak", "food", "fatty meat"], ["lemak sehat", "health", "healthy fat"]],
  [["gula pasir", "food", "granulated sugar"], ["teh gula", "food", "sweet tea"], ["gula merah", "food", "palm sugar"]],
  [["minum air", "daily", "drink water"], ["minum obat", "health", "take medicine"], ["minum kopi", "daily", "drink coffee"]],
  [["berat badan", "body", "body weight"], ["tas berat", "daily", "heavy bag"], ["badan berat", "body", "heavy body"]],
  [["sakit perut", "health", "stomachache"], ["perut lapar", "daily", "hungry stomach"], ["perut besar", "body", "big belly"]],
  [["badan sehat", "health", "healthy body"], ["makanan sehat", "food", "healthy food"], ["hidup sehat", "daily", "healthy life"]],
  [["enzim hati", "health", "liver enzyme"], ["cek enzim", "clinic", "enzyme test"], ["enzim tinggi", "health", "high enzyme"]],
  [["radang tenggorokan", "health", "sore throat"], ["obat radang", "clinic", "inflammation medicine"], ["radang kulit", "health", "skin inflammation"]],
  [["cek fibrosis", "clinic", "fibrosis check"], ["fibrosis hati", "health", "liver fibrosis"], ["hasil fibrosis", "clinic", "fibrosis result"]],
  [["sirosis hati", "health", "liver cirrhosis"], ["cek sirosis", "clinic", "cirrhosis check"], ["risiko sirosis", "health", "cirrhosis risk"]],
  [["fruktosa buah", "food", "fruit fructose"], ["sirup fruktosa", "food", "fructose syrup"], ["fruktosa tinggi", "food", "high fructose"]],
  [["metabolisme tubuh", "health", "body metabolism"], ["metabolisme cepat", "health", "fast metabolism"], ["cek metabolisme", "clinic", "metabolism check"]],
  [["USG perut", "clinic", "abdominal ultrasound"], ["hasil USG", "clinic", "ultrasound result"], ["jadwal USG", "clinic", "ultrasound appointment"]],
  [["cepat pulih", "health", "recover quickly"], ["sudah pulih", "health", "already recovered"], ["pulih total", "health", "fully recovered"]],
];

const COLLOC_JA = [
  [["肝臓[かんぞう]の検査[けんさ]", "clinic", "liver test"], ["肝臓[かんぞう]が疲[つか]れる", "health", "the liver gets tired"], ["肝臓[かんぞう]の病気[びょうき]", "health", "liver disease"]],
  [["脂肪[しぼう]が多[おお]い", "health", "a lot of fat"], ["お腹[なか]の脂肪[しぼう]", "body", "belly fat"], ["脂肪[しぼう]を減[へ]らす", "health", "reduce fat"]],
  [["砂糖[さとう]を入[い]れる", "daily", "add sugar"], ["砂糖[さとう]が少[すく]ない", "daily", "little sugar"], ["砂糖[さとう]を買[か]う", "daily", "buy sugar"]],
  [["水[みず]を飲[の]む", "daily", "drink water"], ["薬[くすり]を飲[の]む", "health", "take medicine"], ["お茶[ちゃ]を飲[の]む", "daily", "drink tea"]],
  [["体重[たいじゅう]を測[はか]る", "health", "weigh oneself"], ["体重[たいじゅう]が減[へ]る", "health", "weight goes down"], ["体重[たいじゅう]が増[ふ]える", "health", "weight goes up"]],
  [["お腹[なか]が痛[いた]い", "health", "stomachache"], ["お腹[なか]がすく", "daily", "feel hungry"], ["お腹[なか]がいっぱい", "daily", "full stomach"]],
  [["病院[びょういん]で検査[けんさ]", "clinic", "test at the hospital"], ["検査[けんさ]の結果[けっか]", "clinic", "test result"], ["検査[けんさ]を受[う]ける", "clinic", "have a test"]],
  [["かぜが治[なお]る", "health", "recover from a cold"], ["病気[びょうき]が治[なお]る", "health", "recover from illness"], ["早[はや]く治[なお]る", "health", "get better quickly"]],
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
parseC(LIVER_VOCAB_ID, COLLOC_ID, false);
parseC(LIVER_VOCAB_JA, COLLOC_JA, true);

export const LIVER_VOCAB_DECKS = { en: LIVER_VOCAB_EN, id: LIVER_VOCAB_ID, ja: LIVER_VOCAB_JA };

export const LIVERV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: { en: "Fatty liver vocabulary", "zh-TW": "脂肪肝與肝功能單字", id: "Kosakata Perlemakan Hati", ja: "脂肪肝[しぼうかん]の単語[たんご]", fr: "Vocabulaire de la stéatose" },
  back: { en: "Back", "zh-TW": "返回", id: "Kembali", ja: "戻[もど]る", fr: "Retour" },
  basic: { en: "Beginner", "zh-TW": "初階", id: "Dasar", ja: "初級[しょきゅう]", fr: "Débutant" },
  mid: { en: "Lower-intermediate", "zh-TW": "初中階", id: "Dasar-menengah", ja: "初中級[しょちゅうきゅう]", fr: "Pré-intermédiaire" },
};
