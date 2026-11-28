// ===== ROUTINE BUILDER MODULE =====
const ROUTINE = {
  // Generate routine based on skin type or user placed products
  generate(skinProfile) {
    if (!skinProfile) return this._generateBasicRoutine({ primaryType: 'normal', concerns: [] });

    const frequency = skinProfile.frequency || 'regularly';
    const isBasic = frequency === 'never' || frequency === 'rarely' || skinProfile.isBasic === true;
    const customRoutine = skinProfile.customRoutine;
    const products = skinProfile.products || [];
    
    // 1. If basic routine is selected or user does not do regular care
    if (isBasic) {
      return this._generateBasicRoutine(skinProfile);
    }

    const hasCustomDays = customRoutine && customRoutine.days && Object.values(customRoutine.days).some(d => (d && ((d.am && d.am.length > 0) || (d.pm && d.pm.length > 0))));
    const hasCustomSlots = customRoutine && (
      (customRoutine.morning && customRoutine.morning.length > 0) ||
      (customRoutine.evening && customRoutine.evening.length > 0) ||
      (customRoutine.weekly && customRoutine.weekly.length > 0)
    );

    // 2. If user does regular care and has custom placed products in their routine (7-day or slots)
    if (hasCustomDays || hasCustomSlots) {
      return this._generateFromCustomPlacedRoutine(skinProfile);
    }

    // 3. If user does regular care with product names list (legacy fallback)
    if (products.length > 0) {
      return this._generateFromProducts(skinProfile);
    }

    // 4. Default fallback: Basic Routine
    return this._generateBasicRoutine(skinProfile);
  },

  _sortOptionsByBudget(options, budget = 'both') {
    return [];
  },

  _getCategoryIcon(category) {
    const icons = {
      cleanser: '🧴',
      water_cleanser: '🧴',
      oil_cleanser: '🫧',
      toner: '💧',
      serum: '✨',
      vitc: '🍊',
      retinol: '🔬',
      niacinamide: '✨',
      exfoliant: '🧪',
      moisturizer: '🧊',
      spf: '☀️',
      mask: '🧖‍♀️',
      eye_cream: '👁️',
      other: '📦'
    };
    return icons[category] || '✨';
  },

  _getCategoryTitle(category) {
    const t = (k, def) => (typeof I18N !== 'undefined' ? (I18N.t(k) || def) : def);
    const titles = {
      cleanser: t('stepCleanser', 'Temizleyici'),
      water_cleanser: t('stepWaterCleanser', 'Su Bazlı Temizleyici'),
      oil_cleanser: t('stepOilCleanser', 'Yağ Bazlı Temizleyici'),
      toner: t('stepToner', 'Tonik'),
      serum: t('stepSerum', 'Serum'),
      vitc: t('stepVitaminC', 'C Vitamini'),
      retinol: t('stepRetinol', 'Retinol'),
      niacinamide: t('stepNiacinamide', 'Niasinamid'),
      exfoliant: t('stepExfoliant', 'Peeling / Asit'),
      moisturizer: t('stepMoisturizer', 'Nemlendirici'),
      spf: t('stepSPF', 'Güneş Kremi'),
      mask: t('stepMask', 'Maske'),
      eye_cream: t('stepEyeCream', 'Göz Çevresi Kremi'),
      other: t('categoryOther', 'Bakım Ürünü')
    };
    return titles[category] || t('stepTreatment', 'Bakım Adımı');
  },

  _getRecommendedBasicProducts(type) {
    return {};
  },

  getStepDetailedInfo(category, skinType = 'normal', slot = 'am', productName = '') {
    // Use the existing, fully localized routine guidance instead of showing Turkish in other languages.
    if (typeof I18N !== 'undefined' && !['tr', 'en'].includes(I18N.currentLang)) {
      const type = skinType === 'dehydrated' ? 'dry' : (skinType || 'normal');
      const suffix = {dry:'Dry',oily:'Oily',combination:'Combo',sensitive:'Sensitive',acne:'Acne',normal:'Normal'}[type] || 'Normal';
      const keys = {
        cleanser:'descCleanser'+suffix, water_cleanser:slot==='pm'?'descDoubleCleanse2':'descCleanser'+suffix,
        oil_cleanser:'descOilOrMicellar', moisturizer:'descMoisturizer'+suffix, spf:'descSPFStep',
        toner:'descHydratingToner', serum:'descHASerum', vitc:'descVitaminC', niacinamide:'descNiacinamideSerum',
        retinol:'descRetinol', exfoliant:'descExfoliant', mask:'descMask', eye_cream:'followProductInstructions', other:'followProductInstructions'
      };
      const purpose = I18N.t(keys[category] || 'followProductInstructions');
      const skinTypeReason = SKINQUIZ.getTypeDesc(type, I18N.currentLang);
      const howToApply = I18N.t(category==='spf'?'descSPFGuidance':'followProductInstructions');
      const warningOrTip = I18N.t(category==='retinol'?'retinolPrecaution':'tipPatchTest') + ' ' + I18N.t('tipSunscreen');
      return {purpose,skinTypeReason,howToApply,warningOrTip,desc:purpose+' '+skinTypeReason};
    }
    const isEn = typeof I18N !== 'undefined' && I18N.currentLang === 'en';
    const normType = (skinType || 'normal').toLowerCase();
    const cleanType = (normType === 'dehydrated') ? 'dry' : normType;
    const lowerProd = (productName || '').toLowerCase();

    const data = {
      cleanser: {
        am: {
          purpose: isEn
            ? "Gently purifies overnight sweat, dead cells, and pillow dust, preparing your skin for the day and enhancing absorption of subsequent products."
            : "Gece boyunca cilt yüzeyinde biriken ter, ölü hücreler ve yastıktan geçen toz kalıntılarını nazikçe arındırarak cildi güne hazırlar; ardından uygulanacak nemlendirici ve güneş koruyucunun emilimini kolaylaştırır.",
          skinTypeReasons: {
            dry: isEn
              ? "Dry skin produces very few natural lipids overnight. Using harsh foaming cleansers in the morning strips fragile moisture barriers, causing tightness and flaking. Rinsing with lukewarm water alone or using a non-foaming gentle cream/lotion cleanser is ideal."
              : "Kuru ciltler gece boyunca çok az doğal lipid üretir. Sabahları sert veya köpüren temizleyiciler kullanmak cildin zaten sınırlı olan nem bariyerini zedeleyebilir, gerginlik ve pullanma yaratabilir. Bu nedenle kuru ciltler sabah kalktığında cildini sadece ılık suyla durulayabilir ya da ihtiyaç duyarsa köpüksüz, losyon veya krem yapıda nazik bir temizleyici tercih etmelidir.",
            oily: isEn
              ? "Oily skin actively produces excess sebum overnight and wakes up with a noticeable oily film. Water alone cannot dissolve this sebum layer. Using a gentle water-based cleansing gel or foam in the morning is essential to prevent clogged pores, blackheads, and daytime shine."
              : "Yağlı ciltler uyku sırasında bile aktif olarak sebum üretmeye devam eder. Sabah uyandığınızda gözeneklerde biriken belirgin bir yağ tabakası ve parlama oluşur; sadece suyla durulamak bu yağ tabakasını çözmeye yetmez. Gözeneklerin tıkanmasını, siyah nokta ve sivilce oluşumunu engellemek için sabahları hafif su bazlı bir yüz yıkama jeli veya arındırıcı köpük kullanılması şarttır.",
            combination: isEn
              ? "In combination skin, the T-zone produces oil overnight while cheeks remain normal or dry. A balancing, gentle gel cleanser purifies T-zone oiliness without drying out cheek areas."
              : "Karma ciltlerde T bölgesi (alın, burun, çene) gece boyu sebum üretirken yanaklar kuru veya normal kalır. Sabahları T bölgesindeki parlamayı arındıran ama yanakları germeyen dengeli, nazik bir temizleme jeli veya hafif köpük iki bölge arasındaki dengeyi sağlar.",
            sensitive: isEn
              ? "Sensitive skin barriers react easily. In the morning, rinsing with just lukewarm water or using a fragrance-free, sulfate-free soothing cleansing lotion prevents irritation and redness."
              : "Hassas cilt bariyeri kolayca kızarır ve tahriş olur. Sabahları cildi gereksiz sürfaktanlarla yormamak için tercihen sadece ılık su ile durulamalı ya da parfümsüz, sülfatsız, yatıştırıcı içeriğe sahip ultra nazik bir temizleme losyonu kullanılmalıdır.",
            acne: isEn
              ? "Overnight sebum and dead cell buildup clog pore openings, creating ideal conditions for acne bacteria. A gentle purifying cleanser with BHA or tea tree in the morning keeps pores clear and prevents new breakouts."
              : "Gece boyu biriken fazla sebum ve ölü hücreler gözenek kanalını tıkayarak akne bakterilerinin çoğalmasına zemin hazırlar. Sabahları salisilik asit (BHA) veya çay ağacı içeren arındırıcı bir temizleme jeli kullanmak gün boyu yeni akne oluşumunu önler.",
            normal: isEn
              ? "Normal skin maintains healthy oil-moisture equilibrium. Rinsing with lukewarm water or a gentle, neutral pH cleanser refreshes skin without disrupting its natural balance."
              : "Normal ciltlerin nem ve yağ seviyesi dengelidir. Gece salgılanan hafif teri ve kalıntıları nazik, nötr pH'lı bir temizleyiciyle veya sadece ılık suyla arındırarak cildi güne canlı başlatmak yeterlidir."
          },
          warningOrTip: isEn
            ? "⚠️ Warning & Tip: Squeaky-clean feeling is NOT clean skin—it is the sound of a destroyed acid mantle! If your skin feels tight after washing, your cleanser is too harsh. Choose sulfate-free (SLS/SLES-free), low-pH gentle cleansers."
            : "⚠️ Önemli Uyarı: Cildin yıkandıktan sonra 'gıcır gıcır' olması temizlik değil, cildin asit mantosunun ve koruyucu bariyerinin soyulduğunun işaretidir! Yıkama sonrası gerginlik hissediyorsanız temizleyiciniz çok serttir; SLS/SLES içermeyen, sülfatsız ve düşük pH'lı nazik ürünleri tercih edin.",
          howToApply: isEn
            ? "Wet face with lukewarm water. Lather a pea-sized amount, massage gently for 30-45 seconds, and rinse thoroughly."
            : "Ilık suyla yüzünüzü ıslatın. Bezelye büyüklüğünde ürünü köpürterek 30-45 saniye nazikçe dairesel masaj yapın ve bol suyla durulayın."
        },
        pm: {
          purpose: isEn
            ? "Step 2 of double cleansing (or evening water cleanse). Cleanses sweat, environmental pollutants, and residues dissolved by oil cleansers while preserving physiological pH (5.5)."
            : "Çift aşamalı temizliğin 2. adımıdır (veya akşam su bazlı temizliği). Gün boyu biriken hava kirliliği partiküllerini, teri ve yağ bazlı temizleyicinin erittiği kalıntıları cildin doğal pH dengesini koruyarak derinlemesine temizler.",
          skinTypeReasons: {
            dry: isEn
              ? "Low-pH cream or hydrating foam cleansers packed with hyaluronic acid or glycerin prevent post-wash tightness and barrier compromise."
              : "Akşam temizliğinde cildi soymamak için sülfatsız, hyaluronik asit veya gliserin içerikli düşük pH'lı nemlendirici krem/köpük temizleyiciler bariyeri korur.",
            oily: isEn
              ? "Purifying foam or salicylic acid gels penetrate deep into pores, washing away heavy daily sebum and pollutants to stop pore congestion."
              : "Gün boyu üretilen yoğun sebumu ve gözeneklerde kalan kirleri derinlemesine temizlemek için salisilik asit veya çinko destekli arındırıcı jel temizleyiciler gözenek tıkanmasını sıfırlar.",
            combination: isEn
              ? "A gentle foaming wash clears T-zone sebum while preserving barrier hydration on delicate cheeks."
              : "T bölgesindeki parlamayı arındırırken yanakların nemini koruyan dengeleyici formüller gece bakımına pürüzsüz zemin hazırlar.",
            sensitive: isEn
              ? "Sulfate-free, fragrance-free soothing washes cleanse thoroughly without provoking burning, redness, or dryness."
              : "Alkol, sülfat ve sert koku içermeyen ultra yatıştırıcı formüller kızarıklık ve batma hissi yaratmadan cildi arındırır.",
            acne: isEn
              ? "Cleanses deep impurities and acne bacteria, ensuring skin breathes freely and can renew itself overnight."
              : "Gözenek içindeki bakteri ve birikintileri temizleyerek gece boyunca cildin nefes almasını ve yenilenmesini sağlar.",
            normal: isEn
              ? "Leaves skin pristine and relaxed after daily stress without disturbing its natural protective barrier."
              : "Cildin doğal koruyucu tabakasına zarar vermeden ferah ve arınmış bir his bırakır."
          },
          warningOrTip: isEn
            ? "⚠️ pH & Temperature Tip: Traditional bar soaps have high alkaline pH (9-10) which kills beneficial skin flora and invites acne bacteria. Stick to skin-identical pH 5.5 cleansers and wash with lukewarm water (hot water dilates capillaries and worsens redness)."
            : "⚠️ pH ve Sıcaklık Uyarısı: Geleneksel alkali sabunlar (pH 9-10) cildin koruyucu mikroflorasını yok eder ve sivilce bakterilerine davetiye çıkarır. Daima ciltle uyumlu pH 5.5 temizleyiciler kullanın. Asla sıcak suyla yıkamayın; sıcak su kılcal damarları genişleterek kızarıklığı ve kuruluğu artırır.",
          howToApply: isEn
            ? "Apply to damp skin, massage gently for 45-60 seconds, and rinse completely with lukewarm water."
            : "Nemli cilde 45-60 saniye boyunca nazik dairesel hareketlerle masaj yapın ve ılık suyla tamamen durulayın."
        }
      },
      oil_cleanser: {
        all: {
          purpose: isEn
            ? "Step 1 of double cleansing. Following the 'like dissolves like' principle, it melts away waterproof sunscreen, long-wear makeup, oxidized sebum, and environmental smog without stripping the skin."
            : "Çift aşamalı temizliğin 1. adımıdır. 'Benzer benzeri çözer' ilkesiyle suya dayanıklı güneş kremini, makyajı, gözenek diplerine yerleşen oksitlenmiş sebumu ve çevre kirliliğini cildi yıpratmadan eritip söker.",
          skinTypeReasons: {
            dry: isEn
              ? "Unlike harsh wipes or foaming soaps, cleansing oils protect your natural lipids. Makeup and SPF dissolve effortlessly without abrasive rubbing or post-wash tightness."
              : "Klasik temizleyicilerin kurutucu etkisinin aksine, temizleme yağı cildin doğal lipid tabakasını korur. Makyaj ve güneş koruyucuyu pamukla çekiştirmeden ve cildi soymadan erittiği için temizlik sonrası gerginlik ve pullanma yapmaz.",
            oily: isEn
              ? "Sebum is an oil-based secretion; water cleansers alone cannot dissolve hardened sebum deep in pores. A lightweight cleansing oil attracts and dissolves blackheads and sebum without clogging, actually regulating excessive oiliness."
              : "Sebum yağ bazlı bir salgıdır ve su bazlı temizleyiciler gözenek içine işlemiş katılaşmış yağı tek başına çözemez. Temizleme yağı gözeneklerdeki siyah noktaları ve sebumu mıknatıs gibi çekerek eritir; cildi yağlandırmaz, aksine sebum dengesini regüle eder.",
            combination: isEn
              ? "Melts stubborn T-zone blackheads and pore blockages while respecting the delicate lipid barrier of the cheeks."
              : "T bölgesindeki inatçı sebum tıkaçlarını ve siyah noktaları çözerken yanakların nem bariyerini zedelemez.",
            sensitive: isEn
              ? "Eliminates friction from cotton pads. Emulsifying botanical oils glide over skin, washing away pollutants without inducing erythema or irritation."
              : "Makyaj ve güneş kremini pamuk sürtünmesi olmadan eriterek kızarıklık ve tahriş riskini ortadan kaldırır.",
            acne: isEn
              ? "Non-comedogenic cleansing oils dissolve sunscreen and excess sebum completely, eliminating the root cause of congested inflammatory breakouts."
              : "Gözenek tıkamayan (non-komedojenik) temizleme yağları gün boyu kullanılan güneş kremi ve sebumu tamamen çözerek akneye neden olan gözenek tıkaçlarını ortadan kaldırır.",
            normal: isEn
              ? "Effortlessly resets daily buildup, leaving the skin barrier completely intact for evening nourishment."
              : "Cilt bariyerini yıpratmadan gün boyu biriken kalıntıları sıfırlar ve gece bakımına hazırlar."
          },
          warningOrTip: isEn
            ? "⚠️ Critical Warning & Micellar Alternative: Cleansing oils do NOT suit everyone! If you suffer from fungal acne (Malassezia folliculitis), closed comedones, or milia, heavy oils can cause clogged bumps. Switch to Micellar Water for Step 1. Remember: Even if micellar water says 'no rinse', surfactants left on skin dehydrate the barrier—ALWAYS rinse with lukewarm water or follow with your water cleanser! For cleansing oils, apply to DRY skin with DRY hands, emulsify with water into a milky fluid, and rinse thoroughly."
            : "⚠️ Kritik Uyarı & Misel Su Alternatifi: Her cilt temizleme yağı ile anlaşamayabilir! Özellikle mantar akneli (Fungal Acne / Malassezia) veya komedona çok meyilli ciltlerde bazı bitkisel yağlar gözenek tıkanıklığı, pütürlenme ve milia yapabilir. Eğer temizleme yağı cildinizde kapalı komedon veya sivilce yapıyorsa, 1. aşama temizliği için **Misel Su (Micellar Water)** tercih edebilirsiniz.\\n\\n⚠️ Misel Su Kuralı: Şişesinde 'durulama gerektirmez' yazsa bile misel sular yüzey aktif madde (sürfaktan) içerir; pamukla silindikten sonra ciltte bırakılırsa bariyeri kurutur ve gözenek tıkayabilir. Ardından mutlaka yüzünüzü ılık suyla durulayın veya 2. aşama su bazlı temizleyicinizle yıkayın!\\n\\n💡 Temizleme Yağı Kuralı: Temizleme yağı KURU ellerle KURU yüze 45 saniye uygulanmalı, ardından eller az suyla ıslatılarak beyaz süt kıvamına (emülsiyon) gelene kadar ovulup bol suyla tamamen akıtılmalıdır.",
          howToApply: isEn
            ? "Dispense 1-2 pumps onto dry hands and massage over dry face for 45 seconds. Add a little warm water to emulsify into a milky texture, then rinse thoroughly."
            : "Kuru ellerle kuru cilde 1-2 pompa uygulayın, 45 saniye nazikçe masaj yapın. Ardından ellerinizi az miktarda ılık suyla ıslatarak ürün süte dönüşene kadar (emülsifiye edin) ovun ve bol suyla durulayın."
        }
      },
      moisturizer: {
        all: {
          purpose: isEn
            ? "Prevents transepidermal water loss (TEWL), locks hydration into cells, boosts nighttime regeneration, and reinforces the stratum corneum shield against environmental aggressors."
            : "Cildin transepidermal su kaybını (TEWL) önler, nemi cilde hapseder, hücresel yenilenmeyi destekler ve cilt bariyerini dış etkenlere karşı koruyan kalkan vazifesi görür.",
          skinTypeReasons: {
            dry: isEn
              ? "Dry skin has an impaired lipid barrier, causing rapid moisture evaporation. Rich formulas with ceramides, hyaluronic acid, squalane, and fatty acids fill microscopic fissures, prevent flaking, and eliminate chronic tightness."
              : "Kuru ciltlerde doğal koruyucu lipid tabakası eksiktir, cilt nemi tutamaz ve çabuk buharlaşır. Seramid, hyaluronik asit, skualen ve lipid zengini yoğun kremler bariyerdeki çatlakları onarır, nemi hapseder, pullanmayı ve gerginliği tamamen yok eder.",
            oily: isEn
              ? "'Oily skin doesn't need moisturizer' is the biggest skincare myth! Sebum (oil) and hydration (water) are entirely different. When oily skin is dehydrated, it panics and produces EVEN MORE SEBUM as a defensive reflex, worsening shine and breakouts. An oil-free, water/gel-based moisturizer restores optimal water levels, calming sebaceous glands and reducing excess oil production."
              : "'Yağlı ciltlerin neme ihtiyacı yoktur' düşüncesi en yaygın cilt bakımı yanılgısıdır! Yağ (sebum) ile nem (su) tamamen farklıdır. Yağlı cilt nemsiz kaldığında kuruluk tehlikesine karşı savunma mekanizması geliştirerek GÖZENEKLERDEN DAHA FAZLA YAĞ SALGILAR ve parlama katlanır. Su bazlı, yağsız (oil-free) ve gözenek tıkamayan hafif jel nemlendiriciler cildin su ihtiyacını doyurarak yağ bezlerini sakinleştirir ve parlamayı azaltır.",
            combination: isEn
              ? "Balanced gel-cream or fluid lotions deliver hydration without suffocating the T-zone while properly quenching thirsty cheeks."
              : "T bölgesini ağırlaştırmadan yanaklardaki kuruluğu gideren losyon veya jel-krem kıvamındaki nemlendiriciler cildin iki farklı bölgesinin nem dengesini eşitler.",
            sensitive: isEn
              ? "A compromised barrier invites irritants and allergens. Hypoallergenic moisturizers infused with Centella, Panthenol, and Ceramides rebuild defense and relieve stinging sensations."
              : "Zayıf veya hasarlı cilt bariyeri kızarıklık, kaşıntı ve yanmaya yol açar. Centella, Pantenol ve Seramid içeren hipoalerjenik nemlendiriciler bariyer kalkanını güçlendirir ve tahrişi yatıştırır.",
            acne: isEn
              ? "Acne treatments and active acids dry out the barrier; a weakened barrier encourages bacterial spread. Non-comedogenic, soothing moisturizers with niacinamide or zinc soothe inflammation without clogging pores."
              : "Kullanılan akne tedavileri ve kurutucu asitler nem bariyerini zayıflatabilir; bariyeri çöken ciltte ise inflamasyon ve sivilceler artar. Gözenek tıkamayan (non-komedojenik), niasinamid veya çinko destekli hafif nemlendiriciler bariyeri onarırken leke ve inflamasyonu yatıştırır.",
            normal: isEn
              ? "Daily balanced hydration preserves optimal skin elasticity, maintains a healthy barrier, and slows premature fine line formation."
              : "Cildin doğal elastikiyetini korumak, erken kırışıklık oluşumunu geciktirmek ve sağlıklı ışıltıyı sürekli kılmak için günlük nemlendirici şarttır."
          },
          warningOrTip: isEn
            ? "⚠️ Dry Skin vs Dehydrated Skin: Dry skin lacks OIL (genetic skin type); dehydrated skin lacks WATER (temporary condition that can affect even the oiliest skin!). If your skin is oily on top but feels tight underneath, it is severely dehydrated. Choose non-comedogenic water-gel textures for oily skin, and ceramide/cholesterol/fatty acid rich creams for dry or damaged barriers."
            : "⚠️ Kuru Cilt vs Nemsiz (Dehidre) Cilt: Kuru cilt genetik olarak yağ/lipid eksikliğidir; dehidre cilt ise su eksikliğidir ve yağlı ciltler de dehidre olabilir! Cildiniz parlıyor ama içeriden geriliyorsa nemsiz kalmış demektir. Yağlı ciltler gözenek tıkamayan su-jel kıvamları seçmeli; kuru ve hasarlı ciltler seramid, kolesterol ve yağ asidi içeren bariyer kremlerini tercih etmelidir.",
          howToApply: isEn
            ? "Take a nickel-sized amount and gently press into face and neck using upward strokes."
            : "Fındık büyüklüğünde ürünü yüzünüze ve boynunuza hafif tampon hareketlerle masaj yaparak uygulayın."
        }
      },
      spf: {
        all: {
          purpose: isEn
            ? "Shields against UVA/UVB rays responsible for 80% of premature aging, dark spots, collagen destruction, and DNA damage. The single most crucial anti-aging step."
            : "Cilt yaşlanmasının (%80'inin), lekelerin ve hücresel DNA hasarının ana kaynağı olan UVA/UVB ışınlarına karşı korur. En etkili anti-aging ve leke önleyici adımdır.",
          skinTypeReasons: {
            dry: isEn
              ? "Hydrating, cream-textured sunscreens with ceramides or hyaluronic acid prevent midday flaking and impart a healthy, dewy glow."
              : "Nemlendirici bitişli, seramid veya hyaluronik asit içerikli güneş kremleri pul pul dökülmeyi önler ve ışıltılı, nemli bir bitiş sağlar.",
            oily: isEn
              ? "Matte-finish, oil-free fluid/gel sunscreens provide reliable protection without clogging pores or amplifying daytime shine."
              : "Parlama yapmayan, matlaştırıcı veya fluid kıvamlı filtreler gözenekleri tıkamadan gün boyu hafif ve mat bir koruma sunar; yağlanmayı kontrol altında tutar.",
            combination: isEn
              ? "Lightweight, non-greasy sunscreen lotions provide comfortable coverage that controls T-zone shine while soothing cheeks."
              : "T bölgesini yağlandırmayan ama yanakları germeyen hafif losyon yapılı güneş kremleri gün boyu konfor sağlar.",
            sensitive: isEn
              ? "Mineral (physical) filters featuring Zinc Oxide and Titanium Dioxide sit atop the skin, avoiding stinging or erythema associated with chemical filters."
              : "Kimyasal filtrelere tepki veren reaktif veya rozasealı ciltler için Çinko Oksit ve Titanyum Dioksit içeren mineral filtreler tahriş ve yanmayı önler.",
            acne: isEn
              ? "UV rays darken post-inflammatory acne marks into stubborn stains. Non-comedogenic fluid SPF prevents lasting discoloration."
              : "Güneş ışınları akne izlerini koyulaştırıp kalıcı lekelere dönüştürür. Non-komedojenik hafif SPF kullanımı leke kalmasını engeller.",
            normal: isEn
              ? "Broad-spectrum SPF 50+ safeguards skin against photo-damage and preserves even skin tone."
              : "Geniş spektrumlu SPF 50+ koruması foto-yaşlanmayı durdurur ve ton eşitliğini korur."
          },
          warningOrTip: isEn
            ? "⚠️ Mineral vs Chemical SPF & Evening Double Cleanse: Chemical filters absorb UV and convert it into heat, which can sting rosacea-prone or sensitive eyes. Mineral (Zinc Oxide) filters reflect light like mirrors without creating heat—ideal for reactive skin! Crucial Rule: Sunscreens are water-resistant; rinsing with water alone leaves residues that clog pores. Always double cleanse in the evening (oil/micellar first, water cleanse second)!"
            : "⚠️ Mineral vs Kimyasal Filtre & Akşam Çift Temizlik: Kimyasal filtreler UV ışığını emip ısıya dönüştürür; rozasealı veya göz çevresi hassas ciltlerde batma/yanma yapabilir. Çinko Oksit içeren Mineral (fiziksel) filtreler ise ışığı ayna gibi yansıtır ve cildi ısıtmaz; hassas ciltler için en güvenli seçimdir.\\n\\n⚠️ Kritik Kural: Güneş filtreleri suya dayanıklıdır; akşam tek başına suyla veya hafif köpükle yıkanırsa gözeneklerde birikip kapalı komedon yapar. Güneş kremi sürülen günlerde akşamları mutlaka ilk adımda temizleme yağı veya misel su ile çift aşamalı temizlik yapılmalıdır!",
          howToApply: isEn
            ? "Apply using the two-finger rule (along index and middle fingers) 15-20 minutes before sun exposure. Reapply every 2-3 hours outdoors."
            : "Dışarı çıkmadan 15-20 dakika önce iki parmak kuralıyla (işaret ve orta parmak boyu) yüz ve boyun bölgesine eşitçe uygulayın. Gün içinde tazeleyin."
        }
      },
      toner: {
        all: {
          purpose: isEn
            ? "Restores physiological pH post-cleansing, primes hydration pathways (aquaporins), and amplifies the penetration and efficacy of subsequent treatments."
            : "Temizleme sonrasında cildin pH seviyesini hızla düzenler, su kanallarını (aquaporin) açar ve ardından uygulanacak serum veya kremlerin cilt tarafından 3-4 kat daha iyi emilmesini sağlar.",
          skinTypeReasons: {
            dry: isEn
              ? "Humectant-rich toners with Hyaluronic Acid and Glycerin quench dehydrated cells immediately, relieving post-wash dryness."
              : "Hyaluronik asit, gliserin ve pirinç özü gibi humektanlar cilde yoğun ilk nem tabakasını verir, temizlik sonrası kuruluğu sıfırlar.",
            oily: isEn
              ? "Astringent or mild BHA toners regulate sebum flow, refine pore texture, and eliminate residue without stripping."
              : "Hafif BHA (salisilik asit), çay ağacı veya niasinamid içeren arındırıcı tonikler fazla yağı dengeler, gözenekleri sıkılaştırır ve parlamayı önler.",
            combination: isEn
              ? "Dual-action toners clarify T-zone impurities while delivering immediate soothing hydration to dry zones."
              : "T bölgesinde sebum kontrolü sağlarken yanaklara nem veren çok yönlü dengeleyici tonikler cildin su-yağ oranını eşitler.",
            sensitive: isEn
              ? "Centella, chamomile, and green tea toners calm reactivity, mitigate redness, and prepare skin gently."
              : "Centella, papatya ve yeşil çay ile cildi anında yatıştırır, olası kızarıklığı dindirir.",
            acne: isEn
              ? "Antibacterial, pore-clearing toners sweep away lingering micro-debris and prevent microcomedone development."
              : "Gözenek içindeki mikro kalıntıları temizler, antibakteriyel koruma sağlayarak yeni komedon oluşumunu önler.",
            normal: isEn
              ? "Antioxidant-infused toners refresh, revitalize, and keep the skin barrier resilient."
              : "Antioksidanlarla cildi canlandırır ve hazırlar."
          },
          warningOrTip: isEn
            ? "⚠️ Hydrating Toners vs Exfoliating Acid Toners: Never confuse hydrating toners with acid/exfoliating toners (Glycolic/Salicylic)! Hydrating toners can be used daily AM/PM. Acid toners should only be used 2-3 nights per week and NEVER layered simultaneously with Retinol or Vitamin C. Avoid high-alcohol toners that cause rebound sebum!"
            : "⚠️ Nem Tonikleri vs Asitli Tonikler: Nem tonikleri ile asitli peeling toniklerini (Glikolik/Salisilik asit) birbirine karıştırmayın! Nem tonikleri her gün sabah-akşam serbestçe kullanılır. Asitli tonikler ise haftada en fazla 2-3 gece uygulanmalı ve retinol veya C vitamini ile aynı anda üst üste sürülmemelidir.\\n\\n💡 İpucu: Nem toniklerini pamukla silmek yerine temiz avucunuza döküp cildinize pıt pıt dokunuşlarla ('patting') yedirmek hidrasyonu ikiye katlar ve pamuk sürtünmesini önler.",
          howToApply: isEn
            ? "Pour a few drops into palms and gently pat into face and neck (patting by hand hydrates better than cotton pads)."
            : "Avucunuza birkaç damla döküp hafif tampon hareketlerle yüzünüze ve boynunuza yedirin."
        }
      },
      vitc: {
        all: {
          purpose: isEn
            ? "High-potency antioxidant. Applied in AM, it neutralizes free radicals, boosts photoprotection under SPF, triggers collagen synthesis, and brightens dark marks."
            : "En güçlü antioksidandır. Sabah uygulandığında serbest radikallere ve güneş hasarına karşı koruyucu kalkan oluşturur, kolajen üretimini tetikler ve koyu lekeleri aydınlatır.",
          skinTypeReasons: {
            dry: isEn
              ? "Formulas enriched with Vitamin E and Ferulic Acid deliver luminous radiance while keeping skin moisturized and smooth."
              : "E vitamini ve ferulik asit ile zenginleştirilmiş nemlendirici bazlı formüller kuruluğu önlerken cilde doğal ışıltı verir.",
            oily: isEn
              ? "Water-light Vitamin C prevents lipid peroxidation (blackhead oxidation) and fades post-acne blemishes without greasiness."
              : "Hafif su bazlı formüller sebum oksidasyonunu (siyah nokta oluşumunu) önler, parlama yapmadan cilt tonu eşitsizliklerini ve sivilce lekelerini giderir.",
            combination: isEn
              ? "Evens out uneven pigmentation and dullness across the entire face while feeling weightless on the T-zone."
              : "T bölgesini yağlandırmadan tüm yüzde eşit bir ton aydınlığı ve leke onarımı sağlar.",
            sensitive: isEn
              ? "Gentle derivatives like Sodium Ascorbyl Phosphate or Magnesium Ascorbyl Phosphate brighten effectively without stinging low-pH reactions."
              : "Düşük pH'lı saf C vitamini irritasyon yapabileceğinden, tahriş etmeyen C vitamini türevleri (Sodium Ascorbyl Phosphate) kızarıklık yapmadan lekeleri hedefler.",
            acne: isEn
              ? "Fades stubborn post-inflammatory erythema (PIE/PIH) and stimulates collagen to repair acne-related texture irregularities."
              : "Sivilcelerden sonra kalan kırmızı/kahverengi lekeleri hızla açar ve kolajen senteziyle cilt dokusunu pürüzsüzleştirir.",
            normal: isEn
              ? "Guards against environmental pollution and sustains youthful brightness."
              : "Cildin gençlik ışıltısını ve elastikiyetini korur."
          },
          warningOrTip: isEn
            ? "⚠️ Oxidation & Storage Warning: Pure Vitamin C (L-Ascorbic Acid) oxidizes rapidly upon contact with air and sunlight. If the serum turns dark yellow, amber, or brown, it has oxidized—it is no longer effective and can stain pores (causing blackhead-like marks) and provoke irritation! Keep it in the refrigerator. Always wear SPF over it."
            : "⚠️ Oksidasyon Uyarısı: Saf C vitamini (L-Ascorbic Acid) hava ve ışıkla çabuk oksitlenir. Eğer serumunuz koyu kehribar veya kahverengi renge döndüyse oksitlenmiştir; artık cilde fayda sağlamaz ve gözeneklerde siyah nokta benzeri lekelenme ile tahriş yapabilir! Şişeyi buzdolabında ve karanlıkta saklayın. Sabahları üzerine mutlaka güneş kremi sürün.",
          howToApply: isEn
            ? "Apply 3-4 drops to cleansed, dry face in the morning. Allow to absorb, then follow with moisturizer and SPF 50."
            : "Sabah rutini adımıdır. Temiz cilde 3-4 damla sürün, emildikten sonra nemlendirici ve mutlaka güneş kremi uygulayın."
        }
      },
      niacinamide: {
        all: {
          purpose: isEn
            ? "Versatile skin optimizer. Regulates sebum synthesis, tightens visibly enlarged pores, boosts epidermal ceramide production, and fades hyperpigmentation."
            : "Çok yönlü bir cilt onarıcıdır. Sebum üretimini dengeler, genişlemiş gözenekleri sıkılaştırır, cilt bariyerinde doğal seramid üretimini tetikler ve leke görünümünü azaltır.",
          skinTypeReasons: {
            oily: isEn
              ? "Directly suppresses hyperactivity of sebaceous glands, reducing daytime oiliness while shrinking stretched pores."
              : "Fazla sebum üretimini ve parlamayı doğrudan baskılar, gün boyu yağ kontrolü sağlarken gözenekleri sıkılaştırır.",
            dry: isEn
              ? "Triggers your skin's own natural ceramide and lipid synthesis, reversing chronic barrier weakness from within."
              : "Cildin kendi iç seramid ve lipid üretim mekanizmasını tetikleyerek kronik kuruluğu içeriden onarır.",
            combination: isEn
              ? "Tames T-zone shine while strengthening lipid density on the cheeks, delivering total equilibrium."
              : "T bölgesindeki gözenekleri ve sebumu dengelerken yanak bariyerini güçlendirir.",
            sensitive: isEn
              ? "Potent anti-inflammatory action soothes redness, calms capillary reactivity, and reinforces skin resilience."
              : "Kızarıklık ve iltihaplanmayı dindirir, toleransı artırır.",
            acne: isEn
              ? "Combined with Zinc, it combats acne bacteria, calms inflammation, and curtails dark post-acne blemishes."
              : "Çinko ile birlikte akne bakterilerini baskılar, inflamasyonu yatıştırır ve leke kalmasını önler.",
            normal: isEn
              ? "Maintains smooth texture, minimizes pore visibility, and preserves even tone."
              : "Cilt tonu homojenliğini ve elastikiyetini korur."
          },
          warningOrTip: isEn
            ? "⚠️ Percentage Trap: High concentrations like 10% or 15% are very common, but clinical studies prove that 2% to 5% is the optimal sweet spot for barrier repair and pore control. Concentrations above 10% frequently cause skin flushing, redness, and itching in sensitive skin. If your skin turns red, switch to a lower concentration."
            : "⚠️ Yüzde Tuzağı (%2 - %5 Kuralı): Piyasada %10 veya %15 niasinamid serumları çok yaygındır; ancak klinik araştırmalar cilt bariyerini onarmak ve gözenek sıkılaştırmak için %2 ila %5 arasının en ideal ve tahrişsiz oran olduğunu kanıtlamaktadır. %10 ve üzeri oranlar hassas ciltlerde kızarıklık, kaşıntı ve geçici 'flushing' (yanma hissi) yapabilir.",
          howToApply: isEn
            ? "Apply 2-3 drops morning or evening onto cleansed skin and pat gently until absorbed."
            : "Sabah veya akşam temiz cilde 2-3 damla uygulayın, hafifçe masaj yaparak emilmesini sağlayın."
        }
      },
      retinol: {
        all: {
          purpose: isEn
            ? "Gold standard cellular renewer. Accelerates epidermal turnover, prevents collagen degradation, smooths fine lines, and refines rough texture."
            : "Cildin altın standart gençleştiricisidir. Hücre yenilenmesini hızlandırır, kolajen üretimini tetikler, ince çizgileri açar ve cilt dokusunu pürüzsüzleştirir.",
          skinTypeReasons: {
            oily: isEn
              ? "Stops dead keratinocytes from adhering inside pores, promoting smooth sebum drainage and clearing stubborn blackheads."
              : "Gözenek içi hücre yapışmasını önleyerek tıkaç ve siyah nokta oluşumunu durdurur, sebumu dengeler ve akne izlerini yeniler.",
            dry: isEn
              ? "To prevent peeling and dryness, apply using the 'sandwich method' (moisturizer - retinol - moisturizer) to protect hydration."
              : "Kuruluk ve pul pul dökülmeyi önlemek için altına veya üstüne nemlendirici sürülerek ('sandviç yöntemi') uygulanmalıdır.",
            combination: isEn
              ? "Tightens pore openings in the T-zone while revitalizing fine lines and smoothing texture."
              : "T bölgesindeki gözenekleri sıkılaştırırken ince çizgileri giderir.",
            sensitive: isEn
              ? "Use encapsulated low concentrations (0.1%) or plant-based Bakuchiol to stimulate collagen without provoking barrier peeling."
              : "Yavaş salınımlı düşük oranlı formüller veya bitkisel alternatif Bakuchiol ile bariyer zarar görmeden uygulanmalıdır.",
            acne: isEn
              ? "Unclogs deep microcomedones, speeding resolution of cystic blemishes and preventing scar formation."
              : "Hücre döngüsünü hızlandırarak tıkanmış gözenekleri boşaltır, iltihaplı akneleri tedavi eder.",
            normal: isEn
              ? "Provides maximum cellular renewal to defend against chronological aging."
              : "Yaşlanma belirtilerine karşı hücreleri en aktif şekilde yeniler."
          },
          warningOrTip: isEn
            ? "⚠️ Pregnancy Warning & Sandwich Method: Retinoids must NEVER be used during pregnancy or breastfeeding (opt for Bakuchiol or Peptides instead). Apply PM ONLY on completely dry skin. Always apply broad-spectrum SPF 50 the following morning. If you experience peeling or stinging, use the 'Sandwich Method' (Moisturizer ➔ Pea-sized Retinol ➔ Moisturizer). Expect mild 'purging' in the first 2-6 weeks as hidden microcomedones surface."
            : "⚠️ Hamilelik Uyarısı & Sandviç Yöntemi: Retinoidler teratojenik risk nedeniyle hamilelik ve emzirme döneminde ASLA KULLANILMAMALIDIR (güvenli alternatif olarak Bakuchiol veya Peptit seçin).\\n\\n⚠️ Sadece Gece & Zorunlu SPF 50: Güneşe hassasiyet yarattığı için YALNIZCA AKŞAMLARI uygulanmalı ve ertesi sabah hava kapalı bile olsa SPF 50 sürülmelidir.\\n\\n💡 Sandviç Yöntemi: Tahriş ve soyulmayı önlemek için 'Nemlendirici ➔ Bezelye kadar Retinol ➔ Nemlendirici' sıralamasıyla sürün.\\n\\n💡 Kusma Dönemi (Purging): İlk 2-6 haftada derinlerdeki minik komedonların yüzeye çıkması normaldir; alerjiyle karıştırılmamalıdır.",
          howToApply: isEn
            ? "PM only. Apply a pea-sized amount to completely dry skin. Avoid eye and lip contours. Always use SPF 50 the following morning."
            : "Yalnızca akşamları, tamamen kuru cilde bezelye tanesi kadar uygulayın. Göz ve dudak kenarlarına getirmeyin. Ertesi sabah mutlaka SPF 50 sürün."
        }
      },
      exfoliant: {
        all: {
          purpose: isEn
            ? "Dissolves cellular glue holding dead keratinocytes together and unplugs pore blockages, resurfacing skin for a luminous, smooth complexion."
            : "Ölü cilt hücrelerini ve gözenek içindeki tıkaçları nazikçe çözerek cildin nefes almasını, pürüzsüzleşmesini ve aydınlanmasını sağlar.",
          skinTypeReasons: {
            oily: isEn
              ? "Oil-soluble Salicylic Acid (BHA) penetrates directly into sebum-filled pore channels, dissolving blackheads and curbing shine."
              : "Yağda çözünen BHA (Salisilik Asit), gözenek kanalının içine nüfuz ederek sebum tıkaçlarını ve siyah noktaları kökünden temizler.",
            dry: isEn
              ? "Water-soluble AHAs (Lactic/Glycolic Acid) shed dull surface flakes while acting as humectants to bind moisture."
              : "Suda çözünen AHA (Laktik/Glikolik Asit), yüzeydeki kuru tabakayı arındırırken cilde nem bağlar.",
            combination: isEn
              ? "AHA + BHA combinations decongest oily T-zone pores while polishing flaky cheek texture."
              : "AHA ve BHA kombinasyonu hem T bölgesini arındırır hem de yüzey pürüzlerini giderir.",
            sensitive: isEn
              ? "Larger molecule PHAs (Gluconolactone) or fruit enzymes gently resurface without causing stinging or redness."
              : "Büyük moleküllü nazik PHA (Glukonolakton) veya enzim peelingler cildi soymadan nazikçe arındırır.",
            acne: isEn
              ? "Clears pore impactions before they can become inflamed, stopping acne cycles at the source."
              : "Gözenek tıkanmasını engelleyerek kapalı komedon ve kistik sivilce oluşumunu durdurur.",
            normal: isEn
              ? "Weekly treatment maintains radiant light reflection and skin smoothness."
              : "Haftalık arındırma ile cildin ışıltılı ve pürüzsüz kalmasını sağlar."
          },
          warningOrTip: isEn
            ? "⚠️ Physical Scrub Danger & Over-Exfoliation: Abrasive physical scrubs (crushed walnut, apricot kernels) create microscopic tears in the epidermis, rupturing capillaries and ruining the barrier. Choose liquid chemical exfoliants (AHA/BHA/PHA) instead. Maximum 1-2 times per week! Over-exfoliating strips the lipid mantle, causing rebound breakouts and severe redness."
            : "⚠️ Granüllü Fiziksel Peeling Tehlikesi: Kayısı çekirdeği, ceviz kabuğu veya iri tanecikli fiziksel peelingler ciltte mikroskobik yırtıklar açar, kılcal damarları çatlatır ve bariyeri geri dönülmez şekilde zedeler. Bunun yerine nazik kimyasal peelingler (BHA/AHA/PHA) tercih edilmelidir.\\n\\n⚠️ Aşırı Eksfoliasyon Uyarısı: Asit peelingleri haftada en fazla 1-2 gece uygulanmalıdır. Her gün asit kullanmak cildi parlatmaz; tam tersine koruyucu bariyeri eriterek sivilce patlamasına, yanmaya ve nemsizliğe yol açar!",
          howToApply: isEn
            ? "Use 1-2 times weekly in the PM routine on clean, dry skin. Follow with barrier moisturizer and wear SPF the next day."
            : "Akşam rutininde temiz ve kuru cilde haftada 1-2 kez uygulayın. Ardından bolca nemlendirici sürün ve ertesi gün mutlaka güneş kremi kullanın."
        }
      },
      mask: {
        all: {
          purpose: isEn
            ? "Intensive weekly therapy. Delivers concentrated hydration, deep pore purification, or barrier replenishment beyond daily regimens."
            : "Haftalık yoğun bakım sağlar; cilde konsantre nem, derin gözenek arındırması veya detoks terapisi sunar.",
          skinTypeReasons: {
            oily: isEn
              ? "Clay and charcoal masks act as magnets to draw out excess sebum and environmental toxins, leaving skin refreshed and matte."
              : "Kil ve kömür maskeleri gözeneklerdeki fazla sebumu mıknatıs gibi çeker ve matlaştırır.",
            dry: isEn
              ? "Hyaluronic acid and ceramide sleeping masks flood moisture reserves overnight, eliminating dehydration."
              : "Yoğun nem, hyaluronik asit, seramid veya gece uyku maskeleri cildin nem deposunu doldurur.",
            combination: isEn
              ? "Multi-masking (purifying clay on T-zone, hydrating cream on cheeks) addresses contrasting needs perfectly."
              : "T bölgesine arındırıcı kil, yanaklara nemlendirici maske (multi-masking) uygulanabilir.",
            sensitive: isEn
              ? "Aloe Vera and Centella gel masks lower skin temperature and soothe barrier stress."
              : "Aloe vera veya Centella içerikli yatıştırıcı jel maskeler bariyeri sakinleştirir.",
            acne: isEn
              ? "Sulfur or salicylic clay masks calm active inflammatory papules and purify pores."
              : "Kükürt veya salisilik asitli maskeler aktif aknelerin sönmesine yardımcı olur.",
            normal: isEn
              ? "Nourishing sheet masks restore radiance and energy."
              : "Nem ve ışıltı veren maskeler canlılık katar."
          },
          warningOrTip: isEn
            ? "⚠️ Golden Rule for Clay Masks: NEVER let a clay mask dry until it cracks and turns powdery! When clay dries completely, it leaches moisture directly from living skin cells, dehydrating the barrier. Wash it off while it is still slightly damp and pliable (typically 8-10 minutes). For combination skin, practice 'Multi-Masking': apply clay only to the oily T-zone and hydrating mask to cheeks. For sheet masks, never leave on until completely dry (reverse osmosis pulls moisture back)."
            : "⚠️ Kil Maskesi Altın Kuralı: Kil maskesini asla yüzünüzde tamamen kuruyup çatlayana kadar BEKLETMEYİN! Kil tamamen kuruyup un gibi dökülmeye başladığında cildin sadece fazla yağını değil, derinlerdeki hücresel nemini de çekerek bariyeri yıpratır. Maske henüz hafif nemli ve esnekken (ortalama 8-10 dakika sonra) ılık suyla nazikçe durulanmalıdır.\\n\\n💡 Multi-Masking: Karma ciltlerde kili sadece yağlı T bölgesine sürüp yanaklara nemlendirici maske uygulamak cildin dengesini korur.\\n\\n⚠️ Kağıt Maske Uyarısı: Kağıt maskeleri kuruyana kadar saatlerce ciltte tutmayın; kuruyan kağıt ters osmoz ile nemi ciltten geri emer (15-20 dakika yeterlidir).",
          howToApply: isEn
            ? "Apply to cleansed skin, leave on for 10-15 minutes, and rinse with lukewarm water."
            : "Temiz cilde uygulayıp 10-15 dakika bekletin ve ılık suyla durulayın."
        }
      },
      eye_cream: {
        all: {
          purpose: isEn
            ? "Specially formulated for the thinnest skin on the face, targeting dark circles, morning puffiness, and fine expression lines."
            : "Yüzün en ince derisine sahip olan göz çevresini morluk, torbalanma ve ince kırışıklıklara karşı özel formülle besler.",
          skinTypeReasons: {
            dry: isEn
              ? "Rich ceramide and peptide eye creams replenish deficient lipids in the peri-orbital area, preventing crepey dehydration lines."
              : "Göz çevresinde lipid eksikliği yaşayan kuru ciltlerde seramid ve peptit içeren yoğun kremler ince kırışıklıkları ve gerginliği önler.",
            oily: isEn
              ? "Lightweight caffeine or hyaluronic gel eye treatments de-puff without depositing heavy oils that could trigger milia."
              : "Ağırlaşma yapmayan kafein veya hyaluronik asitli hafif jeller göz altı torbalanmasını giderirken yağ bezesi oluşumunu engeller.",
            combination: isEn
              ? "Fluid, fast-absorbing hydrating eye lotions soften fine lines without migration into sensitive eyes."
              : "Hızlı emilen hafif losyonlar göz altını nemlendirirken gün boyu konfor sağlar.",
            sensitive: isEn
              ? "Fragrance-free, ophthalmologist-tested soothing eye formulas soothe redness without burning or watering."
              : "Oftalmolojik onaylı, parfümsüz yatıştırıcı göz kremleri batma ve sulanma yapmadan göz çevresini korur.",
            acne: isEn
              ? "Non-comedogenic, featherweight formulas ensure delicate orbital skin receives care without clogging adjacent cheek pores."
              : "Non-komedojenik hafif yapılar elmacık kemiği ve yanak sınırındaki gözenekleri tıkamadan göz çevresini aydınlatır.",
            normal: isEn
              ? "Antioxidant eye creams maintain firm elasticity and ward off premature crow's feet."
              : "Antioksidan içerikler göz çevresi elastikiyetini koruyarak kaz ayağı çizgilerini geciktirir."
          },
          warningOrTip: isEn
            ? "⚠️ Milia Warning & Ring Finger Technique: The eye area has no sebaceous glands and is 5x thinner than the rest of the face. Applying heavy body lotions or thick facial oils can cause 'milia' (tiny white keratin cysts). Apply using your ring finger (the weakest finger) by gently tapping along the orbital bone—never rub or pull the skin, and don't apply too close to the waterline."
            : "⚠️ Milia (Yağ Bezesi) Uyarısı & Yüzük Parmağı Kuralı: Göz çevresi yüzün en ince derisidir ve yağ bezi içermez. Bu bölgeye yoğun yüz kremleri veya ağır yağlar sürmek 'milia' (küçük beyaz yağ bezecikleri) oluşmasına yol açabilir. Ürünü göz kapağına veya kirpik diplerine çok yaklaştırmadan, orbital göz kemiği üzerine en güçsüz parmağınız olan yüzük parmağıyla pıt pıt dokunuşlarla uygulayın; asla çekiştirmeyin.",
          howToApply: isEn
            ? "Gently tap a grain-of-rice amount along the orbital bone using your ring finger."
            : "Yüzük parmağınızla göz kemiğinin üzerine nazik tampon hareketlerle uygulayın, göze çok yaklaştırmayın."
        }
      },
      serum: {
        all: {
          purpose: isEn
            ? "Delivers concentrated active molecules deep into dermal layers to address specific needs like hydration, barrier soothing, or elasticity."
            : "Yüksek konsantrasyonda mikro aktif bileşenlerle doğrudan hedefe yönelik (nem, yatıştırma, elastikiyet) derin katmanlara ulaşan bakım sağlar.",
          skinTypeReasons: {
            dry: isEn
              ? "Hyaluronic acid and squalane replenish deep moisture reservoirs to banish dull tightness."
              : "Hyaluronik asit ve skualen ile cildi suya doyurur ve kuruluk gerginliğini giderir.",
            oily: isEn
              ? "Water-light formulas replenish hydration without heaviness, preventing reactive sebum overproduction."
              : "Hafif dokulu su bazlı formüllerle ağırlaşmadan beslenir ve sebum dengesini korur.",
            combination: isEn
              ? "Restores optimal water balance across conflicting face zones."
              : "Su-sebum dengesini kurar.",
            sensitive: isEn
              ? "Centella and Panthenol calm flare-ups and fortify fragile vessels."
              : "Centella ve pantenol ile kızarıklığı sakinleştirir.",
            acne: isEn
              ? "Barrier-repairing light serums accelerate post-breakout healing."
              : "Bariyer onarımı ile sivilce sonrası leke kalmasını önler.",
            normal: isEn
              ? "Sustains collagen health and antioxidant defense."
              : "Kolajen ve antioksidan desteği sağlar."
          },
          warningOrTip: isEn
            ? "⚠️ Damp Skin Rule for Hyaluronic Acid: Hyaluronic acid acts like a sponge, binding 1,000x its weight in water. If applied to DRY skin in a dry climate, it will draw water OUT of your deeper skin cells into the air, worsening dehydration! Always apply to damp skin (right after toner or mist) and immediately seal with a moisturizer."
            : "⚠️ Hyaluronik Asit Islak Cilt Kuralı: Hyaluronik asit kendi ağırlığının 1000 katı su tutan dev bir sünger gibidir. Ancak KURU cilde ve kuru havada sürülürse çekecek nem bulamaz ve cildin alt katmanlarındaki suyu yüzeye çekip buharlaştırarak cildi daha da kurutur! Mutlaka hafif ıslak/nemli cilde (tonikten hemen sonra) sürün ve ardından HEMEN bir nemlendirici krem ile kilitleyin.",
          howToApply: isEn
            ? "Smooth 3-4 drops over face and neck, then pat gently."
            : "Temiz veya toniklenmiş cilde 3-4 damla uygulayıp hafif tampon hareketlerle yedirin."
        }
      },
      other: {
        all: {
          purpose: isEn
            ? "Complementary care step tailored to support specific skin health needs."
            : "Cildinizin özel bakım ihtiyaçlarını destekleyen tamamlayıcı bakım adımıdır.",
          skinTypeReasons: {
            dry: isEn ? "Helps maintain comfort and barrier integrity." : "Cildin bariyer direncini ve konforunu artırır.",
            oily: isEn ? "Provides targeted support without pore blockage." : "Gözenekleri tıkamadan hedefe yönelik destek sağlar.",
            combination: isEn ? "Balancing support for multi-zone skin." : "Çoklu bölge dengesini korur.",
            sensitive: isEn ? "Gentle targeted relief for fragile skin." : "Hassas ciltler için yatıştırıcı bakım sunar.",
            acne: isEn ? "Spot or targeted support to soothe active breakouts." : "Sorunlu bölgeleri arındırıcı ve yatıştırıcı bakım sunar.",
            normal: isEn ? "Sustains general vitality and protective barrier." : "Cildin genel sağlığını ve ışıltısını destekler."
          },
          warningOrTip: isEn
            ? "⚠️ Patch Test Advice: When introducing any targeted specialty treatment or spot active, perform a patch test behind your ear or inner forearm for 24 hours to ensure zero allergic reaction."
            : "⚠️ Yama Testi (Patch Test) Uyarısı: Yeni bir aktif veya bölgesel bakım ürünü kullanmadan önce mutlaka kulak arkasında veya bilek içinde 24 saat yama testi yapın; alerjik reaksiyon olmadığından emin olun.",
          howToApply: isEn
            ? "Apply an appropriate amount gently to clean skin as directed."
            : "Ürünün kullanım talimatına göre temiz cilde uygun miktarda nazikçe uygulayın."
        }
      }
    };

    let catData = null;
    if (category === 'cleanser' || category === 'water_cleanser') {
      const timeKey = (slot === 'pm' || slot === 'evening') ? 'pm' : 'am';
      catData = data.cleanser[timeKey];
    } else if (data[category] && data[category].all) {
      catData = data[category].all;
    } else {
      catData = data.other.all;
    }

    const purpose = catData.purpose || '';
    const reasons = catData.skinTypeReasons || {};
    const skinTypeReason = reasons[cleanType] || reasons['normal'] || reasons['all'] || '';
    const howToApply = catData.howToApply || '';
    const warningOrTip = catData.warningOrTip || '';
    const desc = `${purpose} ${skinTypeReason}`.trim();

    return { purpose, skinTypeReason, howToApply, warningOrTip, desc };
  },

  _getBasicMorningSteps(type, concerns) {
    const t = (k, def) => (typeof I18N !== 'undefined' ? (I18N.t(k) || def) : def);
    const cInfo = this.getStepDetailedInfo('cleanser', type, 'am');
    const mInfo = this.getStepDetailedInfo('moisturizer', type, 'am');
    const sInfo = this.getStepDetailedInfo('spf', type, 'am');

    return [
      {
        order: 1,
        title: t('stepMorningCleanser', t('stepCleanser', 'Temizleyici')),
        icon: '🧴',
        category: 'cleanser',
        purpose: cInfo.purpose,
        skinTypeReason: cInfo.skinTypeReason,
        howToApply: cInfo.howToApply,
        desc: cInfo.desc
      },
      {
        order: 2,
        title: t('stepMoisturizer', 'Nemlendirici'),
        icon: '🧊',
        category: 'moisturizer',
        purpose: mInfo.purpose,
        skinTypeReason: mInfo.skinTypeReason,
        howToApply: mInfo.howToApply,
        desc: mInfo.desc
      },
      {
        order: 3,
        title: t('stepSPF', 'Güneş Kremi (SPF 30 / 50+)'),
        icon: '☀️',
        category: 'spf',
        purpose: sInfo.purpose,
        skinTypeReason: sInfo.skinTypeReason,
        howToApply: sInfo.howToApply,
        desc: sInfo.desc
      }
    ];
  },

  _getBasicEveningSteps(type, concerns) {
    const t = (k, def) => (typeof I18N !== 'undefined' ? (I18N.t(k) || def) : def);
    const oilInfo = this.getStepDetailedInfo('oil_cleanser', type, 'pm');
    const waterInfo = this.getStepDetailedInfo('water_cleanser', type, 'pm');
    const mInfo = this.getStepDetailedInfo('moisturizer', type, 'pm');

    return [
      {
        order: 1,
        title: t('stepOilOrMicellar', 'Yüz Temizleme Yağı / Micellar Su'),
        icon: '🫧',
        category: 'oil_cleanser',
        purpose: oilInfo.purpose,
        skinTypeReason: oilInfo.skinTypeReason,
        howToApply: oilInfo.howToApply,
        desc: oilInfo.desc
      },
      {
        order: 2,
        title: t('stepGelOrFoam', 'Yüz Temizleme Jeli / Köpüğü'),
        icon: '🧴',
        category: 'water_cleanser',
        purpose: waterInfo.purpose,
        skinTypeReason: waterInfo.skinTypeReason,
        howToApply: waterInfo.howToApply,
        desc: waterInfo.desc
      },
      {
        order: 3,
        title: t('stepNightMoisturizer', 'Gece Nemlendiricisi'),
        icon: '🌙',
        category: 'moisturizer',
        purpose: mInfo.purpose,
        skinTypeReason: mInfo.skinTypeReason,
        howToApply: mInfo.howToApply,
        desc: mInfo.desc
      }
    ];
  },

  _buildBasicSchedule(type, concerns) {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const schedule = [];

    const amSteps = this._getBasicMorningSteps(type, concerns).map(s => ({
      title: s.title,
      icon: s.icon || '🧴',
      products: [],
      category: s.category,
      purpose: s.purpose,
      skinTypeReason: s.skinTypeReason,
      howToApply: s.howToApply,
      desc: s.desc
    }));

    const pmSteps = this._getBasicEveningSteps(type, concerns).map(s => ({
      title: s.title,
      icon: s.icon || '🌙',
      products: [],
      category: s.category,
      purpose: s.purpose,
      skinTypeReason: s.skinTypeReason,
      howToApply: s.howToApply,
      desc: s.desc
    }));

    days.forEach((day) => {
      schedule.push({
        dayName: day,
        am: amSteps.map(s => ({ ...s })),
        pm: pmSteps.map(s => ({ ...s })),
        notifications: []
      });
    });

    return schedule;
  },

  _buildCustomSchedule(custom, type, concerns) {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const t = (k, def) => (typeof I18N !== 'undefined' ? (I18N.t(k) || def) : def);

    // If day-by-day custom schedule exists (Pazartesi .. Pazar)
    if (custom && custom.days) {
      return days.map(dayName => {
        const dayData = custom.days[dayName] || { am: [], pm: [] };
        const amSteps = (dayData.am || []).map((item) => {
          const name = typeof item === 'string' ? item : (item.name || item.title || '');
          const cat = (typeof item === 'object' && item.category && item.category !== 'auto') ? item.category : this._categorizeProduct(name);
          const icon = (typeof item === 'object' && item.icon) ? item.icon : this._getCategoryIcon(cat);
          const title = this._getCategoryTitle(cat);
          const info = this.getStepDetailedInfo(cat, type, 'am', name);
          return {
            title: title + (name ? ': ' + name : ''),
            icon,
            products: [name],
            category: cat,
            purpose: info.purpose,
            skinTypeReason: info.skinTypeReason,
            howToApply: info.howToApply,
            warningOrTip: info.warningOrTip,
            desc: `${info.purpose} ${info.skinTypeReason}`
          };
        });

        const pmSteps = (dayData.pm || []).map((item) => {
          const name = typeof item === 'string' ? item : (item.name || item.title || '');
          const cat = (typeof item === 'object' && item.category && item.category !== 'auto') ? item.category : this._categorizeProduct(name);
          const icon = (typeof item === 'object' && item.icon) ? item.icon : this._getCategoryIcon(cat);
          const title = this._getCategoryTitle(cat);
          const info = this.getStepDetailedInfo(cat, type, 'pm', name);
          return {
            title: title + (name ? ': ' + name : ''),
            icon,
            products: [name],
            category: cat,
            purpose: info.purpose,
            skinTypeReason: info.skinTypeReason,
            howToApply: info.howToApply,
            warningOrTip: info.warningOrTip,
            desc: `${info.purpose} ${info.skinTypeReason}`
          };
        });

        const notifs = [];
        if (pmSteps.some(s => s.title.toLowerCase().includes('retinol'))) notifs.push('retinol');
        if (pmSteps.some(s => s.title.toLowerCase().includes('peeling') || s.title.toLowerCase().includes('asit') || s.title.toLowerCase().includes('bha') || s.title.toLowerCase().includes('aha'))) notifs.push('exfoliant');
        if (pmSteps.some(s => s.title.toLowerCase().includes('mask'))) notifs.push('mask');
        if (amSteps.some(s => s.title.toLowerCase().includes('c vitamin') || s.title.toLowerCase().includes('vitamin c'))) notifs.push('vitc');

        return {
          dayName,
          am: amSteps,
          pm: pmSteps,
          notifications: notifs
        };
      });
    }

    const schedule = [];
    const mProds = custom.morning || [];
    const eProds = custom.evening || [];
    const wProds = custom.weekly || [];
    const allPlaced = [...mProds, ...eProds, ...wProds];

    const getProdName = (item) => typeof item === 'string' ? item : (item.name || item.title || '');
    const getProdCat = (item) => (typeof item === 'object' && item.category && item.category !== 'auto') ? item.category : this._categorizeProduct(getProdName(item));
    const getProdIcon = (item) => (typeof item === 'object' && item.icon) ? item.icon : this._getCategoryIcon(getProdCat(item));

    const retinols = allPlaced.filter(p => getProdCat(p) === 'retinol');
    const exfoliants = allPlaced.filter(p => getProdCat(p) === 'exfoliant');
    const masks = allPlaced.filter(p => getProdCat(p) === 'mask');
    const vitCs = allPlaced.filter(p => getProdCat(p) === 'vitc');

    const baseAmProds = mProds.filter(p => {
      const c = getProdCat(p);
      return c !== 'retinol' && c !== 'exfoliant' && c !== 'mask';
    });

    const basePmProds = eProds.filter(p => {
      const c = getProdCat(p);
      return c !== 'retinol' && c !== 'exfoliant' && c !== 'mask' && c !== 'vitc';
    });

    days.forEach((day, index) => {
      const isRetinolDay = retinols.length > 0 && (index === 1 || index === 3 || index === 5);
      const isExfoliantDay = exfoliants.length > 0 && (retinols.length > 0 ? (index === 2 || index === 6) : (index === 1 || index === 4));
      const isMaskDay = masks.length > 0 && (index === 6);
      const isVitCDay = vitCs.length > 0 && (index === 0 || index === 2 || index === 4 || index === 6);

      const notifs = [];
      const amSteps = [];
      const pmSteps = [];

      baseAmProds.forEach(item => {
        const name = getProdName(item);
        const cat = getProdCat(item);
        const icon = getProdIcon(item);
        const title = this._getCategoryTitle(cat);
        const info = this.getStepDetailedInfo(cat, type, 'am', name);
        amSteps.push({
          title: title + (name ? ': ' + name : ''),
          icon,
          products: [name],
          category: cat,
          purpose: info.purpose,
          skinTypeReason: info.skinTypeReason,
          howToApply: info.howToApply,
            warningOrTip: info.warningOrTip,
            desc: `${info.purpose} ${info.skinTypeReason}`
        });
      });

      if (vitCs.length > 0 && isVitCDay) {
        vitCs.forEach(item => {
          const name = getProdName(item);
          const info = this.getStepDetailedInfo('vitc', type, 'am', name);
          amSteps.splice(Math.min(1, amSteps.length), 0, {
            title: t('stepVitaminC', 'C Vitamini') + (name ? ': ' + name : ''),
            icon: '🍊',
            products: [name],
            category: 'vitc',
            purpose: info.purpose,
            skinTypeReason: info.skinTypeReason,
            howToApply: info.howToApply,
            warningOrTip: info.warningOrTip,
            desc: `${info.purpose} ${info.skinTypeReason}`
          });
        });
        notifs.push('vitc');
      }

      basePmProds.forEach(item => {
        const name = getProdName(item);
        const cat = getProdCat(item);
        const icon = getProdIcon(item);
        const title = this._getCategoryTitle(cat);
        const info = this.getStepDetailedInfo(cat, type, 'pm', name);
        pmSteps.push({
          title: title + (name ? ': ' + name : ''),
          icon,
          products: [name],
          category: cat,
          purpose: info.purpose,
          skinTypeReason: info.skinTypeReason,
          howToApply: info.howToApply,
            warningOrTip: info.warningOrTip,
            desc: `${info.purpose} ${info.skinTypeReason}`
        });
      });

      if (isMaskDay && masks.length > 0) {
        masks.forEach(item => {
          const name = getProdName(item);
          const info = this.getStepDetailedInfo('mask', type, 'wk', name);
          pmSteps.push({
            title: t('stepMask', 'Haftalık Maske') + (name ? ': ' + name : ''),
            icon: '🧖‍♀️',
            products: [name],
            category: 'mask',
            purpose: info.purpose,
            skinTypeReason: info.skinTypeReason,
            howToApply: info.howToApply,
            warningOrTip: info.warningOrTip,
            desc: `${info.purpose} ${info.skinTypeReason}`
          });
        });
        notifs.push('mask');
      }

      if (isRetinolDay) {
        retinols.forEach(item => {
          const name = getProdName(item);
          const insertIdx = Math.max(1, pmSteps.length - 1);
          const info = this.getStepDetailedInfo('retinol', type, 'pm', name);
          pmSteps.splice(insertIdx, 0, {
            title: t('stepRetinol', 'Retinol') + (name ? ': ' + name : ''),
            icon: '🔬',
            products: [name],
            category: 'retinol',
            purpose: info.purpose,
            skinTypeReason: info.skinTypeReason,
            howToApply: info.howToApply,
            warningOrTip: info.warningOrTip,
            desc: `${info.purpose} ${info.skinTypeReason}`
          });
        });
        notifs.push('retinol');
      } else if (isExfoliantDay) {
        exfoliants.forEach(item => {
          const name = getProdName(item);
          const insertIdx = Math.max(1, pmSteps.length - 1);
          const info = this.getStepDetailedInfo('exfoliant', type, 'pm', name);
          pmSteps.splice(insertIdx, 0, {
            title: t('stepExfoliant', 'Peeling / Asit') + (name ? ': ' + name : ''),
            icon: '🧪',
            products: [name],
            category: 'exfoliant',
            purpose: info.purpose,
            skinTypeReason: info.skinTypeReason,
            howToApply: info.howToApply,
            warningOrTip: info.warningOrTip,
            desc: `${info.purpose} ${info.skinTypeReason}`
          });
        });
        notifs.push('exfoliant');
      }

      schedule.push({
        dayName: day,
        am: amSteps,
        pm: pmSteps,
        notifications: notifs
      });
    });

    return schedule;
  },

  _generateBasicRoutine(skinProfile) {
    const type = skinProfile.primaryType || 'normal';
    const concerns = skinProfile.concerns || [];
    const morningSteps = this._getBasicMorningSteps(type, concerns);
    const eveningSteps = this._getBasicEveningSteps(type, concerns);

    const routine = {
      isCustomWeekly: true,
      isBasic: true,
      skinType: type,
      schedule: this._buildBasicSchedule(type, concerns),
      morning: morningSteps,
      evening: eveningSteps,
      weekly: [],
      tips: this._getTips(type, concerns),
      suggestions: [],
      timelineAlerts: [],
      routineConflicts: []
    };
    return routine;
  },

  _generateFromCustomPlacedRoutine(skinProfile) {
    const custom = skinProfile.customRoutine || {};
    const type = skinProfile.primaryType || 'normal';
    const concerns = skinProfile.concerns || [];
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    const formatCustomStep = (item, order, slotKey = 'am') => {
      const name = typeof item === 'string' ? item : (item.name || item.title || 'Ürün');
      const category = (typeof item === 'object' && item.category && item.category !== 'auto') ? item.category : this._categorizeProduct(name);
      const icon = (typeof item === 'object' && item.icon) ? item.icon : this._getCategoryIcon(category);
      const catTitle = this._getCategoryTitle(category);

      const slot = (slotKey === 'am' || slotKey === 'morning') ? 'am' : ((slotKey === 'pm' || slotKey === 'evening') ? 'pm' : 'wk');
      const info = this.getStepDetailedInfo(category, type, slot, name);

      const step = {
        order,
        title: `${catTitle}: ${name}`,
        icon,
        product: name,
        category,
        purpose: info.purpose,
        skinTypeReason: info.skinTypeReason,
        howToApply: info.howToApply,
            warningOrTip: info.warningOrTip,
            desc: `${info.purpose} ${info.skinTypeReason}`
      };
      return this._enrichStepWithEncyclopedia(step);
    };

    let morningSteps = [];
    let eveningSteps = [];
    let allProducts = [];

    if (custom.days) {
      const seenAm = new Set();
      const seenPm = new Set();
      const seenAll = new Set();

      days.forEach(d => {
        const dObj = custom.days[d] || { am: [], pm: [] };
        (dObj.am || []).forEach(item => {
          const name = typeof item === 'string' ? item : item.name;
          if (name) {
            seenAll.add(name);
            if (!seenAm.has(name)) {
              seenAm.add(name);
              morningSteps.push(formatCustomStep(item, morningSteps.length + 1, 'am'));
            }
          }
        });
        (dObj.pm || []).forEach(item => {
          const name = typeof item === 'string' ? item : item.name;
          if (name) {
            seenAll.add(name);
            if (!seenPm.has(name)) {
              seenPm.add(name);
              eveningSteps.push(formatCustomStep(item, eveningSteps.length + 1, 'pm'));
            }
          }
        });
      });
      allProducts = Array.from(seenAll);
    } else {
      morningSteps = (custom.morning || []).map((item, idx) => formatCustomStep(item, idx + 1, 'am'));
      eveningSteps = (custom.evening || []).map((item, idx) => formatCustomStep(item, idx + 1, 'pm'));
      allProducts = [
        ...(custom.morning || []).map(i => typeof i === 'string' ? i : (i.name || i.title || '')),
        ...(custom.evening || []).map(i => typeof i === 'string' ? i : (i.name || i.title || '')),
        ...(custom.weekly || []).map(i => typeof i === 'string' ? i : (i.name || i.title || ''))
      ].filter(Boolean);
    }

    const weeklySteps = (custom.weekly || []).map((item, idx) => formatCustomStep(item, idx + 1, 'wk'));
    const schedule = this._buildCustomSchedule(custom, type, concerns);

    const routine = {
      isCustomWeekly: true,
      isCustomUserRoutine: true,
      skinType: type,
      schedule: schedule,
      morning: morningSteps,
      evening: eveningSteps,
      weekly: weeklySteps,
      tips: this._getTips(type, concerns),
      timelineAlerts: [],
      routineConflicts: []
    };

    if (allProducts.length > 0) {
      this._analyzeConflicts(routine, allProducts);
    }
    return routine;
  },

  _generateFromScratch(skinProfile) {
    return this._generateBasicRoutine(skinProfile);
  },

  _analyzeTimeline(routine, startDates) {
    // Add logic here if needed
  },

  _enrichStepWithEncyclopedia(step) {
    const prods = step.products || (step.product ? [step.product] : []);
    if (prods.length === 0 || typeof ENCYCLOPEDIA === 'undefined' || !ENCYCLOPEDIA.ingredients) return step;
    
    let encycTexts = [];
    prods.forEach(p => {
       const lowerP = (p || '').toLowerCase();
       const item = ENCYCLOPEDIA.ingredients.find(i => 
         (i.name && lowerP.includes(i.name.toLowerCase())) || 
         (i.name_tr && lowerP.includes(i.name_tr.toLowerCase())) ||
         (i.name_localized && i.name_localized.tr && lowerP.includes(i.name_localized.tr.toLowerCase()))
       );
       if (item) {
          const locale = (typeof I18N !== 'undefined') ? (I18N.currentLang || I18N.locale || 'tr') : 'tr';
          const name = item.name_localized && item.name_localized[locale] ? item.name_localized[locale] : (locale === 'tr' ? (item.name_tr || item.name) : item.name);
          const howTo = typeof item.howToUse === 'object' ? (item.howToUse[locale] || item.howToUse.en || item.howToUse.tr) : item.howToUse;
          const freq = typeof item.frequency === 'object' ? (item.frequency[locale] || item.frequency.en || item.frequency.tr) : item.frequency;
          encycTexts.push(`${name}: ${(howTo ? howTo + ' ' : '') + (freq || '')}`);
       }
    });

    if (encycTexts.length > 0) {
       step.encycNote = encycTexts.join(' | ');
       const newDesc = step.encycNote;
       if (!step.desc || !step.desc.includes(newDesc.substring(0, 15))) {
           step.desc = (step.desc ? step.desc + ' | ' : '') + newDesc;
       }
    }
    return step;
  },

  _getEncycDesc(key) {
    if (typeof ENCYCLOPEDIA === 'undefined' || !ENCYCLOPEDIA.ingredients) return '';
    const item = ENCYCLOPEDIA.ingredients.find(i => 
      i.name.toLowerCase().includes(key) || 
      (i.name_tr && i.name_tr.toLowerCase().includes(key)) ||
      (i.name_localized && i.name_localized.tr && i.name_localized.tr.toLowerCase().includes(key))
    );
    if (item) {
      const locale = (typeof I18N !== 'undefined') ? (I18N.currentLang || I18N.locale || 'tr') : 'tr';
      const howTo = typeof item.howToUse === 'object' ? (item.howToUse[locale] || item.howToUse.en || item.howToUse.tr) : item.howToUse;
      const freq = typeof item.frequency === 'object' ? (item.frequency[locale] || item.frequency.en || item.frequency.tr) : item.frequency;
      return (howTo ? howTo + ' ' : '') + (freq || '');
    }
    return '';
  },

  _categorizeProduct(name) {
    const lowerName = (name || '').toLowerCase();
    // Actives
    if (lowerName.includes('retinol') || lowerName.includes('retinal') || lowerName.includes('ретенол') || lowerName.includes('tretinoin') || lowerName.includes('adapalene') || lowerName.includes('bakuchiol')) return 'retinol';
    if (lowerName.includes('aha') || lowerName.includes('bha') || lowerName.includes('pha') || lowerName.includes('glycolic') || lowerName.includes('salicylic') || lowerName.includes('lactic') || lowerName.includes('glikolik') || lowerName.includes('salisilik') || lowerName.includes('laktik') || lowerName.includes('peeling') || lowerName.includes('peel') || lowerName.includes('asit')) return 'exfoliant';
    if (lowerName.includes('vitamin c') || lowerName.includes('c vitamin') || lowerName.includes('c vit') || lowerName.includes('ascorbic') || lowerName.includes('askorbik') || lowerName.includes('витамин с')) return 'vitc';
    if (lowerName.includes('niacinamide') || lowerName.includes('niasinamid')) return 'niacinamide';
    // Masks
    if (lowerName.includes('mask') || lowerName.includes('clay') || lowerName.includes('kil') || lowerName.includes('маск')) return 'mask';
    // Eye care
    if (lowerName.includes('eye') || lowerName.includes('göz') || lowerName.includes('eyecare') || lowerName.includes('glaz')) return 'eye_cream';
    // Oil cleansers & micellar
    if (lowerName.includes('yağ bazlı') || lowerName.includes('cleansing oil') || lowerName.includes('cleansing balm') || lowerName.includes('temizleme yağı') || lowerName.includes('temizleme balmı') || lowerName.includes('micellar') || lowerName.includes('misel')) return 'oil_cleanser';
    if ((lowerName.includes('yağ') || lowerName.includes('oil') || lowerName.includes('balm')) && (lowerName.includes('temizle') || lowerName.includes('cleans') || lowerName.includes('yıkama'))) return 'oil_cleanser';
    // Water cleansers
    if (lowerName.includes('cleanse') || lowerName.includes('wash') || lowerName.includes('temizle') || lowerName.includes('yıkama') || lowerName.includes('gel moussant') || lowerName.includes('köpük') || lowerName.includes('foam') || lowerName.includes('пенка')) return 'water_cleanser';
    // SPF
    if (lowerName.includes('spf') || lowerName.includes('sun') || lowerName.includes('güneş') || lowerName.includes('солнц') || lowerName.includes('uv')) return 'spf';
    // Toner
    if (lowerName.includes('toner') || lowerName.includes('tonik') || lowerName.includes('esans') || lowerName.includes('essence')) return 'toner';
    // Moisturizer
    if (lowerName.includes('cream') || lowerName.includes('moisturiz') || lowerName.includes('nemlendirici') || lowerName.includes('lotion') || lowerName.includes('losyon') || lowerName.includes('krem') || lowerName.includes('hydro boost') || lowerName.includes('gel-cream')) return 'moisturizer';
    // Serums
    if (lowerName.includes('serum') || lowerName.includes('ampul') || lowerName.includes('ampoule') || lowerName.includes('hyaluron') || lowerName.includes('hiyaluron') || lowerName.includes('centella') || lowerName.includes('snail') || lowerName.includes('peptide') || lowerName.includes('peptit')) return 'serum';
    
    return 'serum_other'; // fallback
  },

  _generateFromProducts(skinProfile) {
    const products = skinProfile.products || [];
    const type = skinProfile.primaryType || 'normal';
    const concerns = skinProfile.concerns || [];
    
    const starSeries = skinProfile.starSeries || { waitingQueue: [] };
    const waitingQueue = starSeries.waitingQueue || [];
    const activeProducts = products.filter(p => !waitingQueue.includes(p));
    
    const categorized = {
      water_cleanser: [], oil_cleanser: [], toner: [], vitc: [], niacinamide: [], retinol: [], exfoliant: [], serum_other: [], moisturizer: [], spf: [], mask: [], eye_cream: []
    };
    
    activeProducts.forEach(p => {
      const cat = this._categorizeProduct(p);
      if (categorized[cat]) categorized[cat].push(p);
      else categorized.serum_other.push(p);
    });

    const formatProductStep = (name, category, order, slot) => {
      const info = this.getStepDetailedInfo(category, type, slot, name);
      const icon = this._getCategoryIcon(category);
      const catTitle = this._getCategoryTitle(category);
      const step = {
        order,
        title: `${catTitle}: ${name}`,
        icon,
        product: name,
        category,
        purpose: info.purpose,
        skinTypeReason: info.skinTypeReason,
        howToApply: info.howToApply,
            warningOrTip: info.warningOrTip,
            desc: `${info.purpose} ${info.skinTypeReason}`
      };
      return this._enrichStepWithEncyclopedia(step);
    };

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const schedule = [];
    
    days.forEach((day, index) => {
      let isRetinolDay = index === 1 || index === 3 || index === 5; // Tue, Thu, Sat
      let isExfoliantDay = index === 2 || index === 6; // Wed, Sun
      let isMaskDay = index === 6; // Sunday
      let isVitCDay = index === 0 || index === 2 || index === 4 || index === 6; // Mon, Wed, Fri, Sun
      
      let amSteps = [];
      let pmSteps = [];
      let notifications = [];

      const hasVitC = categorized.vitc.length > 0;
      const hasNiacinamide = categorized.niacinamide.length > 0;

      // AM ROUTINE
      if (categorized.water_cleanser.length > 0) {
          amSteps.push(formatProductStep(categorized.water_cleanser[0], 'water_cleanser', amSteps.length + 1, 'am'));
      }
      if (categorized.toner.length > 0) amSteps.push(formatProductStep(categorized.toner[0], 'toner', amSteps.length + 1, 'am'));
      
      if (hasVitC && isVitCDay) amSteps.push(formatProductStep(categorized.vitc[0], 'vitc', amSteps.length + 1, 'am'));
      if (hasNiacinamide && !(hasVitC && isVitCDay)) {
          amSteps.push(formatProductStep(categorized.niacinamide[0], 'niacinamide', amSteps.length + 1, 'am'));
      }

      if (categorized.serum_other.length > 0) amSteps.push(formatProductStep(categorized.serum_other[0], 'serum', amSteps.length + 1, 'am'));
      if (categorized.moisturizer.length > 0) amSteps.push(formatProductStep(categorized.moisturizer[0], 'moisturizer', amSteps.length + 1, 'am'));
      if (categorized.spf.length > 0) amSteps.push(formatProductStep(categorized.spf[0], 'spf', amSteps.length + 1, 'am'));

      // PM ROUTINE
      if (categorized.oil_cleanser.length > 0) pmSteps.push(formatProductStep(categorized.oil_cleanser[0], 'oil_cleanser', pmSteps.length + 1, 'pm'));
      if (categorized.water_cleanser.length > 0) pmSteps.push(formatProductStep(categorized.water_cleanser[0], 'water_cleanser', pmSteps.length + 1, 'pm'));
      if (categorized.toner.length > 0) pmSteps.push(formatProductStep(categorized.toner[0], 'toner', pmSteps.length + 1, 'pm'));
      
      if (isMaskDay && categorized.mask.length > 0) {
          pmSteps.push(formatProductStep(categorized.mask[0], 'mask', pmSteps.length + 1, 'wk'));
          notifications.push('mask');
      }

      if (isRetinolDay && categorized.retinol.length > 0) {
          pmSteps.push(formatProductStep(categorized.retinol[0], 'retinol', pmSteps.length + 1, 'pm'));
          notifications.push('retinol');
      } else if (isExfoliantDay && categorized.exfoliant.length > 0) {
          pmSteps.push(formatProductStep(categorized.exfoliant[0], 'exfoliant', pmSteps.length + 1, 'pm'));
          notifications.push('exfoliant');
      } else {
          if (hasNiacinamide && hasVitC && isVitCDay) {
              pmSteps.push(formatProductStep(categorized.niacinamide[0], 'niacinamide', pmSteps.length + 1, 'pm'));
          }
          if (categorized.serum_other.length > 0) pmSteps.push(formatProductStep(categorized.serum_other[0], 'serum', pmSteps.length + 1, 'pm'));
      }

      if (categorized.moisturizer.length > 0) pmSteps.push(formatProductStep(categorized.moisturizer[0], 'moisturizer', pmSteps.length + 1, 'pm'));

      schedule.push({
        dayName: day,
        am: amSteps,
        pm: pmSteps,
        notifications: notifications
      });
    });

    const morningSteps = [];
    const eveningSteps = [];
    const weeklySteps = [];

    if (categorized.water_cleanser.length > 0) morningSteps.push(formatProductStep(categorized.water_cleanser[0], 'water_cleanser', morningSteps.length + 1, 'am'));
    if (categorized.toner.length > 0) morningSteps.push(formatProductStep(categorized.toner[0], 'toner', morningSteps.length + 1, 'am'));
    if (categorized.vitc.length > 0) morningSteps.push(formatProductStep(categorized.vitc[0], 'vitc', morningSteps.length + 1, 'am'));
    else if (categorized.niacinamide.length > 0) morningSteps.push(formatProductStep(categorized.niacinamide[0], 'niacinamide', morningSteps.length + 1, 'am'));
    if (categorized.serum_other.length > 0) morningSteps.push(formatProductStep(categorized.serum_other[0], 'serum', morningSteps.length + 1, 'am'));
    if (categorized.moisturizer.length > 0) morningSteps.push(formatProductStep(categorized.moisturizer[0], 'moisturizer', morningSteps.length + 1, 'am'));
    if (categorized.spf.length > 0) morningSteps.push(formatProductStep(categorized.spf[0], 'spf', morningSteps.length + 1, 'am'));

    if (categorized.oil_cleanser.length > 0) eveningSteps.push(formatProductStep(categorized.oil_cleanser[0], 'oil_cleanser', eveningSteps.length + 1, 'pm'));
    if (categorized.water_cleanser.length > 0) eveningSteps.push(formatProductStep(categorized.water_cleanser[0], 'water_cleanser', eveningSteps.length + 1, 'pm'));
    if (categorized.toner.length > 0) eveningSteps.push(formatProductStep(categorized.toner[0], 'toner', eveningSteps.length + 1, 'pm'));
    if (categorized.niacinamide.length > 0 && categorized.vitc.length > 0) eveningSteps.push(formatProductStep(categorized.niacinamide[0], 'niacinamide', eveningSteps.length + 1, 'pm'));
    if (categorized.retinol.length > 0) eveningSteps.push(formatProductStep(categorized.retinol[0], 'retinol', eveningSteps.length + 1, 'pm'));
    else if (categorized.exfoliant.length > 0) eveningSteps.push(formatProductStep(categorized.exfoliant[0], 'exfoliant', eveningSteps.length + 1, 'pm'));
    if (categorized.moisturizer.length > 0) eveningSteps.push(formatProductStep(categorized.moisturizer[0], 'moisturizer', eveningSteps.length + 1, 'pm'));

    if (categorized.exfoliant.length > 0) weeklySteps.push(formatProductStep(categorized.exfoliant[0], 'exfoliant', weeklySteps.length + 1, 'wk'));
    if (categorized.mask.length > 0) weeklySteps.push(formatProductStep(categorized.mask[0], 'mask', weeklySteps.length + 1, 'wk'));

    const routine = {
      isCustomWeekly: true,
      skinType: type,
      schedule: schedule,
      morning: morningSteps,
      evening: eveningSteps,
      weekly: weeklySteps,
      tips: this._getTips(type, concerns),
      timelineAlerts: [],
      routineConflicts: []
    };

    if (skinProfile.products) {
      this._analyzeConflicts(routine, skinProfile.products);
    }

    return routine;
  },

  _analyzeConflicts(routine, productList) {
    if (!productList || productList.length < 2) return;
    
    const hasAcidCleanser = productList.some(p => (p.toLowerCase().includes('foam') || p.toLowerCase().includes('cleans') || p.toLowerCase().includes('yıkama') || p.toLowerCase().includes('jel') || p.toLowerCase().includes('пенка') || p.toLowerCase().includes('гель')) && (p.toLowerCase().includes('aha') || p.toLowerCase().includes('bha') || p.toLowerCase().includes('salicylic') || p.toLowerCase().includes('glikolik') || p.toLowerCase().includes('салицил')));
    const hasRetinol = productList.some(p => p.toLowerCase().includes('retinol') || p.toLowerCase().includes('retinal') || p.toLowerCase().includes('ретенол'));
    const hasVitaminC = productList.some(p => p.toLowerCase().includes('vitamin c') || p.toLowerCase().includes('ascorbic') || p.toLowerCase().includes('витамин с'));

    if (hasAcidCleanser && hasRetinol) {
      routine.routineConflicts.push({
        type: 'danger',
        msg: I18N.t('conflictAcidRetinol') || 'Conflict: Acid Cleanser + Retinol.'
      });
    }

    if (hasAcidCleanser && hasVitaminC) {
      routine.routineConflicts.push({
        type: 'caution',
        msg: I18N.t('conflictAcidVitC') || 'Caution: Acid Cleanser + Vitamin C.'
      });
    }
  },

  // Check if re-test is needed (30 days)
  isReTestNeeded(lastQuizDate) {
    if (!lastQuizDate) return false;
    const thirtyDays = 30 * 24 * 60 * 60 * 1000;
    return (Date.now() - lastQuizDate) > thirtyDays;
  },

  _getSuggestions(type, concerns) {
    return [];
  },

  _getMorningSteps(type, concerns, frequency, budget = 'both') {
    const steps = [];
    const isBasic = frequency === 'never' || frequency === 'rarely';

    // Step 1: Cleanser
    const cleansers = {
      dry: { 
        title: (typeof I18N !== 'undefined' ? I18N.t('stepCleanser') : 'Temizleyici'),
        options: [],
        desc: typeof I18N !== 'undefined' ? I18N.t('descCreamCleanser') : ''
      },
      oily: { 
        title: (typeof I18N !== 'undefined' ? I18N.t('stepCleanser') : 'Temizleyici'),
        options: [],
        desc: typeof I18N !== 'undefined' ? I18N.t('descGelCleanser') : ''
      },
      combination: { 
        title: (typeof I18N !== 'undefined' ? I18N.t('stepCleanser') : 'Temizleyici'),
        options: [],
        desc: typeof I18N !== 'undefined' ? I18N.t('descBalancingCleanser') : ''
      },
      normal: { 
        title: (typeof I18N !== 'undefined' ? I18N.t('stepCleanser') : 'Temizleyici'),
        options: [],
        desc: typeof I18N !== 'undefined' ? I18N.t('descGentleCleanser') : ''
      },
      sensitive: { 
        title: (typeof I18N !== 'undefined' ? I18N.t('stepCleanser') : 'Temizleyici'),
        options: [],
        desc: typeof I18N !== 'undefined' ? I18N.t('descUltraGentleCleanser') : ''
      },
      acne: { 
        title: (typeof I18N !== 'undefined' ? I18N.t('stepCleanser') : 'Temizleyici'),
        options: [],
        desc: typeof I18N !== 'undefined' ? I18N.t('descSACleanser') : ''
      },
    };
    const c = cleansers[type] || cleansers.normal;
    steps.push({ icon: '🧴', title: c.title, options: this._sortOptionsByBudget(c.options, budget), desc: c.desc, order: 1 });

    if (!isBasic) {
      // Step 2: Toner
      if (type !== 'sensitive') {
        const toners = {
          dry: { 
            title: (typeof I18N !== 'undefined' ? I18N.t('stepToner') : 'Tonik'),
            options: [],
            desc: typeof I18N !== 'undefined' ? I18N.t('descHydratingToner') : ''
          },
          oily: { 
            title: (typeof I18N !== 'undefined' ? I18N.t('stepToner') : 'Tonik'),
            options: [],
            desc: typeof I18N !== 'undefined' ? I18N.t('descBalancingToner') : ''
          },
          combination: { 
            title: (typeof I18N !== 'undefined' ? I18N.t('stepToner') : 'Tonik'),
            options: [],
            desc: typeof I18N !== 'undefined' ? I18N.t('descLightweightToner') : ''
          },
          normal: { 
            title: (typeof I18N !== 'undefined' ? I18N.t('stepToner') : 'Tonik'),
            options: [],
            desc: typeof I18N !== 'undefined' ? I18N.t('descRevitalizingToner') : ''
          },
          acne: { 
            title: (typeof I18N !== 'undefined' ? I18N.t('stepToner') : 'Tonik'),
            options: [],
            desc: typeof I18N !== 'undefined' ? I18N.t('descBHAToner') : ''
          },
        };
        const t = toners[type] || toners.normal;
        steps.push({ icon: '💧', title: t.title, options: this._sortOptionsByBudget(t.options, budget), desc: t.desc, order: 2 });
      }

      // Step 3: Serum
      const serums = {
        dry: { 
          title: (typeof I18N !== 'undefined' ? I18N.t('stepSerum') : 'Serum'),
          options: [],
          desc: typeof I18N !== 'undefined' ? I18N.t('descHASerum') : ''
        },
        oily: { 
          title: (typeof I18N !== 'undefined' ? I18N.t('stepSerum') : 'Serum'),
          options: [],
          desc: typeof I18N !== 'undefined' ? I18N.t('descNiacinamideSerum') : ''
        },
        combination: { 
          title: (typeof I18N !== 'undefined' ? I18N.t('stepSerum') : 'Serum'),
          options: [],
          desc: typeof I18N !== 'undefined' ? I18N.t('descNiacinamideSerum') : ''
        },
        normal: { 
          title: (typeof I18N !== 'undefined' ? I18N.t('stepSerum') : 'Serum'),
          options: [],
          desc: typeof I18N !== 'undefined' ? I18N.t('descVitaminCSerum') : ''
        },
        sensitive: { 
          title: (typeof I18N !== 'undefined' ? I18N.t('stepSerum') : 'Serum'),
          options: [],
          desc: typeof I18N !== 'undefined' ? I18N.t('descCentellaSerum') : ''
        },
        acne: { 
          title: (typeof I18N !== 'undefined' ? I18N.t('stepSerum') : 'Serum'),
          options: [],
          desc: typeof I18N !== 'undefined' ? I18N.t('descNiacinamideZincSerum') : ''
        },
      };
      const s = serums[type] || serums.normal;
      steps.push({ icon: '✨', title: s.title, options: this._sortOptionsByBudget(s.options, budget), desc: s.desc, order: 3 });
    }

    // Step: Moisturizer
    const moisturizers = {
      dry: { 
        title: (typeof I18N !== 'undefined' ? I18N.t('stepMoisturizer') : 'Nemlendirici'),
        options: [],
        desc: typeof I18N !== 'undefined' ? I18N.t('descRichMoisturizer') : ''
      },
      oily: { 
        title: (typeof I18N !== 'undefined' ? I18N.t('stepMoisturizer') : 'Nemlendirici'),
        options: [],
        desc: typeof I18N !== 'undefined' ? I18N.t('descLightGelMoisturizer') : ''
      },
      combination: { 
        title: (typeof I18N !== 'undefined' ? I18N.t('stepMoisturizer') : 'Nemlendirici'),
        options: [],
        desc: typeof I18N !== 'undefined' ? I18N.t('descBalancedMoisturizer') : ''
      },
      normal: { 
        title: (typeof I18N !== 'undefined' ? I18N.t('stepMoisturizer') : 'Nemlendirici'),
        options: [],
        desc: typeof I18N !== 'undefined' ? I18N.t('descDailyMoisturizer') : ''
      },
      sensitive: { 
        title: (typeof I18N !== 'undefined' ? I18N.t('stepMoisturizer') : 'Nemlendirici'),
        options: [],
        desc: typeof I18N !== 'undefined' ? I18N.t('descSensitiveMoisturizer') : ''
      },
      acne: { 
        title: (typeof I18N !== 'undefined' ? I18N.t('stepMoisturizer') : 'Nemlendirici'),
        options: [],
        desc: typeof I18N !== 'undefined' ? I18N.t('descOilFreeMoisturizer') : ''
      },
    };
    const m = moisturizers[type] || moisturizers.normal;
    steps.push({ icon: '🧊', title: m.title, options: this._sortOptionsByBudget(m.options, budget), desc: m.desc, order: isBasic ? 2 : 4 });

    // Step: SPF
    steps.push({
      icon: '☀️',
      title: typeof I18N !== 'undefined' ? I18N.t('stepSPF') : 'Güneş Kremi',
      options: this._sortOptionsByBudget([
        { name: typeof I18N !== 'undefined' ? I18N.t('recGenericSPFBalanced') : 'Geniş Spektrumlu Güneş Kremi SPF 50+', price: 'mid' }
      ], budget),
      desc: typeof I18N !== 'undefined' ? I18N.t('descSPFStep') : 'Güneş koruması ile cilt bariyerini ve lekeleri önleyin.',
      order: isBasic ? 3 : 5
    });

    return steps;
  },

  _getEveningSteps(type, concerns, frequency, budget = 'both') {
    const steps = [];
    const isBasic = frequency === 'never' || frequency === 'rarely';

    // If basic, pure 2-step routine: Cleanser + Moisturizer
    if (isBasic) {
      const morningCleansers = this._getMorningSteps(type, concerns, 'regularly', budget).find(s => s.order === 1);
      const nightMoisturizers = this._getMorningSteps(type, concerns, 'regularly', budget).find(s => s.order === 4);

      steps.push({
        icon: '🧴',
        title: (typeof I18N !== 'undefined' ? I18N.t('stepCleanser') : 'Temizleyici') + ' (' + (typeof I18N !== 'undefined' ? I18N.t('evening') : 'Akşam') + ')',
        options: this._sortOptionsByBudget(morningCleansers ? morningCleansers.options : [], budget),
        desc: typeof I18N !== 'undefined' ? I18N.t('descGentleCleanser') : 'Günün kir ve kalıntılarını nazikçe arındırın.',
        order: 1
      });

      steps.push({
        icon: '🌙',
        title: (typeof I18N !== 'undefined' ? I18N.t('stepMoisturizer') : 'Nemlendirici') + ' (' + (typeof I18N !== 'undefined' ? I18N.t('evening') : 'Akşam') + ')',
        options: this._sortOptionsByBudget(nightMoisturizers ? nightMoisturizers.options : [], budget),
        desc: typeof I18N !== 'undefined' ? I18N.t('descDailyMoisturizer') : 'Gece boyunca cilt bariyerini besleyip onarın.',
        order: 2
      });

      return steps;
    }

    // Step 1: Oil Cleanser
    steps.push({
      icon: '🫧',
      title: typeof I18N !== 'undefined' ? I18N.t('stepOilCleanser') : 'Yağ Bazlı Temizleyici',
      options: this._sortOptionsByBudget([
        { name: typeof I18N !== 'undefined' ? I18N.t('recGenericOilCleanser') : 'Nazik Bitkisel Temizleme Yağı / Balzamı', price: 'mid' }
      ], budget),
      desc: typeof I18N !== 'undefined' ? I18N.t('descDoubleCleanse1') : '',
      order: 1
    });

    // Step 2: Water-based Cleanser
    const cleansers = this._getMorningSteps(type, concerns, 'regularly', budget).find(s => s.order === 1);
    steps.push({
      icon: '🧴',
      title: typeof I18N !== 'undefined' ? I18N.t('stepWaterCleanser') : 'Su Bazlı Temizleyici',
      options: this._sortOptionsByBudget(cleansers ? cleansers.options : [], budget),
      desc: typeof I18N !== 'undefined' ? I18N.t('descDoubleCleanse2') : '',
      order: 2
    });

    if (!isBasic) {
      // Step 3: Treatment
      const treatments = {
        dry: { 
          title: I18N.t('stepSerum'),
          options: [],
          desc: I18N.t('descTreatmentHA')
        },
        oily: { 
          title: I18N.t('stepRetinol') || 'Retinol',
          options: [],
          desc: I18N.t('descTreatmentRetinol')
        },
        combination: { 
          title: (I18N.t('stepNiacinamide') || 'Niacinamide') + ' ' + (I18N.t('stepSerum') || 'Serum'),
          options: [],
          desc: I18N.t('descTreatmentNiacinamide')
        },
        normal: { 
          title: I18N.t('stepRetinol') || 'Retinol',
          options: [],
          desc: I18N.t('descTreatmentRetinol')
        },
        sensitive: { 
          title: 'Bakuchiol ' + (I18N.t('stepSerum') || 'Serum'),
          options: [],
          desc: I18N.t('descTreatmentBakuchiol')
        },
        acne: { 
          title: I18N.t('stepTreatment') || 'Tedavi',
          options: [],
          desc: I18N.t('descTreatmentAcne')
        },
      };
      const t = treatments[type] || treatments.normal;
      steps.push({ icon: '🔬', title: t.title, options: t.options, desc: t.desc, order: 3 });
    }

    // Step 4: Night Moisturizer
    const nightCreams = this._getMorningSteps(type, concerns, 'regularly').find(s => s.order === 4);
    steps.push({ icon: '🌙', title: I18N.t('stepMoisturizer') + ' (' + I18N.t('evening') + ')', options: nightCreams.options, desc: I18N.t('descDoubleCleanse2'), order: 4 });

    return steps;
  },

  _getWeeklySteps(type, concerns, frequency) {
    if (frequency === 'never' || frequency === 'rarely') return [];
    const steps = [];
    const exfoliants = {
      dry: { title: 'AHA ' + (I18N.t('stepExfoliant') || 'Peeling'), options: [{ name: (typeof I18N !== 'undefined' ? I18N.t('recGenericExfoliantLactic') : 'Laktik Asit Peeling'), price: 'mid' }] },
      oily: { title: 'BHA ' + (I18N.t('stepExfoliant') || 'Peeling'), options: [{ name: (typeof I18N !== 'undefined' ? I18N.t('recGenericExfoliantBHA') : 'Salisilik Asit (BHA) Peeling'), price: 'mid' }] },
      combination: { title: 'AHA/BHA ' + (I18N.t('stepExfoliant') || 'Peeling'), options: [{ name: (typeof I18N !== 'undefined' ? I18N.t('recGenericExfoliantAHABHA') : 'AHA + BHA Peeling'), price: 'mid' }] },
      normal: { title: I18N.t('stepExfoliant') || 'Peeling', options: [{ name: (typeof I18N !== 'undefined' ? I18N.t('recGenericExfoliantMild') : 'Nazik Peeling'), price: 'mid' }] },
      sensitive: { title: 'Enzyme ' + (I18N.t('stepExfoliant') || 'Peeling'), options: [{ name: (typeof I18N !== 'undefined' ? I18N.t('recGenericExfoliantEnzyme') : 'Enzim Peelingi'), price: 'mid' }] },
      acne: { title: 'Sulfur ' + (I18N.t('stepMask') || 'Mask'), options: [{ name: (typeof I18N !== 'undefined' ? I18N.t('recGenericMaskSalicylicClay') : 'Arındırıcı Kil Maskesi'), price: 'mid' }] },
    };
    const e = exfoliants[type] || exfoliants.normal;
    steps.push({ icon: '🧖‍♀️', title: e.title, options: e.options, desc: I18N.t('descWeeklyExfoliant'), order: 1 });
    return steps;
  },

  _getTips(type, concerns) {
    const allTips = {
      normal: [{ text: I18N.t('tipSunscreen') }],
      dry: [{ text: I18N.t('tipMoisturizeDamp') }],
      oily: [{ text: I18N.t('tipAvoidOverDrying') }],
      combination: [{ text: I18N.t('tipFocusTZone') }],
      sensitive: [{ text: I18N.t('tipPatchTest') }],
      acne: [{ text: I18N.t('tipDontPop') }],
    };
    return allTips[type] || allTips.normal;
  },

  async analyzeExclusions(currentProductNames, skinProfile, routine) {
    return [];
  }
};
