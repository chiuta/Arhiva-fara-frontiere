# Arhiva fără frontiere — shfletues i Internet Archive

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm · **Pa internet:** kërkon internet për çdo kërkim ose lexim (të dhënat vijnë nga archive.org)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një skedar i vetëm HTML për kërkimin dhe shfletimin e koleksioneve, autorëve dhe ngarkimeve publike në Internet Archive (archive.org), në 8 gjuhë.

**Drejtpërdrejt:** https://chiuta.github.io/Arhiva-fara-frontiere/

![Pamje ekrani](screenshot.en.png)

*(Pamja e ekranit përdor të dhëna shembull të simuluara lokalisht, jo rezultate reale nga archive.org.)*

## Çfarë është

Një klient ueb jozyrtar për API-n publike të Internet Archive: shkruani një koleksion, një ngarkues, një autor ose një temë (ose ngjitni një lidhje `archive.org/details/...`) dhe i shihni rezultatet si karta, me paraqitje paraprake brenda aplikacionit kur është e mundur. Nuk është i lidhur me Internet Archive. Nuk është mjet për kërkim në arkivat e ueb-it (Wayback Machine, Arquivo.pt etj.): ai kërkon vetëm te `advancedsearch.php` dhe `metadata` të archive.org. Nga versioni 2.1.0 ekziston një përjashtim opsional, i veçuar qartë: një buton që pyet nëse *një adresë e vetme uebi* ka kopje në Wayback Machine (`archive.org/wayback/available`); ai nuk kërkon brenda arkivave të uebit.

## Veçoritë

Verifikuar në kod:
- Kërkim sipas koleksionit, ngarkuesit, autorit, temës ose "Auto" (koleksion OSE ngarkues OSE autor); njihen prefiksi `@` dhe lidhjet `archive.org/details|metadata|download|embed/...`.
- Filtra: lloji i përmbajtjes (video, audio, tekste, imazhe, softuer, etree, të dhëna, arkiva uebi, koleksione), renditja (përfshirë të rastësishmen), 24/48/96 rezultate për faqe, gjuha, intervali i viteve; "Ngarko më shumë" (kufi prej rreth 10 000 rezultatesh).
- Karta e detajeve: përshkrimi (shndërruar në tekst të thjeshtë), temat, koleksionet mëmë, 25 skedarët e parë me lidhje shkarkimi, një lidhje "Hap në archive.org".
- Paraqitje paraprake në kornizë (iframe `archive.org/embed/...`) për video, audio, tekste, softuer, etree; imazhi më i madh për llojin "imazhe".
- **Lexues i tekstit të plotë (2.0.0):** për librat me shtresë teksti OCR (`*_djvu.txt`), "Lexo tekstin e plotë" ngarkon tekstin nga archive.org dhe e shfaq sipas seksioneve, me kërkim brenda librit (pa dallim shkronjash të mëdha/të vogla dhe diakritikësh, me fragmente dhe theksim), shenjues dhe "ku e lashë" (rinisje automatike; lista "Duke lexuar (n)"). Përparimi dhe shenjuesit mbeten lokalë (`arhiva-ff-lectura-v1`). Kufi: tekste deri në 30 MB.
- Të preferuarat ruhen lokalisht në shfletues (localStorage, çelësi `arhiva-ff-favorite-v1`), me eksport/import JSON.
- 8 kërkimet e fundit të suksesshme sugjerohen në kutinë e kërkimit (lokalisht, në shfletues; butoni "Pastro kërkimet e fundit").
- Në rast gabimi rrjeti shfaqet lidhja "Provo të njëjtin kërkim në archive.org →" drejt kërkimit zyrtar.
- Një mesazh i qartë kur jeni jashtë linje (pa kërkesë të kotë në rrjet); të preferuarat mbeten të disponueshme.
- Shkurtore: `/` e kalon fokusin te kutia e kërkimit.
- Ndërfaqja në rumanisht, anglisht, frëngjisht, italisht, spanjisht, portugalisht, gjermanisht, hungarisht (`?lang=xx` ose gjuha e shfletuesit).
- Tastiera: karta me fokus (Enter/Space), Esc mbyll dritaren, fokusi mbetet i kapur brenda dritares.
- **Filtri i licencës (2.1.0):** zgjidhni domenin publik/CC0 ose një variant CC (BY, BY-SA, BY-ND, BY-NC, BY-NC-SA, BY-NC-ND); karta e detajeve tregon licencën e deklaruar nga ngarkuesi. Është licenca *e deklaruar*, jo një verifikim.
- **Filtri i llojit të medias mbi rezultatet e ngarkuara (2.2.0):** nën kutinë e kërkimit, çipat me numërues (Të gjitha, Tekst/Libra, Video, Audio…) shfaqin ose fshehin kartat që janë tashmë në ekran, në rezultatet e kërkimit dhe në të preferuarat; **nuk bën asnjë kërkesë të re**. Filtron vetëm atë që është ngarkuar (përdorni "Ngarko më shumë" për më tepër); përzgjedhësi "Lloji i përmbajtjes" më sipër vazhdon të pyesë archive.org. Llojet e panjohura shfaqen me emrin e tyre origjinal. Tekste në 8 gjuhë (FR/IT/ES/PT/DE/HU të përkthyera automatikisht).
- **Wayback Machine, opsional (2.1.0):** një kuti e veçantë kontrollon nëse një adresë uebi ka kopje në Wayback Machine (një kërkesë te archive.org, vetëm kur shtypet butoni) dhe jep lidhjen te kopja më e afërt ose te kalendari. Aplikacioni prapë nuk kërkon në përmbajtjen e arkivave të uebit.
- **Eksporti i të preferuarave (2.1.0):** përveç JSON, CSV (e sigurt ndaj formulave) dhe Markdown me lidhje.

## Udhëzues përdorimi

1. Shkruani në kutinë e kërkimit një koleksion (p.sh. `prelinger`), një `@ngarkues`, një autor, ose ngjitni një lidhje archive.org.
2. Zgjidhni mënyrën (Auto / Koleksion / Ngarkues / Autor / Temë) dhe, nëse dëshironi, filtrat.
3. Shtypni "Kërko"; shtypni "Ngarko më shumë" për faqen tjetër.
4. Shtypni një kartë për detaje dhe paraqitje paraprake; Esc mbyll dritaren.
5. Shënoni të preferuarat me ☆; "Eksporto të preferuarat" i ruan në një skedar JSON, "Importo të preferuarat" i rikthen.

## Privatësia dhe rrjeti

- I vetmi host i kontaktuar: `archive.org` (dhe nënfushat e tij, nëpërmjet ridrejtimeve). Kërkimet, metadatat, miniaturat, imazhet, luajtësi në kornizë dhe shkarkimet janë kërkesa të drejtpërdrejta te Internet Archive: ai merr adresën tuaj IP, shfletuesin tuaj, çfarë kërkoni dhe çfarë hapni, dhe mund të vendosë cookie brenda luajtësit. Aplikacioni nuk ka server të vetin, nuk ka analitikë dhe nuk ka llogari, por "pa gjurmim" nuk mund të garantohet nga ana e Internet Archive; shihni politikën e tyre të privatësisë.
- Ruajtja lokale: lista e të preferuarave (metadata minimale: identifikuesi, titulli, lloji, autori, data; çelësi `arhiva-ff-favorite-v1`) dhe 8 kërkimet e fundit (çelësi `arhiva-ff-recente-v1`) në `localStorage`, në pajisjen tuaj; asgjë nuk dërgohet askund. I fshini duke zbrazur të preferuarat, me butonin "Pastro kërkimet e fundit" ose nga të dhënat e sajtit. Nëse ruajtja është e bllokuar, të preferuarat mbeten vetëm në memorie.
- Lejet e shfletuesit: nuk kërkon asnjë.
- Siguria: tekstet e marra nga archive.org shfaqen si tekst (jo HTML); përshkrimet shndërrohen me `DOMParser`; politika CSP e kufizon rrjetin te archive.org dhe e lejon skriptin vetëm me hash (pa `unsafe-inline` për skriptet); korniza e paraqitjes paraprake ka `sandbox`. Importi i të preferuarave validohet.

## Kufijtë dhe paralajmërimet

- Përmbajtja i përket Internet Archive dhe atyre që e kanë ngarkuar; e drejta e autorit u përket mbajtësve të të drejtave. Kontrolloni statusin ligjor të çdo elementi përpara ripërdorimit.
- Nëse archive.org nuk është i disponueshëm ose kufizon kërkesat, aplikacioni shfaq një mesazh gabimi (kërkesat skadojnë pas 20 sekondash).
- Paraqitja paraprake në kornizë varet nga luajtësi i Internet Archive dhe mund të bllokohet nga shfletuesi ose nga cilësimet e cookie-ve; nuk është provuar në këtë depo me rrjet real.
- Kufiri i API-t e kufizon kërkimin te rreth 10 000 rezultatet e para.
- Filtri i licencës përdor fushën `licenseurl` **të deklaruar nga ngarkuesi** (e paverifikuar, dhe shumë elemente nuk deklarojnë asgjë); modelet e pyetjeve ndjekin udhëzuesin e kërkimit të archive.org, por **nuk janë provuar me archive.org real në këtë depo**. Kontrolli Wayback mbështetet te `archive.org/wayback/available`, sjellja e të cilit në shfletues (CORS) gjithashtu nuk është provuar këtu; në rast dështimi aplikacioni ofron lidhjen te kalendari web.archive.org.

## Përdorim lokal / jashtë linje

Shkarkoni `index.html` dhe hapeni në një shfletues. Nuk funksionon pa internet (të gjitha të dhënat vijnë nga archive.org).

## Licenca

MIT — shihni skedarin [LICENSE](LICENSE).

## Historiku / Regjistri i ndryshimeve

### 2.2.0 — 2026-10-27
- Çipa të llojit të medias mbi rezultatet e ngarkuara dhe të preferuarat (pa kërkesë shtesë). Test i ri: `tests/v22.test.mjs` (13 kontrolle).

### 2.1.0 — 2026-10-27
- Filtër licence (domen publik/CC0 dhe gjashtë variante CC) dhe licenca e deklaruar në kartën e detajeve.
- Kontroll opsional Wayback Machine për një adresë të vetme uebi (kuti e veçantë; aplikacioni prapë nuk kërkon në arkivat e uebit).
- Eksport i të preferuarave si CSV dhe Markdown (përveç JSON).
- Nuk u bë: kërkim Wayback në tekstin e plotë/CDX (përtej qëllimit të deklaruar); modelet e licencës/pyetjeve të paprovuara me archive.org real.
- Ekzistonte tashmë: filtri i llojit të medias ("Lloji i përmbajtjes"). Test i ri: `tests/v21.test.mjs`.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: zona prekjeje dhe madhësia minimale e tekstit

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking

### 1.2.1 — 2026-10-22
- Afati prej 20 sekondash (AbortError) tani kapet: një mesazh i përkthyer "nuk ka përgjigje në kohë" në vend të një gabimi në konsolë.
- Pyetjet normalizohen (karakteret e kontrollit hiqen, hapësirat bashkohen, kufi 200 karakteresh) dhe skemat javascript:/data:/vbscript: refuzohen para se të dërgohet çfarëdo te archive.org.
- Celular: pa tekst nën 12 px dhe zona prekjeje të paktën 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Kopje rezervë dhe etiketim i të dhënave (fff-kit).

### 1.0.0 — 2026-10-12
- Versioni dhe data e përditësimit të fundit shfaqen në aplikacion (në fund, në 7 gjuhë).

### 11 tetor 2026 (raundi 7)
- Rregulluar: teksti në fund (7 gjuhë) thoshte se aplikacioni nuk ruan asgjë në shfletues, ndërsa të preferuarat mbahen në `localStorage`.
- E re: kërkime të fundit me sugjerime dhe pastrim; një lidhje te kërkimi zyrtar i archive.org kur kërkesa dështon (përkthyer në 7 gjuhë).

### 11 tetor 2026 (raundi 6)
- E re: të preferuarat mbahen në `localStorage`; një mesazh i veçantë në 7 gjuhë kur jeni jashtë linje; shkurtorja `/` për kërkimin.
- Siguria: CSP me `script-src` të bazuar në hash (pa `'unsafe-inline'` për skriptet).

### 11 tetor 2026
- Rregulluar: butoni "Ngarko më shumë" nuk shfaqet më në gjendjen bosh (atributi hidden po anulohej nga CSS).
- Rregulluar: fushat "viti nga / viti deri" nuk shkurtohen më në ekran të ngushtë (gjerësia u rrit, kalim në rresht të ri).
- Verifikuar: 0 shkelje axe-core në 1280 dhe 360 px, pa gabime në konsolë.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje

Një shfletues me një skedar të vetëm, jozyrtar, për API-t publike të kërkimit dhe metadatave të Internet Archive (8 gjuhë ndërfaqeje): kërkim sipas koleksionit, ngarkuesit, krijuesit ose temës, filtrim, paraqitje paraprake të elementeve në një luajtës të integruar, eksport të të preferuarave si JSON. Kontakton vetëm archive.org (që shikon IP-në dhe pyetjet tuaja); ruan vetëm listën e të preferuarave lokalisht (localStorage) dhe nuk ka analitikë. Nuk është mjet kërkimi në arkivat e uebit (Wayback). Licenca: MIT (shihni LICENSE).
