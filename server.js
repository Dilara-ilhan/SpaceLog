// Hafta 8: NASA ve ESA kaynakli uzay haberlerini getir.
const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

app.get("/api/haberler", async (req, res) => {
    try {
        // Tek bir API, iki haber kaynagi.
        const adres = "https://api.spaceflightnewsapi.net/v4/articles/?news_site=NASA,ESA&limit=6&ordering=-published_at";
        const cevap = await fetch(adres, { signal: AbortSignal.timeout(12000) });
        if (!cevap.ok) throw new Error("API yanit vermedi: " + cevap.status);

        const veri = await cevap.json();
        const haberler = veri.results.map(haber => ({
            baslik: haber.title,
            ozet: haber.summary,
            kaynak: haber.news_site,
            tarih: haber.published_at,
            link: haber.url
        }));
        res.json(haberler);
    } catch (hata) {
        console.error("Haberler alinamadi:", hata.message);
        res.status(502).json({ hata: "Guncel haberler su anda alinamiyor." });
    }
});

// Eski HTML, CSS, JS ve resimler ayni yerde kalir.
app.use(express.static(path.join(__dirname)));
app.listen(PORT, () => console.log("SpaceLog hazir: http://localhost:" + PORT + "/haberler.html"));

// Hafta 8: Mevcut JavaScript islevleri korunmustur.
