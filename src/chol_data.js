// Cholesterol & LDL: 4 chapters, 12 steps, 5 languages.
// zh-TW: warm, plain everyday Taiwanese Mandarin for a non-medical reader.
// en: B2-C1 practical idiomatic health English.
// id: natural everyday spoken Indonesian (nggak, habis, biar, banget; never Anda).
// ja: N5/N4 natural spoken Japanese with [ふりがな] furigana on kanji only.
// fr: natural, clear French.

export const CHOL_UI = {
  open: {
    en: "Cholesterol & LDL",
    "zh-TW": "膽固醇與 LDL",
    id: "Kolesterol & LDL",
    ja: "コレステロールとLDL",
    fr: "Cholestérol & LDL",
  },
  title: {
    en: "Cholesterol & LDL",
    "zh-TW": "膽固醇與 LDL",
    id: "Kolesterol & LDL",
    ja: "コレステロールとLDL",
    fr: "Cholestérol & LDL",
  },
  chapters: {
    what: { en: "1. What They Are", "zh-TW": "1. 膽固醇與 LDL 是什麼", id: "1. Apa Itu LDL", ja: "1. コレステロールとは", fr: "1. De quoi s'agit-il" },
    panel: { en: "2. Reading Lipids", "zh-TW": "2. 看懂血脂四項", id: "2. Baca Hasil Kolesterol", ja: "2. 血液[けつえき]検査[けんさ]の見方[みかた]", fr: "2. Lire le bilan lipidique" },
    clog: { en: "3. Clogged Arteries", "zh-TW": "3. LDL 怎麼堵住血管", id: "3. Pembuluh Tersumbat", ja: "3. 血管[けっかん]がつまるまで", fr: "3. Artères bouchées" },
    lower: { en: "4. Lowering LDL", "zh-TW": "4. 怎麼把 LDL 降下來", id: "4. Turunin LDL", ja: "4. LDLを下[さ]げる方法[ほうほう]", fr: "4. Faire baisser le LDL" },
  },
  play: { en: "Play narration", "zh-TW": "播放語音解說", id: "Putar narasi", ja: "音声[おんせい]を再生[さいせい]", fr: "Lire la narration" },
  pause: { en: "Pause", "zh-TW": "暫停", id: "Jeda", ja: "一時停止[いちじていし]", fr: "Pause" },
  prev: { en: "Previous", "zh-TW": "上一步", id: "Sebelumnya", ja: "前[まえ]へ", fr: "Précédent" },
  next: { en: "Next", "zh-TW": "下一步", id: "Berikutnya", ja: "次[つぎ]へ", fr: "Suivant" },
  close: { en: "Close", "zh-TW": "關閉", id: "Tutup", ja: "閉[と]じる", fr: "Fermer" },
  show3d: { en: "Focus 3D view", "zh-TW": "展開 3D 心臟與肝臟", id: "Lihat 3D", ja: "3Dを見[み]る", fr: "Voir la 3D" },
  hide3d: { en: "Show diagram", "zh-TW": "顯示動畫圖解", id: "Tampilkan gambar", ja: "図解[ずかい]を表示[ひょうじ]", fr: "Afficher le schéma" },
};

export const CHOL_STEPS = [
  // ===================== CHAPTER 1: WHAT THEY ARE =====================
  {
    ch: "what", art: "ch_factory",
    t: {
      en: "1. Cholesterol isn't the villain: your body needs it",
      "zh-TW": "1. 膽固醇不是壞東西：身體其實需要它",
      id: "1. Kolesterol itu bukan penjahat: badan kita butuh",
      ja: "1. コレステロールは悪者[わるもの]じゃない：体[からだ]に必要[ひつよう]です",
      fr: "1. Le cholestérol n'est pas un méchant : le corps en a besoin",
    },
    x: {
      en: "Cholesterol has a bad reputation, yet it is *building material* your body relies on: it keeps cell walls sturdy, helps make hormones, and turns sunlight into *vitamin D*. Most of it—roughly *70–80%*—is made by your own *liver*, and only about *20–30%* comes from food. So the goal isn't to wipe it out, but to keep the balance right.",
      "zh-TW": "膽固醇常常被當成壞人，其實它是身體必需的「*建材*」：用來做每一顆細胞的外牆，也幫忙製造荷爾蒙，還能在曬太陽時變成*維生素 D*。而且身體裡大約*七到八成*的膽固醇是*肝臟自己製造*的，只有兩到三成來自吃進去的食物。所以重點不是把它清光，而是讓它維持在剛好的平衡。",
      id: "Kolesterol sering dituduh jahat, padahal dia itu *bahan bangunan* yang dibutuhin badan: buat bikin dinding sel, bikin hormon, dan jadi *vitamin D* waktu kena matahari. Sekitar *70–80%* kolesterol dibikin sendiri sama *hati*, dan cuma sekitar *20–30%* yang datang dari makanan. Jadi tujuannya bukan dihabisin, tapi dijaga biar seimbang.",
      ja: "コレステロールはよく悪者[わるもの]にされますが、本当[ほんとう]は体[からだ]の*材料[ざいりょう]*です。細胞[さいぼう]のかべやホルモンを作[つく]ったり、日光[にっこう]で*ビタミンD*になったりします。体[からだ]の中[なか]の*7〜8割[わり]*は*肝臓[かんぞう]*が自分[じぶん]で作[つく]り、食[た]べ物[もの]から入[はい]るのは2〜3割[わり]だけです。",
      fr: "Le cholestérol a mauvaise réputation, pourtant c'est un *matériau de construction* indispensable : il solidifie les parois des cellules, sert à fabriquer des hormones et devient de la *vitamine D* au soleil. Environ *70 à 80 %* est produit par votre propre *foie*, et seulement *20 à 30 %* vient de l'alimentation.",
    },
  },
  {
    ch: "what", art: "ch_trucks",
    t: {
      en: "2. Delivery trucks and cleanup trucks on the bloodstream highway",
      "zh-TW": "2. 血液高速公路上的「送貨車」LDL 與「清道夫」HDL",
      id: "2. Truk pengantar LDL dan truk pembersih HDL di jalan darah",
      ja: "2. 血液[けつえき]の道路[どうろ]の「配達[はいたつ]トラック」LDLと「掃除[そうじ]トラック」HDL",
      fr: "2. Camions de livraison LDL et camions de nettoyage HDL",
    },
    x: {
      en: "Fat and water don't mix, so cholesterol travels inside tiny carriers called *lipoproteins*. *LDL* works like a *delivery truck* carrying cholesterol from the liver out to cells all over the body. *HDL* is the *cleanup truck*: it picks up leftover cholesterol from the tissues and vessels and hauls it back to the liver to be cleared out.",
      "zh-TW": "油和水不會混在一起，所以膽固醇要搭「*脂蛋白*」這種小貨車才能在血液裡跑。*LDL* 就像*送貨車*，把肝臟做的膽固醇送到全身細胞使用；*HDL* 則像*清道夫*，把組織和血管裡多出來的膽固醇撿起來，載回肝臟處理掉。",
      id: "Lemak sama air nggak bisa campur, jadi kolesterol harus naik kendaraan kecil namanya *lipoprotein*. *LDL* itu kayak *truk pengantar* yang bawa kolesterol dari hati ke sel-sel di seluruh badan. *HDL* itu *truk pembersih*: dia ngumpulin sisa kolesterol dari jaringan dan pembuluh darah, lalu bawa balik ke hati buat dibuang.",
      ja: "油[あぶら]と水[みず]はまざらないので、コレステロールは*リポたんぱく*という小[ちい]さなトラックに乗[の]って運[はこ]ばれます。*LDL*は肝臓[かんぞう]から体中[からだじゅう]の細胞[さいぼう]へ運[はこ]ぶ*配達[はいたつ]トラック*、*HDL*は余[あま]ったコレステロールを集[あつ]めて肝臓[かんぞう]へ持[も]ち帰[かえ]る*掃除[そうじ]トラック*です。",
      fr: "La graisse et l'eau ne se mélangent pas : le cholestérol voyage donc dans de petits transporteurs appelés *lipoprotéines*. Le *LDL* est un *camion de livraison* qui apporte le cholestérol du foie vers les cellules. Le *HDL* est le *camion de nettoyage* : il récupère le surplus et le ramène au foie pour l'éliminer.",
    },
  },
  {
    ch: "what", art: "ch_traffic",
    t: {
      en: "3. Why LDL is called 'bad' cholesterol: too many trucks cause a traffic jam",
      "zh-TW": "3. 為什麼 LDL 被叫「壞膽固醇」：送貨車太多就大塞車",
      id: "3. Kenapa LDL disebut kolesterol jahat: truk kebanyakan bikin macet",
      ja: "3. LDLが「悪玉[あくだま]」と呼[よ]ばれる理由[りゆう]：トラックが多[おお]すぎると渋滞[じゅうたい]",
      fr: "3. Pourquoi le LDL est dit « mauvais » : trop de camions font un embouteillage",
    },
    x: {
      en: "LDL isn't evil by itself—cells genuinely need what it delivers. The trouble starts when there are *too many delivery trucks*. With traffic backed up, extra LDL particles are more likely to *slip under the thin lining* of an artery and get stuck there. That is the starting point of artery plaque.",
      "zh-TW": "LDL 本身不是壞蛋，細胞真的需要它送來的貨。問題出在*送貨車太多*的時候：血液裡大塞車，多出來的 LDL 就容易*鑽進血管內壁那層薄薄的內皮底下*卡住。這就是血管斑塊的起點，所以大家才把 LDL 叫「壞膽固醇」、把 HDL 叫「好膽固醇」。",
      id: "LDL sendiri nggak jahat—sel-sel memang butuh barang yang dia antar. Masalahnya mulai pas *truknya kebanyakan*. Waktu jalan darah macet, sisa LDL gampang *nyelip ke bawah lapisan tipis* dinding pembuluh dan nyangkut di situ. Dari sinilah plak di pembuluh mulai terbentuk.",
      ja: "LDLそのものは悪者[わるもの]ではなく、細胞[さいぼう]にとって必要[ひつよう]な荷物[にもつ]を運[はこ]んでいます。問題[もんだい]は*トラックが多[おお]すぎる*ときです。道路[どうろ]がこむと、余[あま]ったLDLが血管[けっかん]の内側[うちがわ]の*うすい膜[まく]の下[した]にもぐりこんで*たまりやすくなります。",
      fr: "Le LDL n'est pas mauvais en soi : les cellules ont besoin de sa cargaison. Le problème commence quand il y a *trop de camions*. Dans cet embouteillage, le surplus de LDL *se glisse sous la fine paroi interne* des artères et s'y coince : c'est le début de la plaque.",
    },
  },

  // ===================== CHAPTER 2: READING THE LIPID PANEL =====================
  {
    ch: "panel", art: "ch_panel",
    t: {
      en: "4. Reading your four lipid numbers at a glance",
      "zh-TW": "4. 健檢血脂四項，一眼看懂",
      id: "4. Baca empat angka kolesterol dari hasil cek",
      ja: "4. 血液[けつえき]検査[けんさ]の4つの数字[すうじ]をひと目[め]で見[み]る",
      fr: "4. Lire d'un coup d'œil les quatre chiffres du bilan lipidique",
    },
    x: {
      en: "A standard lipid panel lists four numbers. *Total cholesterol* should be *under 200 mg/dL*. *LDL* is ideally *under 130 mg/dL* for most adults, but with diabetes or higher heart risk the target is stricter—often *under 100*, sometimes *under 70*. *HDL* should be *at least 40 for men and 50 for women* (higher is better), and *triglycerides* should stay *under 150 mg/dL*.",
      "zh-TW": "健檢的血脂報告通常有四項：*總膽固醇*一般希望*小於 200 mg/dL*；*LDL* 一般成人希望*小於 130 mg/dL*，但如果有糖尿病或心血管風險比較高，目標會更嚴，常看*小於 100*，甚至*小於 70*。*HDL* 男性要*40 以上*、女性*50 以上*（越高越好）；*三酸甘油酯*則希望*小於 150 mg/dL*。",
      id: "Hasil cek kolesterol biasanya ada empat angka. *Kolesterol total* sebaiknya *di bawah 200 mg/dL*. *LDL* buat orang dewasa umum sebaiknya *di bawah 130 mg/dL*, tapi kalau ada diabetes atau risiko jantung tinggi, targetnya lebih ketat—sering *di bawah 100*, kadang *di bawah 70*. *HDL* minimal *40 buat laki-laki* dan *50 buat perempuan* (makin tinggi makin bagus), dan *trigliserida* sebaiknya *di bawah 150 mg/dL*.",
      ja: "血液[けつえき]検査[けんさ]の脂質[ししつ]は4つあります。*総[そう]コレステロール*は*200 mg/dL未満[みまん]*、*LDL*はふつう*130 mg/dL未満[みまん]*ですが、糖尿病[とうにょうびょう]などリスクが高[たか]い人[ひと]は*100未満[みまん]*や*70未満[みまん]*が目標[もくひょう]になります。*HDL*は男[おとこ]性[せい]*40以上[いじょう]*、女[じょ]性[せい]*50以上[いじょう]*、*中性脂肪[ちゅうせいしぼう]*は*150 mg/dL未満[みまん]*が目安[めやす]です。",
      fr: "Le bilan lipidique donne quatre chiffres. Le *cholestérol total* doit rester *sous 200 mg/dL*. Le *LDL* est idéalement *sous 130 mg/dL*, mais en cas de diabète ou de risque cardiaque élevé, l'objectif est plus strict : souvent *sous 100*, parfois *sous 70*. Le *HDL* doit être *d'au moins 40 chez l'homme et 50 chez la femme*, et les *triglycérides sous 150 mg/dL*.",
    },
  },
  {
    ch: "panel", art: "ch_total",
    t: {
      en: "5. Why doctors watch LDL more closely than total cholesterol",
      "zh-TW": "5. 為什麼醫師看 LDL 比看總膽固醇更準",
      id: "5. Kenapa dokter lebih perhatiin LDL daripada kolesterol total",
      ja: "5. なぜ総[そう]コレステロールよりLDLを見[み]るの？",
      fr: "5. Pourquoi le médecin surveille le LDL plus que le total",
    },
    x: {
      en: "Total cholesterol is simply *everything added together*—good and bad. If your HDL is very high, your total can climb past 200 even though your arteries are fine. On the other hand, a total that just passes can still hide a *high LDL*. That is why doctors focus on *LDL*, the delivery trucks most tied to plaque.",
      "zh-TW": "*總膽固醇*其實就是「好的加壞的」全部*加總*。如果好膽固醇 HDL 很高，總膽固醇可能超過 200，但血管其實很健康。反過來，總膽固醇剛好及格，也可能*藏著偏高的 LDL*。所以醫師最看重的是 *LDL*，因為它跟血管斑塊關係最密切。",
      id: "*Kolesterol total* itu sebenarnya *jumlah semuanya*—yang baik plus yang jahat. Kalau HDL kamu tinggi banget, total bisa lewat 200 padahal pembuluh darahnya aman. Sebaliknya, total yang pas-pasan juga bisa *nyimpen LDL yang tinggi*. Makanya dokter paling perhatiin *LDL*, truk pengantar yang paling nyambung sama plak.",
      ja: "*総[そう]コレステロール*は、良[よ]いものと悪[わる]いものを全部[ぜんぶ]*たした数[かず]*です。HDLがとても高[たか]ければ、総[そう]コレステロールが200をこえても元気[げんき]なことがあります。逆[ぎゃく]に、総[そう]コレステロールがぎりぎりでも*LDLが高[たか]い*ことがあります。だからお医者[いしゃ]さんは*LDL*を大事[だいじ]にします。",
      fr: "Le cholestérol total, c'est *tout additionné*, le bon comme le mauvais. Si votre HDL est très élevé, le total peut dépasser 200 sans que vos artères soient en danger. À l'inverse, un total tout juste normal peut *cacher un LDL élevé*. C'est pourquoi le médecin se concentre sur le *LDL*.",
    },
  },
  {
    ch: "panel", art: "ch_sugar",
    t: {
      en: "6. Blood sugar and blood fats travel together",
      "zh-TW": "6. 血糖和血脂是好朋友：控糖也要一起看 LDL",
      id: "6. Gula darah dan lemak darah sering jalan bareng",
      ja: "6. 血糖[けっとう]と脂質[ししつ]はいっしょに見[み]よう",
      fr: "6. Glycémie et lipides vont souvent de pair",
    },
    x: {
      en: "When blood sugar runs high, as in *prediabetes* or diabetes, *triglycerides* often climb too. The LDL particles themselves can become *smaller and stickier*, which makes it easier for them to slip into the artery wall. That's why doctors usually look at *blood sugar and LDL side by side*, and why better sugar control helps protect your vessels.",
      "zh-TW": "當血糖偏高，像是*前期糖尿病*或糖尿病時，*三酸甘油酯*常常也會跟著上升。LDL 顆粒本身還可能變得*更小、更黏*，更容易鑽進血管壁。所以醫師常常把*血糖和 LDL 放在一起看*，把血糖顧好，也是在保護血管。",
      id: "Kalau gula darah tinggi, kayak pas *pra-diabetes* atau diabetes, *trigliserida* juga sering ikut naik. Butiran LDL-nya bisa jadi *lebih kecil dan lebih lengket*, jadi lebih gampang nyelip ke dinding pembuluh. Makanya dokter biasanya lihat *gula darah dan LDL bareng-bareng*, dan jaga gula darah juga bantu lindungi pembuluh.",
      ja: "*糖尿病[とうにょうびょう]の前[まえ]*の段階[だんかい]や糖尿病[とうにょうびょう]で血糖[けっとう]が高[たか]いと、*中性脂肪[ちゅうせいしぼう]*も上[あ]がりやすくなります。LDLの粒[つぶ]も*小[ちい]さくベタベタ*になり、血管[けっかん]のかべに入[はい]りやすくなります。だから*血糖[けっとう]とLDLはいっしょに*チェックします。",
      fr: "Quand la glycémie est élevée, comme dans le *prédiabète* ou le diabète, les *triglycérides* montent souvent aussi. Les particules de LDL peuvent devenir *plus petites et plus collantes*, donc plus faciles à glisser dans la paroi des artères. C'est pourquoi on surveille *la glycémie et le LDL ensemble*.",
    },
  },

  // ===================== CHAPTER 3: HOW HIGH LDL CLOGS ARTERIES =====================
  {
    ch: "clog", art: "ch_plaque",
    t: {
      en: "7. How plaque builds up, step by step",
      "zh-TW": "7. 血管斑塊怎麼一步步堆起來",
      id: "7. Gimana plak numpuk pelan-pelan di pembuluh",
      ja: "7. プラーク（血管[けっかん]のよごれ）がたまるまで",
      fr: "7. Comment la plaque s'accumule, étape par étape",
    },
    x: {
      en: "Too much LDL slips through a slightly damaged artery lining and gets *oxidized*, meaning it turns rancid. Immune cleanup cells rush in to swallow it, but they get stuck inside the wall. Over years, they pile up into a yellowish *plaque*, much like *grease crusting the inside of a water pipe*.",
      "zh-TW": "太多的 LDL 會穿過稍微受傷的血管內皮，接著被「*氧化*」變質，就像油放久了會變壞一樣。身體的免疫清潔細胞跑來把它們吞掉，結果自己也卡在血管壁裡出不來。經過好幾年，就慢慢堆成黃白色的「*粥狀斑塊*」，很像*水管內壁卡滿油垢*。",
      id: "LDL yang kebanyakan nyelip lewat dinding pembuluh yang agak rusak, lalu *teroksidasi*, kayak minyak yang jadi tengik. Sel kekebalan datang buat nelan dia, tapi malah ikut nyangkut di dinding. Lama-lama, bertahun-tahun, numpuk jadi *plak* kekuningan, mirip *kerak minyak di dalam pipa air*.",
      ja: "多[おお]すぎるLDLは少[すこ]し傷[きず]ついた血管[けっかん]の内側[うちがわ]から入[はい]り、*酸化[さんか]*して変質[へんしつ]します。免疫[めんえき]の掃除[そうじ]細胞[さいぼう]がそれを食[た]べに来[き]ますが、かべの中[なか]に止[と]まってしまいます。何年[なんねん]もかけて、水道管[すいどうかん]の*あぶらよごれ*のように*プラーク*がたまります。",
      fr: "Trop de LDL traverse une paroi artérielle un peu abîmée, puis s'*oxyde*, comme une huile qui rancit. Les cellules immunitaires viennent l'avaler, mais restent coincées dans la paroi. Au fil des années, elles forment une *plaque* jaunâtre, comme de la *graisse incrustée dans un tuyau*.",
    },
  },
  {
    ch: "clog", art: "ch_rupture",
    t: {
      en: "8. Narrowing arteries and the sudden plaque rupture",
      "zh-TW": "8. 血管變窄，還有最危險的「斑塊破裂」",
      id: "8. Pembuluh makin sempit dan plak yang tiba-tiba pecah",
      ja: "8. 血管[けっかん]がせまくなり、プラークが破[やぶ]れると…",
      fr: "8. Artères rétrécies et rupture soudaine de la plaque",
    },
    x: {
      en: "As plaque thickens, the channel inside the artery gets *narrower* and blood flows more slowly. The most dangerous moment is when a plaque with a *thin cap* suddenly *cracks open*. Blood instantly forms a *clot* over the crack, and that clot can *block the whole artery* within minutes.",
      "zh-TW": "斑塊越堆越厚，血管中間的通道就*越窄*，血流也變慢。最危險的是外面包著一層*薄皮的不穩定斑塊*突然*裂開*：血液一碰到裂口，馬上凝結成*血塊（血栓）*，可能在幾分鐘內把*整條血管堵死*。",
      id: "Makin tebal plaknya, jalan di dalam pembuluh makin *sempit* dan aliran darah makin pelan. Yang paling bahaya, plak yang *kulitnya tipis* bisa tiba-tiba *pecah*. Darah langsung bikin *gumpalan* di atas retakan itu, dan gumpalan ini bisa *nutup seluruh pembuluh* dalam hitungan menit.",
      ja: "プラークが厚[あつ]くなると、血管[けっかん]の通[とお]り道[みち]が*せまく*なり、血液[けつえき]の流[なが]れがおそくなります。いちばん危[あぶ]ないのは、*うすいふた*のプラークが急[きゅう]に*破[やぶ]れる*ことです。すぐに*血[ち]のかたまり*ができて、*血管[けっかん]全体[ぜんたい]をふさいで*しまうことがあります。",
      fr: "Plus la plaque épaissit, plus le passage *se rétrécit* et le sang ralentit. Le moment le plus dangereux, c'est quand une plaque à *fine coque* se *fissure* soudain. Le sang forme aussitôt un *caillot* qui peut *boucher toute l'artère* en quelques minutes.",
    },
  },
  {
    ch: "clog", art: "ch_silent",
    t: {
      en: "9. A silent risk: no symptoms until it is serious",
      "zh-TW": "9. 沉默的風險：常常完全沒感覺",
      id: "9. Risiko diam-diam: sering nggak kerasa sama sekali",
      ja: "9. だまって進[すす]むリスク：症状[しょうじょう]が出[で]にくい",
      fr: "9. Un risque silencieux : souvent aucun symptôme",
    },
    x: {
      en: "High LDL usually causes *no pain at all*, and arteries can be more than half blocked before you feel anything. If a clot blocks a heart artery, it causes a *heart attack*; in the neck or brain, a *stroke*; in the legs, *pain when walking*. Because it is silent, a simple *blood test* is the only early warning.",
      "zh-TW": "LDL 太高通常*一點都不痛*，血管就算塞了一半以上，也常常完全沒感覺。如果血塊堵在心臟的冠狀動脈，會造成*心肌梗塞*；堵在頸部或腦部血管，就是*中風*；堵在腿部，則會*走路時腳痛*。正因為它很安靜，只有靠*抽血檢查*才能提早發現。",
      id: "LDL tinggi biasanya *nggak sakit sama sekali*, dan pembuluh bisa tersumbat lebih dari setengah tanpa kerasa apa-apa. Kalau gumpalan nutup pembuluh jantung, jadinya *serangan jantung*; di leher atau otak, *stroke*; di kaki, *sakit pas jalan*. Karena dia diam-diam, cuma *tes darah* yang bisa nemuin lebih awal.",
      ja: "LDLが高[たか]くても、ふつうは*痛[いた]くありません*。血管[けっかん]が半分[はんぶん]以上[いじょう]つまっても、気[き]がつかないことが多[おお]いです。心臓[しんぞう]の血管[けっかん]がつまると*心筋梗塞[しんきんこうそく]*、首[くび]や脳[のう]なら*脳卒中[のうそっちゅう]*、足[あし]なら*歩[ある]くと痛[いた]い*症状[しょうじょう]が出[で]ます。だから*血液[けつえき]検査[けんさ]*で早[はや]めに見[み]つけることが大切[たいせつ]です。",
      fr: "Un LDL élevé ne fait en général *pas mal du tout*, et une artère peut être bouchée à plus de moitié sans rien ressentir. Un caillot dans une artère du cœur provoque un *infarctus* ; dans le cou ou le cerveau, un *AVC* ; dans les jambes, une *douleur à la marche*. Seule une *prise de sang* permet de le repérer tôt.",
    },
  },

  // ===================== CHAPTER 4: LOWERING LDL =====================
  {
    ch: "lower", art: "ch_fats",
    t: {
      en: "10. Diet: cut saturated and trans fats rather than eggs",
      "zh-TW": "10. 飲食關鍵：少吃飽和脂肪與反式脂肪，比戒蛋更重要",
      id: "10. Makanan: kurangi lemak jenuh dan lemak trans, bukan cuma telur",
      ja: "10. 食事[しょくじ]のコツ：卵[たまご]より、あぶらの種類[しゅるい]を変[か]える",
      fr: "10. Alimentation : réduire les graisses saturées et trans",
    },
    x: {
      en: "Many people blame eggs, but for most people the bigger lever is *saturated fat* and *trans fat*. Fatty meat, pork belly, butter, pastries and deep-fried food make the liver keep *fewer LDL receptors*—the little doors that pull LDL out of the blood. Swapping them for *olive oil, nuts and oily fish* helps those doors stay open.",
      "zh-TW": "很多人以為膽固醇高就要戒蛋，其實對大多數人來說，更關鍵的是少吃「*飽和脂肪*」和「*反式脂肪*」。肥肉、五花肉、奶油、酥皮麵包、油炸物會讓肝臟表面回收 LDL 的「*小門*」（LDL 受體）變少，血裡的 LDL 就降不下來。改用*橄欖油、堅果、深海魚*這類好油，能幫這些門維持暢通。",
      id: "Banyak orang nyalahin telur, padahal buat kebanyakan orang yang lebih penting itu kurangi *lemak jenuh* dan *lemak trans*. Daging berlemak, samcan, mentega, roti pastry, dan gorengan bikin *pintu LDL* di hati—yang narik LDL dari darah—jadi lebih sedikit. Ganti ke *minyak zaitun, kacang-kacangan, dan ikan laut* bantu pintu itu tetap kebuka.",
      ja: "卵[たまご]を気[き]にする人[ひと]が多[おお]いですが、多[おお]くの人[ひと]には*飽和[ほうわ]脂肪[しぼう]*や*トランス脂肪[しぼう]*をへらすほうが大事[だいじ]です。あぶらの多[おお]い肉[にく]、バター、揚[あ]げ物[もの]などは、肝臓[かんぞう]のLDLを取[と]りこむ*ドア*をへらします。*オリーブオイル、ナッツ、青[あお]魚[ざかな]*にかえるのがおすすめです。",
      fr: "Beaucoup accusent les œufs, mais pour la plupart des gens, le vrai levier, ce sont les *graisses saturées* et *trans*. Viandes grasses, beurre, viennoiseries et fritures réduisent les *récepteurs du LDL* du foie, ces petites portes qui retirent le LDL du sang. Les remplacer par *huile d'olive, noix et poissons gras* aide à garder ces portes ouvertes.",
    },
  },
  {
    ch: "lower", art: "ch_fiber",
    t: {
      en: "11. Soluble fiber acts like a sponge, and exercise lifts HDL",
      "zh-TW": "11. 水溶性纖維像海綿，規律運動拉高 HDL",
      id: "11. Serat larut kayak spons, olahraga rutin naikin HDL",
      ja: "11. 水溶性[すいようせい]の食物繊維[しょくもつせんい]はスポンジ、運動[うんどう]でHDLアップ",
      fr: "11. Les fibres solubles agissent comme une éponge, l'exercice fait monter le HDL",
    },
    x: {
      en: "The *soluble fiber* in oats, beans, wood ear mushrooms, vegetables and apples turns into a gel in your gut, like a *sponge* that grabs *bile acids* made from cholesterol and carries them out in your stool. Your liver then uses more blood cholesterol to make new bile, so LDL drops. Regular *aerobic exercise*—brisk walking, jogging or swimming—also helps *raise HDL*.",
      "zh-TW": "燕麥、豆類、木耳、蔬菜、蘋果裡的「*水溶性膳食纖維*」，到了腸道會變成黏黏的膠狀，像*海綿*一樣把用膽固醇做成的*膽酸*抓住，跟著大便排出去。肝臟只好再從血液裡拿更多膽固醇來做新的膽酸，LDL 就跟著下降。每週規律做*快走、慢跑、游泳*這類有氧運動，也能幫忙*拉高 HDL*、讓身體更好清掉多餘的脂肪。",
      id: "*Serat larut* di havermut, kacang-kacangan, jamur kuping, sayur, dan apel berubah jadi gel di usus, kayak *spons* yang nangkep *asam empedu* yang dibikin dari kolesterol, lalu kebuang bareng BAB. Hati jadi ambil lebih banyak kolesterol dari darah buat bikin empedu baru, jadi LDL turun. *Olahraga aerobik* rutin kayak jalan cepat, jogging, atau renang juga bantu *naikin HDL*.",
      ja: "オートミール、豆[まめ]、きくらげ、野菜[やさい]、りんごの*水溶性[すいようせい]食物繊維[しょくもつせんい]*は、腸[ちょう]の中[なか]で*スポンジ*のようにコレステロールからできた胆汁酸[たんじゅうさん]をつかんで、便[べん]といっしょに出[だ]します。肝臓[かんぞう]は血液[けつえき]のコレステロールを使[つか]うので、LDLが下[さ]がります。早歩[はやある]きや水泳[すいえい]などの運動[うんどう]は*HDLを上[あ]げる*のに役立[やくだ]ちます。",
      fr: "Les *fibres solubles* de l'avoine, des légumineuses, des champignons noirs, des légumes et des pommes forment un gel dans l'intestin, comme une *éponge* qui attrape les *acides biliaires* fabriqués à partir du cholestérol et les évacue. Le foie puise alors plus de cholestérol dans le sang, et le LDL baisse. L'*exercice d'endurance* régulier, comme la marche rapide ou la natation, aide aussi à *faire monter le HDL*.",
    },
  },
  {
    ch: "lower", art: "ch_statin",
    t: {
      en: "12. When lifestyle isn't enough: medication and follow-up",
      "zh-TW": "12. 生活調整不夠時：用藥與定期追蹤",
      id: "12. Kalau pola hidup belum cukup: obat dan kontrol rutin",
      ja: "12. 生活[せいかつ]だけで下[さ]がらないとき：薬[くすり]と定期[ていき]チェック",
      fr: "12. Quand l'hygiène de vie ne suffit pas : médicaments et suivi",
    },
    x: {
      en: "Because most cholesterol is made by your own liver, some people eat very lightly and still have high LDL—that often comes down to *genetics*. If needed, doctors prescribe *statins* or similar medicines that help the liver put out *more LDL receptor doors*, pulling LDL out of the blood. After changing habits or starting medicine, a *blood test every 3–6 months* shows whether it's working.",
      "zh-TW": "因為大部分膽固醇是肝臟自己做的，有些人吃得很清淡，LDL 還是偏高，這常常跟*體質和遺傳*有關。必要時醫師會開 *Statin（史他汀類）*等降血脂藥，幫肝臟多長出幾個*回收 LDL 的小門*，把血裡的 LDL 拉下來。調整生活或開始用藥後，一般會*每 3 到 6 個月抽血追蹤一次*，看看效果。",
      id: "Karena sebagian besar kolesterol dibikin sendiri sama hati, ada orang yang makannya udah ringan tapi LDL-nya tetap tinggi—ini sering karena *faktor keturunan*. Kalau perlu, dokter kasih obat kayak *statin* yang bantu hati bikin *lebih banyak pintu LDL*, jadi LDL di darah ditarik keluar. Habis ubah pola hidup atau mulai obat, biasanya *cek darah tiap 3–6 bulan* buat lihat hasilnya.",
      ja: "コレステロールの多[おお]くは肝臓[かんぞう]が作[つく]るので、あっさり食[た]べていてもLDLが高[たか]い人[ひと]がいます。これは*体質[たいしつ]*のことも多[おお]いです。必要[ひつよう]なら、お医者[いしゃ]さんは*スタチン*などの薬[くすり]で肝臓[かんぞう]のLDLの*ドアをふやし*、血液[けつえき]のLDLを下[さ]げます。生活[せいかつ]を変[か]えたり薬[くすり]を始[はじ]めたりしたら、*3〜6か月[げつ]ごと*に血液[けつえき]検査[けんさ]でチェックします。",
      fr: "Comme la plupart du cholestérol est fabriqué par le foie, certaines personnes mangent très léger et gardent un LDL élevé, souvent à cause de l'*hérédité*. Si besoin, le médecin prescrit des *statines*, qui aident le foie à produire *plus de récepteurs* pour retirer le LDL du sang. Après un changement d'habitudes ou le début d'un traitement, une *prise de sang tous les 3 à 6 mois* permet de vérifier l'effet.",
    },
  },
];
