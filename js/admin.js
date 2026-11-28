document.addEventListener('DOMContentLoaded', () => {
  const addProductForm = document.getElementById('addProductForm');
  const dbProductList = document.getElementById('dbProductList');
  const aiUploadZone = document.getElementById('aiUploadZone');
  const aiImageInput = document.getElementById('aiImageInput');

  // Load products on start
  loadProducts();

  // Handle form submit
  addProductForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.textContent = 'Ekleniyor...';
    submitBtn.disabled = true;

    // Parse ingredients by comma
    const ingredientsStr = document.getElementById('pIngredients').value;
    const ingredientsArr = ingredientsStr.split(',').map(i => i.trim()).filter(i => i !== "");

    const payload = {
      brand: document.getElementById('pBrand').value,
      name: document.getElementById('pName').value,
      category: document.getElementById('pCategory').value,
      ingredientNames: ingredientsArr,
      quantity: document.getElementById('pQuantity').value,
      veganStatus: document.getElementById('pVegan').value,
      barcode: document.getElementById('pBarcode').value,
      imageUrl: document.getElementById('pImageUrl').value
    };

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      
      if (data.success) {
        alert('Ürün başarıyla eklendi!');
        addProductForm.reset();
        loadProducts();
      } else {
        alert('Hata: ' + data.error);
      }
    } catch (err) {
      console.error(err);
      alert('Sunucuya bağlanılamadı.');
    } finally {
      submitBtn.textContent = 'Ürünü Veritabanına Ekle';
      submitBtn.disabled = false;
    }
  });

  // Fetch products from API
  async function loadProducts() {
    try {
      const res = await fetch('/api/products');
      const products = await res.json();
      
      dbProductList.innerHTML = '';
      if (products.length === 0) {
        dbProductList.innerHTML = '<p>Veritabanında henüz ürün yok.</p>';
        return;
      }

      // Reverse so newest is top (assuming simple append order)
      products.reverse().forEach(p => {
        const div = document.createElement('div');
        div.className = 'product-item';
        div.innerHTML = `
          <div class="product-item-info">
            <strong>${p.brand} - ${p.name}</strong>
            <span>${p.category} | ${p.ingredientNames.length} içerik</span>
          </div>
          <div>
            <span style="font-size:0.8rem; background:var(--accent-secondary); padding:0.2rem 0.5rem; border-radius:4px;">DB Kaydı</span>
          </div>
        `;
        dbProductList.appendChild(div);
      });

    } catch (err) {
      console.error("DB yükleme hatası:", err);
      dbProductList.innerHTML = '<p style="color:red;">Veritabanına bağlanılamadı. Sunucunun çalıştığından emin olun.</p>';
    }
  }

  // AI Photo Upload trigger
  aiUploadZone.addEventListener('click', () => {
    aiImageInput.click();
  });

  aiImageInput.addEventListener('change', async (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const formData = new FormData();
      formData.append('image', file);

      aiUploadZone.innerHTML = '<span style="font-size: 2rem;">⏳</span><p>Yapay Zeka Analiz Ediyor...</p>';
      
      try {
        const res = await fetch('/api/analyze-image', {
          method: 'POST',
          body: formData
        });
        const data = await res.json();
        
        if (data.success) {
          const aiData = data.data;
          document.getElementById('pBrand').value = aiData.brand || '';
          document.getElementById('pName').value = aiData.name || '';
          document.getElementById('pIngredients').value = aiData.ingredients || '';
          alert('Yapay zeka analizi tamamlandı ve form dolduruldu.');
        } else {
          alert('Analiz Hatası: ' + data.error);
        }
      } catch (err) {
        console.error(err);
        alert('Yapay zeka sunucusuna bağlanılamadı.');
      } finally {
        aiUploadZone.innerHTML = '<span style="font-size: 2rem;">📸</span><p>Yapay Zeka ile Otomatik Doldur</p><p style="font-size: 0.8rem; color: var(--text-secondary);">Ürün fotoğrafını seçin</p>';
        aiImageInput.value = '';
      }
    }
  });

});
