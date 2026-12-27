// RockWheel's window in lv: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("lv", {
 "checkButton": "Pārbaudīt iPod",
 "checking": "Pārbauda…",
 "fromFolder": "Instalēt no mapes…",
 "footChecks": "Atverot meklē jaunas versijas",
 "about": "Par",
 "sendLogs": "Sūtīt žurnālus…",
 "showIn": {
  "mac": "Rādīt programmā Finder",
  "windows": "Rādīt failu pārlūkā",
  "linux": "Rādīt mapē"
 },
 "download": "Lejupielāde {mb} MB",
 "searching": "Meklē jūsu iPod…",
 "connectHead": "Pievienojiet savu iPod",
 "connectText": {
  "mac": "Pievienojiet to ar tā kabeli. Ar oriģinālo programmaparatūru tam jāparādās programmā Finder; ja tas neparādās, vispirms programmā Finder ieslēdziet tā lietošanu kā disku.",
  "windows": "Pievienojiet to ar tā kabeli. Ar oriģinālo programmaparatūru tam jāparādās failu pārlūkā; ja tas neparādās, vispirms programmā iTunes ieslēdziet tam opciju “Iespējot diska lietošanu”.",
  "linux": "Pievienojiet to ar tā kabeli. Ar oriģinālo programmaparatūru tam vajadzētu parādīties failu pārvaldniekā; ja neparādās, vispirms ieslēdziet tā lietošanu kā disku Mac datora Finder vai datora iTunes."
 },
 "moreHead": "Pievienots vairāk nekā viens iPod",
 "moreText": "{n, plural, zero {Pievienoti # iPod. Atstājiet pievienotu tikai to, kurā instalējat.} one {Pievienots # iPod. Atstājiet pievienotu tikai to, kurā instalējat.} other {Pievienoti # iPod. Atstājiet pievienotu tikai to, kurā instalējat.}}",
 "macHead": {
  "mac": "Šis iPod ir formatēts Mac datoram",
  "windows": "Šis iPod nav formatēts sistēmai Windows"
 },
 "macText": {
  "mac": "RockWheel vajag Windows formātu (FAT32). Maiņa izdzēš visu iPod ierīcē; kad RockWheel būs instalēts, sinhronizācija ar Finder atgriezīs jūsu mūziku.",
  "windows": "RockWheel ir vajadzīgs Windows formāts (FAT32). Atjaunojiet iPod programmā iTunes šajā datorā: tā tas iegūst FAT32 un tiek izdzēsts. Vispirms to sinhronizējiet, tad instalējiet RockWheel.",
  "linux": "RockWheel vajag Windows formātu (FAT32), bet Linux vidē šī lietotne vēl nevar mainīt formātu. Atjaunojiet iPod programmā iTunes Windows datorā (tas to formatē kā FAT32 un izdzēš) vai mainiet formātu ar RockWheel Mac datorā. Pēc tam instalējiet RockWheel."
 },
 "eraseHint": "Nekas netiek izdzēsts, kamēr nākamajā ekrānā neievadāt ERASE.",
 "erase": {
  "head": "Vai dzēst šo iPod ierīci RockWheel vajadzībām?",
  "text": "{name, select, none {iPod pārslēgšana uz Windows formātu (FAT32) izdzēš visu tajā: mūziku, fotoattēlus, aplādes un visus failus, ko tajā glabājat.} other {Ierīces “{name}” pārslēgšana uz Windows formātu (FAT32) izdzēš visu tajā: mūziku, fotoattēlus, aplādes un visus failus, ko tajā glabājat.}}",
  "steps": {
   "mac": [
    "Vispirms sinhronizējiet to ar Finder: tikai tā atskaņojumi un vērtējumi kopš pēdējās sinhronizācijas nonāk jūsu Mac datorā.",
    "Kad RockWheel būs instalēts, sinhronizējiet to vēlreiz: mūzika atgriezīsies no Mac datora. Fotoattēli un faili, kas ir tikai iPod ierīcē, neatgriezīsies."
   ],
   "windows": [
    "Vispirms sinhronizējiet to ar iTunes: atskaņojumi un vērtējumi kopš pēdējās sinhronizācijas nonāk jūsu PC tikai tā.",
    "Kad RockWheel būs instalēts, sinhronizējiet to vēlreiz: mūzika atgriezīsies no jūsu PC. Fotoattēli un faili, kas ir tikai iPod ierīcē, neatgriezīsies."
   ],
   "linux": [
    "Vispirms sinhronizējiet to ar Finder vai iTunes datorā, ar kuru tas sinhronizējas: atskaņojumi un vērtējumi kopš pēdējās sinhronizācijas nonāk tajā datorā tikai tā.",
    "Kad RockWheel būs instalēts, sinhronizējiet to tur vēlreiz: mūzika atgriezīsies. Fotoattēli un faili, kas ir tikai iPod ierīcē, neatgriezīsies."
   ]
  },
  "stays": "{model, select, photo {Apple programmatūra paliek iPod photo ierīcē blakus RockWheel.} classic {Apple programmatūra paliek iPod classic ierīcē blakus RockWheel.} other {Apple programmatūra paliek iPod Video ierīcē blakus RockWheel.}}",
  "label": "Lai apstiprinātu, ievadiet ERASE",
  "note": {
   "mac": "macOS prasa jūsu paroli, pirms kaut kas tiek izdzēsts. Neatvienojiet iPod, kamēr RockWheel nepaziņo, ka viss ir gatavs.",
   "windows": "Windows prasa atļauju, pirms kaut kas tiek izdzēsts. Neatvienojiet iPod, kamēr RockWheel nepaziņo, ka viss ir gatavs.",
   "linux": "Sistēma prasa jūsu paroli, pirms kaut kas tiek izdzēsts. Neatvienojiet iPod, kamēr RockWheel nepaziņo, ka viss ir gatavs."
  },
  "cancel": "Atcelt",
  "button": "Dzēst un instalēt"
 },
 "noVolumeHead": "Nav iPod mūzikas sējuma",
 "noVolumeText": {
  "mac": "Mac redz iPod, bet nav pievienojis tā mūzikas sējumu. Pagaidiet mirkli vai atvienojiet to un pievienojiet vēlreiz. Ja tas joprojām neparādās, piemēram, pēc nepabeigtas dzēšanas, atjaunojiet iPod programmā Finder: atlasiet to un noklikšķiniet uz Atjaunot iPod.",
  "windows": "Windows redz iPod, bet nav piešķīris tam diska burtu. Varbūt tas ir formatēts Mac datoram: “Pārbaudīt iPod” to parādīs.",
  "linux": "Linux redz iPod, bet nav piemontējis tā mūzikas sējumu. Atveriet iPod failu pārvaldniekā vai atvienojiet un pievienojiet to vēlreiz."
 },
 "cantReadText": {
  "mac": "RockWheel nav atļauts lasīt iPod. Atļaujiet to sadaļā Sistēmas iestatījumi › Privātums un drošība › Faili un mapes › Noņemamie sējumi.",
  "windows": "RockWheel nevarēja nolasīt iPod disku.",
  "linux": "RockWheel nevarēja nolasīt iPod disku."
 },
 "classicRemountText": {
  "mac": "iPod mūzikas sējums ir piemontēts tā, ka RockWheel to nevar izmantot. RockWheel to piemontē no jauna, kad sākat.",
  "windows": "iPod mūzikas sējums ir piemontēts tā, ka RockWheel to nevar izmantot. RockWheel to piemontē no jauna, kad sākat.",
  "linux": "iPod mūzikas sējums ir piemontēts tā, ka RockWheel to nevar izmantot. RockWheel to piemontē no jauna, kad sākat; Linux var prasīt jūsu paroli."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · brīvi {free}}}",
 "gb": "{n} GB",
 "noDevice": "Nav iPod",
 "onYourIpod": "Jūsu iPod",
 "latest": "Jaunākā",
 "available": "Pieejamā",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Tikai oriģinālā programmaparatūra",
 "kindDev": "Izstrādes versija",
 "kindUnfinished": "Atjaunināšana nav pabeigta",
 "kindOther": "Programmaparatūra citam atskaņotājam ({target})",
 "noRockWheel": "Nav",
 "versionUnknown": "Nezināma",
 "latestUnknown": "—",
 "latestOffline": "Neizdevās pārbaudīt",
 "latestChecking": "Pārbauda…",
 "noRelease": {
  "offline": "Šis dators nav savienots ar internetu, tāpēc RockWheel nevar lejupielādēt. Pārbaudiet interneta savienojumu un mēģiniet vēlreiz.",
  "unreachable": "GitHub nebija sasniedzams, tāpēc RockWheel nevar lejupielādēt. Pārbaudiet interneta savienojumu un mēģiniet vēlreiz.",
  "answered": "GitHub atbildēja ar kļūdu (HTTP {status}), tāpēc RockWheel nevar lejupielādēt. Mēģiniet vēlreiz vēlāk."
 },
 "offers": {
  "install": "Var instalēt RockWheel {to}. Jūsu mūzika paliek iPod, oriģinālā programmaparatūra arī.",
  "rockbox": "Rockbox. Tā iestatījumi tiktu saglabāti mapē ar nosaukumu .rockbox-old.",
  "update": "Pieejams atjauninājums {from} → {to}. Jūsu iestatījumi, bibliotēka un atskaņojumu skaits paliek, kā ir.",
  "up_to_date": "iPod ir jaunākā versija, {version}.",
  "newer": "{version} ir jaunāka par jaunāko izdoto versiju {latest}.",
  "development_build": "Izstrādes versija: tai pašai par sevi netiek piedāvāta neviena versija.",
  "unknown_version": "RockWheel, bet tā versiju nevar nolasīt.",
  "no_release": "",
  "not_supported": "Šis iPod netiek atbalstīts: RockWheel darbojas iPod Video (5. un 5,5. paaudze) un iPod photo.",
  "no_build": "Jaunākajā versijā {version} nav RockWheel šim iPod.",
  "finish": "Atjaunināšana uz {to} netika pabeigta. Līdz tam iPod palaiž savu iepriekšējo versiju."
 },
 "go": {
  "install": "Instalēt RockWheel {to}",
  "update": "Atjaunināt uz {to}",
  "reinstall": "Instalēt {version} vēlreiz",
  "finish": "Pabeigt atjaunināšanu uz {to}",
  "erase": "Dzēst un instalēt RockWheel…",
  "remount": "Piemontēt no jauna un turpināt"
 },
 "passwordNote": {
  "mac": "macOS prasa jūsu paroli, lai nolasītu iPod disku. “Pārbaudīt iPod” neko neraksta.",
  "windows": "Windows prasa jūsu atļauju, lai nolasītu iPod disku. “Pārbaudīt iPod” neko neraksta.",
  "linux": "Sistēma prasa jūsu paroli, lai atvērtu iPod disku. “Pārbaudīt iPod” neko neraksta."
 },
 "goNote": {
  "mac": "macOS vienreiz prasa jūsu paroli, lai pārbaudītu iPod disku.",
  "windows": "Windows vienreiz prasa jūsu atļauju, lai pārbaudītu iPod disku.",
  "linux": "Sistēma prasa jūsu paroli, lai atvērtu iPod disku."
 },
 "cancelledNote": {
  "mac": "Atcelts. Nekas netika mainīts.",
  "windows": "Atcelts. Nekas netika mainīts.",
  "linux": "Atcelts. Nekas netika mainīts. Ja šim kontam vēl neesat iestatījis paroli, kā jaunā Steam Deck, atveriet Konsole un ierakstiet passwd."
 },
 "resultHead": "Pārbaudes rezultāti",
 "resultRaw": "Pilnais pārskats",
 "cancelled": {
  "mac": "Pārbaude tika atcelta. Nekas netika nolasīts.",
  "windows": "Pārbaude tika atcelta. Nekas netika nolasīts.",
  "linux": "Pārbaude tika atcelta. Nekas netika nolasīts. Ja šim kontam vēl neesat iestatījis paroli, kā jaunā Steam Deck, atveriet Konsole un ierakstiet passwd."
 },
 "failed": "Pārbaude neizdevās: {error}",
 "rows": {
  "model": "Modelis",
  "format": "Formāts",
  "bootloader": "Sāknēšanas ielādētājs",
  "partition": "Programmaparatūras nodalījums",
  "sector": "Sektora lielums",
  "osos": "Programmaparatūras galvenais attēls",
  "next": "Nākamais attēls",
  "gap": "Vieta aiz ielādētāja",
  "maxBoot": "Lielākais ielādētājs, kas ietilpst",
  "method": "Nolasīts ar",
  "patcherError": "ipodpatcher",
  "directError": "Tieša lasīšana",
  "refused": "Atteikts"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Cits iPod (modelis {number})",
 "formatWin": "Windows (FAT32), “winpod”",
 "formatMac": "Mac (HFS+), “macpod”",
 "bootloaderYes": "{name, select, none {Instalēts, {n, plural, zero {# baiti} one {# baits} other {# baiti}}} other {Instalēts, {n, plural, zero {# baiti} one {# baits} other {# baiti}} ({name})}}",
 "bootloaderNo": "Nav instalēts",
 "bootloaderUnknown": "Nezināms: disku neizdevās nolasīt",
 "bytes": "{n, plural, zero {# baiti} one {# baits} other {# baiti}}",
 "osos": "pie {offset}, garums {length}, ielādētājs pie +{entry}",
 "methods": {
  "authopen": "macOS authopen",
  "direct": "tieša lasīšana",
  "helper": "palīgprogramma",
  "classic": "paša iPod faili"
 },
 "run": {
  "headUpdate": "Atjaunina uz {version}",
  "headFinish": "Pabeidz atjaunināšanu uz {version}",
  "headFolder": "Instalē no mapes",
  "sub": "Neatvienojiet iPod.",
  "files": {
   "now": "Lejupielādē {version}",
   "nowFolder": "Pārbauda failus",
   "done": "Lejupielādēts un pārbaudīts",
   "doneFolder": "Faili pārbaudīti"
  },
  "ipod": {
   "now": "Pārbauda iPod",
   "nowNote": {
    "mac": "macOS prasa jūsu paroli",
    "windows": "Windows prasa atļauju",
    "linux": "Sistēma prasa jūsu paroli"
   },
   "done": "iPod pārbaudīts",
   "doneNote": "{model, select, photo {iPod photo, gatavs atjaunināšanai} classic {iPod classic, gatavs atjaunināšanai} other {iPod Video, gatavs atjaunināšanai}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, gatavs RockWheel} classic {iPod classic, gatavs RockWheel} other {iPod Video, gatavs RockWheel}}"
  },
  "erase": {
   "now": "Dzēš iPod un formatē to Windows sistēmai",
   "nowNote": "Neatvienojiet iPod",
   "done": "Izdzēsts un formatēts Windows sistēmai",
   "checked": "{model, select, photo {iPod photo, formatēts Mac datoram} classic {iPod classic, gatavs formatēšanai} other {iPod Video, formatēts Mac datoram}}"
  },
  "prepare": {
   "now": "Sagatavo iPod RockWheel palaišanai",
   "nowNote": {
    "mac": "",
    "windows": "Windows vēlreiz prasa atļauju"
   },
   "done": "iPod gatavs palaist RockWheel",
   "doneNote": "Arī iPod paša programmaparatūra paliek"
  },
  "copy": "Kopē RockWheel {version}",
  "check": "Pārbauda kopiju",
  "eject": {
   "mac": "Izgrūž",
   "windows": "Droši noņem"
  },
  "filesOf": "{total, plural, zero {{done} no # failiem} one {{done} no # faila} other {{done} no # failiem}}",
  "mbOf": "{done} no {total} MB",
  "stop": "Apturēt",
  "stopping": "Apturēs pēc šī faila…"
 },
 "done": {
  "head": "RockWheel {version} ir jūsu iPod",
  "ejected": {
   "mac": "iPod ir izgrūsts.",
   "windows": "iPod ir droši noņemts."
  },
  "next": "Atvienojiet iPod. Tas pats restartēsies ar {version}.",
  "firstSteps": {
   "mac": [
    "Atvienojiet iPod. Ja tas pats nerestartējas, turiet nospiestu Menu un vidējo pogu, līdz tas restartējas.",
    "Pievienojiet to vēlreiz. Programmā Finder tas parādās kā iPod: sinhronizējiet mūziku no turienes. Neizvēlieties programmā Finder Atjaunot: tas izdzēš iPod un noņem RockWheel.",
    "Atvienojiet to. Bibliotēka ielādējas, kamēr virzās progresa josla."
   ],
   "windows": [
    "Atvienojiet iPod. Ja tas pats nerestartējas, turiet nospiestu Menu un vidējo pogu, līdz tas restartējas.",
    "Pievienojiet to vēlreiz. Programmā iTunes tas parādās kā iPod: sinhronizējiet mūziku no turienes. Neizvēlieties programmā iTunes Atjaunot: tas izdzēš iPod un noņem RockWheel.",
    "Atvienojiet to. Bibliotēka ielādējas, kamēr virzās progresa josla."
   ],
   "linux": [
    "Atvienojiet iPod. Ja tas pats nerestartējas, turiet nospiestu Menu un vidējo pogu, līdz tas restartējas.",
    "Pievienojiet to vēlreiz. Sinhronizējiet mūziku ar Finder Mac datorā vai iTunes datorā, vai iekopējiet tajā dziesmas failu pārvaldniekā: iPod tās pievieno savai bibliotēkai. Neatjaunojiet to: tas izdzēš iPod un noņem RockWheel.",
    "Atvienojiet to. Bibliotēka ielādējas, kamēr virzās progresa josla."
   ]
  },
  "convertedStep": "Pievienojiet to vēlreiz. Programmā Finder tas parādās kā iPod: sinhronizējiet to tur, un mūzika atgriezīsies no Mac datora. Neizvēlieties programmā Finder Atjaunot: tas izdzēš iPod un noņem RockWheel.",
  "firstNote": "{model, select, photo {Lai tā vietā palaistu oriģinālo programmaparatūru, palaišanas laikā ieslēdziet slēdzi Hold.} classic {Lai tā vietā palaistu Apple programmatūru, palaišanas laikā ieslēdziet slēdzi Hold.} other {Lai tā vietā palaistu oriģinālo programmaparatūru, piemēram, video skatīšanai, palaišanas laikā ieslēdziet slēdzi Hold.}}",
  "rewritten": "{n, plural, zero {# faili tika ierakstīti divreiz: pirmā kopija netika nolasīta tāpat.} one {# fails tika ierakstīts divreiz: pirmā kopija netika nolasīta tāpat.} other {# faili tika ierakstīti divreiz: pirmā kopija netika nolasīta tāpat.}}",
  "gamesMissing": "Šajos failos nav papildu spēļu, tāpēc spēles palika, kā bija.",
  "button": "Gatavs",
  "classicNote": {
   "mac": "Neizvēlieties programmā Finder Atjaunināt vai Atjaunot: atjaunināšana noņem RockWheel sāknēšanas ielādētāju, un atjaunošana izdzēš iPod.",
   "windows": "Neizvēlieties programmā iTunes Atjaunināt vai Atjaunot: atjaunināšana noņem RockWheel sāknēšanas ielādētāju, un atjaunošana izdzēš iPod.",
   "linux": "Neizvēlieties programmā Finder vai iTunes Atjaunināt vai Atjaunot: atjaunināšana noņem RockWheel sāknēšanas ielādētāju, un atjaunošana izdzēš iPod."
  },
  "bootloaderOffered": "Šī iPod sāknēšanas ielādētājs, iespējams, vēl nav RockWheel: “Pārinstalēt sāknēšanas ielādētāju…” to ieliek caur iPod atjaunināšanas režīmu.",
  "bootloaderIfApple": "Atvienojiet iPod. Tā faili ir atjaunināti. Ja pēc tam tas palaiž Apple programmatūru, “Pārinstalēt sāknēšanas ielādētāju…” ieliek RockWheel sāknēšanas ielādētāju.",
  "rockboxBootloaderStays": "Atvienojiet iPod. Tā faili ir atjaunināti, un Rockbox sāknēšanas ielādētājs, ja tas ir, tos palaiž. “Pārinstalēt sāknēšanas ielādētāju…” to aizstāj ar RockWheel ielādētāju, kas tiek ielikts arī tad, ja tā vietā startējas Apple programmatūra.",
  "descriptionUnread": {
   "mac": "Finder rādīs šo iPod kā 120 GB modeli: šoreiz RockWheel nevarēja nolasīt, kā iPod pats sevi apraksta. Lai to labotu, pievienojiet to vēlreiz Apple diska režīmā un palaidiet RockWheel.",
   "windows": "iTunes rādīs šo iPod kā 120 GB modeli: šoreiz RockWheel nevarēja nolasīt, kā iPod pats sevi apraksta. Lai to labotu, pievienojiet to vēlreiz Apple diska režīmā, palaidiet RockWheel un atļaujiet, kad Windows jautā.",
   "linux": "Finder un iTunes rādīs šo iPod kā 120 GB modeli: šoreiz RockWheel nevarēja nolasīt, kā iPod pats sevi apraksta. Lai to labotu, pievienojiet to vēlreiz Apple diska režīmā, palaidiet RockWheel un ievadiet paroli, kad tā tiek prasīta."
  },
  "descriptionUnsaved": {
   "mac": "Finder rādīs šo iPod kā 120 GB modeli: RockWheel nevarēja saglabāt, kā iPod pats sevi apraksta.",
   "windows": "iTunes rādīs šo iPod kā 120 GB modeli: RockWheel nevarēja saglabāt, kā iPod pats sevi apraksta.",
   "linux": "Finder un iTunes rādīs šo iPod kā 120 GB modeli: RockWheel nevarēja saglabāt, kā iPod pats sevi apraksta."
  }
 },
 "errors": {
  "no_room": {
   "head": "iPod vajag vēl {short_mb} MB brīvas vietas",
   "text": {
    "mac": "Atbrīvojiet nedaudz vietas (noņemiet dažus albumus programmā Finder) un mēģiniet vēlreiz. iPod nekas netika mainīts.",
    "windows": "Atbrīvojiet nedaudz vietas (noņemiet dažus albumus programmā iTunes) un mēģiniet vēlreiz. iPod nekas netika mainīts.",
    "linux": "Atbrīvojiet vietu (izdzēsiet no iPod daļu mūzikas) un mēģiniet vēlreiz. iPod nekas netika mainīts."
   }
  },
  "download": {
   "head": "RockWheel neizdevās lejupielādēt",
   "text": "Pārbaudiet interneta savienojumu un nospiediet Turpināt."
  },
  "damaged": {
   "head": "Lejupielāde ir bojāta",
   "text": "Tās kontrolsummas nesakrīt, tāpēc nekas netika nokopēts. Mēģiniet vēlreiz vēlāk."
  },
  "unknown_bootloader": {
   "head": "Sāknēšanas ielādētājs nav gaidītais",
   "text": "Versijas sāknēšanas ielādētājs nav neviens no tiem, ko šī lietotne zina. Nekas netika nokopēts."
  },
  "missing": {
   "head": "Šajā mapē nav RockWheel šim iPod",
   "text": "Izvēlieties RockWheel versijas mapi vai būvējuma mapi, kurā ir rockbox.zip."
  },
  "no_build": {
   "head": "Šajā versijā nav RockWheel šim iPod",
   "text": "Instalējiet no mapes, kurā ir RockWheel šim iPod, vai gaidiet versiju, kurā tas ir. Nekas netika mainīts."
  },
  "archive": {
   "head": "Failus nevar nolasīt",
   "text": "Programmaparatūras arhīvs ir bojāts vai nav RockWheel šim iPod. Nekas netika nokopēts."
  },
  "files": {
   "head": "Failus nevar nolasīt",
   "text": "Nokopējiet pārskatu, lai ziņotu par problēmu."
  },
  "no_ipod": {
   "head": "iPod nav pievienots",
   "text": "Pievienojiet to un nospiediet Turpināt."
  },
  "no_volume": {
   "head": "Nav iPod mūzikas sējuma",
   "text": "Pagaidiet mirkli vai atvienojiet iPod un pievienojiet vēlreiz, tad nospiediet Turpināt."
  },
  "more_than_one": {
   "head": "Pievienots vairāk nekā viens iPod",
   "text": "Atstājiet pievienotu tikai to, kurā instalējat."
  },
  "mac_formatted": {
   "head": {
    "mac": "Šis iPod ir formatēts Mac datoram",
    "windows": "Šis iPod nav formatēts sistēmai Windows"
   },
   "text": {
    "mac": "RockWheel vajag Windows formātu (FAT32). Atgriezieties un izvēlieties Dzēst un instalēt RockWheel…, lai to mainītu. Nekas netika mainīts.",
    "windows": "RockWheel ir vajadzīgs Windows formāts (FAT32). Atjaunojiet iPod programmā iTunes šajā datorā: tā tas iegūst FAT32 un tiek izdzēsts. Nekas netika mainīts.",
    "linux": "RockWheel vajag Windows formātu (FAT32), bet Linux vidē šī lietotne vēl nevar mainīt formātu. Atjaunojiet iPod programmā iTunes Windows datorā vai mainiet formātu ar RockWheel Mac datorā. Nekas netika mainīts."
   }
  },
  "erase_failed": {
   "head": "iPod nevarēja izdzēst",
   "text": "Jaunais formāts netika saglabāts: iPod ir tāds kā iepriekš, formatēts Mac datoram, ar jūsu mūziku. Pievienojiet to vēlreiz un mēģiniet atkal."
  },
  "erase_half": {
   "head": "iPod palika pa pusei izdzēsts",
   "text": "Tā diskā tagad nav pilnībā neviena formāta. Atjaunojiet to programmā Finder: atlasiet iPod un noklikšķiniet uz Atjaunot iPod, tad tas atkal saņems Apple programmatūru un Mac formātu. Pēc tam vēlreiz palaidiet RockWheel. Ja Finder neredz iPod, vispirms ieslēdziet diska režīmu: turiet Menu un Select, līdz tas pārstartējas, tad Select un Play."
  },
  "format_failed": {
   "head": "iPod nevarēja formatēt",
   "text": "Tas ir izdzēsts, un tā jauno mūzikas sējumu nevarēja ierakstīt. Atjaunojiet to programmā Finder: atlasiet iPod un noklikšķiniet uz Atjaunot iPod. Pēc tam vēlreiz palaidiet RockWheel."
  },
  "erase_not_seen": {
   "head": "Mac nav redzējis iPod jauno formātu",
   "text": "iPod ir izdzēsts un formatēts Windows sistēmai, un Apple programmatūra tajā joprojām startē. Atvienojiet to, pievienojiet vēlreiz un palaidiet RockWheel: instalēšana turpināsies no turienes. Kad RockWheel būs instalēts, sinhronizējiet iPod ar Finder, lai atgūtu mūziku."
  },
  "convert_refused": {
   "head": "RockWheel nevar mainīt šī iPod formātu",
   "text": "Tā disks nav sadalīts tā, kā RockWheel gaida iPod Video, photo vai classic, tāpēc nekas netika izdzēsts. Nokopējiet atskaiti issue pieteikumam."
  },
  "not_supported": {
   "head": "Šis iPod netiek atbalstīts",
   "text": "RockWheel darbojas iPod Video (5. un 5,5. paaudze), iPod photo un iPod classic. Nekas netika mainīts."
  },
  "not_supported_layout": {
   "head": "Šis iPod netiek atbalstīts",
   "text": {
    "mac": "RockWheel darbojas iPod Video (5. un 5,5. paaudze) un iPod photo, un šī iPod disks nav sakārtots kā to. Ja tas ir viens no tiem, atjaunojiet to programmā Finder (tas to izdzēš), pēc tam instalējiet RockWheel. Nekas netika mainīts.",
    "windows": "RockWheel darbojas iPod Video (5. un 5,5. paaudze) un iPod photo, un šī iPod disks nav sakārtots kā to. Ja tas ir viens no tiem, atjaunojiet to programmā iTunes vai Apple Devices (tas to izdzēš), pēc tam instalējiet RockWheel. Nekas netika mainīts.",
    "linux": "RockWheel darbojas iPod Video (5. un 5,5. paaudze) un iPod photo, bet šī iPod disks nav sakārtots kā to diski. Ja tas ir viens no tiem, atjaunojiet to Finder Mac datorā vai iTunes datorā (tas to izdzēš), pēc tam instalējiet RockWheel. Nekas netika mainīts."
   }
  },
  "old_firmware": {
   "head": "Šim iPod vispirms vajadzīga Apple jaunākā programmatūra",
   "text": {
    "mac": "Tajā ir Apple programmatūra {has}, bet RockWheel vajag {needs}. Atlasiet iPod programmā Finder un noklikšķiniet uz Atjaunināt, nevis Atjaunot: atjaunināšana saglabā jūsu mūziku. Pēc tam vēlreiz palaidiet RockWheel. Nekas netika mainīts.",
    "windows": "Tajā ir Apple programmatūra {has}, bet RockWheel vajag {needs}. Atlasiet iPod programmā iTunes un noklikšķiniet uz Atjaunināt, nevis Atjaunot: atjaunināšana saglabā jūsu mūziku. Pēc tam vēlreiz palaidiet RockWheel. Nekas netika mainīts.",
    "linux": "Tajā ir Apple programmatūra {has}, bet RockWheel vajag {needs}. Atlasiet iPod Finder Mac datorā vai iTunes datorā un noklikšķiniet uz Atjaunināt, nevis Atjaunot: atjaunināšana saglabā jūsu mūziku. Pēc tam vēlreiz palaidiet RockWheel. Nekas netika mainīts."
   },
   "classicWhy": "Atjauniniet to pirms RockWheel instalēšanas: vēlāka atjaunināšana noņem RockWheel sāknēšanas ielādētāju."
  },
  "unreadable": {
   "head": "iPod nevar nolasīt",
   "text": "Pievienojiet to vēlreiz un nospiediet Turpināt."
  },
  "not_allowed": {
   "head": "Parole netika pieņemta",
   "text": {
    "mac": "Lai nolasītu un sagatavotu iPod disku, vajadzīga administratora parole. Nekas netika mainīts.",
    "windows": "Lai nolasītu un sagatavotu iPod disku, vajadzīga administratora parole. Nekas netika mainīts.",
    "linux": "Lai nolasītu un sagatavotu iPod disku, vajadzīga administratora parole. Nekas netika mainīts. Ja šim kontam vēl neesat iestatījis paroli, kā jaunā Steam Deck, atveriet Konsole un ierakstiet passwd."
   }
  },
  "no_password": {
   "head": "Sistēma nevarēja pajautāt jūsu paroli",
   "text": "Lai atvērtu iPod disku, vajag jūsu paroli. Steam Deck ierīcē vispirms to iestatiet: atveriet Konsole un ierakstiet passwd. Pēc tam mēģiniet vēlreiz. Nekas netika mainīts."
  },
  "no_udisks": {
   "head": "RockWheel vajag udisks2",
   "text": "Tas atrod un atver iPod ar udisks2 palīdzību, bet tas šajā datorā nedarbojas. Instalējiet savas sistēmas pakotni udisks2 vai instalējiet RockWheel ar skriptu terminālī."
  },
  "no_bootloader_file": {
   "head": "Ar šiem failiem nevar sagatavot jaunu iPod",
   "text": "Pirmajai instalēšanai vajadzīgs versijas sāknēšanas ielādētājs šim iPod. Izvēlieties versijas mapi vai instalējiet jaunāko versiju. Nekas netika mainīts."
  },
  "prepare_refused": {
   "head": "iPod nevar sagatavot",
   "text": "Tā programmaparatūra nav sakārtota, kā gaidīts. Nokopējiet pārskatu, lai ziņotu par problēmu. Nekas netika mainīts."
  },
  "restore_ipod": {
   "head": "RockWheel nevar instalēt šī iPod programmaparatūrā",
   "text": {
    "mac": "Tā programmaparatūras nodalījums ir sakārtots tā, ka instalētājs to nevar droši mainīt, tāpēc nekas netika mainīts. Atjaunojot iPod programmā Finder, tas tiek sakārtots no jauna: atlasiet to un noklikšķiniet uz Atjaunot iPod. Tas izdzēš iPod un noņem izmaiņas, ko citas lietotnes veikušas tajā esošajā Apple programmatūrā; pēc tam vēlreiz sinhronizējiet mūziku. Tad instalējiet RockWheel.",
    "windows": "Tā programmaparatūras nodalījums ir sakārtots tā, ka instalētājs to nevar droši mainīt, tāpēc nekas netika mainīts. Atjaunojot iPod programmā iTunes vai Apple Devices, tas tiek sakārtots no jauna. Tas izdzēš iPod un noņem izmaiņas, ko citas lietotnes veikušas tajā esošajā Apple programmatūrā; pēc tam vēlreiz sinhronizējiet mūziku. Tad instalējiet RockWheel.",
    "linux": "Tā programmaparatūras nodalījums ir sakārtots tā, ka instalētājs to nevar droši mainīt, tāpēc nekas netika mainīts. iPod atjaunošana Finder Mac datorā vai iTunes datorā to sakārto no jauna. Tas izdzēš iPod un noņem izmaiņas, ko citas lietotnes veikušas tajā esošajā Apple programmatūrā; pēc tam ielieciet mūziku atpakaļ. Tad instalējiet RockWheel."
   }
  },
  "cut_short": {
   "head": "Pēdējā instalēšana tika pārtraukta",
   "text": {
    "mac": "Šī datora kopija tam, ko šī instalēšana mainīja, ir bojāta vai trūkst, tāpēc RockWheel to nevar ne pabeigt, ne atsaukt. iPod programmaparatūra var būt mainīta tikai daļēji: atjaunojiet iPod programmā Finder (atlasiet to un noklikšķiniet uz Atjaunot iPod; tas to izdzēš), pēc tam instalējiet RockWheel.",
    "windows": "Šī datora kopija tam, ko šī instalēšana mainīja, ir bojāta vai trūkst, tāpēc RockWheel to nevar ne pabeigt, ne atsaukt. iPod programmaparatūra var būt mainīta tikai daļēji: atjaunojiet iPod programmā iTunes vai Apple Devices (tas to izdzēš), pēc tam instalējiet RockWheel.",
    "linux": "Šī datora kopija ar to, ko tā instalēšana mainīja, ir bojāta vai trūkst, tāpēc RockWheel to nevar ne pabeigt, ne atsaukt. iPod programmaparatūra var būt pa pusei mainīta: atjaunojiet iPod Finder Mac datorā vai iTunes datorā (tas to izdzēš), pēc tam instalējiet RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel nevarēja saglabāt rezerves kopiju",
   "text": "Tas vispirms saglabā šajā datorā kopiju tam, ko maina, un tas neizdevās. Nekas netika mainīts."
  },
  "backup_room": {
   "head": "Šajā datorā nav vietas dublējumkopijai",
   "text": "Pirms mainīt iPod, RockWheel šajā datorā saglabā kopiju tam, ko maina, un tam vajag {short_mb} MB brīvas vietas. Atbrīvojiet vietu un nospiediet Turpināt. Nekas netika mainīts."
  },
  "unmount": {
   "head": "iPod tiek izmantots",
   "text": "{by, select, none {Aizveriet visus iPod atvērtos logus un nospiediet Turpināt. Nekas netika mainīts.} other {iPod izmanto {by}. Aizveriet to un nospiediet Turpināt. Nekas netika mainīts.}}"
  },
  "rolled_back": {
   "head": "iPod neizdevās sagatavot",
   "text": "Ierakstītais netika nolasīts tāpat, tāpēc RockWheel atjaunoja iPod iepriekšējo stāvokli. Pievienojiet to vēlreiz un nospiediet Turpināt, lai mēģinātu vēlreiz."
  },
  "restore_failed": {
   "head": "iPod palika pussagatavots",
   "text": "RockWheel saglabāja šajā datorā to, ko mainīja. Pievienojiet iPod vēlreiz un nospiediet Turpināt: vispirms tas pabeidz vai atsauc izmaiņu. Ja iPod pa to laiku nestartējas, tā diska režīms joprojām darbojas: restartēšanas laikā turiet nospiestu vidējo pogu un Play."
  },
  "backup_copy": {
   "head": "RockWheel nevarēja saglabāt savu rezerves kopiju",
   "text": "iPod rezerves kopiju neizdevās nokopēt lietotnes mapē, tāpēc tā palika tur, kur norāda pārskats. Nokopējiet pārskatu, lai ziņotu par problēmu."
  },
  "fda_refused": {
   "head": "macOS joprojām atsaka iPod disku",
   "text": "Pilna piekļuve diskam ir ieslēgta, tomēr macOS neļāva RockWheel piekļūt iPod diskam. Nokopējiet pārskatu, lai ziņotu par problēmu. Nekas netika mainīts."
  },
  "prepare_failed": {
   "head": "iPod neizdevās sagatavot",
   "text": "iPod nekas netika mainīts. Detaļas norāda iemeslu; nospiediet Turpināt, lai mēģinātu vēlreiz, un nokopējiet pārskatu, ja tas atkārtojas."
  },
  "check_unknown": {
   "head": "iPod disku neizdevās nolasīt",
   "text": "Pievienojiet iPod vēlreiz un nospiediet Turpināt. Nekas netika mainīts."
  },
  "check_failed": {
   "head": "iPod neizdevās pārbaudīt",
   "text": "Pievienojiet iPod vēlreiz un nospiediet Turpināt. Nekas netika mainīts."
  },
  "ipod_changed": {
   "head": "iPod ir mainījies",
   "text": "Pievienojiet tikai to iPod, ar kuru sākāt, tad mēģiniet vēlreiz."
  },
  "write": {
   "head": "Kopēšana apstājās",
   "text": "Pievienojiet iPod vēlreiz un nospiediet Turpināt: atjaunināšana turpinās no šīs vietas. Līdz tam iPod palaiž savu iepriekšējo versiju."
  },
  "full": {
   "head": "iPod ir pilns",
   "text": "Atbrīvojiet nedaudz vietas un nospiediet Turpināt. Līdz tam iPod palaiž savu iepriekšējo versiju."
  },
  "read": {
   "head": "Kopiju neizdevās nolasīt atpakaļ",
   "text": "Pievienojiet iPod vēlreiz un nospiediet Turpināt, lai to pārbaudītu vēlreiz."
  },
  "remount": {
   "head": "Kopiju neizdevās pārbaudīt",
   "text": "{by, select, none {Aizveriet visus iPod atvērtos Finder logus un nospiediet Turpināt.} other {iPod izmanto {by}. Aizveriet to un nospiediet Turpināt.}}",
   "lost": "iPod mūzikas sējums netika piemontēts no jauna pēc tam, kad RockWheel to atmontēja pārbaudei. Pievienojiet iPod vēlreiz un nospiediet Turpināt, lai kopiju pārbaudītu vēlreiz.",
   "otherDisk": "iPod sējums atgriezās diskā, par kuru RockWheel nevar apstiprināt, ka tas ir šis iPod, tāpēc no tā nekas netika nolasīts. Pievienojiet tikai to iPod, ar kuru sākāt, un nospiediet Turpināt.",
   "busy": "iPod sējums palika lietošanā, tāpēc to nevarēja atmontēt pārbaudei, un macOS nenorādīja, kas to izmanto. Aizveriet visas lietotnes, kas varētu izmantot iPod, un nospiediet Turpināt."
  },
  "mismatch": {
   "head": "Kopija divreiz nesakrita",
   "text": "Fails pēc atkārtotas ierakstīšanas tika nolasīts citādi. iPod diskam var būt problēma: nokopējiet pārskatu, lai ziņotu par problēmu, tad nospiediet Turpināt, lai mēģinātu vēl vienu reizi."
  },
  "generic": {
   "head": "Kaut kas nogāja greizi",
   "text": "Nokopējiet pārskatu, lai ziņotu par problēmu."
  },
  "afterErase": "iPod ir izdzēsts un tagad ir Windows formātā; Apple programmatūra tajā joprojām startē. Noklikšķiniet uz Turpināt, lai instalētu RockWheel. Kad tas būs instalēts, sinhronizējiet iPod ar Finder, lai atgūtu mūziku.",
  "erasedNote": "iPod jau ir izdzēsts un ir Windows formātā: kad RockWheel būs instalēts, sinhronizējiet to ar Finder, lai atgūtu mūziku.",
  "nothingChanged": "Nekas netika mainīts.",
  "cancelledHead": "Paroles logs tika atcelts",
  "classic_erase_failed": {
   "head": "iPod nevarēja izdzēst",
   "text": "Jaunais formāts neizdevās: iPod ir kā iepriekš, ar jūsu mūziku. Pievienojiet to vēlreiz un mēģiniet vēlreiz."
  },
  "classic_unfinished": {
   "head": "iPod pāreja uz Windows formātu netika pabeigta",
   "text": "iPod ir izdzēsts. Pievienojiet to vēlreiz Apple diska režīmā un palaidiet RockWheel: tas formatēs iPod vēlreiz. Neformatējiet to sistēmā Windows."
  },
  "classic_damaged": {
   "head": "iPod disku nevarēja atjaunot, kāds tas bija",
   "text": "iPod ir izdzēsts. Atjaunojiet to programmā Finder vai iTunes: tas to formatēs no jauna, un sinhronizācija atgriezīs jūsu mūziku. Nokopējiet atskaiti issue pieteikumam."
  },
  "classic_not_seen": {
   "head": "Dators nav redzējis iPod jauno formātu",
   "text": "iPod ir izdzēsts un formatēts sistēmai Windows. Atvienojiet to, pievienojiet vēlreiz Apple diska režīmā un palaidiet RockWheel: tas instalēs no turienes."
  },
  "remove_failed": {
   "head": "RockWheel nevarēja noņemt",
   "text": "Nekas netika mainīts. Detaļas norāda iemeslu."
  },
  "remove_damaged": {
   "head": "iPod programmaparatūras nodalījums var būt bojāts",
   "text": "Ierakstītais nenolasījās tāpat, un veco saturu nevarēja atlikt atpakaļ. Atjaunojiet iPod programmā Finder vai iTunes: tas to izdzēš, un sinhronizācija atgriezīs jūsu mūziku. Nokopējiet atskaiti issue pieteikumam."
  },
  "remove_nothing": {
   "head": "Šajā iPod nav RockWheel sāknēšanas ielādētāja",
   "text": "Tas jau palaiž Apple programmatūru. Nekas netika mainīts."
  }
 },
 "stopped": {
  "head": "Apturēts",
  "text": "Atjaunināšana nav pabeigta. Līdz tam iPod palaiž savu iepriekšējo versiju. Lietotne nākamreiz piedāvās to pabeigt.",
  "textEarly": "iPod nekas netika mainīts."
 },
 "copyReport": "Kopēt pārskatu",
 "copied": "Nokopēts",
 "continueButton": "Turpināt",
 "finishButton": "Pabeigt atjaunināšanu",
 "back": "Atpakaļ",
 "details": "Detaļas",
 "fda": {
  "head": "Ļaujiet RockWheel piekļūt iPod diskam",
  "text": "macOS neļāva RockWheel nolasīt vai sagatavot iPod disku pat ar jūsu paroli. Tam vienreiz vajadzīga pilna piekļuve diskam:",
  "steps": [
   "Atveriet Sistēmas iestatījumi › Privātums un drošība › Pilna piekļuve diskam.",
   "Ieslēdziet RockWheel. Ja tā nav sarakstā, pievienojiet to ar +: tā ir mapē Lietotnes.",
   "Ja macOS prasa aizvērt RockWheel, atļaujiet to un atveriet to vēlreiz.",
   "Nospiediet Mēģināt vēlreiz."
  ],
  "open": "Atvērt iestatījumus",
  "again": "Mēģināt vēlreiz",
  "note": "RockWheel to izmanto tikai iPod diskam. Pēc tam piekļuvi varat atkal izslēgt."
 },
 "options": {
  "head": "Opcijas",
  "games": {
   "title": "Papildu spēles",
   "text": "Astoņas Rockbox spēles sadaļā Papildiespējas › Spēles, atjauninātas ar katru atjauninājumu.",
   "always": "Spēles {games} vienmēr ir pieejamas.",
   "pendingOn": "Papildu spēles tiek pievienotas, kad instalējat vai atjauninājat.",
   "pendingOff": "Papildu spēles tiek noņemtas, kad instalējat vai atjauninājat.",
   "pendingAdd": "{n, plural, zero {Spēles {games} tiek pievienotas, kad instalējat vai atjauninājat.} one {Spēle {games} tiek pievienota, kad instalējat vai atjauninājat.} other {Spēles {games} tiek pievienotas, kad instalējat vai atjauninājat.}}",
   "pendingDrop": "{n, plural, zero {Spēles {games} tiek noņemtas, kad instalējat vai atjauninājat.} one {Spēle {games} tiek noņemta, kad instalējat vai atjauninājat.} other {Spēles {games} tiek noņemtas, kad instalējat vai atjauninājat.}}",
   "noIpod": "Lai izvēlētos, pievienojiet iPod.",
   "noGames": "Jaunākajā versijā nav papildu spēļu šim iPod.",
   "names": {
    "2048": "2048",
    "bubbles": "Burbuļi",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Ķieģeļi",
    "solitaire": "Pasjanss",
    "jewels": "Dārgakmeņi",
    "minesweeper": "Mīnu meklētājs",
    "blackjack": "Blekdžeks"
   }
  },
  "folders": {
   "title": "Atskaņošanas sarakstu mapes",
   "text": {
    "mac": "Finder nesinhronizē atskaņošanas sarakstu mapes ar šo iPod. Pārnesiet tās no Music, un tās parādīsies pēc nākamās sinhronizācijas.",
    "windows": "iTunes nesinhronizē atskaņošanas sarakstu mapes ar šo iPod. Pārnesiet tās no iTunes, un tās parādīsies pēc nākamās sinhronizācijas."
   },
   "more": {
    "mac": "Kad maināt mapes, pārnesiet tās vēlreiz. Uz iPod tiek pārnesti tikai mapju nosaukumi un tas, kuri saraksti tajās ir.",
    "windows": "Kad maināt mapes, pārnesiet tās vēlreiz. Uz iPod tiek pārnesti tikai mapju nosaukumi un tas, kuri saraksti tajās ir."
   },
   "hint": {
    "mac": "macOS vienreiz jautā, vai RockWheel drīkst lasīt jūsu atskaņošanas sarakstus programmā Music.",
    "windows": "Vajadzīga iTunes no Apple vietnes: Microsoft Store versiju nevar nolasīt."
   },
   "go": {
    "mac": "Pārnest no Music",
    "windows": "Pārnest no iTunes"
   },
   "reading": {
    "mac": "Lasa jūsu sarakstus programmā Music…",
    "windows": "Lasa jūsu sarakstus programmā iTunes…"
   },
   "done": "{folders, plural, zero {# mapes ar {playlists, plural, zero {# sarakstiem} one {# sarakstu} other {# sarakstiem}} tika pārnestas uz iPod. Tās parādīsies pēc nākamās sinhronizācijas.} one {# mape ar {playlists, plural, zero {# sarakstiem} one {# sarakstu} other {# sarakstiem}} tika pārnesta uz iPod. Tā parādīsies pēc nākamās sinhronizācijas.} other {# mapes ar {playlists, plural, zero {# sarakstiem} one {# sarakstu} other {# sarakstiem}} tika pārnestas uz iPod. Tās parādīsies pēc nākamās sinhronizācijas.}}",
   "none": {
    "mac": "Programmā Music nav atskaņošanas sarakstu mapju, tāpēc nekas netika ierakstīts: iPod patur esošās mapes. Ja Music tikko atvērta, pagaidiet, līdz bibliotēka ielādējas, un mēģiniet vēlreiz.",
    "windows": "Programmā iTunes nav atskaņošanas sarakstu mapju, tāpēc nekas netika ierakstīts: iPod patur esošās mapes. Ja iTunes tikko atvērta, pagaidiet, līdz bibliotēka ielādējas, un mēģiniet vēlreiz."
   },
   "needsRockWheel": "Vispirms instalējiet RockWheel, jo mapes tiek ievietotas tā paša mapē iPod.",
   "openAutomation": "Atvērt iestatījumus",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel nav atļauts lasīt Music. Sadaļā Sistēmas iestatījumi › Privātums un drošība › Automatizācija ieslēdziet Music zem RockWheel un mēģiniet vēlreiz. Nekas netika ierakstīts.",
     "windows": "iTunes atteica. Nekas netika ierakstīts."
    },
    "no_answer": {
     "mac": "Music neatbildēja. Atveriet Music, aizveriet visus tās rādītos logus un mēģiniet vēlreiz. Nekas netika ierakstīts.",
     "windows": "iTunes neatbildēja. Atveriet iTunes, aizveriet visus tās rādītos logus un mēģiniet vēlreiz. Nekas netika ierakstīts."
    },
    "no_itunes": "iTunes nebija sasniedzama. Instalējiet iTunes no Apple vietnes (Microsoft Store versiju nevar nolasīt), vienreiz to atveriet un mēģiniet vēlreiz. Nekas netika ierakstīts.",
    "unreadable": {
     "mac": "Music atbildi neizdevās nolasīt. Nekas netika ierakstīts.",
     "windows": "iTunes atbildi neizdevās nolasīt. Nekas netika ierakstīts."
    },
    "failed": {
     "mac": "Sarakstu nolasīšana programmā Music neizdevās. Nekas netika ierakstīts.",
     "windows": "Sarakstu nolasīšana programmā iTunes neizdevās. Nekas netika ierakstīts."
    },
    "no_rockwheel": "Vispirms instalējiet RockWheel: mapes tiek ievietotas tā paša mapē iPod. Nekas netika ierakstīts.",
    "no_ipod": "Pievienojiet iPod un mēģiniet vēlreiz. Nekas netika ierakstīts.",
    "more_than_one": "Pievienots vairāk nekā viens iPod. Atstājiet tikai vienu un mēģiniet vēlreiz. Nekas netika ierakstīts.",
    "mac_formatted": "Šim iPod vispirms vajadzīgs Windows formāts (FAT32). Nekas netika ierakstīts.",
    "no_volume": "Nav iPod mūzikas sējuma. Pagaidiet mirkli un mēģiniet vēlreiz. Nekas netika ierakstīts.",
    "ipod_changed": "iPod mainījās, kamēr tika lasīti saraksti. Pievienojiet to vēlreiz un mēģiniet vēlreiz. Nekas netika ierakstīts.",
    "write": "Mapes neizdevās ierakstīt iPod. Pievienojiet to vēlreiz un pārnesiet tās vēlreiz.",
    "generic": "Kaut kas nogāja greizi. Nekas netika ierakstīts."
   }
  },
  "covers": {
   "title": "Vāki",
   "line": {
    "awaitingSync": "Vāki vēl nav sinhronizēti. Sinhronizējiet iPod.",
    "waiting": "{n, plural, zero {# vāki vēl nav sinhronizēti. Sinhronizējiet vēlreiz.} one {# vāks vēl nav sinhronizēts. Sinhronizējiet vēlreiz.} other {# vāki vēl nav sinhronizēti. Sinhronizējiet vēlreiz.}}",
    "cantShow": "{n, plural, =1 {1 vāku nevar parādīt iPod. Noklikšķiniet uz pogas zemāk, lai izveidotu kopiju, ko tas var parādīt.} zero {# vākus nevar parādīt iPod. Noklikšķiniet uz pogas zemāk, lai izveidotu kopijas, ko tas var parādīt.} one {# vāku nevar parādīt iPod. Noklikšķiniet uz pogas zemāk, lai izveidotu kopijas, ko tas var parādīt.} other {# vākus nevar parādīt iPod. Noklikšķiniet uz pogas zemāk, lai izveidotu kopijas, ko tas var parādīt.}}",
    "noArtwork": {
     "mac": "{n, plural, zero {# dziesmām nav vāka programmā Music. Pievienojiet to programmā Music un sinhronizējiet.} one {# dziesmai nav vāka programmā Music. Pievienojiet to programmā Music un sinhronizējiet.} other {# dziesmām nav vāka programmā Music. Pievienojiet to programmā Music un sinhronizējiet.}}",
     "windows": "{n, plural, zero {# dziesmām nav vāka programmā iTunes. Pievienojiet to programmā iTunes un sinhronizējiet.} one {# dziesmai nav vāka programmā iTunes. Pievienojiet to programmā iTunes un sinhronizējiet.} other {# dziesmām nav vāka programmā iTunes. Pievienojiet to programmā iTunes un sinhronizējiet.}}",
     "linux": "{n, plural, zero {# dziesmām nav vāka lietotnē, ar kuru sinhronizējat. Pievienojiet to tur un sinhronizējiet.} one {# dziesmai nav vāka lietotnē, ar kuru sinhronizējat. Pievienojiet to tur un sinhronizējiet.} other {# dziesmām nav vāka lietotnē, ar kuru sinhronizējat. Pievienojiet to tur un sinhronizējiet.}}"
    },
    "blurry": "Daži vāki galvenajā izvēlnē izskatās izplūduši. iPod izvēlieties “Izveidot sinhronizētos vākus no jauna” un sinhronizējiet.",
    "allFine": "Visi vāki ir iPod."
   },
   "go": "Izveidot vākus manuāli pievienotām dziesmām",
   "goCount": "{n, plural, zero {Izveidot vākus # manuāli pievienotām dziesmām} one {Izveidot vākus # manuāli pievienotai dziesmai} other {Izveidot vākus # manuāli pievienotām dziesmām}}",
   "synced": "Sinhronizētās dziesmas saņem vākus no jūsu datora.",
   "allSynced": "Visas šī iPod dziesmas ir sinhronizētas. To vāki nāk no jūsu datora."
  },
  "extcovers": {
   "hint": "Attēli tiek ņemti no pašām dziesmām vai no blakus esošajiem cover.jpg vai folder.jpg.",
   "stop": "Apturēt",
   "stopping": "Aptur…",
   "reading": "Lasa dziesmas iPod…",
   "readingCount": "Lasa dziesmas iPod… {done} no {total}",
   "making": "Veido vākus… {done} no {total}",
   "writing": "Ieraksta vākus iPod…",
   "done": "{n, plural, zero {# vāki nonāca iPod.} one {# vāks nonāca iPod.} other {# vāki nonāca iPod.}}",
   "leftOut": "{n, plural, zero {# neietilpa. iPod pats izveido tos, ko var.} one {# neietilpa. iPod to izveido pats, ja var.} other {# neietilpa. iPod pats izveido tos, ko var.}}",
   "clashing": "{n, plural, zero {# attēli atstāti iPod: katrs sākas un beidzas kā cits, un iPod tos sajauktu.} one {# attēls atstāts iPod: tas sākas un beidzas kā cits, un iPod tos sajauktu.} other {# attēli atstāti iPod: katrs sākas un beidzas kā cits, un iPod tos sajauktu.}}",
   "undecodable": "{n, plural, zero {# attēlus neizdevās nolasīt.} one {# attēlu neizdevās nolasīt.} other {# attēlus neizdevās nolasīt.}}",
   "eject": "Izņemiet to, un vāki parādīsies, kad tas būs atjauninājis savu bibliotēku.",
   "noPictures": "Nevienai no manuāli pievienotajām dziesmām nav attēla – ne dziesmā, ne blakus.",
   "allKnown": "iPod jau ir visu manuāli pievienoto dziesmu vāki.",
   "knownRest": "Pārējie iPod jau ir.",
   "unreadable": "Šo dziesmu attēlus neizdevās nolasīt. Nekas netika ierakstīts.",
   "noRoom": "iPod nav vietas vākiem. Atbrīvojiet vietu un mēģiniet vēlreiz. Nekas netika ierakstīts.",
   "stopped": "Apturēts. Nekas netika ierakstīts.",
   "needsRockWheel": "Vispirms instalējiet RockWheel, jo vāki tiek ievietoti tā paša mapē iPod.",
   "errors": {
    "older": "Vispirms atjauniniet RockWheel: šī iPod versija nepieņem vākus no datora. Nekas netika ierakstīts.",
    "read": "Dziesmas iPod neizdevās nolasīt. Pievienojiet to vēlreiz un mēģiniet vēlreiz. Nekas netika ierakstīts.",
    "not_allowed": "macOS neļauj RockWheel lasīt iPod: atļaujiet to Sistēmas iestatījumi › Privātums un drošība › Faili un mapes › RockWheel › Noņemamie sējumi. Nekas netika ierakstīts.",
    "not_allowed_old": "macOS neļauj RockWheel lasīt iPod: atļaujiet to Sistēmas preferences › Drošība un privātums › Privātums › Faili un mapes › RockWheel › Noņemamie sējumi. Nekas netika ierakstīts.",
    "write": "Vākus neizdevās ierakstīt iPod. Pievienojiet to vēlreiz un mēģiniet vēlreiz."
   }
  },
  "damaged": {
   "title": "Bojāti faili",
   "none": "iPod nav pamanījis nevienu bojātu failu.",
   "songs": "{n, plural, zero {# dziesmas ir bojātas.} one {# dziesma ir bojāta.} other {# dziesmas ir bojātas.}}",
   "albums": "{n, plural, zero {# albumu vāki ir bojāti.} one {# albuma vāki ir bojāti.} other {# albumu vāki ir bojāti.}}",
   "both": "{songs, plural, zero {# dziesmas} one {# dziesma} other {# dziesmas}} un {albums, plural, zero {# albumu vāki} one {# albuma vāki} other {# albumu vāki}} ir bojāti.",
   "pictures": "{n, plural, zero {iPod nevar nolasīt # attēlus.} one {iPod nevar nolasīt # attēlu.} other {iPod nevar nolasīt # attēlus.}}",
   "review": "Pārskatīt…",
   "under": {
    "mac": "RockWheel atrod bojātos failus žurnālos, ko iPod raksta katru reizi, kad to pievienojat. Saraksts paliek šajā Mac datorā.",
    "windows": "RockWheel atrod bojātos failus žurnālos, ko iPod raksta katru reizi, kad to pievienojat. Saraksts paliek šajā datorā.",
    "linux": "RockWheel atrod bojātos failus žurnālos, ko iPod raksta katru reizi, kad to pievienojat. Saraksts paliek šajā datorā."
   }
  },
  "language": {
   "title": "Valoda",
   "automatic": "Automātiski: {language}"
  }
 },
 "logs": {
  "head": "Sūtīt iPod žurnālus",
  "sub": "RockWheel saliek šos iPod failus vienā zip failā mapē Lejupielādes. Zip failu jūs nosūtāt paši, pa e-pastu vai GitHub.",
  "what": {
   "health": "kļūdas, akumulators, miegs un procesora ātrumi",
   "crash": "avārijas un sastingšana",
   "accessory": "ziņojumi starp iPod un automašīnu, doku vai tālvadības pulti",
   "drive": "diska modelis un iespējas, bez sērijas numura",
   "older": "vecāki {name} ieraksti"
  },
  "tooBig": "vairāk nekā 1 MB, izlaists",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "apmēram {size}",
  "hide": "Izlaist dziesmu nosaukumus un ceļus",
  "named": "{n, plural, =0 {Nevienā rindā nav dziesmas, albuma vai faila nosaukuma.} =1 {1 rindā ir dziesmas, albuma vai faila nosaukums. Tā vietā būs <song 1>, <album 1> vai līdzīgi.} zero {# rindās ir dziesmu, albumu vai failu nosaukumi. To vietā būs <song 1>, <album 1> un tā tālāk.} one {# rindā ir dziesmu, albumu vai failu nosaukumi. To vietā būs <song 1>, <album 1> un tā tālāk.} other {# rindās ir dziesmu, albumu vai failu nosaukumi. To vietā būs <song 1>, <album 1> un tā tālāk.}}",
  "car": "Arī nosaukumi ziņojumos starp iPod un automašīnu tiek izlaisti.",
  "githubHides": "Sūtot uz GitHub, dziesmu nosaukumi un ceļi vienmēr tiek izlaisti.",
  "note": "Kas notika? (nav obligāti)",
  "notePublic": "Vietnē GitHub jūsu piezīme ir publiska. Tā kļūst par issue virsrakstu un tekstu.",
  "placeholder": "Piemēram, iPod sastinga pēc Cover Flow atvēršanas.",
  "preview": "Rādīt, kas tiks nosūtīts",
  "legend": "Izceltie vārdi aizstāj nosaukumus. Pārējais ir tieši tā, kā to ierakstīja iPod.",
  "legendRaw": "Tas ir tieši tā, kā to ierakstīja iPod.",
  "ways": "E-pasts nonāk tikai pie RockWheel autora. GitHub issue un tajā esošos žurnālus var izlasīt ikviens.",
  "cancel": "Atcelt",
  "github": "Atvērt GitHub issue",
  "email": "Izveidot e-pastu",
  "done": "Gatavs",
  "reading": "Lasa iPod žurnālus…",
  "busy": "Pagaidiet, līdz RockWheel beidz darbu ar iPod, tad mēģiniet vēlreiz.",
  "readFailed": "Žurnālus no iPod neizdevās nolasīt. Pievienojiet to no jauna, tad mēģiniet vēlreiz.",
  "none": "Šim iPod vēl nav žurnālu.",
  "saveFailed": "Zip failu neizdevās saglabāt mapē Lejupielādes.",
  "saved": "{hidden, select, yes {{zip} ir mapē Lejupielādes, bez dziesmu nosaukumiem un ceļiem.} other {{zip} ir mapē Lejupielādes, ar žurnāliem tieši tādiem, kādus tos ierakstīja iPod.}}",
  "mail": {
   "head": "Jūsu e-pasts ir gatavs",
   "composed": {
    "mac": "Programmā Mail ir jauns ziņojums RockWheel autoram ar zip failu un jūsu piezīmi. Pārbaudiet ziņojumu, tad programmā Mail noklikšķiniet uz Sūtīt.",
    "windows": "Jūsu pasta programmā ir jauns ziņojums RockWheel autoram ar zip failu un jūsu piezīmi. Pārbaudiet ziņojumu, tad nosūtiet to."
   },
   "composedNote": "Jūsu pasta programmā ir jauns ziņojums RockWheel autoram ar jūsu piezīmi. Pārbaudiet ziņojumu, tad nosūtiet to.",
   "ifMissing": "Ja zip faila ziņojumā nav, ievelciet to tajā no mapes Lejupielādes.",
   "dragIn": "Ievelciet zip failu ziņojumā no mapes Lejupielādes.",
   "anyAccount": "Zip failu varat nosūtīt arī no jebkura e-pasta konta uz {address}.",
   "noApp": "Neviena pasta programma neatvērās. Nosūtiet zip failu no jebkura e-pasta konta uz {address}."
  },
  "issue": {
   "head": "Pabeidziet issue GitHub",
   "opened": "Pārlūkā ir atvērts jauns issue. Jūsu piezīme, iPod modelis un abas versijas jau ir aizpildītas.",
   "noBrowser": "Pārlūks neatvērās. Izveidojiet issue adresē {address}, tad ievelciet zip failu tā tekstā.",
   "steps": [
    "Pierakstieties GitHub, ja tas prasa.",
    "Ievelciet zip failu no mapes Lejupielādes issue tekstā.",
    "Noklikšķiniet uz Create."
   ],
   "publicHead": "Issue ir publisks.",
   "public": "To un žurnālus var izlasīt ikviens, tāpēc GitHub dziesmu nosaukumi un ceļi vienmēr tiek izlaisti."
  }
 },
 "report": {
  "head": "Bojāti faili iPod",
  "sub": "{since, select, none {Kad salabojat failu, tas pazūd no saraksta pēc nākamās bibliotēkas atjaunināšanas iPod.} other {iPod tos atrod kopš {since}. Kad salabojat failu, tas pazūd no saraksta pēc nākamās bibliotēkas atjaunināšanas iPod.}}",
  "synced": "Sinhronizēta",
  "syncedSongs": "{n, plural, zero {# sinhronizētas dziesmas} one {# sinhronizēta dziesma} other {# sinhronizētas dziesmas}}",
  "how": "{how, select, before {apstājās pirms jebkādas skaņas} after {apstājās, kad jau bija sākusi skanēt} other {tās tagus neizdevās nolasīt}}",
  "now": "{now, select, gone {kopš tā laika izdzēsta} other {kopš tā laika aizstāta}}",
  "picture": "{p, select, folder {mapes attēls} other {attēls dziesmā}}",
  "frozeFile": "{format} fails, {size}",
  "songs": "{n, plural, zero {# dziesmas} one {# dziesma} other {# dziesmas}}",
  "songsNamed": "{n, plural, zero {# dziesmas nosauktas} one {# dziesma nosaukta} other {# dziesmas nosauktas}}",
  "allOf": "{n, plural, =1 {mapes vienīgā dziesma} zero {visa mape, # dziesmas} one {visa mape, # dziesma} other {visa mape, # dziesmas}}",
  "ofIts": "{n} no {total, plural, zero {# mapes dziesmām} one {# mapes dziesmas} other {# mapes dziesmām}}",
  "more": {
   "songs": "{n, plural, zero {Rādīt vēl # dziesmas} one {Rādīt vēl # dziesmu} other {Rādīt vēl # dziesmas}}",
   "files": "{n, plural, zero {Rādīt vēl # failus} one {Rādīt vēl # failu} other {Rādīt vēl # failus}}",
   "albums": "{n, plural, zero {Rādīt vēl # albumus} one {Rādīt vēl # albumu} other {Rādīt vēl # albumus}}",
   "pictures": "{n, plural, zero {Rādīt vēl # attēlus} one {Rādīt vēl # attēlu} other {Rādīt vēl # attēlus}}"
  },
  "named": {
   "plays": "{n, plural, zero {iPod vienlaikus nosauc tikai dažas dziesmas, tāpēc vēl # neizdevušās atskaņošanas ir bez nosaukuma.} one {iPod vienlaikus nosauc tikai dažas dziesmas, tāpēc vēl # neizdevusies atskaņošana ir bez nosaukuma.} other {iPod vienlaikus nosauc tikai dažas dziesmas, tāpēc vēl # neizdevušās atskaņošanas ir bez nosaukuma.}}",
   "albums": "{total, plural, zero {iPod nosauca pirmos {n} no # albumiem. Viena izveidošana no jauna salabo visus.} one {iPod nosauca pirmos {n} no # albuma. Viena izveidošana no jauna salabo visus.} other {iPod nosauca pirmos {n} no # albumiem. Viena izveidošana no jauna salabo visus.}}",
   "some": "{total, plural, zero {iPod nosauca {n} no #. Vienlaikus tas nosauc tikai dažus. Salabojiet šos un izņemiet iPod. Pēc tā bibliotēkas atjaunināšanas pievienojiet to vēlreiz, lai redzētu nākamos.} one {iPod nosauca {n} no #. Vienlaikus tas nosauc tikai dažus. Salabojiet šos un izņemiet iPod. Pēc tā bibliotēkas atjaunināšanas pievienojiet to vēlreiz, lai redzētu nākamos.} other {iPod nosauca {n} no #. Vienlaikus tas nosauc tikai dažus. Salabojiet šos un izņemiet iPod. Pēc tā bibliotēkas atjaunināšanas pievienojiet to vēlreiz, lai redzētu nākamos.}}",
   "list": "{total, plural, zero {iPod sarakstā nosaukti {n} no #. Kad salabosiet šos, nākamā bibliotēkas atjaunināšana parādīs pārējos.} one {iPod sarakstā nosaukti {n} no #. Kad salabosiet šos, nākamā bibliotēkas atjaunināšana parādīs pārējos.} other {iPod sarakstā nosaukti {n} no #. Kad salabosiet šos, nākamā bibliotēkas atjaunināšana parādīs pārējos.}}"
  },
  "groups": {
   "left_out": {
    "title": "Dziesmas ārpus bibliotēkas",
    "text": "{n, plural, =1 {iPod nevar nolasīt tās tagus, tāpēc nerāda to sadaļā Mūzika. Tā tika nokopēta uz iPod bez sinhronizācijas.} zero {iPod nevar nolasīt to tagus, tāpēc nerāda tās sadaļā Mūzika. Tās tika nokopētas uz iPod bez sinhronizācijas.} one {iPod nevar nolasīt to tagus, tāpēc nerāda tās sadaļā Mūzika. Tās tika nokopētas uz iPod bez sinhronizācijas.} other {iPod nevar nolasīt to tagus, tāpēc nerāda tās sadaļā Mūzika. Tās tika nokopētas uz iPod bez sinhronizācijas.}}",
    "advice": "Ielieciet tās vietā labu kopiju vai izdzēsiet failu. iPod to nolasīs vēlreiz nākamajā bibliotēkas atjaunināšanā."
   },
   "not_played": {
    "title": "Dziesmas, kas neatskaņojās",
    "text": "{n, plural, =1 {iPod nevarēja to atskaņot kļūdas dēļ failā.} zero {iPod nevarēja tās atskaņot kļūdu dēļ failos.} one {iPod nevarēja tās atskaņot kļūdu dēļ failos.} other {iPod nevarēja tās atskaņot kļūdu dēļ failos.}}",
    "advice": {
     "mac": "{has, select, synced {Atskaņojiet dziesmu programmā Music šajā Mac datorā. Ja arī tur tā neskan, bojāta ir pati dziesma, tāpēc aizstājiet to programmā Music un sinhronizējiet. Ja skan, nosūtiet iPod žurnālus.} sideloaded {Ielieciet tās vietā labu kopiju vai izdzēsiet failu.} other {Atskaņojiet sinhronizētu dziesmu programmā Music šajā Mac datorā. Ja arī tur tā neskan, bojāta ir pati dziesma, tāpēc aizstājiet to programmā Music un sinhronizējiet. Ja skan, nosūtiet iPod žurnālus. Manuāli pievienotu failu aizstājiet ar labu kopiju vai izdzēsiet.}}",
     "windows": "{has, select, synced {Atskaņojiet dziesmu programmā iTunes šajā datorā. Ja arī tur tā neskan, bojāta ir pati dziesma, tāpēc aizstājiet to programmā iTunes un sinhronizējiet. Ja skan, nosūtiet iPod žurnālus.} sideloaded {Ielieciet tās vietā labu kopiju vai izdzēsiet failu.} other {Atskaņojiet sinhronizētu dziesmu programmā iTunes šajā datorā. Ja arī tur tā neskan, bojāta ir pati dziesma, tāpēc aizstājiet to programmā iTunes un sinhronizējiet. Ja skan, nosūtiet iPod žurnālus. Manuāli pievienotu failu aizstājiet ar labu kopiju vai izdzēsiet.}}",
     "linux": "{has, select, synced {Atskaņojiet dziesmu programmā, ar kuru sinhronizējat. Ja arī tur tā neskan, bojāta ir pati dziesma, tāpēc aizstājiet to tur un sinhronizējiet. Ja skan, nosūtiet iPod žurnālus.} sideloaded {Ielieciet tās vietā labu kopiju vai izdzēsiet failu.} other {Atskaņojiet sinhronizētu dziesmu programmā, ar kuru sinhronizējat. Ja arī tur tā neskan, bojāta ir pati dziesma, tāpēc aizstājiet to tur un sinhronizējiet. Ja skan, nosūtiet iPod žurnālus. Manuāli pievienotu failu aizstājiet ar labu kopiju vai izdzēsiet.}}"
    }
   },
   "froze": {
    "title": "Faili, pie kuriem iPod sastinga",
    "text": "{n, plural, =1 {iPod sastinga vai restartējās, kamēr lasīja šī faila tagus. Tagad tas neiekļauj failu bibliotēkā, līdz fails mainīsies.} zero {iPod sastinga vai restartējās, kamēr lasīja šo failu tagus. Tagad tas neiekļauj tos bibliotēkā, līdz tie mainīsies.} one {iPod sastinga vai restartējās, kamēr lasīja šo failu tagus. Tagad tas neiekļauj tos bibliotēkā, līdz tie mainīsies.} other {iPod sastinga vai restartējās, kamēr lasīja šo failu tagus. Tagad tas neiekļauj tos bibliotēkā, līdz tie mainīsies.}}",
    "advice": "Ielieciet tā vietā labu kopiju vai izdzēsiet failu."
   },
   "noise": {
    "title": "Albumi ar bojātiem sinhronizētiem vākiem",
    "text": "{n, plural, =1 {Daži šim albumam uz iPod sinhronizētie vāki ir bojāti. iPod rāda citu labu vāka kopiju, ja tāda ir, bet citādi nerāda vāku.} zero {Daži šiem albumiem uz iPod sinhronizētie vāki ir bojāti. iPod rāda citu labu vāka kopiju, ja tāda ir, bet citādi nerāda vāku.} one {Daži šiem albumiem uz iPod sinhronizētie vāki ir bojāti. iPod rāda citu labu vāka kopiju, ja tāda ir, bet citādi nerāda vāku.} other {Daži šiem albumiem uz iPod sinhronizētie vāki ir bojāti. iPod rāda citu labu vāka kopiju, ja tāda ir, bet citādi nerāda vāku.}}",
    "advice": "iPod izvēlieties “Izveidot sinhronizētos vākus no jauna”, tad sinhronizējiet. Šī sinhronizācija no jauna nokopē katru vāku un var aizņemt kādu laiku."
   },
   "cant_show": {
    "title": "Vāki, ko iPod nevar parādīt",
    "text": "{n, plural, =1 {Šīs manuāli pievienotās dziesmas attēls ir PNG vai progresīvs JPEG, un tādus iPod nevar parādīt.} zero {Šo manuāli pievienoto dziesmu attēli ir PNG vai progresīvs JPEG, un tādus iPod nevar parādīt.} one {Šo manuāli pievienoto dziesmu attēli ir PNG vai progresīvs JPEG, un tādus iPod nevar parādīt.} other {Šo manuāli pievienoto dziesmu attēli ir PNG vai progresīvs JPEG, un tādus iPod nevar parādīt.}}",
    "advice": "RockWheel var izveidot kopijas, ko iPod var parādīt."
   },
   "pictures": {
    "title": "Attēli, ko iPod nevar nolasīt",
    "text": "{n, plural, =1 {Šis manuāli pievienotās dziesmas attēls ir bojāts vai formātā, ko iPod nelasa.} zero {Šie manuāli pievienoto dziesmu attēli ir bojāti vai formātā, ko iPod nelasa.} one {Šie manuāli pievienoto dziesmu attēli ir bojāti vai formātā, ko iPod nelasa.} other {Šie manuāli pievienoto dziesmu attēli ir bojāti vai formātā, ko iPod nelasa.}}",
    "advice": "Atveriet attēlu attēlu redaktorā un saglabājiet to vēlreiz kā JPEG."
   }
  },
  "unplugged": "{n, plural, =1 {iPod vienreiz tika atvienots, to neizņemot, pēc tam kad dators bija rakstījis uz tā. Izņemiet to pirms atvienošanas, jo fails, kas vēl tiek rakstīts, var tikt bojāts.} zero {iPod # reizes tika atvienots, to neizņemot, pēc tam kad dators bija rakstījis uz tā. Izņemiet to pirms atvienošanas, jo fails, kas vēl tiek rakstīts, var tikt bojāts.} one {iPod # reizi tika atvienots, to neizņemot, pēc tam kad dators bija rakstījis uz tā. Izņemiet to pirms atvienošanas, jo fails, kas vēl tiek rakstīts, var tikt bojāts.} other {iPod # reizes tika atvienots, to neizņemot, pēc tam kad dators bija rakstījis uz tā. Izņemiet to pirms atvienošanas, jo fails, kas vēl tiek rakstīts, var tikt bojāts.}}",
  "limits": "Šajā sarakstā ir tikai tas, ko pamanīja iPod. MP3 skan tālāk pāri bojātai daļai, un citas bojātas dziesmas iPod atrod tikai tad, kad tās atskaņo."
 },
 "lastfm": {
  "send": "Sūtīt manas klausīšanās uz Last.fm",
  "text": {
   "mac": "Kad pievienojat iPod ar RockWheel, tajā atskaņotās dziesmas nonāk jūsu Last.fm kontā. Kamēr tas ir ieslēgts, RockWheel tur ikonu izvēļņu joslā.",
   "windows": "Kad pievienojat iPod ar RockWheel, tajā atskaņotās dziesmas nonāk jūsu Last.fm kontā. Kamēr tas ir ieslēgts, RockWheel tur ikonu paziņojumu apgabalā."
  },
  "signingIn": "Atļaujiet RockWheel Last.fm lapā pārlūkā un tad atgriezieties šeit.",
  "openPage": "Atvērt lapu vēlreiz",
  "cancel": "Atcelt",
  "signInFailed": "Pieteikties neizdevās: {error}",
  "failed": "Nosūtīt neizdevās: {error}",
  "loginFailed": "Palaišanu, piesakoties, neizdevās mainīt: {error}",
  "moveFirst": "Vispirms pārvietojiet RockWheel uz mapi Programmas: Last.fm palīgs piesakoties startē no vietas, kur ir RockWheel.",
  "move": "Pārvietot uz Programmas",
  "moveFailed": "RockWheel neizdevās pārvietot: {error}",
  "moveDenied": "macOS neļāva RockWheel mainīt kopiju mapē Programmas. Ievelciet RockWheel tur paši vai atļaujiet to Sistēmas iestatījumi › Privātums un drošība › Lietotņu pārvaldība, tad mēģiniet vēlreiz.",
  "moveNotYours": "RockWheel kopija mapē Programmas pieder citam lietotājam vai macOS, tāpēc šī to nevar aizstāt. Ievelciet RockWheel tur paši: Finder prasīs jūsu paroli.",
  "logKept": "iPod žurnālu neizdevās iztukšot, tāpēc tā klausīšanās nākamreiz tiks pārbaudītas vēlreiz; nekas netiek sūtīts divreiz.",
  "signedIn": "Pieteicies kā {name}",
  "signOut": "Atteikties no Last.fm",
  "atLogin": "Palaist, piesakoties",
  "notify": "Ziņot pēc katras sūtīšanas",
  "notifyOff": "RockWheel Last.fm paziņojumi ir izslēgti sistēmas iestatījumos",
  "notifyOffOld": "RockWheel Last.fm paziņojumi ir izslēgti sistēmas preferencēs",
  "notifyOpen": "Atvērt paziņojumu iestatījumus",
  "notifyOpenOld": "Atvērt paziņojumu preferences",
  "stopped": "Sūtīšana ir apturēta: nekas netiek sūtīts, līdz to palaižat šeit vai piesakāties vēlreiz.",
  "start": "Palaist",
  "signInAgain": "Pieteikties vēlreiz",
  "waitingPlays": "{n, plural, zero {# klausīšanās gaida nākamo sūtīšanu.} one {# klausīšanās gaida nākamo sūtīšanu.} other {# klausīšanās gaida nākamo sūtīšanu.}}",
  "tooOld": "{n, plural, zero {# klausīšanās bija vecākas par divām nedēļām, un tās Last.fm nepieņem.} one {# klausīšanās bija vecāka par divām nedēļām, un to Last.fm nepieņem.} other {# klausīšanās bija vecākas par divām nedēļām, un tās Last.fm nepieņem.}}",
  "ahead": "{n, plural, zero {# klausīšanās datums ir vairāk nekā dienu priekšā šī datora pulkstenim: iPod pulkstenis droši vien rādīja nepareizi.} one {# klausīšanās datums ir vairāk nekā dienu priekšā šī datora pulkstenim: iPod pulkstenis droši vien rādīja nepareizi.} other {# klausīšanās datums ir vairāk nekā dienu priekšā šī datora pulkstenim: iPod pulkstenis droši vien rādīja nepareizi.}}",
  "review": "Skatīt…",
  "aheadSheet": {
   "head": "Klausīšanās ar nākotnes datumu",
   "text": "Šī datora pulkstenis rāda {now} ({zone}). iPod šīs klausīšanās reģistrēja vairāk nekā dienu vēlāk, tāpēc Last.fm tās nepieņemtu: tās gaida iPod žurnālā.",
   "logged": "Reģistrēts",
   "song": "Dziesma",
   "setAside": "Nolikt malā",
   "keep": "Gaidīt tālāk",
   "note": "Malā noliktās netiek sūtītas, un kopija paliek šajā datorā. Pēc tam iestatiet iPod pulksteni.",
   "needsIpod": "Pievienojiet iPod, lai tās noliktu malā."
  },
  "agent": {
   "waiting": "Gaida iPod",
   "sending": "Sūta klausīšanās uz Last.fm…",
   "sent": "{n, plural, zero {Nosūtītas # klausīšanās, {when}} one {Nosūtīta # klausīšanās, {when}} other {Nosūtītas # klausīšanās, {when}}}",
   "nothing": "Nav nekā jauna, ko sūtīt, {when}",
   "allSent": "Jaunu klausīšanos nav: viss jau ir nosūtīts (pārbaudīts {when})",
   "when": "{day, select, today {šodien plkst. {time}} yesterday {vakar plkst. {time}} other {{date} plkst. {time}}}",
   "notSignedIn": "Piesakieties Last.fm no RockWheel",
   "signInAgain": "Last.fm lūdz pieteikties vēlreiz",
   "network": "Last.fm nav sasniedzams: mēģinās vēlāk",
   "dailyLimit": "Sasniegts Last.fm dienas limits: pārējais rīt",
   "noApi": "Šī versija nevar sūtīt uz Last.fm",
   "failed": "Nosūtīt neizdevās: skatiet RockWheel",
   "sendNow": "Sūtīt tagad",
   "open": "Atvērt RockWheel…",
   "atLogin": "Palaist, piesakoties",
   "quit": "Iziet",
   "notifySent": "{n, plural, zero {Uz Last.fm nosūtītas # klausīšanās} one {Uz Last.fm nosūtīta # klausīšanās} other {Uz Last.fm nosūtītas # klausīšanās}}",
   "notifySignIn": "Last.fm lūdz pieteikties vēlreiz: atveriet RockWheel",
   "notifyAllSent": "Jaunu klausīšanos nav: viss jau ir nosūtīts uz Last.fm",
   "busy": "RockWheel strādā ar iPod: mēģiniet vēlreiz pēc minūtes",
   "noIpod": "Nav pievienots neviens iPod ar RockWheel",
   "unreadable": "iPod žurnālu neizdevās nolasīt: mēģiniet vēlreiz pēc brīža",
   "notAllowed": "macOS neļauj RockWheel Last.fm lasīt iPod: atļaujiet to Sistēmas iestatījumi › Privātums un drošība › Faili un mapes › RockWheel Last.fm › Noņemamie sējumi",
   "notAllowedOld": "macOS neļauj RockWheel Last.fm lasīt iPod: atļaujiet to Sistēmas preferences › Drošība un privātums › Privātums › Faili un mapes › RockWheel Last.fm › Noņemamie sējumi"
  }
 },
 "listenbrainz": {
  "send": "Sūtīt manas klausīšanās uz ListenBrainz",
  "text": {
   "mac": "Kad pievienojat iPod ar RockWheel, tajā atskaņotās dziesmas nonāk jūsu ListenBrainz kontā. Kamēr tas ir ieslēgts, RockWheel tur ikonu izvēļņu joslā.",
   "windows": "Kad pievienojat iPod ar RockWheel, tajā atskaņotās dziesmas nonāk jūsu ListenBrainz kontā. Kamēr tas ir ieslēgts, RockWheel tur ikonu paziņojumu apgabalā.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Pārbauda…",
  "cancel": "Atcelt",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Pieteikties neizdevās: {error}",
  "failed": "Nosūtīt neizdevās: {error}",
  "signedIn": "Pieteicies kā {name}",
  "signedInAt": "Pieteicies kā {name} ({by})",
  "signOut": "Atteikties no ListenBrainz",
  "sendNow": "Sūtīt tagad",
  "sending": "Sūta klausīšanās uz ListenBrainz…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "Iznākusi lietotne RockWheel {version}",
  "button": "Atjaunināt",
  "downloading": "Lejupielādē atjauninājumu… {pct}%",
  "installing": "Instalē atjauninājumu…",
  "failed": "Atjauninājums netika instalēts. RockWheel ir tāda, kāda bija.",
  "busy": "Pabeidziet to, kas notiek, tad nospiediet Atjaunināt.",
  "moveFirst": "Vispirms pārvietojiet RockWheel uz mapi Programmas: no vietas, kur tā ir tagad, tā nevar sevi atjaunināt."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Lietotnes versija {version}",
  "line": "{version} · {system}",
  "licence": "Brīva programmatūra: jūs varat to izplatīt un mainīt saskaņā ar GNU General Public License versiju 3 vai jaunāku. Tās pirmkods ir zem GPL versijas 2 vai jaunākas; lietotne ir būvēta ar Tauri logu bibliotēku, kas ir zem Apache License 2.0, tāpēc lietotne kopumā ir zem versijas 3 vai jaunākas.",
  "network": "Atverot tā jautā GitHub par jaunāko RockWheel versiju un šīs lietotnes jaunāko versiju. Tā lejupielādē tikai šīs versijas failus un jaunu lietotnes versiju, kad izvēlaties Atjaunināt. Pati RockWheel neko par jums, šo datoru vai jūsu iPod nesūta. Kad izvēlaties “Sūtīt žurnālus”, tā saglabā iPod žurnālus kā zip failu mapē Lejupielādes un atver e-pastu vai GitHub issue ar jūsu piezīmi, iPod modeli, iPod instalētās RockWheel un šīs lietotnes versijām un šī datora operētājsistēmu. Nosūtāt tos jūs paši. Kad ir ieslēgts “Sūtīt manas klausīšanās uz Last.fm”, jūsu iPod atskaņotās dziesmas nonāk jūsu Last.fm kontā.",
  "close": "Aizvērt"
 },
 "system": {
  "prompt_check": "RockWheel vēlas nolasīt jūsu iPod disku, lai redzētu, kuru programmaparatūru tas palaiž.",
  "prompt_install": "RockWheel vēlas pārbaudīt jūsu iPod disku un sagatavot to RockWheel palaišanai.",
  "prompt_prepare": "RockWheel vēlas sagatavot jūsu iPod disku RockWheel palaišanai.",
  "prompt_convert": "RockWheel vēlas izdzēst jūsu iPod disku, formatēt to Windows sistēmai un sagatavot RockWheel palaišanai.",
  "prompt_admin_read": "RockWheel vēlas tieši nolasīt jūsu iPod disku.",
  "prompt_admin_prepare": "RockWheel vēlas sagatavot jūsu iPod disku RockWheel palaišanai.",
  "prompt_admin_convert": "RockWheel vēlas izdzēst jūsu iPod disku un formatēt to Windows sistēmai.",
  "picker_title": "Izvēlieties RockWheel versijas mapi vai būvējuma mapi ar rockbox.zip",
  "aside_title": "Pārdēvēt mapi .rockbox?",
  "aside_text": "Šī iPod mape .rockbox nav RockWheel mape. Tā tiks pārdēvēta par .rockbox-old- ar šodienas datumu un paliks iPod. Tās iestatījumi un datubāze netiks pārnesti uz RockWheel.",
  "aside_rename": "Pārdēvēt un instalēt",
  "aside_cancel": "Atcelt",
  "plist_apple_events": "RockWheel nolasa jūsu atskaņošanas sarakstu mapes no Music, lai parādītu tās jūsu iPod.",
  "plist_removable_volumes": "RockWheel nolasa, kura tā programmaparatūras versija ir jūsu iPod.",
  "menu_about": "Par RockWheel",
  "menu_services": "Pakalpojumi",
  "menu_hide": "Paslēpt RockWheel",
  "menu_hide_others": "Paslēpt citus",
  "menu_show_all": "Rādīt visu",
  "menu_quit": "Iziet no RockWheel",
  "menu_file": "Fails",
  "menu_close_window": "Aizvērt logu",
  "menu_edit": "Rediģēt",
  "menu_undo": "Atsaukt",
  "menu_redo": "Atcelt atsaukšanu",
  "menu_cut": "Izgriezt",
  "menu_copy": "Kopēt",
  "menu_paste": "Ielīmēt",
  "menu_select_all": "Atlasīt visu",
  "menu_view": "Skats",
  "menu_fullscreen": "Pilnekrāna režīms",
  "menu_window": "Logs",
  "menu_minimize": "Minimizēt",
  "menu_zoom": "Tālummaiņa",
  "menu_help": "Palīdzība",
  "menu_send_logs": "Sūtīt iPod žurnālus…",
  "prompt_remove": "RockWheel vēlas noņemt savu sāknēšanas ielādētāju no jūsu iPod diska."
 },
 "eject": {
  "button": "Izgrūst iPod",
  "label": "Izgrūst iPod",
  "ejecting": {
   "mac": "Izgrūž…",
   "windows": "Droši noņem…"
  },
  "head": {
   "mac": "iPod ir izgrūsts",
   "windows": "iPod ir droši noņemts"
  },
  "text": "Tagad varat to atvienot. RockWheel palaišanas laikā atjaunina savu bibliotēku, kamēr virzās progresa josla.",
  "textPlain": "Tagad varat to atvienot.",
  "busy": {
   "mac": "{pid, select, none {iPod izmanto {by}, tāpēc tas netika izgrūsts. Aizveriet to vai brīdi pagaidiet un mēģiniet vēlreiz.} other {iPod izmanto {by} (PID {pid}), tāpēc tas netika izgrūsts. Aizveriet to vai brīdi pagaidiet un mēģiniet vēlreiz.}}",
   "windows": "{pid, select, none {iPod izmanto {by}, tāpēc tas netika droši noņemts. Aizveriet to vai brīdi pagaidiet un mēģiniet vēlreiz.} other {iPod izmanto {by} (PID {pid}), tāpēc tas netika droši noņemts. Aizveriet to vai brīdi pagaidiet un mēģiniet vēlreiz.}}"
  },
  "busyUnknown": {
   "mac": "Kaut kas izmanto iPod, tāpēc tas netika izgrūsts. Aizveriet visus tā logus, brīdi pagaidiet un mēģiniet vēlreiz.",
   "windows": "Kaut kas izmanto iPod, tāpēc tas netika droši noņemts. Aizveriet visus tā logus, brīdi pagaidiet un mēģiniet vēlreiz."
  },
  "failed": {
   "mac": "iPod neizdevās izgrūst: {error}",
   "windows": "iPod neizdevās droši noņemt: {error}"
  }
 },
 "digitGroup": "1234 12 345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel vajag Windows formātu (FAT32). Pāreja uz to izdzēš visu iPod ierīcē; kad RockWheel būs instalēts, sinhronizācija ar iTunes atgriezīs jūsu mūziku.",
  "linux": "RockWheel vajag Windows formātu (FAT32). Pāreja uz to izdzēš visu iPod ierīcē; kad RockWheel būs instalēts, sinhronizācija ar Finder Mac datorā vai iTunes datorā PC atgriezīs jūsu mūziku."
 },
 "misplacedHead": "Šī iPod mūzikas sējums nav tur, kur iPod classic to vajag",
 "misplacedText": "RockWheel startējas tikai no vietas, kur Apple novieto sējumu. Tā atkārtota formatēšana tur izdzēš visu iPod ierīcē.",
 "diskModeHead": "Vispirms palaidiet iPod Apple diska režīmā",
 "diskModeText": "Izslēdziet iPod (turiet Play). Ieslēdziet to un uzreiz turiet nospiestu vidējo pogu un Play, līdz parādās diska režīma ekrāns. Tad pievienojiet to.",
 "unfinishedHead": "iPod pāreja uz Windows formātu netika pabeigta",
 "unfinishedText": "RockWheel var to izdarīt vēlreiz; tas izdzēš iPod. Neformatējiet to sistēmā Windows.",
 "versionAsk": {
  "head": "RockWheel nevarēja nolasīt, kāda Apple programmatūra ir šajā iPod",
  "text": "Atveriet iPod ierīcē Iestatījumi › Par iPod. Rindā Versija jābūt {needs}.",
  "yes": "Tur rakstīts {needs}"
 },
 "bootloaderReplace": "RockWheel sāknēšanas ielādētājs aizstāj Rockbox ielādētāju: tas startējas klusi, un Hold palaiž Apple programmatūru.",
 "bootloaderReplaceLater": "Rockbox sāknēšanas ielādētājs, ja tas ir iPod, paliek, līdz pēc failu kopēšanas izvēlaties “Pārinstalēt sāknēšanas ielādētāju…”. RockWheel ielādētājs startējas klusi, un Hold palaiž Apple programmatūru.",
 "reinstall": {
  "button": "Pārinstalēt sāknēšanas ielādētāju…"
 },
 "remove": {
  "button": "Noņemt RockWheel…",
  "head": "Vai noņemt RockWheel no šī iPod?",
  "text": {
   "mac": "iPod atkal palaidīs Apple programmatūru. Jūsu mūzika paliek. Paliek arī RockWheel mape: ja vēlaties, izdzēsiet to programmā Finder.",
   "windows": "iPod atkal palaidīs Apple programmatūru. Jūsu mūzika paliek. Paliek arī RockWheel mape: ja vēlaties, izdzēsiet to failu pārlūkā.",
   "linux": "iPod atkal palaidīs Apple programmatūru. Jūsu mūzika paliek. Paliek arī RockWheel mape: ja vēlaties, izdzēsiet to failu pārvaldniekā."
  },
  "go": "Noņemt",
  "done": "RockWheel ir noņemts",
  "doneText": "No šī brīža iPod palaiž Apple programmatūru. Jūsu mūzika joprojām ir tajā."
 },
 "dfu": {
  "head": "Pārslēdziet iPod atjaunināšanas režīmā",
  "why": "RockWheel sāknēšanas ielādētājs nonāk paša iPod atmiņā blakus Apple programmatūrai.",
  "whyRemove": "RockWheel sāknēšanas ielādētājs tiek izņemts no paša iPod atmiņas, un Apple programmatūra startējas kā iepriekš.",
  "steps": [
   "Neatvienojiet iPod.",
   "Ieslēdziet slēdzi Hold un tad izslēdziet.",
   "Nospiediet un turiet Menu un vidējo pogu. Pēc aptuveni 6 sekundēm iPod restartējas.",
   "Turiet vēl aptuveni 8 sekundes, līdz ekrāns paliek melns. Tad atlaidiet."
  ],
  "waiting": "Gaida iPod atjaunināšanas režīmā…",
  "release": "Atlaidiet pogas.",
  "sending": "Sūta RockWheel sāknēšanas ielādētāju",
  "sendingRemove": "Izņem RockWheel sāknēšanas ielādētāju",
  "listen": "Jūs dzirdēsiet īsu augstu pīkstienu, tad divus pīkstienus, zemu un augstu, un iPod restartēsies.",
  "restarting": "iPod restartējas",
  "done": "RockWheel sāknēšanas ielādētājs ir instalēts",
  "linuxAsk": "Sistēma vienreiz prasīs jūsu paroli, lai RockWheel varētu izmantot iPod atjaunināšanas režīmu, līdz šis dators tiks restartēts.",
  "refused": "iPod nepieņēma sāknēšanas ielādētāju un startējas kā iepriekš. Vai dzirdējāt vienu zemu toni vai divus?",
  "oneTone": "Viens tonis",
  "twoTones": "Divi toņi",
  "refusedOne": "Nekas netika mainīts. Turiet Menu un vidējo pogu, līdz iPod restartējas, tad mēģiniet vēlreiz.",
  "refusedTwo": "iPod atmiņā tam nav vietas. Nosūtiet žurnālus; nekas netika mainīts.",
  "outcomes": {
   "taken_over": {
    "mac": "Jūsu Mac pārņēma iPod pirmais. Brīdi pēc tam, kad iPod ieiet atjaunināšanas režīmā, macOS ielādē tajā Apple atkopšanu, un tad RockWheel to nevar izmantot. Nekas netika mainīts. Turiet Menu un vidējo pogu, līdz iPod restartējas, tad mēģiniet vēlreiz.",
    "windows": "Jūsu PC pārņēma iPod pirmais. Brīdi pēc tam, kad iPod ieiet atjaunināšanas režīmā, Windows ielādē tajā Apple atkopšanu, un tad RockWheel to nevar izmantot. Nekas netika mainīts. Turiet Menu un vidējo pogu, līdz iPod restartējas, tad mēģiniet vēlreiz."
   },
   "not_sent": "Sāknēšanas ielādētājs nenonāca līdz iPod. Nekas netika mainīts. Turiet Menu un vidējo pogu, līdz iPod restartējas, tad mēģiniet vēlreiz.",
   "damaged": "iPod startēšanas atmiņa var būt bojāta. Atjaunojiet to programmā Finder vai iTunes: tas to izdzēš. Jūsu mūzika atgriezīsies ar sinhronizāciju.",
   "no_return": "iPod nav atgriezies. Ja tā ekrānā redzams RockWheel, sāknēšanas ielādētājs ir instalēts: izvēlieties tajā Sinhronizēt vai iestatiet Iestatījumi › Savienojumi › USB uz Sinhronizēt.",
   "no_device": "iPod neparādījās atjaunināšanas režīmā. Mēģiniet darbības vēlreiz.",
   "driver_missing": "Sistēmā Windows nav draivera iPod atjaunināšanas režīmam. Instalējiet iTunes no Apple vietnes, tad mēģiniet vēlreiz.",
   "permission": "RockWheel netika atļauts izmantot iPod atjaunināšanas režīmu.",
   "several_devices": "Atjaunināšanas režīmā ir vairāk nekā viena ierīce. Atstājiet pievienotu tikai šo iPod, tad mēģiniet vēlreiz.",
   "other_ipod": "Bija pievienots cits iPod, tāpēc nekas netika nosūtīts. Atstājiet pievienotu tikai šo iPod, tad mēģiniet vēlreiz.",
   "wrong_image": "Šo failu sāknēšanas ielādētājs nav tas, ko sūta šis RockWheel. Nekas netika mainīts."
  }
 }
});
