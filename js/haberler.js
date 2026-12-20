const haberDugmeleri = document.querySelectorAll(".haber-detay-buton");

haberDugmeleri.forEach(function (dugme) {
    dugme.addEventListener("click", function () {
        const detay = document.getElementById(dugme.getAttribute("aria-controls"));
        if (detay.hidden === true) {
            detay.hidden = false;
            dugme.textContent = "Daha Az Göster";
            dugme.setAttribute("aria-expanded", "true");
        } else {
            detay.hidden = true;
            dugme.textContent = "Devamını Oku";
            dugme.setAttribute("aria-expanded", "false");
        }
    });
});


// Hafta 8: Haberleri kendi Express sunucumuzdan al.
async function guncelHaberleriGetir() {
    const durum = document.getElementById("guncel-haber-durum");
    const liste = document.getElementById("guncel-haber-listesi");
    if (!durum || !liste) return;

    try {
        const cevap = await fetch("/api/haberler");
        if (!cevap.ok) throw new Error("Haberler alinamadi");
        const haberler = await cevap.json();
        liste.replaceChildren();

        haberler.forEach(function (haber) {
            const kart = document.createElement("article");
            kart.className = "haber-karti haber-yeni-kart";
            const metin = document.createElement("div");
            metin.className = "haber-metin";
            const kaynak = document.createElement("span");
            kaynak.className = "haber-kategori";
            const tarih = haber.tarih ? new Date(haber.tarih).toLocaleDateString("tr-TR") : "";
            kaynak.textContent = haber.kaynak + " · " + tarih;
            const baslik = document.createElement("h2");
            baslik.textContent = haber.baslik;
            const ozet = document.createElement("p");
            ozet.textContent = haber.ozet || "";
            const link = document.createElement("a");
            link.href = haber.link;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "Haberi oku";
            metin.append(kaynak, baslik, ozet, link);
            kart.append(metin);
            liste.append(kart);
        });
        durum.textContent = haberler.length ? "" : "Şu anda haber bulunamadı.";
    } catch (hata) {
        durum.textContent = "Haberler yüklenemedi. Sunucuyu npm.cmd start ile açıp tekrar dene.";
        console.error(hata);
    }
}

guncelHaberleriGetir();

// Hafta 8: Mevcut JavaScript islevleri korunmustur.
