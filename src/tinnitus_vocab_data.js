// Vocabulary cards for the Understanding Tinnitus topic.
import { plainJa, rubyJa } from "./vocab_beg.js";

const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export const TINNITUS_VOCAB_EN = [
  { key: "tnen-01", num: 1, word: "tinnitus", ipa: "/ˈtɪn.ɪ.təs/", pos: "noun", match: "tinnitus",
    zh: "耳鳴",
    meaning: { en: "The perception of ringing, buzzing, or hissing in the ears when no external sound is present." },
    ex: [["Tinnitus often feels louder at night when the room becomes completely quiet.", "ringing or buzzing heard without an outside source",
      "晚上房間完全安靜下來時，耳鳴常常感覺比較大聲。",
      "Tinitus sering kerasa lebih kenceng malam hari pas kamar sepi banget.",
      "夜[よる]に部屋[へや]が静[しず]かになると、耳鳴[みみな]りは大[おお]きく感[かん]じやすいです。",
      "Les acouphènes paraissent souvent plus forts la nuit quand la pièce est silencieuse."]] },
  { key: "tnen-02", num: 2, word: "ringing", ipa: "/ˈrɪŋ.ɪŋ/", pos: "noun", match: "ring(?:ing|s)?",
    zh: "嗡嗡聲、耳鳴聲",
    meaning: { en: "A continuous high-pitched sound in the ears, like a faint bell or tone." },
    ex: [["After a loud concert, a brief ringing in your ears is a warning sign.", "steady high-pitched sound in the ears",
      "聽完大聲演唱會後，耳朵短暫出現嗡嗡聲其實是一種警訊。",
      "Habis nonton konser keras, bunyi berdenging sebentar di telinga itu tanda peringatan.",
      "大[おお]きな音[おと]のライブのあと、耳[みみ]でキーンと鳴[な]るのは注意[ちゅうい]のサインです。",
      "Après un concert bruyant, un bref sifflement dans les oreilles est un signal d'alerte."]] },
  { key: "tnen-03", num: 3, word: "eardrum", ipa: "/ˈɪr.drʌm/", pos: "noun", match: "eardrums?",
    zh: "鼓膜、耳膜",
    meaning: { en: "The thin membrane inside the ear that vibrates when sound waves strike it." },
    ex: [["The doctor used an otoscope to check if the eardrum looked clear and healthy.", "thin vibrating membrane in the ear",
      "醫師用耳鏡檢查鼓膜看起來是否乾淨健康。",
      "Dokter pakai otoskop buat cek apakah gendang telinga kelihatan bersih dan sehat.",
      "医師[いし]は耳鏡[じきょう]で鼓膜[こまく]がきれいどうか確認[かくにん]しました。",
      "Le médecin a utilisé un otoscope pour vérifier que le tympan était sain."]] },
  { key: "tnen-04", num: 4, word: "hearing loss", ipa: "/ˈhɪr.ɪŋ lɔːs/", pos: "noun", match: "hearing loss",
    zh: "聽力損失、聽力退化",
    meaning: { en: "A partial or complete reduction in the ability to hear sounds clearly." },
    ex: [["Sudden hearing loss in one ear should be checked by an ENT within 72 hours.", "reduced ability to hear sounds",
      "單耳突發性聽力損失最好在 72 小時內找耳鼻喉科檢查。",
      "Penurunan pendengaran mendadak di satu telinga sebaiknya dicek dokter THT dalam 72 jam.",
      "片耳[かたみみ]の急[きゅう]な難聴[なんちょう]は、72時間[じかん]以内[いない]に耳鼻科[じびか]で診[み]てもらいましょう。",
      "Une perte auditive brutale d'une oreille doit être vue par un ORL sous 72 heures."]] },
  { key: "tnen-05", num: 5, word: "hearing aid", ipa: "/ˈhɪr.ɪŋ eɪd/", pos: "noun", match: "hearing aids?",
    zh: "助聽器",
    meaning: { en: "A small electronic device worn in or behind the ear to amplify everyday sounds." },
    ex: [["A properly fitted hearing aid can make speech clearer and ease tinnitus at the same time.", "small device that amplifies sound for the ear",
      "配戴合適的助聽器不但能讓對話更清楚，往往也能減輕耳鳴。",
      "Alat bantu dengar yang pas bisa bikin suara lebih jelas sekaligus ngurangin tinitus.",
      "自分[じぶん]に合[あ]った補聴器[ほちょうき]は、会話[かいわ]を助[たす]け、耳鳴[みみな]りもやわらげます。",
      "Un appareil auditif bien réglé clarifie la parole tout en apaisant les acouphènes."]] },
  { key: "tnen-06", num: 6, word: "earwax", ipa: "/ˈɪr.wæks/", pos: "noun", match: "earwax",
    zh: "耳垢、耳屎",
    meaning: { en: "The natural yellowish wax produced in the ear canal that protects and cleans the ear." },
    ex: [["Built-up earwax can block outside sounds and make tinnitus easier to notice.", "natural wax inside the ear canal",
      "堆積過多的耳垢會擋住外界聲音，讓耳鳴變得更明顯。",
      "Kotoran telinga yang numpuk bisa nutup suara luar dan bikin tinitus makin kerasa.",
      "たまった耳[みみ]あかが外[そと]の音[おと]をふさぐと、耳鳴[みみな]りが目立[めだ]ちやすくなります。",
      "Un bouchon de cérumen bloque les sons extérieurs et rend l'acouphène plus perceptible."]] },
  { key: "tnen-07", num: 7, word: "dizziness", ipa: "/ˈdɪz.i.nəs/", pos: "noun", match: "dizz(?:y|iness)",
    zh: "頭暈、暈眩",
    meaning: { en: "A feeling of spinning, lightheadedness, or losing your sense of balance." },
    ex: [["Tinnitus paired with spinning dizziness and ear fullness should be evaluated by a doctor.", "sensation of spinning or unsteady balance",
      "耳鳴如果合併天旋地轉的暈眩和耳朵悶脹，應該找醫師評估。",
      "Tinitus yang bareng pusing berputar dan telinga penuh perlu diperiksa dokter.",
      "ぐるぐる回[まわ]るめまいと耳[みみ]の詰[つ]まりがある耳鳴[みみな]りは、医師[いし]に相談[そうだん]しましょう。",
      "Des acouphènes accompagnés de vertiges et d'oreille bouchée nécessitent un avis médical."]] },
  { key: "tnen-08", num: 8, word: "earplugs", ipa: "/ˈɪr.plʌɡz/", pos: "noun", match: "earplugs?",
    zh: "耳塞",
    meaning: { en: "Soft plugs placed in the ear canal to protect hearing from loud noise." },
    ex: [["Wearing earplugs at concerts protects your hair cells without ruining the music.", "soft protectors worn in the ears against loud noise",
      "去演唱會戴耳塞可以保護毛細胞，而且不會破壞聽音樂的興致。",
      "Pakai penyumbat telinga di konser jaga sel rambut biar nggak rusak kena suara keras.",
      "ライブで耳栓[みみせん]を使[つか]えば、有毛細胞[ゆうもうさいぼう]を大[おお]きな音[おと]から守[まも]れます。",
      "Porter des bouchons d'oreilles en concert protège les cellules ciliées sans gâcher la musique."]] },
  { key: "tnen-09", num: 9, word: "background noise", ipa: "/ˈbæk.ɡraʊnd nɔɪz/", pos: "noun", match: "background noise",
    zh: "背景音、環境白噪音",
    meaning: { en: "Gentle everyday ambient sound, like a fan or rain, that prevents complete silence." },
    ex: [["Soft background noise from a fan helps tinnitus blend in when you try to sleep.", "gentle ambient sound that softens silence",
      "睡覺時開個電風扇提供柔和的背景音，能幫助耳鳴融入環境裡。",
      "Suara latar lembut dari kipas angin bantu tinitus nyampur pas mau tidur.",
      "扇風機[せんぷうき]などのやさしい環境音[かんきょうおん]があると、眠[ねむ]るときに耳鳴[みみな]りが気[き]になりにくくなります。",
      "Un doux bruit de fond comme un ventilateur aide l'acouphène à se fondre au coucher."]] },
];

const ID_RAW = [
  ["tnid-01", 1, "telinga", "ear", "耳朵", "n.", "Jaga telinga baik-baik biar pendengaran tetap sehat.", "Take good care of your ears so your hearing stays healthy."],
  ["tnid-02", 1, "suara", "sound / voice", "聲音", "n.", "Suara yang terlalu keras bisa bikin telinga sakit.", "Sounds that are too loud can hurt your ears."],
  ["tnid-03", 1, "mendengar", "to hear", "聽見", "v.", "Kalau tiba-tiba susah mendengar di satu sisi, cepat ke dokter.", "If it's suddenly hard to hear on one side, see a doctor quickly."],
  ["tnid-04", 1, "keras", "loud / hard", "大聲的", "adj.", "Jangan dengerin musik terlalu keras lewat earphone.", "Don't listen to music too loudly through earphones."],
  ["tnid-05", 1, "sepi", "quiet / silent", "安靜的", "adj.", "Pas kamar sepi banget malam hari, dengingnya makin jelas.", "When the room is really quiet at night, the ringing gets clearer."],
  ["tnid-06", 1, "tidur", "to sleep", "睡覺", "v.", "Tidur yang cukup bantu otak lebih tenang.", "Getting enough sleep helps the brain stay calmer."],
  ["tnid-07", 1, "pusing", "dizzy", "頭暈", "adj.", "Kalau telinga berdenging bareng pusing berputar, langsung periksa.", "If your ear rings along with spinning dizziness, get checked right away."],
  ["tnid-08", 2, "berdenging", "ringing (in the ear)", "耳鳴、嗡嗡響", "v.", "Habis dari tempat bising, telingaku sempat berdenging.", "After leaving a noisy place, my ears rang for a while."],
  ["tnid-09", 2, "bising", "noisy", "吵雜的", "adj.", "Tempat kerja yang bising perlu pelindung telinga.", "A noisy workplace needs ear protection."],
  ["tnid-10", 2, "gendang telinga", "eardrum", "鼓膜", "n.", "Dokter cek gendang telinga pakai lampu kecil.", "The doctor checks the eardrum with a small light."],
  ["tnid-11", 2, "kotoran telinga", "earwax", "耳垢", "n.", "Kotoran telinga yang numpuk gampang dibersihin dokter.", "Built-up earwax is easy for a doctor to clean."],
  ["tnid-12", 2, "mendadak", "sudden / suddenly", "突然地", "adv.", "Kalau pendengaran turun mendadak, jangan tunggu lama.", "If hearing drops suddenly, don't wait long."],
  ["tnid-13", 2, "terbiasa", "get used to / habituate", "習慣", "v.", "Lama-lama otak bisa terbiasa sama bunyi dengingnya.", "Over time the brain can get used to the ringing sound."],
  ["tnid-14", 2, "penyumbat telinga", "earplugs", "耳塞", "n.", "Bawa penyumbat telinga tiap kali nonton konser.", "Bring earplugs whenever you go to a concert."],
  ["tnid-15", 2, "suara latar", "background sound", "背景音", "n.", "Putar suara latar pelan kayak hujan biar gampang tidur.", "Play a soft background sound like rain so it's easier to sleep."],
];

export const TINNITUS_VOCAB_ID = ID_RAW.map(([key, level, word, en, zh, sub, exId, exEn], i) => ({
  key, num: i + 1, deck: "id", level, word, html: escH(word), sub, en, zh,
  ex: [[exId, "", exEn, escH(exId)]],
}));

const JA_RAW = [
  ["tnja-01", "耳[みみ]", "ear", "耳朵", "n.", "静[しず]かな夜[よる]は耳[みみ]の中[なか]が気[き]になります。", "On quiet nights, I notice the inside of my ears."],
  ["tnja-02", "耳鳴[みみな]り", "tinnitus", "耳鳴", "n.", "耳鳴[みみな]りは多[おお]くの大人[おとな]が経験[けいけん]します。", "Many adults experience tinnitus."],
  ["tnja-03", "音[おと]", "sound", "聲音", "n.", "大[おお]きすぎる音[おと]は耳[みみ]に負担[ふたん]をかけます。", "Sounds that are too loud put strain on the ears."],
  ["tnja-04", "聞[き]こえる", "to be audible / can hear", "聽得見", "v.", "片方[かたほう]の耳[みみ]が急[きゅう]に聞[き]こえなくなりました。", "One ear suddenly stopped hearing."],
  ["tnja-05", "めまい", "dizziness / vertigo", "頭暈、暈眩", "n.", "耳鳴[みみな]りとめまいが一緒[いっしょ]に出[で]たら受診[じゅしん]しましょう。", "If tinnitus and dizziness appear together, see a doctor."],
  ["tnja-06", "耳鼻科[じびか]", "ENT clinic", "耳鼻喉科", "n.", "心配[しんぱい]なときは早[はや]めに耳鼻科[じびか]へ行[い]きます。", "When worried, go to an ENT clinic early."],
  ["tnja-07", "補聴器[ほちょうき]", "hearing aid", "助聽器", "n.", "補聴器[ほちょうき]で外[そと]の音[おと]が聞[き]きやすくなります。", "A hearing aid makes outside sounds easier to hear."],
  ["tnja-08", "耳栓[みみせん]", "earplugs", "耳塞", "n.", "うるさい場所[ばしょ]では耳栓[みみせん]で耳[みみ]を守[まも]ります。", "In noisy places, protect your ears with earplugs."],
];

export const TINNITUS_VOCAB_JA = JA_RAW.map(([key, raw, en, zh, sub, exRaw, exEn], i) => ({
  key, num: i + 1, deck: "ja", word: plainJa(raw), html: rubyJa(raw), sub, en, zh,
  ex: [[plainJa(exRaw), "", exEn, rubyJa(exRaw)]],
}));

const COLLOC_ID = [
  [["telinga kanan", "body", "right ear"], ["sakit telinga", "health", "earache"], ["cek telinga", "clinic", "check the ear"]],
  [["suara keras", "daily", "loud sound"], ["suara pelan", "daily", "soft sound"], ["suara hujan", "daily", "rain sound"]],
  [["susah mendengar", "health", "hard to hear"], ["bisa mendengar", "daily", "can hear"], ["mendengar musik", "daily", "listen to music"]],
  [["musik keras", "daily", "loud music"], ["volume keras", "daily", "high volume"], ["bunyi keras", "daily", "loud noise"]],
  [["kamar sepi", "daily", "quiet room"], ["malam sepi", "daily", "quiet night"], ["tempat sepi", "daily", "quiet place"]],
  [["tidur cukup", "daily", "enough sleep"], ["susah tidur", "health", "trouble sleeping"], ["mau tidur", "daily", "about to sleep"]],
  [["pusing berputar", "health", "spinning dizziness"], ["rasa pusing", "health", "dizzy feeling"], ["agak pusing", "health", "a bit dizzy"]],
  [["telinga berdenging", "health", "ringing ear"], ["sering berdenging", "health", "often rings"], ["mulai berdenging", "health", "start ringing"]],
  [["tempat bising", "daily", "noisy place"], ["suara bising", "daily", "noisy sound"], ["kerja bising", "daily", "noisy work"]],
  [["cek gendang telinga", "clinic", "check the eardrum"], ["gendang telinga sehat", "health", "healthy eardrum"], ["getar gendang telinga", "body", "eardrum vibrates"]],
  [["kotoran telinga numpuk", "health", "earwax builds up"], ["bersihin kotoran telinga", "clinic", "clean earwax"], ["ada kotoran telinga", "health", "have earwax"]],
  [["turun mendadak", "health", "drop suddenly"], ["hilang mendadak", "health", "suddenly lost"], ["tuli mendadak", "clinic", "sudden hearing loss"]],
  [["otak terbiasa", "health", "brain gets used to it"], ["mulai terbiasa", "daily", "start getting used to"], ["jadi terbiasa", "daily", "become used to"]],
  [["pakai penyumbat telinga", "daily", "wear earplugs"], ["bawa penyumbat telinga", "daily", "bring earplugs"], ["penyumbat telinga lembut", "daily", "soft earplugs"]],
  [["putar suara latar", "daily", "play background sound"], ["suara latar pelan", "daily", "soft background sound"], ["suara latar malam", "daily", "night background sound"]],
];

const COLLOC_JA = [
  [["右[みぎ]の耳[みみ]", "body", "right ear"], ["耳[みみ]を守[まも]る", "health", "protect the ears"], ["耳[みみ]が詰[つ]まる", "health", "ear feels full"]],
  [["耳鳴[みみな]りがする", "health", "have tinnitus"], ["夜[よる]の耳鳴[みみな]り", "health", "tinnitus at night"], ["耳鳴[みみな]りに慣[な]れる", "health", "get used to tinnitus"]],
  [["大[おお]きな音[おと]", "daily", "loud sound"], ["静[しず]かな音[おと]", "daily", "quiet sound"], ["雨[あめ]の音[おと]", "daily", "sound of rain"]],
  [["よく聞[き]こえる", "daily", "hear clearly"], ["聞[き]こえにくい", "health", "hard to hear"], ["急[きゅう]に聞[き]こえない", "health", "suddenly can't hear"]],
  [["めまいがする", "health", "feel dizzy"], ["強[つよ]いめまい", "health", "strong dizziness"], ["めまいと耳鳴[みみな]り", "health", "dizziness and tinnitus"]],
  [["耳鼻科[じびか]へ行[い]く", "clinic", "go to the ENT"], ["耳鼻科[じびか]で診[み]る", "clinic", "get checked at ENT"], ["耳鼻科[じびか]の先生[せんせい]", "clinic", "ENT doctor"]],
  [["補聴器[ほちょうき]をつける", "clinic", "wear a hearing aid"], ["補聴器[ほちょうき]を合[あ]わせる", "clinic", "fit a hearing aid"], ["補聴器[ほちょうき]で聞[き]く", "daily", "hear with a hearing aid"]],
  [["耳栓[みみせん]をする", "daily", "wear earplugs"], ["耳栓[みみせん]を持[も]つ", "daily", "carry earplugs"], ["ライブで耳栓[みみせん]", "daily", "earplugs at a concert"]],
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
parseC(TINNITUS_VOCAB_ID, COLLOC_ID, false);
parseC(TINNITUS_VOCAB_JA, COLLOC_JA, true);

export const TINNITUS_VOCAB_DECKS = { en: TINNITUS_VOCAB_EN, id: TINNITUS_VOCAB_ID, ja: TINNITUS_VOCAB_JA };

export const TINNITUSV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: { en: "Understanding Tinnitus vocabulary", "zh-TW": "認識耳鳴單字", id: "Kosakata Tinitus", ja: "耳鳴[みみな]りの単語[たんご]", fr: "Vocabulaire des acouphènes" },
  back: { en: "Back", "zh-TW": "返回", id: "Kembali", ja: "戻[もど]る", fr: "Retour" },
  basic: { en: "Beginner", "zh-TW": "初階", id: "Dasar", ja: "初級[しょきゅう]", fr: "Débutant" },
  mid: { en: "Lower-intermediate", "zh-TW": "初中階", id: "Dasar-menengah", ja: "初中級[しょちゅうきゅう]", fr: "Pré-intermédiaire" },
};
