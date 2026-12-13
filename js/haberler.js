/* SpaceLog - Hafta 7 | Onceki icerikler korunarak 7. hafta surumuyle uyumlu hale getirildi. */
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
