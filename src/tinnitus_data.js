// Understanding Tinnitus: 4 chapters, 12 steps, 5 languages (en, zh-TW, id, ja, fr).
// Grounded in AAO-HNS Clinical Practice Guideline: Tinnitus, NHS, and Taiwan ENT patient guidance.

export const TINNITUS_UI = {
  open: {
    en: "Understanding Tinnitus",
    "zh-TW": "認識耳鳴",
    id: "Mengenal Tinitus",
    ja: "耳鳴[みみな]りを知[し]ろう",
    fr: "Comprendre les acouphènes",
  },
  title: {
    en: "Understanding Tinnitus",
    "zh-TW": "認識耳鳴",
    id: "Mengenal Tinitus",
    ja: "耳鳴[みみな]りを知[し]ろう",
    fr: "Comprendre les acouphènes",
  },
  play: { en: "Play narration", "zh-TW": "播放語音解說", id: "Putar narasi", ja: "音声[おんせい]を再生[さいせい]", fr: "Lire la narration" },
  pause: { en: "Pause", "zh-TW": "暫停", id: "Jeda", ja: "一時停止[いちじていし]", fr: "Pause" },
  prev: { en: "Prev", "zh-TW": "上一步", id: "Sebelumnya", ja: "前[まえ]へ", fr: "Préc." },
  next: { en: "Next", "zh-TW": "下一步", id: "Berikutnya", ja: "次[つぎ]へ", fr: "Suiv." },
  close: { en: "Close", "zh-TW": "關閉", id: "Tutup", ja: "閉[と]じる", fr: "Fermer" },
  show3d: { en: "Focus 3D view", "zh-TW": "放大 3D 畫面", id: "Fokus tampilan 3D", ja: "3Dを大きく", fr: "Agrandir la vue 3D" },
  hide3d: { en: "Show diagram", "zh-TW": "顯示圖解", id: "Tampilkan diagram", ja: "図解[ずかい]を表示[ひょうじ]", fr: "Afficher le schéma" },
  chapters: {
    sound:  { en: "1. How Sound Reaches the Brain", "zh-TW": "1. 聲音怎麼進到大腦", id: "1. Jalur Suara", ja: "1. 音[おと]の届[とど]き方[かた]", fr: "1. Trajet du son" },
    causes: { en: "2. Common Causes", "zh-TW": "2. 常見原因", id: "2. Penyebab Umum", ja: "2. よくある原因[げんいん]", fr: "2. Causes fréquentes" },
    doctor: { en: "3. When to See a Doctor", "zh-TW": "3. 什麼時候要趕快看醫生", id: "3. Kapan ke Dokter", ja: "3. 受診[じゅしん]の目安[めやす]", fr: "3. Quand consulter" },
    care:   { en: "4. Living Well & Prevention", "zh-TW": "4. 和耳鳴和平共處與保護聽力", id: "4. Hidup Nyaman & Cegah", ja: "4. 付[つ]き合[あ]い方[かた]と予防[よぼう]", fr: "4. Mieux vivre & prévention" },
  },
};

export const TINNITUS_STEPS = [
  // ---- Ch. 1: How Sound Reaches the Brain ----
  {
    ch: "sound", art: "tn_pathway",
    t: {
      en: "1. How sound travels from your ear to your brain",
      "zh-TW": "1. 聲音怎麼旅行：從外耳一路進到大腦",
      id: "1. Perjalanan suara dari telinga sampai ke otak",
      ja: "1. 音[おと]はどうやって耳[みみ]から脳[のう]へ届[とど]くの？",
      fr: "1. Comment le son voyage de l'oreille au cerveau",
    },
    x: {
      en: "Sound waves enter the outer ear canal and vibrate the *eardrum*. Three tiny middle-ear bones pass that vibration into the snail-shaped *cochlea*, where microscopic *hair cells* act like piano keys—converting movement into electrical signals that travel along the *auditory nerve* to the brain's hearing area.",
      "zh-TW": "聲音先從*外耳道*進來，震動薄薄的*鼓膜*，再透過中耳三塊超迷你的*聽小骨*放大，傳進長得像小蝸牛的*耳蝸*。耳蝸裡排滿了像鋼琴琴鍵、又像草皮一樣的*毛細胞*，會把震動轉成電訊號，沿著*聽神經*送到大腦聽覺區，我們才真正「聽到」聲音。",
      id: "Gelombang suara masuk lewat saluran telinga luar dan bikin *gendang telinga* bergetar. Tiga tulang kecil di telinga tengah meneruskan getaran itu ke *koklea* yang bentuknya kayak rumah siput. Di dalamnya ada *sel rambut* halus yang kayak tuts piano, mengubah getaran jadi sinyal listrik lewat *saraf pendengaran* ke otak.",
      ja: "音[おと]は外耳道[がいじどう]から入[はい]り、*鼓膜[こまく]*をふるわせます。その動[うご]きは三[みっ]つの小[ちい]さな骨[ほね]を通[とお]って、かたつむりの形[かたち]をした*蝸牛[かぎゅう]*へ届[とど]きます。中[なか]の*有毛細胞[ゆうもうさいぼう]*が音[おと]を電気[でんき]のサインに変[か]え、*聴神経[ちょうしんけい]*から脳[のう]へ伝[つた]えます。",
      fr: "Les ondes sonores entrent dans le conduit auditif externe et font vibrer le *tympan*. Trois minuscules osselets transmettent cette vibration à la *cochlée* en forme d'escargot, où des *cellules ciliées* comparables à des touches de piano la transforment en signaux électriques vers le *nerf auditif* et le cerveau.",
    },
  },
  {
    ch: "sound", art: "tn_what",
    t: {
      en: "2. What tinnitus is—and how common it is",
      "zh-TW": "2. 什麼是耳鳴？像蟬叫、嗡嗡聲其實很常見",
      id: "2. Apa itu tinitus, dan seberapa sering kejadiannya?",
      ja: "2. 耳鳴[みみな]りって何[なに]？よくある症状[しょうじょう]です",
      fr: "2. Qu'est-ce qu'un acouphène et est-ce fréquent ?",
    },
    x: {
      en: "*Tinnitus* means hearing a sound when no outside source is there—often *ringing*, buzzing, hissing, or a cicada-like hum. About 10 to 15% of adults experience it, and most cases are subjective and harmless, though annoying. One distinct type, *pulsatile tinnitus* (beating in sync with your pulse), always deserves a medical check.",
      "zh-TW": "*耳鳴*就是外面明明沒有聲音，耳朵或腦袋裡卻聽到*嗡嗡聲*、滋滋聲、高音逼逼聲，台灣很多人形容「像夏天蟬叫一樣」。大約有 10 到 15% 的大人都有過耳鳴，絕大多數是只有自己聽得到、良性但讓人煩心的。不過如果聲音跟心跳一拍一拍同步（*搏動性耳鳴*），就比較特別，一定要給醫師檢查。",
      id: "*Tinitus* itu saat kita dengar bunyi padahal di luar nggak ada sumber suaranya—bisa *berdenging*, mendengung, mendesis, atau kayak suara tonggeret. Sekitar 10 sampai 15% orang dewasa pernah ngalamin, dan kebanyakan nggak berbahaya walau ganggu banget. Kalau bunyinya berdenyut ikut detak jantung (*tinitus pulsatil*), wajib diperiksa dokter.",
      ja: "*耳鳴[みみな]り*は、周[まわ]りに音[おと]がないのに「キーン」「ジー」やセミの声[こえ]のような音[おと]が聞[き]こえることです。大人[おとな]の約[やく]10から15%が経験[けいけん]し、多[おお]くは心配[しんぱい]のないタイプです。ただ、心臓[しんぞう]の鼓動[こどう]に合[あ]わせてドクドク鳴[な]るタイプは、病院[びょういん]で確認[かくにん]が必要[ひつよう]です。",
      fr: "L'*acouphène* est la perception d'un son sans source extérieure : *sifflement*, bourdonnement, grésillement ou chant de cigale. Il touche 10 à 15 % des adultes et reste le plus souvent bénin, bien que gênant. En revanche, un *acouphène pulsatile*, rythmé par le pouls, mérite toujours un bilan médical.",
    },
  },
  {
    ch: "sound", art: "tn_volume",
    t: {
      en: "3. Why it happens: the brain turns up the volume knob",
      "zh-TW": "3. 為什麼會耳鳴？大腦偷偷把音量旋鈕轉大了",
      id: "3. Kenapa bisa muncul? Otak memutar tombol volume lebih keras",
      ja: "3. どうして鳴[な]るの？脳[のう]が音[おと]のボリュームを上[あ]げるから",
      fr: "3. Pourquoi cela arrive : le cerveau monte le volume",
    },
    x: {
      en: "When cochlear *hair cells* are bent or worn down, fewer sound signals reach the brain. Trying to compensate, the brain turns up its internal *volume knob*—just like a radio searching for a weak station and hissing. That is why tinnitus feels much louder in a quiet bedroom at night when *background noise* disappears.",
      "zh-TW": "當耳蝸裡的*毛細胞*像草皮被踩扁、或鋼琴鍵壞了幾顆，傳到大腦的訊號就變少了。大腦為了「聽清楚」，會自動把裡面的*音量旋鈕*轉大，就像收音機收不到電台時，把音量開大就會出現沙沙雜音。這也是為什麼晚上房間安靜下來、少了*環境背景音*，耳鳴聽起來會特別大聲。",
      id: "Kalau *sel rambut* di koklea rusak atau rebah kayak rumput yang keinjek, sinyal suara yang sampai ke otak jadi makin sedikit. Otak lalu memutar *tombol volume* ke atas biar tetap jelas, kayak radio yang nyari sinyal terus keluar suara desis. Makanya tinitus kerasa kenceng banget pas malam di kamar sepi karena *suara latar* hilang.",
      ja: "蝸牛[かぎゅう]の*有毛細胞[ゆうもうさいぼう]*が傷[きず]つくと、脳[のう]へ届[とど]く音[おと]のサインが減[へ]ります。すると脳[のう]は聞[き]き取[と]ろうとして、自分[じぶん]の*ボリューム*を上[あ]げてしまいます。ラジオの雑音[ざつおん]のように、夜[よる]の静[しず]かな部屋[へや]では*環境音[かんきょうおん]*がないため、耳鳴[みみな]りが大[おお]きく聞[き]こえます。",
      fr: "Quand des *cellules ciliées* s'abîment, moins de signaux arrivent au cerveau. Pour compenser, celui-ci augmente son *bouton de volume* interne, comme une radio qui grésille en cherchant une station. Voilà pourquoi l'acouphène paraît plus fort la nuit dans une chambre silencieuse, sans *bruit de fond*.",
    },
  },

  // ---- Ch. 2: Common Causes ----
  {
    ch: "causes", art: "tn_noise_age",
    t: {
      en: "4. Loud noise and age-related hearing loss",
      "zh-TW": "4. 最常見的兩大元凶：噪音與年紀增長",
      id: "4. Penyebab paling sering: suara bising dan faktor usia",
      ja: "4. いちばん多[おお]い原因[げんいん]：大[おお]きな音[おと]と年齢[ねんれい]",
      fr: "4. Bruit excessif et baisse auditive liée à l'âge",
    },
    x: {
      en: "The two most common triggers are *noise exposure* and age-related *hearing loss*. Concerts, power tools, or loud earphones flatten delicate hair cells like heavy footsteps on grass, while natural aging gradually wears down high-frequency cells first—leaving a soft high-pitched ring even before you notice trouble hearing speech.",
      "zh-TW": "最常見的兩大原因就是*噪音傷害*和隨年紀來的*聽力退化*。演唱會、工地機器、或耳機開太大聲，就像用力踩扁耳蝸裡的草皮；而自然老化通常會先從負責高音的毛細胞開始磨損，所以很多人還沒覺得自己重聽，就先聽到細細的高頻耳鳴。",
      id: "Dua penyebab paling sering itu *paparan suara bising* dan *penurunan pendengaran* karena usia. Konser, mesin keras, atau earphone kenceng bikin sel rambut rebah kayak rumput keinjek. Seiring bertambahnya umur, sel buat nada tinggi juga pelan-pelan aus, jadi kadang bunyi denging muncul duluan sebelum kita sadar pendengaran menurun.",
      ja: "もっとも多[おお]い原因[げんいん]は、*大[おお]きな音[おと]*と年齢[ねんれい]による*難聴[なんちょう]*です。ライブや大音量[だいおんりょう]のイヤホンは有毛細胞[ゆうもうさいぼう]を傷[きず]つけます。また年[とし]をとると高[たか]い音[おと]から聞[き]こえにくくなり、会話[かいわ]に困[こま]る前[まえ]に耳鳴[みみな]りが出[で]ることもあります。",
      fr: "Les deux causes les plus fréquentes sont l'*exposition au bruit* et la *perte auditive* liée à l'âge. Concerts, outils bruyants ou écouteurs trop forts couchent les cellules ciliées comme de l'herbe piétinée, et le vieillissement use d'abord les fréquences aiguës, déclenchant un sifflement subtil.",
    },
  },
  {
    ch: "causes", art: "tn_ear_meds",
    t: {
      en: "5. Earwax, infections, Ménière's disease, and medicines",
      "zh-TW": "5. 耳垢塞住、中耳積水、梅尼爾氏症與藥物",
      id: "5. Kotoran telinga, infeksi, penyakit Ménière, dan obat tertentu",
      ja: "5. 耳[みみ]あか、中耳炎[ちゅうじえん]、メニエール病[びょう]、お薬[くすり]",
      fr: "5. Bouchon de cérumen, otite, maladie de Ménière et médicaments",
    },
    x: {
      en: "Sometimes the cause is easy to fix: packed *earwax* or middle-ear fluid and infection block outside sound so internal noise stands out. *Ménière's disease* brings spinning *dizziness*, fluctuating hearing, and ear fullness. High-dose aspirin and certain antibiotics, diuretics, or chemo drugs can also trigger tinnitus—never stop a prescription without asking your doctor.",
      "zh-TW": "有些原因其實很好處理，像是*耳垢*塞滿滿、或中耳積水發炎，把外面的聲音擋住了，耳鳴自然就跑出來。*梅尼爾氏症*則會同時有天旋地轉的*暈眩*、聽力忽好忽壞和耳朵悶脹感。另外，高劑量阿斯匹靈、部分抗生素、利尿劑或化療藥物也可能引起耳鳴，但千萬別自己停藥，要先跟醫師討論。",
      id: "Kadang penyebabnya simpel dan gampang beres: *kotoran telinga* numpuk atau cairan infeksi di telinga tengah bikin suara luar ketutup. *Penyakit Ménière* bikin *pusing berputar*, pendengaran naik-turun, dan telinga terasa penuh. Aspirin dosis tinggi serta beberapa antibiotik, diuretik, atau obat kemo juga bisa memicu tinitus—jangan hentiin obat dokter sendiri ya, tanya dulu.",
      ja: "*耳[みみ]あか*が詰[つ]まったり、中耳[ちゅうじ]に水[みず]がたまったりすると耳鳴[みみな]りが出[で]ますが、治[なお]しやすい原因[げんいん]です。*メニエール病[びょう]*ではぐるぐる回[まわ]る*めまい*や耳[みみ]の詰[つ]まり感[かん]が出[で]ます。一部[いちぶ]の薬[くすり]も関係[かんけい]しますが、自己判断[じこはんだん]でやめず医師[いし]に相談[そうだん]しましょう。",
      fr: "Parfois la cause se traite vite : un bouchon de *cérumen* ou du liquide dans l'oreille moyenne. La *maladie de Ménière* associe *vertiges*, audition fluctuante et oreille bouchée. L'aspirine à forte dose et certains antibiotiques, diurétiques ou chimiothérapies peuvent aussi en causer : n'arrêtez jamais un traitement sans avis médical.",
    },
  },
  {
    ch: "causes", art: "tn_amplifiers",
    t: {
      en: "6. Stress, poor sleep, caffeine, jaw, and neck tension",
      "zh-TW": "6. 讓耳鳴變大聲的幫兇：壓力、失眠、咖啡與肩頸緊繃",
      id: "6. Yang bikin makin kenceng: stres, kurang tidur, kafein, rahang & leher tegang",
      ja: "6. 耳鳴[みみな]りを強[つよ]めるもの：ストレス、寝不足[ねぶそく]、首[くび]やあごのこり",
      fr: "6. Stress, manque de sommeil, caféine, mâchoire et cou tendus",
    },
    x: {
      en: "Even when tinnitus starts in the ear, your body's state decides how loud it feels. *Stress* and poor sleep switch on the brain's alarm system so it locks onto the sound. Heavy caffeine or alcohol can spike it, and *jaw joint (TMJ)* or *neck tension* shares nerve pathways with the ear—making clenching or stiff shoulders turn the ringing up.",
      "zh-TW": "就算耳鳴起點在耳朵，身體狀態也會決定它「有多吵」。*壓力*大、睡不好會讓大腦的警報器特別敏感，死盯著耳鳴不放；喝太多咖啡或酒有時也會讓聲音變明顯。另外，*顳顎關節*（咬合關節）和*肩頸緊繃*跟聽覺神經靠得很近，常咬牙切齒或低頭族肩膀僵硬，也容易把耳鳴聲量放大。",
      id: "Walau asalnya dari telinga, kondisi badan ikut nentuin seberapa kenceng bunyinya. *Stres* dan kurang tidur bikin alarm otak ekstra waspada sampai terus fokus ke dengingnya. Kebanyakan kafein atau alkohol bisa bikin makin jelas. *Sendi rahang* dan *leher tegang* juga punya jalur saraf dekat telinga, jadi rahang sering mengatup atau bahu kaku bisa bikin tinitus naik.",
      ja: "*ストレス*や寝不足[ねぶそく]があると、脳[のう]の警報[けいほう]が敏感[びんかん]になって耳鳴[みみな]りが気[き]になりやすくなります。カフェインやお酒[さけ]の飲[の]みすぎも影響[えいきょう]することがあります。さらに、*あごの関節[かんせつ]*や*首[くび]・肩[かた]のこり*も耳[みみ]の神経[しんけい]とつながっているため、音[おと]を強[つよ]めることがあります。",
      fr: "Le *stress* et le manque de sommeil activent l'alarme du cerveau, qui se focalise alors sur le bruit. Un excès de caféine ou d'alcool peut l'amplifier. Les tensions de la *mâchoire (ATM)* ou de la *nuque* partagent aussi des voies nerveuses avec l'oreille et peuvent intensifier le sifflement.",
    },
  },

  // ---- Ch. 3: When to See a Doctor ----
  {
    ch: "doctor", art: "tn_sudden",
    t: {
      en: "7. Sudden hearing loss in one ear is an emergency",
      "zh-TW": "7. 單耳突然聽不見（突發性耳聾）：搶救黃金時間！",
      id: "7. Tiba-tiba nggak bisa dengar di satu telinga itu darurat!",
      ja: "7. 片耳[かたみみ]が急[きゅう]に聞[き]こえないときはすぐ病院[びょういん]へ！",
      fr: "7. Surdité brutale d'une oreille : c'est une urgence",
    },
    x: {
      en: "If one ear suddenly loses hearing—often with loud tinnitus or fullness—treat it as an *ENT emergency* (*sudden sensorineural hearing loss*). Do not wait for it to clear like a cold. See an ENT specialist ideally within *72 hours*: early steroid treatment works best within the first *2 weeks* to give your hearing the strongest chance to recover.",
      "zh-TW": "如果有一邊耳朵突然聽不清楚、像進水悶住又伴隨大聲耳鳴，這可能是俗稱的「耳中風」——*突發性耳聾*！千萬別以為只是感冒或耳屎堵住就拖著不管。最好在 *72 小時*內趕快看耳鼻喉科，越早接受類固醇治療（黃金期約 *2 週內*），聽力恢復的機會就越高。",
      id: "Kalau satu telinga tiba-tiba nggak bisa dengar jelas—sering bareng tinitus kenceng atau rasa penuh—itu *darurat THT* (*tuli mendadak*). Jangan tunggu sembuh sendiri kayak flu biasa. Segera ke dokter THT idealnya dalam *72 jam*: pengobatan steroid paling efektif kalau dimulai cepat, dalam *2 minggu* pertama, biar peluang pulihnya paling besar.",
      ja: "片方[かたほう]の耳[みみ]が急[きゅう]に聞[き]こえなくなり、強[つよ]い耳鳴[みみな]りや詰[つ]まり感[かん]が出[で]たら、*突発性難聴[とっぱつせいなんちょう]*かもしれません。かぜと思[おも]って様子[ようす]を見[み]ず、できれば *72時間[じかん]*以内[いない]に耳鼻科[じびか]へ。早[はや]めの治療[ちりょう]（目安[めやす]は*2週間[しゅうかん]*以内[いない]）が大切[たいせつ]です。",
      fr: "Si une oreille perd brusquement l'audition avec un acouphène fort, c'est une *urgence ORL* (*surdité brusque*). N'attendez pas que cela passe. Consultez un ORL idéalement sous *72 heures* : un traitement précoce par corticoïdes dans les *2 premières semaines* offre les meilleures chances de récupération.",
    },
  },
  {
    ch: "doctor", art: "tn_redflags",
    t: {
      en: "8. Other warning signs that need a prompt check",
      "zh-TW": "8. 其他紅旗警訊：單側、搏動性、暈眩或情緒困擾",
      id: "8. Tanda bahaya lain yang perlu cepat dicek dokter",
      ja: "8. 早[はや]めに受診[じゅしん]したいサイン：片側[かたがわ]・拍動[はくどう]・めまい",
      fr: "8. Autres signes d'alerte nécessitant un bilan rapide",
    },
    x: {
      en: "Book an ENT visit promptly for *one-sided* persistent tinnitus or asymmetric hearing loss (to rule out a benign nerve growth called an acoustic neuroma with an *MRI*), *pulsatile tinnitus* matching your heartbeat, tinnitus with *dizziness*, facial weakness, or neurological symptoms, or when tinnitus causes severe anxiety, insomnia, or depression.",
      "zh-TW": "還有幾種情況也要盡快就醫：只有*單側*持續耳鳴或兩耳聽力差很多（醫師會評估安排 *MRI* 排除良性的聽神經瘤）、跟著心跳節奏跳動的*搏動性耳鳴*、合併天旋地轉的*暈眩*、臉部無力或其他神經症狀；另外，如果耳鳴已經讓你嚴重焦慮、失眠或情緒低落，也一定要尋求專業協助。",
      id: "Segera periksa ke dokter THT kalau tinitus cuma di *satu sisi* terus-terusan atau pendengaran beda jauh (bisa dicek *MRI* buat pastiin bukan tumor jinak saraf), *tinitus pulsatil* ikut detak jantung, bareng *pusing berputar*, wajah lemah, atau gejala saraf lain. Kalau sampai cemas berat, susah tidur, atau sedih terus, cari bantuan juga ya.",
      ja: "次[つぎ]のときは早[はや]めに耳鼻科[じびか]へ：*片側[かたがわ]*だけ続[つづ]く耳鳴[みみな]り（必要[ひつよう]に応[おう]じて*MRI*で調[しら]べます）、脈[みゃく]に合[あ]う拍動性[はくどうせい]、強[つよ]い*めまい*や顔[かお]の動[うご]きにくさがあるとき。不安[ふあん]や不眠[ふみん]がつらいときも相談[そうだん]してください。",
      fr: "Consultez rapidement un ORL en cas d'acouphène persistant *d'un seul côté* (pour écarter un neurinome par *IRM*), d'*acouphène pulsatile*, de *vertiges*, de faiblesse faciale ou de signes neurologiques, ou encore si la gêne entraîne anxiété sévère, insomnie ou dépression.",
    },
  },
  {
    ch: "doctor", art: "tn_ent",
    t: {
      en: "9. What happens at an ENT checkup",
      "zh-TW": "9. 看耳鼻喉科會做哪些檢查？輕鬆又不痛",
      id: "9. Pemeriksaan apa saja di dokter THT? Cepat dan nggak sakit",
      ja: "9. 耳鼻科[じびか]ではどんな検査[けんさ]をするの？",
      fr: "9. Comment se déroule le bilan chez l'ORL ?",
    },
    x: {
      en: "An ENT visit is straightforward and painless. First, the doctor looks inside your ear canal and eardrum with an *otoscope* to check for earwax or fluid. Next comes a *pure-tone audiogram* in a quiet booth and *tympanometry* to test eardrum movement. Scans like an *MRI* are only ordered if red flags appear—most people don't need one.",
      "zh-TW": "耳鳴檢查其實簡單又不痛。醫師會先用*耳鏡*看看外耳道和鼓膜，確認有沒有耳垢塞住或中耳積水；接著在安靜小房間戴耳機做*純音聽力檢查*（聽逼逼聲按按鈕），再做*鼓室圖*測鼓膜彈性。至於 *MRI* 等影像檢查，只會在有單側或搏動性等警訊時才需要安排，不是每個人都要做。",
      id: "Periksa ke dokter THT itu gampang dan nggak sakit. Pertama dokter lihat saluran telinga dan gendang telinga pakai *otoskop* buat cek kotoran atau cairan. Habis itu ada *tes pendengaran* di ruang kedap suara dan *timpanometri* buat cek gerak gendang telinga. Foto *MRI* cuma diminta kalau ada tanda bahaya—kebanyakan orang nggak perlu.",
      ja: "耳鼻科[じびか]の検査[けんさ]は痛[いた]くありません。まず*耳鏡[じきょう]*で耳[みみ]の中[なか]と鼓膜[こまく]を見[み]ます。次[つぎ]に静[しず]かな部屋[へや]で*聴力検査[ちょうりょくけんさ]*をし、鼓膜[こまく]の動[うご]きも調[しら]べます。*MRI*は片側[かたがわ]の耳鳴[みみな]りなど必要[ひつよう]なときだけ行[おこな]います。",
      fr: "Le bilan ORL est simple et indolore. Le médecin examine le conduit et le tympan à l'*otoscope* (cérumen, liquide), puis réalise un *audiogramme* en cabine insonorisée et une *tympanométrie* pour tester la mobilité du tympan. Une *IRM* n'est prescrite qu'en présence de signes d'alerte.",
    },
  },

  // ---- Ch. 4: Living Well & Prevention ----
  {
    ch: "care", art: "tn_sound_therapy",
    t: {
      en: "10. Treat the cause, hearing aids, and sound therapy",
      "zh-TW": "10. 對症處理、助聽器與聲音治療：別待在死寂裡",
      id: "10. Atasi penyebabnya, alat bantu dengar, dan terapi suara",
      ja: "10. 原因[げんいん]の治療[ちりょう]、補聴器[ほちょうき]、音[おと]のケア",
      fr: "10. Traiter la cause, aides auditives et thérapie sonore",
    },
    x: {
      en: "First, fix any clear cause—clearing *earwax* or treating an ear infection often brings fast relief. If you have hearing loss, a properly fitted *hearing aid* restores outside sound so the brain stops cranking up its gain. At night, use gentle *sound therapy*—a fan, soft music, or rain sounds—so tinnitus blends into the *background noise* instead of standing out in silence.",
      "zh-TW": "第一步是處理找得到的原因，例如清掉*耳垢*或治好中耳炎，耳鳴常會明顯改善。如果有聽力退化，配戴合適的*助聽器*把外界聲音補回來，大腦就不用一直轉大音量，耳鳴往往也會變小。平常和睡覺時別待在完全死寂的房間，開個電風扇、輕音樂或下雨聲當*聲音治療*，把耳鳴藏進柔和的*背景音*裡。",
      id: "Pertama, beresin penyebab yang jelas—bersihin *kotoran telinga* atau obatin infeksi sering langsung bikin lega. Kalau ada gangguan dengar, *alat bantu dengar* yang pas bikin suara luar masuk lagi biar otak nggak terus naikin volume. Pas malam, jangan di ruang sepi total: pakai *terapi suara* pelan kayak kipas angin, musik lembut, atau suara hujan sebagai *suara latar*.",
      ja: "まず耳[みみ]あかや炎症[えんしょう]など原因[げんいん]を治[なお]します。聞[き]こえにくさがあるときは*補聴器[ほちょうき]*を使[つか]うと外[そと]の音[おと]が入[はい]り、耳鳴[みみな]りが軽[かる]くなることがあります。夜[よる]は完全[かんぜん]な無音[むおん]をさけ、扇風機[せんぷうき]や雨[あめ]の音[おと]などの*環境音[かんきょうおん]*を小[ちい]さく流[なが]しましょう。",
      fr: "On traite d'abord toute cause directe (cérumen, otite). En cas de perte auditive, un *appareil auditif* bien réglé réduit souvent l'acouphène en ramenant les sons extérieurs. La nuit, évitez le silence total : une *thérapie sonore* douce (ventilateur, pluie, musique calme) noie le bruit dans un *bruit de fond* apaisant.",
    },
  },
  {
    ch: "care", art: "tn_cbt_habituation",
    t: {
      en: "11. Calming the brain's alarm—and skipping 'miracle cures'",
      "zh-TW": "11. 讓大腦習慣它：認知行為療法、好眠，別買誇大偏方",
      id: "11. Tenangin alarm otak—dan hati-hati produk 'obat ajaib'",
      ja: "11. 脳[のう]を慣[な]らしていく工夫[くふう]と、根拠[こんきょ]のない商品[しょうひん]への注意[ちゅうい]",
      fr: "11. Apaiser l'alarme du cerveau et éviter les « remèdes miracles »",
    },
    x: {
      en: "*Cognitive behavioural therapy (CBT)* and tinnitus retraining have the strongest evidence for easing distress: they help your brain stop tagging the sound as danger. Good sleep, stress relief, and regular exercise help too, and most brains *habituate* over months so the noise fades into the background. No proven pill or supplement cures tinnitus—be wary of expensive 'miracle cure' ads.",
      "zh-TW": "實證最明確的方法之一是*認知行為療法（CBT）*與耳鳴減敏訓練，幫助大腦不再把耳鳴當成「危險警報」。搭配規律運動、紓壓和睡飽，大多數人的大腦會在幾個月內慢慢*習慣化*，就像戴手錶一樣，久了就感覺不到存在。提醒一下：目前沒有任何保健食品或神藥能根治耳鳴，看到昂貴的「保證根治」廣告一定要小心。",
      id: "*CBT* (terapi perilaku kognitif) dan latihan adaptasi punya bukti paling kuat buat bikin tenang: otak dilatih biar nggak lagi nganggep denging sebagai bahaya. Tidur cukup, kelola stres, dan olahraga rutin juga ngebantu banget—lama-lama otak kebanyakan orang *terbiasa* dalam hitungan bulan. Belum ada pil atau suplemen yang terbukti menyembuhkan tinitus, jadi hati-hati iklan obat ajaib mahal.",
      ja: "*認知行動療法[にんちこうどうりょうほう]（CBT）*は、耳鳴[みみな]りを「危険[きけん]な音[おと]」と感[かん]じにくくする効果[こうか]が認[みと]められています。よい睡眠[すいみん]や運動[うんどう]も大切[たいせつ]で、多[おお]くの人[ひと]は数[すう]か月[げつ]で脳[のう]が音[おと]に*慣[な]れて*気[き]にならなくなります。耳鳴[みみな]りを確実[かくじつ]に治[なお]すサプリや特効薬[とっこうやく]はないので、高額[こうがく]な広告[こうこく]に気[き]をつけましょう。",
      fr: "La *thérapie cognitivo-comportementale (TCC)* possède les meilleures preuves pour réduire la gêne en désamorçant l'alarme cérébrale. Sommeil, gestion du stress et exercice aident le cerveau à s'*habituer* au fil des mois. Aucune pilule ni complément n'a prouvé de guérison : méfiez-vous des « remèdes miracles » coûteux.",
    },
  },
  {
    ch: "care", art: "tn_prevent",
    t: {
      en: "12. Protect your hearing: the 60/60 rule and earplugs",
      "zh-TW": "12. 保護聽力最划算：耳機 60/60 原則、耳塞與降噪",
      id: "12. Jaga pendengaran: aturan 60/60, penyumbat telinga, dan peredam bising",
      ja: "12. 耳[みみ]を守[まも]ろう：60/60ルールと耳栓[みみせん]",
      fr: "12. Protéger son audition : règle 60/60 et bouchons d'oreilles",
    },
    x: {
      en: "Hair cells do not grow back, so protecting them pays off for life. Follow the *60/60 rule* with earphones: keep volume at *60% or less* for no more than *60 minutes* at a time, then rest your ears. Wear *earplugs* at concerts, clubs, or loud workplaces, and use *noise-cancelling* headphones on trains or planes so you don't crank the volume over outside noise.",
      "zh-TW": "耳蝸的毛細胞一旦受損就長不回來，所以從今天開始護耳最划算！戴耳機請記住 *60/60 原則*：音量不超過 *60%*、每次聽不超過 *60 分鐘*就讓耳朵休息一下。去演唱會、KTV 或吵雜工作場所記得戴*耳塞*；搭捷運或飛機時改用*主動降噪耳機*，就不必為了蓋過環境噪音而把音量越開越大。",
      id: "Sel rambut telinga nggak bisa tumbuh lagi, jadi jaga pendengaran itu penting banget. Pakai *aturan 60/60* buat earphone: volume maksimal *60%* dan maksimal *60 menit* sekali pakai, habis itu istirahatin telinga. Pakai *penyumbat telinga* di konser atau tempat kerja bising, dan pilih headphone *peredam bising* biar nggak perlu gedein volume di jalan.",
      ja: "有毛細胞[ゆうもうさいぼう]は一度[いちど]傷[きず]つくと元[もと]に戻[もど]りません。イヤホンは*60/60ルール*（音量[おんりょう]*60%以下[いか]*、1回[かい]*60分[ぷん]以内[いない]*）を守[まも]りましょう。ライブやうるさい職場[しょくば]では*耳栓[みみせん]*を使[つか]い、電車[でんしゃ]では*ノイズキャンセリング*機能[きのう]で音[おと]を上[あ]げすぎないようにします。",
      fr: "Les cellules ciliées ne repoussent pas : protégez-les ! Suivez la *règle 60/60* avec les écouteurs : volume à *60 % maximum* pendant *60 minutes* d'affilée au plus. Portez des *bouchons d'oreilles* en concert ou en milieu bruyant, et utilisez un casque à *réduction de bruit* pour ne pas monter le volume.",
    },
  },
];
