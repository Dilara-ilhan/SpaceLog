/* SpaceLog - Hafta 7 | Onceki icerikler korunarak 7. hafta surumuyle uyumlu hale getirildi. */
// 7. hafta: 10 soruluk basit quiz. Her doğru cevap 10 puan.
const quizForm = document.getElementById("uzay-quiz");
const quizSonuc = document.getElementById("quiz-sonuc");
const sifirlaButonu = document.getElementById("quiz-sifirla");
const dogruCevaplar = ["B", "A", "B", "C", "B", "A", "B", "C", "B", "A"];

quizForm.addEventListener("submit", function (olay) {
    olay.preventDefault();
    let puan = 0;

    for (let i = 1; i <= 10; i++) {
        const secilen = document.querySelector('input[name="soru' + i + '"]:checked');
        if (secilen === null) {
            quizSonuc.hidden = false;
            quizSonuc.textContent = "Lütfen 10 sorunun tamamını cevapla.";
            return;
        }
        if (secilen.value === dogruCevaplar[i - 1]) {
            puan = puan + 10;
        }
    }

    quizSonuc.hidden = false;
    quizSonuc.textContent = "Puanın: " + puan + " / 100 (" + (puan / 10) + " doğru, " + (10 - puan / 10) + " yanlış)";
});

sifirlaButonu.addEventListener("click", function () {
    quizForm.reset();
    quizSonuc.hidden = true;
    quizSonuc.textContent = "";
});
