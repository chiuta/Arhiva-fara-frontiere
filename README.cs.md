# Arhiva fără frontiere — prohlížeč Internet Archive

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Poslední aktualizace:** 22. listopadu 2026

**Stav:** stabilní · **Offline:** pro jakékoli hledání nebo čtení potřebuje internet (data pocházejí z archive.org)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jediný soubor HTML pro vyhledávání a procházení sbírek, autorů a veřejných nahrávek na Internet Archive (archive.org) v 8 jazycích.

**Živě:** https://chiuta.github.io/Arhiva-fara-frontiere/

![Snímek obrazovky](screenshot.en.png)

*(Snímek obrazovky používá ukázková data simulovaná lokálně, nikoli skutečné výsledky z archive.org.)*

## Co to je

Neoficiální webový klient pro veřejné API Internet Archive: napíšete sbírku, nahrávatele, autora nebo téma (nebo vložíte odkaz tvaru `archive.org/details/...`) a výsledky uvidíte jako karty, s náhledem přímo v aplikaci, kde je to možné. S Internet Archive není nijak spojen. Není to nástroj pro vyhledávání ve webových archivech (Wayback Machine, Arquivo.pt atd.): dotazuje se pouze na `advancedsearch.php` a `metadata` na archive.org. Od verze 2.1.0 existuje jedna volitelná výjimka, jasně oddělená: tlačítko, které zjišťuje, zda *jedna webová adresa* má kopii ve Wayback Machine (`archive.org/wayback/available`); nevyhledává uvnitř webových archivů.

## Funkce

Ověřeno v kódu:
- Hledání podle sbírky, nahrávatele, autora, tématu nebo „Auto“ (sbírka NEBO nahrávatel NEBO autor); předpona `@` a odkazy `archive.org/details|metadata|download|embed/...` jsou rozpoznávány.
- Filtry: typ obsahu (video, audio, texty, obrázky, software, etree, data, webové archivy, sbírky), řazení (včetně náhodného), 24/48/96 výsledků na stránku, jazyk, rozsah let; „Načíst další“ (limit ~10 000 výsledků).
- Karta s podrobnostmi: popis (převedený na prostý text), témata, nadřazené sbírky, prvních 25 souborů s odkazem ke stažení, odkaz „Otevřít na archive.org“.
- Náhled v rámu (iframe `archive.org/embed/...`) pro video, audio, texty, software, etree; největší obrázek pro typ „obrázky“.
- **Čtečka plného textu (2.0.0):** u knih s textovou vrstvou OCR (`*_djvu.txt`) „Číst celý text“ načte text z archive.org a zobrazí jej po oddílech, s vyhledáváním v knize (bez ohledu na velikost písmen a diakritiku, s úryvky a zvýrazněním), záložkami a „kde jsem skončil“ (automatické pokračování; seznam „Čtení (n)“). Postup a záložky zůstávají lokálně (`arhiva-ff-lectura-v1`). Limit: texty do 30 MB.
- Oblíbené uložené lokálně v prohlížeči (localStorage, klíč `arhiva-ff-favorite-v1`), s exportem/importem JSON.
- Posledních 8 úspěšných hledání se nabízí v poli pro hledání (lokálně, v prohlížeči; tlačítko „Vymazat poslední hledání“).
- Při chybě sítě se zobrazí odkaz „Zkusit totéž hledání na archive.org →“ na oficiální vyhledávání.
- Jasná zpráva, když jste offline (bez zbytečného síťového požadavku); oblíbené zůstávají dostupné.
- Zkratka: `/` přesune fokus do pole pro hledání.
- Rozhraní v rumunštině, angličtině, francouzštině, italštině, španělštině, portugalštině, němčině, maďarštině (`?lang=xx` nebo jazyk prohlížeče).
- Klávesnice: karty, na které lze přesunout fokus (Enter/Space), Esc zavře okno, fokus zůstává uvnitř okna.
- **Filtr licence (2.1.0):** vyberte volné dílo/CC0 nebo variantu CC (BY, BY-SA, BY-ND, BY-NC, BY-NC-SA, BY-NC-ND); karta s podrobnostmi zobrazuje licenci uvedenou nahrávatelem. Je to licence *uvedená*, nikoli ověřená.
- **Filtr typu média na načtených výsledcích (2.2.0):** pod polem pro hledání čipy s počty (Vše, Text/Knihy, Video, Audio…) zobrazují nebo skrývají karty, které jsou již na obrazovce, ve výsledcích hledání i v oblíbených; **neodesílá žádný nový požadavek**. Filtruje jen to, co je načteno (pro další použijte „Načíst další“); výše uvedený výběr „Typ obsahu“ se stále dotazuje archive.org. Neznámé typy se zobrazují pod svým původním názvem. Texty v 8 jazycích (FR/IT/ES/PT/DE/HU strojově přeloženo).
- **Wayback Machine, volitelně (2.1.0):** samostatné pole zjišťuje, zda jedna webová adresa má kopii ve Wayback Machine (jeden požadavek na archive.org, pouze po stisknutí tlačítka) a odkazuje na nejbližší kopii nebo na kalendář. Aplikace stále nevyhledává v obsahu webových archivů.
- **Export oblíbených (2.1.0):** kromě JSON také CSV (bezpečné vůči vzorcům) a Markdown s odkazy.

## Uživatelská příručka

1. Do pole pro hledání napište sbírku (např. `prelinger`), `@nahrávatele`, autora, nebo vložte odkaz na archive.org.
2. Vyberte režim (Auto / Sbírka / Nahrávatel / Autor / Téma) a případně filtry.
3. Stiskněte „Hledat“; stisknutím „Načíst další“ získáte další stránku.
4. Stiskněte kartu pro podrobnosti a náhled; Esc zavře okno.
5. Oblíbené označujte pomocí ☆; „Exportovat oblíbené“ je uloží do souboru JSON, „Importovat oblíbené“ je znovu načte.

## Soukromí a síť

- Jediný externí hostitel, se kterým se komunikuje: `archive.org` (a jeho subdomény prostřednictvím přesměrování). Hledání, metadata, náhledy, obrázky, přehrávač v rámu a stahování jsou přímé požadavky na Internet Archive: ten obdrží vaši IP adresu, váš prohlížeč, co hledáte a co otevíráte, a v přehrávači může nastavovat cookies. Aplikace nemá vlastní server, analytiku ani účet, ale „žádné sledování“ nelze na straně Internet Archive zaručit; viz jejich zásady ochrany soukromí.
- Lokální úložiště: seznam oblíbených (minimální metadata: identifikátor, název, typ, autor, datum; klíč `arhiva-ff-favorite-v1`) a posledních 8 hledání (klíč `arhiva-ff-recente-v1`) v `localStorage`, na vašem zařízení; nic se nikam neodesílá. Smažete je vyprázdněním oblíbených, tlačítkem „Vymazat poslední hledání“ nebo z dat webu. Pokud je úložiště blokováno, oblíbené zůstanou pouze v paměti.
- Oprávnění prohlížeče: nežádá žádná.
- Zabezpečení: texty přijaté z archive.org se zobrazují jako text (ne jako HTML); popisy se převádějí pomocí `DOMParser`; politika CSP omezuje síť na archive.org a povoluje skript pouze podle hashe (bez `unsafe-inline` pro skripty); rám náhledu má `sandbox`. Import oblíbených je validován.

## Omezení a upozornění

- Obsah patří Internet Archive a těm, kdo jej nahráli; autorská práva náleží nositelům práv. Před dalším použitím ověřte právní status každé položky.
- Pokud je archive.org nedostupný nebo omezuje počet požadavků, aplikace zobrazí chybovou zprávu (požadavky vyprší po 20 sekundách).
- Náhled v rámu závisí na přehrávači Internet Archive a prohlížeč jej může zablokovat, stejně jako nastavení cookies; v tomto repozitáři nebyl testován se skutečnou sítí.
- Limit API omezuje hledání zhruba na prvních 10 000 výsledků.
- Filtr licence používá pole `licenseurl` **uvedené nahrávatelem** (neověřené, a mnoho položek neuvádí nic); vzory dotazů vycházejí z průvodce vyhledáváním archive.org, ale **nebyly v tomto repozitáři testovány proti skutečnému archive.org**. Kontrola Wayback se opírá o `archive.org/wayback/available`, jehož chování v prohlížeči (CORS) zde rovněž není testováno; při selhání aplikace nabídne odkaz na kalendář web.archive.org.

## Lokální použití / offline

Stáhněte `index.html` a otevřete jej v prohlížeči. Bez internetu nefunguje (všechna data pocházejí z archive.org).

## Licence

MIT — viz soubor [LICENSE](LICENSE).

## Historie / Seznam změn

### 2.2.0 — 2026-10-27
- Čipy typu média nad načtenými výsledky a oblíbenými (bez dalšího požadavku). Nový test: `tests/v22.test.mjs` (13 kontrol).

### 2.1.0 — 2026-10-27
- Filtr licence (volné dílo/CC0 a šest variant CC) a uvedená licence na kartě s podrobnostmi.
- Volitelná kontrola ve Wayback Machine pro jednu webovou adresu (samostatné pole; aplikace stále nevyhledává ve webových archivech).
- Export oblíbených jako CSV a Markdown (kromě JSON).
- Neprovedeno: fulltextové vyhledávání/CDX ve Wayback (mimo uvedený rozsah); vzory licencí/dotazů netestovány proti skutečnému archive.org.
- Již existuje: filtr typu média („Typ obsahu“). Nový test: `tests/v21.test.mjs`.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: dotykové cíle a minimální velikost textu

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu

### 1.2.1 — 2026-10-22
- Časový limit 20 sekund (AbortError) je nyní zachycen: přeložená zpráva „žádná odpověď včas“ místo chyby v konzoli.
- Dotazy jsou normalizovány (odstranění řídicích znaků, sloučení mezer, limit 200 znaků) a schémata javascript:/data:/vbscript: jsou odmítnuta dříve, než se cokoli odešle na archive.org.
- Mobilní zařízení: žádný text pod 12 px a dotykové cíle alespoň 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Záloha a označování dat (fff-kit).

### 1.0.0 — 2026-10-12
- Verze a datum poslední aktualizace se zobrazují v aplikaci (zápatí, v 7 jazycích).

### 11. října 2026 (kolo 7)
- Opraveno: text v zápatí (7 jazyků) tvrdil, že aplikace nic neukládá v prohlížeči, ačkoli oblíbené jsou uchovávány v `localStorage`.
- Nové: poslední hledání s návrhy a mazáním; odkaz na oficiální vyhledávání archive.org, když požadavek selže (přeloženo do 7 jazyků).

### 11. října 2026 (kolo 6)
- Nové: oblíbené jsou uchovávány v `localStorage`; vyhrazená zpráva v 7 jazycích, když jste offline; zkratka `/` pro hledání.
- Zabezpečení: CSP s `script-src` podle hashe (bez `'unsafe-inline'` pro skripty).

### 11. října 2026
- Opraveno: tlačítko „Načíst další“ se již nezobrazuje v prázdném stavu (atribut hidden byl přepsán CSS).
- Opraveno: pole „rok od / rok do“ se již na úzké obrazovce neořezávají (zvětšená šířka, zalomení na nový řádek).
- Ověřeno: 0 porušení axe-core při 1280 a 360 px, žádné chyby v konzoli.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí

Neoficiální prohlížeč v jediném souboru pro veřejná API Internet Archive pro vyhledávání a metadata (8 jazyků rozhraní): hledání podle sbírky, nahrávatele, tvůrce nebo tématu, filtrování, náhled položek ve vestavěném přehrávači, export oblíbených jako JSON. Komunikuje pouze s archive.org (který vidí vaši IP a dotazy); lokálně ukládá jen seznam oblíbených (localStorage) a nemá žádnou analytiku. Není to nástroj pro vyhledávání ve webových archivech (Wayback). Licence: MIT (viz LICENSE).
