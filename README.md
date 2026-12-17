# CHRONOS — Zaman Arşivi

Türkçe, statik HTML/CSS/JavaScript zaman makinesi demosu. Kurulum, API anahtarı veya derleme gerektirmez.

## Hosting
1. ZIP'i çıkarın.
2. `index.html`, `css/`, `js/`, `assets/` dosya ve klasörlerini aynı dizin yapısıyla hostinginizin `public_html` / `www` dizinine yükleyin.
3. Alan adınızı açın. Alt dizinde de çalışır; yollar görecelidir.

Yerelde denemek için klasörde `python3 -m http.server 8080` çalıştırıp `http://localhost:8080` adresini açın. `index.html` dosyasını doğrudan açmak da mümkündür.

## Özellikler
- Canvas ile hareketli mekanik çekirdek, parçacıklar ve yolculuk tüneli
- Tarih seçimi, takvim doğrulaması, geri sayım ve varış ekranı
- 6 küratörlü tarih kaydı; ana ekranda 4 seçki, varış ekranında diğer kayıtlar
- Wikimedia Commons fotoğrafları çevrimiçi yüklenir. Ağ yoksa veya fotoğraf yüklenemezse yerel özgün SVG illüstrasyonlar gösterilir. Fotoğraf ve illüstrasyon etiketleri ayrıdır.
- İsteğe bağlı ses, mobil uyum ve azaltılmış hareket tercihi desteği

## Dosyalar
- `css/base.css`: tasarım sistemi ve sayfa
- `css/console.css`: çekirdek, varış ve tünel
- `css/responsive.css`: mobil ve erişilebilirlik
- `js/records.js`: tarih kayıtları, kaynaklar ve görsel dosya adları
- `js/core.js`: Canvas animasyon motoru
- `js/app.js`: arayüz, tarih, ses ve yolculuk mantığı
- `assets/art/`: çevrimdışı SVG dönem illüstrasyonları

## Kapsam
Bu bir demo; her tarih için canlı tarih araştırması yapmaz. Kayıt olmayan tarihlerde bunu açıkça belirtir. Gelecek için olay uydurmaz. Fotoğraflar Wikimedia Commons üzerinden istenir; ilgili dosya adı ve kaynaklar `records.js` içindedir. Yayına almadan önce her görselin Commons sayfasındaki lisans ve atıf koşullarını kontrol edin. Tarihî metinler kısa demo özetleridir. Fotoğraf yüklenmezse yerel illüstrasyon kullanılmaya devam eder.
