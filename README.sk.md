# Arhiva fără frontiere — prehliadač Internet Archive

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 22. novembra 2026

**Stav:** stabilná · **Offline:** na akékoľvek vyhľadávanie alebo čítanie je potrebný internet (údaje pochádzajú z archive.org)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jeden súbor HTML na vyhľadávanie a prehliadanie zbierok, autorov a verejných nahrávok v Internet Archive (archive.org) v 8 jazykoch.

**Naživo:** https://chiuta.github.io/Arhiva-fara-frontiere/

![Snímka obrazovky](screenshot.en.png)

*(Snímka obrazovky používa ukážkové údaje simulované lokálne, nie skutočné výsledky z archive.org.)*

## Čo to je

Neoficiálny webový klient pre verejné API Internet Archive: zadáte zbierku, nahrávateľa, autora alebo tému (alebo vložíte odkaz `archive.org/details/...`) a výsledky uvidíte ako karty, s náhľadom v aplikácii, ak je to možné. Nie je prepojený s Internet Archive. Nie je to nástroj na vyhľadávanie vo webových archívoch (Wayback Machine, Arquivo.pt atď.): dopytuje iba `advancedsearch.php` a `metadata` na archive.org. Od verzie 2.1.0 existuje jedna voliteľná, jasne oddelená výnimka: tlačidlo, ktoré sa pýta, či má *jedna webová adresa* kópiu vo Wayback Machine (`archive.org/wayback/available`); nevyhľadáva vo webových archívoch.

## Funkcie

Overené v kóde:
- Vyhľadávanie podľa zbierky, nahrávateľa, autora, témy alebo „Auto" (zbierka ALEBO nahrávateľ ALEBO autor); predpona `@` a odkazy `archive.org/details|metadata|download|embed/...` sa rozpoznávajú.
- Filtre: typ obsahu (video, audio, texty, obrázky, softvér, etree, dáta, webové archívy, zbierky), zoradenie (vrátane náhodného), 24/48/96 výsledkov na stranu, jazyk, rozsah rokov; „Načítať ďalšie" (strop približne 10 000 výsledkov).
- Karta podrobností: opis (prevedený na čistý text), témy, nadradené zbierky, prvých 25 súborov s odkazom na stiahnutie, odkaz „Otvoriť na archive.org".
- Náhľad v ráme (iframe `archive.org/embed/...`) pre video, audio, texty, softvér, etree; najväčší obrázok pre typ „obrázky".
- **Čítačka celého textu (2.0.0):** pri knihách s vrstvou textu OCR (`*_djvu.txt`) „Čítať celý text" načíta text z archive.org a zobrazí ho po oddieloch, s vyhľadávaním v knihe (bez rozlišovania veľkých a malých písmen a diakritiky, s úryvkami a zvýraznením), záložkami a „kde som skončil" (automatické pokračovanie; zoznam „Čítanie (n)"). Postup a záložky zostávajú lokálne (`arhiva-ff-lectura-v1`). Obmedzenie: texty do 30 MB.
- Obľúbené sa ukladajú lokálne v prehliadači (localStorage, kľúč `arhiva-ff-favorite-v1`), s exportom/importom JSON.
- Posledných 8 úspešných vyhľadávaní sa ponúka v poli vyhľadávania (lokálne, v prehliadači; tlačidlo „Vymazať nedávne vyhľadávania").
- Pri chybe siete sa objaví odkaz „Skúsiť rovnaké vyhľadávanie na archive.org →" na oficiálne vyhľadávanie.
- Jasná správa, keď ste offline (bez zbytočnej sieťovej požiadavky); obľúbené zostávajú dostupné.
- Skratka: `/` presunie zameranie do poľa vyhľadávania.
- Rozhranie v rumunčine, angličtine, francúzštine, taliančine, španielčine, portugalčine, nemčine, maďarčine (`?lang=xx` alebo jazyk prehliadača).
- Klávesnica: karty so zameraním (Enter/Medzerník), Esc zatvorí okno, zameranie zostáva v okne.
- **Filter licencií (2.1.0):** vyberte verejnú doménu/CC0 alebo variant CC (BY, BY-SA, BY-ND, BY-NC, BY-NC-SA, BY-NC-ND); karta podrobností zobrazí licenciu, ktorú uviedol nahrávateľ. Ide o *uvedenú* licenciu, nie o overenie.
- **Filter typu média na načítaných výsledkoch (2.2.0):** pod poľom vyhľadávania čipy s počtami (Všetko, Text/Knihy, Video, Audio…) zobrazujú alebo skrývajú karty, ktoré už sú na obrazovke, vo výsledkoch vyhľadávania aj v obľúbených; **nevytvára žiadnu novú požiadavku**. Filtruje iba to, čo je načítané (pre viac použite „Načítať ďalšie"); selektor „Typ obsahu" vyššie stále dopytuje archive.org. Neznáme typy sa zobrazujú pod svojím pôvodným názvom. Texty v 8 jazykoch (FR/IT/ES/PT/DE/HU strojovo preložené).
- **Wayback Machine, voliteľne (2.1.0):** samostatné pole overí, či má jedna webová adresa kópiu vo Wayback Machine (jedna požiadavka na archive.org, iba po stlačení tlačidla) a odkáže na najbližšiu kópiu alebo na kalendár. Aplikácia stále nevyhľadáva v obsahu webových archívov.
- **Export obľúbených (2.1.0):** okrem JSON aj CSV (bezpečné voči vzorcom) a Markdown s odkazmi.

## Používateľská príručka

1. Do poľa vyhľadávania zadajte zbierku (napr. `prelinger`), `@nahrávateľa`, autora alebo vložte odkaz archive.org.
2. Vyberte režim (Auto / Zbierka / Nahrávateľ / Autor / Téma) a podľa potreby filtre.
3. Stlačte „Hľadať"; pre ďalšiu stranu stlačte „Načítať ďalšie".
4. Stlačte kartu pre podrobnosti a náhľad; Esc zatvorí okno.
5. Obľúbené označte pomocou ☆; „Exportovať obľúbené" ich uloží do súboru JSON, „Importovať obľúbené" ich znova načíta.

## Súkromie a sieť

- Jediný externý hostiteľ, s ktorým sa komunikuje: `archive.org` (a jeho subdomény cez presmerovania). Vyhľadávania, metadáta, miniatúry, obrázky, prehrávač v ráme a stiahnutia sú priame požiadavky na Internet Archive: dostáva vašu IP adresu, váš prehliadač, čo hľadáte a čo otvárate, a v rámci prehrávača môže nastavovať súbory cookie. Aplikácia nemá vlastný server, analytiku ani účet, ale „žiadne sledovanie" nemožno zaručiť na strane Internet Archive; pozrite si ich zásady ochrany súkromia.
- Lokálne úložisko: zoznam obľúbených (minimálne metadáta: identifikátor, názov, typ, autor, dátum; kľúč `arhiva-ff-favorite-v1`) a posledných 8 vyhľadávaní (kľúč `arhiva-ff-recente-v1`) v `localStorage`, na vašom zariadení; nič sa nikam neposiela. Vymažete ich vyprázdnením obľúbených, tlačidlom „Vymazať nedávne vyhľadávania" alebo z údajov stránky. Ak je úložisko zablokované, obľúbené zostanú iba v pamäti.
- Povolenia prehliadača: nežiada žiadne.
- Bezpečnosť: texty prijaté z archive.org sa zobrazujú ako text (nie HTML); opisy sa prevádzajú pomocou `DOMParser`; politika CSP obmedzuje sieť na archive.org a skript povoľuje iba podľa hashu (bez `unsafe-inline` pre skripty); rám náhľadu má `sandbox`. Import obľúbených sa overuje.

## Obmedzenia a upozornenia

- Obsah patrí Internet Archive a tým, ktorí ho nahrali; autorské práva patria nositeľom práv. Pred opätovným použitím skontrolujte právny stav každej položky.
- Ak je archive.org nedostupný alebo obmedzuje počet požiadaviek, aplikácia zobrazí chybové hlásenie (požiadavky vyprší po 20 sekundách).
- Náhľad v ráme závisí od prehrávača Internet Archive a môže ho zablokovať prehliadač alebo nastavenia súborov cookie; v tomto repozitári nebol testovaný so skutočnou sieťou.
- Strop API obmedzuje vyhľadávanie zhruba na prvých 10 000 výsledkov.
- Filter licencií používa pole `licenseurl` **uvedené nahrávateľom** (neoverené a mnohé položky neuvádzajú nič); vzory dopytov sa riadia príručkou vyhľadávania archive.org, ale **v tomto repozitári neboli otestované proti skutočnému archive.org**. Kontrola Wayback sa opiera o `archive.org/wayback/available`, ktorého správanie v prehliadači (CORS) tu tiež nebolo testované; pri zlyhaní aplikácia ponúkne odkaz na kalendár web.archive.org.

## Lokálne / offline použitie

Stiahnite si `index.html` a otvorte ho v prehliadači. Bez internetu nefunguje (všetky údaje pochádzajú z archive.org).

## Licencia

MIT — pozri súbor [LICENSE](LICENSE).

## História / Zoznam zmien

### 2.2.0 — 2026-10-27
- Čipy typu média nad načítanými výsledkami a obľúbenými (bez ďalšej požiadavky). Nový test: `tests/v22.test.mjs` (13 kontrol).

### 2.1.0 — 2026-10-27
- Filter licencií (verejná doména/CC0 a šesť variantov CC) a uvedená licencia na karte podrobností.
- Voliteľná kontrola Wayback Machine pre jednu webovú adresu (samostatné pole; aplikácia stále nevyhľadáva vo webových archívoch).
- Export obľúbených ako CSV a Markdown (okrem JSON).
- Nerealizované: fulltextové vyhľadávanie Wayback/CDX (mimo uvedeného rozsahu); vzory licencií/dopytov neboli otestované proti skutočnému archive.org.
- Už existovalo: filter typu média („Typ obsahu"). Nový test: `tests/v21.test.mjs`.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu

### 1.2.1 — 2026-10-22
- 20-sekundový časový limit (AbortError) sa teraz zachytáva: preložená správa „žiadna odpoveď v čase" namiesto chyby v konzole.
- Dopyty sa normalizujú (riadiace znaky sa odstraňujú, medzery sa zlučujú, limit 200 znakov) a schémy javascript:/data:/vbscript: sa odmietnu skôr, než sa čokoľvek odošle na archive.org.
- Mobil: žiadny text pod 12 px a dotykové plochy aspoň 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Záloha a označovanie údajov (fff-kit).

### 1.0.0 — 2026-10-12
- Verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (pätička, v 7 jazykoch).

### 11. októbra 2026 (kolo 7)
- Opravené: text v pätičke (7 jazykov) tvrdil, že aplikácia nič neukladá v prehliadači, hoci obľúbené sa uchovávajú v `localStorage`.
- Nové: nedávne vyhľadávania s návrhmi a vymazaním; odkaz na oficiálne vyhľadávanie archive.org pri zlyhaní požiadavky (preložené do 7 jazykov).

### 11. októbra 2026 (kolo 6)
- Nové: obľúbené sa uchovávajú v `localStorage`; osobitná správa v 7 jazykoch, keď ste offline; skratka `/` pre vyhľadávanie.
- Bezpečnosť: CSP s `script-src` založeným na hashi (bez `'unsafe-inline'` pre skripty).

### 11. októbra 2026
- Opravené: tlačidlo „Načítať ďalšie" sa už nezobrazuje v prázdnom stave (atribút hidden bol prepísaný CSS).
- Opravené: polia „rok od / rok do" sa už na úzkej obrazovke neorezávajú (šírka zväčšená, zalomenie na nový riadok).
- Overené: 0 porušení axe-core pri 1280 a 360 px, žiadne chyby v konzole.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

Jednosúborový, neoficiálny prehliadač verejných API vyhľadávania a metadát Internet Archive (8 jazykov rozhrania): vyhľadávanie podľa zbierky, nahrávateľa, tvorcu alebo témy, filtrovanie, náhľad položiek vo vstavanom prehrávači, export obľúbených ako JSON. Komunikuje iba s archive.org (ktorý vidí vašu IP adresu a dopyty); lokálne (localStorage) ukladá iba váš zoznam obľúbených a nemá analytiku. Nie je to nástroj na vyhľadávanie vo webových archívoch (Wayback). Licencia: MIT (pozri LICENSE).
