const basvuruFormu = document.getElementById("basvuru");
const basvuruIleti = document.getElementById("basvuru-ileti");
const secilenIlan = document.getElementById("secilen-ilan");

basvuruFormu.addEventListener("submit", function (olay) {
  olay.preventDefault();
  const seciliMetin = secilenIlan.textContent;
  basvuruIleti.textContent = seciliMetin
    ? `${seciliMetin} — Başvurunuz alındı.`
    : "Başvurunuz alındı.";
  basvuruFormu.reset();
  secilenIlan.textContent = "";
});
