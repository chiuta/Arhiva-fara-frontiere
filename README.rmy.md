# Arhiva fără frontiere — browseri le Internet Archive

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Ultimo nevipe:** 22 noembrie 2026

**Stare:** stabilo · **Offline:** trebul internet vaś sa o rodipen vaj sa o genipen (le datenge aven katar archive.org)

Čhiba le interfejsoski: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh HTML file vaś rodipen thaj ćhiravipen e kolekcienge, e autorenge thaj e publike uploadenge ando Internet Archive (archive.org), ando 8 čhiba.

**Live:** https://chiuta.github.io/Arhiva-fara-frontiere/

![Screenshot](screenshot.en.png)

*(O screenshot šunel o datenge sar exemplo, kerde lokalno, na o chaćipnaske rezultatura katar archive.org.)*

## So si

Jekh web klijento, na oficialo, vaś o publiko API le Internet Archive: ćhiraves jekh kolekcia, jekh uploaderi, jekh autori vaj jekh tema (vaj pastaves jekh link `archive.org/details/...`) thaj dikhes o rezultatura sar kartele, la preview andre ando aplikacia kaj si šaj. Naj ladžardo le Internet Archive-esa. Naj instrumento vaś rodipen ando web arhive (Wayback Machine, Arquivo.pt thaj aver): rodel kerdo pe `advancedsearch.php` thaj `metadata` pe archive.org. Katar 2.1.0 si jekh opcionalo exceptia, vuštardi phaneder: jekh buton so phučel te si jekh *unikalo web adresa* kopia ando Wayback Machine (`archive.org/wayback/available`); na rodel ando web arhive.

## Funkcie

Verificime ando kodo:
- Rodipen pe kolekcia, uploaderi, autori, tema vaj "Auto" (kolekcia VAJ uploaderi VAJ autori); o prefikso `@` thaj o linkura `archive.org/details|metadata|download|embed/...` si pendžarde.
- Filtre: sorto le conținutoski (video, audio, texturi, imagine, software, etree, date, web arhive, kolekcie), sortiripen (e randomeja), 24/48/96 rezultatura pe jekh sfin, čhib, intervalo le berešengo; "Ladžar buteder" (limita katar 10.000 rezultatura).
- Karta le detalenqiri: descriptia (ivrisardi ando simplo text), temi, kolekcie dad, o ginde 25 files e linkoja vaś download, jekh link "Putar pe archive.org".
- Preview ando frame (iframe `archive.org/embed/...`) vaś video, audio, texturi, software, etree; i maj bari imagine vaś sorto "imagine".
- **Čitači le pherde textosko (2.0.0):** vaś lila e OCR text sloji (`*_djvu.txt`), "Čit o pherdo text" ladžarel o text katar archive.org thaj sikavel les pe sekcie, e rodipeneja andre ando lil (bi te dikhel mare/cikne alava thaj diakritike, e fragmentenca thaj e phandle koloreja), bookmarkura thaj "kaj achilem" (automatikano pale-čhuvipen; lista "Čitiben (n)"). O progreso thaj o bookmarkura achen lokalo (`arhiva-ff-lectura-v1`). Limita: texturi dži ko 30 MB.
- Le favorite si garude lokalno ando browseri (localStorage, ključi `arhiva-ff-favorite-v1`), e JSON export/import.
- O palune 8 rodipena so lije šukar si sugerime ando čhuta le rodipnaski (lokalno, ando browseri; buton "Čhin o neve rodipena").
- Kana si greška ando rrjeta, ačhol jekh link "Probin o isto rodipen pe archive.org →" ko oficialo rodipen.
- Jekh sasto mesaži kana sal offline (bi nikaj zbilo rrjetako cerer); le favorite ačhen te si.
- Shortcuti: `/` bičhalel o fokus ko čhuta le rodipnaski.
- Interfejso ando romani čhib, anglikani, frenčitiki, italikani, spanjolitiki, portugalitiki, germanitiki, ungrika (`?lang=xx` vaj i čhib le browserosqi).
- Tastatura: kartele save šaj te lel fokus (Enter/Space), Esc phandel o prozoro, o fokus achol andro prozoro.
- **Filtri le licenceski (2.1.0):** alosar public domain/CC0 vaj jekh varianta CC (BY, BY-SA, BY-ND, BY-NC, BY-NC-SA, BY-NC-ND); i karta le detalenqiri sikavel i licenca phendi katar o uploaderi. Si i *phendi* licenca, na jekh kontrola.
- **Filtri le sortoski le medienge pe o ladžarde rezultatura (2.2.0):** tel o čhuta le rodipnaski, čipuri e ginenca (Sa, Text/Lila, Video, Audio…) sikaven vaj garuven e kartele so si dži akana pe ekrani, ando rodipena thaj ando favorite; **na kerel neve rodipena**. Filtrisarel numaj so si ladžardo (vaś buteder ćhiravav "Ladžar buteder"); o selektori "Sorto le conținutoski" opral vi akana phučel archive.org. O sortura na pendžarde sikavden pe lengo ujo alav. Texturi ando 8 čhiba (FR/IT/ES/PT/DE/HU ivrisarde mašinaça).
- **Wayback Machine, opcionalo (2.1.0):** jekh alag kutija dikhel te si jekh web adresa kopia ando Wayback Machine (jekh rodipen ko archive.org, numaj kana ćhiraves o buton) thaj del jekh link ko nejpašuno kopia vaj ko kalendari. I aplikacia vi akana na rodel ando conținut le web arhivengo.
- **Export le favoritengo (2.1.0):** pașo JSON, CSV (siguro kontra formule) thaj Markdown e linkenca.

## Ghid le userosko

1. Ćhiraves ando čhuta le rodipnaski jekh kolekcia (sar `prelinger`), jekh `@uploaderi`, jekh autori, vaj pastaves jekh link archive.org.
2. Alosar o režimo (Auto / Kolekcia / Uploaderi / Autori / Tema) thaj, te kames, e filtre.
3. Dab "Rode"; dab "Ladžar buteder" vaś i dojto sfin.
4. Dab jekh kartela vaś detali thaj preview; Esc phandel o prozoro.
5. Označin e favorite e ☆; "Export favorite" garuvel len ando JSON file, "Import favorite" ladžarel len pale.

## Privatnost thaj rrjeta

- Jekhto avrutno host so lel kontakto: `archive.org` (thaj lesko subdomene, e redirectenca). O rodipena, o metadate, o miniaturi, e imagine, o player ando frame thaj o downloadura si direktna rodipena ko Internet Archive: lel tiro IP, tiro browseri, so rodes thaj so putares, thaj šaj čhuvel cookie andro player. I aplikacia naj la peskero server, analitika vaj konto, ali "bi dikhipen" na šaj te garantisarel pe rig le Internet Archive; dikh lengi politika vaś privatnost.
- Lokalo garuvipen: i lista le favoritengi (minimalo metadate: identifikatori, titlu, sorto, autori, data; ključi `arhiva-ff-favorite-v1`) thaj o palune 8 rodipena (ključi `arhiva-ff-recente-v1`) ando `localStorage`, pe tiro aparato; ništo na bičhalela ko nisavo than. Čhines len e ćirdipnaça le favoritengo, e butonoça "Čhin o neve rodipena", vaj katar o datura le sajtosko. Te si o garuvipen phandlo, le favorite achen numaj ando memoria.
- Permisie le browserosqe: na mangel khanči.
- Sigurnost: o texturi lime katar archive.org sikavden pe sar text (na HTML); i descriptia ivrisarel pe e `DOMParser`; i politika CSP limitil i rrjeta numaj ko archive.org thaj ačhavel o script numaj pe hash (bi `unsafe-inline` vaś scripturi); o frame le preview-oski si les `sandbox`. O import le favoritengo si verificime.

## Limite thaj dikhipena

- O conținut si le Internet Archive thaj ole save upload kerde les; o avtorsko drepto si le sa le drepturenge. Dikh o zakonosko status sakone elementoski angl o pale-kerdipen.
- Te archive.org naj dostupno vaj limitil o rodipena, i aplikacia sikavel jekh mesaži le greškaki (o rodipena našen pal 20 sekunde).
- O preview ando frame ovel pe o player le Internet Archive thaj šaj te phandel les o browseri vaj o setingurja le cookienge; ando kava repozitorio na si probime e chaćipnaske rrjetaça.
- I limita le API-oski ćidel o rodipen ko ginde 10.000 rezultatura.
- O filtri le licenceski ažutil o than `licenseurl` **phendo katar o uploaderi** (na verificime, thaj but elementura ništo na phenen); o šablonura le rodipenenge džan palal o ghid le rodipnaske archive.org, ali **na si probime pe chaćo archive.org ando kava repozitorio**. I kontrola Wayback pharol pe `archive.org/wayback/available`, kaske browseroski (CORS) ćhiravipen si vi odoj na probime; te na mukhel, i aplikacia del jekh link ko kalendari web.archive.org.

## Lokalno / offline ćhiravipen

Ladžar `index.html` thaj putar les ando browseri. Na kerel bi internet (sa o datura aven katar archive.org).

## Licenca

MIT — dikh o file [LICENSE](LICENSE).

## Istoria / Changelog

### 2.2.0 — 2026-10-27
- Čipuri le sortoske le medienge opral o ladžarde rezultatura thaj o favorite (bi aver rodipen). Neve proba: `tests/v22.test.mjs` (13 kontrole).

### 2.1.0 — 2026-10-27
- Filtri le licenceski (public domain/CC0 thaj šov CC variante) thaj i phendi licenca ando kartela le detalenqiri.
- Opcionalo kontrola Wayback Machine vaś jekh web adresa (alag kutija; i aplikacia vi akana na rodel ando web arhive).
- Export le favoritengo sar CSV thaj Markdown (pașo JSON).
- Na kerdo: Wayback full-text/CDX rodipen (avral i phendi sfera); šablonura le licencenge/rodipenenge na probime pe chaćo archive.org.
- Sas dži akana: filtri le sortoske le medienge ("Sorto le conținutoski"). Neve proba: `tests/v21.test.mjs`.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: pherdyipen le čhuvipnaske thaj minimalo mištipen le textosko

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracie, arakhipen kontra clickjacking

### 1.2.1 — 2026-10-22
- O timeout katar 20 sekunde (AbortError) akana si čhido: jekh ivrisardo mesaži "naj answer ando vaxt" vaś jekh greška ando konsola.
- O rodipena si normalizime (kontrolo semne čhine, bešlipena ćidle, limita 200 semne) thaj e schemi javascript:/data:/vbscript: si čhide avri angl o bičhalipen ko archive.org.
- Mobilo: nisavo text tele katar 12 px thaj čhuvipnaske than minimum 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Backup thaj označipen le datengo (fff-kit).

### 1.0.0 — 2026-10-12
- I versia thaj i data le ultimone nevipaske sikavel pe ando aplikacia (footer, ando 7 čhiba).

### 11 oktombri 2026 (runda 7)
- Thodo: o text le footeroski (7 čhiba) phenelas kaj i aplikacia ništo na garuvel ando browseri, ali le favorite garuven pe ando `localStorage`.
- Neve: neve rodipena e sugestienca thaj čhinipen; jekh link ko oficialo rodipen archive.org kana nasul o rodipen (ivrisardo ando 7 čhiba).

### 11 oktombri 2026 (runda 6)
- Neve: le favorite garuven pe ando `localStorage`; jekh specialo mesaži ando 7 čhiba kana sal offline; o shortcuti `/` vaś rodipen.
- Sigurnost: CSP e `script-src` pe hash (bi `'unsafe-inline'` vaś scripturi).

### 11 oktombri 2026
- Thodo: o buton "Ladžar buteder" na sikavel pe buteder ando čučo than (o atribut hidden sas ivrisardo katar CSS).
- Thodo: o than "berš katar / berš dži" na si buteder čhinde pe jekh cikno ekrani (zuralo bari phandli, kanda pe nevo rig).
- Verificime: 0 prekršaja axe-core ko 1280 thaj 360 px, bi greški ando konsola.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rezumato

Jekh browseri andre ando jekh file, na oficialo, vaś o publike API le rodipnaske thaj le metadatenge le Internet Archive (8 čhiba ando interfejso): rodipen pe kolekcia, uploaderi, kerdo vaj tema, filtrisaripen, preview le elementurengo ando player andro, export le favoritengo sar JSON. Lel kontakto numaj e archive.org (so dikhel tiro IP thaj o rodipena); garuvel lokalno (localStorage) numaj i lista le favoritengi thaj naj les analitika. Naj instrumento vaś rodipen ando web arhive (Wayback). Licenca: MIT (dikh LICENSE).
