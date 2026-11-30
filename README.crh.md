# Arhiva fără frontiere — Internet Archive brauzeri

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.3.3 · **Soñki yañartma:** 2026 senesi noyabr 22

**Vaziyet:** sabit · **Oflayn:** er bir qıdırıv yahut oqumaq içün internet kerek (malümatlar archive.org-dan keleler)

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Internet Archive-de (archive.org) kolleksiyalarnı, müelliflerni ve umumiy yüklemelerni 8 tilde qıdırmaq ve közden keçirmek içün bir HTML dosyası.

**Canlı:** https://chiuta.github.io/Arhiva-fara-frontiere/

![Ekran körünişi](screenshot.en.png)

*(Ekran körünişi archive.org-nıñ aqiqiy neticelerini degil, yerli olaraq taqlid etilgen nümüne malümatlarnı qullana.)*

## Bu nedir

Internet Archive-nıñ umumiy API-i içün resmiy olmağan web-müşteri: kolleksiya, yükleyici, müellif yahut mevzu yazasıñız (yahut `archive.org/details/...` bağlantısını yapıştırasıñız) ve neticelerni kartlar şeklinde körersiñiz; mümkün olğanda uygulama içinde ögünden körüv de bar. Internet Archive ile bağlı degil. Bu, web arhivlerinde (Wayback Machine, Arquivo.pt ve ilh.) qıdırmaq aleti degil: o yalıñız archive.org-daki `advancedsearch.php` ve `metadata` adreslerine sorav yibere. 2.1.0-dan berli añıq ayrı bir ihtiyariy istisna bar: *bir yalıñız web adresiniñ* Wayback Machine-de kopiyası bar-yoqluğını soray bir töymecik (`archive.org/wayback/available`); o web arhivleriniñ içinde qıdırmay.

## İmkânlar

Kodda tekşerilgen:
- Kolleksiya, yükleyici, müellif, mevzu yahut "Avto" (kolleksiya YAHUT yükleyici YAHUT müellif) boyunca qıdırıv; `@` ögeki ve `archive.org/details|metadata|download|embed/...` bağlantıları tanıla.
- Süzgüçler: mündericeniñ türü (video, audio, metinler, resimler, programma temini, etree, malümat, web arhivleri, kolleksiyalar), tizüv (tesadüfiy de dahil), saife başına 24/48/96 netice, til, yıl aralığı; "Daha çoq yükle" (taxminen 10 000 netice çegi).
- Teferruat kartı: tasvir (oddiy metinge çevrilgen), mevzular, ana kolleksiyalar, yükleme bağlantılı ilk 25 dosya, "archive.org-da aç" bağlantısı.
- Video, audio, metinler, programma temini, etree içün çerçevede ögünden körüv (iframe `archive.org/embed/...`); "resimler" türü içün eñ büyük resim.
- **Tam metin oquvcısı (2.0.0):** OCR metin qatlamı (`*_djvu.txt`) olğan kitaplar içün "Tam metinni oqu" metinni archive.org-dan yükley ve bölümlerge köre kösterir; kitap içinde qıdırıv (büyük-kiçik arifke ve diakritikalarğa bağlı degil, parçalar ve ayırıv ile), yer işaretleri ve "toqtağan yerim" (ög-özünden devam; "Oquv (n)" cedveli) bar. Ilerileyiş ve yer işaretleri yerli qala (`arhiva-ff-lectura-v1`). Çek: 30 MB-qa qadar metinler.
- Sevgenler brauzerde yerli olaraq saqlanalar (localStorage, açqıç `arhiva-ff-favorite-v1`), JSON eksport/import ile.
- Soñki 8 muvaffaqiyetli qıdırıv qıdırıv qutusında teklif etile (yerli olaraq, brauzerde; "Soñki qıdırıvlarnı temizle" töymeciği).
- Tarmaq hatasında resmiy qıdırıvğa "Aynı qıdırıvnı archive.org-da sına →" bağlantısı peyda ola.
- Oflayn olğanıñızda añıq haber (beyhude tarmaq soravı yoq); sevgenler qullanılışlı qala.
- Qısqa yol: `/` odaqnı qıdırıv qutusına köçire.
- Romen, ingliz, fransuz, italyan, ispan, portugal, alman, macar tillerinde interfeys (`?lang=xx` yahut brauzer tili).
- Klaviatura: odaqlanabilgen kartlar (Enter/Boşluq), Esc pencereni yapa, odaq pencerede tutula.
- **Lisenziya süzgüçi (2.1.0):** umumiy mülk/CC0 yahut CC çeşidi (BY, BY-SA, BY-ND, BY-NC, BY-NC-SA, BY-NC-ND) saylañız; teferruat kartı yükleyici beyan etken lisenziyanı köstere. Bu *beyan etilgen* lisenziyadır, tasdıq degil.
- **Yüklengen neticeler üzerinde medya türü süzgüçi (2.2.0):** qıdırıv qutusınıñ astında sayıcılı çiplar (Episi, Metin/Kitaplar, Video, Audio…) ekranda onsuz da bar olğan kartlarnı qıdırıv neticelerinde ve sevgenlerde köstere yahut yaşıra; **yañı sorav yapmay**. O yalıñız yüklengenni süze (daha çoqu içün "Daha çoq yükle" qullanıñız); yuqarıdaki "Mündericeniñ türü" saylavı ise archive.org-ğa sorav yibermege devam ete. Belgisiz türler öz ham adı ile kösterile. 8 tilde metinler (FR/IT/ES/PT/DE/HU maşina tercimesi).
- **Wayback Machine, ihtiyariy (2.1.0):** ayrı bir qutu bir web adresiniñ Wayback Machine-de kopiyası bar-yoqluğını tekşere (archive.org-ğa bir sorav, yalıñız töymecik basılğanda) ve eñ yaqın kopiyağa yahut taqvimge bağlantı bere. Uygulama yine de web arhivleriniñ mündericesinde qıdırmay.
- **Sevgenlerniñ eksporti (2.1.0):** JSON-dan ğayrı CSV (formulalardan emin) ve bağlantılı Markdown.

## Qullanıcı rehberi

1. Qıdırıv qutusına kolleksiya (meselâ `prelinger`), `@yükleyici`, müellif yazıñız yahut archive.org bağlantısını yapıştırıñız.
2. Rejimni (Avto / Kolleksiya / Yükleyici / Müellif / Mevzu) ve, istesiñiz, süzgüçlerni saylañız.
3. "Qıdır" töymeciğine basıñız; keleci saife içün "Daha çoq yükle" töymeciğine basıñız.
4. Teferruat ve ögünden körüv içün kartqa basıñız; Esc pencereni yapa.
5. Sevgenlerni ☆ ile işaretleñiz; "Sevgenlerni eksport et" olarnı JSON dosyasına saqlay, "Sevgenlerni import et" olarnı tekrar yükley.

## Mahremiyet ve tarmaq

- Alâqağa keçilgen yalıñız tış sunucı: `archive.org` (ve yöneltmeler vastasınen onıñ altdomenleri). Qıdırıvlar, meta-malümat, kiçik resimler, resimler, çerçevedeki oynatqıç ve yüklemeler Internet Archive-ge doğrudan sorav olalar: olar IP adresiñizni, brauzeriñizni, ne qıdırğanıñıznı ve ne açqanıñıznı ala ve oynatqıç içinde cookie yaratabilir. Uygulamanıñ öz sunucısı, analitikası yahut hesabı yoq, amma Internet Archive tarafında "izlev yoqtır" kafilenmez; olarnıñ mahremiyet siyasetine bakıñız.
- Yerli saqlav: sevgenler cedveli (eñ az meta-malümat: kimlik, serlev, tür, müellif, tarih; açqıç `arhiva-ff-favorite-v1`) ve soñki 8 qıdırıv (açqıç `arhiva-ff-recente-v1`) `localStorage`-de, cihazıñızda; hiç bir yerge hiç bir şey yiberilmey. Olarnı sevgenlerni boşatıp, "Soñki qıdırıvlarnı temizle" töymeciği ile yahut sayt malümatlarından silesiñiz. Saqlav bloklanğan olsa, sevgenler yalıñız hafızada qala.
- Brauzer ruhsetleri: hiç birini talap etmey.
- Emniyet: archive.org-dan alınğan metinler metin olaraq (HTML degil) kösterile; tasvirler `DOMParser` ile çevrile; CSP siyaseti tarmaqnı archive.org-ğa çekley ve skriptke yalıñız heş (hash) ile izin bere (skriptler içün `unsafe-inline` yoq); ögünden körüv çerçevesinde `sandbox` bar. Sevgenlerniñ importı tekşerile.

## Çekler ve kütüvler

- Mündericesi Internet Archive-ge ve onı yükleğenlerge aittir; müellif aqları aq saiplerine aittir. Er bir ögeni tekrar qullanmazdan evel onıñ uquqiy vaziyetini tekşeriñiz.
- archive.org erişilmez olsa yahut sorav sayısını çeklese, uygulama hata haberini köstere (soravlar 20 saniyeden soñ vaqıt aşımına uğray).
- Çerçevede ögünden körüv Internet Archive oynatqıcına bağlıdır ve brauzer yahut cookie ayarları tarafından bloklanabilir; bu repozitoriyde aqiqiy tarmaqnen sınalmağan.
- API çegi qıdırıvnı taxminen ilk 10 000 netice ile çekley.
- Lisenziya süzgüçi **yükleyici beyan etken** `licenseurl` alanını qullana (tekşerilmegen, ve çoq öge hiç bir şey beyan etmey); sorav ülgüleri archive.org qıdırıv rehberini ketene, amma **bu repozitoriyde aqiqiy archive.org-ğa qarşı sınalmağan**. Wayback tekşerüvi `archive.org/wayback/available` adresine dayana, onıñ brauzerdeki (CORS) davranışı da bu yerde sınalmağan; muvaffaqiyetsizlikte uygulama web.archive.org taqvim bağlantısını teklif ete.

## Yerli / oflayn qullanuv

`index.html` dosyasını yükleñiz ve brauzerde açıñız. İnternetsiz çalışmay (bütün malümatlar archive.org-dan kele).

## Lisenziya

MIT — [LICENSE](LICENSE) dosyasına bakıñız.

## Tarih / Deñişiklikler jurnalı

### 2.2.0 — 2026-10-27
- Yüklengen neticeler ve sevgenler üzerinde medya türü çipleri (ilâve sorav yoq). Yañı sınav: `tests/v22.test.mjs` (13 tekşerüv).

### 2.1.0 — 2026-10-27
- Lisenziya süzgüçi (umumiy mülk/CC0 ve altı CC çeşidi) ve teferruat kartında beyan etilgen lisenziya.
- Bir web adresi içün ihtiyariy Wayback Machine tekşerüvi (ayrı qutu; uygulama yine de web arhivlerinde qıdırmay).
- Sevgenlerniñ CSV ve Markdown olaraq eksporti (JSON-dan ğayrı).
- Yapılmadı: Wayback tam metin/CDX qıdırıvı (bildirilgen çerçevenıñ tışında); lisenziya/sorav ülgüleri aqiqiy archive.org-ğa qarşı sınalmadı.
- Evelden bar edi: medya türü süzgüçi ("Mündericeniñ türü"). Yañı sınav: `tests/v21.test.mjs`.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: tokunuv nişanları ve eñ az metin ölçüsi

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 tekrarlav, clickjacking-ge qarşı qorçalav

### 1.2.1 — 2026-10-22
- 20 saniyelik vaqıt aşımı (AbortError) endi tutula: konsolda hata yerine tercime etilgen "vaqtında cevap yoq" haberi.
- Soravlar normalleştirile (idare belgileri çıqarıla, boşluqlar birleştirile, 200 belgi çegi) ve javascript:/data:/vbscript: şemaları archive.org-ğa bir şey yiberilmezden evel red etile.
- Mobil: 12 px-den kiçik metin yoq ve tokunuv nişanları eñ az 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Zapas nüsha ve malümatnı etiketlev (fff-kit).

### 1.0.0 — 2026-10-12
- Versiya ve soñki yañartma tarihi uygulamada kösterile (alt bilgi, 7 tilde).

### 2026 senesi oktyabr 11 (7-nci devre)
- Tüzetildi: alt bilgi metni (7 til) sevgenler `localStorage`-de saqlanğan olsa da, uygulama brauzerde hiç bir şey saqlamay dep ayta edi.
- Yañı: teklifli ve temizlevli soñki qıdırıvlar; soravnıñ muvaffaqiyetsizliginde resmiy archive.org qıdırıvına bağlantı (7 tilge tercime etilgen).

### 2026 senesi oktyabr 11 (6-ncı devre)
- Yañı: sevgenler `localStorage`-de saqlanalar; oflayn olğanıñızda 7 tilde ayrı haber; qıdırıv içün `/` qısqa yolu.
- Emniyet: heşke dayanğan `script-src` ile CSP (skriptler içün `'unsafe-inline'` yoq).

### 2026 senesi oktyabr 11
- Tüzetildi: "Daha çoq yükle" töymeciği endi boş vaziyette körünmey (hidden attributı CSS tarafından berbat etile edi).
- Tüzetildi: "yıl ... dan / yıl ... ğa qadar" sahaları endi dar ekranda kesilmey (kenişlik arttırıldı, yañı satırğa köçürme).
- Tekşerildi: 1280 ve 360 px-de 0 axe-core bozuluvı, konsolda hata yoq.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, alâqa: alexio@trom.tf

## Hulâsa

Internet Archive-niñ umumiy qıdırıv ve meta-malümat API-leri içün bir dosyalıq, resmiy olmağan brauzer (8 interfeys tili): kolleksiya, yükleyici, yaratıcı yahut mevzu boyunca qıdırıv, süzgüçlev, ögelerni ornatılğan oynatqıçta ögünden körüv, sevgenlerni JSON olaraq eksport etüv. O yalıñız archive.org ile alâqağa keçe (o IP adresiñizni ve soravlarıñıznı kören); yerli olaraq (localStorage) yalıñız sevgenler cedvelinizni saqlay ve analitikası yoq. Bu web arhivi (Wayback) qıdırıv aleti degil. Lisenziya: MIT (LICENSE-ge bakıñız).
