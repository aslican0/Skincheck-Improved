// ===== SKIN TYPE QUIZ MODULE =====
const SKINQUIZ = {
  questions: [
    {
      id: 'wash',
      tr: 'Yüzünüzü yıkadıktan 30 dakika sonra cildiniz nasıl hissediyor?',
      en: 'How does your skin feel 30 minutes after washing your face?',
      de: 'Wie fühlt sich Ihre Haut 30 Minuten nach dem Waschen des Gesichts an?',
      fr: 'Comment votre peau se sent-elle 30 minutes après avoir lavé votre visage ?',
      es: '¿Cómo se siente tu piel 30 minutos después de lavarte la cara?',
      ru: 'Как чувствует себя ваша кожа через 30 минут после умывания?',
      ar: 'كيف تشعر بشرتك بعد 30 دقيقة من غسل وجهك؟',
      ja: '洗顔後30分経ったときの肌の感触は？',
      ko: '세안 후 30분이 지난 뒤 피부 느낌은 어떤가요?',
      zh: '洁面30分钟后，您的皮肤感觉如何？',
      options: [
        { id: 'tight', tr: 'Gergin ve kuru', en: 'Tight and dry', de: 'Spannend und trocken', fr: 'Tiraillements et sécheresse', es: 'Tensa y seca', ru: 'Стянутая и сухая', ar: 'مشدودة وجافة', ja: 'つっぱって乾燥している', ko: '당기고 건조함', zh: '紧绷干燥', scores: {"dry": 3, "sensitive": 1} },
        { id: 'normal', tr: 'Rahat ve dengeli', en: 'Comfortable and balanced', de: 'Angenehm und ausgeglichen', fr: 'Confortable et équilibrée', es: 'Cómoda y equilibrada', ru: 'Комфортная и сбалансированная', ar: 'مريحة ومتوازنة', ja: '心地よくバランスが良い', ko: '편안하고 균형 잡힘', zh: '舒适水油平衡', scores: {"normal": 3} },
        { id: 'oily_t', tr: 'T-bölgesi yağlı, yanaklar normal', en: 'Oily T-zone, normal cheeks', de: 'Fettige T-Zone, normale Wangen', fr: 'Zone T grasse, joues normales', es: 'Zona T grasa, mejillas normales', ru: 'Жирная Т-зона, нормальные щеки', ar: 'منطقة T دهنية، والخدود عادية', ja: 'Tゾーンはテカリ、頬は普通', ko: 'T존은 번들거리고 볼은 보통', zh: 'T区出油，脸颊正常', scores: {"combination": 3} },
        { id: 'oily_all', tr: 'Her yeri yağlı ve parlak', en: 'Oily and shiny all over', de: 'Überall fettig und glänzend', fr: 'Grasse et brillante sur tout le visage', es: 'Grasa y brillante en todas partes', ru: 'Жирная и блестящая по всему лицу', ar: 'دهنية ولامعة في كل مكان', ja: '全体的にベタつきとテカリがある', ko: '얼굴 전체가 기름지고 번들거림', zh: '整脸油腻发亮', scores: {"oily": 3} },
      ]
    },
    {
      id: 'pores',
      tr: 'Gözenekleriniz ne kadar belirgin?',
      en: 'How visible are your pores?',
      de: 'Wie sichtbar sind Ihre Poren?',
      fr: 'À quel point vos pores sont-ils visibles ?',
      es: '¿Qué tan visibles son tus poros?',
      ru: 'Насколько заметны ваши поры?',
      ar: 'ما مدى وضوح مسامك؟',
      ja: '毛穴の目立ち具合は？',
      ko: '모공이 얼마나 눈에 띄나요?',
      zh: '您的毛孔明显程度如何？',
      options: [
        { id: 'invisible', tr: 'Neredeyse görünmez', en: 'Almost invisible', de: 'Nahezu unsichtbar', fr: 'Quasiment invisibles', es: 'Casi invisibles', ru: 'Практически незаметны', ar: 'غير مرئية تقريباً', ja: 'ほとんど見えない', ko: '거의 보이지 않음', zh: '几乎看不见', scores: {"dry": 2, "normal": 1} },
        { id: 'small', tr: 'Küçük ve az belirgin', en: 'Small and barely visible', de: 'Klein und kaum sichtbar', fr: 'Petits et peu visibles', es: 'Pequeños y poco visibles', ru: 'Маленькие и малозаметные', ar: 'صغيرة وبالكاد مرئية', ja: '小さくて目立たない', ko: '작고 잘 안 보임', zh: '细小且不明显', scores: {"normal": 2} },
        { id: 'medium', tr: 'T-bölgede belirgin', en: 'Visible in T-zone', de: 'In der T-Zone sichtbar', fr: 'Visibles sur la zone T', es: 'Visibles en la zona T', ru: 'Заметны в Т-зоне', ar: 'مرئية في منطقة T', ja: 'Tゾーンで目立つ', ko: 'T존에서 눈에 띔', zh: 'T区较为明显', scores: {"combination": 2} },
        { id: 'large', tr: 'Geniş ve belirgin', en: 'Large and visible', de: 'Groß und deutlich sichtbar', fr: 'Larges et très visibles', es: 'Grandes y visibles', ru: 'Широкие и заметные', ar: 'واسعة وواضحة جداً', ja: '大きく目立つ', ko: '크고 뚜렷하게 보임', zh: '粗大明显', scores: {"oily": 2, "acne": 1} },
      ]
    },
    {
      id: 'sensitivity',
      tr: 'Cildiniz ürünlere karşı ne kadar hassas?',
      en: 'How sensitive is your skin to products?',
      de: 'Wie empfindlich reagiert Ihre Haut auf Pflegeprodukte?',
      fr: 'Votre peau est-elle sensible aux produits ?',
      es: '¿Qué tan sensible es tu piel a los productos?',
      ru: 'Насколько ваша кожа чувствительна к косметике?',
      ar: 'ما مدى حساسية بشرتك تجاه المنتجات؟',
      ja: 'スキンケア製品に対する肌の敏感さは？',
      ko: '화장품에 대한 피부 민감도는 어느 정도인가요?',
      zh: '您的皮肤对护肤品有多敏感？',
      options: [
        { id: 'very', tr: 'Çok hassas — çoğu ürün kızarıklık/batma yapar', en: 'Very sensitive — most products cause redness/stinging', de: 'Sehr empfindlich – viele Produkte verursachen Rötungen/Brennen', fr: 'Très sensible — la plupart des produits provoquent rougeurs/picotements', es: 'Muy sensible — la mayoría de los productos causan rojez o ardor', ru: 'Очень чувствительная — многие средства вызывают покраснение/жжение', ar: 'حساسة جداً — تسبب معظم المنتجات احمراراً أو وخزاً', ja: 'とても敏感 — 多くの製品で赤みや刺激を感じる', ko: '매우 민감함 — 대부분의 제품에 붉은기/따가움 발생', zh: '非常敏感 — 多数产品引起泛红刺痛', scores: {"sensitive": 3} },
        { id: 'moderate', tr: 'Bazen hassasiyet gösterir', en: 'Sometimes shows sensitivity', de: 'Reagiert manchmal empfindlich', fr: 'Montre parfois des sensibilités', es: 'A veces muestra sensibilidad', ru: 'Иногда проявляет чувствительность', ar: 'تظهر حساسية في بعض الأحيان', ja: '時々敏感に反応することがある', ko: '가끔 민감 반응을 보임', zh: '偶尔有些敏感', scores: {"sensitive": 1, "normal": 1} },
        { id: 'rarely', tr: 'Nadiren reaksiyon verir', en: 'Rarely reacts', de: 'Reagiert selten', fr: 'Réagit rarement', es: 'Rara vez reacciona', ru: 'Редко реагирует', ar: 'نادراً ما تتفاعل', ja: 'めったに反応しない', ko: '거의 반응하지 않음', zh: '很少有不良反应', scores: {"normal": 2} },
        { id: 'never', tr: 'Hiçbir zaman sorun yaşamam', en: 'Never has issues', de: 'Hat nie Probleme', fr: 'Ne réagit jamais négativement', es: 'Nunca tengo problemas', ru: 'Никогда не возникает проблем', ar: 'لا تواجه أي مشاكل على الإطلاق', ja: 'トラブルを起こしたことがない', ko: '전혀 문제 없음', zh: '从不出现问题', scores: {"normal": 1, "oily": 1} },
      ]
    },
    {
      id: 'acne',
      tr: 'Ne sıklıkta sivilce/akne sorunu yaşıyorsunuz?',
      en: 'How often do you experience acne/breakouts?',
      de: 'Wie oft haben Sie mit Akne/Unreinheiten zu kämpfen?',
      fr: 'À quelle fréquence avez-vous de l\'acné ou des imperfections ?',
      es: '¿Con qué frecuencia tienes brotes de acné o granos?',
      ru: 'Как часто у вас появляются акне и воспаления?',
      ar: 'كم مرة تعاني من حب الشباب أو البثور؟',
      ja: 'ニキビや吹き出物の頻度は？',
      ko: '여드름이나 트러블이 얼마나 자주 생기나요?',
      zh: '您多久会长一次痘痘/粉刺？',
      options: [
        { id: 'frequent', tr: 'Sürekli — her zaman aktif sivilcelerim var', en: 'Constantly — always have active breakouts', de: 'Ständig – immer aktive Pickel vorhanden', fr: 'Constamment — j\'ai toujours des boutons actifs', es: 'Continuamente — siempre tengo brotes activos', ru: 'Постоянно — всегда есть активные высыпания', ar: 'باستمرار — هناك دائماً بثور نشطة', ja: '常に — いつもニキビがある', ko: '항상 — 지속적으로 활성 여드름이 있음', zh: '频繁 — 一直有正在发作的痘痘', scores: {"acne": 3, "oily": 1} },
        { id: 'periodic', tr: 'Periyodik — adet döneminde veya stresle', en: 'Periodically — during period or stress', de: 'Periodisch – bei Periode oder Stress', fr: 'Périodiquement — pendant les règles ou le stress', es: 'Periódicamente — durante el período o por estrés', ru: 'Периодически — во время цикла или стресса', ar: 'دورية — أثناء الدورة الشهرية أو التوتر', ja: '周期的 — 生理前やストレス時', ko: '주기적 — 생리 주기나 스트레스 시', zh: '周期性 — 经期或压力大时', scores: {"acne": 1, "combination": 1} },
        { id: 'rare', tr: 'Nadiren — yılda birkaç kez', en: 'Rarely — a few times a year', de: 'Selten – ein paar Mal im Jahr', fr: 'Rarement — quelques fois par an', es: 'Rara vez — unas pocas veces al año', ru: 'Редко — несколько раз в год', ar: 'نادراً — بضع مرات في السنة', ja: 'まれに — 年に数回程度', ko: '드물게 — 일 년에 몇 번 정도', zh: '很少 — 一年几次', scores: {"normal": 1} },
        { id: 'never', tr: 'Hiç yaşamıyorum', en: 'Never', de: 'Nie', fr: 'Jamais', es: 'Nunca', ru: 'Никогда', ar: 'أبداً', ja: '全くない', ko: '전혀 없음', zh: '从不长痘', scores: {"dry": 1, "normal": 1} },
      ]
    },
    {
      id: 'hydration',
      tr: 'Gün sonunda cildiniz nasıl görünüyor?',
      en: 'How does your skin look at the end of the day?',
      de: 'Wie sieht Ihre Haut am Ende des Tages aus?',
      fr: 'À quoi ressemble votre peau à la fin de la journée ?',
      es: '¿Cómo se ve tu piel al final del día?',
      ru: 'Как выглядит ваша кожа в конце дня?',
      ar: 'كيف تبدو بشرتك في نهاية اليوم؟',
      ja: '一日の終わりの肌の状態は？',
      ko: '하루 일과가 끝날 때 피부 상태는 어떤가요?',
      zh: '一天结束时，您的皮肤看起来如何？',
      options: [
        { id: 'flaky', tr: 'Pullanma ve kuruluk var', en: 'Flaky and dry patches', de: 'Schuppig und trockene Stellen', fr: 'Desquamation et zones de sécheresse', es: 'Con descamación y zonas secas', ru: 'Шелушится, сухие участки', ar: 'متقشرة ومناطق جافة', ja: 'カサつきや粉ふきがある', ko: '각질이 일어나고 건조함', zh: '干燥脱皮起屑', scores: {"dry": 3} },
        { id: 'balanced', tr: 'Dengeli ve sağlıklı', en: 'Balanced and healthy', de: 'Ausgeglichen und gesund', fr: 'Équilibrée et en bonne santé', es: 'Equilibrada y saludable', ru: 'Сбалансированная и здоровая', ar: 'متوازنة وصحية', ja: 'バランスが良く健康的', ko: '균형 잡히고 건강함', zh: '水油平衡且健康', scores: {"normal": 3} },
        { id: 'mixed', tr: 'Karışık — bazı bölgeler yağlı, bazıları kuru', en: 'Mixed — some areas oily, some dry', de: 'Gemischt – teils ölig, teils trocken', fr: 'Mixte — certaines zones grasses, d\'autres sèches', es: 'Mixta — algunas zonas grasas, otras secas', ru: 'Смешанная — местами жирная, местами сухая', ar: 'مختلطة — بعض المناطق دهنية والبعض جاف', ja: '混合 — 一部がテカリ、一部が乾燥', ko: '복합적 — 일부는 번들거리고 일부는 건조함', zh: '混合 — 局部出油，局部干燥', scores: {"combination": 3} },
        { id: 'shiny', tr: 'Parlak ve yağlı', en: 'Shiny and oily', de: 'Glänzend und ölig', fr: 'Brillante et grasse', es: 'Brillante y grasa', ru: 'Блестящая и жирная', ar: 'لامعة ودهنية', ja: 'テカリがあり脂っぽい', ko: '기름지고 번들거림', zh: '全脸油光发亮', scores: {"oily": 3} },
      ]
    },
    {
      id: 'sun',
      tr: 'Güneşte cildiniz nasıl tepki veriyor?',
      en: 'How does your skin react to sun exposure?',
      de: 'Wie reagiert Ihre Haut auf Sonneneinstrahlung?',
      fr: 'Comment votre peau réagit-elle au soleil ?',
      es: '¿Cómo reacciona tu piel ante la exposición al sol?',
      ru: 'Как ваша кожа реагирует на солнце?',
      ar: 'كيف تتفاعل بشرتك مع التعرض للشمس؟',
      ja: '紫外線を浴びたときの肌の反応は？',
      ko: '햇빛에 노출되었을 때 피부 반응은 어떤가요?',
      zh: '您的皮肤对日晒有什么反应？',
      options: [
        { id: 'burn_easy', tr: 'Çok kolay yanar, bronzlaşmaz', en: 'Burns very easily, doesn\'t tan', de: 'Verbrennt sehr leicht, bräunt kaum', fr: 'Brûle très facilement, ne bronze pas', es: 'Se quema muy fácilmente, no se broncea', ru: 'Очень легко сгорает, не загорает', ar: 'تحترق بسهولة شديدة ولا تكتسب سمرة', ja: 'すぐに赤くなり、日焼け（黒く）しない', ko: '쉽게 붉게 타고 잘 타지 않음', zh: '极易晒伤发红，不易晒黑', scores: {"sensitive": 2, "dry": 1} },
        { id: 'burn_then_tan', tr: 'Önce yanar, sonra bronzlaşır', en: 'Burns first, then tans', de: 'Erst Sonnenbrand, dann Bräune', fr: 'Brûle d\'abord, puis bronze', es: 'Primero se quema, luego se broncea', ru: 'Сначала сгорает, затем загорает', ar: 'تحترق أولاً ثم تكتسب سمرة', ja: '初めに赤くなり、その後日焼けする', ko: '먼저 붉어진 후 그을림', zh: '先晒红晒伤，随后晒黑', scores: {"normal": 1, "sensitive": 1} },
        { id: 'tan_easy', tr: 'Kolay bronzlaşır, nadiren yanar', en: 'Tans easily, rarely burns', de: 'Bräunt schnell, verbrennt selten', fr: 'Bronze facilement, brûle rarement', es: 'Se broncea con facilidad, rara vez se quema', ru: 'Легко загорает, редко сгорает', ar: 'تكتسب سمرة بسهولة، ونادراً ما تحترق', ja: 'すぐに黒くなり、めったに赤くならない', ko: '쉽게 그을리고 거의 타지 않음', zh: '容易晒黑，极少晒伤', scores: {"normal": 2} },
        { id: 'no_effect', tr: 'Pek etkilenmez', en: 'Not much affected', de: 'Kaum beeinträchtigt', fr: 'Peu affectée', es: 'Casi no le afecta', ru: 'Практически не реагирует', ar: 'لا تتأثر كثيراً', ja: 'あまり影響を受けない', ko: '별다른 영향 없음', zh: '基本不受影响', scores: {"oily": 1, "normal": 1} },
      ]
    },
    {
      id: 'aging',
      tr: 'Yaşlanma belirtileriyle ilgili durumunuz nedir?',
      en: 'What is your concern regarding aging signs?',
      de: 'Welche Bedenken haben Sie bezüglich Alterungszeichen?',
      fr: 'Quelle est votre préoccupation concernant le vieillissement ?',
      es: '¿Cuál es tu situación respecto a los signos de envejecimiento?',
      ru: 'Какова ваша ситуация с признаками старения?',
      ar: 'ما هو وضعك فيما يتعلق بعلامات التقدم في السن؟',
      ja: 'エイジングサインについての悩みは？',
      ko: '피부 노화 징후에 대한 고민은 무엇인가요?',
      zh: '您对抗老防衰的主要关注点是什么？',
      options: [
        { id: 'fine_lines', tr: 'Erken ince çizgiler var', en: 'Early fine lines visible', de: 'Erste feine Linien sichtbar', fr: 'Premières ridules visibles', es: 'Líneas finas tempranas visibles', ru: 'Заметны первые мелкие морщинки', ar: 'خطوط دقيقة مبكرة ظاهرة', ja: '初期の小じわが目立つ', ko: '초기 잔주름이 눈에 띔', zh: '出现初期细纹', scores: {"dry": 2} },
        { id: 'some', tr: 'Hafif belirtiler var ama kontrol altında', en: 'Some signs but manageable', de: 'Leichte Zeichen, aber im Rahmen', fr: 'Quelques signes mais maîtrisés', es: 'Signos leves pero controlados', ru: 'Небольшие признаки, но под контролем', ar: 'علامات خفيفة ولكن يمكن التحكم بها', ja: '少し気になるがケアできている', ko: '약간의 징후가 있으나 관리 가능함', zh: '有轻微迹象但可控', scores: {"normal": 1} },
        { id: 'none', tr: 'Henüz belirgin değil', en: 'Not visible yet', de: 'Noch nicht sichtbar', fr: 'Pas encore visibles', es: 'Aún no son visibles', ru: 'Пока незаметны', ar: 'ليست واضحة بعد', ja: 'まだ気にならない', ko: '아직 뚜렷하지 않음', zh: '尚不明显', scores: {"normal": 1, "oily": 1} },
        { id: 'concern', tr: 'Ana endişem bu — kırışıklık/sarkma', en: 'Main concern — wrinkles/sagging', de: 'Hauptanliegen – Falten/Erschlaffung', fr: 'Préoccupation majeure — rides/relâchement', es: 'Mi principal preocupación — arrugas y flacidez', ru: 'Главная проблема — морщины/потеря упругости', ar: 'همي الأساسي — التجاعيد والترهل', ja: '最大の悩み — シワやたるみ', ko: '가장 큰 고민 — 깊은 주름 및 처짐', zh: '核心困扰 — 深度皱纹/松弛', scores: {"dry": 1, "sensitive": 1} },
      ]
    },
    {
      id: 'tone',
      tr: 'Cilt tonunuzda düzensizlik var mı?',
      en: 'Do you have uneven skin tone?',
      de: 'Haben Sie einen ungleichmäßigen Hautton?',
      fr: 'Avez-vous un teint irrégulier ?',
      es: '¿Tienes irregularidades en el tono de tu piel?',
      ru: 'Есть ли у вас неровный тон кожи?',
      ar: 'هل تعاني من تفاوت لون البشرة؟',
      ja: '肌の色ムラやトーンの不均一はありますか？',
      ko: '피부톤이 고르지 않은 편인가요?',
      zh: '您是否有肤色不均的困扰？',
      options: [
        { id: 'dark_spots', tr: 'Koyu lekeler ve hiperpigmentasyon', en: 'Dark spots and hyperpigmentation', de: 'Dunkle Flecken und Hyperpigmentierung', fr: 'Taches brunes et hyperpigmentation', es: 'Manchas oscuras e hiperpigmentación', ru: 'Темные пятна и гиперпигментация', ar: 'بقع داكنة وفرط تصبغ', ja: 'シミや色素沈着', ko: '기미/잡티 및 색소 침착', zh: '色斑与色素沉着', scores: {"normal": 1} },
        { id: 'redness', tr: 'Kızarıklık ve irritasyon', en: 'Redness and irritation', de: 'Rötungen und Reizungen', fr: 'Rougeurs et irritations', es: 'Rojeces e irritación', ru: 'Покраснения и раздражения', ar: 'احمرار وتهيج', ja: '赤みや炎症', ko: '붉은기 및 자극', zh: '泛红与发红刺激', scores: {"sensitive": 2} },
        { id: 'dull', tr: 'Donuk ve cansız görünüm', en: 'Dull and lifeless appearance', de: 'Fahles und müdes Erscheinungsbild', fr: 'Aspect terne et fatigué', es: 'Aspecto apagado y sin brillo', ru: 'Тусклый и безжизненный вид', ar: 'مظهر باهت وغير حيوي', ja: 'くすみやツヤのなさ', ko: '칙칙하고 생기 없는 안색', zh: '暗沉无光泽', scores: {"dry": 1, "normal": 1} },
        { id: 'even', tr: 'Oldukça eşit ve düzgün', en: 'Fairly even and smooth', de: 'Ziemlich gleichmäßig und ebenmäßig', fr: 'Assez uniforme et lisse', es: 'Bastante uniforme y liso', ru: 'Довольно ровный и гладкий', ar: 'متجانس وناعم للغاية', ja: '均一でなめらか', ko: '매우 균일하고 매끄러움', zh: '相当均匀平滑', scores: {"normal": 2} },
      ]
    },
    {
      id: 'moisture',
      tr: 'Nemlendirici kullandığınızda cildiniz nasıl tepki veriyor?',
      en: 'How does your skin respond to moisturizer?',
      de: 'Wie reagiert Ihre Haut auf Feuchtigkeitscreme?',
      fr: 'Comment votre peau réagit-elle à la crème hydratante ?',
      es: '¿Cómo reacciona tu piel al usar crema hidratante?',
      ru: 'Как ваша кожа реагирует на увлажняющий крем?',
      ar: 'كيف تتفاعل بشرتك مع المرطب؟',
      ja: '保湿剤を塗ったときの肌の反応は？',
      ko: '보습제를 바르면 피부 반응이 어떤가요?',
      zh: '使用保湿乳/霜后，您的皮肤有何反应？',
      options: [
        { id: 'absorbs', tr: 'Hemen emiyor, daha fazlası lazım', en: 'Absorbs quickly, needs more', de: 'Zieht sofort ein, braucht mehr', fr: 'Absorbe vite, en redemande', es: 'Se absorbe de inmediato, pide más', ru: 'Быстро впитывает, требует добавки', ar: 'تمتصه فوراً، وتحتاج للمزيد', ja: 'すぐに吸い込み、物足りない', ko: '즉시 흡수되어 더 발라야 함', zh: '瞬间吸收，仍感觉紧绷不够', scores: {"dry": 3} },
        { id: 'just_right', tr: 'Tam kıvamında, rahat hissettiriyor', en: 'Just right, feels comfortable', de: 'Genau richtig, fühlt sich gut an', fr: 'Parfait, sensation confortable', es: 'En su punto justo, se siente cómoda', ru: 'В самый раз, ощущение комфорта', ar: 'مناسب تماماً، مريح للبشرة', ja: 'ちょうど良く、心地よい', ko: '적당하고 편안함', zh: '恰到好处，感觉舒适', scores: {"normal": 2} },
        { id: 'some_oily', tr: 'Bazı bölgelerde fazla yağlı yapıyor', en: 'Makes some areas too oily', de: 'Macht manche Stellen zu fettig', fr: 'Rend certaines zones trop grasses', es: 'Deja algunas zonas demasiado grasas', ru: 'В некоторых зонах делает кожу жирной', ar: 'يجعل بعض المناطق دهنية أكثر من اللازم', ja: '部分的にベタつきが気になる', ko: '특정 부위가 너무 번들거림', zh: '部分区域变得过于油腻', scores: {"combination": 2} },
        { id: 'too_heavy', tr: 'Ağır hissettiriyor, daha fazla yağlanıyorum', en: 'Feels heavy, makes me more oily', de: 'Fühlt sich schwer an, fördert Fettglanz', fr: 'Sensation lourde, accentue le sébum', es: 'Se siente pesada, genera más grasa', ru: 'Ощущается тяжелым, вызывает жирность', ar: 'يبدو ثقيلاً ويزيد من إفراز الدهون', ja: '重く感じて余計にテカる', ko: '답답하고 더 번들거림', zh: '厚重闷痘，出油更多', scores: {"oily": 3} },
      ]
    },
    {
      id: 'texture',
      tr: 'Cildinizin genel dokusu nasıl?',
      en: 'What is your overall skin texture?',
      de: 'Wie ist Ihre allgemeine Hauttextur?',
      fr: 'Quelle est la texture générale de votre peau ?',
      es: '¿Cómo describirías la textura general de tu piel?',
      ru: 'Какова общая текстура вашей кожи?',
      ar: 'ما هو الملمس العام لبشرتك؟',
      ja: 'お肌の全体的なキメ・手触りは？',
      ko: '전반적인 피부결은 어떤가요?',
      zh: '您整体的皮肤质感如何？',
      options: [
        { id: 'rough', tr: 'Pürüzlü ve kaba', en: 'Rough and coarse', de: 'Rau und uneben', fr: 'Rugueuse et granuleuse', es: 'Áspera y rugosa', ru: 'Шероховатая и грубая', ar: 'خشنة وغير متساوية', ja: 'ザラつきがありごわつく', ko: '거칠고 푸석함', zh: '粗糙干燥', scores: {"dry": 2, "sensitive": 1} },
        { id: 'smooth', tr: 'Pürüzsüz ve yumuşak', en: 'Smooth and soft', de: 'Glatt und weich', fr: 'Lisse et douce', es: 'Suave y tersa', ru: 'Гладкая и мягкая', ar: 'ناعمة وملساء', ja: 'なめらかで柔らかい', ko: '매끄럽고 부드러움', zh: '平滑柔嫩', scores: {"normal": 3} },
        { id: 'bumpy', tr: 'Pürüzlü, siyah noktalı', en: 'Bumpy with blackheads', de: 'Uneben mit Mitessern', fr: 'Irrégulière avec points noirs', es: 'Irregular, con puntos negros', ru: 'Бугристая, с черными точками', ar: 'غير مستوية وبها رؤوس سوداء', ja: '黒ずみや凹凸がある', ko: '오돌토돌하고 블랙헤드가 있음', zh: '有黑头粉刺、闭口凹凸不平', scores: {"oily": 1, "acne": 2} },
        { id: 'uneven', tr: 'Bölgelere göre değişiyor', en: 'Varies by area', de: 'Variiert je nach Zone', fr: 'Variable selon les zones', es: 'Varía según la zona del rostro', ru: 'Разная в зависимости от зоны', ar: 'تختلف من منطقة لأخرى', ja: '部位によって異なる', ko: '부위에 따라 다름', zh: '因部位而异', scores: {"combination": 2} },
      ]
    },
  ],

  // Calculate skin type from answers
  calculateResult(answers) {
    const scores = { dry: 0, oily: 0, combination: 0, normal: 0, sensitive: 0, acne: 0 };

    answers.forEach(answer => {
      if (answer && answer.scores) {
        Object.entries(answer.scores).forEach(([type, score]) => {
          scores[type] += score;
        });
      }
    });

    // Find dominant type
    let maxType = 'normal';
    let maxScore = 0;
    Object.entries(scores).forEach(([type, score]) => {
      if (score > maxScore) { maxScore = score; maxType = type; }
    });

    // Check for secondary concerns
    const concerns = [];
    if (scores.sensitive >= 4 && maxType !== 'sensitive') concerns.push('sensitive');
    if (scores.acne >= 3 && maxType !== 'acne') concerns.push('acne');
    if (scores.dry >= 4 && maxType !== 'dry') concerns.push('dehydrated');

    return {
      primaryType: maxType,
      scores,
      concerns,
      timestamp: Date.now(),
    };
  },

  // Get skin type label
  getTypeLabel(type, lang) {
    const current = lang || (typeof I18N !== 'undefined' ? I18N.currentLang : 'tr');
    if (typeof I18N !== 'undefined') {
      const cap = type.charAt(0).toUpperCase() + type.slice(1);
      const translated = I18N.t('skinType' + cap);
      if (translated && translated !== ('skinType' + cap)) return translated;
    }
    const labels = {
      dry: { tr: 'Kuru Cilt', en: 'Dry Skin', de: 'Trockene Haut', fr: 'Peau sèche', es: 'Piel Seca', ru: 'Сухая кожа', ar: 'بشرة جافة', ja: '乾燥肌', ko: '건성 피부', zh: '干性肤质' },
      oily: { tr: 'Yağlı Cilt', en: 'Oily Skin', de: 'Fettige Haut', fr: 'Peau grasse', es: 'Piel Grasa', ru: 'Жирная кожа', ar: 'بشرة دهنية', ja: '脂性肌', ko: '지성 피부', zh: '油性肤质' },
      combination: { tr: 'Karma Cilt', en: 'Combination Skin', de: 'Mischhaut', fr: 'Peau mixte', es: 'Piel Mixta', ru: 'Комбинированная кожа', ar: 'بشرة مختلطة', ja: '混合肌', ko: '복합성 피부', zh: '混合性肤质' },
      normal: { tr: 'Normal Cilt', en: 'Normal Skin', de: 'Normale Haut', fr: 'Peau normale', es: 'Piel Normal', ru: 'Нормальная кожа', ar: 'بشرة عادية', ja: '普通肌', ko: '중성 피부', zh: '中性肤质' },
      sensitive: { tr: 'Hassas Cilt', en: 'Sensitive Skin', de: 'Empfindliche Haut', fr: 'Peau sensible', es: 'Piel Sensible', ru: 'Чувствительная кожа', ar: 'بشرة حساسة', ja: '敏感肌', ko: '민감성 피부', zh: '敏感性肤质' },
      acne: { tr: 'Akneye Yatkın Cilt', en: 'Acne-Prone Skin', de: 'Zu Akne neigende Haut', fr: 'Peau à tendance acnéique', es: 'Piel con Tendencia Acnéica', ru: 'Склонная к акне кожа', ar: 'بشرة معرضة لحب الشباب', ja: 'ニキビ肌', ko: '여드름성 피부', zh: '痘痘肌' },
    };
    return labels[type] ? (labels[type][current] || labels[type].en || labels[type].tr) : type;
  },

  // Get skin type emoji
  getTypeEmoji(type) {
    const emojis = { dry: '🏜️', oily: '💧', combination: '⚖️', normal: '✨', sensitive: '🌸', acne: '🔬' };
    return emojis[type] || '🧬';
  },

  // Get skin type description
  getTypeDesc(type, lang) {
    const current = lang || (typeof I18N !== 'undefined' ? I18N.currentLang : 'tr');
    const descs = {
      dry: {
        tr: 'Cildiniz nem kaybına yatkın. Zengin nemlendiriciler, hyaluronic asit ve seramid içeren ürünler idealdir. Sert temizleyicilerden kaçının.',
        en: 'Your skin is prone to moisture loss. Rich moisturizers with hyaluronic acid and ceramides are ideal. Avoid harsh cleansers.',
        de: 'Ihre Haut neigt zu Feuchtigkeitsverlust. Reichhaltige Feuchtigkeitscremes mit Hyaluronsäure und Ceramiden sind ideal. Vermeiden Sie scharfe Reinigungsmittel.',
        fr: 'Votre peau a tendance à perdre son hydratation. Les crèmes riches en acide hyaluronique et céramides sont idéales. Évitez les nettoyants agressifs.',
        es: 'Tu piel tiende a perder humedad. Las cremas hidratantes ricas, con ácido hialurónico y ceramidas son ideales. Evita los limpiadores agresivos.',
        ru: 'Ваша кожа склонна к потере влаги. Идеальны насыщенные кремы с гиалуроновой кислотой и церамидами. Избегайте жестких очищающих средств.',
        ar: 'بشرتك عرضة لفقدان الرطوبة. المرطبات الغنية بحمض الهيالورونيك والسيراميد مثالية. تجنبي المنظفات القاسية.',
        ja: '肌の水分が失われやすい状態です。ヒアルロン酸やセラミド配合のリッチな保湿剤が最適です。強い洗顔料は避けてください。',
        ko: '피부 수분 손실이 발생하기 쉽습니다. 히알루론산과 세라마이드가 풍부한 보습제가 이상적입니다. 자극적인 클렌저는 피하세요.',
        zh: '肌肤容易流失水分。富含透明质酸和神经酰胺的滋润型保湿霜是理想选择。请避免使用刺激性洁面产品。'
      },
      oily: {
        tr: 'Cildiniz fazla sebum üretiyor. Hafif, oil-free nemlendiriciler ve niacinamide tercih edin. BHA (salisilik asit) gözenekleri temizler.',
        en: 'Your skin overproduces sebum. Choose lightweight, oil-free moisturizers with niacinamide. BHA (salicylic acid) clears pores.',
        de: 'Ihre Haut produziert zu viel Sebum. Wählen Sie leichte, ölfreie Feuchtigkeitscremes mit Niacinamid. BHA (Salicylsäure) klärt Poren.',
        fr: 'Votre peau produit un excès de sébum. Choisissez des soins légers sans huile avec de la niacinamide. Le BHA (acide salicylique) purifie les pores.',
        es: 'Tu piel produce exceso de sebo. Elige hidratantes ligeros, sin aceites y con niacinamida. El BHA (ácido salicílico) limpia los poros.',
        ru: 'Ваша кожа вырабатывает избыток себума. Выбирайте легкие матирующие флюиды без масел и с ниацинамидом. BHA очищает поры.',
        ar: 'تفرز بشرتك زيوتاً زائدة. اختاري مرطبات خفيفة خالية من الزيوت مع النياسيناميد. حمض الساليسيليك ينظف المسام بفعالية.',
        ja: '皮脂分泌が活発です。ナイアシンアミド配合のオイルフリーで軽い保湿剤がおすすめです。BHAが毛穴を清潔に保ちます。',
        ko: '피지가 과다 분비됩니다. 나이아신아마이드가 함유된 가볍고 오일 프리 보습제를 선택하세요. BHA가 모공을 정돈합니다.',
        zh: '皮脂分泌过剩。推荐使用含有烟酰胺的轻盈无油保湿乳。BHA（水杨酸）有助于疏通清洁毛孔。'
      },
      combination: {
        tr: 'T-bölgeniz yağlı, yanaklarınız normal/kuru. Bölgesel bakım yapın — T-bölgeye hafif, yanakları zengin ürünle nemlendirin.',
        en: 'Your T-zone is oily while cheeks are normal/dry. Use zone-specific care — lighter on T-zone, richer on cheeks.',
        de: 'Ihre T-Zone ist ölig, während die Wangen normal oder trocken sind. Nutzen Sie zonenspezifische Pflege.',
        fr: 'Votre zone T est grasse tandis que les joues sont normales à sèches. Utilisez des soins ciblés par zone.',
        es: 'Tu zona T es grasa y tus mejillas normales o secas. Aplica cuidado por zonas: más ligero en la zona T y más rico en las mejillas.',
        ru: 'Т-зона жирная, а щеки нормальные или сухие. Используйте зональный уход.',
        ar: 'منطقة T دهنية بينما الخدود عادية أو جافة. استخدمي عناية مخصصة لكل منطقة.',
        ja: 'Tゾーンはテカリやすく頬は普通〜乾燥。Tゾーンにはさっぱり、頬にはリッチな保湿を。',
        ko: 'T존은 번들거리고 볼은 보통 또는 건조합니다. 부위별 맞춤 케어로 T존은 가볍게, 볼은 촉촉하게 관리하세요.',
        zh: 'T区偏油而两颊正常或偏干。分区护理：T区使用清爽控油产品，脸颊加强滋润。'
      },
      normal: {
        tr: 'Cildiniz dengeli ve sağlıklı. Temel bir rutin yeterli. Antioksidanlarla koruma ve SPF ile günlük bakım öneririz.',
        en: 'Your skin is balanced and healthy. A basic routine is sufficient. We recommend antioxidant protection and daily SPF.',
        de: 'Ihre Haut ist ausgeglichen und gesund. Eine Basisroutine mit Antioxidantien und Sonnenschutz reicht aus.',
        fr: 'Votre peau est équilibrée et saine. Une routine de base avec des antioxydants et un SPF quotidien suffit.',
        es: 'Tu piel está equilibrada y saludable. Una rutina básica es suficiente. Recomendamos protección antioxidante y protector solar diario.',
        ru: 'Ваша кожа сбалансирована и здорова. Достаточно базового ухода, антиоксидантов и защиты SPF.',
        ar: 'بشرتك متوازنة وصحية. روتين أساسي مع مضادات الأكسدة وواقي شمس يومي يكفي للحفاظ على نضارتها.',
        ja: 'バランスが整った健康的な肌です。抗酸化ケアと毎日の紫外線対策を中心とした基本ルーティンが最適です。',
        ko: '피부가 균형 잡히고 건강합니다. 항산화 보호와 매일 SPF 자외선 차단을 포함한 기본 루틴으로 충분합니다.',
        zh: '肌肤健康平衡。维持基础护肤即可，建议注重抗氧化修护与每日防晒保护。'
      },
      sensitive: {
        tr: 'Cildiniz hassas ve reaksiyona yatkın. Parfümsüz, hipoalerjenik ürünler kullanın. Seramid ve aloe vera yatıştırıcıdır.',
        en: 'Your skin is sensitive and reactive. Use fragrance-free, hypoallergenic products. Ceramides and aloe vera are soothing.',
        de: 'Ihre Haut ist empfindlich. Verwenden Sie parfümfreie, hypoallergene Produkte. Ceramide und Aloe Vera wirken beruhigend.',
        fr: 'Votre peau est sensible et réactive. Utilisez des produits hypoallergéniques et sans parfum. Les céramides apaisent.',
        es: 'Tu piel es sensible y reactiva. Usa productos hipoalergénicos sin fragancia. Las ceramidas y el aloe vera son calmantes.',
        ru: 'Ваша кожа чувствительна и склонна к реакциям. Используйте гипоаллергенные средства без отдушек. Церамиды успокаивают.',
        ar: 'بشرتك حساسة وسريعة التفاعل. استخدمي منتجات خالية من العطور ومضادة للحساسية مع السيراميد المهدئ.',
        ja: '敏感で刺激を受けやすい肌です。無香料・低刺激性の製品を選び、セラミド等で優しく鎮静しましょう。',
        ko: '민감하고 자극에 취약한 피부입니다. 무향 저자극 제품을 사용하고 세라마이드와 진정 성분을 챙겨주세요.',
        zh: '肌肤屏障脆弱易敏感。请选用无香精、低敏配方产品，神经酰胺和芦荟能有效舒缓修护。'
      },
      acne: {
        tr: 'Cildiniz akneye yatkın. Salisilik asit, niacinamide ve benzoil peroksit etkilidir. Non-komedojenik ürünler seçin.',
        en: 'Your skin is acne-prone. Salicylic acid, niacinamide, and benzoyl peroxide are effective. Choose non-comedogenic products.',
        de: 'Ihre Haut neigt zu Akne. Salicylsäure und Niacinamid sind wirksam. Wählen Sie nicht-komedogene Produkte.',
        fr: 'Votre peau est sujette à l\'acné. L\'acide salicylique et la niacinamide sont efficaces. Choisissez des soins non comédogènes.',
        es: 'Tu piel tiene tendencia al acné. El ácido salicílico, la niacinamida y el peróxido de benzoilo son eficaces. Elige productos no comedogénicos.',
        ru: 'Кожа склонна к воспалениям. Салициловая кислота, ниацинамид и некомедогенные формулы наиболее эффективны.',
        ar: 'بشرتك معرضة للحبوب. حمض الساليسيليك والنياسيناميد فعالان جداً. احرصي على اختيار منتجات غير مسببة للانسداد.',
        ja: 'ニキビができやすい肌質です。サリチル酸やナイアシンアミドが効果的です。ノンコメドジェニック製品を選びましょう。',
        ko: '여드름이 잘 생기는 피부입니다. 살리실산과 나이아신아마이드가 효과적이며 논코메도제닉 제품을 선택하세요.',
        zh: '容易长痘生暗疮。水杨酸和烟酰胺针对改善有效，务必选择标注不致粉刺（Non-comedogenic）的产品。'
      },
    };
    return descs[type] ? (descs[type][current] || descs[type].en || descs[type].tr) : '';
  },
};

