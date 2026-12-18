// Colonoscopy, Polyps & Colorectal Cancer vocabulary: EN (B2–C1), ID beginner + lower-intermediate (natural spoken), JA beginner (N5/N4, furigana).
// Keys are separate from main, hemorrhoid, and diabetes decks so existing audio file names never shift.
import { plainJa, rubyJa } from "./vocab_beg.js";
const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pad = (i) => String(i + 1).padStart(2, "0");

// EN (B2–C1): [word, ipa, pos, zh, match, sentence, context gloss, zh translation, id, ja, fr]
const EN = [
  ["colonoscopy", "/ˌkoʊləˈnɑːskəpi/", "n.", "大腸鏡檢查", "colonoscop(?:y|ies)", "My doctor recommended a routine colonoscopy now that I've turned fifty.", "preventive care", "我滿五十歲了，醫師建議安排一次例行性的大腸鏡檢查。", "Dokter saranin aku kolonoskopi rutin karena umurku udah lima puluh.", "50歳になったので、医者に定期的な大腸カメラを勧められた。", "Mon médecin m’a recommandé une coloscopie de routine maintenant que j’ai cinquante ans."],
  ["polyp", "/ˈpɑːlɪp/", "n.", "瘜肉（腸壁上的小肉芽）", "polyps?", "They found two small polyps during the exam and removed them right away.", "after the exam", "檢查時發現兩顆小瘜肉，醫師當場就順手切掉了。", "Waktu cek ketemu dua polip kecil dan langsung diangkat saat itu juga.", "検査で小さなポリープが2つ見つかり、その場で切除してもらった。", "Ils ont trouvé deux petits polypes pendant l’examen et les ont retirés aussitôt."],
  ["biopsy", "/ˈbaɪɑːpsi/", "n.", "切片檢查（取一小塊組織化驗）", "biops(?:y|ies)", "The biopsy results usually come back within a week or two.", "clinic follow-up", "切片化驗的報告通常一到兩週就會出來。", "Hasil biopsi biasanya keluar dalam satu sampai dua minggu.", "生検の結果はたいてい1〜2週間で戻ってくる。", "Les résultats de la biopsie reviennent généralement sous une à deux semaines."],
  ["sedation", "/sɪˈdeɪʃən/", "n.", "舒眠麻醉、鎮靜", "sedation", "With light sedation, I slept through the whole procedure and felt nothing.", "patient experience", "選了輕度舒眠麻醉後，整個檢查我都在睡覺，完全沒感覺。", "Dengan bius ringan, aku tidur sepanjang tindakan dan nggak kerasa apa-apa.", "軽い鎮静剤のおかげで、検査中はずっと眠っていて何も感じなかった。", "Avec une sédation légère, j’ai dormi pendant tout l’examen sans rien sentir."],
  ["screening", "/ˈskriːnɪŋ/", "n.", "篩檢（還沒症狀前的定期檢查）", "screenings?", "Regular screening catches precancerous changes years before symptoms appear.", "public health", "定期篩檢能在症狀出現的好幾年前，就提早抓到癌前變化。", "Skrining rutin bisa nemuin perubahan prakanker bertahun-tahun sebelum ada gejala.", "定期検診なら、症状が出る何年も前に前がん変化を見つけられる。", "Le dépistage régulier repère les lésions précancéreuses des années avant les symptômes."],
  ["benign", "/bɪˈnaɪn/", "adj.", "良性的（不是癌症）", "benign", "It was such a relief to hear that the polyp turned out to be completely benign.", "good news", "聽到那顆瘜肉化驗結果完全是良性的，真的鬆了一大口氣。", "Lega banget waktu dengar polipnya ternyata jinak sepenuhnya.", "ポリープが完全に良性だと聞いて、本当にほっとした。", "Quel soulagement d’apprendre que le polype était totalement bénin."],
  ["malignant", "/məˈlɪɡnənt/", "adj.", "惡性的（會侵犯或擴散的癌細胞）", "malignant", "The lab checks the tissue closely to make sure no cells are malignant.", "lab explanation", "病理科會仔細檢查組織，確認裡面沒有任何惡性細胞。", "Lab memeriksa jaringan dengan teliti biar yakin nggak ada sel yang ganas.", "検査室では悪性の細胞がないか、組織を丁寧に確認する。", "Le laboratoire analyse le tissu de près pour s’assurer qu’aucune cellule n’est maligne."],
  ["bowel prep", "/ˈbaʊəl prep/", "n.", "清腸準備（喝瀉藥把腸子清乾淨）", "bowel prep", "Honestly, the bowel prep the night before is the hardest part of a colonoscopy.", "everyday health talk", "老實說，大腸鏡最辛苦的部分其實是前一晚的清腸準備。", "Jujur aja, bagian paling berat dari kolonoskopi itu persiapan bersihin usus malam sebelumnya.", "正直なところ、大腸カメラで一番大変なのは前日の下剤による準備だ。", "Franchement, la préparation intestinale de la veille est la partie la plus pénible."],
  ["early detection", "/ˈɜːrli dɪˈtekʃən/", "n.", "早期發現", "early detection", "With colorectal cancer, early detection makes treatment simpler and far more effective.", "doctor’s advice", "面對大腸癌，早期發現能讓治療簡單很多，效果也好上非常多。", "Untuk kanker usus, deteksi dini bikin pengobatan jauh lebih ringan dan efektif.", "大腸がんは早期発見できれば、治療もずっと軽く効果的になる。", "Pour le cancer colorectal, un dépistage précoce rend le traitement plus simple et bien plus efficace."],
];
const EN_MEAN = [
  "an exam where a doctor uses a thin camera tube to check the inside of the large intestine",
  "a small growth on the inner lining of the colon, often harmless but sometimes precancerous",
  "taking a tiny piece of tissue to examine under a microscope in a lab",
  "medicine that relaxes you or lets you sleep comfortably during a medical procedure",
  "testing healthy people regularly to catch a disease early before symptoms start",
  "not cancerous and not likely to spread",
  "cancerous and able to grow into nearby tissue or spread to other parts of the body",
  "the diet and laxative drink used to empty and clean the bowel before a colonoscopy",
  "finding a health problem at an early stage when it is easiest to treat",
];
export const COLON_VOCAB_EN = EN.map((f, i) => ({
  deck: "en", num: i + 1, word: f[0], ipa: f[1], pos: f[2],
  key: "cen-" + f[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  match: f[4], zh: f[3],
  meaning: { en: EN_MEAN[i], "zh-TW": f[3] },
  ex: [[f[5], f[6], f[7], f[8], f[9], f[10]]],
}));

// ID: [word, pos, zh, en, sentence, zh translation, English translation, level (1=初階, 2=初中階)]
const ID = [
  ["usus besar", "n.", "大腸", "large intestine", "Dokter mau periksa usus besar aku minggu depan.", "醫生下週要幫我檢查大腸。", "The doctor is going to check my large intestine next week.", 1],
  ["periksa", "v.", "檢查", "to examine / check", "Lebih baik periksa rutin biar hati tenang.", "定期檢查比較好，心裡才踏實。", "It's better to get regular checkups for peace of mind.", 1],
  ["bersih", "adj.", "乾淨的", "clean", "Ususnya harus bersih banget biar kelihatan jelas.", "腸子一定要很乾淨，才看得清楚。", "The bowel has to be really clean so everything shows clearly.", 1],
  ["tidur", "v.", "睡覺（舒眠）", "to sleep", "Waktu kolonoskopi aku tidur nyenyak, nggak kerasa sakit.", "做大腸鏡時我睡得很熟，完全沒感覺痛。", "During the colonoscopy I slept soundly and felt no pain.", 1],
  ["buah", "n.", "水果", "fruit", "Aku makan buah tiap hari biar pencernaan lancar.", "我每天吃水果，讓消化順暢。", "I eat fruit every day to keep digestion smooth.", 1],
  ["daging", "n.", "肉", "meat", "Sekarang aku kurangi daging merah dan sosis.", "現在我有減少吃紅肉和香腸。", "Now I'm cutting back on red meat and sausage.", 1],
  ["hasil", "n.", "結果（報告）", "result", "Hasil ceknya bagus, nggak ada masalah.", "檢查結果很好，沒有問題。", "The test results are good—there's no problem.", 1],
  ["polip", "n.", "瘜肉", "polyp", "Kemarin ada satu polip kecil dan udah langsung diangkat.", "昨天發現一顆小瘜肉，已經當場切掉了。", "Yesterday there was one small polyp and it was removed right away.", 2],
  ["jinak", "adj.", "良性的", "benign", "Untungnya hasil lab bilang polipnya jinak.", "還好化驗報告說瘜肉是良性的。", "Luckily the lab report said the polyp is benign.", 2],
  ["diangkat", "v.", "被切除、拿掉", "to be removed", "Polip yang kecil biasanya bisa langsung diangkat.", "小小的瘜肉通常可以直接切掉。", "Small polyps can usually be removed right away.", 2],
  ["tinja", "n.", "糞便、大便", "stool", "Kalau ada darah di tinja, langsung ke dokter ya.", "如果大便裡有血，要馬上找醫生喔。", "If there's blood in your stool, see a doctor right away.", 2],
  ["rendah serat", "adj.", "低渣的、低纖維的", "low-fiber", "Dua hari sebelum cek, makan makanan rendah serat dulu.", "檢查前兩天，先吃低渣的食物。", "Two days before the exam, eat low-fiber food first.", 2],
  ["bius", "n.", "麻醉", "anesthesia / sedation", "Aku pilih pakai bius biar nggak tegang waktu cek.", "我選用麻醉，檢查時才不會緊張。", "I chose sedation so I wouldn't feel tense during the exam.", 2],
  ["gejala", "n.", "症狀", "symptom", "Tahap awal sering nggak ada gejala sama sekali.", "早期常常完全沒有任何症狀。", "The early stage often has no symptoms at all.", 2],
  ["cek ulang", "v.", "追蹤複檢", "follow-up check", "Dokter bilang aku cukup cek ulang lima tahun lagi.", "醫生說我五年後再複檢就好。", "The doctor said I only need a follow-up check in five years.", 2],
];
export const COLON_VOCAB_ID = ID.map((f, i) => ({
  deck: "id", num: i + 1, level: f[7], key: "cid-" + pad(i),
  word: f[0], label: f[0], html: escH(f[0]), sub: f[1], zh: f[2], en: f[3],
  ex: [[f[4], f[5], f[6], escH(f[4])]],
}));

// JA: [word markup, reading, pos, zh, en, sentence markup, zh, en]
const JA = [
  ["大腸[だいちょう]", "だいちょう", "名", "大腸", "large intestine", "来週[らいしゅう]、大腸[だいちょう]の検査[けんさ]をうけます。", "下週我要做大腸檢查。", "Next week I'm having a large intestine exam."],
  ["カメラ", "カメラ", "名", "內視鏡、鏡頭", "camera / scope", "大腸[だいちょう]カメラは二十分[にじゅっぷん]くらいで終[お]わりました。", "大腸鏡大概二十分鐘就結束了。", "The colonoscopy finished in about twenty minutes."],
  ["きれい", "きれい", "な形", "乾淨的", "clean", "薬[くすり]を飲[の]んで、おなかの中[なか]をきれいにします。", "喝藥把肚子裡面清乾淨。", "You drink the medicine to make the inside of your belly clean."],
  ["眠[ねむ]る", "ねむる", "動", "睡覺", "to sleep", "薬[くすり]で眠[ねむ]っているあいだに検査[けんさ]が終[お]わります。", "在打藥睡著的時候檢查就結束了。", "The exam finishes while you're asleep from the medicine."],
  ["ポリープ", "ポリープ", "名", "瘜肉", "polyp", "小[ちい]さなポリープをひとつ取[と]りました。", "切掉了一顆小瘜肉。", "They removed one small polyp."],
  ["結果[けっか]", "けっか", "名", "結果、報告", "result", "検査[けんさ]の結果[けっか]はぜんぶだいじょうぶでした。", "檢查結果全部都沒問題。", "The test results were all fine."],
  ["お肉[にく]", "おにく", "名", "肉類", "meat", "お肉[にく]をすこし減[へ]らして、野菜[やさい]を多[おお]くしています。", "我少吃一點肉，多吃蔬菜。", "I'm cutting down a bit on meat and eating more vegetables."],
  ["早[はや]く", "はやく", "副", "趁早、早一點", "early / quickly", "早[はや]く見[み]つかれば、安心[あんしん]して治[なお]せます。", "早一點發現的話，就能安心治好。", "If it's found early, you can treat it with peace of mind."],
];
export const COLON_VOCAB_JA = JA.map((f, i) => ({
  deck: "ja", num: i + 1, key: "cja-" + pad(i),
  word: plainJa(f[0]), label: f[0], html: rubyJa(f[0]), sub: f[1] + " · " + f[2], zh: f[3], en: f[4],
  ex: [[plainJa(f[5]), f[6], f[7], rubyJa(f[5])]],
}));

// Cross-domain collocations: strictly A1 partner words (ID) & JLPT N5 partner words (JA), English-only glosses (NO Chinese).
const COLLOC_ID = [
  "cek usus besar;health;check the large intestine|usus besar sehat;health;healthy large intestine|sakit usus besar;health;large intestine pain",
  "periksa dokter;health;see a doctor for a check|periksa darah;health;get a blood test|periksa rutin;health;regular checkup",
  "air bersih;daily;clean water|kamar bersih;daily;clean room|bersih banget;daily;very clean",
  "tidur siang;daily;take a nap|tidur cepat;daily;go to sleep early|mau tidur;daily;want to sleep",
  "makan buah;daily;eat fruit|buah segar;daily;fresh fruit|beli buah;daily;buy fruit",
  "daging merah;daily;red meat|makan daging;daily;eat meat|tanpa daging;daily;without meat",
  "hasil tes;health;test result|hasil bagus;daily;good result|tunggu hasil;daily;wait for results",
  "polip kecil;health;small polyp|cari polip;health;look for polyps|ada polip;health;there is a polyp",
  "polip jinak;health;benign polyp|hasil jinak;health;benign result|masih jinak;health;still benign",
  "langsung diangkat;health;removed right away|bisa diangkat;health;can be removed|udah diangkat;health;already removed",
  "cek tinja;health;stool test|warna tinja;health;stool color|darah di tinja;health;blood in stool",
  "makan rendah serat;health;eat low-fiber food|menu rendah serat;health;low-fiber menu|bubur rendah serat;daily;low-fiber porridge",
  "pakai bius;health;use anesthesia|tanpa bius;health;without anesthesia|obat bius;health;anesthetic medicine",
  "ada gejala;health;have symptoms|tanpa gejala;health;no symptoms|gejala awal;health;early symptom",
  "cek ulang nanti;health;recheck later|jadwal cek ulang;health;follow-up schedule|perlu cek ulang;health;need a follow-up check",
];
const COLLOC_JA = [
  "大腸[だいちょう]の検査[けんさ];health;colon exam|大腸[だいちょう]の病気[びょうき];health;colon disease|元気[げんき]な大腸[だいちょう];health;a healthy colon",
  "カメラで見[み]る;daily;look with a camera|小[ちい]さいカメラ;daily;a small camera|カメラの検査[けんさ];health;a camera exam",
  "きれいな水[みず];daily;clean water|へやをきれいにする;daily;clean the room|中[なか]がきれい;daily;clean inside",
  "よく眠[ねむ]る;daily;sleep well|早[はや]く眠[ねむ]る;daily;go to sleep early|すぐ眠[ねむ]る;daily;fall asleep right away",
  "小[ちい]さいポリープ;health;a small polyp|ポリープを取[と]る;health;remove a polyp|ポリープが見[み]つかる;health;a polyp is found",
  "いい結果[けっか];daily;a good result|結果[けっか]を聞[き]く;daily;hear the result|結果[けっか]を待[ま]つ;daily;wait for the result",
  "お肉[にく]を食[た]べる;daily;eat meat|お肉[にく]を少[すこ]しにする;daily;eat less meat|お肉[にく]と野菜[やさい];daily;meat and vegetables",
  "早[はや]く病院[びょういん]へ行[い]く;health;go to the hospital early|早[はや]く見[み]つける;daily;find it early|早[はや]く治[なお]る;health;heal quickly",
];
const parseC = (list, arr, ja) => arr.forEach((s, i) => {
  list[i].colloc = s.split("|").map((p, k) => {
    const [raw, dom, en] = p.split(";");
    return { key: list[i].key + "-c" + (k + 1), text: ja ? plainJa(raw) : raw, html: ja ? rubyJa(raw) : escH(raw), dom, en };
  });
});
parseC(COLON_VOCAB_ID, COLLOC_ID, false);
parseC(COLON_VOCAB_JA, COLLOC_JA, true);

export const COLON_VOCAB_DECKS = { en: COLON_VOCAB_EN, id: COLON_VOCAB_ID, ja: COLON_VOCAB_JA };

export const CV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: { en: "Colonoscopy vocabulary", "zh-TW": "大腸鏡與瘜肉單字", id: "Kosakata kolonoskopi", ja: "大腸[だいちょう]カメラの単語[たんご]", fr: "Vocabulaire coloscopie" },
  back: { en: "Back", "zh-TW": "返回", id: "Kembali", ja: "戻[もど]る", fr: "Retour" },
  basic: { en: "Beginner", "zh-TW": "初階", id: "Dasar", ja: "初級[しょきゅう]", fr: "Débutant" },
  mid: { en: "Lower-intermediate", "zh-TW": "初中階", id: "Dasar-menengah", ja: "初中級[しょちゅうきゅう]", fr: "Pré-intermédiaire" },
};
