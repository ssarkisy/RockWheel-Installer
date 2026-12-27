// RockWheel's window in sl: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("sl", {
 "checkButton": "Preveri iPod",
 "checking": "Preverjanje …",
 "fromFolder": "Namesti iz mape …",
 "footChecks": "Ob odpiranju poišče nove različice",
 "about": "Vizitka",
 "sendLogs": "Pošlji dnevnike …",
 "showIn": {
  "mac": "Pokaži v Finderju",
  "windows": "Pokaži v Raziskovalcu",
  "linux": "Pokaži v mapi"
 },
 "download": "Prenos {mb} MB",
 "searching": "Iskanje vašega iPoda …",
 "connectHead": "Priključite svoj iPod",
 "connectText": {
  "mac": "Priključite ga s kablom. Z izvirno strojno programsko opremo bi se moral pojaviti v Finderju; če se ne, najprej v Finderju vklopite njegovo uporabo kot disk.",
  "windows": "Priključite ga s kablom. Z izvirno strojno programsko opremo bi se moral pojaviti v Raziskovalcu; če se ne, najprej zanj v iTunes vklopite »Omogoči uporabo diska«.",
  "linux": "Priključite ga z njegovim kablom. Z izvirno strojno programsko opremo bi se moral prikazati v upravitelju datotek; če se ne, najprej vklopite njegovo uporabo kot disk v Finderju na Macu ali v iTunesu na PC-ju."
 },
 "moreHead": "Priključenih je več iPodov",
 "moreText": "{n, plural, one {Priključen je # iPod. Pustite priključenega le tistega, na katerega nameščate.} two {Priključena sta # iPoda. Pustite priključenega le tistega, na katerega nameščate.} few {Priključeni so # iPodi. Pustite priključenega le tistega, na katerega nameščate.} other {Priključenih je # iPodov. Pustite priključenega le tistega, na katerega nameščate.}}",
 "macHead": {
  "mac": "Ta iPod je formatiran za Mac",
  "windows": "Ta iPod ni formatiran za Windows"
 },
 "macText": {
  "mac": "RockWheel potrebuje obliko zapisa Windows (FAT32). Sprememba izbriše vse z iPoda; ko bo RockWheel nameščen, vam bo sinhronizacija s Finderjem vrnila glasbo.",
  "windows": "RockWheel potrebuje format Windows (FAT32). Obnovite iPod v iTunes na tem računalniku: tako dobi FAT32 in se izbriše. Najprej ga sinhronizirajte, nato namestite RockWheel.",
  "linux": "RockWheel potrebuje obliko Windows (FAT32), v Linuxu pa ta aplikacija oblike še ne zna spremeniti. Obnovite iPod v iTunesu na računalniku z Windows (to ga formatira kot FAT32 in izbriše) ali obliko spremenite z RockWheelom na Macu. Nato namestite RockWheel."
 },
 "eraseHint": "Nič se ne izbriše, dokler na naslednjem zaslonu ne vtipkate ERASE.",
 "erase": {
  "head": "Želite izbrisati ta iPod za RockWheel?",
  "text": "{name, select, none {Sprememba oblike zapisa iPoda v Windows (FAT32) izbriše vse na njem: glasbo, fotografije, podcaste in vse datoteke, ki jih hranite na njem.} other {Sprememba oblike zapisa »{name}« v Windows (FAT32) izbriše vse na njem: glasbo, fotografije, podcaste in vse datoteke, ki jih hranite na njem.}}",
  "steps": {
   "mac": [
    "Najprej ga sinhronizirajte s Finderjem: le tako predvajanja in ocene od zadnje sinhronizacije pridejo v vaš Mac.",
    "Ko bo RockWheel nameščen, ga znova sinhronizirajte: glasba se vrne iz Maca. Fotografije in datoteke, ki so samo na iPodu, se ne."
   ],
   "windows": [
    "Najprej ga sinhronizirajte z iTunes: predvajanja in ocene od zadnje sinhronizacije pridejo na vaš osebni računalnik samo tako.",
    "Ko bo RockWheel nameščen, ga znova sinhronizirajte: glasba se vrne z vašega osebnega računalnika. Fotografije in datoteke, ki so samo na iPodu, se ne."
   ],
   "linux": [
    "Najprej ga sinhronizirajte s Finderjem ali iTunes na računalniku, s katerim se sinhronizira: predvajanja in ocene od zadnje sinhronizacije pridejo na ta računalnik samo tako.",
    "Ko bo RockWheel nameščen, ga tam znova sinhronizirajte: glasba se vrne. Fotografije in datoteke, ki so samo na iPodu, se ne."
   ]
  },
  "stays": "{model, select, photo {Applova programska oprema ostane na iPod photo, poleg RockWheela.} classic {Applova programska oprema ostane na iPod classic, poleg RockWheela.} other {Applova programska oprema ostane na iPod Video, poleg RockWheela.}}",
  "label": "Za potrditev vtipkajte ERASE",
  "note": {
   "mac": "macOS vpraša za geslo, preden se karkoli izbriše. iPod naj bo priključen, dokler RockWheel ne pove, da je končal.",
   "windows": "Windows vpraša za dovoljenje, preden se karkoli izbriše. iPod naj bo priključen, dokler RockWheel ne pove, da je končal.",
   "linux": "Sistem vpraša za geslo, preden se karkoli izbriše. iPod naj bo priključen, dokler RockWheel ne pove, da je končal."
  },
  "cancel": "Prekliči",
  "button": "Izbriši in namesti"
 },
 "noVolumeHead": "Glasbenega nosilca iPoda ni",
 "noVolumeText": {
  "mac": "Mac vidi iPod, vendar ni priklopil njegovega glasbenega nosilca. Počakajte trenutek ali ga izključite in znova priključite. Če se še vedno ne prikaže, na primer po brisanju, ki se ni končalo, obnovite iPod v Finderju: izberite ga in kliknite Obnovi iPod.",
  "windows": "Windows vidi iPod, vendar mu ni dodelil črke pogona. Morda je formatiran za Mac: »Preveri iPod« bo pokazal.",
  "linux": "Linux vidi iPod, a ni priklopil njegovega glasbenega nosilca. Odprite iPod v upravitelju datotek ali ga odklopite in znova priključite."
 },
 "cantReadText": {
  "mac": "RockWheel nima dovoljenja za branje iPoda. Dovolite to v Sistemske nastavitve › Zasebnost in varnost › Datoteke in mape › Izmenljivi nosilci.",
  "windows": "RockWheel ni mogel prebrati pogona iPoda.",
  "linux": "RockWheel ni mogel prebrati pogona iPoda."
 },
 "classicRemountText": {
  "mac": "Glasbeni nosilec iPoda je priklopljen tako, da ga RockWheel ne more uporabiti. RockWheel ga znova priklopi, ko začnete.",
  "windows": "Glasbeni nosilec iPoda je priklopljen tako, da ga RockWheel ne more uporabiti. RockWheel ga znova priklopi, ko začnete.",
  "linux": "Glasbeni nosilec iPoda je priklopljen tako, da ga RockWheel ne more uporabiti. RockWheel ga znova priklopi, ko začnete; Linux vas lahko vpraša za geslo."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · prosto {free}}}",
 "gb": "{n} GB",
 "noDevice": "Ni iPoda",
 "onYourIpod": "Na vašem iPodu",
 "latest": "Najnovejša",
 "available": "Na voljo",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Samo izvirna strojna programska oprema",
 "kindDev": "Razvojna različica",
 "kindUnfinished": "Posodobitev ni dokončana",
 "kindOther": "Strojna programska oprema za drug predvajalnik ({target})",
 "noRockWheel": "Ni",
 "versionUnknown": "Neznana",
 "latestUnknown": "—",
 "latestOffline": "Preverjanje ni uspelo",
 "latestChecking": "Preverjanje …",
 "noRelease": {
  "offline": "Ta računalnik ni povezan z internetom, zato RockWheel ni mogoče prenesti. Preverite internetno povezavo in poskusite znova.",
  "unreachable": "GitHub ni bil dosegljiv, zato RockWheel ni mogoče prenesti. Preverite internetno povezavo in poskusite znova.",
  "answered": "GitHub je odgovoril z napako (HTTP {status}), zato RockWheel ni mogoče prenesti. Poskusite znova pozneje."
 },
 "offers": {
  "install": "RockWheel {to} je mogoče namestiti. Vaša glasba ostane na iPodu, prav tako izvirna strojna programska oprema.",
  "rockbox": "Rockbox. Njegove nastavitve bi se ohranile v mapi z imenom .rockbox-old.",
  "update": "Na voljo je posodobitev {from} → {to}. Vaše nastavitve, knjižnica in števci predvajanj ostanejo, kot so.",
  "up_to_date": "iPod ima najnovejšo izdajo, {version}.",
  "newer": "{version} je novejša od najnovejše izdane različice, {latest}.",
  "development_build": "Razvojna različica: sama od sebe ne dobi ponudbe nobene različice.",
  "unknown_version": "RockWheel, vendar njegove različice ni mogoče prebrati.",
  "no_release": "",
  "not_supported": "Ta iPod ni podprt: RockWheel deluje na iPodu Video (5. in 5,5. generacija) in na iPodu photo.",
  "no_build": "Najnovejša izdaja, {version}, nima RockWheela za ta iPod.",
  "finish": "Posodobitev na {to} ni bila dokončana. Do takrat iPod zažene svojo prejšnjo različico."
 },
 "go": {
  "install": "Namesti RockWheel {to}",
  "update": "Posodobi na {to}",
  "reinstall": "Znova namesti {version}",
  "finish": "Dokončaj posodobitev na {to}",
  "erase": "Izbriši in namesti RockWheel …",
  "remount": "Znova priklopi in nadaljuj"
 },
 "passwordNote": {
  "mac": "macOS zahteva vaše geslo za branje diska iPoda. »Preveri iPod« ničesar ne zapiše.",
  "windows": "Windows zahteva vaše dovoljenje za branje diska iPoda. »Preveri iPod« ničesar ne zapiše.",
  "linux": "Sistem zahteva vaše geslo, da odpre disk iPoda. »Preveri iPod« ničesar ne zapiše."
 },
 "goNote": {
  "mac": "macOS enkrat zahteva vaše geslo, da preveri disk iPoda.",
  "windows": "Windows enkrat zahteva vaše dovoljenje, da preveri disk iPoda.",
  "linux": "Sistem zahteva vaše geslo, da odpre disk iPoda."
 },
 "cancelledNote": {
  "mac": "Preklicano. Nič ni bilo spremenjeno.",
  "windows": "Preklicano. Nič ni bilo spremenjeno.",
  "linux": "Preklicano. Nič ni bilo spremenjeno. Če za ta račun še niste nastavili gesla, kot na novem Steam Decku, odprite Konsole in vpišite passwd."
 },
 "resultHead": "Rezultati preverjanja",
 "resultRaw": "Celotno poročilo",
 "cancelled": {
  "mac": "Preverjanje je bilo preklicano. Nič ni bilo prebrano.",
  "windows": "Preverjanje je bilo preklicano. Nič ni bilo prebrano.",
  "linux": "Preverjanje je bilo preklicano. Nič ni bilo prebrano. Če za ta račun še niste nastavili gesla, kot na novem Steam Decku, odprite Konsole in vpišite passwd."
 },
 "failed": "Preverjanje ni uspelo: {error}",
 "rows": {
  "model": "Model",
  "format": "Format",
  "bootloader": "Zagonski nalagalnik",
  "partition": "Razdelek strojne programske opreme",
  "sector": "Velikost sektorja",
  "osos": "Glavna slika strojne programske opreme",
  "next": "Naslednja slika",
  "gap": "Prostor za nalagalnikom",
  "maxBoot": "Največji nalagalnik, ki gre na mesto",
  "method": "Prebrano prek",
  "patcherError": "ipodpatcher",
  "directError": "Neposredno branje",
  "refused": "Zavrnjeno"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Drug iPod (model {number})",
 "formatWin": "Windows (FAT32), »winpod«",
 "formatMac": "Mac (HFS+), »macpod«",
 "bootloaderYes": "{name, select, none {Nameščen, {n, plural, one {# bajt} two {# bajta} few {# bajti} other {# bajtov}}} other {Nameščen, {n, plural, one {# bajt} two {# bajta} few {# bajti} other {# bajtov}} ({name})}}",
 "bootloaderNo": "Ni nameščen",
 "bootloaderUnknown": "Neznano: diska ni bilo mogoče prebrati",
 "bytes": "{n, plural, one {# bajt} two {# bajta} few {# bajti} other {# bajtov}}",
 "osos": "na {offset}, dolžina {length}, nalagalnik na +{entry}",
 "methods": {
  "authopen": "authopen sistema macOS",
  "direct": "neposredno branje",
  "helper": "pomožni program",
  "classic": "lastne datoteke iPoda"
 },
 "run": {
  "headUpdate": "Posodabljanje na {version}",
  "headFinish": "Dokončevanje posodobitve na {version}",
  "headFolder": "Nameščanje iz mape",
  "sub": "Pustite iPod priključen.",
  "files": {
   "now": "Prenašanje {version}",
   "nowFolder": "Preverjanje datotek",
   "done": "Preneseno in preverjeno",
   "doneFolder": "Datoteke preverjene"
  },
  "ipod": {
   "now": "Preverjanje iPoda",
   "nowNote": {
    "mac": "macOS zahteva vaše geslo",
    "windows": "Windows zahteva dovoljenje",
    "linux": "Sistem zahteva vaše geslo"
   },
   "done": "iPod preverjen",
   "doneNote": "{model, select, photo {iPod photo, pripravljen na posodobitev} classic {iPod classic, pripravljen na posodobitev} other {iPod Video, pripravljen na posodobitev}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, pripravljen na RockWheel} classic {iPod classic, pripravljen na RockWheel} other {iPod Video, pripravljen na RockWheel}}"
  },
  "erase": {
   "now": "Brisanje iPoda in formatiranje za Windows",
   "nowNote": "Ne izključite iPoda",
   "done": "Izbrisano in formatirano za Windows",
   "checked": "{model, select, photo {iPod photo, formatiran za Mac} classic {iPod classic, pripravljen na formatiranje} other {iPod Video, formatiran za Mac}}"
  },
  "prepare": {
   "now": "Pripravljanje iPoda za zagon RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows znova zahteva dovoljenje"
   },
   "done": "iPod je pripravljen za zagon RockWheel",
   "doneNote": "Tudi lastna strojna programska oprema iPoda ostane"
  },
  "copy": "Kopiranje RockWheel {version}",
  "check": "Preverjanje kopije",
  "eject": {
   "mac": "Izvrženje",
   "windows": "Varna odstranitev"
  },
  "filesOf": "{total, plural, one {{done} od # datoteke} two {{done} od # datotek} few {{done} od # datotek} other {{done} od # datotek}}",
  "mbOf": "{done} od {total} MB",
  "stop": "Ustavi",
  "stopping": "Ustavitev po tej datoteki …"
 },
 "done": {
  "head": "RockWheel {version} je na vašem iPodu",
  "ejected": {
   "mac": "iPod je izvržen.",
   "windows": "iPod je varno odstranjen."
  },
  "next": "Izključite iPod. Sam se bo znova zagnal z {version}.",
  "firstSteps": {
   "mac": [
    "Izključite iPod. Če se ne zažene znova sam, držite Menu in srednji gumb, dokler se ne zažene.",
    "Znova ga priključite. V Finderju se prikaže kot iPod: od tam sinhronizirajte glasbo. V Finderju ne izberite Obnovi: to izbriše iPod in odstrani RockWheel.",
    "Izključite ga. Knjižnica se naloži, medtem ko teče vrstica napredka."
   ],
   "windows": [
    "Izključite iPod. Če se ne zažene znova sam, držite Menu in srednji gumb, dokler se ne zažene.",
    "Znova ga priključite. V iTunes se prikaže kot iPod: od tam sinhronizirajte glasbo. V iTunes ne izberite Obnovi: to izbriše iPod in odstrani RockWheel.",
    "Izključite ga. Knjižnica se naloži, medtem ko teče vrstica napredka."
   ],
   "linux": [
    "Izključite iPod. Če se ne zažene znova sam, držite Menu in srednji gumb, dokler se ne zažene.",
    "Znova ga priključite. Sinhronizirajte glasbo s Finderjem na Macu ali iTunesom na PC-ju ali nanj prekopirajte skladbe v upravitelju datotek: iPod jih doda v svojo knjižnico. Ne obnavljajte ga: to izbriše iPod in odstrani RockWheel.",
    "Izključite ga. Knjižnica se naloži, medtem ko teče vrstica napredka."
   ]
  },
  "convertedStep": "Znova ga priključite. V Finderju se prikaže kot iPod: tam ga sinhronizirajte in glasba se vrne iz Maca. V Finderju ne izberite Obnovi: to izbriše iPod in odstrani RockWheel.",
  "firstNote": "{model, select, photo {Če želite namesto tega zagnati izvirno strojno programsko opremo, med zagonom vklopite stikalo Hold.} classic {Če želite namesto tega zagnati Applovo programsko opremo, med zagonom vklopite stikalo Hold.} other {Če želite namesto tega zagnati izvirno strojno programsko opremo, na primer za video, med zagonom vklopite stikalo Hold.}}",
  "rewritten": "{n, plural, one {# datoteka je bila zapisana dvakrat: prva kopija se ni prebrala enako.} two {# datoteki sta bili zapisani dvakrat: prva kopija se ni prebrala enako.} few {# datoteke so bile zapisane dvakrat: prva kopija se ni prebrala enako.} other {# datotek je bilo zapisanih dvakrat: prva kopija se ni prebrala enako.}}",
  "gamesMissing": "Te datoteke nimajo dodatnih iger, zato so igre ostale, kot so bile.",
  "button": "Končano",
  "classicNote": {
   "mac": "V Finderju ne izberite Posodobi ali Obnovi: posodobitev odstrani zagonski nalagalnik RockWheela, obnovitev pa izbriše iPod.",
   "windows": "V iTunes ne izberite Posodobi ali Obnovi: posodobitev odstrani zagonski nalagalnik RockWheela, obnovitev pa izbriše iPod.",
   "linux": "V Finderju ali iTunes ne izberite Posodobi ali Obnovi: posodobitev odstrani zagonski nalagalnik RockWheela, obnovitev pa izbriše iPod."
  },
  "bootloaderOffered": "Zagonski nalagalnik tega iPoda morda še ni RockWheelov: »Znova namesti zagonski nalagalnik…« ga namesti prek načina posodobitve iPoda.",
  "bootloaderIfApple": "Izključite iPod. Njegove datoteke so posodobljene. Če nato zažene Applovo programsko opremo, »Znova namesti zagonski nalagalnik…« namesti zagonski nalagalnik RockWheela.",
  "rockboxBootloaderStays": "Izključite iPod. Njegove datoteke so posodobljene, Rockboxov zagonski nalagalnik pa jih, če obstaja, zažene. »Znova namesti zagonski nalagalnik…« ga zamenja z RockWheelovim, ki se namesti tudi, če se namesto tega zažene Applova programska oprema.",
  "descriptionUnread": {
   "mac": "Finder bo ta iPod prikazoval kot model s 120 GB: RockWheel tokrat ni mogel prebrati, kako se iPod sam opisuje. Da to popravite, ga znova priključite v Applovem načinu diska in zaženite RockWheel.",
   "windows": "iTunes bo ta iPod prikazoval kot model s 120 GB: RockWheel tokrat ni mogel prebrati, kako se iPod sam opisuje. Da to popravite, ga znova priključite v Applovem načinu diska, zaženite RockWheel in to dovolite, ko Windows vpraša.",
   "linux": "Finder in iTunes bosta ta iPod prikazovala kot model s 120 GB: RockWheel tokrat ni mogel prebrati, kako se iPod sam opisuje. Da to popravite, ga znova priključite v Applovem načinu diska, zaženite RockWheel in vnesite geslo, ko sistem vpraša."
  },
  "descriptionUnsaved": {
   "mac": "Finder bo ta iPod prikazoval kot model s 120 GB: RockWheel ni mogel shraniti, kako se iPod sam opisuje.",
   "windows": "iTunes bo ta iPod prikazoval kot model s 120 GB: RockWheel ni mogel shraniti, kako se iPod sam opisuje.",
   "linux": "Finder in iTunes bosta ta iPod prikazovala kot model s 120 GB: RockWheel ni mogel shraniti, kako se iPod sam opisuje."
  }
 },
 "errors": {
  "no_room": {
   "head": "iPod potrebuje še {short_mb} MB prostora",
   "text": {
    "mac": "Sprostite nekaj prostora (odstranite nekaj albumov v Finderju) in poskusite znova. Na iPodu ni bilo nič spremenjeno.",
    "windows": "Sprostite nekaj prostora (odstranite nekaj albumov v iTunes) in poskusite znova. Na iPodu ni bilo nič spremenjeno.",
    "linux": "Sprostite nekaj prostora (odstranite nekaj glasbe z iPoda) in poskusite znova. Na iPodu ni bilo nič spremenjeno."
   }
  },
  "download": {
   "head": "RockWheel ni bilo mogoče prenesti",
   "text": "Preverite internetno povezavo in pritisnite Nadaljuj."
  },
  "damaged": {
   "head": "Prenos je poškodovan",
   "text": "Kontrolne vsote se ne ujemajo, zato ni bilo nič kopirano. Poskusite znova pozneje."
  },
  "unknown_bootloader": {
   "head": "Zagonski nalagalnik ni pričakovani",
   "text": "Zagonski nalagalnik izdaje ni eden od tistih, ki jih aplikacija pozna. Nič ni bilo kopirano."
  },
  "missing": {
   "head": "Ta mapa nima RockWheela za ta iPod",
   "text": "Izberite mapo izdaje RockWheel ali mapo gradnje, v kateri je rockbox.zip."
  },
  "no_build": {
   "head": "Ta izdaja nima RockWheela za ta iPod",
   "text": "Namestite iz mape z RockWheelom za ta iPod ali počakajte na izdajo, ki ga ima. Nič ni bilo spremenjeno."
  },
  "archive": {
   "head": "Datotek ni mogoče prebrati",
   "text": "Arhiv strojne programske opreme je poškodovan ali ni RockWheel za ta iPod. Nič ni bilo kopirano."
  },
  "files": {
   "head": "Datotek ni mogoče prebrati",
   "text": "Kopirajte poročilo za prijavo težave."
  },
  "no_ipod": {
   "head": "iPod ni priključen",
   "text": "Priključite ga in pritisnite Nadaljuj."
  },
  "no_volume": {
   "head": "Glasbenega nosilca iPoda ni",
   "text": "Počakajte trenutek ali izključite iPod in ga znova priključite, nato pritisnite Nadaljuj."
  },
  "more_than_one": {
   "head": "Priključenih je več iPodov",
   "text": "Pustite priključenega le tistega, na katerega nameščate."
  },
  "mac_formatted": {
   "head": {
    "mac": "Ta iPod je formatiran za Mac",
    "windows": "Ta iPod ni formatiran za Windows"
   },
   "text": {
    "mac": "RockWheel potrebuje obliko zapisa Windows (FAT32). Vrnite se in izberite Izbriši in namesti RockWheel …, da jo spremenite. Nič ni bilo spremenjeno.",
    "windows": "RockWheel potrebuje format Windows (FAT32). Obnovite iPod v iTunes na tem računalniku: tako dobi FAT32 in se izbriše. Nič ni bilo spremenjeno.",
    "linux": "RockWheel potrebuje obliko Windows (FAT32), v Linuxu pa ta aplikacija oblike še ne zna spremeniti. Obnovite iPod v iTunesu na računalniku z Windows ali obliko spremenite z RockWheelom na Macu. Nič ni bilo spremenjeno."
   }
  },
  "erase_failed": {
   "head": "iPoda ni bilo mogoče izbrisati",
   "text": "Nova oblika zapisa se ni zapisala: iPod je takšen kot prej, formatiran za Mac, z vašo glasbo. Znova ga priključite in poskusite znova."
  },
  "erase_half": {
   "head": "iPod je ostal napol izbrisan",
   "text": "Na njegovem disku zdaj ni cele nobene oblike zapisa. Obnovite ga v Finderju: izberite iPod in kliknite Obnovi iPod, s čimer znova dobi Applovo programsko opremo in obliko Mac. Nato znova zaženite RockWheel. Če Finder iPoda ne vidi, ga najprej preklopite v diskovni način: držite Menu in Select, dokler se ne zažene znova, nato Select in Play."
  },
  "format_failed": {
   "head": "iPoda ni bilo mogoče formatirati",
   "text": "Izbrisan je, njegovega novega nosilca za glasbo pa ni bilo mogoče zapisati. Obnovite ga v Finderju: izberite iPod in kliknite Obnovi iPod. Nato znova zaženite RockWheel."
  },
  "erase_not_seen": {
   "head": "Mac ni videl nove oblike zapisa iPoda",
   "text": "iPod je izbrisan in formatiran za Windows, Applova programska oprema pa se na njem še vedno zažene. Izključite ga, ga znova priključite in zaženite RockWheel: namestitev se nadaljuje od tam. Ko bo RockWheel nameščen, sinhronizirajte iPod s Finderjem, da dobite glasbo nazaj."
  },
  "convert_refused": {
   "head": "RockWheel ne more spremeniti oblike zapisa tega iPoda",
   "text": "Njegov disk ni razdeljen tako, kot RockWheel pričakuje za iPod Video, photo ali classic, zato ni bilo nič izbrisano. Kopirajte poročilo za issue."
  },
  "not_supported": {
   "head": "Ta iPod ni podprt",
   "text": "RockWheel deluje na iPodu Video (5. in 5,5. generacija), iPodu photo in iPodu classic. Nič ni bilo spremenjeno."
  },
  "not_supported_layout": {
   "head": "Ta iPod ni podprt",
   "text": {
    "mac": "RockWheel deluje na iPodu Video (5. in 5,5. generacija) in na iPodu photo, disk tega iPoda pa ni urejen kot njihov. Če je eden od njiju, ga obnovite v Finderju (to ga izbriše), nato namestite RockWheel. Nič ni bilo spremenjeno.",
    "windows": "RockWheel deluje na iPodu Video (5. in 5,5. generacija) in na iPodu photo, disk tega iPoda pa ni urejen kot njihov. Če je eden od njiju, ga obnovite v iTunes ali Apple Devices (to ga izbriše), nato namestite RockWheel. Nič ni bilo spremenjeno.",
    "linux": "RockWheel deluje na iPodu Video (5. in 5,5. generacija) in iPodu photo, disk tega iPoda pa ni urejen kot njun. Če je eden od njiju, ga obnovite v Finderju na Macu ali v iTunesu na PC-ju (to ga izbriše), nato namestite RockWheel. Nič ni bilo spremenjeno."
   }
  },
  "old_firmware": {
   "head": "Ta iPod najprej potrebuje najnovejšo Applovo programsko opremo",
   "text": {
    "mac": "Ima Applovo programsko opremo {has}, RockWheel pa potrebuje {needs}. Izberite iPod v Finderju in kliknite Posodobi, ne Obnovi: posodobitev ohrani vašo glasbo. Nato znova zaženite RockWheel. Nič ni bilo spremenjeno.",
    "windows": "Ima Applovo programsko opremo {has}, RockWheel pa potrebuje {needs}. Izberite iPod v iTunesu in kliknite Posodobi, ne Obnovi: posodobitev ohrani vašo glasbo. Nato znova zaženite RockWheel. Nič ni bilo spremenjeno.",
    "linux": "Ima Applovo programsko opremo {has}, RockWheel pa potrebuje {needs}. Izberite iPod v Finderju na Macu ali v iTunesu na PC-ju in kliknite Posodobi, ne Obnovi: posodobitev ohrani vašo glasbo. Nato znova zaženite RockWheel. Nič ni bilo spremenjeno."
   },
   "classicWhy": "Posodobite ga, preden namestite RockWheel: poznejša posodobitev odstrani zagonski nalagalnik RockWheela."
  },
  "unreadable": {
   "head": "iPoda ni mogoče prebrati",
   "text": "Znova ga priključite in pritisnite Nadaljuj."
  },
  "not_allowed": {
   "head": "Geslo ni bilo sprejeto",
   "text": {
    "mac": "Za branje in pripravo diska iPoda je potrebno geslo skrbnika. Nič ni bilo spremenjeno.",
    "windows": "Za branje in pripravo diska iPoda je potrebno geslo skrbnika. Nič ni bilo spremenjeno.",
    "linux": "Za branje in pripravo diska iPoda je potrebno geslo skrbnika. Nič ni bilo spremenjeno. Če za ta račun še niste nastavili gesla, kot na novem Steam Decku, odprite Konsole in vpišite passwd."
   }
  },
  "no_password": {
   "head": "Sistem ni mogel zahtevati vašega gesla",
   "text": "Za odpiranje diska iPoda je potrebno vaše geslo. Na Steam Decku ga najprej nastavite: odprite Konsole in vpišite passwd. Nato poskusite znova. Nič ni bilo spremenjeno."
  },
  "no_udisks": {
   "head": "RockWheel potrebuje udisks2",
   "text": "iPod najde in odpre prek udisks2, ki na tem računalniku ne teče. Namestite paket udisks2 svojega sistema ali namestite RockWheel s skriptom v terminalu."
  },
  "no_bootloader_file": {
   "head": "Te datoteke ne morejo pripraviti novega iPoda",
   "text": "Prva namestitev potrebuje zagonski nalagalnik iz izdaje za ta iPod. Izberite mapo izdaje ali namestite najnovejšo izdajo. Nič ni bilo spremenjeno."
  },
  "prepare_refused": {
   "head": "iPoda ni mogoče pripraviti",
   "text": "Njegova strojna programska oprema ni razporejena, kot je pričakovano. Kopirajte poročilo za prijavo težave. Nič ni bilo spremenjeno."
  },
  "restore_ipod": {
   "head": "RockWheela ni mogoče namestiti na strojno programsko opremo tega iPoda",
   "text": {
    "mac": "Njegov razdelek strojne programske opreme je urejen tako, da ga namestitveni program ne more varno spremeniti, zato ni bilo nič spremenjeno. Obnovitev iPoda v Finderju ga uredi na novo: izberite ga in kliknite Obnovi iPod. To izbriše iPod in odstrani spremembe, ki so jih druge aplikacije naredile v Applovi programski opremi na njem; nato znova sinhronizirajte glasbo. Potem namestite RockWheel.",
    "windows": "Njegov razdelek strojne programske opreme je urejen tako, da ga namestitveni program ne more varno spremeniti, zato ni bilo nič spremenjeno. Obnovitev iPoda v iTunes ali Apple Devices ga uredi na novo. To izbriše iPod in odstrani spremembe, ki so jih druge aplikacije naredile v Applovi programski opremi na njem; nato znova sinhronizirajte glasbo. Potem namestite RockWheel.",
    "linux": "Njegova particija strojne programske opreme je urejena tako, da je namestitveni program ne more varno spremeniti, zato ni bilo nič spremenjeno. Obnovitev iPoda v Finderju na Macu ali v iTunesu na PC-ju jo uredi znova. To izbriše iPod in odstrani spremembe, ki so jih v Applovi programski opremi na njem naredile druge aplikacije; glasbo nato vrnite nanj. Potem namestite RockWheel."
   }
  },
  "cut_short": {
   "head": "Zadnja namestitev je bila prekinjena",
   "text": {
    "mac": "Kopija tega, kar je ta namestitev spremenila, je na tem računalniku poškodovana ali manjka, zato je RockWheel ne more ne dokončati ne razveljaviti. Strojna programska oprema iPoda je morda le napol spremenjena: obnovite iPod v Finderju (izberite ga in kliknite Obnovi iPod; to ga izbriše), nato namestite RockWheel.",
    "windows": "Kopija tega, kar je ta namestitev spremenila, je na tem računalniku poškodovana ali manjka, zato je RockWheel ne more ne dokončati ne razveljaviti. Strojna programska oprema iPoda je morda le napol spremenjena: obnovite iPod v iTunes ali Apple Devices (to ga izbriše), nato namestite RockWheel.",
    "linux": "Kopija na tem računalniku tega, kar je spremenila tista namestitev, je poškodovana ali manjka, zato je RockWheel ne more ne dokončati ne razveljaviti. Strojna programska oprema iPoda je morda napol spremenjena: obnovite iPod v Finderju na Macu ali v iTunesu na PC-ju (to ga izbriše), nato namestite RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel ni mogel shraniti varnostne kopije",
   "text": "Najprej na tem računalniku shrani kopijo tega, kar spreminja, in tega ni mogel. Nič ni bilo spremenjeno."
  },
  "backup_room": {
   "head": "Na tem računalniku ni prostora za varnostno kopijo",
   "text": "Preden RockWheel spremeni iPod, na tem računalniku shrani kopijo tega, kar spreminja, za to pa potrebuje {short_mb} MB prostora. Sprostite nekaj prostora in pritisnite Nadaljuj. Nič ni bilo spremenjeno."
  },
  "unmount": {
   "head": "iPod je v uporabi",
   "text": "{by, select, none {Zaprite vsa okna na iPodu in pritisnite Nadaljuj. Nič ni bilo spremenjeno.} other {iPod uporablja {by}. Zaprite ga in pritisnite Nadaljuj. Nič ni bilo spremenjeno.}}"
  },
  "rolled_back": {
   "head": "iPoda ni bilo mogoče pripraviti",
   "text": "Zapisano se ni prebralo enako, zato je RockWheel vrnil iPod v prejšnje stanje. Znova ga priključite in pritisnite Nadaljuj za nov poskus."
  },
  "restore_failed": {
   "head": "iPod je ostal napol pripravljen",
   "text": "RockWheel je na tem računalniku shranil, kar je spremenil. Znova priključite iPod in pritisnite Nadaljuj: najprej dokonča ali razveljavi spremembo. Če se iPod medtem ne zažene, njegov način diska še vedno deluje: med ponovnim zagonom držite srednji gumb in Play."
  },
  "backup_copy": {
   "head": "RockWheel ni mogel shraniti svoje varnostne kopije",
   "text": "Varnostne kopije iPoda ni bilo mogoče kopirati v lastno mapo aplikacije, zato je ostala tam, kjer piše v poročilu. Kopirajte poročilo za prijavo težave."
  },
  "fda_refused": {
   "head": "macOS še vedno zavrača disk iPoda",
   "text": "Popoln dostop do diska je vklopljen, a macOS vseeno ni pustil RockWheel do diska iPoda. Kopirajte poročilo za prijavo težave. Nič ni bilo spremenjeno."
  },
  "prepare_failed": {
   "head": "iPoda ni bilo mogoče pripraviti",
   "text": "Na iPodu ni bilo nič spremenjeno. Podrobnosti povedo zakaj; pritisnite Nadaljuj za nov poskus in kopirajte poročilo, če se ponovi."
  },
  "check_unknown": {
   "head": "Diska iPoda ni bilo mogoče prebrati",
   "text": "Znova priključite iPod in pritisnite Nadaljuj. Nič ni bilo spremenjeno."
  },
  "check_failed": {
   "head": "iPoda ni bilo mogoče preveriti",
   "text": "Znova priključite iPod in pritisnite Nadaljuj. Nič ni bilo spremenjeno."
  },
  "ipod_changed": {
   "head": "iPod se je spremenil",
   "text": "Priključite samo iPod, s katerim ste začeli, nato poskusite znova."
  },
  "write": {
   "head": "Kopiranje se je ustavilo",
   "text": "Znova priključite iPod in pritisnite Nadaljuj: posodobitev se nadaljuje od tu. Do takrat iPod zažene svojo prejšnjo različico."
  },
  "full": {
   "head": "iPod je poln",
   "text": "Sprostite nekaj prostora in pritisnite Nadaljuj. Do takrat iPod zažene svojo prejšnjo različico."
  },
  "read": {
   "head": "Kopije ni bilo mogoče znova prebrati",
   "text": "Znova priključite iPod in pritisnite Nadaljuj, da jo znova preverite."
  },
  "remount": {
   "head": "Kopije ni bilo mogoče preveriti",
   "text": "{by, select, none {Zaprite vsa okna Finderja na iPodu in pritisnite Nadaljuj.} other {iPod uporablja {by}. Zaprite ga in pritisnite Nadaljuj.}}",
   "lost": "Glasbeni nosilec iPoda se ni znova priklopil, potem ko ga je RockWheel za preverjanje odklopil. Znova priključite iPod in pritisnite Nadaljuj, da znova preverite kopijo.",
   "otherDisk": "Nosilec iPoda se je vrnil na disku, za katerega RockWheel ne more potrditi, da je ta iPod, zato z njega ni bilo nič prebrano. Priključite samo iPod, s katerim ste začeli, in pritisnite Nadaljuj.",
   "busy": "Nosilec iPoda je ostal v uporabi, zato ga za preverjanje ni bilo mogoče odklopiti, macOS pa ni povedal, kaj ga uporablja. Zaprite vse aplikacije, ki bi lahko uporabljale iPod, in pritisnite Nadaljuj."
  },
  "mismatch": {
   "head": "Kopija se dvakrat ni ujemala",
   "text": "Datoteka se je po ponovnem zapisu prebrala drugače. iPod ima morda težavo z diskom: kopirajte poročilo za prijavo težave, nato pritisnite Nadaljuj za še en poskus."
  },
  "generic": {
   "head": "Nekaj je šlo narobe",
   "text": "Kopirajte poročilo za prijavo težave."
  },
  "afterErase": "iPod je izbrisan in ima zdaj obliko zapisa Windows; Applova programska oprema se na njem še vedno zažene. Kliknite Nadaljuj, da namestite RockWheel. Ko bo nameščen, sinhronizirajte iPod s Finderjem, da dobite glasbo nazaj.",
  "erasedNote": "iPod je že izbrisan in ima obliko zapisa Windows: ko bo RockWheel nameščen, ga sinhronizirajte s Finderjem, da dobite glasbo nazaj.",
  "nothingChanged": "Nič ni bilo spremenjeno.",
  "cancelledHead": "Okno za geslo je bilo preklicano",
  "classic_erase_failed": {
   "head": "iPoda ni bilo mogoče izbrisati",
   "text": "Novi format se ni prijel: iPod je tak, kot je bil, z vašo glasbo. Znova ga priključite in poskusite znova."
  },
  "classic_unfinished": {
   "head": "Prehod iPoda na format Windows se ni končal",
   "text": "iPod je izbrisan. Znova ga priključite v Applovem načinu diska in zaženite RockWheel: iPod bo formatiral še enkrat. Ne formatirajte ga v sistemu Windows."
  },
  "classic_damaged": {
   "head": "Diska iPoda ni bilo mogoče vrniti v prejšnje stanje",
   "text": "iPod je izbrisan. Obnovite ga v Finderju ali iTunes: to ga znova formatira, sinhronizacija pa vam vrne glasbo. Kopirajte poročilo za issue."
  },
  "classic_not_seen": {
   "head": "Računalnik novega formata iPoda ni videl",
   "text": "iPod je izbrisan in formatiran za Windows. Izključite ga, znova ga priključite v Applovem načinu diska in zaženite RockWheel: namestil bo od tam."
  },
  "remove_failed": {
   "head": "RockWheela ni bilo mogoče odstraniti",
   "text": "Nič ni bilo spremenjeno. Podrobnosti povedo zakaj."
  },
  "remove_damaged": {
   "head": "Particija strojne programske opreme iPoda je morda poškodovana",
   "text": "Zapisano se ni prebralo enako, stare vsebine pa ni bilo mogoče vrniti. Obnovite iPod v Finderju ali iTunes: to ga izbriše, sinhronizacija pa vam vrne glasbo. Kopirajte poročilo za issue."
  },
  "remove_nothing": {
   "head": "Na tem iPodu ni zagonskega nalagalnika RockWheela",
   "text": "Že zaganja Applovo programsko opremo. Nič ni bilo spremenjeno."
  }
 },
 "stopped": {
  "head": "Ustavljeno",
  "text": "Posodobitev ni dokončana. Do takrat iPod zažene svojo prejšnjo različico. Aplikacija bo naslednjič ponudila, da jo dokonča.",
  "textEarly": "Na iPodu ni bilo nič spremenjeno."
 },
 "copyReport": "Kopiraj poročilo",
 "copied": "Kopirano",
 "continueButton": "Nadaljuj",
 "finishButton": "Dokončaj posodobitev",
 "back": "Nazaj",
 "details": "Podrobnosti",
 "fda": {
  "head": "Dovolite RockWheel dostop do diska iPoda",
  "text": "macOS ni dovolil RockWheel brati ali pripraviti diska iPoda, niti z vašim geslom. Enkrat potrebuje popoln dostop do diska:",
  "steps": [
   "Odprite Sistemske nastavitve › Zasebnost in varnost › Popoln dostop do diska.",
   "Vklopite RockWheel. Če ga ni na seznamu, ga dodajte z gumbom +: je v mapi Aplikacije.",
   "Če macOS zahteva zaprtje RockWheel, to dovolite in ga znova odprite.",
   "Pritisnite Poskusi znova."
  ],
  "open": "Odpri nastavitve",
  "again": "Poskusi znova",
  "note": "RockWheel ga uporablja samo za disk iPoda. Dostop lahko pozneje znova izklopite."
 },
 "options": {
  "head": "Možnosti",
  "games": {
   "title": "Dodatne igre",
   "text": "Osem iger iz Rockboxa v Dodatki › Igre, posodobljenih z vsako posodobitvijo.",
   "always": "Igre {games} so vedno na voljo.",
   "pendingOn": "Dodatne igre se dodajo ob namestitvi ali posodobitvi.",
   "pendingOff": "Dodatne igre se odstranijo ob namestitvi ali posodobitvi.",
   "pendingAdd": "{n, plural, one {Igra {games} se doda ob namestitvi ali posodobitvi.} two {Igri {games} se dodata ob namestitvi ali posodobitvi.} few {Igre {games} se dodajo ob namestitvi ali posodobitvi.} other {Igre {games} se dodajo ob namestitvi ali posodobitvi.}}",
   "pendingDrop": "{n, plural, one {Igra {games} se odstrani ob namestitvi ali posodobitvi.} two {Igri {games} se odstranita ob namestitvi ali posodobitvi.} few {Igre {games} se odstranijo ob namestitvi ali posodobitvi.} other {Igre {games} se odstranijo ob namestitvi ali posodobitvi.}}",
   "noIpod": "Za izbiro priključite iPod.",
   "noGames": "Najnovejša izdaja nima dodatnih iger za ta iPod.",
   "names": {
    "2048": "2048",
    "bubbles": "Mehurčki",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Opeke",
    "solitaire": "Pasjansa",
    "jewels": "Dragulji",
    "minesweeper": "Minolovec",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Mape seznamov predvajanja",
   "text": {
    "mac": "Finder ne sinhronizira map seznamov predvajanja v ta iPod. Prenesite jih iz Music in pojavile se bodo po naslednji sinhronizaciji.",
    "windows": "iTunes ne sinhronizira map seznamov predvajanja v ta iPod. Prenesite jih iz iTunes in pojavile se bodo po naslednji sinhronizaciji."
   },
   "more": {
    "mac": "Ko spremenite mape, jih znova prenesite. Na iPod gredo samo imena map in kateri seznami so v njih.",
    "windows": "Ko spremenite mape, jih znova prenesite. Na iPod gredo samo imena map in kateri seznami so v njih."
   },
   "hint": {
    "mac": "macOS enkrat vpraša, ali sme RockWheel brati vaše sezname predvajanja v Music.",
    "windows": "Potreben je iTunes s spletnega mesta Apple: različice iz trgovine Microsoft Store ni mogoče brati."
   },
   "go": {
    "mac": "Prenesi iz Music",
    "windows": "Prenesi iz iTunes"
   },
   "reading": {
    "mac": "Branje vaših seznamov predvajanja v Music …",
    "windows": "Branje vaših seznamov predvajanja v iTunes …"
   },
   "done": "{folders, plural, one {# mapa s {playlists, plural, one {# seznamom} two {# seznamoma} few {# seznami} other {# seznami}} je prenesena na iPod. Pojavila se bo po naslednji sinhronizaciji.} two {# mapi s {playlists, plural, one {# seznamom} two {# seznamoma} few {# seznami} other {# seznami}} sta preneseni na iPod. Pojavili se bosta po naslednji sinhronizaciji.} few {# mape s {playlists, plural, one {# seznamom} two {# seznamoma} few {# seznami} other {# seznami}} so prenesene na iPod. Pojavile se bodo po naslednji sinhronizaciji.} other {# map s {playlists, plural, one {# seznamom} two {# seznamoma} few {# seznami} other {# seznami}} je prenesenih na iPod. Pojavile se bodo po naslednji sinhronizaciji.}}",
   "none": {
    "mac": "Music nima map seznamov predvajanja, zato ni bilo nič zapisano: iPod obdrži mape, ki jih ima. Če se je Music pravkar odprl, počakajte, da se naloži knjižnica, in poskusite znova.",
    "windows": "iTunes nima map seznamov predvajanja, zato ni bilo nič zapisano: iPod obdrži mape, ki jih ima. Če se je iTunes pravkar odprl, počakajte, da se naloži knjižnica, in poskusite znova."
   },
   "needsRockWheel": "Najprej namestite RockWheel, ker gredo mape v njegovo lastno mapo na iPodu.",
   "openAutomation": "Odpri nastavitve",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel nima dovoljenja za branje Music. V Sistemske nastavitve › Zasebnost in varnost › Avtomatizacija vklopite Music pod RockWheel in poskusite znova. Nič ni bilo zapisano.",
     "windows": "iTunes je zavrnil. Nič ni bilo zapisano."
    },
    "no_answer": {
     "mac": "Music se ni odzval. Odprite Music, zaprite vsa okna, ki jih prikazuje, in poskusite znova. Nič ni bilo zapisano.",
     "windows": "iTunes se ni odzval. Odprite iTunes, zaprite vsa okna, ki jih prikazuje, in poskusite znova. Nič ni bilo zapisano."
    },
    "no_itunes": "iTunes ni bil dosegljiv. Namestite iTunes s spletnega mesta Apple (različice iz trgovine Microsoft Store ni mogoče brati), ga enkrat odprite in poskusite znova. Nič ni bilo zapisano.",
    "unreadable": {
     "mac": "Odgovora Music ni bilo mogoče prebrati. Nič ni bilo zapisano.",
     "windows": "Odgovora iTunes ni bilo mogoče prebrati. Nič ni bilo zapisano."
    },
    "failed": {
     "mac": "Branje seznamov predvajanja v Music ni uspelo. Nič ni bilo zapisano.",
     "windows": "Branje seznamov predvajanja v iTunes ni uspelo. Nič ni bilo zapisano."
    },
    "no_rockwheel": "Najprej namestite RockWheel: mape gredo v njegovo lastno mapo na iPodu. Nič ni bilo zapisano.",
    "no_ipod": "Priključite iPod in poskusite znova. Nič ni bilo zapisano.",
    "more_than_one": "Priključenih je več iPodov. Pustite samo enega in poskusite znova. Nič ni bilo zapisano.",
    "mac_formatted": "Ta iPod najprej potrebuje format Windows (FAT32). Nič ni bilo zapisano.",
    "no_volume": "Glasbenega nosilca iPoda ni. Počakajte trenutek in poskusite znova. Nič ni bilo zapisano.",
    "ipod_changed": "iPod se je spremenil med branjem seznamov. Znova ga priključite in poskusite znova. Nič ni bilo zapisano.",
    "write": "Map ni bilo mogoče zapisati na iPod. Znova ga priključite in jih znova prenesite.",
    "generic": "Nekaj je šlo narobe. Nič ni bilo zapisano."
   }
  },
  "covers": {
   "title": "Ovitki",
   "line": {
    "awaitingSync": "Ovitki še niso sinhronizirani. Sinhronizirajte iPod.",
    "waiting": "{n, plural, one {# ovitek še ni sinhroniziran. Znova sinhronizirajte.} two {# ovitka še nista sinhronizirana. Znova sinhronizirajte.} few {# ovitki še niso sinhronizirani. Znova sinhronizirajte.} other {# ovitkov še ni sinhroniziranih. Znova sinhronizirajte.}}",
    "cantShow": "{n, plural, =1 {1 ovitka ni mogoče prikazati na iPodu. Kliknite gumb spodaj, da naredite kopijo, ki jo lahko prikaže.} one {# ovitka ni mogoče prikazati na iPodu. Kliknite gumb spodaj, da naredite kopije, ki jih lahko prikaže.} two {# ovitkov ni mogoče prikazati na iPodu. Kliknite gumb spodaj, da naredite kopije, ki jih lahko prikaže.} few {# ovitkov ni mogoče prikazati na iPodu. Kliknite gumb spodaj, da naredite kopije, ki jih lahko prikaže.} other {# ovitkov ni mogoče prikazati na iPodu. Kliknite gumb spodaj, da naredite kopije, ki jih lahko prikaže.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# skladba nima ovitka v Music. Dodajte ga v Music in sinhronizirajte.} two {# skladbi nimata ovitka v Music. Dodajte ga v Music in sinhronizirajte.} few {# skladbe nimajo ovitka v Music. Dodajte ga v Music in sinhronizirajte.} other {# skladb nima ovitka v Music. Dodajte ga v Music in sinhronizirajte.}}",
     "windows": "{n, plural, one {# skladba nima ovitka v iTunes. Dodajte ga v iTunes in sinhronizirajte.} two {# skladbi nimata ovitka v iTunes. Dodajte ga v iTunes in sinhronizirajte.} few {# skladbe nimajo ovitka v iTunes. Dodajte ga v iTunes in sinhronizirajte.} other {# skladb nima ovitka v iTunes. Dodajte ga v iTunes in sinhronizirajte.}}",
     "linux": "{n, plural, one {# skladba nima ovitka v aplikaciji, s katero sinhronizirate. Dodajte ga tam in sinhronizirajte.} two {# skladbi nimata ovitka v aplikaciji, s katero sinhronizirate. Dodajte ga tam in sinhronizirajte.} few {# skladbe nimajo ovitka v aplikaciji, s katero sinhronizirate. Dodajte ga tam in sinhronizirajte.} other {# skladb nima ovitka v aplikaciji, s katero sinhronizirate. Dodajte ga tam in sinhronizirajte.}}"
    },
    "blurry": "Nekateri ovitki so v glavnem meniju videti zamegljeni. Na iPodu izberite »Znova ustvari sinhronizirane ovitke« in sinhronizirajte.",
    "allFine": "Vsi ovitki so na iPodu."
   },
   "go": "Naredi ovitke za ročno dodane skladbe",
   "goCount": "{n, plural, one {Naredi ovitke za # ročno dodano skladbo} two {Naredi ovitke za # ročno dodani skladbi} few {Naredi ovitke za # ročno dodane skladbe} other {Naredi ovitke za # ročno dodanih skladb}}",
   "synced": "Sinhronizirane skladbe dobijo ovitke iz vašega računalnika.",
   "allSynced": "Vse skladbe na tem iPodu so sinhronizirane. Njihovi ovitki prihajajo iz vašega računalnika."
  },
  "extcovers": {
   "hint": "Slike so iz samih skladb ali iz cover.jpg ali folder.jpg poleg njih.",
   "stop": "Ustavi",
   "stopping": "Ustavljanje …",
   "reading": "Branje skladb na iPodu …",
   "readingCount": "Branje skladb na iPodu … {done} od {total}",
   "making": "Izdelava ovitkov … {done} od {total}",
   "writing": "Zapisovanje ovitkov na iPod …",
   "done": "{n, plural, one {# ovitek je šel na iPod.} two {# ovitka sta šla na iPod.} few {# ovitki so šli na iPod.} other {# ovitkov je šlo na iPod.}}",
   "leftOut": "{n, plural, one {# ni šel zraven. iPod ga naredi sam, če ga zmore.} two {# nista šla zraven. iPod sam naredi tiste, ki jih zmore.} few {# niso šli zraven. iPod sam naredi tiste, ki jih zmore.} other {# jih ni šlo zraven. iPod sam naredi tiste, ki jih zmore.}}",
   "clashing": "{n, plural, one {# slika je prepuščena iPodu: začne in konča se kot druga in iPod bi ju zamenjal.} two {# sliki sta prepuščeni iPodu: vsaka se začne in konča kot druga in iPod bi ju zamenjal.} few {# slike so prepuščene iPodu: vsaka se začne in konča kot druga in iPod bi jih zamenjal.} other {# slik je prepuščenih iPodu: vsaka se začne in konča kot druga in iPod bi jih zamenjal.}}",
   "undecodable": "{n, plural, one {# slike ni bilo mogoče prebrati.} two {# slik ni bilo mogoče prebrati.} few {# slik ni bilo mogoče prebrati.} other {# slik ni bilo mogoče prebrati.}}",
   "eject": "Izvrzite ga in pojavili se bodo, ko bo posodobil svojo knjižnico.",
   "noPictures": "Nobena od ročno dodanih skladb nima slike, ne v skladbi ne poleg nje.",
   "allKnown": "iPod že ima ovitke vseh ročno dodanih skladb.",
   "knownRest": "Ostale iPod že ima.",
   "unreadable": "Slik teh skladb ni bilo mogoče prebrati. Nič ni bilo zapisano.",
   "noRoom": "Na iPodu ni prostora za ovitke. Sprostite prostor in poskusite znova. Nič ni bilo zapisano.",
   "stopped": "Ustavljeno. Nič ni bilo zapisano.",
   "needsRockWheel": "Najprej namestite RockWheel, ker gredo ovitki v njegovo lastno mapo na iPodu.",
   "errors": {
    "older": "Najprej posodobite RockWheel: različica na tem iPodu ne sprejema ovitkov iz računalnika. Nič ni bilo zapisano.",
    "read": "Skladb na iPodu ni bilo mogoče prebrati. Znova ga priključite in poskusite znova. Nič ni bilo zapisano.",
    "not_allowed": "macOS ne dovoli, da RockWheel bere iPod: dovolite to v Sistemske nastavitve › Zasebnost in varnost › Datoteke in mape › RockWheel › Izmenljivi nosilci. Nič ni bilo zapisano.",
    "not_allowed_old": "macOS ne dovoli, da RockWheel bere iPod: dovolite to v Sistemske nastavitve › Varnost in zasebnost › Zasebnost › Datoteke in mape › RockWheel › Izmenljivi nosilci. Nič ni bilo zapisano.",
    "write": "Ovitkov ni bilo mogoče zapisati na iPod. Znova ga priključite in poskusite znova."
   }
  },
  "damaged": {
   "title": "Poškodovane datoteke",
   "none": "iPod ni opazil nobene poškodovane datoteke.",
   "songs": "{n, plural, one {# skladba je poškodovana.} two {# skladbi sta poškodovani.} few {# skladbe so poškodovane.} other {# skladb je poškodovanih.}}",
   "albums": "{n, plural, one {Ovitki # albuma so poškodovani.} two {Ovitki # albumov so poškodovani.} few {Ovitki # albumov so poškodovani.} other {Ovitki # albumov so poškodovani.}}",
   "both": "{songs, plural, one {# skladba} two {# skladbi} few {# skladbe} other {# skladb}} in {albums, plural, one {ovitki # albuma} two {ovitki # albumov} few {ovitki # albumov} other {ovitki # albumov}} so poškodovani.",
   "pictures": "{n, plural, one {iPod ne more prebrati # slike.} two {iPod ne more prebrati # slik.} few {iPod ne more prebrati # slik.} other {iPod ne more prebrati # slik.}}",
   "review": "Preglej …",
   "under": {
    "mac": "RockWheel najde poškodovane datoteke v dnevnikih, ki jih iPod zapiše ob vsaki priključitvi. Seznam ostane na tem Macu.",
    "windows": "RockWheel najde poškodovane datoteke v dnevnikih, ki jih iPod zapiše ob vsaki priključitvi. Seznam ostane na tem računalniku.",
    "linux": "RockWheel najde poškodovane datoteke v dnevnikih, ki jih iPod zapiše ob vsaki priključitvi. Seznam ostane na tem računalniku."
   }
  },
  "language": {
   "title": "Jezik",
   "automatic": "Samodejno: {language}"
  }
 },
 "logs": {
  "head": "Pošlji dnevnike iPoda",
  "sub": "RockWheel da te datoteke z iPoda v en zip v mapi Prenosi. Zip pošljete sami, po e-pošti ali prek GitHuba.",
  "what": {
   "health": "napake, baterija, spanje in hitrosti procesorja",
   "crash": "zrušitve in zamrznitve",
   "accessory": "sporočila med iPodom in avtomobilom, priklopno postajo ali daljinskim upravljalnikom",
   "drive": "model in zmožnosti diska, brez serijske številke",
   "older": "starejši vnosi iz {name}"
  },
  "tooBig": "več kot 1 MB, izpuščeno",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "približno {size}",
  "hide": "Izpusti imena skladb in poti",
  "named": "{n, plural, =0 {Nobena vrstica nima imena skladbe, albuma ali datoteke.} =1 {1 vrstica ima ime skladbe, albuma ali datoteke. Namesto njega bo <song 1>, <album 1> ali podobno.} one {# vrstica ima imena skladb, albumov ali datotek. Namesto njih bodo <song 1>, <album 1> in tako naprej.} two {# vrstici imata imena skladb, albumov ali datotek. Namesto njih bodo <song 1>, <album 1> in tako naprej.} few {# vrstice imajo imena skladb, albumov ali datotek. Namesto njih bodo <song 1>, <album 1> in tako naprej.} other {# vrstic ima imena skladb, albumov ali datotek. Namesto njih bodo <song 1>, <album 1> in tako naprej.}}",
  "car": "Imena v sporočilih med iPodom in avtomobilom so prav tako izpuščena.",
  "githubHides": "Za GitHub so imena skladb in poti vedno izpuščena.",
  "note": "Kaj se je zgodilo? (neobvezno)",
  "notePublic": "Na GitHubu je vaša opomba javna. Postane naslov in besedilo issueja.",
  "placeholder": "Na primer: iPod je zamrznil po odprtju Cover Flowa.",
  "preview": "Pokaži, kaj bo poslano",
  "legend": "Označene besede stojijo namesto imen. Drugo je natanko tako, kot ga je zapisal iPod.",
  "legendRaw": "To je natanko tako, kot je zapisal iPod.",
  "ways": "E-pošta gre samo avtorju RockWheela. Issue na GitHubu in dnevnike v njem lahko prebere vsak.",
  "cancel": "Prekliči",
  "github": "Odpri issue na GitHubu",
  "email": "Ustvari e-pošto",
  "done": "Končano",
  "reading": "Branje dnevnikov na iPodu …",
  "busy": "Počakajte, da RockWheel konča z iPodom, nato poskusite znova.",
  "readFailed": "Dnevnikov z iPoda ni bilo mogoče prebrati. Znova ga priključite, nato poskusite še enkrat.",
  "none": "Ta iPod še nima dnevnikov.",
  "saveFailed": "Zipa ni bilo mogoče shraniti v mapo Prenosi.",
  "saved": "{hidden, select, yes {{zip} je v Prenosih, brez imen skladb in poti.} other {{zip} je v Prenosih, z dnevniki natanko takimi, kot jih je zapisal iPod.}}",
  "mail": {
   "head": "Vaša e-pošta je pripravljena",
   "composed": {
    "mac": "V Mailu je novo sporočilo za avtorja RockWheela, z zipom in vašo opombo. Preglejte sporočilo, nato v Mailu kliknite Pošlji.",
    "windows": "V vašem e-poštnem programu je novo sporočilo za avtorja RockWheela, z zipom in vašo opombo. Preglejte sporočilo, nato ga pošljite."
   },
   "composedNote": "V vašem e-poštnem programu je novo sporočilo za avtorja RockWheela, z vašo opombo. Preglejte sporočilo, nato ga pošljite.",
   "ifMissing": "Če zipa ni v sporočilu, ga povlecite vanj iz mape Prenosi.",
   "dragIn": "Povlecite zip v sporočilo iz mape Prenosi.",
   "anyAccount": "Zip lahko pošljete tudi s katerega koli e-poštnega računa na {address}.",
   "noApp": "Noben e-poštni program se ni odprl. Pošljite zip s katerega koli e-poštnega računa na {address}."
  },
  "issue": {
   "head": "Dokončajte issue na GitHubu",
   "opened": "Nov issue je odprt v brskalniku. Vaša opomba, model iPoda in obe različici so že vpisani.",
   "noBrowser": "Brskalnik se ni odprl. Ustvarite issue na {address}, nato povlecite zip v njegovo besedilo.",
   "steps": [
    "Prijavite se v GitHub, če vas vpraša.",
    "Povlecite zip iz mape Prenosi v besedilo issueja.",
    "Kliknite Create."
   ],
   "publicHead": "Issue je javen.",
   "public": "Njega in dnevnike lahko prebere vsak, zato so za GitHub imena skladb in poti vedno izpuščena."
  }
 },
 "report": {
  "head": "Poškodovane datoteke na iPodu",
  "sub": "{since, select, none {Ko datoteko popravite, izgine s tega seznama po naslednjem posodabljanju knjižnice na iPodu.} other {iPod jih najde od {since}. Ko datoteko popravite, izgine s tega seznama po naslednjem posodabljanju knjižnice na iPodu.}}",
  "synced": "Sinhronizirana",
  "syncedSongs": "{n, plural, one {# sinhronizirana skladba} two {# sinhronizirani skladbi} few {# sinhronizirane skladbe} other {# sinhroniziranih skladb}}",
  "how": "{how, select, before {ustavila se je pred kakršnim koli zvokom} after {ustavila se je, ko se je že začela predvajati} other {njenih oznak ni bilo mogoče prebrati}}",
  "now": "{now, select, gone {medtem izbrisana} other {medtem zamenjana}}",
  "picture": "{p, select, folder {slika mape} other {slika v skladbi}}",
  "frozeFile": "Datoteka {format} velikosti {size}",
  "songs": "{n, plural, one {# skladba} two {# skladbi} few {# skladbe} other {# skladb}}",
  "songsNamed": "{n, plural, one {# skladba z imenom} two {# skladbi z imenom} few {# skladbe z imenom} other {# skladb z imenom}}",
  "allOf": "{n, plural, =1 {edina skladba mape} one {vsa mapa, # skladba} two {vsa mapa, # skladbi} few {vsa mapa, # skladbe} other {vsa mapa, # skladb}}",
  "ofIts": "{n} od {total, plural, one {# skladbe mape} two {# skladb mape} few {# skladb mape} other {# skladb mape}}",
  "more": {
   "songs": "{n, plural, one {Pokaži še # skladbo} two {Pokaži še # skladbi} few {Pokaži še # skladbe} other {Pokaži še # skladb}}",
   "files": "{n, plural, one {Pokaži še # datoteko} two {Pokaži še # datoteki} few {Pokaži še # datoteke} other {Pokaži še # datotek}}",
   "albums": "{n, plural, one {Pokaži še # album} two {Pokaži še # albuma} few {Pokaži še # albume} other {Pokaži še # albumov}}",
   "pictures": "{n, plural, one {Pokaži še # sliko} two {Pokaži še # sliki} few {Pokaži še # slike} other {Pokaži še # slik}}"
  },
  "named": {
   "plays": "{n, plural, one {iPod naenkrat poimenuje le nekaj skladb, zato še # neuspelo predvajanje nima imena.} two {iPod naenkrat poimenuje le nekaj skladb, zato še # neuspeli predvajanji nimata imena.} few {iPod naenkrat poimenuje le nekaj skladb, zato še # neuspela predvajanja nimajo imena.} other {iPod naenkrat poimenuje le nekaj skladb, zato še # neuspelih predvajanj nima imena.}}",
   "albums": "{total, plural, one {iPod je poimenoval prvih {n} od # albuma. Ena ponovna izdelava ovitkov popravi vse.} two {iPod je poimenoval prvih {n} od # albumov. Ena ponovna izdelava ovitkov popravi vse.} few {iPod je poimenoval prvih {n} od # albumov. Ena ponovna izdelava ovitkov popravi vse.} other {iPod je poimenoval prvih {n} od # albumov. Ena ponovna izdelava ovitkov popravi vse.}}",
   "some": "{total, plural, one {iPod je poimenoval {n} od #. Naenkrat jih poimenuje le nekaj. Popravite te in izvrzite iPod. Po njegovem posodabljanju knjižnice ga znova priključite, da vidite naslednje.} two {iPod je poimenoval {n} od #. Naenkrat jih poimenuje le nekaj. Popravite te in izvrzite iPod. Po njegovem posodabljanju knjižnice ga znova priključite, da vidite naslednje.} few {iPod je poimenoval {n} od #. Naenkrat jih poimenuje le nekaj. Popravite te in izvrzite iPod. Po njegovem posodabljanju knjižnice ga znova priključite, da vidite naslednje.} other {iPod je poimenoval {n} od #. Naenkrat jih poimenuje le nekaj. Popravite te in izvrzite iPod. Po njegovem posodabljanju knjižnice ga znova priključite, da vidite naslednje.}}",
   "list": "{total, plural, one {Seznam iPoda poimenuje {n} od #. Ko popravite te, bo naslednje posodabljanje knjižnice navedlo ostale.} two {Seznam iPoda poimenuje {n} od #. Ko popravite te, bo naslednje posodabljanje knjižnice navedlo ostale.} few {Seznam iPoda poimenuje {n} od #. Ko popravite te, bo naslednje posodabljanje knjižnice navedlo ostale.} other {Seznam iPoda poimenuje {n} od #. Ko popravite te, bo naslednje posodabljanje knjižnice navedlo ostale.}}"
  },
  "groups": {
   "left_out": {
    "title": "Skladbe, izpuščene iz knjižnice",
    "text": "{n, plural, =1 {iPod ne more prebrati njenih oznak, zato je ne pokaže v Glasbi. Na iPod je bila kopirana brez sinhronizacije.} one {iPod ne more prebrati njihovih oznak, zato jih ne pokaže v Glasbi. Na iPod so bile kopirane brez sinhronizacije.} two {iPod ne more prebrati njunih oznak, zato ju ne pokaže v Glasbi. Na iPod sta bili kopirani brez sinhronizacije.} few {iPod ne more prebrati njihovih oznak, zato jih ne pokaže v Glasbi. Na iPod so bile kopirane brez sinhronizacije.} other {iPod ne more prebrati njihovih oznak, zato jih ne pokaže v Glasbi. Na iPod so bile kopirane brez sinhronizacije.}}",
    "advice": "Na njeno mesto dajte dobro kopijo ali izbrišite datoteko. iPod jo znova prebere ob naslednjem posodabljanju knjižnice."
   },
   "not_played": {
    "title": "Skladbe, ki se niso predvajale",
    "text": "{n, plural, =1 {iPod je ni mogel predvajati zaradi napake v datoteki.} one {iPod jih ni mogel predvajati zaradi napak v datotekah.} two {iPod ju ni mogel predvajati zaradi napak v datotekah.} few {iPod jih ni mogel predvajati zaradi napak v datotekah.} other {iPod jih ni mogel predvajati zaradi napak v datotekah.}}",
    "advice": {
     "mac": "{has, select, synced {Predvajajte skladbo v Music na tem Macu. Če se tudi tam ne predvaja, je poškodovana sama skladba, zato jo zamenjajte v Music in sinhronizirajte. Če se predvaja, pošljite dnevnike iPoda.} sideloaded {Na njeno mesto dajte dobro kopijo ali izbrišite datoteko.} other {Predvajajte sinhronizirano skladbo v Music na tem Macu. Če se tudi tam ne predvaja, je poškodovana sama skladba, zato jo zamenjajte v Music in sinhronizirajte. Če se predvaja, pošljite dnevnike iPoda. Ročno dodano datoteko zamenjajte z dobro kopijo ali jo izbrišite.}}",
     "windows": "{has, select, synced {Predvajajte skladbo v iTunes na tem računalniku. Če se tudi tam ne predvaja, je poškodovana sama skladba, zato jo zamenjajte v iTunes in sinhronizirajte. Če se predvaja, pošljite dnevnike iPoda.} sideloaded {Na njeno mesto dajte dobro kopijo ali izbrišite datoteko.} other {Predvajajte sinhronizirano skladbo v iTunes na tem računalniku. Če se tudi tam ne predvaja, je poškodovana sama skladba, zato jo zamenjajte v iTunes in sinhronizirajte. Če se predvaja, pošljite dnevnike iPoda. Ročno dodano datoteko zamenjajte z dobro kopijo ali jo izbrišite.}}",
     "linux": "{has, select, synced {Predvajajte skladbo v aplikaciji, s katero sinhronizirate. Če se tudi tam ne predvaja, je poškodovana sama skladba, zato jo zamenjajte tam in sinhronizirajte. Če se predvaja, pošljite dnevnike iPoda.} sideloaded {Na njeno mesto dajte dobro kopijo ali izbrišite datoteko.} other {Predvajajte sinhronizirano skladbo v aplikaciji, s katero sinhronizirate. Če se tudi tam ne predvaja, je poškodovana sama skladba, zato jo zamenjajte tam in sinhronizirajte. Če se predvaja, pošljite dnevnike iPoda. Ročno dodano datoteko zamenjajte z dobro kopijo ali jo izbrišite.}}"
    }
   },
   "froze": {
    "title": "Datoteke, pri katerih je iPod zamrznil",
    "text": "{n, plural, =1 {iPod je zamrznil ali se znova zagnal, ko je bral oznake te datoteke. Zdaj jo izpušča iz knjižnice, dokler se datoteka ne spremeni.} one {iPod je zamrznil ali se znova zagnal, ko je bral oznake teh datotek. Zdaj jih izpušča iz knjižnice, dokler se ne spremenijo.} two {iPod je zamrznil ali se znova zagnal, ko je bral oznake teh datotek. Zdaj ju izpušča iz knjižnice, dokler se ne spremenita.} few {iPod je zamrznil ali se znova zagnal, ko je bral oznake teh datotek. Zdaj jih izpušča iz knjižnice, dokler se ne spremenijo.} other {iPod je zamrznil ali se znova zagnal, ko je bral oznake teh datotek. Zdaj jih izpušča iz knjižnice, dokler se ne spremenijo.}}",
    "advice": "Na njeno mesto dajte dobro kopijo ali izbrišite datoteko."
   },
   "noise": {
    "title": "Albumi s poškodovanimi sinhroniziranimi ovitki",
    "text": "{n, plural, =1 {Nekateri ovitki, sinhronizirani na iPod za ta album, so poškodovani. iPod pokaže drugo dobro kopijo ovitka, če jo ima, sicer nobenega ovitka.} one {Nekateri ovitki, sinhronizirani na iPod za te albume, so poškodovani. iPod pokaže drugo dobro kopijo ovitka, če jo ima, sicer nobenega ovitka.} two {Nekateri ovitki, sinhronizirani na iPod za ta albuma, so poškodovani. iPod pokaže drugo dobro kopijo ovitka, če jo ima, sicer nobenega ovitka.} few {Nekateri ovitki, sinhronizirani na iPod za te albume, so poškodovani. iPod pokaže drugo dobro kopijo ovitka, če jo ima, sicer nobenega ovitka.} other {Nekateri ovitki, sinhronizirani na iPod za te albume, so poškodovani. iPod pokaže drugo dobro kopijo ovitka, če jo ima, sicer nobenega ovitka.}}",
    "advice": "Na iPodu izberite »Znova ustvari sinhronizirane ovitke«, nato sinhronizirajte. Ta sinhronizacija znova kopira vsak ovitek in lahko traja nekaj časa."
   },
   "cant_show": {
    "title": "Ovitki, ki jih iPod ne more pokazati",
    "text": "{n, plural, =1 {Ta ročno dodana skladba ima sliko v obliki PNG ali progresivni JPEG, takih pa iPod ne more pokazati.} one {Te ročno dodane skladbe imajo slike v obliki PNG ali progresivni JPEG, takih pa iPod ne more pokazati.} two {Ti ročno dodani skladbi imata sliki v obliki PNG ali progresivni JPEG, takih pa iPod ne more pokazati.} few {Te ročno dodane skladbe imajo slike v obliki PNG ali progresivni JPEG, takih pa iPod ne more pokazati.} other {Te ročno dodane skladbe imajo slike v obliki PNG ali progresivni JPEG, takih pa iPod ne more pokazati.}}",
    "advice": "RockWheel lahko naredi kopije, ki jih iPod pokaže."
   },
   "pictures": {
    "title": "Slike, ki jih iPod ne more prebrati",
    "text": "{n, plural, =1 {Ta slika ročno dodane skladbe je poškodovana ali v obliki, ki je iPod ne bere.} one {Te slike ročno dodanih skladb so poškodovane ali v obliki, ki je iPod ne bere.} two {Ti sliki ročno dodanih skladb sta poškodovani ali v obliki, ki je iPod ne bere.} few {Te slike ročno dodanih skladb so poškodovane ali v obliki, ki je iPod ne bere.} other {Te slike ročno dodanih skladb so poškodovane ali v obliki, ki je iPod ne bere.}}",
    "advice": "Odprite sliko v urejevalniku slik in jo znova shranite kot JPEG."
   }
  },
  "unplugged": "{n, plural, =1 {iPod je bil enkrat izklopljen brez izvrženja, potem ko je računalnik pisal nanj. Pred izklopom ga izvrzite, ker se datoteka, ki se še zapisuje, lahko poškoduje.} one {iPod je bil #-krat izklopljen brez izvrženja, potem ko je računalnik pisal nanj. Pred izklopom ga izvrzite, ker se datoteka, ki se še zapisuje, lahko poškoduje.} two {iPod je bil #-krat izklopljen brez izvrženja, potem ko je računalnik pisal nanj. Pred izklopom ga izvrzite, ker se datoteka, ki se še zapisuje, lahko poškoduje.} few {iPod je bil #-krat izklopljen brez izvrženja, potem ko je računalnik pisal nanj. Pred izklopom ga izvrzite, ker se datoteka, ki se še zapisuje, lahko poškoduje.} other {iPod je bil #-krat izklopljen brez izvrženja, potem ko je računalnik pisal nanj. Pred izklopom ga izvrzite, ker se datoteka, ki se še zapisuje, lahko poškoduje.}}",
  "limits": "Na tem seznamu je le tisto, kar je opazil iPod. MP3 se predvaja naprej mimo poškodovanega dela, druge poškodovane skladbe pa iPod najde šele, ko jih predvaja."
 },
 "lastfm": {
  "send": "Pošiljaj moja poslušanja na Last.fm",
  "text": {
   "mac": "Ko priključite iPod z RockWheelom, skladbe, ki jih je predvajal, gredo v vaš račun Last.fm. Dokler je to vklopljeno, ima RockWheel ikono v menijski vrstici.",
   "windows": "Ko priključite iPod z RockWheelom, skladbe, ki jih je predvajal, gredo v vaš račun Last.fm. Dokler je to vklopljeno, ima RockWheel ikono v področju za obvestila."
  },
  "signingIn": "Dovolite RockWheel na strani Last.fm v brskalniku, nato se vrnite sem.",
  "openPage": "Znova odpri stran",
  "cancel": "Prekliči",
  "signInFailed": "Prijava ni uspela: {error}",
  "failed": "Pošiljanje ni uspelo: {error}",
  "loginFailed": "Zagona ob prijavi ni bilo mogoče spremeniti: {error}",
  "moveFirst": "Najprej premaknite RockWheel v mapo Programi: pomočnik za Last.fm se ob prijavi zažene od tam, kjer je RockWheel.",
  "move": "Premakni v Programe",
  "moveFailed": "RockWheela ni bilo mogoče premakniti: {error}",
  "moveDenied": "macOS ni dovolil RockWheelu spremeniti kopije v mapi Programi. RockWheel povlecite tja sami ali ga dovolite v Sistemske nastavitve › Zasebnost in varnost › Upravljanje aplikacij, nato poskusite znova.",
  "moveNotYours": "Kopija RockWheela v mapi Programi pripada drugemu uporabniku ali macOS-u, zato je ta ne more zamenjati. RockWheel povlecite tja sami: Finder bo vprašal za geslo.",
  "logKept": "Dnevnika iPoda ni bilo mogoče izprazniti, zato bodo njegova poslušanja naslednjič znova preverjena; nič ne gre dvakrat.",
  "signedIn": "Prijavljeni kot {name}",
  "signOut": "Odjava iz Last.fm",
  "atLogin": "Zaženi ob prijavi",
  "notify": "Obvesti me po vsakem pošiljanju",
  "notifyOff": "Obvestila za RockWheel Last.fm so izklopljena v sistemskih nastavitvah",
  "notifyOffOld": "Obvestila za RockWheel Last.fm so izklopljena v sistemskih nastavitvah",
  "notifyOpen": "Odpri nastavitve obvestil",
  "notifyOpenOld": "Odpri nastavitve obvestil",
  "stopped": "Pošiljanje je ustavljeno: nič se ne pošlje, dokler ga tukaj ne zaženete ali se znova ne prijavite.",
  "start": "Zaženi",
  "signInAgain": "Znova se prijavi",
  "waitingPlays": "{n, plural, one {# poslušanje čaka na naslednje pošiljanje.} two {# poslušanji čakata na naslednje pošiljanje.} few {# poslušanja čakajo na naslednje pošiljanje.} other {# poslušanj čaka na naslednje pošiljanje.}}",
  "tooOld": "{n, plural, one {# poslušanje je bilo starejše od dveh tednov, tega pa Last.fm ne sprejme.} two {# poslušanji sta bili starejši od dveh tednov, tega pa Last.fm ne sprejme.} few {# poslušanja so bila starejša od dveh tednov, tega pa Last.fm ne sprejme.} other {# poslušanj je bilo starejših od dveh tednov, tega pa Last.fm ne sprejme.}}",
  "ahead": "{n, plural, one {# poslušanje ima datum več kot dan pred uro tega računalnika: ura iPoda je najbrž kazala narobe.} two {# poslušanji imata datum več kot dan pred uro tega računalnika: ura iPoda je najbrž kazala narobe.} few {# poslušanja imajo datum več kot dan pred uro tega računalnika: ura iPoda je najbrž kazala narobe.} other {# poslušanj ima datum več kot dan pred uro tega računalnika: ura iPoda je najbrž kazala narobe.}}",
  "review": "Preglej …",
  "aheadSheet": {
   "head": "Poslušanja z datumom v prihodnosti",
   "text": "Ura tega računalnika kaže {now} ({zone}). iPod je ta poslušanja zabeležil več kot dan pozneje, zato jih Last.fm ne bi sprejel: čakajo v dnevniku iPoda.",
   "logged": "Zabeleženo",
   "song": "Skladba",
   "setAside": "Daj jih na stran",
   "keep": "Naj čakajo",
   "note": "Dana na stran se ne pošljejo, kopija pa ostane v tem računalniku. Nato nastavite uro iPoda.",
   "needsIpod": "Priključite iPod, da jih daste na stran."
  },
  "agent": {
   "waiting": "Čakanje na iPod",
   "sending": "Pošiljanje poslušanj na Last.fm …",
   "sent": "{n, plural, one {Poslano # poslušanje, {when}} two {Poslani # poslušanji, {when}} few {Poslana # poslušanja, {when}} other {Poslanih # poslušanj, {when}}}",
   "nothing": "Nič novega za pošiljanje, {when}",
   "allSent": "Ni novih poslušanj: vse je že poslano (preverjeno {when})",
   "when": "{day, select, today {danes ob {time}} yesterday {včeraj ob {time}} other {{date} ob {time}}}",
   "notSignedIn": "Prijavite se v Last.fm v RockWheelu",
   "signInAgain": "Last.fm zahteva ponovno prijavo",
   "network": "Last.fm ni dosegljiv: poskus znova pozneje",
   "dailyLimit": "Dosežena je dnevna omejitev Last.fm: ostalo jutri",
   "noApi": "Ta različica ne more pošiljati na Last.fm",
   "failed": "Pošiljanje ni uspelo: glejte RockWheel",
   "sendNow": "Pošlji zdaj",
   "open": "Odpri RockWheel …",
   "atLogin": "Zaženi ob prijavi",
   "quit": "Končaj",
   "notifySent": "{n, plural, one {Na Last.fm poslano # poslušanje} two {Na Last.fm poslani # poslušanji} few {Na Last.fm poslana # poslušanja} other {Na Last.fm poslanih # poslušanj}}",
   "notifySignIn": "Last.fm zahteva ponovno prijavo: odprite RockWheel",
   "notifyAllSent": "Ni novih poslušanj: vse je že poslano na Last.fm",
   "busy": "RockWheel ravno dela z iPodom: poskusite znova čez minuto",
   "noIpod": "Ni priključenega nobenega iPoda z RockWheelom",
   "unreadable": "Dnevnika iPoda ni bilo mogoče prebrati: poskusite znova čez trenutek",
   "notAllowed": "macOS ne dovoli, da RockWheel Last.fm bere iPod: dovolite to v Sistemske nastavitve › Zasebnost in varnost › Datoteke in mape › RockWheel Last.fm › Izmenljivi nosilci",
   "notAllowedOld": "macOS ne dovoli, da RockWheel Last.fm bere iPod: dovolite to v Sistemske nastavitve › Varnost in zasebnost › Zasebnost › Datoteke in mape › RockWheel Last.fm › Izmenljivi nosilci"
  }
 },
 "listenbrainz": {
  "send": "Pošiljaj moja poslušanja na ListenBrainz",
  "text": {
   "mac": "Ko priključite iPod z RockWheelom, skladbe, ki jih je predvajal, gredo v vaš račun ListenBrainz. Dokler je to vklopljeno, ima RockWheel ikono v menijski vrstici.",
   "windows": "Ko priključite iPod z RockWheelom, skladbe, ki jih je predvajal, gredo v vaš račun ListenBrainz. Dokler je to vklopljeno, ima RockWheel ikono v področju za obvestila.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Preverjanje …",
  "cancel": "Prekliči",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Prijava ni uspela: {error}",
  "failed": "Pošiljanje ni uspelo: {error}",
  "signedIn": "Prijavljeni kot {name}",
  "signedInAt": "Prijavljeni kot {name} ({by})",
  "signOut": "Odjava iz ListenBrainz",
  "sendNow": "Pošlji zdaj",
  "sending": "Pošiljanje poslušanj na ListenBrainz …",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "Izšla je aplikacija RockWheel {version}",
  "button": "Posodobi",
  "downloading": "Prenašanje posodobitve … {pct} %",
  "installing": "Nameščanje posodobitve …",
  "failed": "Posodobitev ni bila nameščena. RockWheel je ostal tak, kot je bil.",
  "busy": "Dokončajte, kar teče, nato pritisnite Posodobi.",
  "moveFirst": "Najprej premaknite RockWheel v mapo Programi: od tam, kjer je zdaj, se ne more posodobiti sam."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Različica aplikacije {version}",
  "line": "{version} · {system}",
  "licence": "Prosto programje: lahko ga delite in spreminjate pod pogoji GNU General Public License, različica 3 ali novejša. Njegova izvorna koda je pod GPL različice 2 ali novejše; aplikacija je zgrajena s Taurijevo knjižnico oken, ki je pod licenco Apache 2.0, zato je aplikacija kot celota pod različico 3 ali novejšo.",
  "network": "Ob odpiranju vpraša GitHub za najnovejšo izdajo RockWheel in za najnovejšo različico te aplikacije. Prenese samo datoteke te izdaje, novo različico aplikacije pa, ko izberete Posodobi. RockWheel sam ne pošlje ničesar o vas, tem računalniku ali vašem iPodu. Ko izberete »Pošlji dnevnike«, shrani dnevnike iPoda kot zip v Prenose in odpre e-pošto ali issue na GitHubu z vašo opombo, modelom iPoda, različicama RockWheel na iPodu in te aplikacije ter operacijskim sistemom tega računalnika. Pošljete jih sami. Ko je vklopljeno »Pošiljaj moja poslušanja na Last.fm«, gredo skladbe, ki jih je predvajal vaš iPod, v vaš račun Last.fm.",
  "close": "Zapri"
 },
 "system": {
  "prompt_check": "RockWheel želi prebrati disk vašega iPoda, da vidi, katero strojno programsko opremo zažene.",
  "prompt_install": "RockWheel želi preveriti disk vašega iPoda in ga pripraviti za zagon RockWheel.",
  "prompt_prepare": "RockWheel želi pripraviti disk vašega iPoda za zagon RockWheel.",
  "prompt_convert": "RockWheel želi izbrisati disk vašega iPoda, ga formatirati za Windows in ga pripraviti za zagon RockWheela.",
  "prompt_admin_read": "RockWheel želi neposredno prebrati disk vašega iPoda.",
  "prompt_admin_prepare": "RockWheel želi pripraviti disk vašega iPoda za zagon RockWheel.",
  "prompt_admin_convert": "RockWheel želi izbrisati disk vašega iPoda in ga formatirati za Windows.",
  "picker_title": "Izberite mapo izdaje RockWheel ali mapo gradnje z rockbox.zip",
  "aside_title": "Želite preimenovati mapo .rockbox?",
  "aside_text": "Mapa .rockbox na tem iPodu ni od RockWheela. Preimenovana bo v .rockbox-old- z današnjim datumom in bo ostala na iPodu. Njene nastavitve in zbirka podatkov se ne bodo prenesle v RockWheel.",
  "aside_rename": "Preimenuj in namesti",
  "aside_cancel": "Prekliči",
  "plist_apple_events": "RockWheel bere vaše mape seznamov predvajanja iz Music, da jih pokaže na vašem iPodu.",
  "plist_removable_volumes": "RockWheel prebere, katera različica njegove strojne programske opreme je na vašem iPodu.",
  "menu_about": "O RockWheel",
  "menu_services": "Storitve",
  "menu_hide": "Skrij RockWheel",
  "menu_hide_others": "Skrij druge",
  "menu_show_all": "Pokaži vse",
  "menu_quit": "Zapri RockWheel",
  "menu_file": "Datoteka",
  "menu_close_window": "Zapri okno",
  "menu_edit": "Uredi",
  "menu_undo": "Razveljavi",
  "menu_redo": "Uveljavi",
  "menu_cut": "Izreži",
  "menu_copy": "Kopiraj",
  "menu_paste": "Prilepi",
  "menu_select_all": "Izberi vse",
  "menu_view": "Pogled",
  "menu_fullscreen": "Celozaslonski način",
  "menu_window": "Okno",
  "menu_minimize": "Minimiraj",
  "menu_zoom": "Povečava",
  "menu_help": "Pomoč",
  "menu_send_logs": "Pošlji dnevnike iPoda …",
  "prompt_remove": "RockWheel želi odstraniti svoj zagonski nalagalnik z diska vašega iPoda."
 },
 "eject": {
  "button": "Izvrzi iPod",
  "label": "Izvrzi iPod",
  "ejecting": {
   "mac": "Izvrženje…",
   "windows": "Varna odstranitev…"
  },
  "head": {
   "mac": "iPod je izvržen",
   "windows": "iPod je varno odstranjen"
  },
  "text": "Zdaj ga lahko izključite. RockWheel ob zagonu posodobi svojo knjižnico, medtem ko teče vrstica napredka.",
  "textPlain": "Zdaj ga lahko izključite.",
  "busy": {
   "mac": "{pid, select, none {iPod uporablja {by}, zato ni bil izvržen. Zaprite ga ali počakajte trenutek in poskusite znova.} other {iPod uporablja {by} (PID {pid}), zato ni bil izvržen. Zaprite ga ali počakajte trenutek in poskusite znova.}}",
   "windows": "{pid, select, none {iPod uporablja {by}, zato ni bil varno odstranjen. Zaprite ga ali počakajte trenutek in poskusite znova.} other {iPod uporablja {by} (PID {pid}), zato ni bil varno odstranjen. Zaprite ga ali počakajte trenutek in poskusite znova.}}"
  },
  "busyUnknown": {
   "mac": "Nekaj uporablja iPod, zato ni bil izvržen. Zaprite vsa okna na iPodu, počakajte trenutek in poskusite znova.",
   "windows": "Nekaj uporablja iPod, zato ni bil varno odstranjen. Zaprite vsa okna na iPodu, počakajte trenutek in poskusite znova."
  },
  "failed": {
   "mac": "iPoda ni bilo mogoče izvreči: {error}",
   "windows": "iPoda ni bilo mogoče varno odstraniti: {error}"
  }
 },
 "digitGroup": "1234 12.345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel potrebuje format Windows (FAT32). Prehod nanj izbriše vse na iPodu; ko bo RockWheel nameščen, vam sinhronizacija z iTunes vrne glasbo.",
  "linux": "RockWheel potrebuje format Windows (FAT32). Prehod nanj izbriše vse na iPodu; ko bo RockWheel nameščen, vam sinhronizacija s Finderjem na Macu ali z iTunes na osebnem računalniku vrne glasbo."
 },
 "misplacedHead": "Glasbeni nosilec tega iPoda ni tam, kjer ga iPod classic potrebuje",
 "misplacedText": "RockWheel se zažene samo z mesta, kamor Apple postavi nosilec. Ponovno formatiranje tam izbriše vse na iPodu.",
 "diskModeHead": "Najprej zaženite iPod v Applovem načinu diska",
 "diskModeText": "Izklopite iPod (držite Play). Vklopite ga in takoj držite srednji gumb in Play, dokler se ne prikaže zaslon načina diska. Nato ga priključite.",
 "unfinishedHead": "Prehod iPoda na format Windows se ni končal",
 "unfinishedText": "RockWheel lahko to naredi znova; iPod se izbriše. Ne formatirajte ga v sistemu Windows.",
 "versionAsk": {
  "head": "RockWheel ni mogel prebrati, katero Applovo programsko opremo ima ta iPod",
  "text": "Na iPodu odprite Nastavitve › Informacije. Vrstica Različica mora kazati {needs}.",
  "yes": "Kaže {needs}"
 },
 "bootloaderReplace": "Zagonski nalagalnik RockWheela zamenja Rockboxovega: zažene se tiho, Hold pa zažene Applovo programsko opremo.",
 "bootloaderReplaceLater": "Rockboxov zagonski nalagalnik, če ga iPod ima, ostane, dokler po kopiranju datotek ne izberete »Znova namesti zagonski nalagalnik…«. RockWheelov se zažene tiho, Hold pa zažene Applovo programsko opremo.",
 "reinstall": {
  "button": "Znova namesti zagonski nalagalnik…"
 },
 "remove": {
  "button": "Odstrani RockWheel…",
  "head": "Želite odstraniti RockWheel s tega iPoda?",
  "text": {
   "mac": "iPod bo spet zaganjal Applovo programsko opremo. Vaša glasba ostane. Ostane tudi mapa RockWheela: če želite, jo izbrišite v Finderju.",
   "windows": "iPod bo spet zaganjal Applovo programsko opremo. Vaša glasba ostane. Ostane tudi mapa RockWheela: če želite, jo izbrišite v Raziskovalcu.",
   "linux": "iPod bo spet zaganjal Applovo programsko opremo. Vaša glasba ostane. Ostane tudi mapa RockWheela: če želite, jo izbrišite v upravitelju datotek."
  },
  "go": "Odstrani",
  "done": "RockWheel je odstranjen",
  "doneText": "Odslej iPod zaganja Applovo programsko opremo. Vaša glasba je še vedno na njem."
 },
 "dfu": {
  "head": "Preklopite iPod v način posodobitve",
  "why": "Zagonski nalagalnik RockWheela gre v lastni pomnilnik iPoda, poleg Applove programske opreme.",
  "whyRemove": "Zagonski nalagalnik RockWheela gre iz lastnega pomnilnika iPoda, Applova programska oprema pa se zažene kot prej.",
  "steps": [
   "iPod naj ostane priključen.",
   "Vklopite stikalo Hold in ga nato izklopite.",
   "Pritisnite in držite Menu in srednji gumb. Po približno 6 sekundah se iPod znova zažene.",
   "Držite še približno 8 sekund, dokler zaslon ne ostane črn. Nato spustite."
  ],
  "waiting": "Čakam na iPod v načinu posodobitve…",
  "release": "Spustite gumbe.",
  "sending": "Pošiljam zagonski nalagalnik RockWheela",
  "sendingRemove": "Odstranjujem zagonski nalagalnik RockWheela",
  "listen": "Zaslišali boste kratek visok pisk, nato dva piska, nizkega in visokega, in iPod se bo znova zagnal.",
  "restarting": "iPod se znova zaganja",
  "done": "Zagonski nalagalnik RockWheela je nameščen",
  "linuxAsk": "Sistem vas bo enkrat vprašal za geslo, da bo RockWheel lahko uporabljal način posodobitve iPoda, dokler se ta računalnik ne zažene znova.",
  "refused": "iPod zagonskega nalagalnika ni sprejel in se zažene kot prej. Ste slišali en nizek ton ali dva?",
  "oneTone": "En ton",
  "twoTones": "Dva tona",
  "refusedOne": "Nič ni bilo spremenjeno. Držite Menu in srednji gumb, dokler se iPod ne zažene znova, nato poskusite znova.",
  "refusedTwo": "V pomnilniku iPoda zanj ni prostora. Pošljite dnevnike; nič ni bilo spremenjeno.",
  "outcomes": {
   "taken_over": {
    "mac": "Vaš Mac je iPod prevzel prvi. Trenutek po tem, ko iPod preide v način posodobitve, macOS vanj naloži Applovo obnovitev in RockWheel ga takrat ne more uporabljati. Nič ni bilo spremenjeno. Držite Menu in srednji gumb, dokler se iPod ne zažene znova, nato poskusite znova.",
    "windows": "Vaš osebni računalnik je iPod prevzel prvi. Trenutek po tem, ko iPod preide v način posodobitve, Windows vanj naloži Applovo obnovitev in RockWheel ga takrat ne more uporabljati. Nič ni bilo spremenjeno. Držite Menu in srednji gumb, dokler se iPod ne zažene znova, nato poskusite znova."
   },
   "not_sent": "Zagonski nalagalnik ni prišel do iPoda. Nič ni bilo spremenjeno. Držite Menu in srednji gumb, dokler se iPod ne zažene znova, nato poskusite znova.",
   "damaged": "Zagonski pomnilnik iPoda je morda poškodovan. Obnovite ga v Finderju ali iTunes: to ga izbriše. Vaša glasba se vrne s sinhronizacijo.",
   "no_return": "iPod se ni vrnil. Če njegov zaslon kaže RockWheel, je zagonski nalagalnik nameščen: na njem izberite Sinhroniziraj ali nastavite Nastavitve › Povezave › USB na Sinhroniziraj.",
   "no_device": "iPod se ni pojavil v načinu posodobitve. Poskusite korake znova.",
   "driver_missing": "Windows nima gonilnika za način posodobitve iPoda. Namestite iTunes z Applovega spletnega mesta, nato poskusite znova.",
   "permission": "RockWheel ni smel uporabiti načina posodobitve iPoda.",
   "several_devices": "V načinu posodobitve je več kot ena naprava. Priključen naj ostane samo ta iPod, nato poskusite znova.",
   "other_ipod": "Priključen je bil drug iPod, zato ni bilo nič poslano. Priključen naj ostane samo ta iPod, nato poskusite znova.",
   "wrong_image": "Zagonski nalagalnik teh datotek ni tisti, ki ga pošilja ta RockWheel. Nič ni bilo spremenjeno."
  }
 }
});
