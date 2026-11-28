// ===== INGREDIENT ENCYCLOPEDIA MODULE =====
const ENCYCLOPEDIA = {
  categories: [
  {
    "id": "humectant",
    "tr": "Nemlendiriciler",
    "en": "Humectants",
    "ru": "Увлажнители",
    "icon": "💧",
    "es": "Humectantes",
    "de": "Feuchtigkeitsspender",
    "fr": "Humectants",
    "ar": "مرطبات جاذبة للماء",
    "ja": "保湿剤・保水成分",
    "ko": "보습제",
    "zh": "水相保湿剂"
  },
  {
    "id": "active",
    "tr": "Aktif İçerikler",
    "en": "Active Ingredients",
    "ru": "Активные ингредиенты",
    "icon": "⚡",
    "es": "Ingredientes Activos",
    "de": "Aktive Wirkstoffe",
    "fr": "Actifs Puissants",
    "ar": "مكونات فعالة",
    "ja": "高機能アクティブ成分",
    "ko": "활성 유효 성분",
    "zh": "功效活性成分"
  },
  {
    "id": "antioxidant",
    "tr": "Antioksidanlar",
    "en": "Antioxidants",
    "ru": "Антиоксиданты",
    "icon": "🛡️",
    "es": "Antioxidantes",
    "de": "Antioxidantien",
    "fr": "Antioxydants",
    "ar": "مضادات الأكسدة",
    "ja": "抗酸化成分",
    "ko": "항산화제",
    "zh": "抗氧化剂"
  },
  {
    "id": "exfoliant",
    "tr": "Eksfoliyanlar",
    "en": "Exfoliants",
    "ru": "Эксфолианты",
    "icon": "✨",
    "es": "Exfoliantes",
    "de": "Peelings & Säuren",
    "fr": "Exfoliants",
    "ar": "مقشرات وأحماض",
    "ja": "角質ケア成分・ピーリング酸",
    "ko": "각질제거제",
    "zh": "化学去角质成分"
  },
  {
    "id": "soothing",
    "tr": "Yatıştırıcılar",
    "en": "Soothing Agents",
    "ru": "Успокаивающие средства",
    "icon": "🌿",
    "es": "Calmantes",
    "de": "Beruhigende Wirkstoffe",
    "fr": "Soins Apaisants",
    "ar": "مهدئات ومسكنات للبشرة",
    "ja": "鎮静・抗炎症成分",
    "ko": "진정 완화 성분",
    "zh": "舒缓镇静成分"
  },
  {
    "id": "barrier",
    "tr": "Bariyer Onarımı",
    "en": "Barrier Repair",
    "ru": "Восстановление барьера",
    "icon": "🔒",
    "es": "Reparación de Barrera",
    "de": "Barriere-Reparatur",
    "fr": "Réparation de la Barrière",
    "ar": "ترميم حاجز البشرة",
    "ja": "肌バリア修復成分",
    "ko": "피부 장벽 강화제",
    "zh": "屏障修护成分"
  },
  {
    "id": "preservative",
    "tr": "Koruyucular",
    "en": "Preservatives",
    "ru": "Консерванты",
    "icon": "🧫",
    "es": "Conservantes",
    "de": "Konservierungsmittel",
    "fr": "Conservateurs",
    "ar": "مواد حافظة آمنة",
    "ja": "防腐・安定化成分",
    "ko": "보존제",
    "zh": "安全防腐成分"
  },
  {
    "id": "emollient",
    "tr": "Yumuşatıcılar",
    "en": "Emollients",
    "ru": "Эмоленты",
    "icon": "🧈",
    "es": "Emolientes",
    "de": "Geschmeidig machende Öle",
    "fr": "Émollients",
    "ar": "ملينات ومغذيات للبشرة",
    "ja": "エモリエント・柔軟保湿オイル",
    "ko": "에몰리언트 유연제",
    "zh": "润肤油脂"
  }
],

  concerns: [
  {
    "id": "acne",
    "tr": "Akne & Sivilce",
    "en": "Acne & Breakouts",
    "ru": "Акне и прыщи",
    "icon": "🟥",
    "desc": {
      "tr": "Gözeneklerin tıkanması ve bakteri oluşumu sonucu meydana gelen iltihaplı durumdur.",
      "en": "An inflammatory condition caused by clogged pores and bacterial growth.",
      "ru": "Воспалительное состояние, вызванное закупоркой пор и ростом бактерий.",
      "es": "Afección inflamatoria causada por poros obstruidos y proliferación bacteriana.",
      "de": "Entzündlicher Zustand durch verstopfte Poren und Bakterien.",
      "fr": "Affections inflammatoires dues aux pores obstrués et aux bactéries.",
      "ar": "حالة التهابية ناتجة عن انسداد المسام وتكاثر البكتيريا.",
      "ja": "毛穴の詰まりとアクネ菌の増殖によって起こる炎症状態です。",
      "ko": "모공 막힘과 박테리아 증식으로 인해 발생하는 염증성 피부 상태입니다.",
      "zh": "因毛孔堵塞及痤疮丙酸杆菌滋生引发的局部炎症性问题。"
    },
    "es": "Acné y Granos",
    "de": "Akne & Pickel",
    "fr": "Acné & Boutons",
    "ar": "حب الشباب والبثور",
    "ja": "ニキビ・吹き出物",
    "ko": "여드름 및 트러블",
    "zh": "痘痘粉刺与痤疮"
  },
  {
    "id": "pores",
    "tr": "Geniş Gözenekler",
    "en": "Enlarged Pores",
    "ru": "Расширенные поры",
    "icon": "🔘",
    "desc": {
      "tr": "Aşırı sebum üretimi ve elastikiyet kaybı sonucu gözeneklerin daha belirgin hale gelmesidir.",
      "en": "Pores becoming more visible due to excessive sebum production and loss of elasticity.",
      "ru": "Поры становятся более заметными из-за избыточной выработки кожного сала и потери эластичности.",
      "es": "Poros más visibles debido a la producción excesiva de sebo y pérdida de firmeza.",
      "de": "Sichtbare Poren durch Talgüberschuss und Elastizitätsverlust.",
      "fr": "Pores visibles liés à l'excès de sébum et à la perte d'élasticité.",
      "ar": "اتساع المسام نتيجة زيادة إفراز الدهون وفقدان مرونة الجلد.",
      "ja": "過剰な皮脂分泌やハリ不足により毛穴が広がって見える状態です。",
      "ko": "과도한 피지 분비와 피부 탄력 저하로 인해 모공이 확장된 상태입니다.",
      "zh": "因皮脂分泌旺盛及胶原弹力蛋白流失导致的毛孔扩张。"
    },
    "es": "Poros Dilatados",
    "de": "Vergrößerte Poren",
    "fr": "Pores Dilatés",
    "ar": "المسام الواسعة",
    "ja": "毛穴の開き",
    "ko": "넓은 모공",
    "zh": "毛孔粗大"
  },
  {
    "id": "dark_spots",
    "tr": "Leke & Ton Eşitsizliği",
    "en": "Dark Spots & Pigmentation",
    "ru": "Пигментация",
    "icon": "🟫",
    "desc": {
      "tr": "Güneş, sivilce sonrası veya hormonal nedenlerle oluşan melanin birikmesidir.",
      "en": "Melanin buildup caused by sun, post-acne, or hormonal reasons.",
      "ru": "Накопление меланина, вызванное солнцем, постакне или гормональными причинами.",
      "es": "Acumulación de melanina causada por el sol, marcas post-acné o cambios hormonales.",
      "de": "Melaninansammlung durch Sonne, Post-Akne oder Hormone.",
      "fr": "Accumulation de mélanine due au soleil, aux cicatrices ou aux hormones.",
      "ar": "تراكم صبغة الميلانين بسبب الشمس أو آثار الحبوب أو التغيرات الهرمونية.",
      "ja": "紫外線、ニキビ跡、ホルモンバランスによってメラニンが過剰蓄積した状態です。",
      "ko": "자외선, 여드름 자국, 호르몬 등으로 인해 멜라닌이 침착된 상태입니다.",
      "zh": "紫外线照射、痘印残留或内分泌变化引起的黑色素异常沉积。"
    },
    "es": "Manchas y Pigmentación",
    "de": "Dunkle Flecken & Pigmentierung",
    "fr": "Taches & Pigmentation",
    "ar": "البقع الداكنة والتصبغات",
    "ja": "シミ・色素沈着",
    "ko": "기미/잡티 및 색소 침착",
    "zh": "色斑痘印与色素沉着"
  },
  {
    "id": "barrier",
    "tr": "Zayıf Cilt Bariyeri",
    "en": "Weak Skin Barrier",
    "ru": "Слабый барьер кожи",
    "icon": "🛡️",
    "desc": {
      "tr": "Cildin dış etkenlere karşı koruma kalkanının zayıflaması; hassasiyet ve kurulukla kendini gösterir.",
      "en": "Weakening of the skin's protective shield against external factors; manifests as sensitivity and dryness.",
      "ru": "Ослабление защитного барьера кожи; проявляется в виде чувствительности и сухости.",
      "es": "Debilitamiento del escudo protector de la piel; se manifiesta con tirantez y sequedad.",
      "de": "Schwächung des Schutzschilds, führt zu Empfindlichkeit und Trockenheit.",
      "fr": "Bouclier protecteur affaibli se manifestant par tiraillements et rougeurs.",
      "ar": "تلف الحاجز الواقي للبشرة مما يسبب تهيجاً وجفافاً سريعاً.",
      "ja": "肌の保護バリアが乱れ、乾燥や外部刺激を受けやすくなった状態です。",
      "ko": "외부 유해 환경으로부터 보호하는 장벽이 약화되어 민감하고 건조해진 상태입니다.",
      "zh": "角质层保护屏障功能弱化，表现为易敏感刺痛、泛红及脱屑干燥。"
    },
    "es": "Barrera Cutánea Debilitada",
    "de": "Geschwächte Hautbarriere",
    "fr": "Barrière Cutanée Fragilisée",
    "ar": "ضعف حاجز البشرة",
    "ja": "肌バリア機能の低下",
    "ko": "손상된 피부 장벽",
    "zh": "受损脆弱肌肤屏障"
  },
  {
    "id": "dryness",
    "tr": "Kuruluk & Nemsizlik",
    "en": "Dryness & Dehydration",
    "ru": "Сухость и обезвоженность",
    "icon": "🏜️",
    "desc": {
      "tr": "Cildin yağ (kuruluk) veya su (nemsizlik) eksikliği çekmesi durumudur.",
      "en": "The condition where the skin lacks oil (dryness) or water (dehydration).",
      "ru": "Состояние, при котором коже не хватает жира (сухость) или воды (обезвоженность).",
      "es": "Falta de grasa (sequedad) o falta de agua (deshidratación) en la piel.",
      "de": "Mangel an Feuchtigkeit und Lipiden in der Hornschicht.",
      "fr": "Manque d'eau et de lipides essentiels dans la peau.",
      "ar": "نقص الماء والدهون الأساسية في طبقات الجلد الخارجية.",
      "ja": "角質層の水分と油分が不足し、つっぱりやカサつきが生じる状態です。",
      "ko": "피부 각질층의 수분과 지질이 부족하여 당김과 각질이 발생하는 상태입니다.",
      "zh": "角质层水脂失衡、含水量严重不足导致的紧绷起皮状态。"
    },
    "es": "Sequedad y Deshidratación",
    "de": "Trockenheit & Dehydrierung",
    "fr": "Sécheresse & Déshydratation",
    "ar": "الجفاف ونقص الرطوبة",
    "ja": "乾燥・水分不足",
    "ko": "건조함 및 수분 부족",
    "zh": "干燥缺水与紧绷"
  },
  {
    "id": "aging",
    "tr": "Yaşlanma & Kırışıklık",
    "en": "Aging & Wrinkles",
    "ru": "Старение и морщины",
    "icon": "⏳",
    "desc": {
      "tr": "Kolajen üretiminin yavaşlamasıyla oluşan çizgi ve sarkmalardır.",
      "en": "Lines and sagging caused by slowing collagen production.",
      "ru": "Морщины и обвисание кожи, вызванные замедлением выработки коллагена.",
      "es": "Líneas finas y flacidez causadas por la disminución natural de colágeno.",
      "de": "Rückgang von Kollagen und Elastizität führt zu Linien.",
      "fr": "Diminution du collagène provoquant ridules et perte de fermeté.",
      "ar": "تراجع الكولاجين والمرونة مما يؤدي إلى ظهور الخطوط والتجاعيد.",
      "ja": "コラーゲン減少や弾力低下により小じわやハリ不足が生じる状態です。",
      "ko": "콜라겐과 엘라스틴 감소로 인해 잔주름과 탄력 저하가 발생하는 상태입니다.",
      "zh": "真皮层胶原蛋白与弹性纤维流失带来的细纹与轮廓松弛问题。"
    },
    "es": "Envejecimiento y Arrugas",
    "de": "Hautalterung & Fältchen",
    "fr": "Signes de l'Âge & Ridules",
    "ar": "علامات التقدم في السن",
    "ja": "小じわ・エイジングサイン",
    "ko": "피부 노화 및 주름",
    "zh": "初老细纹与松弛"
  },
  {
    "id": "redness",
    "tr": "Kızarıklık & Hassasiyet",
    "en": "Redness & Sensitivity",
    "ru": "Покраснение и чувствительность",
    "icon": "🌸",
    "desc": {
      "tr": "Cildin dış etkenlere veya genetik faktörlere karşı aşırı tepki vermesidir.",
      "en": "Skin reacting excessively to external factors or genetic factors.",
      "ru": "Кожа чрезмерно реагирует на внешние или генетические факторы.",
      "es": "Piel que reacciona de forma reactiva o excesiva a factores externos o genéticos.",
      "de": "Erweiterte Gefäße und Hyperreaktivität der empfindlichen Haut.",
      "fr": "Hyper-réactivité cutanée et petits vaisseaux dilatés.",
      "ar": "فرط تفاعل الأوعية الدموية وحساسية سريعة للعوامل الخارجية.",
      "ja": "毛細血管の拡張や外部刺激に対する過敏反応による赤みです。",
      "ko": "혈관 확장 및 외부 자극에 대한 과민 반응으로 인한 붉은기입니다.",
      "zh": "毛细血管扩张或屏障受损引发的面部潮红发热与不适反应。"
    },
    "es": "Enrojecimiento y Sensibilidad",
    "de": "Rötungen & Reizungen",
    "fr": "Rougeurs & Irritations",
    "ar": "الاحمرار والتهيج",
    "ja": "赤み・炎症",
    "ko": "붉은기 및 자극",
    "zh": "泛红灼热与受刺激"
  },
  {
    "id": "dullness",
    "tr": "Donukluk & Matlık",
    "en": "Dullness & Lack of Glow",
    "ru": "Тусклость",
    "icon": "☁️",
    "desc": {
      "tr": "Ölü hücrelerin birikmesi ve kan dolaşımının yavaşlaması sonucu cildin ışıltısını kaybetmesidir.",
      "en": "Skin losing its radiance due to dead cell buildup and slow blood circulation.",
      "ru": "Кожа теряет сияние из-за накопления мертвых клеток и замедленного кровообращения.",
      "es": "Pérdida de luminosidad por acumulación de células muertas y circulación lenta.",
      "de": "Verlangsamte Zellerneuerung und stumpfe Hautoberfläche.",
      "fr": "Ralentissement du renouvellement cellulaire et teint sans vitalité.",
      "ar": "تباطؤ تجدد الخلايا وتراكم الشوائب مما يفقد الوجه إشراقته.",
      "ja": "ターンオーバーの乱れや角質肥厚により肌の明るさが失われた状態です。",
      "ko": "턴오버 주기 지연으로 인해 각질이 쌓여 안색이 어두워진 상태입니다.",
      "zh": "细胞更新代谢缓慢、老废角质堆积导致的光泽感缺失。"
    },
    "es": "Piel Apagada y Sin Brillo",
    "de": "Fahle Haut & Müder Teint",
    "fr": "Teint Terne & Manque d'Éclat",
    "ar": "شحوب البشرة وفقدان النضارة",
    "ja": "くすみ・透明感不足",
    "ko": "칙칙함 및 생기 부족",
    "zh": "暗沉无光与气色不佳"
  },
  {
    "id": "blackhead",
    "tr": "Siyah Nokta",
    "en": "Blackheads",
    "ru": "Черные точки",
    "icon": "⚫",
    "desc": {
      "tr": "Gözeneklerdeki yağın oksitlenerek kararmasıdır.",
      "en": "Oxidation of oil in pores, causing it to darken.",
      "ru": "Окисление кожного сала в порах, вызывающее их потемнение.",
      "es": "Oxidación de la grasa acumulada en los poros que hace que se oscurezca."
    },
    "es": "Puntos Negros"
  },
  {
    "id": "whitehead",
    "tr": "Beyaz Nokta",
    "en": "Whiteheads",
    "ru": "Белые точки",
    "icon": "⚪",
    "desc": {
      "tr": "Gözeneklerin üzerinde ince bir deri tabakasıyla kapalı kalmış yağ birikintisidir.",
      "en": "Oil buildup trapped in pores under a thin layer of skin.",
      "ru": "Скопление кожного сала, запертое в порах под тонким слоем кожи.",
      "es": "Acumulación de grasa atrapada bajo una fina capa superficial de la piel."
    },
    "es": "Puntos Blancos"
  },
  {
    "id": "sagging",
    "tr": "Sarkma",
    "en": "Sagging",
    "ru": "Обвисание",
    "icon": "🔻",
    "desc": {
      "tr": "Elastin ve kolajen liflerinin gevşemesiyla yüz ovalinin bozulmasıdır.",
      "en": "Loss of facial contour due to loosening of elastin and collagen fibers.",
      "ru": "Потеря контура лица из-за ослабления волокон эластина и коллагена.",
      "es": "Pérdida del contorno facial por relajación de las fibras de elastina y colágeno."
    },
    "es": "Flacidez"
  },
  {
    "id": "scars",
    "tr": "Skar & İzler",
    "en": "Scars",
    "ru": "Шрамы и следы",
    "icon": "〰️",
    "desc": {
      "tr": "Geçmiş yaralanma veya sivilcelerden kalan doku hasarlarıdır.",
      "en": "Tissue damage remaining from past injuries or acne.",
      "ru": "Повреждение тканей, оставшееся от прошлых травм или акне.",
      "es": "Daño tisular remanente de lesiones cutáneas o brotes pasados de acné."
    },
    "es": "Cicatrices y Marcas"
  },
  {
    "id": "oiliness",
    "tr": "Aşırı Yağlılık",
    "en": "Excess Oiliness",
    "ru": "Излишняя жирность",
    "icon": "🪔",
    "desc": {
      "tr": "Sebum (cilt yağı) üretiminin normalden fazla olmasıdır.",
      "en": "Overproduction of sebum (skin oil).",
      "ru": "Избыточная выработка кожного сала.",
      "es": "Producción de sebo superior a los niveles normales."
    },
    "es": "Exceso de Grasa"
  },
  {
    "id": "sun_damage",
    "tr": "Güneş Hasarı",
    "en": "Sun Damage",
    "ru": "Солнечное повреждение",
    "icon": "☀️",
    "desc": {
      "tr": "UV ışınlarına uzun süre maruz kalmanın ciltte yarattığı tahribattır.",
      "en": "Damage caused by prolonged exposure to UV rays.",
      "ru": "Повреждение, вызванное длительным воздействием ультрафиолетовых лучей.",
      "es": "Deterioro cutáneo causado por la exposición acumulada a los rayos UV."
    },
    "es": "Daño Solar"
  },
  {
    "id": "rough_texture",
    "tr": "Pürüzlü Doku",
    "en": "Rough Texture",
    "ru": "Неровная текстура",
    "icon": "🌵",
    "desc": {
      "tr": "Ölü cilt hücrelerinin birikimi veya nem eksikliği sonucu oluşan düzensiz cilt yüzeyidir.",
      "en": "Irregular skin surface resulting from dead skin cell buildup or lack of moisture.",
      "ru": "Нерегулярная поверхность кожи в результате накопления мертвых клеток или недостатка влаги.",
      "es": "Superficie cutánea irregular por acumulación de células muertas o deshidratación."
    },
    "es": "Textura Áspera"
  },
  {
    "id": "eczema",
    "tr": "Egzama (Atopik Dermatit)",
    "en": "Eczema (Atopic Dermatitis)",
    "ru": "Экзема",
    "icon": "🥀",
    "desc": {
      "tr": "Ciltte kızarıklık, kaşıntı ve iltihaplanmaya neden olan kronik bir cilt rahatsızlığıdır.",
      "en": "A chronic skin condition causing redness, itching, and inflammation.",
      "ru": "Хроническое заболевание кожи, вызывающее покраснение, зуд и воспаление.",
      "es": "Afección crónica caracterizada por sequedad extrema, picor y rojeces."
    },
    "es": "Eccema (Dermatitis Atópica)"
  },
  {
    "id": "sun_sensitivity",
    "tr": "Güneş Hassasiyeti",
    "en": "Sun Sensitivity",
    "ru": "Чувствительность к солнцу",
    "icon": "⛱️",
    "desc": {
      "tr": "Güneş ışığına karşı cildin anormal ve aşırı tepki vermesidir.",
      "en": "An abnormal and excessive reaction of the skin to sunlight.",
      "ru": "Аномальная и чрезмерная реакция кожи на солнечный свет.",
      "es": "Respuesta anormal y exagerada de la piel ante la radiación solar."
    },
    "es": "Sensibilidad al Sol"
  },
  {
    "id": "contact_dermatitis",
    "tr": "Kontakt Dermatit",
    "en": "Contact Dermatitis",
    "ru": "Контактный дерматит",
    "icon": "🛑",
    "desc": {
      "tr": "Cildin tahriş edici veya alerjen bir maddeyle teması sonucu oluşan iltihaplanmadır.",
      "en": "Inflammation caused by the skin coming into contact with an irritant or allergen.",
      "ru": "Воспаление, вызванное контактом кожи с раздражителем или аллергеном.",
      "es": "Inflamación provocada por el contacto con agentes irritantes o alérgenos."
    },
    "es": "Dermatitis de Contacto"
  },
  {
    "id": "hives",
    "tr": "Kurdeşen (Ürtiker)",
    "en": "Hives (Urticaria)",
    "ru": "Крапивница",
    "icon": "📛",
    "desc": {
      "tr": "Alerjik reaksiyonlar sonucu ciltte aniden beliren, kaşıntılı ve kabarık döküntülerdir.",
      "en": "Itchy, raised rashes that suddenly appear on the skin due to allergic reactions.",
      "ru": "Зудящие, выпуклые высыпания, которые внезапно появляются на коже из-за аллергических реакций.",
      "es": "Erupciones pruriginosas e inflamadas surgidas por reacciones alérgicas repentinas."
    },
    "es": "Urticaria"
  },
  {
    "id": "psoriasis",
    "tr": "Sedef Hastalığı (Psoriasis)",
    "en": "Psoriasis",
    "ru": "Псориаз",
    "icon": "❄️",
    "desc": {
      "tr": "Cilt hücrelerinin normalden çok daha hızlı çoğalmasıyla oluşan pullanma ve kızarıklıklardır.",
      "en": "Scaling and redness caused by skin cells multiplying much faster than normal.",
      "ru": "Шелушение и покраснение, вызванные слишком быстрым размножением клеток кожи.",
      "es": "Descamación acelerada y rojeces por renovación celular anormalmente rápida."
    },
    "es": "Psoriasis"
  },
  {
    "id": "rosacea",
    "tr": "Rozasea (Gül Hastalığı)",
    "en": "Rosacea",
    "ru": "Розацеа",
    "icon": "🌹",
    "desc": {
      "tr": "Özellikle yüz bölgesinde kızarıklık, belirgin kılcal damarlar ve bazen sivilce benzeri kabartılarla karakterize durumdur.",
      "en": "A condition characterized by redness, visible blood vessels, and sometimes pimple-like bumps, especially on the face.",
      "ru": "Состояние, характеризующееся покраснением, видимыми кровеносными сосудами и иногда прыщеобразными бугорками, особенно на лице.",
      "es": "Enrojecimiento facial recurrente, capilares visibles y posible inflamación."
    },
    "es": "Rosácea"
  },
  {
    "id": "seborrheic_dermatitis",
    "tr": "Seboreik Dermatit",
    "en": "Seborrheic Dermatitis",
    "ru": "Себорейный дерматит",
    "icon": "🍂",
    "desc": {
      "tr": "Genellikle saç derisi ve yüzde yağlı, pullu ve kaşıntılı döküntülere neden olan durumdur.",
      "en": "A condition that causes oily, scaly, and itchy rashes, usually on the scalp and face.",
      "ru": "Состояние, вызывающее жирные, чешуйчатые и зудящие высыпания, обычно на коже головы и лице.",
      "es": "Zonas escamosas, grasas y con picor, principalmente en cuero cabelludo y rostro."
    },
    "es": "Dermatitis Seborreica"
  },
  {
    "id": "vitiligo",
    "tr": "Vitiligo",
    "en": "Vitiligo",
    "ru": "Витилиго",
    "icon": "🧩",
    "desc": {
      "tr": "Ciltteki melanin pigmentinin kaybı sonucu beyaz lekelerin oluştuğu bir cilt hastalığıdır.",
      "en": "A skin disease in which white patches appear due to the loss of melanin pigment in the skin.",
      "ru": "Кожное заболевание, при котором появляются белые пятна из-за потери пигмента меланина в коже.",
      "es": "Manchas claras por pérdida progresiva de pigmentación melánica."
    },
    "es": "Vitíligo"
  },
  {
    "id": "skin_cancer",
    "tr": "Cilt Kanseri (Melanom Dahil)",
    "en": "Skin Cancer (Including Melanoma)",
    "ru": "Рак кожи",
    "icon": "⚠️",
    "desc": {
      "tr": "Cilt hücrelerinin anormal büyümesi sonucu oluşan ciddi bir sağlık durumudur.",
      "en": "A serious health condition resulting from the abnormal growth of skin cells.",
      "ru": "Серьезное заболевание, возникающее в результате аномального роста клеток кожи.",
      "es": "Proliferación celular anormal desencadenada por daño acumulativo por radiación UV."
    },
    "es": "Cáncer de Piel"
  }
],

  ingredients: [
    {
        "name": "Hyaluronic Acid",
        "name_localized": {
            "tr": "Hyaluronik Asit",
            "en": "Hyaluronic Acid",
            "ru": "Гиалуроновая кислота",
            "es": "Ácido Hialurónico"
        },
        "category": "humectant",
        "goodFor": {
            "tr": [
                "Kuruluk",
                "Dehidrasyon",
                "İnce çizgiler",
                "Dolgunluk kaybı"
            ],
            "en": [
                "Dryness",
                "Dehydration",
                "Fine lines",
                "Loss of plumpness"
            ],
            "ru": [
                "Сухость",
                "Обезвоженность",
                "Морщины",
                "Потеря упругости"
            ],
            "es": [
                "Sequedad",
                "Deshidratación",
                "Líneas finas",
                "Pérdida de volumen"
            ]
        },
        "howToUse": {
            "tr": "Nemli cilde uygulayın, ardından nemlendirici sürün.",
            "en": "Apply to damp skin, then seal with moisturizer.",
            "ru": "Наносите на влажную кожу, затем закрепите увлажняющим кремом.",
            "es": "Aplica sobre la piel húmeda y sella inmediatamente con tu crema hidratante."
        },
        "frequency": {
            "tr": "Sabah ve akşam, her gün.",
            "en": "Morning and evening, daily.",
            "ru": "Утром и вечером, ежедневно.",
            "es": "Mañana y noche, todos los días."
        },
        "dontCombine": {
            "tr": [
                "Tek başına kuru ortamda (nemi çeker ve cildi kurutur)"
            ],
            "en": [
                "Alone in dry climates (draws moisture away from skin)"
            ],
            "ru": [
                "В одиночку в сухом климате (вытягивает влагу из кожи)"
            ],
            "es": [
                "Solo en climas muy secos (puede extraer humedad de la piel)"
            ]
        },
        "bestWith": {
            "tr": [
                "Niacinamide",
                "Seramidler",
                "Gliserin",
                "Peptidler"
            ],
            "en": [
                "Niacinamide",
                "Ceramides",
                "Glycerin",
                "Peptides"
            ],
            "ru": [
                "Ниацинамид",
                "Керамиды",
                "Глицерин",
                "Пептиды"
            ],
            "es": [
                "Niacinamida",
                "Ceramidas",
                "Glicerina",
                "Péptidos"
            ]
        },
        "skinTypes": [
            "dry",
            "normal",
            "combination",
            "oily",
            "sensitive"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Kullanması sakıncalı olan bir cilt tipi yoktur"
            ],
            "en": [
                "No skin type should avoid this"
            ],
            "ru": [
                "Нет типов кожи, которым следует этого избегать"
            ],
            "es": [
                "Apto para todo tipo de piel"
            ]
        },
        "timeToEffect": {
            "tr": "Anında dolgunluk ve nem (15 dk). Kalıcı etki için düzenli kullanım (1-2 ay).",
            "en": "Instant plumping (15 mins). Long-term hydration (1-2 months).",
            "ru": "Мгновенное увлажнение (15 мин). Длительный эффект (1-2 месяца).",
            "es": "Hidratación y efecto relleno inmediato (15 min). Hidratación profunda (1-2 meses)."
        },
        "desc": {
            "tr": "Kendi ağırlığının 1000 katı su tutabilen güçlü nemlendirici. Cildi dolgunlaştırır.",
            "en": "Powerful humectant that can hold 1000x its weight in water. Plumps skin.",
            "ru": "Мощный увлажнитель, способный удерживать воду в 1000 раз больше своего веса.",
            "es": "Potente humectante capaz de retener 1000 veces su peso en agua. Aporta volumen e hidratación."
        }
    },
    {
        "name": "Niacinamide",
        "name_tr": "Niasinamid (B3 Vitamini)",
        "category": "active",
        "goodFor": {
            "tr": [
                "Geniş gözenekler",
                "Yağlılık",
                "Lekeler",
                "Kızarıklık",
                "Akne",
                "Ton eşitsizliği"
            ],
            "en": [
                "Large pores",
                "Oiliness",
                "Dark spots",
                "Redness",
                "Acne",
                "Uneven tone"
            ],
            "es": [
                "Poros dilatados",
                "Grasa",
                "Manchas",
                "Rojeces",
                "Acné",
                "Tono desigual"
            ]
        },
        "howToUse": {
            "tr": "Tonikten sonra serum olarak uygulayın. %5-10 konsantrasyon idealdir.",
            "en": "Apply as serum after toner. 5-10% is ideal.",
            "es": "Aplica como sérum después del tónico. Concentraciones del 5-10% son ideales."
        },
        "frequency": {
            "tr": "Sabah ve akşam, her gün.",
            "en": "Morning and evening, daily.",
            "es": "Mañana y noche, diariamente."
        },
        "dontCombine": {
            "tr": [
                "Yüksek dozda saf C Vitamini ile (kızarıklık riski)"
            ],
            "en": [
                "Pure Vitamin C in high doses (redness risk)"
            ],
            "es": [
                "Con dosis altas de Vitamina C pura al mismo tiempo (riesgo de rojez)"
            ]
        },
        "bestWith": {
            "tr": [
                "Hyaluronik Asit",
                "Salisilik Asit",
                "Çinko",
                "Seramidler"
            ],
            "en": [
                "Hyaluronic Acid",
                "Salicylic Acid",
                "Zinc",
                "Ceramides"
            ],
            "es": [
                "Ácido Hialurónico",
                "Ácido Salicílico",
                "Zinc",
                "Ceramidas"
            ]
        },
        "skinTypes": [
            "oily",
            "combination",
            "acne",
            "normal"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Çok hassas ve rozaseaya yatkın ciltler (yüksek dozlarda)"
            ],
            "en": [
                "Very sensitive/rosacea-prone skin (in high doses)"
            ],
            "es": [
                "Pieles extremadamente reactivas o con rosácea (usar dosis bajas)"
            ]
        },
        "timeToEffect": {
            "tr": "Yağ kontrolü için 1-2 hafta. Leke ve gözenek görünümü için 8-12 hafta.",
            "en": "Oil control in 1-2 weeks. Pores/spots in 8-12 weeks.",
            "es": "Control de grasa en 1-2 semanas. Poros y manchas en 8-12 semanas."
        },
        "desc": {
            "tr": "Cilt tonunu eşitler, leke görünümünü azaltır ve gözenekleri sıkılaştırır. Sebum dengesini sağlar.",
            "en": "Evens out skin tone, reduces the appearance of spots and tightens pores. Provides sebum balance.",
            "es": "Unifica el tono, reduce la apariencia de manchas, regula el sebo y minimiza poros."
        },
        "name_localized": {
            "en": "Niacinamide",
            "tr": "Niasinamid (B3 Vitamini)",
            "es": "Niacinamida (Vitamina B3)"
        }
    },
    {
        "name": "Azelaic Acid",
        "name_tr": "Azelaik Asit",
        "category": "active",
        "goodFor": {
            "tr": [
                "Rozasea (Gül Hastalığı)",
                "Kızarıklık",
                "Akne",
                "Sivilce Lekeleri (PIE/PIH)",
                "Ton eşitsizliği"
            ],
            "en": [
                "Rosacea",
                "Redness",
                "Acne",
                "Acne Scars (PIE/PIH)",
                "Uneven tone"
            ],
            "es": [
                "Rosácea",
                "Rojeces",
                "Acné",
                "Marcas de acné (PIE/PIH)",
                "Tono desigual"
            ]
        },
        "howToUse": {
            "tr": "Temizlenmiş cilde veya hafif bir nemlendirici üzerine uygulayın. Güneş kremi zorunludur.",
            "en": "Apply on cleansed skin or over a light moisturizer. Sunscreen is essential.",
            "es": "Aplica sobre la piel limpia o sobre una crema ligera. El protector solar es imprescindible."
        },
        "frequency": {
            "tr": "Sabah veya akşam, günde 1-2 kez.",
            "en": "Morning or evening, 1-2x a day.",
            "es": "Mañana o noche, 1-2 veces al día."
        },
        "dontCombine": {
            "tr": [
                "Aynı rutin içinde güçlü AHA/BHA veya Retinol ile kullanımı hassasiyet yapabilir"
            ],
            "en": [
                "Using with strong AHA/BHA or Retinol in same routine may cause sensitivity"
            ],
            "es": [
                "Con exfoliantes fuertes o Retinol en la misma rutina inicial"
            ]
        },
        "bestWith": {
            "tr": [
                "Niacinamide",
                "Hyaluronik Asit",
                "Centella Asiatica",
                "Panthenol"
            ],
            "en": [
                "Niacinamide",
                "Hyaluronic Acid",
                "Centella Asiatica",
                "Panthenol"
            ],
            "es": [
                "Niacinamida",
                "Ácido Hialurónico",
                "Centella Asiática",
                "Pantenol"
            ]
        },
        "skinTypes": [
            "sensitive",
            "acne",
            "oily",
            "combination",
            "normal"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Çok hassas ve tahriş olmuş ciltler ilk kullanımda dikkat etmeli"
            ],
            "en": [
                "Very sensitive/irritated skin should be cautious at first"
            ],
            "es": [
                "Pieles irritadas o con barrera muy dañada (usar con precaución)"
            ]
        },
        "timeToEffect": {
            "tr": "Sivilcelerin sönmesi (1-2 hafta). Kızarıklık ve leke açılma (6-8 hafta).",
            "en": "Acne reduction (1-2 weeks). Redness and spots (6-8 weeks).",
            "es": "Alivio de brotes (1-2 semanas). Reducción de rojeces y manchas (6-8 semanas)."
        },
        "desc": {
            "tr": "Kızarıklık ve lekelerle savaşan, rozasea dostu nazik ve güçlü bir aktiftir.",
            "en": "A gentle yet powerful active that fights redness and spots, rosacea-friendly.",
            "es": "Activo suave y potente que combate rojeces, marcas y acné; excelente para rosácea."
        },
        "name_localized": {
            "en": "Azelaic Acid",
            "tr": "Azelaik Asit",
            "es": "Ácido Azelaico"
        }
    },
    {
        "name": "Retinal (Retinaldehyde)",
        "name_tr": "Retinal (Retinaldehit)",
        "category": "active",
        "goodFor": {
            "tr": [
                "İnce çizgiler",
                "Kırışıklıklar",
                "Akne",
                "Hücre yenilenmesi",
                "Kolajen üretimi"
            ],
            "en": [
                "Fine lines",
                "Wrinkles",
                "Acne",
                "Cell turnover",
                "Collagen production"
            ],
            "es": [
                "Líneas finas",
                "Arrugas",
                "Acné",
                "Renovación celular",
                "Producción de colágeno"
            ]
        },
        "howToUse": {
            "tr": "SADECE akşamları, nemlendirici öncesi veya sonrası ince bir tabaka halinde.",
            "en": "ONLY in the evenings, a thin layer before or after moisturizer.",
            "es": "Solo por la noche. Comienza 2 noches por semana y aumenta gradualmente."
        },
        "frequency": {
            "tr": "Haftada 2 kez başlayıp, toleransa göre gün aşırıya çıkarılabilir.",
            "en": "Start 2x a week, increase to every other day based on tolerance.",
            "es": "Noche, 2-3 veces por semana para empezar."
        },
        "dontCombine": {
            "tr": [
                "AHA/BHA asitleri",
                "C Vitamini (aynı rutinde)",
                "Benzoyl Peroxide"
            ],
            "en": [
                "AHA/BHA acids",
                "Vitamin C (same routine)",
                "Benzoyl Peroxide"
            ],
            "es": [
                "AHA/BHA",
                "Vitamina C pura",
                "Peróxido de Benzoilo"
            ]
        },
        "bestWith": {
            "tr": [
                "Seramidler",
                "Peptidler",
                "Hyaluronik Asit",
                "Squalane"
            ],
            "en": [
                "Ceramides",
                "Peptides",
                "Hyaluronic Acid",
                "Squalane"
            ],
            "es": [
                "Ceramidas",
                "Ácido Hialurónico",
                "Pantenol",
                "Péptidos"
            ]
        },
        "skinTypes": [
            "normal",
            "combination",
            "oily",
            "dry"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Hamileler",
                "Emzirenler",
                "Aktif egzaması olanlar",
                "Aşırı hassas ciltler"
            ],
            "en": [
                "Pregnant",
                "Breastfeeding",
                "Active eczema",
                "Highly sensitive skin"
            ],
            "es": [
                "Mujeres embarazadas o en período de lactancia",
                "Piel extremadamente sensible"
            ]
        },
        "timeToEffect": {
            "tr": "Ciltte parlaklık (2-4 hafta). İnce çizgi ve anti-aging etkileri (2-4 ay).",
            "en": "Skin glow (2-4 weeks). Fine lines and anti-aging (2-4 months).",
            "es": "Mejora de textura en 4 semanas. Líneas finas y firmeza en 8-12 semanas."
        },
        "desc": {
            "tr": "Retinolden 11 kat daha hızlı çalışan, aknelere de çok etkili olan A vitamini türevidir.",
            "en": "A Vitamin A derivative that works 11x faster than retinol, highly effective on acne.",
            "es": "Forma de vitamina A que actúa hasta 11 veces más rápido que el retinol con menor irritación."
        },
        "name_localized": {
            "en": "Retinal (Retinaldehyde)",
            "tr": "Retinal (Retinaldehit)",
            "es": "Retinal (Retinaldehído)"
        }
    },
    {
        "name": "Retinol",
        "name_tr": "Retinol (A Vitamini)",
        "category": "active",
        "goodFor": {
            "tr": [
                "Kırışıklıklar",
                "İnce çizgiler",
                "Akne",
                "Hiperpigmentasyon",
                "Cilt yenilenmesi"
            ],
            "en": [
                "Wrinkles",
                "Fine lines",
                "Acne",
                "Hyperpigmentation",
                "Skin renewal"
            ],
            "es": [
                "Arrugas",
                "Pérdida de firmeza",
                "Tono desigual",
                "Textura irregular",
                "Acné"
            ]
        },
        "howToUse": {
            "tr": "SADECE akşam kullanın. Düşük dozla başlayın.",
            "en": "ONLY at night. Start with a low dose.",
            "es": "Solo por la noche sobre la piel completamente seca. Usa siempre protector solar de día."
        },
        "frequency": {
            "tr": "Başlangıçta haftada 1-2. Tolere ettikçe gün aşırıya çıkarılabilir.",
            "en": "Start 1-2x a week. Gradually increase to every other day.",
            "es": "Comenzar 2 noches por semana, aumentar progresivamente según tolerancia."
        },
        "dontCombine": {
            "tr": [
                "AHA/BHA asitleri",
                "C Vitamini",
                "Benzoil Peroksit",
                "Diğer retinoidler"
            ],
            "en": [
                "AHA/BHA acids",
                "Vitamin C",
                "Benzoyl Peroxide",
                "Other retinoids"
            ],
            "es": [
                "AHA/BHA",
                "Vitamina C pura",
                "Peróxido de Benzoilo"
            ]
        },
        "bestWith": {
            "tr": [
                "Hyaluronik Asit",
                "Seramidler",
                "Peptidler",
                "Squalane"
            ],
            "en": [
                "Hyaluronic Acid",
                "Ceramides",
                "Peptides",
                "Squalane"
            ],
            "es": [
                "Ceramidas",
                "Ácido Hialurónico",
                "Niacinamida",
                "Escualano"
            ]
        },
        "skinTypes": [
            "normal",
            "oily",
            "combination"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Hamileler",
                "Emzirenler",
                "Aktif egzaması olanlar",
                "Aşırı hassas ciltler"
            ],
            "en": [
                "Pregnant",
                "Breastfeeding",
                "Active eczema",
                "Highly sensitive skin"
            ],
            "es": [
                "Mujeres embarazadas o lactantes",
                "Piel con eccema activo"
            ]
        },
        "timeToEffect": {
            "tr": "Hücresel yenilenme (4-6 hafta). Kırışıklık ve anti-aging etkileri (3-6 ay).",
            "en": "Cell turnover (4-6 weeks). Wrinkles and anti-aging (3-6 months).",
            "es": "Resultados iniciales en 6-8 semanas. Transformación visible en 3-6 meses."
        },
        "desc": {
            "tr": "Anti-aging altın standardı. Hücre yenilenmesini hızlandırır.",
            "en": "Gold standard for anti-aging.",
            "es": "El estándar de oro antiedad. Estimula la producción de colágeno y acelera la renovación celular."
        },
        "name_localized": {
            "en": "Retinol",
            "tr": "Retinol (A Vitamini)",
            "es": "Retinol"
        }
    },
    {
        "name": "Salicylic Acid (BHA)",
        "name_tr": "Salisilik Asit (BHA)",
        "category": "exfoliant",
        "goodFor": {
            "tr": [
                "Akne",
                "Siyah noktalar",
                "Tıkalı gözenekler",
                "Yağlılık"
            ],
            "en": [
                "Acne",
                "Blackheads",
                "Clogged pores",
                "Oiliness"
            ],
            "es": [
                "Poros obstruidos",
                "Puntos negros",
                "Acné",
                "Exceso de sebo",
                "Textura irregular"
            ]
        },
        "howToUse": {
            "tr": "Temizlemeden sonra, %2 konsantrasyonda tonik/serum olarak.",
            "en": "After cleansing, as 2% toner/serum.",
            "es": "Aplica sobre la piel limpia y seca. Deja actuar unos minutos antes del siguiente paso."
        },
        "frequency": {
            "tr": "Haftada 2-3 kez. İhtiyaca göre değiştirilebilir.",
            "en": "2-3x a week. Adjust as needed.",
            "es": "2-3 veces por semana, preferiblemente de noche."
        },
        "dontCombine": {
            "tr": [
                "Retinol (aynı gece)",
                "Diğer güçlü asitler",
                "Benzoil Peroksit"
            ],
            "en": [
                "Retinol (same night)",
                "Other strong acids",
                "Benzoyl Peroxide"
            ],
            "es": [
                "Retinol o exfoliantes AHA potentes en la misma aplicación"
            ]
        },
        "bestWith": {
            "tr": [
                "Niacinamide",
                "Hyaluronik Asit",
                "Çay Ağacı Yağı"
            ],
            "en": [
                "Niacinamide",
                "Hyaluronic Acid",
                "Tea Tree Oil"
            ],
            "es": [
                "Niacinamida",
                "Ácido Hialurónico",
                "Centella Asiática"
            ]
        },
        "skinTypes": [
            "oily",
            "acne",
            "combination"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Aspirine alerjisi olanlar",
                "Aşırı kuru ciltler"
            ],
            "en": [
                "Aspirin allergy",
                "Very dry skin"
            ],
            "es": [
                "Alergia a la aspirina (salicilatos)",
                "Piel extremadamente seca o descamada"
            ]
        },
        "timeToEffect": {
            "tr": "Sivilce kuruması (1-3 gün). Siyah noktalar ve gözenekler (4-6 hafta).",
            "en": "Pimple drying (1-3 days). Blackheads/pores (4-6 weeks).",
            "es": "Limpieza de poros en pocos días. Reducción de puntos negros en 3-4 semanas."
        },
        "desc": {
            "tr": "Gözeneklerin derinliklerine inerek yağı ve kiri temizler, siyah nokta ve sivilce oluşumunu engeller.",
            "en": "Deeply cleanses oil and dirt from pores, preventing blackheads and acne.",
            "es": "Exfoliante liposoluble que penetra profundamente en los poros disolviendo grasa y células muertas."
        },
        "name_localized": {
            "en": "Salicylic Acid (BHA)",
            "tr": "Salisilik Asit (BHA)",
            "es": "Ácido Salicílico (BHA)"
        }
    },
    {
        "name": "Glycolic Acid (AHA)",
        "name_tr": "Glikolik Asit (AHA)",
        "category": "exfoliant",
        "goodFor": {
            "tr": [
                "Donuk cilt",
                "Düzensiz ton",
                "İnce çizgiler",
                "Hiperpigmentasyon"
            ],
            "en": [
                "Dull skin",
                "Uneven tone",
                "Fine lines",
                "Hyperpigmentation"
            ],
            "es": [
                "Tono apagado",
                "Manchas",
                "Textura áspera",
                "Líneas finas superficiales"
            ]
        },
        "howToUse": {
            "tr": "Akşamları uygulayın. Güneş kremi zorunludur.",
            "en": "Apply in the evenings. Sunscreen is essential.",
            "es": "Aplica con un algodón o con las palmas de las manos por la noche. Uso obligatorio de SPF."
        },
        "frequency": {
            "tr": "Haftada 2-3 kez.",
            "en": "2-3x a week.",
            "es": "1-2 veces por semana."
        },
        "dontCombine": {
            "tr": [
                "Retinol (aynı gece)",
                "C Vitamini",
                "Diğer AHA/BHA"
            ],
            "en": [
                "Retinol (same night)",
                "Vitamin C",
                "Other AHA/BHA"
            ],
            "es": [
                "Retinol",
                "Vitamina C pura",
                "BHA en la misma noche"
            ]
        },
        "bestWith": {
            "tr": [
                "Hyaluronik Asit",
                "Niacinamide",
                "Seramidler"
            ],
            "en": [
                "Hyaluronic Acid",
                "Niacinamide",
                "Ceramides"
            ],
            "es": [
                "Ácido Hialurónico",
                "Ceramidas",
                "Pantenol"
            ]
        },
        "skinTypes": [
            "normal",
            "oily",
            "combination"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Hassas ve rozasealı ciltler",
                "Aktif iltihaplı aknesi olanlar"
            ],
            "en": [
                "Sensitive/rosacea skin",
                "Active inflamed acne"
            ],
            "es": [
                "Piel muy sensible",
                "Piel con rosácea activa"
            ]
        },
        "timeToEffect": {
            "tr": "Anlık parlaklık (1 gece). Leke açılma (6-8 hafta).",
            "en": "Instant glow (1 night). Fading spots (6-8 weeks).",
            "es": "Luminosidad inmediata al día siguiente. Suavidad y reducción de manchas en 4-6 semanas."
        },
        "desc": {
            "tr": "Cilt yüzeyindeki ölü hücreleri temizleyerek cildi pürüzsüzleştirir ve aydınlatır.",
            "en": "Smooths and brightens the skin by clearing dead cells from the surface.",
            "es": "El AHA de menor tamaño molecular. Exfolia la superficie de la piel revelando luminosidad."
        },
        "name_localized": {
            "en": "Glycolic Acid (AHA)",
            "tr": "Glikolik Asit (AHA)",
            "es": "Ácido Glicólico (AHA)"
        }
    },
    {
        "name": "Vitamin C (Ascorbic Acid)",
        "name_tr": "C Vitamini (Askorbik Asit)",
        "category": "antioxidant",
        "goodFor": {
            "tr": [
                "Donuk cilt",
                "Lekeler",
                "Serbest radikaller",
                "Kolajen"
            ],
            "en": [
                "Dull skin",
                "Dark spots",
                "Free radicals",
                "Collagen"
            ],
            "es": [
                "Manchas solares",
                "Tono apagado",
                "Líneas finas",
                "Protección ambiental"
            ]
        },
        "howToUse": {
            "tr": "Sabahları, cilt temizliğinden sonra güneş kreminden önce.",
            "en": "Mornings, after cleansing, before sunscreen.",
            "es": "Aplica por la mañana sobre la piel limpia antes del hidratante y protector solar."
        },
        "frequency": {
            "tr": "Haftada 3-4 gün sabahları.",
            "en": "3-4 mornings a week.",
            "es": "Cada mañana para máxima protección antioxidante."
        },
        "dontCombine": {
            "tr": [
                "Niasinamid (yüksek doz aynı anda)",
                "AHA/BHA (aynı anda)",
                "Retinol"
            ],
            "en": [
                "Niacinamide (high dose simultaneously)",
                "AHA/BHA",
                "Retinol"
            ],
            "es": [
                "Retinol en la misma rutina",
                "AHA/BHA concentrados"
            ]
        },
        "bestWith": {
            "tr": [
                "E Vitamini",
                "Ferulik Asit",
                "SPF"
            ],
            "en": [
                "Vitamin E",
                "Ferulic Acid",
                "SPF"
            ],
            "es": [
                "Vitamina E",
                "Ácido Ferúlico",
                "Ácido Hialurónico",
                "Protector Solar SPF 50+"
            ]
        },
        "skinTypes": [
            "normal",
            "oily",
            "combination",
            "dry"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Aşırı hassas ciltler (düşük oran kullanmalı)"
            ],
            "en": [
                "Highly sensitive skin (should use low % )"
            ],
            "es": [
                "Piel hipersensible con brotes activos de acné inflamatorio"
            ]
        },
        "timeToEffect": {
            "tr": "Parlaklık (1-2 hafta). Leke açma (8-12 hafta).",
            "en": "Glow (1-2 weeks). Fading spots (8-12 weeks).",
            "es": "Efecto luminoso en 2-3 semanas. Desvanecimiento de manchas en 8-12 semanas."
        },
        "desc": {
            "tr": "Güçlü antioksidan ve aydınlatıcı. Korumayı artırır.",
            "en": "Powerful antioxidant and brightener. Boosts protection.",
            "es": "Poderoso antioxidante que neutraliza radicales libres, ilumina la piel y estimula el colágeno."
        },
        "name_localized": {
            "en": "Vitamin C (Ascorbic Acid)",
            "tr": "C Vitamini (Askorbik Asit)",
            "es": "Vitamina C (Ácido Ascórbico)"
        }
    },
    {
        "name": "Ceramides",
        "name_tr": "Seramidler",
        "category": "barrier",
        "goodFor": {
            "tr": [
                "Bariyer hasarı",
                "Kuruluk",
                "Hassasiyet",
                "Egzama",
                "Tahriş"
            ],
            "en": [
                "Barrier damage",
                "Dryness",
                "Sensitivity",
                "Eczema",
                "Irritation"
            ],
            "es": [
                "Barrera dañada",
                "Sequedad",
                "Descamación",
                "Sensibilidad",
                "Post-tratamientos"
            ]
        },
        "howToUse": {
            "tr": "Temizlenmiş cilde nemlendirici formunda.",
            "en": "As moisturizer on cleansed skin.",
            "es": "Aplica como hidratante o sérum para sellar la rutina."
        },
        "frequency": {
            "tr": "Sabah ve akşam, her gün.",
            "en": "Morning and evening, daily.",
            "es": "Mañana y noche, todos los días."
        },
        "dontCombine": {
            "tr": [
                "Hiçbir olumsuz etkileşim yok"
            ],
            "en": [
                "No negative interactions"
            ],
            "es": [
                "No tiene incompatibilidades; combina con cualquier ingrediente"
            ]
        },
        "bestWith": {
            "tr": [
                "Kolesterol",
                "Yağ asitleri",
                "Hyaluronik Asit",
                "Niacinamide"
            ],
            "en": [
                "Cholesterol",
                "Fatty acids",
                "Hyaluronic Acid",
                "Niacinamide"
            ],
            "es": [
                "Ácido Hialurónico",
                "Colesterol",
                "Ácidos Grasos",
                "Pantenol"
            ]
        },
        "skinTypes": [
            "dry",
            "sensitive",
            "normal",
            "combination",
            "oily",
            "acne"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Herkese uygundur"
            ],
            "en": [
                "Suitable for everyone"
            ],
            "es": [
                "Apto para todo tipo de piel"
            ]
        },
        "timeToEffect": {
            "tr": "Tahrişin azalması (1-3 gün). Bariyer onarımı (3-4 hafta).",
            "en": "Irritation relief (1-3 days). Barrier repair (3-4 weeks).",
            "es": "Alivio de tirantez inmediato. Restauración completa de la barrera en 2-4 semanas."
        },
        "desc": {
            "tr": "Cilt bariyerinin temel yapı taşları.",
            "en": "Building blocks of the skin barrier.",
            "es": "Lípidos esenciales que forman el 50% de la barrera cutánea. Retienen la humedad y protegen."
        },
        "name_localized": {
            "en": "Ceramides",
            "tr": "Seramidler",
            "es": "Ceramidas"
        }
    },
    {
        "name": "Glycerin",
        "name_tr": "Gliserin",
        "category": "humectant",
        "goodFor": {
            "tr": [
                "Kuruluk",
                "Dehidrasyon",
                "Cilt bariyeri"
            ],
            "en": [
                "Dryness",
                "Dehydration",
                "Skin barrier"
            ],
            "es": [
                "Deshidratación",
                "Piel seca",
                "Tirantez",
                "Sensibilidad"
            ]
        },
        "howToUse": {
            "tr": "Nemli cilde uygulamak en iyisidir.",
            "en": "Best applied on damp skin.",
            "es": "Presente en limpiadores, tónicos y cremas. Usar a diario."
        },
        "frequency": {
            "tr": "Her rutinde güvenle kullanılabilir.",
            "en": "Can be used safely in every routine.",
            "es": "Mañana y noche, sin restricciones."
        },
        "dontCombine": {
            "tr": [
                "Özel bir olumsuz etkileşim yok"
            ],
            "en": [
                "No specific negative interactions"
            ],
            "es": [
                "Seguro con todos los ingredientes"
            ]
        },
        "bestWith": {
            "tr": [
                "Hyaluronik Asit",
                "Seramidler",
                "Vazelin"
            ],
            "en": [
                "Hyaluronic Acid",
                "Ceramides",
                "Petrolatum"
            ],
            "es": [
                "Ácido Hialurónico",
                "Ceramidas",
                "Vaselina",
                "Escualano"
            ]
        },
        "skinTypes": [
            "dry",
            "normal",
            "combination",
            "oily",
            "sensitive",
            "acne"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Kullanılmaması gereken durum yoktur"
            ],
            "en": [
                "No contraindications"
            ],
            "es": [
                "Apto para cualquier tipo de piel"
            ]
        },
        "timeToEffect": {
            "tr": "Anında rahatlama ve esneklik (10 dk).",
            "en": "Instant relief and suppleness (10 mins).",
            "es": "Hidratación inmediata y sensación de confort."
        },
        "desc": {
            "tr": "Cildi nemli tutan doğal içerik.",
            "en": "Natural humectant drawing moisture.",
            "es": "Humectante clásico y altamente efectivo que atrae agua hacia las capas superiores de la piel."
        },
        "name_localized": {
            "en": "Glycerin",
            "tr": "Gliserin",
            "es": "Glicerina"
        }
    },
    {
        "name": "Panthenol (Pro-Vitamin B5)",
        "name_tr": "Panthenol (Pro-Vitamin B5)",
        "category": "soothing",
        "goodFor": {
            "tr": [
                "Tahriş",
                "Kızarıklık",
                "Bariyer hasarı",
                "Kuruluk"
            ],
            "en": [
                "Irritation",
                "Redness",
                "Barrier damage",
                "Dryness"
            ],
            "es": [
                "Irritación",
                "Rojeces",
                "Quemaduras solares",
                "Barrera comprometida"
            ]
        },
        "howToUse": {
            "tr": "Nemlendirici veya serum katmanı olarak.",
            "en": "As moisturizer or serum layer.",
            "es": "Aplica en sérum o crema sobre zonas sensibles o todo el rostro."
        },
        "frequency": {
            "tr": "Günde 1-2 kez.",
            "en": "1-2x daily.",
            "es": "Mañana y noche, uso diario."
        },
        "dontCombine": {
            "tr": [
                "Hiçbir olumsuz etkileşim yok"
            ],
            "en": [
                "No negative interactions"
            ],
            "es": [
                "Compatible con todos los activos"
            ]
        },
        "bestWith": {
            "tr": [
                "Allantoin",
                "Seramidler",
                "Hyaluronik Asit"
            ],
            "en": [
                "Allantoin",
                "Ceramides",
                "Hyaluronic Acid"
            ],
            "es": [
                "Centella Asiática",
                "Ceramidas",
                "Ácido Hialurónico",
                "Madecassoside"
            ]
        },
        "skinTypes": [
            "sensitive",
            "dry",
            "normal",
            "combination"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Kullanılmaması gereken durum yoktur"
            ],
            "en": [
                "No contraindications"
            ],
            "es": [
                "Apto para todas las pieles"
            ]
        },
        "timeToEffect": {
            "tr": "Tahriş yatıştırma (1 saat). Doku iyileşmesi (1-2 hafta).",
            "en": "Calming irritation (1 hour). Tissue healing (1-2 weeks).",
            "es": "Efecto calmante en minutos. Reparación de barrera en 1-2 semanas."
        },
        "desc": {
            "tr": "Yatıştırıcı ve nemlendirici.",
            "en": "Soothing and moisturizing.",
            "es": "Calma la irritación, acelera la cicatrización y fortalece la barrera de hidratación."
        },
        "name_localized": {
            "en": "Panthenol (Pro-Vitamin B5)",
            "tr": "Panthenol (Pro-Vitamin B5)",
            "es": "Pantenol (Pro-Vitamina B5)"
        }
    },
    {
        "name": "Centella Asiatica",
        "name_tr": "Centella Asiatica (Cica)",
        "category": "soothing",
        "goodFor": {
            "tr": [
                "Kızarıklık",
                "İltihap",
                "Yara iyileşmesi",
                "Akne izleri",
                "Bariyer hasarı"
            ],
            "en": [
                "Redness",
                "Inflammation",
                "Wound healing",
                "Acne scars",
                "Barrier damage"
            ],
            "es": [
                "Rojeces",
                "Sensibilidad",
                "Brotes inflamados",
                "Barrera dañada"
            ]
        },
        "howToUse": {
            "tr": "Aktif içeriklerden sonra krem/serum olarak.",
            "en": "After actives as cream/serum.",
            "es": "Aplica como tónico, sérum o crema calmante."
        },
        "frequency": {
            "tr": "Sabah ve akşam, her gün.",
            "en": "Morning and evening, daily.",
            "es": "Uso diario, mañana y noche."
        },
        "dontCombine": {
            "tr": [
                "Özel bir olumsuz etkileşim yok"
            ],
            "en": [
                "No specific negative interactions"
            ],
            "es": [
                "Seguro con cualquier ingrediente"
            ]
        },
        "bestWith": {
            "tr": [
                "Niacinamide",
                "Hyaluronik Asit",
                "Panthenol"
            ],
            "en": [
                "Niacinamide",
                "Hyaluronic Acid",
                "Panthenol"
            ],
            "es": [
                "Pantenol",
                "Ácido Hialurónico",
                "Niacinamida",
                "Ceramidas"
            ]
        },
        "skinTypes": [
            "sensitive",
            "acne",
            "normal",
            "combination"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Kullanılmaması gereken durum yoktur"
            ],
            "en": [
                "No contraindications"
            ],
            "es": [
                "Apto para todo tipo de piel, en especial piel sensible"
            ]
        },
        "timeToEffect": {
            "tr": "Kızarıklık azalması (1-3 gün). Sivilce sonrası lekeler (4-8 hafta).",
            "en": "Redness reduction (1-3 days). Post-acne marks (4-8 weeks).",
            "es": "Disminución visible de rojeces en 1-3 días."
        },
        "desc": {
            "tr": "Cildi yatıştırır, bariyeri onarır ve kızarıklığı azaltır. Hassas ciltler için idealdir.",
            "en": "Soothes the skin, repairs the barrier and reduces redness. Ideal for sensitive skin.",
            "es": "Planta medicinal asiática famosa por sus propiedades calmantes, regeneradoras y antioxidantes."
        },
        "name_localized": {
            "en": "Centella Asiatica",
            "tr": "Centella Asiatica (Cica)",
            "es": "Centella Asiática (Cica)"
        }
    },
    {
        "name": "Squalane",
        "name_tr": "Skualan",
        "category": "emollient",
        "goodFor": {
            "tr": [
                "Kuruluk",
                "Dehidrasyon",
                "İnce çizgiler",
                "Hassasiyet"
            ],
            "en": [
                "Dryness",
                "Dehydration",
                "Fine lines",
                "Sensitivity"
            ],
            "es": [
                "Piel seca",
                "Piel mixta deshidratada",
                "Pérdida de elasticidad"
            ]
        },
        "howToUse": {
            "tr": "Nemlendiriciyi mühürlemek için en son adımda.",
            "en": "As last step to seal moisture.",
            "es": "Aplica unas gotas al final de la rutina para sellar la hidratación."
        },
        "frequency": {
            "tr": "İhtiyaç duydukça (Sabah/Akşam).",
            "en": "As needed (Morning/Evening).",
            "es": "Diariamente, por la mañana o noche."
        },
        "dontCombine": {
            "tr": [
                "Özel bir olumsuz etkileşim yok"
            ],
            "en": [
                "No specific negative interactions"
            ],
            "es": [
                "No tiene contraindicaciones"
            ]
        },
        "bestWith": {
            "tr": [
                "Hyaluronik Asit",
                "Retinol",
                "C Vitamini"
            ],
            "en": [
                "Hyaluronic Acid",
                "Retinol",
                "Vitamin C"
            ],
            "es": [
                "Retinol",
                "Ceramidas",
                "Ácido Hialurónico"
            ]
        },
        "skinTypes": [
            "dry",
            "normal",
            "sensitive",
            "combination",
            "oily"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Mantar aknesi olanlar (dikkatli olmalı)"
            ],
            "en": [
                "Fungal acne prone (use with caution)"
            ],
            "es": [
                "Apto para todo tipo de piel, incluso propensa al acné"
            ]
        },
        "timeToEffect": {
            "tr": "Anında bariyer desteği ve yumuşaklık.",
            "en": "Instant barrier support and softness.",
            "es": "Suavidad y elasticidad inmediata."
        },
        "desc": {
            "tr": "Cildin doğal yağı ile uyumlu hafif emolyan.",
            "en": "Light emollient compatible with skin oil.",
            "es": "Aceite ligero idéntico a los lípidos naturales de la piel. Hidrata sin obstruir poros."
        },
        "name_localized": {
            "en": "Squalane",
            "tr": "Skualan",
            "es": "Escualano"
        }
    },
    {
        "name": "Benzoyl Peroxide",
        "name_tr": "Benzoil Peroksit",
        "category": "active",
        "goodFor": {
            "tr": [
                "Aktif sivilce",
                "Bakteriyel akne",
                "İltihaplanma"
            ],
            "en": [
                "Active breakouts",
                "Bacterial acne",
                "Inflammation"
            ],
            "es": [
                "Acné inflamatorio",
                "Espinillas",
                "Brotes bacterianos"
            ]
        },
        "howToUse": {
            "tr": "Sivilce bölgesine lokal uygulayın.",
            "en": "Apply locally on breakouts.",
            "es": "Aplica puntualmente en granos o en capa fina sobre zonas propensas. Puede desteñir telas."
        },
        "frequency": {
            "tr": "Günde 1 kez (Akşam önerilir).",
            "en": "1x a day (Evening recommended).",
            "es": "1 vez al día o cada dos días."
        },
        "dontCombine": {
            "tr": [
                "Retinol",
                "C Vitamini",
                "AHA/BHA (aynı anda)"
            ],
            "en": [
                "Retinol",
                "Vitamin C",
                "AHA/BHA (simultaneously)"
            ],
            "es": [
                "Retinol",
                "Vitamina C",
                "AHA/BHA potentes"
            ]
        },
        "bestWith": {
            "tr": [
                "Niacinamide (farklı zamanda)",
                "Bol nemlendirici"
            ],
            "en": [
                "Niacinamide (different time)",
                "Heavy moisturizer"
            ],
            "es": [
                "Ácido Hialurónico",
                "Ceramidas",
                "Pantenol (para compensar resequedad)"
            ]
        },
        "skinTypes": [
            "acne",
            "oily"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Kuru, hassas ve rosacealı ciltler"
            ],
            "en": [
                "Dry, sensitive, rosacea-prone skin"
            ],
            "es": [
                "Piel extremadamente sensible o alérgica al peróxido de benzoilo"
            ]
        },
        "timeToEffect": {
            "tr": "Aktif iltihabın inmesi (24-48 saat). Kalıcı sonuç (4-6 hafta).",
            "en": "Inflammation reduction (24-48 hrs). Lasting results (4-6 weeks).",
            "es": "Reducción de inflamación en 24-48 horas. Control de acné en 4-6 semanas."
        },
        "desc": {
            "tr": "Güçlü antibakteriyel akne savaşçısı.",
            "en": "Strong antibacterial acne fighter.",
            "es": "Tratamiento antibacteriano de primera línea que destruye las bacterias causantes del acné."
        },
        "name_localized": {
            "en": "Benzoyl Peroxide",
            "tr": "Benzoil Peroksit",
            "es": "Peróxido de Benzoilo"
        }
    },
    {
        "name": "Lactic Acid (AHA)",
        "name_tr": "Laktik Asit (AHA)",
        "category": "exfoliant",
        "goodFor": {
            "tr": [
                "Donuk cilt",
                "Kuruluk",
                "Düzensiz ton",
                "Hassas eksfoliyasyon"
            ],
            "en": [
                "Dull skin",
                "Dryness",
                "Uneven tone",
                "Sensitive exfoliation"
            ],
            "es": [
                "Piel seca con textura áspera",
                "Tono apagado",
                "Líneas finas iniciales"
            ]
        },
        "howToUse": {
            "tr": "Akşamları uygulayıp durulamayın.",
            "en": "Apply in the evenings, do not rinse.",
            "es": "Aplica por la noche sobre la piel limpia y seca. Usa protector solar al día siguiente."
        },
        "frequency": {
            "tr": "Haftada 2-3 kez.",
            "en": "2-3x a week.",
            "es": "2-3 veces por semana."
        },
        "dontCombine": {
            "tr": [
                "Retinol (aynı gece)",
                "Diğer AHA/BHA"
            ],
            "en": [
                "Retinol (same night)",
                "Other AHA/BHA"
            ],
            "es": [
                "Retinol o exfoliantes fuertes en la misma rutina"
            ]
        },
        "bestWith": {
            "tr": [
                "Hyaluronik Asit",
                "Seramidler"
            ],
            "en": [
                "Hyaluronic Acid",
                "Ceramides"
            ],
            "es": [
                "Ácido Hialurónico",
                "Glicerina",
                "Ceramidas"
            ]
        },
        "skinTypes": [
            "dry",
            "sensitive",
            "normal"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Aşırı yaralı veya yeni işlem görmüş ciltler"
            ],
            "en": [
                "Severely wounded/compromised skin"
            ],
            "es": [
                "Piel con eccema activo o irritación extrema"
            ]
        },
        "timeToEffect": {
            "tr": "Nemlendirme ve pürüzsüzlük (1-2 gün).",
            "en": "Hydration and smoothness (1-2 days).",
            "es": "Piel suave y radiante al día siguiente."
        },
        "desc": {
            "tr": "Glikolik asitten daha nazik AHA. Nemlendirici etkili.",
            "en": "Gentler AHA than glycolic acid. Moisturizing.",
            "es": "AHA suave derivado de la fermentación que exfolia la superficie mientras aporta hidratación."
        },
        "name_localized": {
            "en": "Lactic Acid (AHA)",
            "tr": "Laktik Asit (AHA)",
            "es": "Ácido Láctico (AHA)"
        }
    },
    {
        "name": "Aloe Vera",
        "name_tr": "Aloe Vera",
        "category": "soothing",
        "goodFor": {
            "tr": [
                "Güneş yanığı",
                "Tahriş",
                "Hafif yanıklar",
                "Nemlendirme"
            ],
            "en": [
                "Sunburn",
                "Irritation",
                "Minor burns",
                "Hydration"
            ],
            "es": [
                "Quemaduras solares",
                "Irritación",
                "Calor en la piel",
                "Deshidratación"
            ]
        },
        "howToUse": {
            "tr": "Doğrudan cilde uygulayın.",
            "en": "Apply directly to skin.",
            "es": "Aplica generosamente en gel o tónico."
        },
        "frequency": {
            "tr": "İstediğiniz zaman, her gün.",
            "en": "Anytime, daily.",
            "es": "Uso diario o según necesidad."
        },
        "dontCombine": {
            "tr": [
                "Özel bir olumsuz etkileşim yok"
            ],
            "en": [
                "No specific negative interactions"
            ],
            "es": [
                "Seguro con todos los ingredientes"
            ]
        },
        "bestWith": {
            "tr": [
                "Hyaluronik Asit",
                "Panthenol",
                "Centella"
            ],
            "en": [
                "Hyaluronic Acid",
                "Panthenol",
                "Centella"
            ],
            "es": [
                "Centella Asiática",
                "Pantenol",
                "Ácido Hialurónico"
            ]
        },
        "skinTypes": [
            "sensitive",
            "dry",
            "normal",
            "combination",
            "oily",
            "acne"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Aloe vera alerjisi olanlar (nadir)"
            ],
            "en": [
                "Aloe vera allergy (rare)"
            ],
            "es": [
                "Alergia conocida al aloe vera"
            ]
        },
        "timeToEffect": {
            "tr": "Yanma ve kaşıntıyı anında yatıştırır.",
            "en": "Instantly soothes burning and itching.",
            "es": "Alivio y frescor inmediato."
        },
        "desc": {
            "tr": "Doğal yatıştırıcı ve nemlendirici.",
            "en": "Natural soother and moisturizer.",
            "es": "Extracto vegetal rico en vitaminas y minerales que calma, hidrata y refresca la piel."
        },
        "name_localized": {
            "en": "Aloe Vera",
            "tr": "Aloe Vera",
            "es": "Aloe Vera"
        }
    },
    {
        "name": "Zinc PCA",
        "name_tr": "Çinko PCA",
        "category": "active",
        "goodFor": {
            "tr": [
                "Yağlılık",
                "Akne",
                "Sebum kontrolü",
                "İltihap"
            ],
            "en": [
                "Oiliness",
                "Acne",
                "Sebum control",
                "Inflammation"
            ],
            "es": [
                "Exceso de grasa",
                "Acné",
                "Poros dilatados",
                "Brillos faciales"
            ]
        },
        "howToUse": {
            "tr": "Serum veya tonik formatında uygulayın.",
            "en": "Apply as serum or toner.",
            "es": "Aplica como sérum matificante antes del hidratante."
        },
        "frequency": {
            "tr": "Sabah ve akşam.",
            "en": "Morning and evening.",
            "es": "Mañana y noche."
        },
        "dontCombine": {
            "tr": [
                "Özel bir olumsuz etkileşim yok"
            ],
            "en": [
                "No specific negative interactions"
            ],
            "es": [
                "Compatible con casi todos los activos"
            ]
        },
        "bestWith": {
            "tr": [
                "Niacinamide",
                "Salisilik Asit",
                "Panthenol"
            ],
            "en": [
                "Niacinamide",
                "Salicylic Acid",
                "Panthenol"
            ],
            "es": [
                "Niacinamida",
                "Ácido Salicílico",
                "Ácido Hialurónico"
            ]
        },
        "skinTypes": [
            "oily",
            "acne",
            "combination"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Çok kuru ciltler (kurutucu olabilir)"
            ],
            "en": [
                "Very dry skin (can be drying)"
            ],
            "es": [
                "Piel excesivamente seca"
            ]
        },
        "timeToEffect": {
            "tr": "Parlamayı engelleme (hemen). Sebum dengeleme (2-4 hafta).",
            "en": "Anti-shine (immediate). Sebum balance (2-4 weeks).",
            "es": "Control de brillos en pocos días. Reducción de brotes en 3-4 semanas."
        },
        "desc": {
            "tr": "Antibakteriyel ve sebum düzenleyici.",
            "en": "Antibacterial and sebum regulator.",
            "es": "Combinación de zinc y PCA que regula el sebo, combate bacterias y mantiene la hidratación."
        },
        "name_localized": {
            "en": "Zinc PCA",
            "tr": "Çinko PCA",
            "es": "Zinc PCA"
        }
    },
    {
        "name": "Vitamin E (Tocopherol)",
        "name_tr": "E Vitamini (Tokoferol)",
        "category": "antioxidant",
        "goodFor": {
            "tr": [
                "Serbest radikal hasarı",
                "Kuruluk",
                "Yara iyileşmesi"
            ],
            "en": [
                "Free radical damage",
                "Dryness",
                "Wound healing"
            ],
            "es": [
                "Protección ambiental",
                "Sequedad",
                "Envejecimiento prematuro"
            ]
        },
        "howToUse": {
            "tr": "Nemlendirici altına veya içinde.",
            "en": "Under or within moisturizer.",
            "es": "Presente en sérums y cremas de día o noche."
        },
        "frequency": {
            "tr": "Sabah (SPF ile) ve akşam.",
            "en": "Morning (with SPF) and evening.",
            "es": "Diariamente."
        },
        "dontCombine": {
            "tr": [
                "Yüksek dozda saf halde kullanımı sivilce yapabilir"
            ],
            "en": [
                "High dose pure use may cause acne"
            ],
            "es": [
                "Compatible con todos los ingredientes"
            ]
        },
        "bestWith": {
            "tr": [
                "C Vitamini",
                "Ferulik Asit",
                "Squalane"
            ],
            "en": [
                "Vitamin C",
                "Ferulic Acid",
                "Squalane"
            ],
            "es": [
                "Vitamina C",
                "Ácido Ferúlico",
                "Ceramidas"
            ]
        },
        "skinTypes": [
            "dry",
            "normal",
            "sensitive",
            "combination"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Aşırı yağlı ve akneye yatkın ciltler (kıvamından ötürü)"
            ],
            "en": [
                "Highly oily, acne prone skin (due to texture)"
            ],
            "es": [
                "Pieles muy grasas y propensas al acné severo (en texturas pesadas)"
            ]
        },
        "timeToEffect": {
            "tr": "Anında nem, uzun vadeli çevresel hasar koruması.",
            "en": "Instant moisture, long-term environmental protection.",
            "es": "Protección antioxidante continua y nutrición cutánea."
        },
        "desc": {
            "tr": "C vitamini etkisini güçlendiren temel antioksidan.",
            "en": "Essential antioxidant that boosts Vitamin C.",
            "es": "Antioxidante liposoluble que protege la membrana celular y potencia la acción de la vitamina C."
        },
        "name_localized": {
            "en": "Vitamin E (Tocopherol)",
            "tr": "E Vitamini (Tokoferol)",
            "es": "Vitamina E (Tocoferol)"
        }
    },
    {
        "name": "Shea Butter",
        "name_tr": "Shea Yağı",
        "category": "emollient",
        "goodFor": {
            "tr": [
                "Aşırı kuruluk",
                "Egzama",
                "Çatlak cilt",
                "Bariyer onarımı"
            ],
            "en": [
                "Extreme dryness",
                "Eczema",
                "Cracked skin",
                "Barrier repair"
            ],
            "es": [
                "Piel muy seca",
                "Zonas descamadas",
                "Climas fríos"
            ]
        },
        "howToUse": {
            "tr": "Cilt nemliyken yoğun krem olarak.",
            "en": "As heavy cream on damp skin.",
            "es": "Aplica como crema nutritiva de noche o en zonas secas."
        },
        "frequency": {
            "tr": "Kuruluk hissettikçe / Akşamları.",
            "en": "When dry / Evenings.",
            "es": "1-2 veces al día en piel seca."
        },
        "dontCombine": {
            "tr": [
                "Komedojenik bileşenlerle birleştiğinde ağırlık yapabilir"
            ],
            "en": [
                "May be heavy if combined with comedogenics"
            ],
            "es": [
                "Seguro con todos los activos"
            ]
        },
        "bestWith": {
            "tr": [
                "Seramidler",
                "Hyaluronik Asit",
                "Panthenol"
            ],
            "en": [
                "Ceramides",
                "Hyaluronic Acid",
                "Panthenol"
            ],
            "es": [
                "Ceramidas",
                "Glicerina",
                "Aceites nutritivos"
            ]
        },
        "skinTypes": [
            "dry",
            "normal"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Yağlı, komedona ve mantar aknesine yatkın ciltler"
            ],
            "en": [
                "Oily, comedone and fungal acne prone skin"
            ],
            "es": [
                "Piel muy grasa o propensa a poros obstruidos (comedogénica para algunas pieles)"
            ]
        },
        "timeToEffect": {
            "tr": "Anında yoğun nemlendirme ve pul pul dökülmeyi kesme.",
            "en": "Instant heavy moisturizing and stops flaking.",
            "es": "Alivio de la sequedad desde la primera aplicación."
        },
        "desc": {
            "tr": "Çok zengin doğal nem hapsedici.",
            "en": "Very rich natural moisture sealer.",
            "es": "Emoliente vegetal denso rico en ácidos grasos que nutre intensamente y restaura la elasticidad."
        },
        "name_localized": {
            "en": "Shea Butter",
            "tr": "Shea Yağı",
            "es": "Manteca de Karité"
        }
    },
    {
        "name": "Allantoin",
        "name_tr": "Allantoin",
        "category": "soothing",
        "goodFor": {
            "tr": [
                "Tahriş",
                "Cilt yenilenmesi",
                "Kızarıklık",
                "Hassasiyet"
            ],
            "en": [
                "Irritation",
                "Skin renewal",
                "Redness",
                "Sensitivity"
            ],
            "es": [
                "Irritación",
                "Cicatrización",
                "Piel sensible",
                "Textura áspera"
            ]
        },
        "howToUse": {
            "tr": "Tonik veya merhem olarak.",
            "en": "As toner or ointment.",
            "es": "En tónicos, geles o cremas hidratantes."
        },
        "frequency": {
            "tr": "Her gün sabah-akşam.",
            "en": "Daily morning and evening.",
            "es": "Uso diario."
        },
        "dontCombine": {
            "tr": [
                "Yok - her şeyle uyumlu"
            ],
            "en": [
                "None"
            ],
            "es": [
                "Compatible universalmente"
            ]
        },
        "bestWith": {
            "tr": [
                "Panthenol",
                "Centella",
                "Seramidler"
            ],
            "en": [
                "Panthenol",
                "Centella",
                "Ceramides"
            ],
            "es": [
                "Pantenol",
                "Centella Asiática",
                "Ácido Hialurónico"
            ]
        },
        "skinTypes": [
            "sensitive",
            "dry",
            "normal",
            "combination",
            "oily",
            "acne"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Herkese uygundur"
            ],
            "en": [
                "Suitable for everyone"
            ],
            "es": [
                "Apto para todo tipo de piel"
            ]
        },
        "timeToEffect": {
            "tr": "Acı ve hassasiyeti (1-2 saatte) hafifletir.",
            "en": "Alleviates stinging/sensitivity (1-2 hours).",
            "es": "Efecto calmante en pocas horas."
        },
        "desc": {
            "tr": "Cildi yumuşatıp ölü hücrelerin atılmasını nazikçe destekler.",
            "en": "Softens skin and gently supports shedding of dead cells.",
            "es": "Compuesto calmante que promueve la regeneración celular y suaviza la piel áspera."
        },
        "name_localized": {
            "en": "Allantoin",
            "tr": "Allantoin",
            "es": "Alantoína"
        }
    },
    {
        "name": "Phenoxyethanol",
        "name_tr": "Fenoksietanol",
        "category": "preservative",
        "goodFor": {
            "tr": [
                "Ürün koruma — mikrobik bozulmayı önler"
            ],
            "en": [
                "Product preservation — prevents microbial spoilage"
            ],
            "es": [
                "Preservación segura y eficaz de fórmulas cosméticas"
            ]
        },
        "howToUse": {
            "tr": "Ürünlerin formülünde bulunur, ayrıca kullanılmaz.",
            "en": "Found in product formulas, not used separately.",
            "es": "Ingrediente conservante incluido en la fórmula (máximo 1%)."
        },
        "frequency": {
            "tr": "Düzenli kullanım formülasyona bağlıdır.",
            "en": "Regular use depends on formulation.",
            "es": "Parte de la formulación estándar."
        },
        "dontCombine": {
            "tr": [
                "Genellikle alerji yapmaz"
            ],
            "en": [
                "Generally hypoallergenic"
            ],
            "es": [
                "No aplica"
            ]
        },
        "bestWith": {
            "tr": [
                "Diğer koruyucularla sinerjik çalışır"
            ],
            "en": [
                "Works synergistically with other preservatives"
            ],
            "es": [
                "Fórmulas acuosas y emulsiones"
            ]
        },
        "skinTypes": [
            "normal",
            "oily",
            "combination",
            "dry"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Çok spesifik bir alerjisi olmayan herkes kullanabilir"
            ],
            "en": [
                "Anyone without a specific allergy"
            ],
            "es": [
                "Personas con alergia diagnosticada al fenoxietanol"
            ]
        },
        "timeToEffect": {
            "tr": "Etkisi raf ömrünü uzatmaktır.",
            "en": "Effect is extending shelf life.",
            "es": "Protege el producto contra la contaminación microbiana."
        },
        "desc": {
            "tr": "Geniş spektrumlu ve güvenli kabul edilen koruyucu.",
            "en": "Broad-spectrum and universally safe preservative.",
            "es": "Conservante seguro y ampliamente utilizado que previene el crecimiento bacteriano en cosméticos."
        },
        "name_localized": {
            "en": "Phenoxyethanol",
            "tr": "Fenoksietanol",
            "es": "Fenoxietanol"
        }
    },
    {
        "name": "Dimethicone",
        "name_tr": "Dimetikon",
        "category": "emollient",
        "goodFor": {
            "tr": [
                "Nem kaybı",
                "Pürüzlü cilt dokusu",
                "Makyaj bazı"
            ],
            "en": [
                "Moisture loss",
                "Rough skin texture",
                "Makeup base"
            ],
            "es": [
                "Pérdida de agua transepidérmica",
                "Textura áspera",
                "Base de maquillaje"
            ]
        },
        "howToUse": {
            "tr": "Makyaj altı baz veya son adım nemlendirici olarak.",
            "en": "Makeup base or last step moisturizer.",
            "es": "Presente en cremas, primers y protectores solares."
        },
        "frequency": {
            "tr": "Gündüzleri veya ihtiyaç oldukça.",
            "en": "Mornings or as needed.",
            "es": "Uso diario."
        },
        "dontCombine": {
            "tr": [
                "Birden fazla silikon bazlı ürün üst üste (soyulma yapar)"
            ],
            "en": [
                "Multiple silicone products (causes pilling)"
            ],
            "es": [
                "Compatible con todos los ingredientes"
            ]
        },
        "bestWith": {
            "tr": [
                "Hyaluronik Asit (nemlendirdikten sonra üstüne)",
                "SPF"
            ],
            "en": [
                "Hyaluronic Acid (on top of it)",
                "SPF"
            ],
            "es": [
                "Glicerina",
                "Ácido Hialurónico"
            ]
        },
        "skinTypes": [
            "normal",
            "dry",
            "combination"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Gözenekleri kolay tıkanan (bazı durumlarda) kişiler"
            ],
            "en": [
                "People with easily clogged pores (sometimes)"
            ],
            "es": [
                "Pieles que prefieran rutinas libres de siliconas"
            ]
        },
        "timeToEffect": {
            "tr": "Sürülür sürülmez ipeksi ve dolgun hissiyat (anında).",
            "en": "Instant silky and plump feeling upon application.",
            "es": "Tacto sedoso y alisado inmediato."
        },
        "desc": {
            "tr": "Suyu hapseden, non-komedojenik silikon türevi.",
            "en": "Water-trapping, non-comedogenic silicone derivative.",
            "es": "Silicona segura que crea una barrera protectora transpirable, suaviza la piel y retiene la hidratación."
        },
        "name_localized": {
            "en": "Dimethicone",
            "tr": "Dimetikon",
            "es": "Dimeticona"
        }
    },
    {
        "name": "Snail Secretion Filtrate",
        "name_tr": "Salyangoz Özü (Snail Mucin)",
        "category": "soothing",
        "goodFor": {
            "tr": [
                "Dehidrasyon",
                "Bariyer onarımı",
                "İnce çizgiler",
                "Kızarıklık"
            ],
            "en": [
                "Dehydration",
                "Barrier repair",
                "Fine lines",
                "Redness"
            ],
            "es": [
                "Marcas de acné",
                "Deshidratación",
                "Líneas finas",
                "Reparación de la piel"
            ]
        },
        "howToUse": {
            "tr": "Tonikten sonra, nemli cilde tampon hareketlerle uygulayın.",
            "en": "After toner, pat onto damp skin.",
            "es": "Aplica como esencia o sérum sobre el rostro limpio."
        },
        "frequency": {
            "tr": "Sabah ve akşam.",
            "en": "Morning and evening.",
            "es": "Mañana y noche, uso diario."
        },
        "dontCombine": {
            "tr": [
                "Özel bir olumsuz etkileşim yok"
            ],
            "en": [
                "No specific negative interactions"
            ],
            "es": [
                "Compatible con todos los activos"
            ]
        },
        "bestWith": {
            "tr": [
                "Hyaluronik Asit",
                "Peptidler",
                "Centella"
            ],
            "en": [
                "Hyaluronic Acid",
                "Peptides",
                "Centella"
            ],
            "es": [
                "Niacinamida",
                "Centella Asiática",
                "Ácido Hialurónico"
            ]
        },
        "skinTypes": [
            "dry",
            "normal",
            "combination",
            "acne",
            "sensitive"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Toz akarlarına (dust mite) alerjisi olanlar (çapraz reaksiyon yapabilir)"
            ],
            "en": [
                "Those with dust mite allergies (cross-reactivity)"
            ],
            "es": [
                "Alergia a los moluscos (precaución)"
            ]
        },
        "timeToEffect": {
            "tr": "Anında nemlendirme ve parlaklık.",
            "en": "Instant hydration and glow.",
            "es": "Piel tersa e hidratada en 1 semana. Atenuación de marcas en 4-6 semanas."
        },
        "desc": {
            "tr": "Cildi onaran, doğal glikolik asit ve allantoin içeren güçlü K-Beauty onarıcı.",
            "en": "Powerful K-Beauty repair ingredient containing natural glycolic acid and allantoin.",
            "es": "Ingrediente estrella de la K-Beauty que repara la piel dañada, hidrata y mejora la elasticidad."
        },
        "name_localized": {
            "en": "Snail Secretion Filtrate",
            "tr": "Salyangoz Özü (Snail Mucin)",
            "es": "Baba de Caracol (Mucina)"
        }
    },
    {
        "name": "Tea Tree Oil",
        "name_tr": "Çay Ağacı Yağı (Tea Tree)",
        "category": "active",
        "goodFor": {
            "tr": [
                "Aktif sivilce",
                "İltihap",
                "Bakteriyel akne",
                "Yağlanma"
            ],
            "en": [
                "Active breakouts",
                "Inflammation",
                "Bacterial acne",
                "Oiliness"
            ],
            "es": [
                "Acné",
                "Exceso de grasa",
                "Bacterias del acné"
            ]
        },
        "howToUse": {
            "tr": "Lokal olarak sadece sivilce üzerine (seyreltilmiş formda).",
            "en": "Locally on breakouts only (in diluted form).",
            "es": "Aplica diluido o en productos formulados directamente en brotes."
        },
        "frequency": {
            "tr": "İhtiyaç duyuldukça, günde 1-2 kez.",
            "en": "As needed, 1-2x daily.",
            "es": "1-2 veces al día sobre imperfecciones."
        },
        "dontCombine": {
            "tr": [
                "Aktif asitlerle aynı anda bölgesel kullanımı tahriş edebilir"
            ],
            "en": [
                "Combining with active acids locally may irritate"
            ],
            "es": [
                "Ácidos fuertes en la misma zona si la piel se irrita"
            ]
        },
        "bestWith": {
            "tr": [
                "Salisilik Asit (farklı zamanlarda)",
                "Centella"
            ],
            "en": [
                "Salicylic Acid (different times)",
                "Centella"
            ],
            "es": [
                "Centella Asiática",
                "Niacinamida",
                "Ácido Salicílico"
            ]
        },
        "skinTypes": [
            "oily",
            "acne"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Hassas, kuru ve rozasealı ciltler"
            ],
            "en": [
                "Sensitive, dry, rosacea-prone skin"
            ],
            "es": [
                "Piel extremadamente sensible o alérgica a aceites esenciales"
            ]
        },
        "timeToEffect": {
            "tr": "İltihabın kuruması (1-3 gün).",
            "en": "Drying of inflammation (1-3 days).",
            "es": "Secado de granos en 2-3 días."
        },
        "desc": {
            "tr": "Sivilceyi kurutan güçlü doğal antibakteriyel.",
            "en": "Strong natural antibacterial that dries out breakouts.",
            "es": "Antiséptico natural con potentes propiedades antibacterianas y antiinflamatorias contra el acné."
        },
        "name_localized": {
            "en": "Tea Tree Oil",
            "tr": "Çay Ağacı Yağı (Tea Tree)",
            "es": "Aceite de Árbol de Té"
        }
    },
    {
        "name": "Artemisia Princeps Extract",
        "name_tr": "Pelin Otu (Mugwort)",
        "category": "soothing",
        "goodFor": {
            "tr": [
                "Kızarıklık",
                "Aşırı hassasiyet",
                "Egzama",
                "Hafif akne"
            ],
            "en": [
                "Redness",
                "Extreme sensitivity",
                "Eczema",
                "Mild acne"
            ],
            "es": [
                "Rojeces",
                "Acné inflamatorio",
                "Piel sensible reactiva"
            ]
        },
        "howToUse": {
            "tr": "Tonik, esans veya maske formatında.",
            "en": "As toner, essence, or mask.",
            "es": "Aplica en esencia o mascarilla calmante."
        },
        "frequency": {
            "tr": "Sabah ve akşam, veya cildi yatıştırmak için anlık.",
            "en": "Morning and evening, or instantly to soothe skin.",
            "es": "Uso diario, mañana y noche."
        },
        "dontCombine": {
            "tr": [
                "Hiçbir olumsuz etkileşimi yok"
            ],
            "en": [
                "No negative interactions"
            ],
            "es": [
                "Compatible con todos los ingredientes"
            ]
        },
        "bestWith": {
            "tr": [
                "Centella",
                "Panthenol",
                "Seramidler"
            ],
            "en": [
                "Centella",
                "Panthenol",
                "Ceramides"
            ],
            "es": [
                "Centella Asiática",
                "Pantenol",
                "Ácido Hialurónico"
            ]
        },
        "skinTypes": [
            "sensitive",
            "acne",
            "dry",
            "combination",
            "normal"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Herkese uygundur"
            ],
            "en": [
                "Suitable for everyone"
            ],
            "es": [
                "Apto para todo tipo de piel"
            ]
        },
        "timeToEffect": {
            "tr": "Kızarıklık ve ısının anında yatışması.",
            "en": "Instant calming of redness and heat.",
            "es": "Calma el ardor y la irritación en 24 horas."
        },
        "desc": {
            "tr": "Kore tıbbında geleneksel olarak kullanılan güçlü kızarıklık giderici bitki.",
            "en": "Traditional Korean herb used to rapidly reduce redness and heal.",
            "es": "Hierba tradicional coreana con intensas propiedades antiinflamatorias, desintoxicantes y calmantes."
        },
        "name_localized": {
            "en": "Artemisia Princeps Extract",
            "tr": "Pelin Otu (Mugwort)",
            "es": "Extracto de Artemisa (Mugwort)"
        }
    },
    {
        "name": "Peptides",
        "name_tr": "Peptidler",
        "category": "active",
        "goodFor": {
            "tr": [
                "Sarkma",
                "Kırışıklık",
                "Elastikiyet kaybı",
                "Bariyer onarımı"
            ],
            "en": [
                "Sagging",
                "Wrinkles",
                "Loss of elasticity",
                "Barrier repair"
            ],
            "es": [
                "Pérdida de firmeza",
                "Líneas de expresión",
                "Envejecimiento"
            ]
        },
        "howToUse": {
            "tr": "Temiz cilde serum olarak veya nemlendirici içinde.",
            "en": "As serum on clean skin or within moisturizer.",
            "es": "Aplica como sérum antes de la crema hidratante."
        },
        "frequency": {
            "tr": "Sabah ve akşam, her gün.",
            "en": "Morning and evening, daily.",
            "es": "Mañana y noche."
        },
        "dontCombine": {
            "tr": [
                "Yüksek konsantrasyonlu AHA/BHA asitleri (etkisini azaltabilir)"
            ],
            "en": [
                "High concentration AHA/BHA (may decrease efficacy)"
            ],
            "es": [
                "Ácidos exfoliantes fuertes directos (pueden degradar los péptidos de cobre)"
            ]
        },
        "bestWith": {
            "tr": [
                "Hyaluronik Asit",
                "Seramidler",
                "Niacinamide"
            ],
            "en": [
                "Hyaluronic Acid",
                "Ceramides",
                "Niacinamide"
            ],
            "es": [
                "Ácido Hialurónico",
                "Niacinamida",
                "Ceramidas",
                "Retinol"
            ]
        },
        "skinTypes": [
            "dry",
            "normal",
            "combination",
            "oily",
            "sensitive"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Bilinen bir yan etkisi yoktur"
            ],
            "en": [
                "No known side effects"
            ],
            "es": [
                "Apto para todas las pieles"
            ]
        },
        "timeToEffect": {
            "tr": "Anlık dolgunluk, kolajen desteği için 4-8 hafta.",
            "en": "Instant plumping, 4-8 weeks for collagen support.",
            "es": "Firmeza y densidad cutánea visible en 8-12 semanas."
        },
        "desc": {
            "tr": "Cildin kolajen ve elastin üretimini destekleyen protein parçalarıdır.",
            "en": "Protein fragments that support skin collagen and elastin production.",
            "es": "Cadenas de aminoácidos que envían señales a la piel para producir nuevo colágeno y elastina."
        },
        "name_localized": {
            "en": "Peptides",
            "tr": "Peptidler",
            "es": "Péptidos"
        }
    },
    {
        "name": "Alpha Arbutin",
        "name_tr": "Alfa Arbutin",
        "category": "active",
        "goodFor": {
            "tr": [
                "Güneş lekeleri",
                "Sivilce izleri",
                "Ton eşitsizliği"
            ],
            "en": [
                "Sun spots",
                "Acne marks",
                "Uneven tone"
            ],
            "es": [
                "Manchas oscuras",
                "Melasma",
                "Marcas post-acné",
                "Tono desigual"
            ]
        },
        "howToUse": {
            "tr": "Güneş kreminden önce sabah veya akşam serum olarak.",
            "en": "As serum morning or evening before sunscreen.",
            "es": "Aplica en sérum sobre manchas o en todo el rostro mañana y noche. Usa protector solar."
        },
        "frequency": {
            "tr": "Günde 1-2 kez.",
            "en": "1-2x daily.",
            "es": "Diariamente, mañana y noche."
        },
        "dontCombine": {
            "tr": [
                "Hiçbir spesifik olumsuz etkileşim yok"
            ],
            "en": [
                "No specific negative interactions"
            ],
            "es": [
                "Compatible con la mayoría de activos"
            ]
        },
        "bestWith": {
            "tr": [
                "Vitamin C",
                "Hyaluronik Asit",
                "Niacinamide"
            ],
            "en": [
                "Vitamin C",
                "Hyaluronic Acid",
                "Niacinamide"
            ],
            "es": [
                "Vitamina C",
                "Niacinamida",
                "Ácido Hialurónico"
            ]
        },
        "skinTypes": [
            "dry",
            "normal",
            "combination",
            "oily"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Aşırı hassas ciltler yama testi yapmalı"
            ],
            "en": [
                "Very sensitive skin should patch test"
            ],
            "es": [
                "Mujeres embarazadas (consultar con dermatólogo por precaución)"
            ]
        },
        "timeToEffect": {
            "tr": "Leke görünümünde azalma için 8-12 hafta.",
            "en": "8-12 weeks for reduction in spot appearance.",
            "es": "Aclarado visible de manchas en 6-8 semanas."
        },
        "desc": {
            "tr": "Ciltteki leke oluşumunu baskılayan, güvenli ve etkili aydınlatıcı.",
            "en": "Safe and effective brightener that suppresses spot formation.",
            "es": "Derivado seguro de la hidroquinona que inhibe la tirosinasa para aclarar manchas sin irritación."
        },
        "name_localized": {
            "en": "Alpha Arbutin",
            "tr": "Alfa Arbutin",
            "es": "Alfa Arbutina"
        }
    },
    {
        "name": "Propolis Extract",
        "name_tr": "Propolis Özü",
        "category": "natural",
        "goodFor": {
            "tr": [
                "Sivilce",
                "Kızarıklık",
                "Zayıf bariyer"
            ],
            "en": [
                "Acne",
                "Redness",
                "Weak barrier"
            ],
            "es": [
                "Piel apagada",
                "Acné",
                "Barrera dañada",
                "Pérdida de brillo natural"
            ]
        },
        "howToUse": {
            "tr": "Gündüz veya gece krem/serum olarak.",
            "en": "As cream/serum day or night.",
            "es": "Aplica como sérum o ampolla para dar brillo y nutrición."
        },
        "frequency": {
            "tr": "Her gün kullanılabilir.",
            "en": "Can be used daily.",
            "es": "Mañana y noche."
        },
        "dontCombine": {
            "tr": [
                "Hiçbir spesifik olumsuz etkileşim yok"
            ],
            "en": [
                "No specific negative interactions"
            ],
            "es": [
                "Compatible universalmente"
            ]
        },
        "bestWith": {
            "tr": [
                "Niacinamide",
                "Centella Asiatica"
            ],
            "en": [
                "Niacinamide",
                "Centella Asiatica"
            ],
            "es": [
                "Niacinamida",
                "Ácido Hialurónico",
                "Centella Asiática"
            ]
        },
        "skinTypes": [
            "dry",
            "combination",
            "oily",
            "sensitive"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Arı ürünlerine alerjisi olanlar"
            ],
            "en": [
                "Those allergic to bee products"
            ],
            "es": [
                "Personas con alergia a productos apícolas"
            ]
        },
        "timeToEffect": {
            "tr": "Anında yatıştırıcı, uzun vadede bariyer onarımı.",
            "en": "Instant soothing, long term barrier repair.",
            "es": "Brillo saludable \"glass skin\" en pocos días."
        },
        "desc": {
            "tr": "Arıların ürettiği, cildi onaran ve sivilce oluşumunu engelleyen doğal antibakteriyel.",
            "en": "Natural antibacterial produced by bees that repairs skin and prevents acne.",
            "es": "Sustancia elaborada por abejas rica en flavonoides con efecto antibacteriano, antioxidante y nutritivo."
        },
        "name_localized": {
            "en": "Propolis Extract",
            "tr": "Propolis Özü",
            "es": "Extracto de Própolis"
        }
    },
    {
        "name": "Galactomyces Ferment Filtrate",
        "name_tr": "Galactomyces Ferment Filtrat",
        "category": "natural",
        "goodFor": {
            "tr": [
                "Gözenekler",
                "Ton eşitsizliği",
                "Matlık"
            ],
            "en": [
                "Pores",
                "Uneven tone",
                "Dullness"
            ],
            "es": [
                "Poros dilatados",
                "Tono apagado",
                "Textura irregular",
                "Exceso de grasa"
            ]
        },
        "howToUse": {
            "tr": "Tonik veya esans aşamasında.",
            "en": "At toner or essence stage.",
            "es": "Aplica como primer paso de tratamiento tras la limpieza."
        },
        "frequency": {
            "tr": "Günde 1-2 kez.",
            "en": "1-2x daily.",
            "es": "Mañana y noche."
        },
        "dontCombine": {
            "tr": [
                "Mantar aknesi tetiklenebilir"
            ],
            "en": [
                "Fungal acne may be triggered"
            ],
            "es": [
                "Seguro con todos los ingredientes"
            ]
        },
        "bestWith": {
            "tr": [
                "Vitamin C",
                "Niacinamide"
            ],
            "en": [
                "Vitamin C",
                "Niacinamide"
            ],
            "es": [
                "Niacinamida",
                "Vitamina C",
                "Ácido Hialurónico"
            ]
        },
        "skinTypes": [
            "combination",
            "oily",
            "normal"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Mantar aknesine (Malassezia) yatkın olanlar"
            ],
            "en": [
                "Those prone to fungal acne (Malassezia)"
            ],
            "es": [
                "Personas con acné fúngico (Malassezia) susceptible"
            ]
        },
        "timeToEffect": {
            "tr": "4-8 hafta.",
            "en": "4-8 weeks.",
            "es": "Luminosidad y poros más refinados en 3-4 semanas."
        },
        "desc": {
            "tr": "Sebumu dengeleyen, gözenekleri temizleyen ve cilde parlaklık veren maya fermenti.",
            "en": "Yeast ferment that balances sebum, clears pores and gives skin a glow.",
            "es": "Levadura fermentada que afina los poros, ilumina el cutis y controla la producción de sebo."
        },
        "name_localized": {
            "en": "Galactomyces Ferment Filtrate",
            "tr": "Galactomyces Ferment Filtrat",
            "es": "Filtrado de Fermento de Galactomyces"
        }
    },
    {
        "name": "Bifida Ferment Lysate",
        "name_tr": "Bifida Ferment Lizat",
        "category": "natural",
        "goodFor": {
            "tr": [
                "Zayıf bariyer",
                "Hassasiyet",
                "Kuruluk"
            ],
            "en": [
                "Weak barrier",
                "Sensitivity",
                "Dryness"
            ],
            "es": [
                "Daño solar",
                "Barrera débil",
                "Envejecimiento prematuro",
                "Piel estresada"
            ]
        },
        "howToUse": {
            "tr": "Serum aşamasında.",
            "en": "At serum stage.",
            "es": "Aplica como sérum antiedad o reparador nocturno."
        },
        "frequency": {
            "tr": "Her gün.",
            "en": "Everyday.",
            "es": "Diariamente, especialmente de noche."
        },
        "dontCombine": {
            "tr": [
                "Hiçbir spesifik olumsuz etkileşim yok"
            ],
            "en": [
                "No specific negative interactions"
            ],
            "es": [
                "Compatible con todos los ingredientes"
            ]
        },
        "bestWith": {
            "tr": [
                "Ceramides",
                "Peptides",
                "Hyaluronic Acid"
            ],
            "en": [
                "Ceramides",
                "Peptides",
                "Hyaluronic Acid"
            ],
            "es": [
                "Ceramidas",
                "Péptidos",
                "Ácido Hialurónico"
            ]
        },
        "skinTypes": [
            "dry",
            "sensitive",
            "normal",
            "combination"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Yok"
            ],
            "en": [
                "None"
            ],
            "es": [
                "Apto para todo tipo de piel"
            ]
        },
        "timeToEffect": {
            "tr": "Bariyer onarımı için 2-4 hafta.",
            "en": "2-4 weeks for barrier repair.",
            "es": "Piel más resistente y revitalizada en 4-6 semanas."
        },
        "desc": {
            "tr": "Cildin mikrobiyomunu güçlendiren ve dış etkenlere karşı koruyan probiyotik.",
            "en": "Probiotic that strengthens the skins microbiome and protects against external factors.",
            "es": "Probiótico que repara el ADN celular dañado por la radiación UV y refuerza la inmunidad de la piel."
        },
        "name_localized": {
            "en": "Bifida Ferment Lysate",
            "tr": "Bifida Ferment Lizat",
            "es": "Lisado de Fermento de Bifida"
        }
    },
    {
        "name": "Houttuynia Cordata Extract",
        "name_tr": "Kalp Yaprağı Özü (Heartleaf)",
        "category": "natural",
        "goodFor": {
            "tr": [
                "Sivilce",
                "Kızarıklık",
                "Tahriş"
            ],
            "en": [
                "Acne",
                "Redness",
                "Irritation"
            ],
            "es": [
                "Acné inflamatorio",
                "Piel reactiva",
                "Rojeces",
                "Exceso de sebo"
            ]
        },
        "howToUse": {
            "tr": "Tonik, esans veya serum olarak.",
            "en": "As toner, essence or serum.",
            "es": "Aplica en tónico o sérum calmante."
        },
        "frequency": {
            "tr": "Her gün.",
            "en": "Everyday.",
            "es": "Mañana y noche."
        },
        "dontCombine": {
            "tr": [
                "Yok"
            ],
            "en": [
                "None"
            ],
            "es": [
                "Compatible con todos los activos"
            ]
        },
        "bestWith": {
            "tr": [
                "Centella Asiatica",
                "Mugwort",
                "Tea Tree"
            ],
            "en": [
                "Centella Asiatica",
                "Mugwort",
                "Tea Tree"
            ],
            "es": [
                "Centella Asiática",
                "Ácido Salicílico",
                "Pantenol"
            ]
        },
        "skinTypes": [
            "oily",
            "combination",
            "sensitive",
            "acne-prone"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Yok"
            ],
            "en": [
                "None"
            ],
            "es": [
                "Apto para todo tipo de piel"
            ]
        },
        "timeToEffect": {
            "tr": "Anında yatıştırıcı etki.",
            "en": "Instant soothing effect.",
            "es": "Disminución del enrojecimiento e hinchazón en 24-48 horas."
        },
        "desc": {
            "tr": "Hassas ve sivilceye eğilimli ciltleri anında yatıştıran bitkisel öz.",
            "en": "Botanical extract that instantly soothes sensitive and acne-prone skin.",
            "es": "Planta calmante coreana por excelencia que alivia brotes de acné y reduce la inflamación rápidamente."
        },
        "name_localized": {
            "en": "Houttuynia Cordata Extract",
            "tr": "Kalp Yaprağı Özü (Heartleaf)",
            "es": "Extracto de Houttuynia Cordata (Heartleaf)"
        }
    },
    {
        "name": "Oryza Sativa (Rice) Extract",
        "name_tr": "Pirinç Özü",
        "category": "natural",
        "goodFor": {
            "tr": [
                "Matlık",
                "Kuruluk",
                "Pürüzlü doku"
            ],
            "en": [
                "Dullness",
                "Dryness",
                "Rough texture"
            ],
            "es": [
                "Tono apagado",
                "Textura áspera",
                "Deshidratación"
            ]
        },
        "howToUse": {
            "tr": "Tonik veya maske olarak.",
            "en": "As toner or mask.",
            "es": "En tónicos lechosos o cremas nutritivas."
        },
        "frequency": {
            "tr": "Her gün.",
            "en": "Everyday.",
            "es": "Uso diario mañana y noche."
        },
        "dontCombine": {
            "tr": [
                "Yok"
            ],
            "en": [
                "None"
            ],
            "es": [
                "Compatible con todos los ingredientes"
            ]
        },
        "bestWith": {
            "tr": [
                "Alpha Arbutin",
                "Niacinamide"
            ],
            "en": [
                "Alpha Arbutin",
                "Niacinamide"
            ],
            "es": [
                "Niacinamida",
                "Ceramidas",
                "Ácido Hialurónico"
            ]
        },
        "skinTypes": [
            "dry",
            "normal",
            "combination"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Yok"
            ],
            "en": [
                "None"
            ],
            "es": [
                "Apto para todo tipo de piel"
            ]
        },
        "timeToEffect": {
            "tr": "Anında aydınlık, düzenli kullanımda ton eşitleme.",
            "en": "Instant brightness, tone evening with regular use.",
            "es": "Suavidad y luminosidad visible en 1-2 semanas."
        },
        "desc": {
            "tr": "Cildi aydınlatan, nemlendiren ve yumuşatan geleneksel Asya içeriği.",
            "en": "Traditional Asian ingredient that brightens, moisturizes and softens skin.",
            "es": "Rico en aminoácidos y antioxidantes, suaviza la piel, la hidrata y le aporta un tono radiante."
        },
        "name_localized": {
            "en": "Oryza Sativa (Rice) Extract",
            "tr": "Pirinç Özü",
            "es": "Extracto de Arroz"
        }
    },
    {
        "name": "Betula Platyphylla Japonica Juice",
        "name_tr": "Huş Ağacı Suyu (Birch Juice)",
        "category": "natural",
        "goodFor": {
            "tr": [
                "Kuruluk",
                "Zayıf bariyer",
                "Egzama"
            ],
            "en": [
                "Dryness",
                "Weak barrier",
                "Eczema"
            ],
            "es": [
                "Deshidratación severa",
                "Sensibilidad",
                "Piel tirante"
            ]
        },
        "howToUse": {
            "tr": "Nemlendirici krem veya serum olarak.",
            "en": "As moisturizer or serum.",
            "es": "Presente en limpiadores, esencias y lociones hidratantes."
        },
        "frequency": {
            "tr": "Her gün.",
            "en": "Everyday.",
            "es": "Mañana y noche."
        },
        "dontCombine": {
            "tr": [
                "Yok"
            ],
            "en": [
                "None"
            ],
            "es": [
                "Compatible universalmente"
            ]
        },
        "bestWith": {
            "tr": [
                "Hyaluronic Acid",
                "Panthenol"
            ],
            "en": [
                "Hyaluronic Acid",
                "Panthenol"
            ],
            "es": [
                "Ácido Hialurónico",
                "Pantenol",
                "Ceramidas"
            ]
        },
        "skinTypes": [
            "dry",
            "dehydrated",
            "sensitive"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Huş ağacı poleni alerjisi olanlar dikkat etmeli"
            ],
            "en": [
                "Those with birch pollen allergy should be careful"
            ],
            "es": [
                "Alergia al polen de abedul (raro en uso tópico)"
            ]
        },
        "timeToEffect": {
            "tr": "Anında nemlendirme.",
            "en": "Instant hydration.",
            "es": "Hidratación profunda inmediata."
        },
        "desc": {
            "tr": "Su yerine kullanılarak cildi derinlemesine nemlendiren amino asit ve mineral deposu.",
            "en": "Amino acid and mineral powerhouse that deeply hydrates skin when used instead of water.",
            "es": "Agua vegetal rica en minerales y azúcares que hidrata en profundidad y calma la inflamación."
        },
        "name_localized": {
            "en": "Betula Platyphylla Japonica Juice",
            "tr": "Huş Ağacı Suyu (Birch Juice)",
            "es": "Savia de Abedul (Birch Juice)"
        }
    },
    {
        "name": "Panax Ginseng Root Extract",
        "name_tr": "Ginseng Özü",
        "category": "natural",
        "goodFor": {
            "tr": [
                "Yaşlanma",
                "Matlık",
                "Sarkma"
            ],
            "en": [
                "Aging",
                "Dullness",
                "Sagging"
            ],
            "es": [
                "Falta de firmeza",
                "Piel cansada y apagada",
                "Líneas de expresión"
            ]
        },
        "howToUse": {
            "tr": "Serum veya krem olarak.",
            "en": "As serum or cream.",
            "es": "Aplica como esencia o crema revitalizante."
        },
        "frequency": {
            "tr": "Her gün.",
            "en": "Everyday.",
            "es": "Mañana y noche."
        },
        "dontCombine": {
            "tr": [
                "Yok"
            ],
            "en": [
                "None"
            ],
            "es": [
                "Compatible con todos los activos"
            ]
        },
        "bestWith": {
            "tr": [
                "Retinol",
                "Peptides",
                "Snail Mucin"
            ],
            "en": [
                "Retinol",
                "Peptides",
                "Snail Mucin"
            ],
            "es": [
                "Retinol",
                "Péptidos",
                "Niacinamida"
            ]
        },
        "skinTypes": [
            "dry",
            "mature",
            "normal"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Yok"
            ],
            "en": [
                "None"
            ],
            "es": [
                "Piel hipersensible reactiva a extractos estimulantes"
            ]
        },
        "timeToEffect": {
            "tr": "4-12 hafta.",
            "en": "4-12 weeks.",
            "es": "Aspecto energizado en 2 semanas. Firmeza en 8 semanas."
        },
        "desc": {
            "tr": "Kan dolaşımını artıran, kolajen üretimini destekleyen ve yaşlanmayı geciktiren geleneksel bitki.",
            "en": "Traditional plant that increases blood circulation, supports collagen and delays aging.",
            "es": "Poderoso adaptógeno que estimula la microcirculación cutánea, revitaliza y combate arrugas."
        },
        "name_localized": {
            "en": "Panax Ginseng Root Extract",
            "tr": "Ginseng Özü",
            "es": "Extracto de Ginseng Rojo"
        }
    },
    {
        "name": "Bakuchiol",
        "name_tr": "Bakuçiol",
        "category": "active",
        "goodFor": {
            "tr": [
                "Yaşlanma",
                "İnce çizgiler",
                "Hassasiyet"
            ],
            "en": [
                "Aging",
                "Fine lines",
                "Sensitivity"
            ],
            "es": [
                "Líneas finas",
                "Piel sensible que no tolera retinol",
                "Tono desigual"
            ]
        },
        "howToUse": {
            "tr": "Serum veya krem olarak.",
            "en": "As serum or cream.",
            "es": "Aplica en sérum o aceite de día o de noche."
        },
        "frequency": {
            "tr": "Günde 1-2 kez.",
            "en": "1-2x daily.",
            "es": "1-2 veces al día."
        },
        "dontCombine": {
            "tr": [
                "Aynı rutinde yüksek asitlerle kullanırken dikkatli olun"
            ],
            "en": [
                "Use caution with high acids in same routine"
            ],
            "es": [
                "Compatible con todos los activos"
            ]
        },
        "bestWith": {
            "tr": [
                "Peptides",
                "Squalane",
                "Centella"
            ],
            "en": [
                "Peptides",
                "Squalane",
                "Centella"
            ],
            "es": [
                "Vitamina C",
                "Ácido Hialurónico",
                "Niacinamida",
                "Péptidos"
            ]
        },
        "skinTypes": [
            "sensitive",
            "dry",
            "mature",
            "combination"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Yok"
            ],
            "en": [
                "None"
            ],
            "es": [
                "Apto para todo tipo de piel, incluso sensibles y embarazadas"
            ]
        },
        "timeToEffect": {
            "tr": "8-12 hafta.",
            "en": "8-12 weeks.",
            "es": "Mejora de textura y elasticidad en 6-8 semanas."
        },
        "desc": {
            "tr": "Retinole benzer yaşlanma karşıtı faydalar sağlayan bitkisel, tahriş etmeyen alternatif.",
            "en": "Plant-based, non-irritating alternative providing similar anti-aging benefits to retinol.",
            "es": "Alternativa botánica al retinol que estimula el colágeno sin causar irritación, descamación ni fotosensibilidad."
        },
        "name_localized": {
            "en": "Bakuchiol",
            "tr": "Bakuçiol",
            "es": "Bakuchiol"
        }
    },
    {
        "name": "Saccharomyces/Xylinum/Black Tea Ferment",
        "name_tr": "Kombucha (Siyah Çay Fermenti)",
        "category": "natural",
        "goodFor": {
            "tr": [
                "Matlık",
                "Pürüzlü doku",
                "Yaşlanma"
            ],
            "en": [
                "Dullness",
                "Rough texture",
                "Aging"
            ],
            "es": [
                "Piel apagada",
                "Glicación",
                "Textura irregular",
                "Pérdida de brillo"
            ]
        },
        "howToUse": {
            "tr": "Esans aşamasında.",
            "en": "At essence stage.",
            "es": "Aplica como esencia tras la limpieza."
        },
        "frequency": {
            "tr": "Her gün.",
            "en": "Everyday.",
            "es": "Mañana y noche."
        },
        "dontCombine": {
            "tr": [
                "Yok"
            ],
            "en": [
                "None"
            ],
            "es": [
                "Compatible con todos los ingredientes"
            ]
        },
        "bestWith": {
            "tr": [
                "Ginseng",
                "Hyaluronic Acid"
            ],
            "en": [
                "Ginseng",
                "Hyaluronic Acid"
            ],
            "es": [
                "Ácido Hialurónico",
                "Vitamina C",
                "Niacinamida"
            ]
        },
        "skinTypes": [
            "dry",
            "normal",
            "mature"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Mantar aknesine yatkın ciltler"
            ],
            "en": [
                "Fungal acne prone skin"
            ],
            "es": [
                "Piel con acné fúngico activo"
            ]
        },
        "timeToEffect": {
            "tr": "Canlılık için anında, genel etki 4 hafta.",
            "en": "Instant for glow, 4 weeks for overall effect.",
            "es": "Luminosidad y tersura en 1-2 semanas."
        },
        "desc": {
            "tr": "Cildi canlandıran, B vitamini ve antioksidan deposu fermente içerik.",
            "en": "Fermented ingredient packed with vitamin B and antioxidants that revitalizes skin.",
            "es": "Rico en probióticos y antioxidantes que mejoran la luminosidad, suavidad y elasticidad cutánea."
        },
        "name_localized": {
            "en": "Saccharomyces/Xylinum/Black Tea Ferment",
            "tr": "Kombucha (Siyah Çay Fermenti)",
            "es": "Kombucha (Fermento de Té Negro)"
        }
    },
    {
        "name": "Glutathione",
        "name_tr": "Glutatyon",
        "category": "active",
        "goodFor": {
            "tr": [
                "Koyu lekeler",
                "Matlık",
                "Güneş hasarı"
            ],
            "en": [
                "Dark spots",
                "Dullness",
                "Sun damage"
            ],
            "es": [
                "Melasma",
                "Manchas rebeldes",
                "Tono amarillento o apagado"
            ]
        },
        "howToUse": {
            "tr": "Serum veya ampul olarak.",
            "en": "As serum or ampoule.",
            "es": "Aplica en sérum sobre manchas o en todo el rostro."
        },
        "frequency": {
            "tr": "Her gün.",
            "en": "Everyday.",
            "es": "Mañana y noche."
        },
        "dontCombine": {
            "tr": [
                "Yok"
            ],
            "en": [
                "None"
            ],
            "es": [
                "Compatible con todos los ingredientes"
            ]
        },
        "bestWith": {
            "tr": [
                "Vitamin C",
                "Niacinamide"
            ],
            "en": [
                "Vitamin C",
                "Niacinamide"
            ],
            "es": [
                "Vitamina C",
                "Niacinamida",
                "Alfa Arbutina"
            ]
        },
        "skinTypes": [
            "all"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Yok"
            ],
            "en": [
                "None"
            ],
            "es": [
                "Apto para todo tipo de piel"
            ]
        },
        "timeToEffect": {
            "tr": "Leke görünümünde açılma için 4-8 hafta.",
            "en": "4-8 weeks for spot lightening.",
            "es": "Claridad y unificación de tono en 6-8 semanas."
        },
        "desc": {
            "tr": "Vücudumuzda da bulunan çok güçlü bir antioksidan ve leke karşıtı içerik.",
            "en": "Very powerful antioxidant and anti-spot ingredient also found in our body.",
            "es": "El antioxidante maestro del cuerpo que suprime la melanina oscura e ilumina intensamente el tono."
        },
        "name_localized": {
            "en": "Glutathione",
            "tr": "Glutatyon",
            "es": "Glutatión"
        }
    },
    {
        "name": "Hydrolyzed Collagen",
        "name_tr": "Kolajen",
        "category": "active",
        "goodFor": {
            "tr": [
                "Sarkma",
                "Yaşlanma",
                "Kuruluk"
            ],
            "en": [
                "Sagging",
                "Aging",
                "Dryness"
            ],
            "es": [
                "Falta de elasticidad",
                "Deshidratación",
                "Líneas finas por sequedad"
            ]
        },
        "howToUse": {
            "tr": "Krem veya serum olarak.",
            "en": "As cream or serum.",
            "es": "Aplica como sérum o crema nutritiva."
        },
        "frequency": {
            "tr": "Her gün.",
            "en": "Everyday.",
            "es": "Mañana y noche."
        },
        "dontCombine": {
            "tr": [
                "Yok"
            ],
            "en": [
                "None"
            ],
            "es": [
                "Compatible con todos los ingredientes"
            ]
        },
        "bestWith": {
            "tr": [
                "Peptides",
                "Hyaluronic Acid",
                "Retinol"
            ],
            "en": [
                "Peptides",
                "Hyaluronic Acid",
                "Retinol"
            ],
            "es": [
                "Ácido Hialurónico",
                "Péptidos",
                "Ceramidas"
            ]
        },
        "skinTypes": [
            "dry",
            "mature"
        ],
        "whoShouldNotUse": {
            "tr": [
                "Yok"
            ],
            "en": [
                "None"
            ],
            "es": [
                "Apto para todo tipo de piel"
            ]
        },
        "timeToEffect": {
            "tr": "Anında nemlendirme ve dolgun görünüm.",
            "en": "Instant hydration and plump look.",
            "es": "Piel tersa, suave e hidratada de inmediato."
        },
        "desc": {
            "tr": "Ciltte esnekliği koruyan ve dolgunluk veren yapısal proteinin cilt tarafından kolay emilen formu.",
            "en": "Easily absorbed form of structural protein that maintains elasticity and gives plumpness.",
            "es": "Péptidos de colágeno fraccionados que aportan hidratación superior, suavidad y efecto tensor superficial."
        },
        "name_localized": {
            "en": "Hydrolyzed Collagen",
            "tr": "Kolajen",
            "es": "Colágeno Hidrolizado"
        }
    }
],

  // Helper: get ingredients by category
  getByCategory(categoryId) {
    return this.ingredients.filter(i => i.category === categoryId);
  },

  // Search ingredients
  search(query) {
    const q = query.toLowerCase().trim();
    if (!q) return this.ingredients;
    const lang = I18N.currentLang;
    return this.ingredients.filter(i =>
      i.name.toLowerCase().includes(q) ||
      (i.name_localized?.[lang] || i.name_tr || '').toLowerCase().includes(q) ||
      (i.desc?.[lang] || i.desc?.en || i.desc?.tr || '').toLowerCase().includes(q) ||
      (i.category || '').toLowerCase().includes(q)
    );
  },

  // Get ingredients good for a specific skin type
  getForSkinType(skinType) {
    return this.ingredients.filter(i => i.skinTypes.includes(skinType));
  },

  // Get ingredients beneficial for a specific concern
  getForConcern(concernId) {
    const map = {
      acne: ['Salicylic Acid (BHA)', 'Niacinamide', 'Benzoyl Peroxide', 'Tea Tree Oil', 'Zinc PCA', 'Artemisia Princeps Extract', 'Propolis Extract', 'Houttuynia Cordata Extract'],
      pores: ['Niacinamide', 'Salicylic Acid (BHA)', 'Retinol', 'Glycolic Acid (AHA)', 'Galactomyces Ferment Filtrate'],
      dark_spots: ['Vitamin C (Ascorbic Acid)', 'Niacinamide', 'Retinol', 'Alpha Arbutin', 'Glycolic Acid (AHA)', 'Snail Secretion Filtrate', 'Galactomyces Ferment Filtrate', 'Glutathione'],
      barrier: ['Ceramides', 'Centella Asiatica', 'Panthenol (Pro-Vitamin B5)', 'Snail Secretion Filtrate', 'Allantoin', 'Bifida Ferment Lysate', 'Betula Platyphylla Japonica Juice'],
      dryness: ['Hyaluronic Acid', 'Glycerin', 'Ceramides', 'Panthenol (Pro-Vitamin B5)', 'Shea Butter', 'Squalane', 'Snail Secretion Filtrate', 'Bifida Ferment Lysate', 'Betula Platyphylla Japonica Juice', 'Oryza Sativa (Rice) Extract', 'Hydrolyzed Collagen'],
      aging: ['Retinol', 'Vitamin C (Ascorbic Acid)', 'Peptides', 'Glycolic Acid (AHA)', 'Ceramides', 'Snail Secretion Filtrate', 'Panax Ginseng Root Extract', 'Bakuchiol', 'Saccharomyces/Xylinum/Black Tea Ferment', 'Hydrolyzed Collagen'],
      redness: ['Centella Asiatica', 'Panthenol (Pro-Vitamin B5)', 'Aloe Vera', 'Allantoin', 'Niacinamide', 'Artemisia Princeps Extract', 'Snail Secretion Filtrate', 'Propolis Extract', 'Houttuynia Cordata Extract'],
      dullness: ['Vitamin C (Ascorbic Acid)', 'Glycolic Acid (AHA)', 'Lactic Acid (AHA)', 'Niacinamide', 'Snail Secretion Filtrate', 'Galactomyces Ferment Filtrate', 'Oryza Sativa (Rice) Extract', 'Saccharomyces/Xylinum/Black Tea Ferment', 'Glutathione', 'Panax Ginseng Root Extract'],
      blackhead: ['Salicylic Acid (BHA)', 'Niacinamide', 'Zinc PCA'],
      whitehead: ['Glycolic Acid (AHA)', 'Lactic Acid (AHA)', 'Salicylic Acid (BHA)'],
      sagging: ['Retinol', 'Peptides', 'Snail Secretion Filtrate', 'Panax Ginseng Root Extract', 'Hydrolyzed Collagen'],
      scars: ['Vitamin C (Ascorbic Acid)', 'Niacinamide', 'Snail Secretion Filtrate', 'Centella Asiatica', 'Propolis Extract'],
      oiliness: ['Niacinamide', 'Salicylic Acid (BHA)', 'Zinc PCA', 'Tea Tree Oil', 'Galactomyces Ferment Filtrate'],
      sun_damage: ['Vitamin C (Ascorbic Acid)', 'Alpha Arbutin', 'Glycolic Acid (AHA)', 'Retinol', 'Glutathione', 'Bakuchiol', 'Panax Ginseng Root Extract'],
      rough_texture: ['Glycolic Acid (AHA)', 'Lactic Acid (AHA)', 'Salicylic Acid (BHA)', 'Retinol', 'Oryza Sativa (Rice) Extract', 'Saccharomyces/Xylinum/Black Tea Ferment'],
      eczema: ['Ceramides', 'Panthenol (Pro-Vitamin B5)', 'Shea Butter', 'Centella Asiatica', 'Artemisia Princeps Extract', 'Propolis Extract', 'Betula Platyphylla Japonica Juice'],
      sun_sensitivity: ['Centella Asiatica', 'Aloe Vera', 'Panthenol (Pro-Vitamin B5)', 'Ceramides', 'Bifida Ferment Lysate'],
      contact_dermatitis: ['Panthenol (Pro-Vitamin B5)', 'Ceramides', 'Allantoin', 'Centella Asiatica', 'Houttuynia Cordata Extract'],
      hives: ['Aloe Vera', 'Allantoin', 'Centella Asiatica', 'Panthenol (Pro-Vitamin B5)'],
      psoriasis: ['Salicylic Acid (BHA)', 'Ceramides', 'Shea Butter', 'Aloe Vera'],
      rosacea: ['Centella Asiatica', 'Niacinamide', 'Ceramides', 'Artemisia Princeps Extract', 'Houttuynia Cordata Extract'],
      seborrheic_dermatitis: ['Salicylic Acid (BHA)', 'Tea Tree Oil', 'Zinc PCA'],
      vitiligo: ['Vitamin C (Ascorbic Acid)', 'Vitamin E (Tocopherol)', 'Centella Asiatica', 'Panthenol (Pro-Vitamin B5)'],
      skin_cancer: ['Vitamin C (Ascorbic Acid)', 'Vitamin E (Tocopherol)', 'Niacinamide', 'Aloe Vera'],
    };
    const names = map[concernId] || [];
    return this.ingredients.filter(i => names.includes(i.name));
  },
};


// ===== MULTILINGUAL LOCALIZATION EXTENSION (de, fr, ar, ja, ko, zh) =====
(function() {
  if (typeof ENCYCLOPEDIA === 'undefined' || !ENCYCLOPEDIA.ingredients) return;

  const extraLocData = {
    "Hyaluronic Acid": {
      name: { de: "Hyaluronsäure", fr: "Acide Hyaluronique", ar: "حمض الهيالورونيك", ja: "ヒアルロン酸", ko: "히알루론산", zh: "玻尿酸 (透明质酸)" },
      desc: {
        de: "Leistungsstarker Feuchtigkeitsspender, der das 1000-fache seines Eigengewichts an Wasser binden kann. Polstert die Haut sichtbar auf.",
        fr: "Puissant humectant capable de retenir 1000 fois son poids en eau. Repulpe et hydrate intensément la peau.",
        ar: "مرطب فائق القوة قادر على حبس ما يصل إلى 1000 ضعف وزنه من الماء في البشرة، يمنحها امتلاءً ونضارة فورية.",
        ja: "自重の最大1000倍の水分を保持できる強力な保水成分。肌をふっくらと潤わせます。",
        ko: "자체 무게의 1000배에 달하는 수분을 끌어당기는 강력한 보습 성분으로 피부를 탄력 있고 촉촉하게 가꿔줍니다.",
        zh: "强大的水相保湿剂，可抓取自身重量1000倍的水分，深层充盈肌肤并淡化干纹。"
      },
      howToUse: {
        de: "Auf die noch feuchte Haut auftragen und sofort mit Feuchtigkeitscreme versiegeln.",
        fr: "Appliquer sur peau humide puis sceller immédiatement avec une crème hydratante.",
        ar: "ضعه على بشرة رطبة بعد الغسول أو التونر، ثم احبسه فوراً بكريم مرطب.",
        ja: "化粧水後の湿った肌になじませ、すぐに乳液やクリームでフタをします。",
        ko: "세안 후 물기가 남아있는 피부에 바르고 바로 보습 크림으로 수분을 잠급니다.",
        zh: "洁面或爽肤水后趁面部湿润时涂抹，随后务必使用乳液或面霜锁水。"
      },
      frequency: {
        de: "Morgens und abends, täglich.",
        fr: "Matin et soir, tous les jours.",
        ar: "صباحاً ومساءً، يومياً.",
        ja: "朝と夜、毎日使用可能。",
        ko: "아침과 저녁, 매일 사용.",
        zh: "早晚均可使用，每日必备。"
      },
      timeToEffect: {
        de: "Sofortige Aufpolsterung (15 Min.). Langfristige Feuchtigkeit (1-2 Monate).",
        fr: "Effet repulpant immédiat (15 min). Hydratation durable (1-2 mois).",
        ar: "امتلاء ونضارة فورية (15 دقيقة). ترطيب عميق مستدام (1-2 شهر).",
        ja: "即時のふっくら感（15分）。持続的な保湿効果（1〜2ヶ月）。",
        ko: "즉각적인 수분 탄력(15분). 장기적 보습 개선(1-2개월).",
        zh: "即刻饱满水润（15分钟），深层长效水润屏障（1-2个月）。"
      }
    },
    "Niacinamide": {
      name: { de: "Niacinamid", fr: "Niacinamide", ar: "نياسيناميد", ja: "ナイアシンアミド", ko: "나이아신아마이드", zh: "烟酰胺" },
      desc: {
        de: "Gleicht den Hautton aus, mildert Pigmentflecken und verfeinert vergrößerte Poren. Reguliert die Talgproduktion.",
        fr: "Unifie le teint, estompe les taches et resserre les pores. Régule la production de sébum.",
        ar: "يوحد لون البشرة، يقلل من مظهر البقع والتصبغات، ويشد المسام الواسعة مع موازنة الإفرازات الدهنية.",
        ja: "肌のトーンを均一にし、シミやくすみをケアしながら毛穴を引き締め、皮脂バランスを整えます。",
        ko: "피부 톤을 고르게 하고 잡티를 완화하며 모공을 조여줍니다. 피지 분비를 조절합니다.",
        zh: "多效提亮成分，均匀提亮肤色，改善暗沉色斑，细致毛孔并平衡油脂分泌。"
      },
      howToUse: {
        de: "Als Serum nach dem Toner auftragen. 5-10% Konzentration ist ideal.",
        fr: "Appliquer en sérum après la lotion. Concentration idéale : 5 à 10%.",
        ar: "يُوضع كسيروم بعد التونر. النسبة المثالية للاستخدام هي 5% إلى 10%.",
        ja: "化粧水の後に美容液として使用。5〜10%の濃度が理想的です。",
        ko: "토너 후 세럼 단계에서 도포합니다. 5~10% 농도가 이상적입니다.",
        zh: "爽肤水后作为精华涂抹，建议选择5%至10%浓度最为温和有效。"
      },
      frequency: {
        de: "Morgens und abends, täglich.",
        fr: "Matin et soir, quotidiennement.",
        ar: "صباحاً ومساءً، يومياً.",
        ja: "朝・夜毎日使用可能。",
        ko: "아침과 저녁, 매일 사용.",
        zh: "早晚均可，每日使用。"
      },
      timeToEffect: {
        de: "Talgkontrolle in 1-2 Wochen. Poren & Flecken in 8-12 Wochen.",
        fr: "Contrôle du sébum en 1-2 semaines. Pores et taches en 8-12 semaines.",
        ar: "تنظيم الدهون خلال 1-2 أسبوع. تقليل البقع وتضييق المسام خلال 8-12 أسبوع.",
        ja: "皮脂抑制は1〜2週間。毛穴・くすみ改善は8〜12週間。",
        ko: "피지 조절 1~2주. 모공 및 색소 완화 8~12주.",
        zh: "控油效果1-2周显现，毛孔细致与色斑淡化约需8-12周。"
      }
    },
    "Azelaic Acid": {
      name: { de: "Azelainsäure", fr: "Acide Azélaïque", ar: "حمض الأزيليك", ja: "アゼライン酸", ko: "아젤라산", zh: "壬二酸 (杜鹃花酸)" },
      desc: {
        de: "Sanfter, aber hochwirksamer Wirkstoff gegen Rötungen, Unreinheiten und Rosazea.",
        fr: "Actif doux et puissant qui combat les rougeurs, les taches et convient aux peaux sujettes à la rosacée.",
        ar: "مكون فعال ولطيف يعالج الاحمرار، التصبغات، حب الشباب وهو مناسب جداً للبشرة المصابة بالوردية.",
        ja: "赤み、ニキビ跡、酒さ肌に優しく作用する低刺激で高機能な有効成分です。",
        ko: "붉은기, 색소 침착, 트러블을 완화하며 주사비(로사세아) 피부에도 적합한 순한 활성 성분입니다.",
        zh: "温和而强大的多效成分，针对泛红、痘印及色斑效果显著，对玫瑰痤疮友好。"
      },
      howToUse: {
        de: "Auf gereinigter Haut oder über einer leichten Creme anwenden. Sonnenschutz ist Pflicht.",
        fr: "Appliquer sur peau propre ou après une crème légère. Protection solaire indispensable.",
        ar: "يُوضع على بشرة نظيفة أو فوق مرطب خفيف. استخدام واقي الشمس إلزامي صباحاً.",
        ja: "洗顔後、または軽い保湿剤の上に塗布。朝は日焼け止めが必須です。",
        ko: "세안 후 또는 가벼운 보습제 위에 바릅니다. 낮에는 자외선 차단제가 필수입니다.",
        zh: "洁面后涂抹，薄皮可垫底乳液，日间务必配合涂抹防晒霜。"
      },
      frequency: {
        de: "Morgens oder abends, 1-2x täglich.",
        fr: "Matin ou soir, 1 à 2 fois par jour.",
        ar: "صباحاً أو مساءً، 1-2 مرة يومياً.",
        ja: "朝または夜、1日1〜2回。",
        ko: "아침 또는 저녁, 하루 1~2회.",
        zh: "早晚均可，每日1至2次。"
      },
      timeToEffect: {
        de: "Aknerückgang (1-2 Wochen). Rötungen und Flecken (6-8 Wochen).",
        fr: "Réduction de l'acné (1-2 semaines). Rougeurs et taches (6-8 semaines).",
        ar: "تهدئة الحبوب (1-2 أسبوع). تفتيح الاحمرار والبقع (6-8 أسابيع).",
        ja: "ニキビ軽減（1〜2週）。赤み・シミ改善（6〜8週）。",
        ko: "트러블 완화(1-2주). 붉은기 및 잡티(6-8주).",
        zh: "痘痘改善约1-2周，泛红与痘印淡化约需6-8周。"
      }
    },
    "Retinal (Retinaldehyde)": {
      name: { de: "Retinal (Retinaldehyd)", fr: "Rétinal (Rétinaldéhyde)", ar: "ريتينال (ريتينالدهيد)", ja: "レチナール", ko: "레티날 (레티날데하이드)", zh: "视黄醛" },
      desc: {
        de: "Vitamin-A-Derivat, das 11x schneller wirkt als herkömmliches Retinol und antibakteriell gegen Akne wirkt.",
        fr: "Dérivé de vitamine A agissant 11x plus vite que le rétinol, très efficace sur l'acné et l'anti-âge.",
        ar: "مشتق فيتامين A يعمل أسرع بـ 11 مرة من الريتينول، فعال جداً في تجديد البشرة ومكافحة الحبوب والتجاعيد.",
        ja: "レチノールの11倍の速さで作用するビタミンA誘導体。ニキビ菌抑制とエイジングケアに優れます。",
        ko: "레티놀보다 11배 빠르게 작용하는 비타민 A 유도체로, 여드름 완화 및 주름 개선에 탁월합니다.",
        zh: "转化步骤比A醇少一步的新一代维A衍生物，起效速度快11倍，兼具抗痘抑菌与抗老紧致功效。"
      },
      howToUse: {
        de: "NUR abends dünn vor oder nach der Feuchtigkeitscreme auftragen.",
        fr: "UNIQUEMENT le soir, en couche fine avant ou après la crème hydratante.",
        ar: "فقط في المساء، طبقة رقيقة قبل أو بعد المرطب (طريقة الساندوتش).",
        ja: "夜のみ使用。乳液やクリームの前後に薄く塗布します。",
        ko: "반드시 저녁에만 사용하며 보습제 전후에 얇게 펴 바릅니다.",
        zh: "仅限夜间使用，爽肤水后或面霜前后薄薄涂抹一层。"
      },
      frequency: {
        de: "Mit 2x pro Woche starten, schrittweise steigern.",
        fr: "Commencer 2x par semaine, augmenter selon la tolérance.",
        ar: "ابدأ مرتين في الأسبوع ثم زد تدريجياً حسب تحمل البشرة.",
        ja: "週2回から開始し、肌の耐性に合わせて隔日に増やします。",
        ko: "주 2회로 시작하여 적응도에 따라 격일로 늘립니다.",
        zh: "初期每周2次建立耐受，耐受良好后可逐步增至隔天一次。"
      },
      timeToEffect: {
        de: "Hautglanz (2-4 Wochen). Fältchen und Festigkeit (2-4 Monate).",
        fr: "Éclat du teint (2-4 semaines). Rides et fermeté (2-4 mois).",
        ar: "نضارة ونعومة (2-4 أسابيع). شد التجاعيد والخطوط (2-4 أشهر).",
        ja: "ツヤ・ハリ実感（2〜4週）。小ジワ改善（2〜4ヶ月）。",
        ko: "피부결 및 윤기(2-4주). 주름 및 탄력 개선(2-4개월).",
        zh: "平滑透亮（2-4周），紧致淡纹及抗老改善（2-4个月）。"
      }
    },
    "Retinol": {
      name: { de: "Retinol", fr: "Rétinol", ar: "ريتينول", ja: "レチノール", ko: "레티놀", zh: "视黄醇 (A醇)" },
      desc: {
        de: "Der Goldstandard im Anti-Aging: kurbelt die Kollagensynthese und Zellerneuerung massiv an.",
        fr: "Le standard d'or anti-âge : stimule le renouvellement cellulaire et la production de collagène.",
        ar: "المعيار الذهبي لمكافحة شيخوخة البشرة: يسرع تجديد الخلايا ويحفز إنتاج الكولاجين الطبيعي.",
        ja: "エイジングケアの最高峰成分。肌のターンオーバーを促進しコラーゲン生成を高めます。",
        ko: "안티에이징의 표준 성분으로 세포 재생을 촉진하고 콜라겐 합성을 활성화합니다.",
        zh: "抗老界的黄金标准成分，促进表皮细胞更新与真皮层胶原蛋白合成。"
      },
      howToUse: {
        de: "NUR abends anwenden. Mit geringer Konzentration beginnen, Augenpartie aussparen.",
        fr: "UNIQUEMENT le soir. Commencer par une faible concentration, éviter le contour des yeux.",
        ar: "فقط ليلاً. ابدأ بتركيز منخفض جداً وتجنب محيط العينين والشفاه.",
        ja: "夜のみ使用。低濃度から始め、目元や口元は避けて塗布します。",
        ko: "저녁에만 사용하며 낮은 농도로 시작해 눈가와 입가는 피합니다.",
        zh: "仅限夜间使用。从低浓度开始建立耐受，避开眼周及唇周肌肤。"
      },
      frequency: {
        de: "Zunächst 1-2x wöchentlich, bei guter Verträglichkeit auf jeden 2. Abend steigern.",
        fr: "D'abord 1-2x par semaine, puis augmenter progressivement un soir sur deux.",
        ar: "1-2 مرة أسبوعياً في البداية، ثم زد تدريجياً إلى يوم بعد يوم.",
        ja: "週1〜2回から開始し、肌の調子を見て隔日に増やします。",
        ko: "주 1~2회로 시작하여 점진적으로 격일 사용으로 늘립니다.",
        zh: "初次使用每周1-2次，逐渐过渡至隔天一次。"
      },
      timeToEffect: {
        de: "Zellerneuerung (4-6 Wochen). Faltenminderung (3-6 Monate).",
        fr: "Renouvellement cellulaire (4-6 semaines). Rides et fermeté (3-6 mois).",
        ar: "تجديد الخلايا (4-6 أسابيع). تقليل التجاعيد العميقة (3-6 أشهر).",
        ja: "肌の生まれ変わり（4〜6週）。シワの改善（3〜6ヶ月）。",
        ko: "세포 턴오버 촉진(4-6주). 주름 완화 및 탄력(3-6개월).",
        zh: "细腻焕肤（4-6周），深度淡化皱纹与紧致（3-6个月）。"
      }
    },
    "Salicylic Acid (BHA)": {
      name: { de: "Salicylsäure (BHA)", fr: "Acide Salicylique (BHA)", ar: "حمض الساليسيليك (BHA)", ja: "サリチル酸 (BHA)", ko: "살리실산 (BHA)", zh: "水杨酸 (BHA)" },
      desc: {
        de: "Öllösliche Säure, die tief in die Poren eindringt, Mitesser löst und Aknebakterien bekämpft.",
        fr: "Acide liposoluble pénétrant au cœur des pores pour dissoudre le sébum et éliminer les points noirs.",
        ar: "حمض قابل للذوبان في الزيت يتغلغل داخل المسام لإذابة الدهون والرؤوس السوداء ومكافحة الحبوب.",
        ja: "脂溶性酸で毛穴の奥深くまで浸透し、皮脂づまりや角栓・黒ずみを溶かして除去します。",
        ko: "지용성 BHA 성분으로 모공 깊숙이 침투하여 블랙헤드와 과잉 피지를 청소합니다.",
        zh: "脂溶性有机酸，能够深入毛孔内部溶解多余油脂与老化角质，改善黑头粉刺。"
      },
      howToUse: {
        de: "Nach der Reinigung auf trockene Haut auftragen. 10-15 Min. einwirken lassen vor der Feuchtigkeitspflege.",
        fr: "Appliquer sur peau sèche après nettoyage. Laisser agir avant d'appliquer la crème.",
        ar: "يُوضع على بشرة جافة بعد التنظيف. انتظر قليلاً قبل وضع المرطب.",
        ja: "洗顔後の乾いた肌になじませます。少し置いてから保湿クリームを塗布します。",
        ko: "세안 후 완전히 건조된 피부에 바르고 보습 단계를 진행합니다.",
        zh: "洁面后擦干面部涂抹，稍作吸收后再进行后续保湿。"
      },
      frequency: {
        de: "2-3 Mal pro Woche abends.",
        fr: "2 à 3 fois par semaine le soir.",
        ar: "2-3 مرات في الأسبوع مساءً.",
        ja: "週に2〜3回、夜に使用。",
        ko: "주 2~3회 저녁 사용.",
        zh: "每周夜间使用2-3次。"
      },
      timeToEffect: {
        de: "Porenreinigung (1-2 Wochen). Reduzierung von Akne (4-6 Wochen).",
        fr: "Pores désincrustés (1-2 semaines). Moins d'imperfections (4-6 semaines).",
        ar: "تنظيف المسام (1-2 أسبوع). تخفيف الحبوب والرؤوس السوداء (4-6 أسابيع).",
        ja: "毛穴クリア実感（1〜2週）。ニキビ減少（4〜6週）。",
        ko: "모공 정화(1-2주). 여드름 완화(4-6주).",
        zh: "毛孔清透（1-2周），黑头粉刺明显改善（4-6周）。"
      }
    },
    "Glycolic Acid (AHA)": {
      name: { de: "Glykolsäure (AHA)", fr: "Acide Glycolique (AHA)", ar: "حمض الجليكوليك (AHA)", ja: "グリコール酸 (AHA)", ko: "글리콜산 (AHA)", zh: "甘醇酸 (AHA)" },
      desc: {
        de: "Kleinmolekulare Fruchtsäure, die abgestorbene Hautschüppchen entfernt und für strahlenden Teint sorgt.",
        fr: "Petit acide de fruit exfoliant la surface cutanée pour révéler un teint lumineux et lisser le grain de peau.",
        ar: "حمض فواكه ذو جزيئات صغيرة يقشر سطح الجلد بلطف ويزيل الخلايا الميتة ليمنحك إشراقة فورية.",
        ja: "分子が小さいAHAフルーツ酸。古い角質を剥離し、くすみをオフして透明感を与えます。",
        ko: "작은 분자 크기의 AHA 산으로 각질을 부드럽게 탈락시켜 맑고 매끄러운 피부결을 선사합니다.",
        zh: "分子量最小的果酸，渗透力强，温和剥脱老废死皮，抚平粗糙纹理并提亮肤色。"
      },
      howToUse: {
        de: "Abends mit Wattepad oder Händen sanft auftragen. Sonnenschutz am nächsten Morgen unverzichtbar.",
        fr: "Le soir sur peau propre. Crème solaire obligatoire le lendemain.",
        ar: "مساءً على بشرة نظيفة. واقي الشمس في الصباح ضروري للغاية.",
        ja: "夜の洗顔後に塗布。翌朝は必ず日焼け止めを使用してください。",
        ko: "저녁 세안 후 사용하며 다음 날 아침 자외선 차단제는 필수입니다.",
        zh: "夜间洁面后涂抹，次日清晨必须严格做好防晒。"
      },
      frequency: {
        de: "1-2 Mal pro Woche abends.",
        fr: "1 à 2 fois par semaine le soir.",
        ar: "1-2 مرة في الأسبوع ليلاً.",
        ja: "週に1〜2回、夜に使用。",
        ko: "주 1~2회 저녁 사용.",
        zh: "建议每周夜间使用1-2次。"
      },
      timeToEffect: {
        de: "Sofortiger Glow (über Nacht). Verfeinertes Hautbild (3-4 Wochen).",
        fr: "Teint éclatant dès le lendemain. Grain de peau lissé (3-4 semaines).",
        ar: "نضارة ملحوظة من أول استخدام. ملمس ناعم وموحد (3-4 أسابيع).",
        ja: "翌朝のツヤ実感。キメ改善（3〜4週）。",
        ko: "다음 날 아침 즉각적 광채. 피부결 개선(3-4주).",
        zh: "次日清晨即现细腻透亮，平滑肌理约3-4周。"
      }
    },
    "Vitamin C (Ascorbic Acid)": {
      name: { de: "Vitamin C (Ascorbinsäure)", fr: "Vitamine C (Acide Ascorbique)", ar: "فيتامين سي (حمض الأسكوربيك)", ja: "ビタミンC (アスコルビン酸)", ko: "비타민 C (아스코르브산)", zh: "维生素C (抗坏血酸)" },
      desc: {
        de: "Starkes Antioxidans, das freie Radikale neutralisiert, Kollagen ankurbelt und Pigmentflecken aufhellt.",
        fr: "Puissant antioxydant protégeant des radicaux libres, stimulant le collagène et éclaircissant les taches.",
        ar: "مضاد أكسدة قوي يحمي من أضرار الشمس والتلوث، يحفز الكولاجين، ويفتح البقع الداكنة والتصبغات.",
        ja: "強力な抗酸化成分。紫外線ダメージを防ぎ、コラーゲン生成とシミ・くすみの美白をサポートします。",
        ko: "활성산소를 억제하는 강력한 항산화제로 콜라겐 생성을 돕고 잡티를 환하게 밝혀줍니다.",
        zh: "高活性抗氧化王牌，有效中和自由基抵御光损伤，促进胶原生成并淡褪黑色素。"
      },
      howToUse: {
        de: "Morgens auf das trockene Gesicht auftragen, danach Feuchtigkeitspflege und SPF.",
        fr: "Le matin sur peau sèche, suivi d'une crème et d'une protection solaire.",
        ar: "صباحاً على بشرة جافة ونظيفة، متبوعاً بالمرطب وواقي الشمس لحماية مضاعفة.",
        ja: "朝の洗顔後の乾いた肌に使用し、乳液と日焼け止めで保護します。",
        ko: "아침 세안 후 마른 피부에 바르고 보습제와 자외선 차단제로 마무리합니다.",
        zh: "晨间洁面擦干后涂抹，随后配合乳液及防晒霜，发挥抗光老化协同作用。"
      },
      frequency: {
        de: "Jeden Morgen.",
        fr: "Tous les matins.",
        ar: "كل صباح يومياً.",
        ja: "毎朝使用可能。",
        ko: "매일 아침.",
        zh: "建议每天早晨使用。"
      },
      timeToEffect: {
        de: "Antioxidativer Schutz sofort. Aufhellung von Flecken (6-8 Wochen).",
        fr: "Protection immédiate. Teint unifié et taches estompées (6-8 semaines).",
        ar: "حماية فورية من الأكسدة. تفتيح البقع وتوحيد اللون (6-8 أسابيع).",
        ja: "抗酸化保護は即時。シミ・トーンアップは6〜8週間。",
        ko: "즉각적인 항산화 보호. 기미 잡티 완화(6-8주).",
        zh: "即时抗氧化防护，淡化色斑痘印与均匀肤色约需6-8周。"
      }
    },
    "Ceramides": {
      name: { de: "Ceramide", fr: "Céramides", ar: "سيراميد", ja: "セラミド", ko: "세라마이드", zh: "神经酰胺" },
      desc: {
        de: "Essenzielle Lipide, die die natürliche Hautbarriere reparieren und Feuchtigkeitsverlust stoppen.",
        fr: "Lipides essentiels qui restaurent la barrière cutanée et empêchent la déshydratation.",
        ar: "دهون طبيعية أساسية ترمم حاجز الجلد التالف وتمنع فقدان الماء والرطوبة من البشرة.",
        ja: "角質細胞間脂質の主成分。肌バリアを修復し、水分蒸散を強力に防ぎます。",
        ko: "피부 장벽의 필수 지질 성분으로 손상된 장벽을 재건하고 수분 손실을 막아줍니다.",
        zh: "细胞间脂质的核心成分，快速修护受损肌肤物理屏障，牢牢锁住水分。"
      },
      howToUse: {
        de: "Als Creme oder Emulsion morgens und abends auf die Haut auftragen.",
        fr: "En crème ou émulsion matin et soir sur l'ensemble du visage.",
        ar: "ككريم أو لوشن مرطب صباحاً ومساءً لتهدئة وتقوية البشرة.",
        ja: "乳液や保湿クリームとして朝夜のスキンケアの仕上げに塗布します。",
        ko: "크림이나 로션 단계에서 아침저녁으로 부드럽게 발라 흡수시킵니다.",
        zh: "作为乳液或面霜，早晚全脸涂抹以舒缓修复屏障。"
      },
      frequency: {
        de: "Täglich, morgens und abends.",
        fr: "Quotidiennement, matin et soir.",
        ar: "يومياً، صباحاً ومساءً.",
        ja: "朝・夜毎日使用。",
        ko: "매일 아침저녁.",
        zh: "每天早晚皆可使用。"
      },
      timeToEffect: {
        de: "Linderung von Spannungsgefühl sofort. Barriere-Regeneration (2-4 Wochen).",
        fr: "Soulagement immédiat. Réparation de la barrière (2-4 semaines).",
        ar: "راحة فورية من الجفاف. تعافي حاجز البشرة بالكامل (2-4 أسابيع).",
        ja: "つっぱり感の即時緩和。バリア回復（2〜4週）。",
        ko: "즉각적인 당김 완화. 장벽 회복(2-4주).",
        zh: "即时缓解紧绷干燥，屏障修护强韧约需2-4周。"
      }
    },
    "Centella Asiatica": {
      name: { de: "Centella Asiatica (Cica)", fr: "Centella Asiatica (Cica)", ar: "سنتيلا أسياتيكا (سيكا)", ja: "ツボクサエキス (CICA)", ko: "병풀추출물 (시카)", zh: "积雪草提取物 (CICA)" },
      desc: {
        de: "Beruhigender Pflanzenextrakt (Cica), der Rötungen lindert und die Wundheilung beschleunigt.",
        fr: "Extrait végétal apaisant (Cica) qui calme les irritations et accélère la cicatrisation.",
        ar: "مستخلص عشبي مهدئ يقلل الاحمرار والالتهاب ويسرع التئام وترميم البشرة المتهيجة.",
        ja: "CICAとして知られる鎮静ハーブエキス。赤みを抑え肌荒れやダメージを修復します。",
        ko: "시카로 불리는 진정 성분으로 붉은기와 자극을 가라앉히고 피부 재생을 돕습니다.",
        zh: "经典CICA舒缓成分，快速舒缓泛红敏感，加速微受损屏障的自愈与再生。"
      },
      howToUse: {
        de: "Als Serum, Toner oder beruhigende Creme bei Bedarf auftragen.",
        fr: "En sérum ou crème apaisante chaque fois que la peau est irritée.",
        ar: "كسيروم أو تونر أو كريم مهدئ كلما شعرت بتهيج في البشرة.",
        ja: "美容液や鎮静クリームとして、肌荒れが気になるときに塗布します。",
        ko: "토너, 세럼, 진정 크림 등으로 피부가 민감할 때 수시로 바릅니다.",
        zh: "作为爽肤水、精华或修护霜，皮肤敏感泛红时按需涂抹。"
      },
      frequency: {
        de: "Täglich morgens und abends.",
        fr: "Tous les jours, matin et soir.",
        ar: "يومياً صباحاً ومساءً.",
        ja: "朝夜毎日使用可能。",
        ko: "매일 아침저녁.",
        zh: "早晚均可，每天使用。"
      },
      timeToEffect: {
        de: "Beruhigung in wenigen Stunden. Rötungsminderung (1-2 Wochen).",
        fr: "Apaisement en quelques heures. Réduction des rougeurs (1-2 semaines).",
        ar: "تهدئة وانتعاش خلال ساعات. زوال الاحمرار المفرط (1-2 أسبوع).",
        ja: "数時間で鎮静を実感。赤み緩和（1〜2週）。",
        ko: "수 시간 내 진정 효과. 붉은기 개선(1-2주).",
        zh: "数小时内缓解刺痛紧绷，持续1-2周显著淡退泛红。"
      }
    },
    "Panthenol (Pro-Vitamin B5)": {
      name: { de: "Panthenol (Pro-Vitamin B5)", fr: "Panthénol (Pro-Vitamine B5)", ar: "بانثينول (برو-فيتامين B5)", ja: "パンテノール (プロビタミンB5)", ko: "판테놀 (프로비타민 B5)", zh: "泛醇 (维生素原B5)" },
      desc: {
        de: "Spendet tiefenwirksam Feuchtigkeit, stärkt die Barriere und beruhigt gereizte Haut.",
        fr: "Hydrate en profondeur, renforce la barrière et apaise les peaux agressées.",
        ar: "يرطب بعمق، يدعم مرونة الجلد، ويهدئ التحسس والاحمرار بشكل ملحوظ.",
        ja: "角層深くまで潤いを与え、肌荒れを防ぎバリア機能をサポートします。",
        ko: "피부 깊숙이 수분을 공급하고 자극받은 피부를 진정시키며 장벽을 튼튼하게 합니다.",
        zh: "小分子深层渗透保湿剂，转化为维生素B5修护屏障，强效舒缓敏感干燥。"
      },
      howToUse: {
        de: "Als Serum oder Creme auftragen, ideal auch nach Peelings oder Retinol.",
        fr: "Appliquer en sérum ou crème, parfait après un peeling ou du rétinol.",
        ar: "يُوضع كمرطب أو سيروم، ممتاز جداً بعد استخدام المقشرات أو الريتينول.",
        ja: "美容液や乳液として塗布。ピーリングやレチノール後にも最適です。",
        ko: "세럼이나 크림으로 바르며 각질제거제나 레티놀 사용 후에도 이상적입니다.",
        zh: "作精华或面霜使用，尤其适合在刷酸或A醇后作为舒缓打底或封包。"
      },
      frequency: {
        de: "Täglich morgens und abends.",
        fr: "Quotidiennement matin et soir.",
        ar: "يومياً صباحاً ومساءً.",
        ja: "朝夜毎日使用可能。",
        ko: "매일 아침저녁.",
        zh: "每日早晚皆宜。"
      },
      timeToEffect: {
        de: "Sofortige Beruhigung. Langfristige Barriere-Stärkung (2-3 Wochen).",
        fr: "Apaisement immédiat. Barrière renforcée (2-3 semaines).",
        ar: "راحة فورية وترطيب عميق (يوم واحد). تقوية الحاجز (2-3 أسابيع).",
        ja: "即時鎮静・保湿。バリア強化（2〜3週）。",
        ko: "즉각적인 진정 및 보습. 장벽 강화(2-3주).",
        zh: "即刻舒缓干痒刺痛，强韧肌底屏障约需2-3周。"
      }
    },
    "Squalane": {
      name: { de: "Squalan", fr: "Squalane", ar: "سكوالين", ja: "スクワラン", ko: "스쿠알란", zh: "角鲨烷" },
      desc: {
        de: "Leichtes, nicht komedogenes Gesichtsöl, das den hauteigenen Lipiden ähnelt und Feuchtigkeit versiegelt.",
        fr: "Huile végétale légère et non comédogène imitant les lipides cutanés pour sceller l'hydratation.",
        ar: "زيت خفيف غير مسدود للمسام، يطابق دهون الجلد الطبيعية ويحفظ الرطوبة دون ترك ملمس دهني.",
        ja: "皮脂に非常に近い天然由来の軽やかなオイル。毛穴を詰まらせずに潤いを閉じ込めます。",
        ko: "피부 지질과 유사한 가볍고 모공을 막지 않는 오일로 수분막을 형성합니다.",
        zh: "亲肤性极佳的轻盈植物油脂，仿生皮脂膜锁水，清爽不闷痘。"
      },
      howToUse: {
        de: "2-3 Tropfen nach wasserbasierten Seren oder in die Feuchtigkeitscreme gemischt auftragen.",
        fr: "2-3 gouttes après les sérums ou mélangées à la crème hydratante.",
        ar: "2-3 قطرات بعد السيرومات المائية أو ممزوجة مع كريم الترطيب.",
        ja: "化粧水や美容液の後に2〜3滴なじませるか、クリームに混ぜて使用。",
        ko: "수분 세럼 후 2~3방울을 바르거나 보습 크림에 섞어 도포합니다.",
        zh: "在水相精华后取2-3滴按压上脸，或混合在面霜中使用。"
      },
      frequency: {
        de: "Morgens und/oder abends.",
        fr: "Matin et/ou soir.",
        ar: "صباحاً و/أو مساءً.",
        ja: "朝・夜使用可能。",
        ko: "아침 및 저녁.",
        zh: "早晚均可使用。"
      },
      timeToEffect: {
        de: "Sofortige Geschmeidigkeit. Langfristiger Schutz vor Feuchtigkeitsverlust (2-4 Wochen).",
        fr: "Peau douce immédiatement. Protection durable (2-4 semaines).",
        ar: "نعومة فورية وترطيب خفيف. حماية حاجز البشرة (2-4 أسابيع).",
        ja: "塗布直後から柔らかな肌へ。水分蒸散防止（2〜4週）。",
        ko: "즉각적인 피부 유연 효과. 수분 보호막(2-4주).",
        zh: "即刻软化角质抚平干裂，持久润泽防护（2-4周）。"
      }
    },
    "Peptides": {
      name: { de: "Peptide", fr: "Peptides", ar: "ببتيدات", ja: "ペプチド", ko: "펩타이드", zh: "胜肽 (多肽)" },
      desc: {
        de: "Kleine Aminosäureketten, die der Haut signalisieren, mehr Kollagen und Elastin zu bilden.",
        fr: "Chaînes d'acides aminés stimulant la synthèse de collagène et raffermissant la peau.",
        ar: "سلاسل أحماض أمينية تحفز إنتاج الكولاجين والإيلاستين لشد البشرة وتقليل التجاعيد.",
        ja: "アミノ酸の結合体。肌のコラーゲンとエラスチンの生成指令を送りハリを高めます。",
        ko: "단백질 구성 요소인 아미노산 결합체로 콜라겐 생성을 촉진하여 탄력을 개선합니다.",
        zh: "氨基酸链结构，充当细胞信号传递者，刺激胶原蛋白及弹性蛋白新生，淡化动态纹。"
      },
      howToUse: {
        de: "Morgens und abends nach dem Toner als Serum sanft einklopfen.",
        fr: "Matin et soir après la lotion en tapotant doucement.",
        ar: "صباحاً ومساءً كسيروم بعد التونر مع التربيت بلطف على البشرة.",
        ja: "朝夜の化粧水後に美容液として優しくパッティングしながらなじませます。",
        ko: "아침저녁 토너 후 세럼 단계에서 가볍게 두드려 흡수시킵니다.",
        zh: "早晚爽肤水后作为抗老紧致精华涂抹并轻轻拍打吸收。"
      },
      frequency: {
        de: "Täglich morgens und abends.",
        fr: "Tous les jours matin et soir.",
        ar: "يومياً صباحاً ومساءً.",
        ja: "朝夜毎日使用可能。",
        ko: "매일 아침저녁.",
        zh: "每日早晚使用。"
      },
      timeToEffect: {
        de: "Spannkraft (4-6 Wochen). Faltenglättung (8-12 Wochen).",
        fr: "Fermeté améliorée (4-6 semaines). Rides atténuées (8-12 semaines).",
        ar: "تحسن المرونة والشد (4-6 أسابيع). تخفيف التجاعيد (8-12 أسبوع).",
        ja: "ハリ・弾力アップ（4〜6週）。小ジワ改善（8〜12週）。",
        ko: "피부 탄력 개선(4-6주). 주름 완화(8-12주).",
        zh: "弹性充盈（4-6周），细纹抚平淡化约需8-12周。"
      }
    },
    "Alpha Arbutin": {
      name: { de: "Alpha-Arbutin", fr: "Alpha Arbutine", ar: "ألفا أربوتين", ja: "アルファアルブチン", ko: "알파 알부틴", zh: "α-熊果苷" },
      desc: {
        de: "Sicherer und effektiver Wirkstoff zur Hemmung der Melaninbildung und Aufhellung von Hyperpigmentierung.",
        fr: "Actif éclaircissant ciblé inhibant la tyrosinase pour atténuer taches brunes et melasma.",
        ar: "مكون آمن وفعال يثبط إنزيم التيروزيناز لتقليل صبغة الميلانين وتفتيح التصبغات وآثار الحبوب.",
        ja: "チロシナーゼ酵素の働きを阻害し、メラニン生成を抑えてシミ・色素沈着を防ぐ美白成分です。",
        ko: "멜라닌 생성을 억제하여 기미, 잡티, 색소 침착을 환하게 밝혀주는 안전한 미백 성분입니다.",
        zh: "安全高效的酪氨酸酶抑制剂，阻断黑色素生成，针对性淡化晒斑与痘印。"
      },
      howToUse: {
        de: "Vor schwereren Cremes dünn auf das Gesicht oder gezielt auf Flecken auftragen. Täglicher Sonnenschutz empfohlen.",
        fr: "Appliquer sur tout le visage ou localement sur les taches avant la crème.",
        ar: "يُوضع على كامل الوجه أو موضعياً على البقع قبل الكريم المرطب، مع استخدام واقي الشمس.",
        ja: "全顔またはシミの気になる部分に塗布。日中は日焼け止めを併用します。",
        ko: "얼굴 전체 또는 잡티 부위에 국소 도포합니다. 자외선 차단제를 함께 사용하세요.",
        zh: "在乳霜前全脸涂抹或点涂于色斑处，日间必须配合防晒以防反弹。"
      },
      frequency: {
        de: "1-2x täglich, morgens und/oder abends.",
        fr: "1 à 2 fois par jour, matin et/oder soir.",
        ar: "1-2 مرة يومياً، صباحاً ومساءً.",
        ja: "朝または夜、1日1〜2回。",
        ko: "하루 1~2회, 아침 및 저녁.",
        zh: "每日1-2次，早晚皆可。"
      },
      timeToEffect: {
        de: "Erste Aufhellung (4-6 Wochen). Signifikante Fleckenminderung (8-12 Wochen).",
        fr: "Premiers résultats (4-6 semaines). Taches estompées (8-12 semaines).",
        ar: "نتائج ملحوظة (4-6 أسابيع). تلاشي التصبغات العنيدة (8-12 أسبوع).",
        ja: "トーンアップ実感（4〜6週）。シミ改善（8〜12週）。",
        ko: "톤 개선(4-6주). 색소 완화(8-12주).",
        zh: "初期净白提亮（4-6周），明显淡斑约8-12周。"
      }
    },
    "Tea Tree Oil": {
      name: { de: "Teebaumöl", fr: "Huile d'Arbre à Thé", ar: "زيت شجرة الشاي", ja: "ティーツリーオイル", ko: "티트리 오일", zh: "茶树精油" },
      desc: {
        de: "Natürliches ätherisches Öl mit starken antibakteriellen und entzündungshemmenden Eigenschaften gegen Akne.",
        fr: "Huile essentielle purifiante aux propriétés antibactériennes majeures contre les boutons.",
        ar: "زيت طبيعي نقي ذو خصائص مضادة للبكتيريا والالتهابات، فعال جداً في تجفيف البثور وتهدئة الحبوب.",
        ja: "優れた抗菌・抗炎症作用を持つ植物精油。ニキビ菌を抑制しトラブルを沈静化します。",
        ko: "강력한 항균 및 항염 작용으로 여드름 균을 억제하고 트러블을 빠르게 진정시키는 천연 오일입니다.",
        zh: "天然植物精油，具备广谱抗菌抗炎活性，能有效舒缓红肿痘痘并调节多余油脂。"
      },
      howToUse: {
        de: "Punktuell mit Wattestäbchen auf Unreinheiten tupfen oder in verdünnter Pflegeform anwenden.",
        fr: "Appliquer localement sur les boutons ou sous forme diluée dans un soin.",
        ar: "يُوضع موضعياً على الحبة بقطنة أو يُستخدم ضمن تركيبة مخففة في الغسول أو الكريم.",
        ja: "綿棒でニキビに部分的に塗布するか、希釈されたスキンケア製品を使用します。",
        ko: "면봉으로 트러블 부위에 콕 찍어 바르거나 희석된 제품으로 사용합니다.",
        zh: "用棉签点涂在红肿痘痘处，或选择含有安全浓度的茶树护肤品全脸使用。"
      },
      frequency: {
        de: "Bei Bedarf 1-2x täglich auf Pickel.",
        fr: "1 à 2 fois par jour localement si besoin.",
        ar: "عند الحاجة 1-2 مرة يومياً على البثور.",
        ja: "必要に応じて1日1〜2回、スポット使用。",
        ko: "필요 시 하루 1~2회 국소 사용.",
        zh: "有痘痘时按需每天1-2次局部点涂。"
      },
      timeToEffect: {
        de: "Abschwellung von Pickeln (1-3 Tage).",
        fr: "Boutons asséchés (1 à 3 jours).",
        ar: "انكماش وتجفيف الحبة (1-3 أيام).",
        ja: "ニキビの沈静（1〜3日）。",
        ko: "트러블 가라앉음(1-3일).",
        zh: "红肿痘痘扁平消退约需1-3天。"
      }
    },
    "Zinc PCA": {
      name: { de: "Zink PCA", fr: "Zinc PCA", ar: "زنك PCA", ja: "亜鉛PCA", ko: "징크 PCA", zh: "吡咯烷酮羧酸锌 (Zinc PCA)" },
      desc: {
        de: "Reguliert überschüssigen Talg, hemmt Entzündungen und spendet gleichzeitig Feuchtigkeit.",
        fr: "Régule la production de sébum, calme les inflammations tout en maintenant l'hydratation.",
        ar: "ينظم إفراز الزيوت في المسام، يكافح البكتيريا المسببة للحبوب ويحافظ على توازن الرطوبة.",
        ja: "過剰な皮脂を抑制し、抗炎症作用を発揮しながら肌の水分保持も助ける高機能成分です。",
        ko: "과도한 피지를 조절하고 항염 효과를 내며 피부 유수분 밸런스를 맞춰줍니다.",
        zh: "控油净痘明星分子，高效抑制皮脂溢出，同时兼顾水润保湿与抑菌抗炎。"
      },
      howToUse: {
        de: "Als Serum oder Toner morgens und abends auf die T-Zone oder das ganze Gesicht auftragen.",
        fr: "En sérum ou lotion matin et soir sur la zone T ou tout le visage.",
        ar: "كسيروم أو تونر صباحاً ومساءً على منطقة T أو كامل الوجه لموازنة الدهون.",
        ja: "朝夜の化粧水・美容液としてTゾーンまたは全顔に塗布します。",
        ko: "아침저녁 세럼이나 토너 단계에서 T존 또는 얼굴 전체에 도포합니다.",
        zh: "作为精华或爽肤水在早晚使用，可重点涂抹于易泛油光的T区或全脸。"
      },
      frequency: {
        de: "Täglich, 1-2x am Tag.",
        fr: "Tous les jours, 1 à 2 fois par jour.",
        ar: "يومياً 1-2 مرة.",
        ja: "毎日1〜2回。",
        ko: "매일 1~2회.",
        zh: "每天1-2次。"
      },
      timeToEffect: {
        de: "Mattierung sofort. Reduzierung von Glanz & Rötungen (1-2 Wochen).",
        fr: "Effet matifiant immédiat. Moins de brillance (1-2 semaines).",
        ar: "مظهر مطفأ ونظيف فوراً. تحكم بالدهون وتقليل اللمعان (1-2 أسبوع).",
        ja: "即時のテカリ抑制。皮脂バランス改善（1〜2週）。",
        ko: "즉각적인 매트 피니시. 유분 조절(1-2주).",
        zh: "即时吸收控油哑光，1-2周明显改善面部多油粗糙。"
      }
    },
    "Bakuchiol": {
      name: { de: "Bakuchiol", fr: "Bakuchiol", ar: "باكوتشيول", ja: "バクチオール", ko: "바쿠치올", zh: "补骨脂酚" },
      desc: {
        de: "Pflanzliche, sanfte Alternative zu Retinol ohne Irritationen oder Lichtempfindlichkeit.",
        fr: "Alternative végétale au rétinol, anti-âge efficace sans rougeurs ni photosensibilisation.",
        ar: "بديل نباتي طبيعي للريتينول، يقاوم التجاعيد ويجدد البشرة بدون أي تهيج أو تحسس من الضوء.",
        ja: "植物由来のレチノール代替成分。刺激や光毒性がなく、敏感肌でも安心のエイジングケア。",
        ko: "식물성 레티놀 대체 성분으로 자극이나 광과민성 없이 주름과 탄력을 개선합니다.",
        zh: "天然植物提取的温和A醇替代物，无光敏性且温和不刺激，敏感肌可安心抗老。"
      },
      howToUse: {
        de: "Als Serum oder Creme morgens und/oder abends anwenden.",
        fr: "En sérum ou crème matin et/ou soir.",
        ar: "كسيروم أو كريم صباحاً و/أو مساءً، آمن للاستخدام نهاراً.",
        ja: "朝・夜のスキンケアで美容液やクリームとして使用します。",
        ko: "아침저녁 세럼 또는 크림 단계에서 부드럽게 발라줍니다.",
        zh: "早晚皆可使用，爽肤水后涂抹精华或面霜。"
      },
      frequency: {
        de: "Täglich, bis zu 2x pro Tag.",
        fr: "Tous les jours, jusqu'à 2x par jour.",
        ar: "يومياً حتى مرتين باليوم.",
        ja: "毎日1〜2回使用可能。",
        ko: "매일 하루 1~2회.",
        zh: "每天1-2次。"
      },
      timeToEffect: {
        de: "Hautglätte (2-4 Wochen). Faltenglättung & Festigkeit (8-12 Wochen).",
        fr: "Peau lisse (2-4 semaines). Rides atténuées (8-12 semaines).",
        ar: "نعومة ونضارة (2-4 أسابيع). شد الخطوط والتجاعيد (8-12 أسبوع).",
        ja: "キメのなめらかさ（2〜4週）。弾力・ハリ感（8〜12週）。",
        ko: "피부결 정돈(2-4주). 주름 완화 및 탄력(8-12주).",
        zh: "柔滑肌理（2-4周），淡化干纹细纹约需8-12周。"
      }
    }
  };

  // Enrich each ingredient
  ENCYCLOPEDIA.ingredients.forEach(ing => {
    ing.name_localized = ing.name_localized || {};
    ing.desc = ing.desc || {};
    ing.howToUse = ing.howToUse || {};
    ing.frequency = ing.frequency || {};
    ing.timeToEffect = ing.timeToEffect || {};

    const extra = extraLocData[ing.name];
    if (extra) {
      Object.assign(ing.name_localized, extra.name);
      Object.assign(ing.desc, extra.desc);
      Object.assign(ing.howToUse, extra.howToUse);
      Object.assign(ing.frequency, extra.frequency);
      Object.assign(ing.timeToEffect, extra.timeToEffect);
    } else {
      // For any ingredient not explicitly expanded, ensure graceful fallback to localized name
      ['de', 'fr', 'ar', 'ja', 'ko', 'zh'].forEach(l => {
        if (!ing.name_localized[l]) ing.name_localized[l] = ing.name;
        if (!ing.desc[l]) ing.desc[l] = ing.desc.en || ing.desc.tr || '';
        if (!ing.howToUse[l]) ing.howToUse[l] = ing.howToUse.en || ing.howToUse.tr || '';
        if (!ing.frequency[l]) ing.frequency[l] = ing.frequency.en || ing.frequency.tr || '';
        if (!ing.timeToEffect[l]) ing.timeToEffect[l] = ing.timeToEffect.en || ing.timeToEffect.tr || '';
      });
    }
  });

  console.log("ENCYCLOPEDIA multilingual enrichment initialized successfully.");
})();
