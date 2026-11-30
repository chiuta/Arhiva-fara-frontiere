# Arhiva fără frontiere — foliumilo de Internet Archive

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** bezonas interreton por ĉiu serĉo aŭ legado (la datumoj venas de archive.org)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Unu sola HTML-dosiero por serĉi kaj foliumi kolektojn, aŭtorojn kaj publikajn alŝutojn en Internet Archive (archive.org), en 8 lingvoj.

**Vive:** https://chiuta.github.io/Arhiva-fara-frontiere/

![Ekrankopio](screenshot.en.png)

*(La ekrankopio uzas specimenajn datumojn simulitajn loke, ne realajn rezultojn de archive.org.)*

## Kio ĝi estas

Neoficiala retkliento por la publika API de Internet Archive: vi tajpas kolekton, alŝutinton, aŭtoron aŭ temon (aŭ algluas ligilon `archive.org/details/...`) kaj vidas la rezultojn kiel kartojn, kun antaŭrigardo ene de la aplikaĵo kiam eblas. Ĝi ne estas ligita kun Internet Archive. Ĝi ne estas ilo por serĉi en retarkivoj (Wayback Machine, Arquivo.pt ktp.): ĝi demandas nur `advancedsearch.php` kaj `metadata` de archive.org. Ekde 2.1.0 ekzistas unu nedeviga escepto, klare aparta: butono, kiu demandas ĉu *unu sola retadreso* havas kopion en la Wayback Machine (`archive.org/wayback/available`); ĝi ne serĉas ene de retarkivoj.

## Funkcioj

Kontrolita en la kodo:
- Serĉo laŭ kolekto, alŝutinto, aŭtoro, temo aŭ "Auto" (kolekto AŬ alŝutinto AŬ aŭtoro); la prefikso `@` kaj la ligiloj `archive.org/details|metadata|download|embed/...` estas rekonataj.
- Filtriloj: enhavtipo (video, aŭdio, tekstoj, bildoj, programaro, etree, datumoj, retarkivoj, kolektoj), ordigo (inkluzive de hazarda), 24/48/96 rezultoj por paĝo, lingvo, jara intervalo; "Ŝargi pli" (limo de ĉirkaŭ 10 000 rezultoj).
- Detala karto: priskribo (konvertita al simpla teksto), temoj, patraj kolektoj, la unuaj 25 dosieroj kun elŝuta ligilo, ligilo "Malfermi en archive.org".
- Enkadrigita antaŭrigardo (iframe `archive.org/embed/...`) por video, aŭdio, tekstoj, programaro, etree; la plej granda bildo por la tipo "bildoj".
- **Legilo de plena teksto (2.0.0):** por libroj kun OCR-teksta tavolo (`*_djvu.txt`), "Legi la plenan tekston" ŝargas la tekston de archive.org kaj montras ĝin laŭ sekcioj, kun serĉo en la libro (sen distingo de majuskloj/minuskloj kaj diakritaj signoj, kun eltiraĵoj kaj emfazo), legosignoj kaj "kie mi haltis" (aŭtomata daŭrigo; listo "Legado (n)"). Progreso kaj legosignoj restas lokaj (`arhiva-ff-lectura-v1`). Limo: tekstoj ĝis 30 MB.
- Favoratoj konservitaj loke en la retumilo (localStorage, ŝlosilo `arhiva-ff-favorite-v1`), kun eksporto/importo de JSON.
- La lastaj 8 sukcesaj serĉoj estas sugestataj en la serĉkesto (loke, en la retumilo; butono "Forigi lastajn serĉojn").
- Ĉe reta eraro aperas ligilo "Provu la saman serĉon en archive.org →" al la oficiala serĉo.
- Klara mesaĝo kiam vi estas senrete (sen senutila reta peto); la favoratoj restas disponeblaj.
- Fulmklavo: `/` movas la fokuson al la serĉkesto.
- Interfaco en la rumana, angla, franca, itala, hispana, portugala, germana, hungara (`?lang=xx` aŭ la lingvo de la retumilo).
- Klavaro: fokuseblaj kartoj (Enter/Space), Esc fermas la fenestron, la fokuso restas kaptita en la fenestro.
- **Licenca filtrilo (2.1.0):** elektu publikan havaĵon/CC0 aŭ CC-varianton (BY, BY-SA, BY-ND, BY-NC, BY-NC-SA, BY-NC-ND); la detala karto montras la licencon deklaritan de la alŝutinto. Temas pri la *deklarita* licenco, ne pri kontrolo.
- **Filtrilo de aŭdvidtipo sur la ŝargitaj rezultoj (2.2.0):** sub la serĉkesto, pecoj kun nombriloj (Ĉio, Teksto/Libroj, Video, Aŭdio…) montras aŭ kaŝas la kartojn jam videblajn, en serĉrezultoj kaj en favoratoj; ĝi faras **neniun novan peton**. Ĝi filtras nur tion, kio estas ŝargita (uzu "Ŝargi pli" por pli); la elektilo "Enhavtipo" supre daŭre demandas archive.org. Nekonataj tipoj montriĝas per sia kruda nomo. Tekstoj en 8 lingvoj (FR/IT/ES/PT/DE/HU maŝine tradukitaj).
- **Wayback Machine, nedevige (2.1.0):** aparta skatolo kontrolas ĉu unu retadreso havas kopion en la Wayback Machine (unu peto al archive.org, nur per premo de la butono) kaj ligas al la plej proksima kopio aŭ al la kalendaro. La aplikaĵo ankoraŭ ne serĉas en la enhavo de retarkivoj.
- **Eksporto de favoratoj (2.1.0):** krom JSON, CSV (sendanĝera pri formuloj) kaj Markdown kun ligiloj.

## Uzogvidilo

1. Tajpu en la serĉkesto kolekton (ekz. `prelinger`), `@alŝutinton`, aŭtoron, aŭ algluu ligilon de archive.org.
2. Elektu la reĝimon (Auto / Kolekto / Alŝutinto / Aŭtoro / Temo) kaj, laŭvole, la filtrilojn.
3. Premu "Serĉi"; premu "Ŝargi pli" por la sekva paĝo.
4. Premu karton por detaloj kaj antaŭrigardo; Esc fermas la fenestron.
5. Markku favoratojn per ☆; "Eksporti favoratojn" konservas ilin en JSON-dosiero, "Importi favoratojn" reŝargas ilin.

## Privateco kaj reto

- La sola kontaktata ekstera gastiganto: `archive.org` (kaj ĝiaj subdomajnoj, per alidirektoj). Serĉoj, metadatumoj, bildetoj, bildoj, la enkadrigita ludilo kaj elŝutoj estas rektaj petoj al Internet Archive: ĝi ricevas vian IP-adreson, vian retumilon, kion vi serĉas kaj kion vi malfermas, kaj povas meti kuketojn ene de la ludilo. La aplikaĵo havas neniun propran servilon, neniun analizilon kaj neniun konton, sed "sen spurado" ne povas esti garantiita flanke de Internet Archive; vidu ilian privatecan politikon.
- Loka konservado: la listo de favoratoj (minimumaj metadatumoj: identigilo, titolo, tipo, aŭtoro, dato; ŝlosilo `arhiva-ff-favorite-v1`) kaj la lastaj 8 serĉoj (ŝlosilo `arhiva-ff-recente-v1`) en `localStorage`, en via aparato; nenio estas sendata ien. Vi forigas ilin malplenigante la favoratojn, per la butono "Forigi lastajn serĉojn" aŭ el la retejaj datumoj. Se la konservado estas blokita, la favoratoj restas nur en memoro.
- Permesoj de la retumilo: ĝi petas neniun.
- Sekureco: tekstoj ricevitaj de archive.org montriĝas kiel teksto (ne HTML); priskriboj estas konvertataj per `DOMParser`; la CSP-politiko limigas la reton al archive.org kaj permesas la skripton nur per haketo (sen `unsafe-inline` por skriptoj); la antaŭrigarda kadro havas `sandbox`. La importo de favoratoj estas validigata.

## Limoj kaj avertoj

- La enhavo apartenas al Internet Archive kaj al tiuj, kiuj alŝutis ĝin; la kopirajto apartenas al la rajtuloj. Kontrolu la juran staton de ĉiu ero antaŭ reuzo.
- Se archive.org ne disponeblas aŭ limigas la petojn, la aplikaĵo montras erarmesaĝon (petoj eksvalidiĝas post 20 sekundoj).
- La enkadrigita antaŭrigardo dependas de la ludilo de Internet Archive kaj povas esti blokita de la retumilo aŭ de la kuketaj agordoj; ĝi ne estis provita en ĉi tiu deponejo per reala reto.
- La limo de la API limigas la serĉon al proksimume la unuaj 10 000 rezultoj.
- La licenca filtrilo uzas la kampon `licenseurl` **deklaritan de la alŝutinto** (nekontrolita, kaj multaj eroj deklaras nenion); la demandmodeloj sekvas la serĉgvidilon de archive.org, sed **ne estis provitaj kontraŭ la reala archive.org en ĉi tiu deponejo**. La Wayback-kontrolo baziĝas sur `archive.org/wayback/available`, kies konduto en retumilo (CORS) ankaŭ ne estas provita ĉi tie; ĉe malsukceso la aplikaĵo proponas la kalendaran ligilon de web.archive.org.

## Loka / senreta uzo

Elŝutu `index.html` kaj malfermu ĝin en retumilo. Ĝi ne funkcias sen interreto (ĉiuj datumoj venas de archive.org).

## Licenco

MIT — vidu la dosieron [LICENSE](LICENSE).

## Historio / Ŝanĝoprotokolo

### 2.2.0 — 2026-10-27
- Pecoj de aŭdvidtipo super la ŝargitaj rezultoj kaj favoratoj (sen plia peto). Nova testo: `tests/v22.test.mjs` (13 kontroloj).

### 2.1.0 — 2026-10-27
- Licenca filtrilo (publika havaĵo/CC0 kaj ses CC-variantoj) kaj la deklarita licenco en la detala karto.
- Nedevige kontrolo en la Wayback Machine por unu retadreso (aparta skatolo; la aplikaĵo ankoraŭ ne serĉas en retarkivoj).
- Eksporto de favoratoj kiel CSV kaj Markdown (krom JSON).
- Ne farita: plentekstan/CDX-serĉon en Wayback (ekster la deklarita amplekso); licencaj/demandaj modeloj ne provitaj kontraŭ la reala archive.org.
- Jam ekzistis: la filtrilo de aŭdvidtipo ("Enhavtipo"). Nova testo: `tests/v21.test.mjs`.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grandeco

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking

### 1.2.1 — 2026-10-22
- La 20-sekunda templimo (AbortError) nun estas kaptata: tradukita mesaĝo "neniu respondo en tempo" anstataŭ eraro en la konzolo.
- Demandoj estas normaligataj (kontrolaj signoj forigitaj, spacoj kunigitaj, limo de 200 signoj) kaj la skemoj javascript:/data:/vbscript: estas malakceptataj antaŭ ol io estas sendita al archive.org.
- Poŝtelefono: neniu teksto sub 12 px kaj tuŝcelaj areoj de almenaŭ 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Sekurkopio kaj etikedado de datumoj (fff-kit).

### 1.0.0 — 2026-10-12
- La versio kaj la dato de la lasta ĝisdatigo montriĝas en la aplikaĵo (piedo, en 7 lingvoj).

### 11-a de oktobro 2026 (rondo 7)
- Riparita: la teksto en la piedo (7 lingvoj) diris, ke la aplikaĵo konservas nenion en la retumilo, kvankam la favoratoj estas konservataj en `localStorage`.
- Nova: lastaj serĉoj kun sugestoj kaj forigo; ligilo al la oficiala serĉo de archive.org kiam la peto malsukcesas (tradukita en 7 lingvojn).

### 11-a de oktobro 2026 (rondo 6)
- Nova: favoratoj konserviĝas en `localStorage`; dediĉita mesaĝo en 7 lingvoj kiam vi estas senrete; la fulmklavo `/` por serĉo.
- Sekureco: CSP kun `script-src` bazita sur haketo (sen `'unsafe-inline'` por skriptoj).

### 11-a de oktobro 2026
- Riparita: la butono "Ŝargi pli" ne plu aperas en la malplena stato (la atributo hidden estis superregata de CSS).
- Riparita: la kampoj "jaro de / jaro ĝis" ne plu tranĉiĝas sur mallarĝa ekrano (larĝo pligrandigita, ŝanĝo al nova linio).
- Kontrolita: 0 malobservoj de axe-core ĉe 1280 kaj 360 px, neniuj eraroj en la konzolo.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo

Unudosiera, neoficiala foliumilo por la publikaj serĉaj kaj metadatumaj API-oj de Internet Archive (8 interfacaj lingvoj): serĉo laŭ kolekto, alŝutinto, kreinto aŭ temo, filtrado, antaŭrigardo de eroj en enkonstruita ludilo, eksporto de favoratoj kiel JSON. Ĝi kontaktas nur archive.org (kiu vidas vian IP-adreson kaj demandojn); ĝi konservas loke nur vian liston de favoratoj (localStorage) kaj havas neniun analizilon. Ĝi ne estas ilo por serĉi en retarkivoj (Wayback). Licenco: MIT (vidu LICENSE).
