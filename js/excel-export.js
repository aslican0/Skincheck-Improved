// ===== EXCEL EXPORT & PERSISTENCE HELPER =====
const EXCEL_EXPORT = {
  // Main export function — persists silently to server Excel without showing status to regular users
  async exportToExcel(options = {}) {
    const forceDownload = options.forceDownload === true;
    try {
      const user = (typeof AUTH !== 'undefined' ? AUTH.getCurrentUser() : null) || {
        name: 'Misafir Kullanıcı',
        email: 'misafir@skincheck.local',
        isLoggedIn: false
      };
      const profile = (typeof AUTH !== 'undefined' ? AUTH.getSkinProfile() : null) || { primaryType: 'normal', concerns: [] };
      const routine = (typeof AUTH !== 'undefined' ? AUTH.getRoutine() : null) || {};
      const settings = (typeof AUTH !== 'undefined' ? AUTH.getRoutineSettings() : null) || {};

      const payload = {
        user: {
          name: user.name || 'Kullanıcı',
          email: user.email || 'kullanici@skincheck.local',
          password: user.password || '',
          streak: user.streak || 0,
          isLoggedIn: typeof AUTH !== 'undefined' ? AUTH.isLoggedIn() : false
        },
        password: user.password || '',
        streak: user.streak || 0,
        skinProfile: profile,
        routine: routine,
        routineSettings: settings,
        timestamp: Date.now()
      };

      // Send to server to update SQLite DB and write kullanici_girisleri.xlsx silently to disk
      let serverSaved = false;
      try {
        serverSaved = typeof AUTH !== 'undefined' ? await AUTH.syncWithBackend() : false;
      } catch (err) {
        console.log("Server sync offline fallback:", err);
      }

      // Only trigger explicit file download if explicitly requested with forceDownload (e.g. admin)
      if (forceDownload) {
        let downloaded = false;
        if (serverSaved) {
          try {
            const downloadRes = await fetch('/api/export-excel');
            if (downloadRes.ok) {
              const blob = await downloadRes.blob();
              const url = window.URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.style.display = 'none';
              a.href = url;
              a.download = `kullanici_girisleri_${(user.name || 'kayit').replace(/\s+/g, '_')}.xlsx`;
              document.body.appendChild(a);
              a.click();
              window.URL.revokeObjectURL(url);
              a.remove();
              downloaded = true;
            }
          } catch (e) {
            console.warn("Direct file download via server failed, using browser client generator:", e);
          }
        }

        if (!downloaded) {
          this._generateClientExcel(payload);
        }
      }

      return true;
    } catch (e) {
      console.error("Silent Excel export error:", e);
      return false;
    }
  },

  // Client-side multi-sheet Excel generator (works 100% offline in any browser)
  _generateClientExcel(data) {
    const user = data.user || {};
    const profile = data.skinProfile || {};
    const routine = data.routine || {};
    const settings = data.routineSettings || {};

    const name = user.name || 'Kullanıcı';
    const email = user.email || 'misafir@skincheck.local';
    const dateStr = new Date().toLocaleString('tr-TR');

    const typeLabels = {
      dry: 'Kuru Cilt', oily: 'Yağlı Cilt', combination: 'Karma Cilt',
      sensitive: 'Hassas Cilt', acne: 'Akneye Yatkın Cilt', normal: 'Normal Cilt'
    };
    const skinTypeLabel = typeLabels[profile.primaryType] || (profile.primaryType || 'Normal');
    const problems = (profile.skinProblems && profile.skinProblems.length > 0) 
      ? profile.skinProblems.join(', ')
      : (profile.concerns || []).join(', ') || 'Belirtilmedi';

    const scores = profile.scores ? Object.entries(profile.scores).map(([k, v]) => `${k}: ${v}`).join(', ') : '-';
    const products = settings.products ? settings.products.join(', ') : '-';
    const habit = (settings.frequency === 'never') ? 'Temel Bakım (Yeni Başlayan)' : 'Düzenli Bakım Yapıyor';

    // Build XML Spreadsheet 2003 (native multi-sheet Excel format recognized by MS Excel & Google Sheets)
    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:html="http://www.w3.org/TR/REC-html40">
 <Styles>
  <Style ss:ID="Header1">
   <Font ss:Bold="1" ss:Color="#FFFFFF" ss:FontName="Segoe UI" ss:Size="11"/>
   <Interior ss:Color="#D946A8" ss:Pattern="Solid"/>
   <Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/>
   <Borders>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CCCCCC"/>
   </Borders>
  </Style>
  <Style ss:ID="Header2">
   <Font ss:Bold="1" ss:Color="#FFFFFF" ss:FontName="Segoe UI" ss:Size="11"/>
   <Interior ss:Color="#2C3E50" ss:Pattern="Solid"/>
   <Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/>
  </Style>
  <Style ss:ID="Header3">
   <Font ss:Bold="1" ss:Color="#FFFFFF" ss:FontName="Segoe UI" ss:Size="11"/>
   <Interior ss:Color="#16A085" ss:Pattern="Solid"/>
   <Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/>
  </Style>
  <Style ss:ID="DataRow">
   <Font ss:FontName="Segoe UI" ss:Size="10" ss:Color="#2C3E50"/>
   <Alignment ss:Vertical="Center" ss:WrapText="1"/>
   <Borders>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#EAEAEA"/>
   </Borders>
  </Style>
  <Style ss:ID="DataRowCenter">
   <Font ss:FontName="Segoe UI" ss:Size="10" ss:Color="#2C3E50"/>
   <Alignment ss:Horizontal="Center" ss:Vertical="Center"/>
   <Borders>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#EAEAEA"/>
   </Borders>
  </Style>
 </Styles>

 <!-- SAYFA 1: KULLANICI GİRİŞLERİ & CİLT SORUNLARI -->
 <Worksheet ss:Name="Kullanici_Girisleri">
  <Table ss:DefaultRowHeight="22">
   <Column ss:Width="120"/>
   <Column ss:Width="130"/>
   <Column ss:Width="160"/>
   <Column ss:Width="110"/>
   <Column ss:Width="120"/>
   <Column ss:Width="220"/>
   <Column ss:Width="180"/>
   <Column ss:Width="150"/>
   <Column ss:Width="250"/>
   <Row ss:Height="26">
    <Cell ss:StyleID="Header1"><Data ss:Type="String">Kayıt Tarihi</Data></Cell>
    <Cell ss:StyleID="Header1"><Data ss:Type="String">Kullanıcı Adı</Data></Cell>
    <Cell ss:StyleID="Header1"><Data ss:Type="String">E-Posta</Data></Cell>
    <Cell ss:StyleID="Header1"><Data ss:Type="String">Hesap Türü</Data></Cell>
    <Cell ss:StyleID="Header1"><Data ss:Type="String">Cilt Tipi</Data></Cell>
    <Cell ss:StyleID="Header1"><Data ss:Type="String">Tespit Edilen Cilt Problemleri</Data></Cell>
    <Cell ss:StyleID="Header1"><Data ss:Type="String">Cilt Skorları</Data></Cell>
    <Cell ss:StyleID="Header1"><Data ss:Type="String">Bakım Alışkanlığı</Data></Cell>
    <Cell ss:StyleID="Header1"><Data ss:Type="String">Kullanılan Ürünler</Data></Cell>
   </Row>
   <Row>
    <Cell ss:StyleID="DataRowCenter"><Data ss:Type="String">${this._escapeXml(dateStr)}</Data></Cell>
    <Cell ss:StyleID="DataRow"><Data ss:Type="String">${this._escapeXml(name)}</Data></Cell>
    <Cell ss:StyleID="DataRow"><Data ss:Type="String">${this._escapeXml(email)}</Data></Cell>
    <Cell ss:StyleID="DataRowCenter"><Data ss:Type="String">${user.isLoggedIn ? 'Kayıtlı Kullanıcı' : 'Misafir'}</Data></Cell>
    <Cell ss:StyleID="DataRowCenter"><Data ss:Type="String">${this._escapeXml(skinTypeLabel)}</Data></Cell>
    <Cell ss:StyleID="DataRow"><Data ss:Type="String">${this._escapeXml(problems)}</Data></Cell>
    <Cell ss:StyleID="DataRow"><Data ss:Type="String">${this._escapeXml(scores)}</Data></Cell>
    <Cell ss:StyleID="DataRowCenter"><Data ss:Type="String">${this._escapeXml(habit)}</Data></Cell>
    <Cell ss:StyleID="DataRow"><Data ss:Type="String">${this._escapeXml(products)}</Data></Cell>
   </Row>
  </Table>
 </Worksheet>

 <!-- SAYFA 2: HAFTALIK BAKIM RUTİNİ (7 GÜN) -->
 <Worksheet ss:Name="Haftalik_Bakim_Rutini">
  <Table ss:DefaultRowHeight="36">
   <Column ss:Width="110"/>
   <Column ss:Width="260"/>
   <Column ss:Width="260"/>
   <Column ss:Width="200"/>
   <Column ss:Width="220"/>
   <Row ss:Height="26">
    <Cell ss:StyleID="Header2"><Data ss:Type="String">Gün</Data></Cell>
    <Cell ss:StyleID="Header2"><Data ss:Type="String">Sabah Rutini (☀️ AM)</Data></Cell>
    <Cell ss:StyleID="Header2"><Data ss:Type="String">Akşam Rutini (🌙 PM)</Data></Cell>
    <Cell ss:StyleID="Header2"><Data ss:Type="String">Özel Haftalık Bakım</Data></Cell>
    <Cell ss:StyleID="Header2"><Data ss:Type="String">Önemli Notlar &amp; İpuçları</Data></Cell>
   </Row>`;

    const dayTrMap = {
      Monday: 'Pazartesi', Tuesday: 'Salı', Wednesday: 'Çarşamba',
      Thursday: 'Perşembe', Friday: 'Cuma', Saturday: 'Cumartesi', Sunday: 'Pazar'
    };

    const schedule = routine.schedule || [];
    schedule.forEach(day => {
      const dName = dayTrMap[day.dayName] || day.dayName;
      const amText = (day.am || []).map((s, i) => `${i + 1}. ${s.title} (${(s.products || []).join(', ')})`).join('\n') || 'Temel Temizleyici -> Nemlendirici -> SPF';
      const pmText = (day.pm || []).map((s, i) => `${i + 1}. ${s.title} (${(s.products || []).join(', ')})`).join('\n') || 'Temel Temizleyici -> Gece Nemlendiricisi';

      const notifs = day.notifications || [];
      const specList = [];
      if (notifs.includes('retinol')) specList.push('🔬 Retinol (Hücresel Yenilenme)');
      if (notifs.includes('exfoliant')) specList.push('🧪 Peeling / Asit (Gözenek Arındırma)');
      if (notifs.includes('mask')) specList.push('🧖‍♀️ Onarıcı Nem Maskesi');
      if (notifs.includes('vitc')) specList.push('🍊 C Vitamini (Antioksidan)');
      const specialText = specList.length > 0 ? specList.join(' | ') : '🌿 Bariyer Dinlendirme';

      let focus = 'Gündüz SPF tazeleyin, akşam nemlendirici ile bariyeri koruyun.';
      if (notifs.includes('retinol')) focus = 'Retinol uygulanan gece asit peeling yapmayın. Kuru cilde uygulayın.';
      else if (notifs.includes('exfoliant')) focus = 'Peeling sonrası yoğun nemlendirin ve ertesi gün güneşe dikkat edin.';
      else if (notifs.includes('mask')) focus = 'Maske ile haftalık nem deposunu doldurun ve cildi dinlendirin.';

      xml += `
   <Row>
    <Cell ss:StyleID="DataRowCenter"><Data ss:Type="String">${this._escapeXml(dName)}</Data></Cell>
    <Cell ss:StyleID="DataRow"><Data ss:Type="String">${this._escapeXml(amText)}</Data></Cell>
    <Cell ss:StyleID="DataRow"><Data ss:Type="String">${this._escapeXml(pmText)}</Data></Cell>
    <Cell ss:StyleID="DataRow"><Data ss:Type="String">${this._escapeXml(specialText)}</Data></Cell>
    <Cell ss:StyleID="DataRow"><Data ss:Type="String">${this._escapeXml(focus)}</Data></Cell>
   </Row>`;
    });

    xml += `
  </Table>
 </Worksheet>

 <!-- SAYFA 3: TEST CEVAPLARI DETAYI -->
 <Worksheet ss:Name="Test_Cevaplari">
  <Table ss:DefaultRowHeight="22">
   <Column ss:Width="80"/>
   <Column ss:Width="280"/>
   <Column ss:Width="240"/>
   <Column ss:Width="160"/>
   <Row ss:Height="26">
    <Cell ss:StyleID="Header3"><Data ss:Type="String">Soru No</Data></Cell>
    <Cell ss:StyleID="Header3"><Data ss:Type="String">Soru Metni</Data></Cell>
    <Cell ss:StyleID="Header3"><Data ss:Type="String">Seçilen Yanıt</Data></Cell>
    <Cell ss:StyleID="Header3"><Data ss:Type="String">Puan / Eğilim</Data></Cell>
   </Row>`;

    const detailedAnswers = profile.detailedAnswers || [];
    detailedAnswers.forEach((ans, idx) => {
      const qNum = `Soru ${idx + 1}`;
      const qText = ans.questionText || `Soru ${idx + 1}`;
      const aText = ans.answerText || ans.id || '-';
      const scoreStr = ans.scores ? Object.entries(ans.scores).map(([k, v]) => `${k}: +${v}`).join(', ') : '-';

      xml += `
   <Row>
    <Cell ss:StyleID="DataRowCenter"><Data ss:Type="String">${this._escapeXml(qNum)}</Data></Cell>
    <Cell ss:StyleID="DataRow"><Data ss:Type="String">${this._escapeXml(qText)}</Data></Cell>
    <Cell ss:StyleID="DataRow"><Data ss:Type="String">${this._escapeXml(aText)}</Data></Cell>
    <Cell ss:StyleID="DataRowCenter"><Data ss:Type="String">${this._escapeXml(scoreStr)}</Data></Cell>
   </Row>`;
    });

    xml += `
  </Table>
 </Worksheet>
</Workbook>`;

    const blob = new Blob([xml], { type: 'application/vnd.ms-excel;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = `kullanici_girisleri_${(name || 'kayit').replace(/\s+/g, '_')}.xls`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    a.remove();
  },

  _escapeXml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  },

  // Modal / Toast Notification
  showToast(title, message) {
    let toast = document.getElementById('excelNotificationToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'excelNotificationToast';
      toast.style.cssText = `
        position: fixed;
        bottom: 25px;
        right: 25px;
        max-width: 420px;
        background: white;
        border-radius: 16px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2), 0 0 0 2px rgba(217, 70, 168, 0.25);
        padding: 1.25rem 1.5rem;
        z-index: 10000;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        animation: slideInUp 0.35s ease-out forwards;
        font-family: inherit;
      `;
      document.body.appendChild(toast);
    }

    toast.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <strong style="color:var(--accent-primary, #D946A8); font-size:1.05rem; display:flex; align-items:center; gap:0.4rem;">
          ${title}
        </strong>
        <button id="closeExcelToast" style="background:transparent; border:none; font-size:1.1rem; cursor:pointer; color:#888;">✕</button>
      </div>
      <p style="margin:0; font-size:0.88rem; color:#555; line-height:1.45;">
        ${message}
      </p>
      <div style="margin-top:0.4rem; display:flex; gap:0.5rem;">
        <span style="font-size:0.75rem; background:#f0f2f5; padding:0.25rem 0.6rem; border-radius:12px; color:#666;">📁 Dosya: kullanici_girisleri.xlsx</span>
      </div>
    `;

    toast.style.display = 'flex';
    const closeBtn = toast.querySelector('#closeExcelToast');
    if (closeBtn) closeBtn.onclick = () => { toast.style.display = 'none'; };

    setTimeout(() => {
      if (toast && toast.style.display !== 'none') {
        toast.style.display = 'none';
      }
    }, 6000);
  }
};
