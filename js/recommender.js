// ===== RECOMMENDER MODULE =====
const RECOMMENDER = {
  // Only show dupes/alternatives for expensive brands
  shouldShowDupes(product) {
    return true; // Always allow searching for alternatives
  },

  // Search for cheaper alternatives via API
  async findAlternatives(product) {
    if (!this.shouldShowDupes(product)) return [];

    // Extract specific keywords for better matching (Niacinamide, Cleanser, etc.)
    const name = (product.name || "").toLowerCase();
    const brand = (product.brand || "").toLowerCase();
    
    // Core product types and active ingredients to focus search
    const typeKeywords = ['serum', 'cream', 'gel', 'cleanser', 'toner', 'peeling', 'mask', 'moisturizer', 'krem', 'temizleyici', 'güneş', 'sunscreen', 'fluid', 'balm', 'onarıcı'];
    const activeKeywords = ['niacinamide', 'retinol', 'vitamin c', 'hyaluronic', 'salicylic', 'aha', 'bha', 'c vitamini', 'hiyalüronik', 'azelaic', 'peptid', 'seramid', 'ceramide', 'panthenol', 'arbutin', 'snail', 'centella'];
    
    let cleanName = name.replace(brand, '').trim();
    let keywords = [];
    
    activeKeywords.forEach(k => { if(cleanName.includes(k)) keywords.push(k); });
    typeKeywords.forEach(k => { if(cleanName.includes(k)) keywords.push(k); });
    
    // If we have specific keywords, use them. Otherwise fallback to category or first words.
    let searchTerms = keywords.length > 0 
      ? keywords.join(' ') 
      : (product.category && !product.category.toLowerCase().includes('skincare') 
          ? product.category.split(',')[0].trim() 
          : cleanName.split(' ').slice(0, 2).join(' '));

    try {
      const result = await DATABASE.searchProducts(searchTerms);
      
      // Filter out same product/brand and expensive brands, then rank by ingredient match rate
      return result.products
        .filter(p => p.barcode !== product.barcode && 
                     p.brand.toLowerCase() !== product.brand.toLowerCase() &&
                     !DATABASE.isExpensiveBrand(p.brand))
        .map(p => {
          const comp = this.compareIngredients(product, p);
          return { ...p, _matchRate: comp.matchRate }; // Store for sorting
        })
        .sort((a, b) => b._matchRate - a._matchRate)
        .slice(0, 4);
    } catch (e) {
      console.error("findAlternatives error:", e);
      return [];
    }
  },

  // Ingredient comparison between two products
  compareIngredients(product1, product2) {
    const names1 = product1.ingredientNames.map(n => n.toLowerCase().trim());
    const names2 = product2.ingredientNames.map(n => n.toLowerCase().trim());

    const shared = names1.filter(n => names2.includes(n));
    const uniqueP1 = names1.filter(n => !names2.includes(n));
    const uniqueP2 = names2.filter(n => !names1.includes(n));

    const matchRate = names1.length > 0 && names2.length > 0
      ? Math.round((shared.length / Math.max(names1.length, names2.length)) * 100)
      : 0;

    return { shared, uniqueP1, uniqueP2, matchRate };
  },
};
