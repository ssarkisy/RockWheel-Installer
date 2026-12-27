// RockWheel's window in da: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("da", {
 "checkButton": "Tjek iPod",
 "checking": "Tjekker…",
 "fromFolder": "Installer fra en mappe…",
 "footChecks": "Søger efter nye versioner, når den åbnes",
 "about": "Om",
 "sendLogs": "Send logfiler…",
 "showIn": {
  "mac": "Vis i Finder",
  "windows": "Vis i Stifinder",
  "linux": "Vis i mappen"
 },
 "download": "Hentning på {mb} MB",
 "searching": "Leder efter din iPod…",
 "connectHead": "Tilslut din iPod",
 "connectText": {
  "mac": "Tilslut den med dens kabel. Med den originale firmware bør den dukke op i Finder; hvis ikke, så slå først brug som disk til for den i Finder.",
  "windows": "Tilslut den med dens kabel. Med den originale firmware bør den dukke op i Stifinder; hvis ikke, så slå først \"Aktiver brug som disk\" til for den i iTunes.",
  "linux": "Tilslut den med dens kabel. Med den oprindelige firmware bør den vises i filhåndteringen; gør den ikke det, så slå først brug som disk til for den i Finder på en Mac eller iTunes på en pc."
 },
 "moreHead": "Der er tilsluttet mere end én iPod",
 "moreText": "{n, plural, one {Der er tilsluttet # iPod. Lad kun den sidde, som du vil installere på.} other {Der er tilsluttet # iPods. Lad kun den sidde, som du vil installere på.}}",
 "macHead": {
  "mac": "Denne iPod er formateret til Mac",
  "windows": "Denne iPod er ikke formateret til Windows"
 },
 "macText": {
  "mac": "RockWheel skal bruge Windows-formatet (FAT32). Skiftet sletter alt på iPod'en; når RockWheel er installeret, får du din musik tilbage med en synkronisering i Finder.",
  "windows": "RockWheel skal bruge Windows-formatet (FAT32). Gendan iPod'en i iTunes på denne pc: så bliver den formateret med FAT32 og slettet. Synkroniser den først, og installer derefter RockWheel.",
  "linux": "RockWheel skal bruge Windows-formatet (FAT32), og på Linux kan denne app endnu ikke ændre formatet. Gendan iPod'en i iTunes på en Windows-pc (det formaterer den som FAT32 og sletter den), eller skift format med RockWheel på en Mac. Installer derefter RockWheel."
 },
 "eraseHint": "Intet slettes, før du skriver ERASE på næste skærm.",
 "erase": {
  "head": "Vil du slette denne iPod til RockWheel?",
  "text": "{name, select, none {Når iPod'en skifter til Windows-formatet (FAT32), slettes alt på den: musik, fotos, podcasts og alle filer, du gemmer på den.} other {Når ”{name}” skifter til Windows-formatet (FAT32), slettes alt på den: musik, fotos, podcasts og alle filer, du gemmer på den.}}",
  "steps": {
   "mac": [
    "Synkroniser den med Finder først: Kun sådan når afspilninger og vurderinger siden sidste synkronisering din Mac.",
    "Når RockWheel er installeret, skal du synkronisere den igen: Din musik kommer tilbage fra din Mac. Fotos og filer, der kun ligger på iPod'en, gør ikke."
   ],
   "windows": [
    "Synkroniser den først med iTunes: afspilninger og bedømmelser siden sidste synkronisering når kun din pc på den måde.",
    "Når RockWheel er installeret, så synkroniser den igen: din musik kommer tilbage fra din pc. Fotos og filer, der kun ligger på iPod'en, gør ikke."
   ],
   "linux": [
    "Synkroniser den først med Finder eller iTunes på den computer, den synkroniserer med: afspilninger og bedømmelser siden sidste synkronisering når kun den computer på den måde.",
    "Når RockWheel er installeret, så synkroniser den der igen: din musik kommer tilbage. Fotos og filer, der kun ligger på iPod'en, gør ikke."
   ]
  },
  "stays": "{model, select, photo {Apples software bliver på din iPod photo ved siden af RockWheel.} classic {Apples software bliver på din iPod classic ved siden af RockWheel.} other {Apples software bliver på din iPod Video ved siden af RockWheel.}}",
  "label": "Skriv ERASE for at bekræfte",
  "note": {
   "mac": "macOS beder om din adgangskode, før noget slettes. Lad iPod'en være tilsluttet, indtil RockWheel siger, at den er færdig.",
   "windows": "Windows beder om din tilladelse, før noget slettes. Lad iPod'en være tilsluttet, indtil RockWheel siger, at den er færdig.",
   "linux": "Systemet beder om din adgangskode, før noget slettes. Lad iPod'en være tilsluttet, indtil RockWheel siger, at den er færdig."
  },
  "cancel": "Annuller",
  "button": "Slet og installer"
 },
 "noVolumeHead": "iPod'ens musikenhed mangler",
 "noVolumeText": {
  "mac": "Mac'en ser iPod'en, men har ikke monteret dens musikenhed. Vent et øjeblik, eller tag den ud og tilslut den igen. Hvis den stadig ikke vises, f.eks. efter en sletning, der ikke blev færdig, så gendan iPod'en i Finder: Vælg den, og klik på Gendan iPod.",
  "windows": "Windows ser iPod'en, men har ikke givet den et drevbogstav. Måske er den formateret til Mac: \"Tjek iPod\" vil vise det.",
  "linux": "Linux ser iPod'en, men har ikke monteret dens musikenhed. Åbn iPod'en i filhåndteringen, eller tag den ud og tilslut den igen."
 },
 "cantReadText": {
  "mac": "RockWheel fik ikke lov til at læse iPod'en. Giv lov i Systemindstillinger › Anonymitet og sikkerhed › Arkiver og mapper › Flytbare enheder.",
  "windows": "RockWheel kunne ikke læse iPod'ens drev.",
  "linux": "RockWheel kunne ikke læse iPod'ens drev."
 },
 "classicRemountText": {
  "mac": "iPod'ens musikenhed er monteret, så RockWheel ikke kan bruge den. RockWheel monterer den igen, når du starter.",
  "windows": "iPod'ens musikenhed er monteret, så RockWheel ikke kan bruge den. RockWheel monterer den igen, når du starter.",
  "linux": "iPod'ens musikenhed er monteret, så RockWheel ikke kan bruge den. RockWheel monterer den igen, når du starter, og Linux kan bede om din adgangskode."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} ledig}}",
 "gb": "{n} GB",
 "noDevice": "Ingen iPod",
 "onYourIpod": "På din iPod",
 "latest": "Nyeste",
 "available": "Tilgængelig",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Kun original firmware",
 "kindDev": "Udviklerversion",
 "kindUnfinished": "Opdatering ikke færdig",
 "kindOther": "Firmware til en anden afspiller ({target})",
 "noRockWheel": "Ingen",
 "versionUnknown": "Ukendt",
 "latestUnknown": "—",
 "latestOffline": "Kunne ikke tjekke",
 "latestChecking": "Tjekker…",
 "noRelease": {
  "offline": "Denne computer er offline, så RockWheel kan ikke hentes. Tjek internetforbindelsen, og prøv igen.",
  "unreachable": "GitHub kunne ikke nås, så RockWheel kan ikke hentes. Tjek internetforbindelsen, og prøv igen.",
  "answered": "GitHub svarede med en fejl (HTTP {status}), så RockWheel kan ikke hentes. Prøv igen senere."
 },
 "offers": {
  "install": "RockWheel {to} kan installeres. Din musik bliver på iPod'en. Det gør den originale firmware også.",
  "rockbox": "Rockbox. Dens indstillinger ville blive gemt i en mappe ved navn .rockbox-old.",
  "update": "Opdatering {from} → {to} tilgængelig. Dine indstillinger, dit bibliotek og dine afspilningstal forbliver, som de er.",
  "up_to_date": "iPod'en har den nyeste version, {version}.",
  "newer": "{version} er nyere end den nyeste udgivne version, {latest}.",
  "development_build": "En udviklerversion: der tilbydes ingen version til den af sig selv.",
  "unknown_version": "RockWheel, men dens version kan ikke læses.",
  "no_release": "",
  "not_supported": "Denne iPod understøttes ikke: RockWheel kører på iPod Video (5. og 5.5. generation) og iPod photo.",
  "no_build": "Den nyeste version, {version}, har ikke RockWheel til denne iPod.",
  "finish": "Opdateringen til {to} blev ikke færdig. Indtil den gør, starter iPod'en sin tidligere version."
 },
 "go": {
  "install": "Installer RockWheel {to}",
  "update": "Opdater til {to}",
  "reinstall": "Geninstaller {version}",
  "finish": "Færdiggør opdateringen til {to}",
  "erase": "Slet og installer RockWheel…",
  "remount": "Monter igen og fortsæt"
 },
 "passwordNote": {
  "mac": "macOS beder om din adgangskode for at læse iPod'ens disk. \"Tjek iPod\" skriver intet.",
  "windows": "Windows beder om din tilladelse for at læse iPod'ens disk. \"Tjek iPod\" skriver intet.",
  "linux": "Systemet beder om din adgangskode for at åbne iPod'ens disk. \"Tjek iPod\" skriver intet."
 },
 "goNote": {
  "mac": "macOS beder om din adgangskode én gang for at tjekke iPod'ens disk.",
  "windows": "Windows beder om din tilladelse én gang for at tjekke iPod'ens disk.",
  "linux": "Systemet beder om din adgangskode for at åbne iPod'ens disk."
 },
 "cancelledNote": {
  "mac": "Annulleret. Intet blev ændret.",
  "windows": "Annulleret. Intet blev ændret.",
  "linux": "Annulleret. Intet blev ændret. Hvis du endnu ikke har angivet en adgangskode til denne konto, som på en ny Steam Deck, så åbn Konsole, og skriv passwd."
 },
 "resultHead": "Resultater af tjekket",
 "resultRaw": "Den fulde rapport",
 "cancelled": {
  "mac": "Tjekket blev annulleret. Intet blev læst.",
  "windows": "Tjekket blev annulleret. Intet blev læst.",
  "linux": "Tjekket blev annulleret. Intet blev læst. Hvis du endnu ikke har angivet en adgangskode til denne konto, som på en ny Steam Deck, så åbn Konsole, og skriv passwd."
 },
 "failed": "Tjekket mislykkedes: {error}",
 "rows": {
  "model": "Model",
  "format": "Format",
  "bootloader": "Bootloader",
  "partition": "Firmwarepartition",
  "sector": "Sektorstørrelse",
  "osos": "Firmwarens hovedbillede",
  "next": "Næste billede",
  "gap": "Plads efter bootloaderen",
  "maxBoot": "Største bootloader på stedet",
  "method": "Læst via",
  "patcherError": "ipodpatcher",
  "directError": "Direkte læsning",
  "refused": "Afvist"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "En anden iPod (model {number})",
 "formatWin": "Windows (FAT32), \"winpod\"",
 "formatMac": "Mac (HFS+), \"macpod\"",
 "bootloaderYes": "{name, select, none {Installeret, {n, plural, one {# byte} other {# byte}}} other {Installeret, {n, plural, one {# byte} other {# byte}} ({name})}}",
 "bootloaderNo": "Ikke installeret",
 "bootloaderUnknown": "Ukendt: disken kunne ikke læses",
 "bytes": "{n, plural, one {# byte} other {# byte}}",
 "osos": "ved {offset}, {length} lang, bootloader ved +{entry}",
 "methods": {
  "authopen": "macOS' authopen",
  "direct": "en direkte læsning",
  "helper": "hjælperen",
  "classic": "iPod'ens egne filer"
 },
 "run": {
  "headUpdate": "Opdaterer til {version}",
  "headFinish": "Færdiggør opdateringen til {version}",
  "headFolder": "Installerer fra en mappe",
  "sub": "Lad iPod'en være tilsluttet.",
  "files": {
   "now": "Henter {version}",
   "nowFolder": "Tjekker filerne",
   "done": "Hentet og tjekket",
   "doneFolder": "Filer tjekket"
  },
  "ipod": {
   "now": "Tjekker iPod'en",
   "nowNote": {
    "mac": "macOS beder om din adgangskode",
    "windows": "Windows beder om tilladelse",
    "linux": "Systemet beder om din adgangskode"
   },
   "done": "iPod tjekket",
   "doneNote": "{model, select, photo {iPod photo, klar til opdateringen} classic {iPod classic, klar til opdateringen} other {iPod Video, klar til opdateringen}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, klar til RockWheel} classic {iPod classic, klar til RockWheel} other {iPod Video, klar til RockWheel}}"
  },
  "erase": {
   "now": "Sletter iPod'en og formaterer den til Windows",
   "nowNote": "Frakobl ikke iPod'en",
   "done": "Slettet og formateret til Windows",
   "checked": "{model, select, photo {iPod photo, formateret til Mac} classic {iPod classic, klar til formatering} other {iPod Video, formateret til Mac}}"
  },
  "prepare": {
   "now": "Gør iPod'en klar til at starte RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows beder om tilladelse igen"
   },
   "done": "iPod klar til at starte RockWheel",
   "doneNote": "iPod'ens egen firmware bliver også"
  },
  "copy": "Kopierer RockWheel {version}",
  "check": "Tjekker kopien",
  "eject": {
   "mac": "Skubber ud",
   "windows": "Fjerner sikkert"
  },
  "filesOf": "{total, plural, one {{done} af # fil} other {{done} af # filer}}",
  "mbOf": "{done} af {total} MB",
  "stop": "Stop",
  "stopping": "Stopper efter denne fil…"
 },
 "done": {
  "head": "RockWheel {version} er på din iPod",
  "ejected": {
   "mac": "iPod'en er skubbet ud.",
   "windows": "iPod'en er fjernet sikkert."
  },
  "next": "Tag iPod'en ud. Den genstarter selv i {version}.",
  "firstSteps": {
   "mac": [
    "Tag iPod'en ud. Hvis den ikke genstarter af sig selv, så hold Menu og midterknappen nede, indtil den gør.",
    "Tilslut den igen. Den vises i Finder som en iPod: synkroniser din musik derfra. Vælg ikke Gendan i Finder: det sletter iPod'en og fjerner RockWheel.",
    "Tag den ud. Biblioteket indlæses, mens statuslinjen kører."
   ],
   "windows": [
    "Tag iPod'en ud. Hvis den ikke genstarter af sig selv, så hold Menu og midterknappen nede, indtil den gør.",
    "Tilslut den igen. Den vises i iTunes som en iPod: synkroniser din musik derfra. Vælg ikke Gendan i iTunes: det sletter iPod'en og fjerner RockWheel.",
    "Tag den ud. Biblioteket indlæses, mens statuslinjen kører."
   ],
   "linux": [
    "Tag iPod'en ud. Hvis den ikke genstarter af sig selv, så hold Menu og midterknappen nede, indtil den gør.",
    "Tilslut den igen. Synkroniser din musik med Finder på en Mac eller iTunes på en pc, eller kopiér sange over på den i filhåndteringen: iPod'en føjer dem til sit bibliotek. Gendan den ikke: det sletter iPod'en og fjerner RockWheel.",
    "Tag den ud. Biblioteket indlæses, mens statuslinjen kører."
   ]
  },
  "convertedStep": "Tilslut den igen. Den vises i Finder som en iPod: Synkroniser den der, så kommer din musik tilbage fra din Mac. Vælg ikke Gendan i Finder: det sletter iPod'en og fjerner RockWheel.",
  "firstNote": "{model, select, photo {For i stedet at starte den originale firmware skal du slå Hold-knappen til, mens den starter.} classic {For i stedet at starte Apples software skal du slå Hold-knappen til, mens den starter.} other {For i stedet at starte den originale firmware, fx til video, skal du slå Hold-knappen til, mens den starter.}}",
  "rewritten": "{n, plural, one {# fil blev skrevet to gange: den første kopi blev ikke læst ens.} other {# filer blev skrevet to gange: den første kopi blev ikke læst ens.}}",
  "gamesMissing": "Disse filer har ikke de ekstra spil, så spillene blev ladt, som de var.",
  "button": "Færdig",
  "classicNote": {
   "mac": "Vælg ikke Opdater eller Gendan i Finder: Opdater fjerner RockWheels bootloader, og Gendan sletter iPod'en.",
   "windows": "Vælg ikke Opdater eller Gendan i iTunes: Opdater fjerner RockWheels bootloader, og Gendan sletter iPod'en.",
   "linux": "Vælg ikke Opdater eller Gendan i Finder eller iTunes: Opdater fjerner RockWheels bootloader, og Gendan sletter iPod'en."
  },
  "bootloaderOffered": "Denne iPods bootloader er måske endnu ikke RockWheels egen: Geninstaller bootloader… sætter den ind via iPod'ens opdateringstilstand.",
  "bootloaderIfApple": "Tag iPod'en ud. Dens filer er opdateret. Starter den derefter Apples software, sætter Geninstaller bootloader… RockWheels bootloader ind.",
  "rockboxBootloaderStays": "Tag iPod'en ud. Dens filer er opdateret, og Rockbox' bootloader starter dem, hvis den er der. Geninstaller bootloader… erstatter den med RockWheels, som også sættes ind, hvis Apples software starter i stedet.",
  "descriptionUnread": {
   "mac": "Finder vil vise denne iPod som en 120 GB-model: RockWheel kunne ikke læse, hvordan iPod'en beskriver sig selv, denne gang. Ret det ved at tilslutte den igen i Apples disktilstand og åbne RockWheel.",
   "windows": "iTunes vil vise denne iPod som en 120 GB-model: RockWheel kunne ikke læse, hvordan iPod'en beskriver sig selv, denne gang. Ret det ved at tilslutte den igen i Apples disktilstand, åbne RockWheel og give tilladelse, når Windows spørger.",
   "linux": "Finder og iTunes vil vise denne iPod som en 120 GB-model: RockWheel kunne ikke læse, hvordan iPod'en beskriver sig selv, denne gang. Ret det ved at tilslutte den igen i Apples disktilstand, åbne RockWheel og skrive din adgangskode, når du bliver spurgt."
  },
  "descriptionUnsaved": {
   "mac": "Finder vil vise denne iPod som en 120 GB-model: RockWheel kunne ikke gemme, hvordan iPod'en beskriver sig selv.",
   "windows": "iTunes vil vise denne iPod som en 120 GB-model: RockWheel kunne ikke gemme, hvordan iPod'en beskriver sig selv.",
   "linux": "Finder og iTunes vil vise denne iPod som en 120 GB-model: RockWheel kunne ikke gemme, hvordan iPod'en beskriver sig selv."
  }
 },
 "errors": {
  "no_room": {
   "head": "iPod'en skal have {short_mb} MB mere ledig plads",
   "text": {
    "mac": "Frigør lidt plads (fjern nogle album i Finder), og prøv igen. Intet er ændret på iPod'en.",
    "windows": "Frigør lidt plads (fjern nogle album i iTunes), og prøv igen. Intet er ændret på iPod'en.",
    "linux": "Frigør noget plads (fjern noget musik fra iPod'en), og prøv igen. Intet er ændret på iPod'en."
   }
  },
  "download": {
   "head": "RockWheel kunne ikke hentes",
   "text": "Tjek internetforbindelsen, og tryk på Fortsæt."
  },
  "damaged": {
   "head": "Det hentede er beskadiget",
   "text": "Kontrolsummerne passer ikke, så intet blev kopieret. Prøv igen senere."
  },
  "unknown_bootloader": {
   "head": "Bootloaderen er ikke den forventede",
   "text": "Versionens bootloader er ikke en, som denne app kender. Intet blev kopieret."
  },
  "missing": {
   "head": "Den mappe har ikke RockWheel til denne iPod",
   "text": "Vælg en RockWheel-versionsmappe eller en byggemappe med rockbox.zip i."
  },
  "no_build": {
   "head": "Denne version har ikke RockWheel til denne iPod",
   "text": "Installer fra en mappe med RockWheel til denne iPod, eller vent på en version, der har det. Intet blev ændret."
  },
  "archive": {
   "head": "Filerne kan ikke læses",
   "text": "Firmwarearkivet er beskadiget eller er ikke RockWheel til denne iPod. Intet blev kopieret."
  },
  "files": {
   "head": "Filerne kan ikke læses",
   "text": "Kopier rapporten til en fejlrapport."
  },
  "no_ipod": {
   "head": "iPod'en er ikke tilsluttet",
   "text": "Tilslut den, og tryk på Fortsæt."
  },
  "no_volume": {
   "head": "iPod'ens musikenhed mangler",
   "text": "Vent et øjeblik, eller tag iPod'en ud og tilslut den igen, og tryk så på Fortsæt."
  },
  "more_than_one": {
   "head": "Der er tilsluttet mere end én iPod",
   "text": "Lad kun den sidde, som du vil installere på."
  },
  "mac_formatted": {
   "head": {
    "mac": "Denne iPod er formateret til Mac",
    "windows": "Denne iPod er ikke formateret til Windows"
   },
   "text": {
    "mac": "RockWheel skal bruge Windows-formatet (FAT32). Gå tilbage, og vælg Slet og installer RockWheel… for at skifte det. Intet blev ændret.",
    "windows": "RockWheel skal bruge Windows-formatet (FAT32). Gendan iPod'en i iTunes på denne pc: så bliver den formateret med FAT32 og slettet. Intet blev ændret.",
    "linux": "RockWheel skal bruge Windows-formatet (FAT32), og på Linux kan denne app endnu ikke ændre formatet. Gendan iPod'en i iTunes på en Windows-pc, eller skift format med RockWheel på en Mac. Intet blev ændret."
   }
  },
  "erase_failed": {
   "head": "iPod'en kunne ikke slettes",
   "text": "Det nye format blev ikke gemt: iPod'en er som før, formateret til Mac, med din musik. Tilslut den igen, og prøv igen."
  },
  "erase_half": {
   "head": "iPod'en blev halvt slettet",
   "text": "Dens disk har nu ingen af formaterne helt. Gendan den i Finder: Vælg iPod'en, og klik på Gendan iPod, så får den Apples software og Mac-formatet igen. Kør derefter RockWheel igen. Hvis Finder ikke kan se iPod'en, så sæt den i disktilstand først: Hold Menu og Select nede, til den genstarter, derefter Select og Play."
  },
  "format_failed": {
   "head": "iPod'en kunne ikke formateres",
   "text": "Den er slettet, og dens nye musikenhed kunne ikke skrives. Gendan den i Finder: Vælg iPod'en, og klik på Gendan iPod. Kør derefter RockWheel igen."
  },
  "erase_not_seen": {
   "head": "Mac'en har ikke set iPod'ens nye format",
   "text": "iPod'en er slettet og formateret til Windows, og Apples software starter stadig på den. Frakobl den, tilslut den igen, og kør RockWheel: Installationen fortsætter derfra. Når RockWheel er installeret, skal du synkronisere iPod'en med Finder for at få din musik tilbage."
  },
  "convert_refused": {
   "head": "RockWheel kan ikke skifte denne iPods format",
   "text": "Dens disk er ikke inddelt, som RockWheel forventer for en iPod Video, photo eller classic, så intet blev slettet. Kopiér rapporten til et issue."
  },
  "not_supported": {
   "head": "Denne iPod understøttes ikke",
   "text": "RockWheel kører på iPod Video (5. og 5.5. generation), iPod photo og iPod classic. Intet blev ændret."
  },
  "not_supported_layout": {
   "head": "Denne iPod understøttes ikke",
   "text": {
    "mac": "RockWheel kører på iPod Video (5. og 5.5. generation) og iPod photo, og denne iPods disk er ikke indrettet som deres. Hvis den er en af dem, så gendan den i Finder (det sletter den), og installer derefter RockWheel. Intet blev ændret.",
    "windows": "RockWheel kører på iPod Video (5. og 5.5. generation) og iPod photo, og denne iPods disk er ikke indrettet som deres. Hvis den er en af dem, så gendan den i iTunes eller Apple Devices (det sletter den), og installer derefter RockWheel. Intet blev ændret.",
    "linux": "RockWheel kører på iPod Video (5. og 5,5. generation) og iPod photo, og denne iPods disk er ikke indrettet som deres. Hvis det er en af dem, så gendan den i Finder på en Mac eller iTunes på en pc (det sletter den), og installer derefter RockWheel. Intet blev ændret."
   }
  },
  "old_firmware": {
   "head": "Denne iPod skal først have Apples nyeste software",
   "text": {
    "mac": "Den har Apples software {has}, og RockWheel skal bruge {needs}. Vælg iPod'en i Finder, og klik på Opdater, ikke Gendan: Opdater beholder din musik. Kør derefter RockWheel igen. Intet blev ændret.",
    "windows": "Den har Apples software {has}, og RockWheel skal bruge {needs}. Vælg iPod'en i iTunes, og klik på Opdater, ikke Gendan: Opdater beholder din musik. Kør derefter RockWheel igen. Intet blev ændret.",
    "linux": "Den har Apples software {has}, og RockWheel skal bruge {needs}. Vælg iPod'en i Finder på en Mac eller iTunes på en pc, og klik på Opdater, ikke Gendan: Opdater beholder din musik. Kør derefter RockWheel igen. Intet blev ændret."
   },
   "classicWhy": "Opdater den, før RockWheel kommer på: en senere opdatering fjerner RockWheels bootloader."
  },
  "unreadable": {
   "head": "iPod'en kan ikke læses",
   "text": "Tilslut den igen, og tryk på Fortsæt."
  },
  "not_allowed": {
   "head": "Adgangskoden blev ikke godkendt",
   "text": {
    "mac": "Der skal en administrators adgangskode til for at læse og forberede iPod'ens disk. Intet blev ændret.",
    "windows": "Der skal en administrators adgangskode til for at læse og forberede iPod'ens disk. Intet blev ændret.",
    "linux": "Der skal en administrators adgangskode til for at læse og forberede iPod'ens disk. Intet blev ændret. Hvis du endnu ikke har angivet en adgangskode til denne konto, som på en ny Steam Deck, så åbn Konsole, og skriv passwd."
   }
  },
  "no_password": {
   "head": "Systemet kunne ikke bede om din adgangskode",
   "text": "Det kræver din adgangskode at åbne iPod'ens disk. På en Steam Deck skal du først angive en: åbn Konsole, og skriv passwd. Prøv derefter igen. Intet blev ændret."
  },
  "no_udisks": {
   "head": "RockWheel skal bruge udisks2",
   "text": "Den finder og åbner iPod'en via udisks2, som ikke kører på denne computer. Installer dit systems udisks2-pakke, eller installer RockWheel med scriptet i en terminal."
  },
  "no_bootloader_file": {
   "head": "Disse filer kan ikke gøre en ny iPod klar",
   "text": "En første installation skal bruge versionens bootloader til denne iPod. Vælg en versionsmappe, eller installer den nyeste version. Intet blev ændret."
  },
  "prepare_refused": {
   "head": "iPod'en kan ikke gøres klar",
   "text": "Dens firmware er ikke opbygget som forventet. Kopier rapporten til en fejlrapport. Intet blev ændret."
  },
  "restore_ipod": {
   "head": "RockWheel kan ikke installeres på denne iPods firmware",
   "text": {
    "mac": "Dens firmwarepartition er indrettet på en måde, som installationsprogrammet ikke sikkert kan ændre, så intet blev ændret. Når iPod'en gendannes i Finder, indrettes den igen: Vælg den, og klik på Gendan iPod. Det sletter iPod'en og fjerner ændringer, som andre apps har lavet i Apples software på den; synkroniser din musik igen bagefter. Installer derefter RockWheel.",
    "windows": "Dens firmwarepartition er indrettet på en måde, som installationsprogrammet ikke sikkert kan ændre, så intet blev ændret. Når iPod'en gendannes i iTunes eller Apple Devices, indrettes den igen. Det sletter iPod'en og fjerner ændringer, som andre apps har lavet i Apples software på den; synkroniser din musik igen bagefter. Installer derefter RockWheel.",
    "linux": "Dens firmwarepartition er indrettet på en måde, installationsprogrammet ikke sikkert kan ændre, så intet blev ændret. Gendannelse af iPod'en i Finder på en Mac eller iTunes på en pc indretter den igen. Det sletter iPod'en og fjerner ændringer, andre apps har lavet i Apples software på den; læg din musik på igen bagefter. Installer derefter RockWheel."
   }
  },
  "cut_short": {
   "head": "Den sidste installation blev afbrudt",
   "text": {
    "mac": "Denne computers kopi af det, installationen ændrede, er beskadiget eller mangler, så RockWheel kan ikke gøre den færdig eller fortryde den. iPod'ens firmware kan være halvt ændret: Gendan iPod'en i Finder (vælg den, og klik på Gendan iPod; det sletter den), og installer derefter RockWheel.",
    "windows": "Denne computers kopi af det, installationen ændrede, er beskadiget eller mangler, så RockWheel kan ikke gøre den færdig eller fortryde den. iPod'ens firmware kan være halvt ændret: Gendan iPod'en i iTunes eller Apple Devices (det sletter den), og installer derefter RockWheel.",
    "linux": "Denne computers kopi af det, installationen ændrede, er beskadiget eller mangler, så RockWheel kan hverken gøre den færdig eller fortryde den. iPod'ens firmware kan være halvt ændret: gendan iPod'en i Finder på en Mac eller iTunes på en pc (det sletter den), og installer derefter RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel kunne ikke gemme en sikkerhedskopi",
   "text": "Den gemmer først en kopi af det, den ændrer, på denne computer, og det kunne den ikke. Intet blev ændret."
  },
  "backup_room": {
   "head": "Der er ikke plads til sikkerhedskopien på denne computer",
   "text": "Før RockWheel ændrer iPod'en, gemmer den en kopi af det, den ændrer, på denne computer, og det kræver {short_mb} MB ledig plads. Frigør noget plads, og tryk på Fortsæt. Intet blev ændret."
  },
  "unmount": {
   "head": "iPod'en er i brug",
   "text": "{by, select, none {Luk alle vinduer på iPod'en, og tryk på Fortsæt. Intet blev ændret.} other {{by} bruger iPod'en. Afslut programmet, og tryk på Fortsæt. Intet blev ændret.}}"
  },
  "rolled_back": {
   "head": "iPod'en kunne ikke gøres klar",
   "text": "Det skrevne blev ikke læst ens, så RockWheel satte iPod'en tilbage, som den var. Tilslut den igen, og tryk på Fortsæt for at prøve igen."
  },
  "restore_failed": {
   "head": "iPod'en blev efterladt halvt klargjort",
   "text": "RockWheel har gemt det, den ændrede, på denne computer. Tilslut iPod'en igen, og tryk på Fortsæt: den færdiggør eller fortryder først ændringen. Hvis iPod'en ikke starter i mellemtiden, virker dens disktilstand stadig: hold midterknappen og Play nede, mens den genstarter."
  },
  "backup_copy": {
   "head": "RockWheel kunne ikke gemme sin sikkerhedskopi",
   "text": "iPod'ens sikkerhedskopi kunne ikke kopieres til appens egen mappe, så den blev liggende, hvor rapporten siger. Kopier rapporten til en fejlrapport."
  },
  "fda_refused": {
   "head": "macOS afviser stadig iPod'ens disk",
   "text": "Fuld diskadgang er slået til, og macOS lod stadig ikke RockWheel nå iPod'ens disk. Kopier rapporten til en fejlrapport. Intet blev ændret."
  },
  "prepare_failed": {
   "head": "iPod'en kunne ikke gøres klar",
   "text": "Intet er ændret på iPod'en. Detaljer viser hvorfor; tryk på Fortsæt for at prøve igen, og kopier rapporten, hvis det sker igen."
  },
  "check_unknown": {
   "head": "iPod'ens disk kunne ikke læses",
   "text": "Tilslut iPod'en igen, og tryk på Fortsæt. Intet blev ændret."
  },
  "check_failed": {
   "head": "iPod'en kunne ikke tjekkes",
   "text": "Tilslut iPod'en igen, og tryk på Fortsæt. Intet blev ændret."
  },
  "ipod_changed": {
   "head": "iPod'en er skiftet",
   "text": "Tilslut kun den iPod, du startede med, og prøv så igen."
  },
  "write": {
   "head": "Kopieringen stoppede",
   "text": "Tilslut iPod'en igen, og tryk på Fortsæt: opdateringen fortsætter herfra. Indtil da starter iPod'en sin tidligere version."
  },
  "full": {
   "head": "iPod'en er fuld",
   "text": "Frigør lidt plads, og tryk på Fortsæt. Indtil da starter iPod'en sin tidligere version."
  },
  "read": {
   "head": "Kopien kunne ikke læses igen",
   "text": "Tilslut iPod'en igen, og tryk på Fortsæt for at tjekke den igen."
  },
  "remount": {
   "head": "Kopien kunne ikke tjekkes",
   "text": "{by, select, none {Luk alle Finder-vinduer på iPod'en, og tryk på Fortsæt.} other {{by} bruger iPod'en. Afslut programmet, og tryk på Fortsæt.}}",
   "lost": "iPod'ens musikenhed blev ikke monteret igen, efter at RockWheel afmonterede den til tjekket. Tilslut iPod'en igen, og tryk på Fortsæt for at tjekke kopien igen.",
   "otherDisk": "iPod'ens enhed kom tilbage på en disk, som RockWheel ikke kan bekræfte er denne iPod, så intet blev læst fra den. Tilslut kun den iPod, du startede med, og tryk på Fortsæt.",
   "busy": "iPod'ens enhed blev ved med at være i brug, så den kunne ikke afmonteres til tjekket, og macOS sagde ikke, hvad der brugte den. Afslut alle programmer, der kan bruge iPod'en, og tryk på Fortsæt."
  },
  "mismatch": {
   "head": "Kopien passede ikke, to gange",
   "text": "En fil blev læst anderledes, efter at den blev skrevet igen. iPod'en har måske et diskproblem: kopier rapporten til en fejlrapport, og tryk så på Fortsæt for at prøve én gang til."
  },
  "generic": {
   "head": "Noget gik galt",
   "text": "Kopier rapporten til en fejlrapport."
  },
  "afterErase": "iPod'en er slettet og har nu Windows-formatet; Apples software starter stadig på den. Klik på Fortsæt for at installere RockWheel. Når den er installeret, skal du synkronisere iPod'en med Finder for at få din musik tilbage.",
  "erasedNote": "iPod'en er allerede slettet og har Windows-formatet: Når RockWheel er installeret, skal du synkronisere den med Finder for at få din musik tilbage.",
  "nothingChanged": "Intet blev ændret.",
  "cancelledHead": "Vinduet til adgangskoden blev annulleret",
  "classic_erase_failed": {
   "head": "iPod'en kunne ikke slettes",
   "text": "Det nye format slog ikke igennem: iPod'en er som før, med din musik. Tilslut den igen, og prøv igen."
  },
  "classic_unfinished": {
   "head": "iPod'ens skift til Windows-formatet blev ikke færdigt",
   "text": "iPod'en er slettet. Tilslut den igen i Apples disktilstand, og åbn RockWheel: den formaterer iPod'en én gang til. Formatér den ikke i Windows."
  },
  "classic_damaged": {
   "head": "iPod'ens disk kunne ikke sættes tilbage, som den var",
   "text": "iPod'en er slettet. Gendan den i Finder eller iTunes: det formaterer den igen, og en synkronisering bringer din musik tilbage. Kopiér rapporten til et issue."
  },
  "classic_not_seen": {
   "head": "Computeren har ikke set iPod'ens nye format",
   "text": "iPod'en er slettet og formateret til Windows. Tag den ud, tilslut den igen i Apples disktilstand, og åbn RockWheel: den installerer derfra."
  },
  "remove_failed": {
   "head": "RockWheel kunne ikke fjernes",
   "text": "Intet blev ændret. Detaljerne fortæller hvorfor."
  },
  "remove_damaged": {
   "head": "iPod'ens firmwarepartition kan være beskadiget",
   "text": "Det skrevne kunne ikke læses tilbage ens, og det gamle indhold kunne ikke sættes tilbage. Gendan iPod'en i Finder eller iTunes: det sletter den, og en synkronisering bringer din musik tilbage. Kopiér rapporten til et issue."
  },
  "remove_nothing": {
   "head": "Der er ingen RockWheel-bootloader på denne iPod",
   "text": "Den starter allerede Apples software. Intet blev ændret."
  }
 },
 "stopped": {
  "head": "Stoppet",
  "text": "Opdateringen er ikke færdig. Indtil den er, starter iPod'en sin tidligere version. Appen tilbyder at gøre den færdig næste gang.",
  "textEarly": "Intet er ændret på iPod'en."
 },
 "copyReport": "Kopier rapport",
 "copied": "Kopieret",
 "continueButton": "Fortsæt",
 "finishButton": "Færdiggør opdateringen",
 "back": "Tilbage",
 "details": "Detaljer",
 "fda": {
  "head": "Giv RockWheel adgang til iPod'ens disk",
  "text": "macOS lod ikke RockWheel læse eller forberede iPod'ens disk, selv med din adgangskode. Den skal have fuld diskadgang én gang:",
  "steps": [
   "Åbn Systemindstillinger › Anonymitet og sikkerhed › Fuld diskadgang.",
   "Slå RockWheel til. Hvis den ikke er på listen, så tilføj den med +: den ligger i Programmer.",
   "Hvis macOS beder om at afslutte RockWheel, så lad den gøre det, og åbn den igen.",
   "Tryk på Prøv igen."
  ],
  "open": "Åbn Anonymitet og sikkerhed",
  "again": "Prøv igen",
  "note": "RockWheel bruger den kun til iPod'ens disk. Du kan slå adgangen fra igen bagefter."
 },
 "options": {
  "head": "Indstillinger",
  "games": {
   "title": "Ekstra spil",
   "text": "Otte spil fra Rockbox i Ekstra › Spil, holdt opdateret med hver opdatering.",
   "always": "{games} er der altid.",
   "pendingOn": "De ekstra spil tilføjes, når du installerer eller opdaterer.",
   "pendingOff": "De ekstra spil fjernes, når du installerer eller opdaterer.",
   "pendingAdd": "{n, plural, one {{games} tilføjes, når du installerer eller opdaterer.} other {{games} tilføjes, når du installerer eller opdaterer.}}",
   "pendingDrop": "{n, plural, one {{games} fjernes, når du installerer eller opdaterer.} other {{games} fjernes, når du installerer eller opdaterer.}}",
   "noIpod": "Tilslut iPod'en for at vælge.",
   "noGames": "Den nyeste version har ingen ekstra spil til denne iPod.",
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
    "solitaire": "Kabale",
    "jewels": "Juveler",
    "minesweeper": "Minestryger",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Playlistemapper",
   "text": {
    "mac": "Finder synkroniserer ikke playlistemapper til denne iPod. Hent dem over fra Musik, så vises de efter din næste synkronisering.",
    "windows": "iTunes synkroniserer ikke playlistemapper til denne iPod. Hent dem over fra iTunes, så vises de efter din næste synkronisering."
   },
   "more": {
    "mac": "Når du ændrer dine mapper, så hent dem over igen. Kun mappernes navne og hvilke playlister der er i dem, kommer på iPod'en.",
    "windows": "Når du ændrer dine mapper, så hent dem over igen. Kun mappernes navne og hvilke playlister der er i dem, kommer på iPod'en."
   },
   "hint": {
    "mac": "macOS spørger én gang, om RockWheel må læse dine playlister i Musik.",
    "windows": "Det kræver iTunes fra Apples websted: den fra Microsoft Store kan ikke læses."
   },
   "go": {
    "mac": "Hent over fra Musik",
    "windows": "Hent over fra iTunes"
   },
   "reading": {
    "mac": "Læser dine playlister i Musik…",
    "windows": "Læser dine playlister i iTunes…"
   },
   "done": "{folders, plural, one {# mappe med {playlists, plural, one {# playliste} other {# playlister}} i kom på iPod'en. Den vises efter din næste synkronisering.} other {# mapper med {playlists, plural, one {# playliste} other {# playlister}} i kom på iPod'en. De vises efter din næste synkronisering.}}",
   "none": {
    "mac": "Musik har ingen playlistemapper, så intet blev skrevet: iPod'en beholder de mapper, den har. Hvis Musik lige er åbnet, så vent til dit bibliotek er indlæst, og prøv igen.",
    "windows": "iTunes har ingen playlistemapper, så intet blev skrevet: iPod'en beholder de mapper, den har. Hvis iTunes lige er åbnet, så vent til dit bibliotek er indlæst, og prøv igen."
   },
   "needsRockWheel": "Installer RockWheel først, for mapperne lægges i dens egen mappe på iPod'en.",
   "openAutomation": "Åbn Anonymitet og sikkerhed",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel må ikke læse Musik. Slå Musik til under RockWheel i Systemindstillinger › Anonymitet og sikkerhed › Automatisering, og prøv igen. Intet blev skrevet.",
     "windows": "iTunes afviste. Intet blev skrevet."
    },
    "no_answer": {
     "mac": "Musik svarede ikke. Åbn Musik, luk eventuelle vinduer, den viser, og prøv igen. Intet blev skrevet.",
     "windows": "iTunes svarede ikke. Åbn iTunes, luk eventuelle vinduer, den viser, og prøv igen. Intet blev skrevet."
    },
    "no_itunes": "iTunes kunne ikke nås. Installer iTunes fra Apples websted (den fra Microsoft Store kan ikke læses), åbn den én gang, og prøv igen. Intet blev skrevet.",
    "unreadable": {
     "mac": "Musiks svar kunne ikke læses. Intet blev skrevet.",
     "windows": "iTunes' svar kunne ikke læses. Intet blev skrevet."
    },
    "failed": {
     "mac": "Læsning af playlisterne i Musik mislykkedes. Intet blev skrevet.",
     "windows": "Læsning af playlisterne i iTunes mislykkedes. Intet blev skrevet."
    },
    "no_rockwheel": "Installer RockWheel først: mapperne lægges i dens egen mappe på iPod'en. Intet blev skrevet.",
    "no_ipod": "Tilslut iPod'en, og prøv igen. Intet blev skrevet.",
    "more_than_one": "Der er tilsluttet mere end én iPod. Lad kun én sidde, og prøv igen. Intet blev skrevet.",
    "mac_formatted": "Denne iPod skal først have Windows-formatet (FAT32). Intet blev skrevet.",
    "no_volume": "iPod'ens musikenhed mangler. Vent et øjeblik, og prøv igen. Intet blev skrevet.",
    "ipod_changed": "iPod'en skiftede, mens playlisterne blev læst. Tilslut den igen, og prøv igen. Intet blev skrevet.",
    "write": "Mapperne kunne ikke skrives til iPod'en. Tilslut den igen, og hent dem over igen.",
    "generic": "Noget gik galt. Intet blev skrevet."
   }
  },
  "covers": {
   "title": "Covere",
   "line": {
    "awaitingSync": "Covere er ikke synkroniseret endnu. Synkroniser din iPod.",
    "waiting": "{n, plural, one {# cover er ikke synkroniseret endnu. Synkroniser igen.} other {# covere er ikke synkroniseret endnu. Synkroniser igen.}}",
    "cantShow": "{n, plural, one {# cover kan ikke vises på iPod'en. Klik på knappen nedenfor for at lave en kopi, den kan vise.} other {# covere kan ikke vises på iPod'en. Klik på knappen nedenfor for at lave kopier, den kan vise.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# sang har intet cover i Musik. Tilføj det i Musik, og synkroniser så.} other {# sange har intet cover i Musik. Tilføj det i Musik, og synkroniser så.}}",
     "windows": "{n, plural, one {# sang har intet cover i iTunes. Tilføj det i iTunes, og synkroniser så.} other {# sange har intet cover i iTunes. Tilføj det i iTunes, og synkroniser så.}}",
     "linux": "{n, plural, one {# sang har intet cover i den app, du synkroniserer med. Tilføj det der, og synkroniser så.} other {# sange har intet cover i den app, du synkroniserer med. Tilføj det der, og synkroniser så.}}"
    },
    "blurry": "Nogle covere ser slørede ud i hovedmenuen. Vælg \"Genopbyg synkroniserede covere\" på iPod'en, og synkroniser så.",
    "allFine": "Alle covere er på iPod'en."
   },
   "go": "Lav covere til manuelt tilføjede sange",
   "goCount": "{n, plural, one {Lav covere til # manuelt tilføjet sang} other {Lav covere til # manuelt tilføjede sange}}",
   "synced": "Synkroniserede sange får deres covere fra computeren.",
   "allSynced": "Alle sange på denne iPod er synkroniseret. Deres covere kommer fra computeren."
  },
  "extcovers": {
   "hint": "Billederne kommer fra selve sangene eller fra cover.jpg eller folder.jpg ved siden af dem.",
   "stop": "Stop",
   "stopping": "Stopper…",
   "reading": "Læser sangene på iPod'en…",
   "readingCount": "Læser sangene på iPod'en… {done} af {total}",
   "making": "Laver covere… {done} af {total}",
   "writing": "Skriver coverne til iPod'en…",
   "done": "{n, plural, one {# cover kom over på iPod'en.} other {# covere kom over på iPod'en.}}",
   "leftOut": "{n, plural, one {# var der ikke plads til. iPod'en laver det selv, hvis den kan.} other {# var der ikke plads til. iPod'en laver selv dem, den kan.}}",
   "clashing": "{n, plural, one {# billede er overladt til iPod'en: det begynder og slutter som et andet, og iPod'en ville forveksle dem.} other {# billeder er overladt til iPod'en: hvert begynder og slutter som et andet, og iPod'en ville forveksle dem.}}",
   "undecodable": "{n, plural, one {# billede kunne ikke læses.} other {# billeder kunne ikke læses.}}",
   "eject": "Skub den ud, så vises de, når den har opdateret sit bibliotek.",
   "noPictures": "Ingen af de manuelt tilføjede sange har et billede, hverken i sangen eller ved siden af.",
   "allKnown": "iPod'en har allerede coverne til alle manuelt tilføjede sange.",
   "knownRest": "Resten har iPod'en allerede.",
   "unreadable": "Billederne i disse sange kunne ikke læses. Intet blev skrevet.",
   "noRoom": "Der er ikke plads på iPod'en til coverne. Frigør noget plads, og prøv igen. Intet blev skrevet.",
   "stopped": "Stoppet. Intet blev skrevet.",
   "needsRockWheel": "Installer RockWheel først, for coverne lægges i dens egen mappe på iPod'en.",
   "errors": {
    "older": "Opdater RockWheel først: versionen på denne iPod tager ikke covere fra computeren. Intet blev skrevet.",
    "read": "Sangene på iPod'en kunne ikke læses. Tilslut den igen, og prøv igen. Intet blev skrevet.",
    "not_allowed": "macOS lader ikke RockWheel læse iPod'en: tillad det i Systemindstillinger › Anonymitet og sikkerhed › Filer og mapper › RockWheel › Flytbare enheder. Intet blev skrevet.",
    "not_allowed_old": "macOS lader ikke RockWheel læse iPod'en: tillad det i Systemindstillinger › Sikkerhed og anonymitet › Anonymitet › Filer og mapper › RockWheel › Flytbare enheder. Intet blev skrevet.",
    "write": "Coverne kunne ikke skrives til iPod'en. Tilslut den igen, og prøv igen."
   }
  },
  "damaged": {
   "title": "Beskadigede filer",
   "none": "iPod'en har ikke bemærket nogen beskadigede filer.",
   "songs": "{n, plural, one {# sang er beskadiget.} other {# sange er beskadigede.}}",
   "albums": "{n, plural, one {Coverne til # album er beskadigede.} other {Coverne til # albums er beskadigede.}}",
   "both": "{songs, plural, one {# sang} other {# sange}} og {albums, plural, one {coverne til # album} other {coverne til # albums}} er beskadigede.",
   "pictures": "{n, plural, one {iPod'en kan ikke læse # billede.} other {iPod'en kan ikke læse # billeder.}}",
   "review": "Gennemse…",
   "under": {
    "mac": "RockWheel finder beskadigede filer i de logfiler, iPod'en skriver, hver gang du tilslutter den. Listen bliver på denne Mac.",
    "windows": "RockWheel finder beskadigede filer i de logfiler, iPod'en skriver, hver gang du tilslutter den. Listen bliver på denne pc.",
    "linux": "RockWheel finder beskadigede filer i de logfiler, iPod'en skriver, hver gang du tilslutter den. Listen bliver på denne computer."
   }
  },
  "language": {
   "title": "Sprog",
   "automatic": "Automatisk: {language}"
  }
 },
 "logs": {
  "head": "Send iPod'ens logfiler",
  "sub": "RockWheel lægger disse filer fra iPod'en i én zip i mappen Overførsler. Zip-filen sender du selv, med e-mail eller på GitHub.",
  "what": {
   "health": "fejl, batteri, dvale og processorhastigheder",
   "crash": "nedbrud og frysninger",
   "accessory": "beskeder mellem iPod'en og en bil, dock eller fjernbetjening",
   "drive": "diskens model og funktioner, uden serienummer",
   "older": "tidligere linjer i {name}"
  },
  "tooBig": "over 1 MB, udeladt",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "ca. {size}",
  "hide": "Udelad sangnavne og stier",
  "named": "{n, plural, =0 {Ingen linje har navnet på en sang, et album eller en fil.} one {# linje har navnet på en sang, et album eller en fil. Navnet bliver til <song 1>, <album 1> eller lignende.} other {# linjer har navne på sange, albums eller filer. Navnene bliver til <song 1>, <album 1> og så videre.}}",
  "car": "Navne i beskederne mellem iPod'en og en bil udelades også.",
  "githubHides": "For GitHub udelades sangnavne og stier altid.",
  "note": "Hvad skete der? (valgfrit)",
  "notePublic": "På GitHub er din note offentlig. Den bliver sagens titel og tekst.",
  "placeholder": "For eksempel: iPod'en frøs, da jeg åbnede Cover Flow.",
  "preview": "Vis, hvad der sendes",
  "legend": "Fremhævede ord står i stedet for navne. Resten er præcis, som iPod'en skrev det.",
  "legendRaw": "Dette er præcis, som iPod'en skrev det.",
  "ways": "En e-mail går kun til RockWheels udvikler. En sag på GitHub og logfilerne i den kan alle læse.",
  "cancel": "Annuller",
  "github": "Åbn sag på GitHub",
  "email": "Opret e-mail",
  "done": "Færdig",
  "reading": "Læser logfilerne på iPod'en…",
  "busy": "Vent, til RockWheel er færdig med iPod'en, og prøv så igen.",
  "readFailed": "Logfilerne kunne ikke læses fra iPod'en. Tilslut den igen, og prøv så igen.",
  "none": "Denne iPod har ingen logfiler endnu.",
  "saveFailed": "Zip-filen kunne ikke gemmes i mappen Overførsler.",
  "saved": "{hidden, select, yes {{zip} ligger i Overførsler, uden sangnavne og stier.} other {{zip} ligger i Overførsler, med logfilerne præcis, som iPod'en skrev dem.}}",
  "mail": {
   "head": "Din e-mail er klar",
   "composed": {
    "mac": "Mail har en ny besked til RockWheels udvikler, med zip-filen og din note. Tjek beskeden, og klik så på Send i Mail.",
    "windows": "Dit mailprogram har en ny besked til RockWheels udvikler, med zip-filen og din note. Tjek beskeden, og send den så."
   },
   "composedNote": "Dit mailprogram har en ny besked til RockWheels udvikler, med din note. Tjek beskeden, og send den så.",
   "ifMissing": "Hvis zip-filen ikke er i beskeden, så træk den ind fra mappen Overførsler.",
   "dragIn": "Træk zip-filen ind i beskeden fra mappen Overførsler.",
   "anyAccount": "Du kan også sende zip-filen fra en hvilken som helst e-mailkonto til {address}.",
   "noApp": "Intet mailprogram blev åbnet. Send zip-filen fra en hvilken som helst e-mailkonto til {address}."
  },
  "issue": {
   "head": "Gør sagen færdig på GitHub",
   "opened": "En ny sag er åben i din browser. Din note, iPod'ens model og begge versioner er allerede udfyldt.",
   "noBrowser": "Browseren blev ikke åbnet. Opret en sag på {address}, og træk så zip-filen ind i dens tekst.",
   "steps": [
    "Log ind på GitHub, hvis det beder om det.",
    "Træk zip-filen fra mappen Overførsler ind i sagens tekst.",
    "Klik på Create."
   ],
   "publicHead": "Sagen er offentlig.",
   "public": "Alle kan læse den og logfilerne, så sangnavne og stier udelades altid for GitHub."
  }
 },
 "report": {
  "head": "Beskadigede filer på iPod'en",
  "sub": "{since, select, none {Når du retter en fil, forsvinder den fra listen efter iPod'ens næste opdatering af biblioteket.} other {Fundet af iPod'en siden {since}. Når du retter en fil, forsvinder den fra listen efter iPod'ens næste opdatering af biblioteket.}}",
  "synced": "Synkroniseret",
  "syncedSongs": "{n, plural, one {# synkroniseret sang} other {# synkroniserede sange}}",
  "how": "{how, select, before {stoppede før der kom lyd} after {stoppede efter at den begyndte at spille} other {dens tags kunne ikke læses}}",
  "now": "{now, select, gone {slettet siden} other {erstattet siden}}",
  "picture": "{p, select, folder {mappens billede} other {billedet i sangen}}",
  "frozeFile": "En {format}-fil på {size}",
  "songs": "{n, plural, one {# sang} other {# sange}}",
  "songsNamed": "{n, plural, one {# sang navngivet} other {# sange navngivet}}",
  "allOf": "{n, plural, one {dens eneste sang} other {alle # sange}}",
  "ofIts": "{n} af dens {total, plural, one {# sang} other {# sange}}",
  "more": {
   "songs": "{n, plural, one {Vis # sang mere} other {Vis # sange mere}}",
   "files": "{n, plural, one {Vis # fil mere} other {Vis # filer mere}}",
   "albums": "{n, plural, one {Vis # album mere} other {Vis # albums mere}}",
   "pictures": "{n, plural, one {Vis # billede mere} other {Vis # billeder mere}}"
  },
  "named": {
   "plays": "{n, plural, one {iPod'en navngiver kun nogle få sange ad gangen, så # mislykket afspilning mere har intet navn.} other {iPod'en navngiver kun nogle få sange ad gangen, så # mislykkede afspilninger mere har intet navn.}}",
   "albums": "{total, plural, one {iPod'en navngav {n} af # album. Én genopbygning retter det.} other {iPod'en navngav de første {n} af de # albums. Én genopbygning retter dem alle.}}",
   "some": "{total, plural, one {iPod'en navngav {n} af #. Den navngiver kun nogle få ad gangen. Ret dem, og skub iPod'en ud. Tilslut den igen efter dens opdatering af biblioteket for at se de næste.} other {iPod'en navngav {n} af de #. Den navngiver kun nogle få ad gangen. Ret dem, og skub iPod'en ud. Tilslut den igen efter dens opdatering af biblioteket for at se de næste.}}",
   "list": "{total, plural, one {iPod'ens liste navngiver {n} af #. Når du har rettet dem, viser næste opdatering af biblioteket resten.} other {iPod'ens liste navngiver {n} af de #. Når du har rettet dem, viser næste opdatering af biblioteket resten.}}"
  },
  "groups": {
   "left_out": {
    "title": "Sange, der holdes uden for biblioteket",
    "text": "{n, plural, one {iPod'en kan ikke læse dens tags og viser den derfor ikke i Musik. Den blev kopieret til iPod'en uden synkronisering.} other {iPod'en kan ikke læse deres tags og viser dem derfor ikke i Musik. De blev kopieret til iPod'en uden synkronisering.}}",
    "advice": "Læg en hel kopi i stedet, eller slet filen. iPod'en læser den igen ved næste opdatering af biblioteket."
   },
   "not_played": {
    "title": "Sange, der ikke spillede",
    "text": "{n, plural, one {iPod'en kunne ikke afspille den på grund af en fejl i filen.} other {iPod'en kunne ikke afspille dem på grund af fejl i filerne.}}",
    "advice": {
     "mac": "{has, select, synced {Afspil sangen i Musik på denne Mac. Hvis den heller ikke spiller der, er selve sangen beskadiget, så erstat den i Musik og synkroniser. Hvis den spiller, så send iPod'ens logfiler.} sideloaded {Læg en hel kopi i stedet, eller slet filen.} other {Afspil en synkroniseret sang i Musik på denne Mac. Hvis den heller ikke spiller der, er selve sangen beskadiget, så erstat den i Musik og synkroniser. Hvis den spiller, så send iPod'ens logfiler. Erstat en manuelt tilføjet fil med en hel kopi, eller slet den.}}",
     "windows": "{has, select, synced {Afspil sangen i iTunes på denne pc. Hvis den heller ikke spiller der, er selve sangen beskadiget, så erstat den i iTunes og synkroniser. Hvis den spiller, så send iPod'ens logfiler.} sideloaded {Læg en hel kopi i stedet, eller slet filen.} other {Afspil en synkroniseret sang i iTunes på denne pc. Hvis den heller ikke spiller der, er selve sangen beskadiget, så erstat den i iTunes og synkroniser. Hvis den spiller, så send iPod'ens logfiler. Erstat en manuelt tilføjet fil med en hel kopi, eller slet den.}}",
     "linux": "{has, select, synced {Afspil sangen i den app, du synkroniserer med. Hvis den heller ikke spiller der, er selve sangen beskadiget, så erstat den der og synkroniser. Hvis den spiller, så send iPod'ens logfiler.} sideloaded {Læg en hel kopi i stedet, eller slet filen.} other {Afspil en synkroniseret sang i den app, du synkroniserer med. Hvis den heller ikke spiller der, er selve sangen beskadiget, så erstat den der og synkroniser. Hvis den spiller, så send iPod'ens logfiler. Erstat en manuelt tilføjet fil med en hel kopi, eller slet den.}}"
    }
   },
   "froze": {
    "title": "Filer, iPod'en frøs på",
    "text": "{n, plural, one {iPod'en frøs eller genstartede, mens den læste filens tags. Nu holder den filen uden for biblioteket, indtil filen ændres.} other {iPod'en frøs eller genstartede, mens den læste filernes tags. Nu holder den dem uden for biblioteket, indtil de ændres.}}",
    "advice": "Læg en hel kopi i stedet, eller slet filen."
   },
   "noise": {
    "title": "Albums med beskadigede synkroniserede covere",
    "text": "{n, plural, one {Nogle af de covere, der er synkroniseret til iPod'en for dette album, er beskadigede. iPod'en viser en anden hel kopi af et cover, hvis den har en, og ellers intet cover.} other {Nogle af de covere, der er synkroniseret til iPod'en for disse albums, er beskadigede. iPod'en viser en anden hel kopi af et cover, hvis den har en, og ellers intet cover.}}",
    "advice": "Vælg \"Genopbyg synkroniserede covere\" på iPod'en, og synkroniser så. Den synkronisering kopierer hvert cover igen og kan tage et stykke tid."
   },
   "cant_show": {
    "title": "Covere, iPod'en ikke kan vise",
    "text": "{n, plural, one {Denne manuelt tilføjede sang har sit billede som PNG eller progressiv JPEG, og dem kan iPod'en ikke vise.} other {Disse manuelt tilføjede sange har deres billeder som PNG eller progressiv JPEG, og dem kan iPod'en ikke vise.}}",
    "advice": "RockWheel kan lave kopier, som iPod'en kan vise."
   },
   "pictures": {
    "title": "Billeder, iPod'en ikke kan læse",
    "text": "{n, plural, one {Dette billede til en manuelt tilføjet sang er beskadiget eller i et format, iPod'en ikke læser.} other {Disse billeder til manuelt tilføjede sange er beskadigede eller i et format, iPod'en ikke læser.}}",
    "advice": "Åbn billedet i et billedredigeringsprogram, og gem det igen som JPEG."
   }
  },
  "unplugged": "{n, plural, one {iPod'en blev frakoblet én gang uden at blive skubbet ud, efter at computeren havde skrevet til den. Skub den ud, før du frakobler den, for en fil, der stadig skrives, kan blive beskadiget.} other {iPod'en blev frakoblet # gange uden at blive skubbet ud, efter at computeren havde skrevet til den. Skub den ud, før du frakobler den, for en fil, der stadig skrives, kan blive beskadiget.}}",
  "limits": "Denne liste har kun det, iPod'en har bemærket. En MP3 spiller videre forbi et beskadiget sted, og andre beskadigede sange finder iPod'en først, når den afspiller dem."
 },
 "lastfm": {
  "send": "Send mine afspilninger til Last.fm",
  "text": {
   "mac": "Når du tilslutter en iPod med RockWheel, går de sange, den har spillet, til din Last.fm-konto. Mens det er slået til, viser RockWheel et symbol i menulinjen.",
   "windows": "Når du tilslutter en iPod med RockWheel, går de sange, den har spillet, til din Last.fm-konto. Mens det er slået til, viser RockWheel et ikon i meddelelsesområdet."
  },
  "signingIn": "Tillad RockWheel på Last.fm’s side i din browser, og kom så tilbage hertil.",
  "openPage": "Åbn siden igen",
  "cancel": "Annuller",
  "signInFailed": "Login lykkedes ikke: {error}",
  "failed": "Afsendelsen lykkedes ikke: {error}",
  "loginFailed": "Start ved login kunne ikke ændres: {error}",
  "moveFirst": "Flyt først RockWheel til mappen Programmer: Last.fm-hjælperen starter ved login fra der, hvor RockWheel ligger.",
  "move": "Flyt til Programmer",
  "moveFailed": "RockWheel kunne ikke flyttes: {error}",
  "moveDenied": "macOS lod ikke RockWheel ændre kopien i mappen Programmer. Træk selv RockWheel derhen, eller tillad det i Systemindstillinger › Anonymitet og sikkerhed › Appadministration, og prøv igen.",
  "moveNotYours": "Kopien af RockWheel i mappen Programmer tilhører en anden bruger eller macOS, så denne kan ikke erstatte den. Træk selv RockWheel derhen: Finder beder om din adgangskode.",
  "logKept": "iPoddens log kunne ikke tømmes, så dens afspilninger tjekkes igen næste gang; intet sendes to gange.",
  "signedIn": "Logget ind som {name}",
  "signOut": "Log ud af Last.fm",
  "atLogin": "Start ved login",
  "notify": "Giv besked efter hver afsendelse",
  "notifyOff": "Notifikationer fra RockWheel Last.fm er slået fra i Systemindstillinger",
  "notifyOffOld": "Notifikationer fra RockWheel Last.fm er slået fra i Systemindstillinger",
  "notifyOpen": "Åbn indstillinger for notifikationer",
  "notifyOpenOld": "Åbn indstillinger for notifikationer",
  "stopped": "Afsendelsen er stoppet: intet sendes, før du starter den her eller logger ind igen.",
  "start": "Start",
  "signInAgain": "Log ind igen",
  "waitingPlays": "{n, plural, one {# afspilning venter på næste afsendelse.} other {# afspilninger venter på næste afsendelse.}}",
  "tooOld": "{n, plural, one {# afspilning var ældre end to uger, og det tager Last.fm ikke imod.} other {# afspilninger var ældre end to uger, og det tager Last.fm ikke imod.}}",
  "ahead": "{n, plural, one {# afspilning er dateret mere end en dag efter denne computers ur: iPoddens ur gik nok forkert.} other {# afspilninger er dateret mere end en dag efter denne computers ur: iPoddens ur gik nok forkert.}}",
  "review": "Se dem…",
  "aheadSheet": {
   "head": "Afspilninger dateret i fremtiden",
   "text": "Denne computers ur siger {now} ({zone}). iPodden registrerede disse afspilninger mere end en dag senere, så Last.fm ville ikke tage imod dem: de venter i iPoddens log.",
   "logged": "Registreret",
   "song": "Sang",
   "setAside": "Læg dem til side",
   "keep": "Vent stadig",
   "note": "Afspilninger lagt til side sendes ikke, og en kopi bliver på denne computer. Indstil derefter iPoddens ur.",
   "needsIpod": "Tilslut iPodden for at lægge dem til side."
  },
  "agent": {
   "waiting": "Venter på en iPod",
   "sending": "Sender afspilninger til Last.fm…",
   "sent": "{n, plural, one {Sendte # afspilning, {when}} other {Sendte # afspilninger, {when}}}",
   "nothing": "Intet nyt at sende, {when}",
   "allSent": "Ingen nye afspilninger: alt er allerede sendt (tjekket {when})",
   "when": "{day, select, today {i dag kl. {time}} yesterday {i går kl. {time}} other {{date} kl. {time}}}",
   "notSignedIn": "Log ind på Last.fm i RockWheel",
   "signInAgain": "Last.fm beder dig logge ind igen",
   "network": "Kunne ikke nå Last.fm: prøver igen senere",
   "dailyLimit": "Last.fm’s daglige grænse er nået: resten sendes i morgen",
   "noApi": "Denne version kan ikke sende til Last.fm",
   "failed": "Afsendelsen lykkedes ikke: se RockWheel",
   "sendNow": "Send nu",
   "open": "Åbn RockWheel…",
   "atLogin": "Start ved login",
   "quit": "Afslut",
   "notifySent": "{n, plural, one {Sendte # afspilning til Last.fm} other {Sendte # afspilninger til Last.fm}}",
   "notifySignIn": "Last.fm beder dig logge ind igen: åbn RockWheel",
   "notifyAllSent": "Ingen nye afspilninger: alt er allerede sendt til Last.fm",
   "busy": "RockWheel er i gang med iPodden: prøv igen om et minut",
   "noIpod": "Der er ikke tilsluttet nogen iPod med RockWheel",
   "unreadable": "iPoddens log kunne ikke læses: prøv igen om et øjeblik",
   "notAllowed": "macOS lader ikke RockWheel Last.fm læse iPod'en: tillad det i Systemindstillinger › Anonymitet og sikkerhed › Filer og mapper › RockWheel Last.fm › Flytbare enheder",
   "notAllowedOld": "macOS lader ikke RockWheel Last.fm læse iPod'en: tillad det i Systemindstillinger › Sikkerhed og anonymitet › Anonymitet › Filer og mapper › RockWheel Last.fm › Flytbare enheder"
  }
 },
 "listenbrainz": {
  "send": "Send mine afspilninger til ListenBrainz",
  "text": {
   "mac": "Når du tilslutter en iPod med RockWheel, går de sange, den har spillet, til din ListenBrainz-konto. Mens det er slået til, viser RockWheel et symbol i menulinjen.",
   "windows": "Når du tilslutter en iPod med RockWheel, går de sange, den har spillet, til din ListenBrainz-konto. Mens det er slået til, viser RockWheel et ikon i meddelelsesområdet.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Tjekker…",
  "cancel": "Annuller",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Login lykkedes ikke: {error}",
  "failed": "Afsendelsen lykkedes ikke: {error}",
  "signedIn": "Logget ind som {name}",
  "signedInAt": "Logget ind som {name} ({by})",
  "signOut": "Log ud af ListenBrainz",
  "sendNow": "Send nu",
  "sending": "Sender afspilninger til ListenBrainz…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "RockWheel-appen {version} er udkommet",
  "button": "Opdater",
  "downloading": "Henter opdateringen… {pct} %",
  "installing": "Installerer opdateringen…",
  "failed": "Opdateringen blev ikke installeret. RockWheel er, som den var.",
  "busy": "Gør det færdigt, der kører, og tryk så på Opdater.",
  "moveFirst": "Flyt først RockWheel til mappen Programmer: der, hvor den ligger nu, kan den ikke opdatere sig selv."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Appversion {version}",
  "line": "{version} · {system}",
  "licence": "Fri software: du må dele og ændre den under GNU General Public License, version 3 eller senere. Dens kildekode er under GPL version 2 eller senere; appen er bygget med Tauris vinduesbibliotek, som er under Apache License 2.0, så appen som helhed er under version 3 eller senere.",
  "network": "Når den åbnes, spørger den GitHub om den nyeste RockWheel-version og om den nyeste version af denne app. Den henter kun den versions filer og en ny version af appen, når du vælger Opdater. RockWheel sender ikke selv noget om dig, denne computer eller din iPod. Når du vælger \"Send logfiler\", gemmer den iPod'ens logfiler som en zip i Overførsler og åbner en e-mail eller en sag på GitHub med din note, iPod'ens model, versionerne af RockWheel på iPod'en og af denne app og denne computers styresystem. Du sender det selv. Med “Send mine afspilninger til Last.fm” slået til går de sange, din iPod har spillet, til din Last.fm-konto.",
  "close": "Luk"
 },
 "system": {
  "prompt_check": "RockWheel vil læse din iPods disk for at se, hvilken firmware den starter.",
  "prompt_install": "RockWheel vil tjekke din iPods disk og gøre den klar til at starte RockWheel.",
  "prompt_prepare": "RockWheel vil gøre din iPods disk klar til at starte RockWheel.",
  "prompt_convert": "RockWheel vil slette din iPods disk, formatere den til Windows og gøre den klar til at starte RockWheel.",
  "prompt_admin_read": "RockWheel vil læse din iPods disk direkte.",
  "prompt_admin_prepare": "RockWheel vil gøre din iPods disk klar til at starte RockWheel.",
  "prompt_admin_convert": "RockWheel vil slette din iPods disk og formatere den til Windows.",
  "picker_title": "Vælg en RockWheel-versionsmappe eller en byggemappe med rockbox.zip",
  "aside_title": "Omdøb mappen .rockbox?",
  "aside_text": "Mappen .rockbox på denne iPod hører ikke til RockWheel. Den bliver omdøbt til .rockbox-old- efterfulgt af dagens dato og bliver liggende på iPod'en. Dens indstillinger og database kommer ikke med over i RockWheel.",
  "aside_rename": "Omdøb og installer",
  "aside_cancel": "Annuller",
  "plist_apple_events": "RockWheel læser dine playlistemapper fra Musik for at vise dem på din iPod.",
  "plist_removable_volumes": "RockWheel læser, hvilken version af dens firmware der er på din iPod.",
  "menu_about": "Om RockWheel",
  "menu_services": "Tjenester",
  "menu_hide": "Skjul RockWheel",
  "menu_hide_others": "Skjul andre",
  "menu_show_all": "Vis alle",
  "menu_quit": "Afslut RockWheel",
  "menu_file": "Arkiv",
  "menu_close_window": "Luk vindue",
  "menu_edit": "Rediger",
  "menu_undo": "Fortryd",
  "menu_redo": "Annuller fortryd",
  "menu_cut": "Klip",
  "menu_copy": "Kopier",
  "menu_paste": "Indsæt",
  "menu_select_all": "Vælg alt",
  "menu_view": "Vis",
  "menu_fullscreen": "Start fuld skærm",
  "menu_window": "Vindue",
  "menu_minimize": "Minimer",
  "menu_zoom": "Zoom",
  "menu_help": "Hjælp",
  "menu_send_logs": "Send iPod-logfiler…",
  "prompt_remove": "RockWheel vil fjerne sin bootloader fra din iPods disk."
 },
 "eject": {
  "button": "Skub iPod ud",
  "label": "Skub iPod'en ud",
  "ejecting": {
   "mac": "Skubber ud…",
   "windows": "Fjerner sikkert…"
  },
  "head": {
   "mac": "iPod'en er skubbet ud",
   "windows": "iPod'en er fjernet sikkert"
  },
  "text": "Du kan tage den ud nu. RockWheel opdaterer sit bibliotek, når den starter, mens statuslinjen kører.",
  "textPlain": "Du kan tage den ud nu.",
  "busy": {
   "mac": "{pid, select, none {{by} bruger iPod'en, så den blev ikke skubbet ud. Afslut programmet, eller vent lidt, og prøv igen.} other {{by} (PID {pid}) bruger iPod'en, så den blev ikke skubbet ud. Afslut programmet, eller vent lidt, og prøv igen.}}",
   "windows": "{pid, select, none {{by} bruger iPod'en, så den blev ikke fjernet sikkert. Afslut programmet, eller vent lidt, og prøv igen.} other {{by} (PID {pid}) bruger iPod'en, så den blev ikke fjernet sikkert. Afslut programmet, eller vent lidt, og prøv igen.}}"
  },
  "busyUnknown": {
   "mac": "Noget bruger iPod'en, så den blev ikke skubbet ud. Luk alle vinduer på iPod'en, vent lidt, og prøv igen.",
   "windows": "Noget bruger iPod'en, så den blev ikke fjernet sikkert. Luk alle vinduer på iPod'en, vent lidt, og prøv igen."
  },
  "failed": {
   "mac": "iPod'en kunne ikke skubbes ud: {error}",
   "windows": "iPod'en kunne ikke fjernes sikkert: {error}"
  }
 },
 "digitGroup": "1.234 12.345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel skal bruge Windows-formatet (FAT32). Skiftet sletter alt på iPod'en; når RockWheel er installeret, bringer en synkronisering med iTunes din musik tilbage.",
  "linux": "RockWheel skal bruge Windows-formatet (FAT32). Skiftet sletter alt på iPod'en; når RockWheel er installeret, bringer en synkronisering med Finder på en Mac eller iTunes på en pc din musik tilbage."
 },
 "misplacedHead": "Denne iPods musikenhed ligger ikke der, hvor iPod classic skal bruge den",
 "misplacedText": "RockWheel starter kun fra det sted, hvor Apple lægger enheden. At formatere den igen der sletter alt på iPod'en.",
 "diskModeHead": "Start først iPod'en i Apples disktilstand",
 "diskModeText": "Sluk iPod'en (hold Play nede). Tænd den, og hold straks midterknappen og Play nede, indtil skærmen for disktilstand vises. Tilslut den så.",
 "unfinishedHead": "iPod'ens skift til Windows-formatet blev ikke færdigt",
 "unfinishedText": "RockWheel kan gøre det igen; det sletter iPod'en. Formatér den ikke i Windows.",
 "versionAsk": {
  "head": "RockWheel kunne ikke læse, hvilken Apple-software denne iPod har",
  "text": "Åbn Indstillinger › Om på iPod'en. Linjen Version skal vise {needs}.",
  "yes": "Der står {needs}"
 },
 "bootloaderReplace": "RockWheels bootloader erstatter Rockbox' bootloader: den starter stille, og Hold starter Apples software.",
 "bootloaderReplaceLater": "Rockbox' bootloader bliver på iPod'en, hvis den er der, indtil du vælger Geninstaller bootloader…, når filerne er kopieret. RockWheels starter stille, og Hold starter Apples software.",
 "reinstall": {
  "button": "Geninstaller bootloader…"
 },
 "remove": {
  "button": "Fjern RockWheel…",
  "head": "Fjern RockWheel fra denne iPod?",
  "text": {
   "mac": "iPod'en starter Apples software igen. Din musik bliver. RockWheels mappe bliver også: slet den i Finder, hvis du vil.",
   "windows": "iPod'en starter Apples software igen. Din musik bliver. RockWheels mappe bliver også: slet den i Stifinder, hvis du vil.",
   "linux": "iPod'en starter Apples software igen. Din musik bliver. RockWheels mappe bliver også: slet den i din filhåndtering, hvis du vil."
  },
  "go": "Fjern",
  "done": "RockWheel er fjernet",
  "doneText": "Fra nu af starter iPod'en Apples software. Din musik er der stadig."
 },
 "dfu": {
  "head": "Sæt iPod'en i dens opdateringstilstand",
  "why": "RockWheels bootloader kommer ind i iPod'ens egen hukommelse ved siden af Apples software.",
  "whyRemove": "RockWheels bootloader kommer ud af iPod'ens egen hukommelse, og Apples software starter som før.",
  "steps": [
   "Lad iPod'en være tilsluttet.",
   "Slå Hold-knappen til og fra igen.",
   "Hold Menu og midterknappen nede. Efter cirka 6 sekunder genstarter iPod'en.",
   "Bliv ved med at holde i cirka 8 sekunder mere, indtil skærmen forbliver sort. Slip så."
  ],
  "waiting": "Venter på iPod'en i opdateringstilstand …",
  "release": "Slip knapperne.",
  "sending": "Sender RockWheels bootloader",
  "sendingRemove": "Fjerner RockWheels bootloader",
  "listen": "Du hører et kort, højt bip, så to bip, dybt og højt, og iPod'en genstarter.",
  "restarting": "iPod'en genstarter",
  "done": "RockWheels bootloader er installeret",
  "linuxAsk": "Systemet beder om din adgangskode én gang, så RockWheel kan bruge iPod'ens opdateringstilstand, indtil denne computer genstarter.",
  "refused": "iPod'en tog ikke imod bootloaderen og starter som før. Hørte du én dyb tone eller to?",
  "oneTone": "Én tone",
  "twoTones": "To toner",
  "refusedOne": "Intet blev ændret. Hold Menu og midterknappen nede, indtil iPod'en genstarter, og prøv så igen.",
  "refusedTwo": "Der er ikke plads til den i iPod'ens hukommelse. Send logfilerne; intet blev ændret.",
  "outcomes": {
   "taken_over": {
    "mac": "Din Mac overtog iPod'en først. Et øjeblik efter at en iPod går i opdateringstilstand, indlæser macOS Apples gendannelse i den, og så kan RockWheel ikke bruge den. Intet blev ændret. Hold Menu og midterknappen nede, indtil iPod'en genstarter, og prøv så igen.",
    "windows": "Din pc overtog iPod'en først. Et øjeblik efter at en iPod går i opdateringstilstand, indlæser Windows Apples gendannelse i den, og så kan RockWheel ikke bruge den. Intet blev ændret. Hold Menu og midterknappen nede, indtil iPod'en genstarter, og prøv så igen."
   },
   "not_sent": "Bootloaderen nåede ikke frem til iPod'en. Intet blev ændret. Hold Menu og midterknappen nede, indtil iPod'en genstarter, og prøv så igen.",
   "damaged": "iPod'ens starthukommelse kan være beskadiget. Gendan den i Finder eller iTunes: det sletter den. Din musik kommer tilbage med en synkronisering.",
   "no_return": "iPod'en er ikke kommet tilbage. Viser dens skærm RockWheel, er bootloaderen installeret: vælg Synkroniser på den, eller sæt Indstillinger › Forbindelser › USB til Synkroniser.",
   "no_device": "iPod'en dukkede ikke op i opdateringstilstand. Prøv trinene igen.",
   "driver_missing": "Windows har ingen driver til iPod'ens opdateringstilstand. Installer iTunes fra Apples websted, og prøv så igen.",
   "permission": "RockWheel fik ikke lov til at bruge iPod'ens opdateringstilstand.",
   "several_devices": "Mere end én enhed er i opdateringstilstand. Lad kun denne iPod være tilsluttet, og prøv så igen.",
   "other_ipod": "En anden iPod var tilsluttet, så intet blev sendt. Lad kun denne iPod være tilsluttet, og prøv så igen.",
   "wrong_image": "Disse filers bootloader er ikke en, som denne RockWheel sender. Intet blev ændret."
  }
 }
});
