// Vocabulary cards for the Hypertension topic.
import { plainJa, rubyJa } from "./vocab_beg.js";

const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export const BP_VOCAB_EN = [
  { key: "bpen-01", num: 1, word: "hypertension", ipa: "/ˌhaɪ.pɚˈten.ʃən/", pos: "noun", match: "hypertension",
    zh: "高血壓",
    meaning: { en: "Blood pressure that stays higher than the healthy range." },
    ex: [["Hypertension often has no symptoms, so regular checks matter.", "high blood pressure",
      "高血壓常常沒有症狀，所以定期量測很重要。",
      "Darah tinggi sering nggak ada gejalanya, jadi cek rutin itu penting.",
      "高血圧[こうけつあつ]は症状[しょうじょう]がないことが多[おお]いので、定期的[ていきてき]に測[はか]ることが大切[たいせつ]です。",
      "L'hypertension n'a souvent aucun symptôme, donc des contrôles réguliers comptent."]] },
  { key: "bpen-02", num: 2, word: "systolic", ipa: "/sɪˈstɑː.lɪk/", pos: "adjective", match: "systolic",
    zh: "收縮壓的；心臟收縮打出血時的壓力",
    meaning: { en: "Relating to the peak pressure when the heart contracts and pushes blood out." },
    ex: [["The systolic number is the top number on a blood pressure reading.", "top blood pressure number",
      "收縮壓是血壓讀數上面的那個數字。",
      "Angka sistolik itu angka atas di hasil tekanan darah.",
      "収縮期[しゅうしゅくき]の数字[すうじ]は、血圧[けつあつ]の上[うえ]の数字[すうじ]です。",
      "Le chiffre systolique est le chiffre du haut d'une mesure de tension."]] },
  { key: "bpen-03", num: 3, word: "diastolic", ipa: "/ˌdaɪ.əˈstɑː.lɪk/", pos: "adjective", match: "diastolic",
    zh: "舒張壓的；心臟放鬆回充時的壓力",
    meaning: { en: "Relating to the pressure that remains when the heart relaxes and refills." },
    ex: [["A diastolic reading of 80 is the bottom number in 120/80.", "bottom blood pressure number",
      "舒張壓 80 是 120/80 下面的那個數字。",
      "Angka diastolik 80 itu angka bawah di 120/80.",
      "拡張期[かくちょうき]の 80 は、120/80 の下[した]の数字[すうじ]です。",
      "Une mesure diastolique de 80 est le chiffre du bas dans 120/80."]] },
  { key: "bpen-04", num: 4, word: "artery", ipa: "/ˈɑːr.t̬ɚ.i/", pos: "noun", match: "arter(y|ies)",
    zh: "動脈；把血液從心臟送到全身的血管",
    meaning: { en: "A blood vessel that carries blood away from the heart to the body." },
    ex: [["Over time, high pressure can make an artery stiffer.", "vessel carrying blood from the heart",
      "時間久了，高壓會讓動脈變得比較硬。",
      "Lama-lama, tekanan tinggi bisa bikin arteri lebih kaku.",
      "長[なが]い間[あいだ]圧力[あつりょく]が高[たか]いと、動脈[どうみゃく]が硬[かた]くなることがあります。",
      "Avec le temps, une pression élevée peut rendre une artère plus rigide."]] },
  { key: "bpen-05", num: 5, word: "stroke", ipa: "/stroʊk/", pos: "noun", match: "strokes?",
    zh: "中風；腦部血流突然受阻或出血",
    meaning: { en: "A sudden problem in the brain caused by blocked blood flow or bleeding." },
    ex: [["Controlling blood pressure lowers the risk of a stroke.", "sudden brain blood-flow problem",
      "控制血壓可以降低中風的風險。",
      "Mengontrol tekanan darah nurunin risiko stroke.",
      "血圧[けつあつ]をコントロールすると、脳卒中[のうそっちゅう]の危険[きけん]が下[さ]がります。",
      "Contrôler la tension réduit le risque d'AVC."]] },
  { key: "bpen-06", num: 6, word: "sodium", ipa: "/ˈsoʊ.di.əm/", pos: "noun", match: "sodium",
    zh: "鈉；鹽分裡會讓血壓上升的成分",
    meaning: { en: "A mineral in salt that can raise blood pressure when you eat too much of it." },
    ex: [["Cutting sodium from soup and sauces can help lower blood pressure.", "mineral in salt",
      "減少湯和醬料裡的鈉，有助於降低血壓。",
      "Ngurangi natrium dari kuah dan saus bisa bantu nurunin tekanan darah.",
      "スープやたれのナトリウムを減[へ]らすと、血圧[けつあつ]を下[さ]げるのに役立[やくだ]ちます。",
      "Réduire le sodium des soupes et des sauces peut aider à baisser la tension."]] },
  { key: "bpen-07", num: 7, word: "cuff", ipa: "/kʌf/", pos: "noun", match: "cuffs?",
    zh: "壓脈帶；量血壓時綁在手臂上的帶子",
    meaning: { en: "The band wrapped around the arm to measure blood pressure." },
    ex: [["Wrap the cuff around your bare upper arm, level with your heart.", "blood pressure band",
      "把壓脈帶綁在裸露的上臂，高度和心臟一樣。",
      "Pasang manset di lengan atas yang terbuka, sejajar sama jantung.",
      "カフは、はだかの二[に]の腕[うで]に、心臓[しんぞう]と同[おな]じ高[たか]さで巻[ま]きます。",
      "Placez le brassard autour du bras nu, à hauteur du cœur."]] },
  { key: "bpen-08", num: 8, word: "palpitation", ipa: "/ˌpæl.pəˈteɪ.ʃən/", pos: "noun", match: "palpitations?",
    zh: "心悸；感覺心跳很快、很重或不規則",
    meaning: { en: "A feeling that the heart is beating fast, hard, or irregularly." },
    ex: [["If you notice a palpitation along with a very high reading, tell your doctor.", "awareness of a racing or irregular heartbeat",
      "如果發現心悸，而且血壓很高，要告訴醫師。",
      "Kalau ngerasa jantung berdebar bareng angka tensi yang tinggi banget, bilang ke dokter.",
      "動悸[どうき]があって血圧[けつあつ]もとても高[たか]いときは、お医者[いしゃ]さんに伝[つた]えましょう。",
      "Si vous remarquez une palpitation avec une tension très élevée, parlez-en à votre médecin."]] },
  { key: "bpen-09", num: 9, word: "circulation", ipa: "/ˌsɝː.kjəˈleɪ.ʃən/", pos: "noun", match: "circulation",
    zh: "血液循環；血液在全身流動",
    meaning: { en: "The movement of blood around the body." },
    ex: [["Healthy circulation depends on arteries that stay flexible.", "movement of blood around the body",
      "健康的血液循環，需要保持彈性的動脈。",
      "Sirkulasi yang sehat butuh arteri yang tetap lentur.",
      "健康[けんこう]な血液[けつえき]の流[なが]れには、しなやかな動脈[どうみゃく]が必要[ひつよう]です。",
      "Une bonne circulation dépend d'artères qui restent souples."]] },
];

const ID_RAW = [
  ["bpid-01", 1, "jantung", "heart", "心臟", "n.", "Jantung memompa darah ke seluruh badan.", "The heart pumps blood around the body."],
  ["bpid-02", 1, "darah", "blood", "血液", "n.", "Darah mengalir di dalam pembuluh.", "Blood flows inside the vessels."],
  ["bpid-03", 1, "tinggi", "high / tall", "高的", "adj.", "Kalau tensi tinggi terus, sebaiknya dicatat di rumah.", "If blood pressure stays high, it is worth recording at home."],
  ["bpid-04", 1, "garam", "salt", "鹽", "n.", "Terlalu banyak garam bisa bikin tensi naik.", "Too much salt can make blood pressure rise."],
  ["bpid-05", 1, "ukur", "to measure", "測量", "v.", "Ukur tensi di rumah pagi dan malam.", "Measure blood pressure at home in the morning and at night."],
  ["bpid-06", 1, "duduk", "to sit", "坐", "v.", "Duduk tenang lima menit sebelum ukur tensi.", "Sit quietly for five minutes before measuring blood pressure."],
  ["bpid-07", 1, "pagi", "morning", "早上", "n.", "Pagi hari, ukur tensi habis pipis dan sebelum sarapan.", "In the morning, measure blood pressure after peeing and before breakfast."],
  ["bpid-08", 2, "tekanan", "pressure", "壓力", "n.", "Tekanan darah itu kayak tekanan air di selang.", "Blood pressure is like water pressure in a hose."],
  ["bpid-09", 2, "pembuluh", "blood vessel", "血管", "n.", "Pembuluh darah yang kaku bikin jantung kerja lebih keras.", "Stiff blood vessels make the heart work harder."],
  ["bpid-10", 2, "denyut", "beat / pulse", "搏動、心跳", "n.", "Denyut jantung waktu istirahat biasanya 60 sampai 100 kali semenit.", "The resting heart rate is usually 60 to 100 beats a minute."],
  ["bpid-11", 2, "manset", "cuff", "壓脈帶", "n.", "Manset dipasang di lengan atas, sejajar sama jantung.", "The cuff is placed on the upper arm, level with the heart."],
  ["bpid-12", 2, "stroke", "stroke", "中風", "n.", "Darah tinggi yang nggak dikontrol bisa naikin risiko stroke.", "Uncontrolled high blood pressure can raise the risk of stroke."],
  ["bpid-13", 2, "natrium", "sodium", "鈉", "n.", "Kurangi natrium dari kuah asin dan makanan olahan.", "Cut sodium from salty soup and processed food."],
  ["bpid-14", 2, "ginjal", "kidney", "腎臟", "n.", "Ginjal juga bisa kena kalau darah tinggi lama nggak dikontrol.", "The kidneys can also be affected if high blood pressure stays uncontrolled for a long time."],
  ["bpid-15", 2, "obat", "medicine", "藥", "n.", "Jangan berhenti minum obat tensi sendiri cuma karena ngerasa sehat.", "Don't stop blood pressure medicine on your own just because you feel well."],
];

export const BP_VOCAB_ID = ID_RAW.map(([key, level, word, en, zh, sub, exId, exEn], i) => ({
  key, num: i + 1, deck: "id", level, word, html: escH(word), sub, en, zh,
  ex: [[exId, "", exEn, escH(exId)]],
}));

const JA_RAW = [
  ["bpja-01", "心臓[しんぞう]", "heart", "心臟", "n.", "心臓[しんぞう]は血[ち]を体[からだ]じゅうに送[おく]ります。", "The heart sends blood around the body."],
  ["bpja-02", "血[ち]", "blood", "血", "n.", "血[ち]は血管[けっかん]の中[なか]を流[なが]れます。", "Blood flows inside the blood vessels."],
  ["bpja-03", "高[たか]い", "high / tall", "高的", "adj.", "血圧[けつあつ]が高[たか]い日[ひ]が続[つづ]いたら、記録[きろく]しましょう。", "If high blood pressure continues for days, keep a record."],
  ["bpja-04", "塩[しお]", "salt", "鹽", "n.", "塩[しお]をとりすぎると、血圧[けつあつ]が上[あ]がりやすくなります。", "Too much salt makes blood pressure more likely to rise."],
  ["bpja-05", "測[はか]る", "to measure", "測量", "v.", "朝[あさ]と夜[よる]、家[いえ]で血圧[けつあつ]を測[はか]ります。", "Measure blood pressure at home in the morning and at night."],
  ["bpja-06", "座[すわ]る", "to sit", "坐", "v.", "測[はか]る前[まえ]に、五分[ごふん]静[しず]かに座[すわ]ります。", "Before measuring, sit quietly for five minutes."],
  ["bpja-07", "薬[くすり]", "medicine", "藥", "n.", "血圧[けつあつ]の薬[くすり]は、自分[じぶん]でやめないでください。", "Do not stop blood pressure medicine on your own."],
  ["bpja-08", "朝[あさ]", "morning", "早上", "n.", "朝[あさ]、トイレのあとごはんの前[まえ]に測[はか]ります。", "In the morning, measure after using the toilet and before a meal."],
];

export const BP_VOCAB_JA = JA_RAW.map(([key, raw, en, zh, sub, exJa, exEn], i) => ({
  key, num: i + 1, deck: "ja", word: plainJa(raw), html: rubyJa(raw), sub, en, zh,
  ex: [[plainJa(exJa), "", exEn, rubyJa(exJa)]],
}));

const COLLOC_ID = [
  [["jantung sehat", "health", "healthy heart"], ["detak jantung", "body", "heartbeat"], ["sakit jantung", "health", "heart problem"]],
  [["donor darah", "health", "blood donation"], ["golongan darah", "body", "blood type"], ["darah merah", "body", "red blood"]],
  [["gunung tinggi", "nature", "high mountain"], ["orang tinggi", "body", "tall person"], ["harga tinggi", "daily", "high price"]],
  [["garam dapur", "daily", "table salt"], ["rasa garam", "daily", "salty taste"], ["garam sedikit", "daily", "a little salt"]],
  [["ukur baju", "daily", "measure clothes"], ["ukur suhu", "health", "measure temperature"], ["alat ukur", "daily", "measuring tool"]],
  [["duduk diam", "daily", "sit still"], ["kursi duduk", "daily", "sitting chair"], ["duduk di lantai", "daily", "sit on the floor"]],
  [["pagi hari", "daily", "morning time"], ["sarapan pagi", "daily", "breakfast"], ["selamat pagi", "daily", "good morning"]],
  [["tekanan air", "daily", "water pressure"], ["tekanan darah", "health", "blood pressure"], ["tekanan tinggi", "health", "high pressure"]],
  [["pembuluh darah", "body", "blood vessel"], ["pembuluh kecil", "body", "small vessel"], ["pembuluh nadi", "body", "artery"]],
  [["denyut nadi", "body", "pulse"], ["denyut jantung", "body", "heartbeat"], ["denyut cepat", "health", "fast beat"]],
  [["manset lengan", "clinic", "arm cuff"], ["pasang manset", "clinic", "put on the cuff"], ["manset tensi", "clinic", "blood pressure cuff"]],
  [["gejala stroke", "health", "stroke symptoms"], ["risiko stroke", "health", "stroke risk"], ["pasien stroke", "clinic", "stroke patient"]],
  [["natrium garam", "daily", "sodium in salt"], ["kadar natrium", "health", "sodium level"], ["kurangi natrium", "health", "reduce sodium"]],
  [["ginjal sehat", "health", "healthy kidney"], ["batu ginjal", "health", "kidney stone"], ["sakit ginjal", "health", "kidney problem"]],
  [["minum obat", "health", "take medicine"], ["obat batuk", "clinic", "cough medicine"], ["beli obat", "daily", "buy medicine"]],
];

const COLLOC_JA = [
  [["心臓[しんぞう]が動[うご]く", "body", "the heart beats"], ["心臓[しんぞう]の音[おと]", "body", "heartbeat sound"], ["心臓[しんぞう]が強[つよ]い", "health", "strong heart"]],
  [["血[ち]が出[で]る", "health", "blood comes out"], ["赤[あか]い血[ち]", "body", "red blood"], ["血[ち]を止[と]める", "health", "stop the bleeding"]],
  [["山[やま]が高[たか]い", "nature", "the mountain is high"], ["背[せ]が高[たか]い", "body", "tall"], ["値段[ねだん]が高[たか]い", "daily", "the price is high"]],
  [["塩[しお]を入[い]れる", "daily", "add salt"], ["塩[しお]が足[た]りない", "daily", "not enough salt"], ["塩[しお]辛[から]い", "daily", "salty"]],
  [["熱[ねつ]を測[はか]る", "health", "take a temperature"], ["長[なが]さを測[はか]る", "daily", "measure length"], ["体重[たいじゅう]を測[はか]る", "health", "weigh oneself"]],
  [["いすに座[すわ]る", "daily", "sit on a chair"], ["静[しず]かに座[すわ]る", "daily", "sit quietly"], ["床[ゆか]に座[すわ]る", "daily", "sit on the floor"]],
  [["薬[くすり]を飲[の]む", "health", "take medicine"], ["かぜ薬[ぐすり]", "clinic", "cold medicine"], ["薬[くすり]を買[か]う", "daily", "buy medicine"]],
  [["朝[あさ]ごはん", "daily", "breakfast"], ["朝[あさ]早[はや]く", "daily", "early morning"], ["毎朝[まいあさ]", "daily", "every morning"]],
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
parseC(BP_VOCAB_ID, COLLOC_ID, false);
parseC(BP_VOCAB_JA, COLLOC_JA, true);

export const BP_VOCAB_DECKS = { en: BP_VOCAB_EN, id: BP_VOCAB_ID, ja: BP_VOCAB_JA };

export const BPV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: { en: "Hypertension vocabulary", "zh-TW": "高血壓與心血管單字", id: "Kosakata Darah Tinggi", ja: "高血圧[こうけつあつ]の単語[たんご]", fr: "Vocabulaire de l'hypertension" },
  back: { en: "Back", "zh-TW": "返回", id: "Kembali", ja: "戻[もど]る", fr: "Retour" },
  basic: { en: "Beginner", "zh-TW": "初階", id: "Dasar", ja: "初級[しょきゅう]", fr: "Débutant" },
  mid: { en: "Lower-intermediate", "zh-TW": "初中階", id: "Dasar-menengah", ja: "初中級[しょちゅうきゅう]", fr: "Pré-intermédiaire" },
};
