/* SpaceLog - Hafta 7 | Onceki icerikler korunarak 7. hafta surumuyle uyumlu hale getirildi. */
// 7. hafta: Göster/gizle ve kategoriye göre filtreleme.
const bildirimDugmesi = document.getElementById("bildirim-dugmesi");
const bildirimIcerik = document.getElementById("bildirim-icerik");
const roketBildirimi = document.getElementById("bildirim-roket-mesaj");
const bildirimKartlari = document.querySelectorAll(".site-bildirim-karti");
const bildirimFiltreleri = document.querySelectorAll(".bildirim-filtre");
const bildirimFiltreSonuc = document.getElementById("bildirim-filtre-sonuc");

// Tarih, sitemize daha önce yazdığımız planlanan tarihtir.
// Herhangi bir dış kaynaktan güncel fırlatma bilgisi çekilmiyor.
const planlananFirlatma = new Date("2026-12-18T00:36:00Z");
const kalan = planlananFirlatma - new Date();
if (kalan > 0) {
    const kalanGun = Math.ceil(kalan / 86400000);
    roketBildirimi.textContent = "Sitedeki 18 Aralık 2026 planına yaklaşık " + kalanGun + " gün kaldı. Güncel tarihi resmî kaynaktan doğrula.";
} else {
    roketBildirimi.textContent = "Sitede kayıtlı fırlatma tarihi geçti. Güncel durumu resmî kaynaktan kontrol et.";
}

bildirimDugmesi.addEventListener("click", function () {
    bildirimIcerik.hidden = !bildirimIcerik.hidden;
    bildirimDugmesi.textContent = bildirimIcerik.hidden ? "Bildirimleri göster" : "Bildirimleri gizle";
    bildirimDugmesi.setAttribute("aria-expanded", String(!bildirimIcerik.hidden));
});

bildirimFiltreleri.forEach(function (filtre) {
    filtre.addEventListener("click", function () {
        const secilenTur = filtre.dataset.tur;
        let gorunen = 0;
        bildirimKartlari.forEach(function (kart) {
            kart.hidden = secilenTur !== "tum" && kart.dataset.tur !== secilenTur;
            if (!kart.hidden) gorunen++;
        });
        bildirimFiltreleri.forEach(function (buton) {
            const aktif = buton === filtre;
            buton.classList.toggle("aktif", aktif);
            buton.setAttribute("aria-pressed", String(aktif));
        });
        bildirimFiltreSonuc.textContent = gorunen + " bildirim gösteriliyor.";
    });
});
