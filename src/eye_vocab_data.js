// Understanding Glaucoma & Macular Degeneration — topic vocabulary
// EN (9 words, CEFR B2-C1), ID (15 words: 7 level-1 + 8 level-2, spoken beginner), JA (8 words: N5/N4 with furigana)
import { rubyJa, plainJa } from "./vocab_beg.js";

const escH = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export const EYE_VOCAB_EN = [
  { key: "eyen-01", num: 1, word: "glaucoma", ipa: "/ɡlɔːˈkoʊ.mə/", pos: "noun", match: "glaucoma",
    zh: "青光眼",
    meaning: { en: "An eye disease that gradually damages the optic nerve, often linked to elevated eye pressure." },
    ex: [["Open-angle glaucoma develops so silently that many people only discover it during a routine eye exam.", "optic nerve disease that narrows side vision slowly",
      "隅角開放型青光眼進展非常安靜，許多人是在例行眼科檢查時才發現的。",
      "Glaukoma sudut terbuka berkembang diam-diam banget sampai banyak orang baru tahu pas cek mata rutin.",
      "開放隅角緑内障[かいほうぐうかくりょくないしょう]は静[しず]かに進[すす]むため、定期[ていき]検査[けんさ]で初[はじ]めて見[み]つかることが多[おお]いです。",
      "Le glaucome à angle ouvert évolue si silencieusement qu'on le découvre souvent lors d'un examen de routine."]] },
  { key: "eyen-02", num: 2, word: "eye pressure", ipa: "/aɪ ˈpreʃ.ər/", pos: "noun phrase", match: "eye[- ]pressure",
    zh: "眼壓",
    meaning: { en: "The fluid pressure inside the eyeball, normally around 10 to 21 mmHg." },
    ex: [["Even when your eye pressure falls in the normal range, an optic nerve check is still essential.", "fluid pressure measured inside the eye",
      "就算量出來的眼壓在正常範圍內，檢查視神經仍然非常重要。",
      "Walau tekanan mata masuk angka normal, cek saraf optik tetap penting banget.",
      "眼圧[がんあつ]が正常[せいじょう]な範囲[はんい]でも、視神経[ししんけい]の検査[けんさ]はとても大切[たいせつ]です。",
      "Même lorsque la pression oculaire est normale, l'examen du nerf optique reste essentiel."]] },
  { key: "eyen-03", num: 3, word: "optic nerve", ipa: "/ˈɑːp.tɪk nɜːrv/", pos: "noun phrase", match: "optic nerves?",
    zh: "視神經",
    meaning: { en: "The bundle of nerve fibers that carries visual signals from the retina to the brain." },
    ex: [["Think of the optic nerve as the cable connecting your eye's camera sensor to your brain.", "nerve cable sending visual signals to the brain",
      "可以把視神經想成把眼睛感光元件連到大腦的傳輸線。",
      "Bayangin saraf optik kayak kabel yang nyambungin sensor mata ke otak.",
      "視神経[ししんけい]は、目[め]のセンサーと脳[のう]をつなぐケーブルのようなものです。",
      "Imaginez le nerf optique comme le câble reliant le capteur de l'œil au cerveau."]] },
  { key: "eyen-04", num: 4, word: "peripheral vision", ipa: "/pəˈrɪf.ər.əl ˈvɪʒ.ən/", pos: "noun phrase", match: "peripheral vision",
    zh: "周邊視野",
    meaning: { en: "What you can see off to the sides while looking straight ahead." },
    ex: [["Glaucoma usually narrows peripheral vision first, long before the center of your sight feels affected.", "side vision outside the direct line of sight",
      "青光眼通常會先讓周邊視野變窄，遠早於正中央視力出現明顯變化。",
      "Glaukoma biasanya bikin penglihatan samping menyempit duluan, jauh sebelum bagian tengah terasa terganggu.",
      "緑内障[りょくないしょう]は中心[ちゅうしん]より先[さき]に周辺視野[しゅうへんしや]が狭[せま]くなることが多[おお]いです。",
      "Le glaucome réduit généralement la vision périphérique bien avant que le centre ne soit touché."]] },
  { key: "eyen-05", num: 5, word: "retina", ipa: "/ˈret.ɪ.nə/", pos: "noun", match: "retinas?|retinal",
    zh: "視網膜",
    meaning: { en: "The light-sensitive layer of tissue lining the back of the eye, like a camera sensor." },
    ex: [["A dilated exam lets the doctor inspect the entire retina and its tiny blood vessels clearly.", "light-sensing tissue at the back of the eye",
      "散瞳檢查能讓醫師清楚檢視整片視網膜和上面細小的微血管。",
      "Cek mata dilatasi bikin dokter bisa lihat seluruh retina dan pembuluh darah halusnya dengan jelas.",
      "散瞳検査[さんどうけんさ]をすると、網膜[もうまく]全体[ぜんたい]と細[ほそ]い血管[けっかん]がよく見[み]えます。",
      "Un examen avec dilatation permet au médecin d'observer toute la rétine et ses fins vaisseaux."]] },
  { key: "eyen-06", num: 6, word: "macular degeneration", ipa: "/ˈmæk.jə.lər dɪˌdʒen.əˈreɪ.ʃən/", pos: "noun phrase", match: "macular degeneration",
    zh: "黃斑部病變",
    meaning: { en: "An age-related eye condition that damages the macula and blurs sharp central vision." },
    ex: [["Quitting smoking is the most effective lifestyle change to lower the risk of macular degeneration.", "condition affecting the sharp center of the retina",
      "戒菸是降低黃斑部病變風險最有效的生活習慣改變。",
      "Berhenti merokok adalah perubahan gaya hidup paling ampuh buat turunin risiko degenerasi makula.",
      "禁煙[きんえん]は黄斑変性[おうはんへんせい]のリスクを下[さ]げる一番[いちばん]大切[たいせつ]な習慣[しゅうかん]です。",
      "Arrêter de fumer est le geste le plus efficace pour réduire le risque de dégénérescence maculaire."]] },
  { key: "eyen-07", num: 7, word: "blurry", ipa: "/ˈblɜːr.i/", pos: "adjective", match: "blurr(?:y|ed|ing)",
    zh: "模糊的",
    meaning: { en: "Not clear or sharp; hazy and hard to focus on." },
    ex: [["If straight lines look wavy or the center of a page turns blurry, schedule an eye check promptly.", "hazy or out of focus",
      "如果直線看起來波浪扭曲，或書頁正中間變模糊，要盡快安排眼科檢查。",
      "Kalau garis lurus kelihatan bergelombang atau tengah halaman jadi kabur, buruan periksa mata.",
      "線[せん]がゆがんだり真[ま]ん中[なか]がぼやけたりしたら、早[はや]めに眼科[がんか]を受診[じゅしん]しましょう。",
      "Si les lignes droites ondulent ou si le centre d'une page devient flou, consultez rapidement."]] },
  { key: "eyen-08", num: 8, word: "eye drops", ipa: "/aɪ drɑːps/", pos: "noun phrase", match: "eye drops?",
    zh: "眼藥水",
    meaning: { en: "Liquid medicine placed directly into the eye, such as daily drops that lower eye pressure." },
    ex: [["Using prescribed glaucoma eye drops faithfully every day keeps pressure steady and protects the nerve.", "liquid medication applied into the eye",
      "每天按時點醫師開立的青光眼眼藥水，能穩定眼壓並保護視神經。",
      "Pakai obat tetes mata glaukoma tiap hari tanpa bolong bikin tekanan stabil dan jaga saraf.",
      "処方[しょほう]された緑内障[りょくないしょう]の目薬[めぐすり]を毎日[まいにち]続[つづ]けると、眼圧[がんあつ]が安定[あんてい]します。",
      "Mettre ses collyres contre le glaucome chaque jour stabilise la pression et protège le nerf."]] },
  { key: "eyen-09", num: 9, word: "eye exam", ipa: "/aɪ ɪɡˈzæm/", pos: "noun phrase", match: "eye exams?",
    zh: "眼科檢查",
    meaning: { en: "A medical checkup of your eyes, including eye pressure, vision, and the back of the eye." },
    ex: [["After age forty, a comprehensive eye exam every one to two years catches silent eye diseases early.", "thorough medical check of the eyes",
      "年過四十歲後，每到兩年做一次完整眼科檢查能及早發現沒有症狀的眼疾。",
      "Habis umur 40 tahun, periksa mata lengkap tiap satu sampai dua tahun bisa tangkap penyakit mata sejak dini.",
      "40歳[さい]を過[す]ぎたら、1から2年[ねん]ごとの眼科[がんか]検査[けんさ]で早[はや]めに病気[びょうき]を見[み]つけられます。",
      "Après quarante ans, un examen ophtalmologique tous les un à deux ans dépiste tôt les maladies silencieuses."]] },
];

// ID: 15 words (7 level-1 beginner + 8 level-2 high-beginner), spoken everyday Indonesian, no "Anda", no Chinese in reveal
const ID_RAW = [
  ["eyid-01", 1, "mata", "eye", "眼睛", "n.", "Jaga kesehatan mata sejak muda biar penglihatan awet.", "Take care of your eyes from a young age so your sight lasts."],
  ["eyid-02", 1, "melihat", "to see", "看、看見", "v.", "Coba tutup satu mata buat melihat titik di tengah.", "Try covering one eye to see the dot in the center."],
  ["eyid-03", 1, "jelas", "clear / sharp", "清楚的", "adj.", "Makula bikin kita bisa melihat tulisan kecil dengan jelas.", "The macula lets us see small text clearly."],
  ["eyid-04", 1, "kabur", "blurry", "模糊的", "adj.", "Kalau pandangan tengah mendadak kabur, langsung cek ke dokter.", "If your center vision suddenly turns blurry, see a doctor right away."],
  ["eyid-05", 1, "gelap", "dark", "暗的、黑的", "adj.", "Ada bercak gelap di tengah halaman pas baca koran.", "There is a dark spot in the middle of the page when reading the paper."],
  ["eyid-06", 1, "cahaya", "light", "光線", "n.", "Cahaya masuk lewat kornea lalu jatuh tepat di retina.", "Light enters through the cornea and lands right on the retina."],
  ["eyid-07", 1, "kacamata", "glasses", "眼鏡", "n.", "Pakai kacamata hitam anti UV pas jalan di luar siang hari.", "Wear UV-blocking sunglasses when walking outside during the day."],
  ["eyid-08", 2, "tekanan mata", "eye pressure", "眼壓", "n.", "Tekanan mata yang tinggi bisa pelan-pelan nekan saraf optik.", "High eye pressure can slowly press on the optic nerve."],
  ["eyid-09", 2, "obat tetes mata", "eye drops", "眼藥水", "n.", "Pakai obat tetes mata tiap hari biar tekanan tetap stabil.", "Use eye drops every day so the pressure stays steady."],
  ["eyid-10", 2, "garis lurus", "straight line", "直線", "n.", "Di kotak Amsler, semua garis lurus harus tetap kelihatan rapi.", "On the Amsler grid, all straight lines should still look neat."],
  ["eyid-11", 2, "bergelombang", "wavy", "波浪狀的、扭曲的", "adj.", "Kalau garis lurus kelihatan bergelombang, segera periksa makula.", "If straight lines look wavy, get your macula checked promptly."],
  ["eyid-12", 2, "periksa mata", "eye exam / check eyes", "眼科檢查", "v.", "Habis umur 40 tahun, bagus banget periksa mata tiap satu sampai dua tahun.", "After age 40, it's great to get an eye exam every one to two years."],
  ["eyid-13", 2, "dokter mata", "eye doctor", "眼科醫師", "n.", "Tanya dokter mata dulu sebelum minum suplemen mata.", "Ask an eye doctor first before taking eye supplements."],
  ["eyid-14", 2, "berhenti merokok", "quit smoking", "戒菸", "v.", "Berhenti merokok bantu banget nurunin risiko penyakit makula.", "Quitting smoking really helps lower the risk of macular disease."],
  ["eyid-15", 2, "sayur hijau", "green vegetables", "深綠色蔬菜", "n.", "Makan sayur hijau tua kayak bayam bagus buat kesehatan retina.", "Eating dark green vegetables like spinach is good for retina health."],
];

export const EYE_VOCAB_ID = ID_RAW.map(([key, level, word, en, zh, sub, exId, exEn], i) => ({
  key, num: i + 1, deck: "id", level, word, html: escH(word), sub, en, zh,
  ex: [[exId, "", exEn, escH(exId)]],
}));

// JA: 8 N5/N4 words with furigana on kanji only
const JA_RAW = [
  ["eyja-01", "目[め]", "eye", "眼睛", "n.", "毎日[まいにち]のケアで目[め]の健康[けんこう]を守[まも]ります。", "Protect your eye health with daily care."],
  ["eyja-02", "見[み]える", "to be visible / can see", "看得見", "v.", "片目[かため]ずつ真[ま]ん中[なか]の点[てん]が見[み]えるか確認[かくにん]します。", "Check one eye at a time whether you can see the center dot."],
  ["eyja-03", "光[ひかり]", "light", "光線", "n.", "光[ひかり]のまわりに虹[にじ]が見[み]えたらすぐ病院[びょういん]へ行[い]きます。", "If you see rainbows around lights, go to the hospital right away."],
  ["eyja-04", "眼鏡[めがね]", "glasses", "眼鏡", "n.", "本[ほん]を読[よ]むときはいつも眼鏡[めがね]をかけます。", "I always wear glasses when reading a book."],
  ["eyja-05", "目薬[めぐすり]", "eye drops", "眼藥水", "n.", "医師[いし]にもらった目薬[めぐすり]を毎日[まいにち]さします。", "I put in the eye drops from my doctor every day."],
  ["eyja-06", "眼科[がんか]", "eye clinic / ophthalmology", "眼科", "n.", "40歳[さい]からは定期的[ていきてき]に眼科[がんか]へ行[い]きましょう。", "From age 40, let's visit an eye clinic regularly."],
  ["eyja-07", "検査[けんさ]", "exam / test", "檢查", "n.", "年[ねん]に一度[いちど]、目[め]の検査[けんさ]を受[う]けます。", "I get an eye exam once a year."],
  ["eyja-08", "野菜[やさい]", "vegetables", "蔬菜", "n.", "緑[みどり]の野菜[やさい]や魚[さかな]は目[め]によいです。", "Green vegetables and fish are good for the eyes."],
];

export const EYE_VOCAB_JA = JA_RAW.map(([key, raw, en, zh, sub, exRaw, exEn], i) => ({
  key, num: i + 1, deck: "ja", word: plainJa(raw), html: rubyJa(raw), sub, en, zh,
  ex: [[plainJa(exRaw), "", exEn, rubyJa(exRaw)]],
}));

// 3 A1 collocations per ID word (English-only glosses)
const COLLOC_ID = [
  [["mata kanan", "body", "right eye"], ["mata kiri", "body", "left eye"], ["mata merah", "health", "red eye"]],
  [["melihat jelas", "daily", "see clearly"], ["melihat jauh", "daily", "see far"], ["melihat dekat", "daily", "see up close"]],
  [["tulisan jelas", "daily", "clear text"], ["gambar jelas", "daily", "clear picture"], ["warna jelas", "daily", "clear colors"]],
  [["pandangan kabur", "health", "blurry vision"], ["agak kabur", "daily", "a bit blurry"], ["tengah kabur", "health", "blurry center"]],
  [["bercak gelap", "health", "dark spot"], ["ruang gelap", "daily", "dark room"], ["warna gelap", "daily", "dark color"]],
  [["cahaya terang", "daily", "bright light"], ["cahaya lampu", "daily", "lamp light"], ["cahaya matahari", "daily", "sunlight"]],
  [["kacamata baca", "daily", "reading glasses"], ["kacamata hitam", "daily", "sunglasses"], ["pakai kacamata", "daily", "wear glasses"]],
  [["tekanan mata tinggi", "health", "high eye pressure"], ["tekanan mata normal", "health", "normal eye pressure"], ["cek tekanan mata", "clinic", "check eye pressure"]],
  [["pakai obat tetes mata", "clinic", "use eye drops"], ["obat tetes mata rutin", "clinic", "daily eye drops"], ["bawa obat tetes mata", "daily", "bring eye drops"]],
  [["garis lurus rapi", "daily", "neat straight line"], ["lihat garis lurus", "clinic", "look at straight lines"], ["cek garis lurus", "clinic", "check straight lines"]],
  [["garis bergelombang", "health", "wavy line"], ["kelihatan bergelombang", "health", "looks wavy"], ["mulai bergelombang", "health", "starts looking wavy"]],
  [["periksa mata rutin", "clinic", "routine eye exam"], ["periksa mata tahunan", "clinic", "yearly eye exam"], ["mau periksa mata", "clinic", "want an eye exam"]],
  [["ke dokter mata", "clinic", "go to eye doctor"], ["tanya dokter mata", "clinic", "ask eye doctor"], ["jadwal dokter mata", "clinic", "eye doctor appointment"]],
  [["mulai berhenti merokok", "health", "start quitting smoking"], ["bisa berhenti merokok", "health", "can quit smoking"], ["niat berhenti merokok", "health", "plan to quit smoking"]],
  [["makan sayur hijau", "daily", "eat green vegetables"], ["sayur hijau segar", "daily", "fresh green vegetables"], ["sayur hijau tua", "daily", "dark green vegetables"]],
];

EYE_VOCAB_ID.forEach((v, i) => {
  v.colloc = COLLOC_ID[i].map(([text, tag, gloss], j) => ({ key: v.key + "-c" + (j + 1), text, html: escH(text), tag, gloss }));
});

// 3 N5 collocations per JA word (with furigana on kanji only)
const COLLOC_JA = [
  [["右[みぎ]の目[め]", "body", "right eye"], ["左[ひだり]の目[め]", "body", "left eye"], ["目[め]が疲[つか]れる", "health", "eyes get tired"]],
  [["よく見[み]える", "daily", "can see well"], ["見[み]えにくい", "health", "hard to see"], ["遠[とお]くが見[み]える", "daily", "can see far"]],
  [["強[つよ]い光[ひかり]", "daily", "strong light"], ["太陽[たいよう]の光[ひかり]", "daily", "sunlight"], ["光[ひかり]がまぶしい", "health", "light is bright"]],
  [["眼鏡[めがね]をかける", "daily", "put on glasses"], ["眼鏡[めがね]をはずす", "daily", "take off glasses"], ["新[あたら]しい眼鏡[めがね]", "daily", "new glasses"]],
  [["目薬[めぐすり]をさす", "clinic", "put in eye drops"], ["毎日[まいにち]の目薬[めぐすり]", "clinic", "daily eye drops"], ["目薬[めぐすり]を忘[わす]れる", "health", "forget eye drops"]],
  [["眼科[がんか]へ行[い]く", "clinic", "go to eye clinic"], ["近[ちか]くの眼科[がんか]", "daily", "nearby eye clinic"], ["眼科[がんか]の予約[よやく]", "clinic", "eye clinic booking"]],
  [["目[め]の検査[けんさ]", "clinic", "eye exam"], ["検査[けんさ]を受[う]ける", "clinic", "take a test"], ["定期[ていき]検査[けんさ]", "clinic", "regular checkup"]],
  [["緑[みどり]の野菜[やさい]", "daily", "green vegetables"], ["野菜[やさい]を食[た]べる", "daily", "eat vegetables"], ["新鮮[しんせん]な野菜[やさい]", "daily", "fresh vegetables"]],
];

EYE_VOCAB_JA.forEach((v, i) => {
  v.colloc = COLLOC_JA[i].map(([raw, tag, gloss], j) => ({ key: v.key + "-c" + (j + 1), text: plainJa(raw), html: rubyJa(raw), tag, gloss }));
});

export const EYE_VOCAB_DECKS = { en: EYE_VOCAB_EN, id: EYE_VOCAB_ID, ja: EYE_VOCAB_JA };

export const EYEV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: { en: "Glaucoma & AMD vocabulary", "zh-TW": "青光眼與黃斑部單字", id: "Kosakata Glaukoma & Makula", ja: "緑内障[りょくないしょう]・黄斑変性[おうはんへんせい]の単語[たんご]", fr: "Vocabulaire glaucome & DMLA" },
  back: { en: "Back", "zh-TW": "返回", id: "Kembali", ja: "戻[もど]る", fr: "Retour" },
  basic: { en: "Beginner", "zh-TW": "初階", id: "Dasar", ja: "初級[しょきゅう]", fr: "Débutant" },
  mid: { en: "Lower-intermediate", "zh-TW": "初中階", id: "Dasar-menengah", ja: "初中級[しょちゅうきゅう]", fr: "Pré-intermédiaire" },
};
