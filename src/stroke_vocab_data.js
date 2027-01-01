// Vocabulary cards for the Understanding Stroke topic.
import { plainJa, rubyJa } from "./vocab_beg.js";

const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export const STROKE_VOCAB_EN = [
  { key: "sten-01", num: 1, word: "stroke", ipa: "/stroʊk/", pos: "noun", match: "strokes?",
    zh: "中風",
    meaning: { en: "A medical emergency when blood flow to part of the brain is suddenly blocked or a vessel bursts." },
    ex: [["A stroke is a medical emergency where every minute counts.", "a sudden brain blood-flow problem",
      "中風是每一分鐘都珍貴的急症。",
      "Stroke itu kondisi darurat medis di mana tiap menit penting banget.",
      "脳卒中[のうそっちゅう]は、一分[いっぷん]がとても大切[たいせつ]な救急[きゅうきゅう]の病気[びょうき]です。",
      "Un AVC est une urgence médicale où chaque minute compte."]] },
  { key: "sten-02", num: 2, word: "blood clot", ipa: "/blʌd klɒt/", pos: "noun", match: "blood clots?",
    zh: "血塊、血栓",
    meaning: { en: "A thickened clump of blood that can block a blood vessel." },
    ex: [["Most strokes happen when a blood clot plugs a vessel in the brain.", "a clump of blood blocking a pipe",
      "大多數中風是血塊塞住腦血管造成的。",
      "Kebanyakan stroke terjadi waktu gumpalan darah nyumbat pembuluh di otak.",
      "多[おお]くの脳卒中[のうそっちゅう]は、血[ち]のかたまりが脳[のう]の血管[けっかん]をふさいで起[お]きます。",
      "La plupart des AVC arrivent quand un caillot sanguin bouche un vaisseau du cerveau."]] },
  { key: "sten-03", num: 3, word: "bleeding", ipa: "/ˈbliː.dɪŋ/", pos: "noun", match: "bleeding",
    zh: "出血",
    meaning: { en: "Blood escaping from a broken or burst blood vessel." },
    ex: [["Doctors do a CT scan first to rule out bleeding in the brain.", "blood leaking from a burst vessel",
      "醫師會先照電腦斷層，排除腦內出血。",
      "Dokter lakukan CT scan dulu buat pastikan nggak ada perdarahan di otak.",
      "医師[いし]はまずCTで、脳[のう]の中[なか]に出血[しゅっけつ]がないか確[たし]かめます。",
      "Les médecins font d'abord un scanner CT pour écarter un saignement dans le cerveau."]] },
  { key: "sten-04", num: 4, word: "numbness", ipa: "/ˈnʌm.nəs/", pos: "noun", match: "numbness",
    zh: "麻木、發麻",
    meaning: { en: "A loss of feeling or a pins-and-needles sensation in part of the body." },
    ex: [["Sudden numbness on one side of the face or arm is a warning sign.", "loss of feeling",
      "臉部或手臂單側突然發麻，是中風警訊之一。",
      "Mati rasa mendadak di satu sisi wajah atau tangan adalah tanda bahaya.",
      "顔[かお]や腕[うで]の片側[かたがわ]の急[きゅう]なしびれは、注意[ちゅうい]すべきサインです。",
      "Un engourdissement soudain d'un côté du visage ou du bras est un signe d'alerte."]] },
  { key: "sten-05", num: 5, word: "slurred speech", ipa: "/slɜːrd spiːtʃ/", pos: "noun", match: "slurred speech",
    zh: "口齒不清",
    meaning: { en: "Talking in an unclear, slow, or jumbled way so words run together." },
    ex: [["If someone suddenly develops slurred speech, call 119 right away.", "unclear, jumbled talking",
      "如果有人突然口齒不清，請立刻打 119。",
      "Kalau ada orang tiba-tiba bicara pelo, langsung telepon 119.",
      "急[きゅう]にろれつが回[まわ]らなくなったら、すぐ救急車[きゅうきゅうしゃ]を呼[よ]びましょう。",
      "Si quelqu'un a soudain la parole pâteuse, appelez le 119 tout de suite."]] },
  { key: "sten-06", num: 6, word: "paralysis", ipa: "/pəˈræl.ə.sɪs/", pos: "noun", match: "paralysis",
    zh: "癱瘓",
    meaning: { en: "Loss of the ability to move part of the body." },
    ex: [["Fast hospital care can reduce the chance of lasting paralysis.", "loss of movement",
      "及早送醫治療，能降低留下長期癱瘓的機率。",
      "Penanganan cepat di rumah sakit bisa kurangin risiko kelumpuhan jangka panjang.",
      "早[はや]く病院[びょういん]で治療[ちりょう]すると、まひが残[のこ]るリスクを減[へ]らせます。",
      "Des soins rapides à l'hôpital peuvent réduire le risque de paralysie durable."]] },
  { key: "sten-07", num: 7, word: "rehabilitation", ipa: "/ˌriː.hə.bɪl.ɪˈteɪ.ʃən/", pos: "noun", match: "rehabilitation",
    zh: "復健",
    meaning: { en: "Guided therapy and practice to help a person regain strength and daily skills." },
    ex: [["Early rehabilitation helps healthy brain areas build new connections.", "therapy to regain skills",
      "及早復健能幫助健康的大腦區域建立新連結。",
      "Rehabilitasi sejak dini bantu bagian otak yang sehat bikin jalur baru.",
      "早[はや]めのリハビリは、脳[のう]が新[あたら]しい道[みち]をつくるのを助[たす]けます。",
      "La rééducation précoce aide les zones saines du cerveau à créer de nouvelles connexions."]] },
  { key: "sten-08", num: 8, word: "irregular heartbeat", ipa: "/ɪˈreɡ.jə.lər ˈhɑːrt.biːt/", pos: "noun", match: "irregular heartbeats?",
    zh: "心律不整",
    meaning: { en: "A heart rhythm that beats unevenly, too fast, or skips beats." },
    ex: [["An irregular heartbeat such as AF can let a clot form in the heart.", "an uneven heart rhythm",
      "像心房顫動這類心律不整，可能讓血塊在心臟裡形成。",
      "Detak jantung nggak teratur seperti AF bisa bikin gumpalan di jantung.",
      "心房細動[しんぼうさいどう]のような不整脈[ふせいみゃく]は、心臓[しんぞう]に血[ち]のかたまりができやすくなります。",
      "Un rythme cardiaque irrégulier comme la fibrillation auriculaire peut former un caillot dans le cœur."]] },
  { key: "sten-09", num: 9, word: "prevention", ipa: "/prɪˈven.ʃən/", pos: "noun", match: "prevention",
    zh: "預防",
    meaning: { en: "Daily steps taken ahead of time to stop an illness from happening." },
    ex: [["Keeping blood pressure steady is the core of stroke prevention.", "stopping illness before it starts",
      "把血壓控制平穩，是預防中風的核心。",
      "Menjaga tekanan darah tetap stabil adalah inti pencegahan stroke.",
      "血圧[けつあつ]を安定[あんてい]させることは、脳卒中[のうそっちゅう]の予防[よぼう]の基本[きほん]です。",
      "Garder une tension stable est au cœur de la prévention de l'AVC."]] },
];

const ID_RAW = [
  ["stid-01", 1, "otak", "brain", "大腦", "n.", "Otak butuh aliran darah dan oksigen setiap menit.", "The brain needs blood flow and oxygen every minute."],
  ["stid-02", 1, "darah", "blood", "血液", "n.", "Kalau aliran darah terhenti, sel otak cepat rusak.", "When blood flow stops, brain cells are harmed quickly."],
  ["stid-03", 1, "wajah", "face", "臉部", "n.", "Coba senyum buat cek wajah mencong sebelah atau nggak.", "Try smiling to check if one side of the face droops."],
  ["stid-04", 1, "tangan", "arm / hand", "手臂", "n.", "Angkat kedua tangan buat lihat ada yang lemah nggak.", "Raise both arms to see if one feels weak."],
  ["stid-05", 1, "bicara", "to speak", "說話", "v.", "Kalau tiba-tiba susah bicara, langsung telepon 119.", "If speaking suddenly becomes hard, call 119 right away."],
  ["stid-06", 1, "waktu", "time", "時間", "n.", "Catat waktu mulai gejala biar dokter bisa cepat bertindak.", "Note the time symptoms started so doctors can act fast."],
  ["stid-07", 1, "kepala", "head", "頭", "n.", "Sakit kepala berat yang mendadak bisa jadi tanda perdarahan.", "A sudden severe headache can be a sign of bleeding."],
  ["stid-08", 2, "stroke", "stroke", "中風", "n.", "Stroke terjadi waktu pipa darah otak mampet atau pecah.", "A stroke happens when a brain blood pipe blocks or bursts."],
  ["stid-09", 2, "gumpalan", "clot / clump", "血塊", "n.", "Gumpalan darah bisa nyumbat pembuluh otak.", "A blood clot can plug a brain blood vessel."],
  ["stid-10", 2, "perdarahan", "bleeding", "出血", "n.", "CT scan dipakai dulu buat cek ada perdarahan nggak.", "A CT scan is done first to check whether there is bleeding."],
  ["stid-11", 2, "nadi", "pulse", "脈搏", "n.", "Raba nadi di pergelangan tangan buat cek iramanya rata atau nggak.", "Feel the pulse at your wrist to check if the beat is even."],
  ["stid-12", 2, "ambulans", "ambulance", "救護車", "n.", "Panggil ambulans lewat 119, jangan nyetir sendiri.", "Call an ambulance via 119; do not drive yourself."],
  ["stid-13", 2, "pemulihan", "recovery", "復原", "n.", "Tiga sampai enam bulan pertama adalah masa pemulihan tercepat.", "The first three to six months are the fastest recovery window."],
  ["stid-14", 2, "latihan", "exercise / practice", "練習、復健", "n.", "Latihan rutin bantu otak bikin jalur baru.", "Regular practice helps the brain build new pathways."],
  ["stid-15", 2, "cegah", "to prevent", "預防", "v.", "Tensi stabil dan kurangi garam bantu cegah stroke.", "Steady blood pressure and less salt help prevent stroke."],
];

export const STROKE_VOCAB_ID = ID_RAW.map(([key, level, word, en, zh, sub, exId, exEn], i) => ({
  key, num: i + 1, deck: "id", level, word, html: escH(word), sub, en, zh,
  ex: [[exId, "", exEn, escH(exId)]],
}));

const JA_RAW = [
  ["stja-01", "脳[のう]", "brain", "大腦", "n.", "脳[のう]は、いつも血液[けつえき]と酸素[さんそ]を使[つか]います。", "The brain uses blood and oxygen all the time."],
  ["stja-02", "顔[かお]", "face", "臉", "n.", "笑[わら]って、顔[かお]の左右[さゆう]が同[おな]じか見[み]ます。", "Smile to see if both sides of the face match."],
  ["stja-03", "腕[うで]", "arm", "手臂", "n.", "片方[かたほう]の腕[うで]が急[きゅう]に下[さ]がったら注意[ちゅうい]です。", "Watch out if one arm suddenly drops."],
  ["stja-04", "話[はな]す", "to speak", "說話", "v.", "急[きゅう]にうまく話[はな]せないときは、すぐ病院[びょういん]へ行[い]きます。", "If speaking suddenly becomes hard, go to the hospital right away."],
  ["stja-05", "時間[じかん]", "time", "時間", "n.", "症状[しょうじょう]が出[で]た時間[じかん]をメモします。", "Write down the time symptoms began."],
  ["stja-06", "頭[あたま]", "head", "頭", "n.", "救急[きゅうきゅう]では、まず頭[あたま]のCTを撮[と]ります。", "In the ER, a head CT scan is taken first."],
  ["stja-07", "救急車[きゅうきゅうしゃ]", "ambulance", "救護車", "n.", "待[ま]たずにすぐ救急車[きゅうきゅうしゃ]を呼[よ]びましょう。", "Call an ambulance right away without waiting."],
  ["stja-08", "予防[よぼう]", "prevention", "預防", "n.", "血圧[けつあつ]を守[まも]ることが、いちばんの予防[よぼう]です。", "Keeping blood pressure steady is the best prevention."],
];

export const STROKE_VOCAB_JA = JA_RAW.map(([key, raw, en, zh, sub, exJa, exEn], i) => ({
  key, num: i + 1, deck: "ja", word: plainJa(raw), html: rubyJa(raw), sub, en, zh,
  ex: [[plainJa(exJa), "", exEn, rubyJa(exJa)]],
}));

const COLLOC_ID = [
  [["otak sehat", "health", "healthy brain"], ["sel otak", "body", "brain cell"], ["kerja otak", "body", "brain work"]],
  [["tes darah", "clinic", "blood test"], ["tekanan darah", "health", "blood pressure"], ["aliran darah", "body", "blood flow"]],
  [["wajah cerah", "daily", "bright face"], ["cuci wajah", "daily", "wash the face"], ["sisi wajah", "body", "side of the face"]],
  [["angkat tangan", "daily", "raise your hand"], ["cuci tangan", "daily", "wash hands"], ["tangan kanan", "body", "right hand"]],
  [["susah bicara", "health", "hard to speak"], ["bicara pelan", "daily", "speak slowly"], ["bicara jelas", "daily", "speak clearly"]],
  [["tepat waktu", "daily", "on time"], ["catat waktu", "clinic", "note the time"], ["waktu pagi", "daily", "morning time"]],
  [["sakit kepala", "health", "headache"], ["foto kepala", "clinic", "head scan"], ["kepala pusing", "health", "dizzy head"]],
  [["tanda stroke", "health", "stroke sign"], ["cegah stroke", "health", "prevent stroke"], ["risiko stroke", "health", "stroke risk"]],
  [["gumpalan darah", "health", "blood clot"], ["gumpalan kecil", "health", "small clot"], ["cek gumpalan", "clinic", "check for clots"]],
  [["perdarahan otak", "health", "brain bleeding"], ["cek perdarahan", "clinic", "check for bleeding"], ["stop perdarahan", "clinic", "stop bleeding"]],
  [["cek nadi", "clinic", "check the pulse"], ["denyut nadi", "body", "pulse beat"], ["nadi cepat", "health", "fast pulse"]],
  [["panggil ambulans", "clinic", "call an ambulance"], ["naik ambulans", "clinic", "ride an ambulance"], ["nomor ambulans", "daily", "ambulance number"]],
  [["masa pemulihan", "health", "recovery period"], ["pemulihan cepat", "health", "fast recovery"], ["bantu pemulihan", "health", "help recovery"]],
  [["latihan jalan", "health", "walking practice"], ["latihan rutin", "daily", "regular practice"], ["latihan pagi", "daily", "morning exercise"]],
  [["cegah penyakit", "health", "prevent illness"], ["cara cegah", "daily", "way to prevent"], ["bantu cegah", "health", "help prevent"]],
];

const COLLOC_JA = [
  [["脳[のう]の検査[けんさ]", "clinic", "brain test"], ["脳[のう]の血管[けっかん]", "body", "brain blood vessel"], ["脳[のう]が働[はたら]く", "body", "the brain works"]],
  [["顔[かお]を洗[あら]う", "daily", "wash the face"], ["顔[かお]の色[いろ]", "health", "face color"], ["笑顔[えがお]の顔[かお]", "daily", "smiling face"]],
  [["腕[うで]を上[あ]げる", "daily", "raise the arm"], ["右[みぎ]の腕[うで]", "body", "right arm"], ["腕[うで]が痛[いた]い", "health", "arm hurts"]],
  [["ゆっくり話[はな]す", "daily", "speak slowly"], ["医師[いし]と話[はな]す", "clinic", "talk with a doctor"], ["日本語[にほんご]で話[はな]す", "daily", "speak in Japanese"]],
  [["時間[じかん]を見[み]る", "daily", "check the time"], ["朝[あさ]の時間[じかん]", "daily", "morning time"], ["長[なが]い時間[じかん]", "daily", "a long time"]],
  [["頭[あたま]が痛[いた]い", "health", "headache"], ["頭[あたま]の検査[けんさ]", "clinic", "head exam"], ["頭[あたま]を守[まも]る", "daily", "protect the head"]],
  [["救急車[きゅうきゅうしゃ]を呼[よ]ぶ", "clinic", "call an ambulance"], ["救急車[きゅうきゅうしゃ]に乗[の]る", "clinic", "ride an ambulance"], ["救急車[きゅうきゅうしゃ]が来[く]る", "daily", "an ambulance comes"]],
  [["病気[びょうき]の予防[よぼう]", "health", "disease prevention"], ["毎日[まいにち]の予防[よぼう]", "daily", "daily prevention"], ["予防[よぼう]の方法[ほうほう]", "health", "way to prevent"]],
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
parseC(STROKE_VOCAB_ID, COLLOC_ID, false);
parseC(STROKE_VOCAB_JA, COLLOC_JA, true);

export const STROKE_VOCAB_DECKS = { en: STROKE_VOCAB_EN, id: STROKE_VOCAB_ID, ja: STROKE_VOCAB_JA };

export const STROKEV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: { en: "Stroke vocabulary", "zh-TW": "認識中風單字", id: "Kosakata Stroke", ja: "脳卒中[のうそっちゅう]の単語[たんご]", fr: "Vocabulaire de l'AVC" },
  back: { en: "Back", "zh-TW": "返回", id: "Kembali", ja: "戻[もど]る", fr: "Retour" },
  basic: { en: "Beginner", "zh-TW": "初階", id: "Dasar", ja: "初級[しょきゅう]", fr: "Débutant" },
  mid: { en: "Lower-intermediate", "zh-TW": "初中階", id: "Dasar-menengah", ja: "初中級[しょちゅうきゅう]", fr: "Pré-intermédiaire" },
};
