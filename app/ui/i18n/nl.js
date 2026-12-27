// RockWheel's window in nl: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("nl", {
 "checkButton": "Controleer iPod",
 "checking": "Controleren…",
 "fromFolder": "Installeer vanuit een map…",
 "footChecks": "Zoekt bij het openen naar nieuwe versies",
 "about": "Info",
 "sendLogs": "Logboeken versturen…",
 "showIn": {
  "mac": "Toon in Finder",
  "windows": "Toon in Verkenner",
  "linux": "Toon in map"
 },
 "download": "Download van {mb} MB",
 "searching": "Je iPod zoeken…",
 "connectHead": "Sluit je iPod aan",
 "connectText": {
  "mac": "Sluit hem aan met zijn kabel. Met de originele firmware zou hij in de Finder moeten verschijnen; zo niet, schakel dan eerst in de Finder het gebruik als schijf in.",
  "windows": "Sluit hem aan met zijn kabel. Met de originele firmware zou hij in Verkenner moeten verschijnen; zo niet, schakel dan eerst in iTunes 'Schijfgebruik inschakelen' voor hem in.",
  "linux": "Sluit hem aan met zijn kabel. Met de originele firmware hoort hij in je bestandsbeheerder te verschijnen; zo niet, zet dan eerst het gebruik als schijf aan in de Finder op een Mac of in iTunes op een pc."
 },
 "moreHead": "Er is meer dan één iPod aangesloten",
 "moreText": "{n, plural, one {Er is # iPod aangesloten. Laat alleen de iPod aangesloten waarop je installeert.} other {Er zijn # iPods aangesloten. Laat alleen de iPod aangesloten waarop je installeert.}}",
 "macHead": {
  "mac": "Deze iPod is geformatteerd voor Mac",
  "windows": "Deze iPod is niet geformatteerd voor Windows"
 },
 "macText": {
  "mac": "RockWheel heeft de Windows-indeling (FAT32) nodig. De overstap wist alles op de iPod; zodra RockWheel geïnstalleerd is, brengt synchroniseren met de Finder je muziek terug.",
  "windows": "RockWheel heeft de Windows-structuur (FAT32) nodig. Zet de iPod terug in iTunes op deze pc: zo krijgt hij FAT32 en wordt hij gewist. Synchroniseer hem eerst en installeer daarna RockWheel.",
  "linux": "RockWheel heeft het Windows-formaat (FAT32) nodig, en op Linux kan deze app het formaat nog niet wijzigen. Zet de iPod terug in iTunes op een Windows-pc (dat formatteert hem als FAT32 en wist hem), of wijzig het formaat met RockWheel op een Mac. Installeer daarna RockWheel."
 },
 "eraseHint": "Er wordt niets gewist voordat je op het volgende scherm ERASE typt.",
 "erase": {
  "head": "Deze iPod wissen voor RockWheel?",
  "text": "{name, select, none {De iPod omzetten naar de Windows-indeling (FAT32) wist alles erop: muziek, foto’s, podcasts en alle bestanden die je erop bewaart.} other {‘{name}’ omzetten naar de Windows-indeling (FAT32) wist alles erop: muziek, foto’s, podcasts en alle bestanden die je erop bewaart.}}",
  "steps": {
   "mac": [
    "Synchroniseer hem eerst met de Finder: alleen zo komen afspeelaantallen en beoordelingen sinds de laatste synchronisatie op je Mac.",
    "Zodra RockWheel geïnstalleerd is, synchroniseer je hem opnieuw: je muziek komt terug van je Mac. Foto’s en bestanden die alleen op de iPod staan niet."
   ],
   "windows": [
    "Synchroniseer hem eerst met iTunes: weergaven en beoordelingen sinds de laatste synchronisatie komen alleen zo op je pc.",
    "Zodra RockWheel geïnstalleerd is, synchroniseer je hem opnieuw: je muziek komt terug van je pc. Foto’s en bestanden die alleen op de iPod staan niet."
   ],
   "linux": [
    "Synchroniseer hem eerst met de Finder of iTunes, op de computer waarmee hij synchroniseert: weergaven en beoordelingen sinds de laatste synchronisatie komen alleen zo op die computer.",
    "Zodra RockWheel geïnstalleerd is, synchroniseer je hem daar opnieuw: je muziek komt terug. Foto’s en bestanden die alleen op de iPod staan niet."
   ]
  },
  "stays": "{model, select, photo {De software van Apple blijft op de iPod photo, naast RockWheel.} classic {De software van Apple blijft op de iPod classic, naast RockWheel.} other {De software van Apple blijft op de iPod Video, naast RockWheel.}}",
  "label": "Typ ERASE om te bevestigen",
  "note": {
   "mac": "macOS vraagt om je wachtwoord voordat er iets gewist wordt. Houd de iPod aangesloten tot RockWheel zegt dat het klaar is.",
   "windows": "Windows vraagt om je toestemming voordat er iets gewist wordt. Houd de iPod aangesloten tot RockWheel zegt dat het klaar is.",
   "linux": "Het systeem vraagt om je wachtwoord voordat er iets gewist wordt. Houd de iPod aangesloten tot RockWheel zegt dat het klaar is."
  },
  "cancel": "Annuleer",
  "button": "Wis en installeer"
 },
 "noVolumeHead": "Het muziekvolume van de iPod ontbreekt",
 "noVolumeText": {
  "mac": "De Mac ziet de iPod, maar heeft zijn muziekvolume niet geactiveerd. Wacht even, of koppel hem los en sluit hem opnieuw aan. Verschijnt hij dan nog niet, bijvoorbeeld na wissen dat niet afkwam, zet de iPod dan terug in de Finder: selecteer hem en klik op ‘Zet iPod terug’.",
  "windows": "Windows ziet de iPod, maar heeft hem geen stationsletter gegeven. Misschien is hij geformatteerd voor Mac: 'Controleer iPod' zegt het je.",
  "linux": "Linux ziet de iPod, maar heeft zijn muziekvolume niet aangekoppeld. Open de iPod in je bestandsbeheerder, of koppel hem los en sluit hem opnieuw aan."
 },
 "cantReadText": {
  "mac": "RockWheel mocht de iPod niet lezen. Sta het toe in Systeeminstellingen › Privacy en beveiliging › Bestanden en mappen › Verwijderbare volumes.",
  "windows": "RockWheel kon het station van de iPod niet lezen.",
  "linux": "RockWheel kon het station van de iPod niet lezen."
 },
 "classicRemountText": {
  "mac": "Het muziekvolume van de iPod is zo aangekoppeld dat RockWheel het niet kan gebruiken. RockWheel koppelt het opnieuw aan wanneer je begint.",
  "windows": "Het muziekvolume van de iPod is zo aangekoppeld dat RockWheel het niet kan gebruiken. RockWheel koppelt het opnieuw aan wanneer je begint.",
  "linux": "Het muziekvolume van de iPod is zo aangekoppeld dat RockWheel het niet kan gebruiken. RockWheel koppelt het opnieuw aan wanneer je begint; Linux kan om je wachtwoord vragen."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} vrij}}",
 "gb": "{n} GB",
 "noDevice": "Geen iPod",
 "onYourIpod": "Op je iPod",
 "latest": "Nieuwste",
 "available": "Beschikbaar",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Alleen originele firmware",
 "kindDev": "Ontwikkelversie",
 "kindUnfinished": "Update niet voltooid",
 "kindOther": "Firmware voor een andere speler ({target})",
 "noRockWheel": "Geen",
 "versionUnknown": "Onbekend",
 "latestUnknown": "—",
 "latestOffline": "Kon niet controleren",
 "latestChecking": "Controleren…",
 "noRelease": {
  "offline": "Deze computer is offline, dus RockWheel kan niet gedownload worden. Controleer de internetverbinding en probeer het opnieuw.",
  "unreachable": "GitHub was niet bereikbaar, dus RockWheel kan niet gedownload worden. Controleer de internetverbinding en probeer het opnieuw.",
  "answered": "GitHub antwoordde met een fout (HTTP {status}), dus RockWheel kan niet gedownload worden. Probeer het later opnieuw."
 },
 "offers": {
  "install": "RockWheel {to} kan geïnstalleerd worden. Je muziek blijft op de iPod, en de originele firmware ook.",
  "rockbox": "Rockbox. De instellingen ervan zouden bewaard worden in een map met de naam .rockbox-old.",
  "update": "Update {from} → {to} beschikbaar. Je instellingen, bibliotheek en afspeeltellingen blijven zoals ze zijn.",
  "up_to_date": "De iPod heeft de nieuwste versie, {version}.",
  "newer": "{version} is nieuwer dan de nieuwste uitgebrachte versie, {latest}.",
  "development_build": "Een ontwikkelversie: daarvoor wordt uit zichzelf geen versie aangeboden.",
  "unknown_version": "RockWheel, maar de versie is niet te lezen.",
  "no_release": "",
  "not_supported": "Deze iPod wordt niet ondersteund: RockWheel werkt op de iPod Video (5e en 5,5e generatie) en de iPod photo.",
  "no_build": "De nieuwste versie, {version}, heeft geen RockWheel voor deze iPod.",
  "finish": "De update naar {to} is niet voltooid. Tot die tijd start de iPod zijn vorige versie."
 },
 "go": {
  "install": "Installeer RockWheel {to}",
  "update": "Werk bij naar {to}",
  "reinstall": "Installeer {version} opnieuw",
  "finish": "Voltooi de update naar {to}",
  "erase": "Wis en installeer RockWheel…",
  "remount": "Opnieuw aankoppelen en doorgaan"
 },
 "passwordNote": {
  "mac": "macOS vraagt om je wachtwoord om de schijf van de iPod te lezen. 'Controleer iPod' schrijft niets.",
  "windows": "Windows vraagt om je toestemming om de schijf van de iPod te lezen. 'Controleer iPod' schrijft niets.",
  "linux": "Het systeem vraagt om je wachtwoord om de schijf van de iPod te openen. 'Controleer iPod' schrijft niets."
 },
 "goNote": {
  "mac": "macOS vraagt één keer om je wachtwoord, om de schijf van de iPod te controleren.",
  "windows": "Windows vraagt één keer om je toestemming, om de schijf van de iPod te controleren.",
  "linux": "Het systeem vraagt om je wachtwoord om de schijf van de iPod te openen."
 },
 "cancelledNote": {
  "mac": "Geannuleerd. Er is niets gewijzigd.",
  "windows": "Geannuleerd. Er is niets gewijzigd.",
  "linux": "Geannuleerd. Er is niets gewijzigd. Heb je voor dit account nog geen wachtwoord ingesteld, zoals op een nieuwe Steam Deck, open dan Konsole en typ passwd."
 },
 "resultHead": "Resultaten van de controle",
 "resultRaw": "Het volledige rapport",
 "cancelled": {
  "mac": "De controle is geannuleerd. Er is niets gelezen.",
  "windows": "De controle is geannuleerd. Er is niets gelezen.",
  "linux": "De controle is geannuleerd. Er is niets gelezen. Heb je voor dit account nog geen wachtwoord ingesteld, zoals op een nieuwe Steam Deck, open dan Konsole en typ passwd."
 },
 "failed": "De controle is mislukt: {error}",
 "rows": {
  "model": "Model",
  "format": "Structuur",
  "bootloader": "Bootloader",
  "partition": "Firmwarepartitie",
  "sector": "Sectorgrootte",
  "osos": "Hoofdimage van de firmware",
  "next": "Volgende image",
  "gap": "Ruimte na de bootloader",
  "maxBoot": "Grootste bootloader op zijn plek",
  "method": "Gelezen via",
  "patcherError": "ipodpatcher",
  "directError": "Direct lezen",
  "refused": "Geweigerd"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Een andere iPod (model {number})",
 "formatWin": "Windows (FAT32), 'winpod'",
 "formatMac": "Mac (HFS+), 'macpod'",
 "bootloaderYes": "{name, select, none {Geïnstalleerd, {n, plural, one {# byte} other {# bytes}}} other {Geïnstalleerd, {n, plural, one {# byte} other {# bytes}} ({name})}}",
 "bootloaderNo": "Niet geïnstalleerd",
 "bootloaderUnknown": "Onbekend: de schijf kon niet gelezen worden",
 "bytes": "{n, plural, one {# byte} other {# bytes}}",
 "osos": "op {offset}, lengte {length}, bootloader op +{entry}",
 "methods": {
  "authopen": "authopen van macOS",
  "direct": "direct lezen",
  "helper": "de hulp-app",
  "classic": "de eigen bestanden van de iPod"
 },
 "run": {
  "headUpdate": "Bijwerken naar {version}",
  "headFinish": "De update naar {version} voltooien",
  "headFolder": "Installeren vanuit een map",
  "sub": "Houd de iPod aangesloten.",
  "files": {
   "now": "{version} downloaden",
   "nowFolder": "De bestanden controleren",
   "done": "Gedownload en gecontroleerd",
   "doneFolder": "Bestanden gecontroleerd"
  },
  "ipod": {
   "now": "De iPod controleren",
   "nowNote": {
    "mac": "macOS vraagt om je wachtwoord",
    "windows": "Windows vraagt om toestemming",
    "linux": "Het systeem vraagt om je wachtwoord"
   },
   "done": "iPod gecontroleerd",
   "doneNote": "{model, select, photo {iPod photo, klaar voor de update} classic {iPod classic, klaar voor de update} other {iPod Video, klaar voor de update}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, klaar voor RockWheel} classic {iPod classic, klaar voor RockWheel} other {iPod Video, klaar voor RockWheel}}"
  },
  "erase": {
   "now": "De iPod wordt gewist en voor Windows ingedeeld",
   "nowNote": "Koppel de iPod niet los",
   "done": "Gewist en voor Windows ingedeeld",
   "checked": "{model, select, photo {iPod photo, ingedeeld voor Mac} classic {iPod classic, klaar om te formatteren} other {iPod Video, ingedeeld voor Mac}}"
  },
  "prepare": {
   "now": "De iPod voorbereiden om RockWheel te starten",
   "nowNote": {
    "mac": "",
    "windows": "Windows vraagt opnieuw om toestemming"
   },
   "done": "iPod klaar om RockWheel te starten",
   "doneNote": "De eigen firmware van de iPod blijft ook"
  },
  "copy": "RockWheel {version} kopiëren",
  "check": "De kopie controleren",
  "eject": {
   "mac": "Verwijderen",
   "windows": "Veilig verwijderen"
  },
  "filesOf": "{total, plural, one {{done} van # bestand} other {{done} van # bestanden}}",
  "mbOf": "{done} van {total} MB",
  "stop": "Stop",
  "stopping": "Stopt na dit bestand…"
 },
 "done": {
  "head": "RockWheel {version} staat op je iPod",
  "ejected": {
   "mac": "De iPod is verwijderd.",
   "windows": "De iPod is veilig verwijderd."
  },
  "next": "Koppel de iPod los. Hij start vanzelf opnieuw op met {version}.",
  "firstSteps": {
   "mac": [
    "Koppel de iPod los. Als hij niet vanzelf opnieuw opstart, houd dan Menu en de middelste knop ingedrukt tot hij dat doet.",
    "Sluit hem opnieuw aan. Hij verschijnt in de Finder als iPod: synchroniseer je muziek vanaf daar. Kies niet Zet terug in de Finder: dat wist de iPod en verwijdert RockWheel.",
    "Koppel hem los. De bibliotheek wordt geladen terwijl de voortgangsbalk loopt."
   ],
   "windows": [
    "Koppel de iPod los. Als hij niet vanzelf opnieuw opstart, houd dan Menu en de middelste knop ingedrukt tot hij dat doet.",
    "Sluit hem opnieuw aan. Hij verschijnt in iTunes als iPod: synchroniseer je muziek vanaf daar. Kies niet Zet terug in iTunes: dat wist de iPod en verwijdert RockWheel.",
    "Koppel hem los. De bibliotheek wordt geladen terwijl de voortgangsbalk loopt."
   ],
   "linux": [
    "Koppel de iPod los. Als hij niet vanzelf opnieuw opstart, houd dan Menu en de middelste knop ingedrukt tot hij dat doet.",
    "Sluit hem opnieuw aan. Synchroniseer je muziek met de Finder op een Mac of iTunes op een pc, of kopieer nummers erop in je bestandsbeheerder: de iPod voegt ze toe aan zijn bibliotheek. Zet hem niet terug: dat wist de iPod en verwijdert RockWheel.",
    "Koppel hem los. De bibliotheek wordt geladen terwijl de voortgangsbalk loopt."
   ]
  },
  "convertedStep": "Sluit hem opnieuw aan. Hij verschijnt in de Finder als iPod: synchroniseer hem daar, dan komt je muziek terug van je Mac. Kies niet Zet terug in de Finder: dat wist de iPod en verwijdert RockWheel.",
  "firstNote": "{model, select, photo {Wil je in plaats daarvan de originele firmware starten, zet dan de Hold-schakelaar aan tijdens het opstarten.} classic {Wil je in plaats daarvan de software van Apple starten, zet dan de Hold-schakelaar aan tijdens het opstarten.} other {Wil je in plaats daarvan de originele firmware starten, bijvoorbeeld voor video, zet dan de Hold-schakelaar aan tijdens het opstarten.}}",
  "rewritten": "{n, plural, one {# bestand is twee keer geschreven: de eerste kopie las niet hetzelfde terug.} other {# bestanden zijn twee keer geschreven: de eerste kopie las niet hetzelfde terug.}}",
  "gamesMissing": "Deze bestanden hebben geen extra spellen, dus de spellen zijn gelaten zoals ze waren.",
  "button": "Gereed",
  "classicNote": {
   "mac": "Kies in de Finder niet Werk bij of Herstel: bijwerken verwijdert de bootloader van RockWheel, en herstellen wist de iPod.",
   "windows": "Kies in iTunes niet Werk bij of Herstel: bijwerken verwijdert de bootloader van RockWheel, en herstellen wist de iPod.",
   "linux": "Kies in de Finder of iTunes niet Werk bij of Herstel: bijwerken verwijdert de bootloader van RockWheel, en herstellen wist de iPod."
  },
  "bootloaderOffered": "De bootloader van deze iPod is misschien nog niet die van RockWheel: Installeer bootloader opnieuw… zet hem erin via de updatemodus van de iPod.",
  "bootloaderIfApple": "Koppel de iPod los. Zijn bestanden zijn bijgewerkt. Start hij daarna de software van Apple, dan zet Installeer bootloader opnieuw… de bootloader van RockWheel erop.",
  "rockboxBootloaderStays": "Koppel de iPod los. Zijn bestanden zijn bijgewerkt, en de bootloader van Rockbox start ze, als hij er is. Installeer bootloader opnieuw… vervangt hem door die van RockWheel, die er ook op komt als in plaats daarvan de software van Apple start.",
  "descriptionUnread": {
   "mac": "De Finder zal deze iPod tonen als een model van 120 GB: RockWheel kon deze keer niet lezen hoe de iPod zichzelf beschrijft. Om dat te verhelpen, sluit je hem opnieuw aan in de schijfmodus van Apple en open je RockWheel.",
   "windows": "iTunes zal deze iPod tonen als een model van 120 GB: RockWheel kon deze keer niet lezen hoe de iPod zichzelf beschrijft. Om dat te verhelpen, sluit je hem opnieuw aan in de schijfmodus van Apple, open je RockWheel en geef je toestemming wanneer Windows erom vraagt.",
   "linux": "De Finder en iTunes zullen deze iPod tonen als een model van 120 GB: RockWheel kon deze keer niet lezen hoe de iPod zichzelf beschrijft. Om dat te verhelpen, sluit je hem opnieuw aan in de schijfmodus van Apple, open je RockWheel en typ je je wachtwoord wanneer erom gevraagd wordt."
  },
  "descriptionUnsaved": {
   "mac": "De Finder zal deze iPod tonen als een model van 120 GB: RockWheel kon niet opslaan hoe de iPod zichzelf beschrijft.",
   "windows": "iTunes zal deze iPod tonen als een model van 120 GB: RockWheel kon niet opslaan hoe de iPod zichzelf beschrijft.",
   "linux": "De Finder en iTunes zullen deze iPod tonen als een model van 120 GB: RockWheel kon niet opslaan hoe de iPod zichzelf beschrijft."
  }
 },
 "errors": {
  "no_room": {
   "head": "De iPod heeft {short_mb} MB meer vrije ruimte nodig",
   "text": {
    "mac": "Maak wat ruimte vrij (verwijder een paar albums in de Finder) en probeer het opnieuw. Er is niets gewijzigd op de iPod.",
    "windows": "Maak wat ruimte vrij (verwijder een paar albums in iTunes) en probeer het opnieuw. Er is niets gewijzigd op de iPod.",
    "linux": "Maak wat ruimte vrij (verwijder wat muziek van de iPod) en probeer het opnieuw. Er is niets gewijzigd op de iPod."
   }
  },
  "download": {
   "head": "RockWheel kon niet gedownload worden",
   "text": "Controleer de internetverbinding en druk op Ga door."
  },
  "damaged": {
   "head": "De download is beschadigd",
   "text": "De controlesommen kloppen niet, dus er is niets gekopieerd. Probeer het later opnieuw."
  },
  "unknown_bootloader": {
   "head": "De bootloader is niet de verwachte",
   "text": "De bootloader van de versie is er geen die deze app kent. Er is niets gekopieerd."
  },
  "missing": {
   "head": "Die map heeft geen RockWheel voor deze iPod",
   "text": "Kies een versiemap van RockWheel, of een buildmap met rockbox.zip erin."
  },
  "no_build": {
   "head": "Deze versie heeft geen RockWheel voor deze iPod",
   "text": "Installeer vanuit een map met RockWheel voor deze iPod, of wacht op een versie die het heeft. Er is niets gewijzigd."
  },
  "archive": {
   "head": "De bestanden zijn niet te lezen",
   "text": "Het firmwarearchief is beschadigd of is geen RockWheel voor deze iPod. Er is niets gekopieerd."
  },
  "files": {
   "head": "De bestanden zijn niet te lezen",
   "text": "Kopieer het rapport voor een probleemmelding."
  },
  "no_ipod": {
   "head": "De iPod is niet aangesloten",
   "text": "Sluit hem aan en druk op Ga door."
  },
  "no_volume": {
   "head": "Het muziekvolume van de iPod ontbreekt",
   "text": "Wacht even, of koppel de iPod los en sluit hem opnieuw aan, en druk dan op Ga door."
  },
  "more_than_one": {
   "head": "Er is meer dan één iPod aangesloten",
   "text": "Laat alleen de iPod aangesloten waarop je installeert."
  },
  "mac_formatted": {
   "head": {
    "mac": "Deze iPod is geformatteerd voor Mac",
    "windows": "Deze iPod is niet geformatteerd voor Windows"
   },
   "text": {
    "mac": "RockWheel heeft de Windows-indeling (FAT32) nodig. Ga terug en kies ‘Wis en installeer RockWheel…’ om die te wijzigen. Er is niets gewijzigd.",
    "windows": "RockWheel heeft de Windows-structuur (FAT32) nodig. Zet de iPod terug in iTunes op deze pc: zo krijgt hij FAT32 en wordt hij gewist. Er is niets gewijzigd.",
    "linux": "RockWheel heeft het Windows-formaat (FAT32) nodig, en op Linux kan deze app het formaat nog niet wijzigen. Zet de iPod terug in iTunes op een Windows-pc, of wijzig het formaat met RockWheel op een Mac. Er is niets gewijzigd."
   }
  },
  "erase_failed": {
   "head": "De iPod kon niet worden gewist",
   "text": "De nieuwe indeling is niet overgenomen: de iPod is zoals hij was, ingedeeld voor Mac, met je muziek. Sluit hem opnieuw aan en probeer het nog eens."
  },
  "erase_half": {
   "head": "De iPod is half gewist",
   "text": "Op de schijf staat nu geen van beide indelingen meer volledig. Zet hem terug in de Finder: selecteer de iPod en klik op ‘Zet iPod terug’, dan krijgt hij de software van Apple en de Mac-indeling terug. Start daarna RockWheel opnieuw. Ziet de Finder de iPod niet, zet hem dan eerst in de schijfmodus: houd Menu en Select ingedrukt tot hij herstart, daarna Select en Play."
  },
  "format_failed": {
   "head": "De iPod kon niet worden ingedeeld",
   "text": "Hij is gewist en zijn nieuwe muziekvolume kon niet worden geschreven. Zet hem terug in de Finder: selecteer de iPod en klik op ‘Zet iPod terug’. Start daarna RockWheel opnieuw."
  },
  "erase_not_seen": {
   "head": "De Mac heeft de nieuwe indeling van de iPod niet gezien",
   "text": "De iPod is gewist en voor Windows ingedeeld, en de software van Apple start er nog steeds op. Koppel hem los, sluit hem opnieuw aan en start RockWheel: de installatie gaat daar verder. Zodra RockWheel geïnstalleerd is, synchroniseer je de iPod met de Finder om je muziek terug te krijgen."
  },
  "convert_refused": {
   "head": "RockWheel kan de indeling van deze iPod niet wijzigen",
   "text": "Zijn schijf is niet ingedeeld zoals RockWheel verwacht voor een iPod Video, photo of classic, dus is er niets gewist. Kopieer het rapport voor een issue."
  },
  "not_supported": {
   "head": "Deze iPod wordt niet ondersteund",
   "text": "RockWheel werkt op de iPod Video (5e en 5,5e generatie), de iPod photo en de iPod classic. Er is niets gewijzigd."
  },
  "not_supported_layout": {
   "head": "Deze iPod wordt niet ondersteund",
   "text": {
    "mac": "RockWheel werkt op de iPod Video (5e en 5,5e generatie) en de iPod photo, en de schijf van deze iPod is niet ingedeeld zoals die van hen. Is het er een van, zet hem dan terug in de Finder (dat wist hem) en installeer daarna RockWheel. Er is niets gewijzigd.",
    "windows": "RockWheel werkt op de iPod Video (5e en 5,5e generatie) en de iPod photo, en de schijf van deze iPod is niet ingedeeld zoals die van hen. Is het er een van, zet hem dan terug in iTunes of Apple Devices (dat wist hem) en installeer daarna RockWheel. Er is niets gewijzigd.",
    "linux": "RockWheel werkt op de iPod Video (5e en 5,5e generatie) en de iPod photo, en de schijf van deze iPod is niet ingedeeld zoals de hunne. Als het er een van is, zet hem dan terug in de Finder op een Mac of in iTunes op een pc (dat wist hem) en installeer daarna RockWheel. Er is niets gewijzigd."
   }
  },
  "old_firmware": {
   "head": "Deze iPod heeft eerst de nieuwste software van Apple nodig",
   "text": {
    "mac": "Hij heeft de software {has} van Apple, en RockWheel heeft {needs} nodig. Selecteer de iPod in de Finder en klik op Werk bij, niet op Herstel: bijwerken houdt je muziek. Start daarna RockWheel opnieuw. Er is niets gewijzigd.",
    "windows": "Hij heeft de software {has} van Apple, en RockWheel heeft {needs} nodig. Selecteer de iPod in iTunes en klik op Werk bij, niet op Herstel: bijwerken houdt je muziek. Start daarna RockWheel opnieuw. Er is niets gewijzigd.",
    "linux": "Hij heeft de software {has} van Apple, en RockWheel heeft {needs} nodig. Selecteer de iPod in de Finder op een Mac of in iTunes op een pc en klik op Werk bij, niet op Herstel: bijwerken houdt je muziek. Start daarna RockWheel opnieuw. Er is niets gewijzigd."
   },
   "classicWhy": "Werk hem bij voordat RockWheel erop komt: een latere update verwijdert de bootloader van RockWheel."
  },
  "unreadable": {
   "head": "De iPod is niet te lezen",
   "text": "Sluit hem opnieuw aan en druk op Ga door."
  },
  "not_allowed": {
   "head": "Het wachtwoord is niet geaccepteerd",
   "text": {
    "mac": "Om de schijf van de iPod te lezen en voor te bereiden is het wachtwoord van een beheerder nodig. Er is niets gewijzigd.",
    "windows": "Om de schijf van de iPod te lezen en voor te bereiden is het wachtwoord van een beheerder nodig. Er is niets gewijzigd.",
    "linux": "Om de schijf van de iPod te lezen en voor te bereiden is het wachtwoord van een beheerder nodig. Er is niets gewijzigd. Heb je voor dit account nog geen wachtwoord ingesteld, zoals op een nieuwe Steam Deck, open dan Konsole en typ passwd."
   }
  },
  "no_password": {
   "head": "Het systeem kon niet om je wachtwoord vragen",
   "text": "Om de schijf van de iPod te openen is je wachtwoord nodig. Stel op een Steam Deck eerst een wachtwoord in: open Konsole en typ passwd. Probeer het daarna opnieuw. Er is niets gewijzigd."
  },
  "no_udisks": {
   "head": "RockWheel heeft udisks2 nodig",
   "text": "Het vindt en opent de iPod via udisks2, dat niet draait op deze computer. Installeer het udisks2-pakket van je systeem, of installeer RockWheel met het script in een terminal."
  },
  "no_bootloader_file": {
   "head": "Met deze bestanden kan geen nieuwe iPod voorbereid worden",
   "text": "Een eerste installatie heeft de bootloader van de versie voor deze iPod nodig. Kies een versiemap, of installeer de nieuwste versie. Er is niets gewijzigd."
  },
  "prepare_refused": {
   "head": "De iPod kan niet voorbereid worden",
   "text": "De firmware is niet ingedeeld zoals verwacht. Kopieer het rapport voor een probleemmelding. Er is niets gewijzigd."
  },
  "restore_ipod": {
   "head": "RockWheel kan niet worden geïnstalleerd op de firmware van deze iPod",
   "text": {
    "mac": "De firmwarepartitie is zo ingedeeld dat het installatieprogramma die niet veilig kan wijzigen, dus er is niets gewijzigd. Als je de iPod in de Finder terugzet, wordt die opnieuw ingedeeld: selecteer hem en klik op ‘Zet iPod terug’. Dat wist de iPod en verwijdert wijzigingen die andere apps in de software van Apple erop hebben gemaakt; synchroniseer daarna je muziek opnieuw. Installeer dan RockWheel.",
    "windows": "De firmwarepartitie is zo ingedeeld dat het installatieprogramma die niet veilig kan wijzigen, dus er is niets gewijzigd. Als je de iPod in iTunes of Apple Devices terugzet, wordt die opnieuw ingedeeld. Dat wist de iPod en verwijdert wijzigingen die andere apps in de software van Apple erop hebben gemaakt; synchroniseer daarna je muziek opnieuw. Installeer dan RockWheel.",
    "linux": "De firmwarepartitie is zo ingedeeld dat het installatieprogramma haar niet veilig kan wijzigen, dus er is niets gewijzigd. De iPod terugzetten in de Finder op een Mac of in iTunes op een pc deelt haar opnieuw in. Dat wist de iPod en verwijdert wijzigingen die andere apps in de software van Apple erop hebben gemaakt; zet je muziek er daarna weer op. Installeer dan RockWheel."
   }
  },
  "cut_short": {
   "head": "De laatste installatie is afgebroken",
   "text": {
    "mac": "De kopie op deze computer van wat die installatie wijzigde, is beschadigd of ontbreekt, dus RockWheel kan die niet afmaken of ongedaan maken. De firmware van de iPod is misschien half gewijzigd: zet de iPod terug in de Finder (selecteer hem en klik op ‘Zet iPod terug’; dat wist hem) en installeer daarna RockWheel.",
    "windows": "De kopie op deze computer van wat die installatie wijzigde, is beschadigd of ontbreekt, dus RockWheel kan die niet afmaken of ongedaan maken. De firmware van de iPod is misschien half gewijzigd: zet de iPod terug in iTunes of Apple Devices (dat wist hem) en installeer daarna RockWheel.",
    "linux": "De kopie op deze computer van wat die installatie wijzigde, is beschadigd of ontbreekt, dus RockWheel kan haar niet afmaken of ongedaan maken. De firmware van de iPod kan half gewijzigd zijn: zet de iPod terug in de Finder op een Mac of in iTunes op een pc (dat wist hem) en installeer daarna RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel kon geen reservekopie bewaren",
   "text": "Het bewaart eerst op deze computer een kopie van wat het wijzigt, en dat lukte niet. Er is niets gewijzigd."
  },
  "backup_room": {
   "head": "Er is geen ruimte voor de reservekopie op deze computer",
   "text": "Voordat RockWheel de iPod wijzigt, bewaart het op deze computer een kopie van wat het wijzigt, en daarvoor is {short_mb} MB vrije ruimte nodig. Maak wat ruimte vrij en druk op Ga door. Er is niets gewijzigd."
  },
  "unmount": {
   "head": "De iPod is in gebruik",
   "text": "{by, select, none {Sluit alle vensters op de iPod en druk op Ga door. Er is niets gewijzigd.} other {{by} gebruikt de iPod. Stop het en druk op Ga door. Er is niets gewijzigd.}}"
  },
  "rolled_back": {
   "head": "De iPod kon niet voorbereid worden",
   "text": "Wat geschreven is, las niet hetzelfde terug, dus RockWheel heeft de iPod teruggezet zoals hij was. Sluit hem opnieuw aan en druk op Ga door om het opnieuw te proberen."
  },
  "restore_failed": {
   "head": "De iPod is half voorbereid achtergebleven",
   "text": "RockWheel heeft op deze computer bewaard wat het wijzigde. Sluit de iPod opnieuw aan en druk op Ga door: eerst voltooit of herstelt het de wijziging. Als de iPod intussen niet opstart, werkt zijn schijfmodus nog: houd de middelste knop en Play ingedrukt terwijl hij opnieuw opstart."
  },
  "backup_copy": {
   "head": "RockWheel kon zijn reservekopie niet bewaren",
   "text": "De reservekopie van de iPod kon niet naar de eigen map van de app gekopieerd worden, dus hij bleef waar het rapport zegt. Kopieer het rapport voor een probleemmelding."
  },
  "fda_refused": {
   "head": "macOS weigert de schijf van de iPod nog steeds",
   "text": "Volledige schijftoegang staat aan, en toch liet macOS RockWheel niet bij de schijf van de iPod. Kopieer het rapport voor een probleemmelding. Er is niets gewijzigd."
  },
  "prepare_failed": {
   "head": "De iPod kon niet voorbereid worden",
   "text": "Er is niets gewijzigd op de iPod. Details vertelt waarom; druk op Ga door om het opnieuw te proberen, en kopieer het rapport als het weer gebeurt."
  },
  "check_unknown": {
   "head": "De schijf van de iPod kon niet gelezen worden",
   "text": "Sluit de iPod opnieuw aan en druk op Ga door. Er is niets gewijzigd."
  },
  "check_failed": {
   "head": "De iPod kon niet gecontroleerd worden",
   "text": "Sluit de iPod opnieuw aan en druk op Ga door. Er is niets gewijzigd."
  },
  "ipod_changed": {
   "head": "De iPod is veranderd",
   "text": "Sluit alleen de iPod aan waarmee je begon, en probeer het dan opnieuw."
  },
  "write": {
   "head": "Het kopiëren is gestopt",
   "text": "Sluit de iPod opnieuw aan en druk op Ga door: de update gaat vanaf hier verder. Tot die tijd start de iPod zijn vorige versie."
  },
  "full": {
   "head": "De iPod is vol",
   "text": "Maak wat ruimte vrij en druk op Ga door. Tot die tijd start de iPod zijn vorige versie."
  },
  "read": {
   "head": "De kopie kon niet teruggelezen worden",
   "text": "Sluit de iPod opnieuw aan en druk op Ga door om hem opnieuw te controleren."
  },
  "remount": {
   "head": "De kopie kon niet gecontroleerd worden",
   "text": "{by, select, none {Sluit alle Finder-vensters op de iPod en druk op Ga door.} other {{by} gebruikt de iPod. Stop het en druk op Ga door.}}",
   "lost": "Het muziekvolume van de iPod werd niet opnieuw aangekoppeld nadat RockWheel het voor de controle had afgekoppeld. Sluit de iPod opnieuw aan en druk op Ga door om de kopie opnieuw te controleren.",
   "otherDisk": "Het volume van de iPod kwam terug op een schijf waarvan RockWheel niet kan bevestigen dat het deze iPod is, dus er is niets van gelezen. Sluit alleen de iPod aan waarmee je begon, en druk op Ga door.",
   "busy": "Het volume van de iPod bleef in gebruik, dus het kon niet voor de controle worden afgekoppeld, en macOS zei niet wat het gebruikte. Stop elke app die de iPod zou kunnen gebruiken en druk op Ga door."
  },
  "mismatch": {
   "head": "De kopie klopte twee keer niet",
   "text": "Een bestand las anders terug nadat het opnieuw geschreven was. De iPod heeft misschien een schijfprobleem: kopieer het rapport voor een probleemmelding en druk dan op Ga door om het nog één keer te proberen."
  },
  "generic": {
   "head": "Er is iets misgegaan",
   "text": "Kopieer het rapport voor een probleemmelding."
  },
  "afterErase": "De iPod is gewist en heeft nu de Windows-indeling; de software van Apple start er nog steeds op. Klik op ‘Ga door’ om RockWheel te installeren. Zodra het geïnstalleerd is, synchroniseer je de iPod met de Finder om je muziek terug te krijgen.",
  "erasedNote": "De iPod is al gewist en heeft de Windows-indeling: zodra RockWheel geïnstalleerd is, synchroniseer je hem met de Finder om je muziek terug te krijgen.",
  "nothingChanged": "Er is niets gewijzigd.",
  "cancelledHead": "Het wachtwoordvenster is geannuleerd",
  "classic_erase_failed": {
   "head": "De iPod kon niet gewist worden",
   "text": "Zijn nieuwe indeling is niet gelukt: de iPod is zoals hij was, met je muziek. Sluit hem opnieuw aan en probeer het nog eens."
  },
  "classic_unfinished": {
   "head": "De overstap van de iPod naar de Windows-indeling is niet afgerond",
   "text": "De iPod is gewist. Sluit hem opnieuw aan in de schijfmodus van Apple en open RockWheel: het formatteert de iPod nog een keer. Formatteer hem niet in Windows."
  },
  "classic_damaged": {
   "head": "De schijf van de iPod kon niet teruggezet worden zoals hij was",
   "text": "De iPod is gewist. Herstel hem in de Finder of iTunes: dat formatteert hem opnieuw, en een synchronisatie brengt je muziek terug. Kopieer het rapport voor een issue."
  },
  "classic_not_seen": {
   "head": "De computer heeft de nieuwe indeling van de iPod niet gezien",
   "text": "De iPod is gewist en ingedeeld voor Windows. Koppel hem los, sluit hem opnieuw aan in de schijfmodus van Apple en open RockWheel: het installeert vanaf daar."
  },
  "remove_failed": {
   "head": "RockWheel kon niet verwijderd worden",
   "text": "Er is niets gewijzigd. De details zeggen waarom."
  },
  "remove_damaged": {
   "head": "De firmwarepartitie van de iPod is misschien beschadigd",
   "text": "Wat geschreven is, las niet hetzelfde terug, en de oude inhoud kon niet teruggezet worden. Herstel de iPod in de Finder of iTunes: dat wist hem, en een synchronisatie brengt je muziek terug. Kopieer het rapport voor een issue."
  },
  "remove_nothing": {
   "head": "Er staat geen bootloader van RockWheel op deze iPod",
   "text": "Hij start de software van Apple al. Er is niets gewijzigd."
  }
 },
 "stopped": {
  "head": "Gestopt",
  "text": "De update is niet voltooid. Tot die tijd start de iPod zijn vorige versie. De app biedt de volgende keer aan hem te voltooien.",
  "textEarly": "Er is niets gewijzigd op de iPod."
 },
 "copyReport": "Kopieer rapport",
 "copied": "Gekopieerd",
 "continueButton": "Ga door",
 "finishButton": "Voltooi de update",
 "back": "Terug",
 "details": "Details",
 "fda": {
  "head": "Geef RockWheel toegang tot de schijf van de iPod",
  "text": "macOS liet RockWheel de schijf van de iPod niet lezen of voorbereiden, zelfs niet met je wachtwoord. Het heeft één keer volledige schijftoegang nodig:",
  "steps": [
   "Open Systeeminstellingen › Privacy en beveiliging › Volledige schijftoegang.",
   "Zet RockWheel aan. Staat het niet in de lijst, voeg het dan toe met +: het staat in Apps.",
   "Als macOS vraagt om RockWheel te stoppen, laat dat toe en open het opnieuw.",
   "Druk op Probeer opnieuw."
  ],
  "open": "Open Privacy en beveiliging",
  "again": "Probeer opnieuw",
  "note": "RockWheel gebruikt het alleen voor de schijf van de iPod. Je kunt de toegang daarna weer uitzetten."
 },
 "options": {
  "head": "Opties",
  "games": {
   "title": "Extra spellen",
   "text": "Acht spellen van Rockbox in Extra's › Spelletjes, bijgewerkt bij elke update.",
   "always": "{games} zijn er altijd.",
   "pendingOn": "De extra spellen worden toegevoegd als je installeert of bijwerkt.",
   "pendingOff": "De extra spellen worden verwijderd als je installeert of bijwerkt.",
   "pendingAdd": "{n, plural, one {{games} wordt toegevoegd als je installeert of bijwerkt.} other {{games} worden toegevoegd als je installeert of bijwerkt.}}",
   "pendingDrop": "{n, plural, one {{games} wordt verwijderd als je installeert of bijwerkt.} other {{games} worden verwijderd als je installeert of bijwerkt.}}",
   "noIpod": "Sluit de iPod aan om te kiezen.",
   "noGames": "De nieuwste versie heeft geen extra spellen voor deze iPod.",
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
    "solitaire": "Patience",
    "jewels": "Juwelen",
    "minesweeper": "Mijnenveger",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Afspeellijstmappen",
   "text": {
    "mac": "De Finder synchroniseert geen afspeellijstmappen naar deze iPod. Haal ze over uit Muziek, dan verschijnen ze na je volgende synchronisatie.",
    "windows": "iTunes synchroniseert geen afspeellijstmappen naar deze iPod. Haal ze over uit iTunes, dan verschijnen ze na je volgende synchronisatie."
   },
   "more": {
    "mac": "Als je je mappen wijzigt, haal ze dan opnieuw over. Alleen de namen van de mappen en welke afspeellijsten erin zitten gaan naar de iPod.",
    "windows": "Als je je mappen wijzigt, haal ze dan opnieuw over. Alleen de namen van de mappen en welke afspeellijsten erin zitten gaan naar de iPod."
   },
   "hint": {
    "mac": "macOS vraagt één keer of RockWheel je afspeellijsten in Muziek mag lezen.",
    "windows": "Hiervoor is iTunes van de website van Apple nodig: die uit de Microsoft Store is niet te lezen."
   },
   "go": {
    "mac": "Haal over uit Muziek",
    "windows": "Haal over uit iTunes"
   },
   "reading": {
    "mac": "Je afspeellijsten in Muziek lezen…",
    "windows": "Je afspeellijsten in iTunes lezen…"
   },
   "done": "{folders, plural, one {# map met {playlists, plural, one {# afspeellijst} other {# afspeellijsten}} erin is naar de iPod gegaan. Hij verschijnt na je volgende synchronisatie.} other {# mappen met {playlists, plural, one {# afspeellijst} other {# afspeellijsten}} erin zijn naar de iPod gegaan. Ze verschijnen na je volgende synchronisatie.}}",
   "none": {
    "mac": "Muziek heeft geen afspeellijstmappen, dus er is niets geschreven: de iPod houdt de mappen die hij heeft. Is Muziek net geopend, wacht dan tot je bibliotheek geladen is en probeer het opnieuw.",
    "windows": "iTunes heeft geen afspeellijstmappen, dus er is niets geschreven: de iPod houdt de mappen die hij heeft. Is iTunes net geopend, wacht dan tot je bibliotheek geladen is en probeer het opnieuw."
   },
   "needsRockWheel": "Installeer eerst RockWheel, want de mappen gaan naar zijn eigen map op de iPod.",
   "openAutomation": "Open Privacy en beveiliging",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel mag Muziek niet lezen. Zet in Systeeminstellingen › Privacy en beveiliging › Automatisering Muziek aan onder RockWheel en probeer het opnieuw. Er is niets geschreven.",
     "windows": "iTunes weigerde. Er is niets geschreven."
    },
    "no_answer": {
     "mac": "Muziek antwoordde niet. Open Muziek, sluit alle vensters die het toont en probeer het opnieuw. Er is niets geschreven.",
     "windows": "iTunes antwoordde niet. Open iTunes, sluit alle vensters die het toont en probeer het opnieuw. Er is niets geschreven."
    },
    "no_itunes": "iTunes was niet bereikbaar. Installeer iTunes van de website van Apple (die uit de Microsoft Store is niet te lezen), open het één keer en probeer het opnieuw. Er is niets geschreven.",
    "unreadable": {
     "mac": "Het antwoord van Muziek was niet te lezen. Er is niets geschreven.",
     "windows": "Het antwoord van iTunes was niet te lezen. Er is niets geschreven."
    },
    "failed": {
     "mac": "Het lezen van de afspeellijsten in Muziek is mislukt. Er is niets geschreven.",
     "windows": "Het lezen van de afspeellijsten in iTunes is mislukt. Er is niets geschreven."
    },
    "no_rockwheel": "Installeer eerst RockWheel: de mappen gaan naar zijn eigen map op de iPod. Er is niets geschreven.",
    "no_ipod": "Sluit de iPod aan en probeer het opnieuw. Er is niets geschreven.",
    "more_than_one": "Er is meer dan één iPod aangesloten. Laat er maar één aangesloten en probeer het opnieuw. Er is niets geschreven.",
    "mac_formatted": "Deze iPod heeft eerst de Windows-structuur (FAT32) nodig. Er is niets geschreven.",
    "no_volume": "Het muziekvolume van de iPod ontbreekt. Wacht even en probeer het opnieuw. Er is niets geschreven.",
    "ipod_changed": "De iPod veranderde terwijl de afspeellijsten gelezen werden. Sluit hem opnieuw aan en probeer het opnieuw. Er is niets geschreven.",
    "write": "De mappen konden niet naar de iPod geschreven worden. Sluit hem opnieuw aan en haal ze opnieuw over.",
    "generic": "Er is iets misgegaan. Er is niets geschreven."
   }
  },
  "covers": {
   "title": "Illustraties",
   "line": {
    "awaitingSync": "Illustraties zijn nog niet gesynchroniseerd. Synchroniseer je iPod.",
    "waiting": "{n, plural, one {# illustratie is nog niet gesynchroniseerd. Synchroniseer opnieuw.} other {# illustraties zijn nog niet gesynchroniseerd. Synchroniseer opnieuw.}}",
    "cantShow": "{n, plural, one {# illustratie kan niet op de iPod worden getoond. Klik op de knop hieronder om er een kopie van te maken die hij kan tonen.} other {# illustraties kunnen niet op de iPod worden getoond. Klik op de knop hieronder om er kopieën van te maken die hij kan tonen.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# nummer heeft geen illustratie in Muziek. Voeg die toe in Muziek en synchroniseer dan.} other {# nummers hebben geen illustratie in Muziek. Voeg die toe in Muziek en synchroniseer dan.}}",
     "windows": "{n, plural, one {# nummer heeft geen illustratie in iTunes. Voeg die toe in iTunes en synchroniseer dan.} other {# nummers hebben geen illustratie in iTunes. Voeg die toe in iTunes en synchroniseer dan.}}",
     "linux": "{n, plural, one {# nummer heeft geen illustratie in de app waarmee je synchroniseert. Voeg die daar toe en synchroniseer dan.} other {# nummers hebben geen illustratie in de app waarmee je synchroniseert. Voeg die daar toe en synchroniseer dan.}}"
    },
    "blurry": "Sommige illustraties zien er wazig uit in het hoofdmenu. Kies 'Sync-illustraties opnieuw maken' op de iPod en synchroniseer dan.",
    "allFine": "Alle illustraties staan op de iPod."
   },
   "go": "Maak illustraties voor handmatig toegevoegde nummers",
   "goCount": "{n, plural, one {Maak illustraties voor # handmatig toegevoegd nummer} other {Maak illustraties voor # handmatig toegevoegde nummers}}",
   "synced": "Gesynchroniseerde nummers krijgen hun illustraties van je computer.",
   "allSynced": "Alle nummers op deze iPod zijn gesynchroniseerd. Hun illustraties komen van je computer."
  },
  "extcovers": {
   "hint": "De afbeeldingen komen uit de nummers zelf, of uit cover.jpg of folder.jpg ernaast.",
   "stop": "Stop",
   "stopping": "Stoppen…",
   "reading": "Nummers op de iPod lezen…",
   "readingCount": "Nummers op de iPod lezen… {done} van {total}",
   "making": "Illustraties maken… {done} van {total}",
   "writing": "Illustraties naar de iPod schrijven…",
   "done": "{n, plural, one {# illustratie is naar de iPod gegaan.} other {# illustraties zijn naar de iPod gegaan.}}",
   "leftOut": "{n, plural, one {# paste niet meer. De iPod maakt die zelf als hij kan.} other {# pasten niet meer. De iPod maakt zelf die hij kan.}}",
   "clashing": "{n, plural, one {# afbeelding is aan de iPod overgelaten: die begint en eindigt als een andere, en de iPod zou ze verwarren.} other {# afbeeldingen zijn aan de iPod overgelaten: elk begint en eindigt als een andere, en de iPod zou ze verwarren.}}",
   "undecodable": "{n, plural, one {# afbeelding kon niet gelezen worden.} other {# afbeeldingen konden niet gelezen worden.}}",
   "eject": "Werp hem uit, dan verschijnen ze zodra hij zijn bibliotheek heeft bijgewerkt.",
   "noPictures": "Geen van de handmatig toegevoegde nummers heeft een afbeelding, in het nummer of ernaast.",
   "allKnown": "De iPod heeft de illustraties van alle handmatig toegevoegde nummers al.",
   "knownRest": "De rest heeft de iPod al.",
   "unreadable": "De afbeeldingen van deze nummers konden niet gelezen worden. Er is niets geschreven.",
   "noRoom": "Er is geen ruimte op de iPod voor de illustraties. Maak ruimte vrij en probeer het opnieuw. Er is niets geschreven.",
   "stopped": "Gestopt. Er is niets geschreven.",
   "needsRockWheel": "Installeer eerst RockWheel, want de illustraties gaan naar zijn eigen map op de iPod.",
   "errors": {
    "older": "Werk eerst RockWheel bij: de versie op deze iPod neemt geen illustraties van de computer aan. Er is niets geschreven.",
    "read": "De nummers op de iPod konden niet gelezen worden. Sluit hem opnieuw aan en probeer het opnieuw. Er is niets geschreven.",
    "not_allowed": "macOS laat RockWheel de iPod niet lezen: sta het toe in Systeeminstellingen › Privacy en beveiliging › Bestanden en mappen › RockWheel › Verwisselbare volumes. Er is niets geschreven.",
    "not_allowed_old": "macOS laat RockWheel de iPod niet lezen: sta het toe in Systeemvoorkeuren › Beveiliging en privacy › Privacy › Bestanden en mappen › RockWheel › Verwisselbare volumes. Er is niets geschreven.",
    "write": "De illustraties konden niet naar de iPod geschreven worden. Sluit hem opnieuw aan en probeer het opnieuw."
   }
  },
  "damaged": {
   "title": "Beschadigde bestanden",
   "none": "De iPod heeft geen beschadigde bestanden opgemerkt.",
   "songs": "{n, plural, one {# nummer is beschadigd.} other {# nummers zijn beschadigd.}}",
   "albums": "{n, plural, one {De illustraties van # album zijn beschadigd.} other {De illustraties van # albums zijn beschadigd.}}",
   "both": "{songs, plural, one {# nummer} other {# nummers}} en {albums, plural, one {de illustraties van # album} other {de illustraties van # albums}} zijn beschadigd.",
   "pictures": "{n, plural, one {De iPod kan # afbeelding niet lezen.} other {De iPod kan # afbeeldingen niet lezen.}}",
   "review": "Bekijk…",
   "under": {
    "mac": "RockWheel vindt beschadigde bestanden in de logboeken die de iPod schrijft telkens als je hem aansluit. De lijst blijft op deze Mac.",
    "windows": "RockWheel vindt beschadigde bestanden in de logboeken die de iPod schrijft telkens als je hem aansluit. De lijst blijft op deze pc.",
    "linux": "RockWheel vindt beschadigde bestanden in de logboeken die de iPod schrijft telkens als je hem aansluit. De lijst blijft op deze computer."
   }
  },
  "language": {
   "title": "Taal",
   "automatic": "Automatisch: {language}"
  }
 },
 "logs": {
  "head": "De logboeken van de iPod versturen",
  "sub": "RockWheel zet deze bestanden van de iPod in één zip in je map Downloads. Die zip verstuur je zelf, per e-mail of via GitHub.",
  "what": {
   "health": "fouten, batterij, sluimer en processorsnelheden",
   "crash": "crashes en vastlopers",
   "accessory": "berichten tussen de iPod en een auto, dock of afstandsbediening",
   "drive": "model en functies van de schijf, zonder serienummer",
   "older": "eerdere regels van {name}"
  },
  "tooBig": "meer dan 1 MB, weggelaten",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "ongeveer {size}",
  "hide": "Namen van nummers en paden weglaten",
  "named": "{n, plural, =0 {Geen enkele regel bevat de naam van een nummer, album of bestand.} one {# regel bevat de naam van een nummer, album of bestand. De naam wordt <song 1>, <album 1> of iets dergelijks.} other {# regels bevatten namen van nummers, albums of bestanden. De namen worden <song 1>, <album 1> enzovoort.}}",
  "car": "Namen in de berichten tussen de iPod en een auto worden ook weggelaten.",
  "githubHides": "Voor GitHub worden namen van nummers en paden altijd weggelaten.",
  "note": "Wat is er gebeurd? (optioneel)",
  "notePublic": "Op GitHub is je notitie openbaar. Ze wordt de titel en de tekst van de issue.",
  "placeholder": "Bijvoorbeeld: de iPod liep vast toen ik Cover Flow opende.",
  "preview": "Toon wat er wordt verstuurd",
  "legend": "Gemarkeerde woorden staan voor namen. De rest is precies zoals de iPod het schreef.",
  "legendRaw": "Dit is precies zoals de iPod het schreef.",
  "ways": "Een e-mail gaat alleen naar de maker van RockWheel. Een issue op GitHub en de logboeken erin kan iedereen lezen.",
  "cancel": "Annuleer",
  "github": "Open issue op GitHub",
  "email": "Maak e-mail",
  "done": "Gereed",
  "reading": "Logboeken op de iPod lezen…",
  "busy": "Wacht tot RockWheel klaar is met de iPod en probeer het dan opnieuw.",
  "readFailed": "De logboeken konden niet van de iPod worden gelezen. Sluit hem opnieuw aan en probeer het dan opnieuw.",
  "none": "Deze iPod heeft nog geen logboeken.",
  "saveFailed": "De zip kon niet in je map Downloads worden bewaard.",
  "saved": "{hidden, select, yes {{zip} staat in Downloads, zonder namen van nummers en paden.} other {{zip} staat in Downloads, met de logboeken precies zoals de iPod ze schreef.}}",
  "mail": {
   "head": "Je e-mail is klaar",
   "composed": {
    "mac": "Mail heeft een nieuw bericht aan de maker van RockWheel, met de zip en je notitie erin. Controleer het bericht en klik dan in Mail op Verstuur.",
    "windows": "Je mailprogramma heeft een nieuw bericht aan de maker van RockWheel, met de zip en je notitie erin. Controleer het bericht en verstuur het dan."
   },
   "composedNote": "Je mailprogramma heeft een nieuw bericht aan de maker van RockWheel, met je notitie erin. Controleer het bericht en verstuur het dan.",
   "ifMissing": "Als de zip niet in het bericht zit, sleep hem er dan in vanuit de map Downloads.",
   "dragIn": "Sleep de zip vanuit de map Downloads in het bericht.",
   "anyAccount": "Je kunt de zip ook vanaf elk e-mailaccount naar {address} sturen.",
   "noApp": "Er is geen mailprogramma geopend. Stuur de zip vanaf een willekeurig e-mailaccount naar {address}."
  },
  "issue": {
   "head": "Maak de issue af op GitHub",
   "opened": "Er staat een nieuwe issue open in je browser. Je notitie, het model van de iPod en beide versies zijn al ingevuld.",
   "noBrowser": "De browser is niet geopend. Maak een issue aan op {address} en sleep de zip dan in de tekst ervan.",
   "steps": [
    "Log in bij GitHub als daarom wordt gevraagd.",
    "Sleep de zip vanuit de map Downloads in de tekst van de issue.",
    "Klik op Create."
   ],
   "publicHead": "De issue is openbaar.",
   "public": "Iedereen kan hem en de logboeken lezen, dus voor GitHub worden namen van nummers en paden altijd weggelaten."
  }
 },
 "report": {
  "head": "Beschadigde bestanden op de iPod",
  "sub": "{since, select, none {Als je een bestand herstelt, verdwijnt het uit deze lijst na het volgende bijwerken van de bibliotheek op de iPod.} other {Door de iPod gevonden sinds {since}. Als je een bestand herstelt, verdwijnt het uit deze lijst na het volgende bijwerken van de bibliotheek op de iPod.}}",
  "synced": "Gesynchroniseerd",
  "syncedSongs": "{n, plural, one {# gesynchroniseerd nummer} other {# gesynchroniseerde nummers}}",
  "how": "{how, select, before {stopte voor er geluid was} after {stopte nadat het begon te spelen} other {de tags waren niet te lezen}}",
  "now": "{now, select, gone {sindsdien verwijderd} other {sindsdien vervangen}}",
  "picture": "{p, select, folder {de afbeelding van de map} other {de afbeelding in het nummer}}",
  "frozeFile": "Een {format}-bestand van {size}",
  "songs": "{n, plural, one {# nummer} other {# nummers}}",
  "songsNamed": "{n, plural, one {# nummer genoemd} other {# nummers genoemd}}",
  "allOf": "{n, plural, one {het enige nummer erin} other {alle # nummers erin}}",
  "ofIts": "{n} van de {total, plural, one {# nummer} other {# nummers}} erin",
  "more": {
   "songs": "{n, plural, one {Toon nog # nummer} other {Toon nog # nummers}}",
   "files": "{n, plural, one {Toon nog # bestand} other {Toon nog # bestanden}}",
   "albums": "{n, plural, one {Toon nog # album} other {Toon nog # albums}}",
   "pictures": "{n, plural, one {Toon nog # afbeelding} other {Toon nog # afbeeldingen}}"
  },
  "named": {
   "plays": "{n, plural, one {De iPod noemt maar een paar nummers tegelijk, dus nog # mislukte poging om af te spelen heeft geen naam.} other {De iPod noemt maar een paar nummers tegelijk, dus nog # mislukte pogingen om af te spelen hebben geen naam.}}",
   "albums": "{total, plural, one {De iPod noemde {n} van # album. Eén keer opnieuw maken herstelt het.} other {De iPod noemde de eerste {n} van de # albums. Eén keer opnieuw maken herstelt ze allemaal.}}",
   "some": "{total, plural, one {De iPod noemde {n} van #. Hij noemt er maar een paar tegelijk. Herstel deze en werp de iPod uit. Sluit hem na het bijwerken van zijn bibliotheek opnieuw aan om de volgende te zien.} other {De iPod noemde {n} van de #. Hij noemt er maar een paar tegelijk. Herstel deze en werp de iPod uit. Sluit hem na het bijwerken van zijn bibliotheek opnieuw aan om de volgende te zien.}}",
   "list": "{total, plural, one {De lijst van de iPod noemt {n} van #. Als je deze hebt hersteld, toont het volgende bijwerken van de bibliotheek de rest.} other {De lijst van de iPod noemt {n} van de #. Als je deze hebt hersteld, toont het volgende bijwerken van de bibliotheek de rest.}}"
  },
  "groups": {
   "left_out": {
    "title": "Nummers die buiten de bibliotheek blijven",
    "text": "{n, plural, one {De iPod kan de tags niet lezen en toont het nummer daarom niet in Muziek. Het is zonder synchronisatie naar de iPod gekopieerd.} other {De iPod kan de tags niet lezen en toont deze nummers daarom niet in Muziek. Ze zijn zonder synchronisatie naar de iPod gekopieerd.}}",
    "advice": "Zet er een goede kopie voor in de plaats of verwijder het bestand. De iPod leest het opnieuw bij het volgende bijwerken van de bibliotheek."
   },
   "not_played": {
    "title": "Nummers die niet speelden",
    "text": "{n, plural, one {De iPod kon het niet afspelen door een fout in het bestand.} other {De iPod kon ze niet afspelen door fouten in de bestanden.}}",
    "advice": {
     "mac": "{has, select, synced {Speel het nummer af in Muziek op deze Mac. Speelt het daar ook niet, dan is het nummer zelf beschadigd, dus vervang het in Muziek en synchroniseer. Speelt het wel, verstuur dan de logboeken van de iPod.} sideloaded {Zet er een goede kopie voor in de plaats of verwijder het bestand.} other {Speel een gesynchroniseerd nummer af in Muziek op deze Mac. Speelt het daar ook niet, dan is het nummer zelf beschadigd, dus vervang het in Muziek en synchroniseer. Speelt het wel, verstuur dan de logboeken van de iPod. Vervang een handmatig toegevoegd bestand door een goede kopie of verwijder het.}}",
     "windows": "{has, select, synced {Speel het nummer af in iTunes op deze pc. Speelt het daar ook niet, dan is het nummer zelf beschadigd, dus vervang het in iTunes en synchroniseer. Speelt het wel, verstuur dan de logboeken van de iPod.} sideloaded {Zet er een goede kopie voor in de plaats of verwijder het bestand.} other {Speel een gesynchroniseerd nummer af in iTunes op deze pc. Speelt het daar ook niet, dan is het nummer zelf beschadigd, dus vervang het in iTunes en synchroniseer. Speelt het wel, verstuur dan de logboeken van de iPod. Vervang een handmatig toegevoegd bestand door een goede kopie of verwijder het.}}",
     "linux": "{has, select, synced {Speel het nummer af in de app waarmee je synchroniseert. Speelt het daar ook niet, dan is het nummer zelf beschadigd, dus vervang het daar en synchroniseer. Speelt het wel, verstuur dan de logboeken van de iPod.} sideloaded {Zet er een goede kopie voor in de plaats of verwijder het bestand.} other {Speel een gesynchroniseerd nummer af in de app waarmee je synchroniseert. Speelt het daar ook niet, dan is het nummer zelf beschadigd, dus vervang het daar en synchroniseer. Speelt het wel, verstuur dan de logboeken van de iPod. Vervang een handmatig toegevoegd bestand door een goede kopie of verwijder het.}}"
    }
   },
   "froze": {
    "title": "Bestanden waarop de iPod vastliep",
    "text": "{n, plural, one {De iPod liep vast of startte opnieuw terwijl hij de tags van dit bestand las. Hij laat het bestand nu buiten de bibliotheek tot het verandert.} other {De iPod liep vast of startte opnieuw terwijl hij de tags van deze bestanden las. Hij laat ze nu buiten de bibliotheek tot ze veranderen.}}",
    "advice": "Zet er een goede kopie voor in de plaats of verwijder het bestand."
   },
   "noise": {
    "title": "Albums met beschadigde gesynchroniseerde illustraties",
    "text": "{n, plural, one {Een deel van de illustraties die voor dit album naar de iPod zijn gesynchroniseerd, is beschadigd. De iPod toont een andere goede kopie van een illustratie als hij die heeft, en anders geen illustratie.} other {Een deel van de illustraties die voor deze albums naar de iPod zijn gesynchroniseerd, is beschadigd. De iPod toont een andere goede kopie van een illustratie als hij die heeft, en anders geen illustratie.}}",
    "advice": "Kies 'Sync-illustraties opnieuw maken' op de iPod en synchroniseer dan. Die synchronisatie kopieert elke illustratie opnieuw en kan even duren."
   },
   "cant_show": {
    "title": "Illustraties die de iPod niet kan tonen",
    "text": "{n, plural, one {Bij dit handmatig toegevoegde nummer is de afbeelding een PNG of progressieve JPEG, en die kan de iPod niet tonen.} other {Bij deze handmatig toegevoegde nummers zijn de afbeeldingen PNG of progressieve JPEG, en die kan de iPod niet tonen.}}",
    "advice": "RockWheel kan kopieën maken die de iPod wel kan tonen."
   },
   "pictures": {
    "title": "Afbeeldingen die de iPod niet kan lezen",
    "text": "{n, plural, one {Deze afbeelding van een handmatig toegevoegd nummer is beschadigd of in een indeling die de iPod niet leest.} other {Deze afbeeldingen van handmatig toegevoegde nummers zijn beschadigd of in een indeling die de iPod niet leest.}}",
    "advice": "Open de afbeelding in een beeldbewerkingsprogramma en bewaar hem opnieuw als JPEG."
   }
  },
  "unplugged": "{n, plural, one {De iPod is één keer losgekoppeld zonder uitwerpen nadat de computer ernaar had geschreven. Werp hem uit voor je hem loskoppelt, want een bestand dat nog wordt geschreven kan beschadigd raken.} other {De iPod is # keer losgekoppeld zonder uitwerpen nadat de computer ernaar had geschreven. Werp hem uit voor je hem loskoppelt, want een bestand dat nog wordt geschreven kan beschadigd raken.}}",
  "limits": "Deze lijst bevat alleen wat de iPod heeft opgemerkt. Een MP3 speelt door over een beschadigd stuk heen, en andere beschadigde nummers vindt de iPod pas als hij ze afspeelt."
 },
 "lastfm": {
  "send": "Stuur mijn afspeelbeurten naar Last.fm",
  "text": {
   "mac": "Als je een iPod met RockWheel aansluit, gaan de nummers die hij heeft afgespeeld naar je Last.fm-account. Zolang dit aanstaat, toont RockWheel een symbool in de menubalk.",
   "windows": "Als je een iPod met RockWheel aansluit, gaan de nummers die hij heeft afgespeeld naar je Last.fm-account. Zolang dit aanstaat, toont RockWheel een pictogram in het systeemvak."
  },
  "signingIn": "Sta RockWheel toe op de pagina van Last.fm in je browser en kom dan hier terug.",
  "openPage": "Open de pagina opnieuw",
  "cancel": "Annuleer",
  "signInFailed": "Inloggen is niet gelukt: {error}",
  "failed": "Versturen is niet gelukt: {error}",
  "loginFailed": "Starten bij inloggen kon niet worden gewijzigd: {error}",
  "moveFirst": "Zet RockWheel eerst in de map Apps: de Last.fm-helper start bij het inloggen vanaf de plek waar RockWheel staat.",
  "move": "Zet in Apps",
  "moveFailed": "RockWheel kon niet worden verplaatst: {error}",
  "moveDenied": "macOS liet RockWheel de kopie in de map Apps niet wijzigen. Sleep RockWheel er zelf naartoe of sta het toe in Systeeminstellingen › Privacy en beveiliging › Appbeheer en probeer het opnieuw.",
  "moveNotYours": "De kopie van RockWheel in de map Apps is van een andere gebruiker of van macOS, dus deze kan hem niet vervangen. Sleep RockWheel er zelf naartoe: de Finder vraagt om je wachtwoord.",
  "logKept": "Het logboek van de iPod kon niet worden geleegd, dus zijn afspeelbeurten worden de volgende keer opnieuw gecontroleerd; niets gaat twee keer weg.",
  "signedIn": "Ingelogd als {name}",
  "signOut": "Log uit bij Last.fm",
  "atLogin": "Start bij inloggen",
  "notify": "Laat het me na elke verzending weten",
  "notifyOff": "Meldingen van RockWheel Last.fm staan uit in Systeeminstellingen",
  "notifyOffOld": "Meldingen van RockWheel Last.fm staan uit in Systeemvoorkeuren",
  "notifyOpen": "Open de instellingen voor meldingen",
  "notifyOpenOld": "Open de voorkeuren voor meldingen",
  "stopped": "Versturen is gestopt: er gaat niets meer weg tot je het hier start of opnieuw inlogt.",
  "start": "Start",
  "signInAgain": "Log opnieuw in",
  "waitingPlays": "{n, plural, one {# afspeelbeurt wacht op de volgende verzending.} other {# afspeelbeurten wachten op de volgende verzending.}}",
  "tooOld": "{n, plural, one {# afspeelbeurt was ouder dan twee weken, en die neemt Last.fm niet aan.} other {# afspeelbeurten waren ouder dan twee weken, en die neemt Last.fm niet aan.}}",
  "ahead": "{n, plural, one {# afspeelbeurt is meer dan een dag later gedateerd dan de klok van deze computer: de klok van de iPod stond waarschijnlijk verkeerd.} other {# afspeelbeurten zijn meer dan een dag later gedateerd dan de klok van deze computer: de klok van de iPod stond waarschijnlijk verkeerd.}}",
  "review": "Bekijk…",
  "aheadSheet": {
   "head": "Afspeelbeurten met een datum in de toekomst",
   "text": "De klok van deze computer zegt {now} ({zone}). De iPod heeft deze afspeelbeurten meer dan een dag later vastgelegd, dus Last.fm zou ze niet aannemen: ze wachten in het logboek van de iPod.",
   "logged": "Vastgelegd op",
   "song": "Nummer",
   "setAside": "Leg ze opzij",
   "keep": "Laat ze wachten",
   "note": "Opzijgelegde afspeelbeurten worden niet verstuurd, en er blijft een kopie op deze computer. Zet daarna de klok van de iPod goed.",
   "needsIpod": "Sluit de iPod aan om ze opzij te leggen."
  },
  "agent": {
   "waiting": "Wachten op een iPod",
   "sending": "Afspeelbeurten naar Last.fm sturen…",
   "sent": "{n, plural, one {# afspeelbeurt verstuurd, {when}} other {# afspeelbeurten verstuurd, {when}}}",
   "nothing": "Niets nieuws te versturen, {when}",
   "allSent": "Geen nieuwe afspeelbeurten: alles is al verstuurd (gecontroleerd {when})",
   "when": "{day, select, today {vandaag om {time}} yesterday {gisteren om {time}} other {{date} om {time}}}",
   "notSignedIn": "Log in bij Last.fm in RockWheel",
   "signInAgain": "Last.fm vraagt je opnieuw in te loggen",
   "network": "Last.fm is niet bereikbaar: later opnieuw",
   "dailyLimit": "De daglimiet van Last.fm is bereikt: de rest morgen",
   "noApi": "Deze versie kan niet naar Last.fm sturen",
   "failed": "Versturen is niet gelukt: zie RockWheel",
   "sendNow": "Verstuur nu",
   "open": "Open RockWheel…",
   "atLogin": "Start bij inloggen",
   "quit": "Stop",
   "notifySent": "{n, plural, one {# afspeelbeurt naar Last.fm verstuurd} other {# afspeelbeurten naar Last.fm verstuurd}}",
   "notifySignIn": "Last.fm vraagt je opnieuw in te loggen: open RockWheel",
   "notifyAllSent": "Geen nieuwe afspeelbeurten: alles is al naar Last.fm verstuurd",
   "busy": "RockWheel is bezig met de iPod: probeer het over een minuut opnieuw",
   "noIpod": "Er is geen iPod met RockWheel aangesloten",
   "unreadable": "Het logboek van de iPod kon niet worden gelezen: probeer het zo opnieuw",
   "notAllowed": "macOS laat RockWheel Last.fm de iPod niet lezen: sta het toe in Systeeminstellingen › Privacy en beveiliging › Bestanden en mappen › RockWheel Last.fm › Verwisselbare volumes",
   "notAllowedOld": "macOS laat RockWheel Last.fm de iPod niet lezen: sta het toe in Systeemvoorkeuren › Beveiliging en privacy › Privacy › Bestanden en mappen › RockWheel Last.fm › Verwisselbare volumes"
  }
 },
 "listenbrainz": {
  "send": "Stuur mijn afspeelbeurten naar ListenBrainz",
  "text": {
   "mac": "Als je een iPod met RockWheel aansluit, gaan de nummers die hij heeft afgespeeld naar je ListenBrainz-account. Zolang dit aanstaat, toont RockWheel een symbool in de menubalk.",
   "windows": "Als je een iPod met RockWheel aansluit, gaan de nummers die hij heeft afgespeeld naar je ListenBrainz-account. Zolang dit aanstaat, toont RockWheel een pictogram in het systeemvak.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Controleren…",
  "cancel": "Annuleer",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Inloggen is niet gelukt: {error}",
  "failed": "Versturen is niet gelukt: {error}",
  "signedIn": "Ingelogd als {name}",
  "signedInAt": "Ingelogd als {name} ({by})",
  "signOut": "Log uit bij ListenBrainz",
  "sendNow": "Verstuur nu",
  "sending": "Afspeelbeurten naar ListenBrainz sturen…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "De RockWheel-app {version} is uit",
  "button": "Werk bij",
  "downloading": "Update downloaden… {pct}%",
  "installing": "Update installeren…",
  "failed": "De update is niet geïnstalleerd. RockWheel is gebleven zoals het was.",
  "busy": "Rond af wat er bezig is en druk dan op Werk bij.",
  "moveFirst": "Zet RockWheel eerst in de map Apps: waar het nu staat, kan het zichzelf niet bijwerken."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Appversie {version}",
  "line": "{version} · {system}",
  "licence": "Vrije software: je mag het delen en wijzigen onder de GNU General Public License, versie 3 of later. De broncode valt onder de GPL versie 2 of later; de app is gebouwd met de vensterbibliotheek van Tauri, die onder de Apache License 2.0 valt, dus de app als geheel valt onder versie 3 of later.",
  "network": "Bij het openen vraagt het GitHub naar de nieuwste versie van RockWheel en naar de nieuwste versie van deze app. Het downloadt alleen de bestanden van die versie, en een nieuwe versie van de app als je Werk bij kiest. RockWheel verstuurt zelf niets over jou, deze computer of je iPod. Als je 'Logboeken versturen' kiest, bewaart het de logboeken van de iPod als zip in Downloads en opent het een e-mail of een issue op GitHub met je notitie, het model van de iPod, de versies van RockWheel op de iPod en van deze app, en het besturingssysteem van deze computer. Versturen doe je zelf. Met ‘Stuur mijn afspeelbeurten naar Last.fm’ aan gaan de nummers die je iPod heeft afgespeeld naar je Last.fm-account.",
  "close": "Sluit"
 },
 "system": {
  "prompt_check": "RockWheel wil de schijf van je iPod lezen, om te zien welke firmware hij start.",
  "prompt_install": "RockWheel wil de schijf van je iPod controleren en voorbereiden om RockWheel te starten.",
  "prompt_prepare": "RockWheel wil de schijf van je iPod voorbereiden om RockWheel te starten.",
  "prompt_convert": "RockWheel wil de schijf van je iPod wissen, voor Windows indelen en voorbereiden om RockWheel te starten.",
  "prompt_admin_read": "RockWheel wil de schijf van je iPod direct lezen.",
  "prompt_admin_prepare": "RockWheel wil de schijf van je iPod voorbereiden om RockWheel te starten.",
  "prompt_admin_convert": "RockWheel wil de schijf van je iPod wissen en voor Windows indelen.",
  "picker_title": "Kies een versiemap van RockWheel, of een buildmap met rockbox.zip",
  "aside_title": "De map .rockbox een andere naam geven?",
  "aside_text": "De map .rockbox op deze iPod is niet van RockWheel. Hij krijgt de naam .rockbox-old- gevolgd door de datum van vandaag en blijft op de iPod staan. De instellingen en de database ervan gaan niet over naar RockWheel.",
  "aside_rename": "Hernoem en installeer",
  "aside_cancel": "Annuleer",
  "plist_apple_events": "RockWheel leest je afspeellijstmappen uit Muziek, om ze op je iPod te tonen.",
  "plist_removable_volumes": "RockWheel leest welke versie van zijn firmware op je iPod staat.",
  "menu_about": "Over RockWheel",
  "menu_services": "Voorzieningen",
  "menu_hide": "Verberg RockWheel",
  "menu_hide_others": "Verberg andere",
  "menu_show_all": "Toon alles",
  "menu_quit": "Stop RockWheel",
  "menu_file": "Archief",
  "menu_close_window": "Sluit venster",
  "menu_edit": "Wijzig",
  "menu_undo": "Herstel",
  "menu_redo": "Opnieuw",
  "menu_cut": "Knip",
  "menu_copy": "Kopieer",
  "menu_paste": "Plak",
  "menu_select_all": "Selecteer alles",
  "menu_view": "Weergave",
  "menu_fullscreen": "Schakel schermvullende weergave in",
  "menu_window": "Venster",
  "menu_minimize": "Minimaliseer",
  "menu_zoom": "Zoom",
  "menu_help": "Help",
  "menu_send_logs": "Logboeken van iPod versturen…",
  "prompt_remove": "RockWheel wil zijn bootloader van de schijf van je iPod verwijderen."
 },
 "eject": {
  "button": "iPod verwijderen",
  "label": "De iPod verwijderen",
  "ejecting": {
   "mac": "Verwijderen…",
   "windows": "Veilig verwijderen…"
  },
  "head": {
   "mac": "De iPod is verwijderd",
   "windows": "De iPod is veilig verwijderd"
  },
  "text": "Je kunt hem nu loskoppelen. RockWheel werkt zijn bibliotheek bij als hij opstart, terwijl de voortgangsbalk loopt.",
  "textPlain": "Je kunt hem nu loskoppelen.",
  "busy": {
   "mac": "{pid, select, none {{by} gebruikt de iPod, dus hij is niet verwijderd. Stop het, of wacht even, en probeer het opnieuw.} other {{by} (PID {pid}) gebruikt de iPod, dus hij is niet verwijderd. Stop het, of wacht even, en probeer het opnieuw.}}",
   "windows": "{pid, select, none {{by} gebruikt de iPod, dus hij is niet veilig verwijderd. Stop het, of wacht even, en probeer het opnieuw.} other {{by} (PID {pid}) gebruikt de iPod, dus hij is niet veilig verwijderd. Stop het, of wacht even, en probeer het opnieuw.}}"
  },
  "busyUnknown": {
   "mac": "Iets gebruikt de iPod, dus hij is niet verwijderd. Sluit alle vensters op de iPod, wacht even en probeer het opnieuw.",
   "windows": "Iets gebruikt de iPod, dus hij is niet veilig verwijderd. Sluit alle vensters op de iPod, wacht even en probeer het opnieuw."
  },
  "failed": {
   "mac": "De iPod kon niet worden verwijderd: {error}",
   "windows": "De iPod kon niet veilig worden verwijderd: {error}"
  }
 },
 "digitGroup": "1.234 12.345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel heeft de Windows-indeling (FAT32) nodig. Overstappen wist alles op de iPod; zodra RockWheel geïnstalleerd is, brengt een synchronisatie met iTunes je muziek terug.",
  "linux": "RockWheel heeft de Windows-indeling (FAT32) nodig. Overstappen wist alles op de iPod; zodra RockWheel geïnstalleerd is, brengt een synchronisatie met de Finder op een Mac of iTunes op een pc je muziek terug."
 },
 "misplacedHead": "Het muziekvolume van deze iPod staat niet waar de iPod classic het nodig heeft",
 "misplacedText": "RockWheel start alleen vanaf de plek waar Apple het volume zet. Het daar opnieuw formatteren wist alles op de iPod.",
 "diskModeHead": "Start de iPod eerst in de schijfmodus van Apple",
 "diskModeText": "Zet de iPod uit (houd Play ingedrukt). Zet hem aan en houd meteen de middelste knop en Play ingedrukt tot het scherm van de schijfmodus verschijnt. Sluit hem dan aan.",
 "unfinishedHead": "De overstap van de iPod naar de Windows-indeling is niet afgerond",
 "unfinishedText": "RockWheel kan het opnieuw doen; dat wist de iPod. Formatteer hem niet in Windows.",
 "versionAsk": {
  "head": "RockWheel kon niet lezen welke software van Apple deze iPod heeft",
  "text": "Open op de iPod Instellingen › Info. De regel Versie moet {needs} zijn.",
  "yes": "Er staat {needs}"
 },
 "bootloaderReplace": "De bootloader van RockWheel vervangt die van Rockbox: hij start stil, en Hold start de software van Apple.",
 "bootloaderReplaceLater": "De bootloader van Rockbox blijft, als de iPod hem heeft, tot je na het kopiëren van de bestanden Installeer bootloader opnieuw… kiest. Die van RockWheel start stil, en Hold start de software van Apple.",
 "reinstall": {
  "button": "Installeer bootloader opnieuw…"
 },
 "remove": {
  "button": "Verwijder RockWheel…",
  "head": "RockWheel van deze iPod verwijderen?",
  "text": {
   "mac": "De iPod start weer de software van Apple. Je muziek blijft. De map van RockWheel blijft ook: verwijder hem in de Finder als je wilt.",
   "windows": "De iPod start weer de software van Apple. Je muziek blijft. De map van RockWheel blijft ook: verwijder hem in Verkenner als je wilt.",
   "linux": "De iPod start weer de software van Apple. Je muziek blijft. De map van RockWheel blijft ook: verwijder hem in je bestandsbeheerder als je wilt."
  },
  "go": "Verwijder",
  "done": "RockWheel is verwijderd",
  "doneText": "Vanaf nu start de iPod de software van Apple. Je muziek staat er nog op."
 },
 "dfu": {
  "head": "Zet de iPod in zijn updatemodus",
  "why": "De bootloader van RockWheel gaat in het eigen geheugen van de iPod, naast de software van Apple.",
  "whyRemove": "De bootloader van RockWheel gaat uit het eigen geheugen van de iPod, en de software van Apple start zoals voorheen.",
  "steps": [
   "Houd de iPod aangesloten.",
   "Zet de Hold-schakelaar aan en weer uit.",
   "Houd Menu en de middelste knop ingedrukt. Na ongeveer 6 seconden start de iPod opnieuw op.",
   "Blijf nog ongeveer 8 seconden drukken, tot het scherm zwart blijft. Laat dan los."
  ],
  "waiting": "Wachten op de iPod in updatemodus…",
  "release": "Laat de knoppen los.",
  "sending": "De bootloader van RockWheel wordt verstuurd",
  "sendingRemove": "De bootloader van RockWheel wordt verwijderd",
  "listen": "Je hoort een korte hoge piep, dan twee piepjes, laag en hoog, en de iPod start opnieuw op.",
  "restarting": "De iPod start opnieuw op",
  "done": "De bootloader van RockWheel is geïnstalleerd",
  "linuxAsk": "Het systeem vraagt één keer om je wachtwoord, zodat RockWheel de updatemodus van de iPod kan gebruiken tot deze computer opnieuw opstart.",
  "refused": "De iPod heeft de bootloader niet aangenomen en start zoals voorheen. Hoorde je één lage toon, of twee?",
  "oneTone": "Eén toon",
  "twoTones": "Twee tonen",
  "refusedOne": "Er is niets gewijzigd. Houd Menu en de middelste knop ingedrukt tot de iPod opnieuw opstart, en probeer het dan opnieuw.",
  "refusedTwo": "Er is geen ruimte voor in het geheugen van de iPod. Stuur de logboeken; er is niets gewijzigd.",
  "outcomes": {
   "taken_over": {
    "mac": "Je Mac heeft de iPod als eerste overgenomen. Even nadat een iPod in de updatemodus gaat, laadt macOS er het herstel van Apple in, en dan kan RockWheel hem niet gebruiken. Er is niets gewijzigd. Houd Menu en de middelste knop ingedrukt tot de iPod opnieuw opstart, en probeer het dan opnieuw.",
    "windows": "Je pc heeft de iPod als eerste overgenomen. Even nadat een iPod in de updatemodus gaat, laadt Windows er het herstel van Apple in, en dan kan RockWheel hem niet gebruiken. Er is niets gewijzigd. Houd Menu en de middelste knop ingedrukt tot de iPod opnieuw opstart, en probeer het dan opnieuw."
   },
   "not_sent": "De bootloader heeft de iPod niet bereikt. Er is niets gewijzigd. Houd Menu en de middelste knop ingedrukt tot de iPod opnieuw opstart, en probeer het dan opnieuw.",
   "damaged": "Het opstartgeheugen van de iPod is misschien beschadigd. Herstel hem in de Finder of iTunes: dat wist hem. Je muziek komt terug met een synchronisatie.",
   "no_return": "De iPod is niet teruggekomen. Toont zijn scherm RockWheel, dan is de bootloader geïnstalleerd: kies daarop Synchroniseer, of zet Instellingen › Verbindingen › USB op Synchroniseer.",
   "no_device": "De iPod is niet in updatemodus verschenen. Probeer de stappen opnieuw.",
   "driver_missing": "Windows heeft geen stuurprogramma voor de updatemodus van de iPod. Installeer iTunes van de website van Apple en probeer het dan opnieuw.",
   "permission": "RockWheel mocht de updatemodus van de iPod niet gebruiken.",
   "several_devices": "Meer dan één apparaat staat in updatemodus. Laat alleen deze iPod aangesloten en probeer het dan opnieuw.",
   "other_ipod": "Er was een andere iPod aangesloten, dus er is niets verstuurd. Laat alleen deze iPod aangesloten en probeer het dan opnieuw.",
   "wrong_image": "De bootloader van deze bestanden is er geen die deze RockWheel verstuurt. Er is niets gewijzigd."
  }
 }
});
