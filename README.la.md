# Arhiva fără frontiere — inspector Internet Archive

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine retiaculo:** ad quamlibet quaestionem vel lectionem interrete opus est (data ex archive.org veniunt)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Unum fasciculum HTML ad quaerendum et percurrendum collectiones, auctores et publica onera in Internet Archive (archive.org), in 8 linguis.

**In vivo:** https://chiuta.github.io/Arhiva-fara-frontiere/

![Imago scaenae](screenshot.en.png)

*(Imago scaenae utitur datis exemplaribus localiter simulatis, non veris eventibus ex archive.org.)*

## Quid sit

Cliens interretialis non officialis pro API publica Internet Archive: collectionem, oneratorem, auctorem vel argumentum scribis (aut nexum `archive.org/details/...` inseris) et eventus ut tabellas vides, cum praevisione intra applicationem, ubi fieri potest. Cum Internet Archive coniunctus non est. Instrumentum ad archiva interretialia quaerenda non est (Wayback Machine, Arquivo.pt etc.): tantum `advancedsearch.php` et `metadata` archive.org interrogat. Ab versione 2.1.0 una exceptio optionalis, aperte seiuncta, adest: botulus qui quaerit num *una sola interretialis inscriptio* exemplar in Wayback Machine habeat (`archive.org/wayback/available`); intra archiva interretialia non quaerit.

## Facultates

In codice verificata:
- Quaestio per collectionem, oneratorem, auctorem, argumentum vel "Auto" (collectio VEL onerator VEL auctor); praefixum `@` et nexus `archive.org/details|metadata|download|embed/...` agnoscuntur.
- Filtra: genus contenti (video, audio, textus, imagines, programmata, etree, data, archiva interretialia, collectiones), ordinatio (etiam fortuita), 24/48/96 eventus per paginam, lingua, spatium annorum; "Plura onerare" (terminus circiter 10 000 eventuum).
- Tabella singularum rerum: descriptio (in textum simplicem conversa), argumenta, collectiones parentes, primi 25 fasciculi cum nexu ad deponendum, nexus "Aperire in archive.org".
- Praevisio in quadro (iframe `archive.org/embed/...`) pro video, audio, textibus, programmatibus, etree; maxima imago pro genere "imagines".
- **Lector textus integri (2.0.0):** pro libris cum strato textus OCR (`*_djvu.txt`), "Legere textum integrum" textum ex archive.org onerat et per sectiones ostendit, cum quaestione intra librum (sine discrimine litterarum maiorum/minorum et diacriticorum, cum fragmentis et illustratione), signaculis et "ubi destiti" (resumptio automatica; index "Lectio (n)"). Progressus et signacula localia manent (`arhiva-ff-lectura-v1`). Terminus: textus usque ad 30 MB.
- Dilecta localiter in inspectore servantur (localStorage, clavis `arhiva-ff-favorite-v1`), cum exportatione/importatione JSON.
- Ultimae 8 quaestiones prospere peractae in capsa quaestionis suggeruntur (localiter, in inspectore; botulus "Purgare quaestiones recentes").
- In errore retis nexus "Eandem quaestionem in archive.org temptare →" ad quaestionem officialem apparet.
- Nuntius clarus cum sine retiaculo es (nulla rogatio retis supervacua); dilecta praesto manent.
- Compendium: `/` focum ad capsam quaestionis movet.
- Interfacies Romanice, Anglice, Gallice, Italice, Hispanice, Lusitanice, Germanice, Hungarice (`?lang=xx` vel lingua inspectoris).
- Tabulae claves: tabellae focum accipere possunt (Enter/Space), Esc fenestram claudit, focus in fenestra tenetur.
- **Filtrum licentiae (2.1.0):** elige dominium publicum/CC0 vel variantem CC (BY, BY-SA, BY-ND, BY-NC, BY-NC-SA, BY-NC-ND); tabella licentiam ab oneratore professam ostendit. Est licentia *professa*, non verificatio.
- **Filtrum generis medii in eventibus oneratis (2.2.0):** sub capsa quaestionis, orbiculi cum numeris (Omnia, Textus/Libri, Video, Audio…) tabellas iam in tabula visibiles ostendunt vel celant, in eventibus quaestionis et in dilectis; **nullam novam rogationem** facit. Id tantum quod oneratum est filtrat (ad plura "Plura onerare" adhibe); selector "Genus contenti" supra archive.org adhuc interrogat. Genera ignota suo nomine crudo ostenduntur. Textus in 8 linguis (FR/IT/ES/PT/DE/HU machina translati).
- **Wayback Machine, optionale (2.1.0):** capsa separata inspicit num una interretialis inscriptio exemplar in Wayback Machine habeat (una rogatio ad archive.org, tantum pressione botuli) et ad proximum exemplar vel ad kalendarium nectit. Applicatio contenta archivorum interretialium adhuc non quaerit.
- **Exportatio dilectorum (2.1.0):** praeter JSON, CSV (formulis tutum) et Markdown cum nexibus.

## Instructio usus

1. In capsam quaestionis collectionem (e.g. `prelinger`), `@oneratorem`, auctorem scribe, vel nexum archive.org insere.
2. Modum elige (Auto / Collectio / Onerator / Auctor / Argumentum) et, si vis, filtra.
3. Preme "Quaerere"; preme "Plura onerare" pro pagina sequenti.
4. Preme tabellam pro singulis et praevisione; Esc fenestram claudit.
5. Dilecta nota per ☆; "Exportare dilecta" ea in fasciculum JSON servat, "Importare dilecta" rursus onerat.

## Secretum et rete

- Unus exterior hospes contactus: `archive.org` (et subdomini eius, per redirectiones). Quaestiones, metadata, miniaturae, imagines, ludius in quadro et depositiones sunt rogationes directae ad Internet Archive: is tuam inscriptionem IP, tuum inspectorem, quid quaeras et quid aperias accipit, et crustula intra ludium ponere potest. Applicatio servitorem proprium, analytica nulla, rationem nullam habet, sed "sine vestigatione" ex parte Internet Archive praestari non potest; vide eorum consilium de secreto.
- Repositio localis: index dilectorum (metadata minima: identificator, titulus, genus, auctor, dies; clavis `arhiva-ff-favorite-v1`) et ultimae 8 quaestiones (clavis `arhiva-ff-recente-v1`) in `localStorage`, in instrumento tuo; nihil usquam mittitur. Ea deles dilecta exinaniendo, botulo "Purgare quaestiones recentes", vel ex datis situs. Si repositio impeditur, dilecta tantum in memoria manent.
- Permissiones inspectoris: nullam petit.
- Securitas: textus ex archive.org accepti ut textus (non HTML) ostenduntur; descriptiones per `DOMParser` convertuntur; consilium CSP rete ad archive.org limitat et scriptum tantum per hash permittit (sine `unsafe-inline` pro scriptis); quadrum praevisionis `sandbox` habet. Importatio dilectorum validatur.

## Termini et monita

- Contentum ad Internet Archive et ad eos qui oneraverunt pertinet; ius auctoris ad titulares iuris pertinet. Statum legalem cuiusque rei ante reutendum inspice.
- Si archive.org praesto non est aut rogationes limitat, applicatio nuntium erroris ostendit (rogationes post 20 secunda exspirant).
- Praevisio in quadro a ludio Internet Archive pendet et ab inspectore vel ab optionibus crustulorum impediri potest; in hoc repositorio cum rete reali non est probata.
- Terminus API quaestionem ad circiter primos 10 000 eventus limitat.
- Filtrum licentiae campo `licenseurl` **ab oneratore professo** utitur (non verificato, et multae res nihil profitentur); formae quaestionum ductum quaerendi archive.org sequuntur, sed **cum vero archive.org in hoc repositorio non sunt probatae**. Inspectio Wayback in `archive.org/wayback/available` nititur, cuius mores in inspectore (CORS) hic quoque non sunt probati; in defectu applicatio nexum ad kalendarium web.archive.org praebet.

## Usus localis / sine retiaculo

Deponere `index.html` et in inspectore aperire. Sine interrete non operatur (omnia data ex archive.org veniunt).

## Licentia

MIT — vide fasciculum [LICENSE](LICENSE).

## Historia / Index mutationum

### 2.2.0 — 2026-10-27
- Orbiculi generis medii super eventus oneratos et dilecta (sine rogatione addita). Novum experimentum: `tests/v22.test.mjs` (13 inspectiones).

### 2.1.0 — 2026-10-27
- Filtrum licentiae (dominium publicum/CC0 et sex variantes CC) et licentia professa in tabella singularum.
- Inspectio optionalis Wayback Machine pro una interretiali inscriptione (capsa separata; applicatio archiva interretialia adhuc non quaerit).
- Exportatio dilectorum ut CSV et Markdown (praeter JSON).
- Non factum: quaestio Wayback textus integri/CDX (extra propositum scopum); formae licentiae/quaestionum cum vero archive.org non probatae.
- Iam aderat: filtrum generis medii ("Genus contenti"). Novum experimentum: `tests/v21.test.mjs`.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: areae tactus et magnitudo textus minima

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking

### 1.2.1 — 2026-10-22
- Terminus 20 secundorum (AbortError) nunc capitur: nuntius translatus "nullum responsum tempore" pro errore in consola.
- Quaestiones normalizantur (signa regendi removentur, spatia contrahuntur, terminus 200 signorum) et schemata javascript:/data:/vbscript: repudiantur antequam quicquam ad archive.org mittatur.
- Mobile: nullus textus infra 12 px et areae tactus saltem 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Exemplar subsidiarium et notatio datorum (fff-kit).

### 1.0.0 — 2026-10-12
- Versio et dies ultimae renovationis in applicatione ostenduntur (in pede, in 7 linguis).

### 11 Octobris 2026 (circuitus 7)
- Correctum: textus in pede (7 linguae) dicebat applicationem nihil in inspectore servare, quamquam dilecta in `localStorage` servantur.
- Novum: quaestiones recentes cum suggestionibus et purgatione; nexus ad quaestionem officialem archive.org cum rogatio deficit (translatus in 7 linguas).

### 11 Octobris 2026 (circuitus 6)
- Novum: dilecta in `localStorage` servantur; nuntius proprius in 7 linguis cum sine retiaculo es; compendium `/` pro quaestione.
- Securitas: CSP cum `script-src` in hash fundato (sine `'unsafe-inline'` pro scriptis).

### 11 Octobris 2026
- Correctum: botulus "Plura onerare" in statu vacuo iam non apparet (attributum hidden a CSS superabatur).
- Correctum: campi "annus ab / annus ad" in tabula angusta iam non truncantur (latitudo aucta, transitus in novam lineam).
- Verificatum: 0 violationes axe-core ad 1280 et 360 px, nullus error in consola.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium

Inspector in uno fasciculo, non officialis, pro API publicis quaestionis et metadatorum Internet Archive (8 linguae interfaciei): quaestio per collectionem, oneratorem, creatorem vel argumentum, filtratio, praevisio rerum in ludio inserto, exportatio dilectorum ut JSON. Solum archive.org contactat (qui tuam IP et quaestiones videt); solum indicem dilectorum localiter servat (localStorage) et analytica non habet. Instrumentum ad archiva interretialia (Wayback) quaerenda non est. Licentia: MIT (vide LICENSE).
