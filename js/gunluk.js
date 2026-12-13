/* SpaceLog - Hafta 7 | Onceki icerikler korunarak 7. hafta surumuyle uyumlu hale getirildi. */
// HAFTA 7: Günlükte kelime arama, kategori seçme ve geçici not ekleme.
const aramaKutusu = document.getElementById("gunluk-arama");
const kategoriFiltresi = document.getElementById("gunluk-filtre");
const aramaSonuc = document.getElementById("gunluk-arama-sonuc");
const ekleFormu = document.getElementById("gunluk-ekle-formu");
const yeniListe = document.getElementById("gunluk-yeni-liste");
const hataMetni = document.getElementById("gunluk-ekleme-hata");

function gunlukleriAra() {
    const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr-TR");
    const kategori = kategoriFiltresi.value;
    const kartlar = document.querySelectorAll(".gunluk-karti, .gunluk-ek-kart");
    let gorunen = 0;
    kartlar.forEach(function (kart) {
        const metinEslesiyor = kart.textContent.toLocaleLowerCase("tr-TR").includes(aranan);
        const kategoriEslesiyor = kategori === "tum" || kart.dataset.kategori === kategori;
        kart.hidden = !(metinEslesiyor && kategoriEslesiyor);
        if (!kart.hidden) gorunen++;
    });
    aramaSonuc.textContent = gorunen === 0
        ? "Aramana uygun günlük bulunamadı. Filtreleri temizleyebilirsin."
        : gorunen + " / " + kartlar.length + " günlük gösteriliyor.";
}

aramaKutusu.addEventListener("input", gunlukleriAra);
kategoriFiltresi.addEventListener("change", gunlukleriAra);
document.getElementById("gunluk-arama-temizle").addEventListener("click", function () {
    aramaKutusu.value = "";
    kategoriFiltresi.value = "tum";
    gunlukleriAra();
});

ekleFormu.addEventListener("submit", function (olay) {
    olay.preventDefault();
    const baslik = document.getElementById("gunluk-baslik").value.trim();
    const kategori = document.getElementById("gunluk-kategori").value;
    const aciklama = document.getElementById("gunluk-aciklama").value.trim();
    if (baslik === "" || aciklama === "") {
        hataMetni.textContent = "Lütfen başlık ve açıklama yaz.";
        return;
    }
    const kategoriler = {
        "Elektronik": "elektronik", "Yazılım": "yazilim", "Mekanik": "mekanik",
        "Uzay": "uzay", "Drone / İHA": "drone", "Atölye": "atolye",
        "Model Uydu": "uydu", "Topluluk Etkinliği": "etkinlik"
    };
    const kart = document.createElement("article");
    kart.className = "gunluk-ek-kart";
    kart.dataset.kategori = kategoriler[kategori];
    const tarih = document.createElement("small");
    tarih.textContent = kategori + " · " + new Date().toLocaleDateString("tr-TR");
    const baslikAlani = document.createElement("h3");
    baslikAlani.textContent = baslik;
    const aciklamaAlani = document.createElement("p");
    aciklamaAlani.textContent = aciklama;
    kart.append(tarih, baslikAlani, aciklamaAlani);
    yeniListe.prepend(kart);
    ekleFormu.reset();
    hataMetni.textContent = "Yeni not sayfaya eklendi. Yenileyince kaybolacaktır.";
    // Yeni eklenen kart görünür olsun.
    aramaKutusu.value = "";
    kategoriFiltresi.value = "tum";
    gunlukleriAra();
});

gunlukleriAra();
