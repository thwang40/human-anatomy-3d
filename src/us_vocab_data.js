// Vocabulary cards for the How to Read Ultrasound (Abdomen, Shoulder & PRP) topic.
import { plainJa, rubyJa } from "./vocab_beg.js";

const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export const US_VOCAB_EN = [
  {
    key: "uen-01", num: 1, word: "ultrasound", ipa: "/ˈʌl.trə.saʊnd/", pos: "noun", match: "ultrasounds?",
    zh: "超音波（檢查）；用聲波回音成像、零輻射",
    meaning: { en: "A radiation-free scan that uses high-frequency sound echoes to create live images." },
    ex: [[
      "Because ultrasound uses sound waves instead of radiation, it can be repeated safely to track healing.",
      "radiation-free echo scan",
      "因為超音波用的是聲波而不是輻射，可以安心反覆追蹤修復進度。",
      "Karena USG pakai gelombang suara tanpa radiasi, aman banget diulang buat pantau pemulihan.",
      "エコーは放射線ではなく音を使うので、治り具合を何度でも安全に確認できます。",
      "Comme l'échographie utilise des sons sans radiation, on peut la répéter sans risque.",
    ]],
  },
  {
    key: "uen-02", num: 2, word: "probe", ipa: "/proʊb/", pos: "noun", match: "probes?",
    zh: "探頭；醫師手握貼在皮膚上收發聲波的器具",
    meaning: { en: "The handheld ultrasound wand pressed against gelled skin to send and receive echoes." },
    ex: [[
      "The doctor applied warm gel and glided the flat probe gently over my right shoulder.",
      "handheld ultrasound wand",
      "醫師塗上溫熱凝膠後，把平頭探頭輕輕滑過我的右肩。",
      "Dokter olesin gel hangat lalu geser probe datar pelan-pelan di bahu kanan aku.",
      "医師は温かいゼリーをぬり、平らなプローブを右肩にそっと当てました。",
      "Le médecin a appliqué du gel puis glissé la sonde sur mon épaule droite.",
    ]],
  },
  {
    key: "uen-03", num: 3, word: "fatty liver", ipa: "/ˌfæt.i ˈlɪv.ər/", pos: "noun", match: "fatty livers?",
    zh: "脂肪肝；肝細胞囤積油脂、在超音波上顯得偏亮白",
    meaning: { en: "Extra fat stored inside liver cells, making the liver look brighter than the kidney on ultrasound." },
    ex: [[
      "The scan showed mild fatty liver, which often improves with steady exercise and fewer sugary drinks.",
      "excess fat in liver",
      "超音波顯示有輕度脂肪肝，通常靠規律運動和少喝含糖飲料就能改善。",
      "Hasil USG nunjukkin perlemakan hati ringan, yang sering membaik dengan olahraga rutin.",
      "検査で軽い脂肪肝が見つかりましたが、運動と食事の見直しで改善しやすいです。",
      "L'échographie a montré un léger foie gras, souvent réversible avec l'exercice.",
    ]],
  },
  {
    key: "uen-04", num: 4, word: "gallstone", ipa: "/ˈɡɔːl.stoʊn/", pos: "noun", match: "gallstones?",
    zh: "膽結石；膽囊裡亮白、後方拖著黑影且會滾動的小石頭",
    meaning: { en: "A hardened pebble inside the gallbladder that looks bright white with a dark shadow behind it." },
    ex: [[
      "When I turned onto my side, the small gallstone rolled down inside the gallbladder.",
      "stone in gallbladder",
      "當我翻身側躺時，那顆小小的膽結石在膽囊裡跟著往下滾動。",
      "Pas aku miring ke samping, batu empedu kecil itu ikut bergeser di dalam kantung empedu.",
      "体を横に向けると、小さな胆石が胆のうの中でころっと動きました。",
      "Quand je me suis tourné sur le côté, le petit calcul biliaire a roulé.",
    ]],
  },
  {
    key: "uen-05", num: 5, word: "cyst", ipa: "/sɪst/", pos: "noun", match: "cysts?",
    zh: "囊腫、水泡；超音波上邊界圓滑的純黑小水球",
    meaning: { en: "A small fluid-filled sac that appears as a smooth, pure-black circle—usually harmless." },
    ex: [[
      "The doctor reassured me that the tiny black circle in my kidney was just a simple benign cyst.",
      "harmless fluid sac",
      "醫師安撫我說，腎臟裡那個小小的黑色圓圈只是單純良性水泡。",
      "Dokter bikin aku lega, katanya lingkaran hitam kecil di ginjal itu cuma kista air jinak.",
      "腎臓の小さな黒い丸は、ただの良性の水ぶくろ（のう胞）だから安心と言われました。",
      "Le médecin m'a rassuré : le petit cercle noir dans le rein était un simple kyste bénin.",
    ]],
  },
  {
    key: "uen-06", num: 6, word: "rotator cuff", ipa: "/roʊˈteɪ.tər kʌf/", pos: "noun", match: "rotator cuffs?",
    zh: "旋轉肌袖／旋轉肌群；穩固並帶動肩膀舉手旋轉的四條關鍵肌腱",
    meaning: { en: "The group of four tendons wrapping the shoulder joint to lift and rotate your arm." },
    ex: [[
      "Shoulder ultrasound clearly showed a mild strain in my right rotator cuff while I raised my arm.",
      "shoulder stabilizing tendons",
      "肩膀超音波在我舉手時，清楚拍出右側旋轉肌腱有輕微拉傷。",
      "USG bahu kelihatan jelas ada tarikan ringan di otot rotator cuff bahu kanan pas angkat tangan.",
      "腕を挙げながら撮った肩エコーで、右の腱板の軽い傷みがはっきり見えました。",
      "L'échographie a nettement montré une petite lésion de la coiffe des rotateurs.",
    ]],
  },
  {
    key: "uen-07", num: 7, word: "tendon", ipa: "/ˈten.dən/", pos: "noun", match: "tendons?",
    zh: "肌腱；連接肌肉與骨頭、像整齊亮灰細絲的強韌組織",
    meaning: { en: "The tough fibrous cord connecting muscle to bone; healthy tendon fibers look neatly aligned." },
    ex: [[
      "Three months after PRP, the follow-up scan showed smoother, better-aligned tendon fibers.",
      "cord linking muscle to bone",
      "打完 PRP 三個月後，追蹤超音波看到肌腱纖維變得更滑順整齊。",
      "Tiga bulan habis PRP, USG ulang nunjukkin serat tendonnya udah lebih halus dan rapi.",
      "PRPから3か月後のエコーでは、腱の繊維がよりなめらかに整っていました。",
      "Trois mois après le PRP, les fibres du tendon apparaissaient mieux alignées.",
    ]],
  },
  {
    key: "uen-08", num: 8, word: "bursa", ipa: "/ˈbɜːr.sə/", pos: "noun", match: "bursae?",
    zh: "滑囊；肌腱旁減少摩擦的避震水袋，發炎積水會出現黑帶",
    meaning: { en: "A tiny fluid-cushioned sac that reduces friction; when inflamed, extra dark fluid builds up." },
    ex: [[
      "That dark band right above the shoulder tendon was fluid swelling inside the bursa.",
      "cushioning fluid sac",
      "肩膀肌腱正上方那條黑色水帶，就是滑囊發炎造成的積水。",
      "Garis hitam tepat di atas tendon bahu itu ternyata cairan bengkak di dalam bursa.",
      "肩の腱のすぐ上の黒い帯は、滑液包にたまった水でした。",
      "Cette bande noire juste au-dessus du tendon était du liquide dans la bourse.",
    ]],
  },
  {
    key: "uen-09", num: 9, word: "guided injection", ipa: "/ˈɡaɪ.dɪd ɪnˈdʒek.ʃən/", pos: "noun", match: "guided injections?",
    zh: "（超音波）導引注射；邊看即時畫面邊精準下針",
    meaning: { en: "An injection performed while watching the needle live on ultrasound for pinpoint accuracy." },
    ex: [[
      "With an ultrasound-guided injection, the doctor placed the PRP right into the injured tendon fibers.",
      "live-imaged precision shot",
      "透過超音波導引注射，醫師把 PRP 精準打進受損的肌腱纖維裡。",
      "Pakai suntikan panduan USG, dokter masukin PRP pas banget ke serat tendon yang cedera.",
      "エコーガイド下の注射で、医師はPRPを痛んだ腱に正確にとどけてくれました。",
      "Grâce à l'injection guidée, le médecin a déposé le PRP exactement dans le tendon.",
    ]],
  },
];

const ID_RAW = [
  // level 1: 初階 (7)
  ["uid-01", 1, "bahu", "shoulder", "肩膀", "n.", "Bahu kanan aku sempat nyeri pas angkat barang, jadi dokter saranin cek USG dulu.", "My right shoulder hurt when lifting things, so the doctor suggested checking it with ultrasound first."],
  ["uid-02", 1, "gel", "gel", "凝膠", "n.", "Perawat olesin gel dingin di kulit biar gelombang suara bisa masuk dengan jelas.", "The nurse put cool gel on my skin so the sound waves could enter clearly."],
  ["uid-03", 1, "suara", "sound", "聲音、聲波", "n.", "USG itu aman banget karena cuma pakai gelombang suara, nggak ada radiasi sama sekali.", "Ultrasound is super safe because it only uses sound waves, with no radiation at all."],
  ["uid-04", 1, "layar", "screen", "螢幕", "n.", "Dokter nunjuk ke layar sambil jelasin mana otot bahu dan mana tulang yang putih terang.", "The doctor pointed to the screen while explaining which part was shoulder muscle and which was bright white bone."],
  ["uid-05", 1, "perut", "abdomen / belly", "腹部、肚子", "n.", "Besok pagi mau USG perut, jadi malam ini habis jam sepuluh aku harus puasa dulu.", "Tomorrow morning I'm getting an abdominal ultrasound, so tonight after ten I have to fast."],
  ["uid-06", 1, "hati", "liver", "肝臟", "n.", "Di layar USG, dokter bilang kondisi hati aku bersih dan nggak ada tanda lemak berlebih.", "On the ultrasound screen, the doctor said my liver looked clear with no sign of excess fat."],
  ["uid-07", 1, "batu", "stone", "結石、石頭", "n.", "Kalau ada batu kecil di empedu, di foto kelihatan putih terang sama ada bayangan hitam di bawahnya.", "If there is a small gallstone, it looks bright white on the scan with a black shadow underneath."],
  // level 2: 初中階 (8)
  ["uid-08", 2, "urat", "tendon", "肌腱、筋", "n.", "Waktu aku angkat lengan pelan-pelan, dokter cek apakah urat bahu gerak dengan mulus.", "While I raised my arm slowly, the doctor checked whether my shoulder tendon moved smoothly."],
  ["uid-09", 2, "otot", "muscle", "肌肉", "n.", "Lapisan otot deltoid kelihatan abu-abu tepat di bawah kulit bahu kita.", "The deltoid muscle layer looks gray right underneath the skin of our shoulder."],
  ["uid-10", 2, "robek", "torn / tear", "撕裂、破掉", "adj.", "Untung urat bahu aku nggak robek parah, cuma radang ringan yang bisa pulih pelan-pelan.", "Luckily my shoulder tendon wasn't badly torn—just mild inflammation that can heal gradually."],
  ["uid-11", 2, "radang", "inflammation", "發炎", "n.", "Kalau tendon lagi radang, biasanya kelihatan agak bengkak dan lebih gelap di layar USG.", "When a tendon is inflamed, it usually looks slightly swollen and darker on the ultrasound screen."],
  ["uid-12", 2, "suntik", "injection / inject", "打針、注射", "v.", "Pas suntik PRP di bahu kanan, dokter terus lihat layar biar jarumnya pas banget di target.", "During the PRP shot in my right shoulder, the doctor watched the screen so the needle hit the exact target."],
  ["uid-13", 2, "jarum", "needle", "針頭", "n.", "Di layar, jarum kelihatan kayak garis putih miring yang gerak pelan masuk ke area nyeri.", "On screen, the needle looks like a bright white slanted line moving slowly into the sore spot."],
  ["uid-14", 2, "gerak", "move / motion", "移動、動態", "v.", "Kelebihan USG bahu itu dokter bisa lihat langsung pas tangan kita gerak naik turun.", "The great thing about shoulder ultrasound is the doctor can watch live while our arm moves up and down."],
  ["uid-15", 2, "pulih", "recover / heal", "恢復、修復", "v.", "Habis suntik PRP dan rutin latihan ringan, bahu kanan aku makin pulih dan enak dipakai tidur.", "After the PRP shot and regular gentle exercises, my right shoulder is recovering well and feels comfortable to sleep on."],
];

export const US_VOCAB_ID = ID_RAW.map(([key, level, word, en, zh, sub, exId, exEn], i) => ({
  key, num: i + 1, deck: "id", level, word, html: escH(word), sub, en, zh,
  ex: [[exId, "", exEn, escH(exId)]],
}));

const JA_RAW = [
  ["uja-01", "エコー", "ultrasound", "超音波", "n.", "エコーは放射線[ほうしゃせん]がないので、何度[なんど]でも安心[あんしん]して検査[けんさ]できます。", "Ultrasound has no radiation, so you can safely repeat the exam as often as needed."],
  ["uja-02", "肩[かた]", "shoulder", "肩膀", "n.", "右[みぎ]の肩[かた]を上[あ]げると痛[いた]かったので、エコーで腱[けん]を見[み]てもらいました。", "My right shoulder hurt when I lifted it, so I had the tendon checked by ultrasound."],
  ["uja-03", "肝臓[かんぞう]", "liver", "肝臟", "n.", "おなかのエコーで、肝臓[かんぞう]が白[しろ]っぽくなっていないか確[たし]かめました。", "With an abdominal ultrasound, we checked whether my liver looked too bright."],
  ["uja-04", "石[いし]", "stone / gallstone", "石頭、結石", "n.", "胆[たん]のうに小[ちい]さな石[いし]があると、白[しろ]く光[ひか]ってうしろに黒[くろ]い影[かげ]が出[で]ます。", "When there is a small stone in the gallbladder, it shines white with a dark shadow behind it."],
  ["uja-05", "筋肉[きんにく]", "muscle", "肌肉", "n.", "エコーの画面[がめん]では、筋肉[きんにく]はきれいな灰色[はいいろ]の層[そう]に見[み]えます。", "On the ultrasound screen, muscle shows up as a neat gray layer."],
  ["uja-06", "注射[ちゅうしゃ]", "injection", "注射、打針", "n.", "画面[がめん]を見[み]ながら注射[ちゅうしゃ]するので、ねらった場所[ばしょ]に正確[せいかく]にとどきます。", "Because the injection is done while watching the screen, it reaches the exact target spot."],
  ["uja-07", "針[はり]", "needle", "針、針頭", "n.", "金属[きんぞく]の針[はり]は、エコーの画面[がめん]に白[しろ]い線[せん]としてはっきりうつります。", "The metal needle shows up clearly as a bright white line on the ultrasound screen."],
  ["uja-08", "動[うご]かす", "move", "移動、活動", "v.", "腕[うで]をゆっくり動[うご]かしながら、腱[けん]がスムーズにすべるか見[み]ます。", "While moving your arm slowly, we watch whether the tendon glides smoothly."],
];

export const US_VOCAB_JA = JA_RAW.map(([key, raw, en, zh, sub, exJa, exEn], i) => ({
  key, num: i + 1, deck: "ja", word: plainJa(raw), html: rubyJa(raw), sub, en, zh,
  ex: [[plainJa(exJa), "", exEn, rubyJa(exJa)]],
}));

const COLLOC_ID = [
  [["bahu kanan", "body", "right shoulder"], ["nyeri bahu", "health", "shoulder pain"], ["angkat bahu", "daily", "shrug / lift shoulder"]],
  [["gel dingin", "clinic", "cool gel"], ["oles gel", "clinic", "apply gel"], ["gel bening", "daily", "clear gel"]],
  [["suara pelan", "daily", "soft sound"], ["suara jelas", "daily", "clear sound"], ["gelombang suara", "clinic", "sound wave"]],
  [["lihat layar", "daily", "look at the screen"], ["layar HP", "daily", "phone screen"], ["layar besar", "daily", "big screen"]],
  [["USG perut", "clinic", "abdominal ultrasound"], ["sakit perut", "health", "stomach ache"], ["perut kosong", "health", "empty stomach"]],
  [["hati sehat", "health", "healthy liver"], ["cek hati", "clinic", "check the liver"], ["hati bersih", "health", "clear liver"]],
  [["batu kecil", "daily", "small stone"], ["batu empedu", "clinic", "gallstone"], ["batu ginjal", "clinic", "kidney stone"]],
  [["urat bahu", "body", "shoulder tendon"], ["urat kaku", "health", "stiff tendon"], ["cek urat", "clinic", "check the tendon"]],
  [["otot kuat", "health", "strong muscle"], ["otot pegal", "health", "sore muscle"], ["latih otot", "health", "train muscles"]],
  [["robek kecil", "clinic", "small tear"], ["kertas robek", "daily", "torn paper"], ["baju robek", "daily", "torn shirt"]],
  [["radang ringan", "health", "mild inflammation"], ["radang sendi", "health", "joint inflammation"], ["obat radang", "clinic", "anti-inflammatory medicine"]],
  [["suntik PRP", "clinic", "PRP injection"], ["habis suntik", "clinic", "after the shot"], ["suntik obat", "clinic", "inject medicine"]],
  [["jarum halus", "clinic", "fine needle"], ["ujung jarum", "clinic", "needle tip"], ["jarum jahit", "daily", "sewing needle"]],
  [["gerak pelan", "daily", "move slowly"], ["gerak bebas", "health", "move freely"], ["susah gerak", "health", "hard to move"]],
  [["cepat pulih", "health", "recover fast"], ["mulai pulih", "health", "starting to heal"], ["pulih total", "health", "fully recovered"]],
];

const COLLOC_JA = [
  [["エコー検査[けんさ]", "clinic", "ultrasound exam"], ["肩[かた]のエコー", "clinic", "shoulder ultrasound"], ["おなかのエコー", "clinic", "abdominal ultrasound"]],
  [["右[みぎ]の肩[かた]", "body", "right shoulder"], ["肩[かた]が痛[いた]い", "health", "shoulder hurts"], ["肩[かた]を上[あ]げる", "daily", "raise one's shoulder"]],
  [["肝臓[かんぞう]の検査[けんさ]", "clinic", "liver exam"], ["元気[げんき]な肝臓[かんぞう]", "health", "healthy liver"], ["肝臓[かんぞう]を守[まも]る", "health", "protect the liver"]],
  [["小[ちい]さな石[いし]", "daily", "small stone"], ["丸[まる]い石[いし]", "daily", "round stone"], ["石[いし]がある", "clinic", "there is a stone"]],
  [["肩[かた]の筋肉[きんにく]", "body", "shoulder muscle"], ["筋肉[きんにく]をつける", "health", "build muscle"], ["筋肉[きんにく]が痛[いた]い", "health", "muscles are sore"]],
  [["注射[ちゅうしゃ]をする", "clinic", "give/get an injection"], ["痛[いた]い注射[ちゅうしゃ]", "clinic", "painful shot"], ["注射[ちゅうしゃ]のあと", "clinic", "after the shot"]],
  [["細[ほそ]い針[はり]", "clinic", "thin needle"], ["時計[とけい]の針[はり]", "daily", "clock hand"], ["針[はり]の先[さき]", "clinic", "tip of the needle"]],
  [["腕[うで]を動[うご]かす", "daily", "move one's arm"], ["ゆっくり動[うご]かす", "daily", "move slowly"], ["体[からだ]を動[うご]かす", "health", "exercise / move body"]],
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
parseC(US_VOCAB_ID, COLLOC_ID, false);
parseC(US_VOCAB_JA, COLLOC_JA, true);

export const US_VOCAB_DECKS = { en: US_VOCAB_EN, id: US_VOCAB_ID, ja: US_VOCAB_JA };

export const UV_UI = {
  btn: { en: "Words", "zh-TW": "單字", id: "Kosakata", ja: "単語[たんご]", fr: "Mots" },
  title: { en: "Ultrasound vocabulary", "zh-TW": "看懂超音波單字", id: "Kosakata USG & Bahu", ja: "エコーの単語[たんご]", fr: "Vocabulaire échographie" },
  back: { en: "Back", "zh-TW": "返回", id: "Kembali", ja: "戻[もど]る", fr: "Retour" },
  basic: { en: "Beginner", "zh-TW": "初階", id: "Dasar", ja: "初級[しょきゅう]", fr: "Débutant" },
  mid: { en: "Lower-intermediate", "zh-TW": "初中階", id: "Dasar-menengah", ja: "初中級[しょちゅうきゅう]", fr: "Pré-intermédiaire" },
};
