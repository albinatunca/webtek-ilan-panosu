const basvuruFormu = document.getElementById("basvuru");
const basvuruIleti = document.getElementById("basvuru-ileti");
const secilenIlan = document.getElementById("secilen-ilan");
const ilanIdInput = document.getElementById("ilan-id");

basvuruFormu.addEventListener("submit", function (olay) {
  olay.preventDefault();
  const seciliMetin = secilenIlan.textContent;
  basvuruIleti.textContent = seciliMetin
    ? `${seciliMetin} için başvurunuz alındı.`
    : "Başvurunuz alındı.";
  basvuruFormu.reset();
  secilenIlan.textContent = "";
  ilanIdInput.value = "";
});
