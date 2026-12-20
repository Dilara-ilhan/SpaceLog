SpaceLog – Haftalık Proje Gelişimi (1–6. Hafta)
Ankara Üniversitesi BLM2537 dersi için kişisel HTML/CSS/JavaScript web sitesi.

Drive linkim= https://drive.google.com/drive/u/0/folders/1A6DCX8U1rItWdOhhagDrttjvvf1w4lDO
Açılış
1. Bu klasörü VS Code ile açın.
2. index.html dosyasını tarayıcıda veya Live Server ile açın.
3. Sayfalar üst menüden gezilebilir; Sunucu kurulumu gerekmez; JavaScript dosyası tarayıcıda çalışır.
1. Hafta – HTML ile Temel Site Yapısı
İlk hafta SpaceLog web sitesinin temel HTML sayfaları hazırlandı.
- index.html ana sayfası ile Hakkımda, Günlük, Mekanik, Elektronik, Yazılım, Model Uydu, Hedeflerim ve Haberler gibi içerik sayfalarının ilk sürümleri oluşturuldu.
- Sayfalar arasında gezinmek için a ve href ile bağlantılar kuruldu.
- Başlıklar, paragraflar, listeler, görseller ve tablolar temel HTML etiketleriyle eklendi.
- Üye kayıt formunun ilk HTML alanları hazırlandı; bu aşamada bilgiler kaydedilmiyordu.
- Harici css/stil.css dosyası bağlanarak temel görünüm için altyapı oluşturuldu.
Bu haftanın amacı öncelikle HTML sayfalarının yapısını kurmak ve sayfalar arasındaki bağlantıları çalışır hâle getirmekti.
2. Hafta – CSS ile Tasarım Düzenlemeleri
Bu hafta SpaceLog projesinin HTML ile oluşturulan sayfalarının görsel tasarımı üzerinde çalışıldı.
- CSS kodları css/stil.css dosyasında düzenlendi.
- Sayfalarda arka plan ve yazı renkleri üzerinde çalışıldı.
- font-family, font-size ve color özellikleriyle metinlerin görünümü düzenlendi.
- margin ve padding kullanılarak elemanların iç ve dış boşlukları ayarlandı.
- border ve border-radius ile kutuların kenarlıkları düzenlendi.
- class ve id seçicileriyle farklı HTML elemanlarına CSS uygulandı.
- Sayfaların daha düzenli ve okunabilir olması hedeflendi.
Bu haftanın temel amacı CSS'in çalışma mantığını öğrenmek ve ilk hafta oluşturulan HTML sayfalarının tasarımını geliştirmekti.
3. hafta değişiklikleri
- Tüm sayfalarda header, nav, footer ve Flexbox menü; aktif sayfa bağlantısı.
- Viewport ayarı, 600px medya sorgusu, dar ekranda tablolar için kaydırma ve resimlerin taşmaması.
- Ana sayfaya Son Eklediklerim bölümü.
- Haberler sayfasına resmi NASA/ESA kaynaklı üç kısa haber ve mevcut site simgeleri.
- Elektronik sayfasına LED-direnç örneği ve KiCad öğrenme notu.
- Mekanik sayfasına iki küçük çalışma notu (fotoğraf yerine mevcut simgeler).
Önceki yazılar, görseller, sayfalar ve form korunmuştur. Üyelik formu henüz kayıt yapmaz. Otomatik haber güncelleme yoktur; JavaScript 4. haftada geri sayım ve DOM işlemleri için eklenmiştir.
Siyah delik temalı ana sayfa (3. hafta tasarım güncellemesi)
- Ana sayfanın üstüne, kullanıcının sağladığı siyah delik görseliyle büyük bir tanıtım alanı eklendi.
- "Projeleri Keşfet" ve "Günlüğe Git" bağlantıları ilgili HTML sayfalarına gider.
- Model Uydu, Uzay Haberleri ve Elektronik bağlantılı kartları oluşturuldu.
- Ana sayfada siyah/bakır-turuncu görünüm; diğer sayfalar da 4. haftada koyu bir tasarımla güncellendi.
- Tasarım yalnızca HTML ve harici CSS ile yapıldı; JavaScript, otomatik geçiş, arama veya tema düğmesi eklenmedi.
- img/siyah-delik-arka-plan.jpg kullanıcının sağladığı görseldir. Yayımlamadan önce telif/kullanım iznini kontrol edin.
Hafta 4 - JavaScript / DOM / Olaylar
Ana sayfaya roket fırlatma geri sayımı eklendi; başlangıçta seçilen Ariane 6 görevi otomatik hedeflenir.
Kullanıcı gelecek bir tarih-saat seçer, Geri Sayımı Başlat düğmesine basar; gün/saat/dakika/saniye değerleri her saniye yenilenir. Durdur düğmesi sayacı durdurur. Örnek Tarih Seç butonuyla gerçek görev dışında bir demo da yapılabilir.
- index.html: Geri sayım alanı ve JS dosyasının bağlantısı.
- js/script.js: getElementById, addEventListener, Date, setInterval, clearInterval, textContent ile DOM/olay örneği.
- css/stil.css: Geri sayım görünümü ve 600 px altı mobil kurallar.
Test: Live Server ile index.html sayfasını aç. Boş tarih, geçmiş tarih, gelecek tarih, çalışan sayaç ve Durdur butonunu dene. Tarayıcının geliştirici araçlarında 375, 768 ve 1280 px ekran genişliklerini karşılaştır. Form verileri hâlâ saklanmıyor; form doğrulama ve CRUD sonraki haftaların çalışmasıdır.
Hafta 4 son geliştirmeler
- Örnek Tarih Seç: Bilgisayarın yerel saatine göre bir saat sonrasını tarih girişine yerleştirir (gerçek bir fırlatma tarihi değildir).
- Sıfırla: Aktif sayaç varsa durdurur, tarihi temizler, dört süre alanını 00 yapar.
- Yazılım Günlüğüm: JavaScript satırı 4. haftadaki gerçek uygulamayı yansıtacak şekilde güncellendi.
- HTML/CSS ve JavaScript dosyaları ayrı tutulmuştur. Üyelik verisi kaydedilmez.
4. hafta sınıf gösterimi
1. index.html sayfasını VS Code Live Server ile aç.
2. Örnek Tarih Seç ve Geri Sayımı Başlat düğmelerini kullan; saniyelerin değiştiğini göster.
3. Durdur ve Sıfırla düğmelerini test et.
4. Boş tarih veya geçmiş tarih girerek uyarı mesajlarını göster.
5. F12 → cihaz görünümüyle 375 px, 768 px ve 1280 px genişliklerinde sayfayı kontrol et.
6. js/script.js içinde DOM elemanlarının seçimini, click olayını ve setInterval kullanımını anlat.
Hafta 4 - Yeni görseller, içerikler ve etkileşimler
- gunluk.html: MTA tanıtımı ve Uçangöz yarışmasından dört kişisel fotoğraf ve açıklama.
- mekanik.html: İlk 3B baskı ve OpenRocket tasarım ekranı.
- elektronik.html: Elektronik devre görseli (temsili), LED ve KiCad notları; drone prototipi fotoğrafı ile elektronik bağlantılar ve montaj çalışması.
- hedefler.html: OpenRocket çalışma hedefi ve ekran görüntüsü.
- uydu.html: Koyu temalı başlık ve js/uydu.js ile beğeni düğmesi (sayfa yenilenince sıfırlanır).
- haberler.html: TRT Haber kaynaklı beş seçilmiş haber; yüklenmiş fotoğraflar ve js/haberler.js ile aç/kapat metinleri. Üçüncü haber için yalnızca sağlanan TRT görsel bağlantısı kullanıldı. Haberler tarihleri farklı yıllara aittir; otomatik akış değildir.
- index.html: Kapaktaki haber ve elektronik görselleri değişti, hemen altındaki stok NASA fotoğrafları çıkarıldı, kişisel çalışma kartları eklendi. Canlı geri sayım korundu.
- hakkimda.html, yazilim.html, uyelik.html: Görünüm ve küçük içerik iyileştirmeleri; üyelik verileri hâlâ kaydedilmez.
- İlgili görseller img/ klasöründedir. Bazı TRT Haber görsellerinin yayımlama hakları olabilir; siteyi herkese açık yayımlamadan önce kullanım iznini kontrol edin ve kaynakları belirtin.
- Test: index.html geri sayım, uydu.html beğeni, haberler.html Devamını Oku; ayrıca 375 / 768 / 1280 piksel görünümleri.
Hafta 4 – Günlük fotoğraf kartları
Kişisel Günlük sayfasında yeni TSK Uçangöz ve MTA fotoğrafları sırayla eklendi. Önceki günlükler korunarak fotoğraf-solda/metin-sağda kartlarına dönüştürüldü. Görseller img/ klasöründedir.
Hafta 4 - Gerçek fırlatma örneği
- İlk gösterimde kullanılan Ariane 6 / Amazon Leo VA271 görevinin planlanan tarihi geçmişti; 5. hafta güncellemesinde görev yenilendi.
- Güncel seçilen görev: Ariane 6 (VA272), Metop-SGB1 meteoroloji uydusu. Plan: 18 Aralık 2026, 00:36 UTC (Türkiye 03:36; Fransız Guyanası'nda 17 Aralık 21:36).
- Resmî kaynak: https://newsroom.arianespace.com/arianespace-to-launch-europes-metop-sgb1-weather-satellite-aboard-ariane-6-on-17-december-2026/
- Ana sayfadaki geri sayım planlanan saati otomatik hedefler. Görev saati değişebilir.
- Fırlatma tarihi geçerse sayaç durur; video ve test için Örnek Tarih Seç ile 1 saat sonrası seçilebilir.
- Kapakta yer alan fotoğraf temsilî Starship fotoğrafıdır; güncel Ariane 6 görevinin gerçek görseli olarak sunulmaz.
Hafta 4 - Son düzenleme
- Drone prototipinin fotoğrafı ve çalışma açıklaması Mekanik sayfasından Elektronik sayfasına taşındı.
- Mekanik sayfasında ilk 3B baskı ile OpenRocket bölümleri korundu.
- Ana sayfada Elektronik ve Mekanik bağlantı kutularının açıklamaları yeni içeriklerle tutarlı hale getirildi.
- Ana sayfadaki haber tanıtımı, güncel haber sayfasında kullanılan kaynaklarla uyumlu hale getirildi.
- Canlı geri sayımın ilk VA271 hedefi 5. haftada Ariane 6 (VA272) – Metop-SGB1, 18 Aralık 2026 saat 03:36 TSİ ile değiştirildi. Tarih değişebilir; Arianespace bağlantısından kontrol edilmelidir.
- Üyelik formu demo olarak ana sayfaya yönlendirir; bilgi kaydetmez. localStorage ve CRUD sonraki haftaların kapsamıdır.
Hafta 5 – Form doğrulama ve localStorage
- uyelik.html: Eski form alanları korundu; alanlara id, label ve hata gösterme alanları eklendi. Formun tarayıcı tarafından anında gönderilmesini engellemek için novalidate kullanıldı.
- js/uyelik.js: submit ve preventDefault, if/else, getElementById, textContent, classList, checkValidity, localStorage.getItem/setItem ile örnek form kontrolü ve kayıt işlemi.
- css/stil.css: Hata mesajları, başarılı kayıt mesajı, koyu form kartı ve telefon görünümü.
- yazilim.html: Hafta 5 JavaScript kazanımları eklendi.
- Ad ve soyad en az 2 karakter, e-posta geçerli formatta, doğum tarihi geçmişte olmalıdır. Kayıt, kullanıcının Kaydet düğmesine basmasıyla yapılır.
- Örnek kayıtta sadece ad, soyad, e-posta ve ilgi alanları saklanır. Doğum tarihi ve serbest mesaj saklanmaz.
- Bu gerçek bir üyelik hizmeti değildir: Sunucuya veri gönderilmez. localStorage kayıtları yalnızca kaydın oluşturulduğu tarayıcı ve site adresinde bulunur. Başka kullanıcılar bu kayıtlara erişemez. Gerçek veriler yerine örnek veriler kullanılmalıdır.
- Başarı mesajından 3 saniye sonra ana sayfaya yönlendirilir.
-
  6. hafta için plan: Kaydedilen üyeleri görüntüleme, düzenleme ve silme (CRUD). Bu hafta bu işlemler yapılmadı.
Hafta 5 sınıf gösterimi / kontrol
1. uyelik.html sayfasını Live Server ile aç. GitHub Pages adresinde de denenebilir.
2. Boş form gönder: Zorunlu alanların altında hata mesajlarını göster.
3. Yanlış e-posta, tek harflik ad ve gelecek doğum tarihi örneklerini ayrı ayrı dene.
4. Formdaki dört alanın doluluğunun ilerleme çubuğuna yansıdığını göster.
5. Örnek bilgilerle Kaydet butonuna bas: başarı mesajını ve ana sayfa yönlendirmesini göster.
6. F12 → Console içinde JSON.parse(localStorage.getItem("spacelog_uyeler")) komutuyla yalnızca yerel kayıtları kontrol et. Gerçek kişisel verileri sınıf videosunda gösterme.
7. Test kaydını silmek istersen Console üzerinde localStorage.removeItem("spacelog_uyeler") yaz.
8. Haber butonları, Model Uydu beğenisi ve ana sayfa geri sayımının çalışmaya devam ettiğini kontrol et.
Hafta 5 - Geliştirilmiş kullanıcı deneyimi
- uyelik.html: Formun tablo yerleşimi yerine üç bölüm ve sağda profil kartıyla görsel olarak yeniden tasarlanması.
- js/uyelik.js: Form alanları doldurulurken ilerleme göstergesi; ilgiler, ad ve alanla değişen profil önizlemesi; mesaj uzunluğu sayacı.
- js/uyelik.js: Boş ya da hatalı alanlarda uyarı mesajları; hata giderildiğinde anlık temizleme. Geçerli form, Kaydet butonuna basıldığında sadece tarayıcıdaki spacelog_uyeler anahtarına eklenir.
- css/stil.css: Kartlar, adım sayıları, ilerleme çubuğu, ilgi seçme butonları ve 900/600 px mobil düzen.
- Güvenlik: Önizleme kayıt yapmaz. Kaydet butonuna basıldığında ad, soyad, e-posta ve tercihleri tarayıcıda saklanır; doğum tarihi ve mesaj saklanmaz. Demo örnek bilgilerle denenmelidir.
- 6. haftaya bırakılanlar: Üye listesini görüntüleme, kayıtları düzenleme ve silme (CRUD) yapılmadı.
Yeni 5. hafta video gösterimi
1. uyelik.html sayfasını aç; soldaki boş formu ve sağdaki profil kartını göster.
2. Ad ve soyad girerken kartın ve ilerleme çubuğunun değiştiğini göster.
3. İlgi alanı kutularını seç ve profil kartının anında güncellendiğini göster.
4. Yanlış e-posta girip alandan ayrıl: kırmızı hata mesajını göster. Doğrusunu girince hata kalksın.
5. Mesaj alanında karakter sayacını göster.
6. Dört zorunlu alan tamamlandığında ilerleme çubuğunun %100 olduğunu göster.
7. Örnek bilgilerle Kaydet düğmesine bas; başarı mesajını ve yönlendirmeyi göster.
8. F12/Console ile localStorage.getItem("spacelog_uyeler") kontrolünü gerçek kullanıcı verilerini göstermeden yap.
Hafta 5 - Sade arayüz düzenlemesi
- Uzun bilgilendirme paragrafı ve ayrı saklama onay kutusu kaldırıldı; kayıt için kullanıcı Kaydet düğmesine basar.
- Düğme metni kısaltıldı; zorunlu alanlar dipnotu ve saklama açıklaması arayüzden kaldırıldı.
- İlerleme çubuğu artık dört zorunlu alan üzerinden (%25 adım) hesaplanır.
- Sağdaki canlı profil önizlemesi ve 5. hafta JavaScript doğrulaması korunmuştur.
5. hafta – Roket geri sayımı güncellemesi
- index.html dosyasında geçmiş VA271/Amazon Leo görevi, VA272/Metop-SGB1 ile değiştirildi.
- Aynı sayfadaki uzun ve tekrarlayan demo açıklaması kaldırıldı; kullanıcı yine Örnek Tarih Seç düğmesini kullanabilir.
- js/script.js içindeki UTC hedefi 2026-12-18T00:36:00Z olarak güncellendi; Türkiye saatiyle 03:36.
- Kapaktaki Starship fotoğrafının temsilî olduğu açıkça belirtildi.
- Görev tarihi Arianespace duyurusunda 25 Kasım 2026'da yer almaktadır; değişirse hem HTML hem JavaScript saati güncellenmelidir.
Hafta 6 – Üye Listesi, Uzay Tarihi ve Uzay Quiz
Bu hafta mevcut sayfaların içeriği korunarak yeni etkileşimler ve iki yeni sayfa eklendi.
Üye Kaydı ve Üye Listesi
- uyelik.html: İlgi alanlarına Haberleşme ve Mekanik eklendi; sağdaki profil kartının altında yer alan gereksiz bilgilendirme kutuları kaldırıldı.
- uyeler.html ve js/uyeler.js: Üyeleri kartlar halinde görüntüleme, ad/soyad/e-postayla arama, bilgilerini düzenleme ve onay alarak silme işlevleri eklendi.
- Kayıt formu ile üye listesi aynı tarayıcıdaki spacelog_uyeler anahtarını kullanır. localStorage.setItem() kayıtları saklar; localStorage.getItem() ve JSON.parse() liste sayfasında okumayı sağlar.
- Üye listesi gerçek bir sunucu/veritabanı kullanmaz. Bilgiler yalnızca aynı tarayıcı ve aynı site adresinde saklanır. Test için örnek bilgiler kullanılmalıdır.
Tarihte Bugün
- tarihte-bugun.html sayfası eklendi.
- Sputnik 1, Yuri Gagarin, Apollo 11, Hubble ve James Webb hakkında beş sabit uzay tarihi kartı oluşturuldu.
- article, span, h3 ve p etiketleriyle içerikler hazırlandı; CSS Grid ve medya sorgularıyla düzenlendi.
- İçerikler HTML'de yazılıdır; dış kaynaktan veri çekilmez ve tarih otomatik değiştirilmez.
Uzay Quiz
- quiz.html ve js/quiz.js dosyaları eklendi.
- Uzay konulu beş çoktan seçmeli soru form, fieldset, legend ve radio elemanlarıyla oluşturuldu.
- JavaScript'te addEventListener, querySelector, for döngüsü ve if koşuluyla işaretlenen cevaplar kontrol edildi.
- Her doğru cevap 20 puan verir; toplam puan textContent ile sayfa altında gösterilir. Eksik cevapta uyarı çıkar; Sıfırla butonu seçimleri temizler.
- Quiz'de localStorage kullanılmaz; puan saklanmaz.
Görsel düzenlemeleri
- mekanik.html sayfasındaki fotoğrafların boyutları CSS'te eşitlendi; object-fit: cover kullanıldı.
- yazilim.html sayfasına mevcut img/takim-masa-fotografi.png görseliyle yeni bir açıklama alanı eklendi.
- Yeni sayfalara ana menüden ve ana sayfadan erişim bağlantıları eklendi.
6. Hafta kontrolü
1. Üye Kaydı sayfasında örnek bilgiler doldur; Haberleşme/Mekanik seçimlerini ve canlı profil kartını göster.
2. Kaydet sonrasında Üye Listesi'ne geçişi, arama, Düzenle ve Sil işlemlerini örnek kayıtlarla test et.
3. Tarihte Bugün sayfasında beş sabit uzay tarihi kartını göster.
4. Uzay Quiz'de beş soruyu cevaplayıp puanı hesapla; ardından Sıfırla butonunu dene.
5. Mekanik fotoğraflarının eşit boyutlarını ve Yazılım'daki yeni görseli kontrol et.
Bu hafta yeni quiz ve uzay tarihi sayfalarında sunucu, harici veri çekme veya ek veri saklama kullanılmadı. Önceki haftadaki üyelik kaydı ise localStorage ile çalışmaya devam eder.
7. Hafta – Site İçi Bildirimler, Günlük Arama ve Proje Takibi
Bu hafta resmî proje takvimimde belirtilen etkileşimli özellikleri ekledim.
- Ana Sayfa: index.html içine Uzay Bildirimleri bölümü eklendi. js/bildirimler.js ile bildirimleri göster/gizle butonu çalışıyor; proje için daha önce planlanan fırlatma tarihine göre bilgi veriliyor. Bu, gerçek zamanlı haber akışı veya tarayıcı push bildirimi değildir.
- Kişisel Günlük: gunluk.html sayfasına arama kutusu eklendi. js/gunluk.js içindeki input olayı, forEach, includes ve hidden ile günlük kartları anında filtreleniyor.
- Hedeflerim: hedefler.html sayfasına proje durumlarını gösteren ve sayfa üzerinde değiştirilebilen takip kartları eklendi. js/hedefler.js ile durum etiketleri ve toplam sayıları değişiyor.
- Ek özellik: Kullanıcı Günlük sayfasında kısa bir not yazıp sayfanın altına ekleyebilir. Bu not yalnızca açık sayfada yaşar; yenileme sonrasında silinir.
- CSS: css/stil.css dosyasına yeni kartların ve mobil düzenin stilleri eklendi.
- Kayıt: Bu haftanın yeni özellikleri localStorage kullanmaz; üyelik sisteminin önceki hafta eklenen saklama işlemi değiştirilmedi.
7. Hafta Video Gösterimi
1. Ana sayfadaki bildirimleri göster/gizle butonunu dene.
2. Günlük sayfasında drone, atölye gibi kelimeler arat ve eşleşen kartları göster.
3. Günlük ekleme formuna başlık ve kısa açıklama yazıp yeni kart oluştur.
4. Hedeflerim sayfasında bir proje durumunu değiştir ve toplamların güncellendiğini göster.
5. Kodda addEventListener, getElementById, forEach, textContent, hidden, createElement satırlarını açıkla.
7. Hafta – Sadeleştirme ve Quiz Güncellemesi
- Uzay Bildirimleri: Bildirimleri Göster/Gizle ve Tümü/Fırlatma/Uzay/Tarih filtreleri korundu. Okundu işaretleme ve okunmamış bildirim sayacı kaldırıldı.
- Günlük: Kelime arama, kategori filtresi, filtre temizleme ve geçici not ekleme korundu.
- Hedeflerim: Proje takibi sadeleştirildi. Yüzde kaydırıcıları, ortalama ilerleme çubukları ve sıfırlama kaldırıldı. Her proje için yalnızca durum seçimi yapılıyor; genel durum özeti güncelleniyor.
- Uzay Quiz: 5 yeni soru eklenerek toplam 10 soru oluşturuldu. Her doğru cevap 10 puan; sonuç doğru/yanlış sayısıyla birlikte gösterilir. Quiz kartları masaüstünde iki, telefonda tek sütun olacak şekilde düzenlendi.
- Teknik: Bu haftaki yeni etkileşimlerde yeni API, veritabanı veya localStorage kullanılmadı. Üye kayıt sisteminin önceki yerel saklama özelliği korunmuştur.
8. Hafta – Güncel Uzay Haberleri (Node.js ve Express.js)
Bu hafta SpaceLog web sitesinin Haberler sayfasını geliştirdim. Önceki haftalarda HTML içerisine elle eklediğim haberleri ve Devamını Oku işlevini koruyarak, sayfanın altına güncel uzay haberlerini otomatik gösteren yeni bir bölüm ekledim.
Yapılan Çalışmalar
- Güncel haberler: Spaceflight News API üzerinden NASA ve ESA kaynaklı uzay haberlerini almak için basit bir sistem oluşturdum. Haberler başlık, özet, kaynak, yayın tarihi ve bağlantı bilgileriyle gösteriliyor.
- Node.js ve Express.js: server.js dosyasında /api/haberler adresini oluşturdum. Sunucu, dış API'ye fetch() ile istek gönderiyor, gelen JSON verisini düzenliyor ve tarayıcıya iletiyor.
- Haberler sayfası: haberler.html dosyasına yeni haberlerin yerleştirileceği alanı ve yüklenme mesajını ekledim.
- JavaScript: js/haberler.js dosyasında fetch(), forEach(), createElement(), textContent ve append() kullanarak gelen verilerden haber kartları oluşturdum.
- Hata kontrolü: Haber alınamadığında kullanıcıya açıklayıcı bir mesaj gösterilmesini sağladım. Sunucu tarafında da try/catch ile hata kontrolü yaptım.
- Önceki özellikler: Mevcut haberler, Devamını Oku butonları ve diğer sayfalar korundu.
Kullanılan Teknolojiler
HTML, CSS, JavaScript, Node.js, Express.js, HTTP GET istekleri, Fetch API ve JSON.
Projeyi Yerel Olarak Çalıştırma
1. Projenin ana klasörünü (içinde package.json bulunan klasörü) VS Code ile açın.
2. Terminalde npm install komutuyla bağımlılıkları yükleyin. Windows PowerShell'de gerekirse npm.cmd install kullanılabilir.
3. npm start (veya npm.cmd start) komutuyla Express sunucusunu başlatın.
4. Tarayıcıda http://localhost:3000/haberler.html adresini açın.
Not: GitHub Pages yalnızca statik dosyaları yayınladığından Node.js/Express sunucusunu çalıştırmaz. Bu nedenle otomatik haber akışı bu sürümde yerel Express sunucusu açıkken kullanılabilir.
8. Hafta Test ve Gösterim
1. Sunucuyu başlatıp Haberler sayfasında güncel haberlerin görüntülendiğini kontrol ettim.
2. Haber başlığı, kaynak, tarih, özet ve Haberi oku bağlantılarını kontrol ettim.
3. Önceki Devamını Oku butonlarının çalışmasını kontrol ettim.
4. Haber alınamadığında gösterilecek hata mesajını kod üzerinden kontrol ettim.
