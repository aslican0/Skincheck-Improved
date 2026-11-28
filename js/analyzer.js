// ===== ANALYSIS ENGINE — Dynamic for any product ====
const ANALYZER = {
  analyzeProduct(product) {
    if (!product) return null;
    try {
      const ingredientNames = product.ingredientNames || [];
      const ingredients = this.analyzeIngredients(ingredientNames);
      console.log("Ingredients analyzed:", ingredients.length);
      const top6Verdict = this.analyzeTop6(ingredients);
      console.log("Top6 analyzed");
      const skinSuitability = this.determineSkinTypes(ingredients);
      console.log("Skin suitability analyzed");
      const usage = this.getUsageInstructions(ingredients);
      console.log("Usage instructions analyzed");
      const pricePerformance = this.evaluatePricePerformance(product, ingredients, top6Verdict);
      console.log("Price performance analyzed");
      const warnings = this.getWarnings(ingredients, product);
      console.log("Warnings analyzed");
      const combos = this.getCombos(ingredientNames);
      console.log("Combos analyzed");
      const comedogenicList = this.analyzeComedogenic(ingredients);
      console.log("Comedogenic list analyzed");
      const overallScore = this.calculateScore(ingredients);
      console.log("Overall score calculated");

      console.log("Overall score calculated");

      return {
        product,
        ingredients,
        top6Verdict,
        skinSuitability,
        usage,
        pricePerformance,
        warnings,
        combos,
        comedogenicList,
        overallScore,
        _trace: "Full analysis completed successfully"
      };
    } catch (err) {
      console.error("ANALYZER.analyzeProduct Error:", err);
      // Log which product failed
      console.error("Failed product:", product);
      return null;
    }
  },

  analyzeIngredients(ingredientNames) {
    if (!ingredientNames || !Array.isArray(ingredientNames)) return [];

    // Filter out marketing copy, scraped instructions, and non-ingredient junk
    const validNames = ingredientNames
      .map(n => (typeof n === 'string' ? n.trim() : ''))
      .filter(n => {
        if (!n || n.length < 2) return false;
        const lower = n.toLowerCase();
        // Discard Turkish marketing markers or paragraphs
        if (/(?:ürün çeşidi|sepete|indirim|stok yok|kullanılır|kullanınız|uygulayın|uygulayınız|yardımcı olur|ihtiyaç duyduğu|hafta:|sonuçları|saklayınız|ulaşamayacağı|gözle temas|haricen|hedefler|ürün detayları|doku|uygunluk|adım|cilt tonunu|pürüzsüz ve|canlandırır|nemlendirir|temizler|önerilir)/i.test(lower)) {
          return false;
        }
        if (/[!?:;]/.test(n) && n.length > 25) return false;
        if (n.length > 70 && !/(?:copolymer|crosspolymer|ferment|extract|peptide|filtrate)/i.test(lower)) return false;
        return true;
      });

    return validNames.map((name, idx) => {
      // Clean name for lookup
      const cleanName = name.toLowerCase().trim().replace(/[*]/g, '');
      
      // Try to find in Encyclopedia first for detailed info
      const encInfo = ENCYCLOPEDIA.ingredients.find(i => 
        i.name.toLowerCase() === cleanName || 
        (i.name_tr && i.name_tr.toLowerCase() === cleanName) ||
        (i.name_localized && Object.values(i.name_localized).some(v => v.toLowerCase() === cleanName))
      );

      // Also get safety/comedogenic from Database
      const dbInfo = DATABASE.getIngredientInfo(cleanName);
      const coreDesc = DATABASE.coreIngredientDescriptions && DATABASE.coreIngredientDescriptions[cleanName];

      const safety = encInfo ? (dbInfo ? dbInfo.safety : 'safe') : (dbInfo ? dbInfo.safety : 'safe');
      const comedogenic = encInfo ? (dbInfo ? dbInfo.comedogenic : 0) : (dbInfo ? dbInfo.comedogenic : 0);
      
      // Localize displayed ingredient name
      let displayName = name;
      if (encInfo) {
        if (encInfo.name_localized && encInfo.name_localized[I18N.currentLang]) {
          displayName = encInfo.name_localized[I18N.currentLang];
        } else if (I18N.currentLang === 'tr' && encInfo.name_tr) {
          displayName = encInfo.name_tr;
        }
      }

      // Determine category / function
      let ingFunction = I18N.t('unknownIngredientFunction');
      if (encInfo && encInfo.category) {
        ingFunction = I18N.t(encInfo.category);
      } else if (dbInfo && dbInfo.function) {
        ingFunction = I18N.translateFunction ? I18N.translateFunction(dbInfo.function) : dbInfo.function;
      }

      // Determine localized description (strictly in I18N.currentLang)
      let description = '';
      if (encInfo && encInfo.desc) {
        description = encInfo.desc[I18N.currentLang] || '';
        if (!description) {
          description = I18N.currentLang === 'tr' ? (encInfo.desc.tr || '') : (encInfo.desc.en || encInfo.desc.tr || '');
        }
      }
      
      if (!description && coreDesc) {
        description = coreDesc[I18N.currentLang] || '';
      }
      
      if (!description && dbInfo) {
        description = dbInfo[`desc_${I18N.currentLang}`] || '';
        if (!description) {
          const enDesc = dbInfo.desc_en || '';
          const match = enDesc.match(/^(.+?)\s*—\s*Functional ingredient used in this formula\s*\((.+?)\)\.?$/i);
          if (match) {
            const ingTitle = match[1];
            const func = match[2];
            const transFunc = I18N.translateFunction ? I18N.translateFunction(func) : func;
            description = I18N.t('functionalIngredientDesc', { name: ingTitle, function: transFunc });
          } else if (I18N.currentLang === 'en' && dbInfo.desc_en) {
            description = dbInfo.desc_en;
          } else if (I18N.currentLang === 'tr' && dbInfo.desc_tr) {
            description = dbInfo.desc_tr;
          } else {
            // For other languages (es, de, fr, ru): NEVER output raw Turkish or English text!
            // Format dynamic functional ingredient description with the translated function!
            description = I18N.t('functionalIngredientDesc', { name: displayName, function: ingFunction });
          }
        }
      }

      if (!description) {
        description = I18N.t('unknownIngredientDesc', { name: displayName });
      }

      return {
        rank: idx + 1,
        name: displayName,
        safety: safety || 'safe',
        comedogenic: comedogenic || 0,
        description: description,
        function: ingFunction,
        beneficial: encInfo ? true : (dbInfo ? dbInfo.beneficial : false),
        isHarmful: safety === 'avoid' || safety === 'caution',
        // Detailed info for modal/expanded view
        howToUse: encInfo ? (encInfo.howToUse[I18N.currentLang] || encInfo.howToUse.en || encInfo.howToUse.tr) : null,
        bestWith: encInfo ? (encInfo.bestWith[I18N.currentLang] || encInfo.bestWith.en || encInfo.bestWith.tr) : null,
        dontCombine: encInfo ? (encInfo.dontCombine[I18N.currentLang] || encInfo.dontCombine.en || encInfo.dontCombine.tr) : null,
        timeToEffect: encInfo ? (encInfo.timeToEffect[I18N.currentLang] || encInfo.timeToEffect.en || encInfo.timeToEffect.tr) : null
      };
    });
  },

  analyzeComedogenic(ingredients) {
    return ingredients.filter(ing => ing.comedogenic > 0).sort((a, b) => b.comedogenic - a.comedogenic);
  },

  calculateScore(ingredients) {
    if (ingredients.length === 0) return { score: 50, status: 'ok', label: I18N.t('unknown') };

    let score = 70; // Base score
    let safeCount = 0;
    let cautionCount = 0;
    let beneficialCount = 0;
    let highComedogenic = 0;

    ingredients.forEach(ing => {
      if (ing.safety === 'safe') safeCount++;
      if (ing.safety === 'caution') cautionCount++;
      if (ing.safety === 'avoid') cautionCount += 2;
      if (ing.beneficial) beneficialCount++;
      if (ing.comedogenic >= 4) highComedogenic++;
    });

    // Bonus for safe/beneficial ingredients
    score += Math.min(beneficialCount * 3, 20);
    // Penalty for caution ingredients
    score -= cautionCount * 4;
    // Penalty for high comedogenic
    score -= highComedogenic * 5;

    score = Math.max(20, Math.min(100, Math.round(score)));

    let status, label;
    if (score >= 75) {
      status = 'good';
      label = I18N.t('worthBuying');
    } else if (score >= 50) {
      status = 'ok';
      label = I18N.t('average');
    } else {
      status = 'bad';
      label = I18N.t('notRecommended');
    }

    return { score, status, label };
  },

  analyzeTop6(ingredients) {
    const top6 = ingredients.slice(0, 6);
    let score = 70;
    let safeCount = 0;
    let cautionCount = 0;
    let beneficialCount = 0;

    top6.forEach(ing => {
      if (ing.safety === 'safe') safeCount++;
      if (ing.safety === 'caution') cautionCount++;
      if (ing.safety === 'avoid') cautionCount += 2;
      if (ing.beneficial) beneficialCount++;
    });

    score += beneficialCount * 5;
    score -= cautionCount * 12; // Heavier weight for top 6
    score = Math.max(0, Math.min(100, score));

    let status, label, exp;
    if (score >= 80) {
      status = 'good';
      label = I18N.t('excellentBaseFormula');
      exp = I18N.t('excellentBaseFormulaExp');
    } else if (score >= 55) {
      status = 'ok';
      label = I18N.t('acceptableBaseFormula');
      exp = I18N.t('acceptableBaseFormulaExp');
    } else {
      status = 'bad';
      label = I18N.t('riskyBaseFormula');
      exp = I18N.t('riskyBaseFormulaExp');
    }

    return { score, status, label, explanation: exp, items: top6 };
  },

  determineSkinTypes(ingredients) {
    let goodFor = { oily: 0, dry: 0, sensitive: 0, combination: 0, acne: 0 };
    let badFor = { oily: 0, dry: 0, sensitive: 0, combination: 0, acne: 0 };

    ingredients.forEach((ing, idx) => {
      const cleanName = ing.name.toLowerCase().trim();
      const meta = typeof DATABASE !== 'undefined' && DATABASE.ingredientMeta ? DATABASE.ingredientMeta[cleanName] : null;
      const enc = ENCYCLOPEDIA.ingredients.find(i => i.name.toLowerCase() === cleanName);
      
      const weight = idx < 6 ? 4 : 1; // First 6 ingredients have 4x impact
      
      if (meta) {
        if (meta.skinTypes) meta.skinTypes.forEach(st => { if(goodFor[st] !== undefined) goodFor[st] += weight; });
        if (meta.avoidSkin) meta.avoidSkin.forEach(st => { if(badFor[st] !== undefined) badFor[st] += weight; });
      }

      if (enc && enc.skinTypes) {
        enc.skinTypes.forEach(st => { if(goodFor[st] !== undefined) goodFor[st] += (weight * 1.5); });
        if (enc.whoShouldNotUse) {
           const avoidRaw = enc.whoShouldNotUse[I18N.currentLang] || enc.whoShouldNotUse.en || enc.whoShouldNotUse.tr || '';
           const avoidText = (Array.isArray(avoidRaw) ? avoidRaw.join(' ') : String(avoidRaw)).toLowerCase();
           if (avoidText.includes('yağlı') || avoidText.includes('oily') || avoidText.includes('жир')) badFor.oily += weight;
           if (avoidText.includes('kuru') || avoidText.includes('dry') || avoidText.includes('сух')) badFor.dry += weight;
           if (avoidText.includes('hassas') || avoidText.includes('sensitive') || avoidText.includes('чувств')) badFor.sensitive += weight;
           if (avoidText.includes('akne') || avoidText.includes('acne') || avoidText.includes('акне')) badFor.acne += weight;
        }
      }
    });

    const typesMap = {
      oily: I18N.t('skinTypeOily'),
      dry: I18N.t('skinTypeDry'),
      sensitive: I18N.t('skinTypeSensitive'),
      combination: I18N.t('skinTypeCombination'),
      acne: I18N.t('skinTypeAcne'),
    };

    let suitable = [];
    let unsuitable = [];
    let details = [];

    Object.keys(typesMap).forEach(k => {
      const isOk = (goodFor[k] >= badFor[k]) || (goodFor[k] === 0 && badFor[k] === 0);
      details.push({
        type: k,
        suitable: isOk,
        label: typesMap[k]
      });
      if (isOk) suitable.push(typesMap[k]);
      else unsuitable.push(typesMap[k]);
    });

    let summary = I18N.t('skinSuitabilitySummary', {suitable: suitable.join(', ')});
    if (unsuitable.length > 0) {
       // We don't have a separate key for "not recommended for", let's just append it for now or add a key
       summary += ' ' + I18N.t('notRecommended') + ': ' + unsuitable.join(', ');
    }

    return { suitable, unsuitable, details, summary };
  },

  getUsageInstructions(ingredients) {
    let timeOfDay = 'AM/PM'; 
    let freq = I18N.t('daily'); 

    ingredients.forEach(ing => {
      const cleanName = ing.name.toLowerCase().trim();
      const meta = typeof DATABASE !== 'undefined' && DATABASE.ingredientMeta ? DATABASE.ingredientMeta[cleanName] : null;
      const enc = ENCYCLOPEDIA.ingredients.find(i => i.name.toLowerCase() === cleanName);

      if (enc) {
        const encFreq = enc.frequency[I18N.currentLang] || enc.frequency.en || enc.frequency.tr;
        const encTime = enc.howToUse[I18N.currentLang] || enc.howToUse.en || enc.howToUse.tr;
        
        const lowerTime = encTime.toLowerCase();
        if (lowerTime.includes('night') || lowerTime.includes('evening') || lowerTime.includes('akşam') || lowerTime.includes('gece') || lowerTime.includes('вечер') || lowerTime.includes('noche')) timeOfDay = 'PM';
        else if (lowerTime.includes('morning') || lowerTime.includes('sabah') || lowerTime.includes('утро') || lowerTime.includes('mañana')) timeOfDay = 'AM';
        
        if (encFreq && !['daily', 'her gün', 'ежедневно', 'diario'].includes(encFreq.toLowerCase())) freq = encFreq;
      } else if (meta) {
        if (meta.timeOfDay === 'PM') timeOfDay = 'PM';
        else if (meta.timeOfDay === 'AM' && timeOfDay === 'AM/PM') timeOfDay = 'AM';
        if (meta.frequency && meta.frequency !== 'Daily') {
           // Mapping meta frequency to localized version
           const freqMap = {
             'Daily': I18N.t('daily'),
             '2-3 times/week': I18N.t('twoThreeWeek'),
             '1-2 times/week': I18N.t('twoThreeWeek'), // close enough
             'Weekly': I18N.t('weekly')
           };
           freq = freqMap[meta.frequency] || meta.frequency;
        }
      }
    });

    if (timeOfDay === 'PM') timeOfDay = I18N.t('pmOnly');
    else if (timeOfDay === 'AM') timeOfDay = I18N.t('amOnly');
    else timeOfDay = I18N.t('morningAndEvening');

    return { timeOfDay, frequency: freq };
  },

  evaluatePricePerformance(product, ingredients, top6Verdict) {
    const isExpensive = typeof DATABASE !== 'undefined' && DATABASE.isExpensiveBrand(product.brand);
    
    let premiumCount = 0;
    ingredients.forEach(ing => {
      const cleanName = ing.name.toLowerCase().trim();
      const meta = typeof DATABASE !== 'undefined' && DATABASE.ingredientMeta ? DATABASE.ingredientMeta[cleanName] : null;
      const enc = ENCYCLOPEDIA.ingredients.find(i => i.name.toLowerCase() === cleanName);
      if ((meta && meta.premium) || (enc && enc.category === 'active')) premiumCount++;
    });

    let top6PremiumCount = 0;
    top6Verdict.items.forEach(ing => {
      const cleanName = ing.name.toLowerCase().trim();
      const meta = typeof DATABASE !== 'undefined' && DATABASE.ingredientMeta ? DATABASE.ingredientMeta[cleanName] : null;
      const enc = ENCYCLOPEDIA.ingredients.find(i => i.name.toLowerCase() === cleanName);
      if ((meta && meta.premium) || (enc && enc.category === 'active')) top6PremiumCount++;
    });

    let worthIt = false;
    let label = '';
    let explanation = '';

    if (isExpensive) {
      if (premiumCount >= 2 && top6PremiumCount >= 1 && top6Verdict.score >= 70) {
        worthIt = true;
        label = I18N.t('worthPremiumPrice');
        explanation = I18N.t('worthPremiumPriceExp');
      } else {
        worthIt = false;
        label = I18N.t('overpricedFormula');
        explanation = I18N.t('overpricedFormulaExp');
      }
    } else {
      if (premiumCount >= 1 && top6Verdict.score >= 70) {
        worthIt = true;
        label = I18N.t('excellentValueMoney');
        explanation = I18N.t('excellentValueMoneyExp');
      } else {
        worthIt = true; 
        label = I18N.t('fairValue');
        explanation = I18N.t('fairValueExp');
      }
    }

    return { isExpensive, worthIt, label, explanation, premiumCount, top6PremiumCount };
  },

  getWarnings(ingredients, product) {
    const warnings = [];

    // High comedogenic ingredients
    const highComedo = ingredients.filter(i => i.comedogenic >= 4);
    if (highComedo.length > 0) {
      warnings.push({
        type: 'danger',
        icon: '🚨',
        title: I18N.t('highComedogenicRiskTitle'),
        desc: `${highComedo.map(i => i.name).join(', ')} — ${I18N.t('comedogenicRisk')} (${highComedo[0].comedogenic}/5).`,
      });
    }

    // Check for harmful combinations in the product itself
    const combos = this.getCombos(ingredients.map(i => i.name));
    if (combos.bad && combos.bad.length > 0) {
      combos.bad.forEach(c => {
        warnings.push({
          type: 'danger',
          icon: '❌',
          title: I18N.t('internalConflictTitle'),
          desc: c.desc
        });
      });
    }

    // Fragrance warning
    const hasFragrance = ingredients.some(i =>
      i.name.toLowerCase().includes('parfum') || i.name.toLowerCase().includes('fragrance')
    );
    if (hasFragrance) {
      warnings.push({
        type: 'caution',
        icon: '⚠️',
        title: I18N.t('containsFragranceTitle'),
        desc: I18N.t('containsFragranceDesc'),
      });
    }

    // Alcohol warning
    const hasAlcohol = ingredients.some(i => i.name.toLowerCase().includes('alcohol denat'));
    if (hasAlcohol) {
      warnings.push({
        type: 'caution',
        icon: '🔥',
        title: I18N.t('containsDryingAlcoholTitle'),
        desc: I18N.t('containsDryingAlcoholDesc'),
      });
    }

    // SLS warning
    const hasSLS = ingredients.some(i => i.name.toLowerCase().includes('sodium lauryl sulfate'));
    if (hasSLS) {
      warnings.push({
        type: 'caution',
        icon: '⚠️',
        title: I18N.t('containsSLSTitle'),
        desc: I18N.t('containsSLSDesc'),
      });
    }

    return warnings;
  },

  getCombos(ingredientNames) {
    const names = ingredientNames.map(n => n.toLowerCase().trim());
    const good = [];
    const bad = [];

    DATABASE.synergies.forEach(syn => {
      const found = syn.combo.filter(c => names.some(n => n.includes(c.toLowerCase())));
      if (found.length >= 2) {
        const desc = syn[`desc_${I18N.currentLang}`] || syn.desc_en || syn.desc_tr;
        good.push({ combo: found, desc: desc });
      }
    });

    DATABASE.conflicts.forEach(con => {
      const found = con.combo.filter(c => names.some(n => n.includes(c.toLowerCase())));
      if (found.length >= 2) {
        const desc = con[`desc_${I18N.currentLang}`] || con.desc_en || con.desc_tr;
        bad.push({ combo: found, desc: desc });
      }
    });

    return { good, bad };
  },
};
