// Vocabulary cards for the Kidney Function & Kidney Stones topic.
import { plainJa, rubyJa } from "./vocab_beg.js";

const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export const KIDNEY_VOCAB_EN = [
  { key: "kden-01", num: 1, word: "kidney", ipa: "/ˈkɪd.ni/", pos: "noun", match: "kidneys?",
    zh: "腎臟",
    meaning: { en: "One of the two organs that filter waste from the blood and make urine." },
    ex: [["Each kidney is about the size of a fist and filters blood all day.", "a blood-filtering organ",
      "每顆腎臟大約像拳頭大小，整天都在過濾血液。",
      "Tiap ginjal kira-kira sebesar kepalan tangan dan nyaring darah sepanjang hari.",
      "腎臓[じんぞう]はそれぞれ握[にぎ]りこぶしくらいで、一日中[いちにちじゅう]血液[けつえき]をこします。",
      "Chaque rein a à peu près la taille d'un poing et filtre le sang toute la journée."]] },
  { key: "kden-02", num: 2, word: "creatinine", ipa: "/kriˈæt.ə.niːn/", pos: "noun", match: "creatinine",
    zh: "肌酸酐",
    meaning: { en: "A waste product from muscles that the kidneys clear from the blood." },
    ex: [["If creatinine in the blood goes up, the kidney filter may be slowing down.", "muscle waste in the blood",
      "如果血液中的肌酸酐上升，腎臟濾網可能變慢了。",
      "Kalau kreatinin di darah naik, saringan ginjal mungkin makin pelan.",
      "血液[けつえき]のクレアチニンが上[あ]がると、腎臓[じんぞう]のふるいが遅[おそ]くなっているかもしれません。",
      "Si la créatinine dans le sang augmente, le filtre des reins ralentit peut-être."]] },
  { key: "kden-03", num: 3, word: "filtration", ipa: "/fɪlˈtreɪ.ʃən/", pos: "noun", match: "filtration",
    zh: "過濾",
    meaning: { en: "The process of passing a liquid through a filter to remove waste." },
    ex: [["eGFR is a score that shows how well kidney filtration is working.", "cleaning by a filter",
      "eGFR 是一個分數，用來顯示腎臟過濾得有多好。",
      "eGFR itu skor yang nunjukkin seberapa baik saringan ginjal bekerja.",
      "eGFR は、腎臓[じんぞう]のろ過[か]がどれくらいうまくいっているかを示[しめ]す点数[てんすう]です。",
      "Le DFG est une note qui montre si la filtration des reins fonctionne bien."]] },
  { key: "kden-04", num: 4, word: "proteinuria", ipa: "/ˌproʊ.tiˈnjʊr.i.ə/", pos: "noun", match: "proteinuria",
    zh: "蛋白尿",
    meaning: { en: "Protein leaking into the urine, which can be a sign of kidney damage." },
    ex: [["Proteinuria can show up even when eGFR is still above 60.", "protein in the urine",
      "即使 eGFR 仍在 60 以上，也可能出現蛋白尿。",
      "Protein di urine bisa muncul walaupun eGFR masih di atas 60.",
      "eGFR がまだ 60 より上[うえ]でも、尿[にょう]にたんぱくが出[で]ることがあります。",
      "Des protéines peuvent apparaître dans l'urine même si le DFG est encore au-dessus de 60."]] },
  { key: "kden-05", num: 5, word: "kidney stone", ipa: "/ˈkɪd.ni stoʊn/", pos: "noun", match: "kidney stones?",
    zh: "腎結石",
    meaning: { en: "A hard mineral lump that forms in the kidney when urine is too concentrated." },
    ex: [["A kidney stone can form when the urine becomes too concentrated.", "a hard lump in the kidney",
      "尿液太濃時，可能形成腎結石。",
      "Batu ginjal bisa terbentuk waktu urine terlalu pekat.",
      "尿[にょう]が濃[こ]すぎると、腎結石[じんけっせき]ができることがあります。",
      "Un calcul rénal peut se former quand l'urine devient trop concentrée."]] },
  { key: "kden-06", num: 6, word: "hydration", ipa: "/haɪˈdreɪ.ʃən/", pos: "noun", match: "hydration",
    zh: "水分補充",
    meaning: { en: "Keeping enough water in the body by drinking regularly." },
    ex: [["Good hydration keeps urine pale yellow and helps prevent kidney stones.", "having enough water",
      "水分補充足夠能讓尿液維持淡黃色，也有助於預防腎結石。",
      "Minum cukup bikin urine kuning muda dan bantu cegah batu ginjal.",
      "水分[すいぶん]が足[た]りていると、尿[にょう]は薄[うす]い黄色[きいろ]になり、腎結石[じんけっせき]の予防[よぼう]にもなります。",
      "Une bonne hydratation garde l'urine jaune pâle et aide à prévenir les calculs rénaux."]] },
  { key: "kden-07", num: 7, word: "swelling", ipa: "/ˈswel.ɪŋ/", pos: "noun", match: "swelling",
    zh: "水腫",
    meaning: { en: "A puffy area of the body, such as the eyelids or ankles, caused by extra fluid." },
    ex: [["Swelling around the ankles that leaves a dent can be a kidney warning sign.", "a puffy area",
      "腳踝周圍腫起來而且壓下去會凹陷，可能是腎臟警訊。",
      "Bengkak di sekitar pergelangan kaki yang jadi cekung bisa jadi tanda ginjal.",
      "足首[あしくび]のまわりがむくんで押[お]すとへこむのは、腎臓[じんぞう]のサインかもしれません。",
      "Un gonflement des chevilles qui garde une marque peut être un signe pour les reins."]] },
  { key: "kden-08", num: 8, word: "painkiller", ipa: "/ˈpeɪnˌkɪl.ɚ/", pos: "noun", match: "painkillers?",
    zh: "止痛藥",
    meaning: { en: "A medicine taken to reduce pain." },
    ex: [["Using a painkiller too often can put extra stress on the kidneys.", "medicine for pain",
      "止痛藥吃得太頻繁，可能讓腎臟負擔加重。",
      "Minum obat nyeri terlalu sering bisa nambah beban ginjal.",
      "痛[いた]み止[ど]めを使[つか]いすぎると、腎臓[じんぞう]に負担[ふたん]がかかることがあります。",
      "Prendre un antidouleur trop souvent peut fatiguer les reins."]] },
  { key: "kden-09", num: 9, word: "ureter", ipa: "/jʊˈriː.tɚ/", pos: "noun", match: "ureters?",
    zh: "輸尿管",
    meaning: { en: "The narrow tube that carries urine from a kidney down to the bladder." },
    ex: [["When a stone gets stuck in the ureter, the pain can be very sharp.", "the tube from kidney to bladder",
      "石頭卡在輸尿管時，疼痛可能非常劇烈。",
      "Waktu batu nyangkut di ureter, sakitnya bisa hebat banget.",
      "石[いし]が尿管[にょうかん]につまると、痛[いた]みがとても強[つよ]くなることがあります。",
      "Quand un calcul se coince dans l'uretère, la douleur peut être très forte."]] },
];

const ID_RAW = [
  ["kdid-01", 1, "ginjal", "kidney", "腎臟", "n.", "Ginjal itu kayak pabrik yang nyaring darah 24 jam.", "The kidney is like a plant that filters blood 24 hours."],
  ["kdid-02", 1, "air", "water", "水", "n.", "Minum air cukup bikin urine tetap kuning muda.", "Drinking enough water keeps urine pale yellow."],
  ["kdid-03", 1, "urine", "urine", "尿液", "n.", "Urine yang terlalu pekat bisa bikin batu ginjal.", "Urine that is too concentrated can cause kidney stones."],
  ["kdid-04", 1, "garam", "salt", "鹽", "n.", "Kurangi garam biar ginjal nggak kerja terlalu berat.", "Cut salt so the kidneys do not have to work too hard."],
  ["kdid-05", 1, "sakit", "pain / sick", "痛、生病", "adj.", "Batu yang nyangkut bisa bikin sakit di pinggang.", "A stuck stone can cause pain in the lower back."],
  ["kdid-06", 1, "bengkak", "swollen", "腫", "adj.", "Kaki yang bengkak bisa jadi tanda ginjal.", "Swollen legs can be a kidney sign."],
  ["kdid-07", 1, "sehat", "healthy", "健康的", "adj.", "Ginjal yang sehat biasanya nggak terasa sakit.", "Healthy kidneys usually do not feel painful."],
  ["kdid-08", 2, "kreatinin", "creatinine", "肌酸酐", "n.", "Kreatinin itu sisa dari otot yang dibuang lewat ginjal.", "Creatinine is muscle waste cleared by the kidneys."],
  ["kdid-09", 2, "saringan", "filter", "濾網", "n.", "Saringan ginjal bisa rusak kalau tensi tinggi lama.", "The kidney filter can be damaged by long-term high blood pressure."],
  ["kdid-10", 2, "protein", "protein", "蛋白質", "n.", "Protein di urine bisa berarti saringan ginjal bocor.", "Protein in the urine can mean the kidney filter is leaking."],
  ["kdid-11", 2, "batu", "stone", "石頭", "n.", "Batu ginjal paling sering dari kalsium oksalat.", "Kidney stones are most often made of calcium oxalate."],
  ["kdid-12", 2, "busa", "foam / bubbles", "泡沫", "n.", "Busa halus yang lama nggak hilang perlu dicek.", "Fine foam that stays a long time should be checked."],
  ["kdid-13", 2, "ureter", "ureter", "輸尿管", "n.", "Ureter itu saluran sempit dari ginjal ke kandung kemih.", "The ureter is the narrow tube from the kidney to the bladder."],
  ["kdid-14", 2, "obat", "medicine", "藥", "n.", "Obat nyeri jangan diminum lama tanpa tanya dokter.", "Do not take pain medicine for a long time without asking a doctor."],
  ["kdid-15", 2, "kontrol", "checkup / control", "追蹤、控制", "n.", "Kontrol rutin bisa lihat eGFR dan protein urine.", "A regular checkup can look at eGFR and urine protein."],
];

export const KIDNEY_VOCAB_ID = ID_RAW.map(([key, level, word, en, zh, sub, exId, exEn], i) => ({
  key, num: i + 1, deck: "id", level, word, html: escH(word), sub, en, zh,
  ex: [[exId, "", exEn, escH(exId)]],
}));

const JA_RAW = [
  ["kdja-01", "腎臓[じんぞう]", "kidney", "腎臟", "n.", "腎臓[じんぞう]は、血液[けつえき]をこす臓器[ぞうき]です。", "The kidney is an organ that filters blood."],
  ["kdja-02", "水[みず]", "water", "水", "n.", "水[みず]を飲[の]むと、尿[にょう]が薄[うす]くなります。", "Drinking water makes urine lighter."],
  ["kdja-03", "尿[にょう]", "urine", "尿液", "n.", "尿[にょう]が濃[こ]いと、石[いし]ができやすいです。", "When urine is concentrated, stones form more easily."],
  ["kdja-04", "塩[しお]", "salt", "鹽", "n.", "塩[しお]を減[へ]らすと、腎臓[じんぞう]が楽[らく]になります。", "Cutting salt makes the kidneys' job easier."],
  ["kdja-05", "痛[いた]い", "painful", "痛", "adj.", "石[いし]がつまると、腰[こし]が痛[いた]いです。", "When a stone gets stuck, the lower back hurts."],
  ["kdja-06", "むくみ", "swelling", "水腫", "n.", "足[あし]のむくみは、腎臓[じんぞう]のサインかもしれません。", "Swelling in the legs may be a kidney sign."],
  ["kdja-07", "検査[けんさ]", "test / examination", "檢查", "n.", "腎臓[じんぞう]の検査[けんさ]では、血液[けつえき]と尿[にょう]を見[み]ます。", "Kidney checks look at blood and urine."],
  ["kdja-08", "石[いし]", "stone", "石頭", "n.", "腎結石[じんけっせき]は、小[ちい]さい石[いし]のようなものです。", "A kidney stone is like a small stone."],
];

export const KIDNEY_VOCAB_JA = JA_RAW.map(([key, raw, en, zh, sub, exJa, exEn], i) => ({
  key, num: i + 1, deck: "ja", word: plainJa(raw), html: rubyJa(raw), sub, en, zh,
  ex: [[plainJa(exJa), "", exEn, rubyJa(exJa)]],
}));

const COLLOC_ID = [
  [["ginjal kanan", "body", "right kidney"], ["sakit ginjal", "health", "kidney pain"], ["ginjal sehat", "health", "healthy kidney"]],
  [["air minum", "daily", "drinking water"], ["air putih", "daily", "plain water"], ["minum air", "daily", "drink water"]],
  [["tes urine", "clinic", "urine test"], ["warna urine", "health", "urine color"], ["urine pagi", "daily", "morning urine"]],
  [["garam dapur", "food", "table salt"], ["kurangi garam", "food", "cut salt"], ["rasa garam", "food", "salty taste"]],
  [["sakit kepala", "health", "headache"], ["sakit perut", "health", "stomachache"], ["sakit gigi", "health", "toothache"]],
  [["kaki bengkak", "health", "swollen leg"], ["mata bengkak", "health", "swollen eye"], ["bengkak merah", "health", "red swelling"]],
  [["badan sehat", "health", "healthy body"], ["makanan sehat", "food", "healthy food"], ["hidup sehat", "daily", "healthy life"]],
  [["cek kreatinin", "clinic", "creatinine test"], ["kreatinin tinggi", "health", "high creatinine"], ["hasil kreatinin", "clinic", "creatinine result"]],
  [["saringan kopi", "daily", "coffee filter"], ["saringan air", "daily", "water filter"], ["saringan halus", "daily", "fine filter"]],
  [["protein telur", "food", "egg protein"], ["protein susu", "food", "milk protein"], ["banyak protein", "food", "a lot of protein"]],
  [["batu kecil", "daily", "small stone"], ["batu besar", "daily", "big stone"], ["batu ginjal", "health", "kidney stone"]],
  [["busa sabun", "daily", "soap bubbles"], ["busa kopi", "food", "coffee foam"], ["banyak busa", "daily", "a lot of foam"]],
  [["cek ureter", "clinic", "ureter check"], ["ureter sempit", "health", "narrow ureter"], ["batu ureter", "health", "ureter stone"]],
  [["minum obat", "health", "take medicine"], ["obat batuk", "health", "cough medicine"], ["beli obat", "daily", "buy medicine"]],
  [["kontrol gula", "health", "sugar check"], ["jadwal kontrol", "clinic", "checkup schedule"], ["kontrol rutin", "clinic", "regular checkup"]],
];

const COLLOC_JA = [
  [["腎臓[じんぞう]の検査[けんさ]", "clinic", "kidney test"], ["腎臓[じんぞう]の病気[びょうき]", "health", "kidney disease"], ["右[みぎ]の腎臓[じんぞう]", "body", "right kidney"]],
  [["水[みず]を飲[の]む", "daily", "drink water"], ["冷[つめ]たい水[みず]", "daily", "cold water"], ["水[みず]を買[か]う", "daily", "buy water"]],
  [["尿[にょう]の検査[けんさ]", "clinic", "urine test"], ["尿[にょう]の色[いろ]", "health", "urine color"], ["朝[あさ]の尿[にょう]", "daily", "morning urine"]],
  [["塩[しお]を入[い]れる", "food", "add salt"], ["塩[しお]が多[おお]い", "food", "a lot of salt"], ["塩[しお]を減[へ]らす", "food", "cut salt"]],
  [["頭[あたま]が痛[いた]い", "health", "headache"], ["お腹[なか]が痛[いた]い", "health", "stomachache"], ["歯[は]が痛[いた]い", "health", "toothache"]],
  [["足[あし]のむくみ", "health", "leg swelling"], ["朝[あさ]のむくみ", "health", "morning swelling"], ["むくみがひどい", "health", "bad swelling"]],
  [["病院[びょういん]で検査[けんさ]", "clinic", "test at the hospital"], ["検査[けんさ]の結果[けっか]", "clinic", "test result"], ["検査[けんさ]を受[う]ける", "clinic", "have a test"]],
  [["小[ちい]さい石[いし]", "daily", "small stone"], ["大[おお]きい石[いし]", "daily", "big stone"], ["石[いし]を拾[ひろ]う", "daily", "pick up a stone"]],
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
parseC(KIDNEY_VOCAB_ID, COLLOC_ID, false);
parseC(KIDNEY_VOCAB_JA, COLLOC_JA, true);

export const KIDNEY_VOCAB_DECKS = { en: KIDNEY_VOCAB_EN, id: KIDNEY_VOCAB_ID, ja: KIDNEY_VOCAB_JA };

export const KIDNEYV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: { en: "Kidney vocabulary", "zh-TW": "腎臟功能與腎結石單字", id: "Kosakata Ginjal", ja: "腎臓[じんぞう]の単語[たんご]", fr: "Vocabulaire des reins" },
  back: { en: "Back", "zh-TW": "返回", id: "Kembali", ja: "戻[もど]る", fr: "Retour" },
  basic: { en: "Beginner", "zh-TW": "初階", id: "Dasar", ja: "初級[しょきゅう]", fr: "Débutant" },
  mid: { en: "Lower-intermediate", "zh-TW": "初中階", id: "Dasar-menengah", ja: "初中級[しょちゅうきゅう]", fr: "Pré-intermédiaire" },
};
