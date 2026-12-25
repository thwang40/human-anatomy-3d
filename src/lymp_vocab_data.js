// Vocabulary cards for the Lymphoma topic.
import { plainJa, rubyJa } from "./vocab_beg.js";

const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export const LYMP_VOCAB_EN = [
  { key: "lyen-01", num: 1, word: "lymphoma", ipa: "/lɪmˈfoʊ.mə/", pos: "noun", match: "lymphomas?",
    zh: "淋巴癌、淋巴瘤；淋巴球異常增生形成的癌症",
    meaning: { en: "A cancer that starts in lymphocytes, the immune cells found in lymph nodes." },
    ex: [["Lymphoma is often very treatable, even when it is found at a later stage.", "cancer of lymphocytes",
      "淋巴癌即使在較晚期才發現，通常也非常有機會治療。",
      "Limfoma sering masih sangat bisa diobati, bahkan kalau ketemu di stadium lanjut.",
      "リンパ腫[しゅ]は、進[すす]んだステージで見[み]つかっても、治療[ちりょう]できることがよくあります。",
      "Le lymphome se soigne souvent très bien, même lorsqu'il est découvert à un stade avancé."]] },
  { key: "lyen-02", num: 2, word: "lymph node", ipa: "/lɪmf noʊd/", pos: "noun", match: "lymph nodes?",
    zh: "淋巴結；過濾淋巴液、免疫細胞聚集的小結",
    meaning: { en: "A small bean-shaped gland that filters lymph fluid and holds immune cells." },
    ex: [["A swollen lymph node in the neck is usually caused by a common infection.", "small immune gland",
      "脖子上腫大的淋巴結通常是一般感染造成的。",
      "Kelenjar getah bening yang bengkak di leher biasanya karena infeksi biasa.",
      "首[くび]のリンパ節[せつ]のはれは、たいてい普通[ふつう]の感染[かんせん]が原因[げんいん]です。",
      "Un ganglion lymphatique gonflé dans le cou est généralement dû à une infection banale."]] },
  { key: "lyen-03", num: 3, word: "immune system", ipa: "/ɪˈmjuːn ˌsɪs.təm/", pos: "noun", match: "immune system",
    zh: "免疫系統；身體抵抗病菌的防禦系統",
    meaning: { en: "The body's defense system that protects it from germs and disease." },
    ex: [["The immune system uses lymphocytes to find and destroy germs.", "body's defense system",
      "免疫系統利用淋巴球找出並消滅病菌。",
      "Sistem imun pakai limfosit buat nemuin dan menghancurkan kuman.",
      "免疫[めんえき]のしくみは、リンパ球[きゅう]を使[つか]ってばい菌[きん]を見[み]つけてやっつけます。",
      "Le système immunitaire utilise les lymphocytes pour trouver et détruire les microbes."]] },
  { key: "lyen-04", num: 4, word: "biopsy", ipa: "/ˈbaɪ.ɑːp.si/", pos: "noun", match: "biops(y|ies)",
    zh: "切片檢查；取出組織送化驗",
    meaning: { en: "A procedure in which a small piece of tissue is removed and examined in a lab." },
    ex: [["The doctor recommended a biopsy to find out exactly what type of lymphoma it was.", "tissue sample test",
      "醫師建議做切片檢查，確認到底是哪一種類型的淋巴癌。",
      "Dokter nyaranin biopsi buat tahu persis jenis limfomanya apa.",
      "お医者[いしゃ]さんは、どの種類[しゅるい]のリンパ腫[しゅ]かを調[しら]べるために生検[せいけん]をすすめました。",
      "Le médecin a recommandé une biopsie pour savoir exactement de quel type de lymphome il s'agissait."]] },
  { key: "lyen-05", num: 5, word: "night sweats", ipa: "/naɪt swets/", pos: "noun", match: "night sweats",
    zh: "夜間盜汗；睡覺時大量出汗",
    meaning: { en: "Heavy sweating during sleep that can soak clothes or bedding." },
    ex: [["Drenching night sweats that keep coming back are worth mentioning to your doctor.", "heavy sweating while asleep",
      "反覆出現、汗濕透的夜間盜汗，值得跟醫師提一下。",
      "Keringat malam yang sampai basah kuyup dan terus berulang perlu diceritain ke dokter.",
      "びしょびしょになるほどの夜中[よなか]の汗[あせ]が続[つづ]くときは、お医者[いしゃ]さんに話[はな]しましょう。",
      "Des sueurs nocturnes abondantes qui reviennent sans cesse méritent d'être signalées à votre médecin."]] },
  { key: "lyen-06", num: 6, word: "painless", ipa: "/ˈpeɪn.ləs/", pos: "adjective", match: "painless",
    zh: "不痛的、無痛的",
    meaning: { en: "Causing no pain." },
    ex: [["A painless lump that keeps growing should be checked by a doctor.", "without pain",
      "持續變大的無痛腫塊，應該請醫師檢查。",
      "Benjolan yang nggak sakit dan terus membesar sebaiknya diperiksa dokter.",
      "痛[いた]くないのに大[おお]きくなり続[つづ]けるしこりは、お医者[いしゃ]さんに見[み]てもらいましょう。",
      "Une masse indolore qui continue de grossir doit être examinée par un médecin."]] },
  { key: "lyen-07", num: 7, word: "targeted therapy", ipa: "/ˌtɑːr.ɡɪ.tɪd ˈθer.ə.pi/", pos: "noun", match: "targeted therap(y|ies)",
    zh: "標靶治療；針對癌細胞特定特徵的治療",
    meaning: { en: "Treatment designed to attack specific features of cancer cells while sparing more normal cells." },
    ex: [["Targeted therapy is often combined with chemotherapy to treat lymphoma.", "treatment aimed at cancer cells",
      "標靶治療常和化療一起用來治療淋巴癌。",
      "Terapi target sering digabung sama kemoterapi buat ngobatin limfoma.",
      "分子標的薬[ぶんしひょうてきやく]は、リンパ腫[しゅ]の治療[ちりょう]で抗[こう]がん剤[ざい]といっしょに使[つか]われることがよくあります。",
      "La thérapie ciblée est souvent associée à la chimiothérapie pour traiter le lymphome."]] },
  { key: "lyen-08", num: 8, word: "remission", ipa: "/rɪˈmɪʃ.ən/", pos: "noun", match: "remission",
    zh: "緩解；疾病症狀或癌細胞消失的狀態",
    meaning: { en: "A period when the signs of a disease, such as cancer, have decreased or disappeared." },
    ex: [["After treatment, the scan showed that her lymphoma was in complete remission.", "disease signs gone",
      "治療後，掃描顯示她的淋巴癌已完全緩解。",
      "Habis pengobatan, hasil scan nunjukin limfomanya udah remisi total.",
      "治療[ちりょう]のあと、検査[けんさ]で彼女[かのじょ]のリンパ腫[しゅ]は完全[かんぜん]に落[お]ち着[つ]いていることがわかりました。",
      "Après le traitement, l'examen a montré que son lymphome était en rémission complète."]] },
  { key: "lyen-09", num: 9, word: "swelling", ipa: "/ˈswel.ɪŋ/", pos: "noun", match: "swelling",
    zh: "腫脹、腫大",
    meaning: { en: "An area of the body that has become larger than normal, often because of fluid or inflammation." },
    ex: [["Swelling in the neck that lasts more than a few weeks should be checked.", "becoming larger",
      "脖子腫大持續超過幾週，應該要檢查。",
      "Bengkak di leher yang bertahan lebih dari beberapa minggu sebaiknya diperiksa.",
      "首[くび]のはれが何週間[なんしゅうかん]も続[つづ]くときは、調[しら]べてもらいましょう。",
      "Un gonflement du cou qui dure plus de quelques semaines doit être examiné."]] },
];

const ID_RAW = [
  // level 1: 初階 (7)
  ["lyid-01", 1, "leher", "neck", "脖子", "n.", "Kelenjar getah bening di leher bisa bengkak waktu lagi pilek atau sakit tenggorokan.", "Lymph nodes in the neck can swell during a cold or sore throat."],
  ["lyid-02", 1, "bengkak", "swollen", "腫", "adj.", "Kebanyakan kelenjar yang bengkak itu karena infeksi biasa dan mengecil lagi dalam beberapa minggu.", "Most swollen nodes are caused by a common infection and shrink again within a few weeks."],
  ["lyid-03", 1, "demam", "fever", "發燒", "n.", "Demam yang datang lagi tanpa sebab jelas sebaiknya dicek ke dokter.", "A fever that keeps coming back without a clear cause should be checked by a doctor."],
  ["lyid-04", 1, "gatal", "itchy", "癢", "adj.", "Gatal di seluruh badan yang terus-terusan bisa jadi salah satu tanda peringatan.", "Itching all over the body that doesn't stop can be one of the warning signs."],
  ["lyid-05", 1, "batuk", "cough", "咳嗽", "n.", "Batuk yang nggak hilang berminggu-minggu sebaiknya diperiksa.", "A cough that doesn't go away for weeks should be checked."],
  ["lyid-06", 1, "keringat", "sweat", "汗", "n.", "Keringat malam yang sampai bikin baju basah kuyup perlu diceritain ke dokter.", "Night sweats that soak your clothes should be mentioned to the doctor."],
  ["lyid-07", 1, "kurus", "thin / weight loss", "瘦", "adj.", "Kalau nggak diet tapi badan jadi kurus banget, itu perlu diperiksa.", "If you aren't dieting but become very thin, that needs to be checked."],
  // level 2: 初中階 (8)
  ["lyid-08", 2, "limfoma", "lymphoma", "淋巴癌", "n.", "Limfoma termasuk kanker yang pengobatannya cepat maju dan sering bisa sembuh.", "Lymphoma is a cancer whose treatment has advanced quickly and can often be cured."],
  ["lyid-09", 2, "kelenjar", "gland", "腺體、淋巴結", "n.", "Kelenjar getah bening itu kayak pos jaga yang nyaring kuman.", "Lymph nodes are like guard posts that filter out germs."],
  ["lyid-10", 2, "benjolan", "lump", "腫塊", "n.", "Benjolan yang nggak sakit, keras, dan terus membesar sebaiknya diperiksa dokter.", "A lump that is painless, firm, and keeps growing should be checked by a doctor."],
  ["lyid-11", 2, "biopsi", "biopsy", "切片", "n.", "Biopsi kelenjar getah bening itu cara utama buat mastiin limfoma.", "A lymph node biopsy is the main way to confirm lymphoma."],
  ["lyid-12", 2, "stadium", "stage", "期別", "n.", "Limfoma stadium tiga atau empat masih sangat mungkin capai remisi total.", "Stage three or four lymphoma can still very possibly reach complete remission."],
  ["lyid-13", 2, "imun", "immune", "免疫", "n.", "Sistem imun pakai sel penjaga buat lawan kuman di badan.", "The immune system uses guard cells to fight germs in the body."],
  ["lyid-14", 2, "kemoterapi", "chemotherapy", "化療", "n.", "Kemoterapi sering digabung sama terapi target buat ngobatin limfoma.", "Chemotherapy is often combined with targeted therapy to treat lymphoma."],
  ["lyid-15", 2, "remisi", "remission", "緩解", "n.", "Habis pengobatan, dokter bakal cek apakah penyakitnya udah remisi.", "After treatment, the doctor will check whether the disease is in remission."],
];

export const LYMP_VOCAB_ID = ID_RAW.map(([key, level, word, en, zh, sub, exId, exEn], i) => ({
  key, num: i + 1, deck: "id", level, word, html: escH(word), sub, en, zh,
  ex: [[exId, "", exEn, escH(exId)]],
}));

const JA_RAW = [
  ["lyja-01", "リンパ節[せつ]", "lymph node", "淋巴結", "n.", "首[くび]のリンパ節[せつ]がはれることがあります。", "The lymph nodes in the neck can swell."],
  ["lyja-02", "腫[は]れる", "to swell", "腫", "v.", "かぜをひくと、のどが腫[は]れることがあります。", "When you catch a cold, your throat may swell."],
  ["lyja-03", "熱[ねつ]", "fever / heat", "發燒、熱", "n.", "熱[ねつ]が続[つづ]くときは、病院[びょういん]に行[い]きましょう。", "If a fever continues, go to the hospital."],
  ["lyja-04", "痛[いた]い", "painful", "痛的", "adj.", "このしこりは痛[いた]くありません。", "This lump is not painful."],
  ["lyja-05", "首[くび]", "neck", "脖子", "n.", "首[くび]にしこりがあったら、お医者[いしゃ]さんに見[み]せましょう。", "If you have a lump in your neck, show it to a doctor."],
  ["lyja-06", "検査[けんさ]", "test / examination", "檢查", "n.", "正[ただ]しい種類[しゅるい]を知[し]るために、検査[けんさ]を受[う]けます。", "You have a test to find out the exact type."],
  ["lyja-07", "薬[くすり]", "medicine", "藥", "n.", "リンパ腫[しゅ]の治療[ちりょう]では、いろいろな薬[くすり]を使[つか]います。", "Various medicines are used to treat lymphoma."],
  ["lyja-08", "治[なお]る", "to get better / be cured", "痊癒、好轉", "v.", "リンパ腫[しゅ]は、治療[ちりょう]で治[なお]ることが多[おお]いです。", "Lymphoma can often be cured with treatment."],
];

export const LYMP_VOCAB_JA = JA_RAW.map(([key, raw, en, zh, sub, exJa, exEn], i) => ({
  key, num: i + 1, deck: "ja", word: plainJa(raw), html: rubyJa(raw), sub, en, zh,
  ex: [[plainJa(exJa), "", exEn, rubyJa(exJa)]],
}));

const COLLOC_ID = [
  [["leher panjang", "body", "long neck"], ["sakit leher", "health", "neck pain"], ["syal leher", "daily", "neck scarf"]],
  [["kaki bengkak", "health", "swollen foot"], ["bengkak banget", "health", "very swollen"], ["mata bengkak", "body", "swollen eye"]],
  [["demam tinggi", "health", "high fever"], ["obat demam", "clinic", "fever medicine"], ["demam anak", "health", "child's fever"]],
  [["gatal kulit", "health", "itchy skin"], ["gatal banget", "daily", "very itchy"], ["obat gatal", "clinic", "itch medicine"]],
  [["batuk pilek", "health", "cough and cold"], ["obat batuk", "clinic", "cough medicine"], ["batuk terus", "health", "keep coughing"]],
  [["keringat dingin", "health", "cold sweat"], ["baju keringat", "daily", "sweaty shirt"], ["keringat banyak", "daily", "lots of sweat"]],
  [["badan kurus", "body", "thin body"], ["kurus banget", "daily", "very thin"], ["kucing kurus", "daily", "thin cat"]],
  [["cek limfoma", "clinic", "check for lymphoma"], ["obat limfoma", "clinic", "lymphoma medicine"], ["pasien limfoma", "clinic", "lymphoma patient"]],
  [["kelenjar getah bening", "body", "lymph node"], ["kelenjar tiroid", "body", "thyroid gland"], ["kelenjar bengkak", "health", "swollen gland"]],
  [["benjolan kecil", "health", "small lump"], ["ada benjolan", "health", "there is a lump"], ["benjolan di tangan", "body", "lump on the hand"]],
  [["hasil biopsi", "clinic", "biopsy result"], ["jadwal biopsi", "clinic", "biopsy schedule"], ["biopsi kulit", "clinic", "skin biopsy"]],
  [["stadium awal", "clinic", "early stage"], ["naik stadium", "daily", "go up a stage"], ["panggung stadium", "daily", "stadium stage"]],
  [["sistem imun", "health", "immune system"], ["imun tubuh", "health", "body immunity"], ["imun kuat", "health", "strong immunity"]],
  [["jadwal kemoterapi", "clinic", "chemotherapy schedule"], ["obat kemoterapi", "clinic", "chemotherapy drug"], ["ruang kemoterapi", "clinic", "chemotherapy room"]],
  [["remisi total", "clinic", "complete remission"], ["masa remisi", "clinic", "remission period"], ["cek remisi", "clinic", "check remission"]],
];

const COLLOC_JA = [
  [["リンパ節[せつ]のはれ", "health", "swollen lymph node"], ["首[くび]のリンパ節[せつ]", "body", "lymph node in the neck"], ["リンパ節[せつ]の検査[けんさ]", "clinic", "lymph node test"]],
  [["足[あし]が腫[は]れる", "health", "foot swells"], ["目[め]が腫[は]れる", "health", "eye swells"], ["腫[は]れた手[て]", "body", "swollen hand"]],
  [["熱[ねつ]がある", "health", "have a fever"], ["熱[ねつ]をはかる", "health", "take one's temperature"], ["お風呂[ふろ]のお湯[ゆ]が熱[あつ]い", "daily", "the bath water is hot"]],
  [["頭[あたま]が痛[いた]い", "health", "have a headache"], ["歯[は]が痛[いた]い", "health", "have a toothache"], ["とても痛[いた]い", "health", "very painful"]],
  [["首[くび]が長[なが]い", "body", "long neck"], ["首[くび]を回[まわ]す", "daily", "turn one's neck"], ["首[くび]が痛[いた]い", "health", "neck hurts"]],
  [["病院[びょういん]で検査[けんさ]", "clinic", "test at the hospital"], ["検査[けんさ]の結果[けっか]", "clinic", "test result"], ["検査[けんさ]を受[う]ける", "clinic", "have a test"]],
  [["薬[くすり]を飲[の]む", "health", "take medicine"], ["かぜ薬[ぐすり]", "clinic", "cold medicine"], ["薬[くすり]を買[か]う", "daily", "buy medicine"]],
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
parseC(LYMP_VOCAB_ID, COLLOC_ID, false);
parseC(LYMP_VOCAB_JA, COLLOC_JA, true);

export const LYMP_VOCAB_DECKS = { en: LYMP_VOCAB_EN, id: LYMP_VOCAB_ID, ja: LYMP_VOCAB_JA };

export const LYMPV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: { en: "Lymphoma vocabulary", "zh-TW": "認識淋巴癌單字", id: "Kosakata Limfoma", ja: "リンパ腫[しゅ]の単語[たんご]", fr: "Vocabulaire du lymphome" },
  back: { en: "Back", "zh-TW": "返回", id: "Kembali", ja: "戻[もど]る", fr: "Retour" },
  basic: { en: "Beginner", "zh-TW": "初階", id: "Dasar", ja: "初級[しょきゅう]", fr: "Débutant" },
  mid: { en: "Lower-intermediate", "zh-TW": "初中階", id: "Dasar-menengah", ja: "初中級[しょちゅうきゅう]", fr: "Pré-intermédiaire" },
};
