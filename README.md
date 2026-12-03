# SpaceLog – Hafta 5

Ankara Üniversitesi BLM2537 dersi için kişisel HTML/CSS/JavaScript web sitesi.

Drive linkim= https://drive.google.com/drive/u/0/folders/1A6DCX8U1rItWdOhhagDrttjvvf1w4lDO

## Açılış
1. Bu klasörü VS Code ile açın.
2. `index.html` dosyasını tarayıcıda veya Live Server ile açın.
3. Sayfalar üst menüden gezilebilir; Sunucu kurulumu gerekmez; JavaScript dosyası tarayıcıda çalışır.

## 2. Hafta – CSS ile Tasarım Düzenlemeleri

Bu hafta SpaceLog projesinin HTML ile oluşturulan sayfalarının görsel tasarımı üzerinde çalışıldı.

- CSS kodları `css/stil.css` dosyasında düzenlendi.
- Sayfalarda arka plan ve yazı renkleri üzerinde çalışıldı.
- `font-family`, `font-size` ve `color` özellikleriyle metinlerin görünümü düzenlendi.
- `margin` ve `padding` kullanılarak elemanların iç ve dış boşlukları ayarlandı.
- `border` ve `border-radius` ile kutuların kenarlıkları düzenlendi.
- `class` ve `id` seçicileriyle farklı HTML elemanlarına CSS uygulandı.
- Sayfaların daha düzenli ve okunabilir olması hedeflendi.

Bu haftanın temel amacı CSS'in çalışma mantığını öğrenmek ve ilk hafta oluşturulan HTML sayfalarının tasarımını geliştirmekti.

## 3. hafta değişiklikleri
- Tüm sayfalarda `header`, `nav`, `footer` ve Flexbox menü; aktif sayfa bağlantısı.
- Viewport ayarı, 600px medya sorgusu, dar ekranda tablolar için kaydırma ve resimlerin taşmaması.
- Ana sayfaya **Son Eklediklerim** bölümü.
- Haberler sayfasına resmi NASA/ESA kaynaklı üç kısa haber ve mevcut site simgeleri.
- Elektronik sayfasına LED-direnç örneği ve KiCad öğrenme notu.
- Mekanik sayfasına iki küçük çalışma notu (fotoğraf yerine mevcut simgeler).

Önceki yazılar, görseller, sayfalar ve form korunmuştur. Üyelik formu henüz kayıt yapmaz. Otomatik haber güncelleme yoktur; JavaScript 4. haftada geri sayım ve DOM işlemleri için eklenmiştir.

## Siyah delik temalı ana sayfa (3. hafta tasarım güncellemesi)
- Ana sayfanın üstüne, kullanıcının sağladığı siyah delik görseliyle büyük bir tanıtım alanı eklendi.
- "Projeleri Keşfet" ve "Günlüğe Git" bağlantıları ilgili HTML sayfalarına gider.
- Model Uydu, Uzay Haberleri ve Elektronik bağlantılı kartları oluşturuldu.
- Ana sayfada siyah/bakır-turuncu görünüm; diğer sayfalar da 4. haftada koyu bir tasarımla güncellendi.
- Tasarım yalnızca HTML ve harici CSS ile yapıldı; JavaScript, otomatik geçiş, arama veya tema düğmesi eklenmedi.
- `img/siyah-delik-arka-plan.jpg` kullanıcının sağladığı görseldir. Yayımlamadan önce telif/kullanım iznini kontrol edin.


## Hafta 4 - JavaScript / DOM / Olaylar

Ana sayfaya **roket fırlatma geri sayımı** eklendi; başlangıçta seçilen Ariane 6 görevi otomatik hedeflenir.
Kullanıcı gelecek bir tarih-saat seçer, **Geri Sayımı Başlat** düğmesine basar; gün/saat/dakika/saniye değerleri her saniye yenilenir. **Durdur** düğmesi sayacı durdurur. Örnek Tarih Seç butonuyla gerçek görev dışında bir demo da yapılabilir.

- `index.html`: Geri sayım alanı ve JS dosyasının bağlantısı.
- `js/script.js`: `getElementById`, `addEventListener`, `Date`, `setInterval`, `clearInterval`, `textContent` ile DOM/olay örneği.
- `css/stil.css`: Geri sayım görünümü ve 600 px altı mobil kurallar.

**Test:** Live Server ile `index.html` sayfasını aç. Boş tarih, geçmiş tarih, gelecek tarih, çalışan sayaç ve Durdur butonunu dene. Tarayıcının geliştirici araçlarında 375, 768 ve 1280 px ekran genişliklerini karşılaştır. Form verileri hâlâ saklanmıyor; form doğrulama ve CRUD sonraki haftaların çalışmasıdır.


## Hafta 4 son geliştirmeler
- **Örnek Tarih Seç:** Bilgisayarın yerel saatine göre bir saat sonrasını tarih girişine yerleştirir (gerçek bir fırlatma tarihi değildir).
- **Sıfırla:** Aktif sayaç varsa durdurur, tarihi temizler, dört süre alanını 00 yapar.
- **Yazılım Günlüğüm:** JavaScript satırı 4. haftadaki gerçek uygulamayı yansıtacak şekilde güncellendi.
- HTML/CSS ve JavaScript dosyaları ayrı tutulmuştur. Üyelik verisi kaydedilmez.

### 4. hafta sınıf gösterimi
1. `index.html` sayfasını VS Code Live Server ile aç.
2. **Örnek Tarih Seç** ve **Geri Sayımı Başlat** düğmelerini kullan; saniyelerin değiştiğini göster.
3. **Durdur** ve **Sıfırla** düğmelerini test et.
4. Boş tarih veya geçmiş tarih girerek uyarı mesajlarını göster.
5. F12 → cihaz görünümüyle 375 px, 768 px ve 1280 px genişliklerinde sayfayı kontrol et.
6. `js/script.js` içinde DOM elemanlarının seçimini, `click` olayını ve `setInterval` kullanımını anlat.

## Hafta 4 - Yeni görseller, içerikler ve etkileşimler
- `gunluk.html`: MTA tanıtımı ve Uçangöz yarışmasından dört kişisel fotoğraf ve açıklama.
- `mekanik.html`: İlk 3B baskı ve OpenRocket tasarım ekranı.
- `elektronik.html`: Elektronik devre görseli (temsili), LED ve KiCad notları; drone prototipi fotoğrafı ile elektronik bağlantılar ve montaj çalışması.
- `hedefler.html`: OpenRocket çalışma hedefi ve ekran görüntüsü.
- `uydu.html`: Koyu temalı başlık ve `js/uydu.js` ile beğeni düğmesi (sayfa yenilenince sıfırlanır).
- `haberler.html`: TRT Haber kaynaklı beş seçilmiş haber; yüklenmiş fotoğraflar ve `js/haberler.js` ile aç/kapat metinleri. Üçüncü haber için yalnızca sağlanan TRT görsel bağlantısı kullanıldı. Haberler tarihleri farklı yıllara aittir; otomatik akış değildir.
- `index.html`: Kapaktaki haber ve elektronik görselleri değişti, hemen altındaki stok NASA fotoğrafları çıkarıldı, kişisel çalışma kartları eklendi. Canlı geri sayım korundu.
- `hakkimda.html`, `yazilim.html`, `uyelik.html`: Görünüm ve küçük içerik iyileştirmeleri; üyelik verileri hâlâ kaydedilmez.
- İlgili görseller `img/` klasöründedir. Bazı TRT Haber görsellerinin yayımlama hakları olabilir; siteyi herkese açık yayımlamadan önce kullanım iznini kontrol edin ve kaynakları belirtin.
- **Test:** index.html geri sayım, uydu.html beğeni, haberler.html Devamını Oku; ayrıca 375 / 768 / 1280 piksel görünümleri.


### Hafta 4 – Günlük fotoğraf kartları

Kişisel Günlük sayfasında yeni TSK Uçangöz ve MTA fotoğrafları sırayla eklendi. Önceki günlükler korunarak fotoğraf-solda/metin-sağda kartlarına dönüştürüldü. Görseller `img/` klasöründedir.


## Hafta 4 - Gerçek fırlatma örneği
- İlk gösterimde kullanılan Ariane 6 / Amazon Leo VA271 görevinin planlanan tarihi geçmişti; 5. hafta güncellemesinde görev yenilendi.
- **Güncel seçilen görev:** Ariane 6 (VA272), Metop-SGB1 meteoroloji uydusu. Plan: 18 Aralık 2026, 00:36 UTC (**Türkiye 03:36**; Fransız Guyanası'nda 17 Aralık 21:36).
- **Resmî kaynak:** https://newsroom.arianespace.com/arianespace-to-launch-europes-metop-sgb1-weather-satellite-aboard-ariane-6-on-17-december-2026/
- Ana sayfadaki geri sayım planlanan saati otomatik hedefler. Görev saati değişebilir.
- Fırlatma tarihi geçerse sayaç durur; video ve test için Örnek Tarih Seç ile 1 saat sonrası seçilebilir.
- Kapakta yer alan fotoğraf temsilî Starship fotoğrafıdır; güncel Ariane 6 görevinin gerçek görseli olarak sunulmaz.


## Hafta 4 - Son düzenleme
- Drone prototipinin fotoğrafı ve çalışma açıklaması Mekanik sayfasından **Elektronik** sayfasına taşındı.
- Mekanik sayfasında ilk 3B baskı ile OpenRocket bölümleri korundu.
- Ana sayfada Elektronik ve Mekanik bağlantı kutularının açıklamaları yeni içeriklerle tutarlı hale getirildi.
- Ana sayfadaki haber tanıtımı, güncel haber sayfasında kullanılan kaynaklarla uyumlu hale getirildi.
- Canlı geri sayımın ilk VA271 hedefi 5. haftada **Ariane 6 (VA272) – Metop-SGB1**, 18 Aralık 2026 saat 03:36 TSİ ile değiştirildi. Tarih değişebilir; Arianespace bağlantısından kontrol edilmelidir.
- Üyelik formu demo olarak ana sayfaya yönlendirir; bilgi kaydetmez. `localStorage` ve CRUD sonraki haftaların kapsamıdır.


## Hafta 5 – Form doğrulama ve localStorage
- `uyelik.html`: Eski form alanları korundu; alanlara `id`, `label` ve hata gösterme alanları eklendi. Formun tarayıcı tarafından anında gönderilmesini engellemek için `novalidate` kullanıldı.
- `js/uyelik.js`: `submit` ve `preventDefault`, `if/else`, `getElementById`, `textContent`, `classList`, `checkValidity`, `localStorage.getItem/setItem` ile örnek form kontrolü ve kayıt işlemi.
- `css/stil.css`: Hata mesajları, başarılı kayıt mesajı, koyu form kartı ve telefon görünümü.
- `yazilim.html`: Hafta 5 JavaScript kazanımları eklendi.
- Ad ve soyad en az 2 karakter, e-posta geçerli formatta, doğum tarihi geçmişte olmalıdır. Kayıt, kullanıcının Kaydet düğmesine basmasıyla yapılır.
- Örnek kayıtta sadece ad, soyad, e-posta ve ilgi alanları saklanır. **Doğum tarihi ve serbest mesaj saklanmaz.**
- Bu gerçek bir üyelik hizmeti değildir: Sunucuya veri gönderilmez. `localStorage` kayıtları yalnızca kaydın oluşturulduğu tarayıcı ve site adresinde bulunur. Başka kullanıcılar bu kayıtlara erişemez. Gerçek veriler yerine örnek veriler kullanılmalıdır.
- Başarı mesajından 3 saniye sonra ana sayfaya yönlendirilir.
- 6. hafta için plan: Kaydedilen üyeleri görüntüleme, düzenleme ve silme (CRUD). Bu hafta bu işlemler yapılmadı.

### Hafta 5 sınıf gösterimi / kontrol
1. `uyelik.html` sayfasını **Live Server** ile aç. GitHub Pages adresinde de denenebilir.
2. Boş form gönder: Zorunlu alanların altında hata mesajlarını göster.
3. Yanlış e-posta, tek harflik ad ve gelecek doğum tarihi örneklerini ayrı ayrı dene.
4. Formdaki dört alanın doluluğunun ilerleme çubuğuna yansıdığını göster.
5. Örnek bilgilerle Kaydet butonuna bas: başarı mesajını ve ana sayfa yönlendirmesini göster.
6. F12 → Console içinde `JSON.parse(localStorage.getItem("spacelog_uyeler"))` komutuyla yalnızca yerel kayıtları kontrol et. **Gerçek kişisel verileri sınıf videosunda gösterme.**
7. Test kaydını silmek istersen Console üzerinde `localStorage.removeItem("spacelog_uyeler")` yaz.
8. Haber butonları, Model Uydu beğenisi ve ana sayfa geri sayımının çalışmaya devam ettiğini kontrol et.


## Hafta 5 - Geliştirilmiş kullanıcı deneyimi
- `uyelik.html`: Formun tablo yerleşimi yerine üç bölüm ve sağda profil kartıyla görsel olarak yeniden tasarlanması.
- `js/uyelik.js`: Form alanları doldurulurken ilerleme göstergesi; ilgiler, ad ve alanla değişen profil önizlemesi; mesaj uzunluğu sayacı.
- `js/uyelik.js`: Boş ya da hatalı alanlarda uyarı mesajları; hata giderildiğinde anlık temizleme. Geçerli form, Kaydet butonuna basıldığında sadece tarayıcıdaki `spacelog_uyeler` anahtarına eklenir.
- `css/stil.css`: Kartlar, adım sayıları, ilerleme çubuğu, ilgi seçme butonları ve 900/600 px mobil düzen.
- **Güvenlik:** Önizleme kayıt yapmaz. Kaydet butonuna basıldığında ad, soyad, e-posta ve tercihleri tarayıcıda saklanır; doğum tarihi ve mesaj saklanmaz. Demo örnek bilgilerle denenmelidir.
- **6. haftaya bırakılanlar:** Üye listesini görüntüleme, kayıtları düzenleme ve silme (CRUD) yapılmadı.

### Yeni 5. hafta video gösterimi
1. `uyelik.html` sayfasını aç; soldaki boş formu ve sağdaki profil kartını göster.
2. Ad ve soyad girerken kartın ve ilerleme çubuğunun değiştiğini göster.
3. İlgi alanı kutularını seç ve profil kartının anında güncellendiğini göster.
4. Yanlış e-posta girip alandan ayrıl: kırmızı hata mesajını göster. Doğrusunu girince hata kalksın.
5. Mesaj alanında karakter sayacını göster.
6. Dört zorunlu alan tamamlandığında ilerleme çubuğunun %100 olduğunu göster.
7. Örnek bilgilerle Kaydet düğmesine bas; başarı mesajını ve yönlendirmeyi göster.
8. F12/Console ile `localStorage.getItem("spacelog_uyeler")` kontrolünü **gerçek kullanıcı verilerini göstermeden** yap.

### Hafta 5 - Sade arayüz düzenlemesi
- Uzun bilgilendirme paragrafı ve ayrı saklama onay kutusu kaldırıldı; kayıt için kullanıcı **Kaydet** düğmesine basar.
- Düğme metni kısaltıldı; zorunlu alanlar dipnotu ve saklama açıklaması arayüzden kaldırıldı.
- İlerleme çubuğu artık dört zorunlu alan üzerinden (%25 adım) hesaplanır.
- Sağdaki canlı profil önizlemesi ve 5. hafta JavaScript doğrulaması korunmuştur.

## 5. hafta – Roket geri sayımı güncellemesi
- `index.html` dosyasında geçmiş VA271/Amazon Leo görevi, VA272/Metop-SGB1 ile değiştirildi.
- Aynı sayfadaki uzun ve tekrarlayan demo açıklaması kaldırıldı; kullanıcı yine Örnek Tarih Seç düğmesini kullanabilir.
- `js/script.js` içindeki UTC hedefi `2026-12-18T00:36:00Z` olarak güncellendi; Türkiye saatiyle 03:36.
- Kapaktaki Starship fotoğrafının temsilî olduğu açıkça belirtildi.
- Görev tarihi Arianespace duyurusunda 25 Kasım 2026'da yer almaktadır; değişirse hem HTML hem JavaScript saati güncellenmelidir.
