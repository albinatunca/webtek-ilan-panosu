import { ilanlariGetir } from "./veri.js";

const ADRES = "ilanlar.json";
const DEPO_ANAHTARI = "basvuracaklarim";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
let basvuracaklarim = [];
let sadeceListem = false;

function listeyiYukle() {
  try {
    const kayitli = localStorage.getItem(DEPO_ANAHTARI);
    const parsed = kayitli ? JSON.parse(kayitli) : [];
    basvuracaklarim = Array.isArray(parsed) ? parsed.map(Number) : [];
  } catch {
    basvuracaklarim = [];
  }
}

function listeyiKaydet() {
  localStorage.setItem(DEPO_ANAHTARI, JSON.stringify(basvuracaklarim));
}

function sayaciGuncelle() {
  const sayac = $("#liste-sayisi");
  sayac.textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
  sayac.classList.toggle("aktif", sadeceListem);
}

function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

function ilanaBasvur(ilan) {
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

  const aksiyonlar = document.createElement("div");
  aksiyonlar.className = "kart-butonlar";

  const listedeMi = basvuracaklarim.includes(Number(ilan.id));
  const listeBtn = document.createElement("button");
  listeBtn.type = "button";
  listeBtn.className = "basvur";
  listeBtn.textContent = listedeMi ? "Listemden çıkar" : "Listeme ekle";
  if (listedeMi) listeBtn.classList.add("listede");

  const basvurBtn = document.createElement("button");
  basvurBtn.type = "button";
  basvurBtn.className = "ilana-basvur";
  basvurBtn.textContent = "Başvur";

  aksiyonlar.append(listeBtn, basvurBtn);
  li.append(baslik, firma, bilgi, aciklama, aksiyonlar);
  return li;
}

function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

function suz() {
  const secilenAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const sonuc = ilanlar.filter((ilan) => {
    const alanUygun = !secilenAlan || ilan.alan === secilenAlan;
    const metinUygun = !aranan ||
      ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.firma.toLocaleLowerCase("tr").includes(aranan);
    const listeUygun = !sadeceListem || basvuracaklarim.includes(Number(ilan.id));

    return alanUygun && metinUygun && listeUygun;
  });

  ciz(sonuc);
}

$("#ilanlar").addEventListener("click", (olay) => {
  const li = olay.target.closest("li.kart");
  if (!li) return;
  const id = Number(li.dataset.id);

  if (olay.target.closest("button.basvur")) {
    if (basvuracaklarim.includes(id)) {
      basvuracaklarim = basvuracaklarim.filter((item) => item !== id);
    } else {
      basvuracaklarim.push(id);
    }
    listeyiKaydet();
    sayaciGuncelle();
    suz();
    return;
  }

  if (olay.target.closest("button.ilana-basvur")) {
    const ilan = ilanlar.find((item) => Number(item.id) === id);
    if (ilan) ilanaBasvur(ilan);
  }
});

$("#liste-sayisi").addEventListener("click", () => {
  sadeceListem = !sadeceListem;
  sayaciGuncelle();
  suz();
});

async function baslat() {
  listeyiYukle();
  sayaciGuncelle();
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    ilanlar = await ilanlariGetir(ADRES);
    suz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);

baslat();
