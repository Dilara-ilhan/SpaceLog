// Hafta 5: Form doğrulama, canlı önizleme ve localStorage.
const form = document.getElementById("uyelik-formu");
const ad = document.getElementById("ad");
const soyad = document.getElementById("soyad");
const eposta = document.getElementById("eposta");
const dogum = document.getElementById("dogum");
const alan = document.getElementById("alan");
const mesaj = document.getElementById("mesaj");
const sonuc = document.getElementById("uyelik-sonuc");
const kaydetButonu = document.getElementById("kaydet-buton");
const zorunluAlanlar = [ad, soyad, eposta, dogum];

// Mesajlar alanın altında görüntülenir.
function hataGoster(giris, hataAlani, mesaj) {
    document.getElementById(hataAlani).textContent = mesaj;
    if (mesaj !== "") {
        giris.classList.add("gecersiz");
        giris.setAttribute("aria-invalid", "true");
    } else {
        giris.classList.remove("gecersiz");
        giris.removeAttribute("aria-invalid");
    }
}

// Girilen bilgilerin koşullara uygun olup olmadığını kontrol ediyoruz.
function alanHatasi(giris) {
    if (giris === ad && ad.value.trim().length < 2) return "Ad en az 2 karakter olmalıdır.";
    if (giris === soyad && soyad.value.trim().length < 2) return "Soyad en az 2 karakter olmalıdır.";
    if (giris === eposta && (eposta.value.trim() === "" || !eposta.checkValidity())) return "Geçerli bir e-posta adresi yazmalısın.";
    if (giris === dogum) {
        const tarih = new Date(dogum.value + "T00:00:00");
        if (dogum.value === "" || isNaN(tarih.getTime()) || tarih > new Date()) return "Geçmişteki geçerli bir tarih seçmelisin.";
    }
    return "";
}

// Kullanıcı alanı doldurmayı bitirdiğinde hata varsa gösteriyoruz.
function alaniKontrolEt(giris) {
    const hataId = giris.id + "-hata";
    hataGoster(giris, hataId, alanHatasi(giris));
}

// Dört zorunlu alanın kaçının geçerli olduğuna bakıyoruz.
function ilerlemeyiGuncelle() {
    let tamamlanan = 0;
    zorunluAlanlar.forEach(function (giris) {
        if (alanHatasi(giris) === "") tamamlanan++;
    });
    const yuzde = tamamlanan * 25;
    document.getElementById("ilerleme-yazi").textContent = tamamlanan + " / 4 tamamlandı";
    document.getElementById("ilerleme-dolgu").style.width = yuzde + "%";
    document.getElementById("ilerleme-cubugu").setAttribute("aria-valuenow", String(yuzde));
}

// Profil kartını yazılan bilgilere göre anlık düzenliyoruz.
function profiliGuncelle() {
    const isim = ad.value.trim();
    const soyisim = soyad.value.trim();
    const gorunenAd = (isim + " " + soyisim).trim();
    document.getElementById("profil-ad").textContent = gorunenAd || "Adın burada görünecek";
    document.getElementById("profil-avatar").textContent = isim ? isim.charAt(0).toUpperCase() : "?";
    document.getElementById("profil-alan").textContent = alan.value + " meraklısı";

    const rozetAlani = document.getElementById("profil-ilgiler");
    rozetAlani.textContent = ""; // Eski önizleme rozetlerini temizliyoruz.
    const secilenler = document.querySelectorAll('input[name="ilgi"]:checked');
    if (secilenler.length === 0) {
        const bilgi = document.createElement("span");
        bilgi.textContent = "Henüz seçim yapılmadı";
        rozetAlani.appendChild(bilgi);
    } else {
        secilenler.forEach(function (kutu) {
            const rozet = document.createElement("span");
            rozet.textContent = kutu.value;
            rozetAlani.appendChild(rozet);
        });
    }
    document.getElementById("mesaj-sayac").textContent = mesaj.value.length + " / 300";
}

// Anlık göstergeleri güncelle; hata mesajını alandan ayrılınca göster.
form.addEventListener("input", function (olay) {
    ilerlemeyiGuncelle();
    profiliGuncelle();
    if (zorunluAlanlar.includes(olay.target) && olay.target.classList.contains("gecersiz")) {
        alaniKontrolEt(olay.target);
    }
});
form.addEventListener("change", function () {
    ilerlemeyiGuncelle();
    profiliGuncelle();
});
zorunluAlanlar.forEach(function (giris) {
    giris.addEventListener("blur", function () {
        if (giris.value !== "") alaniKontrolEt(giris);
    });
});

form.addEventListener("submit", function (olay) {
    olay.preventDefault();
    sonuc.hidden = true;
    let ilkHataliAlan = null;
    zorunluAlanlar.forEach(function (giris) {
        alaniKontrolEt(giris);
        if (ilkHataliAlan === null && alanHatasi(giris) !== "") ilkHataliAlan = giris;
    });
    ilerlemeyiGuncelle();
    if (ilkHataliAlan !== null) {
        ilkHataliAlan.focus();
        return;
    }

    // Kullanıcı Kaydet düğmesine bastığında yalnızca gerekli bilgileri saklıyoruz.
    const ilgiAlanlari = [];
    document.querySelectorAll('input[name="ilgi"]:checked').forEach(function (kutu) {
        ilgiAlanlari.push(kutu.value);
    });
    const yeniKayit = {
        ad: ad.value.trim(),
        soyad: soyad.value.trim(),
        eposta: eposta.value.trim(),
        alan: alan.value,
        ilgiAlanlari: ilgiAlanlari
    };
    try {
        const oncekiKayitlar = localStorage.getItem("spacelog_uyeler");
        const kayitlar = oncekiKayitlar ? JSON.parse(oncekiKayitlar) : [];
        if (!Array.isArray(kayitlar)) throw new Error("Kayıt biçimi geçersiz.");
        kayitlar.push(yeniKayit);
        localStorage.setItem("spacelog_uyeler", JSON.stringify(kayitlar));
    } catch (hata) {
        sonuc.hidden = false;
        sonuc.className = "uyelik-sonuc sonuc-hata";
        sonuc.textContent = "Tarayıcıya kayıt yapılamadı. Depolama ayarlarını kontrol et.";
        return;
    }

    sonuc.hidden = false;
    sonuc.className = "uyelik-sonuc sonuc-basarili";
    sonuc.textContent = "Profilin kaydedildi! Ana sayfaya yönlendiriliyorsun...";
    kaydetButonu.disabled = true;
    setTimeout(function () {
        window.location.href = "index.html";
    }, 3000);
});

// Kayıtların içeriğini göstermiyoruz; yalnızca önceden kayıt varsa bilgi veriyoruz.
try {
    const kayitlar = JSON.parse(localStorage.getItem("spacelog_uyeler") || "[]");
    if (Array.isArray(kayitlar) && kayitlar.length > 0) {
        document.getElementById("onceki-kayit-bilgi").hidden = false;
    }
} catch (hata) {
    // Tarayıcının yerel verisi bozuksa formun açılmasını engellemiyoruz.
}
ilerlemeyiGuncelle();
profiliGuncelle();
