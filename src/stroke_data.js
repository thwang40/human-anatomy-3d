// Understanding Stroke (認識中風): 12 steps across 4 chapters in 5 languages.
// zh-TW: plain, warm everyday Taiwanese Mandarin with water-pipe & earthquake analogies.
// en: B2-C1 practical health English.
// id: natural everyday spoken Indonesian (nggak, habis, biar, banget; never Anda).
// ja: beginner N5/N4 with furigana on every kanji.
// fr: natural, clear French.

export const STROKE_UI = {
  open: {
    en: "Understanding Stroke",
    "zh-TW": "認識中風",
    id: "Mengenal Stroke",
    ja: "脳卒中[のうそっちゅう]を知[し]る",
    fr: "Comprendre l'AVC",
  },
  title: {
    en: "Understanding Stroke",
    "zh-TW": "認識中風",
    id: "Mengenal Stroke",
    ja: "脳卒中[のうそっちゅう]を知[し]る",
    fr: "Comprendre l'AVC",
  },
  prev: { en: "Prev", "zh-TW": "上一步", id: "Sebelumnya", ja: "前[まえ]へ", fr: "Précédent" },
  next: { en: "Next", "zh-TW": "下一步", id: "Berikutnya", ja: "次[つぎ]へ", fr: "Suivant" },
  play: { en: "Play narration", "zh-TW": "播放語音解說", id: "Putar narasi", ja: "音声[おんせい]を再生[さいせい]", fr: "Lire la narration" },
  pause: { en: "Pause", "zh-TW": "暫停", id: "Jeda", ja: "一時停止[いちじていし]", fr: "Pause" },
  close: { en: "Close", "zh-TW": "關閉", id: "Tutup", ja: "閉[と]じる", fr: "Fermer" },
  show3d: { en: "Focus 3D view", "zh-TW": "放大 3D 畫面", id: "Fokus tampilan 3D", ja: "3Dを大きく", fr: "Agrandir la vue 3D" },
  hide3d: { en: "Show diagram", "zh-TW": "顯示圖解", id: "Tampilkan diagram", ja: "図解[ずかい]を表示[ひょうじ]", fr: "Afficher le schéma" },
  chapters: {
    pipes: { en: "1. Brain's Pipes", "zh-TW": "1. 大腦的水管", id: "1. Pipa Otak", ja: "1. 脳[のう]の血管[けっかん]", fr: "1. Les vaisseaux" },
    signs: { en: "2. Spot the Signs", "zh-TW": "2. 認出中風警訊", id: "2. Kenali Tanda", ja: "2. サインを見[み]抜[ぬ]く", fr: "2. Reconnaître les signes" },
    hospital: { en: "3. Hospital Time", "zh-TW": "3. 醫院黃金時間", id: "3. Waktu Emas RS", ja: "3. 病院[びょういん]での治療[ちりょう]", fr: "3. À l'hôpital" },
    recovery: { en: "4. Rehab & Prevention", "zh-TW": "4. 復健與預防", id: "4. Pemulihan & Cegah", ja: "4. リハビリと予防[よぼう]", fr: "4. Rééducation & prévention" },
  },
};

export const STROKE_STEPS = [
  {
    ch: "pipes", art: "st_pipes",
    t: {
      en: "1. The brain's water pipes: what a stroke is",
      "zh-TW": "1. 大腦的水管：什麼是中風",
      id: "1. Pipa air di otak: apa itu stroke",
      ja: "1. 脳[のう]の血管[けっかん]：脳卒中[のうそっちゅう]とは何[なに]か",
      fr: "1. Les conduits du cerveau : qu'est-ce qu'un AVC",
    },
    x: {
      en: "Your brain runs on nonstop blood flow carried up through the *carotid* arteries in front of the neck and the *vertebral* arteries in back. A *stroke* happens when one of those pipes suddenly blocks or bursts. Without oxygen, brain cells begin to die within minutes, which is why doctors say time is brain.",
      "zh-TW": "大腦像一座永不停電的城市，靠脖子前方的*頸動脈*和後方的*椎動脈*日夜送血。*中風*就是這套水管突然塞住或爆裂。腦細胞只要缺氧幾分鐘就會開始受傷壞死，所以醫師常說「時間就是大腦」。",
      id: "Otak butuh aliran darah terus-menerus lewat *arteri karotis* di depan leher dan *arteri vertebralis* di belakang leher. *Stroke* terjadi waktu salah satu pipa darah ini tiba-tiba mampet atau pecah. Tanpa oksigen, sel otak mulai rusak dalam hitungan menit, makanya dokter bilang waktu itu adalah otak.",
      ja: "脳[のう]は、首[くび]の前[まえ]の*頸動脈[けいどうみゃく]*と後[うし]ろの*椎骨動脈[ついこつどうみゃく]*から、休[やす]みなく血[ち]をもらっています。*脳卒中[のうそっちゅう]*は、この血管[けっかん]が急[きゅう]につまったり破[やぶ]れたりする病気[びょうき]です。酸素[さんそ]が届[とど]かないと、脳[のう]の細胞[さいぼう]は数分[すうふん]で傷[きず]つき始[はじ]めます。",
      fr: "Le cerveau dépend d'un flux sanguin continu amené par les *artères carotides* à l'avant du cou et les *artères vertébrales* à l'arrière. Un *AVC* survient quand l'un de ces conduits se bouche ou éclate soudainement. Sans oxygène, les cellules du cerveau commencent à mourir en quelques minutes : chaque minute compte.",
    },
  },
  {
    ch: "pipes", art: "st_ischemic",
    t: {
      en: "2. Ischemic stroke: the clogged pipe (about 80%)",
      "zh-TW": "2. 缺血性中風：水管塞住了（約占八成）",
      id: "2. Stroke iskemik: pipa mampet (sekitar 80%)",
      ja: "2. 脳梗塞[のうこうそく]：血管[けっかん]がつまるタイプ（約[やく]8割[わり]）",
      fr: "2. L'AVC ischémique : le conduit bouché (environ 80 %)",
    },
    x: {
      en: "About 80% of strokes are *ischemic*, meaning a *blood clot* plugs a brain vessel like a clogged water pipe. Sometimes plaque slowly narrows the pipe and a local clot forms on the spot. Other times an *irregular heartbeat* called AF lets a clot form in the heart and travel straight up into the brain.",
      "zh-TW": "大約八成的中風是*缺血性中風*，就像大腦水管被*血塊*塞住。有時候是血管壁的油垢越積越厚、當場結成血栓；另一種常見情況是心臟*心房顫動*亂跳，血塊在心臟形成後一路沖進腦血管。",
      id: "Sekitar 80% stroke adalah *stroke iskemik*, artinya *gumpalan darah* nyumbat pembuluh otak kayak pipa air mampet. Kadang plak pelan-pelan bikin pipa sempit lalu gumpalan terbentuk di situ. Kadang *detak jantung nggak teratur* atau AF bikin gumpalan di jantung, lalu mengalir naik ke otak.",
      ja: "脳卒中[のうそっちゅう]の約[やく]8割[わり]は、*血栓[けっせん]*が血管[けっかん]をふさぐ*脳梗塞[のうこうそく]*です。血管[けっかん]のよごれがたまってその場[ば]でつまることもあります。また、*心房細動[しんぼうさいどう]*で心臓[しんぞう]にできた血[ち]のかたまりが、脳[のう]へ飛[と]ぶこともあります。",
      fr: "Environ 80 % des AVC sont *ischémiques* : un *caillot sanguin* bouche une artère du cerveau comme un tuyau obstrué. Parfois une plaque rétrécit le conduit et un caillot se forme sur place. D'autres fois, une *fibrillation auriculaire* (AF) crée un caillot dans le cœur qui remonte jusqu'au cerveau.",
    },
  },
  {
    ch: "pipes", art: "st_hemorrhagic",
    t: {
      en: "3. Hemorrhagic stroke: the burst pipe (about 20%)",
      "zh-TW": "3. 出血性中風：水管爆裂了（約占兩成）",
      id: "3. Stroke hemoragik: pipa pecah (sekitar 20%)",
      ja: "3. 脳出血[のうしゅっけつ]：血管[けっかん]が破[やぶ]れるタイプ（約[やく]2割[わり]）",
      fr: "3. L'AVC hémorragique : le conduit qui éclate (environ 20 %)",
    },
    x: {
      en: "About 20% of strokes are *hemorrhagic*, when a weakened vessel bursts and *bleeding* presses on brain tissue. Long-term high blood pressure is the most common cause. It often strikes suddenly with a severe headache, nausea or vomiting, and quick loss of alertness.",
      "zh-TW": "另外約兩成是*出血性中風*，也就是脆弱的腦血管撐不住而爆裂，*出血*壓迫周圍腦組織。最常見的原因就是長期高血壓。發作時常會突然劇烈頭痛、噁心嘔吐，甚至很快就意識變模糊。",
      id: "Sekitar 20% stroke adalah *stroke hemoragik*, waktu pembuluh yang lemah pecah dan *perdarahan* nekan jaringan otak. Penyebab paling sering adalah tekanan darah tinggi yang lama. Gejalanya sering datang mendadak: sakit kepala berat banget, mual atau muntah, dan kesadaran cepat turun.",
      ja: "約[やく]2割[わり]は、弱[よわ]くなった血管[けっかん]が破[やぶ]れて*出血[しゅっけつ]*する*脳出血[のうしゅっけつ]*です。長[なが]い間[あいだ]の高血圧[こうけつあつ]がいちばん多[おお]い原因[げんいん]です。急[きゅう]な強[つよ]い頭痛[ずつう]や吐[は]き気[け]、意識[いしき]の低下[ていか]が起[お]きやすいです。",
      fr: "Environ 20 % des AVC sont *hémorragiques* : un vaisseau fragilisé éclate et le *saignement* comprime le cerveau. L'hypertension prolongée en est la cause la plus fréquente. Il débute souvent brutalement par un mal de tête intense, des vomissements et une baisse rapide de la vigilance.",
    },
  },
  {
    ch: "signs", art: "st_befast",
    t: {
      en: "4. Spot the signs fast: BE-FAST",
      "zh-TW": "4. 搶時間認出中風：BE-FAST 與微笑舉手說你好",
      id: "4. Kenali tanda stroke dengan cepat: BE-FAST",
      ja: "4. サインをすぐに見[み]抜[ぬ]く：BE-FAST",
      fr: "4. Reconnaître vite les signes : BE-FAST",
    },
    x: {
      en: "Remember *BE-FAST*: sudden loss of Balance, Eyes blurred or double vision, Face drooping on one side, Arm weakness or *numbness*, *slurred speech*, and Time to act. In Taiwan, families also remember smile, raise both arms, say hello, note the time, and call 119 right away.",
      "zh-TW": "國際口訣是 *BE-FAST*：平衡不穩、視力突然模糊或複視、嘴角歪斜、單側手腳無力或*發麻*、*口齒不清*，以及把握時間。在台灣更好記的是「微笑、舉手、說你好、記時間、打 119」，只要其中一項突然不對勁，就立刻求助。",
      id: "Ingat *BE-FAST*: hilang keseimbangan mendadak, mata kabur atau berbayang, wajah mencong sebelah, tangan lemah atau *mati rasa*, *bicara pelo*, dan langsung bertindak. Di Taiwan juga ada cara gampang: senyum, angkat kedua tangan, bilang halo, catat waktunya, lalu telepon 119.",
      ja: "*BE-FAST*を覚[おぼ]えましょう。急[きゅう]なふらつき、目[め]のかすみ、顔[かお]のゆがみ、片方[かたほう]の腕[うで]の力[ちから]が入[はい]らない・*しびれ*、*ろれつが回[まわ]らない*、そして時間[じかん]です。一[ひと]つでも急[きゅう]に出[で]たら、すぐ救急車[きゅうきゅうしゃ]を呼[よ]びます。",
      fr: "Retenez *BE-FAST* : perte d'équilibre soudaine, vision floue ou double, visage affaissé d'un côté, faiblesse ou *engourdissement* d'un bras, *parole pâteuse*, et agir sans attendre. À Taïwan, on retient aussi : sourire, lever les bras, dire bonjour, noter l'heure et appeler le 119.",
    },
  },
  {
    ch: "signs", art: "st_tia",
    t: {
      en: "5. Mini-stroke (TIA): the warning tremor before an earthquake",
      "zh-TW": "5. 短暫性腦缺血（TIA）：大地震前的小震動",
      id: "5. Stroke ringan sementara (TIA): gempa kecil sebelum gempa besar",
      ja: "5. 一過性脳虚血発作[いっかせいのうきょけつほっさ]（TIA）：大[おお]きな地震[じしん]の前[まえ]のゆれ",
      fr: "5. L'AIT (mini-AVC) : la secousse qui annonce le séisme",
    },
    x: {
      en: "A *TIA* is a brief blockage whose symptoms clear up within minutes. It feels like a false alarm, yet it works like a warning tremor before a big earthquake. Short-term risk of a major stroke is high, so go to the hospital the very same day even if you feel completely fine again.",
      "zh-TW": "*TIA*（短暫性腦缺血）是腦血管短暫塞住一下又自己通開，症狀可能幾分鐘就消失。別以為沒事了——它就像大地震前的預警小震，短期內發生大中風的風險很高，就算人已經完全恢復，也一定要當天立刻就醫檢查。",
      id: "*TIA* itu sumbatan singkat yang gejalanya hilang lagi dalam beberapa menit. Rasanya kayak nggak kenapa-napa, padahal ini kayak getaran kecil sebelum gempa besar. Risiko stroke berat dalam waktu dekat tinggi banget, jadi tetap harus ke rumah sakit di hari yang sama walaupun sudah terasa normal.",
      ja: "*TIA*は、血管[けっかん]が短[みじか]い時間[じかん]だけつまって、数分[すうふん]で症状[しょうじょう]が消[き]える発作[ほっさ]です。治[なお]ったように見[み]えても、大[おお]きな地震[じしん]の前[まえ]のゆれのような警告[けいこく]です。近[ちか]いうちに大[おお]きな脳卒中[のうそっちゅう]が起[お]きやすいので、その日[ひ]のうちに病院[びょういん]へ行[い]きましょう。",
      fr: "Un *AIT* est une obstruction brève dont les signes disparaissent en quelques minutes. On croit à une fausse alerte, mais c'est comme une secousse avant un séisme. Le risque d'AVC grave à court terme est élevé : consultez à l'hôpital le jour même, même si tout semble revenu à la normale.",
    },
  },
  {
    ch: "signs", art: "st_119",
    t: {
      en: "6. What to do right now: call 119, do not wait",
      "zh-TW": "6. 現場該怎麼做：打 119、記時間、不要等",
      id: "6. Apa yang harus dilakukan sekarang: telepon 119, jangan tunggu",
      ja: "6. その場[ば]ですること：救急車[きゅうきゅうしゃ]を呼[よ]んで待[ま]たない",
      fr: "6. Que faire tout de suite : appeler le 119, ne pas attendre",
    },
    x: {
      en: "Call 119 instead of driving yourself or waiting to see if it passes. Write down the exact time symptoms started, or the last time the person was seen normal. Give no food, water, or pills, turn them on their side if vomiting, and let paramedics take them to a stroke-capable hospital.",
      "zh-TW": "請立刻打 119，千萬不要自己開車，也不要想「先睡一下看會不會好」。記下症狀開始的時間，或最後一次看起來正常的時間。不要餵水、餵食物或自行吃藥；若嘔吐請讓對方側躺，交由救護車直接送到能緊急處置中風的醫院。",
      id: "Langsung telepon 119, jangan nyetir sendiri atau nunggu gejalanya hilang. Catat jam persis gejala mulai, atau terakhir kali orangnya kelihatan normal. Jangan kasih makan, minum, atau obat apa pun, miringkan badannya kalau muntah, biar ambulans bawa ke rumah sakit yang siap tangani stroke.",
      ja: "自分[じぶん]で運転[うんてん]したり様子[ようす]を見[み]たりせず、すぐ救急車[きゅうきゅうしゃ]を呼[よ]びます。症状[しょうじょう]が出[で]た時間[じかん]、または最後[さいご]に元気[げんき]だった時間[じかん]をメモしましょう。水[みず]や食[た]べ物[もの]、薬[くすり]は飲[の]ませず、吐[は]くときは横[よこ]に向[む]けます。",
      fr: "Appelez le 119 au lieu de conduire vous-même ou d'attendre que cela passe. Notez l'heure exacte du début des signes, ou la dernière fois où la personne allait bien. Ne donnez ni eau, ni nourriture, ni médicament ; placez-la sur le côté si elle vomit, vers un hôpital équipé pour l'AVC.",
    },
  },
  {
    ch: "hospital", art: "st_ct",
    t: {
      en: "7. First step at the ER: CT scan to rule out bleeding",
      "zh-TW": "7. 進急診第一步：先照電腦斷層（CT）排除出血",
      id: "7. Langkah pertama di IGD: CT scan dulu buat cek ada perdarahan nggak",
      ja: "7. 病院[びょういん]での最初[さいしょ]の検査[けんさ]：まずCTで出血[しゅっけつ]を確認[かくにん]",
      fr: "7. Premier réflexe aux urgences : le scanner CT pour écarter un saignement",
    },
    x: {
      en: "In the emergency room, doctors do a fast *CT* scan of the head first. Clogged and burst pipes look similar from the outside, yet clot-busting medicine would worsen a bleed. Once bleeding is ruled out, an *MRI* or vessel scan can pinpoint the exact blocked artery.",
      "zh-TW": "一到急診，醫師會先做快速的頭部 *CT* 檢查。塞住和爆裂從外表很難分，但出血絕對不能打溶血栓藥物，否則會越流越嚴重。確認沒有出血後，醫師會再視情況安排 *MRI* 或腦血管攝影，找出真正塞住的那一條血管。",
      id: "Di IGD, dokter langsung lakukan *CT* kepala dulu. Pipa mampet dan pipa pecah kelihatan mirip dari luar, tapi obat penghancur gumpalan bikin perdarahan makin parah. Habis dipastikan nggak ada perdarahan, *MRI* atau foto pembuluh darah bantu cari pipa mana yang tersumbat.",
      ja: "救急[きゅうきゅう]に着[つ]いたら、まず頭[あたま]の*CT*検査[けんさ]をします。つまりと出血[しゅっけつ]は外[そと]から見分[みわ]けにくく、出血[しゅっけつ]に血[ち]を溶[と]かす薬[くすり]は使[つか]えないためです。出血[しゅっけつ]がないと分[わ]かれば、*MRI*などでつまった血管[けっかん]を詳[くわ]しく見[み]ます。",
      fr: "Aux urgences, on réalise d'abord un *scanner CT* rapide de la tête. Conduit bouché et conduit éclaté se ressemblent de l'extérieur, mais un médicament contre les caillots aggraverait un saignement. Une fois l'hémorragie écartée, une *IRM* ou une imagerie des artères localise le blocage.",
    },
  },
  {
    ch: "hospital", art: "st_tpa",
    t: {
      en: "8. IV clot-busting medicine: the 4.5-hour window",
      "zh-TW": "8. 靜脈血栓溶解劑（tPA）：黃金 4.5 小時",
      id: "8. Obat infus penghancur gumpalan: batas waktu 4,5 jam",
      ja: "8. 点滴[てんてき]で血[ち]のかたまりを溶[と]かす薬[くすり]：4.5時間[じかん]以内[いない]",
      fr: "8. Le médicament intraveineux contre le caillot : la fenêtre de 4,5 heures",
    },
    x: {
      en: "For an ischemic stroke, doctors may give an IV clot-busting drug called *tPA* within 4.5 hours of symptom onset, or of the last time the person was known well. It works like a drain cleaner dissolving the plug. The earlier it starts, the better the chance of walking away with less disability.",
      "zh-TW": "確認是缺血性中風且符合條件時，醫師可在發病或最後正常時間的 4.5 小時內，施打靜脈血栓溶解劑 *tPA*，就像幫塞住的水管通樂、把血塊溶開。這不是「有在時間內就好」，而是越早打、救回的腦細胞越多。",
      id: "Untuk stroke iskemik yang memenuhi syarat, dokter bisa kasih obat infus penghancur gumpalan bernama *tPA* dalam 4,5 jam sejak gejala mulai, atau sejak terakhir kali kelihatan normal. Kerjanya kayak pembersih pipa yang larutin sumbatan. Makin cepat dimulai, makin besar peluang pulih dengan lebih baik.",
      ja: "脳梗塞[のうこうそく]では、症状[しょうじょう]が出[で]てから、または最後[さいご]に元気[げんき]だった時間[じかん]から4.5時間[じかん]以内[いない]に、*tPA*という点滴[てんてき]を使[つか]うことがあります。つまった血[ち]のかたまりを溶[と]かす薬[くすり]で、早[はや]いほど回復[かいふく]しやすくなります。",
      fr: "Pour un AVC ischémique, un traitement intraveineux appelé *tPA* peut être administré dans les 4,5 heures suivant le début des signes ou la dernière heure normale connue. Il agit comme un déboucheur qui dissout le caillot. Plus il est commencé tôt, meilleures sont les chances de récupération.",
    },
  },
  {
    ch: "hospital", art: "st_clot",
    t: {
      en: "9. Catheter clot removal (6–24 hours) and bleed care",
      "zh-TW": "9. 動脈取栓（6 到 24 小時）與出血性中風處理",
      id: "9. Ambil gumpalan pakai kateter (6–24 jam) dan penanganan perdarahan",
      ja: "9. カテーテルで血[ち]のかたまりを取[と]る治療[ちりょう]と、出血[しゅっけつ]のケア",
      fr: "9. Retrait du caillot par cathéter (6–24 h) et soin des saignements",
    },
    x: {
      en: "If a large brain artery is blocked, specialists can thread a tiny catheter from the groin or wrist to pull the clot out—usually within 6 hours, and up to 24 hours in selected patients with salvageable brain tissue. For hemorrhagic stroke, care focuses on lowering blood pressure carefully and surgery when needed to relieve pressure.",
      "zh-TW": "如果是大條腦血管塞住，醫師能從鼠蹊部或手腕伸入細導管，直接把血塊「拉出來」——通常在 6 小時內，經影像評估仍有可救腦組織者，最長可延至 24 小時。若是出血性中風，重點則是嚴格控制血壓，必要時以手術減壓止血。",
      id: "Kalau pipa otak yang besar tersumbat, dokter bisa masukin selang tipis lewat pangkal paha atau pergelangan tangan buat tarik gumpalannya keluar—biasanya dalam 6 jam, dan bisa sampai 24 jam pada pasien tertentu. Untuk stroke perdarahan, fokusnya turunin tekanan darah dengan hati-hati dan operasi bila perlu buat kurangin tekanan.",
      ja: "太[ふと]い脳[のう]の血管[けっかん]がつまったときは、細[ほそ]い管[くだ]で血[ち]のかたまりを取[と]り出[だ]すことがあります。多[おお]くは6時間[じかん]以内[いない]で、条件[じょうけん]が合[あ]えば24時間[じかん]まで選[えら]べます。出血[しゅっけつ]では血圧[けつあつ]を下[さ]げ、必要[ひつよう]なら手術[しゅじゅつ]をします。",
      fr: "Si une grosse artère est bouchée, un spécialiste peut guider un fin cathéter pour retirer le caillot, souvent dans les 6 heures et jusqu'à 24 heures chez certains patients sélectionnés. En cas d'hémorragie, on contrôle la tension artérielle avec soin et on opère si nécessaire pour réduire la pression.",
    },
  },
  {
    ch: "recovery", art: "st_rehab",
    t: {
      en: "10. Early rehabilitation: helping the brain rewire",
      "zh-TW": "10. 把握復健黃金期：讓大腦重新接線",
      id: "10. Rehabilitasi sejak dini: bantu otak bikin jalur baru",
      ja: "10. 早[はや]めのリハビリ：脳[のう]が新[あたら]しい道[みち]をつくる",
      fr: "10. Rééducation précoce : aider le cerveau à se recâbler",
    },
    x: {
      en: "Once medical care is stable, early *rehabilitation*—physical, occupational, and speech therapy—helps with weakness, *paralysis*, swallowing, and speaking. The first 3 to 6 months are the fastest recovery window. Repeated practice teaches healthy parts of the brain to build new pathways around the injured area.",
      "zh-TW": "病情一穩定就展開*復健*效果最好，包含物理治療、職能治療與語言吞嚥治療，幫助改善無力、*癱瘓*與說話困難。前 3 到 6 個月是進步最快的黃金期；反覆練習能讓健康的大腦區域「重新接線」，接手原本的工作。",
      id: "Begitu kondisi stabil, *rehabilitasi* sejak dini—fisioterapi, terapi aktivitas harian, dan terapi wicara—bantu atasi lemah, *kelumpuhan*, menelan, dan bicara. Tiga sampai enam bulan pertama adalah masa pulih paling cepat. Latihan rutin bantu bagian otak yang sehat bikin jalur baru buat gantiin area yang rusak.",
      ja: "状態[じょうたい]が落[お]ち着[つ]いたら、早[はや]めに*リハビリ*を始[はじ]めます。歩[ある]く練習[れんしゅう]、生活[せいかつ]の動作[どうさ]、ことばや飲[の]み込[こ]みの練習[れんしゅう]で、*まひ*などの回復[かいふく]を助[たす]けます。最初[さいしょ]の3〜6か月[げつ]がいちばん伸[の]びやすい時期[じき]で、繰[く]り返[かえ]すことで脳[のう]に新[あたら]しい道[みち]ができます。",
      fr: "Dès que l'état est stable, une *rééducation* précoce — kinésithérapie, ergothérapie et orthophonie — aide contre la faiblesse, la *paralysie* et les troubles de la parole. Les 3 à 6 premiers mois offrent les progrès les plus rapides : la pratique répétée aide le cerveau sain à créer de nouvelles connexions.",
    },
  },
  {
    ch: "recovery", art: "st_risks",
    t: {
      en: "11. The stroke risk scoreboard—and checking your pulse",
      "zh-TW": "11. 中風風險計分板：三高、心房顫動與把脈",
      id: "11. Daftar faktor risiko stroke—dan cara cek denyut nadi",
      ja: "11. 脳卒中[のうそっちゅう]のリスクと、脈[みゃく]のチェック",
      fr: "11. Le tableau des risques d'AVC — et vérifier son pouls",
    },
    x: {
      en: "High blood pressure is the single biggest stroke risk. Elevated blood sugar—including prediabetes and diabetes—and high LDL gradually stiffen and narrow brain pipes. *Irregular heartbeat* (AF), smoking, heavy drinking, excess weight, and sitting all day add more risk. Touch your wrist pulse now and then: if the beat feels uneven or skipping, ask a doctor for an ECG.",
      "zh-TW": "高血壓是中風頭號元凶；血糖偏高（包含糖尿病前期與糖尿病）和偏高的低密度膽固醇，會慢慢把腦血管磨得又硬又窄。*心房顫動*、抽菸、過量飲酒、肥胖與久坐也會疊加風險。平常可以摸摸手腕脈搏，如果跳起來忽快忽慢、漏拍，記得請醫師做心電圖檢查。",
      id: "Tekanan darah tinggi adalah faktor risiko terbesar untuk stroke. Gula darah tinggi—termasuk pradiabetes dan diabetes—serta LDL tinggi pelan-pelan bikin pipa otak kaku dan sempit. *Detak jantung nggak teratur* atau AF, merokok, minum alkohol berat, berat badan berlebih, dan jarang gerak juga nambah risiko. Sesekali raba nadi di pergelangan tangan: kalau iramanya lompat-lompat, minta dokter cek rekam jantung.",
      ja: "高血圧[こうけつあつ]は脳卒中[のうそっちゅう]のいちばん大[おお]きな原因[げんいん]です。血糖[けっとう]が高[たか]め（糖尿病[とうにょうびょう]や予備軍[よびぐん]）や高[たか]いLDLも、血管[けっかん]を少しずつ傷[きず]つけます。*不整脈[ふせいみゃく]*、たばこ、お酒[さけ]の飲[の]みすぎ、運動不足[うんどうぶそく]もリスクです。手首[てくび]の脈[みゃく]が乱[みだ]れていたら、医師[いし]に相談[そうだん]しましょう。",
      fr: "L'hypertension est le premier facteur de risque d'AVC. Une glycémie élevée — diabète comme prédiabète — et un LDL haut rétrécissent peu à peu les artères. La *fibrillation auriculaire*, le tabac, l'alcool en excès, le surpoids et la sédentarité s'y ajoutent. Palpez parfois votre pouls au poignet : s'il est irrégulier, demandez un ECG au médecin.",
    },
  },
  {
    ch: "recovery", art: "st_prevent",
    t: {
      en: "12. Daily prevention: protect your pipes for life",
      "zh-TW": "12. 日常預防再中風：每天顧好大腦水管",
      id: "12. Pencegahan harian: jaga pipa otak setiap hari",
      ja: "12. 毎日[まいにち]の予防[よぼう]：脳[のう]の血管[けっかん]を守[まも]る習慣[しゅうかん]",
      fr: "12. Prévention au quotidien : protéger ses vaisseaux chaque jour",
    },
    x: {
      en: "Most strokes are preventable. Keep blood pressure under 130/80, steady your blood sugar and LDL, and take prescribed AF blood thinners or other medicines without stopping on your own. Eat less salt, aim for 150 minutes of brisk movement a week, guard your sleep and weight, and keep warm on cold mornings when blood pressure spikes.",
      "zh-TW": "絕大多數中風都能提前*預防*。把血壓穩在 130/80 以下、顧好血糖與 LDL，有心房顫動時依醫囑服抗凝血藥，千萬不要自己停藥。平常少鹽、每週累積約 150 分鐘中等強度運動、維持體重與睡眠，天冷清晨起床更要先保暖，避免血壓突然飆高。",
      id: "Sebagian besar stroke bisa *dicegah*. Jaga tekanan darah di bawah 130/80, atur gula darah dan LDL, dan minum obat AF atau obat rutin sesuai resep dokter—jangan pernah berhenti sendiri. Kurangi garam, gerak aktif sekitar 150 menit seminggu, jaga berat badan dan tidur, lalu pakai baju hangat waktu pagi yang dingin biar tekanan darah nggak lonjak.",
      ja: "多[おお]くの脳卒中[のうそっちゅう]は*予防[よぼう]*できます。血圧[けつあつ]は130/80未満[みまん]を目安[めやす]にし、血糖[けっとう]やLDLを整[ととの]え、処方[しょほう]された薬[くすり]は勝手[かって]にやめないことが大切[たいせつ]です。塩分[えんぶん]を控[ひか]え、週[しゅう]150分[ふん]ほど動[うご]き、睡眠[すいみん]と体重[たいじゅう]を守[まも]り、寒[さむ]い朝[あさ]は体[からだ]を温[あたた]めましょう。",
      fr: "La plupart des AVC peuvent être *évités*. Gardez la tension sous 130/80, équilibrez glycémie et LDL, et suivez les traitements prescrits — notamment les anticoagulants pour l'AF — sans jamais les arrêter seul. Réduisez le sel, bougez 150 minutes par semaine, soignez poids et sommeil, et couvrez-vous bien les matins froids.",
    },
  },
];
