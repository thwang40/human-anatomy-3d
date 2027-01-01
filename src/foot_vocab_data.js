// Vocabulary cards for the Athlete's Foot & Nail Fungus topic.
import { plainJa, rubyJa } from "./vocab_beg.js";

const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export const FOOT_VOCAB_EN = [
  { key: "ften-01", num: 1, word: "athlete's foot", ipa: "/ˈæθliːts fʊt/", pos: "noun", match: "athlete'?s foot",
    zh: "香港腳（足癬）",
    meaning: { en: "A common fungal skin infection of the foot, often starting between the toes." },
    ex: [["Athlete's foot often starts with peeling skin between the toes.", "fungal infection of the foot skin",
      "香港腳常常從腳趾縫脫皮開始。",
      "Kutu air sering mulai dari kulit mengelupas di sela jari kaki.",
      "水虫[みずむし]は、指[ゆび]の間[あいだ]の皮[かわ]がむけることから始[はじ]まることが多[おお]いです。",
      "Le pied d'athlète commence souvent par une peau qui pèle entre les orteils."]] },
  { key: "ften-02", num: 2, word: "fungus", ipa: "/ˈfʌŋ.ɡəs/", pos: "noun", match: "fung(?:us|i|al)",
    zh: "黴菌、真菌",
    meaning: { en: "A tiny living organism, such as a dermatophyte, that grows well in warm, damp places." },
    ex: [["Foot fungus loves warm, dark, and damp spaces inside shoes.", "microscopic organism that grows in damp places",
      "足部黴菌最喜歡鞋子裡溫暖、陰暗又潮濕的空間。",
      "Jamur kaki suka banget tempat hangat, gelap, dan lembap di dalam sepatu.",
      "足[あし]のカビは、靴[くつ]の中[なか]のあたたかくて湿[しめ]った場所[ばしょ]が好[す]きです。",
      "Les champignons des pieds adorent les endroits chauds, sombres et humides dans les chaussures."]] },
  { key: "ften-03", num: 3, word: "itchy", ipa: "/ˈɪtʃ.i/", pos: "adj.", match: "itch(?:y|ing|es)?",
    zh: "發癢的",
    meaning: { en: "Having an uncomfortable skin sensation that makes you want to scratch." },
    ex: [["The skin between my fourth and fifth toes feels itchy after a shower.", "making you want to scratch",
      "洗完澡後，我的第四和第五腳趾縫覺得很癢。",
      "Kulit di sela jari keempat dan kelima terasa gatal habis mandi.",
      "お風呂[ふろ]のあと、指[ゆび]の間[あいだ]がかゆくなります。",
      "La peau entre mes quatrième et cinquième orteils me démange après la douche."]] },
  { key: "ften-04", num: 4, word: "peeling", ipa: "/ˈpiː.lɪŋ/", pos: "adj.", match: "peel(?:ing|s|ed)?",
    zh: "脫皮的、剝落的",
    meaning: { en: "Coming off in thin flakes or strips, like dry outer skin." },
    ex: [["Dry, peeling skin on the sole can be a sign of athlete's foot.", "flaking or coming off in thin layers",
      "腳底乾燥脫皮可能是香港腳的徵兆。",
      "Kulit kering dan mengelupas di telapak kaki bisa jadi tanda kutu air.",
      "足[あし]の裏[うら]の乾燥[かんそう]や皮[かわ]むけは、水虫[みずむし]のサインかもしれません。",
      "Une peau sèche qui pèle sous la plante peut être un signe de pied d'athlète."]] },
  { key: "ften-05", num: 5, word: "toenail", ipa: "/ˈtoʊ.neɪl/", pos: "noun", match: "toenails?",
    zh: "腳趾甲",
    meaning: { en: "The hard keratin plate covering the top tip of a toe." },
    ex: [["A healthy toenail takes more than a year to grow out completely.", "hard plate covering the tip of a toe",
      "健康的腳趾甲需要一年多才能完全換新長出來。",
      "Kuku kaki yang sehat butuh lebih dari setahun buat tumbuh baru penuh.",
      "健康[けんこう]な足[あし]の爪[つめ]が全部[ぜんぶ]生[は]え替[か]わるには、一年[いちねん]以上[いじょう]かかります。",
      "Un ongle d'orteil sain met plus d'un an à repousser complètement."]] },
  { key: "ften-06", num: 6, word: "thickened", ipa: "/ˈθɪk.ənd/", pos: "adj.", match: "thicken(?:ed|ing|s)?",
    zh: "變厚的、增厚的",
    meaning: { en: "Having become thicker and heavier than normal, often yellow or crumbly in nail fungus." },
    ex: [["Not every thickened yellow nail is caused by fungus.", "grown thicker than normal",
      "不是每一片變厚發黃的指甲都是黴菌引起的。",
      "Nggak semua kuku tebal dan kuning itu disebabkan jamur.",
      "厚[あつ]くて黄[き]ばんだ爪[つめ]が、すべてカビのせいとは限[かぎ]りません。",
      "Tout ongle épaissi et jauni n'est pas forcément dû à une mycose."]] },
  { key: "ften-07", num: 7, word: "antifungal", ipa: "/ˌæn.tiˈfʌŋ.ɡəl/", pos: "adj.", match: "antifungals?",
    zh: "抗黴菌的",
    meaning: { en: "A cream, powder, lacquer, or pill that stops or kills fungal infections." },
    ex: [["Keep applying antifungal cream for one to two weeks after the skin clears.", "medicine that fights fungus",
      "皮膚看起來好了之後，抗黴菌藥膏還要再多擦一到兩週。",
      "Terus oles krim antijamur satu sampai dua minggu lagi habis kulit kelihatan bersih.",
      "皮膚[ひふ]がきれいに見[み]えてからも、抗真菌薬[こうしんきんやく]を1〜2週間[しゅうかん]続[つづ]けます。",
      "Continuez la crème antifongique une à deux semaines après la disparition des signes."]] },
  { key: "ften-08", num: 8, word: "moisture", ipa: "/ˈmɔɪs.tʃər/", pos: "noun", match: "moisture",
    zh: "濕氣、水分",
    meaning: { en: "Dampness or small amounts of water trapped in skin, socks, or shoes." },
    ex: [["Dry your toes well to remove trapped moisture.", "dampness or trapped wetness",
      "把腳趾縫擦乾，才能趕走悶住的濕氣。",
      "Keringin jari kaki dengan baik biar nggak ada lembap yang terperangkap.",
      "湿気[しっけ]を残[のこ]さないよう、指[ゆび]の間[あいだ]をしっかり乾[かわ]かしましょう。",
      "Séchez bien vos orteils pour éliminer l'humidité emprisonnée."]] },
  { key: "ften-09", num: 9, word: "contagious", ipa: "/kənˈteɪ.dʒəs/", pos: "adj.", match: "contagious",
    zh: "會傳染的",
    meaning: { en: "Able to spread easily from one person to another by contact or shared surfaces." },
    ex: [["Athlete's foot is contagious, so do not share slippers or towels.", "easily passed from person to person",
      "香港腳會傳染，所以不要共用拖鞋或毛巾。",
      "Kutu air itu menular, jadi jangan berbagi sandal atau handuk.",
      "水虫[みずむし]はうつりやすいので、スリッパやタオルは分[わ]け合[あ]わないでください。",
      "Le pied d'athlète est contagieux, ne partagez donc pas chaussons ni serviettes."]] },
];

const ID_RAW = [
  ["ftid-01", 1, "kaki", "foot / leg", "腳", "n.", "Keringin kaki dulu habis mandi biar nggak lembap.", "Dry your feet first after showering so they don't stay damp."],
  ["ftid-02", 1, "kuku", "nail", "指甲", "n.", "Kuku yang sehat warnanya bening dan rata.", "A healthy nail is clear and smooth."],
  ["ftid-03", 1, "jamur", "fungus", "黴菌", "n.", "Jamur suka banget tempat yang hangat dan lembap.", "Fungus really loves warm and damp places."],
  ["ftid-04", 1, "gatal", "itchy", "發癢", "adj.", "Sela jari kaki sering terasa gatal banget malam hari.", "Between the toes often feels very itchy at night."],
  ["ftid-05", 1, "kering", "dry", "乾燥", "adj.", "Lap kaki sampai kering biar jamur nggak tumbuh.", "Wipe your feet dry so fungus doesn't grow."],
  ["ftid-06", 1, "sepatu", "shoes", "鞋子", "n.", "Ganti sepatu tiap hari biar sempat kering.", "Rotate your shoes each day so they can dry."],
  ["ftid-07", 1, "kaus kaki", "socks", "襪子", "n.", "Pakai kaus kaki bersih dan adem tiap pagi.", "Wear clean, breathable socks every morning."],
  ["ftid-08", 2, "lembap", "damp / humid", "潮濕", "adj.", "Lantai kamar mandi yang lembap gampang nyimpen jamur.", "A damp bathroom floor easily holds fungus."],
  ["ftid-09", 2, "mengelupas", "peeling", "脫皮", "v.", "Kulit di sela jari kelihatan putih dan mengelupas.", "The skin between the toes looks white and peeling."],
  ["ftid-10", 2, "menular", "contagious / spreads", "傳染", "v.", "Kutu air gampang menular kalau pakai sandal barengan.", "Athlete's foot spreads easily when sharing slippers."],
  ["ftid-11", 2, "tebal", "thick", "厚的", "adj.", "Nggak semua kuku yang tebal itu karena jamur.", "Not every thick nail is caused by fungus."],
  ["ftid-12", 2, "antijamur", "antifungal", "抗黴菌", "adj.", "Oles krim antijamur dua minggu lagi habis kulit kelihatan bersih.", "Apply antifungal cream two more weeks after skin looks clear."],
  ["ftid-13", 2, "kambuh", "relapse / come back", "復發", "v.", "Berhenti pakai krim terlalu cepat bikin kutu air kambuh lagi.", "Stopping cream too early makes athlete's foot come back."],
  ["ftid-14", 2, "sela jari", "space between toes", "趾縫", "n.", "Habis mandi, jangan lupa keringin sela jari kaki.", "After showering, don't forget to dry between your toes."],
  ["ftid-15", 2, "bengkak", "swollen", "腫脹", "adj.", "Kalau kaki merah, hangat, dan bengkak, cepat ke dokter.", "If your foot is red, warm, and swollen, see a doctor quickly."],
];

export const FOOT_VOCAB_ID = ID_RAW.map(([key, level, word, en, zh, sub, exId, exEn], i) => ({
  key, num: i + 1, deck: "id", level, word, html: escH(word), sub, en, zh,
  ex: [[exId, "", exEn, escH(exId)]],
}));

const JA_RAW = [
  ["ftja-01", "水虫[みずむし]", "athlete's foot", "香港腳", "n.", "水虫[みずむし]は指[ゆび]の間[あいだ]にできやすいです。", "Athlete's foot easily develops between the toes."],
  ["ftja-02", "爪[つめ]", "nail / toenail", "指甲", "n.", "足[あし]の爪[つめ]はゆっくり伸[の]びます。", "Toenails grow slowly."],
  ["ftja-03", "かゆい", "itchy", "癢", "adj.", "お風呂[ふろ]のあと、足[あし]が少[すこ]しかゆいです。", "After a bath, my foot is a little itchy."],
  ["ftja-04", "乾[かわ]かす", "to dry (something)", "弄乾", "v.", "指[ゆび]の間[あいだ]をしっかり乾[かわ]かします。", "Dry thoroughly between the toes."],
  ["ftja-05", "塗[ぬ]り薬[ぐすり]", "topical cream / ointment", "藥膏", "n.", "毎日[まいにち]、塗[ぬ]り薬[ぐすり]を続[つづ]けます。", "Keep using the topical cream every day."],
  ["ftja-06", "靴下[くつした]", "socks", "襪子", "n.", "きれいな靴下[くつした]を毎日[まいにち]はきます。", "Wear clean socks every day."],
  ["ftja-07", "皮膚科[ひふか]", "dermatology clinic", "皮膚科", "n.", "爪[つめ]の色[いろ]が変[か]わったら皮膚科[ひふか]へ行[い]きます。", "If your nail color changes, go to a dermatologist."],
  ["ftja-08", "腫[は]れる", "to swell", "腫起來", "v.", "足[あし]が赤[あか]く腫[は]れたらすぐ相談[そうだん]しましょう。", "If your foot turns red and swells, consult a doctor right away."],
];

export const FOOT_VOCAB_JA = JA_RAW.map(([key, raw, en, zh, sub, exRaw, exEn], i) => ({
  key, num: i + 1, deck: "ja", word: plainJa(raw), html: rubyJa(raw), sub, en, zh,
  ex: [[plainJa(exRaw), "", exEn, rubyJa(exRaw)]],
}));

const COLLOC_ID = [
  [["kuku kaki", "body", "toenail"], ["telapak kaki", "body", "sole of the foot"], ["cek kaki", "daily", "check the feet"]],
  [["jamur kuku", "health", "nail fungus"], ["gunting kuku", "daily", "nail clipper"], ["kuku baru", "health", "new nail"]],
  [["jamur kulit", "health", "skin fungus"], ["obat jamur", "clinic", "fungus medicine"], ["kena jamur", "health", "get a fungal infection"]],
  [["gatal banget", "health", "very itchy"], ["rasa gatal", "health", "itchy feeling"], ["nggak gatal", "health", "not itchy"]],
  [["kulit kering", "health", "dry skin"], ["udara kering", "daily", "dry air"], ["sepatu kering", "daily", "dry shoes"]],
  [["sepatu sempit", "daily", "tight shoes"], ["ganti sepatu", "daily", "rotate shoes"], ["dalam sepatu", "daily", "inside the shoes"]],
  [["kaus kaki bersih", "daily", "clean socks"], ["ganti kaus kaki", "daily", "change socks"], ["cuci kaus kaki", "daily", "wash socks"]],
  [["tempat lembap", "daily", "damp place"], ["sepatu lembap", "daily", "damp shoes"], ["hangat dan lembap", "daily", "warm and humid"]],
  [["kulit mengelupas", "health", "peeling skin"], ["mulai mengelupas", "health", "start to peel"], ["kering mengelupas", "health", "dry and peeling"]],
  [["gampang menular", "health", "spreads easily"], ["bisa menular", "health", "can spread"], ["saling menular", "health", "pass back and forth"]],
  [["kuku tebal", "health", "thick nail"], ["jadi tebal", "health", "become thick"], ["tebal dan kuning", "health", "thick and yellow"]],
  [["krim antijamur", "clinic", "antifungal cream"], ["bedak antijamur", "daily", "antifungal powder"], ["obat antijamur", "clinic", "antifungal medicine"]],
  [["sering kambuh", "health", "often relapses"], ["kambuh lagi", "health", "come back again"], ["cegah kambuh", "health", "prevent relapse"]],
  [["di sela jari", "body", "between the toes"], ["lap sela jari", "daily", "wipe between toes"], ["cek sela jari", "daily", "check between toes"]],
  [["kaki bengkak", "health", "swollen foot"], ["merah bengkak", "health", "red and swollen"], ["mulai bengkak", "health", "start to swell"]],
];

const COLLOC_JA = [
  [["足[あし]の水虫[みずむし]", "health", "athlete's foot"], ["水虫[みずむし]の薬[くすり]", "clinic", "athlete's foot medicine"], ["水虫[みずむし]を治[なお]す", "clinic", "cure athlete's foot"]],
  [["足[あし]の爪[つめ]", "body", "toenail"], ["爪[つめ]が厚[あつ]い", "health", "the nail is thick"], ["爪[つめ]を切[き]る", "daily", "cut nails"]],
  [["足[あし]がかゆい", "health", "foot is itchy"], ["少[すこ]しかゆい", "health", "a little itchy"], ["かゆくない", "health", "not itchy"]],
  [["足[あし]を乾[かわ]かす", "daily", "dry your feet"], ["靴[くつ]を乾[かわ]かす", "daily", "dry your shoes"], ["太陽[たいよう]で乾[かわ]かす", "daily", "dry in the sun"]],
  [["塗[ぬ]り薬[ぐすり]を塗[ぬ]る", "clinic", "apply cream"], ["塗[ぬ]り薬[ぐすり]を続[つづ]ける", "clinic", "continue the cream"], ["水虫[みずむし]の塗[ぬ]り薬[ぐすり]", "clinic", "athlete's foot cream"]],
  [["靴下[くつした]をはく", "daily", "put on socks"], ["靴下[くつした]を洗[あら]う", "daily", "wash socks"], ["靴下[くつした]を替[か]える", "daily", "change socks"]],
  [["皮膚科[ひふか]へ行[い]く", "clinic", "go to dermatology"], ["皮膚科[ひふか]で診[み]る", "clinic", "get checked at dermatology"], ["皮膚科[ひふか]の先生[せんせい]", "clinic", "dermatologist"]],
  [["足[あし]が腫[は]れる", "health", "foot swells"], ["赤[あか]く腫[は]れる", "health", "swell red"], ["指[ゆび]が腫[は]れる", "health", "toe swells"]],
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
parseC(FOOT_VOCAB_ID, COLLOC_ID, false);
parseC(FOOT_VOCAB_JA, COLLOC_JA, true);

export const FOOT_VOCAB_DECKS = { en: FOOT_VOCAB_EN, id: FOOT_VOCAB_ID, ja: FOOT_VOCAB_JA };

export const FOOTV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: { en: "Athlete's Foot & Nail Fungus vocabulary", "zh-TW": "香港腳與灰指甲單字", id: "Kosakata Kutu Air & Jamur Kuku", ja: "水虫[みずむし]と爪水虫[つめみずむし]の単語[たんご]", fr: "Vocabulaire pied d'athlète & mycose" },
  back: { en: "Back", "zh-TW": "返回", id: "Kembali", ja: "戻[もど]る", fr: "Retour" },
  basic: { en: "Beginner", "zh-TW": "初階", id: "Dasar", ja: "初級[しょきゅう]", fr: "Débutant" },
  mid: { en: "Lower-intermediate", "zh-TW": "初中階", id: "Dasar-menengah", ja: "初中級[しょちゅうきゅう]", fr: "Pré-intermédiaire" },
};
