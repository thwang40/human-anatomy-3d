// Vocabulary cards for the Uric Acid & Gout topic.
import { plainJa, rubyJa } from "./vocab_beg.js";

const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export const UA_VOCAB_EN = [
  { key: "uaen-01", num: 1, word: "uric acid", ipa: "/ˌjʊər.ɪk ˈæs.ɪd/", pos: "noun", match: "uric acid",
    zh: "尿酸；身體分解普林後產生的代謝廢物",
    meaning: { en: "A waste substance made when the body breaks down purines, normally cleared by the kidneys." },
    ex: [["When uric acid stays high for years, tiny crystals can slowly build up in the joints.", "blood waste from purines",
      "尿酸長年偏高時，細小的結晶會慢慢在關節裡堆積。",
      "Kalau asam urat tinggi bertahun-tahun, kristal kecil bisa pelan-pelan numpuk di sendi.",
      "尿酸[にょうさん]が高[たか]いまま何年[なんねん]もたつと、関節[かんせつ]に小[ちい]さな結晶[けっしょう]がたまることがあります。",
      "Quand l'acide urique reste élevé pendant des années, de petits cristaux peuvent s'accumuler dans les articulations."]] },
  { key: "uaen-02", num: 2, word: "gout", ipa: "/ɡaʊt/", pos: "noun", match: "gout",
    zh: "痛風；尿酸結晶引起的關節劇烈發炎",
    meaning: { en: "A painful form of joint inflammation caused by uric acid crystals." },
    ex: [["My uncle had a sudden gout attack in his big toe and could barely walk the next morning.", "crystal-caused joint pain",
      "我叔叔的腳大拇指突然痛風發作，隔天早上幾乎沒辦法走路。",
      "Om aku tiba-tiba kena encok di jempol kaki dan hampir nggak bisa jalan besok paginya.",
      "おじは足[あし]の親指[おやゆび]に急[きゅう]に痛風[つうふう]が出[で]て、次[つぎ]の朝[あさ]はほとんど歩[ある]けませんでした。",
      "Mon oncle a eu une crise de goutte soudaine au gros orteil et pouvait à peine marcher."]] },
  { key: "uaen-03", num: 3, word: "crystal", ipa: "/ˈkrɪs.təl/", pos: "noun", match: "crystals?",
    zh: "結晶；尿酸過飽和後形成的細小針狀固體",
    meaning: { en: "A tiny, often needle-shaped solid that forms when a substance can no longer stay dissolved." },
    ex: [["Above about 6.8 mg/dL, uric acid can form sharp needle-like crystals in cooler joints.", "tiny solid formed from liquid",
      "超過大約 6.8 mg/dL，尿酸會在比較涼的關節形成尖銳的針狀結晶。",
      "Di atas sekitar 6.8 mg/dL, asam urat bisa bikin kristal tajam kayak jarum di sendi yang lebih dingin.",
      "約[やく]6.8 mg/dL をこえると、冷[つめ]たい関節[かんせつ]に針[はり]のような結晶[けっしょう]ができることがあります。",
      "Au-delà d'environ 6,8 mg/dL, l'acide urique peut former des cristaux pointus dans les articulations plus froides."]] },
  { key: "uaen-04", num: 4, word: "flare-up", ipa: "/ˈfleər.ʌp/", pos: "noun", match: "flare-ups?",
    zh: "發作、突然加重；症狀忽然變嚴重",
    meaning: { en: "A sudden return or worsening of symptoms, such as a painful gout attack." },
    ex: [["Crash dieting can trigger a painful flare-up, so lose weight gradually instead.", "sudden attack of symptoms",
      "極端節食可能誘發疼痛的發作，所以要慢慢減重。",
      "Diet ekstrem bisa micu kambuh yang sakit, jadi lebih baik turun berat badan pelan-pelan.",
      "極端[きょくたん]なダイエットは痛[いた]い発作[ほっさ]を起[お]こすことがあるので、ゆっくり減量[げんりょう]しましょう。",
      "Un régime extrême peut déclencher une crise douloureuse, alors perdez du poids progressivement."]] },
  { key: "uaen-05", num: 5, word: "kidney stone", ipa: "/ˈkɪd.ni ˌstoʊn/", pos: "noun", match: "kidney stones?",
    zh: "腎結石；在腎臟裡形成的硬塊",
    meaning: { en: "A hard lump that forms inside the kidney, sometimes made of uric acid." },
    ex: [["A uric acid kidney stone can cause severe pain in the back or side, or blood in the urine.", "hard lump in the kidney",
      "尿酸腎結石可能引起腰背或側腰劇痛，或出現血尿。",
      "Batu ginjal asam urat bisa bikin sakit pinggang hebat atau kencing berdarah.",
      "尿酸[にょうさん]の腎臓[じんぞう]の石[いし]は、腰[こし]や背中[せなか]のひどい痛[いた]みや血尿[けつにょう]の原因[げんいん]になります。",
      "Un calcul rénal d'acide urique peut provoquer une forte douleur au dos ou du sang dans les urines."]] },
  { key: "uaen-06", num: 6, word: "purine", ipa: "/ˈpjʊər.iːn/", pos: "noun", match: "purines?",
    zh: "普林；細胞分解後留下、會被轉成尿酸的物質",
    meaning: { en: "A natural substance in cells and some foods that the body breaks down into uric acid." },
    ex: [["Most purines come from your own cells breaking down, not from the food on your plate.", "cell substance → uric acid",
      "大部分的普林來自自己細胞的分解，而不是盤子裡的食物。",
      "Kebanyakan purin datang dari sel badan sendiri yang pecah, bukan dari makanan di piring.",
      "プリン体[たい]の多[おお]くは、自分[じぶん]の細胞[さいぼう]がこわれることで出[で]て、食[た]べ物[もの]からではありません。",
      "La plupart des purines viennent de nos propres cellules, pas de l'assiette."]] },
  { key: "uaen-07", num: 7, word: "fructose", ipa: "/ˈfrʌk.toʊs/", pos: "noun", match: "fructose",
    zh: "果糖；汽水、果汁、手搖飲中常見的糖，會讓尿酸上升",
    meaning: { en: "A sugar common in sweet drinks and fruit juice that can raise uric acid." },
    ex: [["Sweet drinks loaded with fructose are a bigger gout trigger than tofu or vegetables.", "sugar in sweet drinks",
      "含大量果糖的含糖飲料，比豆腐或蔬菜更容易誘發痛風。",
      "Minuman manis yang banyak fruktosa lebih micu encok daripada tahu atau sayur.",
      "果糖[かとう]の多[おお]い甘[あま]い飲[の]み物[もの]は、豆腐[とうふ]や野菜[やさい]より痛風[つうふう]を起[お]こしやすいです。",
      "Les boissons riches en fructose déclenchent plus la goutte que le tofu ou les légumes."]] },
  { key: "uaen-08", num: 8, word: "swelling", ipa: "/ˈswel.ɪŋ/", pos: "noun", match: "swelling",
    zh: "腫脹；發炎時關節變腫變大",
    meaning: { en: "A part of the body becoming larger and puffy because of inflammation or injury." },
    ex: [["The swelling around his ankle went down within a few days once the inflammation was treated.", "becoming puffy",
      "發炎治療後，他腳踝周圍的腫脹在幾天內就消了。",
      "Bengkak di sekitar pergelangan kakinya kempes dalam beberapa hari habis radangnya diobati.",
      "炎症[えんしょう]の治療[ちりょう]のあと、足首[あしくび]のまわりのはれは数日[すうじつ]で引[ひ]きました。",
      "Le gonflement autour de sa cheville a diminué en quelques jours après le traitement."]] },
  { key: "uaen-09", num: 9, word: "hydration", ipa: "/haɪˈdreɪ.ʃən/", pos: "noun", match: "hydration",
    zh: "水分補充、喝水；讓身體有足夠水分",
    meaning: { en: "Keeping enough water in the body by drinking regularly." },
    ex: [["Good hydration helps the kidneys flush uric acid out through the urine.", "having enough body water",
      "水分補充足夠，能幫腎臟把尿酸隨尿液沖出去。",
      "Minum air yang cukup bantu ginjal buang asam urat lewat air kencing.",
      "水分[すいぶん]をしっかり取[と]ると、腎臓[じんぞう]が尿酸[にょうさん]をおしっこといっしょに出[だ]しやすくなります。",
      "Une bonne hydratation aide les reins à éliminer l'acide urique dans les urines."]] },
];

const ID_RAW = [
  // level 1: 初階 (7)
  ["uaid-01", 1, "air", "water", "水", "n.", "Minum air putih yang cukup tiap hari bantu ginjal buang asam urat lewat air kencing.", "Drinking enough plain water every day helps the kidneys flush uric acid out through urine."],
  ["uaid-02", 1, "kaki", "foot / leg", "腳", "n.", "Encok paling sering bikin jempol kaki merah, bengkak, dan sakit banget.", "Gout most often makes the big toe red, swollen, and very painful."],
  ["uaid-03", 1, "sakit", "painful / sick", "痛、生病", "adj.", "Pas encok kambuh tengah malam, jempol kaki sakit banget sampai kena selimut aja nggak tahan.", "When gout flares at midnight, the big toe hurts so much that even a blanket touching it is unbearable."],
  ["uaid-04", 1, "ginjal", "kidney", "腎臟", "n.", "Sekitar tujuh puluh persen asam urat dibuang sama ginjal lewat air kencing.", "About seventy percent of uric acid is cleared by the kidneys through urine."],
  ["uaid-05", 1, "jari", "finger / toe", "手指、腳趾", "n.", "Jari kaki yang paling besar sering jadi tempat kristal asam urat nyangkut.", "The biggest toe is often where uric acid crystals get stuck."],
  ["uaid-06", 1, "manis", "sweet", "甜", "adj.", "Minuman manis kayak boba sama soda bisa bikin asam urat naik, jadi lebih baik dikurangi.", "Sweet drinks like boba and soda can raise uric acid, so it's better to cut down."],
  ["uaid-07", 1, "bir", "beer", "啤酒", "n.", "Bir bisa bikin ginjal lebih susah buang asam urat, jadi hati-hati kalau sering minum.", "Beer can make it harder for the kidneys to clear uric acid, so be careful if you drink often."],
  // level 2: 初中階 (8)
  ["uaid-08", 2, "sendi", "joint", "關節", "n.", "Kristal asam urat bisa numpuk di sendi dan bikin radang yang sakit banget.", "Uric acid crystals can pile up in a joint and cause very painful inflammation."],
  ["uaid-09", 2, "bengkak", "swollen", "腫", "adj.", "Sendi yang lagi kambuh biasanya kelihatan merah, bengkak, dan terasa panas.", "A joint during a flare usually looks red and swollen and feels hot."],
  ["uaid-10", 2, "kristal", "crystal", "結晶", "n.", "Kalau asam urat terlalu tinggi, dia bisa berubah jadi kristal kecil berbentuk jarum.", "When uric acid is too high, it can turn into tiny needle-shaped crystals."],
  ["uaid-11", 2, "kambuh", "flare up / relapse", "發作、復發", "v.", "Encok sering kambuh tengah malam, jadi obat pereda nyeri perlu disiapin dari dokter.", "Gout often flares at midnight, so pain relief should be prepared with the doctor's advice."],
  ["uaid-12", 2, "dingin", "cold", "冷、涼", "adj.", "Kristal lebih gampang terbentuk di sendi yang lebih dingin, kayak jempol kaki.", "Crystals form more easily in cooler joints, like the big toe."],
  ["uaid-13", 2, "batu", "stone", "結石、石頭", "n.", "Kalau air kencing terlalu pekat, bisa terbentuk batu ginjal dari asam urat.", "If urine is too concentrated, kidney stones made of uric acid can form."],
  ["uaid-14", 2, "diet", "diet", "飲食控制、節食", "n.", "Diet ekstrem malah bisa bikin asam urat naik mendadak, jadi lebih baik pelan-pelan.", "An extreme diet can actually make uric acid rise suddenly, so it's better to go slowly."],
  ["uaid-15", 2, "obat", "medicine", "藥", "n.", "Kalau sering kambuh, dokter bisa kasih obat jangka panjang biar asam urat tetap di bawah enam.", "If it flares often, the doctor may give long-term medicine to keep uric acid below six."],
];

export const UA_VOCAB_ID = ID_RAW.map(([key, level, word, en, zh, sub, exId, exEn], i) => ({
  key, num: i + 1, deck: "id", level, word, html: escH(word), sub, en, zh,
  ex: [[exId, "", exEn, escH(exId)]],
}));

const JA_RAW = [
  ["uaja-01", "尿酸[にょうさん]", "uric acid", "尿酸", "n.", "尿酸[にょうさん]は、腎臓[じんぞう]からおしっこといっしょに出[で]ていきます。", "Uric acid leaves the body through the kidneys, together with urine."],
  ["uaja-02", "痛風[つうふう]", "gout", "痛風", "n.", "痛風[つうふう]の発作[ほっさ]は、夜中[よなか]に急[きゅう]に始[はじ]まることが多[おお]いです。", "A gout attack often starts suddenly in the middle of the night."],
  ["uaja-03", "足[あし]", "foot / leg", "腳", "n.", "足[あし]の親指[おやゆび]が赤[あか]くはれて、とても痛[いた]くなりました。", "My big toe became red and swollen and hurt a lot."],
  ["uaja-04", "水[みず]", "water", "水", "n.", "毎日[まいにち]水[みず]をたくさん飲[の]むと、尿酸[にょうさん]が出[で]やすくなります。", "Drinking plenty of water every day helps uric acid leave the body."],
  ["uaja-05", "腎臓[じんぞう]", "kidney", "腎臟", "n.", "腎臓[じんぞう]は、血液[けつえき]の中[なか]のいらないものをこして出[だ]します。", "The kidneys filter out waste from the blood."],
  ["uaja-06", "痛[いた]い", "painful", "痛的", "adj.", "痛風[つうふう]のときは、関節[かんせつ]がとても痛[いた]くなります。", "During gout, the joint becomes very painful."],
  ["uaja-07", "薬[くすり]", "medicine", "藥", "n.", "何度[なんど]も発作[ほっさ]が起[お]きるときは、お医者[いしゃ]さんが薬[くすり]を出[だ]します。", "When attacks happen again and again, the doctor prescribes medicine."],
  ["uaja-08", "甘[あま]い", "sweet", "甜的", "adj.", "甘[あま]い飲[の]み物[もの]を飲[の]みすぎると、尿酸[にょうさん]が上[あ]がりやすくなります。", "Drinking too many sweet drinks tends to raise uric acid."],
];

export const UA_VOCAB_JA = JA_RAW.map(([key, raw, en, zh, sub, exJa, exEn], i) => ({
  key, num: i + 1, deck: "ja", word: plainJa(raw), html: rubyJa(raw), sub, en, zh,
  ex: [[plainJa(exJa), "", exEn, rubyJa(exJa)]],
}));

const COLLOC_ID = [
  [["air putih", "daily", "plain water"], ["minum air", "daily", "drink water"], ["air dingin", "daily", "cold water"]],
  [["kaki kanan", "body", "right foot"], ["cuci kaki", "daily", "wash one's feet"], ["jalan kaki", "daily", "walk on foot"]],
  [["sakit kepala", "health", "headache"], ["sakit gigi", "health", "toothache"], ["sakit perut", "health", "stomach ache"]],
  [["ginjal sehat", "health", "healthy kidney"], ["batu ginjal", "clinic", "kidney stone"], ["cek ginjal", "clinic", "check the kidneys"]],
  [["jari tangan", "body", "finger"], ["jari kaki", "body", "toe"], ["lima jari", "daily", "five fingers"]],
  [["teh manis", "food", "sweet tea"], ["kue manis", "food", "sweet cake"], ["rasa manis", "food", "sweet taste"]],
  [["minum bir", "daily", "drink beer"], ["bir dingin", "food", "cold beer"], ["botol bir", "daily", "beer bottle"]],
  [["sendi lutut", "body", "knee joint"], ["sendi kaku", "health", "stiff joint"], ["nyeri sendi", "health", "joint pain"]],
  [["mata bengkak", "health", "swollen eyes"], ["kaki bengkak", "health", "swollen foot"], ["bengkak merah", "health", "red swelling"]],
  [["kristal es", "daily", "ice crystal"], ["kristal kecil", "clinic", "small crystal"], ["lampu kristal", "daily", "crystal lamp"]],
  [["sering kambuh", "health", "relapse often"], ["kambuh lagi", "health", "flare up again"], ["batuk kambuh", "health", "cough comes back"]],
  [["air dingin", "daily", "cold water"], ["cuaca dingin", "daily", "cold weather"], ["tangan dingin", "body", "cold hands"]],
  [["batu kecil", "daily", "small stone"], ["batu ginjal", "clinic", "kidney stone"], ["batu besar", "daily", "big stone"]],
  [["diet sehat", "health", "healthy diet"], ["mulai diet", "daily", "start a diet"], ["menu diet", "food", "diet menu"]],
  [["minum obat", "health", "take medicine"], ["obat batuk", "clinic", "cough medicine"], ["beli obat", "daily", "buy medicine"]],
];

const COLLOC_JA = [
  [["尿酸[にょうさん]が高[たか]い", "health", "high uric acid"], ["尿酸[にょうさん]の検査[けんさ]", "clinic", "uric acid test"], ["尿酸[にょうさん]を下[さ]げる", "health", "lower uric acid"]],
  [["痛風[つうふう]の発作[ほっさ]", "health", "gout attack"], ["痛風[つうふう]になる", "health", "get gout"], ["痛風[つうふう]の薬[くすり]", "clinic", "gout medicine"]],
  [["右[みぎ]の足[あし]", "body", "right foot"], ["足[あし]が痛[いた]い", "health", "foot hurts"], ["足[あし]を洗[あら]う", "daily", "wash one's feet"]],
  [["水[みず]を飲[の]む", "daily", "drink water"], ["冷[つめ]たい水[みず]", "daily", "cold water"], ["水[みず]をください", "daily", "water, please"]],
  [["腎臓[じんぞう]の検査[けんさ]", "clinic", "kidney exam"], ["元気[げんき]な腎臓[じんぞう]", "health", "healthy kidney"], ["腎臓[じんぞう]の石[いし]", "clinic", "kidney stone"]],
  [["頭[あたま]が痛[いた]い", "health", "have a headache"], ["歯[は]が痛[いた]い", "health", "have a toothache"], ["とても痛[いた]い", "health", "very painful"]],
  [["薬[くすり]を飲[の]む", "health", "take medicine"], ["かぜ薬[ぐすり]", "clinic", "cold medicine"], ["薬[くすり]を買[か]う", "daily", "buy medicine"]],
  [["甘[あま]いケーキ", "food", "sweet cake"], ["甘[あま]い飲[の]み物[もの]", "food", "sweet drink"], ["甘[あま]い果物[くだもの]", "food", "sweet fruit"]],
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
parseC(UA_VOCAB_ID, COLLOC_ID, false);
parseC(UA_VOCAB_JA, COLLOC_JA, true);

export const UA_VOCAB_DECKS = { en: UA_VOCAB_EN, id: UA_VOCAB_ID, ja: UA_VOCAB_JA };

export const UAV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: { en: "Uric Acid & Gout vocabulary", "zh-TW": "尿酸與痛風單字", id: "Kosakata Asam Urat & Encok", ja: "尿酸[にょうさん]と痛風[つうふう]の単語[たんご]", fr: "Vocabulaire acide urique & goutte" },
  back: { en: "Back", "zh-TW": "返回", id: "Kembali", ja: "戻[もど]る", fr: "Retour" },
  basic: { en: "Beginner", "zh-TW": "初階", id: "Dasar", ja: "初級[しょきゅう]", fr: "Débutant" },
  mid: { en: "Lower-intermediate", "zh-TW": "初中階", id: "Dasar-menengah", ja: "初中級[しょちゅうきゅう]", fr: "Pré-intermédiaire" },
};
