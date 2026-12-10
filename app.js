const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];

function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

function ilanaBasvur(ilan) {
  $("#ilan-id").value = ilan.id;
  $("#ilgi-alani").value = ilan.alan;
  $("#secilen-ilan").textContent = `Seçilen ilan: ${ilan.pozisyon} (${ilan.firma})`;
  $("#basvuru-ileti").textContent = "";
  $("#basvuru-bolumu").scrollIntoView({ behavior: "smooth" });
  $("#ad-soyad").focus();
}

function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const buton = document.createElement("button");
  buton.type = "button";
  buton.className = "basvur-btn";
  buton.textContent = "Bu İlana Başvur";
  buton.addEventListener("click", () => ilanaBasvur(ilan));

  li.append(baslik, firma, bilgi, aciklama, buton);
  return li;
}

function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

function suz() {
  const secilenAlan = $("#alan").value;
  const secilenTur = $("#tur").value;
  const aranan = $("#ara").value.trim().toLocaleLowerCase("tr");

  const sonuc = ilanlar.filter((ilan) => {
    const alanUygun = !secilenAlan || ilan.alan === secilenAlan;
    const turUygun = !secilenTur || ilan.tur === secilenTur;
    const metinUygun = !aranan ||
      ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.firma.toLocaleLowerCase("tr").includes(aranan);

    return alanUygun && turUygun && metinUygun;
  });

  ciz(sonuc);
}

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);
    if (!yanit.ok) {
      throw new Error("HTTP " + yanit.status);
    }
    ilanlar = await yanit.json();
    ciz(ilanlar);
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

$("#alan").addEventListener("change", suz);
$("#tur").addEventListener("change", suz);
$("#ara").addEventListener("input", suz);

baslat();
