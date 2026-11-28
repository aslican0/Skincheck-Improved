// Offline translations for encyclopedia entries that previously repeated English.
(()=>{
const phrases={
  "Natural humectant drawing moisture.": {
    "de": "Natürlicher feuchtigkeitsbindender Stoff.",
    "fr": "Humectant naturel qui attire l’eau.",
    "es": "Humectante natural que atrae humedad.",
    "ru": "Натуральный компонент, удерживающий влагу.",
    "ar": "مرطب طبيعي يجذب الرطوبة.",
    "ja": "水分を引き寄せる天然の保湿成分。",
    "ko": "수분을 끌어당기는 천연 보습 성분.",
    "zh": "吸引水分的天然保湿成分。"
  },
  "Strong antibacterial acne fighter.": {
    "de": "Starker antibakterieller Wirkstoff gegen Akne.",
    "fr": "Actif antibactérien puissant contre l’acné.",
    "es": "Potente ingrediente antibacteriano contra el acné.",
    "ru": "Сильный антибактериальный компонент против акне.",
    "ar": "مكوّن قوي مضاد للبكتيريا لمكافحة حب الشباب.",
    "ja": "ニキビに働きかける強力な抗菌成分。",
    "ko": "여드름에 작용하는 강력한 항균 성분.",
    "zh": "强效抗菌祛痘成分。"
  },
  "Gentler AHA than glycolic acid. Moisturizing.": {
    "de": "Mildere AHA als Glykolsäure; feuchtigkeitsspendend.",
    "fr": "AHA plus doux que l’acide glycolique, hydratant.",
    "es": "AHA más suave que el ácido glicólico. Hidratante.",
    "ru": "Более мягкая AHA, чем гликолевая кислота. Увлажняет.",
    "ar": "حمض ألفا هيدروكسي ألطف من الجليكوليك وله تأثير مرطب.",
    "ja": "グリコール酸より穏やかなAHA。保湿作用があります。",
    "ko": "글리콜산보다 순한 AHA로 보습 작용이 있습니다.",
    "zh": "比甘醇酸更温和的果酸，具有保湿作用。"
  },
  "Natural soother and moisturizer.": {
    "de": "Natürlich beruhigend und feuchtigkeitsspendend.",
    "fr": "Apaisant et hydratant naturel.",
    "es": "Calmante e hidratante natural.",
    "ru": "Натуральный успокаивающий и увлажняющий компонент.",
    "ar": "مهدئ ومرطب طبيعي.",
    "ja": "天然の整肌・保湿成分。",
    "ko": "천연 진정 및 보습 성분.",
    "zh": "天然舒缓保湿成分。"
  },
  "Essential antioxidant that boosts Vitamin C.": {
    "de": "Wichtiges Antioxidans, das Vitamin C unterstützt.",
    "fr": "Antioxydant essentiel qui renforce la vitamine C.",
    "es": "Antioxidante esencial que potencia la vitamina C.",
    "ru": "Важный антиоксидант, усиливающий действие витамина C.",
    "ar": "مضاد أكسدة أساسي يعزز فيتامين سي.",
    "ja": "ビタミンCの働きを支える重要な抗酸化成分。",
    "ko": "비타민 C의 작용을 돕는 중요한 항산화 성분.",
    "zh": "增强维生素C作用的重要抗氧化成分。"
  },
  "Very rich natural moisture sealer.": {
    "de": "Sehr reichhaltiger natürlicher Feuchtigkeitsverschluss.",
    "fr": "Agent naturel très riche qui retient l’hydratation.",
    "es": "Ingrediente natural muy rico que retiene la humedad.",
    "ru": "Насыщенный натуральный компонент, удерживающий влагу.",
    "ar": "مكوّن طبيعي غني جدًا يحبس الرطوبة.",
    "ja": "水分を閉じ込める濃厚な天然成分。",
    "ko": "수분을 가두는 풍부한 천연 성분.",
    "zh": "锁住水分的丰润天然成分。"
  },
  "Softens skin and gently supports shedding of dead cells.": {
    "de": "Macht die Haut weich und unterstützt sanft die Ablösung abgestorbener Zellen.",
    "fr": "Adoucit la peau et favorise doucement l’élimination des cellules mortes.",
    "es": "Suaviza la piel y ayuda a eliminar suavemente las células muertas.",
    "ru": "Смягчает кожу и способствует мягкому удалению отмерших клеток.",
    "ar": "ينعم البشرة ويدعم بلطف إزالة الخلايا الميتة.",
    "ja": "肌を柔らかくし、古い角質の除去を穏やかに助けます。",
    "ko": "피부를 부드럽게 하고 묵은 각질 제거를 순하게 돕습니다.",
    "zh": "柔软肌肤，温和促进老废角质脱落。"
  },
  "Broad-spectrum and universally safe preservative.": {
    "de": "Breit wirksames, allgemein als sicher beschriebenes Konservierungsmittel.",
    "fr": "Conservateur à large spectre décrit comme généralement sûr.",
    "es": "Conservante de amplio espectro descrito como generalmente seguro.",
    "ru": "Консервант широкого спектра, описываемый как обычно безопасный.",
    "ar": "مادة حافظة واسعة الطيف توصف بأنها آمنة عمومًا.",
    "ja": "広範囲に作用し、一般に安全とされる防腐成分。",
    "ko": "넓은 범위에 작용하며 일반적으로 안전하다고 설명되는 보존 성분.",
    "zh": "广谱、通常被描述为安全的防腐成分。"
  },
  "Water-trapping, non-comedogenic silicone derivative.": {
    "de": "Nicht komedogenes Silikonderivat, das Wasser einschließt.",
    "fr": "Dérivé de silicone non comédogène qui retient l’eau.",
    "es": "Derivado de silicona no comedogénico que retiene agua.",
    "ru": "Некомедогенное производное силикона, удерживающее воду.",
    "ar": "مشتق سيليكون يحتفظ بالماء ولا يسد المسام.",
    "ja": "水分を閉じ込めるノンコメドジェニックのシリコーン誘導体。",
    "ko": "수분을 가두며 모공을 막지 않는 실리콘 유도체.",
    "zh": "锁水且不易致粉刺的硅酮衍生物。"
  },
  "Powerful K-Beauty repair ingredient containing natural glycolic acid and allantoin.": {
    "de": "Reparierender koreanischer Pflegewirkstoff mit natürlicher Glykolsäure und Allantoin.",
    "fr": "Actif réparateur de soin coréen contenant de l’acide glycolique naturel et de l’allantoïne.",
    "es": "Ingrediente reparador de cosmética coreana con ácido glicólico natural y alantoína.",
    "ru": "Восстанавливающий компонент корейской косметики с природной гликолевой кислотой и аллантоином.",
    "ar": "مكوّن ترميمي في العناية الكورية يحتوي على حمض الجليكوليك الطبيعي والألانتوين.",
    "ja": "天然のグリコール酸とアラントインを含む韓国スキンケアの補修成分。",
    "ko": "천연 글리콜산과 알란토인을 함유한 한국 스킨케어의 회복 성분.",
    "zh": "含天然甘醇酸和尿囊素的韩式护肤修护成分。"
  },
  "Traditional Korean herb used to rapidly reduce redness and heal.": {
    "de": "Traditionelle koreanische Pflanze zur schnellen Beruhigung von Rötungen und zur Regeneration.",
    "fr": "Plante traditionnelle coréenne utilisée pour apaiser rapidement les rougeurs et réparer.",
    "es": "Planta tradicional coreana usada para reducir rápidamente rojeces y reparar.",
    "ru": "Традиционное корейское растение для быстрого уменьшения красноты и восстановления.",
    "ar": "نبات كوري تقليدي يستخدم لتهدئة الاحمرار بسرعة ودعم التعافي.",
    "ja": "赤みを素早く和らげ、回復を助ける韓国の伝統的な植物。",
    "ko": "붉은기를 빠르게 진정시키고 회복을 돕는 한국의 전통 식물.",
    "zh": "用于快速舒缓泛红并帮助修护的韩国传统植物。"
  },
  "Natural antibacterial produced by bees that repairs skin and prevents acne.": {
    "de": "Natürliches antibakterielles Bienenprodukt zur Hautregeneration und Vorbeugung von Akne.",
    "fr": "Substance antibactérienne naturelle produite par les abeilles, réparatrice et préventive contre l’acné.",
    "es": "Antibacteriano natural producido por abejas que repara la piel y previene el acné.",
    "ru": "Природный антибактериальный продукт пчёл для восстановления кожи и профилактики акне.",
    "ar": "مادة طبيعية مضادة للبكتيريا ينتجها النحل لترميم البشرة والوقاية من حب الشباب.",
    "ja": "ミツバチが作る天然の抗菌成分で、肌の補修とニキビ予防に役立ちます。",
    "ko": "벌이 만드는 천연 항균 성분으로 피부 회복과 여드름 예방을 돕습니다.",
    "zh": "蜜蜂产生的天然抗菌物质，有助于修护肌肤和预防痘痘。"
  },
  "Yeast ferment that balances sebum, clears pores and gives skin a glow.": {
    "de": "Hefeferment, das Talg ausgleicht, Poren klärt und Ausstrahlung verleiht.",
    "fr": "Ferment de levure qui équilibre le sébum, nettoie les pores et illumine la peau.",
    "es": "Fermento de levadura que equilibra el sebo, limpia poros y aporta luminosidad.",
    "ru": "Дрожжевой фермент, балансирующий себум, очищающий поры и придающий сияние.",
    "ar": "خميرة مخمرة توازن الدهون وتنقي المسام وتمنح البشرة إشراقًا.",
    "ja": "皮脂バランスを整え、毛穴を清潔にしてツヤを与える酵母発酵成分。",
    "ko": "피지 균형을 맞추고 모공을 정돈하며 윤기를 주는 효모 발효 성분.",
    "zh": "平衡油脂、清洁毛孔并提亮肌肤的酵母发酵成分。"
  },
  "Probiotic that strengthens the skins microbiome and protects against external factors.": {
    "de": "Probiotischer Wirkstoff, der das Hautmikrobiom stärkt und vor äußeren Einflüssen schützt.",
    "fr": "Probiotique qui renforce le microbiome cutané et protège des agressions extérieures.",
    "es": "Probiótico que refuerza el microbioma cutáneo y protege de factores externos.",
    "ru": "Пробиотик, укрепляющий микробиом кожи и защищающий от внешних факторов.",
    "ar": "بروبيوتيك يعزز ميكروبيوم البشرة ويحمي من العوامل الخارجية.",
    "ja": "肌のマイクロバイオームを支え、外的要因から守るプロバイオティクス成分。",
    "ko": "피부 마이크로바이옴을 강화하고 외부 요인으로부터 보호하는 프로바이오틱 성분.",
    "zh": "增强皮肤微生态并抵御外界因素的益生菌成分。"
  },
  "Botanical extract that instantly soothes sensitive and acne-prone skin.": {
    "de": "Pflanzenextrakt, der empfindliche und zu Akne neigende Haut sofort beruhigt.",
    "fr": "Extrait végétal qui apaise immédiatement les peaux sensibles et sujettes à l’acné.",
    "es": "Extracto vegetal que calma al instante la piel sensible y propensa al acné.",
    "ru": "Растительный экстракт, быстро успокаивающий чувствительную и склонную к акне кожу.",
    "ar": "مستخلص نباتي يهدئ فورًا البشرة الحساسة والمعرضة لحب الشباب.",
    "ja": "敏感肌やニキビができやすい肌をすぐに和らげる植物エキス。",
    "ko": "민감하고 여드름이 나기 쉬운 피부를 즉시 진정시키는 식물 추출물.",
    "zh": "即时舒缓敏感和易长痘肌肤的植物提取物。"
  },
  "Traditional Asian ingredient that brightens, moisturizes and softens skin.": {
    "de": "Traditioneller asiatischer Wirkstoff, der aufhellt, befeuchtet und weich macht.",
    "fr": "Ingrédient traditionnel asiatique qui illumine, hydrate et adoucit la peau.",
    "es": "Ingrediente tradicional asiático que ilumina, hidrata y suaviza.",
    "ru": "Традиционный азиатский компонент, придающий сияние, увлажняющий и смягчающий кожу.",
    "ar": "مكوّن آسيوي تقليدي يضيء البشرة ويرطبها وينعمها.",
    "ja": "肌を明るくし、潤いと柔らかさを与えるアジアの伝統的成分。",
    "ko": "피부를 밝히고 보습하며 부드럽게 하는 아시아 전통 성분.",
    "zh": "提亮、保湿和柔软肌肤的亚洲传统成分。"
  },
  "Amino acid and mineral powerhouse that deeply hydrates skin when used instead of water.": {
    "de": "Reich an Aminosäuren und Mineralien; spendet anstelle von Wasser verwendet intensive Feuchtigkeit.",
    "fr": "Riche en acides aminés et minéraux ; hydrate intensément lorsqu’il remplace l’eau.",
    "es": "Rico en aminoácidos y minerales; hidrata intensamente cuando sustituye al agua.",
    "ru": "Источник аминокислот и минералов для глубокого увлажнения при использовании вместо воды.",
    "ar": "غني بالأحماض الأمينية والمعادن ويرطب بعمق عند استخدامه بدل الماء.",
    "ja": "水の代わりに使うことで深い潤いを与える、アミノ酸とミネラルが豊富な成分。",
    "ko": "물을 대신해 사용하면 깊은 보습을 주는 아미노산과 미네랄이 풍부한 성분.",
    "zh": "富含氨基酸和矿物质，代替水使用时可深层保湿。"
  },
  "Traditional plant that increases blood circulation, supports collagen and delays aging.": {
    "de": "Traditionelle Pflanze, die Durchblutung und Kollagen unterstützt und die Hautalterung verzögert.",
    "fr": "Plante traditionnelle qui stimule la circulation, soutient le collagène et ralentit le vieillissement.",
    "es": "Planta tradicional que mejora la circulación, apoya el colágeno y retrasa el envejecimiento.",
    "ru": "Традиционное растение, улучшающее кровообращение, поддерживающее коллаген и замедляющее старение.",
    "ar": "نبات تقليدي يعزز الدورة الدموية ويدعم الكولاجين ويؤخر الشيخوخة.",
    "ja": "血行を促し、コラーゲンを支えて老化を遅らせる伝統的な植物。",
    "ko": "혈액 순환을 촉진하고 콜라겐을 지원하며 노화를 늦추는 전통 식물.",
    "zh": "促进循环、支持胶原蛋白并延缓衰老的传统植物。"
  },
  "Fermented ingredient packed with vitamin B and antioxidants that revitalizes skin.": {
    "de": "Fermentierter Wirkstoff mit B-Vitaminen und Antioxidantien zur Revitalisierung der Haut.",
    "fr": "Ingrédient fermenté riche en vitamine B et antioxydants qui revitalise la peau.",
    "es": "Ingrediente fermentado rico en vitamina B y antioxidantes que revitaliza la piel.",
    "ru": "Ферментированный компонент с витаминами B и антиоксидантами, оживляющий кожу.",
    "ar": "مكوّن مخمر غني بفيتامين ب ومضادات الأكسدة ينعش البشرة.",
    "ja": "ビタミンBと抗酸化成分を豊富に含み、肌に活力を与える発酵成分。",
    "ko": "비타민 B와 항산화 성분이 풍부해 피부에 활력을 주는 발효 성분.",
    "zh": "富含维生素B和抗氧化物、焕活肌肤的发酵成分。"
  },
  "Very powerful antioxidant and anti-spot ingredient also found in our body.": {
    "de": "Sehr starkes Antioxidans gegen Pigmentflecken, das auch im Körper vorkommt.",
    "fr": "Antioxydant puissant et actif anti-taches également présent dans l’organisme.",
    "es": "Potente antioxidante y antimanchas que también se encuentra en el organismo.",
    "ru": "Мощный антиоксидант против пигментации, также содержащийся в организме.",
    "ar": "مضاد أكسدة قوي ومكوّن مضاد للبقع يوجد أيضًا في الجسم.",
    "ja": "体内にも存在する、強い抗酸化作用とシミケア作用を持つ成分。",
    "ko": "체내에도 존재하는 강력한 항산화 및 잡티 케어 성분.",
    "zh": "人体内也存在的强效抗氧化和淡斑成分。"
  },
  "Easily absorbed form of structural protein that maintains elasticity and gives plumpness.": {
    "de": "Leicht aufnehmbare Form eines Strukturproteins, die Elastizität erhält und aufpolstert.",
    "fr": "Forme facilement absorbée d’une protéine structurelle qui maintient l’élasticité et repulpe.",
    "es": "Forma de proteína estructural de fácil absorción que mantiene elasticidad y aporta volumen.",
    "ru": "Легко усваиваемая форма структурного белка для упругости и наполненности кожи.",
    "ar": "شكل سهل الامتصاص من بروتين بنيوي يحافظ على المرونة ويمنح الامتلاء.",
    "ja": "弾力を保ち、ふっくら感を与える吸収されやすい構造タンパク質。",
    "ko": "탄력을 유지하고 볼륨감을 주는 흡수하기 쉬운 구조 단백질 형태.",
    "zh": "易吸收的结构蛋白形式，帮助维持弹性并使肌肤饱满。"
  },
  "Evens out skin tone, reduces the appearance of spots and tightens pores. Provides sebum balance.": {
    "de": "Gleicht den Hautton aus, mindert Flecken und Poren und reguliert Talg.",
    "fr": "Unifie le teint, atténue taches et pores et équilibre le sébum.",
    "es": "Unifica el tono, reduce manchas y poros y equilibra el sebo.",
    "ru": "Выравнивает тон, уменьшает пятна и поры, балансирует себум.",
    "ar": "يوحد اللون ويقلل البقع والمسام ويوازن الدهون.",
    "ja": "肌色を整え、シミや毛穴を目立ちにくくし、皮脂を調整します。",
    "ko": "피부 톤을 고르게 하고 잡티와 모공을 줄이며 피지를 조절합니다.",
    "zh": "均匀肤色，淡化斑点和毛孔，平衡油脂。"
  },
  "Apply as serum after toner. 5-10% is ideal.": {
    "de": "Als Serum nach dem Gesichtswasser; ideal sind 5–10 %.",
    "fr": "En sérum après le tonique ; 5–10 % est idéal.",
    "es": "Como sérum tras el tónico; ideal al 5–10 %.",
    "ru": "Сыворотка после тоника; оптимально 5–10 %.",
    "ar": "كسيروم بعد التونر بتركيز مثالي 5–10٪.",
    "ja": "化粧水の後に美容液として。5～10％が目安。",
    "ko": "토너 후 세럼으로 사용. 5~10%가 적합합니다.",
    "zh": "爽肤水后作为精华使用，5–10%为宜。"
  },
  "Morning and evening, daily.": {
    "de": "Täglich morgens und abends.",
    "fr": "Chaque jour, matin et soir.",
    "es": "A diario, mañana y noche.",
    "ru": "Ежедневно утром и вечером.",
    "ar": "يوميًا صباحًا ومساءً.",
    "ja": "毎日、朝と夜。",
    "ko": "매일 아침저녁.",
    "zh": "每天早晚。"
  },
  "Oil control in 1-2 weeks. Pores/spots in 8-12 weeks.": {
    "de": "Talgkontrolle nach 1–2 Wochen; Poren und Flecken nach 8–12 Wochen.",
    "fr": "Sébum : 1–2 semaines ; pores et taches : 8–12 semaines.",
    "es": "Grasa: 1–2 semanas. Poros y manchas: 8–12 semanas.",
    "ru": "Контроль жирности: 1–2 недели. Поры и пятна: 8–12 недель.",
    "ar": "الدهون خلال 1–2 أسبوع، والمسام والبقع خلال 8–12 أسبوعًا.",
    "ja": "皮脂は1～2週間、毛穴・シミは8～12週間。",
    "ko": "피지 조절 1~2주, 모공과 잡티 8~12주.",
    "zh": "控油1–2周，毛孔与斑点8–12周。"
  },
  "A gentle yet powerful active that fights redness and spots, rosacea-friendly.": {
    "de": "Milder, wirksamer Aktivstoff gegen Rötungen und Flecken, für Rosazea geeignet.",
    "fr": "Actif doux et puissant contre rougeurs et taches, adapté à la rosacée.",
    "es": "Activo suave y potente contra rojeces y manchas, apto para rosácea.",
    "ru": "Мягкий активный компонент против красноты и пятен, подходящий при розацеа.",
    "ar": "مكوّن لطيف وقوي للاحمرار والبقع ومناسب للوردية.",
    "ja": "赤みやシミに働きかける穏やかで有効な成分。酒さにも配慮。",
    "ko": "붉은기와 잡티에 작용하는 순하고 효과적인 성분으로 주사 피부에도 적합합니다.",
    "zh": "温和有效地改善泛红与斑点，适用于玫瑰痤疮肌肤。"
  },
  "Apply on cleansed skin or over a light moisturizer. Sunscreen is essential.": {
    "de": "Auf gereinigte Haut oder leichte Feuchtigkeitspflege auftragen. Sonnenschutz ist notwendig.",
    "fr": "Sur peau propre ou après un hydratant léger. Protection solaire indispensable.",
    "es": "Sobre piel limpia o hidratante ligera. Protector solar indispensable.",
    "ru": "На очищенную кожу или лёгкий крем. Обязательна солнцезащита.",
    "ar": "على بشرة نظيفة أو فوق مرطب خفيف. واقي الشمس ضروري.",
    "ja": "洗顔後または軽い保湿剤の上に。日焼け止めは必須。",
    "ko": "깨끗한 피부 또는 가벼운 보습제 위에 바르세요. 자외선 차단은 필수입니다.",
    "zh": "洁面后或轻薄保湿霜后使用，必须防晒。"
  },
  "Morning or evening, 1-2x a day.": {
    "de": "Morgens oder abends, 1–2-mal täglich.",
    "fr": "Matin ou soir, 1–2 fois par jour.",
    "es": "Mañana o noche, 1–2 veces al día.",
    "ru": "Утром или вечером, 1–2 раза в день.",
    "ar": "صباحًا أو مساءً، مرة إلى مرتين يوميًا.",
    "ja": "朝または夜、1日1～2回。",
    "ko": "아침 또는 저녁, 하루 1~2회.",
    "zh": "早晨或晚间，每天1–2次。"
  },
  "Acne reduction (1-2 weeks). Redness and spots (6-8 weeks).": {
    "de": "Weniger Akne nach 1–2 Wochen; Rötungen und Flecken nach 6–8 Wochen.",
    "fr": "Acné : 1–2 semaines ; rougeurs et taches : 6–8 semaines.",
    "es": "Acné: 1–2 semanas. Rojeces y manchas: 6–8 semanas.",
    "ru": "Акне: 1–2 недели. Краснота и пятна: 6–8 недель.",
    "ar": "حب الشباب 1–2 أسبوع، والاحمرار والبقع 6–8 أسابيع.",
    "ja": "ニキビは1～2週間、赤み・シミは6～8週間。",
    "ko": "여드름 1~2주, 붉은기와 잡티 6~8주.",
    "zh": "痘痘1–2周，泛红与斑点6–8周。"
  },
  "A Vitamin A derivative that works 11x faster than retinol, highly effective on acne.": {
    "de": "Vitamin-A-Derivat, das 11-mal schneller als Retinol wirkt und gegen Akne wirksam ist.",
    "fr": "Dérivé de vitamine A agissant 11 fois plus vite que le rétinol, efficace contre l’acné.",
    "es": "Derivado de vitamina A que actúa 11 veces más rápido que el retinol, eficaz contra el acné.",
    "ru": "Производное витамина A, действующее в 11 раз быстрее ретинола и эффективное против акне.",
    "ar": "مشتق فيتامين أ يعمل أسرع 11 مرة من الريتينول وفعال لحب الشباب.",
    "ja": "レチノールの11倍速く働き、ニキビに有効なビタミンA誘導体。",
    "ko": "레티놀보다 11배 빠르게 작용하며 여드름에 효과적인 비타민 A 유도체.",
    "zh": "作用速度为视黄醇11倍、对痘痘有效的维生素A衍生物。"
  },
  "ONLY in the evenings, a thin layer before or after moisturizer.": {
    "de": "NUR abends, dünn vor oder nach der Feuchtigkeitspflege.",
    "fr": "UNIQUEMENT le soir, en couche fine avant ou après l’hydratant.",
    "es": "SOLO de noche, una capa fina antes o después de la hidratante.",
    "ru": "ТОЛЬКО вечером, тонким слоем до или после крема.",
    "ar": "مساءً فقط بطبقة رقيقة قبل المرطب أو بعده.",
    "ja": "夜のみ、保湿剤の前または後に薄く塗布。",
    "ko": "저녁에만 보습제 전후로 얇게 바르세요.",
    "zh": "仅晚间使用，保湿霜前后薄涂。"
  },
  "Start 2x a week, increase to every other day based on tolerance.": {
    "de": "Mit zweimal wöchentlich beginnen, je nach Verträglichkeit auf jeden zweiten Tag steigern.",
    "fr": "Commencer deux fois par semaine, puis un jour sur deux selon tolérance.",
    "es": "Empezar 2 veces por semana y aumentar a días alternos según tolerancia.",
    "ru": "Начните с 2 раз в неделю, затем через день по переносимости.",
    "ar": "ابدأ مرتين أسبوعيًا ثم يومًا بعد يوم حسب التحمل.",
    "ja": "週2回から始め、肌の状態に合わせて1日おきに。",
    "ko": "주 2회로 시작해 피부 적응에 따라 격일로 늘리세요.",
    "zh": "从每周2次开始，按耐受程度增加至隔日使用。"
  },
  "Skin glow (2-4 weeks). Fine lines and anti-aging (2-4 months).": {
    "de": "Ausstrahlung: 2–4 Wochen. Feine Linien und Hautalterung: 2–4 Monate.",
    "fr": "Éclat : 2–4 semaines. Ridules et vieillissement : 2–4 mois.",
    "es": "Luminosidad: 2–4 semanas. Líneas y envejecimiento: 2–4 meses.",
    "ru": "Сияние: 2–4 недели. Мелкие морщины: 2–4 месяца.",
    "ar": "الإشراق 2–4 أسابيع والخطوط والشيخوخة 2–4 أشهر.",
    "ja": "ツヤは2～4週間、小じわ・年齢ケアは2～4か月。",
    "ko": "윤기 2~4주, 잔주름과 노화 관리 2~4개월.",
    "zh": "光泽2–4周，细纹及抗老2–4个月。"
  },
  "Gold standard for anti-aging.": {
    "de": "Goldstandard der Anti-Aging-Pflege.",
    "fr": "Référence des soins anti-âge.",
    "es": "Referencia en cuidado antiedad.",
    "ru": "Золотой стандарт антивозрастного ухода.",
    "ar": "المعيار الذهبي لمكافحة الشيخوخة.",
    "ja": "年齢ケアの代表的な成分。",
    "ko": "노화 관리의 대표적인 성분.",
    "zh": "抗老护理的黄金标准。"
  },
  "ONLY at night. Start with a low dose.": {
    "de": "NUR nachts. Mit niedriger Dosierung beginnen.",
    "fr": "UNIQUEMENT le soir. Commencer à faible dose.",
    "es": "SOLO de noche. Empezar con dosis baja.",
    "ru": "ТОЛЬКО на ночь. Начните с малой дозы.",
    "ar": "ليلًا فقط. ابدأ بجرعة منخفضة.",
    "ja": "夜のみ。少量から始めてください。",
    "ko": "밤에만 사용하고 적은 양으로 시작하세요.",
    "zh": "仅夜间使用，从低用量开始。"
  },
  "Start 1-2x a week. Gradually increase to every other day.": {
    "de": "Mit 1–2-mal pro Woche beginnen, langsam auf jeden zweiten Tag steigern.",
    "fr": "Commencer 1–2 fois par semaine, puis progressivement un jour sur deux.",
    "es": "Empezar 1–2 veces por semana y aumentar gradualmente a días alternos.",
    "ru": "Начните с 1–2 раз в неделю, постепенно перейдите на через день.",
    "ar": "ابدأ 1–2 مرة أسبوعيًا ثم زد تدريجيًا إلى يوم بعد يوم.",
    "ja": "週1～2回から始め、徐々に1日おきに増やします。",
    "ko": "주 1~2회로 시작해 점차 격일로 늘리세요.",
    "zh": "从每周1–2次开始，逐渐增加至隔日使用。"
  },
  "Cell turnover (4-6 weeks). Wrinkles and anti-aging (3-6 months).": {
    "de": "Zellerneuerung: 4–6 Wochen. Falten und Hautalterung: 3–6 Monate.",
    "fr": "Renouvellement cellulaire : 4–6 semaines. Rides : 3–6 mois.",
    "es": "Renovación celular: 4–6 semanas. Arrugas: 3–6 meses.",
    "ru": "Обновление клеток: 4–6 недель. Морщины: 3–6 месяцев.",
    "ar": "تجدد الخلايا 4–6 أسابيع والتجاعيد 3–6 أشهر.",
    "ja": "肌の生まれ変わりは4～6週間、しわは3～6か月。",
    "ko": "세포 재생 4~6주, 주름 3~6개월.",
    "zh": "细胞更新4–6周，皱纹及抗老3–6个月。"
  },
  "Deeply cleanses oil and dirt from pores, preventing blackheads and acne.": {
    "de": "Reinigt Talg und Schmutz tief aus den Poren und beugt Mitessern und Akne vor.",
    "fr": "Nettoie sébum et impuretés en profondeur pour prévenir points noirs et acné.",
    "es": "Limpia grasa y suciedad de los poros y previene puntos negros y acné.",
    "ru": "Очищает поры от жира и загрязнений, предотвращая чёрные точки и акне.",
    "ar": "ينظف دهون وأوساخ المسام بعمق ويمنع الرؤوس السوداء وحب الشباب.",
    "ja": "毛穴の油分や汚れを深く洗浄し、黒ずみやニキビを予防。",
    "ko": "모공의 피지와 노폐물을 깊이 씻어 블랙헤드와 여드름을 예방합니다.",
    "zh": "深层清除毛孔油脂与污垢，预防黑头和痘痘。"
  },
  "After cleansing, as 2% toner/serum.": {
    "de": "Nach der Reinigung als 2%iges Gesichtswasser oder Serum.",
    "fr": "Après nettoyage, en tonique ou sérum à 2 %.",
    "es": "Tras limpiar, como tónico o sérum al 2 %.",
    "ru": "После очищения как тоник или сыворотка 2 %.",
    "ar": "بعد التنظيف كتونر أو سيروم بتركيز 2٪.",
    "ja": "洗顔後、2％の化粧水または美容液として。",
    "ko": "세안 후 2% 토너 또는 세럼으로.",
    "zh": "洁面后使用2%爽肤水或精华。"
  },
  "2-3x a week. Adjust as needed.": {
    "de": "2–3-mal wöchentlich; bei Bedarf anpassen.",
    "fr": "2–3 fois par semaine, à adapter.",
    "es": "2–3 veces por semana; ajustar según necesidad.",
    "ru": "2–3 раза в неделю, корректируйте по необходимости.",
    "ar": "2–3 مرات أسبوعيًا مع التعديل عند الحاجة.",
    "ja": "週2～3回。必要に応じて調整。",
    "ko": "주 2~3회, 필요에 따라 조절.",
    "zh": "每周2–3次，按需调整。"
  },
  "Pimple drying (1-3 days). Blackheads/pores (4-6 weeks).": {
    "de": "Pickel: 1–3 Tage. Mitesser und Poren: 4–6 Wochen.",
    "fr": "Boutons : 1–3 jours. Points noirs et pores : 4–6 semaines.",
    "es": "Granos: 1–3 días. Puntos negros y poros: 4–6 semanas.",
    "ru": "Подсушивание прыщей: 1–3 дня. Чёрные точки и поры: 4–6 недель.",
    "ar": "تجفيف البثور 1–3 أيام والرؤوس السوداء والمسام 4–6 أسابيع.",
    "ja": "ニキビは1～3日、黒ずみ・毛穴は4～6週間。",
    "ko": "여드름 건조 1~3일, 블랙헤드와 모공 4~6주.",
    "zh": "痘痘干燥1–3天，黑头与毛孔4–6周。"
  },
  "Smooths and brightens the skin by clearing dead cells from the surface.": {
    "de": "Entfernt abgestorbene Oberflächenzellen und glättet und erhellt die Haut.",
    "fr": "Élimine les cellules mortes en surface pour lisser et illuminer.",
    "es": "Elimina células muertas superficiales para alisar e iluminar.",
    "ru": "Удаляет отмершие клетки с поверхности, разглаживая и осветляя кожу.",
    "ar": "يزيل الخلايا الميتة السطحية لتنعيم البشرة وإشراقها.",
    "ja": "表面の古い角質を除去し、なめらかで明るい肌へ。",
    "ko": "표면의 묵은 각질을 제거해 매끄럽고 밝게 합니다.",
    "zh": "去除表面老废角质，使肌肤平滑明亮。"
  },
  "Apply in the evenings. Sunscreen is essential.": {
    "de": "Abends anwenden. Sonnenschutz ist notwendig.",
    "fr": "Appliquer le soir. Protection solaire indispensable.",
    "es": "Aplicar de noche. Protector solar indispensable.",
    "ru": "Наносите вечером. Обязательна солнцезащита.",
    "ar": "يستخدم مساءً. واقي الشمس ضروري.",
    "ja": "夜に使用。日焼け止めは必須。",
    "ko": "저녁에 사용하세요. 자외선 차단은 필수입니다.",
    "zh": "晚间使用，必须防晒。"
  },
  "Instant glow (1 night). Fading spots (6-8 weeks).": {
    "de": "Ausstrahlung nach einer Nacht; Flecken nach 6–8 Wochen.",
    "fr": "Éclat en une nuit ; taches atténuées en 6–8 semaines.",
    "es": "Luminosidad en una noche; manchas en 6–8 semanas.",
    "ru": "Сияние за одну ночь; осветление пятен за 6–8 недель.",
    "ar": "إشراق خلال ليلة وتخفيف البقع خلال 6–8 أسابيع.",
    "ja": "ツヤは一晩、シミのケアは6～8週間。",
    "ko": "윤기 하룻밤, 잡티 완화 6~8주.",
    "zh": "光泽1晚，淡斑6–8周。"
  },
  "Powerful antioxidant and brightener. Boosts protection.": {
    "de": "Starkes Antioxidans, hellt auf und stärkt den Schutz.",
    "fr": "Antioxydant et éclaircissant puissant, renforce la protection.",
    "es": "Potente antioxidante e iluminador, refuerza la protección.",
    "ru": "Мощный антиоксидант, осветляет и усиливает защиту.",
    "ar": "مضاد أكسدة قوي ومفتح يعزز الحماية.",
    "ja": "強い抗酸化作用で明るい肌へ導き、保護をサポート。",
    "ko": "강력한 항산화 및 미백 성분으로 보호력을 높입니다.",
    "zh": "强效抗氧化与提亮，增强防护。"
  },
  "Mornings, after cleansing, before sunscreen.": {
    "de": "Morgens nach der Reinigung, vor dem Sonnenschutz.",
    "fr": "Le matin après nettoyage, avant la protection solaire.",
    "es": "Por la mañana tras limpiar, antes del protector solar.",
    "ru": "Утром после очищения, перед солнцезащитой.",
    "ar": "صباحًا بعد التنظيف وقبل واقي الشمس.",
    "ja": "朝の洗顔後、日焼け止めの前に。",
    "ko": "아침 세안 후 자외선 차단제 전에.",
    "zh": "早晨洁面后、防晒前使用。"
  },
  "3-4 mornings a week.": {
    "de": "An 3–4 Morgen pro Woche.",
    "fr": "3–4 matins par semaine.",
    "es": "3–4 mañanas por semana.",
    "ru": "3–4 раза в неделю утром.",
    "ar": "3–4 صباحات أسبوعيًا.",
    "ja": "週3～4回、朝。",
    "ko": "일주일에 3~4번 아침.",
    "zh": "每周3–4个早晨。"
  },
  "Glow (1-2 weeks). Fading spots (8-12 weeks).": {
    "de": "Ausstrahlung: 1–2 Wochen. Flecken: 8–12 Wochen.",
    "fr": "Éclat : 1–2 semaines. Taches : 8–12 semaines.",
    "es": "Luminosidad: 1–2 semanas. Manchas: 8–12 semanas.",
    "ru": "Сияние: 1–2 недели. Пятна: 8–12 недель.",
    "ar": "الإشراق 1–2 أسبوع والبقع 8–12 أسبوعًا.",
    "ja": "ツヤは1～2週間、シミは8～12週間。",
    "ko": "윤기 1~2주, 잡티 8~12주.",
    "zh": "光泽1–2周，淡斑8–12周。"
  },
  "Building blocks of the skin barrier.": {
    "de": "Bausteine der Hautbarriere.",
    "fr": "Éléments constitutifs de la barrière cutanée.",
    "es": "Componentes básicos de la barrera cutánea.",
    "ru": "Структурные компоненты кожного барьера.",
    "ar": "اللبنات الأساسية لحاجز البشرة.",
    "ja": "肌バリアを構成する成分。",
    "ko": "피부 장벽의 기본 구성 성분.",
    "zh": "皮肤屏障的基础成分。"
  },
  "As moisturizer on cleansed skin.": {
    "de": "Als Feuchtigkeitspflege auf gereinigter Haut.",
    "fr": "En hydratant sur peau propre.",
    "es": "Como hidratante sobre piel limpia.",
    "ru": "Как увлажняющее средство на очищенную кожу.",
    "ar": "كمرطب على بشرة نظيفة.",
    "ja": "洗顔後の肌に保湿剤として。",
    "ko": "세안한 피부에 보습제로.",
    "zh": "洁面后作为保湿产品。"
  },
  "Irritation relief (1-3 days). Barrier repair (3-4 weeks).": {
    "de": "Reizlinderung: 1–3 Tage. Barriereregeneration: 3–4 Wochen.",
    "fr": "Irritation apaisée : 1–3 jours. Barrière réparée : 3–4 semaines.",
    "es": "Irritación: 1–3 días. Barrera: 3–4 semanas.",
    "ru": "Успокоение раздражения: 1–3 дня. Барьер: 3–4 недели.",
    "ar": "التهيج 1–3 أيام وترميم الحاجز 3–4 أسابيع.",
    "ja": "刺激の軽減は1～3日、バリア補修は3～4週間。",
    "ko": "자극 완화 1~3일, 장벽 회복 3~4주.",
    "zh": "缓解刺激1–3天，屏障修护3–4周。"
  },
  "Soothing and moisturizing.": {
    "de": "Beruhigend und feuchtigkeitsspendend.",
    "fr": "Apaisant et hydratant.",
    "es": "Calmante e hidratante.",
    "ru": "Успокаивает и увлажняет.",
    "ar": "مهدئ ومرطب.",
    "ja": "肌を和らげて保湿。",
    "ko": "진정 및 보습.",
    "zh": "舒缓保湿。"
  },
  "As moisturizer or serum layer.": {
    "de": "Als Feuchtigkeitspflege oder Serumschicht.",
    "fr": "En couche d’hydratant ou de sérum.",
    "es": "Como capa de hidratante o sérum.",
    "ru": "Слоем увлажняющего средства или сыворотки.",
    "ar": "كطبقة مرطب أو سيروم.",
    "ja": "保湿剤または美容液の層として。",
    "ko": "보습제 또는 세럼 단계로.",
    "zh": "作为保湿或精华步骤。"
  },
  "Calming irritation (1 hour). Tissue healing (1-2 weeks).": {
    "de": "Reizlinderung: 1 Stunde. Geweberegeneration: 1–2 Wochen.",
    "fr": "Irritation apaisée : 1 heure. Réparation : 1–2 semaines.",
    "es": "Calma irritación: 1 hora. Reparación: 1–2 semanas.",
    "ru": "Успокоение: 1 час. Восстановление тканей: 1–2 недели.",
    "ar": "تهدئة التهيج خلال ساعة والتعافي خلال 1–2 أسبوع.",
    "ja": "刺激の軽減は1時間、組織の回復は1～2週間。",
    "ko": "자극 진정 1시간, 조직 회복 1~2주.",
    "zh": "舒缓刺激1小时，组织修复1–2周。"
  },
  "Soothes the skin, repairs the barrier and reduces redness. Ideal for sensitive skin.": {
    "de": "Beruhigt, regeneriert die Barriere und mindert Rötungen. Ideal für empfindliche Haut.",
    "fr": "Apaise, répare la barrière et réduit les rougeurs. Idéal pour peau sensible.",
    "es": "Calma, repara la barrera y reduce rojeces. Ideal para piel sensible.",
    "ru": "Успокаивает, восстанавливает барьер и уменьшает красноту. Для чувствительной кожи.",
    "ar": "يهدئ البشرة ويرمم الحاجز ويخفف الاحمرار. مثالي للبشرة الحساسة.",
    "ja": "肌を和らげ、バリアを補修し赤みを軽減。敏感肌に適しています。",
    "ko": "피부 진정, 장벽 회복, 붉은기 완화. 민감성 피부에 적합합니다.",
    "zh": "舒缓肌肤、修护屏障、减轻泛红，适合敏感肌。"
  },
  "After actives as cream/serum.": {
    "de": "Nach Wirkstoffen als Creme oder Serum.",
    "fr": "Après les actifs, en crème ou sérum.",
    "es": "Tras los activos, como crema o sérum.",
    "ru": "После активных средств как крем или сыворотка.",
    "ar": "بعد المكونات الفعالة ككريم أو سيروم.",
    "ja": "有効成分の後にクリームや美容液として。",
    "ko": "활성 성분 사용 후 크림 또는 세럼으로.",
    "zh": "活性成分后作为面霜或精华。"
  },
  "Redness reduction (1-3 days). Post-acne marks (4-8 weeks).": {
    "de": "Rötungen: 1–3 Tage. Akneflecken: 4–8 Wochen.",
    "fr": "Rougeurs : 1–3 jours. Marques d’acné : 4–8 semaines.",
    "es": "Rojeces: 1–3 días. Marcas de acné: 4–8 semanas.",
    "ru": "Краснота: 1–3 дня. Следы акне: 4–8 недель.",
    "ar": "الاحمرار 1–3 أيام وآثار الحبوب 4–8 أسابيع.",
    "ja": "赤みは1～3日、ニキビ跡は4～8週間。",
    "ko": "붉은기 1~3일, 여드름 자국 4~8주.",
    "zh": "泛红1–3天，痘印4–8周。"
  },
  "Light emollient compatible with skin oil.": {
    "de": "Leichter, hautlipidähnlicher Weichmacher.",
    "fr": "Émollient léger compatible avec les lipides cutanés.",
    "es": "Emoliente ligero compatible con el aceite cutáneo.",
    "ru": "Лёгкий эмолент, совместимый с кожным жиром.",
    "ar": "ملين خفيف متوافق مع دهون البشرة.",
    "ja": "皮脂になじむ軽いエモリエント。",
    "ko": "피부 유분과 잘 맞는 가벼운 유연 성분.",
    "zh": "与皮脂相容的轻盈润肤成分。"
  },
  "As last step to seal moisture.": {
    "de": "Als letzter Schritt zum Einschließen von Feuchtigkeit.",
    "fr": "En dernière étape pour retenir l’hydratation.",
    "es": "Como último paso para sellar la humedad.",
    "ru": "В последнем шаге для удержания влаги.",
    "ar": "كخطوة أخيرة لحبس الرطوبة.",
    "ja": "最後のステップで潤いを閉じ込めます。",
    "ko": "마지막 단계에서 수분을 가두세요.",
    "zh": "最后一步使用以锁水。"
  },
  "As needed (Morning/Evening).": {
    "de": "Nach Bedarf, morgens oder abends.",
    "fr": "Selon besoin, matin ou soir.",
    "es": "Según necesidad, mañana o noche.",
    "ru": "По необходимости утром или вечером.",
    "ar": "عند الحاجة صباحًا أو مساءً.",
    "ja": "必要に応じて朝・夜。",
    "ko": "필요에 따라 아침 또는 저녁.",
    "zh": "按需早晚使用。"
  },
  "Instant barrier support and softness.": {
    "de": "Sofortige Barriereunterstützung und Weichheit.",
    "fr": "Soutien immédiat de la barrière et douceur.",
    "es": "Apoyo inmediato a la barrera y suavidad.",
    "ru": "Мгновенная поддержка барьера и мягкость.",
    "ar": "دعم فوري للحاجز ونعومة.",
    "ja": "すぐにバリアを支え、柔らかさを与えます。",
    "ko": "즉각적인 장벽 지원과 부드러움.",
    "zh": "即时支持屏障并柔软肌肤。"
  },
  "Antibacterial and sebum regulator.": {
    "de": "Antibakteriell und talgregulierend.",
    "fr": "Antibactérien et régulateur de sébum.",
    "es": "Antibacteriano y regulador del sebo.",
    "ru": "Антибактериальный компонент, регулирующий себум.",
    "ar": "مضاد للبكتيريا ومنظم للدهون.",
    "ja": "抗菌・皮脂調整成分。",
    "ko": "항균 및 피지 조절 성분.",
    "zh": "抗菌并调节油脂。"
  },
  "Apply as serum or toner.": {
    "de": "Als Serum oder Gesichtswasser anwenden.",
    "fr": "Appliquer en sérum ou tonique.",
    "es": "Aplicar como sérum o tónico.",
    "ru": "Применяйте как сыворотку или тоник.",
    "ar": "يوضع كسيروم أو تونر.",
    "ja": "美容液または化粧水として使用。",
    "ko": "세럼 또는 토너로 바르세요.",
    "zh": "作为精华或爽肤水使用。"
  },
  "Anti-shine (immediate). Sebum balance (2-4 weeks).": {
    "de": "Sofort weniger Glanz; Talgbalance nach 2–4 Wochen.",
    "fr": "Brillance réduite immédiatement ; sébum équilibré en 2–4 semaines.",
    "es": "Brillo reducido al instante; sebo equilibrado en 2–4 semanas.",
    "ru": "Блеск уменьшается сразу; себум балансируется за 2–4 недели.",
    "ar": "تقليل لمعان فوري وتوازن الدهون خلال 2–4 أسابيع.",
    "ja": "テカリはすぐに軽減、皮脂バランスは2～4週間。",
    "ko": "즉각적인 번들거림 완화, 피지 균형 2~4주.",
    "zh": "即时减少油光，2–4周平衡油脂。"
  },
  "Strong natural antibacterial that dries out breakouts.": {
    "de": "Starker natürlicher antibakterieller Stoff, der Pickel austrocknet.",
    "fr": "Antibactérien naturel puissant qui assèche les boutons.",
    "es": "Potente antibacteriano natural que seca los granos.",
    "ru": "Сильный природный антибактериальный компонент, подсушивающий прыщи.",
    "ar": "مضاد بكتيري طبيعي قوي يجفف البثور.",
    "ja": "ニキビを乾燥させる強力な天然抗菌成分。",
    "ko": "여드름을 건조시키는 강력한 천연 항균 성분.",
    "zh": "帮助痘痘干燥的强效天然抗菌成分。"
  },
  "Locally on breakouts only (in diluted form).": {
    "de": "Nur verdünnt und gezielt auf Pickel.",
    "fr": "Uniquement sur les boutons, sous forme diluée.",
    "es": "Solo sobre granos, diluido.",
    "ru": "Только точечно на прыщи в разбавленном виде.",
    "ar": "موضعيًا على البثور فقط بعد التخفيف.",
    "ja": "希釈してニキビ部分のみに使用。",
    "ko": "희석해 여드름 부위에만 국소 사용.",
    "zh": "稀释后仅局部用于痘痘。"
  },
  "As needed, 1-2x daily.": {
    "de": "Bei Bedarf 1–2-mal täglich.",
    "fr": "Selon besoin, 1–2 fois par jour.",
    "es": "Según necesidad, 1–2 veces al día.",
    "ru": "По необходимости 1–2 раза в день.",
    "ar": "عند الحاجة مرة إلى مرتين يوميًا.",
    "ja": "必要に応じて1日1～2回。",
    "ko": "필요에 따라 하루 1~2회.",
    "zh": "按需每天1–2次。"
  },
  "Drying of inflammation (1-3 days).": {
    "de": "Austrocknen entzündeter Stellen nach 1–3 Tagen.",
    "fr": "Assèchement des lésions inflammatoires en 1–3 jours.",
    "es": "Secado de lesiones inflamadas en 1–3 días.",
    "ru": "Подсушивание воспалений за 1–3 дня.",
    "ar": "تجفيف الالتهاب خلال 1–3 أيام.",
    "ja": "炎症部位の乾燥は1～3日。",
    "ko": "염증 부위 건조 1~3일.",
    "zh": "炎症部位干燥1–3天。"
  },
  "Instant calming of redness and heat.": {
    "de": "Sofortige Beruhigung von Rötung und Hitzegefühl.",
    "fr": "Apaisement immédiat des rougeurs et de la chaleur.",
    "es": "Calma inmediata de rojeces y calor.",
    "ru": "Мгновенное уменьшение красноты и жара.",
    "ar": "تهدئة فورية للاحمرار والحرارة.",
    "ja": "赤みやほてりをすぐに和らげます。",
    "ko": "붉은기와 열감을 즉시 진정시킵니다.",
    "zh": "即时舒缓泛红与灼热。"
  },
  "Protein fragments that support skin collagen and elastin production.": {
    "de": "Proteinfragmente, die Kollagen- und Elastinbildung unterstützen.",
    "fr": "Fragments protéiques qui soutiennent la production de collagène et d’élastine.",
    "es": "Fragmentos proteicos que apoyan la producción de colágeno y elastina.",
    "ru": "Белковые фрагменты, поддерживающие выработку коллагена и эластина.",
    "ar": "أجزاء بروتينية تدعم إنتاج الكولاجين والإيلاستين.",
    "ja": "コラーゲンとエラスチンの生成を支えるタンパク質断片。",
    "ko": "콜라겐과 엘라스틴 생성을 돕는 단백질 조각.",
    "zh": "支持胶原蛋白和弹性蛋白生成的蛋白质片段。"
  },
  "As serum on clean skin or within moisturizer.": {
    "de": "Als Serum auf sauberer Haut oder in der Feuchtigkeitspflege.",
    "fr": "En sérum sur peau propre ou dans un hydratant.",
    "es": "Como sérum sobre piel limpia o en la hidratante.",
    "ru": "Как сыворотка на чистую кожу или в составе крема.",
    "ar": "كسيروم على بشرة نظيفة أو ضمن المرطب.",
    "ja": "清潔な肌に美容液として、または保湿剤に含まれる形で。",
    "ko": "깨끗한 피부에 세럼으로 또는 보습제에 함유된 형태로.",
    "zh": "洁面后作为精华或保湿产品成分。"
  },
  "Instant plumping, 4-8 weeks for collagen support.": {
    "de": "Sofortiges Aufpolstern; Kollagenunterstützung nach 4–8 Wochen.",
    "fr": "Effet repulpant immédiat ; soutien du collagène en 4–8 semaines.",
    "es": "Volumen inmediato; apoyo al colágeno en 4–8 semanas.",
    "ru": "Наполненность сразу, поддержка коллагена за 4–8 недель.",
    "ar": "امتلاء فوري ودعم الكولاجين خلال 4–8 أسابيع.",
    "ja": "ふっくら感はすぐに、コラーゲンのサポートは4～8週間。",
    "ko": "즉각적인 볼륨감, 콜라겐 지원 4~8주.",
    "zh": "即时饱满，胶原支持4–8周。"
  },
  "Safe and effective brightener that suppresses spot formation.": {
    "de": "Sicherer und wirksamer Aufheller, der Fleckenbildung hemmt.",
    "fr": "Éclaircissant sûr et efficace qui freine la formation des taches.",
    "es": "Iluminador seguro y eficaz que inhibe las manchas.",
    "ru": "Безопасный и эффективный осветляющий компонент против образования пятен.",
    "ar": "مفتح آمن وفعال يحد من تكون البقع.",
    "ja": "シミの形成を抑える安全で有効なブライトニング成分。",
    "ko": "잡티 형성을 억제하는 안전하고 효과적인 미백 성분.",
    "zh": "抑制斑点形成的安全有效提亮成分。"
  },
  "As serum morning or evening before sunscreen.": {
    "de": "Morgens oder abends als Serum, vor dem Sonnenschutz.",
    "fr": "En sérum matin ou soir, avant la protection solaire.",
    "es": "Como sérum mañana o noche, antes del protector solar.",
    "ru": "Как сыворотка утром или вечером, перед солнцезащитой.",
    "ar": "كسيروم صباحًا أو مساءً قبل واقي الشمس.",
    "ja": "朝または夜に美容液として、日焼け止めの前に。",
    "ko": "아침이나 저녁에 세럼으로, 자외선 차단제 전에.",
    "zh": "早晚作为精华，防晒前使用。"
  },
  "8-12 weeks for reduction in spot appearance.": {
    "de": "8–12 Wochen für weniger sichtbare Flecken.",
    "fr": "8–12 semaines pour atténuer les taches.",
    "es": "8–12 semanas para reducir manchas.",
    "ru": "8–12 недель для уменьшения пятен.",
    "ar": "8–12 أسبوعًا لتقليل ظهور البقع.",
    "ja": "シミを目立ちにくくするまで8～12週間。",
    "ko": "잡티 완화에 8~12주.",
    "zh": "淡化斑点需8–12周。"
  },
  "Plant-based, non-irritating alternative providing similar anti-aging benefits to retinol.": {
    "de": "Pflanzliche, reizfreie Alternative mit retinolähnlichen Anti-Aging-Vorteilen.",
    "fr": "Alternative végétale non irritante aux bienfaits anti-âge similaires au rétinol.",
    "es": "Alternativa vegetal no irritante con beneficios antiedad similares al retinol.",
    "ru": "Растительная нераздражающая альтернатива с эффектом, сходным с ретинолом.",
    "ar": "بديل نباتي غير مهيج بفوائد مضادة للشيخوخة تشبه الريتينول.",
    "ja": "レチノールに似た年齢ケア効果を持つ、刺激の少ない植物由来の代替成分。",
    "ko": "레티놀과 유사한 노화 관리 효과를 제공하는 자극 없는 식물성 대체 성분.",
    "zh": "植物来源、无刺激，具有类似视黄醇抗老效果的替代成分。"
  },
  "8-12 weeks.": {
    "de": "8–12 Wochen.",
    "fr": "8 à 12 semaines.",
    "es": "8–12 semanas.",
    "ru": "8–12 недель.",
    "ar": "8–12 أسبوعًا.",
    "ja": "8～12週間。",
    "ko": "8~12주.",
    "zh": "8–12周。"
  },
  "Best applied on damp skin.": {
    "de": "Am besten auf feuchter Haut anwenden.",
    "fr": "Appliquer de préférence sur peau humide.",
    "es": "Aplicar preferentemente sobre piel húmeda.",
    "ru": "Лучше наносить на влажную кожу.",
    "ar": "يفضل وضعه على بشرة رطبة.",
    "ja": "湿った肌への使用がおすすめです。",
    "ko": "촉촉한 피부에 바르는 것이 좋습니다.",
    "zh": "建议用于湿润肌肤。"
  },
  "Can be used safely in every routine.": {
    "de": "Kann in jeder Pflegeroutine verwendet werden.",
    "fr": "Peut être utilisé dans chaque routine.",
    "es": "Puede usarse en cada rutina.",
    "ru": "Можно использовать в каждом уходе.",
    "ar": "يمكن استخدامه في كل روتين عناية.",
    "ja": "毎回のスキンケアで使用できます。",
    "ko": "매번 스킨케어에 사용할 수 있습니다.",
    "zh": "可用于每次护肤。"
  },
  "Instant relief and suppleness (10 mins).": {
    "de": "Sofortige Linderung und Geschmeidigkeit (10 Min.).",
    "fr": "Soulagement et souplesse immédiats (10 min).",
    "es": "Alivio y suavidad inmediatos (10 min).",
    "ru": "Быстрое облегчение и мягкость (10 минут).",
    "ar": "راحة ونعومة فورية خلال 10 دقائق.",
    "ja": "すぐに心地よさと柔らかさ（10分）。",
    "ko": "즉각적인 편안함과 부드러움(10분).",
    "zh": "即时舒适与柔软（10分钟）。"
  },
  "Apply locally on breakouts.": {
    "de": "Gezielt auf Unreinheiten auftragen.",
    "fr": "Appliquer localement sur les boutons.",
    "es": "Aplicar de forma localizada sobre los granos.",
    "ru": "Наносите точечно на высыпания.",
    "ar": "يوضع موضعيًا على البثور.",
    "ja": "ニキビ部分に局所的に塗布してください。",
    "ko": "트러블 부위에 국소적으로 바르세요.",
    "zh": "局部涂于痘痘部位。"
  },
  "1x a day (Evening recommended).": {
    "de": "Einmal täglich, vorzugsweise abends.",
    "fr": "Une fois par jour, de préférence le soir.",
    "es": "Una vez al día, preferentemente por la noche.",
    "ru": "Раз в день, желательно вечером.",
    "ar": "مرة يوميًا ويفضل مساءً.",
    "ja": "1日1回（夜がおすすめ）。",
    "ko": "하루 1회(저녁 권장).",
    "zh": "每天1次（建议晚间）。"
  },
  "Inflammation reduction (24-48 hrs). Lasting results (4-6 weeks).": {
    "de": "Weniger Entzündung nach 24–48 Stunden; anhaltende Ergebnisse nach 4–6 Wochen.",
    "fr": "Inflammation réduite en 24–48 h ; résultats durables en 4–6 semaines.",
    "es": "Menor inflamación en 24–48 h; resultados duraderos en 4–6 semanas.",
    "ru": "Уменьшение воспаления за 24–48 часов; устойчивый результат за 4–6 недель.",
    "ar": "تخفيف الالتهاب خلال 24–48 ساعة ونتائج مستمرة خلال 4–6 أسابيع.",
    "ja": "炎症の軽減は24～48時間、持続的な結果は4～6週間。",
    "ko": "염증 완화 24~48시간, 지속적인 효과 4~6주.",
    "zh": "24–48小时减轻炎症，4–6周获得持续效果。"
  },
  "Apply in the evenings, do not rinse.": {
    "de": "Abends auftragen, nicht abspülen.",
    "fr": "Appliquer le soir, sans rincer.",
    "es": "Aplicar por la noche, sin aclarar.",
    "ru": "Наносите вечером, не смывайте.",
    "ar": "يوضع مساءً دون شطف.",
    "ja": "夜に使用し、洗い流さないでください。",
    "ko": "저녁에 바르고 씻어내지 마세요.",
    "zh": "晚间使用，无需冲洗。"
  },
  "2-3x a week.": {
    "de": "2–3-mal pro Woche.",
    "fr": "2 à 3 fois par semaine.",
    "es": "2–3 veces por semana.",
    "ru": "2–3 раза в неделю.",
    "ar": "مرتان إلى ثلاث أسبوعيًا.",
    "ja": "週2～3回。",
    "ko": "주 2~3회.",
    "zh": "每周2–3次。"
  },
  "Hydration and smoothness (1-2 days).": {
    "de": "Feuchtigkeit und Glätte nach 1–2 Tagen.",
    "fr": "Hydratation et douceur en 1–2 jours.",
    "es": "Hidratación y suavidad en 1–2 días.",
    "ru": "Увлажнение и гладкость за 1–2 дня.",
    "ar": "ترطيب ونعومة خلال يوم إلى يومين.",
    "ja": "潤いとなめらかさ（1～2日）。",
    "ko": "보습과 매끄러움(1~2일).",
    "zh": "保湿与平滑（1–2天）。"
  },
  "Apply directly to skin.": {
    "de": "Direkt auf die Haut auftragen.",
    "fr": "Appliquer directement sur la peau.",
    "es": "Aplicar directamente sobre la piel.",
    "ru": "Наносите непосредственно на кожу.",
    "ar": "يوضع مباشرة على البشرة.",
    "ja": "肌に直接塗布してください。",
    "ko": "피부에 직접 바르세요.",
    "zh": "直接涂于肌肤。"
  },
  "Anytime, daily.": {
    "de": "Täglich, jederzeit.",
    "fr": "Chaque jour, à tout moment.",
    "es": "A diario, en cualquier momento.",
    "ru": "Ежедневно, в любое время.",
    "ar": "يوميًا في أي وقت.",
    "ja": "毎日、いつでも。",
    "ko": "매일 언제든지.",
    "zh": "每天，随时可用。"
  },
  "Instantly soothes burning and itching.": {
    "de": "Beruhigt Brennen und Juckreiz sofort.",
    "fr": "Apaise immédiatement brûlures et démangeaisons.",
    "es": "Calma al instante ardor y picor.",
    "ru": "Быстро успокаивает жжение и зуд.",
    "ar": "يهدئ الحرقان والحكة فورًا.",
    "ja": "ヒリつきやかゆみをすぐに和らげます。",
    "ko": "화끈거림과 가려움을 즉시 진정시킵니다.",
    "zh": "即时舒缓灼热和瘙痒。"
  },
  "Under or within moisturizer.": {
    "de": "Unter oder in der Feuchtigkeitscreme.",
    "fr": "Sous ou dans la crème hydratante.",
    "es": "Debajo o dentro de la hidratante.",
    "ru": "Под увлажняющий крем или в его составе.",
    "ar": "قبل المرطب أو ضمن تركيبته.",
    "ja": "保湿剤の前、または保湿剤に含まれる形で。",
    "ko": "보습제 전에 또는 보습제에 함유된 형태로.",
    "zh": "用于保湿霜前或作为其成分。"
  },
  "Morning (with SPF) and evening.": {
    "de": "Morgens mit Sonnenschutz und abends.",
    "fr": "Matin avec protection solaire et soir.",
    "es": "Mañana con protector solar y noche.",
    "ru": "Утром с солнцезащитой и вечером.",
    "ar": "صباحًا مع واقي الشمس ومساءً.",
    "ja": "朝（日焼け止めと併用）と夜。",
    "ko": "아침(자외선 차단제와 함께)과 저녁.",
    "zh": "早晨（配合防晒）及晚间。"
  },
  "Instant moisture, long-term environmental protection.": {
    "de": "Sofortige Feuchtigkeit, langfristiger Schutz vor Umwelteinflüssen.",
    "fr": "Hydratation immédiate, protection durable contre l’environnement.",
    "es": "Hidratación inmediata y protección ambiental a largo plazo.",
    "ru": "Быстрое увлажнение и длительная защита от внешних факторов.",
    "ar": "ترطيب فوري وحماية طويلة الأمد من العوامل البيئية.",
    "ja": "すぐに潤い、長期的に環境要因から保護。",
    "ko": "즉각적인 보습과 장기적인 외부 환경 보호.",
    "zh": "即时保湿，长期抵御环境影响。"
  },
  "As heavy cream on damp skin.": {
    "de": "Als reichhaltige Creme auf feuchter Haut.",
    "fr": "En crème riche sur peau humide.",
    "es": "Como crema rica sobre piel húmeda.",
    "ru": "Как насыщенный крем на влажную кожу.",
    "ar": "ككريم غني على بشرة رطبة.",
    "ja": "湿った肌に濃厚なクリームとして。",
    "ko": "촉촉한 피부에 풍부한 크림 형태로.",
    "zh": "作为丰润面霜用于湿润肌肤。"
  },
  "When dry / Evenings.": {
    "de": "Bei Trockenheit oder abends.",
    "fr": "En cas de sécheresse ou le soir.",
    "es": "Cuando haya sequedad o por la noche.",
    "ru": "При сухости или вечером.",
    "ar": "عند الجفاف أو مساءً.",
    "ja": "乾燥時、または夜。",
    "ko": "건조할 때 또는 저녁.",
    "zh": "干燥时或晚间。"
  },
  "Instant heavy moisturizing and stops flaking.": {
    "de": "Sofortige intensive Feuchtigkeit und weniger Schuppung.",
    "fr": "Hydratation intense immédiate et réduction des squames.",
    "es": "Hidratación intensa inmediata y reducción de descamación.",
    "ru": "Быстрое интенсивное увлажнение и уменьшение шелушения.",
    "ar": "ترطيب مكثف فوري وتخفيف التقشر.",
    "ja": "すぐに集中的な潤いを与え、皮むけを抑えます。",
    "ko": "즉각적인 집중 보습과 각질 들뜸 완화.",
    "zh": "即时密集保湿并减少脱屑。"
  },
  "As toner or ointment.": {
    "de": "Als Gesichtswasser oder Salbe.",
    "fr": "En lotion tonique ou pommade.",
    "es": "Como tónico o pomada.",
    "ru": "В виде тоника или мази.",
    "ar": "كتونر أو مرهم.",
    "ja": "化粧水または軟膏として。",
    "ko": "토너 또는 연고로.",
    "zh": "作为爽肤水或软膏。"
  },
  "Daily morning and evening.": {
    "de": "Täglich morgens und abends.",
    "fr": "Chaque jour, matin et soir.",
    "es": "A diario, mañana y noche.",
    "ru": "Ежедневно утром и вечером.",
    "ar": "يوميًا صباحًا ومساءً.",
    "ja": "毎日、朝と夜。",
    "ko": "매일 아침과 저녁.",
    "zh": "每天早晚。"
  },
  "Alleviates stinging/sensitivity (1-2 hours).": {
    "de": "Lindert Stechen und Empfindlichkeit nach 1–2 Stunden.",
    "fr": "Apaise picotements et sensibilité en 1–2 heures.",
    "es": "Alivia escozor y sensibilidad en 1–2 horas.",
    "ru": "Уменьшает жжение и чувствительность за 1–2 часа.",
    "ar": "يخفف الوخز والحساسية خلال ساعة إلى ساعتين.",
    "ja": "刺激感や敏感さを和らげます（1～2時間）。",
    "ko": "따가움과 민감함 완화(1~2시간).",
    "zh": "缓解刺痛与敏感（1–2小时）。"
  },
  "Found in product formulas, not used separately.": {
    "de": "Bestandteil von Formulierungen, nicht separat verwenden.",
    "fr": "Présent dans les formules, ne s’utilise pas seul.",
    "es": "Presente en fórmulas, no se usa por separado.",
    "ru": "Входит в состав средств, отдельно не используется.",
    "ar": "يوجد ضمن التركيبات ولا يستخدم منفردًا.",
    "ja": "製品の配合成分で、単独では使用しません。",
    "ko": "제품에 함유된 성분으로 단독 사용하지 않습니다.",
    "zh": "用于产品配方，不单独使用。"
  },
  "Regular use depends on formulation.": {
    "de": "Anwendungshäufigkeit hängt von der Formulierung ab.",
    "fr": "La fréquence dépend de la formule.",
    "es": "La frecuencia depende de la fórmula.",
    "ru": "Частота использования зависит от состава.",
    "ar": "تكرار الاستخدام يعتمد على التركيبة.",
    "ja": "使用頻度は処方によります。",
    "ko": "사용 빈도는 제형에 따라 다릅니다.",
    "zh": "使用频率取决于配方。"
  },
  "Effect is extending shelf life.": {
    "de": "Verlängert die Haltbarkeit.",
    "fr": "Prolonge la durée de conservation.",
    "es": "Prolonga la vida útil.",
    "ru": "Продлевает срок хранения.",
    "ar": "يطيل مدة الصلاحية.",
    "ja": "保存期間を延ばします。",
    "ko": "보존 기간을 늘립니다.",
    "zh": "延长保质期。"
  },
  "Makeup base or last step moisturizer.": {
    "de": "Als Make-up-Grundlage oder abschließende Feuchtigkeitspflege.",
    "fr": "Base de maquillage ou hydratant en dernière étape.",
    "es": "Como base de maquillaje o hidratante final.",
    "ru": "Как база под макияж или завершающее увлажнение.",
    "ar": "كقاعدة مكياج أو مرطب في الخطوة الأخيرة.",
    "ja": "化粧下地、または最後の保湿ステップとして。",
    "ko": "메이크업 베이스 또는 마지막 보습 단계로.",
    "zh": "作为妆前底霜或最后一步保湿。"
  },
  "Mornings or as needed.": {
    "de": "Morgens oder nach Bedarf.",
    "fr": "Le matin ou selon les besoins.",
    "es": "Por la mañana o según necesidad.",
    "ru": "Утром или по необходимости.",
    "ar": "صباحًا أو عند الحاجة.",
    "ja": "朝、または必要に応じて。",
    "ko": "아침 또는 필요할 때.",
    "zh": "早晨或按需使用。"
  },
  "Instant silky and plump feeling upon application.": {
    "de": "Sofort seidiges und aufgepolstertes Hautgefühl.",
    "fr": "Sensation immédiate de peau soyeuse et repulpée.",
    "es": "Sensación sedosa y rellena inmediata.",
    "ru": "Сразу придаёт ощущение гладкости и наполненности.",
    "ar": "إحساس حريري وممتلئ فور الاستخدام.",
    "ja": "塗布後すぐになめらかでふっくらした感触。",
    "ko": "바르는 즉시 매끄럽고 탱탱한 느낌.",
    "zh": "使用后即时丝滑饱满。"
  },
  "After toner, pat onto damp skin.": {
    "de": "Nach dem Gesichtswasser auf feuchte Haut einklopfen.",
    "fr": "Après le tonique, tapoter sur peau humide.",
    "es": "Tras el tónico, aplicar con toques sobre piel húmeda.",
    "ru": "После тоника вбейте во влажную кожу.",
    "ar": "بعد التونر يربت على بشرة رطبة.",
    "ja": "化粧水の後、湿った肌に優しくなじませてください。",
    "ko": "토너 후 촉촉한 피부에 가볍게 두드려 바르세요.",
    "zh": "爽肤水后轻拍于湿润肌肤。"
  },
  "Morning and evening.": {
    "de": "Morgens und abends.",
    "fr": "Matin et soir.",
    "es": "Mañana y noche.",
    "ru": "Утром и вечером.",
    "ar": "صباحًا ومساءً.",
    "ja": "朝と夜。",
    "ko": "아침과 저녁.",
    "zh": "早晚使用。"
  },
  "Instant hydration and glow.": {
    "de": "Sofortige Feuchtigkeit und Ausstrahlung.",
    "fr": "Hydratation et éclat immédiats.",
    "es": "Hidratación y luminosidad inmediatas.",
    "ru": "Мгновенное увлажнение и сияние.",
    "ar": "ترطيب وإشراق فوريان.",
    "ja": "すぐに潤いとツヤ。",
    "ko": "즉각적인 보습과 윤기.",
    "zh": "即时保湿与光泽。"
  },
  "As toner, essence, or mask.": {
    "de": "Als Gesichtswasser, Essenz oder Maske.",
    "fr": "En tonique, essence ou masque.",
    "es": "Como tónico, esencia o mascarilla.",
    "ru": "Как тоник, эссенция или маска.",
    "ar": "كتونر أو خلاصة أو قناع.",
    "ja": "化粧水、エッセンス、またはマスクとして。",
    "ko": "토너, 에센스 또는 마스크로.",
    "zh": "作为爽肤水、精华水或面膜。"
  },
  "Morning and evening, or instantly to soothe skin.": {
    "de": "Morgens und abends oder zur sofortigen Beruhigung.",
    "fr": "Matin et soir ou pour apaiser immédiatement.",
    "es": "Mañana y noche, o para calmar al instante.",
    "ru": "Утром и вечером или для быстрого успокоения кожи.",
    "ar": "صباحًا ومساءً أو لتهدئة فورية.",
    "ja": "朝晩、またはすぐに肌を落ち着かせたいとき。",
    "ko": "아침저녁 또는 즉시 진정이 필요할 때.",
    "zh": "早晚或需要即时舒缓时。"
  },
  "Instantly reduces redness and heat.": {
    "de": "Reduziert Rötungen und Hitzegefühl sofort.",
    "fr": "Réduit immédiatement rougeurs et chaleur.",
    "es": "Reduce al instante rojez y calor.",
    "ru": "Быстро уменьшает красноту и жар.",
    "ar": "يخفف الاحمرار والحرارة فورًا.",
    "ja": "赤みやほてりをすぐに和らげます。",
    "ko": "붉은기와 열감을 즉시 완화합니다.",
    "zh": "即时减轻泛红与灼热。"
  },
  "As cream/serum day or night.": {
    "de": "Als Creme oder Serum tagsüber oder nachts.",
    "fr": "En crème ou sérum, jour ou nuit.",
    "es": "Como crema o sérum, de día o de noche.",
    "ru": "Как крем или сыворотка днём или вечером.",
    "ar": "ككريم أو سيروم نهارًا أو ليلًا.",
    "ja": "日中または夜にクリームや美容液として。",
    "ko": "낮이나 밤에 크림 또는 세럼으로.",
    "zh": "白天或晚间作为面霜或精华。"
  },
  "Can be used daily.": {
    "de": "Kann täglich verwendet werden.",
    "fr": "Peut être utilisé quotidiennement.",
    "es": "Puede usarse a diario.",
    "ru": "Можно применять ежедневно.",
    "ar": "يمكن استخدامه يوميًا.",
    "ja": "毎日使用できます。",
    "ko": "매일 사용할 수 있습니다.",
    "zh": "可每日使用。"
  },
  "Instant soothing, long term barrier repair.": {
    "de": "Sofortige Beruhigung, langfristige Barriereregeneration.",
    "fr": "Apaisement immédiat, réparation durable de la barrière.",
    "es": "Calma inmediata y reparación de barrera a largo plazo.",
    "ru": "Быстрое успокоение и длительное восстановление барьера.",
    "ar": "تهدئة فورية وترميم الحاجز على المدى الطويل.",
    "ja": "すぐに和らげ、長期的にバリアを補修。",
    "ko": "즉각적인 진정과 장기적인 장벽 회복.",
    "zh": "即时舒缓，长期修护屏障。"
  },
  "At toner or essence stage.": {
    "de": "Beim Gesichtswasser- oder Essenzschritt.",
    "fr": "À l’étape du tonique ou de l’essence.",
    "es": "En el paso del tónico o esencia.",
    "ru": "На этапе тоника или эссенции.",
    "ar": "في خطوة التونر أو الخلاصة.",
    "ja": "化粧水またはエッセンスのステップで。",
    "ko": "토너 또는 에센스 단계에서.",
    "zh": "在爽肤水或精华水步骤使用。"
  },
  "1-2x daily.": {
    "de": "1–2-mal täglich.",
    "fr": "1 à 2 fois par jour.",
    "es": "1–2 veces al día.",
    "ru": "1–2 раза в день.",
    "ar": "مرة إلى مرتين يوميًا.",
    "ja": "1日1～2回。",
    "ko": "하루 1~2회.",
    "zh": "每天1–2次。"
  },
  "4-8 weeks.": {
    "de": "4–8 Wochen.",
    "fr": "4 à 8 semaines.",
    "es": "4–8 semanas.",
    "ru": "4–8 недель.",
    "ar": "4–8 أسابيع.",
    "ja": "4～8週間。",
    "ko": "4~8주.",
    "zh": "4–8周。"
  },
  "At serum stage.": {
    "de": "Beim Serumschritt.",
    "fr": "À l’étape du sérum.",
    "es": "En el paso del sérum.",
    "ru": "На этапе сыворотки.",
    "ar": "في خطوة السيروم.",
    "ja": "美容液のステップで。",
    "ko": "세럼 단계에서.",
    "zh": "在精华步骤使用。"
  },
  "Everyday.": {
    "de": "Täglich.",
    "fr": "Chaque jour.",
    "es": "A diario.",
    "ru": "Ежедневно.",
    "ar": "يوميًا.",
    "ja": "毎日。",
    "ko": "매일.",
    "zh": "每天。"
  },
  "2-4 weeks for barrier repair.": {
    "de": "2–4 Wochen für die Barriereregeneration.",
    "fr": "2 à 4 semaines pour réparer la barrière.",
    "es": "2–4 semanas para reparar la barrera.",
    "ru": "2–4 недели для восстановления барьера.",
    "ar": "2–4 أسابيع لترميم الحاجز.",
    "ja": "バリアの補修は2～4週間。",
    "ko": "장벽 회복에 2~4주.",
    "zh": "屏障修护需2–4周。"
  },
  "As toner, essence or serum.": {
    "de": "Als Gesichtswasser, Essenz oder Serum.",
    "fr": "En tonique, essence ou sérum.",
    "es": "Como tónico, esencia o sérum.",
    "ru": "Как тоник, эссенция или сыворотка.",
    "ar": "كتونر أو خلاصة أو سيروم.",
    "ja": "化粧水、エッセンス、美容液として。",
    "ko": "토너, 에센스 또는 세럼으로.",
    "zh": "作为爽肤水、精华水或精华。"
  },
  "Instant soothing effect.": {
    "de": "Sofort beruhigende Wirkung.",
    "fr": "Effet apaisant immédiat.",
    "es": "Efecto calmante inmediato.",
    "ru": "Мгновенное успокаивающее действие.",
    "ar": "تأثير مهدئ فوري.",
    "ja": "すぐに落ち着かせる効果。",
    "ko": "즉각적인 진정 효과.",
    "zh": "即时舒缓效果。"
  },
  "As toner or mask.": {
    "de": "Als Gesichtswasser oder Maske.",
    "fr": "En tonique ou masque.",
    "es": "Como tónico o mascarilla.",
    "ru": "Как тоник или маска.",
    "ar": "كتونر أو قناع.",
    "ja": "化粧水またはマスクとして。",
    "ko": "토너 또는 마스크로.",
    "zh": "作为爽肤水或面膜。"
  },
  "Instant brightness, tone evening with regular use.": {
    "de": "Sofortige Ausstrahlung, ebenmäßigerer Ton bei regelmäßiger Anwendung.",
    "fr": "Éclat immédiat, teint unifié avec un usage régulier.",
    "es": "Luminosidad inmediata y tono uniforme con uso regular.",
    "ru": "Быстрое сияние, выравнивание тона при регулярном использовании.",
    "ar": "إشراق فوري وتوحيد اللون مع الاستخدام المنتظم.",
    "ja": "すぐに明るい印象、継続使用で肌色を均一に。",
    "ko": "즉각적인 밝기와 꾸준한 사용 시 균일한 피부 톤.",
    "zh": "即时提亮，持续使用有助均匀肤色。"
  },
  "As moisturizer or serum.": {
    "de": "Als Feuchtigkeitspflege oder Serum.",
    "fr": "En hydratant ou sérum.",
    "es": "Como hidratante o sérum.",
    "ru": "Как увлажняющее средство или сыворотка.",
    "ar": "كمرطب أو سيروم.",
    "ja": "保湿剤または美容液として。",
    "ko": "보습제 또는 세럼으로.",
    "zh": "作为保湿产品或精华。"
  },
  "Instant hydration.": {
    "de": "Sofortige Feuchtigkeit.",
    "fr": "Hydratation immédiate.",
    "es": "Hidratación inmediata.",
    "ru": "Мгновенное увлажнение.",
    "ar": "ترطيب فوري.",
    "ja": "すぐに保湿。",
    "ko": "즉각적인 보습.",
    "zh": "即时保湿。"
  },
  "As serum or cream.": {
    "de": "Als Serum oder Creme.",
    "fr": "En sérum ou crème.",
    "es": "Como sérum o crema.",
    "ru": "Как сыворотка или крем.",
    "ar": "كسيروم أو كريم.",
    "ja": "美容液またはクリームとして。",
    "ko": "세럼 또는 크림으로.",
    "zh": "作为精华或面霜。"
  },
  "4-12 weeks.": {
    "de": "4–12 Wochen.",
    "fr": "4 à 12 semaines.",
    "es": "4–12 semanas.",
    "ru": "4–12 недель.",
    "ar": "4–12 أسبوعًا.",
    "ja": "4～12週間。",
    "ko": "4~12주.",
    "zh": "4–12周。"
  },
  "At essence stage.": {
    "de": "Beim Essenzschritt.",
    "fr": "À l’étape de l’essence.",
    "es": "En el paso de la esencia.",
    "ru": "На этапе эссенции.",
    "ar": "في خطوة الخلاصة.",
    "ja": "エッセンスのステップで。",
    "ko": "에센스 단계에서.",
    "zh": "在精华水步骤使用。"
  },
  "Instant for glow, 4 weeks for overall effect.": {
    "de": "Sofortige Ausstrahlung, Gesamtwirkung nach 4 Wochen.",
    "fr": "Éclat immédiat, effet global en 4 semaines.",
    "es": "Brillo inmediato y efecto general en 4 semanas.",
    "ru": "Сияние сразу, общий эффект через 4 недели.",
    "ar": "إشراق فوري وتأثير عام خلال 4 أسابيع.",
    "ja": "ツヤはすぐに、全体的な効果は4週間。",
    "ko": "즉각적인 윤기, 전반적인 효과는 4주.",
    "zh": "即时光泽，整体效果需4周。"
  },
  "As serum or ampoule.": {
    "de": "Als Serum oder Ampulle.",
    "fr": "En sérum ou ampoule.",
    "es": "Como sérum o ampolla.",
    "ru": "Как сыворотка или ампула.",
    "ar": "كسيروم أو أمبول.",
    "ja": "美容液またはアンプルとして。",
    "ko": "세럼 또는 앰플로.",
    "zh": "作为精华或安瓶。"
  },
  "4-8 weeks for spot lightening.": {
    "de": "4–8 Wochen zur Aufhellung von Pigmentflecken.",
    "fr": "4 à 8 semaines pour atténuer les taches.",
    "es": "4–8 semanas para aclarar manchas.",
    "ru": "4–8 недель для осветления пигментации.",
    "ar": "4–8 أسابيع لتخفيف البقع.",
    "ja": "シミのケアは4～8週間。",
    "ko": "잡티 완화에 4~8주.",
    "zh": "淡斑需4–8周。"
  },
  "As cream or serum.": {
    "de": "Als Creme oder Serum.",
    "fr": "En crème ou sérum.",
    "es": "Como crema o sérum.",
    "ru": "Как крем или сыворотка.",
    "ar": "ككريم أو سيروم.",
    "ja": "クリームまたは美容液として。",
    "ko": "크림 또는 세럼으로.",
    "zh": "作为面霜或精华。"
  },
  "Instant hydration and plump look.": {
    "de": "Sofortige Feuchtigkeit und aufgepolstertes Aussehen.",
    "fr": "Hydratation et aspect repulpé immédiats.",
    "es": "Hidratación y aspecto relleno inmediatos.",
    "ru": "Мгновенное увлажнение и наполненность кожи.",
    "ar": "ترطيب فوري ومظهر ممتلئ.",
    "ja": "すぐに潤い、ふっくらした見た目。",
    "ko": "즉각적인 보습과 탱탱한 모습.",
    "zh": "即时保湿与饱满外观。"
  }
};
for (const item of ENCYCLOPEDIA.ingredients) {
  for (const field of ['desc','howToUse','frequency','timeToEffect']) {
    const values=item[field];
    if (!values || typeof values !== 'object') continue;
    for (const [lang,text] of Object.entries(phrases[values.en] || {})) {
      if (!values[lang] || values[lang]===values.en || values[lang]===values.tr) values[lang]=text;
    }
  }
}
})();

// Localized benefit, compatibility and caution lists.
(()=>{
const labels={
  "Dryness": {
    "de": "Trockenheit",
    "fr": "Sécheresse",
    "ru": "Сухость",
    "ar": "الجفاف",
    "ja": "乾燥",
    "ko": "건조함",
    "zh": "干燥"
  },
  "Dehydration": {
    "de": "Feuchtigkeitsmangel",
    "fr": "Déshydratation",
    "ru": "Обезвоженность",
    "ar": "نقص الترطيب",
    "ja": "水分不足",
    "ko": "수분 부족",
    "zh": "缺水"
  },
  "Fine lines": {
    "de": "Feine Linien",
    "fr": "Ridules",
    "ru": "Мелкие морщины",
    "ar": "الخطوط الدقيقة",
    "ja": "小じわ",
    "ko": "잔주름",
    "zh": "细纹"
  },
  "Loss of plumpness": {
    "de": "Verlust an Fülle",
    "fr": "Perte de volume",
    "ru": "Потеря наполненности",
    "ar": "فقدان الامتلاء",
    "ja": "ふっくら感の低下",
    "ko": "볼륨감 저하",
    "zh": "饱满度下降"
  },
  "Large pores": {
    "de": "Vergrößerte Poren",
    "fr": "Pores dilatés",
    "ru": "Расширенные поры",
    "ar": "المسام الواسعة",
    "ja": "毛穴の開き",
    "ko": "넓은 모공",
    "zh": "毛孔粗大"
  },
  "Oiliness": {
    "de": "Öligkeit",
    "fr": "Excès de sébum",
    "ru": "Жирность",
    "ar": "الدهون الزائدة",
    "ja": "皮脂過多",
    "ko": "과도한 유분",
    "zh": "油腻"
  },
  "Dark spots": {
    "de": "Pigmentflecken",
    "fr": "Taches brunes",
    "ru": "Пигментные пятна",
    "ar": "البقع الداكنة",
    "ja": "シミ",
    "ko": "기미 및 잡티",
    "zh": "色斑"
  },
  "Redness": {
    "de": "Rötungen",
    "fr": "Rougeurs",
    "ru": "Покраснение",
    "ar": "الاحمرار",
    "ja": "赤み",
    "ko": "붉은기",
    "zh": "泛红"
  },
  "Acne": {
    "de": "Akne",
    "fr": "Acné",
    "ru": "Акне",
    "ar": "حب الشباب",
    "ja": "ニキビ",
    "ko": "여드름",
    "zh": "痘痘"
  },
  "Uneven tone": {
    "de": "Ungleichmäßiger Hautton",
    "fr": "Teint irrégulier",
    "ru": "Неровный тон",
    "ar": "عدم توحد اللون",
    "ja": "色むら",
    "ko": "불균일한 피부 톤",
    "zh": "肤色不均"
  },
  "Rosacea": {
    "de": "Rosazea",
    "fr": "Rosacée",
    "ru": "Розацеа",
    "ar": "الوردية",
    "ja": "酒さ",
    "ko": "주사",
    "zh": "玫瑰痤疮"
  },
  "Acne Scars (PIE/PIH)": {
    "de": "Akneflecken (PIE/PIH)",
    "fr": "Marques d’acné (PIE/PIH)",
    "ru": "Следы акне (PIE/PIH)",
    "ar": "آثار حب الشباب (PIE/PIH)",
    "ja": "ニキビ跡（PIE/PIH）",
    "ko": "여드름 자국(PIE/PIH)",
    "zh": "痘印（PIE/PIH）"
  },
  "Wrinkles": {
    "de": "Falten",
    "fr": "Rides",
    "ru": "Морщины",
    "ar": "التجاعيد",
    "ja": "しわ",
    "ko": "주름",
    "zh": "皱纹"
  },
  "Cell turnover": {
    "de": "Zellerneuerung",
    "fr": "Renouvellement cellulaire",
    "ru": "Обновление клеток",
    "ar": "تجدد الخلايا",
    "ja": "ターンオーバー",
    "ko": "세포 재생",
    "zh": "细胞更新"
  },
  "Collagen production": {
    "de": "Kollagenbildung",
    "fr": "Production de collagène",
    "ru": "Выработка коллагена",
    "ar": "إنتاج الكولاجين",
    "ja": "コラーゲン生成",
    "ko": "콜라겐 생성",
    "zh": "胶原蛋白生成"
  },
  "Hyperpigmentation": {
    "de": "Hyperpigmentierung",
    "fr": "Hyperpigmentation",
    "ru": "Гиперпигментация",
    "ar": "فرط التصبغ",
    "ja": "色素沈着",
    "ko": "과색소 침착",
    "zh": "色素沉着"
  },
  "Skin renewal": {
    "de": "Hauterneuerung",
    "fr": "Renouvellement cutané",
    "ru": "Обновление кожи",
    "ar": "تجدد البشرة",
    "ja": "肌の生まれ変わり",
    "ko": "피부 재생",
    "zh": "肌肤更新"
  },
  "Blackheads": {
    "de": "Mitesser",
    "fr": "Points noirs",
    "ru": "Чёрные точки",
    "ar": "الرؤوس السوداء",
    "ja": "黒ずみ",
    "ko": "블랙헤드",
    "zh": "黑头"
  },
  "Clogged pores": {
    "de": "Verstopfte Poren",
    "fr": "Pores obstrués",
    "ru": "Забитые поры",
    "ar": "المسام المسدودة",
    "ja": "毛穴詰まり",
    "ko": "막힌 모공",
    "zh": "毛孔堵塞"
  },
  "Dull skin": {
    "de": "Fahle Haut",
    "fr": "Peau terne",
    "ru": "Тусклая кожа",
    "ar": "البشرة الباهتة",
    "ja": "くすんだ肌",
    "ko": "칙칙한 피부",
    "zh": "暗沉肌肤"
  },
  "Free radicals": {
    "de": "Freie Radikale",
    "fr": "Radicaux libres",
    "ru": "Свободные радикалы",
    "ar": "الجذور الحرة",
    "ja": "フリーラジカル",
    "ko": "활성 산소",
    "zh": "自由基"
  },
  "Collagen": {
    "de": "Kollagen",
    "fr": "Collagène",
    "ru": "Коллаген",
    "ar": "الكولاجين",
    "ja": "コラーゲン",
    "ko": "콜라겐",
    "zh": "胶原蛋白"
  },
  "Barrier damage": {
    "de": "Barriereschäden",
    "fr": "Barrière abîmée",
    "ru": "Повреждение барьера",
    "ar": "تضرر الحاجز",
    "ja": "バリアの損傷",
    "ko": "장벽 손상",
    "zh": "屏障受损"
  },
  "Sensitivity": {
    "de": "Empfindlichkeit",
    "fr": "Sensibilité",
    "ru": "Чувствительность",
    "ar": "الحساسية",
    "ja": "敏感さ",
    "ko": "민감함",
    "zh": "敏感"
  },
  "Eczema": {
    "de": "Ekzem",
    "fr": "Eczéma",
    "ru": "Экзема",
    "ar": "الإكزيما",
    "ja": "湿疹",
    "ko": "습진",
    "zh": "湿疹"
  },
  "Irritation": {
    "de": "Reizung",
    "fr": "Irritation",
    "ru": "Раздражение",
    "ar": "التهيج",
    "ja": "刺激",
    "ko": "자극",
    "zh": "刺激"
  },
  "Skin barrier": {
    "de": "Hautbarriere",
    "fr": "Barrière cutanée",
    "ru": "Кожный барьер",
    "ar": "حاجز البشرة",
    "ja": "肌バリア",
    "ko": "피부 장벽",
    "zh": "皮肤屏障"
  },
  "Inflammation": {
    "de": "Entzündung",
    "fr": "Inflammation",
    "ru": "Воспаление",
    "ar": "الالتهاب",
    "ja": "炎症",
    "ko": "염증",
    "zh": "炎症"
  },
  "Wound healing": {
    "de": "Wundheilung",
    "fr": "Cicatrisation",
    "ru": "Заживление ран",
    "ar": "التئام الجروح",
    "ja": "傷の治癒",
    "ko": "상처 회복",
    "zh": "伤口愈合"
  },
  "Acne scars": {
    "de": "Aknenarben",
    "fr": "Cicatrices d’acné",
    "ru": "Рубцы акне",
    "ar": "ندبات حب الشباب",
    "ja": "ニキビ跡",
    "ko": "여드름 흉터",
    "zh": "痘疤"
  },
  "Active breakouts": {
    "de": "Aktive Unreinheiten",
    "fr": "Poussées de boutons",
    "ru": "Активные высыпания",
    "ar": "البثور النشطة",
    "ja": "できているニキビ",
    "ko": "현재 발생한 여드름",
    "zh": "正在发作的痘痘"
  },
  "Bacterial acne": {
    "de": "Bakterielle Akne",
    "fr": "Acné bactérienne",
    "ru": "Бактериальное акне",
    "ar": "حب الشباب البكتيري",
    "ja": "細菌性ニキビ",
    "ko": "세균성 여드름",
    "zh": "细菌性痘痘"
  },
  "Sensitive exfoliation": {
    "de": "Sanftes Peeling",
    "fr": "Exfoliation douce",
    "ru": "Мягкое отшелушивание",
    "ar": "تقشير لطيف",
    "ja": "やさしい角質ケア",
    "ko": "순한 각질 제거",
    "zh": "温和去角质"
  },
  "Sunburn": {
    "de": "Sonnenbrand",
    "fr": "Coup de soleil",
    "ru": "Солнечный ожог",
    "ar": "حروق الشمس",
    "ja": "日焼けによる炎症",
    "ko": "일광 화상",
    "zh": "晒伤"
  },
  "Minor burns": {
    "de": "Leichte Verbrennungen",
    "fr": "Brûlures légères",
    "ru": "Лёгкие ожоги",
    "ar": "الحروق البسيطة",
    "ja": "軽いやけど",
    "ko": "가벼운 화상",
    "zh": "轻度烧伤"
  },
  "Hydration": {
    "de": "Feuchtigkeit",
    "fr": "Hydratation",
    "ru": "Увлажнение",
    "ar": "الترطيب",
    "ja": "保湿",
    "ko": "보습",
    "zh": "保湿"
  },
  "Sebum control": {
    "de": "Talgkontrolle",
    "fr": "Contrôle du sébum",
    "ru": "Контроль себума",
    "ar": "تنظيم الدهون",
    "ja": "皮脂調整",
    "ko": "피지 조절",
    "zh": "控油"
  },
  "Free radical damage": {
    "de": "Schäden durch freie Radikale",
    "fr": "Dommages des radicaux libres",
    "ru": "Повреждение свободными радикалами",
    "ar": "ضرر الجذور الحرة",
    "ja": "フリーラジカルによる損傷",
    "ko": "활성 산소 손상",
    "zh": "自由基损伤"
  },
  "Extreme dryness": {
    "de": "Starke Trockenheit",
    "fr": "Sécheresse extrême",
    "ru": "Сильная сухость",
    "ar": "الجفاف الشديد",
    "ja": "極度の乾燥",
    "ko": "심한 건조함",
    "zh": "极度干燥"
  },
  "Cracked skin": {
    "de": "Rissige Haut",
    "fr": "Peau fissurée",
    "ru": "Трещины кожи",
    "ar": "تشقق البشرة",
    "ja": "ひび割れ",
    "ko": "갈라진 피부",
    "zh": "肌肤皲裂"
  },
  "Barrier repair": {
    "de": "Barriereregeneration",
    "fr": "Réparation de la barrière",
    "ru": "Восстановление барьера",
    "ar": "ترميم الحاجز",
    "ja": "バリア補修",
    "ko": "장벽 회복",
    "zh": "屏障修护"
  },
  "Product preservation — prevents microbial spoilage": {
    "de": "Produktkonservierung – verhindert mikrobiellen Verderb",
    "fr": "Conservation du produit – évite l’altération microbienne",
    "ru": "Сохранность продукта — предотвращает микробную порчу",
    "ar": "حفظ المنتج ومنع التلف الميكروبي",
    "ja": "製品の保存―微生物による劣化を防ぐ",
    "ko": "제품 보존: 미생물에 의한 변질 방지",
    "zh": "产品防腐——防止微生物导致变质"
  },
  "Moisture loss": {
    "de": "Feuchtigkeitsverlust",
    "fr": "Perte d’hydratation",
    "ru": "Потеря влаги",
    "ar": "فقدان الرطوبة",
    "ja": "水分の喪失",
    "ko": "수분 손실",
    "zh": "水分流失"
  },
  "Rough skin texture": {
    "de": "Raue Hautstruktur",
    "fr": "Texture rugueuse",
    "ru": "Шероховатость кожи",
    "ar": "خشونة ملمس البشرة",
    "ja": "肌のざらつき",
    "ko": "거친 피부 결",
    "zh": "肤质粗糙"
  },
  "Makeup base": {
    "de": "Make-up-Grundlage",
    "fr": "Base de maquillage",
    "ru": "База под макияж",
    "ar": "قاعدة المكياج",
    "ja": "化粧下地",
    "ko": "메이크업 베이스",
    "zh": "妆前打底"
  },
  "Extreme sensitivity": {
    "de": "Starke Empfindlichkeit",
    "fr": "Sensibilité extrême",
    "ru": "Сильная чувствительность",
    "ar": "الحساسية الشديدة",
    "ja": "強い敏感さ",
    "ko": "심한 민감함",
    "zh": "极度敏感"
  },
  "Mild acne": {
    "de": "Leichte Akne",
    "fr": "Acné légère",
    "ru": "Лёгкое акне",
    "ar": "حب الشباب الخفيف",
    "ja": "軽度のニキビ",
    "ko": "가벼운 여드름",
    "zh": "轻度痘痘"
  },
  "Sagging": {
    "de": "Erschlaffung",
    "fr": "Relâchement",
    "ru": "Дряблость",
    "ar": "الترهل",
    "ja": "たるみ",
    "ko": "처짐",
    "zh": "松弛"
  },
  "Loss of elasticity": {
    "de": "Elastizitätsverlust",
    "fr": "Perte d’élasticité",
    "ru": "Потеря эластичности",
    "ar": "فقدان المرونة",
    "ja": "弾力低下",
    "ko": "탄력 저하",
    "zh": "弹性下降"
  },
  "Sun spots": {
    "de": "Sonnenflecken",
    "fr": "Taches solaires",
    "ru": "Солнечные пятна",
    "ar": "بقع الشمس",
    "ja": "日光によるシミ",
    "ko": "햇빛에 의한 잡티",
    "zh": "晒斑"
  },
  "Acne marks": {
    "de": "Akneflecken",
    "fr": "Marques d’acné",
    "ru": "Следы акне",
    "ar": "آثار حب الشباب",
    "ja": "ニキビの跡",
    "ko": "여드름 자국",
    "zh": "痘印"
  },
  "Weak barrier": {
    "de": "Geschwächte Barriere",
    "fr": "Barrière affaiblie",
    "ru": "Ослабленный барьер",
    "ar": "ضعف الحاجز",
    "ja": "バリア機能の低下",
    "ko": "약해진 장벽",
    "zh": "屏障脆弱"
  },
  "Pores": {
    "de": "Poren",
    "fr": "Pores",
    "ru": "Поры",
    "ar": "المسام",
    "ja": "毛穴",
    "ko": "모공",
    "zh": "毛孔"
  },
  "Dullness": {
    "de": "Fahler Teint",
    "fr": "Teint terne",
    "ru": "Тусклость",
    "ar": "البهتان",
    "ja": "くすみ",
    "ko": "칙칙함",
    "zh": "暗沉"
  },
  "Rough texture": {
    "de": "Raue Textur",
    "fr": "Texture rugueuse",
    "ru": "Неровная текстура",
    "ar": "الملمس الخشن",
    "ja": "ざらつき",
    "ko": "거친 결",
    "zh": "纹理粗糙"
  },
  "Aging": {
    "de": "Hautalterung",
    "fr": "Vieillissement",
    "ru": "Старение",
    "ar": "الشيخوخة",
    "ja": "年齢による変化",
    "ko": "노화",
    "zh": "衰老"
  },
  "Sun damage": {
    "de": "Sonnenschäden",
    "fr": "Dommages solaires",
    "ru": "Солнечные повреждения",
    "ar": "أضرار الشمس",
    "ja": "紫外線ダメージ",
    "ko": "자외선 손상",
    "zh": "日晒损伤"
  },
  "No skin type should avoid this": {
    "de": "Kein Hauttyp muss dies meiden",
    "fr": "Aucun type de peau ne doit l’éviter",
    "ru": "Ни одному типу кожи не нужно избегать",
    "ar": "لا يحتاج أي نوع بشرة لتجنبه",
    "ja": "避けるべき肌タイプはありません",
    "ko": "피해야 할 피부 타입 없음",
    "zh": "无须特定肤质回避"
  },
  "Very sensitive/rosacea-prone skin (in high doses)": {
    "de": "Sehr empfindliche oder zu Rosazea neigende Haut bei hohen Dosen",
    "fr": "Peau très sensible ou sujette à la rosacée, à forte dose",
    "ru": "Очень чувствительная кожа или розацеа при высоких дозах",
    "ar": "البشرة شديدة الحساسية أو المعرضة للوردية بجرعات عالية",
    "ja": "高濃度では非常に敏感な肌・酒さがある肌",
    "ko": "고농도 사용 시 매우 민감하거나 주사 경향 피부",
    "zh": "高用量时极敏感或易玫瑰痤疮肤质"
  },
  "Very sensitive/irritated skin should be cautious at first": {
    "de": "Sehr empfindliche oder gereizte Haut: anfangs vorsichtig",
    "fr": "Peau très sensible ou irritée : prudence au début",
    "ru": "Очень чувствительной или раздражённой коже сначала нужна осторожность",
    "ar": "الحذر في البداية للبشرة شديدة الحساسية أو المتهيجة",
    "ja": "非常に敏感・刺激のある肌は使い始めに注意",
    "ko": "매우 민감하거나 자극받은 피부는 처음에 주의",
    "zh": "极敏感或受刺激肌肤开始使用需谨慎"
  },
  "Pregnant": {
    "de": "Schwangere",
    "fr": "Grossesse",
    "ru": "Беременность",
    "ar": "الحمل",
    "ja": "妊娠中",
    "ko": "임신 중",
    "zh": "孕期"
  },
  "Breastfeeding": {
    "de": "Stillende",
    "fr": "Allaitement",
    "ru": "Грудное вскармливание",
    "ar": "الرضاعة",
    "ja": "授乳中",
    "ko": "수유 중",
    "zh": "哺乳期"
  },
  "Active eczema": {
    "de": "Aktives Ekzem",
    "fr": "Eczéma actif",
    "ru": "Активная экзема",
    "ar": "الإكزيما النشطة",
    "ja": "湿疹が出ている状態",
    "ko": "활성 습진",
    "zh": "湿疹发作期"
  },
  "Highly sensitive skin": {
    "de": "Sehr empfindliche Haut",
    "fr": "Peau très sensible",
    "ru": "Очень чувствительная кожа",
    "ar": "البشرة شديدة الحساسية",
    "ja": "非常に敏感な肌",
    "ko": "매우 민감한 피부",
    "zh": "极敏感肌肤"
  },
  "Aspirin allergy": {
    "de": "Aspirinallergie",
    "fr": "Allergie à l’aspirine",
    "ru": "Аллергия на аспирин",
    "ar": "حساسية الأسبرين",
    "ja": "アスピリンアレルギー",
    "ko": "아스피린 알레르기",
    "zh": "阿司匹林过敏"
  },
  "Very dry skin": {
    "de": "Sehr trockene Haut",
    "fr": "Peau très sèche",
    "ru": "Очень сухая кожа",
    "ar": "البشرة شديدة الجفاف",
    "ja": "非常に乾燥した肌",
    "ko": "매우 건조한 피부",
    "zh": "极干燥肌肤"
  },
  "Sensitive/rosacea skin": {
    "de": "Empfindliche Haut oder Rosazea",
    "fr": "Peau sensible ou avec rosacée",
    "ru": "Чувствительная кожа или розацеа",
    "ar": "البشرة الحساسة أو المصابة بالوردية",
    "ja": "敏感肌・酒さのある肌",
    "ko": "민감성 또는 주사 피부",
    "zh": "敏感或玫瑰痤疮肌肤"
  },
  "Active inflamed acne": {
    "de": "Aktiv entzündete Akne",
    "fr": "Acné inflammatoire active",
    "ru": "Активное воспалённое акне",
    "ar": "حب الشباب الملتهب النشط",
    "ja": "炎症性ニキビがある状態",
    "ko": "활성 염증성 여드름",
    "zh": "正在发作的炎症性痘痘"
  },
  "Highly sensitive skin (should use low % )": {
    "de": "Sehr empfindliche Haut: niedrige Konzentration verwenden",
    "fr": "Peau très sensible : utiliser une faible concentration",
    "ru": "Очень чувствительная кожа: использовать низкую концентрацию",
    "ar": "البشرة شديدة الحساسية: يستخدم تركيز منخفض",
    "ja": "非常に敏感な肌は低濃度を使用",
    "ko": "매우 민감한 피부는 낮은 농도 사용",
    "zh": "极敏感肌肤应使用低浓度"
  },
  "Suitable for everyone": {
    "de": "Für alle geeignet",
    "fr": "Convient à tous",
    "ru": "Подходит всем",
    "ar": "مناسب للجميع",
    "ja": "どなたにも使用可能",
    "ko": "모두에게 적합",
    "zh": "适合所有人"
  },
  "No contraindications": {
    "de": "Keine Gegenanzeigen",
    "fr": "Aucune contre-indication",
    "ru": "Противопоказаний нет",
    "ar": "لا توجد موانع استخدام",
    "ja": "禁忌なし",
    "ko": "금기 사항 없음",
    "zh": "无禁忌"
  },
  "Fungal acne prone (use with caution)": {
    "de": "Neigung zu Pilzakne: vorsichtig verwenden",
    "fr": "Tendance à l’acné fongique : prudence",
    "ru": "Склонность к грибковому акне: осторожно",
    "ar": "المعرضون لحب الشباب الفطري: بحذر",
    "ja": "真菌性ニキビができやすい場合は注意",
    "ko": "진균성 여드름 경향 피부는 주의",
    "zh": "易真菌性痘痘者谨慎使用"
  },
  "Dry, sensitive, rosacea-prone skin": {
    "de": "Trockene, empfindliche, zu Rosazea neigende Haut",
    "fr": "Peau sèche, sensible ou sujette à la rosacée",
    "ru": "Сухая, чувствительная кожа со склонностью к розацеа",
    "ar": "البشرة الجافة والحساسة والمعرضة للوردية",
    "ja": "乾燥・敏感・酒さが起きやすい肌",
    "ko": "건조하고 민감하며 주사 경향인 피부",
    "zh": "干燥、敏感、易玫瑰痤疮肤质"
  },
  "Severely wounded/compromised skin": {
    "de": "Stark verletzte oder geschädigte Haut",
    "fr": "Peau gravement lésée ou fragilisée",
    "ru": "Сильно повреждённая кожа",
    "ar": "البشرة المصابة بجروح شديدة أو المتضررة",
    "ja": "大きな傷・損傷のある肌",
    "ko": "심하게 상처 나거나 손상된 피부",
    "zh": "严重破损或受损肌肤"
  },
  "Aloe vera allergy (rare)": {
    "de": "Aloe-vera-Allergie, selten",
    "fr": "Allergie à l’aloe vera, rare",
    "ru": "Аллергия на алоэ вера, редко",
    "ar": "حساسية الألوفيرا، نادرة",
    "ja": "アロエベラアレルギー（まれ）",
    "ko": "알로에 알레르기(드묾)",
    "zh": "芦荟过敏（罕见）"
  },
  "Very dry skin (can be drying)": {
    "de": "Sehr trockene Haut: kann austrocknen",
    "fr": "Peau très sèche : peut dessécher",
    "ru": "Очень сухая кожа: может сушить",
    "ar": "البشرة شديدة الجفاف: قد يسبب الجفاف",
    "ja": "非常に乾燥した肌（乾燥を招く場合）",
    "ko": "매우 건조한 피부는 건조함 유발 가능",
    "zh": "极干燥肌肤（可能使之更干）"
  },
  "Highly oily, acne prone skin (due to texture)": {
    "de": "Sehr fettige, zu Akne neigende Haut wegen der Textur",
    "fr": "Peau très grasse et acnéique en raison de la texture",
    "ru": "Очень жирная, склонная к акне кожа из-за текстуры",
    "ar": "البشرة شديدة الدهنية والمعرضة للحبوب بسبب القوام",
    "ja": "質感が重いため、皮脂が多くニキビができやすい肌",
    "ko": "제형 특성상 매우 지성이고 여드름 경향인 피부",
    "zh": "因质地原因，极油及易长痘肤质"
  },
  "Oily, comedone and fungal acne prone skin": {
    "de": "Fettige Haut mit Neigung zu Komedonen und Pilzakne",
    "fr": "Peau grasse sujette aux comédons et à l’acné fongique",
    "ru": "Жирная кожа со склонностью к комедонам и грибковому акне",
    "ar": "البشرة الدهنية والمعرضة للكوميدونات والحبوب الفطرية",
    "ja": "脂性でコメドや真菌性ニキビができやすい肌",
    "ko": "지성, 면포 및 진균성 여드름 경향 피부",
    "zh": "油性、易粉刺及真菌性痘痘肤质"
  },
  "Anyone without a specific allergy": {
    "de": "Alle ohne spezifische Allergie",
    "fr": "Toute personne sans allergie spécifique",
    "ru": "Все без специфической аллергии",
    "ar": "من لا يعاني حساسية محددة",
    "ja": "特定のアレルギーがない方",
    "ko": "특정 알레르기가 없는 사람",
    "zh": "无特定过敏者"
  },
  "People with easily clogged pores (sometimes)": {
    "de": "Bei leicht verstopfenden Poren, teilweise",
    "fr": "Pores qui se bouchent facilement, parfois",
    "ru": "Иногда при легко забивающихся порах",
    "ar": "أصحاب المسام التي تنسد بسهولة أحيانًا",
    "ja": "毛穴が詰まりやすい方（場合による）",
    "ko": "모공이 쉽게 막히는 사람(일부)",
    "zh": "易堵塞毛孔者（部分情况）"
  },
  "Those with dust mite allergies (cross-reactivity)": {
    "de": "Hausstaubmilbenallergie: Kreuzreaktion möglich",
    "fr": "Allergie aux acariens : réaction croisée possible",
    "ru": "Аллергия на пылевых клещей: перекрёстная реакция",
    "ar": "حساسية عث الغبار: تفاعل متصالب",
    "ja": "ダニアレルギーのある方（交差反応）",
    "ko": "집먼지진드기 알레르기(교차 반응)",
    "zh": "尘螨过敏者（交叉反应）"
  },
  "Sensitive, dry, rosacea-prone skin": {
    "de": "Empfindliche, trockene, zu Rosazea neigende Haut",
    "fr": "Peau sensible, sèche et sujette à la rosacée",
    "ru": "Чувствительная, сухая кожа со склонностью к розацеа",
    "ar": "البشرة الحساسة والجافة والمعرضة للوردية",
    "ja": "敏感・乾燥・酒さが起きやすい肌",
    "ko": "민감하고 건조하며 주사 경향인 피부",
    "zh": "敏感、干燥、易玫瑰痤疮肤质"
  },
  "No known side effects": {
    "de": "Keine bekannten Nebenwirkungen",
    "fr": "Aucun effet indésirable connu",
    "ru": "Известных побочных эффектов нет",
    "ar": "لا آثار جانبية معروفة",
    "ja": "既知の副作用なし",
    "ko": "알려진 부작용 없음",
    "zh": "无已知副作用"
  },
  "Very sensitive skin should patch test": {
    "de": "Sehr empfindliche Haut: Verträglichkeitstest durchführen",
    "fr": "Peau très sensible : faire un test localisé",
    "ru": "Очень чувствительная кожа: проведите пробу",
    "ar": "البشرة شديدة الحساسية تحتاج اختبار رقعة",
    "ja": "非常に敏感な肌はパッチテストを",
    "ko": "매우 민감한 피부는 패치 테스트 필요",
    "zh": "极敏感肌肤应先局部测试"
  },
  "Those allergic to bee products": {
    "de": "Allergie gegen Bienenprodukte",
    "fr": "Allergie aux produits de la ruche",
    "ru": "Аллергия на продукты пчеловодства",
    "ar": "حساسية منتجات النحل",
    "ja": "ハチ由来製品にアレルギーのある方",
    "ko": "벌 유래 제품 알레르기",
    "zh": "蜂产品过敏者"
  },
  "Those prone to fungal acne (Malassezia)": {
    "de": "Neigung zu Pilzakne durch Malassezia",
    "fr": "Tendance à l’acné fongique, Malassezia",
    "ru": "Склонность к грибковому акне, Malassezia",
    "ar": "المعرضون للحبوب الفطرية بسبب المالاسيزيا",
    "ja": "真菌性ニキビ（マラセチア）ができやすい方",
    "ko": "진균성 여드름(말라세지아) 경향 피부",
    "zh": "易真菌性痘痘者（马拉色菌）"
  },
  "None": {
    "de": "Keine",
    "fr": "Aucun",
    "ru": "Нет",
    "ar": "لا يوجد",
    "ja": "なし",
    "ko": "없음",
    "zh": "无"
  },
  "Those with birch pollen allergy should be careful": {
    "de": "Bei Birkenpollenallergie vorsichtig verwenden",
    "fr": "Prudence en cas d’allergie au pollen de bouleau",
    "ru": "Осторожно при аллергии на пыльцу берёзы",
    "ar": "الحذر عند حساسية لقاح البتولا",
    "ja": "シラカバ花粉アレルギーのある方は注意",
    "ko": "자작나무 꽃가루 알레르기가 있으면 주의",
    "zh": "桦树花粉过敏者需谨慎"
  },
  "Fungal acne prone skin": {
    "de": "Zu Pilzakne neigende Haut",
    "fr": "Peau sujette à l’acné fongique",
    "ru": "Кожа со склонностью к грибковому акне",
    "ar": "البشرة المعرضة للحبوب الفطرية",
    "ja": "真菌性ニキビができやすい肌",
    "ko": "진균성 여드름 경향 피부",
    "zh": "易真菌性痘痘肤质"
  },
  "Alone in dry climates (draws moisture away from skin)": {
    "de": "Allein in trockenem Klima: entzieht Hautfeuchtigkeit",
    "fr": "Seul en climat sec : attire l’eau hors de la peau",
    "ru": "Отдельно в сухом климате: вытягивает влагу из кожи",
    "ar": "منفردًا في مناخ جاف: يسحب رطوبة البشرة",
    "ja": "乾燥した気候で単独使用（肌の水分を奪う）",
    "ko": "건조한 기후에서 단독 사용 시 피부 수분 손실",
    "zh": "干燥气候中单独使用（带走肌肤水分）"
  },
  "Pure Vitamin C in high doses (redness risk)": {
    "de": "Hoch dosiertes reines Vitamin C: Rötungsrisiko",
    "fr": "Vitamine C pure fortement dosée : risque de rougeur",
    "ru": "Высокие дозы чистого витамина C: риск красноты",
    "ar": "فيتامين سي النقي بجرعة عالية: خطر الاحمرار",
    "ja": "高濃度の純粋ビタミンC（赤みのリスク）",
    "ko": "고농도 순수 비타민 C(붉은기 위험)",
    "zh": "高用量纯维生素C（泛红风险）"
  },
  "Using with strong AHA/BHA or Retinol in same routine may cause sensitivity": {
    "de": "Starke AHA/BHA oder Retinol in derselben Routine können reizen",
    "fr": "Avec AHA/BHA forts ou rétinol dans la même routine : risque de sensibilité",
    "ru": "Сильные AHA/BHA или ретинол в одном уходе могут повысить чувствительность",
    "ar": "أحماض قوية أو ريتينول في نفس الروتين قد تسبب الحساسية",
    "ja": "同じケアで強いAHA/BHAやレチノールを併用すると刺激の可能性",
    "ko": "같은 루틴에서 강한 AHA/BHA 또는 레티놀 병용 시 민감해질 수 있음",
    "zh": "同一护理中搭配强AHA/BHA或视黄醇可能引发敏感"
  },
  "AHA/BHA acids": {
    "de": "AHA/BHA-Säuren",
    "fr": "Acides AHA/BHA",
    "ru": "Кислоты AHA/BHA",
    "ar": "أحماض AHA/BHA",
    "ja": "AHA/BHA酸",
    "ko": "AHA/BHA 산",
    "zh": "AHA/BHA酸"
  },
  "Vitamin C (same routine)": {
    "de": "Vitamin C in derselben Routine",
    "fr": "Vitamine C dans la même routine",
    "ru": "Витамин C в одном уходе",
    "ar": "فيتامين سي في نفس الروتين",
    "ja": "ビタミンC（同じケア内）",
    "ko": "비타민 C(동일 루틴)",
    "zh": "维生素C（同一护理步骤）"
  },
  "Other retinoids": {
    "de": "Andere Retinoide",
    "fr": "Autres rétinoïdes",
    "ru": "Другие ретиноиды",
    "ar": "ريتينويدات أخرى",
    "ja": "他のレチノイド",
    "ko": "다른 레티노이드",
    "zh": "其他类维生素A成分"
  },
  "Retinol (same night)": {
    "de": "Retinol am selben Abend",
    "fr": "Rétinol le même soir",
    "ru": "Ретинол в тот же вечер",
    "ar": "الريتينول في نفس الليلة",
    "ja": "レチノール（同じ夜）",
    "ko": "레티놀(같은 날 저녁)",
    "zh": "视黄醇（同一晚）"
  },
  "Other strong acids": {
    "de": "Andere starke Säuren",
    "fr": "Autres acides forts",
    "ru": "Другие сильные кислоты",
    "ar": "أحماض قوية أخرى",
    "ja": "他の強い酸",
    "ko": "다른 강한 산",
    "zh": "其他强酸"
  },
  "Other AHA/BHA": {
    "de": "Andere AHA/BHA",
    "fr": "Autres AHA/BHA",
    "ru": "Другие AHA/BHA",
    "ar": "أحماض AHA/BHA أخرى",
    "ja": "他のAHA/BHA",
    "ko": "다른 AHA/BHA",
    "zh": "其他AHA/BHA"
  },
  "Niacinamide (high dose simultaneously)": {
    "de": "Niacinamid gleichzeitig in hoher Dosis",
    "fr": "Niacinamide à forte dose en même temps",
    "ru": "Ниацинамид одновременно в высокой дозе",
    "ar": "نياسيناميد بجرعة عالية بالتزامن",
    "ja": "ナイアシンアミド（高濃度で同時使用）",
    "ko": "나이아신아마이드(고농도 동시 사용)",
    "zh": "烟酰胺（同时高用量）"
  },
  "No negative interactions": {
    "de": "Keine negativen Wechselwirkungen",
    "fr": "Aucune interaction négative",
    "ru": "Негативных взаимодействий нет",
    "ar": "لا تفاعلات سلبية",
    "ja": "悪い相互作用なし",
    "ko": "부정적 상호작용 없음",
    "zh": "无不良相互作用"
  },
  "No specific negative interactions": {
    "de": "Keine spezifischen negativen Wechselwirkungen",
    "fr": "Aucune interaction négative particulière",
    "ru": "Особых негативных взаимодействий нет",
    "ar": "لا تفاعلات سلبية محددة",
    "ja": "特定の悪い相互作用なし",
    "ko": "특별한 부정적 상호작용 없음",
    "zh": "无特定不良相互作用"
  },
  "AHA/BHA (simultaneously)": {
    "de": "AHA/BHA gleichzeitig",
    "fr": "AHA/BHA simultanément",
    "ru": "AHA/BHA одновременно",
    "ar": "AHA/BHA بالتزامن",
    "ja": "AHA/BHA（同時使用）",
    "ko": "AHA/BHA(동시 사용)",
    "zh": "AHA/BHA（同时使用）"
  },
  "High dose pure use may cause acne": {
    "de": "Reine Anwendung in hoher Dosis kann Akne verursachen",
    "fr": "Pur à forte dose peut provoquer de l’acné",
    "ru": "В чистом виде в высокой дозе может вызвать акне",
    "ar": "الاستخدام النقي بجرعة عالية قد يسبب الحبوب",
    "ja": "高用量の原液使用でニキビの可能性",
    "ko": "고용량 원액 사용 시 여드름 유발 가능",
    "zh": "高用量纯品可能致痘"
  },
  "May be heavy if combined with comedogenics": {
    "de": "Mit komedogenen Stoffen möglicherweise zu reichhaltig",
    "fr": "Peut être trop riche avec des ingrédients comédogènes",
    "ru": "С комедогенными компонентами может быть тяжёлым",
    "ar": "قد يكون ثقيلًا مع مكونات تسد المسام",
    "ja": "コメドを生じやすい成分との併用では重くなる可能性",
    "ko": "모공을 막는 성분과 함께 사용하면 무거울 수 있음",
    "zh": "搭配易致粉刺成分可能过于厚重"
  },
  "Generally hypoallergenic": {
    "de": "Im Allgemeinen hypoallergen",
    "fr": "Généralement hypoallergénique",
    "ru": "Обычно гипоаллергенно",
    "ar": "عادة قليل التحسس",
    "ja": "一般に低アレルギー性",
    "ko": "일반적으로 저자극성",
    "zh": "通常低致敏"
  },
  "Multiple silicone products (causes pilling)": {
    "de": "Mehrere Silikonprodukte: kann Krümeln verursachen",
    "fr": "Plusieurs produits siliconés : risque de peluchage",
    "ru": "Несколько силиконовых средств: скатывание",
    "ar": "منتجات سيليكون متعددة: تسبب تكتلًا",
    "ja": "複数のシリコーン製品（モロモロの原因）",
    "ko": "여러 실리콘 제품(밀림 발생)",
    "zh": "多种硅酮产品（可能搓泥）"
  },
  "Combining with active acids locally may irritate": {
    "de": "Lokal mit aktiven Säuren kombiniert möglicherweise reizend",
    "fr": "Avec des acides actifs localement : risque d’irritation",
    "ru": "Локальное сочетание с активными кислотами может раздражать",
    "ar": "الجمع موضعيًا مع الأحماض الفعالة قد يهيج",
    "ja": "局所で活性酸と併用すると刺激の可能性",
    "ko": "활성 산과 국소 병용 시 자극 가능",
    "zh": "局部搭配活性酸可能刺激"
  },
  "High concentration AHA/BHA (may decrease efficacy)": {
    "de": "Hoch konzentrierte AHA/BHA können die Wirkung mindern",
    "fr": "AHA/BHA concentrés : efficacité potentiellement réduite",
    "ru": "Высокие концентрации AHA/BHA могут снизить эффективность",
    "ar": "AHA/BHA بتركيز عالٍ قد تقلل الفعالية",
    "ja": "高濃度AHA/BHA（効果低下の可能性）",
    "ko": "고농도 AHA/BHA(효과 감소 가능)",
    "zh": "高浓度AHA/BHA（可能降低功效）"
  },
  "Fungal acne may be triggered": {
    "de": "Kann Pilzakne auslösen",
    "fr": "Peut déclencher de l’acné fongique",
    "ru": "Может спровоцировать грибковое акне",
    "ar": "قد يحفز الحبوب الفطرية",
    "ja": "真菌性ニキビを誘発する可能性",
    "ko": "진균성 여드름 유발 가능",
    "zh": "可能诱发真菌性痘痘"
  },
  "Use caution with high acids in same routine": {
    "de": "Vorsicht bei starken Säuren in derselben Routine",
    "fr": "Prudence avec des acides forts dans la même routine",
    "ru": "Осторожно с сильными кислотами в одном уходе",
    "ar": "الحذر مع الأحماض القوية في نفس الروتين",
    "ja": "同じケアで強い酸を使う場合は注意",
    "ko": "같은 루틴에서 강한 산 사용 시 주의",
    "zh": "同一护理中使用强酸需谨慎"
  },
  "Niacinamide (different time)": {
    "de": "Niacinamid zu anderer Zeit",
    "fr": "Niacinamide à un autre moment",
    "ru": "Ниацинамид в другое время",
    "ar": "نياسيناميد بوقت مختلف",
    "ja": "ナイアシンアミド（別の時間）",
    "ko": "나이아신아마이드(다른 시간)",
    "zh": "烟酰胺（不同时间）"
  },
  "Heavy moisturizer": {
    "de": "Reichhaltige Feuchtigkeitspflege",
    "fr": "Hydratant riche",
    "ru": "Насыщенный увлажняющий крем",
    "ar": "مرطب غني",
    "ja": "濃厚な保湿剤",
    "ko": "풍부한 보습제",
    "zh": "丰润保湿霜"
  },
  "Works synergistically with other preservatives": {
    "de": "Wirkt synergistisch mit anderen Konservierungsmitteln",
    "fr": "Agit en synergie avec d’autres conservateurs",
    "ru": "Синергия с другими консервантами",
    "ar": "يعمل بتآزر مع مواد حافظة أخرى",
    "ja": "他の防腐成分と相乗的に働く",
    "ko": "다른 보존 성분과 상승 작용",
    "zh": "与其他防腐成分协同作用"
  },
  "Hyaluronic Acid (on top of it)": {
    "de": "Hyaluronsäure darunter auftragen",
    "fr": "À appliquer sur l’acide hyaluronique",
    "ru": "Поверх гиалуроновой кислоты",
    "ar": "فوق حمض الهيالورونيك",
    "ja": "ヒアルロン酸の上に",
    "ko": "히알루론산 위에",
    "zh": "在透明质酸之上"
  },
  "Salicylic Acid (different times)": {
    "de": "Salicylsäure zu anderen Zeiten",
    "fr": "Acide salicylique à d’autres moments",
    "ru": "Салициловая кислота в другое время",
    "ar": "حمض الساليسيليك بوقت مختلف",
    "ja": "サリチル酸（別の時間）",
    "ko": "살리실산(다른 시간)",
    "zh": "水杨酸（不同时间）"
  }
};
const langs=['de','fr','ru','ar','ja','ko','zh'];
function translate(text,lang) {
  if (labels[text]?.[lang]) return labels[text][lang];
  const aliases={'Ceramides':'Ceramides','Vitamin E':'Vitamin E (Tocopherol)','Tea Tree':'Tea Tree Oil','Mugwort':'Artemisia Princeps Extract','Snail Mucin':'Snail Secretion Filtrate','Ginseng':'Panax Ginseng Root Extract'};
  const name=aliases[text] || text;
  const ingredient=ENCYCLOPEDIA.ingredients.find(i=>i.name===name);
  // Standard ingredient/INCI names and abbreviations remain intact.
  return ingredient?.name_localized?.[lang] || text;
}
for (const ingredient of ENCYCLOPEDIA.ingredients) {
  for (const field of ['goodFor','whoShouldNotUse','dontCombine','bestWith']) {
    if (!Array.isArray(ingredient[field]?.en)) continue;
    for (const lang of langs) {
      if (!ingredient[field][lang]) ingredient[field][lang]=ingredient[field].en.map(s=>translate(s,lang));
    }
  }
}
})();
