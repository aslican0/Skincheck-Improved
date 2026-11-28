# Kullanıcı kaydı ve çeviri düzeltmeleri

Bu düzeltmeler `Skincheck-Improved-II` klasörünün kökündeki web uygulamasına uygulanmıştır. `FinalProject`, `mobile_app`, `android` ve `ios` altındaki eski kopyalar ayrı derleme çıktılarıdır; web uygulamasını bu klasörlerden başlatmayın.

## Başlatma

Proje kökünde PowerShell üzerinden `./Start-Skincheck.ps1` çalıştırın. İlk çalıştırmada bağımlılıkları kurar. Adres: **http://localhost:8091**.

Oturumun korunması için aynı tarayıcı profilini ve aynı adresi kullanın. `localhost`, `127.0.0.1` ve farklı portlar tarayıcıda ayrı kayıt alanlarıdır. Bilgisayar yeniden açıldığında sunucuyu tekrar başlatmak gerekir. Özel gezinme veya tarayıcı verilerini temizleme yerel oturumu silebilir; sunucudaki hesabınıza yeniden giriş yapabilirsiniz.

## Değişiklikler

- Misafir profili yeni hesaba yalnızca bir kez aktarılır; giriş ve çıkışta misafir kalıntıları temizlenir. Başka hesabın yedeği profil yerine kullanılmaz.
- Sayfa, kayıtları sunucudan yüklemeden kullanıcı arayüzünü oluşturmaz. Girişte sunucudaki güncel profil esas alınır.
- Yalnızca gerçek düzenlemeler kaydedilir. Rutin görüntüleme ve dil değiştirme kayıtları değiştirmez.
- Kayıtlar sırayla gönderilir. Veritabanındaki `revision` alanı eski istemcinin daha yeni kaydı ezmesini engeller. Eski şemaya alan otomatik eklenir.
- Çevrimdışı düzenlemeler tarayıcıda bekletilir. Çakışmada güncel sunucu kaydı yüklenir; gönderilemeyen yerel değişiklik, `SKINCHECK_BackupUserInputs:conflict:<eposta>:<zaman>` anahtarında korunur.
- Günlük rutin tamamlama işaretleri kullanıcı hesabıyla birlikte saklanır. Eski kullanıcıya özel işaretler ilk yüklemede taşınır.
- Excel işlemleri sıraya alınır. Kilitli Excel dosyası başarılı veritabanı kaydını başarısız gibi göstermez; bir sonraki eşitlemede çıktı yeniden üretilebilir.
- Eksik arayüz anahtarları ve sabit Türkçe bildirimler on dile tamamlandı. Ansiklopedinin İngilizce kalan açıklama ve listelerine yerel çeviriler eklendi. Türkçe/İngilizce dışındaki rutin ayrıntıları mevcut çevrilmiş bakım açıklamalarını kullanır.
- Dil değişikliği açık rutin düzenleyicisindeki taslağı korur. Sayfanın dil ve metin yönü bilgisi güncellenir.
- Ürün deposu başlangıçta yüklenir; arama kodunun beklediği `searchLocal` ve `saveProduct` yöntemleri eklendi. Önceki güne ait bakım serisi, bugünün adımları tamamlanmayı beklerken sıfırlanmaz.

## Test

```powershell
.venv\Scripts\python.exe -m playwright install chromium
.venv\Scripts\python.exe tests/test_accounts_browser.py
```

Test; geçici veritabanı, Excel dosyası ve tarayıcı profili oluşturur. İki hesabın ayrılması, tarayıcı yeniden açılışı, yeni tarayıcıda kayıtların alınması, sürüm çakışması, çevrimdışı düzenlemelerin korunması, ardışık kayıtlar ve dil sözlüğü kapsamı denetlenir. Gerçek veritabanı ve Excel dosyasının değişmediği dosya özetleriyle doğrulanır.

`SKINCHECK_DB_PATH` ve `SKINCHECK_EXCEL_PATH` ortam değişkenleri ayrı test verileri için kullanılabilir. Kod değişikliklerinden önceki kaynak yedeği üst klasördeki `Skincheck-II-kontrol` dizinindedir.

28 Kasım 2026 doğrulaması: hesap regresyonları ve mevcut `test_comprehensive_e2e.py` tarayıcı testleri geçti. Tarayıcı ve sunucu süreçleri yeniden başlatılarak kayıtlar kontrol edildi; işletim sistemi yeniden başlatılmadı. Temel arayüz testinde JavaScript, konsol veya HTTP yükleme hatası görülmedi.
