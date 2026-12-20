# Arhiva fără frontiere — przeglądarka Internet Archive

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 22 listopada 2026

**Status:** stabilna · **Offline:** do każdego wyszukiwania lub czytania potrzebny jest internet (dane pochodzą z archive.org)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jeden plik HTML do wyszukiwania i przeglądania kolekcji, autorów i publicznych materiałów przesłanych do Internet Archive (archive.org), w 8 językach.

**Na żywo:** https://chiuta.github.io/Arhiva-fara-frontiere/

![Zrzut ekranu](screenshot.en.png)

*(Zrzut ekranu wykorzystuje przykładowe dane symulowane lokalnie, a nie rzeczywiste wyniki z archive.org.)*

## Czym jest

Nieoficjalny klient webowy publicznego API Internet Archive: wpisujesz kolekcję, osobę przesyłającą, autora lub temat (albo wklejasz link w postaci `archive.org/details/...`) i widzisz wyniki jako karty, z podglądem w aplikacji tam, gdzie to możliwe. Nie jest powiązany z Internet Archive. Nie jest narzędziem do przeszukiwania archiwów internetowych (Wayback Machine, Arquivo.pt itp.): wysyła zapytania wyłącznie do `advancedsearch.php` i `metadata` w archive.org. Od wersji 2.1.0 istnieje jeden opcjonalny wyjątek, wyraźnie oddzielony: przycisk, który sprawdza, czy *pojedynczy adres internetowy* ma kopię w Wayback Machine (`archive.org/wayback/available`); nie przeszukuje wnętrza archiwów internetowych.

## Funkcje

Zweryfikowane w kodzie:
- Wyszukiwanie według kolekcji, osoby przesyłającej, autora, tematu lub „Auto” (kolekcja LUB osoba przesyłająca LUB autor); rozpoznawany jest prefiks `@` oraz linki `archive.org/details|metadata|download|embed/...`.
- Filtry: typ zawartości (wideo, audio, teksty, obrazy, oprogramowanie, etree, dane, archiwa internetowe, kolekcje), sortowanie (w tym losowe), 24/48/96 wyników na stronę, język, zakres lat; „Wczytaj więcej” (limit ~10 000 wyników).
- Karta szczegółów: opis (przekonwertowany na zwykły tekst), tematy, kolekcje nadrzędne, pierwsze 25 plików z linkiem do pobrania, link „Otwórz w archive.org”.
- Podgląd w ramce (iframe `archive.org/embed/...`) dla wideo, audio, tekstów, oprogramowania, etree; największy obraz dla typu „obrazy”.
- **Czytnik pełnego tekstu (2.0.0):** dla książek z warstwą tekstową OCR (`*_djvu.txt`) „Czytaj pełny tekst” wczytuje tekst z archive.org i wyświetla go sekcjami, z wyszukiwaniem w książce (bez rozróżniania wielkości liter i znaków diakrytycznych, z fragmentami i podświetleniem), zakładkami i „gdzie skończyłem” (automatyczne wznawianie; lista „Czytanie (n)”). Postęp i zakładki pozostają lokalnie (`arhiva-ff-lectura-v1`). Limit: teksty do 30 MB.
- Ulubione zapisywane lokalnie w przeglądarce (localStorage, klucz `arhiva-ff-favorite-v1`), z eksportem/importem JSON.
- Ostatnie 8 udanych wyszukiwań jest podpowiadanych w polu wyszukiwania (lokalnie, w przeglądarce; przycisk „Wyczyść ostatnie wyszukiwania”).
- W razie błędu sieci pojawia się link „Spróbuj tego samego wyszukiwania w archive.org →” do oficjalnej wyszukiwarki.
- Wyraźny komunikat, gdy jesteś offline (bez bezsensownego żądania sieciowego); ulubione pozostają dostępne.
- Skrót: `/` przenosi fokus do pola wyszukiwania.
- Interfejs po rumuńsku, angielsku, francusku, włosku, hiszpańsku, portugalsku, niemiecku, węgiersku (`?lang=xx` lub język przeglądarki).
- Klawiatura: karty z możliwością ustawienia fokusu (Enter/Space), Esc zamyka okno, fokus pozostaje w oknie.
- **Filtr licencji (2.1.0):** wybierz domenę publiczną/CC0 lub wariant CC (BY, BY-SA, BY-ND, BY-NC, BY-NC-SA, BY-NC-ND); karta szczegółów pokazuje licencję zadeklarowaną przez osobę przesyłającą. To licencja *zadeklarowana*, a nie zweryfikowana.
- **Filtr typu mediów na wczytanych wynikach (2.2.0):** pod polem wyszukiwania chipy z licznikami (Wszystko, Tekst/Książki, Wideo, Audio…) pokazują lub ukrywają karty już widoczne na ekranie, w wynikach wyszukiwania i w ulubionych; **nie wysyła żadnego nowego żądania**. Filtruje tylko to, co zostało wczytane (użyj „Wczytaj więcej”, aby uzyskać więcej); selektor „Typ zawartości” powyżej nadal odpytuje archive.org. Nieznane typy są wyświetlane pod swoją surową nazwą. Teksty w 8 językach (FR/IT/ES/PT/DE/HU przetłumaczone maszynowo).
- **Wayback Machine, opcjonalnie (2.1.0):** osobne pole sprawdza, czy jeden adres internetowy ma kopię w Wayback Machine (jedno żądanie do archive.org, tylko po naciśnięciu przycisku) i odsyła do najbliższej kopii lub do kalendarza. Aplikacja nadal nie przeszukuje zawartości archiwów internetowych.
- **Eksport ulubionych (2.1.0):** oprócz JSON także CSV (bezpieczny wobec formuł) i Markdown z linkami.

## Instrukcja użytkownika

1. Wpisz w polu wyszukiwania kolekcję (np. `prelinger`), `@osobę przesyłającą` lub autora albo wklej link do archive.org.
2. Wybierz tryb (Auto / Kolekcja / Przesyłający / Autor / Temat) i, opcjonalnie, filtry.
3. Naciśnij „Szukaj”; naciśnij „Wczytaj więcej”, aby zobaczyć kolejną stronę.
4. Naciśnij kartę, aby zobaczyć szczegóły i podgląd; Esc zamyka okno.
5. Oznaczaj ulubione za pomocą ☆; „Eksportuj ulubione” zapisuje je do pliku JSON, „Importuj ulubione” wczytuje je ponownie.

## Prywatność i sieć

- Jedyny zewnętrzny host, z którym następuje połączenie: `archive.org` (oraz jego subdomeny, przez przekierowania). Wyszukiwania, metadane, miniatury, obrazy, odtwarzacz w ramce i pobierania to bezpośrednie żądania do Internet Archive: otrzymuje on Twój adres IP, Twoją przeglądarkę, to, czego szukasz i co otwierasz, a w odtwarzaczu może ustawiać pliki cookie. Aplikacja nie ma własnego serwera, analityki ani konta, ale „braku śledzenia” nie można zagwarantować po stronie Internet Archive; zobacz ich politykę prywatności.
- Pamięć lokalna: lista ulubionych (minimalne metadane: identyfikator, tytuł, typ, autor, data; klucz `arhiva-ff-favorite-v1`) i ostatnie 8 wyszukiwań (klucz `arhiva-ff-recente-v1`) w `localStorage`, na Twoim urządzeniu; nic nie jest nigdzie wysyłane. Usuwasz je, opróżniając ulubione, przyciskiem „Wyczyść ostatnie wyszukiwania” lub z danych witryny. Jeśli pamięć jest zablokowana, ulubione pozostają tylko w pamięci operacyjnej.
- Uprawnienia przeglądarki: nie żąda żadnych.
- Bezpieczeństwo: teksty otrzymane z archive.org są wyświetlane jako tekst (nie jako HTML); opisy są konwertowane za pomocą `DOMParser`; polityka CSP ogranicza sieć do archive.org i dopuszcza skrypt wyłącznie na podstawie skrótu (bez `unsafe-inline` dla skryptów); ramka podglądu ma `sandbox`. Import ulubionych jest walidowany.

## Ograniczenia i ostrzeżenia

- Zawartość należy do Internet Archive i osób, które ją przesłały; prawa autorskie należą do uprawnionych. Przed ponownym wykorzystaniem sprawdź status prawny każdej pozycji.
- Jeśli archive.org jest niedostępny lub ogranicza liczbę żądań, aplikacja wyświetla komunikat o błędzie (żądania wygasają po 20 sekundach).
- Podgląd w ramce zależy od odtwarzacza Internet Archive i może zostać zablokowany przez przeglądarkę lub ustawienia plików cookie; nie był testowany w tym repozytorium z rzeczywistą siecią.
- Limit API ogranicza wyszukiwanie do mniej więcej pierwszych 10 000 wyników.
- Filtr licencji używa pola `licenseurl` **zadeklarowanego przez osobę przesyłającą** (niezweryfikowanego, a wiele pozycji nic nie deklaruje); wzorce zapytań są zgodne z przewodnikiem wyszukiwania archive.org, ale **nie zostały przetestowane z rzeczywistym archive.org w tym repozytorium**. Sprawdzanie Wayback opiera się na `archive.org/wayback/available`, którego zachowanie w przeglądarce (CORS) również nie zostało tu przetestowane; w razie niepowodzenia aplikacja oferuje link do kalendarza web.archive.org.

## Użycie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce. Nie działa bez internetu (wszystkie dane pochodzą z archive.org).

## Licencja

MIT — zobacz plik [LICENSE](LICENSE).

## Historia / Dziennik zmian

### 2.2.0 — 2026-10-27
- Chipy typu mediów nad wczytanymi wynikami i ulubionymi (bez dodatkowego żądania). Nowy test: `tests/v22.test.mjs` (13 sprawdzeń).

### 2.1.0 — 2026-10-27
- Filtr licencji (domena publiczna/CC0 i sześć wariantów CC) oraz zadeklarowana licencja na karcie szczegółów.
- Opcjonalne sprawdzenie w Wayback Machine dla pojedynczego adresu internetowego (osobne pole; aplikacja nadal nie przeszukuje archiwów internetowych).
- Eksport ulubionych jako CSV i Markdown (oprócz JSON).
- Nie zrobiono: wyszukiwania pełnotekstowego/CDX w Wayback (poza zadeklarowanym zakresem); wzorce licencji/zapytań nieprzetestowane z rzeczywistym archive.org.
- Już istnieje: filtr typu mediów („Typ zawartości”). Nowy test: `tests/v21.test.mjs`.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem

### 1.2.1 — 2026-10-22
- Limit czasu 20 sekund (AbortError) jest teraz przechwytywany: przetłumaczony komunikat „brak odpowiedzi w czasie” zamiast błędu w konsoli.
- Zapytania są normalizowane (usuwanie znaków sterujących, zwijanie spacji, limit 200 znaków), a schematy javascript:/data:/vbscript: są odrzucane, zanim cokolwiek zostanie wysłane do archive.org.
- Urządzenia mobilne: brak tekstu poniżej 12 px i cele dotykowe co najmniej 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Kopia zapasowa i oznaczanie danych (fff-kit).

### 1.0.0 — 2026-10-12
- Wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (stopka, w 7 językach).

### 11 października 2026 (runda 7)
- Naprawiono: tekst w stopce (7 języków) głosił, że aplikacja niczego nie zapisuje w przeglądarce, choć ulubione są przechowywane w `localStorage`.
- Nowe: ostatnie wyszukiwania z podpowiedziami i czyszczeniem; link do oficjalnej wyszukiwarki archive.org, gdy żądanie się nie powiedzie (przetłumaczone na 7 języków).

### 11 października 2026 (runda 6)
- Nowe: ulubione są przechowywane w `localStorage`; dedykowany komunikat w 7 językach, gdy jesteś offline; skrót `/` do wyszukiwania.
- Bezpieczeństwo: CSP z `script-src` opartym na skrócie (bez `'unsafe-inline'` dla skryptów).

### 11 października 2026
- Naprawiono: przycisk „Wczytaj więcej” nie pojawia się już w stanie pustym (atrybut hidden był nadpisywany przez CSS).
- Naprawiono: pola „rok od / rok do” nie są już obcinane na wąskim ekranie (zwiększona szerokość, zawijanie do nowego wiersza).
- Zweryfikowano: 0 naruszeń axe-core przy 1280 i 360 px, brak błędów w konsoli.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

Nieoficjalna przeglądarka w jednym pliku dla publicznych API wyszukiwania i metadanych Internet Archive (8 języków interfejsu): wyszukiwanie według kolekcji, osoby przesyłającej, twórcy lub tematu, filtrowanie, podgląd pozycji we wbudowanym odtwarzaczu, eksport ulubionych jako JSON. Łączy się wyłącznie z archive.org (który widzi Twój adres IP i zapytania); lokalnie przechowuje tylko listę ulubionych (localStorage) i nie ma analityki. Nie jest narzędziem do przeszukiwania archiwów internetowych (Wayback). Licencja: MIT (zobacz LICENSE).
