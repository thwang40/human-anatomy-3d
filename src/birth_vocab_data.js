// Natural Birth vs C-section — topic vocabulary
// EN (9 words, CEFR B2-C1), ID (15 words: 7 level-1 + 8 level-2, spoken beginner), JA (8 words: N5/N4 with furigana)
import { rubyJa, plainJa } from "./vocab_beg.js";

const escH = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export const BIRTH_VOCAB_EN = [
  { key: "bren-01", num: 1, word: "uterus", ipa: "/ˈjuː.tər.əs/", pos: "noun", match: "uterus|uterine",
    zh: "子宮",
    meaning: { en: "The muscular organ in the pelvis where a baby grows during pregnancy and which contracts during labor." },
    ex: [["During pregnancy, the uterus stretches like a strong elastic balloon to protect the growing baby.", "muscular organ where a baby develops",
      "懷孕期間，子宮會像結實有彈性的氣球一樣撐大，保護慢慢長大的寶寶。",
      "Pas hamil, rahim melar kayak balon kuat biar bisa jaga bayi yang makin besar.",
      "妊娠中[にんしんちゅう]、子宮[しきゅう]は強[つよ]い風船[ふうせん]のように広[ひろ]がって赤[あか]ちゃんを守[まも]ります。",
      "Pendant la grossesse, l'utérus s'étire comme un ballon solide pour protéger le bébé."]] },
  { key: "bren-02", num: 2, word: "placenta", ipa: "/pləˈsen.tə/", pos: "noun", match: "placentas?|placental",
    zh: "胎盤",
    meaning: { en: "The temporary organ attached to the uterine wall that supplies oxygen and nutrients to the baby." },
    ex: [["The placenta works as a lifeline, carrying oxygen and nutrients through the umbilical cord.", "organ feeding the baby inside the uterus",
      "胎盤就像生命補給站，透過臍帶把氧氣和營養送給寶寶。",
      "Plasenta kerja kayak jalur hidup yang kirim oksigen dan gizi lewat tali pusar.",
      "胎盤[たいばん]はへその緒[お]を通[とお]して、酸素[さんそ]と栄養[えいよう]を赤[あか]ちゃんに届[とど]けます。",
      "Le placenta agit comme une ligne de vie apportant oxygène et nutriments par le cordon."]] },
  { key: "bren-03", num: 3, word: "cervix", ipa: "/ˈsɜːr.vɪks/", pos: "noun", match: "cervix|cervical",
    zh: "子宮頸",
    meaning: { en: "The lower neck of the uterus that stays closed during pregnancy and dilates to 10 cm for birth." },
    ex: [["During the first stage of labor, the cervix gradually softens and opens to ten centimeters.", "lower doorway of the uterus",
      "在第一產程中，子宮頸會慢慢變軟並打開到十公分寬。",
      "Di tahap pertama lahir normal, leher rahim pelan-pelan melunak dan buka sampai sepuluh sentimeter.",
      "お産[さん]の第1期[だいいっき]に、子宮頸管[しきゅうけいかん]はゆっくり10センチまで開[ひら]きます。",
      "Lors de la première phase du travail, le col s'assouplit et s'ouvre jusqu'à dix centimètres."]] },
  { key: "bren-04", num: 4, word: "contraction", ipa: "/kənˈtræk.ʃən/", pos: "noun", match: "contractions?",
    zh: "宮縮（陣痛）",
    meaning: { en: "A tightening and relaxing wave of the uterine muscle that opens the cervix and pushes the baby down." },
    ex: [["When regular contractions arrive about every five minutes, it is time to head to the hospital.", "rhythmic tightening of the uterus in labor",
      "當規律宮縮大約每五分鐘來一次時，就該出發去醫院待產了。",
      "Kalau kontraksi teratur datang tiap sekitar lima menit, waktunya berangkat ke rumah sakit.",
      "規則的[きそくてき]な陣痛[じんつう]が5分[ふん]おきくらいになったら、病院[びょういん]へ行[い]く時間[じかん]です。",
      "Quand les contractions régulières reviennent toutes les cinq minutes, il est temps de partir à la maternité."]] },
  { key: "bren-05", num: 5, word: "epidural", ipa: "/ˌep.ɪˈdʊr.əl/", pos: "noun", match: "epidurals?",
    zh: "無痛分娩（硬膜外麻醉）",
    meaning: { en: "Pain-relieving medication delivered through a tiny tube in the lower back while you remain awake." },
    ex: [["An epidural can ease strong labor pain while letting the mother stay awake and alert to push.", "regional pain relief given in the lower back",
      "無痛分娩能大幅減輕陣痛，同時讓媽媽保持清醒並配合用力。",
      "Epidural bisa ngurangin sakit kontraksi banget tapi ibu tetap sadar buat mengejan.",
      "無痛分娩[むつうぶんべん]は強[つよ]い痛[いた]みをやわらげながら、意識[いしき]を保[たも]ったまま出産[しゅっさん]できます。",
      "La péridurale soulage efficacement la douleur tout en permettant de rester éveillée pour pousser."]] },
  { key: "bren-06", num: 6, word: "cesarean", ipa: "/sɪˈzer.i.ən/", pos: "noun / adj.", match: "cesareans?|caesareans?|c-section",
    zh: "剖腹產",
    meaning: { en: "Surgical delivery of a baby through an incision in the lower abdomen and uterus (C-section)." },
    ex: [["A planned cesarean is often chosen when the baby is breech or the placenta covers the cervix.", "surgical birth through the abdomen and uterus",
      "遇到臀位或前置胎盤等情況時，醫師常會建議安排計畫性剖腹產。",
      "Caesar terencana sering dipilih kalau bayi sungsang atau plasenta nutupin jalan lahir.",
      "逆子[さかご]や前置胎盤[ぜんちたいばん]のときは、予定[よてい]帝王切開[ていおうせっかい]を選[えら]ぶことが多[おお]いです。",
      "Une césarienne programmée est souvent choisie en cas de siège ou de placenta praevia."]] },
  { key: "bren-07", num: 7, word: "incision", ipa: "/ɪnˈsɪʒ.ən/", pos: "noun", match: "incisions?",
    zh: "手術切口",
    meaning: { en: "A clean surgical cut made during an operation, such as the low horizontal cut in a C-section." },
    ex: [["Keep your C-section incision clean and dry, and watch for redness, warmth, or drainage.", "surgical cut closed with stitches after surgery",
      "剖腹產傷口要保持乾燥清潔，並留意有沒有紅腫、發熱或滲液。",
      "Jaga luka sayatan caesar tetap bersih dan kering, terus perhatiin kalau ada merah atau bengkak.",
      "帝王切開[ていおうせっかい]の傷口[きずぐち]は清潔[せいけつ]に乾[かわ]かし、赤[あか]みや腫[は]れがないか見[み]ます。",
      "Gardez votre cicatrice propre et sèche, et surveillez toute rougeur ou écoulement."]] },
  { key: "bren-08", num: 8, word: "recovery", ipa: "/rɪˈkʌv.ər.i/", pos: "noun", match: "recover(?:y|ies|ing)?",
    zh: "恢復、復原",
    meaning: { en: "The process of healing and regaining strength after giving birth or having surgery." },
    ex: [["Gentle short walks soon after delivery support blood flow and speed up overall recovery.", "healing process back to normal strength",
      "產後在體力許可下早點慢慢走動，有助血液循環並加快整體恢復。",
      "Jalan pelan sebentar habis lahiran bantu aliran darah dan bikin pemulihan lebih cepat.",
      "出産後[しゅっさんご]に無理[むり]なく少[すこ]し歩[ある]くと、血流[けつりゅう]がよくなり回復[かいふく]を助[たす]けます。",
      "Marcher doucement peu après la naissance favorise la circulation et accélère la récupération."]] },
  { key: "bren-09", num: 9, word: "postpartum", ipa: "/ˌpoʊstˈpɑːr.təm/", pos: "adjective", match: "postpartum",
    zh: "產後的",
    meaning: { en: "Relating to the weeks and months immediately following childbirth, both physically and emotionally." },
    ex: [["If low mood lasts more than two weeks, reach out early for postpartum emotional support.", "period after giving birth",
      "如果情緒低落持續超過兩週，請盡早尋求產後心理支持與醫療協助。",
      "Kalau rasa sedih nggak hilang lebih dari dua minggu, cepat cari bantuan buat masa nifas.",
      "落[お]ち込[こ]みが2週間[しゅうかん]以上[いじょう]続[つづ]くときは、早[はや]めに産後[さんご]の相談[そうだん]をしましょう。",
      "Si la tristesse dure plus de deux semaines, demandez vite un soutien post-partum."]] },
];

// ID: 15 words (7 level-1 beginner + 8 level-2 high-beginner), natural spoken Indonesian, NEVER "Anda", no Chinese in reveal
const ID_RAW = [
  ["brid-01", 1, "bayi", "baby", "寶寶", "n.", "Bayi bergerak pelan di dalam perut sebelum waktu lahir.", "The baby moves gently inside the belly before birth."],
  ["brid-02", 1, "hamil", "pregnant", "懷孕", "adj.", "Pas hamil, ibu rajin kontrol biar tahu kondisi bayi.", "While pregnant, the mother goes for checkups so she knows how the baby is doing."],
  ["brid-03", 1, "perut", "belly / abdomen", "肚子、腹部", "n.", "Perut ibu makin besar karena rahim ikut melar terus.", "The mother's belly grows larger because the uterus keeps stretching."],
  ["brid-04", 1, "sakit", "pain / sore", "痛", "adj.", "Habis operasi, luka perut masih terasa sakit beberapa hari.", "After surgery, the belly wound still feels sore for a few days."],
  ["brid-05", 1, "jalan", "walk", "走路", "v.", "Kalau badan sudah kuat, coba bangun dan jalan pelan di kamar.", "Once your body feels strong enough, try getting up and walking slowly in the room."],
  ["brid-06", 1, "darah", "blood", "血", "n.", "Kalau darah keluar banyak banget habis pulang, langsung ke dokter.", "If a lot of blood comes out after going home, see a doctor right away."],
  ["brid-07", 1, "aman", "safe", "安全", "adj.", "Yang paling penting itu ibu dan bayi sama-sama aman.", "The most important thing is that mother and baby are both safe."],
  ["brid-08", 2, "rahim", "uterus / womb", "子宮", "n.", "Rahim itu otot kuat banget yang dorong bayi pas lahiran.", "The uterus is a very strong muscle that pushes the baby during birth."],
  ["brid-09", 2, "kontraksi", "contraction", "宮縮", "n.", "Kalau kontraksi makin sering tiap lima menit, segera berangkat ke rumah sakit.", "If contractions come every five minutes, head to the hospital right away."],
  ["brid-10", 2, "air ketuban", "amniotic fluid / water", "羊水", "n.", "Begitu air ketuban pecah, jangan nunggu lama—langsung periksa.", "As soon as your water breaks, don't wait long—go get checked."],
  ["brid-11", 2, "lahir normal", "natural / vaginal birth", "自然產", "v.", "Lahir normal biasanya bikin ibu bisa pulang lebih cepat.", "Natural birth usually lets the mother go home sooner."],
  ["brid-12", 2, "operasi caesar", "C-section / cesarean", "剖腹產", "n.", "Operasi caesar butuh waktu sekitar satu jam dari awal sampai selesai.", "A C-section takes about one hour from start to finish."],
  ["brid-13", 2, "bius", "anesthesia", "麻醉", "n.", "Pakai bius separuh badan biar ibu nggak sakit tapi tetap sadar.", "Spinal anesthesia is used so the mother feels no pain while staying awake."],
  ["brid-14", 2, "luka jahitan", "stitched wound", "縫合傷口", "n.", "Jaga luka jahitan tetap kering biar nggak kena infeksi.", "Keep the stitched wound dry so it doesn't get infected."],
  ["brid-15", 2, "pemulihan", "recovery", "恢復", "n.", "Istirahat cukup dan makan bergizi bantu banget proses pemulihan.", "Enough rest and nutritious food really help the recovery process."],
];

export const BIRTH_VOCAB_ID = ID_RAW.map(([key, level, word, en, zh, sub, exId, exEn], i) => ({
  key, num: i + 1, deck: "id", level, word, html: escH(word), sub, en, zh,
  ex: [[exId, "", exEn, escH(exId)]],
}));

// JA: 8 N5/N4 words with furigana on kanji only
const JA_RAW = [
  ["brja-01", "赤[あか]ちゃん", "baby", "寶寶", "n.", "赤[あか]ちゃんは母[はは]のお腹[なか]で元氣[げんき]に育[そだ]ちます。", "The baby grows healthily in the mother's belly."],
  ["brja-02", "お腹[なか]", "belly / stomach", "肚子", "n.", "お腹[なか]が張[は]るときは少[すこ]し横[よこ]になって休[やす]みます。", "When my belly feels tight, I lie down and rest a little."],
  ["brja-03", "病院[びょういん]", "hospital", "醫院", "n.", "破水[はすい]したらすぐ病院[びょういん]へ連絡[れんらく]して行[い]きます。", "If my water breaks, I contact the hospital and go right away."],
  ["brja-04", "痛[いた]い", "painful / hurts", "痛的", "adj.", "傷[きず]が痛[いた]いときは我慢[がまん]せず薬[くすり]を相談[そうだん]します。", "When the wound hurts, I don't endure it silently—I ask about medicine."],
  ["brja-05", "手術[しゅじゅつ]", "surgery / operation", "手術", "n.", "帝王切開[ていおうせっかい]の手術[しゅじゅつ]は全体[ぜんたい]で約[やく]1時間[じかん]です。", "A C-section operation takes about one hour in total."],
  ["brja-06", "入院[にゅういん]", "hospital stay", "住院", "n.", "出産[しゅっさん]のあと数日[すうじつ]入院[にゅういん]して体[からだ]を休[やす]めます。", "After giving birth, I stay in the hospital for a few days to rest."],
  ["brja-07", "歩[ある]く", "to walk", "走路", "v.", "体調[たいちょう]が落[お]ち着[つ]いたら、部屋[へや]の中[なか]をゆっくり歩[ある]きます。", "Once I feel steady, I walk slowly around the room."],
  ["brja-08", "安全[あんぜん]", "safe / safety", "安全", "n. / na-adj.", "母[はは]と赤[あか]ちゃんの安全[あんぜん]が一番[いちばん]大切[たいせつ]です。", "The safety of mother and baby is the most important thing."],
];

export const BIRTH_VOCAB_JA = JA_RAW.map(([key, raw, en, zh, sub, exRaw, exEn], i) => ({
  key, num: i + 1, deck: "ja", word: plainJa(raw), html: rubyJa(raw), sub, en, zh,
  ex: [[plainJa(exRaw), "", exEn, rubyJa(exRaw)]],
}));

// 3 A1 collocations per ID word (45 total, English-only glosses)
const COLLOC_ID = [
  [["bayi sehat", "health", "healthy baby"], ["bayi baru lahir", "daily", "newborn baby"], ["gerak bayi", "health", "baby's movement"]],
  [["ibu hamil", "daily", "pregnant mother"], ["periksa hamil", "clinic", "prenatal checkup"], ["hamil sembilan bulan", "daily", "nine months pregnant"]],
  [["perut besar", "body", "big belly"], ["perut kencang", "health", "tight belly"], ["bawah perut", "body", "lower belly"]],
  [["sakit perut", "health", "belly pain"], ["nggak terlalu sakit", "daily", "not too painful"], ["obat sakit", "clinic", "pain medicine"]],
  [["jalan pelan", "daily", "walk slowly"], ["mulai jalan", "health", "start walking"], ["bisa jalan lagi", "health", "can walk again"]],
  [["darah banyak", "health", "heavy bleeding"], ["aliran darah", "body", "blood flow"], ["cek darah", "clinic", "blood test"]],
  [["tetap aman", "daily", "stay safe"], ["cara paling aman", "clinic", "safest way"], ["aman buat bayi", "health", "safe for the baby"]],
  [["dinding rahim", "body", "uterine wall"], ["otot rahim", "body", "uterine muscle"], ["leher rahim", "body", "cervix"]],
  [["kontraksi teratur", "health", "regular contractions"], ["kontraksi kuat", "health", "strong contractions"], ["hitung kontraksi", "clinic", "time contractions"]],
  [["air ketuban pecah", "clinic", "water breaks"], ["air ketuban hangat", "health", "warm amniotic fluid"], ["cek air ketuban", "clinic", "check amniotic fluid"]],
  [["mau lahir normal", "clinic", "want natural birth"], ["proses lahir normal", "health", "natural birth process"], ["bisa lahir normal", "clinic", "able to give birth naturally"]],
  [["jadwal operasi caesar", "clinic", "planned C-section schedule"], ["operasi caesar darurat", "clinic", "emergency C-section"], ["habis operasi caesar", "health", "after a C-section"]],
  [["bius separuh", "clinic", "spinal anesthesia"], ["obat bius", "clinic", "anesthetic medicine"], ["efek bius hilang", "health", "anesthesia wears off"]],
  [["bersihkan luka jahitan", "clinic", "clean stitched wound"], ["luka jahitan kering", "health", "dry stitched wound"], ["cek luka jahitan", "clinic", "check stitched wound"]],
  [["masa pemulihan", "health", "recovery period"], ["pemulihan cepat", "health", "fast recovery"], ["bantu pemulihan", "daily", "help recovery"]],
];

BIRTH_VOCAB_ID.forEach((v, i) => {
  v.colloc = COLLOC_ID[i].map(([text, dom, en], j) => ({ key: v.key + "-c" + (j + 1), text, html: escH(text), dom, en }));
});

// 3 N5 collocations per JA word (24 total, furigana on kanji only)
const COLLOC_JA = [
  [["元気[げんき]な赤[あか]ちゃん", "health", "healthy baby"], ["赤[あか]ちゃんが生[う]まれる", "daily", "baby is born"], ["赤[あか]ちゃんの声[こえ]", "daily", "baby's cry"]],
  [["お腹[なか]が大[おお]きい", "body", "big belly"], ["お腹[なか]が痛[いた]い", "health", "belly hurts"], ["お腹[なか]を温[あたた]める", "daily", "warm the belly"]],
  [["病院[びょういん]へ行[い]く", "clinic", "go to the hospital"], ["近[ちか]くの病院[びょういん]", "daily", "nearby hospital"], ["病院[びょういん]に電話[でんわ]する", "clinic", "call the hospital"]],
  [["少[すこ]し痛[いた]い", "health", "hurts a little"], ["とても痛[いた]い", "health", "hurts a lot"], ["痛[いた]くない", "health", "does not hurt"]],
  [["手術[しゅじゅつ]を受[う]ける", "clinic", "have surgery"], ["安全[あんぜん]な手術[しゅじゅつ]", "clinic", "safe surgery"], ["手術[しゅじゅつ]のあと", "health", "after surgery"]],
  [["三日[みっか]入院[にゅういん]する", "clinic", "stay 3 days in hospital"], ["入院[にゅういん]の準備[じゅんび]", "daily", "hospital stay prep"], ["入院[にゅういん]中[ちゅう]", "clinic", "during hospital stay"]],
  [["ゆっくり歩[ある]く", "daily", "walk slowly"], ["少[すこ]し歩[ある]く", "health", "walk a little"], ["歩[ある]いてみる", "health", "try walking"]],
  [["安全[あんぜん]な方法[ほうほう]", "clinic", "safe method"], ["母子[ぼし]の安全[あんぜん]", "health", "safety of mother and baby"], ["安全[あんぜん]第一[だいいち]", "daily", "safety first"]],
];

BIRTH_VOCAB_JA.forEach((v, i) => {
  v.colloc = COLLOC_JA[i].map(([raw, dom, en], j) => ({ key: v.key + "-c" + (j + 1), text: plainJa(raw), html: rubyJa(raw), dom, en }));
});

export const BIRTH_VOCAB_DECKS = { en: BIRTH_VOCAB_EN, id: BIRTH_VOCAB_ID, ja: BIRTH_VOCAB_JA };

export const BIRTHV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: { en: "Natural Birth & C-section vocabulary", "zh-TW": "自然產與剖腹產單字", id: "Kosakata Lahir Normal & Caesar", ja: "自然分娩[しぜんぶんべん]・帝王切開[ていおうせっかい]の単語[たんご]", fr: "Vocabulaire accouchement & césarienne" },
  back: { en: "Back", "zh-TW": "返回", id: "Kembali", ja: "戻[もど]る", fr: "Retour" },
  basic: { en: "Beginner", "zh-TW": "初階", id: "Dasar", ja: "初級[しょきゅう]", fr: "Débutant" },
  mid: { en: "Lower-intermediate", "zh-TW": "初中階", id: "Dasar-menengah", ja: "初中級[しょちゅうきゅう]", fr: "Pré-intermédiaire" },
};
