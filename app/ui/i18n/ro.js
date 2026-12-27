// RockWheel's window in ro: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("ro", {
 "checkButton": "Verifică iPodul",
 "checking": "Se verifică…",
 "fromFolder": "Instalează dintr-un dosar…",
 "footChecks": "Caută versiuni noi la deschidere",
 "about": "Despre",
 "sendLogs": "Trimite jurnalele…",
 "showIn": {
  "mac": "Afișează în Finder",
  "windows": "Afișează în Explorer",
  "linux": "Afișează în dosar"
 },
 "download": "Descărcare de {mb} MB",
 "searching": "Se caută iPodul…",
 "connectHead": "Conectează iPodul",
 "connectText": {
  "mac": "Conectează-l cu cablul său. Cu firmware-ul original ar trebui să apară în Finder; dacă nu apare, activează mai întâi în Finder folosirea lui ca disc.",
  "windows": "Conectează-l cu cablul său. Cu firmware-ul original ar trebui să apară în Explorer; dacă nu apare, activează mai întâi pentru el „Activează utilizarea ca disc” în iTunes.",
  "linux": "Conectează-l cu cablul lui. Cu firmware-ul original ar trebui să apară în managerul de fișiere; dacă nu apare, activează mai întâi folosirea ca disc în Finder pe un Mac sau în iTunes pe un PC."
 },
 "moreHead": "Sunt conectate mai multe iPoduri",
 "moreText": "{n, plural, one {Este conectat # iPod. Lasă conectat doar pe cel pe care instalezi.} few {Sunt conectate # iPoduri. Lasă conectat doar pe cel pe care instalezi.} other {Sunt conectate # de iPoduri. Lasă conectat doar pe cel pe care instalezi.}}",
 "macHead": {
  "mac": "Acest iPod este formatat pentru Mac",
  "windows": "Acest iPod nu este formatat pentru Windows"
 },
 "macText": {
  "mac": "RockWheel are nevoie de formatul Windows (FAT32). Schimbarea șterge tot de pe iPod; după ce RockWheel este instalat, o sincronizare cu Finder îți aduce înapoi muzica.",
  "windows": "RockWheel are nevoie de formatul Windows (FAT32). Restaurează iPodul în iTunes pe acest PC: așa primește FAT32 și se șterge. Sincronizează-l mai întâi, apoi instalează RockWheel.",
  "linux": "RockWheel are nevoie de formatul Windows (FAT32), iar pe Linux această aplicație nu poate încă schimba formatul. Restaurează iPodul în iTunes pe un PC cu Windows (asta îl formatează ca FAT32 și îl șterge) sau schimbă formatul cu RockWheel pe un Mac. Apoi instalează RockWheel."
 },
 "eraseHint": "Nimic nu se șterge până nu tastezi ERASE pe ecranul următor.",
 "erase": {
  "head": "Ștergi acest iPod pentru RockWheel?",
  "text": "{name, select, none {Trecerea iPodului la formatul Windows (FAT32) șterge tot de pe el: muzica, pozele, podcasturile și orice fișiere ții pe el.} other {Trecerea „{name}” la formatul Windows (FAT32) șterge tot de pe el: muzica, pozele, podcasturile și orice fișiere ții pe el.}}",
  "steps": {
   "mac": [
    "Sincronizează-l întâi cu Finder: doar așa redările și evaluările de la ultima sincronizare ajung pe Mac.",
    "După ce RockWheel este instalat, sincronizează-l din nou: muzica revine de pe Mac. Pozele și fișierele care sunt doar pe iPod nu revin."
   ],
   "windows": [
    "Sincronizează-l întâi cu iTunes: redările și notele de la ultima sincronizare ajung pe PC doar așa.",
    "După ce RockWheel este instalat, sincronizează-l din nou: muzica revine de pe PC. Pozele și fișierele care sunt doar pe iPod nu revin."
   ],
   "linux": [
    "Sincronizează-l întâi cu Finder sau iTunes, pe computerul cu care se sincronizează: redările și notele de la ultima sincronizare ajung pe acel computer doar așa.",
    "După ce RockWheel este instalat, sincronizează-l din nou acolo: muzica revine. Pozele și fișierele care sunt doar pe iPod nu revin."
   ]
  },
  "stays": "{model, select, photo {Software-ul Apple rămâne pe iPod photo, alături de RockWheel.} classic {Software-ul Apple rămâne pe iPod classic, alături de RockWheel.} other {Software-ul Apple rămâne pe iPod Video, alături de RockWheel.}}",
  "label": "Tastează ERASE pentru confirmare",
  "note": {
   "mac": "macOS îți cere parola înainte să se șteargă ceva. Ține iPodul conectat până când RockWheel spune că a terminat.",
   "windows": "Windows îți cere permisiunea înainte să se șteargă ceva. Ține iPodul conectat până când RockWheel spune că a terminat.",
   "linux": "Sistemul îți cere parola înainte să se șteargă ceva. Ține iPodul conectat până când RockWheel spune că a terminat."
  },
  "cancel": "Anulează",
  "button": "Șterge și instalează"
 },
 "noVolumeHead": "Volumul de muzică al iPodului lipsește",
 "noVolumeText": {
  "mac": "Mac-ul vede iPodul, dar nu i-a montat volumul de muzică. Așteaptă puțin sau deconectează-l și conectează-l din nou. Dacă tot nu apare, de exemplu după o ștergere care nu s-a terminat, restaurează iPodul în Finder: selectează-l și fă clic pe Restaurează iPodul.",
  "windows": "Windows vede iPodul, dar nu i-a dat o literă de unitate. Poate că e formatat pentru Mac: „Verifică iPodul” îți va spune.",
  "linux": "Linux vede iPodul, dar nu i-a montat volumul de muzică. Deschide iPodul în managerul de fișiere sau deconectează-l și conectează-l din nou."
 },
 "cantReadText": {
  "mac": "RockWheel nu are permisiunea să citească iPodul. Permite-i în Configurări sistem › Confidențialitate și securitate › Fișiere și dosare › Volume amovibile.",
  "windows": "RockWheel nu a putut citi unitatea iPodului.",
  "linux": "RockWheel nu a putut citi unitatea iPodului."
 },
 "classicRemountText": {
  "mac": "Volumul de muzică al iPodului e montat astfel încât RockWheel nu îl poate folosi. RockWheel îl montează din nou când începi.",
  "windows": "Volumul de muzică al iPodului e montat astfel încât RockWheel nu îl poate folosi. RockWheel îl montează din nou când începi.",
  "linux": "Volumul de muzică al iPodului e montat astfel încât RockWheel nu îl poate folosi. RockWheel îl montează din nou când începi; Linux îți poate cere parola."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} libere}}",
 "gb": "{n} GB",
 "noDevice": "Niciun iPod",
 "onYourIpod": "Pe iPodul tău",
 "latest": "Cea mai nouă",
 "available": "Disponibilă",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Doar firmware-ul original",
 "kindDev": "Versiune de dezvoltare",
 "kindUnfinished": "Actualizare neterminată",
 "kindOther": "Firmware pentru alt player ({target})",
 "noRockWheel": "Niciunul",
 "versionUnknown": "Necunoscută",
 "latestUnknown": "—",
 "latestOffline": "Nu s-a putut verifica",
 "latestChecking": "Se verifică…",
 "noRelease": {
  "offline": "Acest computer nu este conectat la internet, așa că RockWheel nu poate fi descărcat. Verifică conexiunea la internet și încearcă din nou.",
  "unreachable": "GitHub nu a putut fi accesat, așa că RockWheel nu poate fi descărcat. Verifică conexiunea la internet și încearcă din nou.",
  "answered": "GitHub a răspuns cu o eroare (HTTP {status}), așa că RockWheel nu poate fi descărcat. Încearcă din nou mai târziu."
 },
 "offers": {
  "install": "Se poate instala RockWheel {to}. Muzica ta rămâne pe iPod, la fel și firmware-ul original.",
  "rockbox": "Rockbox. Configurările sale ar fi păstrate într-un dosar numit .rockbox-old.",
  "update": "Actualizare {from} → {to} disponibilă. Configurările, biblioteca și numărul de redări rămân așa cum sunt.",
  "up_to_date": "iPodul are cea mai nouă versiune, {version}.",
  "newer": "{version} este mai nouă decât cea mai nouă versiune publicată, {latest}.",
  "development_build": "O versiune de dezvoltare: nu i se oferă de la sine nicio versiune.",
  "unknown_version": "RockWheel, dar versiunea sa nu poate fi citită.",
  "no_release": "",
  "not_supported": "Acest iPod nu este acceptat: RockWheel funcționează pe iPod Video (generația a 5-a și a 5,5-a) și pe iPod photo.",
  "no_build": "Cea mai nouă versiune, {version}, nu are RockWheel pentru acest iPod.",
  "finish": "Actualizarea la {to} nu s-a terminat. Până atunci, iPodul pornește versiunea anterioară."
 },
 "go": {
  "install": "Instalează RockWheel {to}",
  "update": "Actualizează la {to}",
  "reinstall": "Reinstalează {version}",
  "finish": "Termină actualizarea la {to}",
  "erase": "Șterge și instalează RockWheel…",
  "remount": "Montează din nou și continuă"
 },
 "passwordNote": {
  "mac": "macOS îți cere parola pentru a citi discul iPodului. „Verifică iPodul” nu scrie nimic.",
  "windows": "Windows îți cere permisiunea pentru a citi discul iPodului. „Verifică iPodul” nu scrie nimic.",
  "linux": "Sistemul îți cere parola pentru a deschide discul iPodului. „Verifică iPodul” nu scrie nimic."
 },
 "goNote": {
  "mac": "macOS îți cere parola o dată, pentru a verifica discul iPodului.",
  "windows": "Windows îți cere permisiunea o dată, pentru a verifica discul iPodului.",
  "linux": "Sistemul îți cere parola pentru a deschide discul iPodului."
 },
 "cancelledNote": {
  "mac": "Anulat. Nu s-a schimbat nimic.",
  "windows": "Anulat. Nu s-a schimbat nimic.",
  "linux": "Anulat. Nu s-a schimbat nimic. Dacă nu ai setat încă o parolă pentru acest cont, ca pe un Steam Deck nou, deschide Konsole și tastează passwd."
 },
 "resultHead": "Rezultatele verificării",
 "resultRaw": "Raportul complet",
 "cancelled": {
  "mac": "Verificarea a fost anulată. Nu s-a citit nimic.",
  "windows": "Verificarea a fost anulată. Nu s-a citit nimic.",
  "linux": "Verificarea a fost anulată. Nu s-a citit nimic. Dacă nu ai setat încă o parolă pentru acest cont, ca pe un Steam Deck nou, deschide Konsole și tastează passwd."
 },
 "failed": "Verificarea a eșuat: {error}",
 "rows": {
  "model": "Model",
  "format": "Format",
  "bootloader": "Încărcător de pornire",
  "partition": "Partiția firmware-ului",
  "sector": "Mărimea sectorului",
  "osos": "Imaginea principală a firmware-ului",
  "next": "Imaginea următoare",
  "gap": "Spațiu după încărcător",
  "maxBoot": "Cel mai mare încărcător pe loc",
  "method": "Citit prin",
  "patcherError": "ipodpatcher",
  "directError": "Citire directă",
  "refused": "Refuzat"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Alt iPod (model {number})",
 "formatWin": "Windows (FAT32), „winpod”",
 "formatMac": "Mac (HFS+), „macpod”",
 "bootloaderYes": "{name, select, none {Instalat, {n, plural, one {# byte} few {# byți} other {# de byți}}} other {Instalat, {n, plural, one {# byte} few {# byți} other {# de byți}} ({name})}}",
 "bootloaderNo": "Neinstalat",
 "bootloaderUnknown": "Necunoscut: discul nu a putut fi citit",
 "bytes": "{n, plural, one {# byte} few {# byți} other {# de byți}}",
 "osos": "la {offset}, lungime {length}, încărcător la +{entry}",
 "methods": {
  "authopen": "authopen din macOS",
  "direct": "o citire directă",
  "helper": "asistentul",
  "classic": "fișierele iPodului însuși"
 },
 "run": {
  "headUpdate": "Se actualizează la {version}",
  "headFinish": "Se termină actualizarea la {version}",
  "headFolder": "Se instalează dintr-un dosar",
  "sub": "Lasă iPodul conectat.",
  "files": {
   "now": "Se descarcă {version}",
   "nowFolder": "Se verifică fișierele",
   "done": "Descărcat și verificat",
   "doneFolder": "Fișiere verificate"
  },
  "ipod": {
   "now": "Se verifică iPodul",
   "nowNote": {
    "mac": "macOS îți cere parola",
    "windows": "Windows îți cere permisiunea",
    "linux": "Sistemul îți cere parola"
   },
   "done": "iPod verificat",
   "doneNote": "{model, select, photo {iPod photo, gata pentru actualizare} classic {iPod classic, gata pentru actualizare} other {iPod Video, gata pentru actualizare}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, gata pentru RockWheel} classic {iPod classic, gata pentru RockWheel} other {iPod Video, gata pentru RockWheel}}"
  },
  "erase": {
   "now": "Se șterge iPodul și se formatează pentru Windows",
   "nowNote": "Nu deconecta iPodul",
   "done": "Șters și formatat pentru Windows",
   "checked": "{model, select, photo {iPod photo, formatat pentru Mac} classic {iPod classic, gata de formatare} other {iPod Video, formatat pentru Mac}}"
  },
  "prepare": {
   "now": "Se pregătește iPodul să pornească RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows îți cere din nou permisiunea"
   },
   "done": "iPod gata să pornească RockWheel",
   "doneNote": "Firmware-ul propriu al iPodului rămâne și el"
  },
  "copy": "Se copiază RockWheel {version}",
  "check": "Se verifică copia",
  "eject": {
   "mac": "Se scoate",
   "windows": "Se elimină în siguranță"
  },
  "filesOf": "{total, plural, one {{done} din # fișier} few {{done} din # fișiere} other {{done} din # de fișiere}}",
  "mbOf": "{done} din {total} MB",
  "stop": "Oprește",
  "stopping": "Se oprește după acest fișier…"
 },
 "done": {
  "head": "RockWheel {version} este pe iPodul tău",
  "ejected": {
   "mac": "iPodul a fost scos.",
   "windows": "iPodul a fost eliminat în siguranță."
  },
  "next": "Deconectează iPodul. Repornește singur cu {version}.",
  "firstSteps": {
   "mac": [
    "Deconectează iPodul. Dacă nu repornește singur, ține apăsate Menu și butonul din mijloc până repornește.",
    "Conectează-l din nou. Apare în Finder ca un iPod: sincronizează-ți muzica de acolo. Nu alege Restaurează în Finder: șterge iPodul și elimină RockWheel.",
    "Deconectează-l. Biblioteca se încarcă în timp ce avansează bara de progres."
   ],
   "windows": [
    "Deconectează iPodul. Dacă nu repornește singur, ține apăsate Menu și butonul din mijloc până repornește.",
    "Conectează-l din nou. Apare în iTunes ca un iPod: sincronizează-ți muzica de acolo. Nu alege Restaurează în iTunes: șterge iPodul și elimină RockWheel.",
    "Deconectează-l. Biblioteca se încarcă în timp ce avansează bara de progres."
   ],
   "linux": [
    "Deconectează iPodul. Dacă nu repornește singur, ține apăsate Menu și butonul din mijloc până repornește.",
    "Conectează-l din nou. Sincronizează-ți muzica cu Finder pe un Mac sau iTunes pe un PC, ori copiază melodii pe el în managerul de fișiere: iPodul le adaugă în biblioteca sa. Nu-l restaura: asta șterge iPodul și elimină RockWheel.",
    "Deconectează-l. Biblioteca se încarcă în timp ce avansează bara de progres."
   ]
  },
  "convertedStep": "Conectează-l din nou. Apare în Finder ca un iPod: sincronizează-l acolo, iar muzica revine de pe Mac. Nu alege Restaurează în Finder: șterge iPodul și elimină RockWheel.",
  "firstNote": "{model, select, photo {Pentru a porni în schimb firmware-ul original, activează comutatorul Hold în timpul pornirii.} classic {Pentru a porni în schimb software-ul Apple, activează comutatorul Hold în timpul pornirii.} other {Pentru a porni în schimb firmware-ul original, de exemplu pentru video, activează comutatorul Hold în timpul pornirii.}}",
  "rewritten": "{n, plural, one {# fișier a fost scris de două ori: prima copie nu s-a recitit la fel.} few {# fișiere au fost scrise de două ori: prima copie nu s-a recitit la fel.} other {# de fișiere au fost scrise de două ori: prima copie nu s-a recitit la fel.}}",
  "gamesMissing": "Aceste fișiere nu au jocurile suplimentare, așa că jocurile au rămas cum erau.",
  "button": "Gata",
  "classicNote": {
   "mac": "Nu alege Actualizează sau Restaurează în Finder: actualizarea elimină bootloaderul RockWheel, iar restaurarea șterge iPodul.",
   "windows": "Nu alege Actualizează sau Restaurează în iTunes: actualizarea elimină bootloaderul RockWheel, iar restaurarea șterge iPodul.",
   "linux": "Nu alege Actualizează sau Restaurează în Finder sau iTunes: actualizarea elimină bootloaderul RockWheel, iar restaurarea șterge iPodul."
  },
  "bootloaderOffered": "Bootloaderul acestui iPod poate să nu fie încă al RockWheel: Reinstalează bootloaderul… îl pune prin modul de actualizare al iPodului.",
  "bootloaderIfApple": "Deconectează iPodul. Fișierele lui sunt actualizate. Dacă apoi pornește software-ul Apple, Reinstalează bootloaderul… pune bootloaderul RockWheel.",
  "rockboxBootloaderStays": "Deconectează iPodul. Fișierele lui sunt actualizate, iar bootloaderul Rockbox, dacă există, le pornește. Reinstalează bootloaderul… îl înlocuiește cu cel al RockWheel, care se pune și dacă în locul lui pornește software-ul Apple.",
  "descriptionUnread": {
   "mac": "Finder va afișa acest iPod ca model de 120 GB: de data aceasta RockWheel nu a putut citi cum se descrie iPodul. Ca să repari asta, conectează-l din nou în modul disc al Apple și deschide RockWheel.",
   "windows": "iTunes va afișa acest iPod ca model de 120 GB: de data aceasta RockWheel nu a putut citi cum se descrie iPodul. Ca să repari asta, conectează-l din nou în modul disc al Apple, deschide RockWheel și dă-i voie când Windows întreabă.",
   "linux": "Finder și iTunes vor afișa acest iPod ca model de 120 GB: de data aceasta RockWheel nu a putut citi cum se descrie iPodul. Ca să repari asta, conectează-l din nou în modul disc al Apple, deschide RockWheel și introdu parola când ți se cere."
  },
  "descriptionUnsaved": {
   "mac": "Finder va afișa acest iPod ca model de 120 GB: RockWheel nu a putut salva cum se descrie iPodul.",
   "windows": "iTunes va afișa acest iPod ca model de 120 GB: RockWheel nu a putut salva cum se descrie iPodul.",
   "linux": "Finder și iTunes vor afișa acest iPod ca model de 120 GB: RockWheel nu a putut salva cum se descrie iPodul."
  }
 },
 "errors": {
  "no_room": {
   "head": "iPodul mai are nevoie de {short_mb} MB spațiu liber",
   "text": {
    "mac": "Eliberează puțin spațiu (elimină câteva albume în Finder) și încearcă din nou. Nu s-a schimbat nimic pe iPod.",
    "windows": "Eliberează puțin spațiu (elimină câteva albume în iTunes) și încearcă din nou. Nu s-a schimbat nimic pe iPod.",
    "linux": "Eliberează spațiu (șterge puțină muzică de pe iPod) și încearcă din nou. Nu s-a schimbat nimic pe iPod."
   }
  },
  "download": {
   "head": "RockWheel nu a putut fi descărcat",
   "text": "Verifică conexiunea la internet și apasă Continuă."
  },
  "damaged": {
   "head": "Descărcarea este deteriorată",
   "text": "Sumele sale de control nu se potrivesc, așa că nu s-a copiat nimic. Încearcă din nou mai târziu."
  },
  "unknown_bootloader": {
   "head": "Încărcătorul de pornire nu este cel așteptat",
   "text": "Încărcătorul de pornire al versiunii nu este unul pe care aplicația îl cunoaște. Nu s-a copiat nimic."
  },
  "missing": {
   "head": "Acel dosar nu are RockWheel pentru acest iPod",
   "text": "Alege dosarul unei versiuni RockWheel sau un dosar de compilare care conține rockbox.zip."
  },
  "no_build": {
   "head": "Această versiune nu are RockWheel pentru acest iPod",
   "text": "Instalează dintr-un dosar cu RockWheel pentru acest iPod sau așteaptă o versiune care îl are. Nu s-a schimbat nimic."
  },
  "archive": {
   "head": "Fișierele nu pot fi citite",
   "text": "Arhiva firmware-ului este deteriorată sau nu este RockWheel pentru acest iPod. Nu s-a copiat nimic."
  },
  "files": {
   "head": "Fișierele nu pot fi citite",
   "text": "Copiază raportul pentru a semnala problema."
  },
  "no_ipod": {
   "head": "iPodul nu este conectat",
   "text": "Conectează-l și apasă Continuă."
  },
  "no_volume": {
   "head": "Volumul de muzică al iPodului lipsește",
   "text": "Așteaptă puțin sau deconectează iPodul și conectează-l din nou, apoi apasă Continuă."
  },
  "more_than_one": {
   "head": "Sunt conectate mai multe iPoduri",
   "text": "Lasă conectat doar pe cel pe care instalezi."
  },
  "mac_formatted": {
   "head": {
    "mac": "Acest iPod este formatat pentru Mac",
    "windows": "Acest iPod nu este formatat pentru Windows"
   },
   "text": {
    "mac": "RockWheel are nevoie de formatul Windows (FAT32). Întoarce-te și alege Șterge și instalează RockWheel… ca să-l schimbi. Nu s-a schimbat nimic.",
    "windows": "RockWheel are nevoie de formatul Windows (FAT32). Restaurează iPodul în iTunes pe acest PC: așa primește FAT32 și se șterge. Nu s-a schimbat nimic.",
    "linux": "RockWheel are nevoie de formatul Windows (FAT32), iar pe Linux această aplicație nu poate încă schimba formatul. Restaurează iPodul în iTunes pe un PC cu Windows sau schimbă formatul cu RockWheel pe un Mac. Nu s-a schimbat nimic."
   }
  },
  "erase_failed": {
   "head": "iPodul nu a putut fi șters",
   "text": "Noul format nu s-a scris: iPodul este ca înainte, formatat pentru Mac, cu muzica ta. Reconectează-l și încearcă din nou."
  },
  "erase_half": {
   "head": "iPodul a rămas șters pe jumătate",
   "text": "Discul lui nu mai are niciun format întreg. Restaurează-l în Finder: selectează iPodul și fă clic pe Restaurează iPodul, ceea ce îi redă software-ul Apple și formatul Mac. Apoi pornește din nou RockWheel. Dacă Finder nu vede iPodul, pune-l întâi în modul disc: ține apăsate Menu și Select până repornește, apoi Select și Play."
  },
  "format_failed": {
   "head": "iPodul nu a putut fi formatat",
   "text": "Este șters, iar noul lui volum de muzică nu a putut fi scris. Restaurează-l în Finder: selectează iPodul și fă clic pe Restaurează iPodul. Apoi pornește din nou RockWheel."
  },
  "erase_not_seen": {
   "head": "Mac-ul nu a văzut noul format al iPodului",
   "text": "iPodul este șters și formatat pentru Windows, iar software-ul Apple încă pornește pe el. Deconectează-l, conectează-l din nou și pornește RockWheel: instalarea continuă de acolo. După ce RockWheel este instalat, sincronizează iPodul cu Finder ca să-ți recuperezi muzica."
  },
  "convert_refused": {
   "head": "RockWheel nu poate schimba formatul acestui iPod",
   "text": "Discul lui nu este împărțit cum se așteaptă RockWheel pentru un iPod Video, photo sau classic, așa că nu s-a șters nimic. Copiază raportul pentru un issue."
  },
  "not_supported": {
   "head": "Acest iPod nu este acceptat",
   "text": "RockWheel funcționează pe iPod Video (generația a 5-a și a 5,5-a), pe iPod photo și pe iPod classic. Nu s-a schimbat nimic."
  },
  "not_supported_layout": {
   "head": "Acest iPod nu este acceptat",
   "text": {
    "mac": "RockWheel funcționează pe iPod Video (generația a 5-a și a 5,5-a) și pe iPod photo, iar discul acestui iPod nu este organizat ca al lor. Dacă este unul dintre ele, restaurează-l în Finder (asta îl șterge), apoi instalează RockWheel. Nu s-a schimbat nimic.",
    "windows": "RockWheel funcționează pe iPod Video (generația a 5-a și a 5,5-a) și pe iPod photo, iar discul acestui iPod nu este organizat ca al lor. Dacă este unul dintre ele, restaurează-l în iTunes sau în Apple Devices (asta îl șterge), apoi instalează RockWheel. Nu s-a schimbat nimic.",
    "linux": "RockWheel funcționează pe iPod Video (generațiile 5 și 5,5) și pe iPod photo, iar discul acestui iPod nu e organizat ca al lor. Dacă e unul dintre ele, restaurează-l în Finder pe un Mac sau în iTunes pe un PC (asta îl șterge), apoi instalează RockWheel. Nu s-a schimbat nimic."
   }
  },
  "old_firmware": {
   "head": "Acest iPod are nevoie mai întâi de cel mai nou software Apple",
   "text": {
    "mac": "Are software-ul Apple {has}, iar RockWheel are nevoie de {needs}. Selectează iPodul în Finder și fă clic pe Actualizează, nu pe Restaurează: actualizarea îți păstrează muzica. Apoi pornește din nou RockWheel. Nu s-a schimbat nimic.",
    "windows": "Are software-ul Apple {has}, iar RockWheel are nevoie de {needs}. Selectează iPodul în iTunes și fă clic pe Actualizează, nu pe Restaurează: actualizarea îți păstrează muzica. Apoi pornește din nou RockWheel. Nu s-a schimbat nimic.",
    "linux": "Are software-ul Apple {has}, iar RockWheel are nevoie de {needs}. Selectează iPodul în Finder pe un Mac sau în iTunes pe un PC și fă clic pe Actualizează, nu pe Restaurează: actualizarea îți păstrează muzica. Apoi pornește din nou RockWheel. Nu s-a schimbat nimic."
   },
   "classicWhy": "Actualizează-l înainte de instalarea RockWheel: o actualizare ulterioară elimină bootloaderul RockWheel."
  },
  "unreadable": {
   "head": "iPodul nu poate fi citit",
   "text": "Conectează-l din nou și apasă Continuă."
  },
  "not_allowed": {
   "head": "Parola nu a fost acceptată",
   "text": {
    "mac": "Pentru a citi și pregăti discul iPodului e nevoie de parola unui administrator. Nu s-a schimbat nimic.",
    "windows": "Pentru a citi și pregăti discul iPodului e nevoie de parola unui administrator. Nu s-a schimbat nimic.",
    "linux": "Pentru a citi și pregăti discul iPodului e nevoie de parola unui administrator. Nu s-a schimbat nimic. Dacă nu ai setat încă o parolă pentru acest cont, ca pe un Steam Deck nou, deschide Konsole și tastează passwd."
   }
  },
  "no_password": {
   "head": "Sistemul nu a putut să-ți ceară parola",
   "text": "Deschiderea discului iPodului are nevoie de parola ta. Pe un Steam Deck, setează mai întâi una: deschide Konsole și tastează passwd. Apoi încearcă din nou. Nu s-a schimbat nimic."
  },
  "no_udisks": {
   "head": "RockWheel are nevoie de udisks2",
   "text": "Găsește și deschide iPodul prin udisks2, care nu rulează pe acest computer. Instalează pachetul udisks2 al sistemului tău sau instalează RockWheel cu scriptul într-un terminal."
  },
  "no_bootloader_file": {
   "head": "Aceste fișiere nu pot pregăti un iPod nou",
   "text": "O primă instalare are nevoie de bootloaderul versiunii pentru acest iPod. Alege dosarul unei versiuni sau instalează cea mai nouă versiune. Nu s-a schimbat nimic."
  },
  "prepare_refused": {
   "head": "iPodul nu poate fi pregătit",
   "text": "Firmware-ul său nu este organizat cum se așteaptă. Copiază raportul pentru a semnala problema. Nu s-a schimbat nimic."
  },
  "restore_ipod": {
   "head": "RockWheel nu se poate instala pe firmware-ul acestui iPod",
   "text": {
    "mac": "Partiția firmware-ului său este organizată într-un fel pe care programul de instalare nu-l poate schimba în siguranță, așa că nu s-a schimbat nimic. Restaurarea iPodului în Finder o organizează din nou: selectează-l și fă clic pe Restaurează iPodul. Asta șterge iPodul și elimină modificările pe care alte aplicații le-au făcut în software-ul Apple de pe el; apoi sincronizează-ți din nou muzica. După aceea instalează RockWheel.",
    "windows": "Partiția firmware-ului său este organizată într-un fel pe care programul de instalare nu-l poate schimba în siguranță, așa că nu s-a schimbat nimic. Restaurarea iPodului în iTunes sau în Apple Devices o organizează din nou. Asta șterge iPodul și elimină modificările pe care alte aplicații le-au făcut în software-ul Apple de pe el; apoi sincronizează-ți din nou muzica. După aceea instalează RockWheel.",
    "linux": "Partiția lui de firmware e organizată într-un fel pe care programul de instalare nu-l poate schimba în siguranță, așa că nu s-a schimbat nimic. Restaurarea iPodului în Finder pe un Mac sau în iTunes pe un PC o reorganizează. Asta șterge iPodul și elimină schimbările făcute de alte aplicații în software-ul Apple de pe el; pune-ți muzica înapoi după aceea. Apoi instalează RockWheel."
   }
  },
  "cut_short": {
   "head": "Ultima instalare a fost întreruptă",
   "text": {
    "mac": "Copia de pe acest computer a ceea ce a schimbat instalarea aceea este deteriorată sau lipsește, așa că RockWheel nu o poate termina sau anula. Firmware-ul iPodului poate fi schimbat doar pe jumătate: restaurează iPodul în Finder (selectează-l și fă clic pe Restaurează iPodul; asta îl șterge), apoi instalează RockWheel.",
    "windows": "Copia de pe acest computer a ceea ce a schimbat instalarea aceea este deteriorată sau lipsește, așa că RockWheel nu o poate termina sau anula. Firmware-ul iPodului poate fi schimbat doar pe jumătate: restaurează iPodul în iTunes sau în Apple Devices (asta îl șterge), apoi instalează RockWheel.",
    "linux": "Copia de pe acest computer a ceea ce a schimbat acea instalare e deteriorată sau lipsește, așa că RockWheel nu o poate nici termina, nici anula. Firmware-ul iPodului poate fi schimbat pe jumătate: restaurează iPodul în Finder pe un Mac sau în iTunes pe un PC (asta îl șterge), apoi instalează RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel nu a putut păstra o copie de rezervă",
   "text": "Mai întâi păstrează pe acest computer o copie a ceea ce schimbă, și nu a putut. Nu s-a schimbat nimic."
  },
  "backup_room": {
   "head": "Nu este loc pentru copia de rezervă pe acest computer",
   "text": "Înainte să schimbe iPodul, RockWheel păstrează pe acest computer o copie a ceea ce schimbă, iar pentru asta are nevoie de {short_mb} MB liberi. Eliberează puțin spațiu și apasă Continuă. Nu s-a schimbat nimic."
  },
  "unmount": {
   "head": "iPodul este folosit",
   "text": "{by, select, none {Închide orice fereastră deschisă pe iPod și apasă Continuă. Nu s-a schimbat nimic.} other {{by} folosește iPodul. Închide aplicația și apasă Continuă. Nu s-a schimbat nimic.}}"
  },
  "rolled_back": {
   "head": "iPodul nu a putut fi pregătit",
   "text": "Ce s-a scris nu s-a recitit la fel, așa că RockWheel a readus iPodul cum era. Conectează-l din nou și apasă Continuă pentru a încerca iar."
  },
  "restore_failed": {
   "head": "iPodul a rămas pe jumătate pregătit",
   "text": "RockWheel a păstrat pe acest computer ce a schimbat. Conectează iPodul din nou și apasă Continuă: mai întâi termină sau anulează schimbarea. Dacă între timp iPodul nu pornește, modul său disc funcționează în continuare: ține apăsate butonul din mijloc și Play în timp ce repornește."
  },
  "backup_copy": {
   "head": "RockWheel nu a putut păstra copia sa de rezervă",
   "text": "Copia de rezervă a iPodului nu a putut fi copiată în dosarul propriu al aplicației, așa că a rămas unde spune raportul. Copiază raportul pentru a semnala problema."
  },
  "fda_refused": {
   "head": "macOS refuză în continuare discul iPodului",
   "text": "Accesul total la disc este activat, și totuși macOS nu a lăsat RockWheel să ajungă la discul iPodului. Copiază raportul pentru a semnala problema. Nu s-a schimbat nimic."
  },
  "prepare_failed": {
   "head": "iPodul nu a putut fi pregătit",
   "text": "Nu s-a schimbat nimic pe iPod. Detaliile spun de ce; apasă Continuă pentru a încerca din nou și copiază raportul dacă se întâmplă iar."
  },
  "check_unknown": {
   "head": "Discul iPodului nu a putut fi citit",
   "text": "Conectează iPodul din nou și apasă Continuă. Nu s-a schimbat nimic."
  },
  "check_failed": {
   "head": "iPodul nu a putut fi verificat",
   "text": "Conectează iPodul din nou și apasă Continuă. Nu s-a schimbat nimic."
  },
  "ipod_changed": {
   "head": "iPodul s-a schimbat",
   "text": "Conectează doar iPodul cu care ai început, apoi încearcă din nou."
  },
  "write": {
   "head": "Copierea s-a oprit",
   "text": "Conectează iPodul din nou și apasă Continuă: actualizarea continuă de aici. Până atunci, iPodul pornește versiunea anterioară."
  },
  "full": {
   "head": "iPodul este plin",
   "text": "Eliberează puțin spațiu și apasă Continuă. Până atunci, iPodul pornește versiunea anterioară."
  },
  "read": {
   "head": "Copia nu a putut fi recitită",
   "text": "Conectează iPodul din nou și apasă Continuă pentru a o verifica din nou."
  },
  "remount": {
   "head": "Copia nu a putut fi verificată",
   "text": "{by, select, none {Închide orice fereastră Finder deschisă pe iPod și apasă Continuă.} other {{by} folosește iPodul. Închide aplicația și apasă Continuă.}}",
   "lost": "Volumul de muzică al iPodului nu s-a montat din nou după ce RockWheel l-a demontat pentru verificare. Conectează iPodul din nou și apasă Continuă pentru a verifica din nou copia.",
   "otherDisk": "Volumul iPodului a revenit pe un disc despre care RockWheel nu poate confirma că este acest iPod, așa că nu s-a citit nimic de pe el. Conectează doar iPodul cu care ai început, apoi apasă Continuă.",
   "busy": "Volumul iPodului a rămas în uz, așa că nu a putut fi demontat pentru verificare, iar macOS nu a spus ce îl folosește. Închide orice aplicație care ar putea folosi iPodul și apasă Continuă."
  },
  "mismatch": {
   "head": "Copia nu s-a potrivit, de două ori",
   "text": "Un fișier s-a recitit diferit după ce a fost scris din nou. iPodul poate avea o problemă de disc: copiază raportul pentru a semnala problema, apoi apasă Continuă pentru a mai încerca o dată."
  },
  "generic": {
   "head": "Ceva nu a mers bine",
   "text": "Copiază raportul pentru a semnala problema."
  },
  "afterErase": "iPodul este șters și are acum formatul Windows; software-ul Apple încă pornește pe el. Apasă Continuă pentru a instala RockWheel. După ce este instalat, sincronizează iPodul cu Finder ca să-ți recuperezi muzica.",
  "erasedNote": "iPodul este deja șters și are formatul Windows: după ce RockWheel este instalat, sincronizează-l cu Finder ca să-ți recuperezi muzica.",
  "nothingChanged": "Nu s-a schimbat nimic.",
  "cancelledHead": "Fereastra parolei a fost anulată",
  "classic_erase_failed": {
   "head": "iPodul nu a putut fi șters",
   "text": "Noul format nu a prins: iPodul este ca înainte, cu muzica ta. Reconectează-l și încearcă din nou."
  },
  "classic_unfinished": {
   "head": "Trecerea iPodului la formatul Windows nu s-a terminat",
   "text": "iPodul este șters. Conectează-l din nou în modul disc al Apple și deschide RockWheel: formatează iPodul încă o dată. Nu-l formata în Windows."
  },
  "classic_damaged": {
   "head": "Discul iPodului nu a putut fi readus cum era",
   "text": "iPodul este șters. Restaurează-l în Finder sau iTunes: asta îl formatează din nou, iar o sincronizare îți aduce muzica înapoi. Copiază raportul pentru un issue."
  },
  "classic_not_seen": {
   "head": "Computerul nu a văzut noul format al iPodului",
   "text": "iPodul este șters și formatat pentru Windows. Deconectează-l, conectează-l din nou în modul disc al Apple și deschide RockWheel: instalează de acolo."
  },
  "remove_failed": {
   "head": "RockWheel nu a putut fi eliminat",
   "text": "Nu s-a schimbat nimic. Detaliile spun de ce."
  },
  "remove_damaged": {
   "head": "Partiția de firmware a iPodului poate fi deteriorată",
   "text": "Ce s-a scris nu s-a recitit la fel, iar conținutul vechi nu a putut fi pus la loc. Restaurează iPodul în Finder sau iTunes: asta îl șterge, iar o sincronizare îți aduce muzica înapoi. Copiază raportul pentru un issue."
  },
  "remove_nothing": {
   "head": "Pe acest iPod nu există un bootloader RockWheel",
   "text": "Pornește deja software-ul Apple. Nu s-a schimbat nimic."
  }
 },
 "stopped": {
  "head": "Oprit",
  "text": "Actualizarea nu s-a terminat. Până atunci, iPodul pornește versiunea anterioară. Aplicația îți va oferi data viitoare să o termini.",
  "textEarly": "Nu s-a schimbat nimic pe iPod."
 },
 "copyReport": "Copiază raportul",
 "copied": "Copiat",
 "continueButton": "Continuă",
 "finishButton": "Termină actualizarea",
 "back": "Înapoi",
 "details": "Detalii",
 "fda": {
  "head": "Permite-i lui RockWheel să ajungă la discul iPodului",
  "text": "macOS nu a lăsat RockWheel să citească sau să pregătească discul iPodului, nici măcar cu parola ta. Are nevoie o dată de acces total la disc:",
  "steps": [
   "Deschide Configurări sistem › Confidențialitate și securitate › Acces total la disc.",
   "Activează RockWheel. Dacă nu e în listă, adaugă-l cu +: se află în Aplicații.",
   "Dacă macOS cere să închidă RockWheel, lasă-l, apoi deschide-l din nou.",
   "Apasă Încearcă din nou."
  ],
  "open": "Deschide Configurări",
  "again": "Încearcă din nou",
  "note": "RockWheel îl folosește doar pentru discul iPodului. Poți dezactiva din nou accesul după aceea."
 },
 "options": {
  "head": "Opțiuni",
  "games": {
   "title": "Jocuri suplimentare",
   "text": "Opt jocuri din Rockbox în Extra › Jocuri, actualizate cu fiecare actualizare.",
   "always": "{games} sunt mereu disponibile.",
   "pendingOn": "Jocurile suplimentare se adaugă când instalezi sau actualizezi.",
   "pendingOff": "Jocurile suplimentare se elimină când instalezi sau actualizezi.",
   "pendingAdd": "{n, plural, one {Jocul {games} se adaugă când instalezi sau actualizezi.} few {Jocurile {games} se adaugă când instalezi sau actualizezi.} other {Jocurile {games} se adaugă când instalezi sau actualizezi.}}",
   "pendingDrop": "{n, plural, one {Jocul {games} se elimină când instalezi sau actualizezi.} few {Jocurile {games} se elimină când instalezi sau actualizezi.} other {Jocurile {games} se elimină când instalezi sau actualizezi.}}",
   "noIpod": "Conectează iPodul pentru a alege.",
   "noGames": "Cea mai nouă versiune nu are jocuri suplimentare pentru acest iPod.",
   "names": {
    "2048": "2048",
    "bubbles": "Bubbles",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Cărămizi",
    "solitaire": "Pasiență",
    "jewels": "Bijuterii",
    "minesweeper": "Câmp minat",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Dosare de liste de redare",
   "text": {
    "mac": "Finder nu sincronizează dosarele de liste de redare pe acest iPod. Adu-le din Muzică și vor apărea după următoarea sincronizare.",
    "windows": "iTunes nu sincronizează dosarele de liste de redare pe acest iPod. Adu-le din iTunes și vor apărea după următoarea sincronizare."
   },
   "more": {
    "mac": "Când îți schimbi dosarele, adu-le din nou. Pe iPod ajung doar numele dosarelor și ce liste conțin.",
    "windows": "Când îți schimbi dosarele, adu-le din nou. Pe iPod ajung doar numele dosarelor și ce liste conțin."
   },
   "hint": {
    "mac": "macOS te întreabă o dată dacă RockWheel îți poate citi listele de redare din Muzică.",
    "windows": "E nevoie de iTunes de pe site-ul Apple: cel din Microsoft Store nu poate fi citit."
   },
   "go": {
    "mac": "Adu din Muzică",
    "windows": "Adu din iTunes"
   },
   "reading": {
    "mac": "Se citesc listele tale de redare din Muzică…",
    "windows": "Se citesc listele tale de redare din iTunes…"
   },
   "done": "{folders, plural, one {# dosar cu {playlists, plural, one {# listă} few {# liste} other {# de liste}} a ajuns pe iPod. Va apărea după următoarea sincronizare.} few {# dosare cu {playlists, plural, one {# listă} few {# liste} other {# de liste}} au ajuns pe iPod. Vor apărea după următoarea sincronizare.} other {# de dosare cu {playlists, plural, one {# listă} few {# liste} other {# de liste}} au ajuns pe iPod. Vor apărea după următoarea sincronizare.}}",
   "none": {
    "mac": "Muzică nu are dosare de liste de redare, așa că nu s-a scris nimic: iPodul își păstrează dosarele pe care le are. Dacă Muzică tocmai s-a deschis, așteaptă să se încarce biblioteca și încearcă din nou.",
    "windows": "iTunes nu are dosare de liste de redare, așa că nu s-a scris nimic: iPodul își păstrează dosarele pe care le are. Dacă iTunes tocmai s-a deschis, așteaptă să se încarce biblioteca și încearcă din nou."
   },
   "needsRockWheel": "Instalează mai întâi RockWheel, pentru că dosarele ajung în propriul său dosar de pe iPod.",
   "openAutomation": "Deschide Configurări",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel nu are permisiunea să citească Muzică. În Configurări sistem › Confidențialitate și securitate › Automatizare, activează Muzică sub RockWheel și încearcă din nou. Nu s-a scris nimic.",
     "windows": "iTunes a refuzat. Nu s-a scris nimic."
    },
    "no_answer": {
     "mac": "Muzică nu a răspuns. Deschide Muzică, închide orice fereastră pe care o afișează și încearcă din nou. Nu s-a scris nimic.",
     "windows": "iTunes nu a răspuns. Deschide iTunes, închide orice fereastră pe care o afișează și încearcă din nou. Nu s-a scris nimic."
    },
    "no_itunes": "iTunes nu a putut fi accesat. Instalează iTunes de pe site-ul Apple (cel din Microsoft Store nu poate fi citit), deschide-l o dată și încearcă din nou. Nu s-a scris nimic.",
    "unreadable": {
     "mac": "Răspunsul aplicației Muzică nu a putut fi citit. Nu s-a scris nimic.",
     "windows": "Răspunsul iTunes nu a putut fi citit. Nu s-a scris nimic."
    },
    "failed": {
     "mac": "Citirea listelor de redare din Muzică a eșuat. Nu s-a scris nimic.",
     "windows": "Citirea listelor de redare din iTunes a eșuat. Nu s-a scris nimic."
    },
    "no_rockwheel": "Instalează mai întâi RockWheel: dosarele ajung în propriul său dosar de pe iPod. Nu s-a scris nimic.",
    "no_ipod": "Conectează iPodul, apoi încearcă din nou. Nu s-a scris nimic.",
    "more_than_one": "Sunt conectate mai multe iPoduri. Lasă doar unul, apoi încearcă din nou. Nu s-a scris nimic.",
    "mac_formatted": "Acest iPod are nevoie mai întâi de formatul Windows (FAT32). Nu s-a scris nimic.",
    "no_volume": "Volumul de muzică al iPodului lipsește. Așteaptă puțin, apoi încearcă din nou. Nu s-a scris nimic.",
    "ipod_changed": "iPodul s-a schimbat în timp ce se citeau listele. Conectează-l din nou, apoi încearcă din nou. Nu s-a scris nimic.",
    "write": "Dosarele nu au putut fi scrise pe iPod. Conectează-l din nou, apoi adu-le din nou.",
    "generic": "Ceva nu a mers bine. Nu s-a scris nimic."
   }
  },
  "covers": {
   "title": "Coperte",
   "line": {
    "awaitingSync": "Copertele nu s-au sincronizat încă. Sincronizează iPodul.",
    "waiting": "{n, plural, one {# copertă nu s-a sincronizat încă. Sincronizează din nou.} few {# coperte nu s-au sincronizat încă. Sincronizează din nou.} other {# de coperte nu s-au sincronizat încă. Sincronizează din nou.}}",
    "cantShow": "{n, plural, one {# copertă nu poate fi afișată pe iPod. Fă clic pe butonul de mai jos ca să faci o copie pe care o poate afișa.} few {# coperte nu pot fi afișate pe iPod. Fă clic pe butonul de mai jos ca să faci copii pe care le poate afișa.} other {# de coperte nu pot fi afișate pe iPod. Fă clic pe butonul de mai jos ca să faci copii pe care le poate afișa.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# melodie nu are copertă în Muzică. Adaug-o în Muzică, apoi sincronizează.} few {# melodii nu au copertă în Muzică. Adaug-o în Muzică, apoi sincronizează.} other {# de melodii nu au copertă în Muzică. Adaug-o în Muzică, apoi sincronizează.}}",
     "windows": "{n, plural, one {# melodie nu are copertă în iTunes. Adaug-o în iTunes, apoi sincronizează.} few {# melodii nu au copertă în iTunes. Adaug-o în iTunes, apoi sincronizează.} other {# de melodii nu au copertă în iTunes. Adaug-o în iTunes, apoi sincronizează.}}",
     "linux": "{n, plural, one {# melodie nu are copertă în aplicația cu care sincronizezi. Adaug-o acolo, apoi sincronizează.} few {# melodii nu au copertă în aplicația cu care sincronizezi. Adaug-o acolo, apoi sincronizează.} other {# de melodii nu au copertă în aplicația cu care sincronizezi. Adaug-o acolo, apoi sincronizează.}}"
    },
    "blurry": "Unele coperte par neclare în meniul principal. Alege „Refă copertele sincronizate” pe iPod, apoi sincronizează.",
    "allFine": "Toate copertele sunt pe iPod."
   },
   "go": "Fă copertele pentru melodiile adăugate manual",
   "goCount": "{n, plural, one {Fă copertele pentru # melodie adăugată manual} few {Fă copertele pentru # melodii adăugate manual} other {Fă copertele pentru # de melodii adăugate manual}}",
   "synced": "Melodiile sincronizate își primesc copertele de la computer.",
   "allSynced": "Toate melodiile de pe acest iPod sunt sincronizate. Copertele lor vin de la computer."
  },
  "extcovers": {
   "hint": "Imaginile vin din melodiile însele sau din cover.jpg ori folder.jpg de lângă ele.",
   "stop": "Oprește",
   "stopping": "Se oprește…",
   "reading": "Se citesc melodiile de pe iPod…",
   "readingCount": "Se citesc melodiile de pe iPod… {done} din {total}",
   "making": "Se fac copertele… {done} din {total}",
   "writing": "Se scriu copertele pe iPod…",
   "done": "{n, plural, one {# copertă a ajuns pe iPod.} few {# coperte au ajuns pe iPod.} other {# de coperte au ajuns pe iPod.}}",
   "leftOut": "{n, plural, one {# nu a mai încăput. iPodul o face singur, dacă poate.} few {# nu au mai încăput. iPodul le face singur pe cele pe care le poate.} other {# nu au mai încăput. iPodul le face singur pe cele pe care le poate.}}",
   "clashing": "{n, plural, one {# imagine a rămas pentru iPod: începe și se termină ca alta, iar iPodul le-ar încurca.} few {# imagini au rămas pentru iPod: fiecare începe și se termină ca alta, iar iPodul le-ar încurca.} other {# de imagini au rămas pentru iPod: fiecare începe și se termină ca alta, iar iPodul le-ar încurca.}}",
   "undecodable": "{n, plural, one {# imagine nu a putut fi citită.} few {# imagini nu au putut fi citite.} other {# de imagini nu au putut fi citite.}}",
   "eject": "Scoate-l, iar copertele apar după ce își actualizează biblioteca.",
   "noPictures": "Niciuna dintre melodiile adăugate manual nu are imagine, nici în melodie, nici lângă ea.",
   "allKnown": "iPodul are deja copertele tuturor melodiilor adăugate manual.",
   "knownRest": "Pe celelalte iPodul le are deja.",
   "unreadable": "Imaginile acestor melodii nu au putut fi citite. Nu s-a scris nimic.",
   "noRoom": "Nu e loc pe iPod pentru coperte. Eliberează spațiu, apoi încearcă din nou. Nu s-a scris nimic.",
   "stopped": "Oprit. Nu s-a scris nimic.",
   "needsRockWheel": "Instalează mai întâi RockWheel, pentru că copertele ajung în propriul său dosar de pe iPod.",
   "errors": {
    "older": "Actualizează mai întâi RockWheel: versiunea de pe acest iPod nu primește coperte de la computer. Nu s-a scris nimic.",
    "read": "Melodiile de pe iPod nu au putut fi citite. Conectează-l din nou, apoi încearcă din nou. Nu s-a scris nimic.",
    "not_allowed": "macOS nu permite RockWheel să citească iPodul: permite-l în Configurări sistem › Confidențialitate și securitate › Fișiere și dosare › RockWheel › Volume amovibile. Nu s-a scris nimic.",
    "not_allowed_old": "macOS nu permite RockWheel să citească iPodul: permite-l în Preferințe sistem › Securitate și intimitate › Intimitate › Fișiere și dosare › RockWheel › Volume amovibile. Nu s-a scris nimic.",
    "write": "Copertele nu au putut fi scrise pe iPod. Conectează-l din nou, apoi încearcă din nou."
   }
  },
  "damaged": {
   "title": "Fișiere deteriorate",
   "none": "iPodul nu a observat niciun fișier deteriorat.",
   "songs": "{n, plural, one {# melodie e deteriorată.} few {# melodii sunt deteriorate.} other {# de melodii sunt deteriorate.}}",
   "albums": "{n, plural, one {Copertele unui album sunt deteriorate.} few {Copertele a # albume sunt deteriorate.} other {Copertele a # de albume sunt deteriorate.}}",
   "both": "{songs, plural, one {# melodie} few {# melodii} other {# de melodii}} și {albums, plural, one {copertele unui album} few {copertele a # albume} other {copertele a # de albume}} sunt deteriorate.",
   "pictures": "{n, plural, one {iPodul nu poate citi # imagine.} few {iPodul nu poate citi # imagini.} other {iPodul nu poate citi # de imagini.}}",
   "review": "Revizuiește…",
   "under": {
    "mac": "RockWheel găsește fișierele deteriorate în jurnalele pe care iPodul le scrie de fiecare dată când îl conectezi. Lista rămâne pe acest Mac.",
    "windows": "RockWheel găsește fișierele deteriorate în jurnalele pe care iPodul le scrie de fiecare dată când îl conectezi. Lista rămâne pe acest PC.",
    "linux": "RockWheel găsește fișierele deteriorate în jurnalele pe care iPodul le scrie de fiecare dată când îl conectezi. Lista rămâne pe acest computer."
   }
  },
  "language": {
   "title": "Limbă",
   "automatic": "Automat: {language}"
  }
 },
 "logs": {
  "head": "Trimite jurnalele iPodului",
  "sub": "RockWheel pune aceste fișiere de pe iPod într-un singur zip în dosarul Descărcări. Zipul îl trimiți tu, prin e-mail sau pe GitHub.",
  "what": {
   "health": "erori, baterie, repaus și vitezele procesorului",
   "crash": "blocări și înghețări",
   "accessory": "mesaje între iPod și o mașină, un dock sau o telecomandă",
   "drive": "modelul și funcțiile discului, fără numărul de serie",
   "older": "intrări mai vechi din {name}"
  },
  "tooBig": "peste 1 MB, omis",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "circa {size}",
  "hide": "Omite numele melodiilor și căile",
  "named": "{n, plural, =0 {Niciun rând nu are numele unei melodii, al unui album sau al unui fișier.} one {# rând are numele unei melodii, al unui album sau al unui fișier. Numele devine <song 1>, <album 1> sau ceva asemănător.} few {# rânduri au nume de melodii, albume sau fișiere. Numele devin <song 1>, <album 1> și așa mai departe.} other {# de rânduri au nume de melodii, albume sau fișiere. Numele devin <song 1>, <album 1> și așa mai departe.}}",
  "car": "Numele din mesajele dintre iPod și mașină sunt omise și ele.",
  "githubHides": "Pentru GitHub, numele melodiilor și căile sunt omise mereu.",
  "note": "Ce s-a întâmplat? (opțional)",
  "notePublic": "Pe GitHub, nota ta este publică. Devine titlul și textul issue-ului.",
  "placeholder": "De exemplu: iPodul s-a blocat când am deschis Cover Flow.",
  "preview": "Arată ce se trimite",
  "legend": "Cuvintele evidențiate țin locul numelor. Restul e exact cum l-a scris iPodul.",
  "legendRaw": "Acesta e exact cum l-a scris iPodul.",
  "ways": "Un e-mail ajunge doar la autorul RockWheel. Un issue pe GitHub și jurnalele din el le poate citi oricine.",
  "cancel": "Anulează",
  "github": "Deschide un issue pe GitHub",
  "email": "Creează e-mail",
  "done": "Gata",
  "reading": "Se citesc jurnalele de pe iPod…",
  "busy": "Așteaptă până termină RockWheel cu iPodul, apoi încearcă din nou.",
  "readFailed": "Jurnalele nu au putut fi citite de pe iPod. Reconectează-l, apoi încearcă din nou.",
  "none": "Acest iPod nu are încă jurnale.",
  "saveFailed": "Zipul nu a putut fi salvat în dosarul Descărcări.",
  "saved": "{hidden, select, yes {{zip} e în Descărcări, fără numele melodiilor și căi.} other {{zip} e în Descărcări, cu jurnalele exact cum le-a scris iPodul.}}",
  "mail": {
   "head": "E-mailul tău e gata",
   "composed": {
    "mac": "Mail are un mesaj nou către autorul RockWheel, cu zipul și nota ta. Verifică mesajul, apoi fă clic pe Trimite în Mail.",
    "windows": "Programul tău de e-mail are un mesaj nou către autorul RockWheel, cu zipul și nota ta. Verifică mesajul, apoi trimite-l."
   },
   "composedNote": "Programul tău de e-mail are un mesaj nou către autorul RockWheel, cu nota ta. Verifică mesajul, apoi trimite-l.",
   "ifMissing": "Dacă zipul nu e în mesaj, trage-l înăuntru din dosarul Descărcări.",
   "dragIn": "Trage zipul în mesaj din dosarul Descărcări.",
   "anyAccount": "Poți trimite zipul și din orice cont de e-mail la {address}.",
   "noApp": "Nu s-a deschis niciun program de e-mail. Trimite zipul din orice cont de e-mail la {address}."
  },
  "issue": {
   "head": "Termină issue-ul pe GitHub",
   "opened": "Un issue nou e deschis în browser. Nota ta, modelul iPodului și ambele versiuni sunt deja completate.",
   "noBrowser": "Browserul nu s-a deschis. Creează un issue la {address}, apoi trage zipul în textul lui.",
   "steps": [
    "Conectează-te la GitHub dacă îți cere.",
    "Trage zipul din dosarul Descărcări în textul issue-ului.",
    "Fă clic pe Create."
   ],
   "publicHead": "Issue-ul e public.",
   "public": "Oricine îl poate citi, împreună cu jurnalele, așa că pentru GitHub numele melodiilor și căile sunt omise mereu."
  }
 },
 "report": {
  "head": "Fișiere deteriorate pe iPod",
  "sub": "{since, select, none {Când repari un fișier, el dispare din listă după următoarea actualizare a bibliotecii pe iPod.} other {Găsite de iPod din {since}. Când repari un fișier, el dispare din listă după următoarea actualizare a bibliotecii pe iPod.}}",
  "synced": "Sincronizată",
  "syncedSongs": "{n, plural, one {# melodie sincronizată} few {# melodii sincronizate} other {# de melodii sincronizate}}",
  "how": "{how, select, before {s-a oprit înainte de orice sunet} after {s-a oprit după ce a început să cânte} other {etichetele ei nu au putut fi citite}}",
  "now": "{now, select, gone {ștearsă între timp} other {înlocuită între timp}}",
  "picture": "{p, select, folder {imaginea dosarului} other {imaginea din melodie}}",
  "frozeFile": "Un fișier {format} de {size}",
  "songs": "{n, plural, one {# melodie} few {# melodii} other {# de melodii}}",
  "songsNamed": "{n, plural, one {# melodie numită} few {# melodii numite} other {# de melodii numite}}",
  "allOf": "{n, plural, one {singura melodie a dosarului} few {toate cele # melodii ale dosarului} other {toate cele # de melodii ale dosarului}}",
  "ofIts": "{n} din {total, plural, one {# melodie a dosarului} few {cele # melodii ale dosarului} other {cele # de melodii ale dosarului}}",
  "more": {
   "songs": "{n, plural, one {Arată încă # melodie} few {Arată încă # melodii} other {Arată încă # de melodii}}",
   "files": "{n, plural, one {Arată încă # fișier} few {Arată încă # fișiere} other {Arată încă # de fișiere}}",
   "albums": "{n, plural, one {Arată încă # album} few {Arată încă # albume} other {Arată încă # de albume}}",
   "pictures": "{n, plural, one {Arată încă # imagine} few {Arată încă # imagini} other {Arată încă # de imagini}}"
  },
  "named": {
   "plays": "{n, plural, one {iPodul numește doar câteva melodii odată, așa că încă # redare eșuată nu are nume.} few {iPodul numește doar câteva melodii odată, așa că încă # redări eșuate nu au nume.} other {iPodul numește doar câteva melodii odată, așa că încă # de redări eșuate nu au nume.}}",
   "albums": "{total, plural, one {iPodul a numit {n} din # album. O singură refacere îl repară.} few {iPodul a numit primele {n} din cele # albume. O singură refacere le repară pe toate.} other {iPodul a numit primele {n} din cele # de albume. O singură refacere le repară pe toate.}}",
   "some": "{total, plural, one {iPodul a numit {n} din #. Numește doar câteva odată. Repară-le pe acestea și scoate iPodul. După actualizarea bibliotecii, conectează-l din nou ca să le vezi pe următoarele.} few {iPodul a numit {n} din cele #. Numește doar câteva odată. Repară-le pe acestea și scoate iPodul. După actualizarea bibliotecii, conectează-l din nou ca să le vezi pe următoarele.} other {iPodul a numit {n} din cele #. Numește doar câteva odată. Repară-le pe acestea și scoate iPodul. După actualizarea bibliotecii, conectează-l din nou ca să le vezi pe următoarele.}}",
   "list": "{total, plural, one {Lista iPodului numește {n} din #. După ce le repari pe acestea, următoarea actualizare a bibliotecii le arată pe celelalte.} few {Lista iPodului numește {n} din cele #. După ce le repari pe acestea, următoarea actualizare a bibliotecii le arată pe celelalte.} other {Lista iPodului numește {n} din cele #. După ce le repari pe acestea, următoarea actualizare a bibliotecii le arată pe celelalte.}}"
  },
  "groups": {
   "left_out": {
    "title": "Melodii lăsate în afara bibliotecii",
    "text": "{n, plural, one {iPodul nu îi poate citi etichetele, așa că nu o arată în Muzică. A fost copiată pe iPod fără sincronizare.} few {iPodul nu le poate citi etichetele, așa că nu le arată în Muzică. Au fost copiate pe iPod fără sincronizare.} other {iPodul nu le poate citi etichetele, așa că nu le arată în Muzică. Au fost copiate pe iPod fără sincronizare.}}",
    "advice": "Pune o copie bună în locul ei sau șterge fișierul. iPodul îl citește din nou la următoarea actualizare a bibliotecii."
   },
   "not_played": {
    "title": "Melodii care nu au cântat",
    "text": "{n, plural, one {iPodul nu a putut-o reda din cauza unei erori în fișier.} few {iPodul nu le-a putut reda din cauza unor erori în fișiere.} other {iPodul nu le-a putut reda din cauza unor erori în fișiere.}}",
    "advice": {
     "mac": "{has, select, synced {Redă melodia în Muzică pe acest Mac. Dacă nici acolo nu cântă, melodia însăși e deteriorată, așa că înlocuiește-o în Muzică și sincronizează. Dacă cântă, trimite jurnalele iPodului.} sideloaded {Pune o copie bună în locul ei sau șterge fișierul.} other {Redă o melodie sincronizată în Muzică pe acest Mac. Dacă nici acolo nu cântă, melodia însăși e deteriorată, așa că înlocuiește-o în Muzică și sincronizează. Dacă cântă, trimite jurnalele iPodului. Un fișier adăugat manual înlocuiește-l cu o copie bună sau șterge-l.}}",
     "windows": "{has, select, synced {Redă melodia în iTunes pe acest PC. Dacă nici acolo nu cântă, melodia însăși e deteriorată, așa că înlocuiește-o în iTunes și sincronizează. Dacă cântă, trimite jurnalele iPodului.} sideloaded {Pune o copie bună în locul ei sau șterge fișierul.} other {Redă o melodie sincronizată în iTunes pe acest PC. Dacă nici acolo nu cântă, melodia însăși e deteriorată, așa că înlocuiește-o în iTunes și sincronizează. Dacă cântă, trimite jurnalele iPodului. Un fișier adăugat manual înlocuiește-l cu o copie bună sau șterge-l.}}",
     "linux": "{has, select, synced {Redă melodia în aplicația cu care sincronizezi. Dacă nici acolo nu cântă, melodia însăși e deteriorată, așa că înlocuiește-o acolo și sincronizează. Dacă cântă, trimite jurnalele iPodului.} sideloaded {Pune o copie bună în locul ei sau șterge fișierul.} other {Redă o melodie sincronizată în aplicația cu care sincronizezi. Dacă nici acolo nu cântă, melodia însăși e deteriorată, așa că înlocuiește-o acolo și sincronizează. Dacă cântă, trimite jurnalele iPodului. Un fișier adăugat manual înlocuiește-l cu o copie bună sau șterge-l.}}"
    }
   },
   "froze": {
    "title": "Fișiere la care iPodul s-a blocat",
    "text": "{n, plural, one {iPodul s-a blocat sau a repornit în timp ce citea etichetele acestui fișier. Acum îl lasă în afara bibliotecii până când fișierul se schimbă.} few {iPodul s-a blocat sau a repornit în timp ce citea etichetele acestor fișiere. Acum le lasă în afara bibliotecii până când se schimbă.} other {iPodul s-a blocat sau a repornit în timp ce citea etichetele acestor fișiere. Acum le lasă în afara bibliotecii până când se schimbă.}}",
    "advice": "Pune o copie bună în locul lui sau șterge fișierul."
   },
   "noise": {
    "title": "Albume cu coperte sincronizate deteriorate",
    "text": "{n, plural, one {Unele dintre copertele sincronizate pe iPod pentru acest album sunt deteriorate. iPodul arată o altă copie bună a unei coperte dacă are una, altfel nicio copertă.} few {Unele dintre copertele sincronizate pe iPod pentru aceste albume sunt deteriorate. iPodul arată o altă copie bună a unei coperte dacă are una, altfel nicio copertă.} other {Unele dintre copertele sincronizate pe iPod pentru aceste albume sunt deteriorate. iPodul arată o altă copie bună a unei coperte dacă are una, altfel nicio copertă.}}",
    "advice": "Alege „Refă copertele sincronizate” pe iPod, apoi sincronizează. Sincronizarea aceea copiază din nou fiecare copertă și poate dura ceva timp."
   },
   "cant_show": {
    "title": "Coperte pe care iPodul nu le poate afișa",
    "text": "{n, plural, one {Această melodie adăugată manual are imaginea în PNG sau JPEG progresiv, iar pe acestea iPodul nu le poate afișa.} few {Aceste melodii adăugate manual au imaginile în PNG sau JPEG progresiv, iar pe acestea iPodul nu le poate afișa.} other {Aceste melodii adăugate manual au imaginile în PNG sau JPEG progresiv, iar pe acestea iPodul nu le poate afișa.}}",
    "advice": "RockWheel poate face copii pe care iPodul le poate afișa."
   },
   "pictures": {
    "title": "Imagini pe care iPodul nu le poate citi",
    "text": "{n, plural, one {Această imagine a unei melodii adăugate manual e deteriorată sau într-un format pe care iPodul nu îl citește.} few {Aceste imagini ale unor melodii adăugate manual sunt deteriorate sau într-un format pe care iPodul nu îl citește.} other {Aceste imagini ale unor melodii adăugate manual sunt deteriorate sau într-un format pe care iPodul nu îl citește.}}",
    "advice": "Deschide imaginea într-un editor de imagini și salveaz-o din nou ca JPEG."
   }
  },
  "unplugged": "{n, plural, one {iPodul a fost deconectat o dată fără să fie scos, după ce computerul a scris pe el. Scoate-l înainte să-l deconectezi, pentru că un fișier care încă se scrie se poate deteriora.} few {iPodul a fost deconectat de # ori fără să fie scos, după ce computerul a scris pe el. Scoate-l înainte să-l deconectezi, pentru că un fișier care încă se scrie se poate deteriora.} other {iPodul a fost deconectat de # de ori fără să fie scos, după ce computerul a scris pe el. Scoate-l înainte să-l deconectezi, pentru că un fișier care încă se scrie se poate deteriora.}}",
  "limits": "Lista aceasta are doar ce a observat iPodul. Un MP3 cântă mai departe peste o parte deteriorată, iar alte melodii deteriorate iPodul le găsește doar când le redă."
 },
 "lastfm": {
  "send": "Trimite ascultările mele la Last.fm",
  "text": {
   "mac": "Când conectezi un iPod cu RockWheel, melodiile pe care le-a redat ajung în contul tău Last.fm. Cât timp e activat, RockWheel ține o pictogramă în bara de meniuri.",
   "windows": "Când conectezi un iPod cu RockWheel, melodiile pe care le-a redat ajung în contul tău Last.fm. Cât timp e activat, RockWheel ține o pictogramă în zona de notificare."
  },
  "signingIn": "Permite RockWheel pe pagina Last.fm din browser, apoi revino aici.",
  "openPage": "Deschide din nou pagina",
  "cancel": "Anulează",
  "signInFailed": "Autentificarea nu a reușit: {error}",
  "failed": "Trimiterea nu a reușit: {error}",
  "loginFailed": "Pornirea la autentificare nu a putut fi schimbată: {error}",
  "moveFirst": "Mută mai întâi RockWheel în dosarul Aplicații: asistentul Last.fm pornește la autentificare de acolo de unde se află RockWheel.",
  "move": "Mută în Aplicații",
  "moveFailed": "RockWheel nu a putut fi mutat: {error}",
  "moveDenied": "macOS nu a permis RockWheel să schimbe copia din dosarul Aplicații. Trage tu RockWheel acolo sau permite-l în Configurări sistem › Confidențialitate și securitate › Gestionarea aplicațiilor, apoi încearcă din nou.",
  "moveNotYours": "Copia RockWheel din dosarul Aplicații aparține altui utilizator sau macOS, așa că aceasta nu o poate înlocui. Trage tu RockWheel acolo: Finder îți va cere parola.",
  "logKept": "Jurnalul iPodului nu a putut fi golit, așa că ascultările lui vor fi verificate din nou data viitoare; nimic nu pleacă de două ori.",
  "signedIn": "Autentificat ca {name}",
  "signOut": "Deconectează-te de la Last.fm",
  "atLogin": "Pornește la autentificare",
  "notify": "Anunță-mă după fiecare trimitere",
  "notifyOff": "Notificările RockWheel Last.fm sunt dezactivate în Configurări sistem",
  "notifyOffOld": "Notificările RockWheel Last.fm sunt dezactivate în Preferințe sistem",
  "notifyOpen": "Deschide configurările notificărilor",
  "notifyOpenOld": "Deschide preferințele notificărilor",
  "stopped": "Trimiterea e oprită: nu se trimite nimic până nu o pornești de aici sau nu te autentifici din nou.",
  "start": "Pornește",
  "signInAgain": "Autentifică-te din nou",
  "waitingPlays": "{n, plural, one {# ascultare așteaptă următoarea trimitere.} few {# ascultări așteaptă următoarea trimitere.} other {# de ascultări așteaptă următoarea trimitere.}}",
  "tooOld": "{n, plural, one {# ascultare era mai veche de două săptămâni, iar Last.fm nu o acceptă.} few {# ascultări erau mai vechi de două săptămâni, iar Last.fm nu le acceptă.} other {# de ascultări erau mai vechi de două săptămâni, iar Last.fm nu le acceptă.}}",
  "ahead": "{n, plural, one {# ascultare are data cu peste o zi înaintea ceasului acestui computer: probabil ceasul iPodului era greșit.} few {# ascultări au data cu peste o zi înaintea ceasului acestui computer: probabil ceasul iPodului era greșit.} other {# de ascultări au data cu peste o zi înaintea ceasului acestui computer: probabil ceasul iPodului era greșit.}}",
  "review": "Vezi…",
  "aheadSheet": {
   "head": "Ascultări datate în viitor",
   "text": "Ceasul acestui computer arată {now} ({zone}). iPodul a înregistrat aceste ascultări cu peste o zi mai târziu, așa că Last.fm nu le-ar accepta: ele așteaptă în jurnalul iPodului.",
   "logged": "Înregistrată",
   "song": "Melodie",
   "setAside": "Pune-le deoparte",
   "keep": "Lasă-le să aștepte",
   "note": "Cele puse deoparte nu se trimit, iar o copie rămâne pe acest computer. Apoi potrivește ceasul iPodului.",
   "needsIpod": "Conectează iPodul ca să le pui deoparte."
  },
  "agent": {
   "waiting": "Se așteaptă un iPod",
   "sending": "Se trimit ascultări la Last.fm…",
   "sent": "{n, plural, one {S-a trimis # ascultare, {when}} few {S-au trimis # ascultări, {when}} other {S-au trimis # de ascultări, {when}}}",
   "nothing": "Nimic nou de trimis, {when}",
   "allSent": "Nicio ascultare nouă: totul a fost deja trimis (verificat {when})",
   "when": "{day, select, today {azi la {time}} yesterday {ieri la {time}} other {pe {date} la {time}}}",
   "notSignedIn": "Autentifică-te la Last.fm în RockWheel",
   "signInAgain": "Last.fm cere să te autentifici din nou",
   "network": "Last.fm nu răspunde: se reîncearcă mai târziu",
   "dailyLimit": "S-a atins limita zilnică Last.fm: restul mâine",
   "noApi": "Această versiune nu poate trimite la Last.fm",
   "failed": "Trimiterea nu a reușit: vezi RockWheel",
   "sendNow": "Trimite acum",
   "open": "Deschide RockWheel…",
   "atLogin": "Pornește la autentificare",
   "quit": "Ieși",
   "notifySent": "{n, plural, one {S-a trimis # ascultare la Last.fm} few {S-au trimis # ascultări la Last.fm} other {S-au trimis # de ascultări la Last.fm}}",
   "notifySignIn": "Last.fm cere să te autentifici din nou: deschide RockWheel",
   "notifyAllSent": "Nicio ascultare nouă: totul a fost deja trimis la Last.fm",
   "busy": "RockWheel lucrează cu iPodul: încearcă din nou peste un minut",
   "noIpod": "Nu este conectat niciun iPod cu RockWheel",
   "unreadable": "Jurnalul iPodului nu a putut fi citit: încearcă din nou peste o clipă",
   "notAllowed": "macOS nu permite RockWheel Last.fm să citească iPodul: permite-l în Configurări sistem › Confidențialitate și securitate › Fișiere și dosare › RockWheel Last.fm › Volume amovibile",
   "notAllowedOld": "macOS nu permite RockWheel Last.fm să citească iPodul: permite-l în Preferințe sistem › Securitate și intimitate › Intimitate › Fișiere și dosare › RockWheel Last.fm › Volume amovibile"
  }
 },
 "listenbrainz": {
  "send": "Trimite ascultările mele la ListenBrainz",
  "text": {
   "mac": "Când conectezi un iPod cu RockWheel, melodiile pe care le-a redat ajung în contul tău ListenBrainz. Cât timp e activat, RockWheel ține o pictogramă în bara de meniuri.",
   "windows": "Când conectezi un iPod cu RockWheel, melodiile pe care le-a redat ajung în contul tău ListenBrainz. Cât timp e activat, RockWheel ține o pictogramă în zona de notificare.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Se verifică…",
  "cancel": "Anulează",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Autentificarea nu a reușit: {error}",
  "failed": "Trimiterea nu a reușit: {error}",
  "signedIn": "Autentificat ca {name}",
  "signedInAt": "Autentificat ca {name} ({by})",
  "signOut": "Deconectează-te de la ListenBrainz",
  "sendNow": "Trimite acum",
  "sending": "Se trimit ascultări la ListenBrainz…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "A apărut aplicația RockWheel {version}",
  "button": "Actualizează",
  "downloading": "Se descarcă actualizarea… {pct}%",
  "installing": "Se instalează actualizarea…",
  "failed": "Actualizarea nu s-a instalat. RockWheel a rămas cum era.",
  "busy": "Termină ce rulează acum, apoi apasă Actualizează.",
  "moveFirst": "Mută mai întâi RockWheel în dosarul Aplicații: de unde se află acum, nu se poate actualiza singur."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Versiunea aplicației {version}",
  "line": "{version} · {system}",
  "licence": "Software liber: îl poți distribui și modifica în condițiile GNU General Public License, versiunea 3 sau ulterioară. Codul său sursă este sub GPL versiunea 2 sau ulterioară; aplicația este construită cu biblioteca de ferestre Tauri, aflată sub Licența Apache 2.0, așa că aplicația în ansamblu este sub versiunea 3 sau ulterioară.",
  "network": "La deschidere, întreabă GitHub care este cea mai nouă versiune RockWheel și cea mai nouă versiune a acestei aplicații. Descarcă doar fișierele acelei versiuni, iar o versiune nouă a aplicației când alegi Actualizează. RockWheel însuși nu trimite nimic despre tine, acest computer sau iPodul tău. Când alegi Trimite jurnalele, salvează jurnalele iPodului ca zip în Descărcări și deschide un e-mail sau un issue pe GitHub cu nota ta, modelul iPodului, versiunile RockWheel de pe iPod și ale acestei aplicații și sistemul de operare al acestui computer. Le trimiți tu. Cu „Trimite ascultările mele la Last.fm” activat, melodiile redate de iPodul tău ajung în contul tău Last.fm.",
  "close": "Închide"
 },
 "system": {
  "prompt_check": "RockWheel vrea să citească discul iPodului tău, pentru a vedea ce firmware pornește.",
  "prompt_install": "RockWheel vrea să verifice discul iPodului tău și să-l pregătească să pornească RockWheel.",
  "prompt_prepare": "RockWheel vrea să pregătească discul iPodului tău să pornească RockWheel.",
  "prompt_convert": "RockWheel vrea să șteargă discul iPodului tău, să-l formateze pentru Windows și să-l pregătească să pornească RockWheel.",
  "prompt_admin_read": "RockWheel vrea să citească direct discul iPodului tău.",
  "prompt_admin_prepare": "RockWheel vrea să pregătească discul iPodului tău să pornească RockWheel.",
  "prompt_admin_convert": "RockWheel vrea să șteargă discul iPodului tău și să-l formateze pentru Windows.",
  "picker_title": "Alege dosarul unei versiuni RockWheel sau un dosar de compilare cu rockbox.zip",
  "aside_title": "Redenumiți dosarul .rockbox?",
  "aside_text": "Dosarul .rockbox de pe acest iPod nu este al RockWheel. Va fi redenumit .rockbox-old- urmat de data de azi și va rămâne pe iPod. Configurările și baza sa de date nu vor trece în RockWheel.",
  "aside_rename": "Redenumește și instalează",
  "aside_cancel": "Anulează",
  "plist_apple_events": "RockWheel îți citește dosarele de liste de redare din Muzică, pentru a le afișa pe iPodul tău.",
  "plist_removable_volumes": "RockWheel citește ce versiune a firmware-ului său este pe iPodul tău.",
  "menu_about": "Despre RockWheel",
  "menu_services": "Servicii",
  "menu_hide": "Ascunde RockWheel",
  "menu_hide_others": "Ascunde-le pe celelalte",
  "menu_show_all": "Afișează-le pe toate",
  "menu_quit": "Ieși din RockWheel",
  "menu_file": "Fișier",
  "menu_close_window": "Închide fereastra",
  "menu_edit": "Editare",
  "menu_undo": "Anulează",
  "menu_redo": "Refă",
  "menu_cut": "Taie",
  "menu_copy": "Copiază",
  "menu_paste": "Lipește",
  "menu_select_all": "Selectează tot",
  "menu_view": "Afișare",
  "menu_fullscreen": "Intră în modul ecran complet",
  "menu_window": "Fereastră",
  "menu_minimize": "Minimizează",
  "menu_zoom": "Zoom",
  "menu_help": "Ajutor",
  "menu_send_logs": "Trimite jurnalele iPodului…",
  "prompt_remove": "RockWheel vrea să-și elimine bootloaderul de pe discul iPodului tău."
 },
 "eject": {
  "button": "Scoate iPodul",
  "label": "Scoate iPodul",
  "ejecting": {
   "mac": "Se scoate…",
   "windows": "Se elimină în siguranță…"
  },
  "head": {
   "mac": "iPodul a fost scos",
   "windows": "iPodul a fost eliminat în siguranță"
  },
  "text": "Acum îl poți deconecta. RockWheel își actualizează biblioteca la pornire, în timp ce avansează bara de progres.",
  "textPlain": "Acum îl poți deconecta.",
  "busy": {
   "mac": "{pid, select, none {{by} folosește iPodul, așa că nu a fost scos. Închide aplicația sau așteaptă puțin și încearcă din nou.} other {{by} (PID {pid}) folosește iPodul, așa că nu a fost scos. Închide aplicația sau așteaptă puțin și încearcă din nou.}}",
   "windows": "{pid, select, none {{by} folosește iPodul, așa că nu a fost eliminat în siguranță. Închide aplicația sau așteaptă puțin și încearcă din nou.} other {{by} (PID {pid}) folosește iPodul, așa că nu a fost eliminat în siguranță. Închide aplicația sau așteaptă puțin și încearcă din nou.}}"
  },
  "busyUnknown": {
   "mac": "Ceva folosește iPodul, așa că nu a fost scos. Închide orice fereastră deschisă pe iPod, așteaptă puțin și încearcă din nou.",
   "windows": "Ceva folosește iPodul, așa că nu a fost eliminat în siguranță. Închide orice fereastră deschisă pe iPod, așteaptă puțin și încearcă din nou."
  },
  "failed": {
   "mac": "iPodul nu a putut fi scos: {error}",
   "windows": "iPodul nu a putut fi eliminat în siguranță: {error}"
  }
 },
 "digitGroup": "1.234 12.345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel are nevoie de formatul Windows (FAT32). Schimbarea șterge tot de pe iPod; după ce RockWheel este instalat, o sincronizare cu iTunes îți aduce muzica înapoi.",
  "linux": "RockWheel are nevoie de formatul Windows (FAT32). Schimbarea șterge tot de pe iPod; după ce RockWheel este instalat, o sincronizare cu Finder pe un Mac sau cu iTunes pe un PC îți aduce muzica înapoi."
 },
 "misplacedHead": "Volumul de muzică al acestui iPod nu este acolo unde are nevoie iPod classic",
 "misplacedText": "RockWheel pornește doar din locul în care Apple pune volumul. Formatarea lui din nou acolo șterge tot de pe iPod.",
 "diskModeHead": "Pornește întâi iPodul în modul disc al Apple",
 "diskModeText": "Oprește iPodul (ține apăsat Play). Pornește-l și ține imediat apăsate butonul din mijloc și Play până apare ecranul modului disc. Apoi conectează-l.",
 "unfinishedHead": "Trecerea iPodului la formatul Windows nu s-a terminat",
 "unfinishedText": "RockWheel o poate face din nou; asta șterge iPodul. Nu-l formata în Windows.",
 "versionAsk": {
  "head": "RockWheel nu a putut citi ce software Apple are acest iPod",
  "text": "Pe iPod, deschide Setări › Despre. Rândul Versiune trebuie să arate {needs}.",
  "yes": "Arată {needs}"
 },
 "bootloaderReplace": "Bootloaderul RockWheel îl înlocuiește pe cel al Rockbox: pornește în liniște, iar Hold pornește software-ul Apple.",
 "bootloaderReplaceLater": "Bootloaderul Rockbox, dacă iPodul îl are, rămâne până alegi Reinstalează bootloaderul… după copierea fișierelor. Cel al RockWheel pornește în liniște, iar Hold pornește software-ul Apple.",
 "reinstall": {
  "button": "Reinstalează bootloaderul…"
 },
 "remove": {
  "button": "Elimină RockWheel…",
  "head": "Elimini RockWheel de pe acest iPod?",
  "text": {
   "mac": "iPodul va porni din nou software-ul Apple. Muzica rămâne. Dosarul RockWheel rămâne și el: șterge-l în Finder dacă vrei.",
   "windows": "iPodul va porni din nou software-ul Apple. Muzica rămâne. Dosarul RockWheel rămâne și el: șterge-l în Explorer dacă vrei.",
   "linux": "iPodul va porni din nou software-ul Apple. Muzica rămâne. Dosarul RockWheel rămâne și el: șterge-l în managerul de fișiere dacă vrei."
  },
  "go": "Elimină",
  "done": "RockWheel a fost eliminat",
  "doneText": "De acum iPodul pornește software-ul Apple. Muzica ta e încă pe el."
 },
 "dfu": {
  "head": "Pune iPodul în modul său de actualizare",
  "why": "Bootloaderul RockWheel intră în memoria proprie a iPodului, alături de software-ul Apple.",
  "whyRemove": "Bootloaderul RockWheel iese din memoria proprie a iPodului, iar software-ul Apple pornește ca înainte.",
  "steps": [
   "Ține iPodul conectat.",
   "Pune comutatorul Hold pe activ, apoi înapoi.",
   "Ține apăsate Menu și butonul din mijloc. După aproximativ 6 secunde iPodul repornește.",
   "Ține apăsat încă aproximativ 8 secunde, până ecranul rămâne negru. Apoi eliberează."
  ],
  "waiting": "Se așteaptă iPodul în modul de actualizare…",
  "release": "Eliberează butoanele.",
  "sending": "Se trimite bootloaderul RockWheel",
  "sendingRemove": "Se scoate bootloaderul RockWheel",
  "listen": "Vei auzi un bip scurt și înalt, apoi două bipuri, jos și înalt, și iPodul repornește.",
  "restarting": "iPodul repornește",
  "done": "Bootloaderul RockWheel este instalat",
  "linuxAsk": "Sistemul îți cere parola o dată, ca RockWheel să poată folosi modul de actualizare al iPodului până la repornirea acestui computer.",
  "refused": "iPodul nu a acceptat bootloaderul și pornește ca înainte. Ai auzit un ton jos, sau două?",
  "oneTone": "Un ton",
  "twoTones": "Două tonuri",
  "refusedOne": "Nu s-a schimbat nimic. Ține apăsate Menu și butonul din mijloc până repornește iPodul, apoi încearcă din nou.",
  "refusedTwo": "Nu e loc pentru el în memoria iPodului. Trimite jurnalele; nu s-a schimbat nimic.",
  "outcomes": {
   "taken_over": {
    "mac": "Mac-ul tău a preluat iPodul primul. La o clipă după ce un iPod intră în modul de actualizare, macOS încarcă în el recuperarea Apple, iar RockWheel nu-l mai poate folosi. Nu s-a schimbat nimic. Ține apăsate Menu și butonul din mijloc până repornește iPodul, apoi încearcă din nou.",
    "windows": "PC-ul tău a preluat iPodul primul. La o clipă după ce un iPod intră în modul de actualizare, Windows încarcă în el recuperarea Apple, iar RockWheel nu-l mai poate folosi. Nu s-a schimbat nimic. Ține apăsate Menu și butonul din mijloc până repornește iPodul, apoi încearcă din nou."
   },
   "not_sent": "Bootloaderul nu a ajuns la iPod. Nu s-a schimbat nimic. Ține apăsate Menu și butonul din mijloc până repornește iPodul, apoi încearcă din nou.",
   "damaged": "Memoria de pornire a iPodului poate fi deteriorată. Restaurează-l în Finder sau iTunes: asta îl șterge. Muzica revine cu o sincronizare.",
   "no_return": "iPodul nu a revenit. Dacă ecranul lui arată RockWheel, bootloaderul este instalat: alege Sincronizare pe el sau setează Setări › Conexiuni › USB la Sincronizare.",
   "no_device": "iPodul nu a apărut în modul de actualizare. Încearcă pașii din nou.",
   "driver_missing": "Windows nu are driver pentru modul de actualizare al iPodului. Instalează iTunes de pe site-ul Apple, apoi încearcă din nou.",
   "permission": "RockWheel nu a avut voie să folosească modul de actualizare al iPodului.",
   "several_devices": "Mai multe dispozitive sunt în modul de actualizare. Lasă conectat doar acest iPod, apoi încearcă din nou.",
   "other_ipod": "Era conectat alt iPod, așa că nu s-a trimis nimic. Lasă conectat doar acest iPod, apoi încearcă din nou.",
   "wrong_image": "Bootloaderul acestor fișiere nu este unul pe care îl trimite acest RockWheel. Nu s-a schimbat nimic."
  }
 }
});
