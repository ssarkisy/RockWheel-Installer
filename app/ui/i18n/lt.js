// RockWheel's window in lt: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("lt", {
 "checkButton": "Tikrinti iPod",
 "checking": "Tikrinama…",
 "fromFolder": "Įdiegti iš aplanko…",
 "footChecks": "Atidarant ieško naujų versijų",
 "about": "Apie",
 "sendLogs": "Siųsti žurnalus…",
 "showIn": {
  "mac": "Rodyti „Finder“",
  "windows": "Rodyti failų naršyklėje",
  "linux": "Rodyti aplanke"
 },
 "download": "Atsisiuntimas {mb} MB",
 "searching": "Ieškoma jūsų iPod…",
 "connectHead": "Prijunkite savo iPod",
 "connectText": {
  "mac": "Prijunkite jį laidu. Su originalia programine įranga jis turėtų atsirasti programoje Finder; jei neatsiranda, pirmiausia programoje Finder įjunkite jo naudojimą kaip disko.",
  "windows": "Prijunkite jį laidu. Su originalia programine įranga jis turėtų atsirasti failų naršyklėje; jei neatsiranda, pirmiausia programoje iTunes jam įjunkite „Įgalinti disko naudojimą“.",
  "linux": "Prijunkite jį kabeliu. Su originalia programine įranga jis turėtų atsirasti failų tvarkytuvėje; jei neatsiranda, pirmiau įjunkite jo naudojimą kaip disko „Mac“ programoje „Finder“ arba kompiuterio programoje iTunes."
 },
 "moreHead": "Prijungtas daugiau nei vienas iPod",
 "moreText": "{n, plural, one {Prijungtas # iPod. Palikite prijungtą tik tą, į kurį diegiate.} few {Prijungti # iPod. Palikite prijungtą tik tą, į kurį diegiate.} many {Prijungta # iPod. Palikite prijungtą tik tą, į kurį diegiate.} other {Prijungta # iPod. Palikite prijungtą tik tą, į kurį diegiate.}}",
 "macHead": {
  "mac": "Šis iPod suformatuotas „Mac“ kompiuteriui",
  "windows": "Šis iPod nesuformatuotas „Windows“ sistemai"
 },
 "macText": {
  "mac": "RockWheel reikia Windows formato (FAT32). Keičiant jį ištrinama viskas iPod; kai RockWheel bus įdiegtas, sinchronizavimas su Finder sugrąžins jūsų muziką.",
  "windows": "RockWheel reikia „Windows“ formato (FAT32). Atkurkite iPod programoje iTunes šiame kompiuteryje: taip jis gaus FAT32 ir bus ištrintas. Pirmiausia jį sinchronizuokite, tada įdiekite RockWheel.",
  "linux": "RockWheel reikia „Windows“ formato (FAT32), o „Linux“ ši programa kol kas negali pakeisti formato. Atkurkite iPod programoje iTunes „Windows“ kompiuteryje (tai suformatuoja jį kaip FAT32 ir ištrina), arba pakeiskite formatą su RockWheel „Mac“ kompiuteryje. Tada įdiekite RockWheel."
 },
 "eraseHint": "Niekas neištrinama, kol kitame ekrane neįvesite ERASE.",
 "erase": {
  "head": "Ištrinti šį iPod RockWheel?",
  "text": "{name, select, none {Keičiant iPod į Windows formatą (FAT32) ištrinama viskas jame: muzika, nuotraukos, tinklalaidės ir visi failai, kuriuos jame laikote.} other {Keičiant „{name}“ į Windows formatą (FAT32) ištrinama viskas jame: muzika, nuotraukos, tinklalaidės ir visi failai, kuriuos jame laikote.}}",
  "steps": {
   "mac": [
    "Pirmiausia sinchronizuokite jį su Finder: tik taip klausymai ir įvertinimai nuo paskutinio sinchronizavimo pasieks jūsų Mac.",
    "Kai RockWheel bus įdiegtas, sinchronizuokite jį vėl: muzika grįš iš jūsų Mac. Nuotraukos ir failai, kurie yra tik iPod, negrįš."
   ],
   "windows": [
    "Pirmiausia sinchronizuokite jį su iTunes: grojimai ir įvertinimai nuo paskutinio sinchronizavimo pasiekia jūsų PC tik taip.",
    "Kai RockWheel bus įdiegtas, sinchronizuokite jį vėl: muzika grįš iš jūsų PC. Nuotraukos ir failai, kurie yra tik iPod, negrįš."
   ],
   "linux": [
    "Pirmiausia sinchronizuokite jį su Finder ar iTunes kompiuteryje, su kuriuo jis sinchronizuojamas: grojimai ir įvertinimai nuo paskutinio sinchronizavimo pasiekia tą kompiuterį tik taip.",
    "Kai RockWheel bus įdiegtas, sinchronizuokite jį ten vėl: muzika grįš. Nuotraukos ir failai, kurie yra tik iPod, negrįš."
   ]
  },
  "stays": "{model, select, photo {Apple programinė įranga lieka iPod photo, šalia RockWheel.} classic {Apple programinė įranga lieka iPod classic, šalia RockWheel.} other {Apple programinė įranga lieka iPod Video, šalia RockWheel.}}",
  "label": "Patvirtinkite įvesdami ERASE",
  "note": {
   "mac": "macOS paprašo slaptažodžio prieš ištrinant ką nors. Laikykite iPod prijungtą, kol RockWheel pasakys, kad baigė.",
   "windows": "„Windows“ paprašys leidimo prieš ištrinant ką nors. Laikykite iPod prijungtą, kol RockWheel pasakys, kad baigė.",
   "linux": "Sistema paprašys slaptažodžio prieš ištrinant ką nors. Laikykite iPod prijungtą, kol RockWheel pasakys, kad baigė."
  },
  "cancel": "Atšaukti",
  "button": "Ištrinti ir įdiegti"
 },
 "noVolumeHead": "Nėra iPod muzikos tomo",
 "noVolumeText": {
  "mac": "„Mac“ mato iPod, bet neprijungė jo muzikos tomo. Palaukite akimirką arba atjunkite jį ir prijunkite iš naujo. Jei jis vis tiek nepasirodo, pavyzdžiui, po nebaigto trynimo, atkurkite iPod programoje Finder: pasirinkite jį ir spustelėkite Atkurti iPod.",
  "windows": "„Windows“ mato iPod, bet nepriskyrė jam disko raidės. Galbūt jis suformatuotas „Mac“ kompiuteriui: „Tikrinti iPod“ tai parodys.",
  "linux": "„Linux“ mato iPod, bet neprijungė jo muzikos tomo. Atverkite iPod failų tvarkytuvėje arba atjunkite jį ir prijunkite vėl."
 },
 "cantReadText": {
  "mac": "RockWheel neleista skaityti iPod. Leiskite tai: Sistemos nuostatos › Privatumas ir sauga › Failai ir aplankai › Keičiamieji tomai.",
  "windows": "RockWheel nepavyko nuskaityti iPod disko.",
  "linux": "RockWheel nepavyko nuskaityti iPod disko."
 },
 "classicRemountText": {
  "mac": "iPod muzikos tomas prijungtas taip, kad RockWheel negali jo naudoti. RockWheel jį prijungia iš naujo, kai pradedate.",
  "windows": "iPod muzikos tomas prijungtas taip, kad RockWheel negali jo naudoti. RockWheel jį prijungia iš naujo, kai pradedate.",
  "linux": "iPod muzikos tomas prijungtas taip, kad RockWheel negali jo naudoti. RockWheel jį prijungia iš naujo, kai pradedate; „Linux“ gali paprašyti slaptažodžio."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · laisva {free}}}",
 "gb": "{n} GB",
 "noDevice": "Nėra iPod",
 "onYourIpod": "Jūsų iPod",
 "latest": "Naujausia",
 "available": "Yra",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Tik originali programinė įranga",
 "kindDev": "Kūrimo versija",
 "kindUnfinished": "Atnaujinimas nebaigtas",
 "kindOther": "Programinė įranga kitam grotuvui ({target})",
 "noRockWheel": "Nėra",
 "versionUnknown": "Nežinoma",
 "latestUnknown": "—",
 "latestOffline": "Nepavyko patikrinti",
 "latestChecking": "Tikrinama…",
 "noRelease": {
  "offline": "Šis kompiuteris neprijungtas prie interneto, todėl RockWheel atsisiųsti negalima. Patikrinkite interneto ryšį ir bandykite dar kartą.",
  "unreachable": "Nepavyko pasiekti GitHub, todėl RockWheel atsisiųsti negalima. Patikrinkite interneto ryšį ir bandykite dar kartą.",
  "answered": "GitHub atsakė klaida (HTTP {status}), todėl RockWheel atsisiųsti negalima. Bandykite vėliau."
 },
 "offers": {
  "install": "Galima įdiegti RockWheel {to}. Jūsų muzika lieka iPod, originali programinė įranga taip pat.",
  "rockbox": "Rockbox. Jo nuostatos būtų išsaugotos aplanke pavadinimu .rockbox-old.",
  "update": "Yra atnaujinimas {from} → {to}. Jūsų nuostatos, biblioteka ir perklausų skaičiai lieka tokie, kokie yra.",
  "up_to_date": "iPod turi naujausią versiją, {version}.",
  "newer": "{version} naujesnė už naujausią išleistą versiją {latest}.",
  "development_build": "Kūrimo versija: jai pačiai savaime nesiūloma jokia versija.",
  "unknown_version": "RockWheel, bet jo versijos nepavyksta nuskaityti.",
  "no_release": "",
  "not_supported": "Šis iPod nepalaikomas: RockWheel veikia iPod Video (5 ir 5,5 kartos) ir iPod photo.",
  "no_build": "Naujausioje versijoje {version} nėra RockWheel, skirtos šiam iPod.",
  "finish": "Atnaujinimas į {to} nebaigtas. Iki tol iPod paleidžia ankstesnę savo versiją."
 },
 "go": {
  "install": "Įdiegti RockWheel {to}",
  "update": "Atnaujinti į {to}",
  "reinstall": "Įdiegti {version} iš naujo",
  "finish": "Baigti atnaujinimą į {to}",
  "erase": "Ištrinti ir įdiegti RockWheel…",
  "remount": "Prijungti iš naujo ir tęsti"
 },
 "passwordNote": {
  "mac": "„macOS“ paprašys jūsų slaptažodžio, kad nuskaitytų iPod diską. „Tikrinti iPod“ nieko nerašo.",
  "windows": "„Windows“ paprašys jūsų leidimo, kad nuskaitytų iPod diską. „Tikrinti iPod“ nieko nerašo.",
  "linux": "Sistema paprašys jūsų slaptažodžio, kad atvertų iPod diską. „Tikrinti iPod“ nieko nerašo."
 },
 "goNote": {
  "mac": "„macOS“ vieną kartą paprašys jūsų slaptažodžio, kad patikrintų iPod diską.",
  "windows": "„Windows“ vieną kartą paprašys jūsų leidimo, kad patikrintų iPod diską.",
  "linux": "Sistema paprašys jūsų slaptažodžio, kad atvertų iPod diską."
 },
 "cancelledNote": {
  "mac": "Atšaukta. Niekas nepakeista.",
  "windows": "Atšaukta. Niekas nepakeista.",
  "linux": "Atšaukta. Niekas nepakeista. Jei šiai paskyrai dar nenustatėte slaptažodžio, kaip naujame „Steam Deck“, atverkite „Konsole“ ir įveskite passwd."
 },
 "resultHead": "Tikrinimo rezultatai",
 "resultRaw": "Visa ataskaita",
 "cancelled": {
  "mac": "Tikrinimas atšauktas. Niekas nenuskaityta.",
  "windows": "Tikrinimas atšauktas. Niekas nenuskaityta.",
  "linux": "Tikrinimas atšauktas. Niekas nenuskaityta. Jei šiai paskyrai dar nenustatėte slaptažodžio, kaip naujame „Steam Deck“, atverkite „Konsole“ ir įveskite passwd."
 },
 "failed": "Tikrinimas nepavyko: {error}",
 "rows": {
  "model": "Modelis",
  "format": "Formatas",
  "bootloader": "Paleidyklė",
  "partition": "Programinės įrangos skaidinys",
  "sector": "Sektoriaus dydis",
  "osos": "Pagrindinis programinės įrangos atvaizdas",
  "next": "Kitas atvaizdas",
  "gap": "Vieta po paleidyklės",
  "maxBoot": "Didžiausia vietoje telpanti paleidyklė",
  "method": "Nuskaityta per",
  "patcherError": "ipodpatcher",
  "directError": "Tiesioginis nuskaitymas",
  "refused": "Atsisakyta"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Kitas iPod (modelis {number})",
 "formatWin": "Windows (FAT32), „winpod“",
 "formatMac": "Mac (HFS+), „macpod“",
 "bootloaderYes": "{name, select, none {Įdiegta, {n, plural, one {# baitas} few {# baitai} many {# baito} other {# baitų}}} other {Įdiegta, {n, plural, one {# baitas} few {# baitai} many {# baito} other {# baitų}} ({name})}}",
 "bootloaderNo": "Neįdiegta",
 "bootloaderUnknown": "Nežinoma: disko nepavyko nuskaityti",
 "bytes": "{n, plural, one {# baitas} few {# baitai} many {# baito} other {# baitų}}",
 "osos": "ties {offset}, ilgis {length}, paleidyklė ties +{entry}",
 "methods": {
  "authopen": "„macOS“ authopen",
  "direct": "tiesioginis nuskaitymas",
  "helper": "pagalbinė programa",
  "classic": "paties iPod failai"
 },
 "run": {
  "headUpdate": "Atnaujinama į {version}",
  "headFinish": "Baigiamas atnaujinimas į {version}",
  "headFolder": "Diegiama iš aplanko",
  "sub": "Neatjunkite iPod.",
  "files": {
   "now": "Atsisiunčiama {version}",
   "nowFolder": "Tikrinami failai",
   "done": "Atsisiųsta ir patikrinta",
   "doneFolder": "Failai patikrinti"
  },
  "ipod": {
   "now": "Tikrinamas iPod",
   "nowNote": {
    "mac": "„macOS“ prašo jūsų slaptažodžio",
    "windows": "„Windows“ prašo leidimo",
    "linux": "Sistema prašo jūsų slaptažodžio"
   },
   "done": "iPod patikrintas",
   "doneNote": "{model, select, photo {iPod photo, paruoštas atnaujinimui} classic {iPod classic, paruoštas atnaujinimui} other {iPod Video, paruoštas atnaujinimui}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, paruoštas RockWheel} classic {iPod classic, paruoštas RockWheel} other {iPod Video, paruoštas RockWheel}}"
  },
  "erase": {
   "now": "Trinamas iPod ir formatuojamas Windows",
   "nowNote": "Neatjunkite iPod",
   "done": "Ištrintas ir suformatuotas Windows",
   "checked": "{model, select, photo {iPod photo, suformatuotas Mac} classic {iPod classic, paruoštas formatuoti} other {iPod Video, suformatuotas Mac}}"
  },
  "prepare": {
   "now": "iPod ruošiamas paleisti RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "„Windows“ vėl prašo leidimo"
   },
   "done": "iPod paruoštas paleisti RockWheel",
   "doneNote": "Paties iPod programinė įranga taip pat lieka"
  },
  "copy": "Kopijuojama RockWheel {version}",
  "check": "Tikrinama kopija",
  "eject": {
   "mac": "Išstumiama",
   "windows": "Saugiai šalinama"
  },
  "filesOf": "{total, plural, one {{done} iš # failo} few {{done} iš # failų} many {{done} iš # failo} other {{done} iš # failų}}",
  "mbOf": "{done} iš {total} MB",
  "stop": "Stabdyti",
  "stopping": "Sustos po šio failo…"
 },
 "done": {
  "head": "RockWheel {version} yra jūsų iPod",
  "ejected": {
   "mac": "iPod išstumtas.",
   "windows": "iPod saugiai pašalintas."
  },
  "next": "Atjunkite iPod. Jis pats persikraus su {version}.",
  "firstSteps": {
   "mac": [
    "Atjunkite iPod. Jei jis pats nepersikrauna, laikykite paspaudę Menu ir vidurinį mygtuką, kol persikraus.",
    "Prijunkite jį vėl. Programoje Finder jis rodomas kaip iPod: sinchronizuokite muziką iš ten. Nesirinkite programoje Finder Atkurti: tai ištrina iPod ir pašalina RockWheel.",
    "Atjunkite jį. Biblioteka įkeliama, kol slenka eigos juosta."
   ],
   "windows": [
    "Atjunkite iPod. Jei jis pats nepersikrauna, laikykite paspaudę Menu ir vidurinį mygtuką, kol persikraus.",
    "Prijunkite jį vėl. Programoje iTunes jis rodomas kaip iPod: sinchronizuokite muziką iš ten. Nesirinkite programoje iTunes Atkurti: tai ištrina iPod ir pašalina RockWheel.",
    "Atjunkite jį. Biblioteka įkeliama, kol slenka eigos juosta."
   ],
   "linux": [
    "Atjunkite iPod. Jei jis pats nepersikrauna, laikykite paspaudę Menu ir vidurinį mygtuką, kol persikraus.",
    "Prijunkite jį vėl. Sinchronizuokite muziką su Finder „Mac“ kompiuteryje arba iTunes kompiuteryje, arba nukopijuokite dainas į jį failų tvarkytuvėje: iPod įtrauks jas į savo biblioteką. Neatkurkite jo: tai ištrina iPod ir pašalina RockWheel.",
    "Atjunkite jį. Biblioteka įkeliama, kol slenka eigos juosta."
   ]
  },
  "convertedStep": "Prijunkite jį vėl. Programoje Finder jis rodomas kaip iPod: sinchronizuokite jį ten, ir muzika grįš iš jūsų Mac. Nesirinkite programoje Finder Atkurti: tai ištrina iPod ir pašalina RockWheel.",
  "firstNote": "{model, select, photo {Jei vietoj to norite paleisti originalią programinę įrangą, paleidimo metu įjunkite jungiklį Hold.} classic {Jei vietoj to norite paleisti Apple programinę įrangą, paleidimo metu įjunkite jungiklį Hold.} other {Jei vietoj to norite paleisti originalią programinę įrangą, pavyzdžiui, vaizdo įrašams, paleidimo metu įjunkite jungiklį Hold.}}",
  "rewritten": "{n, plural, one {# failas įrašytas du kartus: pirmoji kopija nenusiskaitė taip pat.} few {# failai įrašyti du kartus: pirmoji kopija nenusiskaitė taip pat.} many {# failo įrašyta du kartus: pirmoji kopija nenusiskaitė taip pat.} other {# failų įrašyta du kartus: pirmoji kopija nenusiskaitė taip pat.}}",
  "gamesMissing": "Šiuose failuose nėra papildomų žaidimų, todėl žaidimai liko tokie, kokie buvo.",
  "button": "Atlikta",
  "classicNote": {
   "mac": "Finder nesirinkite Atnaujinti ar Atkurti: atnaujinimas pašalina RockWheel paleidyklę, o atkūrimas ištrina iPod.",
   "windows": "iTunes nesirinkite Atnaujinti ar Atkurti: atnaujinimas pašalina RockWheel paleidyklę, o atkūrimas ištrina iPod.",
   "linux": "Finder ar iTunes nesirinkite Atnaujinti ar Atkurti: atnaujinimas pašalina RockWheel paleidyklę, o atkūrimas ištrina iPod."
  },
  "bootloaderOffered": "Šio iPod paleidyklė gali būti dar ne RockWheel: „Įdiegti paleidyklę iš naujo…“ ją įdiegia per iPod atnaujinimo režimą.",
  "bootloaderIfApple": "Atjunkite iPod. Jo failai atnaujinti. Jei paskui jis paleis Apple programinę įrangą, „Įdiegti paleidyklę iš naujo…“ įdiegs RockWheel paleidyklę.",
  "rockboxBootloaderStays": "Atjunkite iPod. Jo failai atnaujinti, o Rockbox paleidyklė, jei ji yra, juos paleidžia. „Įdiegti paleidyklę iš naujo…“ ją pakeičia RockWheel paleidykle, kuri įdiegiama ir tada, jei vietoj to paleidžiama Apple programinė įranga.",
  "descriptionUnread": {
   "mac": "Finder rodys šį iPod kaip 120 GB modelį: šį kartą RockWheel nepavyko perskaityti, kaip iPod pats save aprašo. Kad tai ištaisytumėte, vėl prijunkite jį Apple disko režimu ir paleiskite RockWheel.",
   "windows": "iTunes rodys šį iPod kaip 120 GB modelį: šį kartą RockWheel nepavyko perskaityti, kaip iPod pats save aprašo. Kad tai ištaisytumėte, vėl prijunkite jį Apple disko režimu, paleiskite RockWheel ir leiskite, kai „Windows“ paklaus.",
   "linux": "Finder ir iTunes rodys šį iPod kaip 120 GB modelį: šį kartą RockWheel nepavyko perskaityti, kaip iPod pats save aprašo. Kad tai ištaisytumėte, vėl prijunkite jį Apple disko režimu, paleiskite RockWheel ir įveskite slaptažodį, kai jo paprašys."
  },
  "descriptionUnsaved": {
   "mac": "Finder rodys šį iPod kaip 120 GB modelį: RockWheel nepavyko išsaugoti, kaip iPod pats save aprašo.",
   "windows": "iTunes rodys šį iPod kaip 120 GB modelį: RockWheel nepavyko išsaugoti, kaip iPod pats save aprašo.",
   "linux": "Finder ir iTunes rodys šį iPod kaip 120 GB modelį: RockWheel nepavyko išsaugoti, kaip iPod pats save aprašo."
  }
 },
 "errors": {
  "no_room": {
   "head": "iPod reikia dar {short_mb} MB laisvos vietos",
   "text": {
    "mac": "Atlaisvinkite šiek tiek vietos (pašalinkite kelis albumus programoje Finder) ir bandykite dar kartą. iPod niekas nepakeista.",
    "windows": "Atlaisvinkite šiek tiek vietos (pašalinkite kelis albumus programoje iTunes) ir bandykite dar kartą. iPod niekas nepakeista.",
    "linux": "Atlaisvinkite vietos (pašalinkite dalį muzikos iš iPod) ir bandykite dar kartą. iPod niekas nepakeista."
   }
  },
  "download": {
   "head": "Nepavyko atsisiųsti RockWheel",
   "text": "Patikrinkite interneto ryšį ir paspauskite Tęsti."
  },
  "damaged": {
   "head": "Atsisiuntimas sugadintas",
   "text": "Jo kontrolinės sumos nesutampa, todėl niekas nenukopijuota. Bandykite vėliau."
  },
  "unknown_bootloader": {
   "head": "Paleidyklė ne ta, kurios tikėtasi",
   "text": "Versijos paleidyklė nėra iš tų, kurias žino ši programa. Niekas nenukopijuota."
  },
  "missing": {
   "head": "Tame aplanke nėra RockWheel, skirtos šiam iPod",
   "text": "Pasirinkite RockWheel versijos aplanką arba kompiliavimo aplanką su rockbox.zip."
  },
  "no_build": {
   "head": "Šioje versijoje nėra RockWheel, skirtos šiam iPod",
   "text": "Įdiekite iš aplanko su RockWheel, skirta šiam iPod, arba palaukite versijos, kurioje ji yra. Niekas nepakeista."
  },
  "archive": {
   "head": "Failų negalima nuskaityti",
   "text": "Programinės įrangos archyvas sugadintas arba nėra RockWheel, skirta šiam iPod. Niekas nenukopijuota."
  },
  "files": {
   "head": "Failų negalima nuskaityti",
   "text": "Nukopijuokite ataskaitą ir praneškite apie problemą."
  },
  "no_ipod": {
   "head": "iPod neprijungtas",
   "text": "Prijunkite jį ir paspauskite Tęsti."
  },
  "no_volume": {
   "head": "Nėra iPod muzikos tomo",
   "text": "Palaukite akimirką arba atjunkite iPod ir prijunkite iš naujo, tada paspauskite Tęsti."
  },
  "more_than_one": {
   "head": "Prijungtas daugiau nei vienas iPod",
   "text": "Palikite prijungtą tik tą, į kurį diegiate."
  },
  "mac_formatted": {
   "head": {
    "mac": "Šis iPod suformatuotas „Mac“ kompiuteriui",
    "windows": "Šis iPod nesuformatuotas „Windows“ sistemai"
   },
   "text": {
    "mac": "RockWheel reikia Windows formato (FAT32). Grįžkite ir pasirinkite Ištrinti ir įdiegti RockWheel…, kad jį pakeistumėte. Niekas nepakeista.",
    "windows": "RockWheel reikia „Windows“ formato (FAT32). Atkurkite iPod programoje iTunes šiame kompiuteryje: taip jis gaus FAT32 ir bus ištrintas. Niekas nepakeista.",
    "linux": "RockWheel reikia „Windows“ formato (FAT32), o „Linux“ ši programa kol kas negali pakeisti formato. Atkurkite iPod programoje iTunes „Windows“ kompiuteryje arba pakeiskite formatą su RockWheel „Mac“ kompiuteryje. Niekas nepakeista."
   }
  },
  "erase_failed": {
   "head": "Nepavyko ištrinti iPod",
   "text": "Naujas formatas neįsirašė: iPod toks, koks buvo, suformatuotas Mac, su jūsų muzika. Prijunkite jį iš naujo ir bandykite dar kartą."
  },
  "erase_half": {
   "head": "iPod liko ištrintas tik iš dalies",
   "text": "Jo diske dabar nėra nė vieno sveiko formato. Atkurkite jį Finder: pasirinkite iPod ir spustelėkite Atkurti iPod, tada jis vėl gaus Apple programinę įrangą ir Mac formatą. Paskui vėl paleiskite RockWheel. Jei Finder nemato iPod, pirmiausia įjunkite disko režimą: laikykite Menu ir Select, kol jis persikraus, tada Select ir Play."
  },
  "format_failed": {
   "head": "Nepavyko suformatuoti iPod",
   "text": "Jis ištrintas, o naujo muzikos tomo įrašyti nepavyko. Atkurkite jį Finder: pasirinkite iPod ir spustelėkite Atkurti iPod. Paskui vėl paleiskite RockWheel."
  },
  "erase_not_seen": {
   "head": "Mac nepamatė naujo iPod formato",
   "text": "iPod ištrintas ir suformatuotas Windows, o Apple programinė įranga jame vis dar paleidžiama. Atjunkite jį, vėl prijunkite ir paleiskite RockWheel: diegimas tęsis nuo ten. Kai RockWheel bus įdiegtas, sinchronizuokite iPod su Finder, kad grąžintumėte muziką."
  },
  "convert_refused": {
   "head": "RockWheel negali pakeisti šio iPod formato",
   "text": "Jo diskas suskirstytas ne taip, kaip RockWheel tikisi iš iPod Video, photo ar classic, todėl niekas neištrinta. Nukopijuokite ataskaitą issue pranešimui."
  },
  "not_supported": {
   "head": "Šis iPod nepalaikomas",
   "text": "RockWheel veikia iPod Video (5 ir 5,5 kartos), iPod photo ir iPod classic. Niekas nepakeista."
  },
  "not_supported_layout": {
   "head": "Šis iPod nepalaikomas",
   "text": {
    "mac": "RockWheel veikia iPod Video (5 ir 5,5 kartos) ir iPod photo, o šio iPod diskas sutvarkytas ne taip kaip jų. Jei tai vienas iš jų, atkurkite jį Finder (tai jį ištrina), tada įdiekite RockWheel. Niekas nepakeista.",
    "windows": "RockWheel veikia iPod Video (5 ir 5,5 kartos) ir iPod photo, o šio iPod diskas sutvarkytas ne taip kaip jų. Jei tai vienas iš jų, atkurkite jį programoje iTunes arba Apple Devices (tai jį ištrina), tada įdiekite RockWheel. Niekas nepakeista.",
    "linux": "RockWheel veikia iPod Video (5-os ir 5,5-os kartos) ir iPod photo, o šio iPod diskas sutvarkytas ne taip, kaip jų. Jei tai vienas iš jų, atkurkite jį programoje Finder „Mac“ kompiuteryje arba iTunes kompiuteryje (tai jį ištrina), tada įdiekite RockWheel. Niekas nepakeista."
   }
  },
  "old_firmware": {
   "head": "Šiam iPod pirmiausia reikia naujausios Apple programinės įrangos",
   "text": {
    "mac": "Jame yra Apple programinė įranga {has}, o RockWheel reikia {needs}. Finder pasirinkite iPod ir spustelėkite Atnaujinti, ne Atkurti: atnaujinimas išsaugo jūsų muziką. Tada vėl paleiskite RockWheel. Niekas nepakeista.",
    "windows": "Jame yra Apple programinė įranga {has}, o RockWheel reikia {needs}. iTunes pasirinkite iPod ir spustelėkite Atnaujinti, ne Atkurti: atnaujinimas išsaugo jūsų muziką. Tada vėl paleiskite RockWheel. Niekas nepakeista.",
    "linux": "Jame yra Apple programinė įranga {has}, o RockWheel reikia {needs}. Pasirinkite iPod programoje Finder „Mac“ kompiuteryje arba iTunes kompiuteryje ir spustelėkite Atnaujinti, ne Atkurti: atnaujinimas išsaugo jūsų muziką. Tada vėl paleiskite RockWheel. Niekas nepakeista."
   },
   "classicWhy": "Atnaujinkite jį prieš diegdami RockWheel: vėlesnis atnaujinimas pašalina RockWheel paleidyklę."
  },
  "unreadable": {
   "head": "iPod negalima nuskaityti",
   "text": "Prijunkite jį iš naujo ir paspauskite Tęsti."
  },
  "not_allowed": {
   "head": "Slaptažodis nepriimtas",
   "text": {
    "mac": "iPod diskui nuskaityti ir paruošti reikia administratoriaus slaptažodžio. Niekas nepakeista.",
    "windows": "iPod diskui nuskaityti ir paruošti reikia administratoriaus slaptažodžio. Niekas nepakeista.",
    "linux": "iPod diskui nuskaityti ir paruošti reikia administratoriaus slaptažodžio. Niekas nepakeista. Jei šiai paskyrai dar nenustatėte slaptažodžio, kaip naujame „Steam Deck“, atverkite „Konsole“ ir įveskite passwd."
   }
  },
  "no_password": {
   "head": "Sistema negalėjo paprašyti jūsų slaptažodžio",
   "text": "Norint atverti iPod diską, reikia jūsų slaptažodžio. „Steam Deck“ pirmiau jį nustatykite: atverkite „Konsole“ ir įveskite passwd. Tada bandykite dar kartą. Niekas nepakeista."
  },
  "no_udisks": {
   "head": "RockWheel reikia udisks2",
   "text": "Jis randa ir atveria iPod per udisks2, kuris šiame kompiuteryje neveikia. Įdiekite savo sistemos paketą udisks2 arba įdiekite RockWheel scenarijumi terminale."
  },
  "no_bootloader_file": {
   "head": "Šiais failais negalima paruošti naujo iPod",
   "text": "Pirmam įdiegimui reikia versijos paleidyklės, skirtos šiam iPod. Pasirinkite versijos aplanką arba įdiekite naujausią versiją. Niekas nepakeista."
  },
  "prepare_refused": {
   "head": "iPod negalima paruošti",
   "text": "Jo programinė įranga išdėstyta ne taip, kaip tikėtasi. Nukopijuokite ataskaitą ir praneškite apie problemą. Niekas nepakeista."
  },
  "restore_ipod": {
   "head": "RockWheel negalima įdiegti į šio iPod programinę įrangą",
   "text": {
    "mac": "Jo programinės įrangos skaidinys sutvarkytas taip, kad diegimo programa negali jo saugiai pakeisti, todėl niekas nepakeista. Atkūrus iPod Finder jis sutvarkomas iš naujo: pasirinkite jį ir spustelėkite Atkurti iPod. Tai ištrina iPod ir pašalina pakeitimus, kuriuos kitos programos padarė jame esančioje Apple programinėje įrangoje; paskui vėl sinchronizuokite muziką. Tada įdiekite RockWheel.",
    "windows": "Jo programinės įrangos skaidinys sutvarkytas taip, kad diegimo programa negali jo saugiai pakeisti, todėl niekas nepakeista. Atkūrus iPod programoje iTunes arba Apple Devices jis sutvarkomas iš naujo. Tai ištrina iPod ir pašalina pakeitimus, kuriuos kitos programos padarė jame esančioje Apple programinėje įrangoje; paskui vėl sinchronizuokite muziką. Tada įdiekite RockWheel.",
    "linux": "Jo programinės įrangos skaidinys sutvarkytas taip, kad diegimo programa negali jo saugiai pakeisti, todėl niekas nepakeista. Atkūrus iPod programoje Finder „Mac“ kompiuteryje arba iTunes kompiuteryje, jis sutvarkomas iš naujo. Tai ištrina iPod ir pašalina pakeitimus, kuriuos kitos programos padarė Apple programinėje įrangoje jame; vėliau grąžinkite muziką. Tada įdiekite RockWheel."
   }
  },
  "cut_short": {
   "head": "Paskutinis diegimas nutrūko",
   "text": {
    "mac": "Šio kompiuterio kopija to, ką tas diegimas pakeitė, sugadinta arba jos nėra, todėl RockWheel negali jo nei užbaigti, nei atšaukti. iPod programinė įranga gali būti pakeista tik iš dalies: atkurkite iPod Finder (pasirinkite jį ir spustelėkite Atkurti iPod; tai jį ištrina), tada įdiekite RockWheel.",
    "windows": "Šio kompiuterio kopija to, ką tas diegimas pakeitė, sugadinta arba jos nėra, todėl RockWheel negali jo nei užbaigti, nei atšaukti. iPod programinė įranga gali būti pakeista tik iš dalies: atkurkite iPod programoje iTunes arba Apple Devices (tai jį ištrina), tada įdiekite RockWheel.",
    "linux": "Šio kompiuterio kopija to, ką pakeitė tas diegimas, sugadinta arba jos nėra, todėl RockWheel negali jo nei užbaigti, nei atšaukti. iPod programinė įranga gali būti pakeista perpus: atkurkite iPod programoje Finder „Mac“ kompiuteryje arba iTunes kompiuteryje (tai jį ištrina), tada įdiekite RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel nepavyko išsaugoti atsarginės kopijos",
   "text": "Pirmiausia jis šiame kompiuteryje išsaugo to, ką keičia, kopiją, ir tai nepavyko. Niekas nepakeista."
  },
  "backup_room": {
   "head": "Šiame kompiuteryje nėra vietos atsarginei kopijai",
   "text": "Prieš keisdama iPod, RockWheel šiame kompiuteryje išsaugo to, ką keičia, kopiją, ir tam reikia {short_mb} MB laisvos vietos. Atlaisvinkite vietos ir spauskite Tęsti. Niekas nepakeista."
  },
  "unmount": {
   "head": "iPod naudojamas",
   "text": "{by, select, none {Uždarykite visus iPod atidarytus langus ir paspauskite Tęsti. Niekas nepakeista.} other {iPod naudoja {by}. Uždarykite jį ir paspauskite Tęsti. Niekas nepakeista.}}"
  },
  "rolled_back": {
   "head": "iPod nepavyko paruošti",
   "text": "Tai, kas įrašyta, nenusiskaitė taip pat, todėl RockWheel grąžino iPod į buvusią būseną. Prijunkite jį iš naujo ir paspauskite Tęsti, kad bandytumėte dar kartą."
  },
  "restore_failed": {
   "head": "iPod liko pusiau paruoštas",
   "text": "RockWheel šiame kompiuteryje išsaugojo tai, ką pakeitė. Prijunkite iPod iš naujo ir paspauskite Tęsti: pirmiausia jis baigs arba atšauks pakeitimą. Jei iPod tuo metu nepasileidžia, jo disko režimas vis tiek veikia: persikrovimo metu laikykite paspaudę vidurinį mygtuką ir Play."
  },
  "backup_copy": {
   "head": "RockWheel nepavyko išsaugoti savo atsarginės kopijos",
   "text": "iPod atsarginės kopijos nepavyko nukopijuoti į programos aplanką, todėl ji liko ten, kur nurodo ataskaita. Nukopijuokite ataskaitą ir praneškite apie problemą."
  },
  "fda_refused": {
   "head": "„macOS“ vis dar atmeta iPod diską",
   "text": "Visa prieiga prie disko įjungta, tačiau „macOS“ vis tiek neleido RockWheel pasiekti iPod disko. Nukopijuokite ataskaitą ir praneškite apie problemą. Niekas nepakeista."
  },
  "prepare_failed": {
   "head": "iPod nepavyko paruošti",
   "text": "iPod niekas nepakeista. Išsami informacija nurodo priežastį; paspauskite Tęsti, kad bandytumėte dar kartą, ir nukopijuokite ataskaitą, jei tai pasikartos."
  },
  "check_unknown": {
   "head": "Nepavyko nuskaityti iPod disko",
   "text": "Prijunkite iPod iš naujo ir paspauskite Tęsti. Niekas nepakeista."
  },
  "check_failed": {
   "head": "Nepavyko patikrinti iPod",
   "text": "Prijunkite iPod iš naujo ir paspauskite Tęsti. Niekas nepakeista."
  },
  "ipod_changed": {
   "head": "iPod pasikeitė",
   "text": "Prijunkite tik tą iPod, su kuriuo pradėjote, tada bandykite dar kartą."
  },
  "write": {
   "head": "Kopijavimas sustojo",
   "text": "Prijunkite iPod iš naujo ir paspauskite Tęsti: atnaujinimas tęsis nuo čia. Iki tol iPod paleidžia ankstesnę savo versiją."
  },
  "full": {
   "head": "iPod pilnas",
   "text": "Atlaisvinkite šiek tiek vietos ir paspauskite Tęsti. Iki tol iPod paleidžia ankstesnę savo versiją."
  },
  "read": {
   "head": "Kopijos nepavyko nuskaityti atgal",
   "text": "Prijunkite iPod iš naujo ir paspauskite Tęsti, kad ją patikrintumėte dar kartą."
  },
  "remount": {
   "head": "Kopijos nepavyko patikrinti",
   "text": "{by, select, none {Uždarykite visus iPod atidarytus Finder langus ir paspauskite Tęsti.} other {iPod naudoja {by}. Uždarykite jį ir paspauskite Tęsti.}}",
   "lost": "iPod muzikos tomas nebuvo prijungtas iš naujo po to, kai RockWheel jį atjungė patikrai. Prijunkite iPod iš naujo ir paspauskite Tęsti, kad kopiją patikrintumėte dar kartą.",
   "otherDisk": "iPod tomas grįžo diske, apie kurį RockWheel negali patvirtinti, kad tai šis iPod, todėl iš jo nieko neperskaityta. Prijunkite tik tą iPod, su kuriuo pradėjote, ir paspauskite Tęsti.",
   "busy": "iPod tomas liko naudojamas, todėl jo nepavyko atjungti patikrai, o macOS nenurodė, kas jį naudoja. Uždarykite visas programas, kurios gali naudoti iPod, ir paspauskite Tęsti."
  },
  "mismatch": {
   "head": "Kopija du kartus nesutapo",
   "text": "Failas po pakartotinio įrašymo nusiskaitė kitaip. iPod diske gali būti problema: nukopijuokite ataskaitą ir praneškite apie problemą, tada paspauskite Tęsti, kad bandytumėte dar kartą."
  },
  "generic": {
   "head": "Kažkas nepavyko",
   "text": "Nukopijuokite ataskaitą ir praneškite apie problemą."
  },
  "afterErase": "iPod ištrintas ir dabar turi Windows formatą; Apple programinė įranga jame vis dar paleidžiama. Spustelėkite Tęsti, kad įdiegtumėte RockWheel. Kai jis bus įdiegtas, sinchronizuokite iPod su Finder, kad grąžintumėte muziką.",
  "erasedNote": "iPod jau ištrintas ir turi Windows formatą: kai RockWheel bus įdiegtas, sinchronizuokite jį su Finder, kad grąžintumėte muziką.",
  "nothingChanged": "Niekas nepakeista.",
  "cancelledHead": "Slaptažodžio langas atšauktas",
  "classic_erase_failed": {
   "head": "iPod nepavyko ištrinti",
   "text": "Naujas formatas nepavyko: iPod toks, koks buvo, su jūsų muzika. Prijunkite jį iš naujo ir bandykite dar kartą."
  },
  "classic_unfinished": {
   "head": "iPod perėjimas į Windows formatą nebaigtas",
   "text": "iPod ištrintas. Vėl prijunkite jį Apple disko režimu ir paleiskite RockWheel: jis dar kartą suformatuos iPod. Neformatuokite jo sistemoje Windows."
  },
  "classic_damaged": {
   "head": "iPod disko nepavyko grąžinti į ankstesnę būseną",
   "text": "iPod ištrintas. Atkurkite jį Finder arba iTunes: tai jį suformatuos iš naujo, o sinchronizavimas grąžins jūsų muziką. Nukopijuokite ataskaitą issue pranešimui."
  },
  "classic_not_seen": {
   "head": "Kompiuteris nepamatė naujo iPod formato",
   "text": "iPod ištrintas ir suformatuotas Windows. Atjunkite jį, vėl prijunkite Apple disko režimu ir paleiskite RockWheel: jis įdiegs iš ten."
  },
  "remove_failed": {
   "head": "RockWheel nepavyko pašalinti",
   "text": "Niekas nepakeista. Išsami informacija nurodo priežastį."
  },
  "remove_damaged": {
   "head": "iPod programinės aparatinės įrangos skaidinys gali būti sugadintas",
   "text": "Įrašyti duomenys nenusiskaitė tokie patys, o senojo turinio nepavyko grąžinti. Atkurkite iPod Finder arba iTunes: tai jį ištrins, o sinchronizavimas grąžins jūsų muziką. Nukopijuokite ataskaitą issue pranešimui."
  },
  "remove_nothing": {
   "head": "Šiame iPod nėra RockWheel paleidyklės",
   "text": "Jis jau paleidžia Apple programinę įrangą. Niekas nepakeista."
  }
 },
 "stopped": {
  "head": "Sustabdyta",
  "text": "Atnaujinimas nebaigtas. Iki tol iPod paleidžia ankstesnę savo versiją. Kitą kartą programa pasiūlys jį baigti.",
  "textEarly": "iPod niekas nepakeista."
 },
 "copyReport": "Kopijuoti ataskaitą",
 "copied": "Nukopijuota",
 "continueButton": "Tęsti",
 "finishButton": "Baigti atnaujinimą",
 "back": "Atgal",
 "details": "Išsami informacija",
 "fda": {
  "head": "Leiskite RockWheel pasiekti iPod diską",
  "text": "„macOS“ neleido RockWheel nuskaityti ar paruošti iPod disko net su jūsų slaptažodžiu. Jam vieną kartą reikia visos prieigos prie disko:",
  "steps": [
   "Atidarykite Sistemos nuostatos › Privatumas ir sauga › Visa prieiga prie disko.",
   "Įjunkite RockWheel. Jei jo sąraše nėra, pridėkite jį mygtuku +: jis yra aplanke Programos.",
   "Jei „macOS“ paprašys uždaryti RockWheel, leiskite ir atidarykite jį vėl.",
   "Paspauskite Bandyti dar kartą."
  ],
  "open": "Atidaryti nuostatas",
  "again": "Bandyti dar kartą",
  "note": "RockWheel ją naudoja tik iPod diskui. Vėliau prieigą galite vėl išjungti."
 },
 "options": {
  "head": "Parinktys",
  "games": {
   "title": "Papildomi žaidimai",
   "text": "Aštuoni Rockbox žaidimai skiltyje Papildomai › Žaidimai, atnaujinami su kiekvienu atnaujinimu.",
   "always": "Žaidimai {games} yra visada.",
   "pendingOn": "Papildomi žaidimai bus pridėti diegiant arba atnaujinant.",
   "pendingOff": "Papildomi žaidimai bus pašalinti diegiant arba atnaujinant.",
   "pendingAdd": "{n, plural, one {Žaidimas {games} bus pridėtas diegiant arba atnaujinant.} few {Žaidimai {games} bus pridėti diegiant arba atnaujinant.} many {Žaidimai {games} bus pridėti diegiant arba atnaujinant.} other {Žaidimai {games} bus pridėti diegiant arba atnaujinant.}}",
   "pendingDrop": "{n, plural, one {Žaidimas {games} bus pašalintas diegiant arba atnaujinant.} few {Žaidimai {games} bus pašalinti diegiant arba atnaujinant.} many {Žaidimai {games} bus pašalinti diegiant arba atnaujinant.} other {Žaidimai {games} bus pašalinti diegiant arba atnaujinant.}}",
   "noIpod": "Norėdami pasirinkti, prijunkite iPod.",
   "noGames": "Naujausioje versijoje nėra papildomų žaidimų šiam iPod.",
   "names": {
    "2048": "2048",
    "bubbles": "Burbulai",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Plytos",
    "solitaire": "Pasjansas",
    "jewels": "Brangakmeniai",
    "minesweeper": "Minų ieškotojas",
    "blackjack": "Blekdžekas"
   }
  },
  "folders": {
   "title": "Grojaraščių aplankai",
   "text": {
    "mac": "Finder nesinchronizuoja grojaraščių aplankų su šiuo iPod. Perkelkite juos iš Music, ir jie atsiras po kito sinchronizavimo.",
    "windows": "iTunes nesinchronizuoja grojaraščių aplankų su šiuo iPod. Perkelkite juos iš iTunes, ir jie atsiras po kito sinchronizavimo."
   },
   "more": {
    "mac": "Kai pakeisite aplankus, perkelkite juos dar kartą. Į iPod keliauja tik aplankų pavadinimai ir tai, kurie grojaraščiai juose yra.",
    "windows": "Kai pakeisite aplankus, perkelkite juos dar kartą. Į iPod keliauja tik aplankų pavadinimai ir tai, kurie grojaraščiai juose yra."
   },
   "hint": {
    "mac": "„macOS“ vieną kartą paklaus, ar RockWheel gali skaityti jūsų grojaraščius programoje Music.",
    "windows": "Reikia iTunes iš „Apple“ svetainės: „Microsoft Store“ versijos negalima nuskaityti."
   },
   "go": {
    "mac": "Perkelti iš Music",
    "windows": "Perkelti iš iTunes"
   },
   "reading": {
    "mac": "Skaitomi jūsų grojaraščiai programoje Music…",
    "windows": "Skaitomi jūsų grojaraščiai programoje iTunes…"
   },
   "done": "{folders, plural, one {# aplankas su {playlists, plural, one {# grojaraščiu} few {# grojaraščiais} many {# grojaraščio} other {# grojaraščių}} perkeltas į iPod. Jis atsiras po kito sinchronizavimo.} few {# aplankai su {playlists, plural, one {# grojaraščiu} few {# grojaraščiais} many {# grojaraščio} other {# grojaraščių}} perkelti į iPod. Jie atsiras po kito sinchronizavimo.} many {# aplanko su {playlists, plural, one {# grojaraščiu} few {# grojaraščiais} many {# grojaraščio} other {# grojaraščių}} perkelta į iPod. Jie atsiras po kito sinchronizavimo.} other {# aplankų su {playlists, plural, one {# grojaraščiu} few {# grojaraščiais} many {# grojaraščio} other {# grojaraščių}} perkelta į iPod. Jie atsiras po kito sinchronizavimo.}}",
   "none": {
    "mac": "Programoje Music nėra grojaraščių aplankų, todėl niekas neįrašyta: iPod pasilieka turimus aplankus. Jei Music ką tik atidaryta, palaukite, kol įsikels biblioteka, ir bandykite dar kartą.",
    "windows": "Programoje iTunes nėra grojaraščių aplankų, todėl niekas neįrašyta: iPod pasilieka turimus aplankus. Jei iTunes ką tik atidaryta, palaukite, kol įsikels biblioteka, ir bandykite dar kartą."
   },
   "needsRockWheel": "Pirmiausia įdiekite RockWheel, nes aplankai keliauja į jo paties aplanką iPod.",
   "openAutomation": "Atidaryti nuostatas",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel neleista skaityti Music. Skiltyje Sistemos nuostatos › Privatumas ir sauga › Automatizavimas įjunkite Music po RockWheel ir bandykite dar kartą. Niekas neįrašyta.",
     "windows": "iTunes atsisakė. Niekas neįrašyta."
    },
    "no_answer": {
     "mac": "Music neatsakė. Atidarykite Music, uždarykite visus jos rodomus langus ir bandykite dar kartą. Niekas neįrašyta.",
     "windows": "iTunes neatsakė. Atidarykite iTunes, uždarykite visus jos rodomus langus ir bandykite dar kartą. Niekas neįrašyta."
    },
    "no_itunes": "Nepavyko pasiekti iTunes. Įdiekite iTunes iš „Apple“ svetainės („Microsoft Store“ versijos negalima nuskaityti), vieną kartą ją atidarykite ir bandykite dar kartą. Niekas neįrašyta.",
    "unreadable": {
     "mac": "Nepavyko nuskaityti Music atsakymo. Niekas neįrašyta.",
     "windows": "Nepavyko nuskaityti iTunes atsakymo. Niekas neįrašyta."
    },
    "failed": {
     "mac": "Nepavyko nuskaityti grojaraščių programoje Music. Niekas neįrašyta.",
     "windows": "Nepavyko nuskaityti grojaraščių programoje iTunes. Niekas neįrašyta."
    },
    "no_rockwheel": "Pirmiausia įdiekite RockWheel: aplankai keliauja į jo paties aplanką iPod. Niekas neįrašyta.",
    "no_ipod": "Prijunkite iPod ir bandykite dar kartą. Niekas neįrašyta.",
    "more_than_one": "Prijungtas daugiau nei vienas iPod. Palikite tik vieną ir bandykite dar kartą. Niekas neįrašyta.",
    "mac_formatted": "Šiam iPod pirmiausia reikia „Windows“ formato (FAT32). Niekas neįrašyta.",
    "no_volume": "Nėra iPod muzikos tomo. Palaukite akimirką ir bandykite dar kartą. Niekas neįrašyta.",
    "ipod_changed": "Skaitant grojaraščius iPod pasikeitė. Prijunkite jį iš naujo ir bandykite dar kartą. Niekas neįrašyta.",
    "write": "Nepavyko įrašyti aplankų į iPod. Prijunkite jį iš naujo ir perkelkite juos dar kartą.",
    "generic": "Kažkas nepavyko. Niekas neįrašyta."
   }
  },
  "covers": {
   "title": "Viršeliai",
   "line": {
    "awaitingSync": "Viršeliai dar nesinchronizuoti. Sinchronizuokite iPod.",
    "waiting": "{n, plural, one {# viršelis dar nesinchronizuotas. Sinchronizuokite dar kartą.} few {# viršeliai dar nesinchronizuoti. Sinchronizuokite dar kartą.} many {# viršelio dar nesinchronizuota. Sinchronizuokite dar kartą.} other {# viršelių dar nesinchronizuota. Sinchronizuokite dar kartą.}}",
    "cantShow": "{n, plural, =1 {iPod negali rodyti 1 viršelio. Spustelėkite mygtuką žemiau, kad sukurtumėte kopiją, kurią jis galės rodyti.} one {iPod negali rodyti # viršelio. Spustelėkite mygtuką žemiau, kad sukurtumėte kopijas, kurias jis galės rodyti.} few {iPod negali rodyti # viršelių. Spustelėkite mygtuką žemiau, kad sukurtumėte kopijas, kurias jis galės rodyti.} many {iPod negali rodyti # viršelio. Spustelėkite mygtuką žemiau, kad sukurtumėte kopijas, kurias jis galės rodyti.} other {iPod negali rodyti # viršelių. Spustelėkite mygtuką žemiau, kad sukurtumėte kopijas, kurias jis galės rodyti.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# daina neturi viršelio programoje Music. Pridėkite jį programoje Music ir sinchronizuokite.} few {# dainos neturi viršelio programoje Music. Pridėkite jį programoje Music ir sinchronizuokite.} many {# dainos neturi viršelio programoje Music. Pridėkite jį programoje Music ir sinchronizuokite.} other {# dainų neturi viršelio programoje Music. Pridėkite jį programoje Music ir sinchronizuokite.}}",
     "windows": "{n, plural, one {# daina neturi viršelio iTunes. Pridėkite jį iTunes ir sinchronizuokite.} few {# dainos neturi viršelio iTunes. Pridėkite jį iTunes ir sinchronizuokite.} many {# dainos neturi viršelio iTunes. Pridėkite jį iTunes ir sinchronizuokite.} other {# dainų neturi viršelio iTunes. Pridėkite jį iTunes ir sinchronizuokite.}}",
     "linux": "{n, plural, one {# daina neturi viršelio programoje, su kuria sinchronizuojate. Pridėkite jį ten ir sinchronizuokite.} few {# dainos neturi viršelio programoje, su kuria sinchronizuojate. Pridėkite jį ten ir sinchronizuokite.} many {# dainos neturi viršelio programoje, su kuria sinchronizuojate. Pridėkite jį ten ir sinchronizuokite.} other {# dainų neturi viršelio programoje, su kuria sinchronizuojate. Pridėkite jį ten ir sinchronizuokite.}}"
    },
    "blurry": "Kai kurie viršeliai pagrindiniame meniu atrodo neryškūs. iPod pasirinkite „Perkurti sinchronizuotus viršelius“ ir sinchronizuokite.",
    "allFine": "Visi viršeliai yra iPod."
   },
   "go": "Kurti viršelius rankiniu būdu pridėtoms dainoms",
   "goCount": "{n, plural, one {Kurti viršelius # rankiniu būdu pridėtai dainai} few {Kurti viršelius # rankiniu būdu pridėtoms dainoms} many {Kurti viršelius # rankiniu būdu pridėtos dainos} other {Kurti viršelius # rankiniu būdu pridėtų dainų}}",
   "synced": "Sinchronizuotos dainos viršelius gauna iš jūsų kompiuterio.",
   "allSynced": "Visos šio iPod dainos sinchronizuotos. Jų viršeliai ateina iš jūsų kompiuterio."
  },
  "extcovers": {
   "hint": "Paveikslėliai imami iš pačių dainų arba iš šalia esančių cover.jpg ar folder.jpg.",
   "stop": "Stabdyti",
   "stopping": "Stabdoma…",
   "reading": "Skaitomos iPod dainos…",
   "readingCount": "Skaitomos iPod dainos… {done} iš {total}",
   "making": "Kuriami viršeliai… {done} iš {total}",
   "writing": "Viršeliai įrašomi į iPod…",
   "done": "{n, plural, one {# viršelis nukeliavo į iPod.} few {# viršeliai nukeliavo į iPod.} many {# viršelio nukeliavo į iPod.} other {# viršelių nukeliavo į iPod.}}",
   "leftOut": "{n, plural, one {# netilpo. iPod jį sukurs pats, jei galės.} few {# netilpo. iPod pats sukurs tuos, kuriuos galės.} many {# netilpo. iPod pats sukurs tuos, kuriuos galės.} other {# netilpo. iPod pats sukurs tuos, kuriuos galės.}}",
   "clashing": "{n, plural, one {# paveikslėlis paliktas iPod: jis prasideda ir baigiasi kaip kitas, ir iPod juos supainiotų.} few {# paveikslėliai palikti iPod: kiekvienas prasideda ir baigiasi kaip kitas, ir iPod juos supainiotų.} many {# paveikslėlio palikta iPod: kiekvienas prasideda ir baigiasi kaip kitas, ir iPod juos supainiotų.} other {# paveikslėlių palikta iPod: kiekvienas prasideda ir baigiasi kaip kitas, ir iPod juos supainiotų.}}",
   "undecodable": "{n, plural, one {Nepavyko perskaityti # paveikslėlio.} few {Nepavyko perskaityti # paveikslėlių.} many {Nepavyko perskaityti # paveikslėlio.} other {Nepavyko perskaityti # paveikslėlių.}}",
   "eject": "Išimkite jį, ir viršeliai atsiras, kai iPod atnaujins savo biblioteką.",
   "noPictures": "Nė viena rankiniu būdu pridėta daina neturi paveikslėlio – nei viduje, nei šalia.",
   "allKnown": "iPod jau turi visų rankiniu būdu pridėtų dainų viršelius.",
   "knownRest": "Kitus iPod jau turi.",
   "unreadable": "Nepavyko perskaityti šių dainų paveikslėlių. Niekas neįrašyta.",
   "noRoom": "iPod nėra vietos viršeliams. Atlaisvinkite vietos ir bandykite dar kartą. Niekas neįrašyta.",
   "stopped": "Sustabdyta. Niekas neįrašyta.",
   "needsRockWheel": "Pirmiausia įdiekite RockWheel, nes viršeliai keliauja į jo paties aplanką iPod.",
   "errors": {
    "older": "Pirmiausia atnaujinkite RockWheel: šio iPod versija nepriima viršelių iš kompiuterio. Niekas neįrašyta.",
    "read": "Nepavyko perskaityti iPod dainų. Prijunkite jį iš naujo ir bandykite dar kartą. Niekas neįrašyta.",
    "not_allowed": "macOS neleidžia RockWheel skaityti iPod: leiskite tai Sistemos nuostatos › Privatumas ir sauga › Failai ir aplankai › RockWheel › Keičiamieji tomai. Niekas neįrašyta.",
    "not_allowed_old": "macOS neleidžia RockWheel skaityti iPod: leiskite tai Sistemos nuostatos › Sauga ir privatumas › Privatumas › Failai ir aplankai › RockWheel › Keičiamieji tomai. Niekas neįrašyta.",
    "write": "Nepavyko įrašyti viršelių į iPod. Prijunkite jį iš naujo ir bandykite dar kartą."
   }
  },
  "damaged": {
   "title": "Sugadinti failai",
   "none": "iPod nepastebėjo jokių sugadintų failų.",
   "songs": "{n, plural, one {# daina sugadinta.} few {# dainos sugadintos.} many {# dainos sugadinta.} other {# dainų sugadinta.}}",
   "albums": "{n, plural, one {Sugadinti # albumo viršeliai.} few {Sugadinti # albumų viršeliai.} many {Sugadinti # albumo viršeliai.} other {Sugadinti # albumų viršeliai.}}",
   "both": "Sugadinta {songs, plural, one {# daina} few {# dainos} many {# dainos} other {# dainų}} ir {albums, plural, one {# albumo viršeliai} few {# albumų viršeliai} many {# albumo viršeliai} other {# albumų viršeliai}}.",
   "pictures": "{n, plural, one {iPod negali perskaityti # paveikslėlio.} few {iPod negali perskaityti # paveikslėlių.} many {iPod negali perskaityti # paveikslėlio.} other {iPod negali perskaityti # paveikslėlių.}}",
   "review": "Peržiūrėti…",
   "under": {
    "mac": "RockWheel randa sugadintus failus žurnaluose, kuriuos iPod įrašo kaskart, kai jį prijungiate. Sąrašas lieka šiame „Mac“ kompiuteryje.",
    "windows": "RockWheel randa sugadintus failus žurnaluose, kuriuos iPod įrašo kaskart, kai jį prijungiate. Sąrašas lieka šiame kompiuteryje.",
    "linux": "RockWheel randa sugadintus failus žurnaluose, kuriuos iPod įrašo kaskart, kai jį prijungiate. Sąrašas lieka šiame kompiuteryje."
   }
  },
  "language": {
   "title": "Kalba",
   "automatic": "Automatiškai: {language}"
  }
 },
 "logs": {
  "head": "Siųsti iPod žurnalus",
  "sub": "RockWheel sudeda šiuos failus iš iPod į vieną zip failą aplanke Atsisiuntimai. Zip failą išsiunčiate patys, el. paštu arba per GitHub.",
  "what": {
   "health": "klaidos, baterija, miegas ir procesoriaus greičiai",
   "crash": "strigtys ir užšalimai",
   "accessory": "pranešimai tarp iPod ir automobilio, doko ar nuotolinio pultelio",
   "drive": "disko modelis ir funkcijos, be serijos numerio",
   "older": "senesni {name} įrašai"
  },
  "tooBig": "daugiau nei 1 MB, praleista",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "apie {size}",
  "hide": "Praleisti dainų pavadinimus ir kelius",
  "named": "{n, plural, =0 {Nė vienoje eilutėje nėra dainos, albumo ar failo pavadinimo.} =1 {1 eilutėje yra dainos, albumo ar failo pavadinimas. Vietoj jo bus <song 1>, <album 1> ar panašiai.} one {# eilutėje yra dainų, albumų ar failų pavadinimų. Vietoj jų bus <song 1>, <album 1> ir taip toliau.} few {# eilutėse yra dainų, albumų ar failų pavadinimų. Vietoj jų bus <song 1>, <album 1> ir taip toliau.} many {# eilutės yra dainų, albumų ar failų pavadinimų. Vietoj jų bus <song 1>, <album 1> ir taip toliau.} other {# eilučių yra dainų, albumų ar failų pavadinimų. Vietoj jų bus <song 1>, <album 1> ir taip toliau.}}",
  "car": "Pavadinimai pranešimuose tarp iPod ir automobilio taip pat praleidžiami.",
  "githubHides": "Siunčiant į GitHub, dainų pavadinimai ir keliai visada praleidžiami.",
  "note": "Kas nutiko? (neprivaloma)",
  "notePublic": "GitHub svetainėje jūsų pastaba yra vieša. Ji tampa issue pavadinimu ir tekstu.",
  "placeholder": "Pavyzdžiui, iPod užstrigo, kai atidariau Cover Flow.",
  "preview": "Rodyti, kas bus išsiųsta",
  "legend": "Paryškinti žodžiai pakeičia pavadinimus. Visa kita – tiksliai taip, kaip įrašė iPod.",
  "legendRaw": "Tai tiksliai taip, kaip įrašė iPod.",
  "ways": "El. laiškas keliauja tik RockWheel autoriui. GitHub issue ir jame esančius žurnalus gali perskaityti bet kas.",
  "cancel": "Atšaukti",
  "github": "Atidaryti GitHub issue",
  "email": "Sukurti el. laišką",
  "done": "Atlikta",
  "reading": "Skaitomi iPod žurnalai…",
  "busy": "Palaukite, kol RockWheel baigs darbą su iPod, tada bandykite dar kartą.",
  "readFailed": "Nepavyko perskaityti iPod žurnalų. Prijunkite jį iš naujo, tada bandykite dar kartą.",
  "none": "Šis iPod dar neturi žurnalų.",
  "saveFailed": "Nepavyko įrašyti zip failo į aplanką Atsisiuntimai.",
  "saved": "{hidden, select, yes {{zip} yra aplanke Atsisiuntimai, be dainų pavadinimų ir kelių.} other {{zip} yra aplanke Atsisiuntimai, su žurnalais tiksliai tokiais, kokius įrašė iPod.}}",
  "mail": {
   "head": "Jūsų el. laiškas paruoštas",
   "composed": {
    "mac": "Programoje Mail yra naujas laiškas RockWheel autoriui su zip failu ir jūsų pastaba. Peržiūrėkite laišką, tada programoje Mail spustelėkite Siųsti.",
    "windows": "Jūsų pašto programoje yra naujas laiškas RockWheel autoriui su zip failu ir jūsų pastaba. Peržiūrėkite laišką, tada jį išsiųskite."
   },
   "composedNote": "Jūsų pašto programoje yra naujas laiškas RockWheel autoriui su jūsų pastaba. Peržiūrėkite laišką, tada jį išsiųskite.",
   "ifMissing": "Jei zip failo laiške nėra, nuvilkite jį į laišką iš aplanko Atsisiuntimai.",
   "dragIn": "Nuvilkite zip failą į laišką iš aplanko Atsisiuntimai.",
   "anyAccount": "Zip failą taip pat galite išsiųsti iš bet kurios el. pašto paskyros adresu {address}.",
   "noApp": "Neatsidarė jokia pašto programa. Išsiųskite zip failą iš bet kurios el. pašto paskyros adresu {address}."
  },
  "issue": {
   "head": "Užbaikite issue GitHub svetainėje",
   "opened": "Naršyklėje atidarytas naujas issue. Jūsų pastaba, iPod modelis ir abi versijos jau įrašytos.",
   "noBrowser": "Naršyklė neatsidarė. Sukurkite issue adresu {address}, tada nuvilkite zip failą į jo tekstą.",
   "steps": [
    "Prisijunkite prie GitHub, jei paprašys.",
    "Nuvilkite zip failą iš aplanko Atsisiuntimai į issue tekstą.",
    "Spustelėkite Create."
   ],
   "publicHead": "Issue yra viešas.",
   "public": "Jį ir žurnalus gali perskaityti bet kas, todėl GitHub dainų pavadinimai ir keliai visada praleidžiami."
  }
 },
 "report": {
  "head": "Sugadinti failai iPod",
  "sub": "{since, select, none {Kai sutaisote failą, jis dingsta iš sąrašo po kito iPod bibliotekos atnaujinimo.} other {iPod juos randa nuo {since}. Kai sutaisote failą, jis dingsta iš sąrašo po kito iPod bibliotekos atnaujinimo.}}",
  "synced": "Sinchronizuota",
  "syncedSongs": "{n, plural, one {# sinchronizuota daina} few {# sinchronizuotos dainos} many {# sinchronizuotos dainos} other {# sinchronizuotų dainų}}",
  "how": "{how, select, before {sustojo prieš bet kokį garsą} after {sustojo jau pradėjusi groti} other {jos žymų nepavyko perskaityti}}",
  "now": "{now, select, gone {nuo tada ištrinta} other {nuo tada pakeista}}",
  "picture": "{p, select, folder {aplanko paveikslėlis} other {paveikslėlis dainoje}}",
  "frozeFile": "{format} failas, {size}",
  "songs": "{n, plural, one {# daina} few {# dainos} many {# dainos} other {# dainų}}",
  "songsNamed": "{n, plural, one {# daina įvardyta} few {# dainos įvardytos} many {# dainos įvardyta} other {# dainų įvardyta}}",
  "allOf": "{n, plural, =1 {vienintelė aplanko daina} one {visas aplankas, # daina} few {visas aplankas, # dainos} many {visas aplankas, # dainos} other {visas aplankas, # dainų}}",
  "ofIts": "{n} iš {total, plural, one {# aplanko dainos} few {# aplanko dainų} many {# aplanko dainos} other {# aplanko dainų}}",
  "more": {
   "songs": "{n, plural, one {Rodyti dar # dainą} few {Rodyti dar # dainas} many {Rodyti dar # dainos} other {Rodyti dar # dainų}}",
   "files": "{n, plural, one {Rodyti dar # failą} few {Rodyti dar # failus} many {Rodyti dar # failo} other {Rodyti dar # failų}}",
   "albums": "{n, plural, one {Rodyti dar # albumą} few {Rodyti dar # albumus} many {Rodyti dar # albumo} other {Rodyti dar # albumų}}",
   "pictures": "{n, plural, one {Rodyti dar # paveikslėlį} few {Rodyti dar # paveikslėlius} many {Rodyti dar # paveikslėlio} other {Rodyti dar # paveikslėlių}}"
  },
  "named": {
   "plays": "{n, plural, one {iPod vienu metu įvardija tik kelias dainas, todėl dar # nepavykęs grojimas neturi pavadinimo.} few {iPod vienu metu įvardija tik kelias dainas, todėl dar # nepavykę grojimai neturi pavadinimo.} many {iPod vienu metu įvardija tik kelias dainas, todėl dar # nepavykusio grojimo neturi pavadinimo.} other {iPod vienu metu įvardija tik kelias dainas, todėl dar # nepavykusių grojimų neturi pavadinimo.}}",
   "albums": "{total, plural, one {iPod įvardijo pirmus {n} iš # albumo. Vienas perkūrimas sutaiso visus.} few {iPod įvardijo pirmus {n} iš # albumų. Vienas perkūrimas sutaiso visus.} many {iPod įvardijo pirmus {n} iš # albumo. Vienas perkūrimas sutaiso visus.} other {iPod įvardijo pirmus {n} iš # albumų. Vienas perkūrimas sutaiso visus.}}",
   "some": "{total, plural, one {iPod įvardijo {n} iš #. Vienu metu jis įvardija tik kelis. Sutaisykite šiuos ir išimkite iPod. Po jo bibliotekos atnaujinimo prijunkite jį vėl, kad pamatytumėte kitus.} few {iPod įvardijo {n} iš #. Vienu metu jis įvardija tik kelis. Sutaisykite šiuos ir išimkite iPod. Po jo bibliotekos atnaujinimo prijunkite jį vėl, kad pamatytumėte kitus.} many {iPod įvardijo {n} iš #. Vienu metu jis įvardija tik kelis. Sutaisykite šiuos ir išimkite iPod. Po jo bibliotekos atnaujinimo prijunkite jį vėl, kad pamatytumėte kitus.} other {iPod įvardijo {n} iš #. Vienu metu jis įvardija tik kelis. Sutaisykite šiuos ir išimkite iPod. Po jo bibliotekos atnaujinimo prijunkite jį vėl, kad pamatytumėte kitus.}}",
   "list": "{total, plural, one {iPod sąraše įvardyta {n} iš #. Kai sutaisysite šiuos, kitas bibliotekos atnaujinimas parodys likusius.} few {iPod sąraše įvardyta {n} iš #. Kai sutaisysite šiuos, kitas bibliotekos atnaujinimas parodys likusius.} many {iPod sąraše įvardyta {n} iš #. Kai sutaisysite šiuos, kitas bibliotekos atnaujinimas parodys likusius.} other {iPod sąraše įvardyta {n} iš #. Kai sutaisysite šiuos, kitas bibliotekos atnaujinimas parodys likusius.}}"
  },
  "groups": {
   "left_out": {
    "title": "Į biblioteką neįtrauktos dainos",
    "text": "{n, plural, =1 {iPod negali perskaityti jos žymų, todėl nerodo jos skiltyje Muzika. Ji nukopijuota į iPod be sinchronizavimo.} one {iPod negali perskaityti jų žymų, todėl nerodo jų skiltyje Muzika. Jos nukopijuotos į iPod be sinchronizavimo.} few {iPod negali perskaityti jų žymų, todėl nerodo jų skiltyje Muzika. Jos nukopijuotos į iPod be sinchronizavimo.} many {iPod negali perskaityti jų žymų, todėl nerodo jų skiltyje Muzika. Jos nukopijuotos į iPod be sinchronizavimo.} other {iPod negali perskaityti jų žymų, todėl nerodo jų skiltyje Muzika. Jos nukopijuotos į iPod be sinchronizavimo.}}",
    "advice": "Įdėkite į jos vietą gerą kopiją arba ištrinkite failą. Per kitą bibliotekos atnaujinimą iPod jį perskaitys iš naujo."
   },
   "not_played": {
    "title": "Dainos, kurios negrojo",
    "text": "{n, plural, =1 {iPod negalėjo jos groti dėl klaidos faile.} one {iPod negalėjo jų groti dėl klaidų failuose.} few {iPod negalėjo jų groti dėl klaidų failuose.} many {iPod negalėjo jų groti dėl klaidų failuose.} other {iPod negalėjo jų groti dėl klaidų failuose.}}",
    "advice": {
     "mac": "{has, select, synced {Paleiskite dainą programoje Music šiame „Mac“ kompiuteryje. Jei ir ten ji negroja, sugadinta pati daina, todėl pakeiskite ją programoje Music ir sinchronizuokite. Jei groja, išsiųskite iPod žurnalus.} sideloaded {Įdėkite į jos vietą gerą kopiją arba ištrinkite failą.} other {Paleiskite sinchronizuotą dainą programoje Music šiame „Mac“ kompiuteryje. Jei ir ten ji negroja, sugadinta pati daina, todėl pakeiskite ją programoje Music ir sinchronizuokite. Jei groja, išsiųskite iPod žurnalus. Rankiniu būdu pridėtą failą pakeiskite gera kopija arba ištrinkite.}}",
     "windows": "{has, select, synced {Paleiskite dainą programoje iTunes šiame kompiuteryje. Jei ir ten ji negroja, sugadinta pati daina, todėl pakeiskite ją programoje iTunes ir sinchronizuokite. Jei groja, išsiųskite iPod žurnalus.} sideloaded {Įdėkite į jos vietą gerą kopiją arba ištrinkite failą.} other {Paleiskite sinchronizuotą dainą programoje iTunes šiame kompiuteryje. Jei ir ten ji negroja, sugadinta pati daina, todėl pakeiskite ją programoje iTunes ir sinchronizuokite. Jei groja, išsiųskite iPod žurnalus. Rankiniu būdu pridėtą failą pakeiskite gera kopija arba ištrinkite.}}",
     "linux": "{has, select, synced {Paleiskite dainą programoje, su kuria sinchronizuojate. Jei ir ten ji negroja, sugadinta pati daina, todėl pakeiskite ją ten ir sinchronizuokite. Jei groja, išsiųskite iPod žurnalus.} sideloaded {Įdėkite į jos vietą gerą kopiją arba ištrinkite failą.} other {Paleiskite sinchronizuotą dainą programoje, su kuria sinchronizuojate. Jei ir ten ji negroja, sugadinta pati daina, todėl pakeiskite ją ten ir sinchronizuokite. Jei groja, išsiųskite iPod žurnalus. Rankiniu būdu pridėtą failą pakeiskite gera kopija arba ištrinkite.}}"
    }
   },
   "froze": {
    "title": "Failai, ties kuriais iPod užstrigo",
    "text": "{n, plural, =1 {iPod užstrigo arba pasileido iš naujo, kai skaitė šio failo žymas. Dabar jis neįtraukia failo į biblioteką, kol failas nepasikeis.} one {iPod užstrigo arba pasileido iš naujo, kai skaitė šių failų žymas. Dabar jis neįtraukia jų į biblioteką, kol jie nepasikeis.} few {iPod užstrigo arba pasileido iš naujo, kai skaitė šių failų žymas. Dabar jis neįtraukia jų į biblioteką, kol jie nepasikeis.} many {iPod užstrigo arba pasileido iš naujo, kai skaitė šių failų žymas. Dabar jis neįtraukia jų į biblioteką, kol jie nepasikeis.} other {iPod užstrigo arba pasileido iš naujo, kai skaitė šių failų žymas. Dabar jis neįtraukia jų į biblioteką, kol jie nepasikeis.}}",
    "advice": "Įdėkite į jo vietą gerą kopiją arba ištrinkite failą."
   },
   "noise": {
    "title": "Albumai su sugadintais sinchronizuotais viršeliais",
    "text": "{n, plural, =1 {Kai kurie šiam albumui į iPod sinchronizuoti viršeliai sugadinti. iPod rodo kitą gerą viršelio kopiją, jei ją turi, o jei ne – jokio viršelio.} one {Kai kurie šiems albumams į iPod sinchronizuoti viršeliai sugadinti. iPod rodo kitą gerą viršelio kopiją, jei ją turi, o jei ne – jokio viršelio.} few {Kai kurie šiems albumams į iPod sinchronizuoti viršeliai sugadinti. iPod rodo kitą gerą viršelio kopiją, jei ją turi, o jei ne – jokio viršelio.} many {Kai kurie šiems albumams į iPod sinchronizuoti viršeliai sugadinti. iPod rodo kitą gerą viršelio kopiją, jei ją turi, o jei ne – jokio viršelio.} other {Kai kurie šiems albumams į iPod sinchronizuoti viršeliai sugadinti. iPod rodo kitą gerą viršelio kopiją, jei ją turi, o jei ne – jokio viršelio.}}",
    "advice": "iPod pasirinkite „Perkurti sinchronizuotus viršelius“, tada sinchronizuokite. Ta sinchronizacija iš naujo nukopijuoja kiekvieną viršelį ir gali užtrukti."
   },
   "cant_show": {
    "title": "Viršeliai, kurių iPod negali rodyti",
    "text": "{n, plural, =1 {Šios rankiniu būdu pridėtos dainos paveikslėlis yra PNG arba progresyvusis JPEG, o tokių iPod rodyti negali.} one {Šių rankiniu būdu pridėtų dainų paveikslėliai yra PNG arba progresyvusis JPEG, o tokių iPod rodyti negali.} few {Šių rankiniu būdu pridėtų dainų paveikslėliai yra PNG arba progresyvusis JPEG, o tokių iPod rodyti negali.} many {Šių rankiniu būdu pridėtų dainų paveikslėliai yra PNG arba progresyvusis JPEG, o tokių iPod rodyti negali.} other {Šių rankiniu būdu pridėtų dainų paveikslėliai yra PNG arba progresyvusis JPEG, o tokių iPod rodyti negali.}}",
    "advice": "RockWheel gali sukurti kopijas, kurias iPod galės rodyti."
   },
   "pictures": {
    "title": "Paveikslėliai, kurių iPod negali perskaityti",
    "text": "{n, plural, =1 {Šis rankiniu būdu pridėtos dainos paveikslėlis sugadintas arba yra formato, kurio iPod neskaito.} one {Šie rankiniu būdu pridėtų dainų paveikslėliai sugadinti arba yra formato, kurio iPod neskaito.} few {Šie rankiniu būdu pridėtų dainų paveikslėliai sugadinti arba yra formato, kurio iPod neskaito.} many {Šie rankiniu būdu pridėtų dainų paveikslėliai sugadinti arba yra formato, kurio iPod neskaito.} other {Šie rankiniu būdu pridėtų dainų paveikslėliai sugadinti arba yra formato, kurio iPod neskaito.}}",
    "advice": "Atidarykite paveikslėlį vaizdų rengyklėje ir vėl įrašykite jį kaip JPEG."
   }
  },
  "unplugged": "{n, plural, =1 {iPod vieną kartą buvo atjungtas jo neišėmus po to, kai kompiuteris į jį rašė. Prieš atjungdami jį išimkite, nes dar rašomas failas gali sugesti.} one {iPod # kartą buvo atjungtas jo neišėmus po to, kai kompiuteris į jį rašė. Prieš atjungdami jį išimkite, nes dar rašomas failas gali sugesti.} few {iPod # kartus buvo atjungtas jo neišėmus po to, kai kompiuteris į jį rašė. Prieš atjungdami jį išimkite, nes dar rašomas failas gali sugesti.} many {iPod # karto buvo atjungtas jo neišėmus po to, kai kompiuteris į jį rašė. Prieš atjungdami jį išimkite, nes dar rašomas failas gali sugesti.} other {iPod # kartų buvo atjungtas jo neišėmus po to, kai kompiuteris į jį rašė. Prieš atjungdami jį išimkite, nes dar rašomas failas gali sugesti.}}",
  "limits": "Šiame sąraše yra tik tai, ką pastebėjo iPod. MP3 groja toliau per sugadintą dalį, o kitas sugadintas dainas iPod randa tik jas grodamas."
 },
 "lastfm": {
  "send": "Siųsti mano klausymus į Last.fm",
  "text": {
   "mac": "Kai prijungiate iPod su RockWheel, jame grotos dainos keliauja į jūsų Last.fm paskyrą. Kol tai įjungta, RockWheel laiko piktogramą meniu juostoje.",
   "windows": "Kai prijungiate iPod su RockWheel, jame grotos dainos keliauja į jūsų Last.fm paskyrą. Kol tai įjungta, RockWheel laiko piktogramą pranešimų srityje."
  },
  "signingIn": "Leiskite RockWheel Last.fm puslapyje naršyklėje, tada grįžkite čia.",
  "openPage": "Atverti puslapį dar kartą",
  "cancel": "Atšaukti",
  "signInFailed": "Prisijungti nepavyko: {error}",
  "failed": "Išsiųsti nepavyko: {error}",
  "loginFailed": "Paleidimo prisijungus pakeisti nepavyko: {error}",
  "moveFirst": "Pirmiausia perkelkite RockWheel į aplanką Programos: Last.fm pagalbininkas prisijungus paleidžiamas iš ten, kur yra RockWheel.",
  "move": "Perkelti į Programas",
  "moveFailed": "RockWheel perkelti nepavyko: {error}",
  "moveDenied": "macOS neleido RockWheel pakeisti kopijos aplanke Programos. Nutempkite RockWheel ten patys arba leiskite tai Sistemos nuostatos › Privatumas ir sauga › Programų valdymas, tada bandykite dar kartą.",
  "moveNotYours": "RockWheel kopija aplanke Programos priklauso kitam naudotojui arba macOS, todėl ši jos pakeisti negali. Nutempkite RockWheel ten patys: Finder paprašys jūsų slaptažodžio.",
  "logKept": "iPod žurnalo išvalyti nepavyko, todėl jo klausymai kitą kartą bus tikrinami iš naujo; niekas nebus išsiųsta du kartus.",
  "signedIn": "Prisijungta kaip {name}",
  "signOut": "Atsijungti nuo Last.fm",
  "atLogin": "Paleisti prisijungus",
  "notify": "Pranešti po kiekvieno siuntimo",
  "notifyOff": "RockWheel Last.fm pranešimai išjungti sistemos nustatymuose",
  "notifyOffOld": "RockWheel Last.fm pranešimai išjungti sistemos nuostatose",
  "notifyOpen": "Atidaryti pranešimų nustatymus",
  "notifyOpenOld": "Atidaryti pranešimų nuostatas",
  "stopped": "Siuntimas sustabdytas: nieko nesiunčiama, kol jo čia nepaleisite arba vėl neprisijungsite.",
  "start": "Paleisti",
  "signInAgain": "Prisijungti iš naujo",
  "waitingPlays": "{n, plural, one {# klausymas laukia kito siuntimo.} few {# klausymai laukia kito siuntimo.} many {# klausymo laukia kito siuntimo.} other {# klausymų laukia kito siuntimo.}}",
  "tooOld": "{n, plural, one {# klausymas buvo senesnis nei dvi savaitės, o tokių Last.fm nepriima.} few {# klausymai buvo senesni nei dvi savaitės, o tokių Last.fm nepriima.} many {# klausymo buvo senesni nei dvi savaitės, o tokių Last.fm nepriima.} other {# klausymų buvo senesni nei dvi savaitės, o tokių Last.fm nepriima.}}",
  "ahead": "{n, plural, one {# klausymo data daugiau nei diena lenkia šio kompiuterio laikrodį: iPod laikrodis turbūt rodė neteisingai.} few {# klausymų datos daugiau nei diena lenkia šio kompiuterio laikrodį: iPod laikrodis turbūt rodė neteisingai.} many {# klausymo datos daugiau nei diena lenkia šio kompiuterio laikrodį: iPod laikrodis turbūt rodė neteisingai.} other {# klausymų datos daugiau nei diena lenkia šio kompiuterio laikrodį: iPod laikrodis turbūt rodė neteisingai.}}",
  "review": "Peržiūrėti…",
  "aheadSheet": {
   "head": "Klausymai su ateities data",
   "text": "Šio kompiuterio laikrodis rodo {now} ({zone}). iPod šiuos klausymus užrašė daugiau nei diena vėliau, todėl Last.fm jų nepriimtų: jie laukia iPod žurnale.",
   "logged": "Užrašyta",
   "song": "Daina",
   "setAside": "Atidėti",
   "keep": "Laukti toliau",
   "note": "Atidėti klausymai nesiunčiami, o jų kopija lieka šiame kompiuteryje. Tada nustatykite iPod laikrodį.",
   "needsIpod": "Prijunkite iPod, kad juos atidėtumėte."
  },
  "agent": {
   "waiting": "Laukiama iPod",
   "sending": "Klausymai siunčiami į Last.fm…",
   "sent": "{n, plural, one {Išsiųstas # klausymas, {when}} few {Išsiųsti # klausymai, {when}} many {Išsiųsta # klausymo, {when}} other {Išsiųsta # klausymų, {when}}}",
   "nothing": "Nėra nieko naujo siųsti, {when}",
   "allSent": "Naujų klausymų nėra: viskas jau išsiųsta (patikrinta {when})",
   "when": "{day, select, today {šiandien {time}} yesterday {vakar {time}} other {{date} {time}}}",
   "notSignedIn": "Prisijunkite prie Last.fm per RockWheel",
   "signInAgain": "Last.fm prašo prisijungti iš naujo",
   "network": "Nepavyko pasiekti Last.fm: bus bandoma vėliau",
   "dailyLimit": "Pasiekta Last.fm dienos riba: likusieji rytoj",
   "noApi": "Ši versija negali siųsti į Last.fm",
   "failed": "Išsiųsti nepavyko: žr. RockWheel",
   "sendNow": "Siųsti dabar",
   "open": "Atverti RockWheel…",
   "atLogin": "Paleisti prisijungus",
   "quit": "Baigti",
   "notifySent": "{n, plural, one {Į Last.fm išsiųstas # klausymas} few {Į Last.fm išsiųsti # klausymai} many {Į Last.fm išsiųsta # klausymo} other {Į Last.fm išsiųsta # klausymų}}",
   "notifySignIn": "Last.fm prašo prisijungti iš naujo: atverkite RockWheel",
   "notifyAllSent": "Naujų klausymų nėra: viskas jau išsiųsta į Last.fm",
   "busy": "RockWheel dirba su iPod: bandykite dar kartą po minutės",
   "noIpod": "Neprijungtas joks iPod su RockWheel",
   "unreadable": "iPod žurnalo perskaityti nepavyko: bandykite dar kartą po akimirkos",
   "notAllowed": "macOS neleidžia RockWheel Last.fm skaityti iPod: leiskite tai Sistemos nuostatos › Privatumas ir sauga › Failai ir aplankai › RockWheel Last.fm › Keičiamieji tomai",
   "notAllowedOld": "macOS neleidžia RockWheel Last.fm skaityti iPod: leiskite tai Sistemos nuostatos › Sauga ir privatumas › Privatumas › Failai ir aplankai › RockWheel Last.fm › Keičiamieji tomai"
  }
 },
 "listenbrainz": {
  "send": "Siųsti mano klausymus į ListenBrainz",
  "text": {
   "mac": "Kai prijungiate iPod su RockWheel, jame grotos dainos keliauja į jūsų ListenBrainz paskyrą. Kol tai įjungta, RockWheel laiko piktogramą meniu juostoje.",
   "windows": "Kai prijungiate iPod su RockWheel, jame grotos dainos keliauja į jūsų ListenBrainz paskyrą. Kol tai įjungta, RockWheel laiko piktogramą pranešimų srityje.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Tikrinama…",
  "cancel": "Atšaukti",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Prisijungti nepavyko: {error}",
  "failed": "Išsiųsti nepavyko: {error}",
  "signedIn": "Prisijungta kaip {name}",
  "signedInAt": "Prisijungta kaip {name} ({by})",
  "signOut": "Atsijungti nuo ListenBrainz",
  "sendNow": "Siųsti dabar",
  "sending": "Klausymai siunčiami į ListenBrainz…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "Išleista RockWheel programa {version}",
  "button": "Atnaujinti",
  "downloading": "Atsisiunčiamas naujinys… {pct} %",
  "installing": "Diegiamas naujinys…",
  "failed": "Naujinys neįdiegtas. RockWheel liko toks, koks buvo.",
  "busy": "Užbaikite tai, kas vyksta, tada spauskite Atnaujinti.",
  "moveFirst": "Pirmiausia perkelkite RockWheel į aplanką Programos: iš ten, kur yra dabar, ji negali savęs atnaujinti."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Programos versija {version}",
  "line": "{version} · {system}",
  "licence": "Laisvoji programinė įranga: galite ją platinti ir keisti pagal GNU General Public License 3 arba vėlesnę versiją. Jos pirminis kodas yra pagal GPL 2 arba vėlesnę versiją; programa sukurta su „Tauri“ langų biblioteka, kuri yra pagal Apache License 2.0, todėl visa programa yra pagal 3 arba vėlesnę versiją.",
  "network": "Atidarant ji paklausia GitHub apie naujausią RockWheel versiją ir naujausią šios programos versiją. Ji atsisiunčia tik tos versijos failus, o naują programos versiją – kai pasirenkate Atnaujinti. RockWheel pati nieko apie jus, šį kompiuterį ar jūsų iPod nesiunčia. Kai pasirenkate „Siųsti žurnalus“, ji įrašo iPod žurnalus kaip zip failą į aplanką Atsisiuntimai ir atidaro el. laišką arba GitHub issue su jūsų pastaba, iPod modeliu, jame įdiegtos RockWheel ir šios programos versijomis bei šio kompiuterio operacine sistema. Išsiunčiate juos patys. Kai įjungta „Siųsti mano klausymus į Last.fm“, jūsų iPod grotos dainos keliauja į jūsų Last.fm paskyrą.",
  "close": "Uždaryti"
 },
 "system": {
  "prompt_check": "RockWheel nori nuskaityti jūsų iPod diską, kad pamatytų, kurią programinę įrangą jis paleidžia.",
  "prompt_install": "RockWheel nori patikrinti jūsų iPod diską ir paruošti jį paleisti RockWheel.",
  "prompt_prepare": "RockWheel nori paruošti jūsų iPod diską paleisti RockWheel.",
  "prompt_convert": "RockWheel nori ištrinti jūsų iPod diską, suformatuoti jį Windows ir paruošti paleisti RockWheel.",
  "prompt_admin_read": "RockWheel nori tiesiogiai nuskaityti jūsų iPod diską.",
  "prompt_admin_prepare": "RockWheel nori paruošti jūsų iPod diską paleisti RockWheel.",
  "prompt_admin_convert": "RockWheel nori ištrinti jūsų iPod diską ir suformatuoti jį Windows.",
  "picker_title": "Pasirinkite RockWheel versijos aplanką arba kompiliavimo aplanką su rockbox.zip",
  "aside_title": "Pervadinti aplanką .rockbox?",
  "aside_text": "Šio iPod aplankas .rockbox nėra RockWheel. Jis bus pervadintas į .rockbox-old- su šiandienos data ir liks iPod. Jo nuostatos ir duomenų bazė nebus perkeltos į RockWheel.",
  "aside_rename": "Pervadinti ir įdiegti",
  "aside_cancel": "Atšaukti",
  "plist_apple_events": "RockWheel nuskaito jūsų grojaraščių aplankus iš Music, kad parodytų juos jūsų iPod.",
  "plist_removable_volumes": "RockWheel nuskaito, kuri jo programinės įrangos versija yra jūsų iPod.",
  "menu_about": "Apie RockWheel",
  "menu_services": "Paslaugos",
  "menu_hide": "Slėpti RockWheel",
  "menu_hide_others": "Slėpti kitus",
  "menu_show_all": "Rodyti viską",
  "menu_quit": "Išeiti iš RockWheel",
  "menu_file": "Failas",
  "menu_close_window": "Uždaryti langą",
  "menu_edit": "Redaguoti",
  "menu_undo": "Anuliuoti",
  "menu_redo": "Pakartoti",
  "menu_cut": "Iškirpti",
  "menu_copy": "Kopijuoti",
  "menu_paste": "Įklijuoti",
  "menu_select_all": "Pažymėti viską",
  "menu_view": "Rodinys",
  "menu_fullscreen": "Visas ekranas",
  "menu_window": "Langas",
  "menu_minimize": "Sumažinti",
  "menu_zoom": "Mastelis",
  "menu_help": "Žinynas",
  "menu_send_logs": "Siųsti iPod žurnalus…",
  "prompt_remove": "RockWheel nori pašalinti savo paleidyklę iš jūsų iPod disko."
 },
 "eject": {
  "button": "Išstumti iPod",
  "label": "Išstumti iPod",
  "ejecting": {
   "mac": "Išstumiama…",
   "windows": "Saugiai šalinama…"
  },
  "head": {
   "mac": "iPod išstumtas",
   "windows": "iPod saugiai pašalintas"
  },
  "text": "Dabar galite jį atjungti. RockWheel paleidžiamas atnaujina savo biblioteką, kol slenka eigos juosta.",
  "textPlain": "Dabar galite jį atjungti.",
  "busy": {
   "mac": "{pid, select, none {iPod naudoja {by}, todėl jis nebuvo išstumtas. Uždarykite jį arba šiek tiek palaukite ir bandykite dar kartą.} other {iPod naudoja {by} (PID {pid}), todėl jis nebuvo išstumtas. Uždarykite jį arba šiek tiek palaukite ir bandykite dar kartą.}}",
   "windows": "{pid, select, none {iPod naudoja {by}, todėl jis nebuvo saugiai pašalintas. Uždarykite jį arba šiek tiek palaukite ir bandykite dar kartą.} other {iPod naudoja {by} (PID {pid}), todėl jis nebuvo saugiai pašalintas. Uždarykite jį arba šiek tiek palaukite ir bandykite dar kartą.}}"
  },
  "busyUnknown": {
   "mac": "Kažkas naudoja iPod, todėl jis nebuvo išstumtas. Uždarykite visus jo langus, šiek tiek palaukite ir bandykite dar kartą.",
   "windows": "Kažkas naudoja iPod, todėl jis nebuvo saugiai pašalintas. Uždarykite visus jo langus, šiek tiek palaukite ir bandykite dar kartą."
  },
  "failed": {
   "mac": "iPod nepavyko išstumti: {error}",
   "windows": "iPod nepavyko saugiai pašalinti: {error}"
  }
 },
 "digitGroup": "1 234 12 345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel reikia Windows formato (FAT32). Perėjimas į jį ištrina viską iPod; kai RockWheel bus įdiegtas, sinchronizavimas su iTunes grąžins jūsų muziką.",
  "linux": "RockWheel reikia Windows formato (FAT32). Perėjimas į jį ištrina viską iPod; kai RockWheel bus įdiegtas, sinchronizavimas su Finder Mac kompiuteryje arba iTunes PC kompiuteryje grąžins jūsų muziką."
 },
 "misplacedHead": "Šio iPod muzikos tomas yra ne ten, kur jo reikia iPod classic",
 "misplacedText": "RockWheel paleidžiamas tik iš tos vietos, kur tomą deda Apple. Suformatavus jį ten iš naujo, iPod ištrinama viskas.",
 "diskModeHead": "Pirmiausia paleiskite iPod Apple disko režimu",
 "diskModeText": "Išjunkite iPod (laikykite Play). Įjunkite jį ir iškart laikykite vidurinį mygtuką ir Play, kol pasirodys disko režimo ekranas. Tada prijunkite jį.",
 "unfinishedHead": "iPod perėjimas į Windows formatą nebaigtas",
 "unfinishedText": "RockWheel gali tai padaryti dar kartą; tai ištrins iPod. Neformatuokite jo sistemoje Windows.",
 "versionAsk": {
  "head": "RockWheel nepavyko nuskaityti, kokia Apple programinė įranga yra šiame iPod",
  "text": "iPod atidarykite Nuostatos › Apie iPod. Eilutėje Versija turi būti {needs}.",
  "yes": "Ten parašyta {needs}"
 },
 "bootloaderReplace": "RockWheel paleidyklė pakeičia Rockbox paleidyklę: ji paleidžiama tyliai, o Hold paleidžia Apple programinę įrangą.",
 "bootloaderReplaceLater": "Rockbox paleidyklė, jei ji yra iPod, lieka, kol nukopijavus failus pasirinksite „Įdiegti paleidyklę iš naujo…“. RockWheel paleidyklė paleidžiama tyliai, o Hold paleidžia Apple programinę įrangą.",
 "reinstall": {
  "button": "Įdiegti paleidyklę iš naujo…"
 },
 "remove": {
  "button": "Pašalinti RockWheel…",
  "head": "Pašalinti RockWheel iš šio iPod?",
  "text": {
   "mac": "iPod vėl paleis Apple programinę įrangą. Jūsų muzika lieka. Lieka ir RockWheel aplankas: jei norite, ištrinkite jį Finder.",
   "windows": "iPod vėl paleis Apple programinę įrangą. Jūsų muzika lieka. Lieka ir RockWheel aplankas: jei norite, ištrinkite jį failų naršyklėje.",
   "linux": "iPod vėl paleis Apple programinę įrangą. Jūsų muzika lieka. Lieka ir RockWheel aplankas: jei norite, ištrinkite jį failų tvarkytuvėje."
  },
  "go": "Pašalinti",
  "done": "RockWheel pašalintas",
  "doneText": "Nuo šiol iPod paleidžia Apple programinę įrangą. Jūsų muzika vis dar jame."
 },
 "dfu": {
  "head": "Perjunkite iPod į atnaujinimo režimą",
  "why": "RockWheel paleidyklė įrašoma į paties iPod atmintį, šalia Apple programinės įrangos.",
  "whyRemove": "RockWheel paleidyklė pašalinama iš paties iPod atminties, ir Apple programinė įranga paleidžiama kaip anksčiau.",
  "steps": [
   "Laikykite iPod prijungtą.",
   "Įjunkite jungiklį Hold, tada išjunkite.",
   "Paspauskite ir laikykite Menu ir vidurinį mygtuką. Po maždaug 6 sekundžių iPod persikraus.",
   "Laikykite dar maždaug 8 sekundes, kol ekranas liks juodas. Tada atleiskite."
  ],
  "waiting": "Laukiama iPod atnaujinimo režimu…",
  "release": "Atleiskite mygtukus.",
  "sending": "Siunčiama RockWheel paleidyklė",
  "sendingRemove": "Šalinama RockWheel paleidyklė",
  "listen": "Išgirsite trumpą aukštą pyptelėjimą, tada du pyptelėjimus, žemą ir aukštą, ir iPod persikraus.",
  "restarting": "iPod persikrauna",
  "done": "RockWheel paleidyklė įdiegta",
  "linuxAsk": "Sistema vieną kartą paprašys slaptažodžio, kad RockWheel galėtų naudoti iPod atnaujinimo režimą, kol šis kompiuteris bus paleistas iš naujo.",
  "refused": "iPod nepriėmė paleidyklės ir paleidžiamas kaip anksčiau. Ar girdėjote vieną žemą toną, ar du?",
  "oneTone": "Vienas tonas",
  "twoTones": "Du tonai",
  "refusedOne": "Niekas nepakeista. Laikykite Menu ir vidurinį mygtuką, kol iPod persikraus, tada bandykite dar kartą.",
  "refusedTwo": "iPod atmintyje jai nėra vietos. Atsiųskite žurnalus; niekas nepakeista.",
  "outcomes": {
   "taken_over": {
    "mac": "Jūsų Mac pirmas perėmė iPod. Netrukus po to, kai iPod įjungia atnaujinimo režimą, macOS įkelia į jį Apple atkūrimą, ir tada RockWheel negali jo naudoti. Niekas nepakeista. Laikykite Menu ir vidurinį mygtuką, kol iPod persikraus, tada bandykite dar kartą.",
    "windows": "Jūsų PC pirmas perėmė iPod. Netrukus po to, kai iPod įjungia atnaujinimo režimą, Windows įkelia į jį Apple atkūrimą, ir tada RockWheel negali jo naudoti. Niekas nepakeista. Laikykite Menu ir vidurinį mygtuką, kol iPod persikraus, tada bandykite dar kartą."
   },
   "not_sent": "Paleidyklė nepasiekė iPod. Niekas nepakeista. Laikykite Menu ir vidurinį mygtuką, kol iPod persikraus, tada bandykite dar kartą.",
   "damaged": "iPod paleidimo atmintis gali būti sugadinta. Atkurkite jį Finder arba iTunes: tai jį ištrins. Jūsų muzika grįš sinchronizuojant.",
   "no_return": "iPod negrįžo. Jei jo ekrane rodoma RockWheel, paleidyklė įdiegta: pasirinkite jame Sinchronizuoti arba nustatykite Nuostatos › Jungtys › USB į Sinchronizuoti.",
   "no_device": "iPod nepasirodė atnaujinimo režimu. Pabandykite veiksmus dar kartą.",
   "driver_missing": "Windows neturi tvarkyklės iPod atnaujinimo režimui. Įdiekite iTunes iš Apple svetainės, tada bandykite dar kartą.",
   "permission": "RockWheel neleista naudoti iPod atnaujinimo režimo.",
   "several_devices": "Atnaujinimo režimu yra daugiau nei vienas įrenginys. Palikite prijungtą tik šį iPod, tada bandykite dar kartą.",
   "other_ipod": "Buvo prijungtas kitas iPod, todėl nieko neišsiųsta. Palikite prijungtą tik šį iPod, tada bandykite dar kartą.",
   "wrong_image": "Šių failų paleidyklė nėra ta, kurią siunčia šis RockWheel. Niekas nepakeista."
  }
 }
});
