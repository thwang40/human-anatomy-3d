// Athlete's Foot & Nail Fungus (香港腳與灰指甲): 12 steps across 4 chapters in 5 languages.
// zh-TW: plain, warm everyday Taiwanese Mandarin with sauna & roof-tile analogies.
// en: B2-C1 natural health English.
// id: natural everyday spoken Indonesian (nggak, habis, biar, banget; never Anda).
// ja: beginner N5/N4 with furigana on every kanji.
// fr: natural, clear French.

export const FOOT_UI = {
  open: {
    en: "Athlete's Foot & Nail Fungus",
    "zh-TW": "香港腳與灰指甲",
    id: "Kutu Air & Jamur Kuku",
    ja: "水虫[みずむし]と爪水虫[つめみずむし]",
    fr: "Pied d'athlète & mycose des ongles",
  },
  title: {
    en: "Athlete's Foot & Nail Fungus",
    "zh-TW": "香港腳與灰指甲",
    id: "Kutu Air & Jamur Kuku",
    ja: "水虫[みずむし]と爪水虫[つめみずむし]",
    fr: "Pied d'athlète & mycose des ongles",
  },
  prev: { en: "Prev", "zh-TW": "上一步", id: "Sebelumnya", ja: "前[まえ]へ", fr: "Précédent" },
  next: { en: "Next", "zh-TW": "下一步", id: "Berikutnya", ja: "次[つぎ]へ", fr: "Suivant" },
  play: { en: "Play narration", "zh-TW": "播放語音解說", id: "Putar narasi", ja: "音声[おんせい]を再生[さいせい]", fr: "Lire la narration" },
  pause: { en: "Pause", "zh-TW": "暫停", id: "Jeda", ja: "一時停止[いちじていし]", fr: "Pause" },
  close: { en: "Close", "zh-TW": "關閉", id: "Tutup", ja: "閉[と]じる", fr: "Fermer" },
  show3d: { en: "Focus 3D view", "zh-TW": "放大 3D 畫面", id: "Fokus tampilan 3D", ja: "3Dを大きく", fr: "Agrandir la vue 3D" },
  hide3d: { en: "Show diagram", "zh-TW": "顯示圖解", id: "Tampilkan diagram", ja: "図解[ずかい]を表示[ひょうじ]", fr: "Afficher le schéma" },
  chapters: {
    sauna: { en: "1. The Fungus Sauna", "zh-TW": "1. 黴菌愛的三溫暖", id: "1. Sauna Jamur", ja: "1. カビが好[す]きな環境[かんきょう]", fr: "1. Le sauna des champignons" },
    nail: { en: "2. Nail Fungus", "zh-TW": "2. 灰指甲", id: "2. Jamur Kuku", ja: "2. 爪水虫[つめみずむし]", fr: "2. Mycose des ongles" },
    treat: { en: "3. Treatment", "zh-TW": "3. 耐心治療", id: "3. Pengobatan", ja: "3. 治療[ちりょう]", fr: "3. Traitement" },
    care: { en: "4. Prevention & Care", "zh-TW": "4. 預防與照顧", id: "4. Cegah & Rawat", ja: "4. 予防[よぼう]とケア", fr: "4. Prévention & soin" },
  },
};

export const FOOT_STEPS = [
  {
    ch: "sauna", art: "ft_sauna",
    t: {
      en: "1. The fungus sauna inside your shoes",
      "zh-TW": "1. 黴菌愛的三溫暖：什麼是皮癬菌",
      id: "1. Sauna kesukaan jamur di dalam sepatu",
      ja: "1. 靴[くつ]の中[なか]はカビのサウナ：水虫[みずむし]の正体[しょうたい]",
      fr: "1. Le sauna à champignons dans vos chaussures",
    },
    x: {
      en: "*Athlete's foot* and nail *fungus* are usually caused by the same tiny dermatophyte fungi that feed on keratin, the tough protein in outer skin and nails. Closed shoes trap heat, sweat, and *moisture*, turning the space between your toes into a warm, dark sauna where fungi love to grow.",
      "zh-TW": "*香港腳*和灰指甲通常是同一種「皮癬菌」引起的，這種微小*黴菌*專吃皮膚角質和指甲裡的角蛋白。鞋子包緊緊、流汗又悶熱，腳趾縫就變成又濕又暗的「三溫暖」，正好讓黴菌大肆繁殖。",
      id: "*Kutu air* dan *jamur* kuku biasanya disebabkan jamur kulit yang sama, yang makan keratin di lapisan luar kulit dan kuku. Sepatu tertutup nahan panas dan keringat, bikin sela jari kaki kayak ruang sauna yang hangat, gelap, dan lembap—tempat favorit jamur buat tumbuh.",
      ja: "*水虫[みずむし]*と爪水虫[つめみずむし]は、多[おお]くの場合[ばあい]、皮膚[ひふ]や爪[つめ]の角質[かくしつ]を好[この]む同[おな]じ*カビ*が原因[げんいん]です。靴[くつ]の中[なか]はあたたかく暗[くら]く湿気[しっけ]がこもるため、カビにとって心地[ここち]よいサウナのようになります。",
      fr: "Le *pied d'athlète* et la *mycose* des ongles viennent souvent du même petit champignon qui se nourrit de kératine dans la peau et les ongles. Les chaussures fermées retiennent chaleur et *humidité*, créant un vrai sauna sombre où les champignons adorent pousser.",
    },
  },
  {
    ch: "sauna", art: "ft_types",
    t: {
      en: "2. Three faces of athlete's foot",
      "zh-TW": "2. 香港腳不只會癢：三種常見長相",
      id: "2. Tiga bentuk kutu air di kaki",
      ja: "2. 水虫[みずむし]の3つのタイプ",
      fr: "2. Les trois visages du pied d'athlète",
    },
    x: {
      en: "Athlete's foot does not always itch. The most common type hides between the fourth and fifth toes with white, soggy, *peeling* skin, itching, and odor. A second type causes dry, scaly skin across the whole sole like a moccasin, and a third pops up as tiny *itchy* blisters on the arch or sides of the foot.",
      "zh-TW": "香港腳不見得都會癢，常見有三種長相：第一種是「趾間型」，第四和第五趾縫發白濕爛、*脫皮*、發癢有異味；第二種是「厚皮脫屑型」，整個腳底乾燥脫屑像穿了襪子；第三種是「水泡型」，腳底或側邊冒出一顆顆會*癢*的小水泡。",
      id: "Kutu air nggak selalu gatal. Jenis paling sering muncul di sela jari keempat dan kelima: kulit putih lembek, *mengelupas*, gatal, dan bau. Jenis kedua bikin seluruh telapak kaki kering dan bersisik, dan jenis ketiga muncul jadi bintik lepuh kecil yang *gatal*.",
      ja: "水虫[みずむし]は、いつもかゆいとは限[かぎ]りません。いちばん多[おお]いのは指[ゆび]の間[あいだ]が白[しろ]くふやけて*皮[かわ]がむける*タイプです。足[あし]の裏[うら]全体[ぜんたい]が乾[かわ]いてカサカサするタイプや、小[ちい]さな水ぶくれができて*かゆい*タイプもあります。",
      fr: "Le pied d'athlète ne démange pas toujours. La forme la plus fréquente touche l'espace entre les 4e et 5e orteils avec une peau blanche qui *pèle*, démange et sent fort. Une deuxième forme rend toute la plante sèche et squameuse, et une troisième donne de petites cloques qui *démangent*.",
    },
  },
  {
    ch: "sauna", art: "ft_spread",
    t: {
      en: "3. How foot fungus spreads",
      "zh-TW": "3. 黴菌怎麼傳染？地板、拖鞋與家人",
      id: "3. Cara jamur kaki menular",
      ja: "3. どうやってうつる？床[ゆか]・スリッパ・家族[かぞく]",
      fr: "3. Comment la mycose des pieds se transmet",
    },
    x: {
      en: "Fungus is quietly *contagious*. Tiny skin flakes carrying live spores drop onto damp bathroom tiles, pool decks, gym locker rooms, and shared bathmats. Walking barefoot there, or sharing indoor slippers and towels with family members who have athlete's foot, easily passes the spores to a new pair of feet.",
      "zh-TW": "香港腳很容易*傳染*。帶有黴菌孢子的微小皮屑會掉在潮濕的浴室地板、泳池邊、健身房更衣室和共用腳踏墊上。赤腳踩過去，或和有香港腳的家人共用室內拖鞋、毛巾，黴菌就悄悄搬到你的腳上。",
      id: "Jamur kaki gampang banget *menular*. Serpihan kulit kecil yang bawa spora jatuh ke lantai kamar mandi basah, pinggir kolam renang, ruang ganti gym, dan keset barengan. Jalan tanpa alas kaki di situ, atau pakai sandal rumah dan handuk bareng keluarga, gampang bikin ketularan.",
      ja: "水虫[みずむし]はとても*うつりやすい*病気[びょうき]です。カビのついた小[ちい]さな皮[かわ]が、ぬれたお風呂[ふろ]の床[ゆか]、プール、ジムの更衣室[こういしつ]、バスマットに落[お]ちます。はだしで歩[ある]いたり、家族[かぞく]とスリッパやタオルを分[わ]け合[あ]ったりするとうつります。",
      fr: "La mycose est discrètement *contagieuse*. De fines squames porteuses de spores tombent sur le sol humide des douches, piscines, vestiaires et tapis de bain. Marcher pieds nus ou partager chaussons et serviettes en famille suffit à transmettre l'infection.",
    },
  },
  {
    ch: "nail", art: "ft_nail",
    t: {
      en: "4. From foot skin to toenail: nail fungus",
      "zh-TW": "4. 從腳皮爬進指甲：灰指甲怎麼來",
      id: "4. Dari kulit kaki naik ke kuku: jamur kuku",
      ja: "4. 足[あし]の皮膚[ひふ]から爪[つめ]へ：爪水虫[つめみずむし]",
      fr: "4. De la peau à l'ongle : la mycose des ongles",
    },
    x: {
      en: "Untreated athlete's foot often creeps under the edge of a *toenail*. Picture the nail like a roof tile: fungus slips underneath and slowly eats the keratin. Over time, the nail turns *thickened*, yellow-white or brownish, crumbly at the edge, and may even lift away from the nail bed.",
      "zh-TW": "拖著沒治好的香港腳，黴菌常會順著趾縫爬進*腳趾甲*底下。指甲就像屋頂的瓦片，黴菌躲在瓦片下面慢慢啃食角蛋白，久了指甲就會*變厚*、發黃發白或變咖啡色、邊緣脆裂掉粉，甚至和甲床分開翹起來。",
      id: "Kutu air yang dibiarin sering merambat masuk ke bawah pinggir *kuku kaki*. Bayangin kuku kayak genteng atap: jamur ngumpet di bawahnya lalu pelan-pelan makan keratin. Lama-lama kuku jadi *tebal*, kuning putih atau kecokelatan, rapuh di pinggir, bahkan terangkat dari dasarnya.",
      ja: "水虫[みずむし]をそのままにすると、カビが*足[あし]の爪[つめ]*の下[した]に入[はい]り込[こ]むことがあります。爪[つめ]は屋根[やね]のかわらのようなもので、下[した]に隠[かく]れたカビが角質[かくしつ]を食[た]べます。すると爪[つめ]が*厚[あつ]く*なり、黄[き]ばんだりボロボロになったりします。",
      fr: "Un pied d'athlète non soigné se glisse souvent sous le bord de l'*ongle*. Imaginez l'ongle comme une tuile : le champignon se cache dessous et ronge la kératine. Peu à peu, l'ongle devient *épaissi*, jaune ou brunâtre, friable et se décolle parfois.",
    },
  },
  {
    ch: "nail", art: "ft_lookalike",
    t: {
      en: "5. Not every thick nail is fungus—test before treating",
      "zh-TW": "5. 指甲變厚不一定是灰指甲：先檢驗再下藥",
      id: "5. Nggak semua kuku tebal itu jamur—cek dulu sebelum diobati",
      ja: "5. 厚[あつ]い爪[つめ]が全部[ぜんぶ]カビではない：まず検査[けんさ]",
      fr: "5. Un ongle épais n'est pas toujours une mycose : vérifier d'abord",
    },
    x: {
      en: "Almost half of abnormal nails are not fungus at all. Tight shoes, repeated trauma, psoriasis, or eczema can also make nails thick and yellow. A dermatologist can scrape a tiny speck for a quick KOH microscope test or culture. Also, always have a dark vertical streak under a nail checked to rule out melanoma.",
      "zh-TW": "指甲變厚變黃，其實有將近一半不是灰指甲！鞋子太緊反覆撞傷、乾癬或濕疹也會長得很像。皮膚科醫師只要刮一點點甲屑，做快速的 KOH 顯微鏡檢查或培養就能確認。特別提醒：如果指甲下出現*深黑色縱紋*，務必找醫師排除黑色素瘤。",
      id: "Hampir separuh kuku yang berubah bentuk ternyata bukan jamur. Sepatu sempit, benturan berulang, psoriasis, atau eksim juga bisa bikin kuku tebal dan kuning. Dokter kulit bisa kerok sedikit kuku buat tes mikroskop KOH atau kultur. Selain itu, garis gelap memanjang di bawah kuku harus selalu dicek dokter buat pastiin bukan melanoma.",
      ja: "形[かたち]が変[か]わった爪[つめ]の多[おお]くは、カビ以外[いがい]が原因[げんいん]のこともあります。靴[くつ]の圧迫[あっぱく]やけが、乾癬[かんせん]、湿疹[しっしん]でも似[に]た見[み]た目[め]になります。皮膚科[ひふか]で爪[つめ]を少[すこ]し削[けず]って顕微鏡[けんびきょう]で調[しら]べるのが確実[かくじつ]です。爪[つめ]の黒[くろ]い縦線[たてせん]は必[かなら]ず医師[いし]に相談[そうだん]しましょう。",
      fr: "Près de la moitié des ongles abîmés ne sont pas dus à un champignon. Des chaussures serrées, des chocs, le psoriasis ou l'eczéma peuvent donner le même aspect. Un rapide grattage examiné au KOH confirme le diagnostic. Toute bande sombre sous un ongle doit aussi être montrée au médecin.",
    },
  },
  {
    ch: "nail", art: "ft_relapse",
    t: {
      en: "6. Why it keeps coming back",
      "zh-TW": "6. 為什麼老是好不了？三大復發陷阱",
      id: "6. Kenapa sering kambuh lagi?",
      ja: "6. なぜ何度[なんど]もぶり返[かえ]すのか",
      fr: "6. Pourquoi cela revient si souvent",
    },
    x: {
      en: "Relapse is common for three simple reasons. First, stopping cream as soon as itching stops leaves invisible spores behind. Second, an untreated toenail keeps shedding fungus back onto healthy skin, and damp shoes act like a spore reservoir. Third, untreated family members easily pass it right back around the house.",
      "zh-TW": "香港腳和灰指甲常反覆發作，通常掉進三個陷阱：第一，不癢就馬上停藥，藏在深處的孢子馬上復活；第二，灰指甲沒一起治，或潮濕的舊鞋變「黴菌倉庫」，不斷把菌種送回腳皮；第三，同住家人沒一起治療，在浴室裡互相傳來傳去。",
      id: "Kambuh sering terjadi karena tiga hal sederhana. Pertama, berhenti pakai krim begitu gatal hilang padahal spora masih tersisa. Kedua, jamur kuku nggak ikut diobati dan sepatu lembap jadi sarang spora. Ketiga, anggota keluarga lain yang juga kena nggak diobati barengan, jadi saling tular lagi di rumah.",
      ja: "ぶり返[かえ]す理由[りゆう]は主[おも]に三[みっ]つあります。かゆみが消[き]えてすぐ薬[くすり]をやめること、爪[つめ]のカビや湿[しめ]った靴[くつ]にカビが残[のこ]ること、そして家族[かぞく]の間[あいだ]でうつし合[あ]うことです。",
      fr: "Les rechutes ont trois causes fréquentes : arrêter la crème dès que ça ne démange plus, laisser un ongle atteint ou des chaussures humides recontaminer la peau, et se le repasser entre membres de la famille non traités.",
    },
  },
  {
    ch: "treat", art: "ft_cream",
    t: {
      en: "7. Athlete's foot cream: finish the full course",
      "zh-TW": "7. 香港腳擦藥重點：不癢還要再擦一兩週",
      id: "7. Krim kutu air: pakai sampai tuntas, jangan berhenti terlalu cepat",
      ja: "7. 水虫[みずむし]の塗[ぬ]り薬[ぐすり]：きれいになっても続[つづ]ける",
      fr: "7. Crème pour le pied d'athlète : aller jusqu'au bout",
    },
    x: {
      en: "Most athlete's foot clears well with an over-the-counter *antifungal* cream. The golden rule is to keep applying it for 1 to 2 extra weeks after the skin looks clear—usually 2 to 4 weeks total—since stopping early is the number-one cause of relapse. Never put plain steroid cream on foot fungus, because steroids calm redness while helping fungus spread faster.",
      "zh-TW": "一般香港腳擦*抗黴菌*藥膏效果就很好，但最關鍵的原則是：看起來不脫皮、不癢之後，還要再多擦 1 到 2 週（總共常需 2 到 4 週），太早停藥是復發頭號原因。千萬不要單擦類固醇止癢膏，它只壓住發炎，反而讓黴菌越長越兇。",
      id: "Kebanyakan kutu air membaik dengan krim *antijamur*. Aturan emasnya: terus pakai 1 sampai 2 minggu lagi habis kulit kelihatan bersih—biasanya total 2 sampai 4 minggu—karena berhenti terlalu cepat adalah penyebab kambuh nomor satu. Jangan pakai krim steroid sendirian, karena justru bikin jamur makin menyebar.",
      ja: "水虫[みずむし]の多[おお]くは、*抗真菌薬[こうしんきんやく]*の塗[ぬ]り薬[ぐすり]で良[よ]くなります。大切[たいせつ]なのは、皮膚[ひふ]がきれいに見[み]えてからも1〜2週間[しゅうかん]（合計[ごうけい]2〜4週間[しゅうかん]ほど）続[つづ]けることです。ステロイドだけの薬[くすり]はカビを増[ふ]やすので使[つか]いません。",
      fr: "La plupart des pieds d'athlète guérissent avec une crème *antifongique*. La règle d'or est de continuer 1 à 2 semaines après la disparition des signes (souvent 2 à 4 semaines au total). N'appliquez jamais une crème à la cortisone seule : elle aggrave la mycose.",
    },
  },
  {
    ch: "treat", art: "ft_oral",
    t: {
      en: "8. Nail fungus treatment: lacquer versus oral pills",
      "zh-TW": "8. 灰指甲怎麼治？外用指甲油 vs 口服抗黴菌藥",
      id: "8. Obat jamur kuku: cat kuku obat dibanding obat minum",
      ja: "8. 爪水虫[つめみずむし]の治療[ちりょう]：塗[ぬ]り薬[ぐすり]と飲[の]み薬[ぐすり]",
      fr: "8. Mycose de l'ongle : vernis médical ou comprimés",
    },
    x: {
      en: "Because the nail plate is thick like a roof tile, topical antifungal nail lacquer works best only for mild, early spots at the tip. Moderate or severe nail fungus usually needs prescription oral medicine—most often terbinafine for about 12 weeks for toenails. Doctors may check a simple liver blood test before or during treatment, while laser therapy has mixed evidence.",
      "zh-TW": "指甲像厚厚的瓦片，外用抗黴菌指甲油只適合剛開始、範圍很小的輕微灰指甲。中重度灰指甲通常需要醫師處方口服藥，最常用的是 terbinafine，腳趾甲療程約 12 週，醫師會視情況抽血追蹤肝功能。雷射治療則是輔助選項，目前實證效果較不一致。",
      id: "Karena kuku tebal kayak genteng, cairan atau cat kuku antijamur biasanya cuma cocok buat kasus ringan di ujung kuku. Kasus sedang sampai berat umumnya butuh obat minum resep dokter—paling sering terbinafine sekitar 12 minggu untuk kuku kaki—dan dokter bisa cek fungsi hati lewat tes darah. Terapi laser punya bukti hasil yang masih beragam.",
      ja: "爪[つめ]は厚[あつ]いため、塗[ぬ]るタイプの薬[くすり]は軽[かる]い場合[ばあい]に向[む]いています。広[ひろ]がった爪水虫[つめみずむし]には、医師[いし]の処方[しょほう]で飲[の]み薬[ぐすり]（テルビナフィンを約[やく]12週間[しゅうかん]など）を使[つか]うことが多[おお]く、必要[ひつよう]に応[おう]じて肝臓[かんぞう]の血液検査[けつえきけんさ]も行[おこな]います。",
      fr: "Comme l'ongle est épais comme une tuile, un vernis antifongique ne suffit que pour les formes légères et débutantes. Les formes plus étendues demandent souvent un comprimé sur ordonnance (terbinafine environ 12 semaines pour les orteils), parfois avec un bilan hépatique. Le laser a des preuves plus mitigées.",
    },
  },
  {
    ch: "treat", art: "ft_timeline",
    t: {
      en: "9. The slow tile replacement: 12 to 18 months",
      "zh-TW": "9. 換新瓦片需要時間：長出透明新甲要 12 到 18 個月",
      id: "9. Ganti genteng baru butuh waktu: 12 sampai 18 bulan",
      ja: "9. きれいな爪[つめ]に生[は]え替[か]わるまで：12〜18か月[げつ]",
      fr: "9. Remplacer la tuile lentement : 12 à 18 mois",
    },
    x: {
      en: "Even after medicine clears the fungus, the damaged old nail cannot magically turn clear again. You are waiting for a brand-new tile to grow from the base and push the old part out. Judge progress by the clear band growing near the cuticle—full toenail replacement takes about 12 to 18 months, so patience pays off.",
      "zh-TW": "口服藥把黴菌清掉後，原本變黃變厚的舊指甲不會神奇變透明，而是要等根部慢慢長出全新的健康瓦片、把舊的推出去。看療效要看指甲根部有沒有長出乾淨透明的新邊緣——腳趾甲完全換新常要 12 到 18 個月，耐心等待最重要。",
      id: "Walaupun obat sudah basmi jamurnya, bagian kuku lama yang rusak nggak bisa langsung jadi bening lagi. Kita nunggu kuku baru yang sehat tumbuh dari pangkal buat dorong kuku lama keluar. Tandanya berhasil adalah munculnya bagian bening di pangkal kuku—kuku kaki butuh sekitar 12 sampai 18 bulan buat tumbuh baru penuh.",
      ja: "薬[くすり]でカビがいなくなっても、傷[いた]んだ古[ふる]い爪[つめ]はすぐ透明[とうめい]には戻[もど]りません。根元[ねもと]から新[あたら]しいきれいな爪[つめ]が伸びて押[お]し出[だ]すのを待[ま]ちます。足[あし]の爪[つめ]が全部[ぜんぶ]生[は]え替[か]わるには12〜18か月[げつ]ほどかかります。",
      fr: "Même quand le champignon est éliminé, l'ancien ongle abîmé ne redevient pas transparent. Il faut laisser une nouvelle tuile saine pousser depuis la base : le signe de succès est cette bande claire à la racine, et un renouvellement complet prend 12 à 18 mois.",
    },
  },
  {
    ch: "care", art: "ft_dry",
    t: {
      en: "10. Break the sauna: dry toes, fresh socks, rotated shoes",
      "zh-TW": "10. 拆掉三溫暖：擦乾趾縫、透氣襪、鞋子輪流穿",
      id: "10. Hancurkan suasananya: keringin sela jari, kaus kaki bersih, ganti sepatu",
      ja: "10. サウナをなくす：指[ゆび]の間[あいだ]を乾[かわ]かし、靴[くつ]を休[やす]ませる",
      fr: "10. Casser le sauna : sécher, chaussettes propres, alterner les chaussures",
    },
    x: {
      en: "Fungus hates dry air. After every shower, dry carefully between your toes with a clean towel or cool hair dryer. Wear breathable socks and change them daily—or sooner if they get sweaty. Rotate at least two pairs of shoes so each pair dries for 24 to 48 hours, and sprinkle antifungal powder inside if your feet sweat a lot.",
      "zh-TW": "黴菌最怕乾燥通風。洗完澡務必用乾淨毛巾把每一道腳趾縫擦乾，或用吹風機冷風吹乾。每天換穿透氣棉襪或吸濕排汗襪，流汗多就多換一雙。準備至少兩雙鞋輪流穿，讓每雙鞋徹底風乾 24 到 48 小時，容易流腳汗的人也可搭配抗黴菌鞋粉。",
      id: "Jamur benci udara kering. Habis mandi, lap sela jari kaki sampai benar-benar kering pakai handuk bersih atau angin dingin hair dryer. Pakai kaus kaki yang adem dan ganti tiap hari. Putar minimal dua pasang sepatu biar tiap sepatu kering 24 sampai 48 jam, dan pakai bedak antijamur kalau kaki gampang berkeringat.",
      ja: "カビは乾[かわ]いた空気[くうき]が苦手[にがて]です。お風呂[ふろ]のあと、指[ゆび]の間[あいだ]までしっかり拭[ふ]いて乾[かわ]かします。通気性[つうきせい]のよい靴下[くつした]を毎日[まいにち]替[か]え、靴[くつ]は2足[そく]以上[いじょう]を交代[こうたい]ではいて24〜48時間[じかん]乾[かわ]かしましょう。",
      fr: "Les champignons détestent l'air sec. Après chaque douche, séchez bien entre les orteils. Portez des chaussettes respirantes changées chaque jour. Alternez au moins deux paires de chaussures pour les laisser sécher 24 à 48 heures, et utilisez une poudre antifongique si besoin.",
    },
  },
  {
    ch: "care", art: "ft_home",
    t: {
      en: "11. Public floors and family habits",
      "zh-TW": "11. 公共場所與居家好習慣：拖鞋、指甲剪不共用",
      id: "11. Kebiasaan di tempat umum dan di rumah",
      ja: "11. 公共[こうきょう]の場[ば]と家[いえ]での習慣[しゅうかん]",
      fr: "11. Lieux publics et bonnes habitudes à la maison",
    },
    x: {
      en: "Always wear waterproof slippers in public showers, pools, and gym locker rooms. At home, never share nail clippers, towels, or indoor slippers—and keep separate clippers for healthy and infected nails. Wash socks in hot water or dry them in bright sunlight, and encourage family members with foot fungus to treat it at the same time.",
      "zh-TW": "到泳池、溫泉或健身房淋浴間一定要穿防水拖鞋。在家裡，毛巾、拖鞋和指甲剪千萬不要共用，健康指甲和灰指甲最好也分開剪。襪子用溫熱水洗淨或拿到大太陽下曬乾，更重要的是，全家有香港腳的人一起治療，才能真正斷根。",
      id: "Selalu pakai sandal tahan air di kamar mandi umum, kolam renang, dan ruang ganti gym. Di rumah, jangan berbagi gunting kuku, handuk, atau sandal—bahkan bedain gunting buat kuku sehat dan kuku berjamur. Cuci kaus kaki pakai air panas atau jemur di matahari, dan ajak anggota keluarga yang kena buat berobat barengan.",
      ja: "プールやジムのシャワー室[しつ]では、必[かなら]ずサンダルをはきます。家[いえ]でも爪切[つめき]り、タオル、スリッパは分[わ]け合[あ]わず、靴下[くつした]はお湯[ゆ]で洗[あら]うか太陽[たいよう]で乾[かわ]かしましょう。家族[かぞく]に水虫[みずむし]の人[ひと]がいれば、一緒[いっしょ]に治療[ちりょう]します。",
      fr: "Portez toujours des sandales aux douches publiques, piscines et vestiaires. À la maison, ne partagez ni coupe-ongles, ni serviettes, ni chaussons. Lavez les chaussettes à chaud ou séchez-les au soleil, et traitez toute la famille en même temps si besoin.",
    },
  },
  {
    ch: "care", art: "ft_sugar",
    t: {
      en: "12. Blood sugar, daily foot checks, and red flags",
      "zh-TW": "12. 血糖與足部照護：每天看一眼，小心細菌感染",
      id: "12. Gula darah, cek kaki tiap hari, dan tanda bahaya",
      ja: "12. 血糖[けっとう]と足[あし]のチェック：赤[あか]みや腫[は]れに注意[ちゅうい]",
      fr: "12. Glycémie, examen quotidien des pieds et signes d'alerte",
    },
    x: {
      en: "Higher blood sugar makes skin infections easier to catch and slower to heal. Cracked, peeling skin between the toes can let bacteria slip in and trigger a painful leg infection called cellulitis. Make a habit of checking your feet and toe webs daily, and see a dermatologist or doctor promptly if you notice deep cracks, spreading redness, warmth, swelling, or pus.",
      "zh-TW": "血糖偏高會讓皮膚更容易感染黴菌，傷口也癒合得比較慢。腳趾縫裂開的小傷口，更可能讓細菌趁虛而入，引發紅腫發熱的蜂窩性組織炎。養成每天花十秒看看腳底與趾縫的習慣；若出現深裂口、紅腫擴大、發熱、疼痛或流膿，請盡快看皮膚科或醫師。",
      id: "Gula darah yang lebih tinggi bikin infeksi kulit lebih gampang datang dan sembuhnya lebih lama. Kulit pecah di sela jari juga bisa jadi pintu masuk bakteri sampai bikin infeksi bengkak merah yang disebut selulitis. Biasain cek kaki dan sela jari tiap hari, lalu cepat ke dokter kulit kalau ada luka retak, merah melebar, hangat, bengkak, atau bernanah.",
      ja: "血糖[けっとう]が高[たか]めだと、足[あし]の感染[かんせん]が起[お]こりやすく、治[なお]りも遅[おそ]くなります。指[ゆび]の間[あいだ]のひび割[わ]れから細菌[さいきん]が入[はい]ると、足[あし]が赤[あか]く腫[は]れることもあります。毎日[まいにち]足[あし]を見[み]る習慣[しゅうかん]をつけ、赤[あか]み・熱[ねつ]・腫[は]れ・痛[いた]みがあれば早[はや]めに皮膚科[ひふか]へ行[い]きましょう。",
      fr: "Une glycémie élevée favorise les infections des pieds et ralentit la cicatrisation. Des fissures entre les orteils peuvent laisser entrer des bactéries et causer une infection chaude et gonflée (cellulite). Inspectez vos pieds chaque jour et consultez vite en cas de fissure, rougeur, chaleur, gonflement ou pus.",
    },
  },
];
