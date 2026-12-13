/* SpaceLog - Hafta 7 | Onceki icerikler korunarak 7. hafta surumuyle uyumlu hale getirildi. */
// 7. hafta: Basit proje durum takibi. Yüzde ve veri saklama yok.
const projeSecimleri = document.querySelectorAll(".proje-durum-secimi");
const projeOzet = document.getElementById("proje-durum-ozet");

function durumlariGoster() {
    let devam = 0;
    let tamamlanan = 0;
    projeSecimleri.forEach(function (secim) {
        if (secim.value === "Devam ediyor") devam++;
        if (secim.value === "Tamamlandı") tamamlanan++;
    });
    projeOzet.textContent = projeSecimleri.length + " proje · " + devam + " devam ediyor · " + tamamlanan + " tamamlandı";
}

projeSecimleri.forEach(function (secim) {
    secim.addEventListener("change", durumlariGoster);
});

durumlariGoster();
