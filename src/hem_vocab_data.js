// Hemorrhoids topic vocabulary: EN (B2–C1), ID beginner + lower-intermediate (casual spoken), JA beginner (N5, furigana).
// Keys are separate from the main decks so existing audio file names never shift.
import { plainJa, rubyJa } from "./vocab_beg.js";
const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pad = (i) => String(i + 1).padStart(2, "0");

// EN: [word, ipa, pos, zh, match, sentence, context gloss, zh translation, id, ja, fr]
const EN = [
  ["strain", "/streɪn/", "v.", "排便時用力", "strain(?:s|ed|ing)?", "Try not to strain on the toilet. It only makes things worse.", "bathroom advice", "在馬桶上盡量不要用力，那只會讓情況更糟。", "Usahakan jangan mengejan di toilet. Itu malah bikin makin parah.", "トイレであまりいきまないようにしよう。かえって悪くなるだけだから。", "Essaie de ne pas pousser aux toilettes. Ça ne fait qu’aggraver les choses."],
  ["constipated", "/ˈkɑːnstəpeɪtɪd/", "adj.", "便秘的", "constipated", "I've been constipated for three days, so I'm eating more fiber.", "everyday health talk", "我便秘三天了，所以現在多吃點纖維。", "Aku udah tiga hari sembelit, jadi aku makan lebih banyak serat.", "三日間便秘が続いているから、食物繊維を多めに取っている。", "Je suis constipé depuis trois jours, alors je mange plus de fibres."],
  ["flare up", "/ˌfler ˈʌp/", "phr. v.", "發作、復發", "flare(?:s|d)? up", "My hemorrhoids flare up whenever I sit at my desk all day.", "everyday health talk", "只要我整天坐在辦公桌前，痔瘡就會發作。", "Wasirku kambuh setiap kali aku duduk di meja seharian.", "一日中デスクに座っていると、いつも痔がぶり返す。", "Mes hémorroïdes se réveillent dès que je reste assis à mon bureau toute la journée."],
  ["prolapse", "/proʊˈlæps/", "v.", "脫垂", "prolaps(?:e|es|ed|ing)", "Grade III hemorrhoids prolapse, but you can push them back in.", "doctor’s explanation", "第三級痔瘡會脫垂，但可以把它們推回去。", "Wasir tingkat III keluar, tapi bisa didorong masuk lagi.", "Ⅲ度の痔は脱出するが、手で押し戻すことができる。", "Les hémorroïdes de grade III sortent, mais on peut les repousser à l’intérieur."],
  ["soreness", "/ˈsɔːrnəs/", "n.", "痠痛感", "soreness", "There's some soreness after surgery, but it eases off in about a week.", "after surgery", "手術後會有些痠痛，但大約一週後會慢慢緩解。", "Ada sedikit rasa nyeri habis operasi, tapi reda dalam sekitar seminggu.", "手術のあとは少し痛みがあるが、1週間ほどで和らいでいく。", "Il y a une certaine douleur après l’opération, mais elle s’atténue en une semaine environ."],
  ["stool softener", "/ˈstuːl ˌsɔːfənər/", "n.", "軟便劑", "stool softeners?", "The doctor put me on a stool softener for two weeks.", "at the clinic", "醫生讓我吃兩個星期的軟便劑。", "Dokter ngasih aku obat pelunak tinja selama dua minggu.", "医者に2週間、便を柔らかくする薬を出された。", "Le médecin m’a prescrit un laxatif émollient pour deux semaines."],
  ["outpatient procedure", "/ˈaʊtpeɪʃənt prəˈsiːdʒər/", "n.", "門診手術", "outpatient procedures?", "Banding is a quick outpatient procedure. You're home by lunch.", "doctor’s explanation", "橡皮圈結紮是很快的門診手術，午餐前就能回家。", "Ligasi karet itu tindakan rawat jalan yang cepat. Kamu udah di rumah sebelum makan siang.", "ゴム輪結紮は短時間で終わる日帰り処置で、昼までには家に帰れる。", "La ligature est une intervention ambulatoire rapide. Tu es rentré avant le déjeuner."],
  ["sitz bath", "/ˈsɪts ˌbæθ/", "n.", "溫水坐浴", "sitz baths?", "A warm sitz bath twice a day really takes the edge off.", "recovery advice", "一天兩次溫水坐浴真的能讓不舒服減輕很多。", "Rendam air hangat dua kali sehari benar-benar bikin lebih enak.", "1日2回の温かい座浴で、痛みがかなり和らぐ。", "Un bain de siège chaud deux fois par jour soulage vraiment."],
];
export const HEM_VOCAB_EN = EN.map((f, i) => ({ deck: "en", num: i + 1, word: f[0], ipa: f[1], pos: f[2], key: "hen-" + f[0].replace(/\s+/g, "-"), match: f[4], zh: f[3],
  meaning: { en: "", "zh-TW": f[3] }, ex: [[f[5], f[6], f[7], f[8], f[9], f[10]]] }));
// English meanings (shown when UI isn't zh-TW)
const EN_MEAN = ["to push hard, especially when trying to poop", "unable to poop easily, with hard, dry stools", "to become worse or come back suddenly (of pain or an illness)", "to slip or fall out of its normal place", "a feeling of mild pain or discomfort", "a medicine that makes poop softer and easier to pass", "a treatment done at a clinic or hospital without staying overnight", "a warm, shallow bath you sit in to soothe the anal area"];
HEM_VOCAB_EN.forEach((v, i) => { v.meaning.en = EN_MEAN[i]; });

// ID: [word, reading/pos, zh, en, sentence, zh translation, English translation, level]
const ID = [
  ["wasir", "n.", "痔瘡", "hemorrhoids", "Kayaknya aku kena wasir.", "我好像得了痔瘡。", "I think I've got hemorrhoids.", 1],
  ["BAB (buang air besar)", "n./v.", "大便；上大號", "poop", "Aku susah BAB.", "我大便大不出來。", "I'm having trouble pooping.", 1],
  ["sakit", "adj.", "痛", "hurt", "Duduknya sakit banget.", "坐著的時候超痛的。", "Sitting really hurts.", 1],
  ["darah", "n.", "血", "blood", "Ada darah dikit habis BAB.", "大便完有一點血。", "There's a little blood after pooping.", 1],
  ["sayur", "n.", "蔬菜", "vegetables", "Makan sayur yang banyak, biar lancar.", "多吃蔬菜，才會順暢。", "Eat lots of veggies so things move smoothly.", 1],
  ["jangan lama-lama", "phr.", "不要待太久", "don't take too long", "Jangan lama-lama di toilet.", "不要在廁所待太久。", "Don't stay on the toilet too long.", 1],
  ["ke dokter", "phr.", "去看醫生", "go to the doctor", "Mendingan ke dokter aja.", "還是去看醫生比較好。", "You'd better just see a doctor.", 1],
  ["ngeden", "v.", "用力（排便）", "to strain", "Jangan ngeden terlalu kuat, nanti wasirnya makin parah.", "不要太用力，不然痔瘡會更嚴重。", "Don't strain too hard, or the hemorrhoids get worse.", 2],
  ["kambuh", "v.", "復發、發作", "to flare up", "Wasirku kambuh lagi gara-gara kurang minum.", "因為喝水不夠，我的痔瘡又發作了。", "My hemorrhoids flared up again because I didn't drink enough.", 2],
  ["benjolan", "n.", "腫塊", "lump", "Ada benjolan kecil di dekat anus.", "肛門附近有一個小腫塊。", "There's a small lump near the anus.", 2],
  ["bengkak", "adj.", "腫", "swollen", "Wasirnya agak bengkak habis perjalanan jauh.", "長途旅行後，痔瘡有點腫。", "They got a bit swollen after a long trip.", 2],
  ["gatal", "adj.", "癢", "itchy", "Rasanya gatal banget, apalagi malam.", "真的很癢，尤其是晚上。", "It's really itchy, especially at night.", 2],
  ["keluar", "v.", "跑出來（脫垂）", "to come out (prolapse)", "Kadang wasirnya keluar, tapi bisa masuk lagi.", "有時候痔瘡會跑出來，但還能縮回去。", "Sometimes they come out, but they go back in.", 2],
  ["salep", "n.", "藥膏", "ointment", "Pakai salep ini dua kali sehari ya.", "這個藥膏一天擦兩次喔。", "Use this ointment twice a day.", 2],
  ["berendam air hangat", "phr.", "溫水坐浴", "to soak in warm water", "Coba berendam air hangat sepuluh menit.", "試著泡溫水十分鐘。", "Try soaking in warm water for ten minutes.", 2],
  ["operasi kecil", "n.", "小手術", "minor surgery", "Kata dokter, aku perlu operasi kecil.", "醫生說我需要做個小手術。", "The doctor says I need minor surgery.", 2],
  ["masa sembuh", "n.", "恢復期", "recovery period", "Masa sembuhnya kira-kira dua minggu.", "恢復期大約兩個星期。", "Recovery takes about two weeks.", 2],
  ["pendarahan", "n.", "出血", "bleeding", "Kalau pendarahannya banyak, langsung ke IGD ya.", "如果出血很多，就直接去急診喔。", "If there's a lot of bleeding, go straight to the ER.", 2],
];
const idHead = (w) => w.replace(/\s*\(.*\)/, "");
export const HEM_VOCAB_ID = ID.map((f, i) => ({ deck: "id", num: i + 1, level: f[7], key: "hid-" + pad(i), word: idHead(f[0]), label: f[0], html: escH(f[0]), sub: f[1], zh: f[2], en: f[3], ex: [[f[4], f[5], f[6], escH(f[4])]] }));

// JA: [word markup, reading, pos, zh, en, sentence markup, zh, en]
const JA = [
  ["痔[じ]", "じ", "名", "痔瘡", "hemorrhoids", "痔[じ]がちょっといたい。", "痔瘡有點痛。", "My hemorrhoids hurt a bit."],
  ["便秘[べんぴ]", "べんぴ", "名", "便秘", "constipation", "最近[さいきん]、便秘[べんぴ]なんだ。", "最近便秘。", "I've been constipated lately."],
  ["いたい", "いたい", "い形", "痛", "hurt", "すわると、いたい。", "一坐就痛。", "It hurts when I sit."],
  ["血[ち]", "ち", "名", "血", "blood", "トイレで血[ち]が出[で]た。", "上廁所時出血了。", "I bled a little in the toilet."],
  ["やさい", "やさい", "名", "蔬菜", "vegetables", "やさいをたくさん食[た]べてね。", "要多吃蔬菜喔。", "Eat lots of vegetables, okay?"],
  ["水[みず]", "みず", "名", "水", "water", "水[みず]をいっぱい飲[の]んで。", "要多喝水喔。", "Drink plenty of water."],
  ["病院[びょういん]", "びょういん", "名", "醫院、診所", "hospital / clinic", "病院[びょういん]に行[い]ったほうがいいよ。", "最好去醫院看看喔。", "You should go to the hospital/clinic."],
];
export const HEM_VOCAB_JA = JA.map((f, i) => ({ deck: "ja", num: i + 1, key: "hja-" + pad(i), word: plainJa(f[0]), reading: f[1], html: rubyJa(f[0]), sub: f[1] + " · " + f[2], zh: f[3], en: f[4], ex: [[plainJa(f[5]), f[6], f[7], rubyJa(f[5])]] }));

// Collocations: [phrase, domain tag, English gloss]; partner words A1 (ID) / N5 (JA)
const CID = [
  "wasir sakit;health;sore hemorrhoids|obat wasir;health;hemorrhoid medicine|kena wasir;health;get hemorrhoids",
  "mau BAB;daily;need to poop|habis BAB;daily;after pooping|BAB lancar;health;poop easily, regular",
  "sakit perut;health;stomachache|sakit kepala;health;headache|sakit gigi;health;toothache",
  "darah merah;daily;red blood|keluar darah;health;bleed|banyak darah;health;a lot of blood",
  "sayur hijau;food;green vegetables|makan sayur;food;eat vegetables|sup sayur;food;vegetable soup",
  "jangan lama-lama;daily;don't take too long|lama-lama capek;feeling;you get tired after a while|nunggu lama;daily;wait a long time",
  "pergi ke dokter;health;go to the doctor|ke dokter gigi;health;go to the dentist|tanya dokter;health;ask the doctor",
  "ngeden terus;health;keep straining|jangan ngeden;health;don't strain|ngeden kuat;health;strain hard",
  "sakit lagi kambuh;health;the illness flares up again|sering kambuh;health;often comes back|kambuh lagi;health;comes back again",
  "benjolan kecil;health;small lump|ada benjolan;health;there's a lump|benjolan besar;health;big lump",
  "kaki bengkak;health;swollen leg / foot|mata bengkak;health;swollen eyes|bengkak dikit;health;a bit swollen",
  "kulit gatal;health;itchy skin|gatal di tangan;health;itchy hand|gatal banget;health;really itchy",
  "keluar rumah;daily;leave the house|keluar dari kamar;daily;come out of the room|air keluar;daily;water comes out",
  "pakai salep;health;use ointment|beli salep;daily;buy ointment|salep kulit;health;skin ointment",
  "mandi air hangat;daily;warm bath|minum air hangat;food;drink warm water|air hangat;daily;warm water",
  "habis operasi;health;after surgery|operasi mata;health;eye surgery|mau operasi;health;going to have surgery",
  "masa kecil;daily;childhood|sudah sembuh;health;already recovered|cepat sembuh;health;get well soon",
  "keluar darah;health;bleed|darah banyak;health;a lot of blood|pendarahan dikit;health;a little bleeding",
];
const CJA = [
  "痔[じ]の薬[くすり];health;hemorrhoid medicine|痔[じ]が痛[いた]い;health;my hemorrhoids hurt|痔[じ]になる;health;get hemorrhoids",
  "便秘[べんぴ]の薬[くすり];health;constipation medicine|便秘[べんぴ]になる;health;become constipated|便秘[べんぴ]でつらい;feeling;suffering from constipation",
  "頭[あたま]が痛[いた]い;health;headache|おなかが痛[いた]い;health;stomachache|歯[は]が痛[いた]い;health;toothache",
  "血[ち]が出[で]る;health;bleed|赤[あか]い血[ち];daily;red blood|血[ち]が止[と]まる;health;the bleeding stops",
  "やさいを食[た]べる;food;eat vegetables|やさいが好[す]き;food;like vegetables|やさいを買[か]う;food;buy vegetables",
  "水[みず]を飲[の]む;daily;drink water|冷[つめ]たい水[みず];daily;cold water|あたたかい水[みず];daily;warm water",
  "病院[びょういん]へ行[い]く;health;go to the hospital|大[おお]きい病院[びょういん];daily;big hospital|病院[びょういん]の先生[せんせい];health;hospital doctor",
];
const parseC = (rows) => rows.map((r) => r.split("|").map((x) => x.split(";")));
export const HEM_COLLOC = {};
parseC(CID).forEach((x, i) => { HEM_COLLOC["hid-" + pad(i)] = x; });
parseC(CJA).forEach((x, i) => { HEM_COLLOC["hja-" + pad(i)] = x; });

export const HEM_VOCAB_DECKS = { en: HEM_VOCAB_EN, id: HEM_VOCAB_ID, ja: HEM_VOCAB_JA };
export const HV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: { en: "Hemorrhoids · Vocabulary", "zh-TW": "痔瘡主題・單字", id: "Wasir · Kosakata", ja: "痔[じ]・単語[たんご]", fr: "Hémorroïdes · Vocabulaire" },
  basic: { en: "Basic", "zh-TW": "初階", id: "Dasar", ja: "初級[しょきゅう]", fr: "Débutant" },
  mid: { en: "Lower-intermediate", "zh-TW": "初中階", id: "Menengah awal", ja: "初中級[しょちゅうきゅう]", fr: "Intermédiaire" },
  back: { en: "Back", "zh-TW": "返回", id: "Kembali", ja: "戻[もど]る", fr: "Retour" },
};
