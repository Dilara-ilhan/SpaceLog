# SpaceLog – Haftalık Proje Gelişimi (1–6. Hafta)


Ankara Üniversitesi BLM2537 Ağ Tabanlı Programlamaya Giriş dersi için geliştirdiğim kişisel HTML, CSS ve JavaScript web sitesi.


**Google Drive klasörüm:**  

https://drive.google.com/drive/u/0/folders/1A6DCX8U1rItWdOhhagDrttjvvf1w4lDO


## Projeyi Çalıştırma


1. Proje klasörünü Visual Studio Code ile açın.

2. `index.html` dosyasını tarayıcıda veya Live Server ile çalıştırın.

3. Sayfalar arasında üst menü üzerinden geçiş yapılabilir.

4. Proje tarayıcı tabanlıdır ve sunucu kurulumu gerektirmez.


---


## 1. Hafta – HTML ile Temel Site Yapısı


İlk hafta SpaceLog web sitesinin temel HTML sayfalarını oluşturdum.


- `index.html` ana sayfasını hazırladım.

- Hakkımda, Günlük, Model Uydu, Mekanik, Elektronik, Yazılım, Hedeflerim ve Haberler sayfalarını oluşturdum.

- Sayfalar arasında geçiş yapmak için `a` etiketi ve `href` özelliğini kullandım.

- Başlıklar, paragraflar, listeler, tablolar ve görseller ekledim.

- HTML etiketlerini kullanarak içerikleri bölümlere ayırdım.

- Üye kayıt formunun ilk HTML yapısını oluşturdum.

- Harici `css/stil.css` dosyasını bağlayarak CSS için altyapı hazırladım.


Bu haftaki amacım HTML'in temel yapısını öğrenmek ve farklı sayfalardan oluşan bir web sitesi hazırlamaktı.


---


## 2. Hafta – CSS ile Tasarım Düzenlemeleri


Bu hafta SpaceLog projesinin HTML ile oluşturulan sayfalarının görsel tasarımı üzerinde çalıştım.


- CSS kodlarını `css/stil.css` dosyasında düzenledim.

- Sayfalarda arka plan ve yazı renklerini değiştirdim.

- `font-family`, `font-size` ve `color` özellikleriyle yazıların görünümünü düzenledim.

- `margin` ve `padding` kullanarak elemanların iç ve dış boşluklarını ayarladım.

- `border` ve `border-radius` ile kutuların kenarlıklarını düzenledim.

- `class` ve `id` seçicileriyle farklı HTML elemanlarına CSS uyguladım.

- Sayfaların daha düzenli ve okunabilir görünmesini sağladım.


Bu haftanın temel amacı CSS'in çalışma mantığını öğrenmek ve HTML ile hazırladığım sayfaların tasarımını geliştirmekti.


---


## 3. Hafta – Sayfa Düzeni ve Responsive Tasarım


Bu hafta web sitemin görünümünü ve farklı ekran boyutlarına uyumunu geliştirdim.


- Tüm sayfalarda `header`, `nav` ve `footer` yapılarını düzenledim.

- Üst menüde Flexbox kullanarak bağlantıları hizaladım.

- Aktif sayfanın menüde farklı renkte görünmesini sağladım.

- `viewport` ayarını kullanarak sayfaların mobil cihazlarda uygun görüntülenmesini sağladım.

- CSS'te `@media` sorgularıyla farklı ekran genişliklerine uygun düzenlemeler yaptım.

- Dar ekranlarda tabloların yatay kaydırılabilmesini sağladım.

- Görsellerin ekran dışına taşmasını engelledim.

- Ana sayfaya **Son Eklediklerim** bölümünü oluşturdum.

- Haberler sayfasına seçilmiş uzay haberleri ekledim.

- Elektronik sayfasında LED ve direnç örneğine, KiCad öğrenme notlarına yer verdim.

- Mekanik sayfasına çalışma notları ekledim.


### Siyah Delik Temalı Ana Sayfa


Ana sayfamın görünümünü geliştirmek için siyah delik temalı bir tanıtım alanı hazırladım.


- `img/siyah-delik-arka-plan.jpg` görselini kullandım.

- CSS'te `background-image` ile fotoğrafı arka plana yerleştirdim.

- `background-size: cover` ile fotoğrafın alanı kaplamasını sağladım.

- Başlık ve açıklama yazılarını görselin üzerine yerleştirdim.

- Projeleri Keşfet ve Günlüğe Git bağlantılarını ekledim.

- Model Uydu, Uzay Haberleri ve Elektronik bölümlerine yönlendiren kartlar oluşturdum.

- Siyah ve turuncu ağırlıklı bir tasarım kullandım.


Bu hafta HTML ve CSS kullanarak sayfalarımın daha düzenli ve farklı cihazlarda kullanılabilir olmasını hedefledim.


---


## 4. Hafta – JavaScript, DOM ve Kullanıcı Etkileşimleri


Bu hafta SpaceLog projemde JavaScript kullanmaya başladım.


JavaScript ile kullanıcı işlemlerine tepki veren özellikler ekledim.


### Roket Fırlatma Geri Sayımı


Ana sayfaya roket fırlatma geri sayımı ekledim.


- Kullanıcının tarih ve saat seçebilmesi için `datetime-local` alanı oluşturdum.

- Geri Sayımı Başlat, Durdur ve Sıfırla butonlarını ekledim.

- `Date` kullanarak hedef tarih ile mevcut zaman arasındaki farkı hesapladım.

- `Math.floor` ve mod operatörüyle süreyi gün, saat, dakika ve saniyeye ayırdım.

- `setInterval` ile sayacın her saniye güncellenmesini sağladım.

- `clearInterval` ile sayacı durdurma özelliğini ekledim.

- `textContent` kullanarak kalan süreyi ekranda gösterdim.

- Geçersiz ve geçmiş tarih girişlerinde uyarı mesajları oluşturdum.


**Kullanılan dosyalar:**

- `index.html`

- `js/script.js`

- `css/stil.css`


### Geri Sayımın Ek Özellikleri


- Örnek Tarih Seç butonuyla mevcut saatten bir saat sonrası seçilebilir.

- Sıfırla butonuyla sayaç ve seçilen tarih temizlenebilir.

- Durdur butonuyla çalışan zamanlayıcı durdurulabilir.

- Tarih girişinin boş veya geçmişte olup olmadığı kontrol edilir.


### Model Uydu Beğeni Sistemi


`uydu.html` sayfasına beğeni butonu ekledim.


- `getElementById` ile butonu seçtim.

- `addEventListener` ile tıklama olayını dinledim.

- Beğeni sayısını JavaScript ile değiştirdim.

- `textContent` ile sonucu ekranda gösterdim.


Bu özellik `js/uydu.js` dosyasında bulunmaktadır. Beğeni sayısı sayfa yenilendiğinde sıfırlanır.


### Haberler Sayfası – Devamını Oku


Haberler sayfasındaki içeriklere Devamını Oku özelliği ekledim.


- Haber ayrıntılarını HTML'de `hidden` özelliğiyle gizledim.

- `querySelectorAll` ile haber butonlarını seçtim.

- `forEach` ile her butona tıklama olayı ekledim.

- Tıklama sonucunda haberin ayrıntılarını gösterip gizledim.

- `textContent` kullanarak buton yazısını Devamını Oku ve Daha Az Göster olarak değiştirdim.

- `aria-expanded` özelliğini güncelleyerek erişilebilirliği destekledim.


Bu işlemler `js/haberler.js` dosyasında bulunmaktadır.


### Yeni Görseller ve İçerikler


- Günlük sayfasına MTA ve Uçangöz çalışmalarından fotoğraflar ekledim.

- Mekanik sayfasına ilk 3B baskı ve OpenRocket görsellerini ekledim.

- Elektronik sayfasına devre ve drone prototipi görsellerini ekledim.

- Hedeflerim sayfasına OpenRocket çalışmamı ekledim.

- Haberler sayfasına fotoğraflı uzay haberleri ekledim.

- Sayfaların koyu temalı tasarımlarını geliştirdim.

- Drone prototipine ilişkin içeriği Mekanik sayfasından Elektronik sayfasına taşıdım.


### Roket Görevi Güncellemesi


Geri sayımda ilk kullanılan görevin tarihi geçtiği için görev bilgilerini güncelledim.


Seçilen görev: **Ariane 6 (VA272) – Metop-SGB1**


Proje hazırlanırken kullanılan planlanan fırlatma tarihi: **18 Aralık 2026, saat 03.36 (Türkiye saati)**


Resmî kaynak:  

https://newsroom.arianespace.com/arianespace-to-launch-europes-metop-sgb1-weather-satellite-aboard-ariane-6-on-17-december-2026/


Fırlatma tarihinin değişebileceği dikkate alınmıştır. Ana sayfadaki Starship fotoğrafı temsilî görseldir.


### 4. Hafta Testleri


1. Roket geri sayımı başlatıldı.

2. Durdur ve Sıfırla butonları denendi.

3. Geçmiş ve boş tarih girişleri kontrol edildi.

4. Model Uydu beğeni butonu test edildi.

5. Haberler sayfasındaki Devamını Oku butonları test edildi.

6. Farklı ekran genişliklerinde sayfa düzenleri kontrol edildi.


Bu hafta JavaScript, DOM, fonksiyonlar ve olay yönetimi üzerine uygulamalar yaptım.


---


## 5. Hafta – Üyelik Formu ve Form Doğrulama


Bu hafta önceden hazırladığım HTML üyelik formunu JavaScript kullanarak geliştirdim.


### Form Doğrulama


- Ad, soyad, e-posta ve doğum tarihi alanları için doğrulama ekledim.

- Ad ve soyadın en az iki karakter olmasını kontrol ettim.

- E-posta adresinin geçerli biçimde girilip girilmediğini kontrol ettim.

- Doğum tarihinin geçerli ve geçmişte olmasını sağladım.

- Hatalı girişlerde ilgili alanın altında uyarı mesajları gösterdim.

- Hatalar düzeltildiğinde uyarıların güncellenmesini sağladım.


Kullandığım JavaScript işlemleri:


- `addEventListener`

- `submit`

- `preventDefault`

- `getElementById`

- `textContent`

- `classList`

- `checkValidity`

- `if/else`


### Üyelik Formunun Tasarımı


Üyelik formunun görünümünü yeniden düzenledim.


- Formu üç bölüme ayırdım.

- Temel Bilgiler bölümünü oluşturdum.

- İlgi Alanları bölümünü oluşturdum.

- Kontrol ve Kayıt bölümünü oluşturdum.

- Sağ tarafa canlı profil önizlemesi ekledim.

- Formun üstüne tamamlanma çubuğu yerleştirdim.

- Kullanıcı mesajı için karakter sayacı ekledim.


### Canlı Profil Kartı


Kullanıcı formdaki bilgileri yazdıkça profil kartının güncellenmesini sağladım.


- `input` olayını dinledim.

- `.value` ile kullanıcının girdiği bilgileri aldım.

- `textContent` ile profil kartının yazılarını değiştirdim.

- `querySelectorAll` ile seçilen ilgi alanlarını buldum.

- `forEach` ve `appendChild` ile ilgi alanlarını profil kartında gösterdim.

- Kullanıcının adının ilk harfini avatar alanına yerleştirdim.


### Tamamlanma Çubuğu


Dört zorunlu alanın geçerliliğine göre bir ilerleme çubuğu oluşturdum.


- Her geçerli zorunlu alan için %25 ilerleme hesaplandı.

- JavaScript ile çubuğun `style.width` değeri güncellendi.

- Dört alan da geçerli olduğunda tamamlanma oranı %100 oldu.


### Kayıt İşlemi


Kullanıcı Kaydet butonuna bastığında bilgiler JavaScript ile kontrol edilir.


Geçerli bilgiler tarayıcının `localStorage` alanına kaydedilir.


Kullanılan işlemler:


- `localStorage.getItem`

- `localStorage.setItem`

- `JSON.parse`

- `JSON.stringify`


Kayıtlarda ad, soyad, e-posta ve ilgi alanı tercihleri saklanır. Doğum tarihi ve isteğe bağlı mesaj saklanmaz.


Bu sistem gerçek bir çevrimiçi üyelik sistemi değildir. Veriler yalnızca kullanılan tarayıcıda saklanır; sunucu veya veritabanına gönderilmez.


### Görsel Düzenlemeler


- Üyelik formunun renkleri ve kutu tasarımları geliştirildi.

- İlerleme çubuğu ve profil kartı tasarlandı.

- İlgi alanları seçimleri buton görünümüne dönüştürüldü.

- Mobil ekranlar için CSS düzenlemeleri yapıldı.

- Gereksiz açıklamalar ve uzun bilgilendirme metinleri kaldırıldı.


### 5. Hafta Testleri


1. Boş form gönderildiğinde hata mesajları kontrol edildi.

2. Tek karakterli ad ve soyad denendi.

3. Hatalı e-posta adresi kontrol edildi.

4. Gelecek doğum tarihi denendi.

5. Tamamlanma çubuğunun çalışması kontrol edildi.

6. Canlı profil kartının güncellenmesi test edildi.

7. Mesaj karakter sayacı kontrol edildi.

8. Geçerli örnek bilgilerle kayıt işlemi denendi.


Bu hafta JavaScript ile form doğrulama, DOM işlemleri ve kullanıcı etkileşimleri üzerine çalıştım.


---


## 6. Hafta – Üye Listesi, Tarihte Bugün ve Uzay Quiz


Bu hafta SpaceLog web sitemin mevcut içeriklerini koruyarak yeni sayfalar ve kullanıcı etkileşimleri ekledim.


### Üyelik Formu Güncellemeleri


`uyelik.html` dosyasında bazı değişiklikler yaptım.


- İlgi alanları bölümüne Haberleşme ve Mekanik seçeneklerini ekledim.

- Yeni seçenekleri `checkbox` elemanlarıyla oluşturdum.

- Kullanıcının birden fazla ilgi alanı seçebilmesini sağladım.

- Seçilen alanların sağdaki canlı profil kartında gösterilmesini korudum.

- Profil kartının altındaki gereksiz bilgilendirme kutularını kaldırdım.


### Üye Listesi Sayfası


`uyeler.html` adında yeni bir sayfa oluşturdum.


Bu sayfada kayıtlı üyeleri görüntüleme, arama, düzenleme ve silme işlemlerini geliştirdim.


**Kayıtlı üyeleri görüntüleme:**

- `localStorage.getItem` ile daha önce kaydedilmiş bilgileri okudum.

- `JSON.parse` ile kayıtları JavaScript verisine dönüştürdüm.

- `forEach` ile üyeleri tek tek işledim.

- `createElement` kullanarak her üye için bir kart oluşturdum.

- `appendChild` ile kartları sayfaya ekledim.


**Üye arama:**

- Ad, soyad ve e-posta üzerinden arama alanı oluşturdum.

- `input` olayını dinleyerek kullanıcı yazdıkça sonuçların güncellenmesini sağladım.

- `filter` kullanarak arama metnine uygun kayıtları listeledim.


**Üye düzenleme:**

- Her üye kartına Düzenle butonu ekledim.

- Butona basıldığında ilgili üyenin bilgilerini forma aktardım.

- Kullanıcının bilgileri değiştirmesini sağladım.

- Güncellenen bilgileri yeniden kaydettim.


**Üye silme:**

- Her üye kartına Sil butonu ekledim.

- `confirm` ile kullanıcıdan silme onayı aldım.

- `splice` kullanarak ilgili kaydı diziden kaldırdım.

- Güncellenmiş listeyi tekrar kaydettim.


Üye Kayıt ve Üye Listesi sayfaları aynı `spacelog_uyeler` kayıt anahtarını kullanır.


Bu sistemde sunucu veya veritabanı bulunmaz. Kayıtlar yalnızca kullanılan tarayıcıda saklanır.


### Tarihte Bugün Sayfası


`tarihte-bugun.html` adında yeni bir sayfa hazırladım.


Bu sayfada uzay tarihindeki önemli olayları anlattım.


Eklediğim olaylar:


- Sputnik 1'in fırlatılması

- Yuri Gagarin'in uzaya çıkması

- Apollo 11'in Ay'a inişi

- Hubble Uzay Teleskobu'nun fırlatılması

- James Webb Uzay Teleskobu'nun fırlatılması


Sayfada `article`, `span`, `h3` ve `p` etiketlerini kullandım.


CSS Grid ile olayları kartlar halinde düzenledim. `@media` sorgularıyla dar ekranlarda kartların alt alta görünmesini sağladım.


Bu sayfadaki bilgiler HTML içerisine sabit olarak yazılmıştır. Dışarıdan veri çekme veya otomatik tarih güncelleme işlemi kullanılmamıştır.


### Uzay Quiz Sayfası


`quiz.html` ve `js/quiz.js` dosyalarını oluşturdum.


Uzay hakkında beş soruluk çoktan seçmeli bir bilgi testi hazırladım.


- Sorular için `form` ve `fieldset` kullandım.

- Soruların başlıklarını `legend` ile oluşturdum.

- Seçenekleri `radio` input elemanlarıyla hazırladım.

- Kullanıcının her soruda bir seçenek işaretleyebilmesini sağladım.

- Doğru cevapları JavaScript dizisinde tuttum.

- `for` döngüsüyle beş soruyu sırayla kontrol ettim.

- `querySelector` ve `:checked` ile işaretlenen cevapları buldum.

- `if` koşuluyla kullanıcının cevabını doğru cevapla karşılaştırdım.

- Her doğru cevap için 20 puan ekledim.

- Toplam puanı `textContent` ile sayfanın altında gösterdim.

- Eksik cevap verilirse uyarı gösterdim.

- Sıfırla butonuyla seçimleri ve sonuç alanını temizledim.


Quiz sonuçları herhangi bir yere kaydedilmez. `localStorage` veya dış veri kaynağı kullanılmamıştır.


### Mekanik Sayfası Düzenlemeleri


`mekanik.html` sayfasında fotoğraf boyutlarını düzenledim.


- İlk 3B baskı ve OpenRocket görsellerinin yüksekliklerini eşitledim.

- CSS'te `height` özelliğini kullandım.

- `object-fit: cover` ile fotoğrafların oranlarını koruyarak kutulara yerleşmesini sağladım.

- Farklı ekran genişlikleri için görsel boyutlarını düzenledim.


### Yazılım Sayfası Düzenlemeleri


`yazilim.html` sayfasına yeni bir fotoğraf ve açıklama alanı ekledim.


- Görsel için `img` etiketini kullandım.

- `src` ile fotoğrafın dosya yolunu belirttim.

- `alt` ile görselin açıklamasını ekledim.

- Görseli ve metni yan yana göstermek için mevcut CSS düzeninden yararlandım.

- Tarihte Bugün ve Uzay Quiz sayfalarına bağlantılar ekledim.


### Genel Sayfa Düzenlemeleri


- Yeni sayfaların bağlantılarını üst menüye ekledim.

- Ana sayfaya yeni sayfalara yönlendiren bağlantılar yerleştirdim.

- Önceki haftalarda oluşturduğum sayfaların temel içeriklerini korudum.

- HTML, CSS ve JavaScript dosyalarını ayrı klasörlerde tutmaya devam ettim.


### 6. Hafta Testleri


1. Üye kayıt formundaki yeni ilgi alanlarını kontrol ettim.

2. Canlı profil kartının güncellendiğini test ettim.

3. Örnek üye kaydı oluşturup Üye Listesi sayfasında görüntüledim.

4. Üye arama, düzenleme ve silme işlemlerini kontrol ettim.

5. Tarihte Bugün sayfasındaki beş tarihî olayın görünümünü kontrol ettim.

6. Uzay Quiz'deki beş soruya cevap vererek puan hesaplamayı denedim.

7. Quiz'in Sıfırla butonunu test ettim.

8. Mekanik sayfasındaki fotoğrafların boyutlarını kontrol ettim.

9. Yazılım sayfasındaki yeni görselin görüntülenmesini kontrol ettim.


Bu haftaki çalışmalarımda HTML, CSS, JavaScript, DOM işlemleri, olay yönetimi, form etkileşimleri ve temel puan hesaplama işlemlerini uyguladım.


**Not:** Bu hafta hazırladığım Tarihte Bugün ve Uzay Quiz sayfalarında sunucu, harici veri çekme veya yeni bir veri saklama sistemi kullanmadım. Önceki haftada geliştirdiğim üyelik sistemi ise `localStorage` kullanmaya devam etmektedir.


## 7. Hafta – JavaScript ile Yeni Etkileşimli Özellikler


Bu hafta SpaceLog web siteme yeni JavaScript özellikleri ekledim. Önceki haftalarda oluşturduğum sayfaları koruyarak ana sayfa, günlük, hedeflerim ve Uzay Quiz bölümlerinde geliştirmeler yaptım.


### Ana Sayfa – Uzay Bildirimleri


- Ana sayfaya Uzay Bildirimleri bölümü eklendi.

- Roket fırlatmaları, uzay gelişmeleri ve uzay tarihiyle ilgili bildirimler hazırlandı.

- `addEventListener` kullanılarak bildirimleri gösterme ve gizleme özelliği oluşturuldu.

- `hidden` özelliğiyle bildirim alanının görünürlüğü değiştirildi.

- `textContent` ile buton yazısı güncellendi.

- Bildirimleri kategorilerine göre filtreleme özelliği eklendi.

- `Date` ve `Math.ceil` kullanılarak sitede kayıtlı fırlatma tarihine kalan süre hesaplandı.

- Bildirimlerdeki Okundu özelliği kaldırılarak tasarım sadeleştirildi.


### Günlük – Arama ve Filtreleme


- Günlük sayfasına kelime arama alanı eklendi.

- Kullanıcı yazdıkça ilgili günlük kartlarının görüntülenmesi sağlandı.

- `input` olayıyla aramanın anlık çalışması sağlandı.

- `includes` kullanılarak günlük metinleri aranan kelimeyle karşılaştırıldı.

- Kategori seçme ve filtreleri temizleme özellikleri eklendi.

- `forEach` ve `hidden` kullanılarak eşleşmeyen kartlar gizlendi.


### Günlük – Yeni Not Ekleme


- Kullanıcının başlık, kategori ve açıklama girerek yeni günlük notu ekleyebileceği form oluşturuldu.

- `submit` ve `preventDefault` ile form işlemi JavaScript üzerinden yönetildi.

- Boş başlık ve açıklama kontrolü eklendi.

- `createElement` kullanılarak yeni günlük kartları oluşturuldu.

- `textContent` ile kullanıcı bilgileri kartlara yazıldı.

- `prepend` ile yeni kartların listenin başında görünmesi sağlandı.

- Eklenen notlar sayfa açıkken görüntülenir; sayfa yenilendiğinde sıfırlanır.


### Hedeflerim – Proje Durum Takibi


- Hedeflerim sayfasına projelerin durumlarını gösteren kartlar eklendi.

- Projeler için Planlanıyor, Devam ediyor ve Tamamlandı seçenekleri oluşturuldu.

- `select` ve `change` olayıyla proje durumlarının değiştirilmesi sağlandı.

- `forEach` ve `if` kullanılarak devam eden ve tamamlanan proje sayıları hesaplandı.

- `textContent` ile proje durumlarının özeti güncellendi.

- Yüzdelik ilerleme çubukları kaldırılarak bölüm sadeleştirildi.


### Uzay Quiz – 10 Soruluk Bilgi Testi


- Daha önce hazırladığım beş soruluk quiz, on soruya çıkarıldı.

- HTML'de `fieldset`, `legend` ve `radio` elemanları kullanıldı.

- Doğru cevaplar JavaScript dizisinde tutuldu.

- `for` döngüsüyle kullanıcının cevapları kontrol edildi.

- `if` koşuluyla doğru cevaplar belirlendi.

- Her doğru cevap için 10 puan verildi.

- Toplam puan, doğru ve yanlış sayısı ekranda gösterildi.

- Sıfırla butonu korundu.

- CSS Grid ve medya sorgularıyla masaüstü ve mobil görünüm düzenlendi.


### Genel Tasarım Düzenlemeleri


- Gereksiz açıklama ve bilgilendirme metinleri kaldırıldı.

- Bildirim ve proje takip bölümlerinin görünümü sadeleştirildi.

- Önceki haftalarda hazırlanan HTML, CSS ve JavaScript yapıları korundu.

- Yeni özellikler mevcut SpaceLog tasarımıyla uyumlu hale getirildi.


### 7. Hafta Testleri


1. Bildirimleri Göster/Gizle butonu test edildi.

2. Bildirim kategorileri kontrol edildi.

3. Günlükte kelime arama denendi.

4. Kategori filtreleri ve filtre temizleme işlemi test edildi.

5. Yeni günlük notu eklendi.

6. Proje durumları değiştirilerek sayaçlar kontrol edildi.

7. On soruluk Quiz'in puan hesaplaması test edildi.

8. Quiz sıfırlama butonu kontrol edildi.

9. Masaüstü ve mobil ekran düzenleri incelendi.


Bu haftaki çalışmalarımda JavaScript DOM işlemleri, olay yönetimi, koşullar, döngüler, form işlemleri ve temel tarih hesaplamalarını kullandım. Önceki haftalardaki üyelik kayıt sistemi korunmuştur. Yedinci hafta için geliştirilen yeni etkileşimli alanlarda ek bir `localStorage` kayıt sistemi oluşturulmamıştır.


---


## 8. Hafta – Güncel Uzay Haberleri (Node.js ve Express.js)


Bu hafta SpaceLog web sitesinin **Haberler** sayfasını geliştirdim. Önceki haftalarda HTML içerisine elle eklediğim haberleri ve **Devamını Oku** işlevini koruyarak, sayfanın altına güncel uzay haberlerini otomatik gösteren yeni bir bölüm ekledim.


### Yapılan Çalışmalar


- **Güncel haberler:** Spaceflight News API üzerinden NASA ve ESA kaynaklı uzay haberlerini almak için basit bir sistem oluşturdum. Haberler başlık, özet, kaynak, yayın tarihi ve bağlantı bilgileriyle gösteriliyor.

- **Node.js ve Express.js:** `server.js` dosyasında `/api/haberler` adresini oluşturdum. Sunucu, dış API'ye `fetch()` ile istek gönderiyor, gelen JSON verisini düzenliyor ve tarayıcıya iletiyor.

- **Haberler sayfası:** `haberler.html` dosyasına yeni haberlerin yerleştirileceği alanı ve yüklenme mesajını ekledim.

- **JavaScript:** `js/haberler.js` dosyasında `fetch()`, `forEach()`, `createElement()`, `textContent` ve `append()` kullanarak gelen verilerden haber kartları oluşturdum.

- **Hata kontrolü:** Haber alınamadığında kullanıcıya açıklayıcı bir mesaj gösterilmesini sağladım. Sunucu tarafında da `try/catch` ile hata kontrolü yaptım.

- **Önceki özellikler:** Mevcut haberler, Devamını Oku butonları ve diğer sayfalar korundu.


### Kullanılan Teknolojiler


HTML, CSS, JavaScript, Node.js, Express.js, HTTP GET istekleri, Fetch API ve JSON.


### Projeyi Yerel Olarak Çalıştırma


1. Projenin ana klasörünü (içinde `package.json` bulunan klasörü) VS Code ile açın.

2. Terminalde `npm install` komutuyla bağımlılıkları yükleyin. Windows PowerShell'de gerekirse `npm.cmd install` kullanılabilir.

3. `npm start` (veya `npm.cmd start`) komutuyla Express sunucusunu başlatın.

4. Tarayıcıda `http://localhost:3000/haberler.html` adresini açın.


**Not:** GitHub Pages yalnızca statik dosyaları yayınladığından Node.js/Express sunucusunu çalıştırmaz. Bu nedenle otomatik haber akışı bu sürümde yerel Express sunucusu açıkken kullanılabilir.


### 8. Hafta Test ve Gösterim


1. Sunucuyu başlatıp Haberler sayfasında güncel haberlerin görüntülendiğini kontrol ettim.

2. Haber başlığı, kaynak, tarih, özet ve **Haberi oku** bağlantılarını kontrol ettim.

3. Önceki **Devamını Oku** butonlarının çalışmasını kontrol ettim.

4. Haber alınamadığında gösterilecek hata mesajını kod üzerinden kontrol ettim.




---

## 9. Hafta – Final Düzenlemeleri, Son Kontroller ve Proje Değerlendirmesi

Bu hafta SpaceLog web sitesinin final teslimi için son kontrollerini gerçekleştirdim. Önceki sekiz haftada geliştirdiğim HTML, CSS, JavaScript ve Node.js yapılarını koruyarak projenin genel durumunu değerlendirdim. Yeni ve büyük özellikler eklemek yerine mevcut sayfaları incelemeye, görsel düzenlemeleri gözden geçirmeye ve projeyi final sunumuna hazırlamaya odaklandım.

### Genel Sayfa Kontrolleri

- Ana sayfa, Hakkımda, Günlük, Model Uydu, Mekanik, Elektronik, Yazılım ve Hedeflerim bölümlerini gözden geçirdim.
- Üyelik, Üye Listesi, Tarihte Bugün, Uzay Quiz ve Haberler sayfalarını inceledim.
- Sayfalar arasındaki bağlantıları ve üst menü yapısını kontrol ettim.
- Önceki haftalarda eklediğim fotoğrafların ve açıklamaların sayfalardaki yerleşimini değerlendirdim.
- Mevcut HTML, CSS ve JavaScript yapılarını korudum.

### Görsel ve Tasarım Düzenlemeleri

- Sayfalardaki görsellerin boyutlarını ve yerleşimlerini gözden geçirdim.
- Başlık, açıklama ve içerik kutularının görünümünü inceledim.
- Sayfaların renk ve tasarım bütünlüğünü kontrol ettim.
- Mobil ekran görünümünü incelemeye yönelik denemeler yaptım.
- Mobil uyumluluk testini tamamen doğrulayamadığım için bu alanı geliştirilmesi gereken bir nokta olarak değerlendirdim.

### JavaScript Özelliklerinin İncelenmesi

Önceki haftalarda geliştirdiğim etkileşimli özellikleri tekrar gözden geçirdim.

- Roket fırlatma geri sayımı
- Uzay bildirimleri ve kategori filtreleme
- Günlük arama ve yeni not ekleme
- Üyelik formu ve canlı profil önizlemesi
- Üye listeleme, arama, düzenleme ve silme
- Proje durum takibi
- On soruluk Uzay Quiz
- Haberler sayfasındaki Devamını Oku özelliği

Bu özellikler üzerinden `addEventListener`, `getElementById`, `querySelectorAll`, `textContent`, `localStorage`, koşullar ve döngüler gibi JavaScript konularını tekrar değerlendirdim.

### Node.js ve Güncel Uzay Haberleri

Sekizinci haftada geliştirdiğim Node.js ve Express.js tabanlı güncel haber sistemini korudum.

- `server.js` dosyasındaki sunucu yapısını gözden geçirdim.
- `/api/haberler` adresinin çalışma mantığını tekrar inceledim.
- `fetch()` ile dış API üzerinden veri alınmasını değerlendirdim.
- JSON verilerinin JavaScript ile HTML içerisine aktarılmasını tekrar ettim.
- Sunucu tarafı ve istemci tarafı arasındaki bağlantıyı daha iyi anlamaya çalıştım.


### GitHub ve Final Teslimi

- Proje dosyalarını son sürüm için düzenledim.
- HTML, CSS ve JavaScript dosyalarının mevcut yapısını korudum.
- `server.js`, `package.json` ve `package-lock.json` dosyalarını teslim kapsamında kontrol ettim.
- `node_modules` klasörünün GitHub'a yüklenmesine gerek olmadığını öğrendim.
- README dosyasına dokuzuncu haftanın çalışmalarını ekledim.
- Final videosunda projenin tüm sayfalarını ve geliştirilen özelliklerini tanıtmak üzere bir sunum planı hazırladım.


### Genel Proje Değerlendirmesi

Dokuz haftalık geliştirme sürecinde başlangıçta yalnızca HTML ile hazırladığım SpaceLog web sitesini CSS, JavaScript ve Node.js kullanarak geliştirdim.

İlk haftalarda temel sayfa yapısını oluşturmayı ve CSS ile tasarım düzenlemeleri yapmayı öğrendim. Sonraki haftalarda JavaScript kullanarak kullanıcı etkileşimleri, form doğrulama, veri saklama, filtreleme, tarih hesaplamaları ve dinamik içerikler geliştirdim.

Sekizinci haftada Node.js ve Express.js kullanarak sunucu tarafında çalışan bir haber sistemi oluşturdum. Böylece API üzerinden veri alma ve alınan verileri web sayfasında görüntüleme konularında deneyim kazandım.

Dokuzuncu haftada ise projenin son kontrollerine, genel değerlendirmesine ve final teslim hazırlıklarına odaklandım.

SpaceLog projesi sayesinde ağ tabanlı programlamanın temel kavramlarını kendi geliştirdiğim bir web sitesi üzerinde uygulayarak öğrenme fırsatı buldum.
