// ===== STATE =====

window.GlobalProductMap = new Map();

let currentProduct = null;

let currentAnalysis = null;

let quizAnswers = [];

let quizStep = 0;

let historyStack = [];

let futureStack = [];

let currentView = { type: 'home', data: null };

// ===== DOM REFERENCES (Initialized in DOMContentLoaded) =====

let langToggle, langDropdown, resultsSection, loadingOverlay, logoHome;

// ===== DOM REFERENCES HELPER =====

const $ = (sel) => document.querySelector(sel);

const $$ = (sel) => document.querySelectorAll(sel);

document.addEventListener('DOMContentLoaded', async () => {

  console.log("App DOMContentLoaded starting...");

  try {

    // ===== INITIALIZE I18N =====

    I18N.init();

    console.log("I18N initialized.");

    // Initialize Auth & Sync Users from Excel/Backend
    if (typeof AUTH !== 'undefined' && AUTH.init) {
      await AUTH.init();
    }
    if (typeof ProductStore !== 'undefined') await ProductStore.init();

    // Initialize references

    langToggle = $('#langToggle');

    langDropdown = $('#langDropdown');

    resultsSection = $('#resultsSection');

    loadingOverlay = $('#loadingOverlay');

    logoHome = $('#logoHome');

  function goHome(clearHistory = true) {

    if (clearHistory) {

      historyStack = [];

      futureStack = [];

    }

    currentView = { type: 'home', data: null };

    resultsSection.style.display = 'none';

    $('#ingredientSection').style.display = 'none';

    if ($('.hero-section')) if ($('.hero-section')) $('.hero-section').style.display = 'block';

    const inputSection = $('#inputSection');

    if (inputSection) inputSection.style.display = 'block';

    // Hide routine section explicitly

    const routineSection = $('#routineSection');

    if (routineSection) routineSection.style.display = 'none';

    // Update header routine button visibility

    const routineBtn = $('#headerRoutineBtn');

    if (routineBtn) {

      const profile = AUTH.getSkinProfile();

      routineBtn.style.display = profile ? 'block' : 'none';

    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    setTimeout(() => {

      const si = $('#searchInput');

      if (si) si.focus();

    }, 300);

  }

  function pushToHistory(viewType, data) {

    historyStack.push({ type: viewType, data: data });

    futureStack = [];

  }

  function navigateBack() {

    if (historyStack.length === 0) {

      goHome();

      return;

    }

    futureStack.push({ ...currentView });

    const prevState = historyStack.pop();

    renderState(prevState, false);

  }

  function navigateForward() {

    if (futureStack.length === 0) return;

    historyStack.push({ ...currentView });

    const nextState = futureStack.pop();

    renderState(nextState, false);

  }

  function renderState(state, addToHistory = true) {

    if (state.type === 'analysis') {

      renderAnalysis(state.data, addToHistory, false);

    } else if (state.type === 'ingredient') {

      showIngredientDetail(state.data, addToHistory);

    } else if (state.type === 'concern') {

      showConcernDetail(state.data, addToHistory);

    } else if (state.type === 'routine') {

      renderRoutine(state.data, addToHistory);

    } else if (state.type === 'home') {

      goHome(false);

    }

  }

  // Add these global-ish variables to track current detail data

  let currentIngredientData = null;

  let currentConcernData = null;

  if (logoHome) {

    logoHome.addEventListener('click', (e) => {

      e.preventDefault();

      goHome();

    });

  }

  const headerRoutineBtn = $('#headerRoutineBtn');

  if (headerRoutineBtn) {

    headerRoutineBtn.addEventListener('click', () => {

      const profile = AUTH.getSkinProfile();

      if (profile) renderRoutine(profile);

    });

  }

  // ===== K-BEAUTY MODAL =====

  const kBeautyModal = $('#kBeautyModal');

  const openKBeautyBtn = $('#openKBeautyBtn');

  const kBeautyModalClose = $('#kBeautyModalClose');

  if (openKBeautyBtn) {

    openKBeautyBtn.addEventListener('click', () => {

      kBeautyModal.classList.add('visible');

    });

  }

  if (kBeautyModalClose) {

    kBeautyModalClose.addEventListener('click', () => {

      kBeautyModal.classList.remove('visible');

    });

  }

  if (kBeautyModal) {

    kBeautyModal.addEventListener('click', (e) => {

      if (e.target === kBeautyModal) kBeautyModal.classList.remove('visible');

    });

  }

  // ===== LANGUAGE SELECTOR =====

  if (langToggle) {

    langToggle.addEventListener('click', (e) => { e.stopPropagation(); langDropdown.classList.toggle('open'); });

  }

  document.addEventListener('click', () => { langDropdown.classList.remove('open'); });

  $$('.lang-option').forEach(opt => {

    opt.addEventListener('click', () => {

      const lang = opt.dataset.lang;

      $$('.lang-option').forEach(o => o.classList.remove('active'));

      opt.classList.add('active');

      $('#currentLang').textContent = opt.textContent.trim();

      I18N.setLang(lang);

      langDropdown.classList.remove('open');

      updateAuthUI();

      if (currentProduct) {

        if (currentProduct.isCustomAnalysis) {

          currentProduct.name = I18N.t('customIngredientAnalysis');

          currentProduct.brand = I18N.t('userInput');

        } else if (currentProduct.isSingleIngredient) {

          currentProduct.brand = I18N.t('singleIngredientNotFound');

        }

      }

      if (currentProduct && currentAnalysis && currentView.type === 'analysis') {

        currentAnalysis = ANALYZER.analyzeProduct(currentProduct);

        renderAnalysis(currentAnalysis, false, false);

      } else if (currentView.type === 'ingredient' && currentIngredientData) {

        showIngredientDetail(currentIngredientData, false);

      } else if (currentView.type === 'concern' && currentConcernData) {

        showConcernDetail(currentConcernData, false);

      } else if (currentView.type === 'routine' || currentView.type === 'home') {

        const profile = AUTH.getSkinProfile();

        if (profile) renderRoutine(profile, false);

        else renderRoutinePreview();

      }

      renderSidebar();

      if (quizModal && quizModal.classList.contains('visible')) {
        renderQuizStep();
      }

      if (quizResultModal && quizResultModal.classList.contains('visible')) {
        showQuizResult();
      }

      const setupModal = $('#routineSetupModal');
      if (setupModal && setupModal.classList.contains('visible')) {
        window.refreshRoutineSetupLanguage?.();
      }
    });

  });

  // ===== UNIVERSAL SEARCH HELPER =====

  let tabsInitialized = false;

  function setupResultTabs() {

    if (tabsInitialized) return;

    $$('.result-tab').forEach(tab => {

      tab.addEventListener('click', () => {

        $$('.result-tab').forEach(t => t.classList.remove('active'));

        $$('.result-panel').forEach(p => p.classList.remove('active'));

        tab.classList.add('active');

        $(`#${tab.dataset.result}`).classList.add('active');

      });

    });

    tabsInitialized = true;

  }

  // ============================================================

  // ===== UNIVERSAL SEARCH HELPER =====

  // ============================================================

  const aiChatSendBtn = $('#aiChatSendBtn');

  const aiChatInput = $('#aiChatInput');

  const miniSearchSendBtn = $('#miniSearchSendBtn');

  const miniSearchInput = $('#miniSearchInput');

  async function handleSearch(val) {

     if (!val) return;

     val = val.trim();

     // 1. Check if it's likely a pasted ingredient list

     if (val.includes(',') || val.includes('\n') || val.length > 60) {

         const cleanVal = val.replace(/\n/g, ',').replace(/\r/g, '');

         let ingredients = cleanVal.split(',').map(s => s.trim()).filter(Boolean);

         // 1.5 Auto-Translate Korean (or other non-Latin) ingredients to English INCI

         if (/[가-힣아-하]/.test(cleanVal) || /[а-яА-Я]/.test(cleanVal) || /[\u4e00-\u9fa5]/.test(cleanVal)) {

             try {

                // Use public Google Translate API endpoint (works with browser CORS)

                const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=en&dt=t&q=${encodeURIComponent(cleanVal)}`);

                const data = await res.json();

                if (data && data[0]) {

                   const translatedText = data[0].map(x => x[0]).join('');

                   ingredients = translatedText.split(',').map(s => s.trim()).filter(Boolean);

                }

             } catch (err) {

                console.error("Translation failed:", err);

             }

         }

         const dummyProduct = {
            isCustomAnalysis: true,
            name: I18N.t('customIngredientAnalysis'),
            brand: I18N.t('userInput'),
            ingredientNames: ingredients
          };

         currentProduct = dummyProduct;

         currentAnalysis = ANALYZER.analyzeProduct(dummyProduct);

         renderAnalysis(currentAnalysis, true, true);

         return;

     }

     // 2. Try to search for a product

     let product = window.GlobalProductMap ? window.GlobalProductMap.get(val) : null;

     if (!product && typeof DATABASE !== 'undefined') {

         const res = await DATABASE.searchProducts(val);

         if (res && res.products && res.products.length > 0) {

             // Exact match or first match

             product = res.products.find(p => p.name.toLowerCase() === val.toLowerCase()) || res.products[0];

         }

     }

     if (product) {

         currentProduct = product;

         currentAnalysis = ANALYZER.analyzeProduct(product);

         renderAnalysis(currentAnalysis, true, true);

     } else {

         const dummyProduct = {
            isSingleIngredient: true,
            name: val,
            brand: I18N.t('singleIngredientNotFound'),
            ingredientNames: [val]
          };

         currentProduct = dummyProduct;

         currentAnalysis = ANALYZER.analyzeProduct(dummyProduct);

         renderAnalysis(currentAnalysis, true, true);

     }

  }

  if (aiChatSendBtn && aiChatInput) {

    aiChatSendBtn.addEventListener('click', () => handleSearch(aiChatInput.value));

  }

  if (miniSearchSendBtn && miniSearchInput) {

    miniSearchSendBtn.addEventListener('click', () => handleSearch(miniSearchInput.value));

  }

  function setupAutocomplete(inputEl, onSelect = null, position = 'bottom') {

    if (!inputEl) return;

    let suggBox = inputEl.parentNode.querySelector('.search-suggestions');

    if (!suggBox) {

        suggBox = document.createElement('div');

        suggBox.className = 'search-suggestions';

        suggBox.style.position = 'absolute';

        suggBox.style.width = '100%';

        if (position === 'bottom') {

            suggBox.style.bottom = '100%';

        } else {

            suggBox.style.top = '100%';

        }

        suggBox.style.left = '0';

        suggBox.style.background = 'var(--bg-card, #fff)';

        suggBox.style.border = '1px solid var(--border-color, #ccc)';

        suggBox.style.borderRadius = '8px';

        suggBox.style.maxHeight = '250px';

        suggBox.style.overflowY = 'auto';

        suggBox.style.zIndex = '100';

        suggBox.style.display = 'none';

        suggBox.style.boxShadow = '0 -4px 6px rgba(0,0,0,0.1)';

        inputEl.parentNode.style.position = 'relative';

        inputEl.parentNode.appendChild(suggBox);

    }

    inputEl.addEventListener('input', async (e) => {

        const val = e.target.value.trim();

        if (!val || val.length < 2 || val.includes(',') || val.includes('\n')) {

            suggBox.style.display = 'none';

            return;

        }

        if (typeof DATABASE !== 'undefined') {

            const res = await DATABASE.searchProducts(val);

            if (res && res.products && res.products.length > 0) {

                suggBox.innerHTML = res.products.slice(0, 6).map(p => `

                    <div class="suggestion-item" style="padding: 0.75rem; border-bottom: 1px solid var(--border-color, #eee); cursor: pointer; transition: background 0.2s;" data-name="${p.name.replace(/"/g, '&quot;')}" onmouseover="this.style.background='var(--bg-secondary, #f9f9f9)'" onmouseout="this.style.background='transparent'">

                        <div style="font-weight: 600; color: var(--text-primary); font-size: 0.9rem;">${p.name}</div>

                        <div style="font-size: 0.75rem; color: var(--text-muted);">${p.brand}</div>

                    </div>

                `).join('');

                suggBox.style.display = 'block';

                suggBox.querySelectorAll('.suggestion-item').forEach(item => {

                    item.addEventListener('click', () => {

                        inputEl.value = item.dataset.name;

                        suggBox.style.display = 'none';

                        if (onSelect) {

                            onSelect(item.dataset.name);

                        } else {

                            handleSearch(item.dataset.name);

                        }

                    });

                });

            } else {

                suggBox.style.display = 'none';

            }

        }

    });

    document.addEventListener('click', (e) => {

        if (!inputEl.contains(e.target) && !suggBox.contains(e.target)) {

            suggBox.style.display = 'none';

        }

    });

  }

  if (aiChatInput) setupAutocomplete(aiChatInput);

  if (miniSearchInput) setupAutocomplete(miniSearchInput);

  async function openProductForAnalysis(productName) {

     let product = window.GlobalProductMap ? window.GlobalProductMap.get(productName) : null;

     if (!product && typeof DATABASE !== 'undefined') {

         const res = await DATABASE.searchProducts(productName);

         if (res && res.products && res.products.length > 0) {

             product = res.products[0];

         }

     }

     if (!product) return;

     currentProduct = product;

     currentAnalysis = ANALYZER.analyzeProduct(product);

     renderAnalysis(currentAnalysis, true, true);

  }

  function renderAnalysis(analysis, addToHistory = true, resetScroll = true) {

    if (!analysis) return;

    if (addToHistory && currentView.type !== 'analysis') {

      pushToHistory(currentView.type, currentView.data);

    }

    currentView = { type: 'analysis', data: analysis };

    // Hide other sections

    if ($('.hero-section')) $('.hero-section').style.display = 'none';

    const inputSection = $('#inputSection');

    if (inputSection) inputSection.style.display = 'none';

    const routineSection = $('#routineSection');

    if (routineSection) routineSection.style.display = 'none';

    $('#ingredientSection').style.display = 'none';

    // Show results

    resultsSection.style.display = 'block';

    // Header

    $('#productName').textContent = analysis.product.name || '';

    $('#productBrand').textContent = analysis.product.brand || '';

    // Overall Score

    $('#overallScore').innerHTML = `

      <div style="font-size: 2.5rem; font-weight: bold; color: var(--accent-primary);">${analysis.overallScore.score}/100</div>

      <div style="color: var(--text-secondary);">${analysis.overallScore.label}</div>

    `;

    // Ingredients Panel with interactive expanded view

    const ingList = $('#ingredientsList');

    if (ingList) {

        ingList.innerHTML = analysis.ingredients.map(ing => `

            <div class="ingredient-card" onclick="this.classList.toggle('expanded')">

              <div class="ingredient-header">

                <div class="ingredient-left">

                  <span class="ingredient-name">${ing.name}</span>

                </div>

                <div class="ingredient-right">

                  <span class="ing-tag tag-${ing.isHarmful ? 'harmful' : 'beneficial'}">${I18N.t(ing.safety) || ing.safety}</span>

                  <span class="ingredient-expand">▼</span>

                </div>

              </div>

              <div class="ingredient-details">

                <div style="margin-bottom: 0.5rem;">

                  <span class="ing-tag" style="background: ${ing.comedogenic > 0 ? (ing.comedogenic >= 4 ? 'var(--accent-red-bg)' : 'var(--accent-orange-bg)') : 'var(--accent-green-bg)'}; color: ${ing.comedogenic > 0 ? (ing.comedogenic >= 4 ? 'var(--accent-red)' : 'var(--accent-orange)') : 'var(--accent-green)'}; border-color: ${ing.comedogenic > 0 ? (ing.comedogenic >= 4 ? 'var(--accent-red)' : 'var(--accent-orange)') : 'var(--accent-green)'};">${I18N.t('comedogenicLabel')}: ${ing.comedogenic}/5</span>

                </div>

                <p class="ingredient-desc">${ing.description || I18N.t('noDescAvailable')}</p>

              </div>

            </div>

        `).join('');

    }

    // Warnings Panel

    const warnList = $('#warningsList');

    const warnTab = document.querySelector('.result-tab[data-result="warningsPanel"]');

    let displayWarnings = analysis.warnings || [];

    let showFragranceBadge = false;

    // Check if the only warning is the fragrance warning

    if (displayWarnings.length === 1 && (displayWarnings[0].title === (typeof I18N !== 'undefined' ? I18N.t('containsFragranceTitle') : 'Parfüm İçerir') || displayWarnings[0].title.includes('Parfüm') || displayWarnings[0].title.includes('Fragrance') || displayWarnings[0].title.includes('fragancia') || displayWarnings[0].title.includes('Duftstoff') || displayWarnings[0].title.includes('parfum'))) {

        displayWarnings = [];

        showFragranceBadge = true;

    }

    if (warnTab) {

        if (displayWarnings.length === 0) {

            warnTab.style.display = 'none';

        } else {

            warnTab.style.display = '';

        }

    }

    if (warnList) {

        warnList.innerHTML = displayWarnings.length ? displayWarnings.map(w => `

            <div class="warning-item" style="padding: 1rem; border-left: 4px solid var(--accent-red); background: rgba(239, 68, 68, 0.05); margin-bottom: 1rem; border-radius: 4px;">

                <strong style="display: flex; align-items: center; gap: 0.5rem;">${w.icon} ${w.title}</strong>

                <p style="font-size: 0.9rem; margin-top: 0.5rem; color: var(--text-secondary);">${w.desc}</p>

            </div>

        `).join('') : `<p style="padding: 1rem; color: var(--text-secondary);">${I18N.t('noWarnings')}</p>`;

    }

    // Dupes Panel

    const dupesGrid = $('#dupesGrid');

    if (dupesGrid && RECOMMENDER) {

        dupesGrid.innerHTML = `<p style="padding: 1rem; color: var(--text-secondary);">${I18N.t('searchingAlternatives')}</p>`;

        RECOMMENDER.findAlternatives(analysis.product).then(alts => {

            if (alts && alts.length > 0) {

                dupesGrid.innerHTML = alts.map(alt => `

                    <div class="dupe-card" style="padding: 1rem; border: 1px solid var(--border-color); border-radius: 8px; margin-bottom: 0.5rem; cursor: pointer; transition: transform 0.2s;" onclick="openProductForAnalysis('${alt.name.replace(/'/g, "\\'")}')" onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'">

                        <strong>${alt.name}</strong> <span style="color: var(--text-muted);">(${alt.brand})</span>

                    </div>

                `).join('');

            } else {

                dupesGrid.innerHTML = `<p style="padding: 1rem; color: var(--text-secondary);">${I18N.t('noAlternativesFound')}</p>`;

            }

        });

    }

    // StandAlone Metrics (Skin Suitability, Usage, Comedogenic)

    const standAlone = $('#standAloneMetrics');

    if (standAlone) {

        let suitHtml = analysis.skinSuitability.details.map(d => {

            let icon = '✨';

            const labelLower = d.label.toLowerCase();

            if (labelLower.includes('oily') || labelLower.includes('yağlı') || labelLower.includes('yagli')) icon = '💧';

            else if (labelLower.includes('dry') || labelLower.includes('kuru')) icon = '🌵';

            else if (labelLower.includes('sensitive') || labelLower.includes('hassas')) icon = '🌸';

            else if (labelLower.includes('acne') || labelLower.includes('akne')) icon = '🎯';

            else if (labelLower.includes('combination') || labelLower.includes('karma')) icon = '☯️';

            return `

            <div style="display: flex; align-items: center; gap: 0.35rem; padding: 0.35rem 0.75rem; border-radius: 6px; border: 1px solid ${d.suitable ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}; background: ${d.suitable ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)'}; font-size: 0.85rem;">

               <span style="font-size: 1rem;">${icon}</span>

               <span style="font-weight: 600; color: var(--text-primary);">${d.label}</span>

               <span style="color: ${d.suitable ? 'var(--accent-green)' : 'var(--accent-red)'}; font-weight: bold; margin-left: 0.25rem;">${d.suitable ? '✓' : '✗'}</span>

            </div>

            `;

        }).join('');

        let useHtml = `

            <div style="display: flex; align-items: center; gap: 0.5rem; padding: 0.45rem 0.75rem; border-radius: 6px; background: var(--bg-secondary); border: 1px solid var(--border-color); font-size: 0.85rem;">

               <span style="font-size: 1rem;">⏱️</span>

               <span style="font-weight: 600; color: var(--text-primary);">${analysis.usage.timeOfDay}</span>

               <span style="color: var(--text-muted);">|</span>

               <span style="font-size: 1rem;">📅</span>

               <span style="font-weight: 600; color: var(--text-primary);">${analysis.usage.frequency}</span>

            </div>

        `;

        let fragranceHtml = '';

        if (showFragranceBadge) {

            fragranceHtml = `

            <div style="display: flex; align-items: center; gap: 0.35rem; padding: 0.35rem 0.75rem; border-radius: 6px; border: 1px solid rgba(239, 68, 68, 0.3); background: rgba(239, 68, 68, 0.05); font-size: 0.85rem;">

               <span style="font-size: 1rem; color: var(--accent-red);">❗️</span>

               <span style="font-weight: 600; color: var(--text-primary);">${I18N.t('containsFragranceTitle')}</span>

            </div>

            `;

        }

        standAlone.innerHTML = `

           <div style="display: flex; flex-direction: column; gap: 0.75rem; margin: 1.5rem 0;">

             <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">${suitHtml}</div>

             <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">${useHtml}${fragranceHtml}</div>

           </div>

        `;

    }

    // Initialize tabs if needed

    let anyActive = false;

    $$('.result-tab').forEach(tab => {

      if (tab.style.display !== 'none' && tab.classList.contains('active')) {

          anyActive = true;

      }

      const newTab = tab.cloneNode(true);

      tab.parentNode.replaceChild(newTab, tab);

      newTab.addEventListener('click', () => {

        $$('.result-tab').forEach(t => t.classList.remove('active'));

        $$('.result-panel').forEach(p => p.classList.remove('active'));

        newTab.classList.add('active');

        $(`#${newTab.dataset.result}`).classList.add('active');

      });

    });

    // If no tab is active (because we hid it), click the first visible one

    if (!anyActive) {

        const firstVisible = Array.from(document.querySelectorAll('.result-tab')).find(t => t.style.display !== 'none');

        if (firstVisible) firstVisible.click();

    }

    if (resetScroll) {

      window.scrollTo({ top: 0, behavior: 'smooth' });

    }

  }

  window.openProductForAnalysis = openProductForAnalysis;

  // ============================================================

  // ===== AUTH SYSTEM =====

  // ============================================================

  const authModal = $('#authModal');

  const authTrigger = $('#authTrigger');

  const authModalClose = $('#authModalClose');

  authTrigger.addEventListener('click', () => {

    if (AUTH.isLoggedIn()) { showUserMenu(); }

    else { authModal.classList.add('visible'); }

  });

  authModalClose.addEventListener('click', () => authModal.classList.remove('visible'));

  authModal.addEventListener('click', (e) => { if (e.target === authModal) authModal.classList.remove('visible'); });

  // Auth Tabs

  $$('.auth-tab').forEach(tab => {

    tab.addEventListener('click', () => {

      $$('.auth-tab').forEach(t => t.classList.remove('active'));

      tab.classList.add('active');

      $('#resetPasswordForm').style.display = 'none';

      if (tab.dataset.auth === 'login') { $('#loginForm').style.display = 'block'; $('#registerForm').style.display = 'none'; }

      else { $('#loginForm').style.display = 'none'; $('#registerForm').style.display = 'block'; }

      $('.auth-error').textContent = ''; // Clear errors on tab switch

    });

  });

  // Forgot Password Link

  $('#forgotPasswordLink').addEventListener('click', (e) => {

    e.preventDefault();

    $('#loginForm').style.display = 'none';

    $('#registerForm').style.display = 'none';

    $('#resetPasswordForm').style.display = 'block';

    $('#resetStep1').style.display = 'block';

    $('#resetStep2').style.display = 'none';

    $('.auth-error').textContent = '';

  });

  // Back to Login

  $$('.back-to-login').forEach(link => {

    link.addEventListener('click', (e) => {

      e.preventDefault();

      $('#resetPasswordForm').style.display = 'none';

      $('#loginForm').style.display = 'block';

      $$('.auth-tab').forEach(t => t.classList.remove('active'));

      $$('.auth-tab')[0].classList.add('active');

    });

  });

  // Reset Password - Step 1: Check Email

  $('#resetCheckBtn').addEventListener('click', () => {

    const email = $('#resetEmail').value;

    if (AUTH.hasUser(email)) {

      $('#resetStep1').style.display = 'none';

      $('#resetStep2').style.display = 'block';

      $('#resetError').textContent = '';

    } else {

      $('#resetError').textContent = I18N.t('userNotFoundEmail');

    }

  });

  // Reset Password - Step 2: Submit New Password

  $('#resetPasswordForm').addEventListener('submit', async (e) => {

    e.preventDefault();

    const email = $('#resetEmail').value;

    const newPass = $('#resetNewPassword').value;

    const result = await AUTH.resetPassword(email, newPass);

    if (result.ok) {

      alert(I18N.t('passwordUpdatedSuccess'));

      $('#resetPasswordForm').style.display = 'none';

      $('#loginForm').style.display = 'block';

      $$('.auth-tab')[0].classList.add('active');

    } else {

      $('#resetError').textContent = result.error;

    }

  });

  // Login

  $('#loginForm').addEventListener('submit', async (e) => {

    e.preventDefault();

    const submitBtn = $('#loginForm button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    try {
      const emailVal = ($('#loginEmail').value || '').trim();
      const passVal = ($('#loginPassword').value || '').trim();
      const result = await AUTH.login(emailVal, passVal);

      if (result.ok) {

        authModal.classList.remove('visible');

        updateAuthUI();

        const profile = AUTH.getSkinProfile();

        if (profile) renderRoutine(profile);

        else renderRoutinePreview();

        showAppToast(I18N.t('loginWelcome', {name: result.user.name}), 'success', 4000);

      } else { $('#loginError').textContent = result.error; }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }

  });

  // Register

  $('#registerForm').addEventListener('submit', async (e) => {

    e.preventDefault();

    const submitBtn = $('#registerForm button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    try {
      const emailVal = ($('#registerEmail').value || '').trim();
      const passVal = ($('#registerPassword').value || '').trim();
      const nameVal = ($('#registerName').value || '').trim();

      const result = await AUTH.register(emailVal, passVal, nameVal);

      if (result.ok) {

        authModal.classList.remove('visible');

        updateAuthUI();

        const profile = AUTH.getSkinProfile();

        if (profile) renderRoutine(profile);

        else renderRoutinePreview();

        showAppToast(I18N.t('registrationWelcome', {name: result.user.name}), 'success', 4000);

      } else { 

        if (result.code === 'duplicate') {

           $('#registerError').innerHTML = `${result.error} <a href="#" class="back-to-login" style="color:var(--accent-primary);text-decoration:underline;display:block;margin-top:0.5rem;">${I18N.t('clickToLogin')}</a>`;

           $('#registerError').querySelector('a').addEventListener('click', (ev) => {

              ev.preventDefault();

              $$('.auth-tab')[0].click();

           });

        } else {

           $('#registerError').textContent = result.error; 

        }

      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }

  });

  function showUserMenu() {

    const user = AUTH.getCurrentUser();

    if (!user) return;

    const existing = document.querySelector('.user-dropdown');

    if (existing) { existing.remove(); return; }

    const dd = document.createElement('div');

    dd.className = 'user-dropdown';

    dd.innerHTML = `
      <div class="user-dd-header"><strong>${user.name}</strong><p>${user.email}</p></div>
      <button class="user-dd-btn" id="viewRoutineBtn">🌟 ${I18N.t('userRoutine')}</button>
      <button class="user-dd-btn" id="retakeQuiz">🧬 ${I18N.t('retakeQuiz')}</button>
      <button class="user-dd-btn" id="logoutBtn">🚪 ${I18N.t('logout')}</button>
    `;

    $('#userAuthArea').appendChild(dd);

    dd.querySelector('#viewRoutineBtn').addEventListener('click', () => {

      dd.remove();

      const profile = AUTH.getSkinProfile();

      if (profile) {

        renderRoutine(profile);

        window.scrollTo({ top: 0, behavior: 'smooth' });

      } else {

        openQuiz(); // If no routine, start quiz

      }

    });

    dd.querySelector('#retakeQuiz').addEventListener('click', () => { dd.remove(); openQuiz(); });

    dd.querySelector('#logoutBtn').addEventListener('click', async () => {

      await AUTH.logout(); dd.remove(); updateAuthUI();

      goHome();

      showAppToast(I18N.t('loggedOut') || 'Çıkış yapıldı. Misafir moduna geçildi.', 'info', 3000);

    });

    setTimeout(() => { document.addEventListener('click', function rm(ev) { if (!ev.target.closest('.user-auth-area')) { dd.remove(); document.removeEventListener('click', rm); } }); }, 10);

  }

  function updateAuthUI() {

    const user = AUTH.getCurrentUser();

    if (user) {

      authTrigger.innerHTML = `<span class="user-avatar">${user.name.charAt(0).toUpperCase()}</span>`;

      authTrigger.title = user.name;

    } else {

      authTrigger.innerHTML = '👤';

      authTrigger.title = I18N.t('login');

    }

  }

  // ============================================================

  // ===== SKIN QUIZ =====

  // ============================================================

  const quizModal = $('#quizModal');

  const quizResultModal = $('#quizResultModal');

  function openQuiz() {

    quizStep = 0;

    quizAnswers = new Array(SKINQUIZ.questions.length).fill(null);

    quizModal.classList.add('visible');

    renderQuizStep();

  }

  $('#quizModalClose').addEventListener('click', () => quizModal.classList.remove('visible'));

  function renderQuizStep() {

    const q = SKINQUIZ.questions[quizStep];

    const text = q[I18N.currentLang] || q.en || q.tr;

    $('#quizProgressBar').style.width = `${((quizStep + 1) / SKINQUIZ.questions.length) * 100}%`;

    $('#quizStepLabel').textContent = `${quizStep + 1} / ${SKINQUIZ.questions.length}`;

    $('#quizBody').innerHTML = `<h3 class="quiz-question">${text}</h3><div class="quiz-options">${q.options.map((opt, i) => {

      const selected = quizAnswers[quizStep] && quizAnswers[quizStep].id === opt.id;

      const optText = opt[I18N.currentLang] || opt['en'] || opt['tr'] || '';

      return `<button class="quiz-option ${selected ? 'selected' : ''}" data-idx="${i}"><span class="quiz-option-letter">${String.fromCharCode(65 + i)}</span><span>${optText}</span></button>`;

    }).join('')}</div>`;

    $('#quizBody').querySelectorAll('.quiz-option').forEach(btn => {

      btn.addEventListener('click', () => {

        const idx = parseInt(btn.dataset.idx);

        quizAnswers[quizStep] = q.options[idx];

        $('#quizBody').querySelectorAll('.quiz-option').forEach(b => b.classList.remove('selected'));

        btn.classList.add('selected');

      });

    });

    $('#quizPrev').disabled = quizStep === 0;

    $('#quizPrev').textContent = I18N.t('prev');

    const isLast = quizStep === SKINQUIZ.questions.length - 1;

    $('#quizNext').textContent = isLast ? I18N.t('seeResults') : I18N.t('next');

  }

  $('#quizPrev').addEventListener('click', () => { if (quizStep > 0) { quizStep--; renderQuizStep(); } });

  $('#quizPrev').textContent = I18N.t('prev');

  $('#quizNext').addEventListener('click', () => {

    if (!quizAnswers[quizStep]) { $('#quizBody').querySelector('.quiz-question').style.color = 'var(--accent-red)'; return; }

    if (quizStep < SKINQUIZ.questions.length - 1) { quizStep++; renderQuizStep(); }

    else { quizModal.classList.remove('visible'); showQuizResult(); }

  });

  function showQuizResult() {

    const result = SKINQUIZ.calculateResult(quizAnswers);

    // Attach detailed questionnaire answers
    if (typeof SKINQUIZ !== 'undefined' && SKINQUIZ.questions) {
      result.detailedAnswers = SKINQUIZ.questions.map((q, idx) => {
        const opt = quizAnswers[idx] || {};
        return {
          questionId: q.id,
          questionText: q.tr || q.en || '',
          answerId: opt.id || '',
          answerText: opt.tr || opt.en || '',
          scores: opt.scores || {}
        };
      });
    }

    // Detect comprehensive skin problems from answers and dominant skin type
    const skinProblems = [];
    const answerMap = {};
    if (typeof SKINQUIZ !== 'undefined' && SKINQUIZ.questions) {
      SKINQUIZ.questions.forEach((q, idx) => {
        if (quizAnswers[idx]) answerMap[q.id] = quizAnswers[idx].id;
      });
    }

    if (answerMap['acne'] === 'frequent' || answerMap['acne'] === 'periodic' || result.primaryType === 'acne') {
      skinProblems.push('problem_acne');
    }
    if (answerMap['pores'] === 'large' || answerMap['pores'] === 'medium') {
      skinProblems.push('problem_pores');
    }
    if (answerMap['sensitivity'] === 'very' || answerMap['sensitivity'] === 'moderate' || result.primaryType === 'sensitive') {
      skinProblems.push('problem_sensitivity');
    }
    if (answerMap['hydration'] === 'flaky' || answerMap['wash'] === 'tight' || result.primaryType === 'dry') {
      skinProblems.push('problem_dryness');
    }
    if (answerMap['tone'] === 'dark_spots') {
      skinProblems.push('problem_dark_spots');
    } else if (answerMap['tone'] === 'redness') {
      skinProblems.push('problem_redness');
    } else if (answerMap['tone'] === 'dull') {
      skinProblems.push('problem_dull');
    }
    if (answerMap['aging'] === 'fine_lines' || answerMap['aging'] === 'concern') {
      skinProblems.push('problem_aging');
    }
    if (answerMap['texture'] === 'bumpy') {
      skinProblems.push('problem_blackheads');
    }
    if (answerMap['wash'] === 'oily_all' || answerMap['hydration'] === 'shiny' || result.primaryType === 'oily') {
      skinProblems.push('problem_sebum');
    }
    if (skinProblems.length === 0) {
      skinProblems.push('problem_barrier');
    }
    result.skinProblems = skinProblems;

    const emoji = SKINQUIZ.getTypeEmoji(result.primaryType);

    const label = SKINQUIZ.getTypeLabel(result.primaryType, I18N.currentLang);

    const desc = SKINQUIZ.getTypeDesc(result.primaryType, I18N.currentLang);

    const concernList = result.concerns.map(c => I18N.t('concern_' + c) || c).join(', ');

    $('#quizResultContent').innerHTML = `

      <div class="quiz-result-hero" style="text-align:center;padding:2rem;">

        <span class="quiz-result-emoji" style="font-size:4rem;display:block;margin-bottom:1rem;animation:bounce 2s infinite;">${emoji}</span>

        <h2 style="font-size:1.8rem;color:var(--accent-primary);margin-bottom:1rem;">${label}</h2>

        <div style="background:rgba(217,70,168,0.05);padding:1.5rem;border-radius:16px;margin:1.5rem 0;border:1px solid rgba(217,70,168,0.1);">

          <p class="quiz-result-desc" style="line-height:1.6;font-size:1rem;color:var(--text-secondary);">${desc}</p>

        </div>

        ${concernList ? `<div class="quiz-result-concerns" style="font-size:0.9rem;border-top:1px solid #eee;padding-top:1rem;">

          <strong>🎯 ${I18N.t('primaryConcerns')}:</strong> ${concernList}

        </div>` : ''}

        ${skinProblems && skinProblems.length > 0 ? `
          <div class="quiz-result-problems" style="font-size:0.88rem;border-top:1px solid #eee;padding-top:0.85rem;margin-top:0.85rem;text-align:left;background:rgba(217,70,168,0.05);padding:0.85rem;border-radius:12px;">
            <strong style="color:var(--accent-primary);">⚠️ ${I18N.t('detectedSkinProblemsTitle') || 'Tespit Edilen Cilt Problemleri:'}</strong>
            <div style="margin-top:0.3rem; color:var(--text-main); font-weight:600; line-height:1.45;">${skinProblems.map(p => I18N.t(p) || p).join(' • ')}</div>
          </div>
        ` : ''}

      </div>`;

    quizResultModal.classList.add('visible');

    // Handle the redirect button

    const closeBtn = $('#quizResultClose');

    const newBtn = closeBtn.cloneNode(true);

    closeBtn.parentNode.replaceChild(newBtn, closeBtn); // Clear old listeners

    newBtn.addEventListener('click', () => {

      quizResultModal.classList.remove('visible');

      AUTH.saveSkinProfile(result);

      if (typeof AUTH !== 'undefined' && AUTH.syncWithBackend) {
        AUTH.syncWithBackend();
      }

      renderRoutineQuestionnaire(); // Go to the questionnaire phase next

    });

  }

  if ($('#quizBackToHome')) {

    $('#quizBackToHome').addEventListener('click', () => {

      quizModal.classList.remove('visible');

      goHome();

    });

  }

  function renderRoutineQuestionnaire(draft = null) {
    let setupModal = $('#routineSetupModal');
    if (!setupModal) {
      setupModal = document.createElement('div');
      setupModal.className = 'modal-overlay';
      setupModal.id = 'routineSetupModal';
      document.body.appendChild(setupModal);
    }

    const currentProfile = (typeof AUTH !== 'undefined' ? AUTH.getSkinProfile() : null) || {};
    const existingSettings = (typeof AUTH !== 'undefined' ? AUTH.getRoutineSettings() : null) || {};

    let isBasicRoutine = currentProfile.isBasic === true || existingSettings.frequency === 'never' || currentProfile.frequency === 'never';
    let isRegularCare = !isBasicRoutine;
    if (draft) isRegularCare = draft.isRegularCare;
    let selectedFreq = isRegularCare ? 'regularly' : 'never';
    let currentSkinType = currentProfile.primaryType || 'normal';

    const daysList = [
      { key: 'Monday', labelKey: 'dayMonday' },
      { key: 'Tuesday', labelKey: 'dayTuesday' },
      { key: 'Wednesday', labelKey: 'dayWednesday' },
      { key: 'Thursday', labelKey: 'dayThursday' },
      { key: 'Friday', labelKey: 'dayFriday' },
      { key: 'Saturday', labelKey: 'daySaturday' },
      { key: 'Sunday', labelKey: 'daySunday' }
    ];

    let activeDayKey = draft?.activeDayKey || 'Monday';

    // Initialize 7-day routine structure (Monday .. Sunday: am, pm)
    let customDays = {
      Monday: { am: [], pm: [] },
      Tuesday: { am: [], pm: [] },
      Wednesday: { am: [], pm: [] },
      Thursday: { am: [], pm: [] },
      Friday: { am: [], pm: [] },
      Saturday: { am: [], pm: [] },
      Sunday: { am: [], pm: [] }
    };

    if (isRegularCare && existingSettings.customRoutine && existingSettings.customRoutine.days) {
      daysList.forEach(d => {
        if (existingSettings.customRoutine.days[d.key]) {
          customDays[d.key] = {
            am: (existingSettings.customRoutine.days[d.key].am || []).map(i => ({ ...i })),
            pm: (existingSettings.customRoutine.days[d.key].pm || []).map(i => ({ ...i }))
          };
        }
      });
    } else if (isRegularCare && existingSettings.customRoutine) {
      const mItems = existingSettings.customRoutine.morning || [];
      const eItems = existingSettings.customRoutine.evening || [];
      const wItems = existingSettings.customRoutine.weekly || [];
      daysList.forEach((d, idx) => {
        customDays[d.key].am = mItems.map(i => ({ ...i }));
        customDays[d.key].pm = eItems.map(i => ({ ...i }));
        if ((idx === 2 || idx === 6) && wItems.length > 0) {
          customDays[d.key].pm.push(...wItems.map(i => ({ ...i })));
        }
      });
    } else if (isRegularCare && existingSettings.products && existingSettings.products.length > 0) {
      existingSettings.products.forEach(p => {
        const cat = (typeof ROUTINE !== 'undefined' && ROUTINE._categorizeProduct) ? ROUTINE._categorizeProduct(p) : 'other';
        const item = { name: p, category: cat };
        daysList.forEach(d => {
          if (cat === 'spf') {
            customDays[d.key].am.push({ ...item });
          } else if (cat === 'retinol' || cat === 'exfoliant' || cat === 'mask') {
            customDays[d.key].pm.push({ ...item });
          } else {
            customDays[d.key].am.push({ ...item });
            customDays[d.key].pm.push({ ...item });
          }
        });
      });
    }

    if (draft) customDays = draft.customDays;

    setupModal.innerHTML = `
      <div class="modal-card routine-setup-card" id="routineSetupCard" style="max-width:680px;margin:auto;max-height:92vh;overflow-y:auto;padding:1.8rem;">
        <button class="btn btn-secondary back-to-home" id="routineSetupBackToHome" style="margin-bottom: 1rem; font-size: 0.8rem; padding: 0.4rem 0.8rem;">🔙 ${I18N.t('backToHome') || 'Ana Ekrana Dön'}</button>
        
        <div style="text-align:center; margin-bottom:1.5rem;">
          <h2 class="form-title" style="margin-bottom:0.4rem;">📋 ${I18N.t('routineSetup') || 'Bakım Rutini Kurulumu'}</h2>
          <p style="color:var(--text-secondary); font-size:0.88rem; margin:0;">
            ${I18N.t('routineSetupSubtitle') || 'Cilt tipinize ve alışkanlıklarınıza özel en doğru rutini hazırlayalım.'}
          </p>
        </div>


        <!-- DÜZENLİ CİLT BAKIMI SORUSU -->
        <div class="setup-section" style="margin-bottom:1.5rem; padding:1.2rem; background:var(--bg-glass); border-radius:16px; border:1px solid var(--border-subtle);">
          <h3 style="font-size:1.02rem; display:flex; align-items:center; gap:0.5rem; margin-bottom:0.35rem; color:var(--text-main);">
            <span>🧴</span> ${I18N.t('regularCareQuestion') || 'Düzenli Cilt Bakımı Yapıyor musunuz?'}
          </h3>
          <p style="font-size:0.82rem; color:var(--text-secondary); margin-bottom:1rem; line-height:1.4;">
            ${I18N.t('regularCareDesc') || 'Mevcut bir cilt bakım alışkanlığınız var mı?'}
          </p>
          <div class="choice-grid" id="careHabitChoices" style="display:grid; grid-template-columns: repeat(2, 1fr); gap:0.6rem;">
            <button class="choice-btn ${isRegularCare ? 'selected' : ''}" data-val="regularly" type="button">
              <span style="font-size:1.3rem; margin-bottom:0.25rem;">✅</span>
              <strong style="font-size:0.85rem;">${I18N.t('yesRegularCare') || 'Evet, Düzenli Yapıyorum'}</strong>
              <span style="font-size:0.72rem; opacity:0.8; margin-top:0.2rem; line-height:1.2;">${I18N.t('yesRegularCareSubtitle') || 'Kullandığım ürünleri girip kendi rutinimi yerleştireceğim'}</span>
            </button>
            <button class="choice-btn ${!isRegularCare ? 'selected' : ''}" data-val="never" type="button">
              <span style="font-size:1.3rem; margin-bottom:0.25rem;">⭕</span>
              <strong style="font-size:0.85rem;">${I18N.t('noRegularCare') || 'Hayır, Düzenli Yapmıyorum'}</strong>
              <span style="font-size:0.72rem; opacity:0.8; margin-top:0.2rem; line-height:1.2;">${I18N.t('noRegularCareSubtitle') || 'Temel cilt bakım rutini oluşturulsun'}</span>
            </button>
          </div>
        </div>

        <!-- TEMEL BAKIM BİLGİLENDİRMESİ (DÜZENLİ BAKIM YAPILMIYORSA) -->
        <div id="basicRoutineNotice" style="display:${!isRegularCare ? 'block' : 'none'}; margin-bottom:1.5rem; padding:1.2rem; background:linear-gradient(135deg, rgba(46, 204, 113, 0.1), rgba(52, 152, 219, 0.1)); border-radius:16px; border:1px solid rgba(46, 204, 113, 0.3);">
          <div style="display:flex; align-items:flex-start; gap:0.75rem;">
            <span style="font-size:2rem;">🌿</span>
            <div>
              <strong style="font-size:0.95rem; color:#27ae60;">${I18N.t('basicRoutineNoticeTitle') || 'Temel Cilt Bakım Rutini Oluşturulacak 🌿'}</strong>
              <p style="font-size:0.82rem; color:var(--text-secondary); margin:0.35rem 0 0 0; line-height:1.45;">
                ${I18N.t('basicRoutineNoticeDesc') || 'Cildi yormadan bariyeri onaran dermatolog onaylı 3 adımlı temel bakım rutini:<br>• <strong>Sabah</strong>: Temizleme → Nemlendirme → Güneş Koruması (SPF)<br>• <strong>Akşam</strong>: Temizleme → Nemlendirme'}
              </p>
            </div>
          </div>
        </div>

        <!-- KENDİ ÜRÜNLERİNİ GİRME VE RUTİNİNİ YERLEŞTİRME (DÜZENLİ BAKIM YAPILIYORSA: PAZARTESİ - PAZAR SABAH / AKŞAM) -->
        <div id="customProductsSection" style="display:${isRegularCare ? 'block' : 'none'}; margin-bottom:1.5rem;">
          <div style="background:var(--bg-glass); border:1px solid var(--border-medium); border-radius:16px; padding:1.2rem; margin-bottom:1.2rem;">
            <h4 style="margin:0 0 0.3rem 0; font-size:0.95rem; color:var(--text-main);">➕ ${I18N.t('addProductToRoutine') || 'Rutine Ürün Ekle'}</h4>
            <p style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:0.8rem; line-height:1.4;">
              ${I18N.t('addProductHelp') || 'Ürün adını yazın, kullanacağınız gün ve adımı seçip rutininize ekleyin:'}
            </p>
            
            <div style="display:flex; flex-direction:column; gap:0.6rem;">
              <div style="position:relative;">
                <input type="text" id="customProdInput" class="search-input" style="width:100%; padding:0.65rem 1rem; font-size:0.88rem;" placeholder="${I18N.t('prodInputPlaceholder') || 'Kullandığınız ürünün adını yazın (örn: Yüz Yıkama Jeli, Nemlendirici Krem, C Vitamini Serumu, Güneş Kremi)...'}">
              </div>

              <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                <select id="prodSlotSelect" style="flex:1.2; min-width:160px; padding:0.6rem 0.8rem; border-radius:10px; border:1px solid var(--border-medium); background:white; font-size:0.82rem; cursor:pointer;">
                  <optgroup label="🌟 ${I18N.t('allDaysBoth') || 'Tüm Günler'}">
                    <option value="all_am">${I18N.t('allDaysMorning') || '☀️ Tüm Günler - Sabah'}</option>
                    <option value="all_pm">${I18N.t('allDaysEvening') || '🌙 Tüm Günler - Akşam'}</option>
                    <option value="all_both">${I18N.t('allDaysBoth') || '☀️🌙 Tüm Günler - Sabah & Akşam'}</option>
                  </optgroup>
                  <optgroup label="📅 ${I18N.t('tabWeekly') || 'Günlük Seçim'}">
                    ${daysList.map(d => `
                      <option value="${d.key}_am">📅 ${I18N.t(d.labelKey)} - ${I18N.t('morning')}</option>
                      <option value="${d.key}_pm">📅 ${I18N.t(d.labelKey)} - ${I18N.t('evening')}</option>
                    `).join('')}
                  </optgroup>
                </select>

                <select id="prodCategorySelect" style="flex:1; min-width:125px; padding:0.6rem 0.8rem; border-radius:10px; border:1px solid var(--border-medium); background:white; font-size:0.82rem; cursor:pointer;">
                  <option value="auto">${I18N.t('autoDetectCategory') || '✨ Adımı Otomatik Belirle'}</option>
                  <option value="cleanser">🧴 ${I18N.t('stepCleanser') || 'Temizleyici'}</option>
                  <option value="toner">💧 ${I18N.t('stepToner') || 'Tonik'}</option>
                  <option value="serum">✨ ${I18N.t('stepSerum') || 'Serum'}</option>
                  <option value="moisturizer">🧊 ${I18N.t('stepMoisturizer') || 'Nemlendirici'}</option>
                  <option value="spf">☀️ ${I18N.t('stepSPF') || 'Güneş Kremi'}</option>
                  <option value="mask">🧖‍♀️ ${I18N.t('stepMask') || 'Maske'}</option>
                  <option value="other">📦 ${I18N.t('categoryOther') || 'Diğer'}</option>
                </select>

                <button class="btn btn-primary" id="addCustomProdBtn" type="button" style="padding:0.6rem 1.25rem; font-weight:600; font-size:0.85rem; white-space:nowrap;">
                  + ${I18N.t('directAddBtn') || 'Ekle'}
                </button>
              </div>
            </div>
          </div>

          <!-- 7 GÜNLÜK RUTİN YERLEŞİM PANOSU (PAZARTESİ - PAZAR SABAH / AKŞAM) -->
          <div style="margin-bottom:0.8rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem; flex-wrap:wrap; gap:0.5rem;">
              <span style="font-size:0.84rem; font-weight:600; color:var(--text-main);">📅 ${I18N.t('tabWeekly') || 'Haftalık Bakım Planı (7 Gün)'}:</span>
              <button class="btn btn-sm btn-outline" id="clearAllRoutineBtn" type="button" style="font-size:0.75rem; border-radius:20px; padding:0.25rem 0.75rem; color:#e74c3c; border-color:rgba(231,76,60,0.4);">
                🧹 ${I18N.t('clearAllRoutine') || 'Tüm Günleri Sıfırla'}
              </button>
            </div>

            <!-- GÜN SEKMELERİ -->
            <div class="day-tabs-bar" id="dayTabsBar" style="display:flex; gap:0.35rem; overflow-x:auto; padding-bottom:0.4rem; -webkit-overflow-scrolling:touch;">
              ${daysList.map(d => `
                <button class="btn btn-sm day-tab-btn ${d.key === activeDayKey ? 'btn-primary' : 'btn-outline'}" data-day="${d.key}" type="button" style="white-space:nowrap; border-radius:20px; font-size:0.8rem; padding:0.35rem 0.75rem; display:flex; align-items:center; gap:0.35rem;">
                  <span>${I18N.t(d.labelKey)}</span>
                  <span class="day-badge-count" id="badge-${d.key}" style="font-size:0.7rem; opacity:0.85; background:rgba(0,0,0,0.12); padding:0.1rem 0.35rem; border-radius:8px;">${customDays[d.key].am.length + customDays[d.key].pm.length}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <!-- AKTİF GÜNÜN SABAH & AKŞAM KARTI -->
          <div id="activeDayCardContainer" class="placement-board-container"></div>
        </div>

        <button class="btn btn-primary" id="saveRoutineBtn" style="width:100%; padding:0.9rem; font-size:1rem; font-weight:600; border-radius:14px; box-shadow:var(--shadow-md);">
          ${isRegularCare ? (I18N.t('createCustomRoutineBtn') || '✨ Kişisel Rutinimi Kaydet ve Gör') : (I18N.t('createBasicRoutineBtn') || '✨ Temel Rutinimi Oluştur')}
        </button>
      </div>
    `;

    setupModal.classList.add('visible');


    // Clear all routine button listener
    const clearBtn = $('#clearAllRoutineBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        const confirmMsg = I18N.t('confirmClearAllRoutine') || 'Haftalık plandaki tüm ürünleri silmek ve sıfırlamak istediğinize emin misiniz?';
        if (confirm(confirmMsg)) {
          daysList.forEach(d => {
            customDays[d.key] = { am: [], pm: [] };
          });
          showAppToast(I18N.t('routineClearedToast') || 'Tüm haftalık plan temizlendi.', 'info');
          renderPlacementBoard();
        }
      });
    }

    // RENDER ACTIVE DAY BOARD
    function renderPlacementBoard() {
      const activeDayObj = daysList.find(d => d.key === activeDayKey) || daysList[0];
      const activeData = customDays[activeDayKey] || { am: [], pm: [] };

      // Update tab button styles and badges
      setupModal.querySelectorAll('.day-tab-btn').forEach(btn => {
        const dKey = btn.dataset.day;
        if (dKey === activeDayKey) {
          btn.classList.add('btn-primary');
          btn.classList.remove('btn-outline');
        } else {
          btn.classList.remove('btn-primary');
          btn.classList.add('btn-outline');
        }
        const badge = btn.querySelector('.day-badge-count');
        if (badge && customDays[dKey]) {
          badge.textContent = customDays[dKey].am.length + customDays[dKey].pm.length;
        }
      });

      const renderSlotItems = (items, slotKey) => {
        if (!items || items.length === 0) {
          return `<div style="font-size:0.8rem; color:var(--text-muted); font-style:italic; padding:0.4rem 0;">${I18N.t('noItemsPlaced') || 'Henüz ürün yerleştirilmedi.'}</div>`;
        }
        return items.map((item, idx) => {
          const name = typeof item === 'string' ? item : item.name;
          const cat = typeof item === 'object' && item.category ? item.category : ((typeof ROUTINE !== 'undefined' && ROUTINE._categorizeProduct) ? ROUTINE._categorizeProduct(name) : 'other');
          const icon = (typeof ROUTINE !== 'undefined' && ROUTINE._getCategoryIcon) ? ROUTINE._getCategoryIcon(cat) : '✨';
          
          let slotMoveBtn = '';
          if (slotKey === 'am') {
            slotMoveBtn = `<button class="btn-mini-action" title="${I18N.t('moveToEvening') || 'Akşama Taşı'}" data-action="moveToPm" data-day="${activeDayKey}" data-slot="am" data-idx="${idx}">🌙</button>`;
          } else {
            slotMoveBtn = `<button class="btn-mini-action" title="${I18N.t('moveToMorning') || 'Sabaha Taşı'}" data-action="moveToAm" data-day="${activeDayKey}" data-slot="pm" data-idx="${idx}">☀️</button>`;
          }

          return `
            <div class="placed-prod-item" data-day="${activeDayKey}" data-slot="${slotKey}" data-idx="${idx}">
              <div class="placed-prod-info">
                <span>${icon}</span>
                <span class="placed-prod-name" title="${name}">${name}</span>
              </div>
              <div class="placed-prod-actions">
                ${slotMoveBtn}
                <button class="btn-mini-action delete" title="${I18N.t('delete') || 'Sil'}" data-action="remove" data-day="${activeDayKey}" data-slot="${slotKey}" data-idx="${idx}">✕</button>
              </div>
            </div>
          `;
        }).join('');
      };

      const container = $('#activeDayCardContainer');
      if (!container) return;

      container.innerHTML = `
        <div style="background:var(--bg-card); border:1px solid var(--border-medium); border-radius:16px; padding:1.2rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; flex-wrap:wrap; gap:0.5rem; border-bottom:1px solid rgba(0,0,0,0.06); padding-bottom:0.6rem;">
            <h4 style="margin:0; font-size:1.02rem; color:var(--text-main); display:flex; align-items:center; gap:0.4rem;">
              <span>📅</span> <strong>${I18N.t(activeDayObj.labelKey)}</strong>
            </h4>
            <button class="btn btn-sm btn-outline" id="copyDayToAllBtn" type="button" style="font-size:0.75rem; border-radius:20px; padding:0.3rem 0.8rem;">
              ${I18N.t('copyDayToAll') || '📋 Bu Günü Tüm Günlere Kopyala'}
            </button>
          </div>

          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap:1rem;">
            <!-- Sabah Rutini Slotu -->
            <div class="placement-slot-card morning-slot" style="background:rgba(254, 249, 195, 0.4); border-color:#fef08a;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
                <h5 style="margin:0; font-size:0.88rem; color:#856404; display:flex; align-items:center; gap:0.4rem;">
                  <span>☀️</span> ${I18N.t('dayAm') || 'Sabah Rutini'}
                </h5>
                <span id="activeMorningCount" style="font-size:0.72rem; background:white; padding:0.12rem 0.5rem; border-radius:20px; color:#856404; font-weight:600;">${activeData.am.length}</span>
              </div>
              <div id="activeMorningList" style="display:flex; flex-direction:column; gap:0.4rem; min-height:30px;">
                ${renderSlotItems(activeData.am, 'am')}
              </div>
              <div style="margin-top:0.6rem; display:flex; gap:0.4rem;">
                <input type="text" id="activeMorningQuickInput" placeholder="${I18N.t('directAddPlaceholder') || '+ Bu sabah adımına doğrudan ürün yaz...'}" style="flex:1; padding:0.45rem 0.75rem; font-size:0.8rem; border-radius:8px; border:1px solid #ffeeba; background:white;">
                <button class="btn btn-sm btn-secondary" id="activeMorningQuickBtn" type="button" style="padding:0.45rem 0.8rem; font-size:0.78rem;">${I18N.t('directAddBtn') || 'Ekle'}</button>
              </div>
            </div>

            <!-- Akşam Rutini Slotu -->
            <div class="placement-slot-card evening-slot" style="background:rgba(224, 231, 255, 0.4); border-color:#c7d2fe;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
                <h5 style="margin:0; font-size:0.88rem; color:#1e1b4b; display:flex; align-items:center; gap:0.4rem;">
                  <span>🌙</span> ${I18N.t('dayPm') || 'Akşam Rutini'}
                </h5>
                <span id="activeEveningCount" style="font-size:0.72rem; background:white; padding:0.12rem 0.5rem; border-radius:20px; color:#1e1b4b; font-weight:600;">${activeData.pm.length}</span>
              </div>
              <div id="activeEveningList" style="display:flex; flex-direction:column; gap:0.4rem; min-height:30px;">
                ${renderSlotItems(activeData.pm, 'pm')}
              </div>
              <div style="margin-top:0.6rem; display:flex; gap:0.4rem;">
                <input type="text" id="activeEveningQuickInput" placeholder="${I18N.t('directAddPlaceholder') || '+ Bu adıma doğrudan ürün yaz...'}" style="flex:1; padding:0.45rem 0.75rem; font-size:0.8rem; border-radius:8px; border:1px solid #c7d2fe; background:white;">
                <button class="btn btn-sm btn-secondary" id="activeEveningQuickBtn" type="button" style="padding:0.45rem 0.8rem; font-size:0.78rem;">${I18N.t('directAddBtn') || 'Ekle'}</button>
              </div>
            </div>
          </div>
        </div>
      `;

      // Copy this day to all days listener
      const copyBtn = $('#copyDayToAllBtn');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          const srcAm = customDays[activeDayKey].am.map(i => ({ ...i }));
          const srcPm = customDays[activeDayKey].pm.map(i => ({ ...i }));
          daysList.forEach(d => {
            customDays[d.key] = {
              am: srcAm.map(i => ({ ...i })),
              pm: srcPm.map(i => ({ ...i }))
            };
          });
          showAppToast(I18N.t('copiedDaySuccess') || 'Rutin tüm günlere başarıyla kopyalandı! ✨', 'success');
          renderPlacementBoard();
        });
      }

      // Quick-add for active day morning
      const mQInput = $('#activeMorningQuickInput');
      const mQBtn = $('#activeMorningQuickBtn');
      if (mQBtn && mQInput) {
        mQBtn.addEventListener('click', () => {
          const val = mQInput.value.trim();
          if (val) {
            const cat = (typeof ROUTINE !== 'undefined' && ROUTINE._categorizeProduct) ? ROUTINE._categorizeProduct(val) : 'other';
            customDays[activeDayKey].am.push({ name: val, category: cat });
            mQInput.value = '';
            renderPlacementBoard();
          }
        });
        mQInput.addEventListener('keypress', (e) => {
          if (e.key === 'Enter') { e.preventDefault(); mQBtn.click(); }
        });
      }

      // Quick-add for active day evening
      const eQInput = $('#activeEveningQuickInput');
      const eQBtn = $('#activeEveningQuickBtn');
      if (eQBtn && eQInput) {
        eQBtn.addEventListener('click', () => {
          const val = eQInput.value.trim();
          if (val) {
            const cat = (typeof ROUTINE !== 'undefined' && ROUTINE._categorizeProduct) ? ROUTINE._categorizeProduct(val) : 'other';
            customDays[activeDayKey].pm.push({ name: val, category: cat });
            eQInput.value = '';
            renderPlacementBoard();
          }
        });
        eQInput.addEventListener('keypress', (e) => {
          if (e.key === 'Enter') { e.preventDefault(); eQBtn.click(); }
        });
      }

      // Item action buttons (Move to PM, Move to AM, Remove)
      container.querySelectorAll('.placed-prod-actions button').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const action = btn.dataset.action;
          const idx = parseInt(btn.dataset.idx);
          const day = btn.dataset.day;
          const slot = btn.dataset.slot;

          if (action === 'moveToPm' && customDays[day]) {
            const [moved] = customDays[day].am.splice(idx, 1);
            if (moved) customDays[day].pm.push(moved);
          } else if (action === 'moveToAm' && customDays[day]) {
            const [moved] = customDays[day].pm.splice(idx, 1);
            if (moved) customDays[day].am.push(moved);
          } else if (action === 'remove' && customDays[day]) {
            const targetList = slot === 'am' ? customDays[day].am : customDays[day].pm;
            const targetItem = targetList[idx];
            const targetName = targetItem ? (typeof targetItem === 'string' ? targetItem : targetItem.name) : '';

            // Count occurrences of this product across all 7 days
            let totalOccurrences = 0;
            daysList.forEach(d => {
              (customDays[d.key].am || []).forEach(i => {
                const n = typeof i === 'string' ? i : i.name;
                if (n && n.toLowerCase() === (targetName || '').toLowerCase()) totalOccurrences++;
              });
              (customDays[d.key].pm || []).forEach(i => {
                const n = typeof i === 'string' ? i : i.name;
                if (n && n.toLowerCase() === (targetName || '').toLowerCase()) totalOccurrences++;
              });
            });

            if (totalOccurrences > 1 && targetName) {
              const confirmAll = confirm(I18N.t('removeEverywhereConfirm', {name: targetName, count: totalOccurrences}));
              if (confirmAll) {
                // Remove from ALL days and slots
                daysList.forEach(d => {
                  customDays[d.key].am = (customDays[d.key].am || []).filter(i => {
                    const n = typeof i === 'string' ? i : i.name;
                    return n && n.toLowerCase() !== targetName.toLowerCase();
                  });
                  customDays[d.key].pm = (customDays[d.key].pm || []).filter(i => {
                    const n = typeof i === 'string' ? i : i.name;
                    return n && n.toLowerCase() !== targetName.toLowerCase();
                  });
                });
                showAppToast(I18N.t('removedEverywhere', {name: targetName}), 'info');
              } else {
                // Remove only from this slot
                if (slot === 'am') customDays[day].am.splice(idx, 1);
                else if (slot === 'pm') customDays[day].pm.splice(idx, 1);
              }
            } else {
              // Single occurrence, remove directly
              if (slot === 'am') customDays[day].am.splice(idx, 1);
              else if (slot === 'pm') customDays[day].pm.splice(idx, 1);
            }
          }
          renderPlacementBoard();
        });
      });
    }

    // Attach day tab click listener
    setupModal.querySelectorAll('.day-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeDayKey = btn.dataset.day;
        renderPlacementBoard();
      });
    });

    renderPlacementBoard();

    // Back to home button
    if ($('#routineSetupBackToHome')) {
      $('#routineSetupBackToHome').addEventListener('click', () => {
        setupModal.classList.remove('visible');
        goHome();
      });
    }

    // Care habit choices listener (Regular vs Non-regular)
    $('#careHabitChoices').querySelectorAll('.choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        $('#careHabitChoices').querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        isRegularCare = (btn.dataset.val === 'regularly');
        selectedFreq = isRegularCare ? 'regularly' : 'never';

        const basicNotice = $('#basicRoutineNotice');
        const customSec = $('#customProductsSection');
        const saveBtn = $('#saveRoutineBtn');

        if (!isRegularCare) {
          if (basicNotice) basicNotice.style.display = 'block';
          if (customSec) customSec.style.display = 'none';
          if (saveBtn) saveBtn.textContent = I18N.t('createBasicRoutineBtn') || '✨ Temel Rutinimi Oluştur';
        } else {
          if (basicNotice) basicNotice.style.display = 'none';
          if (customSec) customSec.style.display = 'block';
          if (saveBtn) saveBtn.textContent = I18N.t('createCustomRoutineBtn') || '✨ Kişisel Rutinimi Kaydet ve Gör';
        }
      });
    });

    // Product addition from top bar
    const prodInput = $('#customProdInput');
    const slotSelect = $('#prodSlotSelect');
    const catSelect = $('#prodCategorySelect');

    const addProductToRoutine = (name) => {
      const trimmed = (name || '').trim();
      if (!trimmed) return;
      const slotVal = slotSelect ? slotSelect.value : 'all_am';
      let cat = catSelect ? catSelect.value : 'auto';
      if (cat === 'auto') {
        cat = (typeof ROUTINE !== 'undefined' && ROUTINE._categorizeProduct) ? ROUTINE._categorizeProduct(trimmed) : 'other';
      }

      const item = { name: trimmed, category: cat };

      if (slotVal === 'all_am') {
        daysList.forEach(d => customDays[d.key].am.push({ ...item }));
      } else if (slotVal === 'all_pm') {
        daysList.forEach(d => customDays[d.key].pm.push({ ...item }));
      } else if (slotVal === 'all_both') {
        daysList.forEach(d => {
          customDays[d.key].am.push({ ...item });
          customDays[d.key].pm.push({ ...item });
        });
      } else if (slotVal.includes('_')) {
        const [targetDay, targetSlot] = slotVal.split('_');
        if (customDays[targetDay]) {
          if (targetSlot === 'am') customDays[targetDay].am.push({ ...item });
          else if (targetSlot === 'pm') customDays[targetDay].pm.push({ ...item });
          activeDayKey = targetDay;
        }
      }

      if (prodInput) prodInput.value = '';
      renderPlacementBoard();
    };

    if ($('#addCustomProdBtn') && prodInput) {
      $('#addCustomProdBtn').addEventListener('click', () => {
        addProductToRoutine(prodInput.value);
      });
    }

    if (prodInput) {
      setupAutocomplete(prodInput, (selectedVal) => {
        addProductToRoutine(selectedVal);
      }, 'top');

      prodInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          addProductToRoutine(prodInput.value);
        }
      });
    }

    // Save Routine Button
    $('#saveRoutineBtn').addEventListener('click', () => {
      let profile = (typeof AUTH !== 'undefined' ? AUTH.getSkinProfile() : null) || {};
      if (currentSkinType) {
        profile.primaryType = currentSkinType;
      }

      if (!isRegularCare) {
        // CASE: User does NOT do regular skincare -> Generate clean Temel Cilt Bakım Rutini
        selectedFreq = 'never';
        AUTH.saveRoutineSettings('never', [], 'both', null);

        profile.isBasic = true;
        profile.frequency = 'never';
        profile.products = [];
        profile.customRoutine = null;
        profile.starSeries = null;
        AUTH.saveSkinProfile(profile);
        try { localStorage.removeItem('SKINCHECK_GuestRoutine'); } catch (e) {}

        const routine = ROUTINE.generate({
          ...profile,
          isBasic: true,
          frequency: 'never',
          products: [],
          customRoutine: null
        });
        AUTH.saveRoutine(routine);

        if (typeof AUTH !== 'undefined' && AUTH.syncWithBackend) {
          AUTH.syncWithBackend();
        }

        setupModal.classList.remove('visible');
        renderRoutine(profile);
      } else {
        // CASE: User DOES regular skincare -> Generate from customized 7 days
        selectedFreq = 'regularly';

        const allProdsSet = new Set();
        const amUniqueSet = new Set();
        const pmUniqueSet = new Set();
        const seenAmItems = [];
        const seenPmItems = [];

        daysList.forEach(d => {
          (customDays[d.key].am || []).forEach(i => {
            const n = typeof i === 'string' ? i : i.name;
            if (n) {
              allProdsSet.add(n);
              if (!amUniqueSet.has(n)) {
                amUniqueSet.add(n);
                seenAmItems.push(typeof i === 'object' ? i : { name: n, category: 'auto' });
              }
            }
          });
          (customDays[d.key].pm || []).forEach(i => {
            const n = typeof i === 'string' ? i : i.name;
            if (n) {
              allProdsSet.add(n);
              if (!pmUniqueSet.has(n)) {
                pmUniqueSet.add(n);
                seenPmItems.push(typeof i === 'object' ? i : { name: n, category: 'auto' });
              }
            }
          });
        });
        const allProds = Array.from(allProdsSet).filter(Boolean);

        if (allProds.length === 0) {
          showAppToast(I18N.t('pleaseAddProductNotice') || 'Lütfen rutininize en az bir ürün ekleyin.', 'error');
          if (prodInput) prodInput.focus();
          return;
        }

        const customRoutine = {
          days: customDays,
          morning: seenAmItems,
          evening: seenPmItems,
          weekly: []
        };

        profile.isBasic = false;
        profile.frequency = 'regularly';
        profile.products = allProds;
        profile.customRoutine = customRoutine;

        // Prune starSeries so deleted products aren't lingering in activeProduct or waitingQueue
        let starSeries = profile.starSeries || { activeProduct: null, startDate: null, waitingQueue: [] };
        if (starSeries.activeProduct && !allProds.includes(starSeries.activeProduct)) {
          starSeries.activeProduct = null;
          starSeries.startDate = null;
        }
        if (starSeries.waitingQueue && Array.isArray(starSeries.waitingQueue)) {
          starSeries.waitingQueue = starSeries.waitingQueue.filter(p => allProds.includes(p));
        }

        const isSeriousActive = (name) => ['retinol', 'retinal', 'azelaic', 'vitamin c', 'c vitamin', 'aha', 'bha', 'glycolic', 'salicylic', 'ascorbic', 'asit', 'kil', 'clay'].some(a => name.toLowerCase().includes(a));
        const newActives = allProds.filter(p => isSeriousActive(p));

        if (newActives.length > 0) {
          if (!starSeries.activeProduct) {
            starSeries.activeProduct = newActives[0];
            starSeries.startDate = new Date().toISOString();
            starSeries.waitingQueue = newActives.slice(1);
          } else {
            newActives.forEach(a => {
              if (a !== starSeries.activeProduct && !starSeries.waitingQueue.includes(a)) {
                starSeries.waitingQueue.push(a);
              }
            });
          }
        } else {
          starSeries = { activeProduct: null, startDate: null, waitingQueue: [] };
        }
        profile.starSeries = starSeries;

        AUTH.saveRoutineSettings('regularly', allProds, 'both', customRoutine);
        AUTH.saveSkinProfile(profile);

        const routine = ROUTINE.generate({
          ...profile,
          frequency: 'regularly',
          products: allProds,
          customRoutine
        });
        AUTH.saveRoutine(routine);

        if (typeof AUTH !== 'undefined' && AUTH.syncWithBackend) {
          AUTH.syncWithBackend();
        }

        setupModal.classList.remove('visible');
        renderRoutine(profile);
      }
    });
    window.refreshRoutineSetupLanguage = () => {
      const values = {};
      ['customProdInput','prodSlotSelect','prodCategorySelect','activeMorningQuickInput','activeEveningQuickInput'].forEach(id => {
        const el = document.getElementById(id); if (el) values[id] = el.value;
      });
      renderRoutineQuestionnaire({isRegularCare,activeDayKey,customDays:JSON.parse(JSON.stringify(customDays))});
      Object.entries(values).forEach(([id,value]) => { const el=document.getElementById(id); if (el) el.value=value; });
    };
  }

  window.renderRoutineQuestionnaire = renderRoutineQuestionnaire;

  window.goHome = goHome;

  window.openProductForAnalysis = openProductForAnalysis;

  window.navigateBack = navigateBack;

  
  // ===== TOAST & NOTIFICATION HELPERS =====
  window.showAppToast = function(message, type = 'info', duration = 4000) {
    let container = document.getElementById('appToastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'appToastContainer';
      container.className = 'app-toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'app-toast toast-' + type;
    const icon = type === 'success' ? '✨' : (type === 'warning' ? '⚠️' : '🔔');
    toast.textContent = icon + ' ' + message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-15px) scale(0.95)';
      setTimeout(() => toast.remove(), 320);
    }, duration);
  };

  function getLocalDateStr(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function getActiveUserKey() {
    try {
      if (typeof AUTH !== 'undefined') {
        const u = AUTH.getCurrentUser();
        if (u && u.email) return u.email.toLowerCase().trim().replace(/[^a-z0-9]/g, '_');
      }
    } catch(e) {}
    return 'guest';
  }

  function getRoutineCheckKey(type, dateStr, userKey = null) {
    const uKey = userKey || getActiveUserKey();
    return `routine_streak_${uKey}_${type}_done_${dateStr}`;
  }

  function isRoutineItemDone(type, dateStr, userKey = null) {
    const uKey = userKey || getActiveUserKey();
    if (AUTH.isLoggedIn() && uKey === getActiveUserKey()) return AUTH.getRoutineCheck(type, dateStr);
    const specificKey = getRoutineCheckKey(type, dateStr, uKey);
    const val = localStorage.getItem(specificKey);
    if (val !== null) return val === 'true';

    // Fallback for guest or legacy
    if (uKey === 'guest') {
      const oldKey = type + '_done_' + dateStr;
      return localStorage.getItem(oldKey) === 'true';
    }
    return false;
  }

  function setRoutineItemDone(type, dateStr, isDone, userKey = null) {
    const uKey = userKey || getActiveUserKey();
    if (AUTH.isLoggedIn() && uKey === getActiveUserKey()) { AUTH.saveRoutineCheck(type, dateStr, isDone); return; }
    const specificKey = getRoutineCheckKey(type, dateStr, uKey);
    if (isDone) {
      localStorage.setItem(specificKey, 'true');
    } else {
      localStorage.removeItem(specificKey);
    }
    if (uKey === 'guest') {
      const oldKey = type + '_done_' + dateStr;
      if (isDone) localStorage.setItem(oldKey, 'true');
      else localStorage.removeItem(oldKey);
    }
  }

  function calculateRoutineStreak(targetUserKey = null) {
    const uKey = targetUserKey || getActiveUserKey();
    const todayStr = getLocalDateStr();
    const todayAm = isRoutineItemDone('am', todayStr, uKey);
    const todayPm = isRoutineItemDone('pm', todayStr, uKey);
    const todayDone = todayAm && todayPm;

    let streak = 0;
    let yesterdayStreak = 0;

    // Calculate streak backwards from yesterday
    let checkDate = new Date();
    while (true) {
      checkDate.setDate(checkDate.getDate() - 1);
      const pStr = getLocalDateStr(checkDate);
      const pAm = isRoutineItemDone('am', pStr, uKey);
      const pPm = isRoutineItemDone('pm', pStr, uKey);
      if (pAm && pPm) {
        yesterdayStreak++;
      } else {
        break; // Streak broken if either AM or PM was missing
      }
    }

    // Yesterday's series remains active while today's routine is still in progress.
    streak = yesterdayStreak + (todayDone ? 1 : 0);

    // Keep streak updated on active user object if logged in
    if (typeof AUTH !== 'undefined' && uKey !== 'guest') {
      const u = AUTH.getCurrentUser();
      if (u) u.streak = streak;
    }

    return {
      streak,
      todayDone,
      yesterdayStreak,
      todayAm,
      todayPm,
      userKey: uKey
    };
  }

  function getTodaySpecialDays(profile, routine) {
    if (!profile) return [];
    const today = new Date();
    const dayIdx = today.getDay(); // 0: Sun, 1: Mon, 2: Tue, 3: Wed, 4: Thu, 5: Fri, 6: Sat
    const engDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const todayDayName = engDays[dayIdx];

    const isBasic = profile.isBasic === true || profile.frequency === 'never' || (routine && routine.isBasic);
    if (isBasic) return [];
    const custom = profile.customRoutine || {};

    // Collect all ACTUAL active products (excluding generic routine step titles)
    const prodsSet = new Set();
    if (!isBasic) {
      (profile.products || []).forEach(p => { if (p) prodsSet.add(p); });
      if (custom.days) {
        Object.values(custom.days).forEach(d => {
          (d.am || []).forEach(i => { const n = typeof i === 'string' ? i : i.name; if (n) prodsSet.add(n); });
          (d.pm || []).forEach(i => { const n = typeof i === 'string' ? i : i.name; if (n) prodsSet.add(n); });
        });
      }
      (custom.morning || []).forEach(i => { const n = typeof i === 'string' ? i : (i.name || i.title); if (n) prodsSet.add(n); });
      (custom.evening || []).forEach(i => { const n = typeof i === 'string' ? i : (i.name || i.title); if (n) prodsSet.add(n); });
      (custom.weekly || []).forEach(i => { const n = typeof i === 'string' ? i : (i.name || i.title); if (n) prodsSet.add(n); });
    }
    const text = Array.from(prodsSet).join(' ').toLowerCase();

    let schedToday = null;
    if (routine?.schedule) {
      schedToday = routine.schedule.find(d => d.dayName === todayDayName);
    }

    const list = [];

    // 1. C Vitamini: Only if user actually has a vitamin C product
    if (!isBasic) {
      const hasVitC = text.includes('vitamin c') || text.includes('c vitamini') || text.includes('ascorbic') || text.includes('vit c') ||
                      (schedToday?.am?.some(s => (s.products && s.products.some(p => p.toLowerCase().includes('c vitamin') || p.toLowerCase().includes('vitamin c')))));
      const isVitCDay = [0, 1, 3, 5].includes(dayIdx) || (schedToday?.am?.some(s => s.title && (s.title.toLowerCase().includes('vitamin c') || s.title.toLowerCase().includes('c vitamin'))));
      if (hasVitC && isVitCDay) {
        list.push({
          key: 'vitc',
          icon: '🍊',
          title: I18N.t('vitCDayTitle') || 'C Vitamini Günü 🍊',
          message: I18N.t('vitCDayNotice') || 'Bugün C Vitamini günü! Güneş koruyucu öncesi antioksidan koruma için sabah rutinine eklemeyi unutma.',
          timeSlot: 'morning'
        });
      }

      // 2. Retinol: Only if user actually has a retinol product
      const hasRetinol = text.includes('retinol') || text.includes('retinal') || text.includes('ретенол') ||
                         (schedToday && ((schedToday.notifications?.includes('retinol')) || (schedToday.pm?.some(s => s.title && s.title.toLowerCase().includes('retinol')))));
      const isRetinolDay = [2, 4, 6].includes(dayIdx) || (schedToday?.notifications?.includes('retinol'));
      if (hasRetinol && isRetinolDay) {
        list.push({
          key: 'retinol',
          icon: '🔬',
          title: I18N.t('retinolDayTitle') || 'Retinol Günü 🔬',
          message: I18N.t('retinolDayNotice') || 'Bu akşam Retinol günü! Cildini temizleyip kuruladıktan sonra uygula ve bolca nemlendir.',
          timeSlot: 'evening'
        });
      }
    }

    // 3. Kil Maskesi / Maske (Çarşamba, Pazar: 3, 0)
    const hasClayMask = text.includes('kil') || text.includes('clay') || text.includes('mask') || text.includes('maske') ||
                        (schedToday && ((schedToday.notifications?.includes('mask')) || (schedToday.pm?.some(s => s.title && s.title.toLowerCase().includes('mask')))));
    const isMaskDay = [0, 3].includes(dayIdx) || (schedToday?.notifications?.includes('mask'));
    if (hasClayMask && isMaskDay) {
      const isKil = text.includes('kil') || text.includes('clay');
      list.push({
        key: 'mask',
        icon: '🧖‍♀️',
        title: isKil ? (I18N.t('clayMaskDayTitle') || 'Kil Maskesi Günü 🧖‍♀️') : `${I18N.t('stepMask')} ${I18N.t('todayBadge') || '🧖‍♀️'}`,
        message: isKil
          ? (I18N.t('clayMaskDayNotice') || 'Bugün Kil Maskesi günü! Gözeneklerini derinlemesine arındırmak için harika bir gün.')
          : (I18N.t('descWeeklyMask') || 'Haftalık dinlenme ve yoğun nem desteği ile cilt bariyerini güçlendirin.'),
        timeSlot: 'evening'
      });
    }

    return list;
  }

  function triggerSpecialNotifications(specials) {
    if (!specials || specials.length === 0) return;
    const todayStr = getLocalDateStr();

    // 1. In-App Toast (once per session)
    specials.forEach(s => {
      const toastKey = 'toast_shown_' + s.key + '_' + todayStr;
      if (!sessionStorage.getItem(toastKey)) {
        sessionStorage.setItem(toastKey, 'true');
        showAppToast('🔔 ' + s.title + ': ' + s.message, 'info', 6000);
      }
    });

    // 2. Native Web Browser Notification (if permission granted)
    if (typeof Notification !== 'undefined') {
      if (Notification.permission === 'granted') {
        specials.forEach(s => {
          const notifKey = 'notif_sent_' + s.key + '_' + todayStr;
          if (!localStorage.getItem(notifKey)) {
            localStorage.setItem(notifKey, 'true');
            try {
              new Notification(s.title, {
                body: s.message,
                icon: 'icon.png'
              });
            } catch (e) {}
          }
        });
      }
    }
  }

  window.requestBrowserNotificationPermission = function() {
    if (typeof Notification !== 'undefined') {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          showAppToast(I18N.t('notifPermissionGranted') || 'Bildirim izinleri başarıyla açıldı! 🔔', 'success');
          const btn = document.getElementById('btnEnableBrowserNotif');
          if (btn) btn.style.display = 'none';
          const profile = AUTH.getSkinProfile();
          const settings = AUTH.getRoutineSettings();
          const routine = ROUTINE.generate({ ...profile, ...settings });
          const specials = getTodaySpecialDays(profile, routine);
          triggerSpecialNotifications(specials);
        }
      });
    }
  };

  window.toggleRoutineDone = function(type) {
    const uKey = getActiveUserKey();
    const todayStr = getLocalDateStr();
    const isDone = isRoutineItemDone(type, todayStr, uKey);

    const wasAmDone = isRoutineItemDone('am', todayStr, uKey);
    const wasPmDone = isRoutineItemDone('pm', todayStr, uKey);
    const wasBothDoneBefore = wasAmDone && wasPmDone;

    // Toggle
    setRoutineItemDone(type, todayStr, !isDone, uKey);

    const nowAmDone = isRoutineItemDone('am', todayStr, uKey);
    const nowPmDone = isRoutineItemDone('pm', todayStr, uKey);
    const isBothDoneNow = nowAmDone && nowPmDone;

    const streakInfo = calculateRoutineStreak(uKey);

    if (typeof AUTH !== 'undefined') {
      AUTH.updateCurrentStreak(streakInfo.streak);
    }

    if (isBothDoneNow && !wasBothDoneBefore) {
      const streakMsg = (I18N.t('streakCompletedToast') || '✨ Tebrikler! Bugünkü bakım serinizi tamamladınız: {streak} ✨').replace('{streak}', streakInfo.streak);
      showAppToast(streakMsg, 'success', 5000);
    } else if (!isBothDoneNow && wasBothDoneBefore) {
      showAppToast(I18N.t('streakBrokenToast') || 'Rutin işareti kaldırıldı.', 'info', 3000);
    }

    // Rerender to update UI state
    const profile = AUTH.getSkinProfile();
    if (profile) {
      renderRoutine(profile, false);
    }
  };

  window.activateNextStar = function() {

    const profile = AUTH.getSkinProfile();

    if (!profile || !profile.starSeries) return;

    const starSeries = profile.starSeries;

    if (starSeries.waitingQueue && starSeries.waitingQueue.length > 0) {

      starSeries.activeProduct = starSeries.waitingQueue.shift();

      starSeries.startDate = new Date().toISOString();

      AUTH.saveSkinProfile(profile);

      renderRoutine(profile, false);

    }

  };

  window.reorderRoutineStep = function(slotKey, idx, direction) {
    let profile = (typeof AUTH !== 'undefined' ? AUTH.getSkinProfile() : null) || { primaryType: 'normal', concerns: [] };
    const settings = (typeof AUTH !== 'undefined' ? AUTH.getRoutineSettings() : null) || {};
    let customRoutine = profile.customRoutine || settings.customRoutine;

    // If customRoutine doesn't exist yet (e.g. basic routine), build it from current generated routine
    if (!customRoutine) {
      const currentR = ROUTINE.generate({ ...profile, ...settings });
      customRoutine = {
        morning: (currentR.morning || []).map(s => ({ name: s.product || s.title, title: s.title, icon: s.icon, desc: s.desc, category: 'auto' })),
        evening: (currentR.evening || []).map(s => ({ name: s.product || s.title, title: s.title, icon: s.icon, desc: s.desc, category: 'auto' })),
        weekly: (currentR.weekly || []).map(s => ({ name: s.product || s.title, title: s.title, icon: s.icon, desc: s.desc, category: 'auto' }))
      };
      profile.isBasic = false;
    }

    const list = customRoutine[slotKey];
    if (!list || !Array.isArray(list)) return;

    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= list.length) return;

    // Swap items
    const temp = list[idx];
    list[idx] = list[targetIdx];
    list[targetIdx] = temp;

    const allProds = [
      ...customRoutine.morning.map(i => typeof i === 'string' ? i : (i.name || i.title || '')),
      ...customRoutine.evening.map(i => typeof i === 'string' ? i : (i.name || i.title || '')),
      ...customRoutine.weekly.map(i => typeof i === 'string' ? i : (i.name || i.title || ''))
    ].filter(Boolean);

    profile.customRoutine = customRoutine;
    profile.products = allProds;
    if (typeof AUTH !== 'undefined') {
      AUTH.saveSkinProfile(profile);
      AUTH.saveRoutineSettings(profile.frequency || 'regularly', allProds, settings.budgetPreference || 'both', customRoutine);
    }

    // Re-render routine view
    renderRoutine(profile, false);
  };

  // ============================================================
  // ===== ROUTINE RENDERER =====
  // ============================================================

  window.currentRoutineTab = window.currentRoutineTab || 'weekly';
  window.setRoutineTab = function(tab) {
    window.currentRoutineTab = tab;
    const p = (typeof AUTH !== 'undefined' ? AUTH.getSkinProfile() : null) || { primaryType: 'normal', concerns: [] };
    renderRoutine(p, false);
  };

  function renderRoutinePreview() {
    const profile = typeof AUTH !== 'undefined' ? AUTH.getSkinProfile() : null;
    if (profile) {
      renderRoutine(profile, false);
    } else {
      const rs = $('#routineSection');
      if (rs) {
        rs.innerHTML = '';
        rs.style.display = 'none';
      }
    }
  }

  function renderRoutine(profile, addToHistory = true) {
    if (!profile) { profile = AUTH.getSkinProfile() || { primaryType: 'normal', concerns: [] }; }
    const settings = AUTH.getRoutineSettings() || {};

    const isBasic = profile.isBasic === true || settings.frequency === 'never' || profile.frequency === 'never';
    const activeProfile = {
      ...profile,
      primaryType: profile.primaryType || 'normal',
      isBasic: isBasic,
      frequency: isBasic ? 'never' : (profile.frequency || settings.frequency || 'regularly'),
      customRoutine: isBasic ? null : (profile.customRoutine || settings.customRoutine || null),
      products: isBasic ? [] : (profile.products || settings.products || [])
    };

    const routine = ROUTINE.generate(activeProfile);
    const section = $('#routineSection');
    if (!section) return;

    if (addToHistory && currentView.type !== 'routine') {
      pushToHistory(currentView.type, currentView.data);
    }

    currentView = { type: 'routine', data: activeProfile };

    // Hide other sections to make it standalone
    if ($('.hero-section')) $('.hero-section').style.display = 'none';
    const _cs2 = $('.input-section'); if (_cs2) _cs2.style.display = 'none';
    $('#resultsSection').style.display = 'none';
    $('#ingredientSection').style.display = 'none';
    section.style.display = 'block';

    const emoji = SKINQUIZ.getTypeEmoji(activeProfile.primaryType);
    const label = SKINQUIZ.getTypeLabel(activeProfile.primaryType, I18N.currentLang);

    let html = `

      <div class="routine-header">

        <button class="btn btn-secondary btn-sm back-to-home" id="routineHeaderBackToHome" onclick="goHome()" style="margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.5rem; border-radius: 50px;">

          <span>←</span> ${I18N.t('backToHome')}

        </button>

        <div class="routine-type-badge">

          <span class="routine-emoji">${emoji}</span>

          <div class="routine-type-info">

            <h2>${label}</h2>

            <p>${I18N.t('personalizedRoutine')}</p>

          </div>

        </div>

      </div>

    `;

    // Hide other sections to make it standalone

    if ($('.hero-section')) if ($('.hero-section')) $('.hero-section').style.display = 'none';

    const _cs3 = $('.input-section'); if (_cs3) _cs3.style.display = 'none';

    $('#resultsSection').style.display = 'none';

    $('#ingredientSection').style.display = 'none';

    let retestHTML = '';

    if (ROUTINE.isReTestNeeded(settings?.lastQuizDate)) {

      retestHTML = `

        <div class="retest-banner prominent" style="background:linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));color:white;padding:1.5rem;border-radius:16px;margin-bottom:2rem;display:flex;justify-content:space-between;align-items:center;box-shadow:var(--shadow-lg);animation:pulse 2s infinite;">

          <div style="flex:1;">

            <strong style="font-size:1.2rem;">🔔 ${I18N.t('retestTimeTitle')}</strong>

            <p style="font-size:0.9rem;opacity:0.95;margin-top:0.3rem;">

              ${I18N.t('retestTimeDesc')}

            </p>

          </div>

          <button class="btn" id="startReTest" style="background:white;color:var(--accent-primary);font-weight:700;padding:0.8rem 1.5rem;border-radius:30px;min-width:140px;">${I18N.t('startTest')}</button>

        </div>

      `;

    }

    let alertsHTML = '';

    if (!activeProfile.isBasic && profile.starSeries) {
       const starSeries = profile.starSeries;
       const currentProds = activeProfile.products || [];
       if (starSeries.activeProduct && !currentProds.includes(starSeries.activeProduct)) {
          starSeries.activeProduct = null;
          starSeries.startDate = null;
       }
       if (starSeries.waitingQueue && Array.isArray(starSeries.waitingQueue)) {
          starSeries.waitingQueue = starSeries.waitingQueue.filter(p => currentProds.includes(p));
       }

       if (starSeries.activeProduct || (starSeries.waitingQueue && starSeries.waitingQueue.length > 0)) {
          let daysPassed = 15;
          if (starSeries.activeProduct && starSeries.startDate) {
             daysPassed = Math.floor((new Date() - new Date(starSeries.startDate)) / (1000 * 60 * 60 * 24));
          }

          let content = '';
          if (starSeries.activeProduct && daysPassed < 14) {
             const daysLeft = 14 - daysPassed;
             content = `
               <div style="margin-bottom:0.5rem;">
                  <strong style="color:var(--accent-primary); font-size:1.05rem;">✨ ${I18N.t('starSeriesOngoing')}: ${starSeries.activeProduct}</strong><br>
                  <span style="font-size:0.85rem; color:var(--text-secondary);">${I18N.t('starSeriesDaysLeft', {days: daysLeft})}</span>
               </div>
             `;
             if (starSeries.waitingQueue && starSeries.waitingQueue.length > 0) {
                content += `<div style="font-size:0.85rem; padding-top:0.5rem; border-top:1px solid rgba(0,0,0,0.1);"><strong>${I18N.t('starSeriesQueue')}:</strong> ${starSeries.waitingQueue.join(', ')} (${I18N.t('starSeriesQueueNote')})</div>`;
             }
          } else if (starSeries.waitingQueue && starSeries.waitingQueue.length > 0) {
             content = `
               <div style="margin-bottom:0.5rem;">
                  <strong style="color:#2ecc71; font-size:1.05rem;">🌟 ${I18N.t('starSeriesCompleted')}</strong><br>
                  <span style="font-size:0.85rem; color:var(--text-secondary);">${I18N.t('starSeriesCompletedDesc', {product: starSeries.waitingQueue[0]})}</span>
               </div>
               <button class="btn btn-sm btn-primary" onclick="window.activateNextStar()" style="margin-top:0.5rem; border-radius:50px;">${I18N.t('startNextProduct')}</button>
             `;
          }

          if (content) {
             alertsHTML += `
               <div class="star-series-banner" style="background:var(--bg-card); border: 2px solid #fbc531; border-radius:12px; padding:1.2rem; margin-bottom:1.5rem; box-shadow:0 4px 12px rgba(251, 197, 49, 0.15);">
                  <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:0.5rem;">
                     <span style="font-size:1.5rem;">⭐</span>
                     <h3 style="margin:0; font-size:1.1rem; color:#fbc531;">${I18N.t('starSeriesTitle')}</h3>
                  </div>
                  ${content}
               </div>
             `;
          }
       }
    }

    let conflictHTML = '';
    if (routine.routineConflicts && routine.routineConflicts.length > 0) {
      conflictHTML = `
        <div class="routine-conflicts-banner" style="margin-bottom:1.5rem;">
          ${routine.routineConflicts.map(c => `
            <div class="compat-result danger" style="padding:0.85rem 1rem; border-radius:12px; margin-bottom:0.5rem; font-size:0.85rem; display:flex; align-items:center; gap:0.6rem;">
              <span style="font-size:1.3rem;">⚠️</span>
              <div><strong>${I18N.t('warning') || 'Uyarı'}:</strong> ${c.msg}</div>
            </div>
          `).join('')}
        </div>
      `;
    }

    const renderStep = (step, idPrefix, idx = 0, totalCount = 1, slotKey = 'morning') => {
      const isCustomProduct = !routine.isBasic && !!step.product && step.product !== step.title;

      let actionHTML = '';
      if (isCustomProduct) {
        actionHTML = `
          <div style="margin-top:0.75rem; display:flex; gap:0.5rem; align-items:center;">
            <button class="btn btn-sm btn-outline btn-examine-mini" style="font-size:0.8rem; border-radius:20px;" onclick="event.stopPropagation(); openProductForAnalysis('${step.product.replace(/'/g, "\\'")}')">
              🔍 ${I18N.t('examine') || 'Ürün İçeriğini İncele'}
            </button>
          </div>
        `;
      }

      const skinTypeLabel = label || (typeof SKINQUIZ !== 'undefined' ? SKINQUIZ.getTypeLabel(activeProfile.primaryType || routine.skinType || 'normal', I18N.currentLang) : 'Cilt Tipiniz');

      return `
        <div class="routine-step open" id="${idPrefix}-${step.order}">
          <div class="step-header">
            <div style="display:flex; align-items:center; gap:0.75rem;">
              <div class="step-icon">${step.icon}</div>
              <div class="step-title-area">
                <h4>${step.title}</h4>
                ${isCustomProduct ? `
                  <div class="selected-product-name" id="${idPrefix}-name-${step.order}" style="font-size:0.8rem; color:var(--accent-primary); font-weight:600; margin-top:0.2rem;">
                    ${step.product}
                  </div>
                ` : ''}
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:0.5rem;">
              <span class="step-toggle-arrow">▼</span>
            </div>
          </div>
          <div class="step-details" style="display:block;">
            ${step.purpose ? `
              <div class="step-info-block purpose-block" style="margin-bottom:0.6rem; padding:0.65rem 0.85rem; background:rgba(108, 92, 231, 0.06); border-left:3px solid var(--accent-primary, #6c5ce7); border-radius:8px;">
                <div style="font-weight:700; font-size:0.82rem; color:var(--accent-primary, #6c5ce7); margin-bottom:0.25rem; display:flex; align-items:center; gap:0.4rem;">
                  🎯 <span>${I18N.t('stepPurpose') || 'Ürünün Amacı'}</span>
                </div>
                <div style="font-size:0.82rem; color:var(--text-primary, #2d3436); line-height:1.5;">${step.purpose}</div>
              </div>
            ` : ''}

            ${step.skinTypeReason ? `
              <div class="step-info-block skin-reason-block" style="margin-bottom:0.6rem; padding:0.65rem 0.85rem; background:rgba(243, 156, 18, 0.08); border-left:3px solid #e67e22; border-radius:8px;">
                <div style="font-weight:700; font-size:0.82rem; color:#d35400; margin-bottom:0.25rem; display:flex; align-items:center; gap:0.4rem;">
                  💡 <span>${(I18N.t('stepSkinTypeReason') || 'Cilt Tipinize Göre ({skinType})').replace('{skinType}', skinTypeLabel)}</span>
                </div>
                <div style="font-size:0.82rem; color:var(--text-primary, #2d3436); line-height:1.5;">${step.skinTypeReason}</div>
              </div>
            ` : ''}

            ${step.warningOrTip ? `
              <div class="step-info-block warning-tip-block" style="margin-bottom:0.6rem; padding:0.65rem 0.85rem; background:rgba(231, 76, 60, 0.08); border-left:3px solid #e74c3c; border-radius:8px;">
                <div style="font-weight:700; font-size:0.82rem; color:#c0392b; margin-bottom:0.25rem; display:flex; align-items:center; gap:0.4rem;">
                  ⚠️ <span>${I18N.t('stepWarningOrTip') || 'Önemli İpucu & Uyarılar'}</span>
                </div>
                <div style="font-size:0.82rem; color:var(--text-primary, #2d3436); line-height:1.5;">${step.warningOrTip.replace(/\\n/g, '<br>')}</div>
              </div>
            ` : ''}

            ${step.howToApply ? `
              <div class="step-info-block how-to-block" style="margin-bottom:0.6rem; padding:0.65rem 0.85rem; background:rgba(46, 204, 113, 0.08); border-left:3px solid #27ae60; border-radius:8px;">
                <div style="font-weight:700; font-size:0.82rem; color:#27ae60; margin-bottom:0.25rem; display:flex; align-items:center; gap:0.4rem;">
                  ✨ <span>${I18N.t('stepHowToApply') || 'Nasıl Uygulanır?'}</span>
                </div>
                <div style="font-size:0.82rem; color:var(--text-primary, #2d3436); line-height:1.5;">${step.howToApply}</div>
              </div>
            ` : ''}

            ${step.encycNote ? `
              <div class="step-info-block encyc-block" style="margin-bottom:0.6rem; padding:0.65rem 0.85rem; background:rgba(52, 152, 219, 0.08); border-left:3px solid #3498db; border-radius:8px;">
                <div style="font-weight:700; font-size:0.82rem; color:#2980b9; margin-bottom:0.25rem; display:flex; align-items:center; gap:0.4rem;">
                  🔬 <span>${I18N.t('activeIngredientNote') || 'Aktif İçerik Notu'}</span>
                </div>
                <div style="font-size:0.82rem; color:var(--text-primary, #2d3436); line-height:1.5;">${step.encycNote}</div>
              </div>
            ` : ''}

            ${(!step.purpose && step.desc) ? `
              <p class="step-desc" style="font-size:0.82rem; color:var(--text-secondary); margin-bottom:0.75rem; line-height:1.5;">${step.desc}</p>
            ` : ''}

            ${actionHTML}
          </div>
        </div>
      `;
    };

    let routineHTML = '';
    const engDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const currentDayName = engDays[new Date().getDay()];

    if (window.currentRoutineTab === 'weekly' && routine.schedule && routine.schedule.length > 0) {
       routineHTML = `
         <div class="weekly-calendar" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; margin-top: 1rem;">
           ${routine.schedule.map(day => {
             const isToday = day.dayName === currentDayName;
             let specialNotice = '';
             if (isToday && !routine.isBasic) {
                const specials = [];
                if (day.notifications.includes('retinol')) specials.push(I18N.t('stepRetinol') || 'Retinol');
                if (day.notifications.includes('exfoliant')) specials.push(I18N.t('stepExfoliant') || 'Peeling');
                if (day.notifications.includes('mask')) specials.push(I18N.t('stepMask') || 'Mask');
                if (day.am.some(s => s.title.toLowerCase().includes('c vitamin') || s.title.toLowerCase().includes('vitamin c') || s.title.toLowerCase().includes('vitamina c'))) specials.push(I18N.t('stepVitaminC') || 'Vitamin C');
                if (specials.length > 0) {
                   specialNotice = `<div style="background:var(--accent-primary-soft); color:var(--accent-primary); padding:0.5rem; border-radius:8px; margin-bottom:1rem; font-size:0.85rem; font-weight:bold; text-align:center; animation: pulse 2s infinite;">🔔 ${I18N.t('todaySpecialNotice', {specials: specials.join(' & ')})}</div>`;
                }
             }
             let amCheck = '';
             let pmCheck = '';
             if (isToday) {
                const dateKey = getLocalDateStr();
                const isAmDone = isRoutineItemDone('am', dateKey);
                const isPmDone = isRoutineItemDone('pm', dateKey);
                amCheck = `<button class="btn btn-sm ${isAmDone ? 'btn-primary' : 'btn-outline'}" onclick="toggleRoutineDone('am')" id="amDoneBtn" style="width:100%; margin-top:0.75rem; font-size:0.8rem;">${isAmDone ? ('✅ ' + I18N.t('amDone')) : ('⭕ ' + I18N.t('completeAm'))}</button>`;
                pmCheck = `<button class="btn btn-sm ${isPmDone ? 'btn-primary' : 'btn-outline'}" onclick="toggleRoutineDone('pm')" id="pmDoneBtn" style="width:100%; margin-top:0.75rem; font-size:0.8rem;">${isPmDone ? ('✅ ' + I18N.t('pmDone')) : ('⭕ ' + I18N.t('completePm'))}</button>`;
             }
             const dayTitle = (I18N.t('day' + day.dayName) || day.dayName) + (isToday ? (' ' + I18N.t('todayBadge')) : '');
             return `
              <div class="calendar-day" style="background: var(--bg-card); border-radius: 12px; padding: 1.5rem; border: 1px solid var(--border-color); ${isToday ? 'border-color: var(--accent-primary); box-shadow: 0 0 15px rgba(217,70,168,0.25); order: -1;' : 'opacity: 0.7;'}">
                 <h3 style="text-align: center; color: var(--accent-primary); margin-bottom: 1rem; border-bottom: 2px solid var(--bg-secondary); padding-bottom: 0.5rem; font-size: 1.2rem;">${dayTitle}</h3>
                 ${specialNotice}
                 <div class="am-block" style="margin-bottom: 1.5rem;" id="${isToday ? 'amBlockToday' : ''}">
                    <h4 style="font-size: 0.95rem; color: var(--text-secondary); margin-bottom: 0.75rem; border-left: 3px solid #fbc531; padding-left: 0.5rem;">☀️ ${I18N.t('morning')}</h4>
                    ${day.am.length > 0 ? day.am.map(step => {
                       const showProds = !routine.isBasic && step.products && step.products.length > 0;
                       return `
                       <div style="display:flex; align-items:flex-start; gap:0.5rem; margin-bottom:0.75rem; font-size:0.9rem;">
                          <span style="font-size: 1.2rem;">${step.icon}</span>
                          <div>
                             <strong style="display:block; color: var(--text-primary);">${step.title}</strong>
                             ${showProds ? `<span style="color:var(--text-muted); font-size:0.8rem; line-height:1.2; display:block; margin-top:0.2rem;">${step.products.join('<br>')}</span>` : ''}
                          </div>
                       </div>
                    `;
                    }).join('') : `<span style="font-size:0.85rem; color:var(--text-muted); font-style:italic;">${I18N.t('noProducts')}</span>` }
                    ${amCheck}
                 </div>
                 <div class="pm-block" id="${isToday ? 'pmBlockToday' : ''}">
                    <h4 style="font-size: 0.95rem; color: var(--text-secondary); margin-bottom: 0.75rem; border-left: 3px solid #273c75; padding-left: 0.5rem;">🌙 ${I18N.t('evening')}</h4>
                    ${day.pm.length > 0 ? day.pm.map(step => {
                       const showProds = !routine.isBasic && step.products && step.products.length > 0;
                       return `
                       <div style="display:flex; align-items:flex-start; gap:0.5rem; margin-bottom:0.75rem; font-size:0.9rem;">
                          <span style="font-size: 1.2rem;">${step.icon}</span>
                          <div>
                             <strong style="display:block; color: var(--text-primary);">${step.title}</strong>
                             ${showProds ? `<span style="color:var(--text-muted); font-size:0.8rem; line-height:1.2; display:block; margin-top:0.2rem;">${step.products.join('<br>')}</span>` : ''}
                          </div>
                       </div>
                    `;
                    }).join('') : `<span style="font-size:0.85rem; color:var(--text-muted); font-style:italic;">${I18N.t('noProducts')}</span>` }
                    ${pmCheck}
                 </div>
              </div>
            `;
           }).join('')}
         </div>
       `;
    } else {
       const dateKey = getLocalDateStr();
       const isAmDone = isRoutineItemDone('am', dateKey);
       const isPmDone = isRoutineItemDone('pm', dateKey);

       routineHTML = `
        <div class="routine-grid">
          <div class="routine-column routine-am">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
              <h3 style="margin:0;">☀️ ${I18N.t('morningRoutine')}</h3>
              <button class="btn btn-sm ${isAmDone ? 'btn-primary' : 'btn-outline'}" onclick="toggleRoutineDone('am')" style="font-size:0.75rem; border-radius:20px;">
                ${isAmDone ? ('✅ ' + (I18N.t('amDone') || 'Tamamlandı')) : ('⭕ ' + (I18N.t('completeAm') || 'Tamamla'))}
              </button>
            </div>
            <div class="routine-timeline">${routine.morning.map((step, idx) => renderStep(step, 'am', idx, routine.morning.length, 'morning')).join('')}</div>
          </div>

          <div class="routine-column routine-pm">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
              <h3 style="margin:0;">🌙 ${I18N.t('eveningRoutine')}</h3>
              <button class="btn btn-sm ${isPmDone ? 'btn-primary' : 'btn-outline'}" onclick="toggleRoutineDone('pm')" style="font-size:0.75rem; border-radius:20px;">
                ${isPmDone ? ('✅ ' + (I18N.t('pmDone') || 'Tamamlandı')) : ('⭕ ' + (I18N.t('completePm')))}
              </button>
            </div>
            <div class="routine-timeline">${routine.evening.map((step, idx) => renderStep(step, 'pm', idx, routine.evening.length, 'evening')).join('')}</div>
          </div>
        </div>

        ${routine.weekly && routine.weekly.length > 0 ? `
          <div class="routine-weekly" style="margin-top:2rem;">
            <h3>📅 ${I18N.t('weeklyTreatments')}</h3>
            <div class="weekly-grid">${routine.weekly.map((step, idx) => renderStep(step, 'wk', idx, routine.weekly.length, 'weekly')).join('')}</div>
          </div>
        ` : ''}
       `;
    }

    // STREAK & SPECIAL NOTIFICATIONS CALCULATION
    const streakInfo = calculateRoutineStreak();
    let streakDisplay = '0 ✨';
    let streakSubtitle = I18N.t('streakStartDesc') || 'Sabah ve Akşamı tamamlayıp 1 ✨ kazan!';
    let streakCardClass = '';

    if (streakInfo.todayDone) {
      streakDisplay = `${streakInfo.streak} ✨`;
      streakSubtitle = I18N.t('streakDoneToday') || 'Harika! Bugünkü seri tamamlandı 🎉';
      streakCardClass = 'active-today';
    } else if (streakInfo.yesterdayStreak > 0) {
      streakDisplay = `${streakInfo.yesterdayStreak} ✨`;
      const nextNum = streakInfo.yesterdayStreak + 1;
      streakSubtitle = (I18N.t('streakPendingDesc') || 'Sabah & Akşamı tamamla: {next} ✨').replace('{next}', nextNum);
    }

    const streakCardHTML = `
      <div class="routine-streak-card ${streakCardClass}">
        <div style="display:flex; align-items:center; gap:0.85rem;">
          <div class="streak-icon-wrap">
            ✨
          </div>
          <div>
            <div style="font-size:0.75rem; font-weight:700; color:var(--text-secondary); text-transform:uppercase; letter-spacing:0.5px;">
              ${I18N.t('streakTitle') || 'Rutin Serisi'}
            </div>
            <div class="streak-number-text">
              ${streakDisplay}
            </div>
          </div>
        </div>
        <div style="font-size:0.85rem; color:var(--text-secondary); font-weight:500; text-align:right;">
          ${streakSubtitle}
        </div>
      </div>
    `;

    const specials = getTodaySpecialDays(activeProfile, routine);
    triggerSpecialNotifications(specials);

    let specialBannerHTML = '';
    if (specials.length > 0) {
      specialBannerHTML = `
        <div class="today-special-banner">
          <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:0.5rem; flex-wrap:wrap; gap:0.5rem;">
            <div style="display:flex; align-items:center; gap:0.6rem;">
              <span style="font-size:1.5rem;">🔔</span>
              <strong style="color:var(--accent-primary); font-size:1.05rem;">
                ${specials.map(s => s.title).join(' & ')}
              </strong>
            </div>
            <button class="btn btn-sm btn-outline" id="btnEnableBrowserNotif" style="font-size:0.75rem; border-radius:20px; padding:3px 10px; display:none;">
              🔔 ${I18N.t('enableBrowserNotif') || 'Bildirimleri Aç'}
            </button>
          </div>
          ${specials.map(s => `
            <div style="font-size:0.88rem; color:var(--text-main); margin-top:0.35rem; display:flex; align-items:flex-start; gap:0.5rem; line-height:1.4;">
              <span style="font-size:1.15rem;">${s.icon}</span>
              <span>${s.message}</span>
            </div>
          `).join('')}
        </div>
      `;
    }

    section.innerHTML = `
      <div class="routine-container">
        <button class="btn btn-secondary back-to-home" id="routineBackToHome" onclick="goHome()" style="margin-bottom: 1.5rem;">← ${I18N.t('backToHome')}</button>
        ${retestHTML}
        ${conflictHTML}
        ${streakCardHTML}
        ${specialBannerHTML}
        <div class="routine-header">
          <h2>${emoji} ${I18N.t('personalizedRoutine')}</h2>
          <div style="display:flex;gap:0.5rem;align-items:center;flex-wrap:wrap;">
            <p class="routine-skin-badge">${label}</p>
            <button class="btn btn-outline btn-sm" onclick="renderRoutineQuestionnaire()" style="border-radius: 50px;">🔄 ${I18N.t('updateProducts')}</button>
          </div>
        </div>

        <!-- HAFTALIK GÖRÜNÜM / ÖZET SEKMELERİ -->
        <div class="routine-action-bar" style="display:flex; justify-content:flex-start; align-items:center; flex-wrap:wrap; gap:0.75rem; margin:1.2rem 0; padding-bottom:0.9rem; border-bottom:1px solid var(--border-color, #eee);">
          <div style="display:flex; gap:0.5rem; align-items:center; flex-wrap:wrap;">
            <button class="btn btn-sm ${window.currentRoutineTab === 'weekly' ? 'btn-primary' : 'btn-outline'}" onclick="window.setRoutineTab('weekly')" style="border-radius:25px; padding:0.55rem 1.25rem; font-weight:600; display:flex; align-items:center; gap:0.4rem;">
              📅 <span>${I18N.t('tabWeekly') || 'Haftalık Rutin Planı (7 Gün)'}</span>
            </button>
            <button class="btn btn-sm ${window.currentRoutineTab === 'summary' ? 'btn-primary' : 'btn-outline'}" onclick="window.setRoutineTab('summary')" style="border-radius:25px; padding:0.55rem 1.25rem; font-weight:600; display:flex; align-items:center; gap:0.4rem;">
              📋 <span>${I18N.t('tabSummary') || 'Adım Adım Özet'}</span>
            </button>
          </div>
        </div>

        ${alertsHTML}

        ${routineHTML}

        <div class="routine-tips">
          <h3>💡 ${I18N.t('skinTips')}</h3>
          <ul>${routine.tips.map(t => `<li>${t.text || t.tr || t.en}</li>`).join('')}</ul>
        </div>

        <div id="routineExclusionsArea"></div>
      </div>`;

    // Add Listeners
    $$('.routine-step').forEach(stepEl => {
      const header = stepEl.querySelector('.step-header');
      if (header) {
        header.addEventListener('click', () => {
          stepEl.classList.toggle('open');
          const details = stepEl.querySelector('.step-details');
          if (details) {
            details.style.display = stepEl.classList.contains('open') ? 'block' : 'none';
          }
        });
      }
    });

    const notifBtn = $('#btnEnableBrowserNotif');
    if (notifBtn) {
      if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
        notifBtn.style.display = 'inline-block';
        notifBtn.addEventListener('click', () => {
          window.requestBrowserNotificationPermission();
        });
      } else {
        notifBtn.style.display = 'none';
      }
    }

    if ($('#routineBackToHome')) {
      $('#routineBackToHome').addEventListener('click', () => goHome());
    }

    if ($('#startReTest')) {
      $('#startReTest').addEventListener('click', () => openQuiz());
    }

    // Exclusions Analysis disabled (no product recommendations)
    const area = $('#routineExclusionsArea');
    if (area) area.innerHTML = '';

  }

  // ============================================================

  // ===== ENCYCLOPEDIA SIDEBAR =====

  // ============================================================

  const sidebar = $('#encyclopediaSidebar');

  const sidebarOverlay = $('#sidebarOverlay');

  const sidebarToggleBtn = $('#sidebarToggleBtn');

  const sidebarCloseBtn = $('#sidebarCloseBtn');

  console.log("Attaching sidebar toggle...", { sidebarToggleBtn });

  if (sidebarToggleBtn) {

    sidebarToggleBtn.addEventListener('click', () => { 

      console.log("Sidebar toggle clicked!");

      sidebar.classList.add('open'); 

      sidebarOverlay.classList.add('visible'); 

      renderSidebar(); 

    });

  }

  sidebarCloseBtn.addEventListener('click', closeSidebar);

  sidebarOverlay.addEventListener('click', closeSidebar);

  function closeSidebar() { sidebar.classList.remove('open'); sidebarOverlay.classList.remove('visible'); }

  function renderSidebar() {

    const cats = $('#sidebarCategories');

    cats.innerHTML = ENCYCLOPEDIA.categories.map(c => {

      const ingredients = ENCYCLOPEDIA.getByCategory(c.id);

      const catName = c[I18N.currentLang] || c.en || c.tr;

      return `<div class="sidebar-acc-group">

                 <button class="sidebar-acc-header" data-cat="${c.id}">${c.icon} ${catName} <span class="acc-chevron">▼</span></button>

                 <div class="sidebar-acc-content" id="cat-content-${c.id}">

                   ${ingredients.map(ing => {

                     const ingName = ing.name_localized?.[I18N.currentLang] || (I18N.currentLang === 'tr' ? (ing.name_tr || ing.name) : ing.name);

                     return `<div class="sidebar-acc-item" data-name="${ing.name}">${ingName}</div>`;

                   }).join('')}

                 </div>

               </div>`;

    }).join('');

    const concernList = $('#sidebarConcerns');

    concernList.innerHTML = ENCYCLOPEDIA.concerns.map(c => {

      const concernName = c[I18N.currentLang] || c.en || c.tr;

      return `

      <div class="concern-item" data-id="${c.id}">

        <span class="concern-icon">${c.icon}</span>

        <span class="concern-name">${concernName}</span>

      </div>

    `;

    }).join('');

    concernList.querySelectorAll('.concern-item').forEach(item => {

      item.addEventListener('click', () => { closeSidebar(); showConcernDetail(item.dataset.id); });

    });

    cats.querySelectorAll('.sidebar-acc-header').forEach(btn => {

      btn.addEventListener('click', () => { btn.parentElement.classList.toggle('expanded'); });

    });

    cats.querySelectorAll('.sidebar-acc-item').forEach(item => {

      item.addEventListener('click', () => { closeSidebar(); const ing = ENCYCLOPEDIA.ingredients.find(i => i.name === item.dataset.name); if (ing) showIngredientDetail(ing); });

    });

    renderSidebarIngredients();

  }

  function renderSidebarIngredients() {

    const query = ($('#encyclopediaSearch').value || '').trim();

    const cats = $('#sidebarCategories');

    const content = $('#sidebarContent');

    if (!query) { cats.style.display = 'block'; content.style.display = 'none'; return; }

    cats.style.display = 'none';

    content.style.display = 'block';

    let items = ENCYCLOPEDIA.search(query);

    if (items.length === 0) { content.innerHTML = `<p style="color:var(--text-muted);text-align:center;padding:2rem;">${I18N.t('noResults')}</p>`; return; }

    content.innerHTML = items.map(ing => {

      const catInfo = ENCYCLOPEDIA.categories.find(c => c.id === ing.category);

      const catName = catInfo ? (catInfo[I18N.currentLang] || catInfo.en || catInfo.tr) : '';

      const ingName = ing.name_localized?.[I18N.currentLang] || (I18N.currentLang === 'tr' ? (ing.name_tr || ing.name) : ing.name);

      return `<div class="sidebar-acc-item search-result-item" data-name="${ing.name}">

                <strong>${ingName}</strong>

                <span style="display:block;font-size:0.75rem;color:var(--text-muted);margin-top:0.2rem;">${catInfo?.icon || ''} ${catName}</span>

              </div>`;

    }).join('');

    content.querySelectorAll('.search-result-item').forEach(item => {

      item.addEventListener('click', () => { closeSidebar(); const ing = ENCYCLOPEDIA.ingredients.find(i => i.name === item.dataset.name); if (ing) showIngredientDetail(ing); });

    });

  }

  function showIngredientDetail(ing, addToHistory = true) {

    if (addToHistory) {

      pushToHistory(currentView.type, currentView.data);

    }

    currentView = { type: 'ingredient', data: ing };

    currentIngredientData = ing;

    if ($('.hero-section')) if ($('.hero-section')) $('.hero-section').style.display = 'none';

    const chatSec = $('.input-section'); if (chatSec) chatSec.style.display = 'none';

    $('#resultsSection').style.display = 'none';

    $('#routineSection').style.display = 'none';

    $('#ingredientSection').style.display = 'block';

    const skinTypesList = ing.skinTypes.map(s => I18N.t('skinType' + s.charAt(0).toUpperCase() + s.slice(1))).join(', ');

    const whoShouldNotUse = (ing.whoShouldNotUse?.[I18N.currentLang] || ing.whoShouldNotUse?.en || []).join(', ');

    const goodFor = (ing.goodFor?.[I18N.currentLang] || ing.goodFor?.en || []).join(', ');

    const howTo = ing.howToUse?.[I18N.currentLang] || ing.howToUse?.en || '';

    const frequency = ing.frequency?.[I18N.currentLang] || ing.frequency?.en || '';

    const timeToEf = ing.timeToEffect?.[I18N.currentLang] || ing.timeToEffect?.en || '';

    const dontCombine = (ing.dontCombine?.[I18N.currentLang] || ing.dontCombine?.en || []).join('; ');

    const bestWith = (ing.bestWith?.[I18N.currentLang] || ing.bestWith?.en || []).join(', ');

    const desc = ing.desc?.[I18N.currentLang] || ing.desc?.en || '';

    const catInfo = ENCYCLOPEDIA.categories.find(c => c.id === ing.category);

    const prevState = historyStack[historyStack.length - 1];

    let backLabel = I18N.t('prev');

    if (prevState && prevState.type === 'home') backLabel = I18N.t('backToHome');

    else if (prevState && prevState.type === 'analysis') backLabel = I18N.t('backToResults');

    $('#ingredientSection').innerHTML = `

      <div class="ingredient-main-detail">

        <div class="analysis-nav-container" style="display:flex; gap:0.75rem; margin-bottom:1.25rem;">

          <button class="btn btn-secondary nav-btn back-btn" id="ingDetailBack">← ${backLabel}</button>

          ${futureStack.length > 0 ? `<button class="btn btn-secondary nav-btn forward-btn" id="ingDetailForward">${I18N.t('forward')}</button>` : ''}

        </div>

        <div class="ing-detail-header">

          <div class="ing-title-area">

            <h2>${ing.name_localized?.[I18N.currentLang] || ing.name}</h2>

            <span class="ing-cat-badge">${catInfo ? catInfo.icon : ''} ${catInfo ? (catInfo[I18N.currentLang] || catInfo.en) : ''}</span>

          </div>

          <p class="ing-main-desc">${desc}</p>

        </div>

        <div class="ing-detail-grid">

          <div class="ing-detail-card card-good"><h3>👥 ${I18N.t('whoShouldUse')}</h3><p>${skinTypesList}</p></div>

          <div class="ing-detail-card card-bad"><h3>🚫 ${I18N.t('whoShouldNotUse')}</h3><p>${whoShouldNotUse}</p></div>

          <div class="ing-detail-card card-target"><h3>🎯 ${I18N.t('goodForConcern')}</h3><p>${goodFor}</p></div>

          <div class="ing-detail-card card-combo-good"><h3>💚 ${I18N.t('bestWith')}</h3><p>${bestWith}</p></div>

          <div class="ing-detail-card card-combo-bad"><h3>⛔ ${I18N.t('dontCombine')}</h3><p>${dontCombine}</p></div>

          <div class="ing-detail-card card-info"><h3>📅 ${I18N.t('frequencyLabel')}</h3><p>${frequency}</p></div>

          <div class="ing-detail-card card-info"><h3>⏱️ ${I18N.t('timeToEffect')}</h3><p>${timeToEf}</p></div>

        </div>

        <div class="ing-howto-card"><h3>📋 ${I18N.t('howToUse')}</h3><p>${howTo}</p></div>

      </div>

    `;

    $('#ingDetailBack').addEventListener('click', () => navigateBack());

    if ($('#ingDetailForward')) {

      $('#ingDetailForward').addEventListener('click', () => navigateForward());

    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

  }

  function showConcernDetail(concernId, addToHistory = true) {

    const concern = ENCYCLOPEDIA.concerns.find(c => c.id === concernId);

    if (!concern) return;

    if (addToHistory) {

      pushToHistory(currentView.type, currentView.data);

    }

    currentView = { type: 'concern', data: concernId };

    currentConcernData = concernId;

    if ($('.hero-section')) if ($('.hero-section')) $('.hero-section').style.display = 'none';

    const chatSec2 = $('.input-section'); if (chatSec2) chatSec2.style.display = 'none';

    $('#resultsSection').style.display = 'none';

    $('#routineSection').style.display = 'none';

    $('#ingredientSection').style.display = 'block';

    const ingredients = ENCYCLOPEDIA.getForConcern(concernId);

    const prevState = historyStack[historyStack.length - 1];

    let backLabel = I18N.t('prev');

    if (prevState && prevState.type === 'home') backLabel = I18N.t('backToHome');

    else if (prevState && prevState.type === 'analysis') backLabel = I18N.t('backToResults');

    $('#ingredientSection').innerHTML = `

      <div class="ingredient-main-detail">

        <div class="analysis-nav-container" style="display:flex; gap:0.75rem; margin-bottom:1.25rem;">

          <button class="btn btn-secondary nav-btn back-btn" id="concernDetailBack">← ${backLabel}</button>

          ${futureStack.length > 0 ? `<button class="btn btn-secondary nav-btn forward-btn" id="concernDetailForward">${I18N.t('forward')}</button>` : ''}

        </div>

        <div class="ing-detail-header" style="background: linear-gradient(135deg, var(--bg-glass), rgba(168, 85, 247, 0.1));">

          <div class="ing-title-area"><div style="font-size:3rem;margin-bottom:1rem;">${concern.icon}</div><h2>${concern[I18N.currentLang] || concern.en || concern.tr}</h2></div>

          <p class="ing-main-desc" style="font-weight:600; font-size:1.1rem; margin-bottom:1rem;">${concern.desc?.[I18N.currentLang] || concern.desc?.en || concern.desc?.tr}</p>

          <p class="ing-main-desc" style="opacity:0.8;">${I18N.t('bestIngredientsFor')} ${concern[I18N.currentLang] || concern.en || concern.tr}:</p>

        </div>

        <div class="ingredients-list" style="margin-top:2rem;">

          ${ingredients.map(ing => {

            const ingName = ing.name_localized?.[I18N.currentLang] || (I18N.currentLang === 'tr' ? (ing.name_tr || ing.name) : ing.name);

            const ingDesc = ing.desc?.[I18N.currentLang] || ing.desc?.en || ing.desc?.tr;

            return `

            <div class="ingredient-card expanded" style="cursor:default;">

              <div class="ingredient-header">

                <div class="ingredient-left"><span class="ingredient-name" style="font-size:1.1rem;color:var(--accent-primary);">${ingName}</span></div>

                <button class="btn btn-icon view-ing-btn" data-name="${ing.name}" style="padding:0.4rem 0.8rem;font-size:0.8rem;">${I18N.t('examine')} →</button>

              </div>

              <div class="ingredient-details" style="display:block;margin-top:0.5rem;border-top:none;"><p class="ingredient-desc">${ingDesc}</p></div>

            </div>

            `;

          }).join('')}

        </div>

      </div>

    `;

    $('#concernDetailBack').addEventListener('click', () => navigateBack());

    if ($('#concernDetailForward')) {

      $('#concernDetailForward').addEventListener('click', () => navigateForward());

    }

    $('#ingredientSection').querySelectorAll('.view-ing-btn').forEach(btn => {

      btn.addEventListener('click', () => {

        const ing = ENCYCLOPEDIA.ingredients.find(i => i.name === btn.dataset.name);

        if (ing) showIngredientDetail(ing);

      });

    });

    window.scrollTo({ top: 0, behavior: 'smooth' });

  }

  const encSearch = $('#encyclopediaSearch');

  if (encSearch) {

    encSearch.addEventListener('input', () => renderSidebarIngredients());

  }

    // ===== INIT =====

    try {

      console.log("Running final initialization steps...");

      I18N.updateDOM();

      setupResultTabs();

      updateAuthUI();

      const profile = AUTH.getSkinProfile();

      if (profile) renderRoutine(profile);

      else if (AUTH.isLoggedIn()) renderRoutinePreview();

      else { 

        const rs = $('#routineSection'); 

        if (rs) { 

          rs.innerHTML = ''; 

          rs.style.display = 'none'; 

        } 

      }

      document.addEventListener('accountDataUpdated', (event) => {
        if (event.detail.email !== AUTH.getCurrentUser()?.email) return;
        updateAuthUI();
        const restored = AUTH.getSkinProfile();
        if (restored) renderRoutine(restored, false); else goHome();
      });
      if (AUTH.lastNotice) { showAppToast(I18N.t(AUTH.lastNotice), 'info', 6000); AUTH.lastNotice = null; }
      console.log("App initialization complete.");

    } catch (initErr) {

      console.error("Error during final initialization:", initErr);

    }

  } catch (e) {

    console.error("FATAL ERROR in DOMContentLoaded:", e);

    // Visual feedback for fatal error

    const loadingText = document.getElementById('loadingText');

    if (loadingText) loadingText.textContent = (typeof I18N !== "undefined" && I18N.t ? I18N.t("authErrorGeneric") : "Error initializing application. Please refresh.");

  }

});
