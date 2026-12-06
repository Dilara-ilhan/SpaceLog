const quizForm = document.getElementById("uzay-quiz");
const quizSonuc = document.getElementById("quiz-sonuc");
const sifirlaButonu = document.getElementById("quiz-sifirla");
const dogruCevaplar = ["B", "A", "B", "C", "B"];

quizForm.addEventListener("submit", function (olay) {
    olay.preventDefault();
    let puan = 0;

    for (let i = 1; i <= 5; i++) {
        const secilen = document.querySelector('input[name="soru' + i + '"]:checked');
        if (secilen === null) {
            quizSonuc.hidden = false;
            quizSonuc.textContent = "Lütfen beş sorunun tamamını cevapla.";
            return;
        }
        if (secilen.value === dogruCevaplar[i - 1]) {
            puan = puan + 20;
        }
    }

    quizSonuc.hidden = false;
    quizSonuc.textContent = "Puanın: " + puan + " / 100";
});

sifirlaButonu.addEventListener("click", function () {
    quizForm.reset();
    quizSonuc.hidden = true;
    quizSonuc.textContent = "";
});
