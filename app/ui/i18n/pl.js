// RockWheel's window in pl: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("pl", {
 "checkButton": "Sprawdź iPoda",
 "checking": "Sprawdzanie…",
 "fromFolder": "Zainstaluj z folderu…",
 "footChecks": "Szuka nowych wersji przy otwarciu",
 "about": "Informacje",
 "sendLogs": "Wyślij logi…",
 "showIn": {
  "mac": "Pokaż w Finderze",
  "windows": "Pokaż w Eksploratorze plików",
  "linux": "Pokaż w folderze"
 },
 "download": "Pobieranie {mb} MB",
 "searching": "Szukanie iPoda…",
 "connectHead": "Podłącz iPoda",
 "connectText": {
  "mac": "Podłącz go kablem. Z oryginalnym oprogramowaniem powinien pojawić się w Finderze; jeśli się nie pojawia, najpierw włącz w Finderze używanie go jako dysku.",
  "windows": "Podłącz go kablem. Z oryginalnym oprogramowaniem powinien pojawić się w Eksploratorze plików; jeśli się nie pojawia, najpierw włącz dla niego w iTunes opcję „Włącz używanie dysku”.",
  "linux": "Podłącz go kablem. Z oryginalnym oprogramowaniem powinien pojawić się w menedżerze plików; jeśli się nie pojawia, najpierw włącz używanie go jako dysku w Finderze na Macu lub w iTunes na PC."
 },
 "moreHead": "Podłączono więcej niż jednego iPoda",
 "moreText": "{n, plural, one {Podłączony jest # iPod. Zostaw tylko ten, na którym instalujesz.} few {Podłączone są # iPody. Zostaw tylko ten, na którym instalujesz.} many {Podłączonych jest # iPodów. Zostaw tylko ten, na którym instalujesz.} other {Podłączone jest # iPoda. Zostaw tylko ten, na którym instalujesz.}}",
 "macHead": {
  "mac": "Ten iPod jest sformatowany dla Maca",
  "windows": "Ten iPod nie jest sformatowany dla Windows"
 },
 "macText": {
  "mac": "RockWheel potrzebuje formatu Windows (FAT32). Zmiana wymazuje wszystko z iPoda; gdy RockWheel będzie zainstalowany, synchronizacja z Finderem przywróci muzykę.",
  "windows": "RockWheel potrzebuje formatu Windows (FAT32). Odtwórz iPoda w iTunes na tym komputerze: zostanie sformatowany w FAT32 i wymazany. Najpierw go zsynchronizuj, potem zainstaluj RockWheel.",
  "linux": "RockWheel potrzebuje formatu Windows (FAT32), a na Linuksie ta aplikacja nie umie jeszcze zmienić formatu. Odtwórz iPoda w iTunes na komputerze z Windows (to formatuje go jako FAT32 i wymazuje), albo zmień format w RockWheel na Macu. Potem zainstaluj RockWheel."
 },
 "eraseHint": "Nic nie zostanie wymazane, dopóki nie wpiszesz ERASE na następnym ekranie.",
 "erase": {
  "head": "Wymazać tego iPoda dla RockWheel?",
  "text": "{name, select, none {Zmiana formatu iPoda na Windows (FAT32) wymazuje z niego wszystko: muzykę, zdjęcia, podcasty i wszelkie pliki, które na nim trzymasz.} other {Zmiana formatu „{name}” na Windows (FAT32) wymazuje z niego wszystko: muzykę, zdjęcia, podcasty i wszelkie pliki, które na nim trzymasz.}}",
  "steps": {
   "mac": [
    "Najpierw zsynchronizuj go z Finderem: tylko tak odtworzenia i oceny od ostatniej synchronizacji trafią na Twojego Maca.",
    "Gdy RockWheel będzie zainstalowany, zsynchronizuj go ponownie: muzyka wróci z Maca. Zdjęcia i pliki, które są tylko na iPodzie, nie wrócą."
   ],
   "windows": [
    "Najpierw zsynchronizuj go z iTunes: odtworzenia i oceny od ostatniej synchronizacji trafią na Twój PC tylko w ten sposób.",
    "Gdy RockWheel będzie zainstalowany, zsynchronizuj go ponownie: muzyka wróci z Twojego PC. Zdjęcia i pliki, które są tylko na iPodzie, nie wrócą."
   ],
   "linux": [
    "Najpierw zsynchronizuj go z Finderem lub iTunes na komputerze, z którym się synchronizuje: odtworzenia i oceny od ostatniej synchronizacji trafią na ten komputer tylko w ten sposób.",
    "Gdy RockWheel będzie zainstalowany, zsynchronizuj go tam ponownie: muzyka wróci. Zdjęcia i pliki, które są tylko na iPodzie, nie wrócą."
   ]
  },
  "stays": "{model, select, photo {Oprogramowanie Apple zostaje na iPod photo obok RockWheel.} classic {Oprogramowanie Apple zostaje na iPod classic obok RockWheel.} other {Oprogramowanie Apple zostaje na iPod Video obok RockWheel.}}",
  "label": "Wpisz ERASE, aby potwierdzić",
  "note": {
   "mac": "macOS prosi o hasło, zanim cokolwiek zostanie wymazane. Nie odłączaj iPoda, dopóki RockWheel nie powie, że skończył.",
   "windows": "Windows poprosi o pozwolenie, zanim cokolwiek zostanie wymazane. Nie odłączaj iPoda, dopóki RockWheel nie powie, że skończył.",
   "linux": "System poprosi o hasło, zanim cokolwiek zostanie wymazane. Nie odłączaj iPoda, dopóki RockWheel nie powie, że skończył."
  },
  "cancel": "Anuluj",
  "button": "Wymaż i zainstaluj"
 },
 "noVolumeHead": "Brakuje woluminu muzyki iPoda",
 "noVolumeText": {
  "mac": "Mac widzi iPoda, ale nie zamontował jego woluminu muzyki. Poczekaj chwilę albo odłącz go i podłącz ponownie. Jeśli nadal się nie pojawia, na przykład po niedokończonym wymazywaniu, odtwórz iPoda w Finderze: zaznacz go i kliknij Odtwórz iPoda.",
  "windows": "Windows widzi iPoda, ale nie nadał mu litery dysku. Może jest sformatowany dla Maca: „Sprawdź iPoda” to pokaże.",
  "linux": "Linux widzi iPoda, ale nie zamontował jego woluminu z muzyką. Otwórz iPoda w menedżerze plików albo odłącz go i podłącz ponownie."
 },
 "cantReadText": {
  "mac": "RockWheel nie ma pozwolenia na odczyt iPoda. Pozwól na to w Ustawieniach systemowych › Prywatność i ochrona › Pliki i foldery › Woluminy wymienne.",
  "windows": "RockWheel nie mógł odczytać dysku iPoda.",
  "linux": "RockWheel nie mógł odczytać dysku iPoda."
 },
 "classicRemountText": {
  "mac": "Wolumin iPoda z muzyką jest zamontowany tak, że RockWheel nie może go użyć. RockWheel zamontuje go ponownie, gdy zaczniesz.",
  "windows": "Wolumin iPoda z muzyką jest zamontowany tak, że RockWheel nie może go użyć. RockWheel zamontuje go ponownie, gdy zaczniesz.",
  "linux": "Wolumin iPoda z muzyką jest zamontowany tak, że RockWheel nie może go użyć. RockWheel zamontuje go ponownie, gdy zaczniesz; Linux może poprosić o hasło."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · wolne {free}}}",
 "gb": "{n} GB",
 "noDevice": "Brak iPoda",
 "onYourIpod": "Na iPodzie",
 "latest": "Najnowsza",
 "available": "Dostępna",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Tylko oryginalne oprogramowanie",
 "kindDev": "Wersja rozwojowa",
 "kindUnfinished": "Niedokończona aktualizacja",
 "kindOther": "Oprogramowanie innego odtwarzacza ({target})",
 "noRockWheel": "Brak",
 "versionUnknown": "Nieznana",
 "latestUnknown": "—",
 "latestOffline": "Nie udało się sprawdzić",
 "latestChecking": "Sprawdzanie…",
 "noRelease": {
  "offline": "Ten komputer nie jest połączony z internetem, więc nie można pobrać RockWheel. Sprawdź połączenie z internetem i spróbuj ponownie.",
  "unreachable": "Nie udało się połączyć z GitHubem, więc nie można pobrać RockWheel. Sprawdź połączenie z internetem i spróbuj ponownie.",
  "answered": "GitHub odpowiedział błędem (HTTP {status}), więc nie można pobrać RockWheel. Spróbuj ponownie później."
 },
 "offers": {
  "install": "Można zainstalować RockWheel {to}. Twoja muzyka zostaje na iPodzie, oryginalne oprogramowanie także.",
  "rockbox": "Rockbox. Jego ustawienia zostałyby zachowane w folderze o nazwie .rockbox-old.",
  "update": "Dostępna aktualizacja {from} → {to}. Twoje ustawienia, biblioteka i liczniki odtworzeń pozostaną bez zmian.",
  "up_to_date": "iPod ma najnowszą wersję, {version}.",
  "newer": "{version} jest nowsza od najnowszej wydanej wersji, {latest}.",
  "development_build": "Wersja rozwojowa: sama z siebie nie dostaje propozycji żadnej wersji.",
  "unknown_version": "RockWheel, ale nie można odczytać jego wersji.",
  "no_release": "",
  "not_supported": "Ten iPod nie jest obsługiwany: RockWheel działa na iPodzie Video (5. i 5,5. generacji) i na iPodzie photo.",
  "no_build": "Najnowsza wersja, {version}, nie ma RockWheel dla tego iPoda.",
  "finish": "Aktualizacja do {to} nie została ukończona. Do tego czasu iPod uruchamia poprzednią wersję."
 },
 "go": {
  "install": "Zainstaluj RockWheel {to}",
  "update": "Uaktualnij do {to}",
  "reinstall": "Zainstaluj ponownie {version}",
  "finish": "Dokończ aktualizację do {to}",
  "erase": "Wymaż i zainstaluj RockWheel…",
  "remount": "Zamontuj ponownie i kontynuuj"
 },
 "passwordNote": {
  "mac": "macOS poprosi o hasło, aby odczytać dysk iPoda. „Sprawdź iPoda” niczego nie zapisuje.",
  "windows": "Windows poprosi o pozwolenie, aby odczytać dysk iPoda. „Sprawdź iPoda” niczego nie zapisuje.",
  "linux": "System poprosi o hasło, aby otworzyć dysk iPoda. „Sprawdź iPoda” niczego nie zapisuje."
 },
 "goNote": {
  "mac": "macOS raz poprosi o hasło, aby sprawdzić dysk iPoda.",
  "windows": "Windows raz poprosi o pozwolenie, aby sprawdzić dysk iPoda.",
  "linux": "System poprosi o hasło, aby otworzyć dysk iPoda."
 },
 "cancelledNote": {
  "mac": "Anulowano. Nic nie zostało zmienione.",
  "windows": "Anulowano. Nic nie zostało zmienione.",
  "linux": "Anulowano. Nic nie zostało zmienione. Jeśli to konto nie ma jeszcze hasła, jak na nowym Steam Decku, otwórz Konsole i wpisz passwd."
 },
 "resultHead": "Wyniki sprawdzenia",
 "resultRaw": "Pełny raport",
 "cancelled": {
  "mac": "Sprawdzanie zostało anulowane. Nic nie zostało odczytane.",
  "windows": "Sprawdzanie zostało anulowane. Nic nie zostało odczytane.",
  "linux": "Sprawdzanie zostało anulowane. Nic nie zostało odczytane. Jeśli to konto nie ma jeszcze hasła, jak na nowym Steam Decku, otwórz Konsole i wpisz passwd."
 },
 "failed": "Sprawdzanie nie powiodło się: {error}",
 "rows": {
  "model": "Model",
  "format": "Format",
  "bootloader": "Program rozruchowy",
  "partition": "Partycja oprogramowania",
  "sector": "Rozmiar sektora",
  "osos": "Główny obraz oprogramowania",
  "next": "Następny obraz",
  "gap": "Miejsce za programem rozruchowym",
  "maxBoot": "Największy program rozruchowy na miejscu",
  "method": "Odczyt przez",
  "patcherError": "ipodpatcher",
  "directError": "Odczyt bezpośredni",
  "refused": "Odmowa"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Inny iPod (model {number})",
 "formatWin": "Windows (FAT32), „winpod”",
 "formatMac": "Mac (HFS+), „macpod”",
 "bootloaderYes": "{name, select, none {Zainstalowany, {n, plural, one {# bajt} few {# bajty} many {# bajtów} other {# bajta}}} other {Zainstalowany, {n, plural, one {# bajt} few {# bajty} many {# bajtów} other {# bajta}} ({name})}}",
 "bootloaderNo": "Niezainstalowany",
 "bootloaderUnknown": "Nieznany: nie udało się odczytać dysku",
 "bytes": "{n, plural, one {# bajt} few {# bajty} many {# bajtów} other {# bajta}}",
 "osos": "pod {offset}, długość {length}, program rozruchowy pod +{entry}",
 "methods": {
  "authopen": "authopen systemu macOS",
  "direct": "odczyt bezpośredni",
  "helper": "program pomocniczy",
  "classic": "własne pliki iPoda"
 },
 "run": {
  "headUpdate": "Uaktualnianie do {version}",
  "headFinish": "Kończenie aktualizacji do {version}",
  "headFolder": "Instalowanie z folderu",
  "sub": "Nie odłączaj iPoda.",
  "files": {
   "now": "Pobieranie {version}",
   "nowFolder": "Sprawdzanie plików",
   "done": "Pobrano i sprawdzono",
   "doneFolder": "Pliki sprawdzone"
  },
  "ipod": {
   "now": "Sprawdzanie iPoda",
   "nowNote": {
    "mac": "macOS prosi o hasło",
    "windows": "Windows prosi o pozwolenie",
    "linux": "System prosi o hasło"
   },
   "done": "iPod sprawdzony",
   "doneNote": "{model, select, photo {iPod photo, gotowy do aktualizacji} classic {iPod classic, gotowy do aktualizacji} other {iPod Video, gotowy do aktualizacji}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, gotowy na RockWheel} classic {iPod classic, gotowy na RockWheel} other {iPod Video, gotowy na RockWheel}}"
  },
  "erase": {
   "now": "Wymazywanie iPoda i formatowanie go dla Windows",
   "nowNote": "Nie odłączaj iPoda",
   "done": "Wymazany i sformatowany dla Windows",
   "checked": "{model, select, photo {iPod photo, sformatowany dla Maca} classic {iPod classic, gotowy do sformatowania} other {iPod Video, sformatowany dla Maca}}"
  },
  "prepare": {
   "now": "Przygotowywanie iPoda do uruchamiania RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows ponownie prosi o pozwolenie"
   },
   "done": "iPod gotowy do uruchamiania RockWheel",
   "doneNote": "Własne oprogramowanie iPoda również zostaje"
  },
  "copy": "Kopiowanie RockWheel {version}",
  "check": "Sprawdzanie kopii",
  "eject": {
   "mac": "Wysuwanie",
   "windows": "Bezpieczne usuwanie"
  },
  "filesOf": "{total, plural, one {{done} z # pliku} few {{done} z # plików} many {{done} z # plików} other {{done} z # pliku}}",
  "mbOf": "{done} z {total} MB",
  "stop": "Zatrzymaj",
  "stopping": "Zatrzymanie po tym pliku…"
 },
 "done": {
  "head": "RockWheel {version} jest na Twoim iPodzie",
  "ejected": {
   "mac": "iPod został wysunięty.",
   "windows": "iPod został bezpiecznie usunięty."
  },
  "next": "Odłącz iPoda. Sam uruchomi się ponownie z wersją {version}.",
  "firstSteps": {
   "mac": [
    "Odłącz iPoda. Jeśli nie uruchomi się ponownie sam, przytrzymaj Menu i środkowy przycisk, aż to zrobi.",
    "Podłącz go ponownie. Pojawi się w Finderze jako iPod: synchronizuj z niego muzykę. Nie wybieraj w Finderze opcji Odtwórz: wymazuje ona iPoda i usuwa RockWheel.",
    "Odłącz go. Biblioteka wczytuje się, gdy przesuwa się pasek postępu."
   ],
   "windows": [
    "Odłącz iPoda. Jeśli nie uruchomi się ponownie sam, przytrzymaj Menu i środkowy przycisk, aż to zrobi.",
    "Podłącz go ponownie. Pojawi się w iTunes jako iPod: synchronizuj z niego muzykę. Nie wybieraj w iTunes opcji Odtwórz: wymazuje ona iPoda i usuwa RockWheel.",
    "Odłącz go. Biblioteka wczytuje się, gdy przesuwa się pasek postępu."
   ],
   "linux": [
    "Odłącz iPoda. Jeśli nie uruchomi się ponownie sam, przytrzymaj Menu i środkowy przycisk, aż to zrobi.",
    "Podłącz go ponownie. Synchronizuj muzykę Finderem na Macu lub iTunes na PC albo skopiuj na niego utwory w menedżerze plików: iPod doda je do swojej biblioteki. Nie odtwarzaj go: to wymazuje iPoda i usuwa RockWheel.",
    "Odłącz go. Biblioteka wczytuje się, gdy przesuwa się pasek postępu."
   ]
  },
  "convertedStep": "Podłącz go ponownie. Pojawi się w Finderze jako iPod: zsynchronizuj go tam, a muzyka wróci z Maca. Nie wybieraj w Finderze opcji Odtwórz: wymazuje ona iPoda i usuwa RockWheel.",
  "firstNote": "{model, select, photo {Aby zamiast tego uruchomić oryginalne oprogramowanie, włącz przełącznik Hold podczas uruchamiania.} classic {Aby zamiast tego uruchomić oprogramowanie Apple, włącz przełącznik Hold podczas uruchamiania.} other {Aby zamiast tego uruchomić oryginalne oprogramowanie, na przykład do wideo, włącz przełącznik Hold podczas uruchamiania.}}",
  "rewritten": "{n, plural, one {# plik został zapisany dwa razy: pierwsza kopia nie odczytała się tak samo.} few {# pliki zostały zapisane dwa razy: pierwsza kopia nie odczytała się tak samo.} many {# plików zostało zapisanych dwa razy: pierwsza kopia nie odczytała się tak samo.} other {# pliku zostało zapisane dwa razy: pierwsza kopia nie odczytała się tak samo.}}",
  "gamesMissing": "Te pliki nie zawierają dodatkowych gier, więc gry pozostały bez zmian.",
  "button": "Gotowe",
  "classicNote": {
   "mac": "Nie wybieraj w Finderze Uaktualnij ani Odtwórz: uaktualnienie usuwa program rozruchowy RockWheel, a odtworzenie wymazuje iPoda.",
   "windows": "Nie wybieraj w iTunes Uaktualnij ani Odtwórz: uaktualnienie usuwa program rozruchowy RockWheel, a odtworzenie wymazuje iPoda.",
   "linux": "Nie wybieraj w Finderze ani w iTunes Uaktualnij ani Odtwórz: uaktualnienie usuwa program rozruchowy RockWheel, a odtworzenie wymazuje iPoda."
  },
  "bootloaderOffered": "Program rozruchowy tego iPoda może jeszcze nie być programem RockWheel: „Zainstaluj ponownie program rozruchowy…” wgrywa go przez tryb aktualizacji iPoda.",
  "bootloaderIfApple": "Odłącz iPoda. Jego pliki są zaktualizowane. Jeśli potem uruchomi oprogramowanie Apple, „Zainstaluj ponownie program rozruchowy…” wgra program rozruchowy RockWheel.",
  "rockboxBootloaderStays": "Odłącz iPoda. Jego pliki są zaktualizowane, a program rozruchowy Rockboksa, jeśli jest, je uruchamia. „Zainstaluj ponownie program rozruchowy…” zastępuje go programem RockWheel, który wgrywa się też wtedy, gdy zamiast tego uruchomi się oprogramowanie Apple.",
  "descriptionUnread": {
   "mac": "Finder będzie pokazywał tego iPoda jako model 120 GB: tym razem RockWheel nie mógł odczytać, jak iPod sam się opisuje. Aby to naprawić, podłącz go ponownie w trybie dysku Apple i uruchom RockWheel.",
   "windows": "iTunes będzie pokazywał tego iPoda jako model 120 GB: tym razem RockWheel nie mógł odczytać, jak iPod sam się opisuje. Aby to naprawić, podłącz go ponownie w trybie dysku Apple, uruchom RockWheel i zezwól, gdy Windows zapyta.",
   "linux": "Finder i iTunes będą pokazywać tego iPoda jako model 120 GB: tym razem RockWheel nie mógł odczytać, jak iPod sam się opisuje. Aby to naprawić, podłącz go ponownie w trybie dysku Apple, uruchom RockWheel i podaj hasło, gdy system o nie poprosi."
  },
  "descriptionUnsaved": {
   "mac": "Finder będzie pokazywał tego iPoda jako model 120 GB: RockWheel nie mógł zapisać, jak iPod sam się opisuje.",
   "windows": "iTunes będzie pokazywał tego iPoda jako model 120 GB: RockWheel nie mógł zapisać, jak iPod sam się opisuje.",
   "linux": "Finder i iTunes będą pokazywać tego iPoda jako model 120 GB: RockWheel nie mógł zapisać, jak iPod sam się opisuje."
  }
 },
 "errors": {
  "no_room": {
   "head": "iPod potrzebuje jeszcze {short_mb} MB wolnego miejsca",
   "text": {
    "mac": "Zwolnij trochę miejsca (usuń kilka albumów w Finderze) i spróbuj ponownie. Na iPodzie nic nie zostało zmienione.",
    "windows": "Zwolnij trochę miejsca (usuń kilka albumów w iTunes) i spróbuj ponownie. Na iPodzie nic nie zostało zmienione.",
    "linux": "Zwolnij trochę miejsca (usuń część muzyki z iPoda) i spróbuj ponownie. Na iPodzie nic nie zostało zmienione."
   }
  },
  "download": {
   "head": "Nie udało się pobrać RockWheel",
   "text": "Sprawdź połączenie z internetem i naciśnij Dalej."
  },
  "damaged": {
   "head": "Pobrany plik jest uszkodzony",
   "text": "Jego sumy kontrolne się nie zgadzają, więc nic nie zostało skopiowane. Spróbuj ponownie później."
  },
  "unknown_bootloader": {
   "head": "Program rozruchowy nie jest oczekiwanym",
   "text": "Program rozruchowy tej wersji nie jest jednym z tych, które zna ta aplikacja. Nic nie zostało skopiowane."
  },
  "missing": {
   "head": "W tym folderze nie ma RockWheel dla tego iPoda",
   "text": "Wybierz folder wersji RockWheel albo folder kompilacji z plikiem rockbox.zip."
  },
  "no_build": {
   "head": "Ta wersja nie ma RockWheel dla tego iPoda",
   "text": "Zainstaluj z folderu z RockWheel dla tego iPoda albo poczekaj na wersję, która go ma. Nic nie zostało zmienione."
  },
  "archive": {
   "head": "Nie można odczytać plików",
   "text": "Archiwum oprogramowania jest uszkodzone albo nie jest RockWheel dla tego iPoda. Nic nie zostało skopiowane."
  },
  "files": {
   "head": "Nie można odczytać plików",
   "text": "Skopiuj raport, aby zgłosić problem."
  },
  "no_ipod": {
   "head": "iPod nie jest podłączony",
   "text": "Podłącz go i naciśnij Dalej."
  },
  "no_volume": {
   "head": "Brakuje woluminu muzyki iPoda",
   "text": "Poczekaj chwilę albo odłącz iPoda i podłącz go ponownie, a potem naciśnij Dalej."
  },
  "more_than_one": {
   "head": "Podłączono więcej niż jednego iPoda",
   "text": "Zostaw tylko ten, na którym instalujesz."
  },
  "mac_formatted": {
   "head": {
    "mac": "Ten iPod jest sformatowany dla Maca",
    "windows": "Ten iPod nie jest sformatowany dla Windows"
   },
   "text": {
    "mac": "RockWheel potrzebuje formatu Windows (FAT32). Wróć i wybierz Wymaż i zainstaluj RockWheel…, aby go zmienić. Nic nie zostało zmienione.",
    "windows": "RockWheel potrzebuje formatu Windows (FAT32). Odtwórz iPoda w iTunes na tym komputerze: zostanie sformatowany w FAT32 i wymazany. Nic nie zostało zmienione.",
    "linux": "RockWheel potrzebuje formatu Windows (FAT32), a na Linuksie ta aplikacja nie umie jeszcze zmienić formatu. Odtwórz iPoda w iTunes na komputerze z Windows albo zmień format w RockWheel na Macu. Nic nie zostało zmienione."
   }
  },
  "erase_failed": {
   "head": "Nie udało się wymazać iPoda",
   "text": "Nowy format się nie zapisał: iPod jest taki jak wcześniej, sformatowany dla Maca, z Twoją muzyką. Podłącz go ponownie i spróbuj jeszcze raz."
  },
  "erase_half": {
   "head": "iPod został wymazany tylko częściowo",
   "text": "Na jego dysku nie ma teraz w całości żadnego formatu. Odtwórz go w Finderze: zaznacz iPoda i kliknij Odtwórz iPoda, a znów dostanie oprogramowanie Apple i format Maca. Potem ponownie uruchom RockWheel. Jeśli Finder nie widzi iPoda, najpierw włącz tryb dysku: przytrzymaj Menu i Select, aż się uruchomi ponownie, potem Select i Play."
  },
  "format_failed": {
   "head": "Nie udało się sformatować iPoda",
   "text": "Jest wymazany, a jego nowego woluminu z muzyką nie udało się zapisać. Odtwórz go w Finderze: zaznacz iPoda i kliknij Odtwórz iPoda. Potem ponownie uruchom RockWheel."
  },
  "erase_not_seen": {
   "head": "Mac nie zobaczył nowego formatu iPoda",
   "text": "iPod jest wymazany i sformatowany dla Windows, a oprogramowanie Apple nadal się na nim uruchamia. Odłącz go, podłącz ponownie i uruchom RockWheel: instalacja potoczy się dalej. Gdy RockWheel będzie zainstalowany, zsynchronizuj iPoda z Finderem, aby odzyskać muzykę."
  },
  "convert_refused": {
   "head": "RockWheel nie może zmienić formatu tego iPoda",
   "text": "Jego dysk nie jest podzielony tak, jak RockWheel oczekuje dla iPoda Video, photo lub classic, więc nic nie zostało wymazane. Skopiuj raport do zgłoszenia."
  },
  "not_supported": {
   "head": "Ten iPod nie jest obsługiwany",
   "text": "RockWheel działa na iPodzie Video (5. i 5,5. generacji), iPodzie photo i iPodzie classic. Nic nie zostało zmienione."
  },
  "not_supported_layout": {
   "head": "Ten iPod nie jest obsługiwany",
   "text": {
    "mac": "RockWheel działa na iPodzie Video (5. i 5,5. generacji) i na iPodzie photo, a dysk tego iPoda nie jest ułożony tak jak ich. Jeśli to jeden z nich, odtwórz go w Finderze (to go wymaże), a potem zainstaluj RockWheel. Nic nie zostało zmienione.",
    "windows": "RockWheel działa na iPodzie Video (5. i 5,5. generacji) i na iPodzie photo, a dysk tego iPoda nie jest ułożony tak jak ich. Jeśli to jeden z nich, odtwórz go w iTunes lub Apple Devices (to go wymaże), a potem zainstaluj RockWheel. Nic nie zostało zmienione.",
    "linux": "RockWheel działa na iPodzie Video (5. i 5,5. generacji) i iPodzie photo, a dysk tego iPoda nie jest ułożony jak ich. Jeśli to jeden z nich, odtwórz go w Finderze na Macu lub w iTunes na PC (to go wymaże), potem zainstaluj RockWheel. Nic nie zostało zmienione."
   }
  },
  "old_firmware": {
   "head": "Ten iPod potrzebuje najpierw najnowszego oprogramowania Apple",
   "text": {
    "mac": "Ma oprogramowanie Apple {has}, a RockWheel potrzebuje {needs}. Zaznacz iPoda w Finderze i kliknij Uaktualnij, nie Odtwórz: uaktualnienie zachowuje muzykę. Potem uruchom RockWheel ponownie. Nic nie zostało zmienione.",
    "windows": "Ma oprogramowanie Apple {has}, a RockWheel potrzebuje {needs}. Zaznacz iPoda w iTunes i kliknij Uaktualnij, nie Odtwórz: uaktualnienie zachowuje muzykę. Potem uruchom RockWheel ponownie. Nic nie zostało zmienione.",
    "linux": "Ma oprogramowanie Apple {has}, a RockWheel potrzebuje {needs}. Zaznacz iPoda w Finderze na Macu lub w iTunes na PC i kliknij Uaktualnij, nie Odtwórz: uaktualnienie zachowuje muzykę. Potem uruchom RockWheel ponownie. Nic nie zostało zmienione."
   },
   "classicWhy": "Uaktualnij go przed instalacją RockWheel: późniejsze uaktualnienie usuwa program rozruchowy RockWheel."
  },
  "unreadable": {
   "head": "Nie można odczytać iPoda",
   "text": "Podłącz go ponownie i naciśnij Dalej."
  },
  "not_allowed": {
   "head": "Hasło nie zostało przyjęte",
   "text": {
    "mac": "Do odczytu i przygotowania dysku iPoda potrzebne jest hasło administratora. Nic nie zostało zmienione.",
    "windows": "Do odczytu i przygotowania dysku iPoda potrzebne jest hasło administratora. Nic nie zostało zmienione.",
    "linux": "Do odczytu i przygotowania dysku iPoda potrzebne jest hasło administratora. Nic nie zostało zmienione. Jeśli to konto nie ma jeszcze hasła, jak na nowym Steam Decku, otwórz Konsole i wpisz passwd."
   }
  },
  "no_password": {
   "head": "System nie mógł poprosić o hasło",
   "text": "Otwarcie dysku iPoda wymaga hasła. Na Steam Decku najpierw je ustaw: otwórz Konsole i wpisz passwd. Potem spróbuj ponownie. Nic nie zostało zmienione."
  },
  "no_udisks": {
   "head": "RockWheel potrzebuje udisks2",
   "text": "Znajduje i otwiera iPoda przez udisks2, który nie działa na tym komputerze. Zainstaluj pakiet udisks2 swojego systemu albo zainstaluj RockWheel skryptem w terminalu."
  },
  "no_bootloader_file": {
   "head": "Te pliki nie mogą przygotować nowego iPoda",
   "text": "Pierwsza instalacja wymaga bootloadera z wersji dla tego iPoda. Wybierz folder wersji albo zainstaluj najnowszą wersję. Nic nie zostało zmienione."
  },
  "prepare_refused": {
   "head": "Nie można przygotować iPoda",
   "text": "Jego oprogramowanie nie jest ułożone tak, jak oczekiwano. Skopiuj raport, aby zgłosić problem. Nic nie zostało zmienione."
  },
  "restore_ipod": {
   "head": "RockWheel nie może się zainstalować w oprogramowaniu tego iPoda",
   "text": {
    "mac": "Jego partycja oprogramowania jest ułożona tak, że instalator nie może jej bezpiecznie zmienić, więc nic nie zostało zmienione. Odtworzenie iPoda w Finderze układa ją od nowa: zaznacz go i kliknij Odtwórz iPoda. To wymazuje iPoda i usuwa zmiany, które inne aplikacje wprowadziły w jego oprogramowaniu Apple; potem ponownie zsynchronizuj muzykę. Następnie zainstaluj RockWheel.",
    "windows": "Jego partycja oprogramowania jest ułożona tak, że instalator nie może jej bezpiecznie zmienić, więc nic nie zostało zmienione. Odtworzenie iPoda w iTunes lub Apple Devices układa ją od nowa. To wymazuje iPoda i usuwa zmiany, które inne aplikacje wprowadziły w jego oprogramowaniu Apple; potem ponownie zsynchronizuj muzykę. Następnie zainstaluj RockWheel.",
    "linux": "Jego partycja oprogramowania jest ułożona w sposób, którego instalator nie może bezpiecznie zmienić, więc nic nie zostało zmienione. Odtworzenie iPoda w Finderze na Macu lub w iTunes na PC układa ją na nowo. To wymazuje iPoda i usuwa zmiany, które inne aplikacje wprowadziły w oprogramowaniu Apple; potem wgraj muzykę z powrotem. Następnie zainstaluj RockWheel."
   }
  },
  "cut_short": {
   "head": "Ostatnia instalacja została przerwana",
   "text": {
    "mac": "Kopia na tym komputerze tego, co ta instalacja zmieniła, jest uszkodzona lub jej brak, więc RockWheel nie może jej dokończyć ani cofnąć. Oprogramowanie iPoda może być zmienione tylko w połowie: odtwórz iPoda w Finderze (zaznacz go i kliknij Odtwórz iPoda; to go wymaże), a potem zainstaluj RockWheel.",
    "windows": "Kopia na tym komputerze tego, co ta instalacja zmieniła, jest uszkodzona lub jej brak, więc RockWheel nie może jej dokończyć ani cofnąć. Oprogramowanie iPoda może być zmienione tylko w połowie: odtwórz iPoda w iTunes lub Apple Devices (to go wymaże), a potem zainstaluj RockWheel.",
    "linux": "Kopia na tym komputerze tego, co zmieniła tamta instalacja, jest uszkodzona lub jej brak, więc RockWheel nie może jej dokończyć ani cofnąć. Oprogramowanie iPoda może być zmienione w połowie: odtwórz iPoda w Finderze na Macu lub w iTunes na PC (to go wymaże), potem zainstaluj RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel nie mógł zachować kopii zapasowej",
   "text": "Najpierw zachowuje na tym komputerze kopię tego, co zmienia, i nie udało mu się. Nic nie zostało zmienione."
  },
  "backup_room": {
   "head": "Na tym komputerze nie ma miejsca na kopię zapasową",
   "text": "Zanim RockWheel zmieni iPoda, zachowuje na tym komputerze kopię tego, co zmienia, i potrzebuje do tego {short_mb} MB wolnego miejsca. Zwolnij trochę miejsca i naciśnij Dalej. Nic nie zostało zmienione."
  },
  "unmount": {
   "head": "iPod jest używany",
   "text": "{by, select, none {Zamknij wszystkie okna na iPodzie i naciśnij Dalej. Nic nie zostało zmienione.} other {{by} używa iPoda. Zakończ tę aplikację i naciśnij Dalej. Nic nie zostało zmienione.}}"
  },
  "rolled_back": {
   "head": "Nie udało się przygotować iPoda",
   "text": "To, co zostało zapisane, nie odczytało się tak samo, więc RockWheel przywrócił iPoda do poprzedniego stanu. Podłącz go ponownie i naciśnij Dalej, aby spróbować jeszcze raz."
  },
  "restore_failed": {
   "head": "iPod został przygotowany tylko w połowie",
   "text": "RockWheel zachował na tym komputerze to, co zmienił. Podłącz iPoda ponownie i naciśnij Dalej: najpierw dokończy albo cofnie zmianę. Jeśli iPod w międzyczasie się nie uruchamia, jego tryb dysku nadal działa: przytrzymaj środkowy przycisk i Play podczas ponownego uruchamiania."
  },
  "backup_copy": {
   "head": "RockWheel nie mógł zachować swojej kopii zapasowej",
   "text": "Kopii zapasowej iPoda nie udało się skopiować do własnego folderu aplikacji, więc została tam, gdzie podaje raport. Skopiuj raport, aby zgłosić problem."
  },
  "fda_refused": {
   "head": "macOS nadal odmawia dostępu do dysku iPoda",
   "text": "Pełny dostęp do dysku jest włączony, a mimo to macOS nie pozwolił RockWheel dotrzeć do dysku iPoda. Skopiuj raport, aby zgłosić problem. Nic nie zostało zmienione."
  },
  "prepare_failed": {
   "head": "Nie udało się przygotować iPoda",
   "text": "Na iPodzie nic nie zostało zmienione. Szczegóły podają przyczynę; naciśnij Dalej, aby spróbować ponownie, i skopiuj raport, jeśli to się powtórzy."
  },
  "check_unknown": {
   "head": "Nie udało się odczytać dysku iPoda",
   "text": "Podłącz iPoda ponownie i naciśnij Dalej. Nic nie zostało zmienione."
  },
  "check_failed": {
   "head": "Nie udało się sprawdzić iPoda",
   "text": "Podłącz iPoda ponownie i naciśnij Dalej. Nic nie zostało zmienione."
  },
  "ipod_changed": {
   "head": "iPod się zmienił",
   "text": "Podłącz tylko tego iPoda, od którego zacząłeś, potem spróbuj jeszcze raz."
  },
  "write": {
   "head": "Kopiowanie zostało przerwane",
   "text": "Podłącz iPoda ponownie i naciśnij Dalej: aktualizacja będzie kontynuowana od tego miejsca. Do tego czasu iPod uruchamia poprzednią wersję."
  },
  "full": {
   "head": "iPod jest pełny",
   "text": "Zwolnij trochę miejsca i naciśnij Dalej. Do tego czasu iPod uruchamia poprzednią wersję."
  },
  "read": {
   "head": "Nie udało się ponownie odczytać kopii",
   "text": "Podłącz iPoda ponownie i naciśnij Dalej, aby sprawdzić ją jeszcze raz."
  },
  "remount": {
   "head": "Nie udało się sprawdzić kopii",
   "text": "{by, select, none {Zamknij wszystkie okna Findera na iPodzie i naciśnij Dalej.} other {{by} używa iPoda. Zakończ tę aplikację i naciśnij Dalej.}}",
   "lost": "Wolumin iPoda z muzyką nie zamontował się ponownie po tym, jak RockWheel odmontował go do sprawdzenia. Podłącz iPoda ponownie i naciśnij Dalej, aby sprawdzić kopię jeszcze raz.",
   "otherDisk": "Wolumin iPoda wrócił na dysku, o którym RockWheel nie może potwierdzić, że to ten iPod, więc nic z niego nie odczytano. Podłącz tylko tego iPoda, od którego zacząłeś, i naciśnij Dalej.",
   "busy": "Wolumin iPoda pozostał w użyciu, więc nie udało się go odmontować do sprawdzenia, a macOS nie podał, co go używa. Zakończ każdą aplikację, która może używać iPoda, i naciśnij Dalej."
  },
  "mismatch": {
   "head": "Kopia dwa razy się nie zgadzała",
   "text": "Plik odczytał się inaczej po ponownym zapisaniu. iPod może mieć problem z dyskiem: skopiuj raport, aby zgłosić problem, a potem naciśnij Dalej, aby spróbować jeszcze raz."
  },
  "generic": {
   "head": "Coś poszło nie tak",
   "text": "Skopiuj raport, aby zgłosić problem."
  },
  "afterErase": "iPod jest wymazany i ma teraz format Windows; oprogramowanie Apple nadal się na nim uruchamia. Kliknij Dalej, aby zainstalować RockWheel. Gdy będzie zainstalowany, zsynchronizuj iPoda z Finderem, aby odzyskać muzykę.",
  "erasedNote": "iPod jest już wymazany i ma format Windows: gdy RockWheel będzie zainstalowany, zsynchronizuj go z Finderem, aby odzyskać muzykę.",
  "nothingChanged": "Nic nie zostało zmienione.",
  "cancelledHead": "Okno hasła zostało anulowane",
  "classic_erase_failed": {
   "head": "Nie udało się wymazać iPoda",
   "text": "Nowy format się nie przyjął: iPod jest taki jak był, z Twoją muzyką. Podłącz go ponownie i spróbuj jeszcze raz."
  },
  "classic_unfinished": {
   "head": "Zmiana iPoda na format Windows nie została dokończona",
   "text": "iPod jest wymazany. Podłącz go ponownie w trybie dysku Apple i uruchom RockWheel: sformatuje iPoda jeszcze raz. Nie formatuj go w Windows."
  },
  "classic_damaged": {
   "head": "Nie udało się przywrócić dysku iPoda do poprzedniego stanu",
   "text": "iPod jest wymazany. Odtwórz go w Finderze lub iTunes: to go ponownie sformatuje, a synchronizacja przywróci Twoją muzykę. Skopiuj raport do zgłoszenia."
  },
  "classic_not_seen": {
   "head": "Komputer nie widzi nowego formatu iPoda",
   "text": "iPod jest wymazany i sformatowany dla Windows. Odłącz go, podłącz ponownie w trybie dysku Apple i uruchom RockWheel: zainstaluje stamtąd."
  },
  "remove_failed": {
   "head": "Nie udało się usunąć RockWheel",
   "text": "Nic nie zostało zmienione. Szczegóły podają przyczynę."
  },
  "remove_damaged": {
   "head": "Partycja oprogramowania iPoda może być uszkodzona",
   "text": "Zapisane dane nie odczytały się tak samo, a poprzedniej zawartości nie udało się przywrócić. Odtwórz iPoda w Finderze lub iTunes: to go wymaże, a synchronizacja przywróci Twoją muzykę. Skopiuj raport do zgłoszenia."
  },
  "remove_nothing": {
   "head": "Na tym iPodzie nie ma programu rozruchowego RockWheel",
   "text": "Już uruchamia oprogramowanie Apple. Nic nie zostało zmienione."
  }
 },
 "stopped": {
  "head": "Zatrzymano",
  "text": "Aktualizacja nie jest ukończona. Do tego czasu iPod uruchamia poprzednią wersję. Następnym razem aplikacja zaproponuje jej dokończenie.",
  "textEarly": "Na iPodzie nic nie zostało zmienione."
 },
 "copyReport": "Kopiuj raport",
 "copied": "Skopiowano",
 "continueButton": "Dalej",
 "finishButton": "Dokończ aktualizację",
 "back": "Wstecz",
 "details": "Szczegóły",
 "fda": {
  "head": "Pozwól RockWheel dotrzeć do dysku iPoda",
  "text": "macOS nie pozwolił RockWheel odczytać ani przygotować dysku iPoda, nawet z Twoim hasłem. Raz potrzebny jest mu pełny dostęp do dysku:",
  "steps": [
   "Otwórz Ustawienia systemowe › Prywatność i ochrona › Pełny dostęp do dysku.",
   "Włącz RockWheel. Jeśli nie ma go na liście, dodaj go przyciskiem +: jest w Aplikacjach.",
   "Jeśli macOS poprosi o zakończenie RockWheel, zgódź się i otwórz go ponownie.",
   "Naciśnij Spróbuj ponownie."
  ],
  "open": "Otwórz Ustawienia",
  "again": "Spróbuj ponownie",
  "note": "RockWheel używa go tylko do dysku iPoda. Później możesz ponownie wyłączyć ten dostęp."
 },
 "options": {
  "head": "Opcje",
  "games": {
   "title": "Dodatkowe gry",
   "text": "Osiem gier z Rockboksa w Dodatki › Gry, aktualizowanych z każdą aktualizacją.",
   "always": "{games} są zawsze dostępne.",
   "pendingOn": "Dodatkowe gry zostaną dodane przy instalacji lub aktualizacji.",
   "pendingOff": "Dodatkowe gry zostaną usunięte przy instalacji lub aktualizacji.",
   "pendingAdd": "{n, plural, one {Gra {games} zostanie dodana przy instalacji lub aktualizacji.} few {Gry {games} zostaną dodane przy instalacji lub aktualizacji.} many {Gry {games} zostaną dodane przy instalacji lub aktualizacji.} other {Gry {games} zostaną dodane przy instalacji lub aktualizacji.}}",
   "pendingDrop": "{n, plural, one {Gra {games} zostanie usunięta przy instalacji lub aktualizacji.} few {Gry {games} zostaną usunięte przy instalacji lub aktualizacji.} many {Gry {games} zostaną usunięte przy instalacji lub aktualizacji.} other {Gry {games} zostaną usunięte przy instalacji lub aktualizacji.}}",
   "noIpod": "Podłącz iPoda, aby wybrać.",
   "noGames": "Najnowsza wersja nie ma dodatkowych gier dla tego iPoda.",
   "names": {
    "2048": "2048",
    "bubbles": "Bąbelki",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Cegły",
    "solitaire": "Pasjans",
    "jewels": "Klejnoty",
    "minesweeper": "Saper",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Foldery playlist",
   "text": {
    "mac": "Finder nie synchronizuje folderów playlist z tym iPodem. Przenieś je z Muzyki, a pojawią się po następnej synchronizacji.",
    "windows": "iTunes nie synchronizuje folderów playlist z tym iPodem. Przenieś je z iTunes, a pojawią się po następnej synchronizacji."
   },
   "more": {
    "mac": "Gdy zmienisz foldery, przenieś je ponownie. Na iPoda trafiają tylko nazwy folderów i to, jakie playlisty w nich są.",
    "windows": "Gdy zmienisz foldery, przenieś je ponownie. Na iPoda trafiają tylko nazwy folderów i to, jakie playlisty w nich są."
   },
   "hint": {
    "mac": "macOS raz zapyta, czy RockWheel może odczytywać Twoje playlisty w Muzyce.",
    "windows": "Potrzebny jest iTunes ze strony Apple: tego ze sklepu Microsoft Store nie da się odczytać."
   },
   "go": {
    "mac": "Przenieś z Muzyki",
    "windows": "Przenieś z iTunes"
   },
   "reading": {
    "mac": "Odczytywanie Twoich playlist w Muzyce…",
    "windows": "Odczytywanie Twoich playlist w iTunes…"
   },
   "done": "{folders, plural, one {# folder z {playlists, plural, one {# playlistą} few {# playlistami} many {# playlistami} other {# playlisty}} trafił na iPoda. Pojawi się po następnej synchronizacji.} few {# foldery z {playlists, plural, one {# playlistą} few {# playlistami} many {# playlistami} other {# playlisty}} trafiły na iPoda. Pojawią się po następnej synchronizacji.} many {# folderów z {playlists, plural, one {# playlistą} few {# playlistami} many {# playlistami} other {# playlisty}} trafiło na iPoda. Pojawią się po następnej synchronizacji.} other {# folderu z {playlists, plural, one {# playlistą} few {# playlistami} many {# playlistami} other {# playlisty}} trafiło na iPoda. Pojawią się po następnej synchronizacji.}}",
   "none": {
    "mac": "Muzyka nie ma folderów playlist, więc nic nie zostało zapisane: iPod zachowuje foldery, które ma. Jeśli Muzyka dopiero się otworzyła, poczekaj, aż wczyta się biblioteka, i spróbuj ponownie.",
    "windows": "iTunes nie ma folderów playlist, więc nic nie zostało zapisane: iPod zachowuje foldery, które ma. Jeśli iTunes dopiero się otworzył, poczekaj, aż wczyta się biblioteka, i spróbuj ponownie."
   },
   "needsRockWheel": "Najpierw zainstaluj RockWheel, bo foldery trafiają do jego własnego folderu na iPodzie.",
   "openAutomation": "Otwórz Ustawienia",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel nie ma pozwolenia na odczyt Muzyki. W Ustawieniach systemowych › Prywatność i ochrona › Automatyzacja włącz Muzykę pod RockWheel i spróbuj ponownie. Nic nie zostało zapisane.",
     "windows": "iTunes odmówił. Nic nie zostało zapisane."
    },
    "no_answer": {
     "mac": "Muzyka nie odpowiedziała. Otwórz Muzykę, zamknij wszystkie wyświetlane przez nią okna i spróbuj ponownie. Nic nie zostało zapisane.",
     "windows": "iTunes nie odpowiedział. Otwórz iTunes, zamknij wszystkie wyświetlane przez niego okna i spróbuj ponownie. Nic nie zostało zapisane."
    },
    "no_itunes": "Nie udało się połączyć z iTunes. Zainstaluj iTunes ze strony Apple (tego ze sklepu Microsoft Store nie da się odczytać), otwórz go raz i spróbuj ponownie. Nic nie zostało zapisane.",
    "unreadable": {
     "mac": "Nie udało się odczytać odpowiedzi Muzyki. Nic nie zostało zapisane.",
     "windows": "Nie udało się odczytać odpowiedzi iTunes. Nic nie zostało zapisane."
    },
    "failed": {
     "mac": "Odczyt playlist w Muzyce nie powiódł się. Nic nie zostało zapisane.",
     "windows": "Odczyt playlist w iTunes nie powiódł się. Nic nie zostało zapisane."
    },
    "no_rockwheel": "Najpierw zainstaluj RockWheel: foldery trafiają do jego własnego folderu na iPodzie. Nic nie zostało zapisane.",
    "no_ipod": "Podłącz iPoda i spróbuj ponownie. Nic nie zostało zapisane.",
    "more_than_one": "Podłączono więcej niż jednego iPoda. Zostaw tylko jednego i spróbuj ponownie. Nic nie zostało zapisane.",
    "mac_formatted": "Ten iPod najpierw potrzebuje formatu Windows (FAT32). Nic nie zostało zapisane.",
    "no_volume": "Brakuje woluminu muzyki iPoda. Poczekaj chwilę i spróbuj ponownie. Nic nie zostało zapisane.",
    "ipod_changed": "iPod zmienił się podczas odczytu playlist. Podłącz go ponownie i spróbuj ponownie. Nic nie zostało zapisane.",
    "write": "Nie udało się zapisać folderów na iPodzie. Podłącz go ponownie i przenieś je jeszcze raz.",
    "generic": "Coś poszło nie tak. Nic nie zostało zapisane."
   }
  },
  "covers": {
   "title": "Okładki",
   "line": {
    "awaitingSync": "Okładki nie są jeszcze zsynchronizowane. Zsynchronizuj iPoda.",
    "waiting": "{n, plural, one {# okładka nie jest jeszcze zsynchronizowana. Zsynchronizuj ponownie.} few {# okładki nie są jeszcze zsynchronizowane. Zsynchronizuj ponownie.} many {# okładek nie jest jeszcze zsynchronizowanych. Zsynchronizuj ponownie.} other {Okładki jeszcze niezsynchronizowane: #. Zsynchronizuj ponownie.}}",
    "cantShow": "{n, plural, one {iPod nie może pokazać # okładki. Kliknij przycisk poniżej, aby zrobić kopię, którą pokaże.} few {iPod nie może pokazać # okładek. Kliknij przycisk poniżej, aby zrobić kopie, które pokaże.} many {iPod nie może pokazać # okładek. Kliknij przycisk poniżej, aby zrobić kopie, które pokaże.} other {iPod nie może pokazać # okładki. Kliknij przycisk poniżej, aby zrobić kopie, które pokaże.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# utwór nie ma okładki w Muzyce. Dodaj ją w Muzyce, a potem zsynchronizuj.} few {# utwory nie mają okładki w Muzyce. Dodaj ją w Muzyce, a potem zsynchronizuj.} many {# utworów nie ma okładki w Muzyce. Dodaj ją w Muzyce, a potem zsynchronizuj.} other {# utworu nie ma okładki w Muzyce. Dodaj ją w Muzyce, a potem zsynchronizuj.}}",
     "windows": "{n, plural, one {# utwór nie ma okładki w iTunes. Dodaj ją w iTunes, a potem zsynchronizuj.} few {# utwory nie mają okładki w iTunes. Dodaj ją w iTunes, a potem zsynchronizuj.} many {# utworów nie ma okładki w iTunes. Dodaj ją w iTunes, a potem zsynchronizuj.} other {# utworu nie ma okładki w iTunes. Dodaj ją w iTunes, a potem zsynchronizuj.}}",
     "linux": "{n, plural, one {# utwór nie ma okładki w aplikacji, z którą synchronizujesz. Dodaj ją tam, a potem zsynchronizuj.} few {# utwory nie mają okładki w aplikacji, z którą synchronizujesz. Dodaj ją tam, a potem zsynchronizuj.} many {# utworów nie ma okładki w aplikacji, z którą synchronizujesz. Dodaj ją tam, a potem zsynchronizuj.} other {# utworu nie ma okładki w aplikacji, z którą synchronizujesz. Dodaj ją tam, a potem zsynchronizuj.}}"
    },
    "blurry": "Niektóre okładki wyglądają na rozmyte w menu głównym. Wybierz na iPodzie „Odbuduj zsynchronizowane okładki”, a potem zsynchronizuj.",
    "allFine": "Wszystkie okładki są na iPodzie."
   },
   "go": "Zrób okładki dla utworów dodanych ręcznie",
   "goCount": "{n, plural, one {Zrób okładki dla # utworu dodanego ręcznie} few {Zrób okładki dla # utworów dodanych ręcznie} many {Zrób okładki dla # utworów dodanych ręcznie} other {Zrób okładki dla # utworu dodanego ręcznie}}",
   "synced": "Zsynchronizowane utwory dostają okładki z komputera.",
   "allSynced": "Wszystkie utwory na tym iPodzie są zsynchronizowane. Ich okładki pochodzą z komputera."
  },
  "extcovers": {
   "hint": "Obrazy pochodzą z samych utworów albo z plików cover.jpg lub folder.jpg obok nich.",
   "stop": "Zatrzymaj",
   "stopping": "Zatrzymywanie…",
   "reading": "Odczytywanie utworów na iPodzie…",
   "readingCount": "Odczytywanie utworów na iPodzie… {done} z {total}",
   "making": "Tworzenie okładek… {done} z {total}",
   "writing": "Zapisywanie okładek na iPodzie…",
   "done": "{n, plural, one {# okładka trafiła na iPoda.} few {# okładki trafiły na iPoda.} many {# okładek trafiło na iPoda.} other {# okładki trafiło na iPoda.}}",
   "leftOut": "{n, plural, one {# się nie zmieściła. iPod zrobi ją sam, jeśli zdoła.} few {# się nie zmieściły. iPod sam zrobi te, które zdoła.} many {# się nie zmieściło. iPod sam zrobi te, które zdoła.} other {# się nie zmieściło. iPod sam zrobi te, które zdoła.}}",
   "clashing": "{n, plural, one {# obraz zostawiono iPodowi: zaczyna się i kończy jak inny, a iPod by je pomylił.} few {# obrazy zostawiono iPodowi: każdy zaczyna się i kończy jak inny, a iPod by je pomylił.} many {# obrazów zostawiono iPodowi: każdy zaczyna się i kończy jak inny, a iPod by je pomylił.} other {# obrazu zostawiono iPodowi: każdy zaczyna się i kończy jak inny, a iPod by je pomylił.}}",
   "undecodable": "{n, plural, one {Nie udało się odczytać # obrazu.} few {Nie udało się odczytać # obrazów.} many {Nie udało się odczytać # obrazów.} other {Nie udało się odczytać # obrazu.}}",
   "eject": "Wysuń go, a pojawią się, gdy zaktualizuje swoją bibliotekę.",
   "noPictures": "Żaden z utworów dodanych ręcznie nie ma obrazu – ani w utworze, ani obok niego.",
   "allKnown": "iPod ma już okładki wszystkich utworów dodanych ręcznie.",
   "knownRest": "Pozostałe iPod już ma.",
   "unreadable": "Nie udało się odczytać obrazów tych utworów. Nic nie zostało zapisane.",
   "noRoom": "Na iPodzie nie ma miejsca na okładki. Zwolnij trochę miejsca i spróbuj ponownie. Nic nie zostało zapisane.",
   "stopped": "Zatrzymano. Nic nie zostało zapisane.",
   "needsRockWheel": "Najpierw zainstaluj RockWheel, bo okładki trafiają do jego własnego folderu na iPodzie.",
   "errors": {
    "older": "Najpierw zaktualizuj RockWheel: wersja na tym iPodzie nie przyjmuje okładek z komputera. Nic nie zostało zapisane.",
    "read": "Nie udało się odczytać utworów na iPodzie. Podłącz go ponownie i spróbuj jeszcze raz. Nic nie zostało zapisane.",
    "not_allowed": "macOS nie pozwala RockWheel odczytać iPoda: zezwól na to w Ustawieniach systemowych › Prywatność i ochrona › Pliki i foldery › RockWheel › Woluminy wymienne. Nic nie zostało zapisane.",
    "not_allowed_old": "macOS nie pozwala RockWheel odczytać iPoda: zezwól na to w Preferencjach systemowych › Ochrona i prywatność › Prywatność › Pliki i foldery › RockWheel › Woluminy wymienne. Nic nie zostało zapisane.",
    "write": "Nie udało się zapisać okładek na iPodzie. Podłącz go ponownie i spróbuj jeszcze raz."
   }
  },
  "damaged": {
   "title": "Uszkodzone pliki",
   "none": "iPod nie zauważył żadnych uszkodzonych plików.",
   "songs": "{n, plural, one {# utwór jest uszkodzony.} few {# utwory są uszkodzone.} many {# utworów jest uszkodzonych.} other {# utworu jest uszkodzone.}}",
   "albums": "{n, plural, one {Okładki # albumu są uszkodzone.} few {Okładki # albumów są uszkodzone.} many {Okładki # albumów są uszkodzone.} other {Okładki # albumu są uszkodzone.}}",
   "both": "{songs, plural, one {# utwór} few {# utwory} many {# utworów} other {# utworu}} i {albums, plural, one {okładki # albumu} few {okładki # albumów} many {okładki # albumów} other {okładki # albumu}} są uszkodzone.",
   "pictures": "{n, plural, one {iPod nie może odczytać # obrazu.} few {iPod nie może odczytać # obrazów.} many {iPod nie może odczytać # obrazów.} other {iPod nie może odczytać # obrazu.}}",
   "review": "Przejrzyj…",
   "under": {
    "mac": "RockWheel znajduje uszkodzone pliki w logach, które iPod zapisuje przy każdym podłączeniu. Lista zostaje na tym Macu.",
    "windows": "RockWheel znajduje uszkodzone pliki w logach, które iPod zapisuje przy każdym podłączeniu. Lista zostaje na tym komputerze.",
    "linux": "RockWheel znajduje uszkodzone pliki w logach, które iPod zapisuje przy każdym podłączeniu. Lista zostaje na tym komputerze."
   }
  },
  "language": {
   "title": "Język",
   "automatic": "Automatycznie: {language}"
  }
 },
 "logs": {
  "head": "Wyślij logi iPoda",
  "sub": "RockWheel umieści te pliki z iPoda w jednym pliku zip w folderze Pobrane. Zip wysyłasz samodzielnie, e-mailem lub przez GitHub.",
  "what": {
   "health": "błędy, bateria, uśpienie i szybkości procesora",
   "crash": "awarie i zawieszenia",
   "accessory": "komunikaty między iPodem a samochodem, stacją dokującą lub pilotem",
   "drive": "model i funkcje dysku, bez numeru seryjnego",
   "older": "starsze wpisy z {name}"
  },
  "tooBig": "ponad 1 MB, pominięty",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "około {size}",
  "hide": "Pomiń nazwy utworów i ścieżki",
  "named": "{n, plural, =0 {Żaden wiersz nie zawiera nazwy utworu, albumu ani pliku.} one {# wiersz zawiera nazwę utworu, albumu lub pliku. Zamiast niej pojawi się <song 1>, <album 1> lub podobna.} few {# wiersze zawierają nazwy utworów, albumów lub plików. Zamiast nich pojawią się <song 1>, <album 1> i tak dalej.} many {# wierszy zawiera nazwy utworów, albumów lub plików. Zamiast nich pojawią się <song 1>, <album 1> i tak dalej.} other {# wiersza zawiera nazwy utworów, albumów lub plików. Zamiast nich pojawią się <song 1>, <album 1> i tak dalej.}}",
  "car": "Nazwy w komunikatach między iPodem a samochodem też są pomijane.",
  "githubHides": "Dla GitHuba nazwy utworów i ścieżki są zawsze pomijane.",
  "note": "Co się stało? (opcjonalnie)",
  "notePublic": "Na GitHubie Twoja notatka jest publiczna. Staje się tytułem i treścią zgłoszenia.",
  "placeholder": "Na przykład: iPod zawiesił się po otwarciu Cover Flow.",
  "preview": "Pokaż, co zostanie wysłane",
  "legend": "Wyróżnione słowa zastępują nazwy. Reszta jest dokładnie taka, jak zapisał ją iPod.",
  "legendRaw": "To jest dokładnie to, co zapisał iPod.",
  "ways": "E-mail trafia tylko do autora RockWheel. Zgłoszenie na GitHubie i logi w nim może przeczytać każdy.",
  "cancel": "Anuluj",
  "github": "Otwórz zgłoszenie na GitHubie",
  "email": "Utwórz e-mail",
  "done": "Gotowe",
  "reading": "Odczytywanie logów z iPoda…",
  "busy": "Poczekaj, aż RockWheel skończy pracę z iPodem, i spróbuj ponownie.",
  "readFailed": "Nie udało się odczytać logów z iPoda. Podłącz go ponownie i spróbuj jeszcze raz.",
  "none": "Ten iPod nie ma jeszcze logów.",
  "saveFailed": "Nie udało się zapisać pliku zip w folderze Pobrane.",
  "saved": "{hidden, select, yes {{zip} jest w folderze Pobrane, bez nazw utworów i ścieżek.} other {{zip} jest w folderze Pobrane, z logami dokładnie takimi, jak zapisał je iPod.}}",
  "mail": {
   "head": "Twój e-mail jest gotowy",
   "composed": {
    "mac": "W Mailu czeka nowa wiadomość do autora RockWheel, z plikiem zip i Twoją notatką. Sprawdź wiadomość i kliknij Wyślij w Mailu.",
    "windows": "W Twoim programie pocztowym czeka nowa wiadomość do autora RockWheel, z plikiem zip i Twoją notatką. Sprawdź wiadomość i wyślij ją."
   },
   "composedNote": "W Twoim programie pocztowym czeka nowa wiadomość do autora RockWheel, z Twoją notatką. Sprawdź wiadomość i wyślij ją.",
   "ifMissing": "Jeśli pliku zip nie ma w wiadomości, przeciągnij go do niej z folderu Pobrane.",
   "dragIn": "Przeciągnij plik zip do wiadomości z folderu Pobrane.",
   "anyAccount": "Możesz też wysłać plik zip z dowolnego konta e-mail na adres {address}.",
   "noApp": "Nie otworzył się żaden program pocztowy. Wyślij plik zip z dowolnego konta e-mail na adres {address}."
  },
  "issue": {
   "head": "Dokończ zgłoszenie na GitHubie",
   "opened": "W przeglądarce jest otwarte nowe zgłoszenie. Twoja notatka, model iPoda i obie wersje są już wpisane.",
   "noBrowser": "Przeglądarka się nie otworzyła. Utwórz zgłoszenie pod adresem {address}, a potem przeciągnij plik zip do jego treści.",
   "steps": [
    "Zaloguj się do GitHuba, jeśli o to poprosi.",
    "Przeciągnij plik zip z folderu Pobrane do treści zgłoszenia.",
    "Kliknij Create."
   ],
   "publicHead": "Zgłoszenie jest publiczne.",
   "public": "Każdy może przeczytać je i logi, dlatego dla GitHuba nazwy utworów i ścieżki są zawsze pomijane."
  }
 },
 "report": {
  "head": "Uszkodzone pliki na iPodzie",
  "sub": "{since, select, none {Naprawiony plik zniknie z tej listy po następnej aktualizacji biblioteki na iPodzie.} other {Znalezione przez iPoda od {since}. Naprawiony plik zniknie z tej listy po następnej aktualizacji biblioteki na iPodzie.}}",
  "synced": "Zsynchronizowany",
  "syncedSongs": "{n, plural, one {# zsynchronizowany utwór} few {# zsynchronizowane utwory} many {# zsynchronizowanych utworów} other {# zsynchronizowanego utworu}}",
  "how": "{how, select, before {zatrzymał się przed pierwszym dźwiękiem} after {zatrzymał się po rozpoczęciu odtwarzania} other {nie udało się odczytać jego tagów}}",
  "now": "{now, select, gone {od tego czasu usunięty} other {od tego czasu zastąpiony}}",
  "picture": "{p, select, folder {obraz folderu} other {obraz w utworze}}",
  "frozeFile": "Plik {format} o rozmiarze {size}",
  "songs": "{n, plural, one {# utwór} few {# utwory} many {# utworów} other {# utworu}}",
  "songsNamed": "{n, plural, one {# utwór wymieniony z nazwy} few {# utwory wymienione z nazwy} many {# utworów wymienionych z nazwy} other {# utworu wymienionego z nazwy}}",
  "allOf": "{n, plural, one {jedyny utwór folderu} few {wszystkie # utwory folderu} many {wszystkie # utworów folderu} other {wszystkie # utworu folderu}}",
  "ofIts": "{n} z {total, plural, one {# utworu folderu} few {# utworów folderu} many {# utworów folderu} other {# utworu folderu}}",
  "more": {
   "songs": "{n, plural, one {Pokaż jeszcze # utwór} few {Pokaż jeszcze # utwory} many {Pokaż jeszcze # utworów} other {Pokaż jeszcze # utworu}}",
   "files": "{n, plural, one {Pokaż jeszcze # plik} few {Pokaż jeszcze # pliki} many {Pokaż jeszcze # plików} other {Pokaż jeszcze # pliku}}",
   "albums": "{n, plural, one {Pokaż jeszcze # album} few {Pokaż jeszcze # albumy} many {Pokaż jeszcze # albumów} other {Pokaż jeszcze # albumu}}",
   "pictures": "{n, plural, one {Pokaż jeszcze # obraz} few {Pokaż jeszcze # obrazy} many {Pokaż jeszcze # obrazów} other {Pokaż jeszcze # obrazu}}"
  },
  "named": {
   "plays": "{n, plural, one {iPod wymienia z nazwy tylko kilka utworów naraz, więc # kolejne nieudane odtworzenie nie ma nazwy.} few {iPod wymienia z nazwy tylko kilka utworów naraz, więc # kolejne nieudane odtworzenia nie mają nazwy.} many {iPod wymienia z nazwy tylko kilka utworów naraz, więc # kolejnych nieudanych odtworzeń nie ma nazwy.} other {iPod wymienia z nazwy tylko kilka utworów naraz, więc # kolejnego nieudanego odtworzenia nie ma nazwy.}}",
   "albums": "{total, plural, one {iPod wymienił {n} z # albumu. Jedno odbudowanie okładek go naprawi.} few {iPod wymienił pierwsze {n} z # albumów. Jedno odbudowanie okładek naprawi wszystkie.} many {iPod wymienił pierwsze {n} z # albumów. Jedno odbudowanie okładek naprawi wszystkie.} other {iPod wymienił pierwsze {n} z # albumu. Jedno odbudowanie okładek naprawi wszystkie.}}",
   "some": "{total, plural, one {iPod wymienił {n} z #. Naraz wymienia tylko kilka. Napraw te i wysuń iPoda. Po aktualizacji biblioteki podłącz go ponownie, aby zobaczyć kolejne.} few {iPod wymienił {n} z #. Naraz wymienia tylko kilka. Napraw te i wysuń iPoda. Po aktualizacji biblioteki podłącz go ponownie, aby zobaczyć kolejne.} many {iPod wymienił {n} z #. Naraz wymienia tylko kilka. Napraw te i wysuń iPoda. Po aktualizacji biblioteki podłącz go ponownie, aby zobaczyć kolejne.} other {iPod wymienił {n} z #. Naraz wymienia tylko kilka. Napraw te i wysuń iPoda. Po aktualizacji biblioteki podłącz go ponownie, aby zobaczyć kolejne.}}",
   "list": "{total, plural, one {Lista iPoda wymienia {n} z #. Gdy naprawisz te, następna aktualizacja biblioteki pokaże resztę.} few {Lista iPoda wymienia {n} z #. Gdy naprawisz te, następna aktualizacja biblioteki pokaże resztę.} many {Lista iPoda wymienia {n} z #. Gdy naprawisz te, następna aktualizacja biblioteki pokaże resztę.} other {Lista iPoda wymienia {n} z #. Gdy naprawisz te, następna aktualizacja biblioteki pokaże resztę.}}"
  },
  "groups": {
   "left_out": {
    "title": "Utwory pominięte w bibliotece",
    "text": "{n, plural, one {iPod nie może odczytać jego tagów, więc nie pokazuje go w Muzyce. Został skopiowany na iPoda bez synchronizacji.} few {iPod nie może odczytać ich tagów, więc nie pokazuje ich w Muzyce. Zostały skopiowane na iPoda bez synchronizacji.} many {iPod nie może odczytać ich tagów, więc nie pokazuje ich w Muzyce. Zostały skopiowane na iPoda bez synchronizacji.} other {iPod nie może odczytać ich tagów, więc nie pokazuje ich w Muzyce. Zostały skopiowane na iPoda bez synchronizacji.}}",
    "advice": "Wstaw w jego miejsce dobrą kopię albo usuń plik. iPod odczyta go ponownie przy następnej aktualizacji biblioteki."
   },
   "not_played": {
    "title": "Utwory, które się nie odtworzyły",
    "text": "{n, plural, one {iPod nie mógł go odtworzyć z powodu błędu w pliku.} few {iPod nie mógł ich odtworzyć z powodu błędów w plikach.} many {iPod nie mógł ich odtworzyć z powodu błędów w plikach.} other {iPod nie mógł ich odtworzyć z powodu błędów w plikach.}}",
    "advice": {
     "mac": "{has, select, synced {Odtwórz utwór w Muzyce na tym Macu. Jeśli i tam się nie odtwarza, uszkodzony jest sam utwór, więc zastąp go w Muzyce i zsynchronizuj. Jeśli się odtwarza, wyślij logi iPoda.} sideloaded {Wstaw w jego miejsce dobrą kopię albo usuń plik.} other {Odtwórz zsynchronizowany utwór w Muzyce na tym Macu. Jeśli i tam się nie odtwarza, uszkodzony jest sam utwór, więc zastąp go w Muzyce i zsynchronizuj. Jeśli się odtwarza, wyślij logi iPoda. Plik dodany ręcznie zastąp dobrą kopią albo usuń.}}",
     "windows": "{has, select, synced {Odtwórz utwór w iTunes na tym komputerze. Jeśli i tam się nie odtwarza, uszkodzony jest sam utwór, więc zastąp go w iTunes i zsynchronizuj. Jeśli się odtwarza, wyślij logi iPoda.} sideloaded {Wstaw w jego miejsce dobrą kopię albo usuń plik.} other {Odtwórz zsynchronizowany utwór w iTunes na tym komputerze. Jeśli i tam się nie odtwarza, uszkodzony jest sam utwór, więc zastąp go w iTunes i zsynchronizuj. Jeśli się odtwarza, wyślij logi iPoda. Plik dodany ręcznie zastąp dobrą kopią albo usuń.}}",
     "linux": "{has, select, synced {Odtwórz utwór w aplikacji, z którą synchronizujesz. Jeśli i tam się nie odtwarza, uszkodzony jest sam utwór, więc zastąp go tam i zsynchronizuj. Jeśli się odtwarza, wyślij logi iPoda.} sideloaded {Wstaw w jego miejsce dobrą kopię albo usuń plik.} other {Odtwórz zsynchronizowany utwór w aplikacji, z którą synchronizujesz. Jeśli i tam się nie odtwarza, uszkodzony jest sam utwór, więc zastąp go tam i zsynchronizuj. Jeśli się odtwarza, wyślij logi iPoda. Plik dodany ręcznie zastąp dobrą kopią albo usuń.}}"
    }
   },
   "froze": {
    "title": "Pliki, na których iPod się zawiesił",
    "text": "{n, plural, one {iPod zawiesił się lub uruchomił ponownie podczas odczytu tagów tego pliku. Teraz pomija ten plik w bibliotece, dopóki plik się nie zmieni.} few {iPod zawiesił się lub uruchomił ponownie podczas odczytu tagów tych plików. Teraz pomija je w bibliotece, dopóki się nie zmienią.} many {iPod zawiesił się lub uruchomił ponownie podczas odczytu tagów tych plików. Teraz pomija je w bibliotece, dopóki się nie zmienią.} other {iPod zawiesił się lub uruchomił ponownie podczas odczytu tagów tych plików. Teraz pomija je w bibliotece, dopóki się nie zmienią.}}",
    "advice": "Wstaw w jego miejsce dobrą kopię albo usuń plik."
   },
   "noise": {
    "title": "Albumy z uszkodzonymi zsynchronizowanymi okładkami",
    "text": "{n, plural, one {Część okładek zsynchronizowanych na iPoda dla tego albumu jest uszkodzona. iPod pokazuje inną dobrą kopię okładki, jeśli ją ma, a jeśli nie, nie pokazuje żadnej.} few {Część okładek zsynchronizowanych na iPoda dla tych albumów jest uszkodzona. iPod pokazuje inną dobrą kopię okładki, jeśli ją ma, a jeśli nie, nie pokazuje żadnej.} many {Część okładek zsynchronizowanych na iPoda dla tych albumów jest uszkodzona. iPod pokazuje inną dobrą kopię okładki, jeśli ją ma, a jeśli nie, nie pokazuje żadnej.} other {Część okładek zsynchronizowanych na iPoda dla tych albumów jest uszkodzona. iPod pokazuje inną dobrą kopię okładki, jeśli ją ma, a jeśli nie, nie pokazuje żadnej.}}",
    "advice": "Wybierz na iPodzie „Odbuduj zsynchronizowane okładki”, a potem zsynchronizuj. Ta synchronizacja kopiuje każdą okładkę ponownie i może trochę potrwać."
   },
   "cant_show": {
    "title": "Okładki, których iPod nie może pokazać",
    "text": "{n, plural, one {Ten utwór dodany ręcznie ma obraz w formacie PNG lub progresywnym JPEG, a iPod takich nie pokazuje.} few {Te utwory dodane ręcznie mają obrazy w formacie PNG lub progresywnym JPEG, a iPod takich nie pokazuje.} many {Te utwory dodane ręcznie mają obrazy w formacie PNG lub progresywnym JPEG, a iPod takich nie pokazuje.} other {Te utwory dodane ręcznie mają obrazy w formacie PNG lub progresywnym JPEG, a iPod takich nie pokazuje.}}",
    "advice": "RockWheel może zrobić kopie, które iPod pokaże."
   },
   "pictures": {
    "title": "Obrazy, których iPod nie może odczytać",
    "text": "{n, plural, one {Ten obraz utworu dodanego ręcznie jest uszkodzony lub jest w formacie, którego iPod nie odczytuje.} few {Te obrazy utworów dodanych ręcznie są uszkodzone lub są w formacie, którego iPod nie odczytuje.} many {Te obrazy utworów dodanych ręcznie są uszkodzone lub są w formacie, którego iPod nie odczytuje.} other {Te obrazy utworów dodanych ręcznie są uszkodzone lub są w formacie, którego iPod nie odczytuje.}}",
    "advice": "Otwórz obraz w edytorze grafiki i zapisz go ponownie jako JPEG."
   }
  },
  "unplugged": "{n, plural, one {iPod został raz odłączony bez wysunięcia po tym, jak komputer coś na nim zapisał. Wysuwaj go przed odłączeniem, bo plik, który jest jeszcze zapisywany, może się uszkodzić.} few {iPod został # razy odłączony bez wysunięcia po tym, jak komputer coś na nim zapisał. Wysuwaj go przed odłączeniem, bo plik, który jest jeszcze zapisywany, może się uszkodzić.} many {iPod został # razy odłączony bez wysunięcia po tym, jak komputer coś na nim zapisał. Wysuwaj go przed odłączeniem, bo plik, który jest jeszcze zapisywany, może się uszkodzić.} other {iPod został # razy odłączony bez wysunięcia po tym, jak komputer coś na nim zapisał. Wysuwaj go przed odłączeniem, bo plik, który jest jeszcze zapisywany, może się uszkodzić.}}",
  "limits": "Ta lista zawiera tylko to, co zauważył iPod. MP3 gra dalej mimo uszkodzonego fragmentu, a inne uszkodzone utwory iPod znajduje dopiero wtedy, gdy je odtwarza."
 },
 "lastfm": {
  "send": "Wysyłaj moje odsłuchania do Last.fm",
  "text": {
   "mac": "Gdy podłączasz iPoda z RockWheel, utwory, które odtworzył, trafiają na Twoje konto Last.fm. Dopóki to jest włączone, RockWheel trzyma ikonę na pasku menu.",
   "windows": "Gdy podłączasz iPoda z RockWheel, utwory, które odtworzył, trafiają na Twoje konto Last.fm. Dopóki to jest włączone, RockWheel trzyma ikonę w obszarze powiadomień."
  },
  "signingIn": "Zezwól RockWheel na stronie Last.fm w przeglądarce, a potem wróć tutaj.",
  "openPage": "Otwórz stronę ponownie",
  "cancel": "Anuluj",
  "signInFailed": "Logowanie się nie udało: {error}",
  "failed": "Wysyłanie się nie udało: {error}",
  "loginFailed": "Nie udało się zmienić uruchamiania po zalogowaniu: {error}",
  "moveFirst": "Najpierw przenieś RockWheel do folderu Aplikacje: pomocnik Last.fm uruchamia się po zalogowaniu stamtąd, gdzie jest RockWheel.",
  "move": "Przenieś do Aplikacji",
  "moveFailed": "Nie udało się przenieść RockWheel: {error}",
  "moveDenied": "macOS nie pozwolił RockWheel zmienić kopii w folderze Aplikacje. Przeciągnij RockWheel tam samodzielnie albo zezwól na to w Ustawieniach systemowych › Prywatność i ochrona › Zarządzanie aplikacjami, a potem spróbuj ponownie.",
  "moveNotYours": "Kopia RockWheel w folderze Aplikacje należy do innego użytkownika lub do macOS, więc ta nie może jej zastąpić. Przeciągnij RockWheel tam samodzielnie: Finder poprosi o hasło.",
  "logKept": "Nie udało się opróżnić dziennika iPoda, więc jego odsłuchania zostaną sprawdzone ponownie następnym razem; nic nie pójdzie dwa razy.",
  "signedIn": "Zalogowano jako {name}",
  "signOut": "Wyloguj z Last.fm",
  "atLogin": "Uruchamiaj po zalogowaniu",
  "notify": "Powiadamiaj po każdym wysłaniu",
  "notifyOff": "Powiadomienia RockWheel Last.fm są wyłączone w Ustawieniach systemowych",
  "notifyOffOld": "Powiadomienia RockWheel Last.fm są wyłączone w Preferencjach systemowych",
  "notifyOpen": "Otwórz ustawienia powiadomień",
  "notifyOpenOld": "Otwórz preferencje powiadomień",
  "stopped": "Wysyłanie jest zatrzymane: nic nie zostanie wysłane, dopóki nie uruchomisz go tutaj albo nie zalogujesz się ponownie.",
  "start": "Uruchom",
  "signInAgain": "Zaloguj ponownie",
  "waitingPlays": "{n, plural, one {# odsłuchanie czeka na następne wysłanie.} few {# odsłuchania czekają na następne wysłanie.} many {# odsłuchań czeka na następne wysłanie.} other {# odsłuchania czeka na następne wysłanie.}}",
  "tooOld": "{n, plural, one {# odsłuchanie było starsze niż dwa tygodnie, a takich Last.fm nie przyjmuje.} few {# odsłuchania były starsze niż dwa tygodnie, a takich Last.fm nie przyjmuje.} many {# odsłuchań było starszych niż dwa tygodnie, a takich Last.fm nie przyjmuje.} other {# odsłuchania było starszych niż dwa tygodnie, a takich Last.fm nie przyjmuje.}}",
  "ahead": "{n, plural, one {# odsłuchanie ma datę o ponad dobę późniejszą niż zegar tego komputera: zegar iPoda pewnie był źle ustawiony.} few {# odsłuchania mają datę o ponad dobę późniejszą niż zegar tego komputera: zegar iPoda pewnie był źle ustawiony.} many {# odsłuchań ma datę o ponad dobę późniejszą niż zegar tego komputera: zegar iPoda pewnie był źle ustawiony.} other {# odsłuchania ma datę o ponad dobę późniejszą niż zegar tego komputera: zegar iPoda pewnie był źle ustawiony.}}",
  "review": "Zobacz…",
  "aheadSheet": {
   "head": "Odsłuchania z datą w przyszłości",
   "text": "Zegar tego komputera wskazuje {now} ({zone}). iPod zapisał te odsłuchania z datą o ponad dobę późniejszą, więc Last.fm by ich nie przyjął: czekają w dzienniku iPoda.",
   "logged": "Zapisano",
   "song": "Utwór",
   "setAside": "Odłóż je na bok",
   "keep": "Niech czekają",
   "note": "Odłożone nie są wysyłane, a ich kopia zostaje na tym komputerze. Potem ustaw zegar iPoda.",
   "needsIpod": "Podłącz iPoda, aby je odłożyć."
  },
  "agent": {
   "waiting": "Oczekiwanie na iPoda",
   "sending": "Wysyłanie odsłuchań do Last.fm…",
   "sent": "{n, plural, one {Wysłano # odsłuchanie, {when}} few {Wysłano # odsłuchania, {when}} many {Wysłano # odsłuchań, {when}} other {Wysłano # odsłuchania, {when}}}",
   "nothing": "Nic nowego do wysłania, {when}",
   "allSent": "Brak nowych odsłuchań: wszystko już wysłano (sprawdzono {when})",
   "when": "{day, select, today {dziś o {time}} yesterday {wczoraj o {time}} other {{date} o {time}}}",
   "notSignedIn": "Zaloguj się do Last.fm w RockWheel",
   "signInAgain": "Last.fm prosi o ponowne zalogowanie",
   "network": "Brak połączenia z Last.fm: kolejna próba później",
   "dailyLimit": "Osiągnięto dzienny limit Last.fm: reszta jutro",
   "noApi": "Ta wersja nie może wysyłać do Last.fm",
   "failed": "Wysyłanie się nie udało: zobacz RockWheel",
   "sendNow": "Wyślij teraz",
   "open": "Otwórz RockWheel…",
   "atLogin": "Uruchamiaj po zalogowaniu",
   "quit": "Zakończ",
   "notifySent": "{n, plural, one {Wysłano # odsłuchanie do Last.fm} few {Wysłano # odsłuchania do Last.fm} many {Wysłano # odsłuchań do Last.fm} other {Wysłano # odsłuchania do Last.fm}}",
   "notifySignIn": "Last.fm prosi o ponowne zalogowanie: otwórz RockWheel",
   "notifyAllSent": "Brak nowych odsłuchań: wszystko już wysłano do Last.fm",
   "busy": "RockWheel pracuje z iPodem: spróbuj ponownie za minutę",
   "noIpod": "Nie podłączono iPoda z RockWheel",
   "unreadable": "Nie udało się odczytać dziennika iPoda: spróbuj ponownie za chwilę",
   "notAllowed": "macOS nie pozwala RockWheel Last.fm odczytać iPoda: zezwól na to w Ustawieniach systemowych › Prywatność i ochrona › Pliki i foldery › RockWheel Last.fm › Woluminy wymienne",
   "notAllowedOld": "macOS nie pozwala RockWheel Last.fm odczytać iPoda: zezwól na to w Preferencjach systemowych › Ochrona i prywatność › Prywatność › Pliki i foldery › RockWheel Last.fm › Woluminy wymienne"
  }
 },
 "listenbrainz": {
  "send": "Wysyłaj moje odsłuchania do ListenBrainz",
  "text": {
   "mac": "Gdy podłączasz iPoda z RockWheel, utwory, które odtworzył, trafiają na Twoje konto ListenBrainz. Dopóki to jest włączone, RockWheel trzyma ikonę na pasku menu.",
   "windows": "Gdy podłączasz iPoda z RockWheel, utwory, które odtworzył, trafiają na Twoje konto ListenBrainz. Dopóki to jest włączone, RockWheel trzyma ikonę w obszarze powiadomień.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Sprawdzanie…",
  "cancel": "Anuluj",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Logowanie się nie udało: {error}",
  "failed": "Wysyłanie się nie udało: {error}",
  "signedIn": "Zalogowano jako {name}",
  "signedInAt": "Zalogowano jako {name} ({by})",
  "signOut": "Wyloguj z ListenBrainz",
  "sendNow": "Wyślij teraz",
  "sending": "Wysyłanie odsłuchań do ListenBrainz…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "Wyszła aplikacja RockWheel {version}",
  "button": "Uaktualnij",
  "downloading": "Pobieranie uaktualnienia… {pct}%",
  "installing": "Instalowanie uaktualnienia…",
  "failed": "Uaktualnienie się nie zainstalowało. RockWheel jest taki jak przedtem.",
  "busy": "Dokończ to, co trwa, a potem naciśnij Uaktualnij.",
  "moveFirst": "Najpierw przenieś RockWheel do folderu Aplikacje: tam, gdzie jest teraz, nie może się sam uaktualnić."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Wersja aplikacji {version}",
  "line": "{version} · {system}",
  "licence": "Wolne oprogramowanie: możesz je udostępniać i zmieniać na warunkach Powszechnej Licencji Publicznej GNU, w wersji 3 lub późniejszej. Jego kod źródłowy jest objęty GPL w wersji 2 lub późniejszej; aplikacja jest zbudowana z biblioteką okien Tauri, objętą Licencją Apache 2.0, więc aplikacja jako całość jest objęta wersją 3 lub późniejszą.",
  "network": "Przy otwarciu pyta GitHub o najnowszą wersję RockWheel i o najnowszą wersję tej aplikacji. Pobiera tylko pliki tej wersji, a nową wersję aplikacji, gdy wybierzesz Uaktualnij. Sam RockWheel nie wysyła nic o Tobie, tym komputerze ani Twoim iPodzie. Gdy wybierzesz „Wyślij logi”, zapisze logi iPoda jako zip w folderze Pobrane i otworzy e-mail albo zgłoszenie na GitHubie z Twoją notatką, modelem iPoda, wersjami RockWheel na iPodzie i tej aplikacji oraz systemem operacyjnym tego komputera. Wysyłasz je samodzielnie. Gdy „Wysyłaj moje odsłuchania do Last.fm” jest włączone, utwory odtworzone na Twoim iPodzie trafiają na Twoje konto Last.fm.",
  "close": "Zamknij"
 },
 "system": {
  "prompt_check": "RockWheel chce odczytać dysk Twojego iPoda, aby sprawdzić, jakie oprogramowanie uruchamia.",
  "prompt_install": "RockWheel chce sprawdzić dysk Twojego iPoda i przygotować go do uruchamiania RockWheel.",
  "prompt_prepare": "RockWheel chce przygotować dysk Twojego iPoda do uruchamiania RockWheel.",
  "prompt_convert": "RockWheel chce wymazać dysk iPoda, sformatować go dla Windows i przygotować do uruchomienia RockWheel.",
  "prompt_admin_read": "RockWheel chce bezpośrednio odczytać dysk Twojego iPoda.",
  "prompt_admin_prepare": "RockWheel chce przygotować dysk Twojego iPoda do uruchamiania RockWheel.",
  "prompt_admin_convert": "RockWheel chce wymazać dysk iPoda i sformatować go dla Windows.",
  "picker_title": "Wybierz folder wersji RockWheel albo folder kompilacji z plikiem rockbox.zip",
  "aside_title": "Zmienić nazwę folderu .rockbox?",
  "aside_text": "Folder .rockbox na tym iPodzie nie należy do RockWheel. Jego nazwa zostanie zmieniona na .rockbox-old- z dzisiejszą datą, a on sam zostanie na iPodzie. Jego ustawienia i baza danych nie zostaną przeniesione do RockWheel.",
  "aside_rename": "Zmień nazwę i zainstaluj",
  "aside_cancel": "Anuluj",
  "plist_apple_events": "RockWheel odczytuje Twoje foldery playlist z Muzyki, aby pokazać je na Twoim iPodzie.",
  "plist_removable_volumes": "RockWheel odczytuje, jaka wersja jego oprogramowania jest na Twoim iPodzie.",
  "menu_about": "RockWheel – informacje",
  "menu_services": "Usługi",
  "menu_hide": "Ukryj RockWheel",
  "menu_hide_others": "Ukryj pozostałe",
  "menu_show_all": "Pokaż wszystkie",
  "menu_quit": "Zakończ RockWheel",
  "menu_file": "Plik",
  "menu_close_window": "Zamknij okno",
  "menu_edit": "Edycja",
  "menu_undo": "Cofnij",
  "menu_redo": "Przywróć",
  "menu_cut": "Wytnij",
  "menu_copy": "Kopiuj",
  "menu_paste": "Wklej",
  "menu_select_all": "Zaznacz wszystko",
  "menu_view": "Widok",
  "menu_fullscreen": "Włącz pełny ekran",
  "menu_window": "Okno",
  "menu_minimize": "Zminimalizuj",
  "menu_zoom": "Powiększ",
  "menu_help": "Pomoc",
  "menu_send_logs": "Wyślij logi iPoda…",
  "prompt_remove": "RockWheel chce usunąć swój program rozruchowy z dysku Twojego iPoda."
 },
 "eject": {
  "button": "Wysuń iPoda",
  "label": "Wysuń iPoda",
  "ejecting": {
   "mac": "Wysuwanie…",
   "windows": "Bezpieczne usuwanie…"
  },
  "head": {
   "mac": "iPod został wysunięty",
   "windows": "iPod został bezpiecznie usunięty"
  },
  "text": "Możesz go teraz odłączyć. RockWheel aktualizuje swoją bibliotekę przy uruchomieniu, gdy przesuwa się pasek postępu.",
  "textPlain": "Możesz go teraz odłączyć.",
  "busy": {
   "mac": "{pid, select, none {{by} używa iPoda, więc nie został wysunięty. Zakończ tę aplikację albo chwilę poczekaj i spróbuj ponownie.} other {{by} (PID {pid}) używa iPoda, więc nie został wysunięty. Zakończ tę aplikację albo chwilę poczekaj i spróbuj ponownie.}}",
   "windows": "{pid, select, none {{by} używa iPoda, więc nie został bezpiecznie usunięty. Zakończ tę aplikację albo chwilę poczekaj i spróbuj ponownie.} other {{by} (PID {pid}) używa iPoda, więc nie został bezpiecznie usunięty. Zakończ tę aplikację albo chwilę poczekaj i spróbuj ponownie.}}"
  },
  "busyUnknown": {
   "mac": "Coś używa iPoda, więc nie został wysunięty. Zamknij wszystkie okna na iPodzie, chwilę poczekaj i spróbuj ponownie.",
   "windows": "Coś używa iPoda, więc nie został bezpiecznie usunięty. Zamknij wszystkie okna na iPodzie, chwilę poczekaj i spróbuj ponownie."
  },
  "failed": {
   "mac": "Nie udało się wysunąć iPoda: {error}",
   "windows": "Nie udało się bezpiecznie usunąć iPoda: {error}"
  }
 },
 "digitGroup": "1234 12 345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel potrzebuje formatu Windows (FAT32). Zmiana na niego wymazuje wszystko z iPoda; gdy RockWheel będzie zainstalowany, synchronizacja z iTunes przywróci Twoją muzykę.",
  "linux": "RockWheel potrzebuje formatu Windows (FAT32). Zmiana na niego wymazuje wszystko z iPoda; gdy RockWheel będzie zainstalowany, synchronizacja z Finderem na Macu lub z iTunes na PC przywróci Twoją muzykę."
 },
 "misplacedHead": "Wolumin z muzyką na tym iPodzie nie jest tam, gdzie potrzebuje go iPod classic",
 "misplacedText": "RockWheel uruchamia się tylko z miejsca, w którym Apple umieszcza wolumin. Ponowne sformatowanie go tam wymazuje wszystko z iPoda.",
 "diskModeHead": "Najpierw uruchom iPoda w trybie dysku Apple",
 "diskModeText": "Wyłącz iPoda (przytrzymaj Play). Włącz go i od razu przytrzymaj środkowy przycisk i Play, aż pojawi się ekran trybu dysku. Potem go podłącz.",
 "unfinishedHead": "Zmiana iPoda na format Windows nie została dokończona",
 "unfinishedText": "RockWheel może zrobić to ponownie; to wymaże iPoda. Nie formatuj go w Windows.",
 "versionAsk": {
  "head": "RockWheel nie mógł odczytać, jakie oprogramowanie Apple ma ten iPod",
  "text": "Na iPodzie otwórz Ustawienia › Informacje. Wiersz Wersja musi pokazywać {needs}.",
  "yes": "Pokazuje {needs}"
 },
 "bootloaderReplace": "Program rozruchowy RockWheel zastępuje program Rockboksa: uruchamia się cicho, a Hold uruchamia oprogramowanie Apple.",
 "bootloaderReplaceLater": "Program rozruchowy Rockboksa, jeśli iPod go ma, zostaje, dopóki po skopiowaniu plików nie wybierzesz „Zainstaluj ponownie program rozruchowy…”. Program RockWheel uruchamia się cicho, a Hold uruchamia oprogramowanie Apple.",
 "reinstall": {
  "button": "Zainstaluj ponownie program rozruchowy…"
 },
 "remove": {
  "button": "Usuń RockWheel…",
  "head": "Usunąć RockWheel z tego iPoda?",
  "text": {
   "mac": "iPod znów będzie uruchamiał oprogramowanie Apple. Twoja muzyka zostaje. Folder RockWheel też zostaje: usuń go w Finderze, jeśli chcesz.",
   "windows": "iPod znów będzie uruchamiał oprogramowanie Apple. Twoja muzyka zostaje. Folder RockWheel też zostaje: usuń go w Eksploratorze plików, jeśli chcesz.",
   "linux": "iPod znów będzie uruchamiał oprogramowanie Apple. Twoja muzyka zostaje. Folder RockWheel też zostaje: usuń go w menedżerze plików, jeśli chcesz."
  },
  "go": "Usuń",
  "done": "RockWheel został usunięty",
  "doneText": "Od teraz iPod uruchamia oprogramowanie Apple. Twoja muzyka nadal na nim jest."
 },
 "dfu": {
  "head": "Przełącz iPoda w tryb aktualizacji",
  "why": "Program rozruchowy RockWheel trafia do własnej pamięci iPoda, obok oprogramowania Apple.",
  "whyRemove": "Program rozruchowy RockWheel znika z własnej pamięci iPoda, a oprogramowanie Apple uruchamia się jak dawniej.",
  "steps": [
   "Nie odłączaj iPoda.",
   "Włącz przełącznik Hold, a potem go wyłącz.",
   "Naciśnij i przytrzymaj Menu i środkowy przycisk. Po około 6 sekundach iPod uruchomi się ponownie.",
   "Trzymaj jeszcze około 8 sekund, aż ekran pozostanie czarny. Potem puść."
  ],
  "waiting": "Czekam na iPoda w trybie aktualizacji…",
  "release": "Puść przyciski.",
  "sending": "Wysyłam program rozruchowy RockWheel",
  "sendingRemove": "Usuwam program rozruchowy RockWheel",
  "listen": "Usłyszysz krótki wysoki sygnał, potem dwa sygnały, niski i wysoki, i iPod uruchomi się ponownie.",
  "restarting": "iPod uruchamia się ponownie",
  "done": "Program rozruchowy RockWheel jest zainstalowany",
  "linuxAsk": "System raz poprosi o hasło, aby RockWheel mógł używać trybu aktualizacji iPoda, dopóki ten komputer nie zostanie uruchomiony ponownie.",
  "refused": "iPod nie przyjął programu rozruchowego i uruchamia się jak dawniej. Czy usłyszałeś jeden niski ton, czy dwa?",
  "oneTone": "Jeden ton",
  "twoTones": "Dwa tony",
  "refusedOne": "Nic nie zostało zmienione. Przytrzymaj Menu i środkowy przycisk, aż iPod uruchomi się ponownie, potem spróbuj jeszcze raz.",
  "refusedTwo": "W pamięci iPoda nie ma na niego miejsca. Wyślij logi; nic nie zostało zmienione.",
  "outcomes": {
   "taken_over": {
    "mac": "Twój Mac pierwszy przejął iPoda. Chwilę po tym, jak iPod wchodzi w tryb aktualizacji, macOS wczytuje do niego odzyskiwanie Apple i wtedy RockWheel nie może go używać. Nic nie zostało zmienione. Przytrzymaj Menu i środkowy przycisk, aż iPod uruchomi się ponownie, potem spróbuj jeszcze raz.",
    "windows": "Twój PC pierwszy przejął iPoda. Chwilę po tym, jak iPod wchodzi w tryb aktualizacji, Windows wczytuje do niego odzyskiwanie Apple i wtedy RockWheel nie może go używać. Nic nie zostało zmienione. Przytrzymaj Menu i środkowy przycisk, aż iPod uruchomi się ponownie, potem spróbuj jeszcze raz."
   },
   "not_sent": "Program rozruchowy nie dotarł do iPoda. Nic nie zostało zmienione. Przytrzymaj Menu i środkowy przycisk, aż iPod uruchomi się ponownie, potem spróbuj jeszcze raz.",
   "damaged": "Pamięć startowa iPoda może być uszkodzona. Odtwórz go w Finderze lub iTunes: to go wymaże. Twoja muzyka wróci z synchronizacją.",
   "no_return": "iPod nie wrócił. Jeśli jego ekran pokazuje RockWheel, program rozruchowy jest zainstalowany: wybierz na nim Synchronizuj albo ustaw Ustawienia › Połączenia › USB na Synchronizuj.",
   "no_device": "iPod nie pojawił się w trybie aktualizacji. Spróbuj kroków jeszcze raz.",
   "driver_missing": "Windows nie ma sterownika dla trybu aktualizacji iPoda. Zainstaluj iTunes ze strony Apple, potem spróbuj jeszcze raz.",
   "permission": "RockWheel nie otrzymał zgody na użycie trybu aktualizacji iPoda.",
   "several_devices": "Więcej niż jedno urządzenie jest w trybie aktualizacji. Zostaw podłączonego tylko tego iPoda, potem spróbuj jeszcze raz.",
   "other_ipod": "Był podłączony inny iPod, więc nic nie zostało wysłane. Zostaw podłączonego tylko tego iPoda, potem spróbuj jeszcze raz.",
   "wrong_image": "Program rozruchowy z tych plików nie jest tym, który wysyła ten RockWheel. Nic nie zostało zmienione."
  }
 }
});
