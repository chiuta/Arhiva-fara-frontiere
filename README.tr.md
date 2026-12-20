# Arhiva fără frontiere — Internet Archive tarayıcısı

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 22 Kasım 2026

**Durum:** kararlı · **Çevrimdışı:** herhangi bir arama veya okuma için internet gerekir (veriler archive.org'dan gelir)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Internet Archive'daki (archive.org) koleksiyonlarda, yazarlarda ve herkese açık yüklemelerde 8 dilde arama yapmak ve gezinmek için tek bir HTML dosyası.

**Canlı:** https://chiuta.github.io/Arhiva-fara-frontiere/

![Ekran görüntüsü](screenshot.en.png)

*(Ekran görüntüsü, archive.org'dan gelen gerçek sonuçları değil, yerel olarak simüle edilmiş örnek verileri kullanır.)*

## Nedir

Internet Archive'ın herkese açık API'si için resmî olmayan bir web istemcisi: bir koleksiyon, bir yükleyici, bir yazar veya bir konu yazarsınız (ya da bir `archive.org/details/...` bağlantısı yapıştırırsınız) ve sonuçları kartlar olarak görürsünüz; mümkün olduğunda uygulama içi önizleme de gösterilir. Internet Archive ile bağlantılı değildir. Web arşivlerinde (Wayback Machine, Arquivo.pt vb.) arama yapma aracı değildir: yalnızca archive.org üzerindeki `advancedsearch.php` ve `metadata` uç noktalarını sorgular. 2.1.0'dan beri açıkça ayrı tutulan, isteğe bağlı tek bir istisna vardır: *tek bir web adresinin* Wayback Machine'de kopyası olup olmadığını soran bir düğme (`archive.org/wayback/available`); web arşivlerinin içinde arama yapmaz.

## Özellikler

Kodda doğrulanmıştır:
- Koleksiyona, yükleyiciye, yazara, konuya veya "Otomatik"e (koleksiyon VEYA yükleyici VEYA yazar) göre arama; `@` öneki ve `archive.org/details|metadata|download|embed/...` bağlantıları tanınır.
- Filtreler: içerik türü (video, ses, metinler, görseller, yazılım, etree, veri, web arşivleri, koleksiyonlar), sıralama (rastgele dahil), sayfa başına 24/48/96 sonuç, dil, yıl aralığı; "Daha fazla yükle" (yaklaşık 10.000 sonuç sınırı).
- Ayrıntı kartı: açıklama (düz metne dönüştürülmüş), konular, üst koleksiyonlar, indirme bağlantılı ilk 25 dosya, bir "archive.org'da aç" bağlantısı.
- Video, ses, metinler, yazılım, etree için çerçeveli önizleme (iframe `archive.org/embed/...`); "görseller" türü için en büyük görsel.
- **Tam metin okuyucu (2.0.0):** OCR metin katmanı (`*_djvu.txt`) bulunan kitaplar için "Tam metni oku" metni archive.org'dan yükler ve bölümlere göre gösterir; kitap içi arama (büyük/küçük harf ve aksan duyarsız, alıntılar ve vurgulamayla), yer imleri ve "kaldığım yer" (otomatik devam; "Okunanlar (n)" listesi) bulunur. İlerleme ve yer imleri yerel kalır (`arhiva-ff-lectura-v1`). Sınır: 30 MB'a kadar metinler.
- Favoriler tarayıcıda yerel olarak kaydedilir (localStorage, anahtar `arhiva-ff-favorite-v1`); JSON dışa/içe aktarma ile.
- Son 8 başarılı arama, arama kutusunda önerilir (yerel olarak, tarayıcıda; "Son aramaları temizle" düğmesi).
- Bir ağ hatasında, resmî aramaya giden "Aynı aramayı archive.org'da dene →" bağlantısı görünür.
- Çevrimdışı olduğunuzda net bir ileti (gereksiz ağ isteği yok); favoriler kullanılabilir kalır.
- Kısayol: `/` odağı arama kutusuna taşır.
- Rumence, İngilizce, Fransızca, İtalyanca, İspanyolca, Portekizce, Almanca, Macarca arayüz (`?lang=xx` veya tarayıcı dili).
- Klavye: odaklanabilir kartlar (Enter/Boşluk), Esc pencereyi kapatır, odak pencerenin içinde tutulur.
- **Lisans filtresi (2.1.0):** kamu malı/CC0 veya bir CC çeşidi (BY, BY-SA, BY-ND, BY-NC, BY-NC-SA, BY-NC-ND) seçin; ayrıntı kartı yükleyicinin beyan ettiği lisansı gösterir. Bu *beyan edilen* lisanstır, bir doğrulama değildir.
- **Yüklenen sonuçlar üzerinde ortam türü filtresi (2.2.0):** arama kutusunun altındaki sayaçlı çipler (Tümü, Metin/Kitaplar, Video, Ses…), ekranda zaten bulunan kartları arama sonuçlarında ve favorilerde gösterir veya gizler; **yeni istek yapmaz**. Yalnızca yüklenmiş olanı filtreler (daha fazlası için "Daha fazla yükle"yi kullanın); yukarıdaki "İçerik türü" seçici ise archive.org'u sorgulamaya devam eder. Bilinmeyen türler ham adlarıyla gösterilir. 8 dilde metinler (FR/IT/ES/PT/DE/HU makine çevirisidir).
- **Wayback Machine, isteğe bağlı (2.1.0):** ayrı bir kutu, bir web adresinin Wayback Machine'de kopyası olup olmadığını denetler (archive.org'a tek istek, yalnızca düğmeye basıldığında) ve en yakın kopyaya veya takvime bağlantı verir. Uygulama yine de web arşivlerinin içeriğinde arama yapmaz.
- **Favorileri dışa aktarma (2.1.0):** JSON'a ek olarak CSV (formüle karşı güvenli) ve bağlantılı Markdown.

## Kullanım kılavuzu

1. Arama kutusuna bir koleksiyon (ör. `prelinger`), bir `@yükleyici`, bir yazar yazın veya bir archive.org bağlantısı yapıştırın.
2. Kipi (Otomatik / Koleksiyon / Yükleyici / Yazar / Konu) ve isteğe bağlı olarak filtreleri seçin.
3. "Ara"ya basın; sonraki sayfa için "Daha fazla yükle"ye basın.
4. Ayrıntılar ve önizleme için bir karta basın; Esc pencereyi kapatır.
5. Favorileri ☆ ile işaretleyin; "Favorileri dışa aktar" onları bir JSON dosyasına kaydeder, "Favorileri içe aktar" yeniden yükler.

## Gizlilik ve ağ

- İletişime geçilen tek dış sunucu: `archive.org` (ve yönlendirmeler yoluyla alt alan adları). Aramalar, üst veriler, küçük resimler, görseller, çerçeveli oynatıcı ve indirmeler Internet Archive'a doğrudan isteklerdir: IP adresinizi, tarayıcınızı, ne aradığınızı ve ne açtığınızı alırlar ve oynatıcı içinde çerez bırakabilirler. Uygulamanın kendi sunucusu, analitiği ve hesabı yoktur, ancak Internet Archive tarafında "izleme yok" garanti edilemez; gizlilik politikalarına bakın.
- Yerel depolama: favoriler listesi (asgari üst veri: tanımlayıcı, başlık, tür, yazar, tarih; anahtar `arhiva-ff-favorite-v1`) ve son 8 arama (anahtar `arhiva-ff-recente-v1`) cihazınızdaki `localStorage` içindedir; hiçbir yere hiçbir şey gönderilmez. Bunları favorileri boşaltarak, "Son aramaları temizle" düğmesiyle veya site verilerinden silersiniz. Depolama engellenmişse favoriler yalnızca bellekte kalır.
- Tarayıcı izinleri: hiçbirini istemez.
- Güvenlik: archive.org'dan alınan metinler metin olarak (HTML değil) görüntülenir; açıklamalar `DOMParser` ile dönüştürülür; CSP politikası ağı archive.org ile sınırlar ve betiğe yalnızca özetle (hash) izin verir (betikler için `unsafe-inline` yok); önizleme çerçevesi `sandbox` içerir. Favorilerin içe aktarılması doğrulanır.

## Sınırlar ve uyarılar

- İçerik Internet Archive'a ve onu yükleyenlere aittir; telif hakkı hak sahiplerine aittir. Yeniden kullanmadan önce her öğenin hukuki durumunu kontrol edin.
- archive.org erişilemezse veya istekleri sınırlarsa uygulama bir hata iletisi gösterir (istekler 20 saniye sonra zaman aşımına uğrar).
- Çerçeveli önizleme Internet Archive oynatıcısına bağlıdır ve tarayıcı veya çerez ayarları tarafından engellenebilir; bu depoda gerçek bir ağla sınanmamıştır.
- API sınırı aramayı kabaca ilk 10.000 sonuçla kısıtlar.
- Lisans filtresi **yükleyicinin beyan ettiği** `licenseurl` alanını kullanır (doğrulanmamıştır ve birçok öğe hiçbir şey beyan etmez); sorgu kalıpları archive.org arama kılavuzunu izler ancak **bu depoda gerçek archive.org'a karşı sınanmamıştır**. Wayback denetimi `archive.org/wayback/available` uç noktasına dayanır; onun tarayıcıdaki (CORS) davranışı da burada sınanmamıştır; başarısızlık durumunda uygulama web.archive.org takvim bağlantısını sunar.

## Yerel / çevrimdışı kullanım

`index.html` dosyasını indirin ve bir tarayıcıda açın. İnternet olmadan çalışmaz (tüm veriler archive.org'dan gelir).

## Lisans

MIT — [LICENSE](LICENSE) dosyasına bakın.

## Geçmiş / Değişiklik günlüğü

### 2.2.0 — 2026-10-27
- Yüklenen sonuçlar ve favoriler üzerinde ortam türü çipleri (ek istek yok). Yeni test: `tests/v22.test.mjs` (13 denetim).

### 2.1.0 — 2026-10-27
- Lisans filtresi (kamu malı/CC0 ve altı CC çeşidi) ve ayrıntı kartında beyan edilen lisans.
- Tek bir web adresi için isteğe bağlı Wayback Machine denetimi (ayrı kutu; uygulama yine de web arşivlerinde arama yapmaz).
- Favorilerin CSV ve Markdown olarak dışa aktarılması (JSON'a ek olarak).
- Yapılmadı: Wayback tam metin/CDX araması (belirtilen kapsamın ötesinde); lisans/sorgu kalıpları gerçek archive.org'a karşı sınanmadı.
- Zaten vardı: ortam türü filtresi ("İçerik türü"). Yeni test: `tests/v21.test.mjs`.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama kaçırma (clickjacking) koruması

### 1.2.1 — 2026-10-22
- 20 saniyelik zaman aşımı (AbortError) artık yakalanıyor: konsolda hata yerine çevrilmiş bir "zamanında yanıt yok" iletisi.
- Sorgular normalleştirilir (denetim karakterleri kaldırılır, boşluklar birleştirilir, 200 karakter sınırı) ve javascript:/data:/vbscript: şemaları archive.org'a herhangi bir şey gönderilmeden önce reddedilir.
- Mobil: 12 px'in altında metin yok ve dokunma hedefleri en az 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Yedekleme ve veri etiketleme (fff-kit).

### 1.0.0 — 2026-10-12
- Sürüm ve son güncelleme tarihi uygulamada gösterilir (alt bilgi, 7 dilde).

### 11 Ekim 2026 (7. tur)
- Düzeltildi: alt bilgi metni (7 dil), favoriler `localStorage` içinde tutulduğu halde uygulamanın tarayıcıda hiçbir şey kaydetmediğini söylüyordu.
- Yeni: öneri ve temizleme özellikli son aramalar; istek başarısız olduğunda resmî archive.org aramasına bağlantı (7 dile çevrildi).

### 11 Ekim 2026 (6. tur)
- Yeni: favoriler `localStorage` içinde tutulur; çevrimdışı olduğunuzda 7 dilde özel bir ileti; arama için `/` kısayolu.
- Güvenlik: özet (hash) tabanlı `script-src` ile CSP (betikler için `'unsafe-inline'` yok).

### 11 Ekim 2026
- Düzeltildi: "Daha fazla yükle" düğmesi artık boş durumda görünmüyor (hidden özniteliği CSS tarafından geçersiz kılınıyordu).
- Düzeltildi: "başlangıç yılı / bitiş yılı" alanları artık dar ekranda kesilmiyor (genişlik artırıldı, yeni satıra sarma).
- Doğrulandı: 1280 ve 360 px'te 0 axe-core ihlali, konsol hatası yok.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

Internet Archive'ın herkese açık arama ve üst veri API'leri için tek dosyalık, resmî olmayan bir tarayıcı (8 arayüz dili): koleksiyona, yükleyiciye, yaratıcıya veya konuya göre arama, filtreleme, öğeleri gömülü bir oynatıcıda önizleme, favorileri JSON olarak dışa aktarma. Yalnızca archive.org ile iletişim kurar (IP adresinizi ve sorgularınızı görür); yerel olarak (localStorage) yalnızca favori listenizi saklar ve analitiği yoktur. Bir web arşivi (Wayback) arama aracı değildir. Lisans: MIT (bkz. LICENSE).
