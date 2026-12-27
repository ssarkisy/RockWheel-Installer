// RockWheel's window in nb: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("nb", {
 "checkButton": "Sjekk iPod",
 "checking": "Sjekker …",
 "fromFolder": "Installer fra en mappe …",
 "footChecks": "Ser etter nye versjoner når den åpnes",
 "about": "Om",
 "sendLogs": "Send logger …",
 "showIn": {
  "mac": "Vis i Finder",
  "windows": "Vis i Filutforsker",
  "linux": "Vis i mappen"
 },
 "download": "Nedlasting på {mb} MB",
 "searching": "Ser etter iPod-en …",
 "connectHead": "Koble til iPod-en",
 "connectText": {
  "mac": "Koble den til med kabelen. Med den originale fastvaren skal den vises i Finder; hvis ikke, slå først på bruk som disk for den i Finder.",
  "windows": "Koble den til med kabelen. Med den originale fastvaren skal den vises i Filutforsker; hvis ikke, slå først på «Aktiver bruk som disk» for den i iTunes.",
  "linux": "Koble den til med kabelen. Med den opprinnelige fastvaren skal den dukke opp i filbehandleren; gjør den ikke det, slå først på bruk som disk for den i Finder på en Mac eller iTunes på en PC."
 },
 "moreHead": "Mer enn én iPod er koblet til",
 "moreText": "{n, plural, one {# iPod er koblet til. La bare den du skal installere på, være tilkoblet.} other {# iPod-er er koblet til. La bare den du skal installere på, være tilkoblet.}}",
 "macHead": {
  "mac": "Denne iPod-en er formatert for Mac",
  "windows": "Denne iPod-en er ikke formatert for Windows"
 },
 "macText": {
  "mac": "RockWheel trenger Windows-formatet (FAT32). Byttet sletter alt på iPod-en; når RockWheel er installert, får du musikken tilbake med en synkronisering i Finder.",
  "windows": "RockWheel trenger Windows-formatet (FAT32). Gjenopprett iPod-en i iTunes på denne PC-en: da får den FAT32 og slettes. Synkroniser den først, og installer deretter RockWheel.",
  "linux": "RockWheel trenger Windows-formatet (FAT32), og på Linux kan denne appen ennå ikke endre formatet. Gjenopprett iPod-en i iTunes på en Windows-PC (det formaterer den som FAT32 og sletter den), eller endre formatet med RockWheel på en Mac. Installer deretter RockWheel."
 },
 "eraseHint": "Ingenting slettes før du skriver ERASE på neste skjerm.",
 "erase": {
  "head": "Vil du slette denne iPod-en for RockWheel?",
  "text": "{name, select, none {Å bytte iPod-en til Windows-formatet (FAT32) sletter alt på den: musikk, bilder, podkaster og alle filer du har på den.} other {Å bytte «{name}» til Windows-formatet (FAT32) sletter alt på den: musikk, bilder, podkaster og alle filer du har på den.}}",
  "steps": {
   "mac": [
    "Synkroniser den med Finder først: Bare slik kommer avspillinger og vurderinger siden forrige synkronisering til Macen din.",
    "Når RockWheel er installert, synkroniserer du den igjen: Musikken kommer tilbake fra Macen. Bilder og filer som bare ligger på iPod-en, gjør ikke det."
   ],
   "windows": [
    "Synkroniser den med iTunes først: avspillinger og vurderinger siden forrige synkronisering når bare PC-en din på denne måten.",
    "Når RockWheel er installert, synkroniserer du den igjen: musikken din kommer tilbake fra PC-en. Bilder og filer som bare ligger på iPod-en, gjør det ikke."
   ],
   "linux": [
    "Synkroniser den først med Finder eller iTunes på datamaskinen den synkroniseres med: avspillinger og vurderinger siden forrige synkronisering når bare den datamaskinen på denne måten.",
    "Når RockWheel er installert, synkroniserer du den der igjen: musikken din kommer tilbake. Bilder og filer som bare ligger på iPod-en, gjør det ikke."
   ]
  },
  "stays": "{model, select, photo {Apples programvare blir på iPod photo, ved siden av RockWheel.} classic {Apples programvare blir på iPod classic, ved siden av RockWheel.} other {Apples programvare blir på iPod Video, ved siden av RockWheel.}}",
  "label": "Skriv ERASE for å bekrefte",
  "note": {
   "mac": "macOS ber om passordet ditt før noe slettes. La iPod-en være tilkoblet til RockWheel sier at den er ferdig.",
   "windows": "Windows ber om tillatelse før noe slettes. La iPod-en være tilkoblet til RockWheel sier at den er ferdig.",
   "linux": "Systemet ber om passordet ditt før noe slettes. La iPod-en være tilkoblet til RockWheel sier at den er ferdig."
  },
  "cancel": "Avbryt",
  "button": "Slett og installer"
 },
 "noVolumeHead": "Musikkvolumet til iPod-en mangler",
 "noVolumeText": {
  "mac": "Macen ser iPod-en, men har ikke montert musikkvolumet. Vent litt, eller koble den fra og til igjen. Hvis den fortsatt ikke vises, for eksempel etter en sletting som ikke ble ferdig, gjenoppretter du iPod-en i Finder: Velg den og klikk på Gjenopprett iPod.",
  "windows": "Windows ser iPod-en, men har ikke gitt den en stasjonsbokstav. Kanskje den er formatert for Mac: «Sjekk iPod» viser det.",
  "linux": "Linux ser iPod-en, men har ikke montert musikkvolumet. Åpne iPod-en i filbehandleren, eller koble den fra og til igjen."
 },
 "cantReadText": {
  "mac": "RockWheel fikk ikke lov til å lese iPod-en. Tillat det i Systeminnstillinger › Personvern og sikkerhet › Filer og mapper › Flyttbare volumer.",
  "windows": "RockWheel kunne ikke lese stasjonen til iPod-en.",
  "linux": "RockWheel kunne ikke lese stasjonen til iPod-en."
 },
 "classicRemountText": {
  "mac": "Musikkvolumet på iPod-en er montert slik at RockWheel ikke kan bruke det. RockWheel monterer det på nytt når du starter.",
  "windows": "Musikkvolumet på iPod-en er montert slik at RockWheel ikke kan bruke det. RockWheel monterer det på nytt når du starter.",
  "linux": "Musikkvolumet på iPod-en er montert slik at RockWheel ikke kan bruke det. RockWheel monterer det på nytt når du starter, og Linux kan be om passordet ditt."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} ledig}}",
 "gb": "{n} GB",
 "noDevice": "Ingen iPod",
 "onYourIpod": "På iPod-en",
 "latest": "Nyeste",
 "available": "Tilgjengelig",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Bare original fastvare",
 "kindDev": "Utviklerversjon",
 "kindUnfinished": "Oppdateringen er ikke fullført",
 "kindOther": "Fastvare for en annen spiller ({target})",
 "noRockWheel": "Ingen",
 "versionUnknown": "Ukjent",
 "latestUnknown": "—",
 "latestOffline": "Kunne ikke sjekke",
 "latestChecking": "Sjekker …",
 "noRelease": {
  "offline": "Denne datamaskinen er ikke koblet til internett, så RockWheel kan ikke lastes ned. Sjekk internettforbindelsen, og prøv igjen.",
  "unreachable": "GitHub kunne ikke nås, så RockWheel kan ikke lastes ned. Sjekk internettforbindelsen, og prøv igjen.",
  "answered": "GitHub svarte med en feil (HTTP {status}), så RockWheel kan ikke lastes ned. Prøv igjen senere."
 },
 "offers": {
  "install": "RockWheel {to} kan installeres. Musikken din blir på iPod-en. Det gjør den originale fastvaren også.",
  "rockbox": "Rockbox. Innstillingene ville blitt tatt vare på i en mappe som heter .rockbox-old.",
  "update": "Oppdatering {from} → {to} tilgjengelig. Innstillingene, biblioteket og avspillingstallene dine blir som de er.",
  "up_to_date": "iPod-en har den nyeste versjonen, {version}.",
  "newer": "{version} er nyere enn den nyeste utgitte versjonen, {latest}.",
  "development_build": "En utviklerversjon: det tilbys ingen versjon for den av seg selv.",
  "unknown_version": "RockWheel, men versjonen kan ikke leses.",
  "no_release": "",
  "not_supported": "Denne iPod-en støttes ikke: RockWheel kjører på iPod Video (5. og 5,5. generasjon) og iPod photo.",
  "no_build": "Den nyeste versjonen, {version}, har ikke RockWheel for denne iPod-en.",
  "finish": "Oppdateringen til {to} ble ikke fullført. Inntil den blir det, starter iPod-en den forrige versjonen."
 },
 "go": {
  "install": "Installer RockWheel {to}",
  "update": "Oppdater til {to}",
  "reinstall": "Installer {version} på nytt",
  "finish": "Fullfør oppdateringen til {to}",
  "erase": "Slett og installer RockWheel …",
  "remount": "Monter på nytt og fortsett"
 },
 "passwordNote": {
  "mac": "macOS ber om passordet ditt for å lese disken til iPod-en. «Sjekk iPod» skriver ingenting.",
  "windows": "Windows ber om tillatelse for å lese disken til iPod-en. «Sjekk iPod» skriver ingenting.",
  "linux": "Systemet ber om passordet ditt for å åpne disken til iPod-en. «Sjekk iPod» skriver ingenting."
 },
 "goNote": {
  "mac": "macOS ber om passordet ditt én gang, for å sjekke disken til iPod-en.",
  "windows": "Windows ber om tillatelse én gang, for å sjekke disken til iPod-en.",
  "linux": "Systemet ber om passordet ditt for å åpne disken til iPod-en."
 },
 "cancelledNote": {
  "mac": "Avbrutt. Ingenting ble endret.",
  "windows": "Avbrutt. Ingenting ble endret.",
  "linux": "Avbrutt. Ingenting ble endret. Hvis du ikke har satt et passord for denne kontoen ennå, som på en ny Steam Deck, åpne Konsole og skriv passwd."
 },
 "resultHead": "Resultater av sjekken",
 "resultRaw": "Den fullstendige rapporten",
 "cancelled": {
  "mac": "Sjekken ble avbrutt. Ingenting ble lest.",
  "windows": "Sjekken ble avbrutt. Ingenting ble lest.",
  "linux": "Sjekken ble avbrutt. Ingenting ble lest. Hvis du ikke har satt et passord for denne kontoen ennå, som på en ny Steam Deck, åpne Konsole og skriv passwd."
 },
 "failed": "Sjekken mislyktes: {error}",
 "rows": {
  "model": "Modell",
  "format": "Format",
  "bootloader": "Oppstartslaster",
  "partition": "Fastvarepartisjon",
  "sector": "Sektorstørrelse",
  "osos": "Hovedbilde av fastvaren",
  "next": "Neste bilde",
  "gap": "Plass etter oppstartslasteren",
  "maxBoot": "Største oppstartslaster på plass",
  "method": "Lest via",
  "patcherError": "ipodpatcher",
  "directError": "Direkte lesing",
  "refused": "Avvist"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "En annen iPod (modell {number})",
 "formatWin": "Windows (FAT32), «winpod»",
 "formatMac": "Mac (HFS+), «macpod»",
 "bootloaderYes": "{name, select, none {Installert, {n, plural, one {# byte} other {# byte}}} other {Installert, {n, plural, one {# byte} other {# byte}} ({name})}}",
 "bootloaderNo": "Ikke installert",
 "bootloaderUnknown": "Ukjent: disken kunne ikke leses",
 "bytes": "{n, plural, one {# byte} other {# byte}}",
 "osos": "ved {offset}, {length} lang, oppstartslaster ved +{entry}",
 "methods": {
  "authopen": "authopen i macOS",
  "direct": "direkte lesing",
  "helper": "hjelperen",
  "classic": "iPod-ens egne filer"
 },
 "run": {
  "headUpdate": "Oppdaterer til {version}",
  "headFinish": "Fullfører oppdateringen til {version}",
  "headFolder": "Installerer fra en mappe",
  "sub": "La iPod-en være tilkoblet.",
  "files": {
   "now": "Laster ned {version}",
   "nowFolder": "Sjekker filene",
   "done": "Lastet ned og sjekket",
   "doneFolder": "Filene er sjekket"
  },
  "ipod": {
   "now": "Sjekker iPod-en",
   "nowNote": {
    "mac": "macOS ber om passordet ditt",
    "windows": "Windows ber om tillatelse",
    "linux": "Systemet ber om passordet ditt"
   },
   "done": "iPod sjekket",
   "doneNote": "{model, select, photo {iPod photo, klar for oppdateringen} classic {iPod classic, klar for oppdateringen} other {iPod Video, klar for oppdateringen}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, klar for RockWheel} classic {iPod classic, klar for RockWheel} other {iPod Video, klar for RockWheel}}"
  },
  "erase": {
   "now": "Sletter iPod-en og formaterer den for Windows",
   "nowNote": "Ikke koble fra iPod-en",
   "done": "Slettet og formatert for Windows",
   "checked": "{model, select, photo {iPod photo, formatert for Mac} classic {iPod classic, klar til formatering} other {iPod Video, formatert for Mac}}"
  },
  "prepare": {
   "now": "Gjør iPod-en klar til å starte RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows ber om tillatelse igjen"
   },
   "done": "iPod klar til å starte RockWheel",
   "doneNote": "iPod-ens egen fastvare blir også"
  },
  "copy": "Kopierer RockWheel {version}",
  "check": "Sjekker kopien",
  "eject": {
   "mac": "Mater ut",
   "windows": "Fjerner trygt"
  },
  "filesOf": "{total, plural, one {{done} av # fil} other {{done} av # filer}}",
  "mbOf": "{done} av {total} MB",
  "stop": "Stopp",
  "stopping": "Stopper etter denne filen …"
 },
 "done": {
  "head": "RockWheel {version} er på iPod-en",
  "ejected": {
   "mac": "iPod-en er matet ut.",
   "windows": "iPod-en er trygt fjernet."
  },
  "next": "Koble fra iPod-en. Den starter selv på nytt med {version}.",
  "firstSteps": {
   "mac": [
    "Koble fra iPod-en. Hvis den ikke starter på nytt av seg selv, hold inne Menu og midtknappen til den gjør det.",
    "Koble den til igjen. Den vises i Finder som en iPod: synkroniser musikken din derfra. Ikke velg Gjenopprett i Finder: det sletter iPod-en og fjerner RockWheel.",
    "Koble den fra. Biblioteket lastes inn mens fremdriftslinjen går."
   ],
   "windows": [
    "Koble fra iPod-en. Hvis den ikke starter på nytt av seg selv, hold inne Menu og midtknappen til den gjør det.",
    "Koble den til igjen. Den vises i iTunes som en iPod: synkroniser musikken din derfra. Ikke velg Gjenopprett i iTunes: det sletter iPod-en og fjerner RockWheel.",
    "Koble den fra. Biblioteket lastes inn mens fremdriftslinjen går."
   ],
   "linux": [
    "Koble fra iPod-en. Hvis den ikke starter på nytt av seg selv, hold inne Menu og midtknappen til den gjør det.",
    "Koble den til igjen. Synkroniser musikken med Finder på en Mac eller iTunes på en PC, eller kopier sanger over på den i filbehandleren: iPod-en legger dem til i biblioteket. Ikke gjenopprett den: det sletter iPod-en og fjerner RockWheel.",
    "Koble den fra. Biblioteket lastes inn mens fremdriftslinjen går."
   ]
  },
  "convertedStep": "Koble den til igjen. Den vises i Finder som en iPod: Synkroniser den der, så kommer musikken tilbake fra Macen. Ikke velg Gjenopprett i Finder: det sletter iPod-en og fjerner RockWheel.",
  "firstNote": "{model, select, photo {Vil du heller starte den originale fastvaren, slår du på Hold-bryteren mens den starter.} classic {Vil du heller starte Apples programvare, slår du på Hold-bryteren mens den starter.} other {Vil du heller starte den originale fastvaren, for eksempel for video, slår du på Hold-bryteren mens den starter.}}",
  "rewritten": "{n, plural, one {# fil ble skrevet to ganger: den første kopien leste ikke likt tilbake.} other {# filer ble skrevet to ganger: den første kopien leste ikke likt tilbake.}}",
  "gamesMissing": "Disse filene har ikke ekstraspillene, så spillene ble latt være som de var.",
  "button": "Ferdig",
  "classicNote": {
   "mac": "Ikke velg Oppdater eller Gjenopprett i Finder: Oppdater fjerner oppstartslasteren til RockWheel, og Gjenopprett sletter iPod-en.",
   "windows": "Ikke velg Oppdater eller Gjenopprett i iTunes: Oppdater fjerner oppstartslasteren til RockWheel, og Gjenopprett sletter iPod-en.",
   "linux": "Ikke velg Oppdater eller Gjenopprett i Finder eller iTunes: Oppdater fjerner oppstartslasteren til RockWheel, og Gjenopprett sletter iPod-en."
  },
  "bootloaderOffered": "Oppstartslasteren på denne iPod-en er kanskje ikke RockWheels egen ennå: «Installer oppstartslasteren på nytt …» legger den inn via oppdateringsmodusen til iPod-en.",
  "bootloaderIfApple": "Koble fra iPod-en. Filene på den er oppdatert. Starter den deretter Apples programvare, legger «Installer oppstartslasteren på nytt …» inn RockWheels oppstartslaster.",
  "rockboxBootloaderStays": "Koble fra iPod-en. Filene på den er oppdatert, og oppstartslasteren til Rockbox starter dem hvis den er der. «Installer oppstartslasteren på nytt …» erstatter den med RockWheels, som også legges inn hvis Apples programvare starter i stedet.",
  "descriptionUnread": {
   "mac": "Finder kommer til å vise denne iPod-en som en 120 GB-modell: RockWheel fikk ikke lest hvordan iPod-en beskriver seg selv denne gangen. Du retter det ved å koble den til igjen i Apples diskmodus og åpne RockWheel.",
   "windows": "iTunes kommer til å vise denne iPod-en som en 120 GB-modell: RockWheel fikk ikke lest hvordan iPod-en beskriver seg selv denne gangen. Du retter det ved å koble den til igjen i Apples diskmodus, åpne RockWheel og gi tillatelse når Windows spør.",
   "linux": "Finder og iTunes kommer til å vise denne iPod-en som en 120 GB-modell: RockWheel fikk ikke lest hvordan iPod-en beskriver seg selv denne gangen. Du retter det ved å koble den til igjen i Apples diskmodus, åpne RockWheel og skrive inn passordet ditt når du blir spurt."
  },
  "descriptionUnsaved": {
   "mac": "Finder kommer til å vise denne iPod-en som en 120 GB-modell: RockWheel fikk ikke lagret hvordan iPod-en beskriver seg selv.",
   "windows": "iTunes kommer til å vise denne iPod-en som en 120 GB-modell: RockWheel fikk ikke lagret hvordan iPod-en beskriver seg selv.",
   "linux": "Finder og iTunes kommer til å vise denne iPod-en som en 120 GB-modell: RockWheel fikk ikke lagret hvordan iPod-en beskriver seg selv."
  }
 },
 "errors": {
  "no_room": {
   "head": "iPod-en trenger {short_mb} MB mer ledig plass",
   "text": {
    "mac": "Frigjør litt plass (fjern noen album i Finder), og prøv igjen. Ingenting er endret på iPod-en.",
    "windows": "Frigjør litt plass (fjern noen album i iTunes), og prøv igjen. Ingenting er endret på iPod-en.",
    "linux": "Frigjør litt plass (fjern litt musikk fra iPod-en) og prøv igjen. Ingenting er endret på iPod-en."
   }
  },
  "download": {
   "head": "RockWheel kunne ikke lastes ned",
   "text": "Sjekk internettforbindelsen, og trykk på Fortsett."
  },
  "damaged": {
   "head": "Nedlastingen er skadet",
   "text": "Kontrollsummene stemmer ikke, så ingenting ble kopiert. Prøv igjen senere."
  },
  "unknown_bootloader": {
   "head": "Oppstartslasteren er ikke den forventede",
   "text": "Versjonens oppstartslaster er ikke en denne appen kjenner. Ingenting ble kopiert."
  },
  "missing": {
   "head": "Den mappen har ikke RockWheel for denne iPod-en",
   "text": "Velg en versjonsmappe for RockWheel, eller en byggemappe med rockbox.zip i."
  },
  "no_build": {
   "head": "Denne versjonen har ikke RockWheel for denne iPod-en",
   "text": "Installer fra en mappe med RockWheel for denne iPod-en, eller vent på en versjon som har det. Ingenting ble endret."
  },
  "archive": {
   "head": "Filene kan ikke leses",
   "text": "Fastvarearkivet er skadet eller er ikke RockWheel for denne iPod-en. Ingenting ble kopiert."
  },
  "files": {
   "head": "Filene kan ikke leses",
   "text": "Kopier rapporten til en feilrapport."
  },
  "no_ipod": {
   "head": "iPod-en er ikke koblet til",
   "text": "Koble den til, og trykk på Fortsett."
  },
  "no_volume": {
   "head": "Musikkvolumet til iPod-en mangler",
   "text": "Vent litt, eller koble iPod-en fra og til igjen, og trykk så på Fortsett."
  },
  "more_than_one": {
   "head": "Mer enn én iPod er koblet til",
   "text": "La bare den du skal installere på, være tilkoblet."
  },
  "mac_formatted": {
   "head": {
    "mac": "Denne iPod-en er formatert for Mac",
    "windows": "Denne iPod-en er ikke formatert for Windows"
   },
   "text": {
    "mac": "RockWheel trenger Windows-formatet (FAT32). Gå tilbake og velg Slett og installer RockWheel … for å bytte det. Ingenting ble endret.",
    "windows": "RockWheel trenger Windows-formatet (FAT32). Gjenopprett iPod-en i iTunes på denne PC-en: da får den FAT32 og slettes. Ingenting ble endret.",
    "linux": "RockWheel trenger Windows-formatet (FAT32), og på Linux kan denne appen ennå ikke endre formatet. Gjenopprett iPod-en i iTunes på en Windows-PC, eller endre formatet med RockWheel på en Mac. Ingenting ble endret."
   }
  },
  "erase_failed": {
   "head": "iPod-en kunne ikke slettes",
   "text": "Det nye formatet ble ikke lagret: iPod-en er som før, formatert for Mac, med musikken din. Koble den til på nytt og prøv igjen."
  },
  "erase_half": {
   "head": "iPod-en ble halvveis slettet",
   "text": "Disken har nå ingen av formatene hele. Gjenopprett den i Finder: Velg iPod-en og klikk på Gjenopprett iPod, så får den Apples programvare og Mac-formatet igjen. Kjør deretter RockWheel igjen. Hvis Finder ikke ser iPod-en, setter du den i diskmodus først: Hold inne Menu og Select til den starter på nytt, deretter Select og Play."
  },
  "format_failed": {
   "head": "iPod-en kunne ikke formateres",
   "text": "Den er slettet, og det nye musikkvolumet kunne ikke skrives. Gjenopprett den i Finder: Velg iPod-en og klikk på Gjenopprett iPod. Kjør deretter RockWheel igjen."
  },
  "erase_not_seen": {
   "head": "Macen har ikke sett det nye formatet på iPod-en",
   "text": "iPod-en er slettet og formatert for Windows, og Apples programvare starter fortsatt på den. Koble den fra, koble den til igjen og kjør RockWheel: Installasjonen fortsetter derfra. Når RockWheel er installert, synkroniserer du iPod-en med Finder for å få musikken tilbake."
  },
  "convert_refused": {
   "head": "RockWheel kan ikke bytte formatet på denne iPod-en",
   "text": "Disken er ikke inndelt slik RockWheel forventer for en iPod Video, photo eller classic, så ingenting ble slettet. Kopier rapporten til et issue."
  },
  "not_supported": {
   "head": "Denne iPod-en støttes ikke",
   "text": "RockWheel kjører på iPod Video (5. og 5,5. generasjon), iPod photo og iPod classic. Ingenting ble endret."
  },
  "not_supported_layout": {
   "head": "Denne iPod-en støttes ikke",
   "text": {
    "mac": "RockWheel kjører på iPod Video (5. og 5,5. generasjon) og iPod photo, og disken på denne iPod-en er ikke ordnet som deres. Hvis den er en av dem, gjenoppretter du den i Finder (det sletter den) og installerer deretter RockWheel. Ingenting ble endret.",
    "windows": "RockWheel kjører på iPod Video (5. og 5,5. generasjon) og iPod photo, og disken på denne iPod-en er ikke ordnet som deres. Hvis den er en av dem, gjenoppretter du den i iTunes eller Apple Devices (det sletter den) og installerer deretter RockWheel. Ingenting ble endret.",
    "linux": "RockWheel kjører på iPod Video (5. og 5,5. generasjon) og iPod photo, og disken til denne iPod-en er ikke ordnet som deres. Hvis det er en av dem, gjenopprett den i Finder på en Mac eller iTunes på en PC (det sletter den), og installer så RockWheel. Ingenting ble endret."
   }
  },
  "old_firmware": {
   "head": "Denne iPod-en trenger først Apples nyeste programvare",
   "text": {
    "mac": "Den har Apples programvare {has}, og RockWheel trenger {needs}. Velg iPod-en i Finder og klikk på Oppdater, ikke Gjenopprett: Oppdater beholder musikken din. Kjør deretter RockWheel igjen. Ingenting ble endret.",
    "windows": "Den har Apples programvare {has}, og RockWheel trenger {needs}. Velg iPod-en i iTunes og klikk på Oppdater, ikke Gjenopprett: Oppdater beholder musikken din. Kjør deretter RockWheel igjen. Ingenting ble endret.",
    "linux": "Den har Apples programvare {has}, og RockWheel trenger {needs}. Velg iPod-en i Finder på en Mac eller iTunes på en PC og klikk på Oppdater, ikke Gjenopprett: Oppdater beholder musikken din. Kjør deretter RockWheel igjen. Ingenting ble endret."
   },
   "classicWhy": "Oppdater den før RockWheel kommer på: en senere oppdatering fjerner oppstartslasteren til RockWheel."
  },
  "unreadable": {
   "head": "iPod-en kan ikke leses",
   "text": "Koble den til igjen, og trykk på Fortsett."
  },
  "not_allowed": {
   "head": "Passordet ble ikke godtatt",
   "text": {
    "mac": "Det trengs passordet til en administrator for å lese og klargjøre disken til iPod-en. Ingenting ble endret.",
    "windows": "Det trengs passordet til en administrator for å lese og klargjøre disken til iPod-en. Ingenting ble endret.",
    "linux": "Det trengs passordet til en administrator for å lese og klargjøre disken til iPod-en. Ingenting ble endret. Hvis du ikke har satt et passord for denne kontoen ennå, som på en ny Steam Deck, åpne Konsole og skriv passwd."
   }
  },
  "no_password": {
   "head": "Systemet kunne ikke be om passordet ditt",
   "text": "Å åpne disken til iPod-en krever passordet ditt. På en Steam Deck må du først angi et: åpne Konsole og skriv passwd. Prøv deretter igjen. Ingenting ble endret."
  },
  "no_udisks": {
   "head": "RockWheel trenger udisks2",
   "text": "Den finner og åpner iPod-en gjennom udisks2, som ikke kjører på denne datamaskinen. Installer systemets udisks2-pakke, eller installer RockWheel med skriptet i en terminal."
  },
  "no_bootloader_file": {
   "head": "Disse filene kan ikke klargjøre en ny iPod",
   "text": "En første installasjon trenger versjonens oppstartslaster for denne iPod-en. Velg en versjonsmappe, eller installer den nyeste versjonen. Ingenting ble endret."
  },
  "prepare_refused": {
   "head": "iPod-en kan ikke klargjøres",
   "text": "Fastvaren er ikke ordnet som forventet. Kopier rapporten til en feilrapport. Ingenting ble endret."
  },
  "restore_ipod": {
   "head": "RockWheel kan ikke installeres på fastvaren til denne iPod-en",
   "text": {
    "mac": "Fastvarepartisjonen er ordnet på en måte installasjonsprogrammet ikke trygt kan endre, så ingenting ble endret. Når du gjenoppretter iPod-en i Finder, blir den ordnet på nytt: Velg den og klikk på Gjenopprett iPod. Det sletter iPod-en og fjerner endringer andre apper har gjort i Apples programvare på den; synkroniser musikken din på nytt etterpå. Installer så RockWheel.",
    "windows": "Fastvarepartisjonen er ordnet på en måte installasjonsprogrammet ikke trygt kan endre, så ingenting ble endret. Når du gjenoppretter iPod-en i iTunes eller Apple Devices, blir den ordnet på nytt. Det sletter iPod-en og fjerner endringer andre apper har gjort i Apples programvare på den; synkroniser musikken din på nytt etterpå. Installer så RockWheel.",
    "linux": "Fastvarepartisjonen er ordnet på en måte installasjonsprogrammet ikke trygt kan endre, så ingenting ble endret. Gjenoppretting av iPod-en i Finder på en Mac eller iTunes på en PC ordner den på nytt. Det sletter iPod-en og fjerner endringer andre apper har gjort i Apples programvare på den; legg musikken tilbake etterpå. Installer deretter RockWheel."
   }
  },
  "cut_short": {
   "head": "Den siste installeringen ble avbrutt",
   "text": {
    "mac": "Denne datamaskinens kopi av det installeringen endret, er skadet eller mangler, så RockWheel kan verken fullføre eller angre den. Fastvaren på iPod-en kan være halvveis endret: Gjenopprett iPod-en i Finder (velg den og klikk på Gjenopprett iPod; det sletter den), og installer deretter RockWheel.",
    "windows": "Denne datamaskinens kopi av det installeringen endret, er skadet eller mangler, så RockWheel kan verken fullføre eller angre den. Fastvaren på iPod-en kan være halvveis endret: Gjenopprett iPod-en i iTunes eller Apple Devices (det sletter den), og installer deretter RockWheel.",
    "linux": "Denne datamaskinens kopi av det den installasjonen endret, er skadet eller mangler, så RockWheel kan verken fullføre eller angre den. Fastvaren på iPod-en kan være halvveis endret: gjenopprett iPod-en i Finder på en Mac eller iTunes på en PC (det sletter den), og installer så RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel kunne ikke ta vare på en sikkerhetskopi",
   "text": "Den tar først vare på en kopi av det den endrer, på denne datamaskinen, og det klarte den ikke. Ingenting ble endret."
  },
  "backup_room": {
   "head": "Det er ikke plass til sikkerhetskopien på denne datamaskinen",
   "text": "Før RockWheel endrer iPod-en, tar den vare på en kopi av det den endrer, på denne datamaskinen, og det krever {short_mb} MB ledig plass. Frigjør litt plass og trykk på Fortsett. Ingenting ble endret."
  },
  "unmount": {
   "head": "iPod-en er i bruk",
   "text": "{by, select, none {Lukk alle vinduer på iPod-en, og trykk på Fortsett. Ingenting ble endret.} other {{by} bruker iPod-en. Avslutt programmet, og trykk på Fortsett. Ingenting ble endret.}}"
  },
  "rolled_back": {
   "head": "iPod-en kunne ikke klargjøres",
   "text": "Det som ble skrevet, leste ikke likt tilbake, så RockWheel satte iPod-en tilbake slik den var. Koble den til igjen, og trykk på Fortsett for å prøve igjen."
  },
  "restore_failed": {
   "head": "iPod-en ble stående halvveis klargjort",
   "text": "RockWheel har tatt vare på det den endret, på denne datamaskinen. Koble til iPod-en igjen, og trykk på Fortsett: den fullfører eller angrer endringen først. Hvis iPod-en ikke starter i mellomtiden, virker diskmodusen fortsatt: hold inne midtknappen og Play mens den starter på nytt."
  },
  "backup_copy": {
   "head": "RockWheel kunne ikke ta vare på sikkerhetskopien sin",
   "text": "Sikkerhetskopien av iPod-en kunne ikke kopieres til appens egen mappe, så den ble liggende der rapporten sier. Kopier rapporten til en feilrapport."
  },
  "fda_refused": {
   "head": "macOS avviser fortsatt disken til iPod-en",
   "text": "Full disktilgang er slått på, og macOS lot likevel ikke RockWheel nå disken til iPod-en. Kopier rapporten til en feilrapport. Ingenting ble endret."
  },
  "prepare_failed": {
   "head": "iPod-en kunne ikke klargjøres",
   "text": "Ingenting er endret på iPod-en. Detaljer forteller hvorfor; trykk på Fortsett for å prøve igjen, og kopier rapporten hvis det skjer igjen."
  },
  "check_unknown": {
   "head": "Disken til iPod-en kunne ikke leses",
   "text": "Koble til iPod-en igjen, og trykk på Fortsett. Ingenting ble endret."
  },
  "check_failed": {
   "head": "iPod-en kunne ikke sjekkes",
   "text": "Koble til iPod-en igjen, og trykk på Fortsett. Ingenting ble endret."
  },
  "ipod_changed": {
   "head": "iPod-en er byttet",
   "text": "Koble bare til den iPod-en du begynte med, og prøv så igjen."
  },
  "write": {
   "head": "Kopieringen stoppet",
   "text": "Koble til iPod-en igjen, og trykk på Fortsett: oppdateringen fortsetter herfra. Inntil da starter iPod-en den forrige versjonen."
  },
  "full": {
   "head": "iPod-en er full",
   "text": "Frigjør litt plass, og trykk på Fortsett. Inntil da starter iPod-en den forrige versjonen."
  },
  "read": {
   "head": "Kopien kunne ikke leses tilbake",
   "text": "Koble til iPod-en igjen, og trykk på Fortsett for å sjekke den på nytt."
  },
  "remount": {
   "head": "Kopien kunne ikke sjekkes",
   "text": "{by, select, none {Lukk alle Finder-vinduer på iPod-en, og trykk på Fortsett.} other {{by} bruker iPod-en. Avslutt programmet, og trykk på Fortsett.}}",
   "lost": "Musikkvolumet på iPod-en ble ikke montert igjen etter at RockWheel avmonterte det for sjekken. Koble til iPod-en igjen, og trykk på Fortsett for å sjekke kopien på nytt.",
   "otherDisk": "Volumet på iPod-en kom tilbake på en disk som RockWheel ikke kan bekrefte at er denne iPod-en, så ingenting ble lest fra den. Koble bare til den iPod-en du begynte med, og trykk på Fortsett.",
   "busy": "Volumet på iPod-en forble i bruk, så det kunne ikke avmonteres for sjekken, og macOS sa ikke hva som brukte det. Avslutt alle programmer som kan bruke iPod-en, og trykk på Fortsett."
  },
  "mismatch": {
   "head": "Kopien stemte ikke, to ganger",
   "text": "En fil leste annerledes tilbake etter at den ble skrevet på nytt. iPod-en kan ha et diskproblem: kopier rapporten til en feilrapport, og trykk så på Fortsett for å prøve én gang til."
  },
  "generic": {
   "head": "Noe gikk galt",
   "text": "Kopier rapporten til en feilrapport."
  },
  "afterErase": "iPod-en er slettet og har nå Windows-formatet; Apples programvare starter fortsatt på den. Klikk på Fortsett for å installere RockWheel. Når den er installert, synkroniserer du iPod-en med Finder for å få musikken tilbake.",
  "erasedNote": "iPod-en er allerede slettet og har Windows-formatet: Når RockWheel er installert, synkroniserer du den med Finder for å få musikken tilbake.",
  "nothingChanged": "Ingenting ble endret.",
  "cancelledHead": "Passordvinduet ble avbrutt",
  "classic_erase_failed": {
   "head": "iPod-en kunne ikke slettes",
   "text": "Det nye formatet tok ikke: iPod-en er som før, med musikken din. Koble den til igjen og prøv på nytt."
  },
  "classic_unfinished": {
   "head": "Byttet av iPod-en til Windows-formatet ble ikke fullført",
   "text": "iPod-en er slettet. Koble den til igjen i Apples diskmodus og åpne RockWheel: den formaterer iPod-en én gang til. Ikke formater den i Windows."
  },
  "classic_damaged": {
   "head": "Disken på iPod-en kunne ikke settes tilbake slik den var",
   "text": "iPod-en er slettet. Gjenopprett den i Finder eller iTunes: det formaterer den på nytt, og en synkronisering henter musikken din tilbake. Kopier rapporten til et issue."
  },
  "classic_not_seen": {
   "head": "Datamaskinen har ikke sett det nye formatet på iPod-en",
   "text": "iPod-en er slettet og formatert for Windows. Koble den fra, koble den til igjen i Apples diskmodus og åpne RockWheel: den installerer derfra."
  },
  "remove_failed": {
   "head": "RockWheel kunne ikke fjernes",
   "text": "Ingenting ble endret. Detaljene sier hvorfor."
  },
  "remove_damaged": {
   "head": "Fastvarepartisjonen på iPod-en kan være skadet",
   "text": "Det som ble skrevet, leste ikke likt tilbake, og det gamle innholdet kunne ikke settes tilbake. Gjenopprett iPod-en i Finder eller iTunes: det sletter den, og en synkronisering henter musikken din tilbake. Kopier rapporten til et issue."
  },
  "remove_nothing": {
   "head": "Det er ingen oppstartslaster fra RockWheel på denne iPod-en",
   "text": "Den starter allerede Apples programvare. Ingenting ble endret."
  }
 },
 "stopped": {
  "head": "Stoppet",
  "text": "Oppdateringen er ikke fullført. Inntil den er det, starter iPod-en den forrige versjonen. Appen tilbyr å fullføre den neste gang.",
  "textEarly": "Ingenting er endret på iPod-en."
 },
 "copyReport": "Kopier rapport",
 "copied": "Kopiert",
 "continueButton": "Fortsett",
 "finishButton": "Fullfør oppdateringen",
 "back": "Tilbake",
 "details": "Detaljer",
 "fda": {
  "head": "Gi RockWheel tilgang til disken til iPod-en",
  "text": "macOS lot ikke RockWheel lese eller klargjøre disken til iPod-en, selv med passordet ditt. Den trenger full disktilgang én gang:",
  "steps": [
   "Åpne Systeminnstillinger › Personvern og sikkerhet › Full disktilgang.",
   "Slå på RockWheel. Hvis den ikke er i listen, legg den til med +: den ligger i Programmer.",
   "Hvis macOS ber om å avslutte RockWheel, la den gjøre det, og åpne den igjen.",
   "Trykk på Prøv igjen."
  ],
  "open": "Åpne Personvern og sikkerhet",
  "again": "Prøv igjen",
  "note": "RockWheel bruker den bare til disken til iPod-en. Du kan slå av tilgangen igjen etterpå."
 },
 "options": {
  "head": "Valg",
  "games": {
   "title": "Ekstraspill",
   "text": "Åtte spill fra Rockbox i Ekstra › Spill, holdt oppdatert med hver oppdatering.",
   "always": "{games} er alltid med.",
   "pendingOn": "Ekstraspillene legges til når du installerer eller oppdaterer.",
   "pendingOff": "Ekstraspillene fjernes når du installerer eller oppdaterer.",
   "pendingAdd": "{n, plural, one {{games} legges til når du installerer eller oppdaterer.} other {{games} legges til når du installerer eller oppdaterer.}}",
   "pendingDrop": "{n, plural, one {{games} fjernes når du installerer eller oppdaterer.} other {{games} fjernes når du installerer eller oppdaterer.}}",
   "noIpod": "Koble til iPod-en for å velge.",
   "noGames": "Den nyeste versjonen har ingen ekstraspill for denne iPod-en.",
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
    "jewels": "Juveler",
    "minesweeper": "Minesveiper",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Spillelistemapper",
   "text": {
    "mac": "Finder synkroniserer ikke spillelistemapper til denne iPod-en. Hent dem over fra Musikk, så vises de etter neste synkronisering.",
    "windows": "iTunes synkroniserer ikke spillelistemapper til denne iPod-en. Hent dem over fra iTunes, så vises de etter neste synkronisering."
   },
   "more": {
    "mac": "Når du endrer mappene, henter du dem over igjen. Bare navnene på mappene og hvilke spillelister som er i dem, går til iPod-en.",
    "windows": "Når du endrer mappene, henter du dem over igjen. Bare navnene på mappene og hvilke spillelister som er i dem, går til iPod-en."
   },
   "hint": {
    "mac": "macOS spør én gang om RockWheel kan lese spillelistene dine i Musikk.",
    "windows": "Dette krever iTunes fra Apples nettsted: den fra Microsoft Store kan ikke leses."
   },
   "go": {
    "mac": "Hent over fra Musikk",
    "windows": "Hent over fra iTunes"
   },
   "reading": {
    "mac": "Leser spillelistene dine i Musikk …",
    "windows": "Leser spillelistene dine i iTunes …"
   },
   "done": "{folders, plural, one {# mappe med {playlists, plural, one {# spilleliste} other {# spillelister}} i gikk til iPod-en. Den vises etter neste synkronisering.} other {# mapper med {playlists, plural, one {# spilleliste} other {# spillelister}} i gikk til iPod-en. De vises etter neste synkronisering.}}",
   "none": {
    "mac": "Musikk har ingen spillelistemapper, så ingenting ble skrevet: iPod-en beholder mappene den har. Hvis Musikk nettopp ble åpnet, vent til biblioteket er lastet inn, og prøv igjen.",
    "windows": "iTunes har ingen spillelistemapper, så ingenting ble skrevet: iPod-en beholder mappene den har. Hvis iTunes nettopp ble åpnet, vent til biblioteket er lastet inn, og prøv igjen."
   },
   "needsRockWheel": "Installer RockWheel først, for mappene legges i dens egen mappe på iPod-en.",
   "openAutomation": "Åpne Personvern og sikkerhet",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel har ikke lov til å lese Musikk. Slå på Musikk under RockWheel i Systeminnstillinger › Personvern og sikkerhet › Automatisering, og prøv igjen. Ingenting ble skrevet.",
     "windows": "iTunes avviste. Ingenting ble skrevet."
    },
    "no_answer": {
     "mac": "Musikk svarte ikke. Åpne Musikk, lukk alle vinduer den viser, og prøv igjen. Ingenting ble skrevet.",
     "windows": "iTunes svarte ikke. Åpne iTunes, lukk alle vinduer den viser, og prøv igjen. Ingenting ble skrevet."
    },
    "no_itunes": "iTunes kunne ikke nås. Installer iTunes fra Apples nettsted (den fra Microsoft Store kan ikke leses), åpne den én gang, og prøv igjen. Ingenting ble skrevet.",
    "unreadable": {
     "mac": "Svaret fra Musikk kunne ikke leses. Ingenting ble skrevet.",
     "windows": "Svaret fra iTunes kunne ikke leses. Ingenting ble skrevet."
    },
    "failed": {
     "mac": "Lesingen av spillelistene i Musikk mislyktes. Ingenting ble skrevet.",
     "windows": "Lesingen av spillelistene i iTunes mislyktes. Ingenting ble skrevet."
    },
    "no_rockwheel": "Installer RockWheel først: mappene legges i dens egen mappe på iPod-en. Ingenting ble skrevet.",
    "no_ipod": "Koble til iPod-en, og prøv igjen. Ingenting ble skrevet.",
    "more_than_one": "Mer enn én iPod er koblet til. La bare én være tilkoblet, og prøv igjen. Ingenting ble skrevet.",
    "mac_formatted": "Denne iPod-en trenger først Windows-formatet (FAT32). Ingenting ble skrevet.",
    "no_volume": "Musikkvolumet til iPod-en mangler. Vent litt, og prøv igjen. Ingenting ble skrevet.",
    "ipod_changed": "iPod-en ble byttet mens spillelistene ble lest. Koble den til igjen, og prøv igjen. Ingenting ble skrevet.",
    "write": "Mappene kunne ikke skrives til iPod-en. Koble den til igjen, og hent dem over på nytt.",
    "generic": "Noe gikk galt. Ingenting ble skrevet."
   }
  },
  "covers": {
   "title": "Omslag",
   "line": {
    "awaitingSync": "Omslagene er ikke synkronisert ennå. Synkroniser iPod-en.",
    "waiting": "{n, plural, one {# omslag er ikke synkronisert ennå. Synkroniser på nytt.} other {# omslag er ikke synkronisert ennå. Synkroniser på nytt.}}",
    "cantShow": "{n, plural, one {# omslag kan ikke vises på iPod-en. Klikk på knappen nedenfor for å lage en kopi den kan vise.} other {# omslag kan ikke vises på iPod-en. Klikk på knappen nedenfor for å lage kopier den kan vise.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# sang har ikke omslag i Musikk. Legg det til i Musikk, og synkroniser så.} other {# sanger har ikke omslag i Musikk. Legg det til i Musikk, og synkroniser så.}}",
     "windows": "{n, plural, one {# sang har ikke omslag i iTunes. Legg det til i iTunes, og synkroniser så.} other {# sanger har ikke omslag i iTunes. Legg det til i iTunes, og synkroniser så.}}",
     "linux": "{n, plural, one {# sang har ikke omslag i appen du synkroniserer med. Legg det til der, og synkroniser så.} other {# sanger har ikke omslag i appen du synkroniserer med. Legg det til der, og synkroniser så.}}"
    },
    "blurry": "Noen omslag ser uskarpe ut i hovedmenyen. Velg «Lag synkroniserte omslag på nytt» på iPod-en, og synkroniser så.",
    "allFine": "Alle omslag er på iPod-en."
   },
   "go": "Lag omslag for sanger lagt til manuelt",
   "goCount": "{n, plural, one {Lag omslag for # sang lagt til manuelt} other {Lag omslag for # sanger lagt til manuelt}}",
   "synced": "Synkroniserte sanger får omslagene sine fra datamaskinen din.",
   "allSynced": "Alle sangene på denne iPod-en er synkronisert. Omslagene deres kommer fra datamaskinen din."
  },
  "extcovers": {
   "hint": "Bildene hentes fra selve sangene, eller fra cover.jpg eller folder.jpg ved siden av dem.",
   "stop": "Stopp",
   "stopping": "Stopper …",
   "reading": "Leser sangene på iPod-en …",
   "readingCount": "Leser sangene på iPod-en … {done} av {total}",
   "making": "Lager omslag … {done} av {total}",
   "writing": "Skriver omslagene til iPod-en …",
   "done": "{n, plural, one {# omslag gikk til iPod-en.} other {# omslag gikk til iPod-en.}}",
   "leftOut": "{n, plural, one {# fikk ikke plass. iPod-en lager det selv hvis den kan.} other {# fikk ikke plass. iPod-en lager selv dem den kan.}}",
   "clashing": "{n, plural, one {# bilde er overlatt til iPod-en: det begynner og slutter som et annet, og iPod-en ville blandet dem.} other {# bilder er overlatt til iPod-en: hvert begynner og slutter som et annet, og iPod-en ville blandet dem.}}",
   "undecodable": "{n, plural, one {# bilde kunne ikke leses.} other {# bilder kunne ikke leses.}}",
   "eject": "Løs den ut, så vises de når den har oppdatert biblioteket sitt.",
   "noPictures": "Ingen av sangene lagt til manuelt har et bilde, verken i sangen eller ved siden av.",
   "allKnown": "iPod-en har allerede omslagene til alle sanger lagt til manuelt.",
   "knownRest": "Resten har iPod-en allerede.",
   "unreadable": "Bildene i disse sangene kunne ikke leses. Ingenting ble skrevet.",
   "noRoom": "Det er ikke plass på iPod-en til omslagene. Frigjør plass, og prøv igjen. Ingenting ble skrevet.",
   "stopped": "Stoppet. Ingenting ble skrevet.",
   "needsRockWheel": "Installer RockWheel først, for omslagene legges i dens egen mappe på iPod-en.",
   "errors": {
    "older": "Oppdater RockWheel først: versjonen på denne iPod-en tar ikke omslag fra datamaskinen. Ingenting ble skrevet.",
    "read": "Sangene på iPod-en kunne ikke leses. Koble den til igjen, og prøv igjen. Ingenting ble skrevet.",
    "not_allowed": "macOS lar ikke RockWheel lese iPod-en: tillat det i Systeminnstillinger › Personvern og sikkerhet › Filer og mapper › RockWheel › Flyttbare volumer. Ingenting ble skrevet.",
    "not_allowed_old": "macOS lar ikke RockWheel lese iPod-en: tillat det i Systemvalg › Sikkerhet og personvern › Personvern › Filer og mapper › RockWheel › Flyttbare volumer. Ingenting ble skrevet.",
    "write": "Omslagene kunne ikke skrives til iPod-en. Koble den til igjen, og prøv igjen."
   }
  },
  "damaged": {
   "title": "Skadde filer",
   "none": "iPod-en har ikke lagt merke til noen skadde filer.",
   "songs": "{n, plural, one {# sang er skadd.} other {# sanger er skadde.}}",
   "albums": "{n, plural, one {Omslagene til # album er skadde.} other {Omslagene til # album er skadde.}}",
   "both": "{songs, plural, one {# sang} other {# sanger}} og {albums, plural, one {omslagene til # album} other {omslagene til # album}} er skadde.",
   "pictures": "{n, plural, one {iPod-en kan ikke lese # bilde.} other {iPod-en kan ikke lese # bilder.}}",
   "review": "Gå gjennom …",
   "under": {
    "mac": "RockWheel finner skadde filer i loggene iPod-en skriver hver gang du kobler den til. Listen blir på denne Mac-en.",
    "windows": "RockWheel finner skadde filer i loggene iPod-en skriver hver gang du kobler den til. Listen blir på denne PC-en.",
    "linux": "RockWheel finner skadde filer i loggene iPod-en skriver hver gang du kobler den til. Listen blir på denne datamaskinen."
   }
  },
  "language": {
   "title": "Språk",
   "automatic": "Automatisk: {language}"
  }
 },
 "logs": {
  "head": "Send iPod-ens logger",
  "sub": "RockWheel legger disse filene fra iPod-en i én zip i mappen Nedlastinger. Zip-filen sender du selv, med e-post eller på GitHub.",
  "what": {
   "health": "feil, batteri, dvale og prosessorhastigheter",
   "crash": "krasj og frysninger",
   "accessory": "meldinger mellom iPod-en og en bil, dokk eller fjernkontroll",
   "drive": "diskens modell og funksjoner, uten serienummer",
   "older": "tidligere linjer i {name}"
  },
  "tooBig": "over 1 MB, utelatt",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "omtrent {size}",
  "hide": "Utelat sangnavn og stier",
  "named": "{n, plural, =0 {Ingen linje har navnet på en sang, et album eller en fil.} one {# linje har navnet på en sang, et album eller en fil. Navnet blir til <song 1>, <album 1> eller lignende.} other {# linjer har navn på sanger, album eller filer. Navnene blir til <song 1>, <album 1> og så videre.}}",
  "car": "Navn i meldingene mellom iPod-en og en bil utelates også.",
  "githubHides": "For GitHub utelates sangnavn og stier alltid.",
  "note": "Hva skjedde? (valgfritt)",
  "notePublic": "På GitHub er notatet ditt offentlig. Det blir sakens tittel og tekst.",
  "placeholder": "For eksempel: iPod-en frøs da jeg åpnet Cover Flow.",
  "preview": "Vis hva som sendes",
  "legend": "Uthevede ord står i stedet for navn. Resten er nøyaktig slik iPod-en skrev det.",
  "legendRaw": "Dette er nøyaktig slik iPod-en skrev det.",
  "ways": "En e-post går bare til RockWheels utvikler. En sak på GitHub og loggene i den kan alle lese.",
  "cancel": "Avbryt",
  "github": "Åpne sak på GitHub",
  "email": "Lag e-post",
  "done": "Ferdig",
  "reading": "Leser loggene på iPod-en …",
  "busy": "Vent til RockWheel er ferdig med iPod-en, og prøv igjen.",
  "readFailed": "Loggene kunne ikke leses fra iPod-en. Koble den til på nytt, og prøv igjen.",
  "none": "Denne iPod-en har ingen logger ennå.",
  "saveFailed": "Zip-filen kunne ikke lagres i mappen Nedlastinger.",
  "saved": "{hidden, select, yes {{zip} ligger i Nedlastinger, uten sangnavn og stier.} other {{zip} ligger i Nedlastinger, med loggene nøyaktig slik iPod-en skrev dem.}}",
  "mail": {
   "head": "E-posten din er klar",
   "composed": {
    "mac": "Mail har en ny melding til RockWheels utvikler, med zip-filen og notatet ditt. Sjekk meldingen, og klikk så på Send i Mail.",
    "windows": "E-postprogrammet ditt har en ny melding til RockWheels utvikler, med zip-filen og notatet ditt. Sjekk meldingen, og send den så."
   },
   "composedNote": "E-postprogrammet ditt har en ny melding til RockWheels utvikler, med notatet ditt. Sjekk meldingen, og send den så.",
   "ifMissing": "Hvis zip-filen ikke er i meldingen, drar du den inn fra mappen Nedlastinger.",
   "dragIn": "Dra zip-filen inn i meldingen fra mappen Nedlastinger.",
   "anyAccount": "Du kan også sende zip-filen fra hvilken som helst e-postkonto til {address}.",
   "noApp": "Ingen e-postprogrammer ble åpnet. Send zip-filen fra hvilken som helst e-postkonto til {address}."
  },
  "issue": {
   "head": "Gjør ferdig saken på GitHub",
   "opened": "En ny sak er åpen i nettleseren. Notatet ditt, iPod-ens modell og begge versjonene er allerede fylt inn.",
   "noBrowser": "Nettleseren ble ikke åpnet. Opprett en sak på {address}, og dra så zip-filen inn i teksten.",
   "steps": [
    "Logg på GitHub hvis det ber om det.",
    "Dra zip-filen fra mappen Nedlastinger inn i teksten i saken.",
    "Klikk på Create."
   ],
   "publicHead": "Saken er offentlig.",
   "public": "Alle kan lese den og loggene, så sangnavn og stier utelates alltid for GitHub."
  }
 },
 "report": {
  "head": "Skadde filer på iPod-en",
  "sub": "{since, select, none {Når du retter en fil, forsvinner den fra listen etter iPod-ens neste oppdatering av biblioteket.} other {Funnet av iPod-en siden {since}. Når du retter en fil, forsvinner den fra listen etter iPod-ens neste oppdatering av biblioteket.}}",
  "synced": "Synkronisert",
  "syncedSongs": "{n, plural, one {# synkronisert sang} other {# synkroniserte sanger}}",
  "how": "{how, select, before {stoppet før det kom lyd} after {stoppet etter at den begynte å spille} other {taggene kunne ikke leses}}",
  "now": "{now, select, gone {slettet siden} other {erstattet siden}}",
  "picture": "{p, select, folder {mappens bilde} other {bildet i sangen}}",
  "frozeFile": "En {format}-fil på {size}",
  "songs": "{n, plural, one {# sang} other {# sanger}}",
  "songsNamed": "{n, plural, one {# sang navngitt} other {# sanger navngitt}}",
  "allOf": "{n, plural, one {den eneste sangen der} other {alle # sangene der}}",
  "ofIts": "{n} av {total, plural, one {# sang} other {# sanger}} der",
  "more": {
   "songs": "{n, plural, one {Vis # sang til} other {Vis # sanger til}}",
   "files": "{n, plural, one {Vis # fil til} other {Vis # filer til}}",
   "albums": "{n, plural, one {Vis # album til} other {Vis # album til}}",
   "pictures": "{n, plural, one {Vis # bilde til} other {Vis # bilder til}}"
  },
  "named": {
   "plays": "{n, plural, one {iPod-en navngir bare noen få sanger om gangen, så # mislykket avspilling til har ikke navn.} other {iPod-en navngir bare noen få sanger om gangen, så # mislykkede avspillinger til har ikke navn.}}",
   "albums": "{total, plural, one {iPod-en navnga {n} av # album. Én gjenoppbygging retter det.} other {iPod-en navnga de første {n} av de # albumene. Én gjenoppbygging retter alle.}}",
   "some": "{total, plural, one {iPod-en navnga {n} av #. Den navngir bare noen få om gangen. Rett disse, og løs ut iPod-en. Koble den til igjen etter oppdateringen av biblioteket for å se de neste.} other {iPod-en navnga {n} av de #. Den navngir bare noen få om gangen. Rett disse, og løs ut iPod-en. Koble den til igjen etter oppdateringen av biblioteket for å se de neste.}}",
   "list": "{total, plural, one {Listen til iPod-en navngir {n} av #. Når du har rettet disse, viser neste oppdatering av biblioteket resten.} other {Listen til iPod-en navngir {n} av de #. Når du har rettet disse, viser neste oppdatering av biblioteket resten.}}"
  },
  "groups": {
   "left_out": {
    "title": "Sanger som holdes utenfor biblioteket",
    "text": "{n, plural, one {iPod-en kan ikke lese taggene og viser derfor ikke sangen i Musikk. Den ble kopiert til iPod-en uten synkronisering.} other {iPod-en kan ikke lese taggene og viser derfor ikke disse sangene i Musikk. De ble kopiert til iPod-en uten synkronisering.}}",
    "advice": "Legg en hel kopi i stedet, eller slett filen. iPod-en leser den igjen ved neste oppdatering av biblioteket."
   },
   "not_played": {
    "title": "Sanger som ikke ble spilt",
    "text": "{n, plural, one {iPod-en kunne ikke spille den på grunn av en feil i filen.} other {iPod-en kunne ikke spille dem på grunn av feil i filene.}}",
    "advice": {
     "mac": "{has, select, synced {Spill sangen i Musikk på denne Mac-en. Hvis den ikke spilles der heller, er selve sangen skadd, så erstatt den i Musikk og synkroniser. Hvis den spilles, sender du iPod-ens logger.} sideloaded {Legg en hel kopi i stedet, eller slett filen.} other {Spill en synkronisert sang i Musikk på denne Mac-en. Hvis den ikke spilles der heller, er selve sangen skadd, så erstatt den i Musikk og synkroniser. Hvis den spilles, sender du iPod-ens logger. Erstatt en fil som er lagt til manuelt, med en hel kopi, eller slett den.}}",
     "windows": "{has, select, synced {Spill sangen i iTunes på denne PC-en. Hvis den ikke spilles der heller, er selve sangen skadd, så erstatt den i iTunes og synkroniser. Hvis den spilles, sender du iPod-ens logger.} sideloaded {Legg en hel kopi i stedet, eller slett filen.} other {Spill en synkronisert sang i iTunes på denne PC-en. Hvis den ikke spilles der heller, er selve sangen skadd, så erstatt den i iTunes og synkroniser. Hvis den spilles, sender du iPod-ens logger. Erstatt en fil som er lagt til manuelt, med en hel kopi, eller slett den.}}",
     "linux": "{has, select, synced {Spill sangen i appen du synkroniserer med. Hvis den ikke spilles der heller, er selve sangen skadd, så erstatt den der og synkroniser. Hvis den spilles, sender du iPod-ens logger.} sideloaded {Legg en hel kopi i stedet, eller slett filen.} other {Spill en synkronisert sang i appen du synkroniserer med. Hvis den ikke spilles der heller, er selve sangen skadd, så erstatt den der og synkroniser. Hvis den spilles, sender du iPod-ens logger. Erstatt en fil som er lagt til manuelt, med en hel kopi, eller slett den.}}"
    }
   },
   "froze": {
    "title": "Filer iPod-en frøs på",
    "text": "{n, plural, one {iPod-en frøs eller startet på nytt mens den leste taggene i denne filen. Nå holder den filen utenfor biblioteket til filen endres.} other {iPod-en frøs eller startet på nytt mens den leste taggene i disse filene. Nå holder den dem utenfor biblioteket til de endres.}}",
    "advice": "Legg en hel kopi i stedet, eller slett filen."
   },
   "noise": {
    "title": "Album med skadde synkroniserte omslag",
    "text": "{n, plural, one {Noen av omslagene som er synkronisert til iPod-en for dette albumet, er skadde. iPod-en viser en annen hel kopi av et omslag hvis den har en, og ellers ikke noe omslag.} other {Noen av omslagene som er synkronisert til iPod-en for disse albumene, er skadde. iPod-en viser en annen hel kopi av et omslag hvis den har en, og ellers ikke noe omslag.}}",
    "advice": "Velg «Lag synkroniserte omslag på nytt» på iPod-en, og synkroniser så. Den synkroniseringen kopierer hvert omslag på nytt og kan ta en stund."
   },
   "cant_show": {
    "title": "Omslag iPod-en ikke kan vise",
    "text": "{n, plural, one {Denne sangen som er lagt til manuelt, har bildet som PNG eller progressiv JPEG, og det kan ikke iPod-en vise.} other {Disse sangene som er lagt til manuelt, har bildene som PNG eller progressiv JPEG, og det kan ikke iPod-en vise.}}",
    "advice": "RockWheel kan lage kopier som iPod-en kan vise."
   },
   "pictures": {
    "title": "Bilder iPod-en ikke kan lese",
    "text": "{n, plural, one {Dette bildet til en sang som er lagt til manuelt, er skadd eller i et format iPod-en ikke leser.} other {Disse bildene til sanger som er lagt til manuelt, er skadde eller i et format iPod-en ikke leser.}}",
    "advice": "Åpne bildet i et bilderedigeringsprogram, og lagre det på nytt som JPEG."
   }
  },
  "unplugged": "{n, plural, one {iPod-en ble koblet fra én gang uten å bli løst ut etter at datamaskinen hadde skrevet til den. Løs den ut før du kobler den fra, for en fil som fortsatt skrives, kan bli skadd.} other {iPod-en ble koblet fra # ganger uten å bli løst ut etter at datamaskinen hadde skrevet til den. Løs den ut før du kobler den fra, for en fil som fortsatt skrives, kan bli skadd.}}",
  "limits": "Denne listen har bare det iPod-en har lagt merke til. En MP3 spiller videre forbi et skadd parti, og andre skadde sanger finner iPod-en først når den spiller dem."
 },
 "lastfm": {
  "send": "Send avspillingene mine til Last.fm",
  "text": {
   "mac": "Når du kobler til en iPod med RockWheel, går sangene den har spilt, til Last.fm-kontoen din. Mens dette er på, viser RockWheel et symbol i menylinjen.",
   "windows": "Når du kobler til en iPod med RockWheel, går sangene den har spilt, til Last.fm-kontoen din. Mens dette er på, viser RockWheel et ikon i systemstatusfeltet."
  },
  "signingIn": "Tillat RockWheel på Last.fm-siden i nettleseren, og kom så tilbake hit.",
  "openPage": "Åpne siden igjen",
  "cancel": "Avbryt",
  "signInFailed": "Påloggingen lyktes ikke: {error}",
  "failed": "Sendingen lyktes ikke: {error}",
  "loginFailed": "Start ved pålogging kunne ikke endres: {error}",
  "moveFirst": "Flytt RockWheel til Programmer-mappen først: Last.fm-hjelperen starter ved pålogging fra der RockWheel ligger.",
  "move": "Flytt til Programmer",
  "moveFailed": "RockWheel kunne ikke flyttes: {error}",
  "moveDenied": "macOS lot ikke RockWheel endre kopien i Programmer-mappen. Dra RockWheel dit selv, eller tillat det i Systeminnstillinger › Personvern og sikkerhet › Appadministrasjon, og prøv igjen.",
  "moveNotYours": "Kopien av RockWheel i Programmer-mappen tilhører en annen bruker eller macOS, så denne kan ikke erstatte den. Dra RockWheel dit selv: Finder spør om passordet ditt.",
  "logKept": "iPodens logg kunne ikke tømmes, så avspillingene sjekkes på nytt neste gang; ingenting sendes to ganger.",
  "signedIn": "Logget på som {name}",
  "signOut": "Logg av Last.fm",
  "atLogin": "Start ved pålogging",
  "notify": "Gi beskjed etter hver sending",
  "notifyOff": "Varslinger fra RockWheel Last.fm er slått av i Systeminnstillinger",
  "notifyOffOld": "Varslinger fra RockWheel Last.fm er slått av i Systemvalg",
  "notifyOpen": "Åpne varslingsinnstillinger",
  "notifyOpenOld": "Åpne varslingsvalg",
  "stopped": "Sendingen er stoppet: ingenting sendes før du starter den her eller logger på igjen.",
  "start": "Start",
  "signInAgain": "Logg på igjen",
  "waitingPlays": "{n, plural, one {# avspilling venter på neste sending.} other {# avspillinger venter på neste sending.}}",
  "tooOld": "{n, plural, one {# avspilling var eldre enn to uker, og det tar ikke Last.fm imot.} other {# avspillinger var eldre enn to uker, og det tar ikke Last.fm imot.}}",
  "ahead": "{n, plural, one {# avspilling er datert mer enn ett døgn etter klokken på denne datamaskinen: klokken på iPoden gikk nok feil.} other {# avspillinger er datert mer enn ett døgn etter klokken på denne datamaskinen: klokken på iPoden gikk nok feil.}}",
  "review": "Se dem…",
  "aheadSheet": {
   "head": "Avspillinger datert i fremtiden",
   "text": "Klokken på denne datamaskinen viser {now} ({zone}). iPoden registrerte disse avspillingene mer enn ett døgn senere, så Last.fm ville ikke ta imot dem: de venter i iPodens logg.",
   "logged": "Registrert",
   "song": "Sang",
   "setAside": "Legg dem til side",
   "keep": "La dem vente",
   "note": "Det som legges til side, sendes ikke, og en kopi blir på denne datamaskinen. Still så klokken på iPoden.",
   "needsIpod": "Koble til iPoden for å legge dem til side."
  },
  "agent": {
   "waiting": "Venter på en iPod",
   "sending": "Sender avspillinger til Last.fm …",
   "sent": "{n, plural, one {Sendte # avspilling, {when}} other {Sendte # avspillinger, {when}}}",
   "nothing": "Ingenting nytt å sende, {when}",
   "allSent": "Ingen nye avspillinger: alt er allerede sendt (sjekket {when})",
   "when": "{day, select, today {i dag kl. {time}} yesterday {i går kl. {time}} other {{date} kl. {time}}}",
   "notSignedIn": "Logg på Last.fm i RockWheel",
   "signInAgain": "Last.fm ber deg logge på igjen",
   "network": "Får ikke kontakt med Last.fm: prøver igjen senere",
   "dailyLimit": "Last.fms daglige grense er nådd: resten går i morgen",
   "noApi": "Denne versjonen kan ikke sende til Last.fm",
   "failed": "Sendingen lyktes ikke: se RockWheel",
   "sendNow": "Send nå",
   "open": "Åpne RockWheel …",
   "atLogin": "Start ved pålogging",
   "quit": "Avslutt",
   "notifySent": "{n, plural, one {Sendte # avspilling til Last.fm} other {Sendte # avspillinger til Last.fm}}",
   "notifySignIn": "Last.fm ber deg logge på igjen: åpne RockWheel",
   "notifyAllSent": "Ingen nye avspillinger: alt er allerede sendt til Last.fm",
   "busy": "RockWheel arbeider med iPoden: prøv igjen om et minutt",
   "noIpod": "Ingen iPod med RockWheel er koblet til",
   "unreadable": "iPodens logg kunne ikke leses: prøv igjen om et øyeblikk",
   "notAllowed": "macOS lar ikke RockWheel Last.fm lese iPod-en: tillat det i Systeminnstillinger › Personvern og sikkerhet › Filer og mapper › RockWheel Last.fm › Flyttbare volumer",
   "notAllowedOld": "macOS lar ikke RockWheel Last.fm lese iPod-en: tillat det i Systemvalg › Sikkerhet og personvern › Personvern › Filer og mapper › RockWheel Last.fm › Flyttbare volumer"
  }
 },
 "listenbrainz": {
  "send": "Send avspillingene mine til ListenBrainz",
  "text": {
   "mac": "Når du kobler til en iPod med RockWheel, går sangene den har spilt, til ListenBrainz-kontoen din. Mens dette er på, viser RockWheel et symbol i menylinjen.",
   "windows": "Når du kobler til en iPod med RockWheel, går sangene den har spilt, til ListenBrainz-kontoen din. Mens dette er på, viser RockWheel et ikon i systemstatusfeltet.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Sjekker …",
  "cancel": "Avbryt",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Påloggingen lyktes ikke: {error}",
  "failed": "Sendingen lyktes ikke: {error}",
  "signedIn": "Logget på som {name}",
  "signedInAt": "Logget på som {name} ({by})",
  "signOut": "Logg av ListenBrainz",
  "sendNow": "Send nå",
  "sending": "Sender avspillinger til ListenBrainz …",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "RockWheel-appen {version} er kommet",
  "button": "Oppdater",
  "downloading": "Laster ned oppdateringen … {pct} %",
  "installing": "Installerer oppdateringen …",
  "failed": "Oppdateringen ble ikke installert. RockWheel er som før.",
  "busy": "Gjør ferdig det som pågår, og trykk så på Oppdater.",
  "moveFirst": "Flytt RockWheel til Programmer-mappen først: Der den ligger nå, kan den ikke oppdatere seg selv."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Appversjon {version}",
  "line": "{version} · {system}",
  "licence": "Fri programvare: du kan dele og endre den under GNU General Public License, versjon 3 eller senere. Kildekoden er under GPL versjon 2 eller senere; appen er bygget med vindusbiblioteket til Tauri, som er under Apache License 2.0, så appen som helhet er under versjon 3 eller senere.",
  "network": "Når den åpnes, spør den GitHub om den nyeste RockWheel-versjonen og om den nyeste versjonen av denne appen. Den laster bare ned filene til den versjonen, og en ny versjon av appen når du velger Oppdater. RockWheel sender ikke selv noe om deg, denne datamaskinen eller iPod-en. Når du velger «Send logger», lagrer den iPod-ens logger som en zip i Nedlastinger og åpner en e-post eller en sak på GitHub med notatet ditt, iPod-ens modell, versjonene av RockWheel på iPod-en og av denne appen og operativsystemet til denne datamaskinen. Du sender det selv. Med «Send avspillingene mine til Last.fm» på går sangene iPoden din har spilt, til Last.fm-kontoen din.",
  "close": "Lukk"
 },
 "system": {
  "prompt_check": "RockWheel vil lese disken til iPod-en din for å se hvilken fastvare den starter.",
  "prompt_install": "RockWheel vil sjekke disken til iPod-en din og gjøre den klar til å starte RockWheel.",
  "prompt_prepare": "RockWheel vil gjøre disken til iPod-en din klar til å starte RockWheel.",
  "prompt_convert": "RockWheel vil slette disken på iPod-en din, formatere den for Windows og gjøre den klar til å starte RockWheel.",
  "prompt_admin_read": "RockWheel vil lese disken til iPod-en din direkte.",
  "prompt_admin_prepare": "RockWheel vil gjøre disken til iPod-en din klar til å starte RockWheel.",
  "prompt_admin_convert": "RockWheel vil slette disken på iPod-en din og formatere den for Windows.",
  "picker_title": "Velg en versjonsmappe for RockWheel, eller en byggemappe med rockbox.zip",
  "aside_title": "Vil du gi mappen .rockbox nytt navn?",
  "aside_text": "Mappen .rockbox på denne iPod-en tilhører ikke RockWheel. Den får navnet .rockbox-old- etterfulgt av dagens dato og blir liggende på iPod-en. Innstillingene og databasen i den blir ikke med over til RockWheel.",
  "aside_rename": "Gi nytt navn og installer",
  "aside_cancel": "Avbryt",
  "plist_apple_events": "RockWheel leser spillelistemappene dine fra Musikk for å vise dem på iPod-en din.",
  "plist_removable_volumes": "RockWheel leser hvilken versjon av fastvaren som er på iPod-en din.",
  "menu_about": "Om RockWheel",
  "menu_services": "Tjenester",
  "menu_hide": "Skjul RockWheel",
  "menu_hide_others": "Skjul andre",
  "menu_show_all": "Vis alle",
  "menu_quit": "Avslutt RockWheel",
  "menu_file": "Arkiv",
  "menu_close_window": "Lukk vindu",
  "menu_edit": "Rediger",
  "menu_undo": "Angre",
  "menu_redo": "Gjør om",
  "menu_cut": "Klipp ut",
  "menu_copy": "Kopier",
  "menu_paste": "Lim inn",
  "menu_select_all": "Marker alt",
  "menu_view": "Vis",
  "menu_fullscreen": "Gå til fullskjerm",
  "menu_window": "Vindu",
  "menu_minimize": "Minimer",
  "menu_zoom": "Zoom",
  "menu_help": "Hjelp",
  "menu_send_logs": "Send iPod-logger …",
  "prompt_remove": "RockWheel vil fjerne oppstartslasteren sin fra disken på iPod-en din."
 },
 "eject": {
  "button": "Mat ut iPod",
  "label": "Mat ut iPod-en",
  "ejecting": {
   "mac": "Mater ut…",
   "windows": "Fjerner trygt…"
  },
  "head": {
   "mac": "iPod-en er matet ut",
   "windows": "iPod-en er trygt fjernet"
  },
  "text": "Du kan koble den fra nå. RockWheel oppdaterer biblioteket sitt når den starter, mens fremdriftslinjen går.",
  "textPlain": "Du kan koble den fra nå.",
  "busy": {
   "mac": "{pid, select, none {{by} bruker iPod-en, så den ble ikke matet ut. Avslutt programmet, eller vent litt, og prøv igjen.} other {{by} (PID {pid}) bruker iPod-en, så den ble ikke matet ut. Avslutt programmet, eller vent litt, og prøv igjen.}}",
   "windows": "{pid, select, none {{by} bruker iPod-en, så den ble ikke fjernet trygt. Avslutt programmet, eller vent litt, og prøv igjen.} other {{by} (PID {pid}) bruker iPod-en, så den ble ikke fjernet trygt. Avslutt programmet, eller vent litt, og prøv igjen.}}"
  },
  "busyUnknown": {
   "mac": "Noe bruker iPod-en, så den ble ikke matet ut. Lukk alle vinduer på iPod-en, vent litt, og prøv igjen.",
   "windows": "Noe bruker iPod-en, så den ble ikke fjernet trygt. Lukk alle vinduer på iPod-en, vent litt, og prøv igjen."
  },
  "failed": {
   "mac": "iPod-en kunne ikke mates ut: {error}",
   "windows": "iPod-en kunne ikke fjernes trygt: {error}"
  }
 },
 "digitGroup": "1 234 12 345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel trenger Windows-formatet (FAT32). Byttet sletter alt på iPod-en; når RockWheel er installert, henter en synkronisering med iTunes musikken din tilbake.",
  "linux": "RockWheel trenger Windows-formatet (FAT32). Byttet sletter alt på iPod-en; når RockWheel er installert, henter en synkronisering med Finder på en Mac eller iTunes på en PC musikken din tilbake."
 },
 "misplacedHead": "Musikkvolumet på denne iPod-en ligger ikke der iPod classic trenger det",
 "misplacedText": "RockWheel starter bare fra stedet der Apple legger volumet. Å formatere det på nytt der sletter alt på iPod-en.",
 "diskModeHead": "Start iPod-en i Apples diskmodus først",
 "diskModeText": "Slå av iPod-en (hold inne Play). Slå den på, og hold straks inne midtknappen og Play til skjermen for diskmodus vises. Koble den så til.",
 "unfinishedHead": "Byttet av iPod-en til Windows-formatet ble ikke fullført",
 "unfinishedText": "RockWheel kan gjøre det på nytt; det sletter iPod-en. Ikke formater den i Windows.",
 "versionAsk": {
  "head": "RockWheel kunne ikke lese hvilken Apple-programvare denne iPod-en har",
  "text": "Åpne Innstillinger › Om på iPod-en. Linjen Versjon må vise {needs}.",
  "yes": "Det står {needs}"
 },
 "bootloaderReplace": "Oppstartslasteren til RockWheel erstatter den til Rockbox: den starter stille, og Hold starter Apples programvare.",
 "bootloaderReplaceLater": "Oppstartslasteren til Rockbox blir værende, hvis iPod-en har den, til du velger «Installer oppstartslasteren på nytt …» etter at filene er kopiert. RockWheels starter stille, og Hold starter Apples programvare.",
 "reinstall": {
  "button": "Installer oppstartslasteren på nytt …"
 },
 "remove": {
  "button": "Fjern RockWheel …",
  "head": "Fjerne RockWheel fra denne iPod-en?",
  "text": {
   "mac": "iPod-en starter Apples programvare igjen. Musikken din blir. Mappen til RockWheel blir også: slett den i Finder hvis du vil.",
   "windows": "iPod-en starter Apples programvare igjen. Musikken din blir. Mappen til RockWheel blir også: slett den i Filutforsker hvis du vil.",
   "linux": "iPod-en starter Apples programvare igjen. Musikken din blir. Mappen til RockWheel blir også: slett den i filbehandleren din hvis du vil."
  },
  "go": "Fjern",
  "done": "RockWheel er fjernet",
  "doneText": "Fra nå av starter iPod-en Apples programvare. Musikken din er der fortsatt."
 },
 "dfu": {
  "head": "Sett iPod-en i oppdateringsmodus",
  "why": "Oppstartslasteren til RockWheel går inn i iPod-ens eget minne, ved siden av Apples programvare.",
  "whyRemove": "Oppstartslasteren til RockWheel tas ut av iPod-ens eget minne, og Apples programvare starter som før.",
  "steps": [
   "La iPod-en være tilkoblet.",
   "Slå Hold-bryteren på og av igjen.",
   "Hold inne Menu og midtknappen. Etter omtrent 6 sekunder starter iPod-en på nytt.",
   "Fortsett å holde i omtrent 8 sekunder til, til skjermen forblir svart. Slipp så."
  ],
  "waiting": "Venter på iPod-en i oppdateringsmodus …",
  "release": "Slipp knappene.",
  "sending": "Sender oppstartslasteren til RockWheel",
  "sendingRemove": "Fjerner oppstartslasteren til RockWheel",
  "listen": "Du hører et kort, høyt pip, så to pip, lavt og høyt, og iPod-en starter på nytt.",
  "restarting": "iPod-en starter på nytt",
  "done": "Oppstartslasteren til RockWheel er installert",
  "linuxAsk": "Systemet ber om passordet ditt én gang, slik at RockWheel kan bruke oppdateringsmodusen til iPod-en til denne datamaskinen starter på nytt.",
  "refused": "iPod-en tok ikke imot oppstartslasteren og starter som før. Hørte du én lav tone eller to?",
  "oneTone": "Én tone",
  "twoTones": "To toner",
  "refusedOne": "Ingenting ble endret. Hold inne Menu og midtknappen til iPod-en starter på nytt, og prøv så igjen.",
  "refusedTwo": "Det er ikke plass til den i iPod-ens minne. Send loggene; ingenting ble endret.",
  "outcomes": {
   "taken_over": {
    "mac": "Macen din tok over iPod-en først. Et øyeblikk etter at en iPod går i oppdateringsmodus, laster macOS Apples gjenoppretting inn i den, og da kan ikke RockWheel bruke den. Ingenting ble endret. Hold inne Menu og midtknappen til iPod-en starter på nytt, og prøv så igjen.",
    "windows": "PC-en din tok over iPod-en først. Et øyeblikk etter at en iPod går i oppdateringsmodus, laster Windows Apples gjenoppretting inn i den, og da kan ikke RockWheel bruke den. Ingenting ble endret. Hold inne Menu og midtknappen til iPod-en starter på nytt, og prøv så igjen."
   },
   "not_sent": "Oppstartslasteren nådde ikke fram til iPod-en. Ingenting ble endret. Hold inne Menu og midtknappen til iPod-en starter på nytt, og prøv så igjen.",
   "damaged": "Oppstartsminnet til iPod-en kan være skadet. Gjenopprett den i Finder eller iTunes: det sletter den. Musikken din kommer tilbake med en synkronisering.",
   "no_return": "iPod-en har ikke kommet tilbake. Viser skjermen RockWheel, er oppstartslasteren installert: velg Synkroniser på den, eller sett Innstillinger › Tilkoblinger › USB til Synkroniser.",
   "no_device": "iPod-en dukket ikke opp i oppdateringsmodus. Prøv trinnene på nytt.",
   "driver_missing": "Windows har ingen driver for oppdateringsmodusen til iPod-en. Installer iTunes fra Apples nettsted, og prøv så igjen.",
   "permission": "RockWheel fikk ikke bruke oppdateringsmodusen til iPod-en.",
   "several_devices": "Mer enn én enhet er i oppdateringsmodus. La bare denne iPod-en være tilkoblet, og prøv så igjen.",
   "other_ipod": "En annen iPod var tilkoblet, så ingenting ble sendt. La bare denne iPod-en være tilkoblet, og prøv så igjen.",
   "wrong_image": "Oppstartslasteren i disse filene er ikke en som denne RockWheel sender. Ingenting ble endret."
  }
 }
});
