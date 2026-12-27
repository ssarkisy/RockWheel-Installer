// RockWheel's window in nn: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("nn", {
 "checkButton": "Sjekk iPod",
 "checking": "Sjekkar …",
 "fromFolder": "Installer frå ei mappe …",
 "footChecks": "Ser etter nye versjonar når han blir opna",
 "about": "Om",
 "sendLogs": "Send loggar …",
 "showIn": {
  "mac": "Vis i Finder",
  "windows": "Vis i Filutforskar",
  "linux": "Vis i mappa"
 },
 "download": "Nedlasting på {mb} MB",
 "searching": "Ser etter iPod-en …",
 "connectHead": "Kople til iPod-en",
 "connectText": {
  "mac": "Kople han til med kabelen. Med den originale fastvara skal han visast i Finder; viss ikkje, slå først på bruk som disk for han i Finder.",
  "windows": "Kople han til med kabelen. Med den originale fastvara skal han visast i Filutforskar; viss ikkje, slå først på «Aktiver bruk som disk» for han i iTunes.",
  "linux": "Kople han til med kabelen. Med den opphavlege fastvara skal han dukke opp i filhandsamaren; gjer han ikkje det, slå først på bruk som disk for han i Finder på ein Mac eller iTunes på ein PC."
 },
 "moreHead": "Meir enn éin iPod er kopla til",
 "moreText": "{n, plural, one {# iPod er kopla til. La berre den du skal installere på, vere tilkopla.} other {# iPod-ar er kopla til. La berre den du skal installere på, vere tilkopla.}}",
 "macHead": {
  "mac": "Denne iPod-en er formatert for Mac",
  "windows": "Denne iPod-en er ikkje formatert for Windows"
 },
 "macText": {
  "mac": "RockWheel treng Windows-formatet (FAT32). Bytet slettar alt på iPod-en; når RockWheel er installert, får du musikken tilbake med ei synkronisering i Finder.",
  "windows": "RockWheel treng Windows-formatet (FAT32). Gjenopprett iPod-en i iTunes på denne PC-en: då får han FAT32 og blir sletta. Synkroniser han først, og installer deretter RockWheel.",
  "linux": "RockWheel treng Windows-formatet (FAT32), og på Linux kan denne appen enno ikkje endre formatet. Gjenopprett iPod-en i iTunes på ein Windows-PC (det formaterer han som FAT32 og slettar han), eller endre formatet med RockWheel på ein Mac. Installer så RockWheel."
 },
 "eraseHint": "Ingenting vert sletta før du skriv ERASE på neste skjerm.",
 "erase": {
  "head": "Vil du sletta denne iPod-en for RockWheel?",
  "text": "{name, select, none {Å byta iPod-en til Windows-formatet (FAT32) slettar alt på han: musikk, bilete, podkastar og alle filer du har på han.} other {Å byta «{name}» til Windows-formatet (FAT32) slettar alt på han: musikk, bilete, podkastar og alle filer du har på han.}}",
  "steps": {
   "mac": [
    "Synkroniser han med Finder først: Berre slik kjem avspelingar og vurderingar sidan førre synkronisering til Macen din.",
    "Når RockWheel er installert, synkroniserer du han igjen: Musikken kjem tilbake frå Macen. Bilete og filer som berre ligg på iPod-en, gjer ikkje det."
   ],
   "windows": [
    "Synkroniser han med iTunes først: avspelingar og vurderingar sidan førre synkronisering når berre PC-en din på denne måten.",
    "Når RockWheel er installert, synkroniserer du han igjen: musikken din kjem tilbake frå PC-en. Bilete og filer som berre ligg på iPod-en, gjer det ikkje."
   ],
   "linux": [
    "Synkroniser han først med Finder eller iTunes på datamaskina han vert synkronisert med: avspelingar og vurderingar sidan førre synkronisering når berre den datamaskina på denne måten.",
    "Når RockWheel er installert, synkroniserer du han der igjen: musikken din kjem tilbake. Bilete og filer som berre ligg på iPod-en, gjer det ikkje."
   ]
  },
  "stays": "{model, select, photo {Programvara til Apple vert verande på iPod photo, ved sida av RockWheel.} classic {Programvara til Apple vert verande på iPod classic, ved sida av RockWheel.} other {Programvara til Apple vert verande på iPod Video, ved sida av RockWheel.}}",
  "label": "Skriv ERASE for å stadfesta",
  "note": {
   "mac": "macOS ber om passordet ditt før noko vert sletta. La iPod-en vera tilkopla til RockWheel seier at han er ferdig.",
   "windows": "Windows ber om løyve før noko vert sletta. La iPod-en vera tilkopla til RockWheel seier at han er ferdig.",
   "linux": "Systemet ber om passordet ditt før noko vert sletta. La iPod-en vera tilkopla til RockWheel seier at han er ferdig."
  },
  "cancel": "Avbryt",
  "button": "Slett og installer"
 },
 "noVolumeHead": "Musikkvolumet til iPod-en manglar",
 "noVolumeText": {
  "mac": "Macen ser iPod-en, men har ikkje montert musikkvolumet. Vent litt, eller kople han frå og til att. Viss han framleis ikkje dukkar opp, til dømes etter ei sletting som ikkje vart ferdig, gjenoppretter du iPod-en i Finder: Vel han og klikk på Gjenopprett iPod.",
  "windows": "Windows ser iPod-en, men har ikkje gitt han ein stasjonsbokstav. Kanskje han er formatert for Mac: «Sjekk iPod» viser det.",
  "linux": "Linux ser iPod-en, men har ikkje montert musikkvolumet. Opne iPod-en i filhandsamaren, eller kople han frå og til att."
 },
 "cantReadText": {
  "mac": "RockWheel fekk ikkje lov til å lese iPod-en. Tillat det i Systeminnstillingar › Personvern og tryggleik › Filer og mapper › Flyttbare volum.",
  "windows": "RockWheel kunne ikkje lese stasjonen til iPod-en.",
  "linux": "RockWheel kunne ikkje lese stasjonen til iPod-en."
 },
 "classicRemountText": {
  "mac": "Musikkvolumet på iPod-en er montert slik at RockWheel ikkje kan bruke det. RockWheel monterer det på nytt når du startar.",
  "windows": "Musikkvolumet på iPod-en er montert slik at RockWheel ikkje kan bruke det. RockWheel monterer det på nytt når du startar.",
  "linux": "Musikkvolumet på iPod-en er montert slik at RockWheel ikkje kan bruke det. RockWheel monterer det på nytt når du startar, og Linux kan be om passordet ditt."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} ledig}}",
 "gb": "{n} GB",
 "noDevice": "Ingen iPod",
 "onYourIpod": "På iPod-en",
 "latest": "Nyaste",
 "available": "Tilgjengeleg",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Berre original fastvare",
 "kindDev": "Utviklarversjon",
 "kindUnfinished": "Oppdateringa er ikkje fullført",
 "kindOther": "Fastvare for ein annan spelar ({target})",
 "noRockWheel": "Ingen",
 "versionUnknown": "Ukjend",
 "latestUnknown": "—",
 "latestOffline": "Kunne ikkje sjekke",
 "latestChecking": "Sjekkar …",
 "noRelease": {
  "offline": "Denne datamaskina er ikkje kopla til internett, så RockWheel kan ikkje lastast ned. Sjekk internettsambandet, og prøv igjen.",
  "unreachable": "GitHub kunne ikkje nåast, så RockWheel kan ikkje lastast ned. Sjekk internettsambandet, og prøv igjen.",
  "answered": "GitHub svarte med ein feil (HTTP {status}), så RockWheel kan ikkje lastast ned. Prøv igjen seinare."
 },
 "offers": {
  "install": "RockWheel {to} kan installerast. Musikken din blir verande på iPod-en, og den originale fastvara òg.",
  "rockbox": "Rockbox. Innstillingane ville blitt tekne vare på i ei mappe som heiter .rockbox-old.",
  "update": "Oppdatering {from} → {to} tilgjengeleg. Innstillingane, biblioteket og avspelingstala dine blir som dei er.",
  "up_to_date": "iPod-en har den nyaste versjonen, {version}.",
  "newer": "{version} er nyare enn den nyaste utgitte versjonen, {latest}.",
  "development_build": "Ein utviklarversjon: det blir ikkje tilbode nokon versjon for han av seg sjølv.",
  "unknown_version": "RockWheel, men versjonen kan ikkje lesast.",
  "no_release": "",
  "not_supported": "Denne iPod-en er ikkje støtta: RockWheel køyrer på iPod Video (5. og 5,5. generasjon) og iPod photo.",
  "no_build": "Den nyaste versjonen, {version}, har ikkje RockWheel for denne iPod-en.",
  "finish": "Oppdateringa til {to} vart ikkje fullført. Til ho blir det, startar iPod-en den førre versjonen."
 },
 "go": {
  "install": "Installer RockWheel {to}",
  "update": "Oppdater til {to}",
  "reinstall": "Installer {version} på nytt",
  "finish": "Fullfør oppdateringa til {to}",
  "erase": "Slett og installer RockWheel …",
  "remount": "Monter på nytt og hald fram"
 },
 "passwordNote": {
  "mac": "macOS ber om passordet ditt for å lese disken til iPod-en. «Sjekk iPod» skriv ingenting.",
  "windows": "Windows ber om løyve for å lese disken til iPod-en. «Sjekk iPod» skriv ingenting.",
  "linux": "Systemet ber om passordet ditt for å opne disken til iPod-en. «Sjekk iPod» skriv ingenting."
 },
 "goNote": {
  "mac": "macOS ber om passordet ditt éin gong, for å sjekke disken til iPod-en.",
  "windows": "Windows ber om løyve éin gong, for å sjekke disken til iPod-en.",
  "linux": "Systemet ber om passordet ditt for å opne disken til iPod-en."
 },
 "cancelledNote": {
  "mac": "Avbrote. Ingenting vart endra.",
  "windows": "Avbrote. Ingenting vart endra.",
  "linux": "Avbrote. Ingenting vart endra. Om du ikkje har sett eit passord for denne kontoen enno, som på ein ny Steam Deck, opne Konsole og skriv passwd."
 },
 "resultHead": "Resultat av sjekken",
 "resultRaw": "Den fullstendige rapporten",
 "cancelled": {
  "mac": "Sjekken vart avbroten. Ingenting vart lese.",
  "windows": "Sjekken vart avbroten. Ingenting vart lese.",
  "linux": "Sjekken vart avbroten. Ingenting vart lese. Om du ikkje har sett eit passord for denne kontoen enno, som på ein ny Steam Deck, opne Konsole og skriv passwd."
 },
 "failed": "Sjekken mislukkast: {error}",
 "rows": {
  "model": "Modell",
  "format": "Format",
  "bootloader": "Oppstartslastar",
  "partition": "Fastvarepartisjon",
  "sector": "Sektorstorleik",
  "osos": "Hovudbilete av fastvara",
  "next": "Neste bilete",
  "gap": "Plass etter oppstartslastaren",
  "maxBoot": "Største oppstartslastar på plass",
  "method": "Lese via",
  "patcherError": "ipodpatcher",
  "directError": "Direkte lesing",
  "refused": "Avvist"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Ein annan iPod (modell {number})",
 "formatWin": "Windows (FAT32), «winpod»",
 "formatMac": "Mac (HFS+), «macpod»",
 "bootloaderYes": "{name, select, none {Installert, {n, plural, one {# byte} other {# byte}}} other {Installert, {n, plural, one {# byte} other {# byte}} ({name})}}",
 "bootloaderNo": "Ikkje installert",
 "bootloaderUnknown": "Ukjend: disken kunne ikkje lesast",
 "bytes": "{n, plural, one {# byte} other {# byte}}",
 "osos": "ved {offset}, {length} lang, oppstartslastar ved +{entry}",
 "methods": {
  "authopen": "authopen i macOS",
  "direct": "direkte lesing",
  "helper": "hjelparen",
  "classic": "filene til sjølve iPod-en"
 },
 "run": {
  "headUpdate": "Oppdaterer til {version}",
  "headFinish": "Fullfører oppdateringa til {version}",
  "headFolder": "Installerer frå ei mappe",
  "sub": "La iPod-en vere tilkopla.",
  "files": {
   "now": "Lastar ned {version}",
   "nowFolder": "Sjekkar filene",
   "done": "Lasta ned og sjekka",
   "doneFolder": "Filene er sjekka"
  },
  "ipod": {
   "now": "Sjekkar iPod-en",
   "nowNote": {
    "mac": "macOS ber om passordet ditt",
    "windows": "Windows ber om løyve",
    "linux": "Systemet ber om passordet ditt"
   },
   "done": "iPod sjekka",
   "doneNote": "{model, select, photo {iPod photo, klar for oppdateringa} classic {iPod classic, klar for oppdateringa} other {iPod Video, klar for oppdateringa}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, klar for RockWheel} classic {iPod classic, klar for RockWheel} other {iPod Video, klar for RockWheel}}"
  },
  "erase": {
   "now": "Slettar iPod-en og formaterer han for Windows",
   "nowNote": "Ikkje kopla frå iPod-en",
   "done": "Sletta og formatert for Windows",
   "checked": "{model, select, photo {iPod photo, formatert for Mac} classic {iPod classic, klar til formatering} other {iPod Video, formatert for Mac}}"
  },
  "prepare": {
   "now": "Gjer iPod-en klar til å starte RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows ber om løyve igjen"
   },
   "done": "iPod klar til å starte RockWheel",
   "doneNote": "Fastvara til sjølve iPod-en blir òg verande"
  },
  "copy": "Kopierer RockWheel {version}",
  "check": "Sjekkar kopien",
  "eject": {
   "mac": "Matar ut",
   "windows": "Fjernar trygt"
  },
  "filesOf": "{total, plural, one {{done} av # fil} other {{done} av # filer}}",
  "mbOf": "{done} av {total} MB",
  "stop": "Stopp",
  "stopping": "Stoppar etter denne fila …"
 },
 "done": {
  "head": "RockWheel {version} er på iPod-en",
  "ejected": {
   "mac": "iPod-en er mata ut.",
   "windows": "iPod-en er trygt fjerna."
  },
  "next": "Kople frå iPod-en. Han startar sjølv på nytt med {version}.",
  "firstSteps": {
   "mac": [
    "Kople frå iPod-en. Viss han ikkje startar på nytt av seg sjølv, hald inne Menu og midtknappen til han gjer det.",
    "Kople han til att. Han blir vist i Finder som ein iPod: synkroniser musikken din derifrå. Ikkje vel Gjenopprett i Finder: det slettar iPod-en og fjernar RockWheel.",
    "Kople han frå. Biblioteket blir lasta inn medan framdriftslinja går."
   ],
   "windows": [
    "Kople frå iPod-en. Viss han ikkje startar på nytt av seg sjølv, hald inne Menu og midtknappen til han gjer det.",
    "Kople han til att. Han blir vist i iTunes som ein iPod: synkroniser musikken din derifrå. Ikkje vel Gjenopprett i iTunes: det slettar iPod-en og fjernar RockWheel.",
    "Kople han frå. Biblioteket blir lasta inn medan framdriftslinja går."
   ],
   "linux": [
    "Kople frå iPod-en. Viss han ikkje startar på nytt av seg sjølv, hald inne Menu og midtknappen til han gjer det.",
    "Kople han til att. Synkroniser musikken med Finder på ein Mac eller iTunes på ein PC, eller kopier songar over på han i filhandsamaren: iPod-en legg dei til i biblioteket. Ikkje gjenopprett han: det slettar iPod-en og fjernar RockWheel.",
    "Kople han frå. Biblioteket blir lasta inn medan framdriftslinja går."
   ]
  },
  "convertedStep": "Kople han til att. Han blir vist i Finder som ein iPod: Synkroniser han der, så kjem musikken tilbake frå Macen. Ikkje vel Gjenopprett i Finder: det slettar iPod-en og fjernar RockWheel.",
  "firstNote": "{model, select, photo {Vil du heller starte den originale fastvara, slår du på Hold-brytaren medan han startar.} classic {Vil du heller starte programvara til Apple, slår du på Hold-brytaren medan han startar.} other {Vil du heller starte den originale fastvara, til dømes for video, slår du på Hold-brytaren medan han startar.}}",
  "rewritten": "{n, plural, one {# fil vart skriven to gonger: den første kopien las ikkje likt tilbake.} other {# filer vart skrivne to gonger: den første kopien las ikkje likt tilbake.}}",
  "gamesMissing": "Desse filene har ikkje ekstraspela, så spela vart latne vere som dei var.",
  "button": "Ferdig",
  "classicNote": {
   "mac": "Ikkje vel Oppdater eller Gjenopprett i Finder: Oppdater fjernar oppstartslastaren til RockWheel, og Gjenopprett slettar iPod-en.",
   "windows": "Ikkje vel Oppdater eller Gjenopprett i iTunes: Oppdater fjernar oppstartslastaren til RockWheel, og Gjenopprett slettar iPod-en.",
   "linux": "Ikkje vel Oppdater eller Gjenopprett i Finder eller iTunes: Oppdater fjernar oppstartslastaren til RockWheel, og Gjenopprett slettar iPod-en."
  },
  "bootloaderOffered": "Oppstartslastaren på denne iPod-en er kanskje ikkje RockWheel sin eigen enno: «Installer oppstartslastaren på nytt …» legg han inn via oppdateringsmodusen til iPod-en.",
  "bootloaderIfApple": "Kople frå iPod-en. Filene på han er oppdaterte. Startar han deretter programvara til Apple, legg «Installer oppstartslastaren på nytt …» inn oppstartslastaren til RockWheel.",
  "rockboxBootloaderStays": "Kople frå iPod-en. Filene på han er oppdaterte, og oppstartslastaren til Rockbox startar dei om han er der. «Installer oppstartslastaren på nytt …» byter han ut med den til RockWheel, som òg blir lagd inn om programvara til Apple startar i staden.",
  "descriptionUnread": {
   "mac": "Finder kjem til å vise denne iPod-en som ein 120 GB-modell: RockWheel fekk ikkje lese korleis iPod-en skildrar seg sjølv denne gongen. Du rettar det ved å kople han til att i diskmodusen til Apple og opne RockWheel.",
   "windows": "iTunes kjem til å vise denne iPod-en som ein 120 GB-modell: RockWheel fekk ikkje lese korleis iPod-en skildrar seg sjølv denne gongen. Du rettar det ved å kople han til att i diskmodusen til Apple, opne RockWheel og gje løyve når Windows spør.",
   "linux": "Finder og iTunes kjem til å vise denne iPod-en som ein 120 GB-modell: RockWheel fekk ikkje lese korleis iPod-en skildrar seg sjølv denne gongen. Du rettar det ved å kople han til att i diskmodusen til Apple, opne RockWheel og skrive inn passordet ditt når du vert spurd."
  },
  "descriptionUnsaved": {
   "mac": "Finder kjem til å vise denne iPod-en som ein 120 GB-modell: RockWheel fekk ikkje lagra korleis iPod-en skildrar seg sjølv.",
   "windows": "iTunes kjem til å vise denne iPod-en som ein 120 GB-modell: RockWheel fekk ikkje lagra korleis iPod-en skildrar seg sjølv.",
   "linux": "Finder og iTunes kjem til å vise denne iPod-en som ein 120 GB-modell: RockWheel fekk ikkje lagra korleis iPod-en skildrar seg sjølv."
  }
 },
 "errors": {
  "no_room": {
   "head": "iPod-en treng {short_mb} MB meir ledig plass",
   "text": {
    "mac": "Frigjer litt plass (fjern nokre album i Finder), og prøv igjen. Ingenting er endra på iPod-en.",
    "windows": "Frigjer litt plass (fjern nokre album i iTunes), og prøv igjen. Ingenting er endra på iPod-en.",
    "linux": "Frigjer litt plass (fjern litt musikk frå iPod-en) og prøv igjen. Ingenting er endra på iPod-en."
   }
  },
  "download": {
   "head": "RockWheel kunne ikkje lastast ned",
   "text": "Sjekk internettsambandet, og trykk på Hald fram."
  },
  "damaged": {
   "head": "Nedlastinga er skadd",
   "text": "Kontrollsummane stemmer ikkje, så ingenting vart kopiert. Prøv igjen seinare."
  },
  "unknown_bootloader": {
   "head": "Oppstartslastaren er ikkje den venta",
   "text": "Oppstartslastaren til versjonen er ikkje ein denne appen kjenner. Ingenting vart kopiert."
  },
  "missing": {
   "head": "Den mappa har ikkje RockWheel for denne iPod-en",
   "text": "Vel ei versjonsmappe for RockWheel, eller ei byggjemappe med rockbox.zip i."
  },
  "no_build": {
   "head": "Denne versjonen har ikkje RockWheel for denne iPod-en",
   "text": "Installer frå ei mappe med RockWheel for denne iPod-en, eller vent på ein versjon som har det. Ingenting vart endra."
  },
  "archive": {
   "head": "Filene kan ikkje lesast",
   "text": "Fastvarearkivet er skadd eller er ikkje RockWheel for denne iPod-en. Ingenting vart kopiert."
  },
  "files": {
   "head": "Filene kan ikkje lesast",
   "text": "Kopier rapporten til ein feilrapport."
  },
  "no_ipod": {
   "head": "iPod-en er ikkje kopla til",
   "text": "Kople han til, og trykk på Hald fram."
  },
  "no_volume": {
   "head": "Musikkvolumet til iPod-en manglar",
   "text": "Vent litt, eller kople iPod-en frå og til att, og trykk så på Hald fram."
  },
  "more_than_one": {
   "head": "Meir enn éin iPod er kopla til",
   "text": "La berre den du skal installere på, vere tilkopla."
  },
  "mac_formatted": {
   "head": {
    "mac": "Denne iPod-en er formatert for Mac",
    "windows": "Denne iPod-en er ikkje formatert for Windows"
   },
   "text": {
    "mac": "RockWheel treng Windows-formatet (FAT32). Gå tilbake og vel Slett og installer RockWheel … for å byta det. Ingenting vart endra.",
    "windows": "RockWheel treng Windows-formatet (FAT32). Gjenopprett iPod-en i iTunes på denne PC-en: då får han FAT32 og blir sletta. Ingenting vart endra.",
    "linux": "RockWheel treng Windows-formatet (FAT32), og på Linux kan denne appen enno ikkje endre formatet. Gjenopprett iPod-en i iTunes på ein Windows-PC, eller endre formatet med RockWheel på ein Mac. Ingenting vart endra."
   }
  },
  "erase_failed": {
   "head": "iPod-en kunne ikkje slettast",
   "text": "Det nye formatet vart ikkje lagra: iPod-en er som før, formatert for Mac, med musikken din. Kopla han til på nytt og prøv igjen."
  },
  "erase_half": {
   "head": "iPod-en vart halvvegs sletta",
   "text": "Disken har no ingen av formata heile. Gjenopprett han i Finder: Vel iPod-en og klikk på Gjenopprett iPod, så får han programvara til Apple og Mac-formatet att. Køyr så RockWheel igjen. Viss Finder ikkje ser iPod-en, set du han i diskmodus først: Hald inne Menu og Select til han startar på nytt, deretter Select og Play."
  },
  "format_failed": {
   "head": "iPod-en kunne ikkje formaterast",
   "text": "Han er sletta, og det nye musikkvolumet kunne ikkje skrivast. Gjenopprett han i Finder: Vel iPod-en og klikk på Gjenopprett iPod. Køyr så RockWheel igjen."
  },
  "erase_not_seen": {
   "head": "Macen har ikkje sett det nye formatet på iPod-en",
   "text": "iPod-en er sletta og formatert for Windows, og programvara til Apple startar framleis på han. Kopla han frå, kopla han til igjen og køyr RockWheel: Installasjonen held fram derifrå. Når RockWheel er installert, synkroniserer du iPod-en med Finder for å få musikken tilbake."
  },
  "convert_refused": {
   "head": "RockWheel kan ikkje byta formatet på denne iPod-en",
   "text": "Disken er ikkje inndelt slik RockWheel ventar for ein iPod Video, photo eller classic, så ingenting vart sletta. Kopier rapporten til eit issue."
  },
  "not_supported": {
   "head": "Denne iPod-en er ikkje støtta",
   "text": "RockWheel køyrer på iPod Video (5. og 5,5. generasjon), iPod photo og iPod classic. Ingenting vart endra."
  },
  "not_supported_layout": {
   "head": "Denne iPod-en er ikkje støtta",
   "text": {
    "mac": "RockWheel køyrer på iPod Video (5. og 5,5. generasjon) og iPod photo, og disken på denne iPod-en er ikkje ordna som deira. Viss han er ein av dei, gjenopprettar du han i Finder (det slettar han) og installerer deretter RockWheel. Ingenting vart endra.",
    "windows": "RockWheel køyrer på iPod Video (5. og 5,5. generasjon) og iPod photo, og disken på denne iPod-en er ikkje ordna som deira. Viss han er ein av dei, gjenopprettar du han i iTunes eller Apple Devices (det slettar han) og installerer deretter RockWheel. Ingenting vart endra.",
    "linux": "RockWheel køyrer på iPod Video (5. og 5,5. generasjon) og iPod photo, og disken til denne iPod-en er ikkje ordna som deira. Om det er ein av dei, gjenopprett han i Finder på ein Mac eller iTunes på ein PC (det slettar han), og installer så RockWheel. Ingenting vart endra."
   }
  },
  "old_firmware": {
   "head": "Denne iPod-en treng først den nyaste programvara frå Apple",
   "text": {
    "mac": "Han har programvara {has} frå Apple, og RockWheel treng {needs}. Vel iPod-en i Finder og klikk på Oppdater, ikkje Gjenopprett: Oppdater held på musikken din. Køyr så RockWheel igjen. Ingenting vart endra.",
    "windows": "Han har programvara {has} frå Apple, og RockWheel treng {needs}. Vel iPod-en i iTunes og klikk på Oppdater, ikkje Gjenopprett: Oppdater held på musikken din. Køyr så RockWheel igjen. Ingenting vart endra.",
    "linux": "Han har programvara {has} frå Apple, og RockWheel treng {needs}. Vel iPod-en i Finder på ein Mac eller iTunes på ein PC og klikk på Oppdater, ikkje Gjenopprett: Oppdater held på musikken din. Køyr så RockWheel igjen. Ingenting vart endra."
   },
   "classicWhy": "Oppdater han før RockWheel kjem på: ei seinare oppdatering fjernar oppstartslastaren til RockWheel."
  },
  "unreadable": {
   "head": "iPod-en kan ikkje lesast",
   "text": "Kople han til att, og trykk på Hald fram."
  },
  "not_allowed": {
   "head": "Passordet vart ikkje godteke",
   "text": {
    "mac": "Det trengst passordet til ein administrator for å lese og klargjere disken til iPod-en. Ingenting vart endra.",
    "windows": "Det trengst passordet til ein administrator for å lese og klargjere disken til iPod-en. Ingenting vart endra.",
    "linux": "Det trengst passordet til ein administrator for å lese og klargjere disken til iPod-en. Ingenting vart endra. Om du ikkje har sett eit passord for denne kontoen enno, som på ein ny Steam Deck, opne Konsole og skriv passwd."
   }
  },
  "no_password": {
   "head": "Systemet kunne ikkje be om passordet ditt",
   "text": "Å opne disken til iPod-en krev passordet ditt. På ein Steam Deck må du først setje eitt: opne Konsole og skriv passwd. Prøv så igjen. Ingenting vart endra."
  },
  "no_udisks": {
   "head": "RockWheel treng udisks2",
   "text": "Han finn og opnar iPod-en gjennom udisks2, som ikkje køyrer på denne datamaskina. Installer udisks2-pakka til systemet, eller installer RockWheel med skriptet i ein terminal."
  },
  "no_bootloader_file": {
   "head": "Desse filene kan ikkje klargjere ein ny iPod",
   "text": "Ein første installasjon treng oppstartslastaren frå versjonen for denne iPod-en. Vel ei versjonsmappe, eller installer den nyaste versjonen. Ingenting vart endra."
  },
  "prepare_refused": {
   "head": "iPod-en kan ikkje klargjerast",
   "text": "Fastvara er ikkje ordna som venta. Kopier rapporten til ein feilrapport. Ingenting vart endra."
  },
  "restore_ipod": {
   "head": "RockWheel kan ikkje installerast på fastvara til denne iPod-en",
   "text": {
    "mac": "Fastvarepartisjonen er ordna på ein måte installasjonsprogrammet ikkje trygt kan endre, så ingenting vart endra. Når du gjenopprettar iPod-en i Finder, blir han ordna på nytt: Vel han og klikk på Gjenopprett iPod. Det slettar iPod-en og fjernar endringar andre appar har gjort i programvara til Apple på han; synkroniser musikken din på nytt etterpå. Installer så RockWheel.",
    "windows": "Fastvarepartisjonen er ordna på ein måte installasjonsprogrammet ikkje trygt kan endre, så ingenting vart endra. Når du gjenopprettar iPod-en i iTunes eller Apple Devices, blir han ordna på nytt. Det slettar iPod-en og fjernar endringar andre appar har gjort i programvara til Apple på han; synkroniser musikken din på nytt etterpå. Installer så RockWheel.",
    "linux": "Fastvarepartisjonen er ordna på ein måte installasjonsprogrammet ikkje trygt kan endre, så ingenting vart endra. Gjenoppretting av iPod-en i Finder på ein Mac eller iTunes på ein PC ordnar han på nytt. Det slettar iPod-en og fjernar endringar andre appar har gjort i programvara frå Apple på han; legg musikken tilbake etterpå. Installer så RockWheel."
   }
  },
  "cut_short": {
   "head": "Den siste installeringa vart avbroten",
   "text": {
    "mac": "Kopien på denne datamaskina av det installeringa endra, er skadd eller manglar, så RockWheel kan verken fullføre eller angre ho. Fastvara på iPod-en kan vere halvvegs endra: Gjenopprett iPod-en i Finder (vel han og klikk på Gjenopprett iPod; det slettar han), og installer deretter RockWheel.",
    "windows": "Kopien på denne datamaskina av det installeringa endra, er skadd eller manglar, så RockWheel kan verken fullføre eller angre ho. Fastvara på iPod-en kan vere halvvegs endra: Gjenopprett iPod-en i iTunes eller Apple Devices (det slettar han), og installer deretter RockWheel.",
    "linux": "Kopien på denne datamaskina av det den installasjonen endra, er skadd eller manglar, så RockWheel kan verken fullføre eller angre han. Fastvara på iPod-en kan vere halvvegs endra: gjenopprett iPod-en i Finder på ein Mac eller iTunes på ein PC (det slettar han), og installer så RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel kunne ikkje ta vare på ein tryggingskopi",
   "text": "Han tek først vare på ein kopi av det han endrar, på denne datamaskina, og det klarte han ikkje. Ingenting vart endra."
  },
  "backup_room": {
   "head": "Det er ikkje plass til tryggingskopien på denne datamaskina",
   "text": "Før RockWheel endrar iPod-en, tek han vare på ein kopi av det han endrar, på denne datamaskina, og det krev {short_mb} MB ledig plass. Frigjer litt plass og trykk på Hald fram. Ingenting vart endra."
  },
  "unmount": {
   "head": "iPod-en er i bruk",
   "text": "{by, select, none {Lukk alle vindauge på iPod-en, og trykk på Hald fram. Ingenting vart endra.} other {{by} brukar iPod-en. Avslutt programmet, og trykk på Hald fram. Ingenting vart endra.}}"
  },
  "rolled_back": {
   "head": "iPod-en kunne ikkje klargjerast",
   "text": "Det som vart skrive, las ikkje likt tilbake, så RockWheel sette iPod-en tilbake slik han var. Kople han til att, og trykk på Hald fram for å prøve igjen."
  },
  "restore_failed": {
   "head": "iPod-en vart ståande halvvegs klargjort",
   "text": "RockWheel har teke vare på det han endra, på denne datamaskina. Kople til iPod-en att, og trykk på Hald fram: han fullfører eller angrar endringa først. Viss iPod-en ikkje startar i mellomtida, verkar diskmodusen framleis: hald inne midtknappen og Play medan han startar på nytt."
  },
  "backup_copy": {
   "head": "RockWheel kunne ikkje ta vare på tryggingskopien sin",
   "text": "Tryggingskopien av iPod-en kunne ikkje kopierast til den eigne mappa til appen, så han vart liggjande der rapporten seier. Kopier rapporten til ein feilrapport."
  },
  "fda_refused": {
   "head": "macOS avviser framleis disken til iPod-en",
   "text": "Full disktilgang er slått på, og macOS let likevel ikkje RockWheel nå disken til iPod-en. Kopier rapporten til ein feilrapport. Ingenting vart endra."
  },
  "prepare_failed": {
   "head": "iPod-en kunne ikkje klargjerast",
   "text": "Ingenting er endra på iPod-en. Detaljar fortel kvifor; trykk på Hald fram for å prøve igjen, og kopier rapporten viss det skjer att."
  },
  "check_unknown": {
   "head": "Disken til iPod-en kunne ikkje lesast",
   "text": "Kople til iPod-en att, og trykk på Hald fram. Ingenting vart endra."
  },
  "check_failed": {
   "head": "iPod-en kunne ikkje sjekkast",
   "text": "Kople til iPod-en att, og trykk på Hald fram. Ingenting vart endra."
  },
  "ipod_changed": {
   "head": "iPod-en er bytt",
   "text": "Kople berre til den iPod-en du byrja med, og prøv så igjen."
  },
  "write": {
   "head": "Kopieringa stoppa",
   "text": "Kople til iPod-en att, og trykk på Hald fram: oppdateringa held fram herifrå. Til då startar iPod-en den førre versjonen."
  },
  "full": {
   "head": "iPod-en er full",
   "text": "Frigjer litt plass, og trykk på Hald fram. Til då startar iPod-en den førre versjonen."
  },
  "read": {
   "head": "Kopien kunne ikkje lesast tilbake",
   "text": "Kople til iPod-en att, og trykk på Hald fram for å sjekke han på nytt."
  },
  "remount": {
   "head": "Kopien kunne ikkje sjekkast",
   "text": "{by, select, none {Lukk alle Finder-vindauge på iPod-en, og trykk på Hald fram.} other {{by} brukar iPod-en. Avslutt programmet, og trykk på Hald fram.}}",
   "lost": "Musikkvolumet på iPod-en vart ikkje montert att etter at RockWheel avmonterte det for sjekken. Kople til iPod-en att, og trykk på Hald fram for å sjekke kopien på nytt.",
   "otherDisk": "Volumet på iPod-en kom tilbake på ein disk som RockWheel ikkje kan stadfeste at er denne iPod-en, så ingenting vart lese frå han. Kople berre til den iPod-en du byrja med, og trykk på Hald fram.",
   "busy": "Volumet på iPod-en heldt fram med å vere i bruk, så det kunne ikkje avmonterast for sjekken, og macOS sa ikkje kva som brukte det. Avslutt alle program som kan bruke iPod-en, og trykk på Hald fram."
  },
  "mismatch": {
   "head": "Kopien stemte ikkje, to gonger",
   "text": "Ei fil las annleis tilbake etter at ho vart skriven på nytt. iPod-en kan ha eit diskproblem: kopier rapporten til ein feilrapport, og trykk så på Hald fram for å prøve éin gong til."
  },
  "generic": {
   "head": "Noko gjekk gale",
   "text": "Kopier rapporten til ein feilrapport."
  },
  "afterErase": "iPod-en er sletta og har no Windows-formatet; programvara til Apple startar framleis på han. Klikk på Hald fram for å installera RockWheel. Når han er installert, synkroniserer du iPod-en med Finder for å få musikken tilbake.",
  "erasedNote": "iPod-en er alt sletta og har Windows-formatet: Når RockWheel er installert, synkroniserer du han med Finder for å få musikken tilbake.",
  "nothingChanged": "Ingenting vart endra.",
  "cancelledHead": "Passordvindauget vart avbrote",
  "classic_erase_failed": {
   "head": "iPod-en kunne ikkje slettast",
   "text": "Det nye formatet tok ikkje: iPod-en er som før, med musikken din. Kople han til att og prøv på nytt."
  },
  "classic_unfinished": {
   "head": "Bytet av iPod-en til Windows-formatet vart ikkje fullført",
   "text": "iPod-en er sletta. Kople han til att i diskmodusen til Apple og opne RockWheel: han formaterer iPod-en éin gong til. Ikkje formater han i Windows."
  },
  "classic_damaged": {
   "head": "Disken på iPod-en kunne ikkje setjast tilbake slik han var",
   "text": "iPod-en er sletta. Gjenopprett han i Finder eller iTunes: det formaterer han på nytt, og ei synkronisering hentar musikken din tilbake. Kopier rapporten til eit issue."
  },
  "classic_not_seen": {
   "head": "Datamaskina har ikkje sett det nye formatet på iPod-en",
   "text": "iPod-en er sletta og formatert for Windows. Kople han frå, kople han til att i diskmodusen til Apple og opne RockWheel: han installerer derifrå."
  },
  "remove_failed": {
   "head": "RockWheel kunne ikkje fjernast",
   "text": "Ingenting vart endra. Detaljane seier kvifor."
  },
  "remove_damaged": {
   "head": "Fastvarepartisjonen på iPod-en kan vere skadd",
   "text": "Det som vart skrive, las ikkje likt tilbake, og det gamle innhaldet kunne ikkje setjast tilbake. Gjenopprett iPod-en i Finder eller iTunes: det slettar han, og ei synkronisering hentar musikken din tilbake. Kopier rapporten til eit issue."
  },
  "remove_nothing": {
   "head": "Det er ingen oppstartslastar frå RockWheel på denne iPod-en",
   "text": "Han startar alt programvara til Apple. Ingenting vart endra."
  }
 },
 "stopped": {
  "head": "Stoppa",
  "text": "Oppdateringa er ikkje fullført. Til ho er det, startar iPod-en den førre versjonen. Appen tilbyr å fullføre ho neste gong.",
  "textEarly": "Ingenting er endra på iPod-en."
 },
 "copyReport": "Kopier rapport",
 "copied": "Kopiert",
 "continueButton": "Hald fram",
 "finishButton": "Fullfør oppdateringa",
 "back": "Tilbake",
 "details": "Detaljar",
 "fda": {
  "head": "Gje RockWheel tilgang til disken til iPod-en",
  "text": "macOS let ikkje RockWheel lese eller klargjere disken til iPod-en, sjølv med passordet ditt. Han treng full disktilgang éin gong:",
  "steps": [
   "Opne Systeminnstillingar › Personvern og tryggleik › Full disktilgang.",
   "Slå på RockWheel. Viss han ikkje er i lista, legg han til med +: han ligg i Program.",
   "Viss macOS ber om å avslutte RockWheel, la han gjere det, og opne han att.",
   "Trykk på Prøv igjen."
  ],
  "open": "Opne Personvern og tryggleik",
  "again": "Prøv igjen",
  "note": "RockWheel brukar han berre til disken til iPod-en. Du kan slå av tilgangen att etterpå."
 },
 "options": {
  "head": "Val",
  "games": {
   "title": "Ekstraspel",
   "text": "Åtte spel frå Rockbox i Ekstra › Spel, haldne oppdaterte med kvar oppdatering.",
   "always": "{games} er alltid med.",
   "pendingOn": "Ekstraspela blir lagde til når du installerer eller oppdaterer.",
   "pendingOff": "Ekstraspela blir fjerna når du installerer eller oppdaterer.",
   "pendingAdd": "{n, plural, one {{games} blir lagt til når du installerer eller oppdaterer.} other {{games} blir lagde til når du installerer eller oppdaterer.}}",
   "pendingDrop": "{n, plural, one {{games} blir fjerna når du installerer eller oppdaterer.} other {{games} blir fjerna når du installerer eller oppdaterer.}}",
   "noIpod": "Kople til iPod-en for å velje.",
   "noGames": "Den nyaste versjonen har ingen ekstraspel for denne iPod-en.",
   "names": {
    "2048": "2048",
    "bubbles": "Bubbles",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Brick",
    "solitaire": "Kabal",
    "jewels": "Juvelar",
    "minesweeper": "Minesveipar",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Spelelistemapper",
   "text": {
    "mac": "Finder synkroniserer ikkje spelelistemapper til denne iPod-en. Hent dei over frå Musikk, så blir dei viste etter neste synkronisering.",
    "windows": "iTunes synkroniserer ikkje spelelistemapper til denne iPod-en. Hent dei over frå iTunes, så blir dei viste etter neste synkronisering."
   },
   "more": {
    "mac": "Når du endrar mappene, hentar du dei over att. Berre namna på mappene og kva spelelister som er i dei, går til iPod-en.",
    "windows": "Når du endrar mappene, hentar du dei over att. Berre namna på mappene og kva spelelister som er i dei, går til iPod-en."
   },
   "hint": {
    "mac": "macOS spør éin gong om RockWheel kan lese spelelistene dine i Musikk.",
    "windows": "Dette krev iTunes frå nettstaden til Apple: den frå Microsoft Store kan ikkje lesast."
   },
   "go": {
    "mac": "Hent over frå Musikk",
    "windows": "Hent over frå iTunes"
   },
   "reading": {
    "mac": "Les spelelistene dine i Musikk …",
    "windows": "Les spelelistene dine i iTunes …"
   },
   "done": "{folders, plural, one {# mappe med {playlists, plural, one {# speleliste} other {# spelelister}} i gjekk til iPod-en. Ho blir vist etter neste synkronisering.} other {# mapper med {playlists, plural, one {# speleliste} other {# spelelister}} i gjekk til iPod-en. Dei blir viste etter neste synkronisering.}}",
   "none": {
    "mac": "Musikk har ingen spelelistemapper, så ingenting vart skrive: iPod-en held på mappene han har. Viss Musikk nettopp vart opna, vent til biblioteket er lasta inn, og prøv igjen.",
    "windows": "iTunes har ingen spelelistemapper, så ingenting vart skrive: iPod-en held på mappene han har. Viss iTunes nettopp vart opna, vent til biblioteket er lasta inn, og prøv igjen."
   },
   "needsRockWheel": "Installer RockWheel først, for mappene blir lagde i den eigne mappa hans på iPod-en.",
   "openAutomation": "Opne Personvern og tryggleik",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel har ikkje lov til å lese Musikk. Slå på Musikk under RockWheel i Systeminnstillingar › Personvern og tryggleik › Automatisering, og prøv igjen. Ingenting vart skrive.",
     "windows": "iTunes avviste. Ingenting vart skrive."
    },
    "no_answer": {
     "mac": "Musikk svarte ikkje. Opne Musikk, lukk alle vindauge han viser, og prøv igjen. Ingenting vart skrive.",
     "windows": "iTunes svarte ikkje. Opne iTunes, lukk alle vindauge han viser, og prøv igjen. Ingenting vart skrive."
    },
    "no_itunes": "iTunes kunne ikkje nåast. Installer iTunes frå nettstaden til Apple (den frå Microsoft Store kan ikkje lesast), opne han éin gong, og prøv igjen. Ingenting vart skrive.",
    "unreadable": {
     "mac": "Svaret frå Musikk kunne ikkje lesast. Ingenting vart skrive.",
     "windows": "Svaret frå iTunes kunne ikkje lesast. Ingenting vart skrive."
    },
    "failed": {
     "mac": "Lesinga av spelelistene i Musikk mislukkast. Ingenting vart skrive.",
     "windows": "Lesinga av spelelistene i iTunes mislukkast. Ingenting vart skrive."
    },
    "no_rockwheel": "Installer RockWheel først: mappene blir lagde i den eigne mappa hans på iPod-en. Ingenting vart skrive.",
    "no_ipod": "Kople til iPod-en, og prøv igjen. Ingenting vart skrive.",
    "more_than_one": "Meir enn éin iPod er kopla til. La berre éin vere tilkopla, og prøv igjen. Ingenting vart skrive.",
    "mac_formatted": "Denne iPod-en treng først Windows-formatet (FAT32). Ingenting vart skrive.",
    "no_volume": "Musikkvolumet til iPod-en manglar. Vent litt, og prøv igjen. Ingenting vart skrive.",
    "ipod_changed": "iPod-en vart bytt medan spelelistene vart lesne. Kople han til att, og prøv igjen. Ingenting vart skrive.",
    "write": "Mappene kunne ikkje skrivast til iPod-en. Kople han til att, og hent dei over på nytt.",
    "generic": "Noko gjekk gale. Ingenting vart skrive."
   }
  },
  "covers": {
   "title": "Omslag",
   "line": {
    "awaitingSync": "Omslaga er ikkje synkroniserte enno. Synkroniser iPod-en.",
    "waiting": "{n, plural, one {# omslag er ikkje synkronisert enno. Synkroniser på nytt.} other {# omslag er ikkje synkroniserte enno. Synkroniser på nytt.}}",
    "cantShow": "{n, plural, one {# omslag kan ikkje visast på iPod-en. Klikk på knappen nedanfor for å lage ein kopi han kan vise.} other {# omslag kan ikkje visast på iPod-en. Klikk på knappen nedanfor for å lage kopiar han kan vise.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# song har ikkje omslag i Musikk. Legg det til i Musikk, og synkroniser så.} other {# songar har ikkje omslag i Musikk. Legg det til i Musikk, og synkroniser så.}}",
     "windows": "{n, plural, one {# song har ikkje omslag i iTunes. Legg det til i iTunes, og synkroniser så.} other {# songar har ikkje omslag i iTunes. Legg det til i iTunes, og synkroniser så.}}",
     "linux": "{n, plural, one {# song har ikkje omslag i appen du synkroniserer med. Legg det til der, og synkroniser så.} other {# songar har ikkje omslag i appen du synkroniserer med. Legg det til der, og synkroniser så.}}"
    },
    "blurry": "Nokre omslag ser uskarpe ut i hovudmenyen. Vel «Lag synkroniserte omslag på nytt» på iPod-en, og synkroniser så.",
    "allFine": "Alle omslaga er på iPod-en."
   },
   "go": "Lag omslag for songar lagde til manuelt",
   "goCount": "{n, plural, one {Lag omslag for # song lagd til manuelt} other {Lag omslag for # songar lagde til manuelt}}",
   "synced": "Synkroniserte songar får omslaga sine frå datamaskina di.",
   "allSynced": "Alle songane på denne iPod-en er synkroniserte. Omslaga deira kjem frå datamaskina di."
  },
  "extcovers": {
   "hint": "Bileta blir henta frå sjølve songane, eller frå cover.jpg eller folder.jpg ved sida av dei.",
   "stop": "Stopp",
   "stopping": "Stoppar …",
   "reading": "Les songane på iPod-en …",
   "readingCount": "Les songane på iPod-en … {done} av {total}",
   "making": "Lagar omslag … {done} av {total}",
   "writing": "Skriv omslaga til iPod-en …",
   "done": "{n, plural, one {# omslag gjekk til iPod-en.} other {# omslag gjekk til iPod-en.}}",
   "leftOut": "{n, plural, one {# fekk ikkje plass. iPod-en lagar det sjølv om han kan.} other {# fekk ikkje plass. iPod-en lagar sjølv dei han kan.}}",
   "clashing": "{n, plural, one {# bilete er overlate til iPod-en: det byrjar og sluttar som eit anna, og iPod-en ville blanda dei.} other {# bilete er overlatne til iPod-en: kvart byrjar og sluttar som eit anna, og iPod-en ville blanda dei.}}",
   "undecodable": "{n, plural, one {# bilete kunne ikkje lesast.} other {# bilete kunne ikkje lesast.}}",
   "eject": "Løys han ut, så blir dei viste når han har oppdatert biblioteket sitt.",
   "noPictures": "Ingen av songane lagde til manuelt har eit bilete, verken i songen eller ved sida av.",
   "allKnown": "iPod-en har alt omslaga til alle songar lagde til manuelt.",
   "knownRest": "Resten har iPod-en alt.",
   "unreadable": "Bileta i desse songane kunne ikkje lesast. Ingenting vart skrive.",
   "noRoom": "Det er ikkje plass på iPod-en til omslaga. Frigjer plass, og prøv igjen. Ingenting vart skrive.",
   "stopped": "Stoppa. Ingenting vart skrive.",
   "needsRockWheel": "Installer RockWheel først, for omslaga blir lagde i den eigne mappa hans på iPod-en.",
   "errors": {
    "older": "Oppdater RockWheel først: versjonen på denne iPod-en tek ikkje omslag frå datamaskina. Ingenting vart skrive.",
    "read": "Songane på iPod-en kunne ikkje lesast. Kople han til att, og prøv igjen. Ingenting vart skrive.",
    "not_allowed": "macOS lèt ikkje RockWheel lese iPod-en: tillat det i Systeminnstillingar › Personvern og tryggleik › Filer og mapper › RockWheel › Flyttbare volum. Ingenting vart skrive.",
    "not_allowed_old": "macOS lèt ikkje RockWheel lese iPod-en: tillat det i Systemval › Tryggleik og personvern › Personvern › Filer og mapper › RockWheel › Flyttbare volum. Ingenting vart skrive.",
    "write": "Omslaga kunne ikkje skrivast til iPod-en. Kople han til att, og prøv igjen."
   }
  },
  "damaged": {
   "title": "Skadde filer",
   "none": "iPod-en har ikkje lagt merke til nokon skadde filer.",
   "songs": "{n, plural, one {# song er skadd.} other {# songar er skadde.}}",
   "albums": "{n, plural, one {Omslaga til # album er skadde.} other {Omslaga til # album er skadde.}}",
   "both": "{songs, plural, one {# song} other {# songar}} og {albums, plural, one {omslaga til # album} other {omslaga til # album}} er skadde.",
   "pictures": "{n, plural, one {iPod-en kan ikkje lese # bilete.} other {iPod-en kan ikkje lese # bilete.}}",
   "review": "Gå gjennom …",
   "under": {
    "mac": "RockWheel finn skadde filer i loggane iPod-en skriv kvar gong du koplar han til. Lista blir verande på denne Mac-en.",
    "windows": "RockWheel finn skadde filer i loggane iPod-en skriv kvar gong du koplar han til. Lista blir verande på denne PC-en.",
    "linux": "RockWheel finn skadde filer i loggane iPod-en skriv kvar gong du koplar han til. Lista blir verande på denne datamaskina."
   }
  },
  "language": {
   "title": "Språk",
   "automatic": "Automatisk: {language}"
  }
 },
 "logs": {
  "head": "Send loggane til iPod-en",
  "sub": "RockWheel legg desse filene frå iPod-en i éin zip i mappa Nedlastingar. Zip-fila sender du sjølv, med e-post eller på GitHub.",
  "what": {
   "health": "feil, batteri, kvile og prosessorfart",
   "crash": "krasj og frysingar",
   "accessory": "meldingar mellom iPod-en og ein bil, ei dokk eller ein fjernkontroll",
   "drive": "modellen og funksjonane til disken, utan serienummer",
   "older": "tidlegare liner i {name}"
  },
  "tooBig": "over 1 MB, utelaten",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "omtrent {size}",
  "hide": "Utelat songnamn og stigar",
  "named": "{n, plural, =0 {Inga line har namnet på ein song, eit album eller ei fil.} one {# line har namnet på ein song, eit album eller ei fil. Namnet blir til <song 1>, <album 1> eller liknande.} other {# liner har namn på songar, album eller filer. Namna blir til <song 1>, <album 1> og så vidare.}}",
  "car": "Namn i meldingane mellom iPod-en og ein bil blir òg utelatne.",
  "githubHides": "For GitHub blir songnamn og stigar alltid utelatne.",
  "note": "Kva skjedde? (valfritt)",
  "notePublic": "På GitHub er notatet ditt offentleg. Det blir tittelen og teksten i saka.",
  "placeholder": "Til dømes: iPod-en fraus då eg opna Cover Flow.",
  "preview": "Vis kva som blir sendt",
  "legend": "Utheva ord står i staden for namn. Resten er nøyaktig slik iPod-en skreiv det.",
  "legendRaw": "Dette er nøyaktig slik iPod-en skreiv det.",
  "ways": "Ein e-post går berre til utviklaren av RockWheel. Ei sak på GitHub og loggane i ho kan alle lese.",
  "cancel": "Avbryt",
  "github": "Opne sak på GitHub",
  "email": "Lag e-post",
  "done": "Ferdig",
  "reading": "Les loggane på iPod-en …",
  "busy": "Vent til RockWheel er ferdig med iPod-en, og prøv igjen.",
  "readFailed": "Loggane kunne ikkje lesast frå iPod-en. Kopla han til på nytt, og prøv igjen.",
  "none": "Denne iPod-en har ingen loggar enno.",
  "saveFailed": "Zip-fila kunne ikkje lagrast i mappa Nedlastingar.",
  "saved": "{hidden, select, yes {{zip} ligg i Nedlastingar, utan songnamn og stigar.} other {{zip} ligg i Nedlastingar, med loggane nøyaktig slik iPod-en skreiv dei.}}",
  "mail": {
   "head": "E-posten din er klar",
   "composed": {
    "mac": "Mail har ei ny melding til utviklaren av RockWheel, med zip-fila og notatet ditt. Sjekk meldinga, og klikk så på Send i Mail.",
    "windows": "E-postprogrammet ditt har ei ny melding til utviklaren av RockWheel, med zip-fila og notatet ditt. Sjekk meldinga, og send ho så."
   },
   "composedNote": "E-postprogrammet ditt har ei ny melding til utviklaren av RockWheel, med notatet ditt. Sjekk meldinga, og send ho så.",
   "ifMissing": "Viss zip-fila ikkje er i meldinga, dreg du ho inn frå mappa Nedlastingar.",
   "dragIn": "Dra zip-fila inn i meldinga frå mappa Nedlastingar.",
   "anyAccount": "Du kan òg sende zip-fila frå kva e-postkonto som helst til {address}.",
   "noApp": "Ingen e-postprogram vart opna. Send zip-fila frå kva e-postkonto som helst til {address}."
  },
  "issue": {
   "head": "Gjer ferdig saka på GitHub",
   "opened": "Ei ny sak er open i nettlesaren. Notatet ditt, modellen til iPod-en og begge versjonane er alt fylte inn.",
   "noBrowser": "Nettlesaren vart ikkje opna. Opprett ei sak på {address}, og dra så zip-fila inn i teksten.",
   "steps": [
    "Logg på GitHub viss det ber om det.",
    "Dra zip-fila frå mappa Nedlastingar inn i teksten i saka.",
    "Klikk på Create."
   ],
   "publicHead": "Saka er offentleg.",
   "public": "Alle kan lese ho og loggane, så songnamn og stigar blir alltid utelatne for GitHub."
  }
 },
 "report": {
  "head": "Skadde filer på iPod-en",
  "sub": "{since, select, none {Når du rettar ei fil, forsvinn ho frå lista etter at iPod-en neste gong oppdaterer biblioteket.} other {Funne av iPod-en sidan {since}. Når du rettar ei fil, forsvinn ho frå lista etter at iPod-en neste gong oppdaterer biblioteket.}}",
  "synced": "Synkronisert",
  "syncedSongs": "{n, plural, one {# synkronisert song} other {# synkroniserte songar}}",
  "how": "{how, select, before {stoppa før det kom lyd} after {stoppa etter at han byrja å spele} other {taggane kunne ikkje lesast}}",
  "now": "{now, select, gone {sletta sidan} other {bytt ut sidan}}",
  "picture": "{p, select, folder {biletet til mappa} other {biletet i songen}}",
  "frozeFile": "Ei {format}-fil på {size}",
  "songs": "{n, plural, one {# song} other {# songar}}",
  "songsNamed": "{n, plural, one {# song namngitt} other {# songar namngitte}}",
  "allOf": "{n, plural, one {den einaste songen der} other {alle dei # songane der}}",
  "ofIts": "{n} av {total, plural, one {# song} other {# songar}} der",
  "more": {
   "songs": "{n, plural, one {Vis # song til} other {Vis # songar til}}",
   "files": "{n, plural, one {Vis # fil til} other {Vis # filer til}}",
   "albums": "{n, plural, one {Vis # album til} other {Vis # album til}}",
   "pictures": "{n, plural, one {Vis # bilete til} other {Vis # bilete til}}"
  },
  "named": {
   "plays": "{n, plural, one {iPod-en namngir berre nokre få songar om gongen, så # mislukka avspeling til har ikkje namn.} other {iPod-en namngir berre nokre få songar om gongen, så # mislukka avspelingar til har ikkje namn.}}",
   "albums": "{total, plural, one {iPod-en namngav {n} av # album. Éin ny oppbygging rettar det.} other {iPod-en namngav dei første {n} av dei # albuma. Éin ny oppbygging rettar alle.}}",
   "some": "{total, plural, one {iPod-en namngav {n} av #. Han namngir berre nokre få om gongen. Rett desse, og løys ut iPod-en. Kopla han til igjen etter at han har oppdatert biblioteket, for å sjå dei neste.} other {iPod-en namngav {n} av dei #. Han namngir berre nokre få om gongen. Rett desse, og løys ut iPod-en. Kopla han til igjen etter at han har oppdatert biblioteket, for å sjå dei neste.}}",
   "list": "{total, plural, one {Lista til iPod-en namngir {n} av #. Når du har retta desse, viser neste oppdatering av biblioteket resten.} other {Lista til iPod-en namngir {n} av dei #. Når du har retta desse, viser neste oppdatering av biblioteket resten.}}"
  },
  "groups": {
   "left_out": {
    "title": "Songar som blir haldne utanfor biblioteket",
    "text": "{n, plural, one {iPod-en kan ikkje lese taggane og viser difor ikkje songen i Musikk. Han vart kopiert til iPod-en utan synkronisering.} other {iPod-en kan ikkje lese taggane og viser difor ikkje desse songane i Musikk. Dei vart kopierte til iPod-en utan synkronisering.}}",
    "advice": "Legg ein heil kopi i staden, eller slett fila. iPod-en les ho igjen ved neste oppdatering av biblioteket."
   },
   "not_played": {
    "title": "Songar som ikkje vart spelte",
    "text": "{n, plural, one {iPod-en kunne ikkje spele han på grunn av ein feil i fila.} other {iPod-en kunne ikkje spele dei på grunn av feil i filene.}}",
    "advice": {
     "mac": "{has, select, synced {Spel songen i Musikk på denne Mac-en. Viss han ikkje blir spelt der heller, er sjølve songen skadd, så byt han ut i Musikk og synkroniser. Viss han blir spelt, sender du loggane til iPod-en.} sideloaded {Legg ein heil kopi i staden, eller slett fila.} other {Spel ein synkronisert song i Musikk på denne Mac-en. Viss han ikkje blir spelt der heller, er sjølve songen skadd, så byt han ut i Musikk og synkroniser. Viss han blir spelt, sender du loggane til iPod-en. Byt ut ei fil som er lagd til manuelt, med ein heil kopi, eller slett ho.}}",
     "windows": "{has, select, synced {Spel songen i iTunes på denne PC-en. Viss han ikkje blir spelt der heller, er sjølve songen skadd, så byt han ut i iTunes og synkroniser. Viss han blir spelt, sender du loggane til iPod-en.} sideloaded {Legg ein heil kopi i staden, eller slett fila.} other {Spel ein synkronisert song i iTunes på denne PC-en. Viss han ikkje blir spelt der heller, er sjølve songen skadd, så byt han ut i iTunes og synkroniser. Viss han blir spelt, sender du loggane til iPod-en. Byt ut ei fil som er lagd til manuelt, med ein heil kopi, eller slett ho.}}",
     "linux": "{has, select, synced {Spel songen i appen du synkroniserer med. Viss han ikkje blir spelt der heller, er sjølve songen skadd, så byt han ut der og synkroniser. Viss han blir spelt, sender du loggane til iPod-en.} sideloaded {Legg ein heil kopi i staden, eller slett fila.} other {Spel ein synkronisert song i appen du synkroniserer med. Viss han ikkje blir spelt der heller, er sjølve songen skadd, så byt han ut der og synkroniser. Viss han blir spelt, sender du loggane til iPod-en. Byt ut ei fil som er lagd til manuelt, med ein heil kopi, eller slett ho.}}"
    }
   },
   "froze": {
    "title": "Filer iPod-en fraus på",
    "text": "{n, plural, one {iPod-en fraus eller starta på nytt medan han las taggane i denne fila. No held han fila utanfor biblioteket til fila blir endra.} other {iPod-en fraus eller starta på nytt medan han las taggane i desse filene. No held han dei utanfor biblioteket til dei blir endra.}}",
    "advice": "Legg ein heil kopi i staden, eller slett fila."
   },
   "noise": {
    "title": "Album med skadde synkroniserte omslag",
    "text": "{n, plural, one {Nokre av omslaga som er synkroniserte til iPod-en for dette albumet, er skadde. iPod-en viser ein annan heil kopi av eit omslag viss han har ein, og elles ikkje noko omslag.} other {Nokre av omslaga som er synkroniserte til iPod-en for desse albuma, er skadde. iPod-en viser ein annan heil kopi av eit omslag viss han har ein, og elles ikkje noko omslag.}}",
    "advice": "Vel «Lag synkroniserte omslag på nytt» på iPod-en, og synkroniser så. Den synkroniseringa kopierer kvart omslag på nytt og kan ta ei stund."
   },
   "cant_show": {
    "title": "Omslag iPod-en ikkje kan vise",
    "text": "{n, plural, one {Denne songen som er lagd til manuelt, har biletet som PNG eller progressiv JPEG, og det kan ikkje iPod-en vise.} other {Desse songane som er lagde til manuelt, har bileta som PNG eller progressiv JPEG, og det kan ikkje iPod-en vise.}}",
    "advice": "RockWheel kan lage kopiar som iPod-en kan vise."
   },
   "pictures": {
    "title": "Bilete iPod-en ikkje kan lese",
    "text": "{n, plural, one {Dette biletet til ein song som er lagd til manuelt, er skadd eller i eit format iPod-en ikkje les.} other {Desse bileta til songar som er lagde til manuelt, er skadde eller i eit format iPod-en ikkje les.}}",
    "advice": "Opne biletet i eit biletredigeringsprogram, og lagra det på nytt som JPEG."
   }
  },
  "unplugged": "{n, plural, one {iPod-en vart kopla frå éin gong utan å bli løyst ut etter at datamaskina hadde skrive til han. Løys han ut før du koplar han frå, for ei fil som framleis blir skriven, kan bli skadd.} other {iPod-en vart kopla frå # gongar utan å bli løyst ut etter at datamaskina hadde skrive til han. Løys han ut før du koplar han frå, for ei fil som framleis blir skriven, kan bli skadd.}}",
  "limits": "Denne lista har berre det iPod-en har lagt merke til. Ein MP3 spelar vidare forbi eit skadd parti, og andre skadde songar finn iPod-en først når han spelar dei."
 },
 "lastfm": {
  "send": "Send avspelingane mine til Last.fm",
  "text": {
   "mac": "Når du koplar til ein iPod med RockWheel, går songane han har spelt, til Last.fm-kontoen din. Medan dette er på, viser RockWheel eit symbol i menylinja.",
   "windows": "Når du koplar til ein iPod med RockWheel, går songane han har spelt, til Last.fm-kontoen din. Medan dette er på, viser RockWheel eit ikon i systemstatusfeltet."
  },
  "signingIn": "Tillat RockWheel på Last.fm-sida i nettlesaren, og kom så tilbake hit.",
  "openPage": "Opne sida igjen",
  "cancel": "Avbryt",
  "signInFailed": "Pålogginga lukkast ikkje: {error}",
  "failed": "Sendinga lukkast ikkje: {error}",
  "loginFailed": "Start ved pålogging kunne ikkje endrast: {error}",
  "moveFirst": "Flytt RockWheel til Program-mappa først: Last.fm-hjelparen startar ved pålogging frå der RockWheel ligg.",
  "move": "Flytt til Program",
  "moveFailed": "RockWheel kunne ikkje flyttast: {error}",
  "moveDenied": "macOS lét ikkje RockWheel endre kopien i Program-mappa. Dra RockWheel dit sjølv, eller tillat det i Systeminnstillingar › Personvern og tryggleik › Appadministrasjon, og prøv igjen.",
  "moveNotYours": "Kopien av RockWheel i Program-mappa høyrer til ein annan brukar eller macOS, så denne kan ikkje byte ho ut. Dra RockWheel dit sjølv: Finder spør om passordet ditt.",
  "logKept": "Loggen til iPoden kunne ikkje tømmast, så avspelingane blir sjekka på nytt neste gong; ingenting blir sendt to gonger.",
  "signedIn": "Logga på som {name}",
  "signOut": "Logg av Last.fm",
  "atLogin": "Start ved pålogging",
  "notify": "Gje beskjed etter kvar sending",
  "notifyOff": "Varslingar frå RockWheel Last.fm er slått av i Systeminnstillingar",
  "notifyOffOld": "Varslingar frå RockWheel Last.fm er slått av i Systemval",
  "notifyOpen": "Opne varslingsinnstillingar",
  "notifyOpenOld": "Opne varslingsval",
  "stopped": "Sendinga er stoppa: ingenting blir sendt før du startar ho her eller loggar på igjen.",
  "start": "Start",
  "signInAgain": "Logg på igjen",
  "waitingPlays": "{n, plural, one {# avspeling ventar på neste sending.} other {# avspelingar ventar på neste sending.}}",
  "tooOld": "{n, plural, one {# avspeling var eldre enn to veker, og det tek ikkje Last.fm imot.} other {# avspelingar var eldre enn to veker, og det tek ikkje Last.fm imot.}}",
  "ahead": "{n, plural, one {# avspeling er datert meir enn eitt døgn etter klokka på denne datamaskina: klokka på iPoden gjekk nok feil.} other {# avspelingar er daterte meir enn eitt døgn etter klokka på denne datamaskina: klokka på iPoden gjekk nok feil.}}",
  "review": "Sjå dei …",
  "aheadSheet": {
   "head": "Avspelingar daterte i framtida",
   "text": "Klokka på denne datamaskina viser {now} ({zone}). iPoden registrerte desse avspelingane meir enn eitt døgn seinare, så Last.fm ville ikkje ta imot dei: dei ventar i loggen til iPoden.",
   "logged": "Registrert",
   "song": "Song",
   "setAside": "Legg dei til side",
   "keep": "La dei vente",
   "note": "Det som blir lagt til side, blir ikkje sendt, og ein kopi blir verande på denne datamaskina. Still så klokka på iPoden.",
   "needsIpod": "Kopla til iPoden for å leggje dei til side."
  },
  "agent": {
   "waiting": "Ventar på ein iPod",
   "sending": "Sender avspelingar til Last.fm …",
   "sent": "{n, plural, one {Sende # avspeling, {when}} other {Sende # avspelingar, {when}}}",
   "nothing": "Ingenting nytt å sende, {when}",
   "allSent": "Ingen nye avspelingar: alt er allereie sendt (sjekka {when})",
   "when": "{day, select, today {i dag kl. {time}} yesterday {i går kl. {time}} other {{date} kl. {time}}}",
   "notSignedIn": "Logg på Last.fm i RockWheel",
   "signInAgain": "Last.fm ber deg logge på igjen",
   "network": "Får ikkje kontakt med Last.fm: prøver igjen seinare",
   "dailyLimit": "Den daglege grensa til Last.fm er nådd: resten går i morgon",
   "noApi": "Denne versjonen kan ikkje sende til Last.fm",
   "failed": "Sendinga lukkast ikkje: sjå RockWheel",
   "sendNow": "Send no",
   "open": "Opne RockWheel …",
   "atLogin": "Start ved pålogging",
   "quit": "Avslutt",
   "notifySent": "{n, plural, one {Sende # avspeling til Last.fm} other {Sende # avspelingar til Last.fm}}",
   "notifySignIn": "Last.fm ber deg logge på igjen: opne RockWheel",
   "notifyAllSent": "Ingen nye avspelingar: alt er allereie sendt til Last.fm",
   "busy": "RockWheel arbeider med iPoden: prøv igjen om eit minutt",
   "noIpod": "Ingen iPod med RockWheel er kopla til",
   "unreadable": "Loggen til iPoden kunne ikkje lesast: prøv igjen om ei lita stund",
   "notAllowed": "macOS lèt ikkje RockWheel Last.fm lese iPod-en: tillat det i Systeminnstillingar › Personvern og tryggleik › Filer og mapper › RockWheel Last.fm › Flyttbare volum",
   "notAllowedOld": "macOS lèt ikkje RockWheel Last.fm lese iPod-en: tillat det i Systemval › Tryggleik og personvern › Personvern › Filer og mapper › RockWheel Last.fm › Flyttbare volum"
  }
 },
 "listenbrainz": {
  "send": "Send avspelingane mine til ListenBrainz",
  "text": {
   "mac": "Når du koplar til ein iPod med RockWheel, går songane han har spelt, til ListenBrainz-kontoen din. Medan dette er på, viser RockWheel eit symbol i menylinja.",
   "windows": "Når du koplar til ein iPod med RockWheel, går songane han har spelt, til ListenBrainz-kontoen din. Medan dette er på, viser RockWheel eit ikon i systemstatusfeltet.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Sjekkar …",
  "cancel": "Avbryt",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Pålogginga lukkast ikkje: {error}",
  "failed": "Sendinga lukkast ikkje: {error}",
  "signedIn": "Logga på som {name}",
  "signedInAt": "Logga på som {name} ({by})",
  "signOut": "Logg av ListenBrainz",
  "sendNow": "Send no",
  "sending": "Sender avspelingar til ListenBrainz …",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "RockWheel-appen {version} er komen",
  "button": "Oppdater",
  "downloading": "Lastar ned oppdateringa … {pct} %",
  "installing": "Installerer oppdateringa …",
  "failed": "Oppdateringa vart ikkje installert. RockWheel er som før.",
  "busy": "Gjer ferdig det som går føre seg, og trykk så på Oppdater.",
  "moveFirst": "Flytt RockWheel til Program-mappa først: Der han ligg no, kan han ikkje oppdatere seg sjølv."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Appversjon {version}",
  "line": "{version} · {system}",
  "licence": "Fri programvare: du kan dele og endre han under GNU General Public License, versjon 3 eller seinare. Kjeldekoden er under GPL versjon 2 eller seinare; appen er bygd med vindaugsbiblioteket til Tauri, som er under Apache License 2.0, så appen som heilskap er under versjon 3 eller seinare.",
  "network": "Når han blir opna, spør han GitHub om den nyaste RockWheel-versjonen og om den nyaste versjonen av denne appen. Han lastar berre ned filene til den versjonen, og ein ny versjon av appen når du vel Oppdater. RockWheel sender ikkje sjølv noko om deg, denne datamaskina eller iPod-en. Når du vel «Send loggar», lagrar han loggane til iPod-en som ein zip i Nedlastingar og opnar ein e-post eller ei sak på GitHub med notatet ditt, modellen til iPod-en, versjonane av RockWheel på iPod-en og av denne appen og operativsystemet til denne datamaskina. Du sender det sjølv. Med «Send avspelingane mine til Last.fm» på går songane iPoden din har spelt, til Last.fm-kontoen din.",
  "close": "Lukk"
 },
 "system": {
  "prompt_check": "RockWheel vil lese disken til iPod-en din for å sjå kva fastvare han startar.",
  "prompt_install": "RockWheel vil sjekke disken til iPod-en din og gjere han klar til å starte RockWheel.",
  "prompt_prepare": "RockWheel vil gjere disken til iPod-en din klar til å starte RockWheel.",
  "prompt_convert": "RockWheel vil sletta disken på iPod-en din, formatera han for Windows og gjera han klar til å starta RockWheel.",
  "prompt_admin_read": "RockWheel vil lese disken til iPod-en din direkte.",
  "prompt_admin_prepare": "RockWheel vil gjere disken til iPod-en din klar til å starte RockWheel.",
  "prompt_admin_convert": "RockWheel vil sletta disken på iPod-en din og formatera han for Windows.",
  "picker_title": "Vel ei versjonsmappe for RockWheel, eller ei byggjemappe med rockbox.zip",
  "aside_title": "Vil du gi mappa .rockbox nytt namn?",
  "aside_text": "Mappa .rockbox på denne iPod-en høyrer ikkje til RockWheel. Ho får namnet .rockbox-old- etterfølgt av datoen i dag og blir liggjande på iPod-en. Innstillingane og databasen der blir ikkje med over til RockWheel.",
  "aside_rename": "Gi nytt namn og installer",
  "aside_cancel": "Avbryt",
  "plist_apple_events": "RockWheel les spelelistemappene dine frå Musikk for å vise dei på iPod-en din.",
  "plist_removable_volumes": "RockWheel les kva versjon av fastvara som er på iPod-en din.",
  "menu_about": "Om RockWheel",
  "menu_services": "Tenester",
  "menu_hide": "Gøym RockWheel",
  "menu_hide_others": "Gøym andre",
  "menu_show_all": "Vis alle",
  "menu_quit": "Avslutt RockWheel",
  "menu_file": "Arkiv",
  "menu_close_window": "Lukk vindauget",
  "menu_edit": "Rediger",
  "menu_undo": "Angre",
  "menu_redo": "Gjer om",
  "menu_cut": "Klipp ut",
  "menu_copy": "Kopier",
  "menu_paste": "Lim inn",
  "menu_select_all": "Merk alt",
  "menu_view": "Vis",
  "menu_fullscreen": "Gå til fullskjerm",
  "menu_window": "Vindauge",
  "menu_minimize": "Minimer",
  "menu_zoom": "Zoom",
  "menu_help": "Hjelp",
  "menu_send_logs": "Send iPod-loggar …",
  "prompt_remove": "RockWheel vil fjerne oppstartslastaren sin frå disken på iPod-en din."
 },
 "eject": {
  "button": "Mat ut iPod",
  "label": "Mat ut iPod-en",
  "ejecting": {
   "mac": "Matar ut…",
   "windows": "Fjernar trygt…"
  },
  "head": {
   "mac": "iPod-en er mata ut",
   "windows": "iPod-en er trygt fjerna"
  },
  "text": "Du kan kople han frå no. RockWheel oppdaterer biblioteket sitt når han startar, medan framdriftslinja går.",
  "textPlain": "Du kan kople han frå no.",
  "busy": {
   "mac": "{pid, select, none {{by} brukar iPod-en, så han vart ikkje mata ut. Avslutt programmet, eller vent litt, og prøv igjen.} other {{by} (PID {pid}) brukar iPod-en, så han vart ikkje mata ut. Avslutt programmet, eller vent litt, og prøv igjen.}}",
   "windows": "{pid, select, none {{by} brukar iPod-en, så han vart ikkje fjerna trygt. Avslutt programmet, eller vent litt, og prøv igjen.} other {{by} (PID {pid}) brukar iPod-en, så han vart ikkje fjerna trygt. Avslutt programmet, eller vent litt, og prøv igjen.}}"
  },
  "busyUnknown": {
   "mac": "Noko brukar iPod-en, så han vart ikkje mata ut. Lukk alle vindauge på iPod-en, vent litt, og prøv igjen.",
   "windows": "Noko brukar iPod-en, så han vart ikkje fjerna trygt. Lukk alle vindauge på iPod-en, vent litt, og prøv igjen."
  },
  "failed": {
   "mac": "iPod-en kunne ikkje matast ut: {error}",
   "windows": "iPod-en kunne ikkje fjernast trygt: {error}"
  }
 },
 "digitGroup": "1 234 12 345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel treng Windows-formatet (FAT32). Bytet slettar alt på iPod-en; når RockWheel er installert, hentar ei synkronisering med iTunes musikken din tilbake.",
  "linux": "RockWheel treng Windows-formatet (FAT32). Bytet slettar alt på iPod-en; når RockWheel er installert, hentar ei synkronisering med Finder på ein Mac eller iTunes på ein PC musikken din tilbake."
 },
 "misplacedHead": "Musikkvolumet på denne iPod-en ligg ikkje der iPod classic treng det",
 "misplacedText": "RockWheel startar berre frå staden der Apple legg volumet. Å formatere det på nytt der slettar alt på iPod-en.",
 "diskModeHead": "Start iPod-en i diskmodusen til Apple først",
 "diskModeText": "Slå av iPod-en (hald inne Play). Slå han på, og hald straks inne midtknappen og Play til skjermen for diskmodus kjem fram. Kople han så til.",
 "unfinishedHead": "Bytet av iPod-en til Windows-formatet vart ikkje fullført",
 "unfinishedText": "RockWheel kan gjere det på nytt; det slettar iPod-en. Ikkje formater han i Windows.",
 "versionAsk": {
  "head": "RockWheel kunne ikkje lese kva programvare frå Apple denne iPod-en har",
  "text": "Opne Innstillingar › Om på iPod-en. Lina Versjon må vise {needs}.",
  "yes": "Det står {needs}"
 },
 "bootloaderReplace": "Oppstartslastaren til RockWheel erstattar den til Rockbox: han startar stilt, og Hold startar programvara til Apple.",
 "bootloaderReplaceLater": "Oppstartslastaren til Rockbox blir verande, om iPod-en har han, til du vel «Installer oppstartslastaren på nytt …» etter at filene er kopierte. Den til RockWheel startar stilt, og Hold startar programvara til Apple.",
 "reinstall": {
  "button": "Installer oppstartslastaren på nytt …"
 },
 "remove": {
  "button": "Fjern RockWheel …",
  "head": "Fjerne RockWheel frå denne iPod-en?",
  "text": {
   "mac": "iPod-en startar programvara til Apple igjen. Musikken din vert verande. Mappa til RockWheel vert òg verande: slett ho i Finder om du vil.",
   "windows": "iPod-en startar programvara til Apple igjen. Musikken din vert verande. Mappa til RockWheel vert òg verande: slett ho i Filutforskar om du vil.",
   "linux": "iPod-en startar programvara til Apple igjen. Musikken din vert verande. Mappa til RockWheel vert òg verande: slett ho i filhandsamaren din om du vil."
  },
  "go": "Fjern",
  "done": "RockWheel er fjerna",
  "doneText": "Frå no av startar iPod-en programvara til Apple. Musikken din er der framleis."
 },
 "dfu": {
  "head": "Set iPod-en i oppdateringsmodus",
  "why": "Oppstartslastaren til RockWheel går inn i det eigne minnet til iPod-en, ved sida av programvara til Apple.",
  "whyRemove": "Oppstartslastaren til RockWheel vert teken ut av det eigne minnet til iPod-en, og programvara til Apple startar som før.",
  "steps": [
   "La iPod-en vere tilkopla.",
   "Slå Hold-brytaren på og av att.",
   "Hald inne Menu og midtknappen. Etter om lag 6 sekund startar iPod-en på nytt.",
   "Hald fram i om lag 8 sekund til, til skjermen held seg svart. Slepp så."
  ],
  "waiting": "Ventar på iPod-en i oppdateringsmodus …",
  "release": "Slepp knappane.",
  "sending": "Sender oppstartslastaren til RockWheel",
  "sendingRemove": "Fjernar oppstartslastaren til RockWheel",
  "listen": "Du høyrer eit kort, høgt pip, så to pip, lågt og høgt, og iPod-en startar på nytt.",
  "restarting": "iPod-en startar på nytt",
  "done": "Oppstartslastaren til RockWheel er installert",
  "linuxAsk": "Systemet ber om passordet ditt éin gong, slik at RockWheel kan bruke oppdateringsmodusen til iPod-en til denne datamaskina startar på nytt.",
  "refused": "iPod-en tok ikkje imot oppstartslastaren og startar som før. Høyrde du éin låg tone eller to?",
  "oneTone": "Éin tone",
  "twoTones": "To tonar",
  "refusedOne": "Ingenting vart endra. Hald inne Menu og midtknappen til iPod-en startar på nytt, og prøv så igjen.",
  "refusedTwo": "Det er ikkje plass til han i minnet til iPod-en. Send loggane; ingenting vart endra.",
  "outcomes": {
   "taken_over": {
    "mac": "Macen din tok over iPod-en først. Eit augneblink etter at ein iPod går i oppdateringsmodus, lastar macOS gjenopprettinga til Apple inn i han, og då kan ikkje RockWheel bruke han. Ingenting vart endra. Hald inne Menu og midtknappen til iPod-en startar på nytt, og prøv så igjen.",
    "windows": "PC-en din tok over iPod-en først. Eit augneblink etter at ein iPod går i oppdateringsmodus, lastar Windows gjenopprettinga til Apple inn i han, og då kan ikkje RockWheel bruke han. Ingenting vart endra. Hald inne Menu og midtknappen til iPod-en startar på nytt, og prøv så igjen."
   },
   "not_sent": "Oppstartslastaren nådde ikkje fram til iPod-en. Ingenting vart endra. Hald inne Menu og midtknappen til iPod-en startar på nytt, og prøv så igjen.",
   "damaged": "Oppstartsminnet til iPod-en kan vere skadd. Gjenopprett han i Finder eller iTunes: det slettar han. Musikken din kjem tilbake med ei synkronisering.",
   "no_return": "iPod-en har ikkje kome tilbake. Viser skjermen RockWheel, er oppstartslastaren installert: vel Synkroniser på han, eller set Innstillingar › Tilkoplingar › USB til Synkroniser.",
   "no_device": "iPod-en kom ikkje fram i oppdateringsmodus. Prøv stega på nytt.",
   "driver_missing": "Windows har ingen drivar for oppdateringsmodusen til iPod-en. Installer iTunes frå nettstaden til Apple, og prøv så igjen.",
   "permission": "RockWheel fekk ikkje bruke oppdateringsmodusen til iPod-en.",
   "several_devices": "Meir enn éi eining er i oppdateringsmodus. La berre denne iPod-en vere tilkopla, og prøv så igjen.",
   "other_ipod": "Ein annan iPod var tilkopla, så ingenting vart sendt. La berre denne iPod-en vere tilkopla, og prøv så igjen.",
   "wrong_image": "Oppstartslastaren i desse filene er ikkje ein som denne RockWheel sender. Ingenting vart endra."
  }
 }
});
