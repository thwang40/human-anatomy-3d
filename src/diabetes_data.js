// Diabetes & Prediabetes: 12-step educational explainer across 4 chapters (5 languages).
// Grounded in ADA / CDC / Mayo Clinic guidelines.
// zh-TW: warm, plain everyday Taiwanese Mandarin for non-medical readers.
// en: natural, idiomatic B2–C1 health English. *term* = inline emphasis; [ふりがな] = Japanese ruby.

export const DM_UI = {
  open: {
    en: "Diabetes & Prediabetes",
    "zh-TW": "糖尿病與前期",
    id: "Diabetes & Pradiabetes",
    ja: "糖尿病[とうにょうびょう]と予備群[よびぐん]",
    fr: "Diabète et prédiabète",
  },
  title: {
    en: "Diabetes & Prediabetes",
    "zh-TW": "糖尿病與前期",
    id: "Diabetes & Pradiabetes",
    ja: "糖尿病[とうにょうびょう]と予備群[よびぐん]",
    fr: "Diabète et prédiabète",
  },
  chapters: {
    mech: {
      en: "How it works",
      "zh-TW": "血糖怎麼運作",
      id: "Cara kerja",
      ja: "血糖[けっとう]とインスリン",
      fr: "Mécanisme",
    },
    pre: {
      en: "Prediabetes",
      "zh-TW": "前期怎麼來的",
      id: "Pradiabetes",
      ja: "予備群[よびぐん]と抵抗性[ていこうせい]",
      fr: "Prédiabète",
    },
    rev: {
      en: "Reversing it",
      "zh-TW": "怎麼逆轉",
      id: "Cara membalikkan",
      ja: "改善[かいぜん]のカギ",
      fr: "Inverser",
    },
    t2: {
      en: "Type 2 & care",
      "zh-TW": "風險與追蹤",
      id: "Tipe 2 & pantau",
      ja: "2型[がた]とケア",
      fr: "Type 2 et suivi",
    },
  },
  play: { en: "Play all", "zh-TW": "連續播放", id: "Putar semua", ja: "連続[れんぞく]再生[さいせい]", fr: "Tout lire" },
  pause: { en: "Pause", "zh-TW": "暫停", id: "Jeda", ja: "一時[いちじ]停止[ていし]", fr: "Pause" },
  prev: { en: "Previous", "zh-TW": "上一步", id: "Sebelumnya", ja: "前[まえ]へ", fr: "Précédent" },
  next: { en: "Next", "zh-TW": "下一步", id: "Berikutnya", ja: "次[つぎ]へ", fr: "Suivant" },
  listen: { en: "Listen to this step", "zh-TW": "聽這一步", id: "Dengar langkah ini", ja: "このステップを聞[き]く", fr: "Écouter cette étape" },
  close: { en: "Close", "zh-TW": "關閉", id: "Tutup", ja: "閉[と]じる", fr: "Fermer" },
  show3d: { en: "See 3D organs", "zh-TW": "看 3D 器官", id: "Lihat organ 3D", ja: "3D臓器[ぞうき]を見[み]る", fr: "Voir les organes 3D" },
  hide3d: { en: "Back to diagram", "zh-TW": "回圖解", id: "Kembali ke diagram", ja: "図解[ずかい]に戻[もど]る", fr: "Retour au schéma" },
};

export const DM_STEPS = [
  // Chapter 1: How Blood Sugar & Insulin Work
  {
    id: "s01", ch: "mech", art: "absorb",
    t: {
      en: "1. Food turns into blood sugar",
      "zh-TW": "1. 吃下澱粉，血糖自然上升",
      id: "1. Pencernaan dan naiknya gula darah",
      ja: "1. 消化[しょうか]と血糖値[けっとうち]の上昇[じょうしょう]",
      fr: "1. Digestion et hausse de la glycémie",
    },
    x: {
      en: "When you eat rice, bread, or sweets, your stomach and *small intestine* break those carbs down into *glucose*—the body’s main fuel. That sugar moves into your bloodstream, so your blood sugar naturally climbs after a meal.",
      "zh-TW": "吃下白飯、麵條或甜食後，胃和*小腸*會把它們消化成身體最主要的燃料，也就是*葡萄糖*。這些糖分進入血液裡，所以剛吃完飯時，血糖自然會跟著升高。",
      id: "Waktu kita makan karbohidrat, lambung dan *usus halus* memecahnya jadi *glukosa*. Glukosa masuk ke aliran darah lewat dinding usus, jadi gula darah memang naik habis makan.",
      ja: "ごはんやパンなどの炭水化物[たんすいかぶつ]を食[た]べると、胃[い]と*小腸[しょうちょう]*で*ブドウ糖[とう]*に分解[ぶんかい]されます。ブドウ糖[とう]が血液[けつえき]に入[はい]るので、食後[しょくご]は血糖値[けっとうち]が上[あ]がります。",
      fr: "Lorsque vous mangez des glucides, l’estomac et l’*intestin grêle* les décomposent en *glucose*. Le glucose passe dans le sang, ce qui fait naturellement monter la glycémie après le repas.",
    },
  },
  {
    id: "s02", ch: "mech", art: "insulin",
    t: {
      en: "2. The pancreas sends out insulin",
      "zh-TW": "2. 胰臟派出「鑰匙」胰島素",
      id: "2. Sel beta pankreas melepas insulin",
      ja: "2. 膵臓[すいぞう]のβ細胞[さいぼう]がインスリンを出[だ]す",
      fr: "2. Les cellules β du pancréas libèrent l’insuline",
    },
    x: {
      en: "Tucked behind your stomach, the *pancreas* spots that rise right away. Its insulin-making cells release *insulin* into the blood—think of it as a key that unlocks your cells so sugar can move in.",
      "zh-TW": "躲在胃後面的*胰臟*一發現血糖升高，就會立刻派出*胰島素*。你可以把胰島素想成一把鑰匙，專門幫血液裡的糖打開細胞的大門。",
      id: "Di belakang lambung, *pankreas* langsung menangkap naiknya gula darah. *Sel β* di pankreas melepas *insulin*, hormon yang kerja kayak kunci biar gula bisa masuk ke dalam sel.",
      ja: "胃[い]のうしろにある*膵臓[すいぞう]*が、血糖値[けっとうち]の上昇[じょうしょう]に気[き]づきます。膵臓[すいぞう]の*β細胞[さいぼう]*から*インスリン*が出[で]て、細胞[さいぼう]のドアを開[あ]ける「カギ」の役目[やくめ]をします。",
      fr: "Situé derrière l’estomac, le *pancréas* détecte cette hausse. Ses *cellules β* libèrent de l’*insuline*, une hormone qui agit comme une clé pour faire entrer le sucre dans les cellules.",
    },
  },
  {
    id: "s03", ch: "mech", art: "store",
    t: {
      en: "3. Muscles & liver soak up the fuel",
      "zh-TW": "3. 肌肉用掉能量，肝臟存起來備用",
      id: "3. Otot dan hati menyimpan energi",
      ja: "3. 筋肉[きんにく]と肝臓[かんぞう]がエネルギーをためる",
      fr: "3. Les muscles et le foie stockent l’énergie",
    },
    x: {
      en: "Once insulin unlocks the doors on *muscle cells*, glucose flows inside to power your body. Your *liver* also tucks away extra sugar as a backup reserve, bringing blood sugar smoothly back down to a steady baseline.",
      "zh-TW": "鑰匙打開門後，*肌肉細胞*會把糖吸進去當力氣用；用不完的糖，*肝臟*會先存起來當備用糧食。這樣一來，血液裡的糖就會平穩降回正常水準。",
      id: "Insulin membuka pintu *GLUT4* di sel otot dan lemak biar glukosa masuk jadi tenaga. Di waktu yang sama, *hati* menyimpan sisa gula jadi *glikogen*, sehingga gula darah turun lagi dengan stabil.",
      ja: "インスリンが筋肉[きんにく]や脂肪[しぼう]の*GLUT4*という通[とお]り道[みち]を開[あ]け、糖[とう]をエネルギーとして取[と]り込[こ]みます。*肝臓[かんぞう]*も余[あま]った糖[とう]を*グリコーゲン*としてためて、血糖値[けっとうち]を落[お]ち着[つ]かせます。",
      fr: "L’insuline ouvre les canaux *GLUT4* des muscles et du tissu adipeux pour utiliser le glucose. En parallèle, le *foie* stocke l’excédent en *glycogène*, ramenant la glycémie à la normale.",
    },
  },

  // Chapter 2: Prediabetes & Insulin Resistance
  {
    id: "s04", ch: "pre", art: "resist",
    t: {
      en: "4. Insulin resistance: a jammed lock",
      "zh-TW": "4. 胰島素阻抗：門鎖卡住了",
      id: "4. Resistensi insulin: lubang kunci macet",
      ja: "4. インスリン抵抗性[ていこうせい]：カギ穴[あな]がさびる",
      fr: "4. Insulinorésistance : la serrure se bloque",
    },
    x: {
      en: "In *insulin resistance*—often triggered by *visceral fat* packed around the belly and liver—cells grow sluggish and stop responding well to insulin. The key is right there, yet the lock jams, leaving excess sugar stranded in the bloodstream.",
      "zh-TW": "所謂*胰島素阻抗*，就像是細胞的門鎖卡住了。肚子深處包在肝臟周圍的*內臟脂肪*一多，細胞就變得遲鈍——鑰匙明明還在，門卻開不了，糖分只好一直塞在血管裡。",
      id: "Saat terjadi *resistensi insulin*—yang sering dipicu *lemak perut* di sekitar hati—sel jadi nggak peka lagi sama insulin. Kuncinya ada, tapi lubangnya macet, jadi gula menumpuk di darah.",
      ja: "*インスリン抵抗性[ていこうせい]*が起[お]きると、おなかや肝臓[かんぞう]のまわりの*内臓脂肪[ないぞうしぼう]*などの影響[えいきょう]で、細胞[さいぼう]がインスリンに反応[はんのう]しにくくなります。カギはあるのにドアが開[あ]かず、血液[けつえき]に糖[とう]が残[のこ]ってしまいます。",
      fr: "Dans l’*insulinorésistance*—souvent liée à la *graisse viscérale* autour du foie—les cellules répondent mal à l’insuline. La clé est là, mais la serrure coince et le glucose s’accumule dans le sang.",
    },
  },
  {
    id: "s05", ch: "pre", art: "overwork",
    t: {
      en: "5. The pancreas works overtime",
      "zh-TW": "5. 胰臟拼命加班，空腹血糖開始偏高",
      id: "5. Pankreas kerja keras dan gula puasa naik",
      ja: "5. 膵臓[すいぞう]の無理[むり]と空腹時[くうふくじ]血糖[けっとう]の上昇[じょうしょう]",
      fr: "5. Le pancréas compense en surrégime",
    },
    x: {
      en: "To push sugar past those sticky locks, the pancreas works overtime and pumps out *extra insulin*. At first your numbers look almost normal, yet *fasting glucose* gradually creeps above 100 mg/dL—especially overnight when the liver releases stored sugar.",
      "zh-TW": "為了硬把糖推進卡住的門，胰臟只好拼命加班、分泌*更多胰島素*。一開始血糖看起來還算正常，但久了早上沒吃東西量的*空腹血糖*就會慢慢爬過 100，特別是清晨肝臟釋放糖分時更明顯。",
      id: "Biar gula tetap bisa masuk, pankreas terpaksa memompa *insulin ekstra*. Awalnya gula darah kelihatan hampir normal, tapi pelan-pelan *gula darah puasa* naik di atas 100 mg/dL, apalagi pagi hari saat hati melepas gula.",
      ja: "糖[とう]を無理[むり]やり細胞[さいぼう]へ入[い]れるため、膵臓[すいぞう]は*インスリンを多[おお]く出[だ]し続[つづ]けます*。最初[さいしょ]は目立[めだ]ちませんが、朝[あさ]の*空腹時[くうふくじ]血糖値[けっとうち]*が少しずつ100を超[こ]えてきやすくなります。",
      fr: "Pour forcer l’entrée du glucose, le pancréas sécrète *plus d’insuline*. Au début, la glycémie paraît proche de la normale, mais la *glycémie à jeun* dépasse peu à peu 100 mg/dL, surtout le matin.",
    },
  },
  {
    id: "s06", ch: "pre", art: "numbers",
    t: {
      en: "6. Knowing your key thresholds",
      "zh-TW": "6. 健檢報告的三個關鍵數字",
      id: "6. Cara baca angka hasil cek darah",
      ja: "6. 検査[けんさ]の数値[すうち]の見方[みかた]",
      fr: "6. Lire vos résultats sanguins",
    },
    x: {
      en: "Doctors look at three main thresholds. *Fasting glucose*: under 100 is normal, *100–125* is prediabetes, and 126 or higher is diabetes. *2-hour post-meal test*: under 140 normal, *140–199* prediabetes, 200+ diabetes. *HbA1c* (your 3-month average): under 5.7% normal, *5.7–6.4%* prediabetes, 6.5%+ diabetes.",
      "zh-TW": "看健檢報告抓三個數字就好：*空腹血糖*小於 100 是正常，*100 到 125* 是前期，126 以上是糖尿病。*飯後兩小時血糖*小於 140 正常，*140 到 199* 是前期，200 以上是糖尿病。*糖化血色素 HbA1c* 就像過去兩三個月的平均血糖成績單：小於 5.7% 正常，*5.7 到 6.4%* 是前期，6.5% 以上是糖尿病。",
      id: "Dokter pakai tiga patokan. *Gula darah puasa*: normal <100 mg/dL, pradiabetes *100–125*, diabetes ≥126. *Tes 2 jam (OGTT)*: normal <140, pradiabetes *140–199*, diabetes ≥200. *HbA1c* rata-rata 3 bulan: normal <5,7%, pradiabetes *5,7–6,4%*, diabetes ≥6,5%.",
      ja: "基準[きじゅん]は3つあります。*空腹時[くうふくじ]血糖[けっとう]*は100未満[みまん]が正常[せいじょう]、*100〜125*が予備群[よびぐん]、126以上[いじょう]が糖尿病[とうにょうびょう]。*食後[しょくご]2時間[じかん]*は140未満[みまん]が正常[せいじょう]、*140〜199*が予備群[よびぐん]、200以上[いじょう]が糖尿病[とうにょうびょう]。過去[かこ]2〜3か月[げつ]の平均[へいきん]*HbA1c*は5.7%未満[みまん]が正常[せいじょう]、*5.7〜6.4%*が予備群[よびぐん]、6.5%以上[いじょう]が糖尿病[とうにょうびょう]です。",
      fr: "Trois repères servent au diagnostic. *À jeun* : <100 mg/dL normal, *100–125* prédiabète, ≥126 diabète. *2 h après repas/HGPO* : <140 normal, *140–199* prédiabète, ≥200 diabète. *HbA1c* (moyenne sur 3 mois) : <5,7 % normal, *5,7–6,4 %* prédiabète, ≥6,5 % diabète.",
    },
  },

  // Chapter 3: Reversing Prediabetes
  {
    id: "s07", ch: "rev", art: "order",
    t: {
      en: "7. Meal order & slow-burn carbs",
      "zh-TW": "7. 改變吃飯順序，選升糖慢的食物",
      id: "7. Urutan makan dan pilih karbohidrat GI rendah",
      ja: "7. 食[た]べる順番[じゅんばん]と低[てい]GIの組[く]み合[あ]わせ",
      fr: "7. Ordre du repas et index glycémique bas",
    },
    x: {
      en: "The good news: prediabetes is *reversible*. Start meals with *vegetables and fiber*, follow with *protein*, and save *whole-grain carbs* for last. Pairing fiber with *low-GI* foods slows digestion and noticeably blunts the post-meal sugar spike.",
      "zh-TW": "好消息是，前期糖尿病是*有機會逆轉的*。吃飯時先吃*青菜和菇類*，接著吃*魚、肉、蛋、豆腐*，最後才吃*糙米、燕麥等低 GI 澱粉*（也就是讓血糖升得比較慢的食物）。青菜先墊底，飯後血糖就不會一下衝太高。",
      id: "Pradiabetes itu *bisa dibalikkan*. Mulai makan dari *sayur berserat dulu*, lanjut *protein*, baru *karbohidrat utuh* paling belakang. Serat bikin penyerapan lebih pelan, biar gula darah habis makan nggak langsung melonjak.",
      ja: "予備群[よびぐん]は*生活[せいかつ]習慣[しゅうかん]で戻[もど]せます*。まず*野菜[やさい]やきのこ*、次[つぎ]に*肉[にく]や魚[さかな]のたんぱく質[しつ]*、最後[さいご]に*ごはんなどの炭水化物[たんすいかぶつ]*を食[た]べましょう。食物繊維[しょくもつせんい]が食後[しょくご]の急[きゅう]な血糖[けっとう]上昇[じょうしょう]をおさえます。",
      fr: "Le prédiabète est *réversible*. Commencez par les *légumes riches en fibres*, puis les *protéines*, et gardez les *glucides complets* pour la fin. Les fibres ralentissent la digestion et limitent le pic post-repas.",
    },
  },
  {
    id: "s08", ch: "rev", art: "move",
    t: {
      en: "8. Post-meal walks & muscle strength",
      "zh-TW": "8. 飯後散步，讓肌肉直接幫你消耗糖",
      id: "8. Jalan kaki habis makan dan latihan otot",
      ja: "8. 食後[しょくご]の散歩[さんぽ]と筋力[きんりょく]トレーニング",
      fr: "8. Marche après repas et renforcement",
    },
    x: {
      en: "Working muscles open their own sugar-absorbing doors *even without insulin*. A brisk *10–15 minute walk* right after meals pulls glucose straight out of your bloodstream, while twice-weekly *strength training* builds bigger tanks to store it.",
      "zh-TW": "只要肌肉動起來，*就算不用胰島素鑰匙*，也能直接開門把血糖吃掉。飯後去散步或快走 *10 到 15 分鐘*，馬上就能幫血糖降溫；每週再加兩次*肌力訓練*，肌肉變多，存糖的空間就更大。",
      id: "Saat otot bergerak, pintu *GLUT4* bisa kebuka *tanpa butuh insulin*. *Jalan kaki 10–15 menit* habis makan langsung menyedot gula dari darah, dan *latihan otot* rutin bikin tempat simpan gula di tubuh makin besar.",
      ja: "筋肉[きんにく]を動[うご]かすと、*インスリンがなくても*GLUT4が開[ひら]いて糖[とう]を取[と]り込[こ]みます。食後[しょくご]に*10〜15分[ふん]歩[ある]く*だけでも効果的[こうかてき]で、週[しゅう]2回[かい]の*筋トレ*は糖[とう]をためる力[ちから]を高[たか]めます。",
      fr: "Les muscles actifs ouvrent les canaux *GLUT4* *même sans insuline*. Une *marche de 10 à 15 minutes* après le repas fait baisser la glycémie, et le *renforcement musculaire* augmente durablement le stockage du glucose.",
    },
  },
  {
    id: "s09", ch: "rev", art: "sleep",
    t: {
      en: "9. Belly fat, sleep & stress",
      "zh-TW": "9. 減點腰圍、睡飽一點、少吃宵夜",
      id: "9. Kurangi lemak perut, tidur cukup, dan kelola stres",
      ja: "9. 内臓脂肪[ないぞうしぼう]・睡眠[すいみん]・ストレス対策[たいさく]",
      fr: "9. Graisse viscérale, sommeil et stress",
    },
    x: {
      en: "Shedding just *5–7% of your body weight* clears fat from the liver and pancreas, restoring *insulin sensitivity*. Aim for *7–8 hours of sleep* and skip late-night snacks—poor sleep and stress raise stress hormones that drive morning fasting sugar up.",
      "zh-TW": "不用一下瘦很多，只要先減掉 *5% 到 7% 的體重*，把肝臟和肚子裡的內臟脂肪清掉一些，細胞的門鎖就會順很多。晚上睡滿 *7 到 8 小時*、少吃宵夜，才不會因為熬夜和壓力荷爾蒙，讓隔天早上空腹血糖飆高。",
      id: "Turun berat badan *5–7%* aja udah bantu mengurangi lemak di hati dan pankreas biar insulin kerja lancar lagi. Usahakan tidur *7–8 jam* dan jangan makan terlalu malam, karena kurang tidur bikin hormon *kortisol* naik dan gula pagi ikut tinggi.",
      ja: "体重[たいじゅう]を*5〜7%減[へ]らす*だけでも、肝臓[かんぞう]や膵臓[すいぞう]の脂肪[しぼう]が減[へ]ってインスリンが効[き]きやすくなります。*7〜8時間[じかん]の睡眠[すいみん]*と夜食[やしょく]を控[ひか]えることで、朝[あさ]の血糖値[けっとうち]を上[あ]げる*コルチゾール*をおさえられます。",
      fr: "Perdre seulement *5 à 7 % de poids* dégraisse le foie et le pancréas, restaurant la sensibilité à l’insuline. Dormez *7 à 8 heures* et évitez les repas tardifs, car le manque de sommeil et le stress élèvent le *cortisol* matinal.",
    },
  },

  // Chapter 4: Type 2 Progression & Complications
  {
    id: "s10", ch: "t2", art: "t2",
    t: {
      en: "10. When prediabetes turns into Type 2",
      "zh-TW": "10. 如果一直沒調整，會變成第二型糖尿病",
      id: "10. Kalau berlanjut jadi diabetes tipe 2",
      ja: "10. 予備群[よびぐん]から2型[がた]糖尿病[とうにょうびょう]へ",
      fr: "10. Évolution vers le diabète de type 2",
    },
    x: {
      en: "If insulin resistance drags on for years, the overworked pancreas gradually *wears down* and makes less insulin. Blood sugar stays persistently high, eventually bringing classic warning signs: *constant thirst*, *frequent urination*, and *lingering fatigue*.",
      "zh-TW": "如果門鎖卡住的問題拖了好幾年，長期加班的胰臟會慢慢*累壞*、做出來的胰島素越來越少。血糖降不下來，久了就會出現典型警訊：*一直覺得口渴*、*常跑廁所*、還有*容易累、沒精神*。",
      id: "Kalau resistensi insulin dibiarkan bertahun-tahun, *sel β* pankreas bisa kecapekan dan produksi insulinnya turun. Gula darah jadi tinggi terus dan muncul tanda khas: *sering haus*, *sering kencing*, dan gampang *lelah*.",
      ja: "抵抗性[ていこうせい]が長[なが]く続[つづ]くと、疲[つか]れた*β細胞[さいぼう]*のインスリン分泌[ぶんぴつ]が落[お]ちてきます。高血糖[こうけっとう]が続[つづ]くと、*のどの渇[かわ]き*、*トイレが近[ちか]い*、*だるさ*などのサインが出[で]やすくなります。",
      fr: "Si l’insulinorésistance persiste des années, les *cellules β* s’épuisent et produisent moins d’insuline. L’hyperglycémie devient chronique, avec des signes classiques : *soif intense*, *urines fréquentes* et *fatigue*.",
    },
  },
  {
    id: "s11", ch: "t2", art: "comp",
    t: {
      en: "11. Protecting your vessels & organs",
      "zh-TW": "11. 為什麼要趁早穩住？保護血管與器官",
      id: "11. Risiko komplikasi pembuluh darah dan organ",
      ja: "11. 血管[けっかん]と臓器[ぞうき]の合併症[がっぺいしょう]",
      fr: "11. Complications vasculaires et d’organes",
    },
    x: {
      en: "Years of high blood sugar slowly wear down blood vessel walls. Damage to *tiny vessels* affects your *eyes*, *kidneys*, and the *nerves* in your feet, while damage to *major arteries* raises the risk of *heart disease* and *stroke*. Catching it early protects every one of them.",
      "zh-TW": "血液裡的糖如果長期太高，就像讓血管一直泡在糖水裡，慢慢把管壁傷壞。傷到*細血管*會影響*眼睛視力*、*腎臟功能*和手腳的*神經感覺*；傷到*大血管*則會提高*心臟病*和*中風*的風險。越早穩住血糖，就越能把這些器官保護好。",
      id: "Gula darah tinggi bertahun-tahun pelan-pelan melukai dinding pembuluh darah. Kerusakan *pembuluh kecil* mengenai *mata*, *ginjal*, dan *saraf* kaki; *pembuluh besar* menaikkan risiko *jantung* dan *stroke*. Makin cepat dikontrol, makin aman organ-organ ini.",
      ja: "高血糖[こうけっとう]が続[つづ]くと血管[けっかん]が傷[きず]つきます。*細[ほそ]い血管[けっかん]*では*目[め]（網膜[もうまく]）*・*腎臓[じんぞう]*・足[あし]などの*神経[しんけい]*に影響[えいきょう]し、*太[ふと]い血管[けっかん]*では*心臓[しんぞう]*や*脳[のう]*の病気[びょうき]のリスクが上[あ]がります。早[はや]めの対策[たいさく]が守[まも]りになります。",
      fr: "L’excès prolongé de sucre fragilise la paroi des vaisseaux. Les atteintes *microvasculaires* touchent les *yeux (rétine)*, les *reins* et les *nerfs* ; les atteintes *macrovasculaires* augmentent le risque *cardiaque* et d’*AVC*. Agir tôt protège chaque organe.",
    },
  },
  {
    id: "s12", ch: "t2", art: "care",
    t: {
      en: "12. Steady tracking & working with your doctor",
      "zh-TW": "12. 定期記錄與醫師合作",
      id: "12. Pantau rutin dan bantuan dokter",
      ja: "12. 定期[ていき]チェックと医療[いりょう]サポート",
      fr: "12. Suivi régulier et accompagnement médical",
    },
    x: {
      en: "Keep an eye on *fasting and 2-hour post-meal glucose* alongside what you ate and how you slept, and recheck *HbA1c every 3–6 months*. Lifestyle changes come first; if your risk stays high, your doctor can discuss helpful medications like *metformin* or newer options to take the load off your pancreas.",
      "zh-TW": "平常可以記下*空腹和飯後兩小時的血糖*，對照前一晚吃了什麼、睡得好不好，並每 *3 到 6 個月*抽血追蹤一次 *HbA1c*。調整飲食和運動永遠是第一步；如果數值還是偏高，也可以跟醫師討論，適時用藥物幫胰臟分擔壓力。",
      id: "Catat *gula darah puasa dan 2 jam habis makan* bareng pola makan dan tidur, lalu cek *HbA1c tiap 3–6 bulan*. Gaya hidup tetap nomor satu; kalau risikonya masih tinggi, dokter bisa bahas obat seperti *metformin*, *GLP-1*, atau *SGLT2*.",
      ja: "食事[しょくじ]や睡眠[すいみん]といっしょに*空腹時[くうふくじ]・食後[しょくご]の血糖[けっとう]*を記録[きろく]し、*3〜6か月[げつ]ごとにHbA1c*を確認[かくにん]しましょう。基本[きほん]は生活[せいかつ]習慣[しゅうかん]ですが、必要[ひつよう]に応[おう]じて医師[いし]が*メトホルミン*や*GLP-1*、*SGLT2*などの薬[くすり]も検討[けんとう]します。",
      fr: "Suivez la *glycémie à jeun et 2 h après repas* avec vos habitudes, et contrôlez l’*HbA1c tous les 3 à 6 mois*. L’hygiène de vie prime ; si le risque reste élevé, le médecin peut envisager la *metformine*, un *GLP-1* ou un *SGLT2*.",
    },
  },
];
