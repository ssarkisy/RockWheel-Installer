// RockWheel's window in hr: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("hr", {
 "checkButton": "Provjeri iPod",
 "checking": "Provjera…",
 "fromFolder": "Instaliraj iz mape…",
 "footChecks": "Pri otvaranju traži nove verzije",
 "about": "O aplikaciji",
 "sendLogs": "Pošalji zapisnike…",
 "showIn": {
  "mac": "Prikaži u Finderu",
  "windows": "Prikaži u Eksploreru za datoteke",
  "linux": "Prikaži u mapi"
 },
 "download": "Preuzimanje {mb} MB",
 "searching": "Traženje iPoda…",
 "connectHead": "Spojite svoj iPod",
 "connectText": {
  "mac": "Spojite ga kabelom. S izvornim firmverom trebao bi se pojaviti u Finderu; ako se ne pojavi, najprije u Finderu uključite njegovo korištenje kao diska.",
  "windows": "Spojite ga kabelom. S izvornim firmverom trebao bi se pojaviti u Eksploreru za datoteke; ako se ne pojavi, najprije za njega u iTunesu uključite „Omogući upotrebu diska”.",
  "linux": "Spojite ga njegovim kabelom. S izvornim firmwareom trebao bi se pojaviti u upravitelju datoteka; ako se ne pojavi, najprije uključite njegovu upotrebu kao diska u Finderu na Macu ili u iTunesu na PC-ju."
 },
 "moreHead": "Spojeno je više od jednog iPoda",
 "moreText": "{n, plural, one {Spojen je # iPod. Ostavite spojen samo onaj na koji instalirate.} few {Spojena su # iPoda. Ostavite spojen samo onaj na koji instalirate.} other {Spojeno je # iPoda. Ostavite spojen samo onaj na koji instalirate.}}",
 "macHead": {
  "mac": "Ovaj iPod formatiran je za Mac",
  "windows": "Ovaj iPod nije formatiran za Windows"
 },
 "macText": {
  "mac": "RockWheelu treba format Windows (FAT32). Promjena briše sve s iPoda; kad RockWheel bude instaliran, sinkronizacija s Finderom vratit će vam glazbu.",
  "windows": "RockWheel treba format Windowsa (FAT32). Vratite iPod u iTunesu na ovom računalu: tako dobiva FAT32 i briše se. Najprije ga sinkronizirajte, a zatim instalirajte RockWheel.",
  "linux": "RockWheelu treba Windowsov format (FAT32), a na Linuxu ova aplikacija još ne može promijeniti format. Vratite iPod u iTunesu na PC-ju s Windowsom (to ga formatira kao FAT32 i briše), ili promijenite format RockWheelom na Macu. Zatim instalirajte RockWheel."
 },
 "eraseHint": "Ništa se ne briše dok na sljedećem zaslonu ne upišete ERASE.",
 "erase": {
  "head": "Izbrisati ovaj iPod za RockWheel?",
  "text": "{name, select, none {Promjena formata iPoda u Windows (FAT32) briše sve na njemu: glazbu, fotografije, podcaste i sve datoteke koje na njemu čuvate.} other {Promjena formata „{name}” u Windows (FAT32) briše sve na njemu: glazbu, fotografije, podcaste i sve datoteke koje na njemu čuvate.}}",
  "steps": {
   "mac": [
    "Najprije ga sinkronizirajte s Finderom: samo tako reprodukcije i ocjene od zadnje sinkronizacije stižu na vaš Mac.",
    "Kad RockWheel bude instaliran, ponovno ga sinkronizirajte: glazba se vraća s Maca. Fotografije i datoteke koje su samo na iPodu ne vraćaju se."
   ],
   "windows": [
    "Najprije ga sinkronizirajte s iTunesom: reprodukcije i ocjene od zadnje sinkronizacije stižu na vaš PC samo tako.",
    "Kad RockWheel bude instaliran, ponovno ga sinkronizirajte: glazba se vraća s vašeg PC-ja. Fotografije i datoteke koje su samo na iPodu ne vraćaju se."
   ],
   "linux": [
    "Najprije ga sinkronizirajte s Finderom ili iTunesom na računalu s kojim se sinkronizira: reprodukcije i ocjene od zadnje sinkronizacije stižu na to računalo samo tako.",
    "Kad RockWheel bude instaliran, ondje ga ponovno sinkronizirajte: glazba se vraća. Fotografije i datoteke koje su samo na iPodu ne vraćaju se."
   ]
  },
  "stays": "{model, select, photo {Appleov softver ostaje na iPod photo, uz RockWheel.} classic {Appleov softver ostaje na iPod classic, uz RockWheel.} other {Appleov softver ostaje na iPod Video, uz RockWheel.}}",
  "label": "Upišite ERASE za potvrdu",
  "note": {
   "mac": "macOS traži lozinku prije nego što se išta izbriše. Držite iPod priključen dok RockWheel ne kaže da je gotovo.",
   "windows": "Windows traži dopuštenje prije nego što se išta izbriše. Držite iPod priključen dok RockWheel ne kaže da je gotovo.",
   "linux": "Sustav traži lozinku prije nego što se išta izbriše. Držite iPod priključen dok RockWheel ne kaže da je gotovo."
  },
  "cancel": "Odustani",
  "button": "Izbriši i instaliraj"
 },
 "noVolumeHead": "Glazbeni volumen iPoda nedostaje",
 "noVolumeText": {
  "mac": "Mac vidi iPod, ali nije priključio njegov glazbeni volumen. Pričekajte malo ili ga odspojite i ponovno spojite. Ako se ni tada ne pojavi, primjerice nakon brisanja koje nije dovršeno, vratite iPod u Finderu: odaberite ga i kliknite Vrati iPod.",
  "windows": "Windows vidi iPod, ali mu nije dodijelio slovo pogona. Možda je formatiran za Mac: „Provjeri iPod” će to pokazati.",
  "linux": "Linux vidi iPod, ali nije montirao njegov glazbeni volumen. Otvorite iPod u upravitelju datoteka ili ga odspojite i ponovno spojite."
 },
 "cantReadText": {
  "mac": "RockWheel nema dopuštenje za čitanje iPoda. Dopustite to u Postavkama sustava › Privatnost i sigurnost › Datoteke i mape › Uklonjivi volumeni.",
  "windows": "RockWheel nije mogao pročitati pogon iPoda.",
  "linux": "RockWheel nije mogao pročitati pogon iPoda."
 },
 "classicRemountText": {
  "mac": "Glazbeni volumen iPoda montiran je tako da ga RockWheel ne može koristiti. RockWheel ga ponovno montira kad započnete.",
  "windows": "Glazbeni volumen iPoda montiran je tako da ga RockWheel ne može koristiti. RockWheel ga ponovno montira kad započnete.",
  "linux": "Glazbeni volumen iPoda montiran je tako da ga RockWheel ne može koristiti. RockWheel ga ponovno montira kad započnete; Linux može zatražiti vašu lozinku."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · slobodno {free}}}",
 "gb": "{n} GB",
 "noDevice": "Nema iPoda",
 "onYourIpod": "Na vašem iPodu",
 "latest": "Najnovija",
 "available": "Dostupna",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Samo izvorni firmver",
 "kindDev": "Razvojna verzija",
 "kindUnfinished": "Nedovršeno ažuriranje",
 "kindOther": "Firmver za drugi uređaj ({target})",
 "noRockWheel": "Nema",
 "versionUnknown": "Nepoznata",
 "latestUnknown": "—",
 "latestOffline": "Provjera nije uspjela",
 "latestChecking": "Provjera…",
 "noRelease": {
  "offline": "Ovo računalo nije povezano s internetom, pa se RockWheel ne može preuzeti. Provjerite internetsku vezu i pokušajte ponovno.",
  "unreachable": "GitHub nije dostupan, pa se RockWheel ne može preuzeti. Provjerite internetsku vezu i pokušajte ponovno.",
  "answered": "GitHub je odgovorio pogreškom (HTTP {status}), pa se RockWheel ne može preuzeti. Pokušajte ponovno kasnije."
 },
 "offers": {
  "install": "RockWheel {to} može se instalirati. Vaša glazba ostaje na iPodu, a ostaje i izvorni firmver.",
  "rockbox": "Rockbox. Njegove postavke bile bi sačuvane u mapi naziva .rockbox-old.",
  "update": "Dostupno je ažuriranje {from} → {to}. Vaše postavke, knjižnica i brojevi reprodukcija ostaju kakvi jesu.",
  "up_to_date": "iPod ima najnovije izdanje, {version}.",
  "newer": "{version} je novija od najnovijeg izdanja, {latest}.",
  "development_build": "Razvojna verzija: sama po sebi ne dobiva ponudu nijednog izdanja.",
  "unknown_version": "RockWheel, ali njegova se verzija ne može pročitati.",
  "no_release": "",
  "not_supported": "Ovaj iPod nije podržan: RockWheel radi na iPodu Video (5. i 5,5. generacija) i na iPodu photo.",
  "no_build": "Najnovije izdanje, {version}, nema RockWheel za ovaj iPod.",
  "finish": "Ažuriranje na {to} nije dovršeno. Dotad iPod pokreće svoju prethodnu verziju."
 },
 "go": {
  "install": "Instaliraj RockWheel {to}",
  "update": "Ažuriraj na {to}",
  "reinstall": "Ponovno instaliraj {version}",
  "finish": "Dovrši ažuriranje na {to}",
  "erase": "Izbriši i instaliraj RockWheel…",
  "remount": "Ponovno montiraj i nastavi"
 },
 "passwordNote": {
  "mac": "macOS traži vašu lozinku kako bi pročitao disk iPoda. „Provjeri iPod” ništa ne zapisuje.",
  "windows": "Windows traži vaše dopuštenje kako bi pročitao disk iPoda. „Provjeri iPod” ništa ne zapisuje.",
  "linux": "Sustav traži vašu lozinku kako bi otvorio disk iPoda. „Provjeri iPod” ništa ne zapisuje."
 },
 "goNote": {
  "mac": "macOS jednom traži vašu lozinku kako bi provjerio disk iPoda.",
  "windows": "Windows jednom traži vaše dopuštenje kako bi provjerio disk iPoda.",
  "linux": "Sustav traži vašu lozinku kako bi otvorio disk iPoda."
 },
 "cancelledNote": {
  "mac": "Otkazano. Ništa nije promijenjeno.",
  "windows": "Otkazano. Ništa nije promijenjeno.",
  "linux": "Otkazano. Ništa nije promijenjeno. Ako za ovaj račun još niste postavili lozinku, kao na novom Steam Decku, otvorite Konsole i upišite passwd."
 },
 "resultHead": "Rezultati provjere",
 "resultRaw": "Cijelo izvješće",
 "cancelled": {
  "mac": "Provjera je otkazana. Ništa nije pročitano.",
  "windows": "Provjera je otkazana. Ništa nije pročitano.",
  "linux": "Provjera je otkazana. Ništa nije pročitano. Ako za ovaj račun još niste postavili lozinku, kao na novom Steam Decku, otvorite Konsole i upišite passwd."
 },
 "failed": "Provjera nije uspjela: {error}",
 "rows": {
  "model": "Model",
  "format": "Format",
  "bootloader": "Program za pokretanje",
  "partition": "Particija firmvera",
  "sector": "Veličina sektora",
  "osos": "Glavna slika firmvera",
  "next": "Sljedeća slika",
  "gap": "Prostor iza programa za pokretanje",
  "maxBoot": "Najveći program za pokretanje na mjestu",
  "method": "Pročitano putem",
  "patcherError": "ipodpatcher",
  "directError": "Izravno čitanje",
  "refused": "Odbijeno"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Drugi iPod (model {number})",
 "formatWin": "Windows (FAT32), „winpod”",
 "formatMac": "Mac (HFS+), „macpod”",
 "bootloaderYes": "{name, select, none {Instaliran, {n, plural, one {# bajt} few {# bajta} other {# bajtova}}} other {Instaliran, {n, plural, one {# bajt} few {# bajta} other {# bajtova}} ({name})}}",
 "bootloaderNo": "Nije instaliran",
 "bootloaderUnknown": "Nepoznato: disk se nije mogao pročitati",
 "bytes": "{n, plural, one {# bajt} few {# bajta} other {# bajtova}}",
 "osos": "na {offset}, duljina {length}, program za pokretanje na +{entry}",
 "methods": {
  "authopen": "authopen sustava macOS",
  "direct": "izravno čitanje",
  "helper": "pomoćni program",
  "classic": "vlastite datoteke iPoda"
 },
 "run": {
  "headUpdate": "Ažuriranje na {version}",
  "headFinish": "Dovršavanje ažuriranja na {version}",
  "headFolder": "Instaliranje iz mape",
  "sub": "Ne odspajajte iPod.",
  "files": {
   "now": "Preuzimanje {version}",
   "nowFolder": "Provjera datoteka",
   "done": "Preuzeto i provjereno",
   "doneFolder": "Datoteke provjerene"
  },
  "ipod": {
   "now": "Provjera iPoda",
   "nowNote": {
    "mac": "macOS traži vašu lozinku",
    "windows": "Windows traži dopuštenje",
    "linux": "Sustav traži vašu lozinku"
   },
   "done": "iPod provjeren",
   "doneNote": "{model, select, photo {iPod photo, spreman za ažuriranje} classic {iPod classic, spreman za ažuriranje} other {iPod Video, spreman za ažuriranje}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, spreman za RockWheel} classic {iPod classic, spreman za RockWheel} other {iPod Video, spreman za RockWheel}}"
  },
  "erase": {
   "now": "Brisanje iPoda i formatiranje za Windows",
   "nowNote": "Ne isključujte iPod",
   "done": "Izbrisano i formatirano za Windows",
   "checked": "{model, select, photo {iPod photo, formatiran za Mac} classic {iPod classic, spreman za formatiranje} other {iPod Video, formatiran za Mac}}"
  },
  "prepare": {
   "now": "Priprema iPoda za pokretanje RockWheela",
   "nowNote": {
    "mac": "",
    "windows": "Windows ponovno traži dopuštenje"
   },
   "done": "iPod je spreman za pokretanje RockWheela",
   "doneNote": "Vlastiti firmver iPoda također ostaje"
  },
  "copy": "Kopiranje RockWheela {version}",
  "check": "Provjera kopije",
  "eject": {
   "mac": "Izbacivanje",
   "windows": "Sigurno uklanjanje"
  },
  "filesOf": "{total, plural, one {{done} od # datoteke} few {{done} od # datoteke} other {{done} od # datoteka}}",
  "mbOf": "{done} od {total} MB",
  "stop": "Zaustavi",
  "stopping": "Zaustavljanje nakon ove datoteke…"
 },
 "done": {
  "head": "RockWheel {version} je na vašem iPodu",
  "ejected": {
   "mac": "iPod je izbačen.",
   "windows": "iPod je sigurno uklonjen."
  },
  "next": "Odspojite iPod. Sam će se ponovno pokrenuti u verziji {version}.",
  "firstSteps": {
   "mac": [
    "Odspojite iPod. Ako se ne pokrene ponovno sam, držite Menu i srednju tipku dok se ne pokrene.",
    "Ponovno ga spojite. U Finderu se pojavljuje kao iPod: odatle sinkronizirajte glazbu. Ne birajte Vrati u Finderu: to briše iPod i uklanja RockWheel.",
    "Odspojite ga. Knjižnica se učitava dok traka napretka teče."
   ],
   "windows": [
    "Odspojite iPod. Ako se ne pokrene ponovno sam, držite Menu i srednju tipku dok se ne pokrene.",
    "Ponovno ga spojite. U iTunesu se pojavljuje kao iPod: odatle sinkronizirajte glazbu. Ne birajte Vrati u iTunesu: to briše iPod i uklanja RockWheel.",
    "Odspojite ga. Knjižnica se učitava dok traka napretka teče."
   ],
   "linux": [
    "Odspojite iPod. Ako se ne pokrene ponovno sam, držite Menu i srednju tipku dok se ne pokrene.",
    "Ponovno ga spojite. Sinkronizirajte glazbu Finderom na Macu ili iTunesom na PC-ju, ili kopirajte pjesme na njega u upravitelju datoteka: iPod ih dodaje u svoju knjižnicu. Ne vraćajte ga: to briše iPod i uklanja RockWheel.",
    "Odspojite ga. Knjižnica se učitava dok traka napretka teče."
   ]
  },
  "convertedStep": "Ponovno ga spojite. U Finderu se pojavljuje kao iPod: ondje ga sinkronizirajte i glazba vam se vraća s Maca. Ne birajte Vrati u Finderu: to briše iPod i uklanja RockWheel.",
  "firstNote": "{model, select, photo {Za pokretanje izvornog firmvera uključite prekidač Hold tijekom pokretanja.} classic {Za pokretanje Appleova softvera uključite prekidač Hold tijekom pokretanja.} other {Za pokretanje izvornog firmvera, primjerice za video, uključite prekidač Hold tijekom pokretanja.}}",
  "rewritten": "{n, plural, one {# datoteka zapisana je dvaput: prva kopija nije se pročitala jednako.} few {# datoteke zapisane su dvaput: prva kopija nije se pročitala jednako.} other {# datoteka zapisano je dvaput: prva kopija nije se pročitala jednako.}}",
  "gamesMissing": "Ove datoteke nemaju dodatnih igara pa su igre ostale kakve su bile.",
  "button": "Gotovo",
  "classicNote": {
   "mac": "U Finderu ne birajte Ažuriraj ni Vrati: ažuriranje uklanja program za pokretanje RockWheela, a vraćanje briše iPod.",
   "windows": "U iTunesu ne birajte Ažuriraj ni Vrati: ažuriranje uklanja program za pokretanje RockWheela, a vraćanje briše iPod.",
   "linux": "U Finderu ni iTunesu ne birajte Ažuriraj ni Vrati: ažuriranje uklanja program za pokretanje RockWheela, a vraćanje briše iPod."
  },
  "bootloaderOffered": "Program za pokretanje ovog iPoda možda još nije RockWheelov: „Ponovno instaliraj program za pokretanje…” stavlja ga kroz način ažuriranja iPoda.",
  "bootloaderIfApple": "Odspojite iPod. Njegove datoteke su ažurirane. Ako zatim pokrene Appleov softver, „Ponovno instaliraj program za pokretanje…” stavlja program za pokretanje RockWheela.",
  "rockboxBootloaderStays": "Odspojite iPod. Njegove datoteke su ažurirane, a Rockboxov program za pokretanje, ako postoji, pokreće ih. „Ponovno instaliraj program za pokretanje…” zamjenjuje ga RockWheelovim, koji se stavlja i ako se umjesto toga pokrene Appleov softver.",
  "descriptionUnread": {
   "mac": "Finder će ovaj iPod prikazivati kao model od 120 GB: RockWheel ovaj put nije mogao pročitati kako se iPod sam opisuje. Da to popravite, ponovno ga priključite u Appleovom načinu diska i pokrenite RockWheel.",
   "windows": "iTunes će ovaj iPod prikazivati kao model od 120 GB: RockWheel ovaj put nije mogao pročitati kako se iPod sam opisuje. Da to popravite, ponovno ga priključite u Appleovom načinu diska, pokrenite RockWheel i dopustite to kad Windows pita.",
   "linux": "Finder i iTunes prikazivat će ovaj iPod kao model od 120 GB: RockWheel ovaj put nije mogao pročitati kako se iPod sam opisuje. Da to popravite, ponovno ga priključite u Appleovom načinu diska, pokrenite RockWheel i upišite lozinku kad se zatraži."
  },
  "descriptionUnsaved": {
   "mac": "Finder će ovaj iPod prikazivati kao model od 120 GB: RockWheel nije mogao spremiti kako se iPod sam opisuje.",
   "windows": "iTunes će ovaj iPod prikazivati kao model od 120 GB: RockWheel nije mogao spremiti kako se iPod sam opisuje.",
   "linux": "Finder i iTunes prikazivat će ovaj iPod kao model od 120 GB: RockWheel nije mogao spremiti kako se iPod sam opisuje."
  }
 },
 "errors": {
  "no_room": {
   "head": "iPodu treba još {short_mb} MB slobodnog prostora",
   "text": {
    "mac": "Oslobodite malo prostora (uklonite nekoliko albuma u Finderu) i pokušajte ponovno. Na iPodu ništa nije promijenjeno.",
    "windows": "Oslobodite malo prostora (uklonite nekoliko albuma u iTunesu) i pokušajte ponovno. Na iPodu ništa nije promijenjeno.",
    "linux": "Oslobodite malo mjesta (uklonite dio glazbe s iPoda) i pokušajte ponovno. Na iPodu ništa nije promijenjeno."
   }
  },
  "download": {
   "head": "RockWheel se nije mogao preuzeti",
   "text": "Provjerite internetsku vezu i pritisnite Nastavi."
  },
  "damaged": {
   "head": "Preuzimanje je oštećeno",
   "text": "Kontrolni zbrojevi se ne podudaraju, pa ništa nije kopirano. Pokušajte ponovno kasnije."
  },
  "unknown_bootloader": {
   "head": "Program za pokretanje nije očekivani",
   "text": "Program za pokretanje iz izdanja nije jedan od onih koje aplikacija poznaje. Ništa nije kopirano."
  },
  "missing": {
   "head": "Ta mapa nema RockWheel za ovaj iPod",
   "text": "Odaberite mapu izdanja RockWheela ili mapu builda u kojoj je rockbox.zip."
  },
  "no_build": {
   "head": "Ovo izdanje nema RockWheel za ovaj iPod",
   "text": "Instalirajte iz mape s RockWheelom za ovaj iPod ili pričekajte izdanje koje ga ima. Ništa nije promijenjeno."
  },
  "archive": {
   "head": "Datoteke se ne mogu pročitati",
   "text": "Arhiva firmvera je oštećena ili nije RockWheel za ovaj iPod. Ništa nije kopirano."
  },
  "files": {
   "head": "Datoteke se ne mogu pročitati",
   "text": "Kopirajte izvješće za prijavu problema."
  },
  "no_ipod": {
   "head": "iPod nije spojen",
   "text": "Spojite ga i pritisnite Nastavi."
  },
  "no_volume": {
   "head": "Glazbeni volumen iPoda nedostaje",
   "text": "Pričekajte malo ili odspojite iPod i ponovno ga spojite, zatim pritisnite Nastavi."
  },
  "more_than_one": {
   "head": "Spojeno je više od jednog iPoda",
   "text": "Ostavite spojen samo onaj na koji instalirate."
  },
  "mac_formatted": {
   "head": {
    "mac": "Ovaj iPod formatiran je za Mac",
    "windows": "Ovaj iPod nije formatiran za Windows"
   },
   "text": {
    "mac": "RockWheelu treba format Windows (FAT32). Vratite se i odaberite Izbriši i instaliraj RockWheel… da ga promijenite. Ništa nije promijenjeno.",
    "windows": "RockWheel treba format Windowsa (FAT32). Vratite iPod u iTunesu na ovom računalu: tako dobiva FAT32 i briše se. Ništa nije promijenjeno.",
    "linux": "RockWheelu treba Windowsov format (FAT32), a na Linuxu ova aplikacija još ne može promijeniti format. Vratite iPod u iTunesu na PC-ju s Windowsom ili promijenite format RockWheelom na Macu. Ništa nije promijenjeno."
   }
  },
  "erase_failed": {
   "head": "iPod se nije mogao izbrisati",
   "text": "Novi format nije zapisan: iPod je kao prije, formatiran za Mac, s vašom glazbom. Ponovno ga priključite i pokušajte opet."
  },
  "erase_half": {
   "head": "iPod je ostao napola izbrisan",
   "text": "Na njegovu disku sada nijedan format nije cijel. Vratite ga u Finderu: odaberite iPod i kliknite Vrati iPod, čime ponovno dobiva Appleov softver i format Mac. Zatim ponovno pokrenite RockWheel. Ako Finder ne vidi iPod, najprije ga stavite u način rada diska: držite Menu i Select dok se ne pokrene ponovno, zatim Select i Play."
  },
  "format_failed": {
   "head": "iPod se nije mogao formatirati",
   "text": "Izbrisan je, a njegov novi glazbeni volumen nije se mogao zapisati. Vratite ga u Finderu: odaberite iPod i kliknite Vrati iPod. Zatim ponovno pokrenite RockWheel."
  },
  "erase_not_seen": {
   "head": "Mac nije vidio novi format iPoda",
   "text": "iPod je izbrisan i formatiran za Windows, a Appleov se softver na njemu i dalje pokreće. Isključite ga, ponovno ga priključite i pokrenite RockWheel: instalacija se nastavlja odatle. Kad RockWheel bude instaliran, sinkronizirajte iPod s Finderom da vratite glazbu."
  },
  "convert_refused": {
   "head": "RockWheel ne može promijeniti format ovog iPoda",
   "text": "Njegov disk nije podijeljen kako RockWheel očekuje za iPod Video, photo ili classic, pa ništa nije izbrisano. Kopirajte izvješće za issue."
  },
  "not_supported": {
   "head": "Ovaj iPod nije podržan",
   "text": "RockWheel radi na iPodu Video (5. i 5,5. generacija), iPodu photo i iPodu classic. Ništa nije promijenjeno."
  },
  "not_supported_layout": {
   "head": "Ovaj iPod nije podržan",
   "text": {
    "mac": "RockWheel radi na iPodu Video (5. i 5,5. generacija) i na iPodu photo, a disk ovog iPoda nije uređen kao njihov. Ako je jedan od njih, vratite ga u Finderu (to ga briše), zatim instalirajte RockWheel. Ništa nije promijenjeno.",
    "windows": "RockWheel radi na iPodu Video (5. i 5,5. generacija) i na iPodu photo, a disk ovog iPoda nije uređen kao njihov. Ako je jedan od njih, vratite ga u iTunesu ili Apple Devicesu (to ga briše), zatim instalirajte RockWheel. Ništa nije promijenjeno.",
    "linux": "RockWheel radi na iPodu Video (5. i 5,5. generacija) i iPodu photo, a disk ovog iPoda nije uređen kao njihov. Ako je jedan od njih, vratite ga u Finderu na Macu ili u iTunesu na PC-ju (to ga briše), zatim instalirajte RockWheel. Ništa nije promijenjeno."
   }
  },
  "old_firmware": {
   "head": "Ovom iPodu najprije treba najnoviji Appleov softver",
   "text": {
    "mac": "Ima Appleov softver {has}, a RockWheelu treba {needs}. Odaberite iPod u Finderu i kliknite Ažuriraj, ne Vrati: ažuriranje čuva vašu glazbu. Zatim ponovno pokrenite RockWheel. Ništa nije promijenjeno.",
    "windows": "Ima Appleov softver {has}, a RockWheelu treba {needs}. Odaberite iPod u iTunesu i kliknite Ažuriraj, ne Vrati: ažuriranje čuva vašu glazbu. Zatim ponovno pokrenite RockWheel. Ništa nije promijenjeno.",
    "linux": "Ima Appleov softver {has}, a RockWheelu treba {needs}. Odaberite iPod u Finderu na Macu ili u iTunesu na PC-ju i kliknite Ažuriraj, ne Vrati: ažuriranje čuva vašu glazbu. Zatim ponovno pokrenite RockWheel. Ništa nije promijenjeno."
   },
   "classicWhy": "Ažurirajte ga prije instaliranja RockWheela: kasnije ažuriranje uklanja program za pokretanje RockWheela."
  },
  "unreadable": {
   "head": "iPod se ne može pročitati",
   "text": "Ponovno ga spojite i pritisnite Nastavi."
  },
  "not_allowed": {
   "head": "Lozinka nije prihvaćena",
   "text": {
    "mac": "Za čitanje i pripremu diska iPoda potrebna je lozinka administratora. Ništa nije promijenjeno.",
    "windows": "Za čitanje i pripremu diska iPoda potrebna je lozinka administratora. Ništa nije promijenjeno.",
    "linux": "Za čitanje i pripremu diska iPoda potrebna je lozinka administratora. Ništa nije promijenjeno. Ako za ovaj račun još niste postavili lozinku, kao na novom Steam Decku, otvorite Konsole i upišite passwd."
   }
  },
  "no_password": {
   "head": "Sustav nije mogao zatražiti vašu lozinku",
   "text": "Za otvaranje diska iPoda potrebna je vaša lozinka. Na Steam Decku najprije je postavite: otvorite Konsole i upišite passwd. Zatim pokušajte ponovno. Ništa nije promijenjeno."
  },
  "no_udisks": {
   "head": "RockWheelu treba udisks2",
   "text": "iPod pronalazi i otvara preko udisks2, koji ne radi na ovom računalu. Instalirajte paket udisks2 svog sustava ili instalirajte RockWheel skriptom u terminalu."
  },
  "no_bootloader_file": {
   "head": "Ove datoteke ne mogu pripremiti novi iPod",
   "text": "Prva instalacija treba bootloader iz izdanja za ovaj iPod. Odaberite mapu izdanja ili instalirajte najnovije izdanje. Ništa nije promijenjeno."
  },
  "prepare_refused": {
   "head": "iPod se ne može pripremiti",
   "text": "Njegov firmver nije raspoređen kako se očekuje. Kopirajte izvješće za prijavu problema. Ništa nije promijenjeno."
  },
  "restore_ipod": {
   "head": "RockWheel se ne može instalirati na firmver ovog iPoda",
   "text": {
    "mac": "Njegova particija firmvera uređena je tako da je instalacijski program ne može sigurno promijeniti, pa ništa nije promijenjeno. Vraćanje iPoda u Finderu ponovno je uređuje: odaberite ga i kliknite Vrati iPod. To briše iPod i uklanja promjene koje su druge aplikacije napravile u Appleovu softveru na njemu; zatim ponovno sinkronizirajte glazbu. Onda instalirajte RockWheel.",
    "windows": "Njegova particija firmvera uređena je tako da je instalacijski program ne može sigurno promijeniti, pa ništa nije promijenjeno. Vraćanje iPoda u iTunesu ili Apple Devicesu ponovno je uređuje. To briše iPod i uklanja promjene koje su druge aplikacije napravile u Appleovu softveru na njemu; zatim ponovno sinkronizirajte glazbu. Onda instalirajte RockWheel.",
    "linux": "Njegova particija firmwarea uređena je tako da je instalacijski program ne može sigurno promijeniti, pa ništa nije promijenjeno. Vraćanje iPoda u Finderu na Macu ili u iTunesu na PC-ju ponovno je uređuje. To briše iPod i uklanja promjene koje su druge aplikacije napravile u Appleovu softveru na njemu; poslije vratite glazbu. Zatim instalirajte RockWheel."
   }
  },
  "cut_short": {
   "head": "Posljednja instalacija je prekinuta",
   "text": {
    "mac": "Kopija onoga što je ta instalacija promijenila na ovom je računalu oštećena ili nedostaje, pa je RockWheel ne može ni dovršiti ni poništiti. Firmver iPoda možda je napola promijenjen: vratite iPod u Finderu (odaberite ga i kliknite Vrati iPod; to ga briše), zatim instalirajte RockWheel.",
    "windows": "Kopija onoga što je ta instalacija promijenila na ovom je računalu oštećena ili nedostaje, pa je RockWheel ne može ni dovršiti ni poništiti. Firmver iPoda možda je napola promijenjen: vratite iPod u iTunesu ili Apple Devicesu (to ga briše), zatim instalirajte RockWheel.",
    "linux": "Kopija na ovom računalu onoga što je ta instalacija promijenila oštećena je ili nedostaje, pa je RockWheel ne može ni dovršiti ni poništiti. Firmware iPoda možda je napola promijenjen: vratite iPod u Finderu na Macu ili u iTunesu na PC-ju (to ga briše), zatim instalirajte RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel nije mogao sačuvati sigurnosnu kopiju",
   "text": "Najprije na ovom računalu čuva kopiju onoga što mijenja, a to nije uspjelo. Ništa nije promijenjeno."
  },
  "backup_room": {
   "head": "Na ovom računalu nema mjesta za sigurnosnu kopiju",
   "text": "Prije nego što promijeni iPod, RockWheel na ovom računalu čuva kopiju onoga što mijenja, a za to treba {short_mb} MB slobodnog prostora. Oslobodite malo prostora i pritisnite Nastavi. Ništa nije promijenjeno."
  },
  "unmount": {
   "head": "iPod je u upotrebi",
   "text": "{by, select, none {Zatvorite sve prozore na iPodu i pritisnite Nastavi. Ništa nije promijenjeno.} other {{by} koristi iPod. Zatvorite ga i pritisnite Nastavi. Ništa nije promijenjeno.}}"
  },
  "rolled_back": {
   "head": "iPod se nije mogao pripremiti",
   "text": "Zapisano se nije pročitalo jednako, pa je RockWheel vratio iPod kakav je bio. Ponovno ga spojite i pritisnite Nastavi za novi pokušaj."
  },
  "restore_failed": {
   "head": "iPod je ostao napola pripremljen",
   "text": "RockWheel je na ovom računalu sačuvao ono što je promijenio. Ponovno spojite iPod i pritisnite Nastavi: najprije dovršava ili poništava promjenu. Ako se iPod u međuvremenu ne pokreće, njegov način rada diska i dalje radi: držite srednju tipku i Play dok se ponovno pokreće."
  },
  "backup_copy": {
   "head": "RockWheel nije mogao sačuvati svoju sigurnosnu kopiju",
   "text": "Sigurnosna kopija iPoda nije se mogla kopirati u vlastitu mapu aplikacije, pa je ostala ondje gdje kaže izvješće. Kopirajte izvješće za prijavu problema."
  },
  "fda_refused": {
   "head": "macOS i dalje odbija disk iPoda",
   "text": "Puni pristup disku je uključen, a macOS ipak nije pustio RockWheel do diska iPoda. Kopirajte izvješće za prijavu problema. Ništa nije promijenjeno."
  },
  "prepare_failed": {
   "head": "iPod se nije mogao pripremiti",
   "text": "Na iPodu ništa nije promijenjeno. Detalji navode zašto; pritisnite Nastavi za novi pokušaj i kopirajte izvješće ako se ponovi."
  },
  "check_unknown": {
   "head": "Disk iPoda nije se mogao pročitati",
   "text": "Ponovno spojite iPod i pritisnite Nastavi. Ništa nije promijenjeno."
  },
  "check_failed": {
   "head": "iPod se nije mogao provjeriti",
   "text": "Ponovno spojite iPod i pritisnite Nastavi. Ništa nije promijenjeno."
  },
  "ipod_changed": {
   "head": "iPod se promijenio",
   "text": "Spojite samo iPod s kojim ste počeli, zatim pokušajte ponovno."
  },
  "write": {
   "head": "Kopiranje se zaustavilo",
   "text": "Ponovno spojite iPod i pritisnite Nastavi: ažuriranje se nastavlja odavde. Dotad iPod pokreće svoju prethodnu verziju."
  },
  "full": {
   "head": "iPod je pun",
   "text": "Oslobodite malo prostora i pritisnite Nastavi. Dotad iPod pokreće svoju prethodnu verziju."
  },
  "read": {
   "head": "Kopija se nije mogla ponovno pročitati",
   "text": "Ponovno spojite iPod i pritisnite Nastavi da biste je ponovno provjerili."
  },
  "remount": {
   "head": "Kopija se nije mogla provjeriti",
   "text": "{by, select, none {Zatvorite sve prozore Findera na iPodu i pritisnite Nastavi.} other {{by} koristi iPod. Zatvorite ga i pritisnite Nastavi.}}",
   "lost": "Glazbeni volumen iPoda nije se ponovno montirao nakon što ga je RockWheel demontirao za provjeru. Ponovno spojite iPod i pritisnite Nastavi da biste ponovno provjerili kopiju.",
   "otherDisk": "Volumen iPoda vratio se na disku za koji RockWheel ne može potvrditi da je ovaj iPod, pa s njega ništa nije pročitano. Spojite samo iPod s kojim ste počeli i pritisnite Nastavi.",
   "busy": "Volumen iPoda ostao je u upotrebi, pa se nije mogao demontirati za provjeru, a macOS nije rekao što ga koristi. Zatvorite svaku aplikaciju koja bi mogla koristiti iPod i pritisnite Nastavi."
  },
  "mismatch": {
   "head": "Kopija se dvaput nije podudarala",
   "text": "Datoteka se nakon ponovnog zapisivanja pročitala drukčije. iPod možda ima problem s diskom: kopirajte izvješće za prijavu problema, a zatim pritisnite Nastavi za još jedan pokušaj."
  },
  "generic": {
   "head": "Nešto nije u redu",
   "text": "Kopirajte izvješće za prijavu problema."
  },
  "afterErase": "iPod je izbrisan i sada ima format Windows; Appleov se softver na njemu i dalje pokreće. Kliknite Nastavi da instalirate RockWheel. Kad bude instaliran, sinkronizirajte iPod s Finderom da vratite glazbu.",
  "erasedNote": "iPod je već izbrisan i ima format Windows: kad RockWheel bude instaliran, sinkronizirajte ga s Finderom da vratite glazbu.",
  "nothingChanged": "Ništa nije promijenjeno.",
  "cancelledHead": "Prozor za lozinku je otkazan",
  "classic_erase_failed": {
   "head": "iPod nije bilo moguće izbrisati",
   "text": "Novi format nije uspio: iPod je kao prije, s vašom glazbom. Ponovno ga priključite i pokušajte ponovno."
  },
  "classic_unfinished": {
   "head": "Prelazak iPoda na Windows format nije dovršen",
   "text": "iPod je izbrisan. Ponovno ga priključite u Appleovom načinu diska i pokrenite RockWheel: formatirat će iPod još jednom. Ne formatirajte ga u Windowsima."
  },
  "classic_damaged": {
   "head": "Disk iPoda nije bilo moguće vratiti u prijašnje stanje",
   "text": "iPod je izbrisan. Vratite ga u Finderu ili iTunesu: to ga ponovno formatira, a sinkronizacija vraća vašu glazbu. Kopirajte izvješće za issue."
  },
  "classic_not_seen": {
   "head": "Računalo nije vidjelo novi format iPoda",
   "text": "iPod je izbrisan i formatiran za Windows. Odspojite ga, ponovno ga priključite u Appleovom načinu diska i pokrenite RockWheel: instalirat će odande."
  },
  "remove_failed": {
   "head": "RockWheel nije bilo moguće ukloniti",
   "text": "Ništa nije promijenjeno. Detalji navode zašto."
  },
  "remove_damaged": {
   "head": "Particija firmvera iPoda možda je oštećena",
   "text": "Zapisano se nije pročitalo jednako, a stari sadržaj nije bilo moguće vratiti. Vratite iPod u Finderu ili iTunesu: to ga briše, a sinkronizacija vraća vašu glazbu. Kopirajte izvješće za issue."
  },
  "remove_nothing": {
   "head": "Na ovom iPodu nema programa za pokretanje RockWheela",
   "text": "Već pokreće Appleov softver. Ništa nije promijenjeno."
  }
 },
 "stopped": {
  "head": "Zaustavljeno",
  "text": "Ažuriranje nije dovršeno. Dotad iPod pokreće svoju prethodnu verziju. Aplikacija će sljedeći put ponuditi da ga dovrši.",
  "textEarly": "Na iPodu ništa nije promijenjeno."
 },
 "copyReport": "Kopiraj izvješće",
 "copied": "Kopirano",
 "continueButton": "Nastavi",
 "finishButton": "Dovrši ažuriranje",
 "back": "Natrag",
 "details": "Detalji",
 "fda": {
  "head": "Dopustite RockWheelu pristup disku iPoda",
  "text": "macOS nije dopustio RockWheelu čitanje ni pripremu diska iPoda, čak ni s vašom lozinkom. Jednom mu treba puni pristup disku:",
  "steps": [
   "Otvorite Postavke sustava › Privatnost i sigurnost › Puni pristup disku.",
   "Uključite RockWheel. Ako ga nema na popisu, dodajte ga tipkom +: nalazi se u Aplikacijama.",
   "Ako macOS zatraži zatvaranje RockWheela, dopustite to i ponovno ga otvorite.",
   "Pritisnite Pokušaj ponovno."
  ],
  "open": "Otvori Postavke",
  "again": "Pokušaj ponovno",
  "note": "RockWheel ga koristi samo za disk iPoda. Pristup poslije možete ponovno isključiti."
 },
 "options": {
  "head": "Opcije",
  "games": {
   "title": "Dodatne igre",
   "text": "Osam igara iz Rockboxa u Dodaci › Igre, ažuriranih sa svakim ažuriranjem.",
   "always": "{games} uvijek su tu.",
   "pendingOn": "Dodatne igre dodaju se pri instalaciji ili ažuriranju.",
   "pendingOff": "Dodatne igre uklanjaju se pri instalaciji ili ažuriranju.",
   "pendingAdd": "{n, plural, one {Igra {games} dodaje se pri instalaciji ili ažuriranju.} few {{games} dodaju se pri instalaciji ili ažuriranju.} other {{games} dodaju se pri instalaciji ili ažuriranju.}}",
   "pendingDrop": "{n, plural, one {Igra {games} uklanja se pri instalaciji ili ažuriranju.} few {{games} uklanjaju se pri instalaciji ili ažuriranju.} other {{games} uklanjaju se pri instalaciji ili ažuriranju.}}",
   "noIpod": "Spojite iPod za odabir.",
   "noGames": "Najnovije izdanje nema dodatne igre za ovaj iPod.",
   "names": {
    "2048": "2048",
    "bubbles": "Mjehurići",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Cigle",
    "solitaire": "Pasijans",
    "jewels": "Dragulji",
    "minesweeper": "Minolovac",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Mape playlista",
   "text": {
    "mac": "Finder ne sinkronizira mape playlista na ovaj iPod. Prenesite ih iz Glazbe i pojavit će se nakon sljedeće sinkronizacije.",
    "windows": "iTunes ne sinkronizira mape playlista na ovaj iPod. Prenesite ih iz iTunesa i pojavit će se nakon sljedeće sinkronizacije."
   },
   "more": {
    "mac": "Kad promijenite mape, ponovno ih prenesite. Na iPod idu samo nazivi mapa i koje su playliste u njima.",
    "windows": "Kad promijenite mape, ponovno ih prenesite. Na iPod idu samo nazivi mapa i koje su playliste u njima."
   },
   "hint": {
    "mac": "macOS jednom pita smije li RockWheel čitati vaše playliste u Glazbi.",
    "windows": "Potreban je iTunes s Appleove web-stranice: onaj iz trgovine Microsoft Store ne može se čitati."
   },
   "go": {
    "mac": "Prenesi iz Glazbe",
    "windows": "Prenesi iz iTunesa"
   },
   "reading": {
    "mac": "Čitanje vaših playlista u Glazbi…",
    "windows": "Čitanje vaših playlista u iTunesu…"
   },
   "done": "{folders, plural, one {# mapa s {playlists, plural, one {# playlistom} few {# playlistama} other {# playlista}} prenesena je na iPod. Pojavit će se nakon sljedeće sinkronizacije.} few {# mape s {playlists, plural, one {# playlistom} few {# playlistama} other {# playlista}} prenesene su na iPod. Pojavit će se nakon sljedeće sinkronizacije.} other {# mapa s {playlists, plural, one {# playlistom} few {# playlistama} other {# playlista}} preneseno je na iPod. Pojavit će se nakon sljedeće sinkronizacije.}}",
   "none": {
    "mac": "Glazba nema mapa playlista, pa ništa nije zapisano: iPod zadržava mape koje ima. Ako se Glazba upravo otvorila, pričekajte da se knjižnica učita i pokušajte ponovno.",
    "windows": "iTunes nema mapa playlista, pa ništa nije zapisano: iPod zadržava mape koje ima. Ako se iTunes upravo otvorio, pričekajte da se knjižnica učita i pokušajte ponovno."
   },
   "needsRockWheel": "Najprije instalirajte RockWheel, jer mape idu u njegovu vlastitu mapu na iPodu.",
   "openAutomation": "Otvori Postavke",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel nema dopuštenje čitati Glazbu. U Postavkama sustava › Privatnost i sigurnost › Automatizacija uključite Glazbu pod RockWheelom i pokušajte ponovno. Ništa nije zapisano.",
     "windows": "iTunes je odbio. Ništa nije zapisano."
    },
    "no_answer": {
     "mac": "Glazba nije odgovorila. Otvorite Glazbu, zatvorite sve prozore koje prikazuje i pokušajte ponovno. Ništa nije zapisano.",
     "windows": "iTunes nije odgovorio. Otvorite iTunes, zatvorite sve prozore koje prikazuje i pokušajte ponovno. Ništa nije zapisano."
    },
    "no_itunes": "iTunes nije dostupan. Instalirajte iTunes s Appleove web-stranice (onaj iz trgovine Microsoft Store ne može se čitati), jednom ga otvorite i pokušajte ponovno. Ništa nije zapisano.",
    "unreadable": {
     "mac": "Odgovor Glazbe nije se mogao pročitati. Ništa nije zapisano.",
     "windows": "Odgovor iTunesa nije se mogao pročitati. Ništa nije zapisano."
    },
    "failed": {
     "mac": "Čitanje playlista u Glazbi nije uspjelo. Ništa nije zapisano.",
     "windows": "Čitanje playlista u iTunesu nije uspjelo. Ništa nije zapisano."
    },
    "no_rockwheel": "Najprije instalirajte RockWheel: mape idu u njegovu vlastitu mapu na iPodu. Ništa nije zapisano.",
    "no_ipod": "Spojite iPod i pokušajte ponovno. Ništa nije zapisano.",
    "more_than_one": "Spojeno je više od jednog iPoda. Ostavite samo jedan i pokušajte ponovno. Ništa nije zapisano.",
    "mac_formatted": "Ovaj iPod najprije treba format Windowsa (FAT32). Ništa nije zapisano.",
    "no_volume": "Glazbeni volumen iPoda nedostaje. Pričekajte malo i pokušajte ponovno. Ništa nije zapisano.",
    "ipod_changed": "iPod se promijenio dok su se čitale playliste. Ponovno ga spojite i pokušajte ponovno. Ništa nije zapisano.",
    "write": "Mape se nisu mogle zapisati na iPod. Ponovno ga spojite i ponovno ih prenesite.",
    "generic": "Nešto nije u redu. Ništa nije zapisano."
   }
  },
  "covers": {
   "title": "Omoti",
   "line": {
    "awaitingSync": "Omoti još nisu sinkronizirani. Sinkronizirajte iPod.",
    "waiting": "{n, plural, one {# omot još nije sinkroniziran. Sinkronizirajte ponovno.} few {# omota još nisu sinkronizirana. Sinkronizirajte ponovno.} other {# omota još nije sinkronizirano. Sinkronizirajte ponovno.}}",
    "cantShow": "{n, plural, =1 {1 omot ne može se prikazati na iPodu. Kliknite gumb ispod da izradite kopiju koju može prikazati.} one {# omot ne može se prikazati na iPodu. Kliknite gumb ispod da izradite kopije koje može prikazati.} few {# omota ne mogu se prikazati na iPodu. Kliknite gumb ispod da izradite kopije koje može prikazati.} other {# omota ne može se prikazati na iPodu. Kliknite gumb ispod da izradite kopije koje može prikazati.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# pjesma nema omot u Glazbi. Dodajte ga u Glazbi pa sinkronizirajte.} few {# pjesme nemaju omot u Glazbi. Dodajte ga u Glazbi pa sinkronizirajte.} other {# pjesama nema omot u Glazbi. Dodajte ga u Glazbi pa sinkronizirajte.}}",
     "windows": "{n, plural, one {# pjesma nema omot u iTunesu. Dodajte ga u iTunesu pa sinkronizirajte.} few {# pjesme nemaju omot u iTunesu. Dodajte ga u iTunesu pa sinkronizirajte.} other {# pjesama nema omot u iTunesu. Dodajte ga u iTunesu pa sinkronizirajte.}}",
     "linux": "{n, plural, one {# pjesma nema omot u aplikaciji s kojom sinkronizirate. Dodajte ga ondje pa sinkronizirajte.} few {# pjesme nemaju omot u aplikaciji s kojom sinkronizirate. Dodajte ga ondje pa sinkronizirajte.} other {# pjesama nema omot u aplikaciji s kojom sinkronizirate. Dodajte ga ondje pa sinkronizirajte.}}"
    },
    "blurry": "Neki omoti izgledaju mutno u glavnom izborniku. Na iPodu odaberite „Ponovno izradi sinkronizirane omote” pa sinkronizirajte.",
    "allFine": "Svi omoti su na iPodu."
   },
   "go": "Izradi omote za ručno dodane pjesme",
   "goCount": "{n, plural, one {Izradi omote za # ručno dodanu pjesmu} few {Izradi omote za # ručno dodane pjesme} other {Izradi omote za # ručno dodanih pjesama}}",
   "synced": "Sinkronizirane pjesme dobivaju omote s vašeg računala.",
   "allSynced": "Sve pjesme na ovom iPodu su sinkronizirane. Njihovi omoti dolaze s vašeg računala."
  },
  "extcovers": {
   "hint": "Slike dolaze iz samih pjesama ili iz cover.jpg ili folder.jpg pokraj njih.",
   "stop": "Zaustavi",
   "stopping": "Zaustavljanje…",
   "reading": "Čitanje pjesama na iPodu…",
   "readingCount": "Čitanje pjesama na iPodu… {done} od {total}",
   "making": "Izrada omota… {done} od {total}",
   "writing": "Zapisivanje omota na iPod…",
   "done": "{n, plural, one {# omot otišao je na iPod.} few {# omota otišla su na iPod.} other {# omota otišlo je na iPod.}}",
   "leftOut": "{n, plural, one {# nije stao. iPod ga izrađuje sam ako može.} few {# nisu stala. iPod sam izrađuje one koje može.} other {# nije stalo. iPod sam izrađuje one koje može.}}",
   "clashing": "{n, plural, one {# slika ostavljena je iPodu: počinje i završava kao druga, a iPod bi ih zamijenio.} few {# slike ostavljene su iPodu: svaka počinje i završava kao neka druga, a iPod bi ih zamijenio.} other {# slika ostavljeno je iPodu: svaka počinje i završava kao neka druga, a iPod bi ih zamijenio.}}",
   "undecodable": "{n, plural, one {# slika nije se mogla pročitati.} few {# slike nisu se mogle pročitati.} other {# slika nije se moglo pročitati.}}",
   "eject": "Izbacite ga i pojavit će se kad ažurira svoju biblioteku.",
   "noPictures": "Nijedna ručno dodana pjesma nema sliku, ni u pjesmi ni pokraj nje.",
   "allKnown": "iPod već ima omote svih ručno dodanih pjesama.",
   "knownRest": "Ostale iPod već ima.",
   "unreadable": "Slike ovih pjesama nisu se mogle pročitati. Ništa nije zapisano.",
   "noRoom": "Na iPodu nema mjesta za omote. Oslobodite prostor pa pokušajte ponovno. Ništa nije zapisano.",
   "stopped": "Zaustavljeno. Ništa nije zapisano.",
   "needsRockWheel": "Najprije instalirajte RockWheel, jer omoti idu u njegovu vlastitu mapu na iPodu.",
   "errors": {
    "older": "Najprije ažurirajte RockWheel: verzija na ovom iPodu ne prima omote s računala. Ništa nije zapisano.",
    "read": "Pjesme na iPodu nisu se mogle pročitati. Ponovno ga spojite pa pokušajte ponovno. Ništa nije zapisano.",
    "not_allowed": "macOS ne dopušta RockWheelu čitanje iPoda: dopustite to u Postavke sustava › Privatnost i sigurnost › Datoteke i mape › RockWheel › Uklonjivi volumeni. Ništa nije zapisano.",
    "not_allowed_old": "macOS ne dopušta RockWheelu čitanje iPoda: dopustite to u Postavke sustava › Sigurnost i privatnost › Privatnost › Datoteke i mape › RockWheel › Uklonjivi volumeni. Ništa nije zapisano.",
    "write": "Omoti se nisu mogli zapisati na iPod. Ponovno ga spojite pa pokušajte ponovno."
   }
  },
  "damaged": {
   "title": "Oštećene datoteke",
   "none": "iPod nije primijetio nijednu oštećenu datoteku.",
   "songs": "{n, plural, one {# pjesma je oštećena.} few {# pjesme su oštećene.} other {# pjesama je oštećeno.}}",
   "albums": "{n, plural, one {Omoti # albuma su oštećeni.} few {Omoti # albuma su oštećeni.} other {Omoti # albuma su oštećeni.}}",
   "both": "{songs, plural, one {# pjesma} few {# pjesme} other {# pjesama}} i {albums, plural, one {omoti # albuma} few {omoti # albuma} other {omoti # albuma}} su oštećeni.",
   "pictures": "{n, plural, one {iPod ne može pročitati # sliku.} few {iPod ne može pročitati # slike.} other {iPod ne može pročitati # slika.}}",
   "review": "Pregledaj…",
   "under": {
    "mac": "RockWheel pronalazi oštećene datoteke u zapisnicima koje iPod piše svaki put kad ga spojite. Popis ostaje na ovom Macu.",
    "windows": "RockWheel pronalazi oštećene datoteke u zapisnicima koje iPod piše svaki put kad ga spojite. Popis ostaje na ovom računalu.",
    "linux": "RockWheel pronalazi oštećene datoteke u zapisnicima koje iPod piše svaki put kad ga spojite. Popis ostaje na ovom računalu."
   }
  },
  "language": {
   "title": "Jezik",
   "automatic": "Automatski: {language}"
  }
 },
 "logs": {
  "head": "Pošalji zapisnike iPoda",
  "sub": "RockWheel stavlja ove datoteke s iPoda u jedan zip u mapi Preuzimanja. Zip šaljete sami, e-poštom ili na GitHubu.",
  "what": {
   "health": "pogreške, baterija, spavanje i brzine procesora",
   "crash": "rušenja i smrzavanja",
   "accessory": "poruke između iPoda i automobila, priključne stanice ili daljinskog upravljača",
   "drive": "model i značajke diska, bez serijskog broja",
   "older": "stariji unosi iz {name}"
  },
  "tooBig": "više od 1 MB, izostavljeno",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "oko {size}",
  "hide": "Izostavi nazive pjesama i putanje",
  "named": "{n, plural, =0 {Nijedan redak nema naziv pjesme, albuma ili datoteke.} =1 {1 redak ima naziv pjesme, albuma ili datoteke. Umjesto njega bit će <song 1>, <album 1> ili slično.} one {# redak ima nazive pjesama, albuma ili datoteka. Umjesto njih bit će <song 1>, <album 1> i tako dalje.} few {# retka imaju nazive pjesama, albuma ili datoteka. Umjesto njih bit će <song 1>, <album 1> i tako dalje.} other {# redaka ima nazive pjesama, albuma ili datoteka. Umjesto njih bit će <song 1>, <album 1> i tako dalje.}}",
  "car": "Nazivi u porukama između iPoda i automobila također se izostavljaju.",
  "githubHides": "Za GitHub nazivi pjesama i putanje uvijek se izostavljaju.",
  "note": "Što se dogodilo? (neobavezno)",
  "notePublic": "Na GitHubu je vaša bilješka javna. Postaje naslov i tekst issuea.",
  "placeholder": "Na primjer: iPod se smrznuo nakon otvaranja Cover Flowa.",
  "preview": "Prikaži što se šalje",
  "legend": "Istaknute riječi stoje umjesto naziva. Ostalo je točno onako kako ga je iPod zapisao.",
  "legendRaw": "Ovo je točno onako kako ga je iPod zapisao.",
  "ways": "E-pošta ide samo autoru RockWheela. Issue na GitHubu i zapisnike u njemu može pročitati svatko.",
  "cancel": "Odustani",
  "github": "Otvori issue na GitHubu",
  "email": "Izradi e-poruku",
  "done": "Gotovo",
  "reading": "Čitanje zapisnika na iPodu…",
  "busy": "Pričekajte da RockWheel završi s iPodom, zatim pokušajte ponovno.",
  "readFailed": "Zapisnici se nisu mogli pročitati s iPoda. Ponovno ga spojite, zatim pokušajte opet.",
  "none": "Ovaj iPod još nema zapisnika.",
  "saveFailed": "Zip se nije mogao spremiti u mapu Preuzimanja.",
  "saved": "{hidden, select, yes {{zip} je u Preuzimanjima, bez naziva pjesama i putanja.} other {{zip} je u Preuzimanjima, sa zapisnicima točno onakvima kako ih je iPod zapisao.}}",
  "mail": {
   "head": "Vaša e-poruka je spremna",
   "composed": {
    "mac": "Mail ima novu poruku za autora RockWheela, sa zipom i vašom bilješkom. Provjerite poruku, zatim kliknite Pošalji u Mailu.",
    "windows": "Vaš program za e-poštu ima novu poruku za autora RockWheela, sa zipom i vašom bilješkom. Provjerite poruku, zatim je pošaljite."
   },
   "composedNote": "Vaš program za e-poštu ima novu poruku za autora RockWheela, s vašom bilješkom. Provjerite poruku, zatim je pošaljite.",
   "ifMissing": "Ako zip nije u poruci, povucite ga u nju iz mape Preuzimanja.",
   "dragIn": "Povucite zip u poruku iz mape Preuzimanja.",
   "anyAccount": "Zip možete poslati i s bilo kojeg računa e-pošte na {address}.",
   "noApp": "Nije se otvorio nijedan program za e-poštu. Pošaljite zip s bilo kojeg računa e-pošte na {address}."
  },
  "issue": {
   "head": "Dovršite issue na GitHubu",
   "opened": "Novi issue otvoren je u pregledniku. Vaša bilješka, model iPoda i obje verzije već su upisani.",
   "noBrowser": "Preglednik se nije otvorio. Izradite issue na {address}, zatim povucite zip u njegov tekst.",
   "steps": [
    "Prijavite se na GitHub ako to zatraži.",
    "Povucite zip iz mape Preuzimanja u tekst issuea.",
    "Kliknite Create."
   ],
   "publicHead": "Issue je javan.",
   "public": "Njega i zapisnike može pročitati svatko, pa se za GitHub nazivi pjesama i putanje uvijek izostavljaju."
  }
 },
 "report": {
  "head": "Oštećene datoteke na iPodu",
  "sub": "{since, select, none {Kad popravite datoteku, nestaje s ovog popisa nakon sljedećeg ažuriranja knjižnice na iPodu.} other {iPod ih pronalazi od {since}. Kad popravite datoteku, nestaje s ovog popisa nakon sljedećeg ažuriranja knjižnice na iPodu.}}",
  "synced": "Sinkronizirana",
  "syncedSongs": "{n, plural, one {# sinkronizirana pjesma} few {# sinkronizirane pjesme} other {# sinkroniziranih pjesama}}",
  "how": "{how, select, before {zaustavila se prije ikakvog zvuka} after {zaustavila se nakon što je počela svirati} other {njezine oznake nisu se mogle pročitati}}",
  "now": "{now, select, gone {u međuvremenu izbrisana} other {u međuvremenu zamijenjena}}",
  "picture": "{p, select, folder {slika mape} other {slika u pjesmi}}",
  "frozeFile": "Datoteka {format} od {size}",
  "songs": "{n, plural, one {# pjesma} few {# pjesme} other {# pjesama}}",
  "songsNamed": "{n, plural, one {# pjesma navedena imenom} few {# pjesme navedene imenom} other {# pjesama navedenih imenom}}",
  "allOf": "{n, plural, =1 {jedina pjesma mape} one {cijela mapa, # pjesma} few {cijela mapa, # pjesme} other {cijela mapa, # pjesama}}",
  "ofIts": "{n} od {total, plural, one {# pjesme mape} few {# pjesme mape} other {# pjesama mape}}",
  "more": {
   "songs": "{n, plural, one {Prikaži još # pjesmu} few {Prikaži još # pjesme} other {Prikaži još # pjesama}}",
   "files": "{n, plural, one {Prikaži još # datoteku} few {Prikaži još # datoteke} other {Prikaži još # datoteka}}",
   "albums": "{n, plural, one {Prikaži još # album} few {Prikaži još # albuma} other {Prikaži još # albuma}}",
   "pictures": "{n, plural, one {Prikaži još # sliku} few {Prikaži još # slike} other {Prikaži još # slika}}"
  },
  "named": {
   "plays": "{n, plural, one {iPod navodi imenom samo nekoliko pjesama odjednom, pa još # neuspjelo reproduciranje nema naziv.} few {iPod navodi imenom samo nekoliko pjesama odjednom, pa još # neuspjela reproduciranja nemaju naziv.} other {iPod navodi imenom samo nekoliko pjesama odjednom, pa još # neuspjelih reproduciranja nema naziv.}}",
   "albums": "{total, plural, one {iPod je naveo prvih {n} od # albuma. Jedna ponovna izrada omota popravlja sve.} few {iPod je naveo prvih {n} od # albuma. Jedna ponovna izrada omota popravlja sve.} other {iPod je naveo prvih {n} od # albuma. Jedna ponovna izrada omota popravlja sve.}}",
   "some": "{total, plural, one {iPod je naveo {n} od #. Odjednom navodi samo nekoliko. Popravite ove i izbacite iPod. Nakon njegova ažuriranja knjižnice ponovno ga spojite da vidite sljedeće.} few {iPod je naveo {n} od #. Odjednom navodi samo nekoliko. Popravite ove i izbacite iPod. Nakon njegova ažuriranja knjižnice ponovno ga spojite da vidite sljedeće.} other {iPod je naveo {n} od #. Odjednom navodi samo nekoliko. Popravite ove i izbacite iPod. Nakon njegova ažuriranja knjižnice ponovno ga spojite da vidite sljedeće.}}",
   "list": "{total, plural, one {Popis iPoda navodi {n} od #. Kad popravite ove, sljedeće ažuriranje knjižnice navest će ostale.} few {Popis iPoda navodi {n} od #. Kad popravite ove, sljedeće ažuriranje knjižnice navest će ostale.} other {Popis iPoda navodi {n} od #. Kad popravite ove, sljedeće ažuriranje knjižnice navest će ostale.}}"
  },
  "groups": {
   "left_out": {
    "title": "Pjesme izostavljene iz knjižnice",
    "text": "{n, plural, =1 {iPod ne može pročitati njezine oznake, pa je ne prikazuje u Glazbi. Kopirana je na iPod bez sinkronizacije.} one {iPod ne može pročitati njihove oznake, pa ih ne prikazuje u Glazbi. Kopirane su na iPod bez sinkronizacije.} few {iPod ne može pročitati njihove oznake, pa ih ne prikazuje u Glazbi. Kopirane su na iPod bez sinkronizacije.} other {iPod ne može pročitati njihove oznake, pa ih ne prikazuje u Glazbi. Kopirane su na iPod bez sinkronizacije.}}",
    "advice": "Stavite ispravnu kopiju na njezino mjesto ili izbrišite datoteku. iPod je ponovno čita pri sljedećem ažuriranju knjižnice."
   },
   "not_played": {
    "title": "Pjesme koje se nisu reproducirale",
    "text": "{n, plural, =1 {iPod je nije mogao reproducirati zbog pogreške u datoteci.} one {iPod ih nije mogao reproducirati zbog pogrešaka u datotekama.} few {iPod ih nije mogao reproducirati zbog pogrešaka u datotekama.} other {iPod ih nije mogao reproducirati zbog pogrešaka u datotekama.}}",
    "advice": {
     "mac": "{has, select, synced {Reproducirajte pjesmu u Glazbi na ovom Macu. Ako se ni ondje ne reproducira, oštećena je sama pjesma, pa je zamijenite u Glazbi i sinkronizirajte. Ako se reproducira, pošaljite zapisnike iPoda.} sideloaded {Stavite ispravnu kopiju na njezino mjesto ili izbrišite datoteku.} other {Reproducirajte sinkroniziranu pjesmu u Glazbi na ovom Macu. Ako se ni ondje ne reproducira, oštećena je sama pjesma, pa je zamijenite u Glazbi i sinkronizirajte. Ako se reproducira, pošaljite zapisnike iPoda. Ručno dodanu datoteku zamijenite ispravnom kopijom ili je izbrišite.}}",
     "windows": "{has, select, synced {Reproducirajte pjesmu u iTunesu na ovom računalu. Ako se ni ondje ne reproducira, oštećena je sama pjesma, pa je zamijenite u iTunesu i sinkronizirajte. Ako se reproducira, pošaljite zapisnike iPoda.} sideloaded {Stavite ispravnu kopiju na njezino mjesto ili izbrišite datoteku.} other {Reproducirajte sinkroniziranu pjesmu u iTunesu na ovom računalu. Ako se ni ondje ne reproducira, oštećena je sama pjesma, pa je zamijenite u iTunesu i sinkronizirajte. Ako se reproducira, pošaljite zapisnike iPoda. Ručno dodanu datoteku zamijenite ispravnom kopijom ili je izbrišite.}}",
     "linux": "{has, select, synced {Reproducirajte pjesmu u aplikaciji s kojom sinkronizirate. Ako se ni ondje ne reproducira, oštećena je sama pjesma, pa je ondje zamijenite i sinkronizirajte. Ako se reproducira, pošaljite zapisnike iPoda.} sideloaded {Stavite ispravnu kopiju na njezino mjesto ili izbrišite datoteku.} other {Reproducirajte sinkroniziranu pjesmu u aplikaciji s kojom sinkronizirate. Ako se ni ondje ne reproducira, oštećena je sama pjesma, pa je ondje zamijenite i sinkronizirajte. Ako se reproducira, pošaljite zapisnike iPoda. Ručno dodanu datoteku zamijenite ispravnom kopijom ili je izbrišite.}}"
    }
   },
   "froze": {
    "title": "Datoteke na kojima se iPod smrznuo",
    "text": "{n, plural, =1 {iPod se smrznuo ili ponovno pokrenuo dok je čitao oznake ove datoteke. Sada je izostavlja iz knjižnice dok se datoteka ne promijeni.} one {iPod se smrznuo ili ponovno pokrenuo dok je čitao oznake ovih datoteka. Sada ih izostavlja iz knjižnice dok se ne promijene.} few {iPod se smrznuo ili ponovno pokrenuo dok je čitao oznake ovih datoteka. Sada ih izostavlja iz knjižnice dok se ne promijene.} other {iPod se smrznuo ili ponovno pokrenuo dok je čitao oznake ovih datoteka. Sada ih izostavlja iz knjižnice dok se ne promijene.}}",
    "advice": "Stavite ispravnu kopiju na njezino mjesto ili izbrišite datoteku."
   },
   "noise": {
    "title": "Albumi s oštećenim sinkroniziranim omotima",
    "text": "{n, plural, =1 {Neki omoti sinkronizirani na iPod za ovaj album su oštećeni. iPod prikazuje drugu ispravnu kopiju omota ako je ima, a inače nikakav omot.} one {Neki omoti sinkronizirani na iPod za ove albume su oštećeni. iPod prikazuje drugu ispravnu kopiju omota ako je ima, a inače nikakav omot.} few {Neki omoti sinkronizirani na iPod za ove albume su oštećeni. iPod prikazuje drugu ispravnu kopiju omota ako je ima, a inače nikakav omot.} other {Neki omoti sinkronizirani na iPod za ove albume su oštećeni. iPod prikazuje drugu ispravnu kopiju omota ako je ima, a inače nikakav omot.}}",
    "advice": "Na iPodu odaberite „Ponovno izradi sinkronizirane omote”, zatim sinkronizirajte. Ta sinkronizacija ponovno kopira svaki omot i može potrajati."
   },
   "cant_show": {
    "title": "Omoti koje iPod ne može prikazati",
    "text": "{n, plural, =1 {Ova ručno dodana pjesma ima sliku u formatu PNG ili progresivni JPEG, a takve iPod ne može prikazati.} one {Ove ručno dodane pjesme imaju slike u formatu PNG ili progresivni JPEG, a takve iPod ne može prikazati.} few {Ove ručno dodane pjesme imaju slike u formatu PNG ili progresivni JPEG, a takve iPod ne može prikazati.} other {Ove ručno dodane pjesme imaju slike u formatu PNG ili progresivni JPEG, a takve iPod ne može prikazati.}}",
    "advice": "RockWheel može izraditi kopije koje iPod može prikazati."
   },
   "pictures": {
    "title": "Slike koje iPod ne može pročitati",
    "text": "{n, plural, =1 {Ova slika ručno dodane pjesme oštećena je ili u formatu koji iPod ne čita.} one {Ove slike ručno dodanih pjesama oštećene su ili u formatu koji iPod ne čita.} few {Ove slike ručno dodanih pjesama oštećene su ili u formatu koji iPod ne čita.} other {Ove slike ručno dodanih pjesama oštećene su ili u formatu koji iPod ne čita.}}",
    "advice": "Otvorite sliku u uređivaču slika i ponovno je spremite kao JPEG."
   }
  },
  "unplugged": "{n, plural, =1 {iPod je jednom iskopčan bez izbacivanja nakon što je računalo pisalo na njega. Izbacite ga prije iskopčavanja, jer se datoteka koja se još zapisuje može oštetiti.} one {iPod je # put iskopčan bez izbacivanja nakon što je računalo pisalo na njega. Izbacite ga prije iskopčavanja, jer se datoteka koja se još zapisuje može oštetiti.} few {iPod je # puta iskopčan bez izbacivanja nakon što je računalo pisalo na njega. Izbacite ga prije iskopčavanja, jer se datoteka koja se još zapisuje može oštetiti.} other {iPod je # puta iskopčan bez izbacivanja nakon što je računalo pisalo na njega. Izbacite ga prije iskopčavanja, jer se datoteka koja se još zapisuje može oštetiti.}}",
  "limits": "Na ovom popisu je samo ono što je iPod primijetio. MP3 svira dalje preko oštećenog dijela, a druge oštećene pjesme iPod pronalazi tek kad ih reproducira."
 },
 "lastfm": {
  "send": "Šalji moja slušanja na Last.fm",
  "text": {
   "mac": "Kad spojite iPod s RockWheelom, pjesme koje je svirao idu na vaš Last.fm račun. Dok je ovo uključeno, RockWheel drži ikonu na traci izbornika.",
   "windows": "Kad spojite iPod s RockWheelom, pjesme koje je svirao idu na vaš Last.fm račun. Dok je ovo uključeno, RockWheel drži ikonu u području obavijesti."
  },
  "signingIn": "Dopustite RockWheel na stranici Last.fm u pregledniku, a zatim se vratite ovamo.",
  "openPage": "Ponovno otvori stranicu",
  "cancel": "Odustani",
  "signInFailed": "Prijava nije uspjela: {error}",
  "failed": "Slanje nije uspjelo: {error}",
  "loginFailed": "Pokretanje pri prijavi nije se moglo promijeniti: {error}",
  "moveFirst": "Najprije premjestite RockWheel u mapu Aplikacije: pomoćnik za Last.fm pokreće se pri prijavi odande gdje je RockWheel.",
  "move": "Premjesti u Aplikacije",
  "moveFailed": "RockWheel se nije mogao premjestiti: {error}",
  "moveDenied": "macOS nije dopustio RockWheelu da promijeni kopiju u mapi Aplikacije. Sami povucite RockWheel onamo ili ga dopustite u Postavke sustava › Privatnost i sigurnost › Upravljanje aplikacijama, pa pokušajte ponovno.",
  "moveNotYours": "Kopija RockWheela u mapi Aplikacije pripada drugom korisniku ili macOS-u, pa je ova ne može zamijeniti. Sami povucite RockWheel onamo: Finder će zatražiti vašu lozinku.",
  "logKept": "Zapisnik iPoda nije se mogao isprazniti, pa će se njegova slušanja sljedeći put ponovno provjeriti; ništa ne ide dvaput.",
  "signedIn": "Prijavljeni ste kao {name}",
  "signOut": "Odjava s Last.fm-a",
  "atLogin": "Pokreni pri prijavi",
  "notify": "Obavijesti me nakon svakog slanja",
  "notifyOff": "Obavijesti za RockWheel Last.fm isključene su u Postavkama sustava",
  "notifyOffOld": "Obavijesti za RockWheel Last.fm isključene su u Postavkama sustava",
  "notifyOpen": "Otvori postavke obavijesti",
  "notifyOpenOld": "Otvori postavke obavijesti",
  "stopped": "Slanje je zaustavljeno: ništa se ne šalje dok ga ovdje ne pokrenete ili se ponovno ne prijavite.",
  "start": "Pokreni",
  "signInAgain": "Ponovno se prijavi",
  "waitingPlays": "{n, plural, one {# slušanje čeka sljedeće slanje.} few {# slušanja čekaju sljedeće slanje.} other {# slušanja čeka sljedeće slanje.}}",
  "tooOld": "{n, plural, one {# slušanje bilo je starije od dva tjedna, a to Last.fm ne prima.} few {# slušanja bila su starija od dva tjedna, a to Last.fm ne prima.} other {# slušanja bilo je starije od dva tjedna, a to Last.fm ne prima.}}",
  "ahead": "{n, plural, one {# slušanje ima datum više od dana ispred sata ovog računala: sat iPoda vjerojatno je bio pogrešan.} few {# slušanja imaju datum više od dana ispred sata ovog računala: sat iPoda vjerojatno je bio pogrešan.} other {# slušanja ima datum više od dana ispred sata ovog računala: sat iPoda vjerojatno je bio pogrešan.}}",
  "review": "Pregledaj…",
  "aheadSheet": {
   "head": "Slušanja s datumom u budućnosti",
   "text": "Sat ovog računala pokazuje {now} ({zone}). iPod je zabilježio ova slušanja više od dana kasnije, pa ih Last.fm ne bi prihvatio: čekaju u zapisniku iPoda.",
   "logged": "Zabilježeno",
   "song": "Pjesma",
   "setAside": "Ostavi po strani",
   "keep": "Neka čekaju",
   "note": "Ostavljena po strani ne šalju se, a kopija ostaje na ovom računalu. Zatim namjestite sat iPoda.",
   "needsIpod": "Spojite iPod da ih ostavite po strani."
  },
  "agent": {
   "waiting": "Čeka se iPod",
   "sending": "Šalju se slušanja na Last.fm…",
   "sent": "{n, plural, one {Poslano # slušanje, {when}} few {Poslana # slušanja, {when}} other {Poslano # slušanja, {when}}}",
   "nothing": "Ništa novo za slanje, {when}",
   "allSent": "Nema novih slušanja: sve je već poslano (provjereno {when})",
   "when": "{day, select, today {danas u {time}} yesterday {jučer u {time}} other {{date} u {time}}}",
   "notSignedIn": "Prijavite se na Last.fm u RockWheelu",
   "signInAgain": "Last.fm traži ponovnu prijavu",
   "network": "Last.fm nije dostupan: novi pokušaj kasnije",
   "dailyLimit": "Dosegnuto je dnevno ograničenje Last.fm-a: ostatak sutra",
   "noApi": "Ova verzija ne može slati na Last.fm",
   "failed": "Slanje nije uspjelo: pogledajte RockWheel",
   "sendNow": "Pošalji sada",
   "open": "Otvori RockWheel…",
   "atLogin": "Pokreni pri prijavi",
   "quit": "Zatvori",
   "notifySent": "{n, plural, one {Na Last.fm poslano je # slušanje} few {Na Last.fm poslana su # slušanja} other {Na Last.fm poslano je # slušanja}}",
   "notifySignIn": "Last.fm traži ponovnu prijavu: otvorite RockWheel",
   "notifyAllSent": "Nema novih slušanja: sve je već poslano na Last.fm",
   "busy": "RockWheel upravo radi s iPodom: pokušajte ponovno za minutu",
   "noIpod": "Nije spojen nijedan iPod s RockWheelom",
   "unreadable": "Zapisnik iPoda nije se mogao pročitati: pokušajte ponovno za trenutak",
   "notAllowed": "macOS ne dopušta RockWheel Last.fm-u čitanje iPoda: dopustite to u Postavke sustava › Privatnost i sigurnost › Datoteke i mape › RockWheel Last.fm › Uklonjivi volumeni",
   "notAllowedOld": "macOS ne dopušta RockWheel Last.fm-u čitanje iPoda: dopustite to u Postavke sustava › Sigurnost i privatnost › Privatnost › Datoteke i mape › RockWheel Last.fm › Uklonjivi volumeni"
  }
 },
 "listenbrainz": {
  "send": "Šalji moja slušanja na ListenBrainz",
  "text": {
   "mac": "Kad spojite iPod s RockWheelom, pjesme koje je svirao idu na vaš ListenBrainz račun. Dok je ovo uključeno, RockWheel drži ikonu na traci izbornika.",
   "windows": "Kad spojite iPod s RockWheelom, pjesme koje je svirao idu na vaš ListenBrainz račun. Dok je ovo uključeno, RockWheel drži ikonu u području obavijesti.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Provjera…",
  "cancel": "Odustani",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Prijava nije uspjela: {error}",
  "failed": "Slanje nije uspjelo: {error}",
  "signedIn": "Prijavljeni ste kao {name}",
  "signedInAt": "Prijavljeni ste kao {name} ({by})",
  "signOut": "Odjava s ListenBrainz-a",
  "sendNow": "Pošalji sada",
  "sending": "Šalju se slušanja na ListenBrainz…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "Izašla je aplikacija RockWheel {version}",
  "button": "Ažuriraj",
  "downloading": "Preuzimanje ažuriranja… {pct} %",
  "installing": "Instaliranje ažuriranja…",
  "failed": "Ažuriranje nije instalirano. RockWheel je ostao kakav je bio.",
  "busy": "Dovršite ono što je u tijeku, zatim pritisnite Ažuriraj.",
  "moveFirst": "Najprije premjestite RockWheel u mapu Aplikacije: odande gdje je sada ne može se sam ažurirati."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Verzija aplikacije {version}",
  "line": "{version} · {system}",
  "licence": "Slobodni softver: smijete ga dijeliti i mijenjati prema licenci GNU General Public License, verzija 3 ili novija. Njegov izvorni kod je pod GPL-om verzije 2 ili novije; aplikacija je izgrađena s Taurijevom bibliotekom za prozore, koja je pod licencom Apache 2.0, pa je aplikacija u cjelini pod verzijom 3 ili novijom.",
  "network": "Pri otvaranju pita GitHub za najnovije izdanje RockWheela i za najnoviju verziju ove aplikacije. Preuzima samo datoteke tog izdanja, a novu verziju aplikacije kad odaberete Ažuriraj. Sam RockWheel ne šalje ništa o vama, ovom računalu ili vašem iPodu. Kad odaberete „Pošalji zapisnike”, sprema zapisnike iPoda kao zip u Preuzimanja i otvara e-poruku ili issue na GitHubu s vašom bilješkom, modelom iPoda, verzijama RockWheela na iPodu i ove aplikacije te operacijskim sustavom ovog računala. Šaljete ih sami. Kad je uključeno „Šalji moja slušanja na Last.fm”, pjesme koje je svirao vaš iPod idu na vaš Last.fm račun.",
  "close": "Zatvori"
 },
 "system": {
  "prompt_check": "RockWheel želi pročitati disk vašeg iPoda kako bi vidio koji firmver pokreće.",
  "prompt_install": "RockWheel želi provjeriti disk vašeg iPoda i pripremiti ga za pokretanje RockWheela.",
  "prompt_prepare": "RockWheel želi pripremiti disk vašeg iPoda za pokretanje RockWheela.",
  "prompt_convert": "RockWheel želi izbrisati disk vašeg iPoda, formatirati ga za Windows i pripremiti ga za pokretanje RockWheela.",
  "prompt_admin_read": "RockWheel želi izravno pročitati disk vašeg iPoda.",
  "prompt_admin_prepare": "RockWheel želi pripremiti disk vašeg iPoda za pokretanje RockWheela.",
  "prompt_admin_convert": "RockWheel želi izbrisati disk vašeg iPoda i formatirati ga za Windows.",
  "picker_title": "Odaberite mapu izdanja RockWheela ili mapu builda s rockbox.zip",
  "aside_title": "Preimenovati mapu .rockbox?",
  "aside_text": "Mapa .rockbox na ovom iPodu nije od RockWheela. Bit će preimenovana u .rockbox-old- s današnjim datumom i ostat će na iPodu. Njezine postavke i baza podataka neće se prenijeti u RockWheel.",
  "aside_rename": "Preimenuj i instaliraj",
  "aside_cancel": "Odustani",
  "plist_apple_events": "RockWheel čita vaše mape playlista iz Glazbe kako bi ih prikazao na vašem iPodu.",
  "plist_removable_volumes": "RockWheel čita koja je verzija njegova firmvera na vašem iPodu.",
  "menu_about": "O aplikaciji RockWheel",
  "menu_services": "Usluge",
  "menu_hide": "Sakrij RockWheel",
  "menu_hide_others": "Sakrij ostale",
  "menu_show_all": "Prikaži sve",
  "menu_quit": "Zatvori RockWheel",
  "menu_file": "Datoteka",
  "menu_close_window": "Zatvori prozor",
  "menu_edit": "Uredi",
  "menu_undo": "Poništi",
  "menu_redo": "Ponovi",
  "menu_cut": "Izreži",
  "menu_copy": "Kopiraj",
  "menu_paste": "Zalijepi",
  "menu_select_all": "Odaberi sve",
  "menu_view": "Prikaz",
  "menu_fullscreen": "Prikaz preko cijelog zaslona",
  "menu_window": "Prozor",
  "menu_minimize": "Minimiziraj",
  "menu_zoom": "Zumiraj",
  "menu_help": "Pomoć",
  "menu_send_logs": "Pošalji zapisnike iPoda…",
  "prompt_remove": "RockWheel želi ukloniti svoj program za pokretanje s diska vašeg iPoda."
 },
 "eject": {
  "button": "Izbaci iPod",
  "label": "Izbaci iPod",
  "ejecting": {
   "mac": "Izbacivanje…",
   "windows": "Sigurno uklanjanje…"
  },
  "head": {
   "mac": "iPod je izbačen",
   "windows": "iPod je sigurno uklonjen"
  },
  "text": "Sada ga možete odspojiti. RockWheel ažurira svoju knjižnicu pri pokretanju, dok traka napretka teče.",
  "textPlain": "Sada ga možete odspojiti.",
  "busy": {
   "mac": "{pid, select, none {{by} koristi iPod, pa nije izbačen. Zatvorite ga ili pričekajte trenutak i pokušajte ponovno.} other {{by} (PID {pid}) koristi iPod, pa nije izbačen. Zatvorite ga ili pričekajte trenutak i pokušajte ponovno.}}",
   "windows": "{pid, select, none {{by} koristi iPod, pa nije sigurno uklonjen. Zatvorite ga ili pričekajte trenutak i pokušajte ponovno.} other {{by} (PID {pid}) koristi iPod, pa nije sigurno uklonjen. Zatvorite ga ili pričekajte trenutak i pokušajte ponovno.}}"
  },
  "busyUnknown": {
   "mac": "Nešto koristi iPod, pa nije izbačen. Zatvorite sve prozore na njemu, pričekajte trenutak i pokušajte ponovno.",
   "windows": "Nešto koristi iPod, pa nije sigurno uklonjen. Zatvorite sve prozore na njemu, pričekajte trenutak i pokušajte ponovno."
  },
  "failed": {
   "mac": "iPod nije bilo moguće izbaciti: {error}",
   "windows": "iPod nije bilo moguće sigurno ukloniti: {error}"
  }
 },
 "digitGroup": "1.234 12.345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheelu treba Windows format (FAT32). Prelazak na njega briše sve s iPoda; kad RockWheel bude instaliran, sinkronizacija s iTunesom vraća vašu glazbu.",
  "linux": "RockWheelu treba Windows format (FAT32). Prelazak na njega briše sve s iPoda; kad RockWheel bude instaliran, sinkronizacija s Finderom na Macu ili s iTunesom na PC-ju vraća vašu glazbu."
 },
 "misplacedHead": "Glazbeni volumen ovog iPoda nije ondje gdje ga iPod classic treba",
 "misplacedText": "RockWheel se pokreće samo s mjesta na koje Apple stavlja volumen. Ponovno formatiranje ondje briše sve s iPoda.",
 "diskModeHead": "Najprije pokrenite iPod u Appleovom načinu diska",
 "diskModeText": "Isključite iPod (držite Play). Uključite ga i odmah držite srednju tipku i Play dok se ne pojavi zaslon načina diska. Zatim ga priključite.",
 "unfinishedHead": "Prelazak iPoda na Windows format nije dovršen",
 "unfinishedText": "RockWheel to može učiniti ponovno; to briše iPod. Ne formatirajte ga u Windowsima.",
 "versionAsk": {
  "head": "RockWheel nije mogao pročitati koji Appleov softver ovaj iPod ima",
  "text": "Na iPodu otvorite Postavke › Informacije. Redak Verzija mora pokazivati {needs}.",
  "yes": "Piše {needs}"
 },
 "bootloaderReplace": "Program za pokretanje RockWheela zamjenjuje Rockboxov: pokreće se tiho, a Hold pokreće Appleov softver.",
 "bootloaderReplaceLater": "Rockboxov program za pokretanje, ako ga iPod ima, ostaje dok nakon kopiranja datoteka ne odaberete „Ponovno instaliraj program za pokretanje…”. RockWheelov se pokreće tiho, a Hold pokreće Appleov softver.",
 "reinstall": {
  "button": "Ponovno instaliraj program za pokretanje…"
 },
 "remove": {
  "button": "Ukloni RockWheel…",
  "head": "Ukloniti RockWheel s ovog iPoda?",
  "text": {
   "mac": "iPod će ponovno pokretati Appleov softver. Vaša glazba ostaje. Ostaje i mapa RockWheela: izbrišite je u Finderu ako želite.",
   "windows": "iPod će ponovno pokretati Appleov softver. Vaša glazba ostaje. Ostaje i mapa RockWheela: izbrišite je u Eksploreru za datoteke ako želite.",
   "linux": "iPod će ponovno pokretati Appleov softver. Vaša glazba ostaje. Ostaje i mapa RockWheela: izbrišite je u upravitelju datoteka ako želite."
  },
  "go": "Ukloni",
  "done": "RockWheel je uklonjen",
  "doneText": "Od sada iPod pokreće Appleov softver. Vaša glazba je još na njemu."
 },
 "dfu": {
  "head": "Stavite iPod u način ažuriranja",
  "why": "Program za pokretanje RockWheela ide u vlastitu memoriju iPoda, uz Appleov softver.",
  "whyRemove": "Program za pokretanje RockWheela izlazi iz vlastite memorije iPoda, a Appleov softver pokreće se kao prije.",
  "steps": [
   "Držite iPod priključen.",
   "Uključite prekidač Hold, zatim ga isključite.",
   "Pritisnite i držite Menu i srednju tipku. Nakon otprilike 6 sekundi iPod se ponovno pokreće.",
   "Držite još otprilike 8 sekundi, dok zaslon ne ostane crn. Zatim pustite."
  ],
  "waiting": "Čekam iPod u načinu ažuriranja…",
  "release": "Pustite tipke.",
  "sending": "Šaljem program za pokretanje RockWheela",
  "sendingRemove": "Uklanjam program za pokretanje RockWheela",
  "listen": "Čut ćete kratak visok zvučni signal, zatim dva signala, nizak i visok, i iPod će se ponovno pokrenuti.",
  "restarting": "iPod se ponovno pokreće",
  "done": "Program za pokretanje RockWheela je instaliran",
  "linuxAsk": "Sustav će jednom tražiti vašu lozinku kako bi RockWheel mogao koristiti način ažuriranja iPoda dok se ovo računalo ponovno ne pokrene.",
  "refused": "iPod nije prihvatio program za pokretanje i pokreće se kao prije. Jeste li čuli jedan nizak ton ili dva?",
  "oneTone": "Jedan ton",
  "twoTones": "Dva tona",
  "refusedOne": "Ništa nije promijenjeno. Držite Menu i srednju tipku dok se iPod ponovno ne pokrene, zatim pokušajte ponovno.",
  "refusedTwo": "U memoriji iPoda nema mjesta za njega. Pošaljite zapise; ništa nije promijenjeno.",
  "outcomes": {
   "taken_over": {
    "mac": "Vaš Mac je prvi preuzeo iPod. Trenutak nakon što iPod uđe u način ažuriranja, macOS u njega učita Appleov oporavak i RockWheel ga tada ne može koristiti. Ništa nije promijenjeno. Držite Menu i srednju tipku dok se iPod ponovno ne pokrene, zatim pokušajte ponovno.",
    "windows": "Vaš PC je prvi preuzeo iPod. Trenutak nakon što iPod uđe u način ažuriranja, Windows u njega učita Appleov oporavak i RockWheel ga tada ne može koristiti. Ništa nije promijenjeno. Držite Menu i srednju tipku dok se iPod ponovno ne pokrene, zatim pokušajte ponovno."
   },
   "not_sent": "Program za pokretanje nije stigao do iPoda. Ništa nije promijenjeno. Držite Menu i srednju tipku dok se iPod ponovno ne pokrene, zatim pokušajte ponovno.",
   "damaged": "Memorija za pokretanje iPoda možda je oštećena. Vratite ga u Finderu ili iTunesu: to ga briše. Vaša glazba vraća se sinkronizacijom.",
   "no_return": "iPod se nije vratio. Ako njegov zaslon pokazuje RockWheel, program za pokretanje je instaliran: odaberite na njemu Sinkroniziraj ili postavite Postavke › Veze › USB na Sinkroniziraj.",
   "no_device": "iPod se nije pojavio u načinu ažuriranja. Pokušajte korake ponovno.",
   "driver_missing": "Windows nema upravljački program za način ažuriranja iPoda. Instalirajte iTunes s Appleove web-stranice, zatim pokušajte ponovno.",
   "permission": "RockWheelu nije dopušteno koristiti način ažuriranja iPoda.",
   "several_devices": "U načinu ažuriranja je više od jednog uređaja. Ostavite priključen samo ovaj iPod, zatim pokušajte ponovno.",
   "other_ipod": "Bio je priključen drugi iPod, pa ništa nije poslano. Ostavite priključen samo ovaj iPod, zatim pokušajte ponovno.",
   "wrong_image": "Program za pokretanje iz ovih datoteka nije onaj koji ovaj RockWheel šalje. Ništa nije promijenjeno."
  }
 }
});
