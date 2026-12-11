# Staj ve İş İlanı Panosu

**Hazırlayan:** Albina Nehir Tunca  
**Canlı Site:** https://albinatunca.github.io/webtek-ilan-panosu/

## Adımlarda Yapılanlar

- **Adım 0:** GitHub üzerinde herkese açık `webtek-ilan-panosu` deposu oluşturuldu ve GitHub Pages yayını etkinleştirildi.
- **Adım 1:** `header`, `nav`, `main`, `section` ve `footer` etiketleriyle anlamsal HTML5 sayfa iskeleti kuruldu.
- **Adım 2:** HTML5 doğrulama öznitelikleri (`required`, `type="email"`, `type="url"`, `pattern`) ve `form.js` ile sayfa yenilenmeden çalışan başvuru formu oluşturuldu.
- **Adım 3:** Öğrenci numarasının son üç hanesinden elde edilen `--ton: 18` değeriyle `stil.css` üzerinde CSS değişkenlerine dayalı renk teması tanımlandı.
- **Adım 4:** CSS Grid (`repeat(auto-fit, minmax(260px, 1fr))`) kullanılarak mobil cihazlarda tek sütun, geniş ekranlarda çok sütunlu duyarlı kart ızgarası tasarlandı.
- **Adım 5:** `fetch` ve `async/await` kullanılarak `ilanlar.json` dosyasındaki veriler okundu, hata yönetimi eklendi ve 2 yeni ilan eklenerek kartlar dinamik olarak oluşturuldu.
- **Adım 6:** Alan (`#alan`) ve metin araması (`#arama`) birlikte çalışacak şekilde `filter` ile süzgeç yapısı kuruldu.
- **Adım 7 ve Ek Özellikler:** Kartlara `Listeme ekle` / `Listemden çıkar` düğmesi eklendi, seçilen ilanların numaraları `localStorage` üzerinde `basvuracaklarim` anahtarıyla kalıcı hâle getirildi ve sayaç (`#liste-sayisi`) eklendi. Ayrıca sayaca tıklandığında yalnızca kaydedilen ilanları süzme ve kartlardaki `Başvur` düğmesiyle ilanı doğrudan başvuru formuna aktarma özellikleri eklendi.
- **Adım 8:** Veri çekme işlemi `veri.js` dosyasına ayrılarak ES modülü (`type="module"`, `import` / `export`) yapısına geçildi.

## Yapay Zekâ Kullanımı

Adımların uygulanması sırasında hata ayıklama, düzenli ifade (`pattern`) kontrolü ve ES modül yapısının düzenlenmesi aşamalarında yapay zekâ desteğinden yararlanılmıştır; tüm kodlar yerel sunucuda ve canlı ortamda test edilerek doğrulanmıştır.
