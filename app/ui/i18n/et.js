// RockWheel's window in et: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("et", {
 "checkButton": "Kontrolli iPodi",
 "checking": "Kontrollin…",
 "fromFolder": "Paigalda kaustast…",
 "footChecks": "Avamisel otsib uusi versioone",
 "about": "Teave",
 "sendLogs": "Saada logid…",
 "showIn": {
  "mac": "Näita Finderis",
  "windows": "Näita Failihalduris",
  "linux": "Näita kaustas"
 },
 "download": "Allalaadimine {mb} MB",
 "searching": "Otsin sinu iPodi…",
 "connectHead": "Ühenda oma iPod",
 "connectText": {
  "mac": "Ühenda see kaabliga. Originaalpüsivaraga peaks see ilmuma Finderisse; kui ei ilmu, luba esmalt Finderis selle kasutamine kettana.",
  "windows": "Ühenda see kaabliga. Originaalpüsivaraga peaks see ilmuma Failihaldurisse; kui ei ilmu, lülita esmalt iTunesis sisse „Luba kettakasutus”.",
  "linux": "Ühenda see kaabliga. Algse püsivaraga peaks see failihalduris nähtavale tulema; kui ei tule, luba esmalt selle kasutamine kettana Macis Finderis või arvutis iTunesis."
 },
 "moreHead": "Ühendatud on rohkem kui üks iPod",
 "moreText": "{n, plural, one {Ühendatud on # iPod. Jäta ühendatuks ainult see, millele paigaldad.} other {Ühendatud on # iPodi. Jäta ühendatuks ainult see, millele paigaldad.}}",
 "macHead": {
  "mac": "See iPod on vormindatud Maci jaoks",
  "windows": "See iPod pole vormindatud Windowsi jaoks"
 },
 "macText": {
  "mac": "RockWheel vajab Windowsi vormingut (FAT32). Vahetus kustutab iPodist kõik; kui RockWheel on paigaldatud, toob sünkroonimine Finderiga su muusika tagasi.",
  "windows": "RockWheel vajab Windowsi vormingut (FAT32). Taasta iPod iTunesis selles arvutis: nii saab see FAT32 vormingu ja kustutatakse. Sünkrooni see esmalt, seejärel paigalda RockWheel.",
  "linux": "RockWheel vajab Windowsi vormingut (FAT32) ja Linuxis ei saa see rakendus vormingut veel muuta. Taasta iPod Windowsi arvutis iTunesis (see vormindab selle FAT32-ks ja kustutab), või muuda vormingut RockWheeliga Macis. Seejärel paigalda RockWheel."
 },
 "eraseHint": "Midagi ei kustutata enne, kui sisestad järgmisel ekraanil ERASE.",
 "erase": {
  "head": "Kas kustutada see iPod RockWheeli jaoks?",
  "text": "{name, select, none {iPodi vahetamine Windowsi vormingusse (FAT32) kustutab sellelt kõik: muusika, fotod, taskuhäälingud ja kõik failid, mida sa sellel hoiad.} other {Seadme „{name}” vahetamine Windowsi vormingusse (FAT32) kustutab sellelt kõik: muusika, fotod, taskuhäälingud ja kõik failid, mida sa sellel hoiad.}}",
  "steps": {
   "mac": [
    "Sünkrooni see kõigepealt Finderiga: ainult nii jõuavad viimasest sünkroonimisest saadik tehtud kuulamised ja hinnangud sinu Maci.",
    "Kui RockWheel on paigaldatud, sünkrooni see uuesti: muusika tuleb Macist tagasi. Fotod ja failid, mis on ainult iPodis, ei tule."
   ],
   "windows": [
    "Sünkrooni see esmalt iTunesiga: viimasest sünkroonimisest saadik esitused ja hinnangud jõuavad PC-sse ainult nii.",
    "Kui RockWheel on paigaldatud, sünkrooni see uuesti: muusika tuleb PC-st tagasi. Fotod ja failid, mis on ainult iPodis, ei tule."
   ],
   "linux": [
    "Sünkrooni see esmalt Finderi või iTunesiga arvutis, millega see sünkroonib: viimasest sünkroonimisest saadik esitused ja hinnangud jõuavad sinna arvutisse ainult nii.",
    "Kui RockWheel on paigaldatud, sünkrooni see seal uuesti: muusika tuleb tagasi. Fotod ja failid, mis on ainult iPodis, ei tule."
   ]
  },
  "stays": "{model, select, photo {Apple'i tarkvara jääb iPod photo-sse RockWheeli kõrvale.} classic {Apple'i tarkvara jääb iPod classicusse RockWheeli kõrvale.} other {Apple'i tarkvara jääb iPod Video-sse RockWheeli kõrvale.}}",
  "label": "Kinnitamiseks sisesta ERASE",
  "note": {
   "mac": "macOS küsib parooli enne, kui midagi kustutatakse. Hoia iPod ühendatud, kuni RockWheel ütleb, et on valmis.",
   "windows": "Windows küsib luba enne, kui midagi kustutatakse. Hoia iPod ühendatud, kuni RockWheel ütleb, et on valmis.",
   "linux": "Süsteem küsib parooli enne, kui midagi kustutatakse. Hoia iPod ühendatud, kuni RockWheel ütleb, et on valmis."
  },
  "cancel": "Tühista",
  "button": "Kustuta ja paigalda"
 },
 "noVolumeHead": "iPodi muusikaketast pole",
 "noVolumeText": {
  "mac": "Mac näeb iPodi, kuid pole selle muusikaketast ühendanud. Oota hetk või ühenda see lahti ja uuesti. Kui see ikka ei ilmu, näiteks pärast lõpetamata kustutamist, taasta iPod Finderis: vali see ja klõpsa Taasta iPod.",
  "windows": "Windows näeb iPodi, kuid pole andnud sellele draivitähte. Võib-olla on see vormindatud Maci jaoks: „Kontrolli iPodi” ütleb seda.",
  "linux": "Linux näeb iPodi, kuid pole selle muusikaköidet haakinud. Ava iPod failihalduris või ühenda see lahti ja uuesti."
 },
 "cantReadText": {
  "mac": "RockWheelil ei lubatud iPodi lugeda. Luba see: Süsteemiseaded › Privaatsus ja turvalisus › Failid ja kaustad › Eemaldatavad kettad.",
  "windows": "RockWheel ei saanud iPodi draivi lugeda.",
  "linux": "RockWheel ei saanud iPodi draivi lugeda."
 },
 "classicRemountText": {
  "mac": "iPodi muusikaköide on haagitud nii, et RockWheel ei saa seda kasutada. RockWheel haagib selle uuesti, kui alustad.",
  "windows": "iPodi muusikaköide on haagitud nii, et RockWheel ei saa seda kasutada. RockWheel haagib selle uuesti, kui alustad.",
  "linux": "iPodi muusikaköide on haagitud nii, et RockWheel ei saa seda kasutada. RockWheel haagib selle uuesti, kui alustad; Linux võib küsida su parooli."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} vaba}}",
 "gb": "{n} GB",
 "noDevice": "iPodi pole",
 "onYourIpod": "Sinu iPodis",
 "latest": "Uusim",
 "available": "Saadaval",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Ainult originaalpüsivara",
 "kindDev": "Arendusversioon",
 "kindUnfinished": "Uuendus pole lõpetatud",
 "kindOther": "Püsivara teisele mängijale ({target})",
 "noRockWheel": "Puudub",
 "versionUnknown": "Teadmata",
 "latestUnknown": "—",
 "latestOffline": "Ei saanud kontrollida",
 "latestChecking": "Kontrollin…",
 "noRelease": {
  "offline": "See arvuti pole internetiga ühendatud, seega ei saa RockWheeli alla laadida. Kontrolli internetiühendust ja proovi uuesti.",
  "unreachable": "GitHubiga ei saanud ühendust, seega ei saa RockWheeli alla laadida. Kontrolli internetiühendust ja proovi uuesti.",
  "answered": "GitHub vastas veaga (HTTP {status}), seega ei saa RockWheeli alla laadida. Proovi hiljem uuesti."
 },
 "offers": {
  "install": "RockWheel {to} on võimalik paigaldada. Sinu muusika jääb iPodi, ka originaalpüsivara jääb alles.",
  "rockbox": "Rockbox. Selle seaded säilitataks kaustas nimega .rockbox-old.",
  "update": "Uuendus {from} → {to} on saadaval. Sinu seaded, muusikakogu ja esitusloendurid jäävad samaks.",
  "up_to_date": "iPodis on uusim väljalase, {version}.",
  "newer": "{version} on uuem kui uusim väljalase, {latest}.",
  "development_build": "Arendusversioon: sellele ei pakuta iseenesest ühtegi väljalaset.",
  "unknown_version": "RockWheel, kuid selle versiooni ei saa lugeda.",
  "no_release": "",
  "not_supported": "Seda iPodi ei toetata: RockWheel töötab iPod Videol (5. ja 5,5. põlvkond) ja iPod photol.",
  "no_build": "Uusimas väljalaskes {version} pole RockWheeli selle iPodi jaoks.",
  "finish": "Uuendus versioonile {to} jäi lõpetamata. Seni käivitab iPod oma eelmise versiooni."
 },
 "go": {
  "install": "Paigalda RockWheel {to}",
  "update": "Uuenda versioonile {to}",
  "reinstall": "Paigalda {version} uuesti",
  "finish": "Lõpeta uuendus versioonile {to}",
  "erase": "Kustuta ja paigalda RockWheel…",
  "remount": "Haagi uuesti ja jätka"
 },
 "passwordNote": {
  "mac": "macOS küsib iPodi ketta lugemiseks sinu parooli. „Kontrolli iPodi” ei kirjuta midagi.",
  "windows": "Windows küsib iPodi ketta lugemiseks sinu luba. „Kontrolli iPodi” ei kirjuta midagi.",
  "linux": "Süsteem küsib iPodi ketta avamiseks sinu parooli. „Kontrolli iPodi” ei kirjuta midagi."
 },
 "goNote": {
  "mac": "macOS küsib iPodi ketta kontrollimiseks ühe korra sinu parooli.",
  "windows": "Windows küsib iPodi ketta kontrollimiseks ühe korra sinu luba.",
  "linux": "Süsteem küsib iPodi ketta avamiseks sinu parooli."
 },
 "cancelledNote": {
  "mac": "Tühistatud. Midagi ei muudetud.",
  "windows": "Tühistatud. Midagi ei muudetud.",
  "linux": "Tühistatud. Midagi ei muudetud. Kui sa pole sellele kontole veel parooli määranud, nagu uues Steam Deckis, ava Konsole ja sisesta passwd."
 },
 "resultHead": "Kontrolli tulemused",
 "resultRaw": "Täielik aruanne",
 "cancelled": {
  "mac": "Kontroll tühistati. Midagi ei loetud.",
  "windows": "Kontroll tühistati. Midagi ei loetud.",
  "linux": "Kontroll tühistati. Midagi ei loetud. Kui sa pole sellele kontole veel parooli määranud, nagu uues Steam Deckis, ava Konsole ja sisesta passwd."
 },
 "failed": "Kontroll nurjus: {error}",
 "rows": {
  "model": "Mudel",
  "format": "Vorming",
  "bootloader": "Alglaadur",
  "partition": "Püsivara partitsioon",
  "sector": "Sektori suurus",
  "osos": "Püsivara põhitõmmis",
  "next": "Järgmine tõmmis",
  "gap": "Ruum alglaaduri järel",
  "maxBoot": "Suurim kohale mahtuv alglaadur",
  "method": "Loetud läbi",
  "patcherError": "ipodpatcher",
  "directError": "Otselugemine",
  "refused": "Keeldutud"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Teine iPod (mudel {number})",
 "formatWin": "Windows (FAT32), „winpod”",
 "formatMac": "Mac (HFS+), „macpod”",
 "bootloaderYes": "{name, select, none {Paigaldatud, {n, plural, one {# bait} other {# baiti}}} other {Paigaldatud, {n, plural, one {# bait} other {# baiti}} ({name})}}",
 "bootloaderNo": "Pole paigaldatud",
 "bootloaderUnknown": "Teadmata: ketast ei saanud lugeda",
 "bytes": "{n, plural, one {# bait} other {# baiti}}",
 "osos": "kohal {offset}, pikkus {length}, alglaadur kohal +{entry}",
 "methods": {
  "authopen": "macOS-i authopen",
  "direct": "otselugemine",
  "helper": "abiprogramm",
  "classic": "iPodi enda failid"
 },
 "run": {
  "headUpdate": "Uuendan versioonile {version}",
  "headFinish": "Lõpetan uuendust versioonile {version}",
  "headFolder": "Paigaldan kaustast",
  "sub": "Hoia iPod ühendatuna.",
  "files": {
   "now": "Laadin alla versiooni {version}",
   "nowFolder": "Kontrollin faile",
   "done": "Alla laaditud ja kontrollitud",
   "doneFolder": "Failid kontrollitud"
  },
  "ipod": {
   "now": "Kontrollin iPodi",
   "nowNote": {
    "mac": "macOS küsib sinu parooli",
    "windows": "Windows küsib luba",
    "linux": "Süsteem küsib sinu parooli"
   },
   "done": "iPod kontrollitud",
   "doneNote": "{model, select, photo {iPod photo, valmis uuenduseks} classic {iPod classic, valmis uuenduseks} other {iPod Video, valmis uuenduseks}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, valmis RockWheeli jaoks} classic {iPod classic, valmis RockWheeli jaoks} other {iPod Video, valmis RockWheeli jaoks}}"
  },
  "erase": {
   "now": "iPodi kustutamine ja Windowsi jaoks vormindamine",
   "nowNote": "Ära ühenda iPodi lahti",
   "done": "Kustutatud ja Windowsi jaoks vormindatud",
   "checked": "{model, select, photo {iPod photo, vormindatud Maci jaoks} classic {iPod classic, valmis vormindamiseks} other {iPod Video, vormindatud Maci jaoks}}"
  },
  "prepare": {
   "now": "Valmistan iPodi RockWheeli käivitamiseks ette",
   "nowNote": {
    "mac": "",
    "windows": "Windows küsib uuesti luba"
   },
   "done": "iPod on valmis RockWheeli käivitama",
   "doneNote": "Ka iPodi oma püsivara jääb alles"
  },
  "copy": "Kopeerin RockWheeli {version}",
  "check": "Kontrollin koopiat",
  "eject": {
   "mac": "Väljastan",
   "windows": "Eemaldan turvaliselt"
  },
  "filesOf": "{total, plural, one {{done} / # fail} other {{done} / # faili}}",
  "mbOf": "{done} / {total} MB",
  "stop": "Peata",
  "stopping": "Peatan pärast seda faili…"
 },
 "done": {
  "head": "RockWheel {version} on sinu iPodis",
  "ejected": {
   "mac": "iPod on väljastatud.",
   "windows": "iPod on turvaliselt eemaldatud."
  },
  "next": "Ühenda iPod lahti. See taaskäivitub ise versiooniga {version}.",
  "firstSteps": {
   "mac": [
    "Ühenda iPod lahti. Kui see ise ei taaskäivitu, hoia all nuppe Menu ja keskmist nuppu, kuni see taaskäivitub.",
    "Ühenda see uuesti. See ilmub Finderisse iPodina: sünkrooni oma muusika sealt. Ära vali Finderis Taasta: see kustutab iPodi ja eemaldab RockWheeli.",
    "Ühenda see lahti. Muusikakogu laaditakse edenemisriba ajal."
   ],
   "windows": [
    "Ühenda iPod lahti. Kui see ise ei taaskäivitu, hoia all nuppe Menu ja keskmist nuppu, kuni see taaskäivitub.",
    "Ühenda see uuesti. See ilmub iTunesisse iPodina: sünkrooni oma muusika sealt. Ära vali iTunesis Taasta: see kustutab iPodi ja eemaldab RockWheeli.",
    "Ühenda see lahti. Muusikakogu laaditakse edenemisriba ajal."
   ],
   "linux": [
    "Ühenda iPod lahti. Kui see ise ei taaskäivitu, hoia all nuppe Menu ja keskmist nuppu, kuni see taaskäivitub.",
    "Ühenda see uuesti. Sünkrooni oma muusika Macis Finderiga või arvutis iTunesiga või kopeeri lood sellele failihalduris: iPod lisab need oma kogusse. Ära taasta seda: see kustutab iPodi ja eemaldab RockWheeli.",
    "Ühenda see lahti. Muusikakogu laaditakse edenemisriba ajal."
   ]
  },
  "convertedStep": "Ühenda see uuesti. See ilmub Finderisse iPodina: sünkrooni see seal ja su muusika tuleb Macist tagasi. Ära vali Finderis Taasta: see kustutab iPodi ja eemaldab RockWheeli.",
  "firstNote": "{model, select, photo {Originaalpüsivara käivitamiseks lülita käivitamise ajal sisse Hold-lüliti.} classic {Apple'i tarkvara käivitamiseks lülita käivitamise ajal sisse Hold-lüliti.} other {Originaalpüsivara käivitamiseks, näiteks video jaoks, lülita käivitamise ajal sisse Hold-lüliti.}}",
  "rewritten": "{n, plural, one {# fail kirjutati kaks korda: esimene koopia ei lugenud samamoodi.} other {# faili kirjutati kaks korda: esimene koopia ei lugenud samamoodi.}}",
  "gamesMissing": "Nendes failides pole lisamänge, seega jäeti mängud nii, nagu need olid.",
  "button": "Valmis",
  "classicNote": {
   "mac": "Ära vali Finderis Uuenda ega Taasta: uuendamine eemaldab RockWheeli alglaaduri ja taastamine kustutab iPodi.",
   "windows": "Ära vali iTunesis Uuenda ega Taasta: uuendamine eemaldab RockWheeli alglaaduri ja taastamine kustutab iPodi.",
   "linux": "Ära vali Finderis ega iTunesis Uuenda ega Taasta: uuendamine eemaldab RockWheeli alglaaduri ja taastamine kustutab iPodi."
  },
  "bootloaderOffered": "Selle iPodi alglaadur ei pruugi veel olla RockWheeli oma: „Paigalda alglaadur uuesti…” paneb selle sinna iPodi uuendusrežiimi kaudu.",
  "bootloaderIfApple": "Ühenda iPod lahti. Selle failid on uuendatud. Kui see käivitab seejärel Apple'i tarkvara, paneb „Paigalda alglaadur uuesti…” RockWheeli alglaaduri sinna.",
  "rockboxBootloaderStays": "Ühenda iPod lahti. Selle failid on uuendatud ja Rockboxi alglaadur, kui see on olemas, käivitab need. „Paigalda alglaadur uuesti…” asendab selle RockWheeli omaga, mis pannakse sinna ka siis, kui hoopis käivitub Apple'i tarkvara.",
  "descriptionUnread": {
   "mac": "Finder näitab seda iPodi 120 GB mudelina: RockWheel ei saanud seekord lugeda, kuidas iPod ennast kirjeldab. Selle parandamiseks ühenda iPod uuesti Apple'i kettarežiimis ja käivita RockWheel.",
   "windows": "iTunes näitab seda iPodi 120 GB mudelina: RockWheel ei saanud seekord lugeda, kuidas iPod ennast kirjeldab. Selle parandamiseks ühenda iPod uuesti Apple'i kettarežiimis, käivita RockWheel ja luba see, kui Windows küsib.",
   "linux": "Finder ja iTunes näitavad seda iPodi 120 GB mudelina: RockWheel ei saanud seekord lugeda, kuidas iPod ennast kirjeldab. Selle parandamiseks ühenda iPod uuesti Apple'i kettarežiimis, käivita RockWheel ja sisesta parool, kui seda küsitakse."
  },
  "descriptionUnsaved": {
   "mac": "Finder näitab seda iPodi 120 GB mudelina: RockWheel ei saanud salvestada, kuidas iPod ennast kirjeldab.",
   "windows": "iTunes näitab seda iPodi 120 GB mudelina: RockWheel ei saanud salvestada, kuidas iPod ennast kirjeldab.",
   "linux": "Finder ja iTunes näitavad seda iPodi 120 GB mudelina: RockWheel ei saanud salvestada, kuidas iPod ennast kirjeldab."
  }
 },
 "errors": {
  "no_room": {
   "head": "iPod vajab veel {short_mb} MB vaba ruumi",
   "text": {
    "mac": "Vabasta veidi ruumi (eemalda Finderis mõned albumid) ja proovi uuesti. iPodis ei muudetud midagi.",
    "windows": "Vabasta veidi ruumi (eemalda iTunesis mõned albumid) ja proovi uuesti. iPodis ei muudetud midagi.",
    "linux": "Vabasta ruumi (eemalda iPodilt veidi muusikat) ja proovi uuesti. iPodil ei muudetud midagi."
   }
  },
  "download": {
   "head": "RockWheeli ei saanud alla laadida",
   "text": "Kontrolli internetiühendust ja vajuta Jätka."
  },
  "damaged": {
   "head": "Allalaaditu on rikutud",
   "text": "Selle kontrollsummad ei klapi, seega ei kopeeritud midagi. Proovi hiljem uuesti."
  },
  "unknown_bootloader": {
   "head": "Alglaadur pole oodatud",
   "text": "Väljalaske alglaadur pole selline, mida see rakendus tunneb. Midagi ei kopeeritud."
  },
  "missing": {
   "head": "Selles kaustas pole RockWheeli selle iPodi jaoks",
   "text": "Vali RockWheeli väljalaske kaust või ehituskaust, milles on rockbox.zip."
  },
  "no_build": {
   "head": "Selles väljalaskes pole RockWheeli selle iPodi jaoks",
   "text": "Paigalda kaustast, kus on RockWheel selle iPodi jaoks, või oota väljalaset, kus see on. Midagi ei muudetud."
  },
  "archive": {
   "head": "Faile ei saa lugeda",
   "text": "Püsivara arhiiv on rikutud või pole RockWheel selle iPodi jaoks. Midagi ei kopeeritud."
  },
  "files": {
   "head": "Faile ei saa lugeda",
   "text": "Kopeeri aruanne probleemist teatamiseks."
  },
  "no_ipod": {
   "head": "iPod pole ühendatud",
   "text": "Ühenda see ja vajuta Jätka."
  },
  "no_volume": {
   "head": "iPodi muusikaketast pole",
   "text": "Oota hetk või ühenda iPod lahti ja uuesti, seejärel vajuta Jätka."
  },
  "more_than_one": {
   "head": "Ühendatud on rohkem kui üks iPod",
   "text": "Jäta ühendatuks ainult see, millele paigaldad."
  },
  "mac_formatted": {
   "head": {
    "mac": "See iPod on vormindatud Maci jaoks",
    "windows": "See iPod pole vormindatud Windowsi jaoks"
   },
   "text": {
    "mac": "RockWheel vajab Windowsi vormingut (FAT32). Mine tagasi ja vali selle vahetamiseks Kustuta ja paigalda RockWheel… Midagi ei muudetud.",
    "windows": "RockWheel vajab Windowsi vormingut (FAT32). Taasta iPod iTunesis selles arvutis: nii saab see FAT32 vormingu ja kustutatakse. Midagi ei muudetud.",
    "linux": "RockWheel vajab Windowsi vormingut (FAT32) ja Linuxis ei saa see rakendus vormingut veel muuta. Taasta iPod Windowsi arvutis iTunesis või muuda vormingut RockWheeliga Macis. Midagi ei muudetud."
   }
  },
  "erase_failed": {
   "head": "iPodi ei saanud kustutada",
   "text": "Uus vorming ei jäänud püsima: iPod on nagu enne, Maci jaoks vormindatud ja sinu muusikaga. Ühenda see uuesti ja proovi uuesti."
  },
  "erase_half": {
   "head": "iPod jäi pooleldi kustutatuks",
   "text": "Selle kettal pole nüüd kumbagi vormingut tervena. Taasta see Finderis: vali iPod ja klõpsa Taasta iPod, siis saab see tagasi Apple'i tarkvara ja Maci vormingu. Seejärel käivita RockWheel uuesti. Kui Finder iPodi ei näe, pane see kõigepealt kettarežiimi: hoia Menu ja Select all, kuni see taaskäivitub, siis Select ja Play."
  },
  "format_failed": {
   "head": "iPodi ei saanud vormindada",
   "text": "See on kustutatud ja selle uut muusikaköidet ei saanud kirjutada. Taasta see Finderis: vali iPod ja klõpsa Taasta iPod. Seejärel käivita RockWheel uuesti."
  },
  "erase_not_seen": {
   "head": "Mac pole iPodi uut vormingut näinud",
   "text": "iPod on kustutatud ja Windowsi jaoks vormindatud ning Apple'i tarkvara käivitub sellel endiselt. Ühenda see lahti, ühenda uuesti ja käivita RockWheel: paigaldus jätkub sealt. Kui RockWheel on paigaldatud, sünkrooni iPod Finderiga, et muusika tagasi saada."
  },
  "convert_refused": {
   "head": "RockWheel ei saa selle iPodi vormingut vahetada",
   "text": "Selle ketas pole jaotatud nii, nagu RockWheel iPod Videolt, photolt või classicult ootab, seega midagi ei kustutatud. Kopeeri aruanne issue jaoks."
  },
  "not_supported": {
   "head": "Seda iPodi ei toetata",
   "text": "RockWheel töötab iPod Videol (5. ja 5,5. põlvkond), iPod photol ja iPod classicul. Midagi ei muudetud."
  },
  "not_supported_layout": {
   "head": "Seda iPodi ei toetata",
   "text": {
    "mac": "RockWheel töötab iPod Videol (5. ja 5,5. põlvkond) ja iPod photol ning selle iPodi ketas pole korraldatud nagu nende oma. Kui see on üks neist, taasta see Finderis (see kustutab selle) ja paigalda siis RockWheel. Midagi ei muudetud.",
    "windows": "RockWheel töötab iPod Videol (5. ja 5,5. põlvkond) ja iPod photol ning selle iPodi ketas pole korraldatud nagu nende oma. Kui see on üks neist, taasta see iTunesis või Apple Devicesis (see kustutab selle) ja paigalda siis RockWheel. Midagi ei muudetud.",
    "linux": "RockWheel töötab iPod Videol (5. ja 5,5. põlvkond) ja iPod photol ning selle iPodi ketas pole jaotatud nagu nende oma. Kui see on üks neist, taasta see Macis Finderis või arvutis iTunesis (see kustutab selle) ja paigalda siis RockWheel. Midagi ei muudetud."
   }
  },
  "old_firmware": {
   "head": "See iPod vajab enne Apple'i uusimat tarkvara",
   "text": {
    "mac": "Selles on Apple'i tarkvara {has}, RockWheel vajab {needs}. Vali iPod Finderis ja klõpsa Uuenda, mitte Taasta: uuendamine jätab muusika alles. Siis käivita RockWheel uuesti. Midagi ei muudetud.",
    "windows": "Selles on Apple'i tarkvara {has}, RockWheel vajab {needs}. Vali iPod iTunesis ja klõpsa Uuenda, mitte Taasta: uuendamine jätab muusika alles. Siis käivita RockWheel uuesti. Midagi ei muudetud.",
    "linux": "Selles on Apple'i tarkvara {has}, RockWheel vajab {needs}. Vali iPod Macis Finderis või arvutis iTunesis ja klõpsa Uuenda, mitte Taasta: uuendamine jätab muusika alles. Siis käivita RockWheel uuesti. Midagi ei muudetud."
   },
   "classicWhy": "Uuenda seda enne RockWheeli paigaldamist: hilisem uuendamine eemaldab RockWheeli alglaaduri."
  },
  "unreadable": {
   "head": "iPodi ei saa lugeda",
   "text": "Ühenda see uuesti ja vajuta Jätka."
  },
  "not_allowed": {
   "head": "Parooli ei aktsepteeritud",
   "text": {
    "mac": "iPodi ketta lugemiseks ja ettevalmistamiseks on vaja administraatori parooli. Midagi ei muudetud.",
    "windows": "iPodi ketta lugemiseks ja ettevalmistamiseks on vaja administraatori parooli. Midagi ei muudetud.",
    "linux": "iPodi ketta lugemiseks ja ettevalmistamiseks on vaja administraatori parooli. Midagi ei muudetud. Kui sa pole sellele kontole veel parooli määranud, nagu uues Steam Deckis, ava Konsole ja sisesta passwd."
   }
  },
  "no_password": {
   "head": "Süsteem ei saanud sinu parooli küsida",
   "text": "iPodi ketta avamiseks on vaja sinu parooli. Steam Deckis määra see kõigepealt: ava Konsole ja sisesta passwd. Seejärel proovi uuesti. Midagi ei muudetud."
  },
  "no_udisks": {
   "head": "RockWheel vajab udisks2-te",
   "text": "See leiab ja avab iPodi udisks2 kaudu, mis selles arvutis ei tööta. Paigalda oma süsteemi pakett udisks2 või paigalda RockWheel terminalis skriptiga."
  },
  "no_bootloader_file": {
   "head": "Need failid ei saa uut iPodi ette valmistada",
   "text": "Esmapaigaldus vajab väljalaske alglaadurit selle iPodi jaoks. Vali väljalaske kaust või paigalda uusim väljalase. Midagi ei muudetud."
  },
  "prepare_refused": {
   "head": "iPodi ei saa ette valmistada",
   "text": "Selle püsivara pole paigutatud nii, nagu oodati. Kopeeri aruanne probleemist teatamiseks. Midagi ei muudetud."
  },
  "restore_ipod": {
   "head": "RockWheeli ei saa selle iPodi püsivarale paigaldada",
   "text": {
    "mac": "Selle püsivara partitsioon on korraldatud nii, et paigaldaja ei saa seda turvaliselt muuta, seega midagi ei muudetud. iPodi taastamine Finderis korraldab selle uuesti: vali see ja klõpsa Taasta iPod. See kustutab iPodi ja eemaldab muudatused, mida teised rakendused tegid selle Apple'i tarkvaras; sünkrooni seejärel oma muusika uuesti. Siis paigalda RockWheel.",
    "windows": "Selle püsivara partitsioon on korraldatud nii, et paigaldaja ei saa seda turvaliselt muuta, seega midagi ei muudetud. iPodi taastamine iTunesis või Apple Devicesis korraldab selle uuesti. See kustutab iPodi ja eemaldab muudatused, mida teised rakendused tegid selle Apple'i tarkvaras; sünkrooni seejärel oma muusika uuesti. Siis paigalda RockWheel.",
    "linux": "Selle püsivarapartitsioon on jaotatud viisil, mida paigaldaja ei saa ohutult muuta, seega ei muudetud midagi. iPodi taastamine Macis Finderis või arvutis iTunesis jaotab selle uuesti. See kustutab iPodi ja eemaldab muudatused, mida teised rakendused on Apple'i tarkvarasse teinud; pane muusika hiljem tagasi. Seejärel paigalda RockWheel."
   }
  },
  "cut_short": {
   "head": "Viimane paigaldamine katkes",
   "text": {
    "mac": "Selle arvuti koopia sellest, mida see paigaldamine muutis, on rikutud või puudub, seega ei saa RockWheel seda lõpetada ega tagasi võtta. iPodi püsivara võib olla poolenisti muudetud: taasta iPod Finderis (vali see ja klõpsa Taasta iPod; see kustutab selle) ja paigalda siis RockWheel.",
    "windows": "Selle arvuti koopia sellest, mida see paigaldamine muutis, on rikutud või puudub, seega ei saa RockWheel seda lõpetada ega tagasi võtta. iPodi püsivara võib olla poolenisti muudetud: taasta iPod iTunesis või Apple Devicesis (see kustutab selle) ja paigalda siis RockWheel.",
    "linux": "Selle arvuti koopia sellest, mida see paigaldus muutis, on kahjustatud või puudub, seega ei saa RockWheel seda lõpetada ega tagasi võtta. iPodi püsivara võib olla poolenisti muudetud: taasta iPod Macis Finderis või arvutis iTunesis (see kustutab selle) ja paigalda siis RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel ei saanud varukoopiat säilitada",
   "text": "See säilitab esmalt selles arvutis koopia sellest, mida muudab, ega saanud seda teha. Midagi ei muudetud."
  },
  "backup_room": {
   "head": "Selles arvutis pole varukoopia jaoks ruumi",
   "text": "Enne iPodi muutmist säilitab RockWheel selles arvutis koopia sellest, mida muudab, ja selleks on vaja {short_mb} MB vaba ruumi. Vabasta veidi ruumi ja vajuta Jätka. Midagi ei muudetud."
  },
  "unmount": {
   "head": "iPod on kasutusel",
   "text": "{by, select, none {Sulge kõik iPodis avatud aknad ja vajuta Jätka. Midagi ei muudetud.} other {iPodi kasutab {by}. Sulge see ja vajuta Jätka. Midagi ei muudetud.}}"
  },
  "rolled_back": {
   "head": "iPodi ei saanud ette valmistada",
   "text": "Kirjutatu ei lugenud samamoodi, seega taastas RockWheel iPodi endise oleku. Ühenda see uuesti ja vajuta Jätka, et uuesti proovida."
  },
  "restore_failed": {
   "head": "iPod jäi pooleldi ettevalmistatuks",
   "text": "RockWheel säilitas selles arvutis selle, mida muutis. Ühenda iPod uuesti ja vajuta Jätka: esmalt lõpetab või tühistab see muudatuse. Kui iPod vahepeal ei käivitu, töötab selle kettarežiim endiselt: hoia taaskäivitumise ajal all keskmist nuppu ja Play-nuppu."
  },
  "backup_copy": {
   "head": "RockWheel ei saanud oma varukoopiat säilitada",
   "text": "iPodi varukoopiat ei saanud kopeerida rakenduse enda kausta, seega jäi see sinna, kus aruanne ütleb. Kopeeri aruanne probleemist teatamiseks."
  },
  "fda_refused": {
   "head": "macOS keeldub endiselt iPodi kettast",
   "text": "Täielik kettale juurdepääs on sees, kuid macOS ei lasknud RockWheelil ikkagi iPodi kettani jõuda. Kopeeri aruanne probleemist teatamiseks. Midagi ei muudetud."
  },
  "prepare_failed": {
   "head": "iPodi ei saanud ette valmistada",
   "text": "iPodis ei muudetud midagi. Üksikasjad ütlevad, miks; vajuta Jätka, et uuesti proovida, ja kopeeri aruanne, kui see kordub."
  },
  "check_unknown": {
   "head": "iPodi ketast ei saanud lugeda",
   "text": "Ühenda iPod uuesti ja vajuta Jätka. Midagi ei muudetud."
  },
  "check_failed": {
   "head": "iPodi ei saanud kontrollida",
   "text": "Ühenda iPod uuesti ja vajuta Jätka. Midagi ei muudetud."
  },
  "ipod_changed": {
   "head": "iPod muutus",
   "text": "Ühenda ainult see iPod, millega alustasid, ja proovi siis uuesti."
  },
  "write": {
   "head": "Kopeerimine peatus",
   "text": "Ühenda iPod uuesti ja vajuta Jätka: uuendus jätkub siit. Seni käivitab iPod oma eelmise versiooni."
  },
  "full": {
   "head": "iPod on täis",
   "text": "Vabasta veidi ruumi ja vajuta Jätka. Seni käivitab iPod oma eelmise versiooni."
  },
  "read": {
   "head": "Koopiat ei saanud uuesti lugeda",
   "text": "Ühenda iPod uuesti ja vajuta Jätka, et seda uuesti kontrollida."
  },
  "remount": {
   "head": "Koopiat ei saanud kontrollida",
   "text": "{by, select, none {Sulge kõik iPodis avatud Finderi aknad ja vajuta Jätka.} other {iPodi kasutab {by}. Sulge see ja vajuta Jätka.}}",
   "lost": "iPodi muusikaköide ei haakunud uuesti pärast seda, kui RockWheel selle kontrolliks lahti haakis. Ühenda iPod uuesti ja vajuta Jätka, et koopiat uuesti kontrollida.",
   "otherDisk": "iPodi köide tuli tagasi kettal, mille kohta RockWheel ei saa kinnitada, et see on see iPod, seega sellelt ei loetud midagi. Ühenda ainult see iPod, millega alustasid, ja vajuta Jätka.",
   "busy": "iPodi köide jäi kasutusse, nii et seda ei saanud kontrolliks lahti haakida, ja macOS ei öelnud, mis seda kasutas. Sulge kõik rakendused, mis võivad iPodi kasutada, ja vajuta Jätka."
  },
  "mismatch": {
   "head": "Koopia ei klappinud kaks korda",
   "text": "Fail luges pärast uuesti kirjutamist teisiti. iPodil võib olla kettaprobleem: kopeeri aruanne probleemist teatamiseks, seejärel vajuta Jätka, et veel korra proovida."
  },
  "generic": {
   "head": "Midagi läks valesti",
   "text": "Kopeeri aruanne probleemist teatamiseks."
  },
  "afterErase": "iPod on kustutatud ja nüüd Windowsi vormingus; Apple'i tarkvara käivitub sellel endiselt. RockWheeli paigaldamiseks klõpsa Jätka. Kui see on paigaldatud, sünkrooni iPod Finderiga, et muusika tagasi saada.",
  "erasedNote": "iPod on juba kustutatud ja Windowsi vormingus: kui RockWheel on paigaldatud, sünkrooni see Finderiga, et muusika tagasi saada.",
  "nothingChanged": "Midagi ei muudetud.",
  "cancelledHead": "Paroolidialoog tühistati",
  "classic_erase_failed": {
   "head": "iPodi ei saanud kustutada",
   "text": "Uus vorming ei õnnestunud: iPod on nagu enne, koos muusikaga. Ühenda see uuesti ja proovi uuesti."
  },
  "classic_unfinished": {
   "head": "iPodi üleminek Windowsi vormingule ei lõppenud",
   "text": "iPod on kustutatud. Ühenda see uuesti Apple'i kettarežiimis ja käivita RockWheel: see vormindab iPodi veel kord. Ära vorminda seda Windowsis."
  },
  "classic_damaged": {
   "head": "iPodi ketast ei saanud endiseks tagasi panna",
   "text": "iPod on kustutatud. Taasta see Finderis või iTunesis: see vormindab selle uuesti ja sünkroonimine toob muusika tagasi. Kopeeri aruanne issue jaoks."
  },
  "classic_not_seen": {
   "head": "Arvuti pole iPodi uut vormingut näinud",
   "text": "iPod on kustutatud ja Windowsi jaoks vormindatud. Ühenda see lahti, ühenda uuesti Apple'i kettarežiimis ja käivita RockWheel: see paigaldab sealt."
  },
  "remove_failed": {
   "head": "RockWheeli ei saanud eemaldada",
   "text": "Midagi ei muudetud. Üksikasjad ütlevad, miks."
  },
  "remove_damaged": {
   "head": "iPodi püsivara partitsioon võib olla kahjustatud",
   "text": "Kirjutatu ei lugenud tagasi samana ja vana sisu ei saanud tagasi panna. Taasta iPod Finderis või iTunesis: see kustutab selle ja sünkroonimine toob muusika tagasi. Kopeeri aruanne issue jaoks."
  },
  "remove_nothing": {
   "head": "Selles iPodis pole RockWheeli alglaadurit",
   "text": "See käivitab juba Apple'i tarkvara. Midagi ei muudetud."
  }
 },
 "stopped": {
  "head": "Peatatud",
  "text": "Uuendus pole lõpetatud. Kuni see pole lõpetatud, käivitab iPod oma eelmise versiooni. Rakendus pakub järgmisel korral selle lõpetamist.",
  "textEarly": "iPodis ei muudetud midagi."
 },
 "copyReport": "Kopeeri aruanne",
 "copied": "Kopeeritud",
 "continueButton": "Jätka",
 "finishButton": "Lõpeta uuendus",
 "back": "Tagasi",
 "details": "Üksikasjad",
 "fda": {
  "head": "Luba RockWheelil iPodi kettani jõuda",
  "text": "macOS ei lasknud RockWheelil iPodi ketast lugeda ega ette valmistada, isegi sinu parooliga. See vajab ühe korra täielikku kettale juurdepääsu:",
  "steps": [
   "Ava Süsteemiseaded › Privaatsus ja turvalisus › Täielik kettale juurdepääs.",
   "Lülita RockWheel sisse. Kui seda loendis pole, lisa see nupuga +: see on kaustas Rakendused.",
   "Kui macOS palub RockWheelist väljuda, luba seda ja ava see uuesti.",
   "Vajuta Proovi uuesti."
  ],
  "open": "Ava Privaatsus ja turvalisus",
  "again": "Proovi uuesti",
  "note": "RockWheel kasutab seda ainult iPodi ketta jaoks. Hiljem võid juurdepääsu jälle välja lülitada."
 },
 "options": {
  "head": "Valikud",
  "games": {
   "title": "Lisamängud",
   "text": "Kaheksa Rockboxi mängu jaotises Lisad › Mängud, iga uuendusega ajakohased.",
   "always": "{games} on alati olemas.",
   "pendingOn": "Lisamängud lisatakse paigaldamisel või uuendamisel.",
   "pendingOff": "Lisamängud eemaldatakse paigaldamisel või uuendamisel.",
   "pendingAdd": "{n, plural, one {{games} lisatakse paigaldamisel või uuendamisel.} other {{games} lisatakse paigaldamisel või uuendamisel.}}",
   "pendingDrop": "{n, plural, one {{games} eemaldatakse paigaldamisel või uuendamisel.} other {{games} eemaldatakse paigaldamisel või uuendamisel.}}",
   "noIpod": "Valimiseks ühenda iPod.",
   "noGames": "Uusimas väljalaskes pole selle iPodi jaoks lisamänge.",
   "names": {
    "2048": "2048",
    "bubbles": "Mullid",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Telliskivid",
    "solitaire": "Pasjanss",
    "jewels": "Kalliskivid",
    "minesweeper": "Miiniväli",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Esitusloendite kaustad",
   "text": {
    "mac": "Finder ei sünkrooni esitusloendite kaustu sellesse iPodi. Too need üle rakendusest Music ja need ilmuvad pärast järgmist sünkroonimist.",
    "windows": "iTunes ei sünkrooni esitusloendite kaustu sellesse iPodi. Too need üle iTunesist ja need ilmuvad pärast järgmist sünkroonimist."
   },
   "more": {
    "mac": "Kui muudad oma kaustu, too need uuesti üle. iPodi lähevad ainult kaustade nimed ja see, millised esitusloendid neis on.",
    "windows": "Kui muudad oma kaustu, too need uuesti üle. iPodi lähevad ainult kaustade nimed ja see, millised esitusloendid neis on."
   },
   "hint": {
    "mac": "macOS küsib ühe korra, kas RockWheel tohib lugeda sinu esitusloendeid rakenduses Music.",
    "windows": "Vaja on iTunesi Apple'i veebisaidilt: Microsoft Store'i oma ei saa lugeda."
   },
   "go": {
    "mac": "Too üle rakendusest Music",
    "windows": "Too üle iTunesist"
   },
   "reading": {
    "mac": "Loen sinu esitusloendeid rakenduses Music…",
    "windows": "Loen sinu esitusloendeid iTunesis…"
   },
   "done": "{folders, plural, one {# kaust, milles on {playlists, plural, one {# esitusloend} other {# esitusloendit}}, viidi iPodi. See ilmub pärast järgmist sünkroonimist.} other {# kausta, milles on {playlists, plural, one {# esitusloend} other {# esitusloendit}}, viidi iPodi. Need ilmuvad pärast järgmist sünkroonimist.}}",
   "none": {
    "mac": "Rakenduses Music pole esitusloendite kaustu, seega ei kirjutatud midagi: iPod jätab oma kaustad alles. Kui Music just avati, oota, kuni muusikakogu laaditakse, ja proovi uuesti.",
    "windows": "iTunesis pole esitusloendite kaustu, seega ei kirjutatud midagi: iPod jätab oma kaustad alles. Kui iTunes just avati, oota, kuni muusikakogu laaditakse, ja proovi uuesti."
   },
   "needsRockWheel": "Paigalda esmalt RockWheel, sest kaustad lähevad selle enda kausta iPodis.",
   "openAutomation": "Ava Privaatsus ja turvalisus",
   "errors": {
    "not_allowed": {
     "mac": "RockWheelil pole luba rakendust Music lugeda. Lülita jaotises Süsteemiseaded › Privaatsus ja turvalisus › Automatiseerimine RockWheeli all sisse Music ja proovi uuesti. Midagi ei kirjutatud.",
     "windows": "iTunes keeldus. Midagi ei kirjutatud."
    },
    "no_answer": {
     "mac": "Music ei vastanud. Ava Music, sulge kõik selle näidatud aknad ja proovi uuesti. Midagi ei kirjutatud.",
     "windows": "iTunes ei vastanud. Ava iTunes, sulge kõik selle näidatud aknad ja proovi uuesti. Midagi ei kirjutatud."
    },
    "no_itunes": "iTunesiga ei saanud ühendust. Paigalda iTunes Apple'i veebisaidilt (Microsoft Store'i oma ei saa lugeda), ava see üks kord ja proovi uuesti. Midagi ei kirjutatud.",
    "unreadable": {
     "mac": "Rakenduse Music vastust ei saanud lugeda. Midagi ei kirjutatud.",
     "windows": "iTunesi vastust ei saanud lugeda. Midagi ei kirjutatud."
    },
    "failed": {
     "mac": "Esitusloendite lugemine rakenduses Music nurjus. Midagi ei kirjutatud.",
     "windows": "Esitusloendite lugemine iTunesis nurjus. Midagi ei kirjutatud."
    },
    "no_rockwheel": "Paigalda esmalt RockWheel: kaustad lähevad selle enda kausta iPodis. Midagi ei kirjutatud.",
    "no_ipod": "Ühenda iPod ja proovi uuesti. Midagi ei kirjutatud.",
    "more_than_one": "Ühendatud on rohkem kui üks iPod. Jäta ainult üks ja proovi uuesti. Midagi ei kirjutatud.",
    "mac_formatted": "See iPod vajab esmalt Windowsi vormingut (FAT32). Midagi ei kirjutatud.",
    "no_volume": "iPodi muusikaketast pole. Oota hetk ja proovi uuesti. Midagi ei kirjutatud.",
    "ipod_changed": "iPod muutus esitusloendite lugemise ajal. Ühenda see uuesti ja proovi uuesti. Midagi ei kirjutatud.",
    "write": "Kaustu ei saanud iPodi kirjutada. Ühenda see uuesti ja too need uuesti üle.",
    "generic": "Midagi läks valesti. Midagi ei kirjutatud."
   }
  },
  "covers": {
   "title": "Kaaned",
   "line": {
    "awaitingSync": "Kaaned pole veel sünkroonitud. Sünkrooni oma iPod.",
    "waiting": "{n, plural, one {# kaas pole veel sünkroonitud. Sünkrooni uuesti.} other {# kaant pole veel sünkroonitud. Sünkrooni uuesti.}}",
    "cantShow": "{n, plural, one {# kaant ei saa iPodis näidata. Klõpsa allolevat nuppu, et teha sellest koopia, mida iPod suudab näidata.} other {# kaant ei saa iPodis näidata. Klõpsa allolevat nuppu, et teha neist koopiad, mida iPod suudab näidata.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# lool pole rakenduses Music kaant. Lisa see rakenduses Music ja sünkrooni.} other {# lool pole rakenduses Music kaant. Lisa see rakenduses Music ja sünkrooni.}}",
     "windows": "{n, plural, one {# lool pole iTunesis kaant. Lisa see iTunesis ja sünkrooni.} other {# lool pole iTunesis kaant. Lisa see iTunesis ja sünkrooni.}}",
     "linux": "{n, plural, one {# lool pole rakenduses, millega sünkroonid, kaant. Lisa see seal ja sünkrooni.} other {# lool pole rakenduses, millega sünkroonid, kaant. Lisa see seal ja sünkrooni.}}"
    },
    "blurry": "Mõni kaas paistab peamenüüs udune. Vali iPodis „Loo sünkroonitud kaaned uuesti” ja sünkrooni.",
    "allFine": "Kõik kaaned on iPodis."
   },
   "go": "Tee kaaned käsitsi lisatud lugudele",
   "goCount": "{n, plural, one {Tee kaaned # käsitsi lisatud loole} other {Tee kaaned # käsitsi lisatud loole}}",
   "synced": "Sünkroonitud lood saavad oma kaaned sinu arvutist.",
   "allSynced": "Kõik selle iPodi lood on sünkroonitud. Nende kaaned tulevad sinu arvutist."
  },
  "extcovers": {
   "hint": "Pildid tulevad lugudest endist või nende kõrval olevatest failidest cover.jpg ja folder.jpg.",
   "stop": "Peata",
   "stopping": "Peatan…",
   "reading": "Loen iPodis olevaid lugusid…",
   "readingCount": "Loen iPodis olevaid lugusid… {done}/{total}",
   "making": "Teen kaasi… {done}/{total}",
   "writing": "Kirjutan kaaned iPodi…",
   "done": "{n, plural, one {# kaas läks iPodi.} other {# kaant läks iPodi.}}",
   "leftOut": "{n, plural, one {# ei mahtunud. iPod teeb selle ise, kui suudab.} other {# ei mahtunud. iPod teeb need, mida suudab, ise.}}",
   "clashing": "{n, plural, one {# pilt jäi iPodi teha: see algab ja lõpeb nagu teine ning iPod ajaks need segi.} other {# pilti jäi iPodi teha: igaüks algab ja lõpeb nagu mõni teine ning iPod ajaks need segi.}}",
   "undecodable": "{n, plural, one {# pilti ei saanud lugeda.} other {# pilti ei saanud lugeda.}}",
   "eject": "Väljuta see ja kaaned ilmuvad, kui iPod on oma kogu uuendanud.",
   "noPictures": "Ühelgi käsitsi lisatud lool pole pilti, ei loos ega selle kõrval.",
   "allKnown": "iPodis on juba kõigi käsitsi lisatud lugude kaaned.",
   "knownRest": "Ülejäänud on iPodis juba olemas.",
   "unreadable": "Nende lugude pilte ei saanud lugeda. Midagi ei kirjutatud.",
   "noRoom": "iPodis pole kaante jaoks ruumi. Vabasta ruumi ja proovi uuesti. Midagi ei kirjutatud.",
   "stopped": "Peatatud. Midagi ei kirjutatud.",
   "needsRockWheel": "Paigalda esmalt RockWheel, sest kaaned lähevad selle enda kausta iPodis.",
   "errors": {
    "older": "Uuenda esmalt RockWheeli: selle iPodi versioon ei võta kaasi arvutist. Midagi ei kirjutatud.",
    "read": "iPodis olevaid lugusid ei saanud lugeda. Ühenda see uuesti ja proovi uuesti. Midagi ei kirjutatud.",
    "not_allowed": "macOS ei lase RockWheelil iPodi lugeda: luba see menüüs Süsteemiseaded › Privaatsus ja turvalisus › Failid ja kaustad › RockWheel › Eemaldatavad köited. Midagi ei kirjutatud.",
    "not_allowed_old": "macOS ei lase RockWheelil iPodi lugeda: luba see menüüs Süsteemieelistused › Turvalisus ja privaatsus › Privaatsus › Failid ja kaustad › RockWheel › Eemaldatavad köited. Midagi ei kirjutatud.",
    "write": "Kaasi ei saanud iPodi kirjutada. Ühenda see uuesti ja proovi uuesti."
   }
  },
  "damaged": {
   "title": "Kahjustatud failid",
   "none": "iPod pole kahjustatud faile märganud.",
   "songs": "{n, plural, one {# lugu on kahjustatud.} other {# lugu on kahjustatud.}}",
   "albums": "{n, plural, one {# albumi kaaned on kahjustatud.} other {# albumi kaaned on kahjustatud.}}",
   "both": "{songs, plural, one {# lugu} other {# lugu}} ja {albums, plural, one {# albumi kaaned} other {# albumi kaaned}} on kahjustatud.",
   "pictures": "{n, plural, one {iPod ei suuda lugeda # pilti.} other {iPod ei suuda lugeda # pilti.}}",
   "review": "Vaata üle…",
   "under": {
    "mac": "RockWheel leiab kahjustatud failid logidest, mida iPod kirjutab iga kord, kui selle ühendad. Loend jääb sellesse Maci.",
    "windows": "RockWheel leiab kahjustatud failid logidest, mida iPod kirjutab iga kord, kui selle ühendad. Loend jääb sellesse arvutisse.",
    "linux": "RockWheel leiab kahjustatud failid logidest, mida iPod kirjutab iga kord, kui selle ühendad. Loend jääb sellesse arvutisse."
   }
  },
  "language": {
   "title": "Keel",
   "automatic": "Automaatne: {language}"
  }
 },
 "logs": {
  "head": "Saada iPodi logid",
  "sub": "RockWheel paneb need iPodi failid ühte zip-faili sinu kausta Allalaadimised. Zip-faili saadad sa ise, e-postiga või GitHubis.",
  "what": {
   "health": "vead, aku, unerežiim ja protsessori kiirused",
   "crash": "kokkujooksmised ja hangumised",
   "accessory": "sõnumid iPodi ja auto, doki või kaugjuhtimispuldi vahel",
   "drive": "ketta mudel ja võimalused, ilma seerianumbrita",
   "older": "faili {name} varasemad read"
  },
  "tooBig": "üle 1 MB, jäetakse välja",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "umbes {size}",
  "hide": "Jäta lugude nimed ja teed välja",
  "named": "{n, plural, =0 {Ükski rida ei sisalda loo, albumi ega faili nime.} one {# rida sisaldab loo, albumi või faili nime. Nime asemele tuleb <song 1>, <album 1> või muu taoline.} other {# rida sisaldavad lugude, albumite või failide nimesid. Nimede asemele tuleb <song 1>, <album 1> ja nii edasi.}}",
  "car": "Ka iPodi ja auto vaheliste sõnumite nimed jäetakse välja.",
  "githubHides": "GitHubi jaoks jäetakse lugude nimed ja teed alati välja.",
  "note": "Mis juhtus? (valikuline)",
  "notePublic": "GitHubis on sinu märkus avalik. Sellest saab issue pealkiri ja tekst.",
  "placeholder": "Näiteks: iPod hangus, kui avasin Cover Flow.",
  "preview": "Näita, mis saadetakse",
  "legend": "Esile tõstetud sõnad on nimede asemel. Ülejäänu on täpselt selline, nagu iPod selle kirjutas.",
  "legendRaw": "See on täpselt selline, nagu iPod selle kirjutas.",
  "ways": "E-kiri läheb ainult RockWheeli autorile. GitHubi issue’t ja selles olevaid logisid saab lugeda igaüks.",
  "cancel": "Loobu",
  "github": "Ava issue GitHubis",
  "email": "Koosta e-kiri",
  "done": "Valmis",
  "reading": "iPodi logide lugemine…",
  "busy": "Oota, kuni RockWheel on iPodiga lõpetanud, ja proovi siis uuesti.",
  "readFailed": "Logisid ei saanud iPodist lugeda. Ühenda see uuesti ja proovi siis uuesti.",
  "none": "Selles iPodis pole veel logisid.",
  "saveFailed": "Zip-faili ei saanud salvestada sinu kausta Allalaadimised.",
  "saved": "{hidden, select, yes {{zip} on kaustas Allalaadimised, ilma lugude nimede ja teedeta.} other {{zip} on kaustas Allalaadimised, logid täpselt sellised, nagu iPod need kirjutas.}}",
  "mail": {
   "head": "Sinu e-kiri on valmis",
   "composed": {
    "mac": "Mailis on uus kiri RockWheeli autorile, selles on zip-fail ja sinu märkus. Kontrolli kirja ja klõpsa siis Mailis Saada.",
    "windows": "Sinu e-posti programmis on uus kiri RockWheeli autorile, selles on zip-fail ja sinu märkus. Kontrolli kirja ja saada see."
   },
   "composedNote": "Sinu e-posti programmis on uus kiri RockWheeli autorile, selles on sinu märkus. Kontrolli kirja ja saada see.",
   "ifMissing": "Kui zip-faili pole kirjas, lohista see sinna kaustast Allalaadimised.",
   "dragIn": "Lohista zip-fail kirja kaustast Allalaadimised.",
   "anyAccount": "Võid zip-faili saata ka mis tahes e-posti kontolt aadressile {address}.",
   "noApp": "Ükski e-posti programm ei avanenud. Saada zip-fail mis tahes e-posti kontolt aadressile {address}."
  },
  "issue": {
   "head": "Lõpeta issue GitHubis",
   "opened": "Brauseris on avatud uus issue. Sinu märkus, iPodi mudel ja mõlemad versioonid on juba sisse kirjutatud.",
   "noBrowser": "Brauser ei avanenud. Loo issue aadressil {address} ja lohista zip-fail selle teksti.",
   "steps": [
    "Logi GitHubi sisse, kui see seda küsib.",
    "Lohista zip-fail kaustast Allalaadimised issue teksti.",
    "Klõpsa Create."
   ],
   "publicHead": "Issue on avalik.",
   "public": "Seda ja logisid saab lugeda igaüks, seega jäetakse GitHubi jaoks lugude nimed ja teed alati välja."
  }
 },
 "report": {
  "head": "Kahjustatud failid iPodis",
  "sub": "{since, select, none {Kui parandad faili, kaob see loendist pärast iPodi järgmist muusikakogu uuendamist.} other {iPod leidis need alates {since}. Kui parandad faili, kaob see loendist pärast iPodi järgmist muusikakogu uuendamist.}}",
  "synced": "Sünkroonitud",
  "syncedSongs": "{n, plural, one {# sünkroonitud lugu} other {# sünkroonitud lugu}}",
  "how": "{how, select, before {peatus enne heli} after {peatus pärast mängima hakkamist} other {selle silte ei saanud lugeda}}",
  "now": "{now, select, gone {vahepeal kustutatud} other {vahepeal asendatud}}",
  "picture": "{p, select, folder {kausta pilt} other {loo sees olev pilt}}",
  "frozeFile": "{format}-fail, {size}",
  "songs": "{n, plural, one {# lugu} other {# lugu}}",
  "songsNamed": "{n, plural, one {# lugu nimetatud} other {# lugu nimetatud}}",
  "allOf": "{n, plural, one {selle ainus lugu} other {kõik selle # lugu}}",
  "ofIts": "{n} selle {total, plural, one {# loost} other {# loost}}",
  "more": {
   "songs": "{n, plural, one {Näita veel # lugu} other {Näita veel # lugu}}",
   "files": "{n, plural, one {Näita veel # faili} other {Näita veel # faili}}",
   "albums": "{n, plural, one {Näita veel # albumit} other {Näita veel # albumit}}",
   "pictures": "{n, plural, one {Näita veel # pilti} other {Näita veel # pilti}}"
  },
  "named": {
   "plays": "{n, plural, one {iPod nimetab korraga vaid mõnda lugu, seega veel # ebaõnnestunud esitusel pole nime.} other {iPod nimetab korraga vaid mõnda lugu, seega veel # ebaõnnestunud esitusel pole nime.}}",
   "albums": "{total, plural, one {iPod nimetas {n} # albumist. Üks uuesti loomine parandab selle.} other {iPod nimetas # albumist esimesed {n}. Üks uuesti loomine parandab need kõik.}}",
   "some": "{total, plural, one {iPod nimetas {n} #-st. Ta nimetab korraga vaid mõnda. Paranda need ja väljuta iPod. Kui ta on muusikakogu uuendanud, ühenda ta uuesti, et näha järgmisi.} other {iPod nimetas {n} #-st. Ta nimetab korraga vaid mõnda. Paranda need ja väljuta iPod. Kui ta on muusikakogu uuendanud, ühenda ta uuesti, et näha järgmisi.}}",
   "list": "{total, plural, one {iPodi loend nimetab {n} #-st. Kui oled need parandanud, loetleb järgmine muusikakogu uuendamine ülejäänud.} other {iPodi loend nimetab {n} #-st. Kui oled need parandanud, loetleb järgmine muusikakogu uuendamine ülejäänud.}}"
  },
  "groups": {
   "left_out": {
    "title": "Muusikakogust välja jäetud lood",
    "text": "{n, plural, one {iPod ei suuda selle silte lugeda ega näita seda seetõttu menüüs Muusika. See kopeeriti iPodi ilma sünkroonimiseta.} other {iPod ei suuda nende silte lugeda ega näita neid seetõttu menüüs Muusika. Need kopeeriti iPodi ilma sünkroonimiseta.}}",
    "advice": "Pane selle asemele terve koopia või kustuta fail. iPod loeb selle uuesti järgmisel muusikakogu uuendamisel."
   },
   "not_played": {
    "title": "Lood, mida ei mängitud",
    "text": "{n, plural, one {iPod ei saanud seda mängida, sest failis on viga.} other {iPod ei saanud neid mängida, sest failides on vigu.}}",
    "advice": {
     "mac": "{has, select, synced {Mängi lugu rakenduses Music selles Macis. Kui see ka seal ei mängi, on lugu ise kahjustatud, seega asenda see rakenduses Music ja sünkrooni. Kui mängib, saada iPodi logid.} sideloaded {Pane selle asemele terve koopia või kustuta fail.} other {Mängi sünkroonitud lugu rakenduses Music selles Macis. Kui see ka seal ei mängi, on lugu ise kahjustatud, seega asenda see rakenduses Music ja sünkrooni. Kui mängib, saada iPodi logid. Asenda käsitsi lisatud fail terve koopiaga või kustuta see.}}",
     "windows": "{has, select, synced {Mängi lugu iTunesis selles arvutis. Kui see ka seal ei mängi, on lugu ise kahjustatud, seega asenda see iTunesis ja sünkrooni. Kui mängib, saada iPodi logid.} sideloaded {Pane selle asemele terve koopia või kustuta fail.} other {Mängi sünkroonitud lugu iTunesis selles arvutis. Kui see ka seal ei mängi, on lugu ise kahjustatud, seega asenda see iTunesis ja sünkrooni. Kui mängib, saada iPodi logid. Asenda käsitsi lisatud fail terve koopiaga või kustuta see.}}",
     "linux": "{has, select, synced {Mängi lugu rakenduses, millega sünkroonid. Kui see ka seal ei mängi, on lugu ise kahjustatud, seega asenda see seal ja sünkrooni. Kui mängib, saada iPodi logid.} sideloaded {Pane selle asemele terve koopia või kustuta fail.} other {Mängi sünkroonitud lugu rakenduses, millega sünkroonid. Kui see ka seal ei mängi, on lugu ise kahjustatud, seega asenda see seal ja sünkrooni. Kui mängib, saada iPodi logid. Asenda käsitsi lisatud fail terve koopiaga või kustuta see.}}"
    }
   },
   "froze": {
    "title": "Failid, millega iPod hangus",
    "text": "{n, plural, one {iPod hangus või taaskäivitus, kui luges selle faili silte. Nüüd jätab ta faili muusikakogust välja, kuni fail muutub.} other {iPod hangus või taaskäivitus, kui luges nende failide silte. Nüüd jätab ta need muusikakogust välja, kuni need muutuvad.}}",
    "advice": "Pane selle asemele terve koopia või kustuta fail."
   },
   "noise": {
    "title": "Albumid, mille sünkroonitud kaaned on kahjustatud",
    "text": "{n, plural, one {Osa sellele albumile iPodi sünkroonitud kaantest on kahjustatud. iPod näitab kaanest teist tervet koopiat, kui tal see on, ja muidu kaant üldse ei näita.} other {Osa nendele albumitele iPodi sünkroonitud kaantest on kahjustatud. iPod näitab kaanest teist tervet koopiat, kui tal see on, ja muidu kaant üldse ei näita.}}",
    "advice": "Vali iPodis „Loo sünkroonitud kaaned uuesti” ja sünkrooni. See sünkroonimine kopeerib iga kaane uuesti ja võib võtta aega."
   },
   "cant_show": {
    "title": "Kaaned, mida iPod ei suuda näidata",
    "text": "{n, plural, one {Selle käsitsi lisatud loo pilt on PNG või progressiivne JPEG ja iPod ei suuda selliseid näidata.} other {Nende käsitsi lisatud lugude pildid on PNG või progressiivne JPEG ja iPod ei suuda selliseid näidata.}}",
    "advice": "RockWheel saab teha koopiad, mida iPod suudab näidata."
   },
   "pictures": {
    "title": "Pildid, mida iPod ei suuda lugeda",
    "text": "{n, plural, one {See käsitsi lisatud loo pilt on kahjustatud või vormingus, mida iPod ei loe.} other {Need käsitsi lisatud lugude pildid on kahjustatud või vormingus, mida iPod ei loe.}}",
    "advice": "Ava pilt pilditöötlusprogrammis ja salvesta see uuesti JPEG-vormingus."
   }
  },
  "unplugged": "{n, plural, one {iPod ühendati üks kord lahti väljutamata pärast seda, kui arvuti oli sinna kirjutanud. Väljuta see enne lahtiühendamist, sest fail, mida veel kirjutatakse, võib kahjustuda.} other {iPod ühendati # korda lahti väljutamata pärast seda, kui arvuti oli sinna kirjutanud. Väljuta see enne lahtiühendamist, sest fail, mida veel kirjutatakse, võib kahjustuda.}}",
  "limits": "Selles loendis on ainult see, mida iPod märkas. MP3 mängib kahjustatud kohast üle ja teisi kahjustatud lugusid leiab iPod alles siis, kui neid mängib."
 },
 "lastfm": {
  "send": "Saada minu kuulamised Last.fm-i",
  "text": {
   "mac": "Kui ühendad iPodi, millel on RockWheel, lähevad sellel mängitud lood sinu Last.fm-i kontole. Kuni see on sees, hoiab RockWheel ikooni menüüribal.",
   "windows": "Kui ühendad iPodi, millel on RockWheel, lähevad sellel mängitud lood sinu Last.fm-i kontole. Kuni see on sees, hoiab RockWheel ikooni teavitusalal."
  },
  "signingIn": "Luba RockWheel brauseris Last.fm-i lehel ja tule siis siia tagasi.",
  "openPage": "Ava leht uuesti",
  "cancel": "Tühista",
  "signInFailed": "Sisselogimine ei õnnestunud: {error}",
  "failed": "Saatmine ei õnnestunud: {error}",
  "loginFailed": "Sisselogimisel käivitamist ei õnnestunud muuta: {error}",
  "moveFirst": "Teisalda RockWheel esmalt kausta Rakendused: Last.fm-i abiline käivitub sisselogimisel sealt, kus RockWheel on.",
  "move": "Teisalda kausta Rakendused",
  "moveFailed": "RockWheeli ei õnnestunud teisaldada: {error}",
  "moveDenied": "macOS ei lubanud RockWheelil kaustas Rakendused olevat koopiat muuta. Lohista RockWheel ise sinna või luba see menüüs Süsteemiseaded › Privaatsus ja turvalisus › Rakenduste haldus ning proovi uuesti.",
  "moveNotYours": "Kaustas Rakendused olev RockWheeli koopia kuulub teisele kasutajale või macOS-ile, seega see koopia ei saa seda asendada. Lohista RockWheel ise sinna: Finder küsib sinu parooli.",
  "logKept": "iPodi logi ei õnnestunud tühjendada, seega kontrollitakse selle kuulamisi järgmisel korral uuesti; midagi ei saadeta kaks korda.",
  "signedIn": "Sisse logitud: {name}",
  "signOut": "Logi Last.fm-ist välja",
  "atLogin": "Käivita sisselogimisel",
  "notify": "Anna pärast iga saatmist teada",
  "notifyOff": "RockWheel Last.fm-i märguanded on süsteemiseadetes välja lülitatud",
  "notifyOffOld": "RockWheel Last.fm-i märguanded on süsteemieelistustes välja lülitatud",
  "notifyOpen": "Ava märguannete seaded",
  "notifyOpenOld": "Ava märguannete eelistused",
  "stopped": "Saatmine on peatatud: midagi ei saadeta enne, kui käivitad selle siit või logid uuesti sisse.",
  "start": "Käivita",
  "signInAgain": "Logi uuesti sisse",
  "waitingPlays": "{n, plural, one {# kuulamine ootab järgmist saatmist.} other {# kuulamist ootab järgmist saatmist.}}",
  "tooOld": "{n, plural, one {# kuulamine oli vanem kui kaks nädalat ja Last.fm seda vastu ei võta.} other {# kuulamist olid vanemad kui kaks nädalat ja Last.fm neid vastu ei võta.}}",
  "ahead": "{n, plural, one {# kuulamise aeg on üle ööpäeva selle arvuti kellast ees: iPodi kell oli ilmselt vale.} other {# kuulamise ajad on üle ööpäeva selle arvuti kellast ees: iPodi kell oli ilmselt vale.}}",
  "review": "Vaata…",
  "aheadSheet": {
   "head": "Tulevikku dateeritud kuulamised",
   "text": "Selle arvuti kell näitab {now} ({zone}). iPod logis need kuulamised üle ööpäeva hilisemaks, seega Last.fm neid vastu ei võtaks: need ootavad iPodi logis.",
   "logged": "Logitud",
   "song": "Lugu",
   "setAside": "Pane kõrvale",
   "keep": "Oota edasi",
   "note": "Kõrvale pandud kuulamisi ei saadeta ja nende koopia jääb sellesse arvutisse. Seejärel sea iPodi kell õigeks.",
   "needsIpod": "Kõrvale panemiseks ühenda iPod."
  },
  "agent": {
   "waiting": "Ootan iPodi",
   "sending": "Saadan kuulamisi Last.fm-i…",
   "sent": "{n, plural, one {Saadetud # kuulamine, {when}} other {Saadetud # kuulamist, {when}}}",
   "nothing": "Pole midagi uut saata, {when}",
   "allSent": "Uusi kuulamisi pole: kõik on juba saadetud (kontrollitud {when})",
   "when": "{day, select, today {täna kell {time}} yesterday {eile kell {time}} other {{date} kell {time}}}",
   "notSignedIn": "Logi RockWheelis Last.fm-i sisse",
   "signInAgain": "Last.fm palub uuesti sisse logida",
   "network": "Last.fm-iga ei saa ühendust: proovin hiljem uuesti",
   "dailyLimit": "Last.fm-i päevane piir on täis: ülejäänu läheb homme",
   "noApi": "See versioon ei saa Last.fm-i saata",
   "failed": "Saatmine ei õnnestunud: vaata RockWheeli",
   "sendNow": "Saada kohe",
   "open": "Ava RockWheel…",
   "atLogin": "Käivita sisselogimisel",
   "quit": "Lõpeta",
   "notifySent": "{n, plural, one {Last.fm-i saadeti # kuulamine} other {Last.fm-i saadeti # kuulamist}}",
   "notifySignIn": "Last.fm palub uuesti sisse logida: ava RockWheel",
   "notifyAllSent": "Uusi kuulamisi pole: kõik on juba Last.fm-i saadetud",
   "busy": "RockWheel tegeleb iPodiga: proovi minuti pärast uuesti",
   "noIpod": "RockWheeliga iPodi pole ühendatud",
   "unreadable": "iPodi logi ei õnnestunud lugeda: proovi hetke pärast uuesti",
   "notAllowed": "macOS ei lase RockWheel Last.fm-il iPodi lugeda: luba see menüüs Süsteemiseaded › Privaatsus ja turvalisus › Failid ja kaustad › RockWheel Last.fm › Eemaldatavad köited",
   "notAllowedOld": "macOS ei lase RockWheel Last.fm-il iPodi lugeda: luba see menüüs Süsteemieelistused › Turvalisus ja privaatsus › Privaatsus › Failid ja kaustad › RockWheel Last.fm › Eemaldatavad köited"
  }
 },
 "listenbrainz": {
  "send": "Saada minu kuulamised ListenBrainz-i",
  "text": {
   "mac": "Kui ühendad iPodi, millel on RockWheel, lähevad sellel mängitud lood sinu ListenBrainz-i kontole. Kuni see on sees, hoiab RockWheel ikooni menüüribal.",
   "windows": "Kui ühendad iPodi, millel on RockWheel, lähevad sellel mängitud lood sinu ListenBrainz-i kontole. Kuni see on sees, hoiab RockWheel ikooni teavitusalal.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Kontrollin…",
  "cancel": "Tühista",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Sisselogimine ei õnnestunud: {error}",
  "failed": "Saatmine ei õnnestunud: {error}",
  "signedIn": "Sisse logitud: {name}",
  "signedInAt": "Sisse logitud: {name} ({by})",
  "signOut": "Logi ListenBrainz-ist välja",
  "sendNow": "Saada kohe",
  "sending": "Saadan kuulamisi ListenBrainz-i…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "Rakendus RockWheel {version} on väljas",
  "button": "Uuenda",
  "downloading": "Uuenduse allalaadimine… {pct}%",
  "installing": "Uuenduse paigaldamine…",
  "failed": "Uuendust ei paigaldatud. RockWheel on nagu enne.",
  "busy": "Lõpeta pooleliolev ja vajuta siis Uuenda.",
  "moveFirst": "Teisalda RockWheel esmalt kausta Rakendused: seal, kus see praegu on, ei saa see ennast uuendada."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Rakenduse versioon {version}",
  "line": "{version} · {system}",
  "licence": "Vaba tarkvara: võid seda jagada ja muuta GNU üldise avaliku litsentsi versiooni 3 või hilisema alusel. Selle lähtekood on GPL-i versiooni 2 või hilisema all; rakendus on ehitatud Tauri aknateegiga, mis on Apache'i litsentsi 2.0 all, seega on rakendus tervikuna versiooni 3 või hilisema all.",
  "network": "Avamisel küsib see GitHubilt uusimat RockWheeli väljalaset ja selle rakenduse uusimat versiooni. See laadib alla ainult selle väljalaske failid ja rakenduse uue versiooni, kui valid Uuenda. RockWheel ise ei saada sinust, sellest arvutist ega sinu iPodist midagi. Kui valid „Saada logid”, salvestab see iPodi logid zip-failina kausta Allalaadimised ning avab e-kirja või GitHubi issue, milles on sinu märkus, iPodi mudel, iPodi RockWheeli ja selle rakenduse versioonid ning selle arvuti operatsioonisüsteem. Saadad selle ise. Kui „Saada minu kuulamised Last.fm-i“ on sees, lähevad sinu iPodis mängitud lood sinu Last.fm-i kontole.",
  "close": "Sulge"
 },
 "system": {
  "prompt_check": "RockWheel soovib lugeda sinu iPodi ketast, et näha, millise püsivara see käivitab.",
  "prompt_install": "RockWheel soovib kontrollida sinu iPodi ketast ja valmistada selle ette RockWheeli käivitamiseks.",
  "prompt_prepare": "RockWheel soovib valmistada sinu iPodi ketta ette RockWheeli käivitamiseks.",
  "prompt_convert": "RockWheel soovib iPodi ketta kustutada, Windowsi jaoks vormindada ja RockWheeli käivitamiseks ette valmistada.",
  "prompt_admin_read": "RockWheel soovib otse lugeda sinu iPodi ketast.",
  "prompt_admin_prepare": "RockWheel soovib valmistada sinu iPodi ketta ette RockWheeli käivitamiseks.",
  "prompt_admin_convert": "RockWheel soovib iPodi ketta kustutada ja Windowsi jaoks vormindada.",
  "picker_title": "Vali RockWheeli väljalaske kaust või ehituskaust, milles on rockbox.zip",
  "aside_title": "Kas nimetada kaust .rockbox ümber?",
  "aside_text": "Selle iPodi kaust .rockbox ei ole RockWheeli oma. See nimetatakse ümber nimeks .rockbox-old- koos tänase kuupäevaga ja jääb iPodi. Selle seaded ja andmebaas RockWheeli üle ei tule.",
  "aside_rename": "Nimeta ümber ja paigalda",
  "aside_cancel": "Tühista",
  "plist_apple_events": "RockWheel loeb sinu esitusloendite kaustu rakendusest Music, et näidata neid sinu iPodis.",
  "plist_removable_volumes": "RockWheel loeb, milline selle püsivara versioon on sinu iPodis.",
  "menu_about": "Teave: RockWheel",
  "menu_services": "Teenused",
  "menu_hide": "Peida RockWheel",
  "menu_hide_others": "Peida teised",
  "menu_show_all": "Näita kõiki",
  "menu_quit": "Välju RockWheelist",
  "menu_file": "Fail",
  "menu_close_window": "Sulge aken",
  "menu_edit": "Muuda",
  "menu_undo": "Võta tagasi",
  "menu_redo": "Tee uuesti",
  "menu_cut": "Lõika",
  "menu_copy": "Kopeeri",
  "menu_paste": "Kleebi",
  "menu_select_all": "Vali kõik",
  "menu_view": "Vaade",
  "menu_fullscreen": "Täisekraanirežiim",
  "menu_window": "Aken",
  "menu_minimize": "Minimeeri",
  "menu_zoom": "Suumi",
  "menu_help": "Abi",
  "menu_send_logs": "Saada iPodi logid…",
  "prompt_remove": "RockWheel soovib eemaldada oma alglaaduri sinu iPodi kettalt."
 },
 "eject": {
  "button": "Väljasta iPod",
  "label": "Väljasta iPod",
  "ejecting": {
   "mac": "Väljastan…",
   "windows": "Eemaldan turvaliselt…"
  },
  "head": {
   "mac": "iPod on väljastatud",
   "windows": "iPod on turvaliselt eemaldatud"
  },
  "text": "Võid selle nüüd lahti ühendada. RockWheel uuendab käivitudes oma muusikakogu, kuni edenemisriba liigub.",
  "textPlain": "Võid selle nüüd lahti ühendada.",
  "busy": {
   "mac": "{pid, select, none {iPodi kasutab {by}, seega seda ei väljastatud. Sulge see või oota hetk ja proovi uuesti.} other {iPodi kasutab {by} (PID {pid}), seega seda ei väljastatud. Sulge see või oota hetk ja proovi uuesti.}}",
   "windows": "{pid, select, none {iPodi kasutab {by}, seega seda ei eemaldatud turvaliselt. Sulge see või oota hetk ja proovi uuesti.} other {iPodi kasutab {by} (PID {pid}), seega seda ei eemaldatud turvaliselt. Sulge see või oota hetk ja proovi uuesti.}}"
  },
  "busyUnknown": {
   "mac": "Miski kasutab iPodi, seega seda ei väljastatud. Sulge kõik iPodis avatud aknad, oota hetk ja proovi uuesti.",
   "windows": "Miski kasutab iPodi, seega seda ei eemaldatud turvaliselt. Sulge kõik iPodis avatud aknad, oota hetk ja proovi uuesti."
  },
  "failed": {
   "mac": "iPodi ei saanud väljastada: {error}",
   "windows": "iPodi ei saanud turvaliselt eemaldada: {error}"
  }
 },
 "digitGroup": "1234 12 345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel vajab Windowsi vormingut (FAT32). Sellele üleminek kustutab iPodist kõik; kui RockWheel on paigaldatud, toob sünkroonimine iTunesiga muusika tagasi.",
  "linux": "RockWheel vajab Windowsi vormingut (FAT32). Sellele üleminek kustutab iPodist kõik; kui RockWheel on paigaldatud, toob sünkroonimine Finderiga Macis või iTunesiga PC-s muusika tagasi."
 },
 "misplacedHead": "Selle iPodi muusikaköide pole seal, kus iPod classic seda vajab",
 "misplacedText": "RockWheel käivitub ainult kohast, kuhu Apple köite paneb. Selle uuesti vormindamine sinna kustutab iPodist kõik.",
 "diskModeHead": "Käivita iPod esmalt Apple'i kettarežiimis",
 "diskModeText": "Lülita iPod välja (hoia all Play). Lülita see sisse ja hoia kohe all keskmist nuppu ja Play, kuni ilmub kettarežiimi ekraan. Siis ühenda see.",
 "unfinishedHead": "iPodi üleminek Windowsi vormingule ei lõppenud",
 "unfinishedText": "RockWheel saab seda uuesti teha; see kustutab iPodi. Ära vorminda seda Windowsis.",
 "versionAsk": {
  "head": "RockWheel ei saanud lugeda, milline Apple'i tarkvara selles iPodis on",
  "text": "Ava iPodis Seaded › Teave. Rida Versioon peab ütlema {needs}.",
  "yes": "Seal on {needs}"
 },
 "bootloaderReplace": "RockWheeli alglaadur asendab Rockboxi oma: see käivitub vaikselt ja Hold käivitab Apple'i tarkvara.",
 "bootloaderReplaceLater": "Rockboxi alglaadur, kui iPodil see on, jääb alles, kuni valid pärast failide kopeerimist „Paigalda alglaadur uuesti…”. RockWheeli oma käivitub vaikselt ja Hold käivitab Apple'i tarkvara.",
 "reinstall": {
  "button": "Paigalda alglaadur uuesti…"
 },
 "remove": {
  "button": "Eemalda RockWheel…",
  "head": "Kas eemaldada RockWheel sellest iPodist?",
  "text": {
   "mac": "iPod käivitab jälle Apple'i tarkvara. Muusika jääb alles. Ka RockWheeli kaust jääb: kustuta see Finderis, kui soovid.",
   "windows": "iPod käivitab jälle Apple'i tarkvara. Muusika jääb alles. Ka RockWheeli kaust jääb: kustuta see Failihalduris, kui soovid.",
   "linux": "iPod käivitab jälle Apple'i tarkvara. Muusika jääb alles. Ka RockWheeli kaust jääb: kustuta see failihalduris, kui soovid."
  },
  "go": "Eemalda",
  "done": "RockWheel on eemaldatud",
  "doneText": "Nüüdsest käivitab iPod Apple'i tarkvara. Muusika on endiselt selles."
 },
 "dfu": {
  "head": "Pane iPod uuendusrežiimi",
  "why": "RockWheeli alglaadur läheb iPodi enda mällu Apple'i tarkvara kõrvale.",
  "whyRemove": "RockWheeli alglaadur eemaldatakse iPodi enda mälust ja Apple'i tarkvara käivitub nagu varem.",
  "steps": [
   "Hoia iPod ühendatud.",
   "Lükka Hold-lüliti sisse ja siis välja.",
   "Vajuta ja hoia all Menu ja keskmist nuppu. Umbes 6 sekundi pärast iPod taaskäivitub.",
   "Hoia veel umbes 8 sekundit, kuni ekraan jääb mustaks. Siis lase lahti."
  ],
  "waiting": "Ootan iPodi uuendusrežiimis…",
  "release": "Lase nupud lahti.",
  "sending": "Saadan RockWheeli alglaadurit",
  "sendingRemove": "Eemaldan RockWheeli alglaadurit",
  "listen": "Kuuled lühikest kõrget piiksu, siis kaht piiksu, madalat ja kõrget, ja iPod taaskäivitub.",
  "restarting": "iPod taaskäivitub",
  "done": "RockWheeli alglaadur on paigaldatud",
  "linuxAsk": "Süsteem küsib ühe korra sinu parooli, et RockWheel saaks kasutada iPodi uuendusrežiimi, kuni see arvuti taaskäivitub.",
  "refused": "iPod ei võtnud alglaadurit vastu ja käivitub nagu varem. Kas kuulsid üht madalat tooni või kaht?",
  "oneTone": "Üks toon",
  "twoTones": "Kaks tooni",
  "refusedOne": "Midagi ei muudetud. Hoia all Menu ja keskmist nuppu, kuni iPod taaskäivitub, ja proovi siis uuesti.",
  "refusedTwo": "iPodi mälus pole selle jaoks ruumi. Saada logid; midagi ei muudetud.",
  "outcomes": {
   "taken_over": {
    "mac": "Sinu Mac võttis iPodi esimesena üle. Hetk pärast seda, kui iPod läheb uuendusrežiimi, laadib macOS sinna Apple'i taastetarkvara ja siis ei saa RockWheel seda kasutada. Midagi ei muudetud. Hoia all Menu ja keskmist nuppu, kuni iPod taaskäivitub, ja proovi siis uuesti.",
    "windows": "Sinu PC võttis iPodi esimesena üle. Hetk pärast seda, kui iPod läheb uuendusrežiimi, laadib Windows sinna Apple'i taastetarkvara ja siis ei saa RockWheel seda kasutada. Midagi ei muudetud. Hoia all Menu ja keskmist nuppu, kuni iPod taaskäivitub, ja proovi siis uuesti."
   },
   "not_sent": "Alglaadur ei jõudnud iPodini. Midagi ei muudetud. Hoia all Menu ja keskmist nuppu, kuni iPod taaskäivitub, ja proovi siis uuesti.",
   "damaged": "iPodi käivitusmälu võib olla kahjustatud. Taasta see Finderis või iTunesis: see kustutab selle. Muusika tuleb sünkroonimisega tagasi.",
   "no_return": "iPod pole tagasi tulnud. Kui selle ekraanil on RockWheel, on alglaadur paigaldatud: vali selles Sünkrooni või sea Seaded › Ühendused › USB väärtusele Sünkrooni.",
   "no_device": "iPod ei ilmunud uuendusrežiimi. Proovi samme uuesti.",
   "driver_missing": "Windowsil pole iPodi uuendusrežiimi draiverit. Paigalda iTunes Apple'i veebisaidilt ja proovi siis uuesti.",
   "permission": "RockWheelil ei lubatud iPodi uuendusrežiimi kasutada.",
   "several_devices": "Uuendusrežiimis on rohkem kui üks seade. Jäta ühendatuks ainult see iPod ja proovi siis uuesti.",
   "other_ipod": "Ühendatud oli teine iPod, seega ei saadetud midagi. Jäta ühendatuks ainult see iPod ja proovi siis uuesti.",
   "wrong_image": "Nende failide alglaadur pole see, mida see RockWheel saadab. Midagi ei muudetud."
  }
 }
});
