# Arhiva fără frontiere — preglednik za Internet Archive

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Zadnje ažuriranje:** 22. studenoga 2026.

**Status:** stabilna · **Izvan mreže:** za svako pretraživanje ili čitanje potreban je internet (podaci dolaze s archive.org)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jedna HTML datoteka za pretraživanje i pregledavanje zbirki, autora i javnih postavljenih sadržaja na Internet Archiveu (archive.org), na 8 jezika.

**Uživo:** https://chiuta.github.io/Arhiva-fara-frontiere/

![Snimka zaslona](screenshot.en.png)

*(Snimka zaslona koristi lokalno simulirane primjere podataka, a ne stvarne rezultate s archive.org.)*

## Što je to

Neslužbeni web-klijent za javni API Internet Archivea: upišete zbirku, korisnika koji je postavio sadržaj, autora ili temu (ili zalijepite poveznicu oblika `archive.org/details/...`) i vidite rezultate kao kartice, uz pregled unutar aplikacije gdje je to moguće. Nije povezan s Internet Archiveom. Nije alat za pretraživanje web-arhiva (Wayback Machine, Arquivo.pt itd.): upućuje upite samo na `advancedsearch.php` i `metadata` na archive.org. Od verzije 2.1.0 postoji jedna neobavezna iznimka, jasno odvojena: gumb koji pita ima li *jedna web-adresa* kopiju u Wayback Machineu (`archive.org/wayback/available`); on ne pretražuje unutar web-arhiva.

## Značajke

Provjereno u kodu:
- Pretraživanje po zbirci, korisniku koji je postavio sadržaj, autoru, temi ili „Auto” (zbirka ILI korisnik ILI autor); prepoznaju se prefiks `@` i poveznice `archive.org/details|metadata|download|embed/...`.
- Filtri: vrsta sadržaja (video, audio, tekstovi, slike, softver, etree, podaci, web-arhive, zbirke), sortiranje (uključujući nasumično), 24/48/96 rezultata po stranici, jezik, raspon godina; „Učitaj još” (ograničenje od ~10 000 rezultata).
- Kartica s pojedinostima: opis (pretvoren u običan tekst), teme, nadređene zbirke, prvih 25 datoteka s poveznicom za preuzimanje, poveznica „Otvori na archive.org”.
- Pregled u okviru (iframe `archive.org/embed/...`) za video, audio, tekstove, softver, etree; najveća slika za vrstu „slike”.
- **Čitač cjelovitog teksta (2.0.0):** za knjige s OCR tekstualnim slojem (`*_djvu.txt`) „Pročitaj cijeli tekst” učitava tekst s archive.org i prikazuje ga po odjeljcima, s pretraživanjem unutar knjige (bez razlikovanja velikih i malih slova i dijakritika, s isječcima i isticanjem), knjižnim oznakama i „gdje sam stao” (automatski nastavak; popis „Čitanje (n)”). Napredak i knjižne oznake ostaju lokalno (`arhiva-ff-lectura-v1`). Ograničenje: tekstovi do 30 MB.
- Favoriti spremljeni lokalno u pregledniku (localStorage, ključ `arhiva-ff-favorite-v1`), s izvozom/uvozom u JSON.
- Zadnjih 8 uspješnih pretraživanja predlaže se u polju za pretraživanje (lokalno, u pregledniku; gumb „Obriši nedavna pretraživanja”).
- Pri mrežnoj pogrešci pojavljuje se poveznica „Isprobajte isto pretraživanje na archive.org →” na službeno pretraživanje.
- Jasna poruka kada ste izvan mreže (bez beskorisnog mrežnog zahtjeva); favoriti ostaju dostupni.
- Prečac: `/` premješta fokus u polje za pretraživanje.
- Sučelje na rumunjskom, engleskom, francuskom, talijanskom, španjolskom, portugalskom, njemačkom, mađarskom (`?lang=xx` ili jezik preglednika).
- Tipkovnica: kartice na koje se može fokusirati (Enter/Space), Esc zatvara prozor, fokus ostaje zarobljen u prozoru.
- **Filtar licencije (2.1.0):** odaberite javno dobro/CC0 ili inačicu CC-a (BY, BY-SA, BY-ND, BY-NC, BY-NC-SA, BY-NC-ND); kartica s pojedinostima prikazuje licenciju koju je naveo korisnik koji je postavio sadržaj. To je *navedena* licencija, a ne provjerena.
- **Filtar vrste medija na učitanim rezultatima (2.2.0):** ispod polja za pretraživanje čipovi s brojačima (Sve, Tekst/Knjige, Video, Audio…) prikazuju ili skrivaju kartice koje su već na zaslonu, u rezultatima pretraživanja i u favoritima; **ne šalje nikakav novi zahtjev**. Filtrira samo ono što je učitano (za više upotrijebite „Učitaj još”); gornji izbornik „Vrsta sadržaja” i dalje upućuje upit na archive.org. Nepoznate vrste prikazuju se sa svojim izvornim nazivom. Tekstovi na 8 jezika (FR/IT/ES/PT/DE/HU strojno prevedeni).
- **Wayback Machine, neobavezno (2.1.0):** zasebno polje provjerava ima li jedna web-adresa kopiju u Wayback Machineu (jedan zahtjev prema archive.org, samo na pritisak gumba) i povezuje na najbližu kopiju ili na kalendar. Aplikacija i dalje ne pretražuje sadržaj web-arhiva.
- **Izvoz favorita (2.1.0):** osim JSON-a, CSV (siguran od formula) i Markdown s poveznicama.

## Korisnički vodič

1. Upišite zbirku (npr. `prelinger`), `@korisnika`, autora u polje za pretraživanje ili zalijepite poveznicu na archive.org.
2. Odaberite način (Auto / Zbirka / Korisnik / Autor / Tema) i, po želji, filtre.
3. Pritisnite „Traži”; pritisnite „Učitaj još” za sljedeću stranicu.
4. Pritisnite karticu za pojedinosti i pregled; Esc zatvara prozor.
5. Favorite označite s ☆; „Izvezi favorite” sprema ih u JSON datoteku, „Uvezi favorite” ponovno ih učitava.

## Privatnost i mreža

- Jedini vanjski poslužitelj s kojim se komunicira: `archive.org` (i njegove poddomene, putem preusmjeravanja). Pretraživanja, metapodaci, sličice, slike, ugrađeni player i preuzimanja izravni su zahtjevi prema Internet Archiveu: oni primaju vašu IP adresu, vaš preglednik, što tražite i što otvarate, a unutar playera mogu postaviti kolačiće. Aplikacija nema vlastiti poslužitelj, analitiku ni račun, ali „bez praćenja” ne može se jamčiti sa strane Internet Archivea; pogledajte njihova pravila o privatnosti.
- Lokalna pohrana: popis favorita (minimalni metapodaci: identifikator, naslov, vrsta, autor, datum; ključ `arhiva-ff-favorite-v1`) i zadnjih 8 pretraživanja (ključ `arhiva-ff-recente-v1`) u `localStorage`, na vašem uređaju; ništa se nikamo ne šalje. Brišete ih pražnjenjem favorita, gumbom „Obriši nedavna pretraživanja” ili iz podataka web-mjesta. Ako je pohrana blokirana, favoriti ostaju samo u memoriji.
- Dozvole preglednika: ne traži nijednu.
- Sigurnost: tekstovi primljeni s archive.org prikazuju se kao tekst (ne kao HTML); opisi se pretvaraju pomoću `DOMParser`; pravilo CSP ograničava mrežu na archive.org i dopušta skriptu samo prema hashu (bez `unsafe-inline` za skripte); okvir za pregled ima `sandbox`. Uvoz favorita se validira.

## Ograničenja i upozorenja

- Sadržaj pripada Internet Archiveu i onima koji su ga postavili; autorska prava pripadaju nositeljima prava. Prije ponovne uporabe provjerite pravni status svake stavke.
- Ako archive.org nije dostupan ili ograničava broj zahtjeva, aplikacija prikazuje poruku o pogrešci (zahtjevi istječu nakon 20 sekundi).
- Pregled u okviru ovisi o playeru Internet Archivea i preglednik ga može blokirati, kao i postavke kolačića; u ovom repozitoriju nije testiran sa stvarnom mrežom.
- Ograničenje API-ja svodi pretraživanje na otprilike prvih 10 000 rezultata.
- Filtar licencije koristi polje `licenseurl` koje je **naveo korisnik koji je postavio sadržaj** (neprovjereno, a mnoge stavke ne navode ništa); obrasci upita slijede vodič za pretraživanje archive.org, ali **nisu testirani na stvarnom archive.org u ovom repozitoriju**. Provjera za Wayback temelji se na `archive.org/wayback/available`, čije je ponašanje u pregledniku (CORS) također ovdje netestirano; u slučaju neuspjeha aplikacija nudi poveznicu na kalendar web.archive.org.

## Lokalna uporaba / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku. Ne radi bez interneta (svi podaci dolaze s archive.org).

## Licencija

MIT — pogledajte datoteku [LICENSE](LICENSE).

## Povijest / Dnevnik promjena

### 2.2.0 — 2026-10-27
- Čipovi vrste medija nad učitanim rezultatima i favoritima (bez dodatnog zahtjeva). Novi test: `tests/v22.test.mjs` (13 provjera).

### 2.1.0 — 2026-10-27
- Filtar licencije (javno dobro/CC0 i šest inačica CC-a) i navedena licencija na kartici s pojedinostima.
- Neobavezna provjera u Wayback Machineu za jednu web-adresu (zasebno polje; aplikacija i dalje ne pretražuje web-arhive).
- Izvoz favorita kao CSV i Markdown (osim JSON-a).
- Nije učinjeno: Wayback pretraživanje cjelovitog teksta/CDX (izvan navedenog opsega); obrasci licencije/upita nisu testirani na stvarnom archive.org.
- Već postoji: filtar vrste medija („Vrsta sadržaja”). Novi test: `tests/v21.test.mjs`.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: ciljevi dodira i minimalna veličina teksta

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga

### 1.2.1 — 2026-10-22
- Vremensko ograničenje od 20 sekundi (AbortError) sada se hvata: prevedena poruka „nema odgovora na vrijeme” umjesto pogreške u konzoli.
- Upiti se normaliziraju (uklanjaju se kontrolni znakovi, razmaci se sažimaju, ograničenje od 200 znakova), a sheme javascript:/data:/vbscript: odbacuju se prije nego što se išta pošalje na archive.org.
- Mobilni uređaji: nema teksta ispod 12 px i ciljeva dodira od najmanje 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Sigurnosna kopija i označavanje podataka (fff-kit).

### 1.0.0 — 2026-10-12
- Verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji (podnožje, na 7 jezika).

### 11. listopada 2026. (krug 7)
- Ispravljeno: tekst u podnožju (7 jezika) govorio je da aplikacija ništa ne sprema u pregledniku, iako se favoriti čuvaju u `localStorage`.
- Novo: nedavna pretraživanja s prijedlozima i brisanjem; poveznica na službeno pretraživanje archive.org kada zahtjev ne uspije (prevedeno na 7 jezika).

### 11. listopada 2026. (krug 6)
- Novo: favoriti se čuvaju u `localStorage`; posebna poruka na 7 jezika kada ste izvan mreže; prečac `/` za pretraživanje.
- Sigurnost: CSP s `script-src` prema hashu (bez `'unsafe-inline'` za skripte).

### 11. listopada 2026.
- Ispravljeno: gumb „Učitaj još” više se ne pojavljuje u praznom stanju (atribut hidden bio je nadjačan CSS-om).
- Ispravljeno: polja „godina od / godina do” više se ne skraćuju na uskom zaslonu (širina povećana, prelamanje u novi red).
- Provjereno: 0 povreda axe-core na 1280 i 360 px, bez pogrešaka u konzoli.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

Neslužbeni preglednik u jednoj datoteci za javne API-je Internet Archivea za pretraživanje i metapodatke (8 jezika sučelja): pretraživanje po zbirci, korisniku koji je postavio sadržaj, autoru ili temi, filtriranje, pregled stavki u ugrađenom playeru, izvoz favorita kao JSON. Komunicira samo s archive.org (koji vidi vašu IP adresu i upite); lokalno pohranjuje samo vaš popis favorita (localStorage) i nema analitiku. Nije alat za pretraživanje web-arhiva (Wayback). Licencija: MIT (pogledajte LICENSE).
