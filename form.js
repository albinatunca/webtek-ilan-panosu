const basvuruFormu = document.getElementById("basvuru");
const basvuruIleti = document.getElementById("basvuru-ileti");

basvuruFormu.addEventListener("submit", function (olay) {
  olay.preventDefault();
  basvuruIleti.textContent = "Başvurunuz alındı.";
  basvuruFormu.reset();
});
