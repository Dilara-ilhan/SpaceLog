/* SpaceLog - Hafta 7 | Onceki icerikler korunarak 7. hafta surumuyle uyumlu hale getirildi. */
"use strict";
// Hafta 6: Üye kayıtlarını görüntüleme (Read), düzenleme (Update) ve silme (Delete).
// Yeni üye oluşturma (Create) 5. haftadaki uyelik.js tarafından yapılır.
const KAYIT_ANAHTARI = "spacelog_uyeler";
const liste = document.getElementById("uye-liste");
const arama = document.getElementById("uye-arama");
const uyeSayisi = document.getElementById("uye-sayi");
const islemSonucu = document.getElementById("uye-islem-sonuc");
const duzenlePaneli = document.getElementById("uye-duzenle-panel");
const duzenleFormu = document.getElementById("uye-duzenle-formu");
const duzenleHata = document.getElementById("uye-duzenle-hata");
const duzenleAd = document.getElementById("duzenle-ad");
const duzenleSoyad = document.getElementById("duzenle-soyad");
const duzenleEposta = document.getElementById("duzenle-eposta");
const duzenleAlan = document.getElementById("duzenle-alan");

let kayitlar = [];
let duzenlenenIndex = null;
let kayitlarOkunabildi = false;

function durumGoster(metin, hataMi = false) {
    islemSonucu.hidden = false;
    islemSonucu.className = hataMi ? "uye-islem-sonuc sonuc-hata" : "uye-islem-sonuc sonuc-basarili";
    islemSonucu.textContent = metin;
}

// READ: Daha önceki haftada kullanılan aynı localStorage anahtarından oku.
function kayitlariYukle() {
    try {
        const saklanan = localStorage.getItem(KAYIT_ANAHTARI);
        const veri = saklanan ? JSON.parse(saklanan) : [];
        if (!Array.isArray(veri) || veri.some(function (uye) { return uye === null || typeof uye !== "object" || Array.isArray(uye); })) {
            throw new Error("Beklenmeyen kayıt biçimi");
        }
        kayitlar = veri;
        kayitlarOkunabildi = true;
    } catch (hata) {
        kayitlarOkunabildi = false;
        kayitlar = [];
        durumGoster("Kayıtlar okunamadı. Bu tarayıcının depolama ayarlarını veya kayıt biçimini kontrol et.", true);
    }
}

function kayitlariKaydet(yeniDizi) {
    try {
        localStorage.setItem(KAYIT_ANAHTARI, JSON.stringify(yeniDizi));
        kayitlar = yeniDizi;
        return true;
    } catch (hata) {
        durumGoster("Değişiklik kaydedilemedi. Tarayıcının depolama ayarlarını kontrol et.", true);
        return false;
    }
}

function metinElemani(etiket, sinif, metin) {
    const eleman = document.createElement(etiket);
    if (sinif) eleman.className = sinif;
    eleman.textContent = metin;
    return eleman;
}

function gorunenMetin(deger, varsayilan = "Belirtilmedi") {
    return typeof deger === "string" && deger.trim() ? deger.trim() : varsayilan;
}

function duzenlemeyiKapat() {
    duzenlePaneli.hidden = true;
    duzenleFormu.reset();
    duzenleHata.hidden = true;
    duzenleHata.textContent = "";
    duzenlenenIndex = null;
}

// READ: Kartları mevcut kayıtlardan dinamik oluşturuyoruz.
function listeyiGoster() {
    liste.replaceChildren();
    uyeSayisi.textContent = kayitlar.length + " kayıt";
    if (!kayitlarOkunabildi) return;

    const aranan = arama.value.trim().toLocaleLowerCase("tr-TR");
    const eslesenler = kayitlar.map(function (kayit, index) {
        return { kayit: kayit, index: index };
    }).filter(function (eleman) {
        const uye = eleman.kayit;
        const metin = [uye.ad, uye.soyad, uye.eposta, uye.alan]
            .map(function (bilgi) { return typeof bilgi === "string" ? bilgi : ""; })
            .join(" ").toLocaleLowerCase("tr-TR");
        return metin.includes(aranan);
    });

    if (eslesenler.length === 0) {
        const bosKutu = metinElemani("div", "uye-bos-durum",
            kayitlar.length === 0 ? "Henüz kayıtlı üye yok. Üye Kaydı sayfasından ilk örnek kaydını ekleyebilirsin." : "Bu aramayla eşleşen üye bulunamadı.");
        liste.appendChild(bosKutu);
        return;
    }

    eslesenler.forEach(function (eleman) {
        const uye = eleman.kayit;
        const index = eleman.index;  // Arama sonucu sırası değil, asıl dizideki konum.
        const kart = document.createElement("article");
        kart.className = "uye-kart";

        const ust = document.createElement("div");
        ust.className = "uye-kart-ust";
        const ad = gorunenMetin(uye.ad, "");
        const soyad = gorunenMetin(uye.soyad, "");
        const isim = (ad + " " + soyad).trim() || "İsimsiz üye";
        const avatar = metinElemani("span", "uye-kart-avatar", ad ? ad.charAt(0).toLocaleUpperCase("tr-TR") : "?");
        avatar.setAttribute("aria-hidden", "true");
        const kimlik = document.createElement("div");
        kimlik.className = "uye-kart-kimlik";
        kimlik.appendChild(metinElemani("h3", "", isim));
        kimlik.appendChild(metinElemani("p", "", gorunenMetin(uye.eposta)));
        ust.appendChild(avatar);
        ust.appendChild(kimlik);
        kart.appendChild(ust);

        kart.appendChild(metinElemani("p", "uye-kart-alan", "En sevdiği alan: " + gorunenMetin(uye.alan)));
        const rozetler = document.createElement("div");
        rozetler.className = "uye-kart-rozetler";
        const ilgiler = Array.isArray(uye.ilgiAlanlari) ? uye.ilgiAlanlari : [];
        if (ilgiler.length === 0) rozetler.appendChild(metinElemani("span", "uye-kart-rozet", "İlgi alanı seçilmemiş"));
        ilgiler.forEach(function (ilgi) {
            if (typeof ilgi === "string") rozetler.appendChild(metinElemani("span", "uye-kart-rozet", ilgi));
        });
        kart.appendChild(rozetler);

        const islemler = document.createElement("div");
        islemler.className = "uye-kart-islemler";
        const duzenleButonu = metinElemani("button", "uye-ikincil-buton", "Düzenle");
        duzenleButonu.type = "button";
        duzenleButonu.addEventListener("click", function () { duzenlemeyiAc(index); });
        const silButonu = metinElemani("button", "uye-sil-buton", "Sil");
        silButonu.type = "button";
        silButonu.addEventListener("click", function () { uyeyiSil(index); });
        islemler.appendChild(duzenleButonu);
        islemler.appendChild(silButonu);
        kart.appendChild(islemler);
        liste.appendChild(kart);
    });
}

// UPDATE: Düzenleyeceğimiz üyenin bilgilerini forma doldur.
function duzenlemeyiAc(index) {
    const uye = kayitlar[index];
    if (!uye) return;
    duzenlenenIndex = index;
    duzenleAd.value = gorunenMetin(uye.ad, "");
    duzenleSoyad.value = gorunenMetin(uye.soyad, "");
    duzenleEposta.value = gorunenMetin(uye.eposta, "");
    duzenleAlan.value = gorunenMetin(uye.alan, "Uzay");
    if (duzenleAlan.selectedIndex === -1) duzenleAlan.value = "Uzay";
    const ilgiler = Array.isArray(uye.ilgiAlanlari) ? uye.ilgiAlanlari : [];
    document.querySelectorAll('input[name="duzenle-ilgi"]').forEach(function (kutu) {
        kutu.checked = ilgiler.includes(kutu.value);
    });
    duzenleHata.hidden = true;
    duzenleHata.textContent = "";
    duzenlePaneli.hidden = false;
    duzenlePaneli.scrollIntoView({ behavior: "smooth", block: "start" });
    duzenleAd.focus({ preventScroll: true });
}

duzenleFormu.addEventListener("submit", function (olay) {
    olay.preventDefault();
    if (duzenlenenIndex === null || !kayitlar[duzenlenenIndex]) return;

    const isim = duzenleAd.value.trim();
    const soyisim = duzenleSoyad.value.trim();
    const email = duzenleEposta.value.trim();
    let hata = "";
    let ilkHata = null;
    if (isim.length < 2) { hata = "Ad en az 2 karakter olmalıdır."; ilkHata = duzenleAd; }
    else if (soyisim.length < 2) { hata = "Soyad en az 2 karakter olmalıdır."; ilkHata = duzenleSoyad; }
    else if (!email || !duzenleEposta.checkValidity()) { hata = "Geçerli bir e-posta adresi yazmalısın."; ilkHata = duzenleEposta; }

    if (hata) {
        duzenleHata.hidden = false;
        duzenleHata.textContent = hata;
        ilkHata.focus();
        return;
    }

    const ilgiAlanlari = [];
    document.querySelectorAll('input[name="duzenle-ilgi"]:checked').forEach(function (kutu) {
        ilgiAlanlari.push(kutu.value);
    });
    const guncellenmis = {
        ...kayitlar[duzenlenenIndex],
        ad: isim, soyad: soyisim, eposta: email,
        alan: duzenleAlan.value, ilgiAlanlari: ilgiAlanlari
    };
    const yeniDizi = kayitlar.slice();
    yeniDizi[duzenlenenIndex] = guncellenmis;
    if (!kayitlariKaydet(yeniDizi)) return;
    duzenlemeyiKapat();
    listeyiGoster();
    durumGoster("Üye bilgileri başarıyla güncellendi.");
});

// DELETE: Kullanıcı onayı sonrası ilgili kaydı diziden çıkar.
function uyeyiSil(index) {
    const uye = kayitlar[index];
    if (!uye) return;
    const isim = [uye.ad, uye.soyad].filter(function (parca) { return typeof parca === "string"; }).join(" ").trim() || "Bu üye";
    if (!window.confirm(isim + " adlı üyeyi silmek istiyor musun? Bu işlem geri alınamaz.")) return;
    const yeniDizi = kayitlar.slice();
    yeniDizi.splice(index, 1);
    if (!kayitlariKaydet(yeniDizi)) return;
    duzenlemeyiKapat();
    listeyiGoster();
    durumGoster("Üye kaydı silindi.");
}

arama.addEventListener("input", listeyiGoster);
document.getElementById("uye-duzenle-kapat").addEventListener("click", duzenlemeyiKapat);
document.getElementById("uye-duzenle-iptal").addEventListener("click", duzenlemeyiKapat);

kayitlariYukle();
listeyiGoster();
