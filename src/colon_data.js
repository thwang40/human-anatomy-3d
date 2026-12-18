// Colonoscopy, Polyps & Colorectal Cancer: 12-step educational explainer across 4 chapters (5 languages).
// Grounded in ACS / USPSTF / NHS / Mayo Clinic / Taiwan HPA guidelines.
// zh-TW: warm, plain everyday Taiwanese Mandarin for non-medical readers.
// en: natural, idiomatic B2–C1 health English. *term* = inline emphasis; [ふりがな] = Japanese ruby.

export const COLON_UI = {
  open: {
    en: "Colonoscopy & Polyps",
    "zh-TW": "大腸鏡與瘜肉",
    id: "Kolonoskopi & Polip",
    ja: "大腸[だいちょう]カメラとポリープ",
    fr: "Coloscopie et polypes",
  },
  title: {
    en: "Colonoscopy, Polyps & Colon Cancer",
    "zh-TW": "大腸鏡、瘜肉與大腸癌",
    id: "Kolonoskopi, Polip & Kanker Usus",
    ja: "大腸[だいちょう]カメラ・ポリープ・大腸[だいちょう]がん",
    fr: "Coloscopie, polypes et cancer du côlon",
  },
  chapters: {
    scope: {
      en: "Colonoscopy",
      "zh-TW": "大腸鏡怎麼做",
      id: "Kolonoskopi",
      ja: "大腸[だいちょう]カメラ",
      fr: "Coloscopie",
    },
    polyp: {
      en: "Polyps",
      "zh-TW": "認識瘜肉",
      id: "Polip usus",
      ja: "ポリープとは",
      fr: "Les polypes",
    },
    cancer: {
      en: "To Cancer",
      "zh-TW": "怎麼變大腸癌",
      id: "Jadi kanker",
      ja: "がんへの変化[へんか]",
      fr: "Vers le cancer",
    },
    care: {
      en: "Care & Prevention",
      "zh-TW": "預防與追蹤",
      id: "Cegah & kontrol",
      ja: "予防[よぼう]と検査[けんさ]",
      fr: "Prévention et suivi",
    },
  },
  play: { en: "Play all", "zh-TW": "連續播放", id: "Putar semua", ja: "連続[れんぞく]再生[さいせい]", fr: "Tout lire" },
  pause: { en: "Pause", "zh-TW": "暫停", id: "Jeda", ja: "一時[いちじ]停止[ていし]", fr: "Pause" },
  prev: { en: "Previous", "zh-TW": "上一步", id: "Sebelumnya", ja: "前[まえ]へ", fr: "Précédent" },
  next: { en: "Next", "zh-TW": "下一步", id: "Berikutnya", ja: "次[つぎ]へ", fr: "Suivant" },
  listen: { en: "Listen to this step", "zh-TW": "聽這一步", id: "Dengar langkah ini", ja: "このステップを聞[き]く", fr: "Écouter cette étape" },
  close: { en: "Close", "zh-TW": "關閉", id: "Tutup", ja: "閉[と]じる", fr: "Fermer" },
  show3d: { en: "See 3D colon", "zh-TW": "看 3D 大腸", id: "Lihat usus 3D", ja: "3D大腸[だいちょう]を見[み]る", fr: "Voir le côlon 3D" },
  hide3d: { en: "Back to diagram", "zh-TW": "回圖解", id: "Kembali ke diagram", ja: "図解[ずかい]に戻[もど]る", fr: "Retour au schéma" },
};

export const COLON_STEPS = [
  // Chapter 1: How a Colonoscopy Works
  {
    id: "s01", ch: "scope", art: "why",
    t: {
      en: "1. Why screen? Stool test vs. colonoscopy",
      "zh-TW": "1. 為什麼要做檢查？潛血抽查 vs. 大腸鏡",
      id: "1. Kenapa perlu cek? Tes tinja dan kolonoskopi",
      ja: "1. なぜ検査[けんさ]するの？便[べん]の検査[けんさ]とカメラ",
      fr: "1. Pourquoi dépister ? Test fécal vs coloscopie",
    },
    x: {
      en: "A *stool blood test (FIT)* is a quick home check for hidden blood—like a first-pass filter, free every two years for ages 50–74 in Taiwan. A *colonoscopy* goes one step further: a doctor looks directly inside the entire large intestine and can remove troublemakers on the spot.",
      "zh-TW": "*糞便潛血檢查*就像先幫大便做個快速抽查，看看裡面有沒有肉眼看不見的微量出血（台灣 50 到 74 歲每兩年有公費補助）。而*大腸鏡*則是直接派小鏡頭進去看完整條大腸，不只看得最清楚，發現問題還能當場順手處理。",
      id: "Tes darah samar tinja atau *FIT* itu kayak cek cepat di rumah buat cari darah halus yang nggak kelihatan mata. Sedangkan *kolonoskopi* langsung masukin kamera kecil buat lihat seluruh usus besar dan sekalian bersihin kalau ada yang aneh.",
      ja: "*便潜血[べんせんけつ]検査[けんさ]*は、目[め]に見[み]えない血[ち]がないか家[いえ]でチェックする最初[さいしょ]の検査[けんさ]です。*大腸[だいちょう]カメラ*は、小[ちい]さなカメラで大腸[だいちょう]の中[なか]を直接[ちょくせつ]見[み]て、ポリープがあればその場[ば]で取[と]ることもできます。",
      fr: "Le *test immunologique fécal (FIT)* recherche du sang invisible dans les selles : c’est un premier filtre simple à la maison. La *coloscopie* va plus loin : le médecin observe tout le côlon directement et peut retirer une lésion sur-le-champ.",
    },
  },
  {
    id: "s02", ch: "scope", art: "prep",
    t: {
      en: "2. Getting ready: low-fiber diet & bowel prep",
      "zh-TW": "2. 檢查前準備：低渣飲食與清腸",
      id: "2. Persiapan: makan rendah serat dan minum obat pencahar",
      ja: "2. 検査[けんさ]の前[まえ]の準備[じゅんび]：食事[しょくじ]と腸[ちょう]のそうじ",
      fr: "2. Préparation : régime sans résidus et purge",
    },
    x: {
      en: "For two to three days before the exam, you switch to a *low-fiber diet*—skipping seeds, tough greens, and whole grains—then drink a *bowel prep* solution. Cleaning the lining thoroughly is like wiping a foggy window so the camera won’t miss tiny flat growths.",
      "zh-TW": "檢查前兩三天要先吃*低渣飲食*，也就是少吃青菜、籽類和粗糙雜糧，接著喝*清腸藥水*把大便排乾淨。把腸壁清得乾乾淨淨，就像把窗戶擦亮一樣，鏡頭進去才不會被殘渣擋住，連小小的瘜肉都看得一清二楚。",
      id: "Dua sampai tiga hari sebelum cek, makan *rendah serat* dulu—hindari sayur kasar dan biji-bijian—lalu minum *obat pembersih usus*. Usus yang bersih banget itu kayak kaca jendela yang dilap bening, biar kamera nggak kelewat benjolan kecil.",
      ja: "検査[けんさ]の2〜3日前[まえ]から、野菜[やさい]や種[たね]をひかえた*消化[しょうか]のよい食事[しょくじ]*にします。そのあと*下剤[げざい]*で腸[ちょう]の中[なか]をきれいにすると、小[ちい]さなポリープも見[み]つけやすくなります。",
      fr: "Deux à trois jours avant l’examen, on adopte un *régime sans résidus* (sans fibres ni graines), puis on boit une *solution de purge*. Bien nettoyer la paroi revient à essuyer une vitre pour ne manquer aucune petite lésion.",
    },
  },
  {
    id: "s03", ch: "scope", art: "exam",
    t: {
      en: "3. During the exam & comfortable sedation",
      "zh-TW": "3. 檢查過程與無痛舒眠麻醉",
      id: "3. Proses kolonoskopi dan pilihan bius tidur",
      ja: "3. 検査[けんさ]の流[なが]れと眠[ねむ]って受[う]ける方法[ほうほう]",
      fr: "3. Déroulement de l’examen et sédation",
    },
    x: {
      en: "A thin, flexible tube glides from the rectum all the way to the *cecum* while gentle air opens the folds for a clear look. Most people choose light *sedation* and simply nap through the *15 to 30 minute* exam, waking up with little or no discomfort.",
      "zh-TW": "醫師會把一根細細軟軟的內視鏡從肛門慢慢推進，一路看到大腸最深處的*盲腸*，同時打一點點氣把皺摺撐開仔細檢查。現在很多人會選擇*無痛舒眠麻醉*，整個過程大約 *15 到 30 分鐘*，就像睡了一場午覺就完成了。",
      id: "Selang tipis lentur masuk pelan dari anus sampai *sekum* sambil dikasih sedikit udara biar dinding usus kelihatan jelas. Banyak orang pilih *bius tidur* ringan selama sekitar *15–30 menit*, jadi bangun-bangun udah selesai tanpa sakit.",
      ja: "細[ほそ]くてやわらかいカメラをおしりから*盲腸[もうちょう]*まで進[すす]め、少[すこ]し空気[くうき]を入[い]れて壁[かべ]をよく見[み]ます。*眠[ねむ]くなる薬[くすり]*を使[つか]うこともでき、検査[けんさ]はだいたい*15〜30分[ぷん]*で終[お]わります。",
      fr: "Un tube fin et souple remonte du rectum jusqu’au *cæcum* tandis qu’un peu d’air déplie la paroi. Avec une *sédation* légère, l’examen de *15 à 30 minutes* se passe confortablement, comme une courte sieste.",
    },
  },

  // Chapter 2: What Polyps Are
  {
    id: "s04", ch: "polyp", art: "polyp",
    t: {
      en: "4. What is a polyp? Small growths on the wall",
      "zh-TW": "4. 腸壁上的小肉芽：什麼是瘜肉？",
      id: "4. Apa itu polip? Benjolan kecil di dinding usus",
      ja: "4. ポリープってなに？腸[ちょう]の壁[かべ]の小[ちい]さなこぶ",
      fr: "4. Qu’est-ce qu’un polype ?",
    },
    x: {
      en: "A *polyp* is a small clump of extra tissue growing on the inner lining of the large intestine. Most polyps cause *no symptoms at all*. Some grow on a little stalk like a tiny mushroom, while others lie *flat* against the bowel wall.",
      "zh-TW": "*瘜肉*其實就是大腸內壁多長出來的小肉芽，絕大多數完全*沒有任何感覺*，不會痛也不會癢。有些長得像帶柄的小蘑菇，也有些扁扁地貼在腸壁上，靠大腸鏡才能發現它們。",
      id: "*Polip* itu benjolan daging kecil yang tumbuh di dinding dalam usus besar, dan biasanya *nggak kerasa sakit sama sekali*. Ada yang bertangkai kayak jamur kecil, ada juga yang bentuknya datar nempel di dinding.",
      ja: "*ポリープ*は、大腸[だいちょう]の壁[かべ]にできる小[ちい]さなこぶのことです。ほとんどの場合[ばあい]、*痛[いた]みなどの症状[しょうじょう]はありません*。キノコのような形[かたち]もあれば、平[たい]らな形[かたち]もあります。",
      fr: "Un *polype* est une petite excroissance sur la paroi interne du côlon. La plupart ne donnent *aucun symptôme*. Certains ont une tige comme un petit champignon, d’autres restent *plats* contre la muqueuse.",
    },
  },
  {
    id: "s05", ch: "polyp", art: "types",
    t: {
      en: "5. Harmless vs. precancerous polyps",
      "zh-TW": "5. 好瘜肉 vs. 比較危險的瘜肉",
      id: "5. Polip jinak dan polip yang bisa jadi kanker",
      ja: "5. 安心[あんしん]なポリープと注意[ちゅうい]がいるポリープ",
      fr: "5. Polypes bénins vs polypes précancéreux",
    },
    x: {
      en: "Not every polyp is dangerous. *Hyperplastic polyps* are usually *benign* and rarely turn harmful. By contrast, *adenomas* and *serrated polyps* are *precancerous*—still not cancer, yet capable of slowly turning malignant if left alone for years.",
      "zh-TW": "不是每一顆瘜肉都會變壞。常見的*增生性瘜肉*通常是*良性的*，幾乎不會變癌；但如果是*腺瘤性瘜肉*或*鋸齒狀瘜肉*，就屬於「癌前病變」——現在還不是癌症，但如果放著不管好幾年，就有機會慢慢變壞。",
      id: "Nggak semua polip bahaya kok. *Polip hiperplastik* umumnya *jinak* dan jarang berubah. Tapi *polip adenoma* atau bergerigi itu jenis *prakanker*—belum kanker, cuma kalau dibiarkan bertahun-tahun bisa berubah jadi ganas.",
      ja: "すべてのポリープが危[あぶ]ないわけではありません。*過形成[かけいせい]ポリープ*はたいてい*良性[りょうせい]*です。一方[いっぽう]、*腺腫[せんしゅ]*と呼[よ]ばれるタイプは、長[なが]い時間[じかん]をかけてがんに変[か]わることがあります。",
      fr: "Tous les polypes ne se valent pas. Les *polypes hyperplasiques* sont en général *bénins*. En revanche, les *adénomes* et polypes *festonnés* sont *précancéreux* : ils peuvent évoluer lentement s’ils restent en place.",
    },
  },
  {
    id: "s06", ch: "polyp", art: "remove",
    t: {
      en: "6. Snipping polyps & biopsy on the spot",
      "zh-TW": "6. 檢查時順手切除與切片化驗",
      id: "6. Langsung diangkat saat cek dan diperiksa di lab",
      ja: "6. 検査[けんさ]のときに切除[せつじょ]して調[しら]べる",
      fr: "6. Retirer les polypes et faire une biopsie sur place",
    },
    x: {
      en: "When the doctor spots a polyp, they pass a tiny wire loop or forceps through the scope to *snip it off*—like pulling a weed before it spreads. Because the inner lining has no pain nerves, removal is *painless*, and the tissue goes to a lab for a *biopsy*.",
      "zh-TW": "大腸鏡看到瘜肉時，醫師可以直接從鏡頭伸出細細的小夾子或線圈，像順手把剛冒芽的雜草連根拔掉一樣當場*切除*。因為腸子內壁沒有痛覺神經，切除時*幾乎不會痛*，切下來的組織會送去做*切片化驗*，確認它是好是壞。",
      id: "Kalau dokter lihat polip, alat kecil lewat selang bisa langsung *memotongnya* di tempat—kayak cabut rumput liar sebelum tumbuh besar. Dinding dalam usus nggak punya saraf nyeri jadi *nggak sakit*, lalu jaringannya dicek *biopsi* di lab.",
      ja: "ポリープが見[み]つかると、カメラの先[さき]から小[ちい]さな輪[わ]っかなどを出[だ]して*その場[ば]で取[と]ります*。腸[ちょう]の粘膜[ねんまく]には痛[いた]みの神経[しんけい]がないので*痛[いた]くありません*。取[と]った組織[そしき]は顕微鏡[けんびきょう]で調[しら]べます。",
      fr: "Si le médecin repère un polype, une petite anse passe dans le tube pour le *retirer immédiatement*, comme on arrache une mauvaise herbe. La paroi interne étant insensible, c’est *indolore*, puis le tissu part en *biopsie*.",
    },
  },

  // Chapter 3: From Polyp to Colorectal Cancer
  {
    id: "s07", ch: "cancer", art: "timeline",
    t: {
      en: "7. A slow 5-to-10-year journey",
      "zh-TW": "7. 5 到 10 年的慢長變化：為什麼篩檢最有效",
      id: "7. Proses pelan 5 sampai 10 tahun",
      ja: "7. 5年[ねん]から10年[ねん]のゆっくりした変化[へんか]",
      fr: "7. Une évolution lente sur 5 à 10 ans",
    },
    x: {
      en: "Most colorectal cancers don’t appear overnight. It usually takes *5 to 10 years or more* for normal lining to become a small polyp, grow larger, and eventually turn into cancer. That long window is reassuring: regular screening can *nip it in the bud* before cancer ever starts.",
      "zh-TW": "大多數大腸癌不是突然冒出來的。從正常的腸壁長出小瘜肉、慢慢變大、最後演變成癌症，通常要花上 *5 到 10 年以上*。正因為這段時間非常長，只要定期檢查、提早切掉瘜肉，就能在它變成癌症前直接截斷。",
      id: "Sebagian besar kanker usus nggak muncul mendadak. Biasanya butuh waktu *5–10 tahun* lebih dari dinding normal jadi polip kecil, membesar, lalu jadi kanker. Karena prosesnya lama banget, cek rutin sangat ampuh buat memotongnya sebelum terlambat.",
      ja: "多[おお]くの大腸[だいちょう]がんは急[きゅう]にできるわけではありません。ポリープが小[ちい]さな芽[め]から大[おお]きくなり、がんになるまで*5年[ねん]から10年[ねん]ほど*かかります。だからこそ、定期[ていき]検査[けんさ]で早[はや]めに取[と]るのがとても効果的[こうかてき]です。",
      fr: "La plupart des cancers colorectaux ne surgissent pas du jour au lendemain. Il faut souvent *5 à 10 ans* pour qu’un petit polype devienne cancéreux. Ce long délai permet au dépistage d’agir *bien avant* l’apparition du cancer.",
    },
  },
  {
    id: "s08", ch: "cancer", art: "stages",
    t: {
      en: "8. Understanding stages 0 to IV",
      "zh-TW": "8. 大腸癌 0 到 4 期怎麼看？",
      id: "8. Cara paham stadium 0 sampai IV",
      ja: "8. 大腸[だいちょう]がんのステージ0から4の見方[みかた]",
      fr: "8. Comprendre les stades 0 à IV",
    },
    x: {
      en: "Staging describes how deep a tumor has grown into the bowel wall and whether it has spread. *Stage 0* stays on the very surface; *Stages I and II* grow deeper into the wall; *Stage III* reaches nearby lymph nodes; and *Stage IV* has spread to distant organs like the liver or lungs.",
      "zh-TW": "大腸癌的*分期*，看的是腫瘤往腸壁「扎根有多深」以及有沒有擴散。*0 期*只停在最表層的黏膜；*1 到 2 期*往腸壁裡面長但還沒跑出去；*3 期*擴散到旁邊的淋巴結；*4 期*則是跑到肝臟或肺部等比較遠的器官。",
      id: "Stadium menunjukkan seberapa dalam tumor masuk ke dinding usus. *Stadium 0* cuma di permukaan paling atas; *stadium I–II* masuk ke lapisan dinding; *stadium III* sampai kelenjar getah bening terdekat; dan *stadium IV* menyebar ke organ jauh kayak hati atau paru.",
      ja: "ステージは、がんが壁[かべ]のどこまで深[ふか]く入[はい]っているかで決[き]まります。*0期[き]*は一番[いちばん]表面[ひょうめん]だけ、*1〜2期[き]*は壁[かべ]の中[なか]、*3期[き]*は近[ちか]くのリンパ節[せつ]、*4期[き]*は肝臓[かんぞう]や肺[はい]など遠[とお]くへ広[ひろ]がった状態[じょうたい]です。",
      fr: "Le stade indique la profondeur dans la paroi et une éventuelle extension. Le *stade 0* reste en surface ; les *stades I et II* pénètrent la paroi ; le *stade III* atteint les ganglions voisins ; le *stade IV* touche des organes distants comme le foie ou les poumons.",
    },
  },
  {
    id: "s09", ch: "cancer", art: "warn",
    t: {
      en: "9. Silent early on—and red-flag symptoms",
      "zh-TW": "9. 早期常沒感覺，以及要注意的身體警訊",
      id: "9. Awalnya tanpa gejala, tapi kenali tanda bahayanya",
      ja: "9. 初期[しょき]は無症状[むしょうじょう]・気[き]をつけたいサイン",
      fr: "9. Souvent silencieux au début : les signes d’alerte",
    },
    x: {
      en: "Early colorectal cancer rarely causes pain, so waiting for symptoms is risky. See a doctor promptly if you notice *blood in your stool* (bright or dark red), a *lasting change in bowel habits*, *narrower stools*, unexplained *anemia*, or *weight loss*.",
      "zh-TW": "早期大腸癌幾乎不會痛，所以不能等不舒服才去檢查。如果出現*大便帶血或偏暗紅*、*排便習慣突然改變*（例如原本正常卻一直便秘或拉肚子）、*大便變細*，或是莫名其妙*貧血、體重一直掉*，就要盡快找醫師檢查。",
      id: "Tahap awal biasanya nggak ada keluhan, jadi jangan tunggu sakit baru cek. Segera ke dokter kalau ada *darah di tinja* (merah terang atau gelap), *pola BAB berubah lama*, *tinja jadi tipis*, *anemia*, atau *berat badan turun* tanpa sebab.",
      ja: "初期[しょき]の大腸[だいちょう]がんはほとんど症状[しょうじょう]がありません。*便[べん]に血[ち]がまじる*、*便秘[べんぴ]や下痢[げり]が急[きゅう]に続[つづ]く*、*便[べん]が細[ほそ]くなる*、理由[りゆう]のない*貧血[ひんけつ]や体重[たいじゅう]減少[げんしょう]*があれば早[はや]めに受診[じゅしん]しましょう。",
      fr: "Au début, le cancer du côlon provoque rarement des douleurs. Consultez rapidement en cas de *sang dans les selles*, de *changement durable du transit*, de *selles plus fines*, d’*anémie* ou de *perte de poids* inexpliquée.",
    },
  },

  // Chapter 4: Prevention, Treatment & Follow-up
  {
    id: "s10", ch: "care", art: "treat",
    t: {
      en: "10. Modern treatment & high early survival",
      "zh-TW": "10. 確診後的治療方式：越早發現效果越好",
      id: "10. Pengobatan modern dan peluang sembuh tinggi",
      ja: "10. 治療[ちりょう]の方法[ほうほう]と早期[そうき]発見[はっけん]の安心[あんしん]",
      fr: "10. Traitements modernes et excellent pronostic précoce",
    },
    x: {
      en: "Treatment depends on the stage. Very early tumors can often be removed right through the *colonoscope*. Localized stages are mainly treated with *minimally invasive surgery*, sometimes paired with *chemotherapy* or *targeted therapy* for higher stages. Caught early, survival rates are *very high*.",
      "zh-TW": "如果不幸確診，治療會看分期來安排。極早期的 0 期常常靠*大腸鏡直接切乾淨*就好；中早期以傷口小的*微創手術*為主；較晚期則會搭配*化療或標靶藥物*幫忙。只要越早發現，治癒和長期存活的機會都非常高。",
      id: "Pengobatan disesuaikan stadiumnya. Tahap sangat awal sering cukup diangkat lewat *kolonoskopi*. Tahap berikutnya umumnya *operasi lubang kecil* yang cepat pulih, kadang ditambah *kemoterapi* atau obat target. Kalau ketahuan awal, peluang sembuhnya *tinggi banget*.",
      ja: "治療[ちりょう]はステージに合[あ]わせて選[えら]びます。ごく早期[そうき]なら*内視鏡[ないしきょう]だけ*で取[と]れることもあり、その次[つぎ]は傷[きず]の小[ちい]さい*手術[しゅじゅつ]*が中心[ちゅうしん]です。必要[ひつよう]に応[おう]じて*薬[くすり]の治療[ちりょう]*も組[く]み合[あ]わせます。早[はや]く見[み]つかれば治[なお]る可能性[かのうせい]がとても高[たか]いです。",
      fr: "Le traitement dépend du stade. Les formes très précoces se retirent parfois par simple *coloscopie*. Les stades localisés relèvent surtout d’une *chirurgie mini-invasive*, complétée si besoin par *chimiothérapie* ou *thérapie ciblée*. Détecté tôt, le pronostic est *excellent*.",
    },
  },
  {
    id: "s11", ch: "care", art: "follow",
    t: {
      en: "11. How often should you repeat a colonoscopy?",
      "zh-TW": "11. 做完大腸鏡，多久需要追蹤一次？",
      id: "11. Habis kolonoskopi, kapan harus cek ulang?",
      ja: "11. 次[つぎ]の大腸[だいちょう]カメラはいつ受[う]ける？",
      fr: "11. À quel rythme renouveler la coloscopie ?",
    },
    x: {
      en: "Your follow-up schedule depends on what was found. If the colon looks completely clear, repeat checks are usually every *5 to 10 years*. After removing one or two tiny adenomas, it’s often *3 to 5 years*; with larger or multiple polyps, your doctor may suggest *1 to 3 years*.",
      "zh-TW": "下一次多久再做，要看這次的結果和病理報告。如果腸子乾乾淨淨完全正常，通常 *5 到 10 年*再追蹤就行；如果切掉一兩顆小小的腺瘤，大概 *3 到 5 年*；如果瘜肉比較多顆或體積較大，醫師通常會建議 *1 到 3 年*回診檢查。",
      id: "Jadwal cek ulang tergantung hasil labnya. Kalau usus bersih normal, biasanya cukup *5–10 tahun* lagi. Kalau tadi angkat sedikit adenoma kecil, sekitar *3–5 tahun*; kalau polipnya banyak atau besar, dokter biasanya saranin *1–3 tahun*.",
      ja: "次[つぎ]の検査[けんさ]の目安[めやす]は結果[けっか]によって決[き]まります。異常[いじょう]がなければ*5〜10年[ねん]ごと*、小[ちい]さなポリープを少[すこ]し取[と]ったなら*3〜5年[ねん]*、数[かず]が多[おお]い・大[おお]きい場合[ばあい]は*1〜3年[ねん]*が目安[めやす]です。",
      fr: "L’intervalle dépend des résultats. Si le côlon est parfaitement sain, un contrôle tous les *5 à 10 ans* suffit souvent. Après quelques petits adénomes, on passe à *3 à 5 ans*, et à *1 à 3 ans* en cas de polypes multiples ou volumineux.",
    },
  },
  {
    id: "s12", ch: "care", art: "prevent",
    t: {
      en: "12. Everyday habits to protect your colon",
      "zh-TW": "12. 日常護腸五個好習慣",
      id: "12. Kebiasaan harian biar usus tetap sehat",
      ja: "12. 毎日[まいにち]できる大腸[だいちょう]を守[まも]る習慣[しゅうかん]",
      fr: "12. Les gestes du quotidien pour protéger votre côlon",
    },
    x: {
      en: "Daily choices make a real difference. Fill your plate with *vegetables, fruit, and whole-grain fiber*, cut back on *red and processed meats* like bacon and sausage, stay *physically active*, keep a *healthy weight*, avoid smoking and heavy drinking—and stay on top of *regular screening*.",
      "zh-TW": "平常照顧腸道其實不難：多吃*蔬菜、水果和全穀雜糧*補充纖維，少吃*紅肉和香腸、培根等加工肉品*，保持*規律運動*、控制體重，加上*戒菸少酒*，再搭配*定期篩檢*，就是最穩當的護腸守則。",
      id: "Kebiasaan sehari-hari ngaruh banget. Perbanyak *sayur, buah, dan biji-bijian berserat*, kurangi *daging merah dan daging olahan* kayak sosis atau bakon, rutin *olahraga*, jaga berat badan, hindari rokok dan alkohol, plus jangan lupa *cek rutin*.",
      ja: "毎日[まいにち]の習慣[しゅうかん]も大切[たいせつ]です。*野菜[やさい]や果物[くだもの]の食物繊維[しょくもつせんい]*をしっかりとって、*ハムやソーセージなどの加工肉[かこうにく]*はひかえめに。*運動[うんどう]*・禁煙[きんえん]・節酒[せっしゅ]と*定期[ていき]検査[けんさ]*で腸[ちょう]を守[まも]りましょう。",
      fr: "Les habitudes comptent vraiment : privilégiez *légumes, fruits et céréales complètes*, limitez *viande rouge et charcuterie*, bougez *régulièrement*, maintenez un *poids sain*, évitez tabac et excès d’alcool, et poursuivez un *dépistage régulier*.",
    },
  },
];
