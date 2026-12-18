// Diabetes & Prediabetes vocabulary: EN (B2–C1), ID beginner + lower-intermediate (natural spoken), JA beginner (N5/N4, furigana).
// Keys are separate from main & hemorrhoid decks so existing audio file names never shift.
import { plainJa, rubyJa } from "./vocab_beg.js";
const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pad = (i) => String(i + 1).padStart(2, "0");

// EN (B2–C1): [word, ipa, pos, zh, match, sentence, context gloss, zh translation, id, ja, fr]
const EN = [
  ["prediabetes", "/ˌpriːdaɪəˈbiːtiːz/", "n.", "前期糖尿病（血糖偏高但還沒到糖尿病）", "prediabetes", "Prediabetes is an early warning sign, and lifestyle changes can still reverse it.", "clinic follow-up", "前期糖尿病是身體給的早期提醒，靠調整生活習慣還有機會逆轉。", "Pradiabetes itu tanda peringatan awal, dan perubahan gaya hidup masih bisa membalikkannya.", "糖尿病予備群は早めのサインで、生活習慣の見直しでまだ戻せる。", "Le prédiabète est un signal d’alerte précoce qu’un changement de mode de vie peut encore inverser."],
  ["insulin resistance", "/ˈɪnsəlɪn rɪˈzɪstəns/", "n.", "胰島素阻抗（細胞對胰島素變遲鈍）", "insulin resistance", "Cutting down belly fat is one of the fastest ways to improve insulin resistance.", "metabolic health", "減少腹部脂肪，是讓細胞重新對胰島素變靈敏最快的方法之一。", "Mengurangi lemak perut itu salah satu cara paling cepat buat memperbaiki resistensi insulin.", "おなかの脂肪を減らすことは、インスリン抵抗性を改善する近道のひとつだ。", "Réduire la graisse abdominale est l’un des moyens les plus rapides d’améliorer l’insulinorésistance."],
  ["fasting glucose", "/ˈfæstɪŋ ˈɡluːkoʊs/", "n.", "空腹血糖（沒吃東西時量的血糖）", "fasting glucose", "My fasting glucose crept up to 108 this morning after a late dinner.", "home monitoring", "昨晚吃得太晚，今天早上空腹血糖爬到 108。", "Gula darah puasaku pagi ini naik ke 108 gara-gara makan malam terlalu larut.", "昨夜遅く食べたせいか、今朝の空腹時血糖値は108まで上がった。", "Ma glycémie à jeun est montée à 108 ce matin après un dîner tardif."],
  ["blood sugar spike", "/blʌd ˈʃʊɡər spaɪk/", "n.", "血糖急升、血糖尖峰", "blood sugar spikes?", "Eating vegetables first helps blunt the blood sugar spike after a meal.", "nutrition advice", "吃飯先吃青菜，能幫你壓平飯後的血糖急升。", "Makan sayur dulu bantu meredam lonjakan gula darah habis makan.", "野菜から先に食べると、食後の急な血糖上昇をおさえられる。", "Manger des légumes en premier aide à atténuer le pic de glycémie après le repas."],
  ["visceral fat", "/ˈvɪsərəl fæt/", "n.", "內臟脂肪（包在肚子器官周圍的脂肪）", "visceral fat", "Visceral fat wraps around internal organs and makes insulin work less effectively.", "doctor’s explanation", "內臟脂肪會包在肚子裡的器官周圍，讓胰島素變得很難發揮作用。", "Lemak viseral membungkus organ dalam dan bikin insulin kurang efektif.", "内臓脂肪は臓器のまわりにつき、インスリンの効きを悪くする。", "La graisse viscérale entoure les organes internes et rend l’insuline moins efficace."],
  ["glycemic index", "/ɡlaɪˈsiːmɪk ˈɪndeks/", "n.", "升糖指數（食物讓血糖上升快慢的指標）", "glycemic index", "Swapping white rice for oats lowers the glycemic index of your breakfast.", "nutrition advice", "把白飯換成燕麥，就能讓早餐的血糖上升速度變慢。", "Ganti nasi putih ke oat bikin indeks glikemik sarapanmu jadi lebih rendah.", "白米をオートミールに変えると、朝食のGI値を下げられる。", "Remplacer le riz blanc par de l’avoine abaisse l’index glycémique du petit-déjeuner."],
  ["pancreas", "/ˈpæŋkriəs/", "n.", "胰臟（製造胰島素的器官）", "pancreas", "Your pancreas sits behind the stomach and releases insulin whenever blood sugar climbs.", "anatomy overview", "胰臟躲在胃後面，每次血糖一升高就會派出胰島素。", "Pankreas ada di belakang lambung dan melepas insulin tiap kali gula darah naik.", "膵臓は胃のうしろにあり、血糖値が上がるとインスリンを分泌する。", "Le pancréas se trouve derrière l’estomac et libère de l’insuline dès que la glycémie monte."],
  ["HbA1c", "/ˌeɪtʃ biː eɪ wʌn ˈsiː/", "n.", "糖化血色素（近兩三個月的平均血糖）", "HbA1c", "An HbA1c test gives you a reliable snapshot of your average blood sugar over three months.", "lab results", "糖化血色素就像過去三個月平均血糖的成績單。", "Tes HbA1c kasih gambaran rata-rata gula darahmu selama tiga bulan terakhir.", "HbA1c検査は過去3か月の平均血糖値をしっかり表してくれる。", "Le dosage de l’HbA1c donne un aperçu fiable de votre glycémie moyenne sur trois mois."],
  ["reversible", "/rɪˈvɜːrsəbl/", "adj.", "可逆轉的、能拉回正常的", "reversible", "If you catch prediabetes early, it is often reversible with steady diet and exercise.", "recovery milestone", "只要趁早發現，前期糖尿病常常靠穩定的飲食和運動就能拉回正常。", "Kalau ketahuan lebih awal, pradiabetes sering kali bisa dibalikkan lewat pola makan dan olahraga rutin.", "早めに見つかれば、糖尿病予備群は食事と運動で元に戻せることが多い。", "Pris à temps, le prédiabète est souvent réversible grâce à l’alimentation et à l’exercice."],
];
const EN_MEAN = [
  "a stage where blood sugar is higher than normal but not yet Type 2 diabetes",
  "a state where body cells stop responding smoothly to insulin",
  "the blood sugar level measured after not eating for at least 8 hours",
  "a sharp, sudden rise in blood sugar, usually right after eating carbs",
  "deep abdominal fat stored around organs like the liver and pancreas",
  "a scale showing how quickly a food raises blood sugar",
  "an organ behind the stomach that makes insulin to regulate blood sugar",
  "a blood test showing your average blood sugar over the past 2–3 months",
  "able to be turned back or returned to a normal, healthy state",
];
export const DM_VOCAB_EN = EN.map((f, i) => ({
  deck: "en", num: i + 1, word: f[0], ipa: f[1], pos: f[2],
  key: "den-" + f[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  match: f[4], zh: f[3],
  meaning: { en: EN_MEAN[i], "zh-TW": f[3] },
  ex: [[f[5], f[6], f[7], f[8], f[9], f[10]]],
}));

// ID: [word, pos, zh, en, sentence, zh translation, English translation, level (1=初階, 2=初中階)]
const ID = [
  ["gula darah", "n.", "血糖", "blood sugar", "Gula darah pagiku hari ini agak tinggi.", "我今天早上的血糖有點高。", "My morning blood sugar is a bit high today.", 1],
  ["puasa", "v./n.", "空腹、禁食", "to fast", "Sebelum cek darah, aku harus puasa delapan jam.", "抽血檢查前我必須空腹八小時。", "Before the blood test, I have to fast for eight hours.", 1],
  ["lapar", "adj.", "餓", "hungry", "Kalau kurang makan sayur, aku cepat lapar banget.", "如果蔬菜吃太少，我很快就會超餓。", "If I don't eat enough veggies, I get hungry really fast.", 1],
  ["olahraga", "n./v.", "運動", "exercise", "Aku rutin olahraga biar gula darah tetap stabil.", "我規律運動，好讓血糖保持穩定。", "I exercise regularly so my blood sugar stays steady.", 1],
  ["tidur", "v.", "睡覺", "to sleep", "Jangan tidur terlalu malam, nanti gula pagi naik.", "不要太晚睡，不然早上血糖會升高。", "Don't go to sleep too late, or your morning sugar will rise.", 1],
  ["makan", "v.", "吃", "to eat", "Makan sayur dulu, baru nasi, biar nggak cepat naik.", "先吃蔬菜再吃飯，血糖才不會升太快。", "Eat veggies first, then rice, so it doesn't spike fast.", 1],
  ["cek", "v.", "檢查、測量", "to check", "Aku selalu cek gula darah habis bangun tidur.", "我起床後一定會量血糖。", "I always check my blood sugar after waking up.", 1],
  ["berat badan", "n.", "體重", "body weight", "Turun berat badan dikit aja udah bantu banget.", "體重只要降一點點就很有幫助。", "Losing even a little weight helps a lot.", 2],
  ["kencing", "v.", "小便、排尿", "to urinate", "Kalau gula darah tinggi, biasanya jadi sering kencing.", "血糖高的時候，通常會變得很常跑廁所。", "When blood sugar is high, you usually urinate more often.", 2],
  ["haus", "adj.", "口渴", "thirsty", "Kok akhir-akhir ini aku gampang haus banget ya.", "奇怪，最近我怎麼這麼容易口渴。", "Why have I been getting so thirsty lately?", 2],
  ["lelah", "adj.", "疲倦、累", "tired / fatigued", "Habis makan manis banyak, badanku malah cepat lelah.", "吃完太多甜食後，身體反而很快覺得累。", "After eating lots of sweets, my body actually tires quickly.", 2],
  ["serat", "n.", "膳食纖維", "fiber", "Makanan tinggi serat bikin gula darah lebih tenang.", "高纖食物能讓血糖比較平穩。", "High-fiber food keeps blood sugar calmer.", 2],
  ["lemak", "n.", "脂肪", "fat", "Kita perlu kurangi lemak perut biar insulin kerja lancar.", "我們需要減少腹部脂肪，胰島素才會順暢運作。", "We need to reduce belly fat so insulin works smoothly.", 2],
  ["obat", "n.", "藥", "medicine", "Dokter bilang belum perlu obat, atur makan dulu aja.", "醫生說還不需要吃藥，先調整飲食就好。", "The doctor said no medicine yet—just adjust my diet first.", 2],
  ["jalan kaki", "v.", "散步、走路", "to walk", "Habis makan malam, aku jalan kaki lima belas menit.", "晚餐後我會去散步十五分鐘。", "After dinner, I go for a fifteen-minute walk.", 2],
];
export const DM_VOCAB_ID = ID.map((f, i) => ({
  deck: "id", num: i + 1, level: f[7], key: "did-" + pad(i),
  word: f[0], label: f[0], html: escH(f[0]), sub: f[1], zh: f[2], en: f[3],
  ex: [[f[4], f[5], f[6], escH(f[4])]],
}));

// JA: [word markup, reading, pos, zh, en, sentence markup, zh, en]
const JA = [
  ["血糖値[けっとうち]", "けっとうち", "名", "血糖值", "blood sugar level", "朝[あさ]の血糖値[けっとうち]をはかりました。", "量了早上的血糖值。", "I measured my morning blood sugar."],
  ["食事[しょくじ]", "しょくじ", "名", "飲食、用餐", "meal / diet", "食事[しょくじ]は野菜[やさい]から食[た]べます。", "吃飯從蔬菜開始吃。", "I start my meals with vegetables."],
  ["運動[うんどう]", "うんどう", "名", "運動", "exercise", "毎日[まいにち]すこし運動[うんどう]しています。", "每天都有稍微運動。", "I do a little exercise every day."],
  ["睡眠[すいみん]", "すいみん", "名", "睡眠", "sleep", "睡眠[すいみん]が足[た]りないと、体[からだ]がつかれます。", "睡眠不夠的話，身體會很累。", "If I don't get enough sleep, my body gets tired."],
  ["検査[けんさ]", "けんさ", "名", "檢查", "checkup / test", "来月[らいげつ]、病院[びょういん]で血液[けつえき]検査[けんさ]をします。", "下個月要去醫院抽血檢查。", "Next month I'll have a blood test at the hospital."],
  ["のどがかわく", "のどがかわく", "連語", "口渴", "to be thirsty", "最近[さいきん]、よくのどがかわきます。", "最近常常覺得口渴。", "Lately I get thirsty a lot."],
  ["体重[たいじゅう]", "たいじゅう", "名", "體重", "body weight", "少[すこ]しずつ体重[たいじゅう]がへってきました。", "體重一點一點降下來了。", "My weight has been going down little by little."],
  ["散歩[さんぽ]", "さんぽ", "名", "散步", "a walk", "ごはんのあと、十分[じゅっぷん]くらい散歩[さんぽ]します。", "飯後會散步十分鐘左右。", "After a meal, I take a walk for about ten minutes."],
];
export const DM_VOCAB_JA = JA.map((f, i) => ({
  deck: "ja", num: i + 1, key: "dja-" + pad(i),
  word: plainJa(f[0]), label: f[0], html: rubyJa(f[0]), sub: f[1] + " · " + f[2], zh: f[3], en: f[4],
  ex: [[plainJa(f[5]), f[6], f[7], rubyJa(f[5])]],
}));

// Cross-domain collocations: strictly A1 partner words (ID) & JLPT N5 partner words (JA), English-only glosses (NO Chinese).
const COLLOC_ID = [
  "cek gula darah;health;check blood sugar|gula darah tinggi;health;high blood sugar|gula darah normal;health;normal blood sugar",
  "puasa makan;daily;fast from food|puasa delapan jam;health;fast for eight hours|lagi puasa;daily;currently fasting",
  "lapar banget;daily;very hungry|cepat lapar;daily;get hungry quickly|belum lapar;daily;not hungry yet",
  "olahraga pagi;daily;morning exercise|olahraga rutin;health;regular exercise|mau olahraga;daily;want to work out",
  "tidur cukup;health;get enough sleep|tidur malam;daily;sleep at night|susah tidur;health;have trouble sleeping",
  "makan malam;daily;eat dinner|makan sayur;daily;eat vegetables|habis makan;daily;after eating",
  "cek darah;health;get a blood test|cek berat badan;health;check body weight|cek lagi;daily;check again",
  "turun berat badan;health;lose weight|naik berat badan;health;gain weight|jaga berat badan;health;watch your weight",
  "sering kencing;health;urinate often|mau kencing;daily;need to pee|kencing malam;health;urinate at night",
  "haus banget;daily;very thirsty|sering haus;health;often thirsty|minum kalau haus;daily;drink when thirsty",
  "cepat lelah;health;get tired quickly|badan lelah;health;body feels tired|lelah kerja;work;tired from work",
  "makan serat;health;eat fiber|banyak serat;daily;lots of fiber|serat dari sayur;daily;fiber from veggies",
  "lemak perut;health;belly fat|kurangi lemak;health;cut down fat|banyak lemak;daily;high in fat",
  "minum obat;health;take medicine|obat dokter;health;doctor's medicine|beli obat;daily;buy medicine",
  "jalan kaki pagi;daily;morning walk|jalan kaki sebentar;daily;walk for a bit|pergi jalan kaki;travel;go on foot",
];
const COLLOC_JA = [
  "血糖値[けっとうち]が高[たか]い;health;high blood sugar|血糖値[けっとうち]をはかる;health;measure blood sugar|朝[あさ]の血糖値[けっとうち];health;morning blood sugar",
  "食事[しょくじ]の前[まえ];daily;before a meal|食事[しょくじ]のあと;daily;after a meal|おいしい食事[しょくじ];daily;a tasty meal",
  "毎日[まいにち]運動[うんどう]する;daily;exercise every day|軽[かる]い運動[うんどう];health;light exercise|外[そと]で運動[うんどう]する;daily;exercise outdoors",
  "いい睡眠[すいみん];health;good sleep|睡眠[すいみん]時間[じかん];daily;sleep time|睡眠[すいみん]が足[た]りない;health;not enough sleep",
  "病院[びょういん]で検査[けんさ]する;health;get a test at the hospital|体[からだ]の検査[けんさ];health;a body checkup|検査[けんさ]をうける;health;take a medical test",
  "よくのどがかわく;health;often get thirsty|のどがかわいた;daily;I'm thirsty|夜[よる]にのどがかわく;health;get thirsty at night",
  "体重[たいじゅう]をはかる;health;weigh yourself|体重[たいじゅう]がへる;health;lose weight|体重[たいじゅう]がふえる;health;gain weight",
  "公園[こうえん]を散歩[さんぽ]する;daily;walk in the park|朝[あさ]の散歩[さんぽ];daily;a morning walk|ちょっと散歩[さんぽ]する;daily;take a short walk",
];
const parseC = (list, arr, ja) => arr.forEach((s, i) => {
  list[i].colloc = s.split("|").map((p, k) => {
    const [raw, dom, en] = p.split(";");
    return { key: list[i].key + "-c" + (k + 1), text: ja ? plainJa(raw) : raw, html: ja ? rubyJa(raw) : escH(raw), dom, en };
  });
});
parseC(DM_VOCAB_ID, COLLOC_ID, false);
parseC(DM_VOCAB_JA, COLLOC_JA, true);

export const DM_VOCAB_DECKS = { en: DM_VOCAB_EN, id: DM_VOCAB_ID, ja: DM_VOCAB_JA };

export const DV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: { en: "Diabetes vocabulary", "zh-TW": "糖尿病與前期單字", id: "Kosakata diabetes", ja: "糖尿病[とうにょうびょう]の単語[たんご]", fr: "Vocabulaire du diabète" },
  back: { en: "Back", "zh-TW": "返回", id: "Kembali", ja: "戻[もど]る", fr: "Retour" },
  basic: { en: "Beginner", "zh-TW": "初階", id: "Dasar", ja: "初級[しょきゅう]", fr: "Débutant" },
  mid: { en: "Lower-intermediate", "zh-TW": "初中階", id: "Dasar-menengah", ja: "初中級[しょちゅうきゅう]", fr: "Pré-intermédiaire" },
};
