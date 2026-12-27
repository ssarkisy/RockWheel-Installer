// RockWheel's window in sv: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("sv", {
 "checkButton": "Kontrollera iPod",
 "checking": "Kontrollerar …",
 "fromFolder": "Installera från en mapp …",
 "footChecks": "Söker efter nya versioner när den öppnas",
 "about": "Om",
 "sendLogs": "Skicka loggar …",
 "showIn": {
  "mac": "Visa i Finder",
  "windows": "Visa i Utforskaren",
  "linux": "Visa i mappen"
 },
 "download": "Hämtning på {mb} MB",
 "searching": "Letar efter din iPod …",
 "connectHead": "Anslut din iPod",
 "connectText": {
  "mac": "Anslut den med sin kabel. Med originalprogramvaran bör den visas i Finder; om den inte gör det slår du först på användning som skiva för den i Finder.",
  "windows": "Anslut den med sin kabel. Med originalprogramvaran bör den visas i Utforskaren; om den inte gör det slår du först på ”Aktivera diskanvändning” för den i iTunes.",
  "linux": "Anslut den med sin kabel. Med originalprogramvaran bör den synas i filhanteraren; gör den inte det, slå först på användning som disk för den i Finder på en Mac eller i iTunes på en pc."
 },
 "moreHead": "Mer än en iPod är ansluten",
 "moreText": "{n, plural, one {# iPod är ansluten. Låt bara den du installerar på vara ansluten.} other {# iPod-enheter är anslutna. Låt bara den du installerar på vara ansluten.}}",
 "macHead": {
  "mac": "Den här iPoden är formaterad för Mac",
  "windows": "Den här iPoden är inte formaterad för Windows"
 },
 "macText": {
  "mac": "RockWheel behöver Windows-formatet (FAT32). Bytet raderar allt på iPoden; när RockWheel är installerat får du tillbaka musiken med en synkronisering i Finder.",
  "windows": "RockWheel behöver Windows-formatet (FAT32). Återställ iPoden i iTunes på den här datorn: då får den FAT32 och raderas. Synkronisera den först och installera sedan RockWheel.",
  "linux": "RockWheel behöver Windows-formatet (FAT32), och på Linux kan den här appen ännu inte byta format. Återställ iPoden i iTunes på en Windows-pc (det formaterar den som FAT32 och raderar den), eller byt format med RockWheel på en Mac. Installera sedan RockWheel."
 },
 "eraseHint": "Ingenting raderas förrän du skriver ERASE på nästa skärm.",
 "erase": {
  "head": "Radera den här iPoden för RockWheel?",
  "text": "{name, select, none {Att byta iPoden till Windows-formatet (FAT32) raderar allt på den: musik, bilder, podcaster och alla filer du har på den.} other {Att byta ”{name}” till Windows-formatet (FAT32) raderar allt på den: musik, bilder, podcaster och alla filer du har på den.}}",
  "steps": {
   "mac": [
    "Synkronisera den med Finder först: bara så når uppspelningar och betyg sedan senaste synkroniseringen din Mac.",
    "När RockWheel är installerat synkroniserar du den igen: musiken kommer tillbaka från din Mac. Bilder och filer som bara finns på iPoden gör det inte."
   ],
   "windows": [
    "Synkronisera den först med iTunes: spelningar och betyg sedan senaste synkroniseringen når din pc bara på det sättet.",
    "När RockWheel är installerat synkroniserar du den igen: din musik kommer tillbaka från din pc. Bilder och filer som bara finns på iPoden gör det inte."
   ],
   "linux": [
    "Synkronisera den först med Finder eller iTunes på datorn den synkroniseras med: spelningar och betyg sedan senaste synkroniseringen når den datorn bara på det sättet.",
    "När RockWheel är installerat synkroniserar du den där igen: din musik kommer tillbaka. Bilder och filer som bara finns på iPoden gör det inte."
   ]
  },
  "stays": "{model, select, photo {Apples programvara finns kvar på iPod photo, bredvid RockWheel.} classic {Apples programvara finns kvar på iPod classic, bredvid RockWheel.} other {Apples programvara finns kvar på iPod Video, bredvid RockWheel.}}",
  "label": "Skriv ERASE för att bekräfta",
  "note": {
   "mac": "macOS ber om ditt lösenord innan något raderas. Låt iPoden vara ansluten tills RockWheel säger att den är klar.",
   "windows": "Windows ber om tillåtelse innan något raderas. Låt iPoden vara ansluten tills RockWheel säger att den är klar.",
   "linux": "Systemet ber om ditt lösenord innan något raderas. Låt iPoden vara ansluten tills RockWheel säger att den är klar."
  },
  "cancel": "Avbryt",
  "button": "Radera och installera"
 },
 "noVolumeHead": "iPodens musikvolym saknas",
 "noVolumeText": {
  "mac": "Macen ser iPoden men har inte monterat dess musikvolym. Vänta en stund, eller koppla från den och anslut den igen. Om den fortfarande inte visas, till exempel efter en radering som inte blev klar, återställer du iPoden i Finder: markera den och klicka på Återställ iPod.",
  "windows": "Windows ser iPoden men har inte gett den någon enhetsbokstav. Den kanske är formaterad för Mac: ”Kontrollera iPod” visar det.",
  "linux": "Linux ser iPoden men har inte monterat dess musikvolym. Öppna iPoden i filhanteraren, eller koppla från den och anslut den igen."
 },
 "cantReadText": {
  "mac": "RockWheel fick inte läsa iPoden. Tillåt det i Systeminställningar › Integritet och säkerhet › Filer och mappar › Flyttbara volymer.",
  "windows": "RockWheel kunde inte läsa iPodens enhet.",
  "linux": "RockWheel kunde inte läsa iPodens enhet."
 },
 "classicRemountText": {
  "mac": "iPodens musikvolym är monterad så att RockWheel inte kan använda den. RockWheel monterar den igen när du börjar.",
  "windows": "iPodens musikvolym är monterad så att RockWheel inte kan använda den. RockWheel monterar den igen när du börjar.",
  "linux": "iPodens musikvolym är monterad så att RockWheel inte kan använda den. RockWheel monterar den igen när du börjar, och Linux kan fråga efter ditt lösenord."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} ledigt}}",
 "gb": "{n} GB",
 "noDevice": "Ingen iPod",
 "onYourIpod": "På din iPod",
 "latest": "Senaste",
 "available": "Tillgänglig",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Endast originalprogramvara",
 "kindDev": "Utvecklarversion",
 "kindUnfinished": "Uppdateringen är inte klar",
 "kindOther": "Programvara för en annan spelare ({target})",
 "noRockWheel": "Ingen",
 "versionUnknown": "Okänd",
 "latestUnknown": "—",
 "latestOffline": "Kunde inte kontrollera",
 "latestChecking": "Kontrollerar …",
 "noRelease": {
  "offline": "Den här datorn är offline, så RockWheel kan inte hämtas. Kontrollera internetanslutningen och försök igen.",
  "unreachable": "GitHub kunde inte nås, så RockWheel kan inte hämtas. Kontrollera internetanslutningen och försök igen.",
  "answered": "GitHub svarade med ett fel (HTTP {status}), så RockWheel kan inte hämtas. Försök igen senare."
 },
 "offers": {
  "install": "RockWheel {to} kan installeras. Din musik blir kvar på iPoden, och originalprogramvaran också.",
  "rockbox": "Rockbox. Dess inställningar skulle sparas i en mapp som heter .rockbox-old.",
  "update": "Uppdatering {from} → {to} tillgänglig. Dina inställningar, ditt bibliotek och dina uppspelningsantal blir som de är.",
  "up_to_date": "iPoden har den senaste versionen, {version}.",
  "newer": "{version} är nyare än den senaste utgivna versionen, {latest}.",
  "development_build": "En utvecklarversion: ingen version erbjuds för den av sig själv.",
  "unknown_version": "RockWheel, men dess version går inte att läsa.",
  "no_release": "",
  "not_supported": "Den här iPoden stöds inte: RockWheel körs på iPod Video (5:e och 5,5:e generationen) och iPod photo.",
  "no_build": "Den senaste versionen, {version}, har inte RockWheel för den här iPoden.",
  "finish": "Uppdateringen till {to} slutfördes inte. Tills den är klar startar iPoden sin tidigare version."
 },
 "go": {
  "install": "Installera RockWheel {to}",
  "update": "Uppdatera till {to}",
  "reinstall": "Installera om {version}",
  "finish": "Slutför uppdateringen till {to}",
  "erase": "Radera och installera RockWheel …",
  "remount": "Montera igen och fortsätt"
 },
 "passwordNote": {
  "mac": "macOS ber om ditt lösenord för att läsa iPodens skiva. ”Kontrollera iPod” skriver ingenting.",
  "windows": "Windows ber om tillåtelse för att läsa iPodens disk. ”Kontrollera iPod” skriver ingenting.",
  "linux": "Systemet frågar efter ditt lösenord för att öppna iPodens disk. ”Kontrollera iPod” skriver ingenting."
 },
 "goNote": {
  "mac": "macOS ber om ditt lösenord en gång, för att kontrollera iPodens skiva.",
  "windows": "Windows ber om tillåtelse en gång, för att kontrollera iPodens disk.",
  "linux": "Systemet frågar efter ditt lösenord för att öppna iPodens disk."
 },
 "cancelledNote": {
  "mac": "Avbrutet. Ingenting ändrades.",
  "windows": "Avbrutet. Ingenting ändrades.",
  "linux": "Avbrutet. Ingenting ändrades. Om du inte har angett något lösenord för det här kontot ännu, som på en ny Steam Deck, öppna Konsole och skriv passwd."
 },
 "resultHead": "Resultat av kontrollen",
 "resultRaw": "Hela rapporten",
 "cancelled": {
  "mac": "Kontrollen avbröts. Ingenting lästes.",
  "windows": "Kontrollen avbröts. Ingenting lästes.",
  "linux": "Kontrollen avbröts. Ingenting lästes. Om du inte har angett något lösenord för det här kontot ännu, som på en ny Steam Deck, öppna Konsole och skriv passwd."
 },
 "failed": "Kontrollen misslyckades: {error}",
 "rows": {
  "model": "Modell",
  "format": "Format",
  "bootloader": "Startladdare",
  "partition": "Programvarupartition",
  "sector": "Sektorstorlek",
  "osos": "Programvarans huvudavbild",
  "next": "Nästa avbild",
  "gap": "Utrymme efter startladdaren",
  "maxBoot": "Största startladdare på plats",
  "method": "Läst via",
  "patcherError": "ipodpatcher",
  "directError": "Direkt läsning",
  "refused": "Nekad"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "En annan iPod (modell {number})",
 "formatWin": "Windows (FAT32), ”winpod”",
 "formatMac": "Mac (HFS+), ”macpod”",
 "bootloaderYes": "{name, select, none {Installerad, {n, plural, one {# byte} other {# byte}}} other {Installerad, {n, plural, one {# byte} other {# byte}} ({name})}}",
 "bootloaderNo": "Inte installerad",
 "bootloaderUnknown": "Okänt: skivan kunde inte läsas",
 "bytes": "{n, plural, one {# byte} other {# byte}}",
 "osos": "vid {offset}, {length} lång, startladdare vid +{entry}",
 "methods": {
  "authopen": "macOS authopen",
  "direct": "en direkt läsning",
  "helper": "hjälpprogrammet",
  "classic": "iPodens egna filer"
 },
 "run": {
  "headUpdate": "Uppdaterar till {version}",
  "headFinish": "Slutför uppdateringen till {version}",
  "headFolder": "Installerar från en mapp",
  "sub": "Låt iPoden vara ansluten.",
  "files": {
   "now": "Hämtar {version}",
   "nowFolder": "Kontrollerar filerna",
   "done": "Hämtat och kontrollerat",
   "doneFolder": "Filerna är kontrollerade"
  },
  "ipod": {
   "now": "Kontrollerar iPoden",
   "nowNote": {
    "mac": "macOS ber om ditt lösenord",
    "windows": "Windows ber om tillåtelse",
    "linux": "Systemet frågar efter ditt lösenord"
   },
   "done": "iPod kontrollerad",
   "doneNote": "{model, select, photo {iPod photo, redo för uppdateringen} classic {iPod classic, redo för uppdateringen} other {iPod Video, redo för uppdateringen}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, redo för RockWheel} classic {iPod classic, redo för RockWheel} other {iPod Video, redo för RockWheel}}"
  },
  "erase": {
   "now": "Raderar iPoden och formaterar den för Windows",
   "nowNote": "Koppla inte från iPoden",
   "done": "Raderad och formaterad för Windows",
   "checked": "{model, select, photo {iPod photo, formaterad för Mac} classic {iPod classic, redo att formateras} other {iPod Video, formaterad för Mac}}"
  },
  "prepare": {
   "now": "Förbereder iPoden för att starta RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows ber om tillåtelse igen"
   },
   "done": "iPoden är redo att starta RockWheel",
   "doneNote": "iPodens egen programvara blir också kvar"
  },
  "copy": "Kopierar RockWheel {version}",
  "check": "Kontrollerar kopian",
  "eject": {
   "mac": "Matar ut",
   "windows": "Tar bort säkert"
  },
  "filesOf": "{total, plural, one {{done} av # fil} other {{done} av # filer}}",
  "mbOf": "{done} av {total} MB",
  "stop": "Stoppa",
  "stopping": "Stoppar efter den här filen …"
 },
 "done": {
  "head": "RockWheel {version} finns på din iPod",
  "ejected": {
   "mac": "iPoden har matats ut.",
   "windows": "iPoden har tagits bort säkert."
  },
  "next": "Koppla från iPoden. Den startar om med {version} av sig själv.",
  "firstSteps": {
   "mac": [
    "Koppla från iPoden. Om den inte startar om av sig själv håller du ned Menu och mittknappen tills den gör det.",
    "Anslut den igen. Den visas i Finder som en iPod: synkronisera din musik därifrån. Välj inte Återställ i Finder: det raderar iPoden och tar bort RockWheel.",
    "Koppla från den. Biblioteket läses in medan förloppsindikatorn går."
   ],
   "windows": [
    "Koppla från iPoden. Om den inte startar om av sig själv håller du ned Menu och mittknappen tills den gör det.",
    "Anslut den igen. Den visas i iTunes som en iPod: synkronisera din musik därifrån. Välj inte Återställ i iTunes: det raderar iPoden och tar bort RockWheel.",
    "Koppla från den. Biblioteket läses in medan förloppsindikatorn går."
   ],
   "linux": [
    "Koppla från iPoden. Om den inte startar om av sig själv håller du ned Menu och mittknappen tills den gör det.",
    "Anslut den igen. Synkronisera din musik med Finder på en Mac eller iTunes på en pc, eller kopiera låtar till den i filhanteraren: iPoden lägger till dem i sitt bibliotek. Återställ den inte: det raderar iPoden och tar bort RockWheel.",
    "Koppla från den. Biblioteket läses in medan förloppsindikatorn går."
   ]
  },
  "convertedStep": "Anslut den igen. Den visas i Finder som en iPod: synkronisera den där, så kommer din musik tillbaka från din Mac. Välj inte Återställ i Finder: det raderar iPoden och tar bort RockWheel.",
  "firstNote": "{model, select, photo {Om du i stället vill starta originalprogramvaran slår du på Hold-reglaget medan den startar.} classic {Om du i stället vill starta Apples programvara slår du på Hold-reglaget medan den startar.} other {Om du i stället vill starta originalprogramvaran, till exempel för video, slår du på Hold-reglaget medan den startar.}}",
  "rewritten": "{n, plural, one {# fil skrevs två gånger: den första kopian lästes inte tillbaka likadant.} other {# filer skrevs två gånger: den första kopian lästes inte tillbaka likadant.}}",
  "gamesMissing": "De här filerna har inte de extra spelen, så spelen lämnades som de var.",
  "button": "Klar",
  "classicNote": {
   "mac": "Välj inte Uppdatera eller Återställ i Finder: Uppdatera tar bort RockWheels startladdare, och Återställ raderar iPoden.",
   "windows": "Välj inte Uppdatera eller Återställ i iTunes: Uppdatera tar bort RockWheels startladdare, och Återställ raderar iPoden.",
   "linux": "Välj inte Uppdatera eller Återställ i Finder eller iTunes: Uppdatera tar bort RockWheels startladdare, och Återställ raderar iPoden."
  },
  "bootloaderOffered": "Den här iPodens startladdare är kanske ännu inte RockWheels egen: Installera om startladdaren… lägger in den via iPodens uppdateringsläge.",
  "bootloaderIfApple": "Koppla från iPoden. Dess filer är uppdaterade. Startar den sedan Apples programvara lägger Installera om startladdaren… in RockWheels startladdare.",
  "rockboxBootloaderStays": "Koppla från iPoden. Dess filer är uppdaterade, och Rockbox startladdare startar dem om den finns där. Installera om startladdaren… ersätter den med RockWheels, som också läggs in om Apples programvara startar i stället.",
  "descriptionUnread": {
   "mac": "Finder kommer att visa den här iPoden som en 120 GB-modell: RockWheel kunde inte läsa hur iPoden beskriver sig själv den här gången. Åtgärda det genom att ansluta den igen i Apples skivläge och öppna RockWheel.",
   "windows": "iTunes kommer att visa den här iPoden som en 120 GB-modell: RockWheel kunde inte läsa hur iPoden beskriver sig själv den här gången. Åtgärda det genom att ansluta den igen i Apples skivläge, öppna RockWheel och ge tillåtelse när Windows frågar.",
   "linux": "Finder och iTunes kommer att visa den här iPoden som en 120 GB-modell: RockWheel kunde inte läsa hur iPoden beskriver sig själv den här gången. Åtgärda det genom att ansluta den igen i Apples skivläge, öppna RockWheel och ange ditt lösenord när du blir tillfrågad."
  },
  "descriptionUnsaved": {
   "mac": "Finder kommer att visa den här iPoden som en 120 GB-modell: RockWheel kunde inte spara hur iPoden beskriver sig själv.",
   "windows": "iTunes kommer att visa den här iPoden som en 120 GB-modell: RockWheel kunde inte spara hur iPoden beskriver sig själv.",
   "linux": "Finder och iTunes kommer att visa den här iPoden som en 120 GB-modell: RockWheel kunde inte spara hur iPoden beskriver sig själv."
  }
 },
 "errors": {
  "no_room": {
   "head": "iPoden behöver {short_mb} MB mer ledigt utrymme",
   "text": {
    "mac": "Frigör lite utrymme (ta bort några album i Finder) och försök igen. Ingenting har ändrats på iPoden.",
    "windows": "Frigör lite utrymme (ta bort några album i iTunes) och försök igen. Ingenting har ändrats på iPoden.",
    "linux": "Frigör lite utrymme (ta bort lite musik från iPoden) och försök igen. Ingenting har ändrats på iPoden."
   }
  },
  "download": {
   "head": "RockWheel kunde inte hämtas",
   "text": "Kontrollera internetanslutningen och tryck på Fortsätt."
  },
  "damaged": {
   "head": "Hämtningen är skadad",
   "text": "Kontrollsummorna stämmer inte, så ingenting kopierades. Försök igen senare."
  },
  "unknown_bootloader": {
   "head": "Startladdaren är inte den förväntade",
   "text": "Versionens startladdare är inte en som appen känner till. Ingenting kopierades."
  },
  "missing": {
   "head": "Den mappen har inte RockWheel för den här iPoden",
   "text": "Välj en versionsmapp för RockWheel eller en byggmapp med rockbox.zip i."
  },
  "no_build": {
   "head": "Den här versionen har inte RockWheel för den här iPoden",
   "text": "Installera från en mapp med RockWheel för den här iPoden, eller vänta på en version som har det. Ingenting ändrades."
  },
  "archive": {
   "head": "Filerna går inte att läsa",
   "text": "Programvaruarkivet är skadat eller är inte RockWheel för den här iPoden. Ingenting kopierades."
  },
  "files": {
   "head": "Filerna går inte att läsa",
   "text": "Kopiera rapporten till en felrapport."
  },
  "no_ipod": {
   "head": "iPoden är inte ansluten",
   "text": "Anslut den och tryck på Fortsätt."
  },
  "no_volume": {
   "head": "iPodens musikvolym saknas",
   "text": "Vänta en stund, eller koppla från iPoden och anslut den igen, och tryck sedan på Fortsätt."
  },
  "more_than_one": {
   "head": "Mer än en iPod är ansluten",
   "text": "Låt bara den du installerar på vara ansluten."
  },
  "mac_formatted": {
   "head": {
    "mac": "Den här iPoden är formaterad för Mac",
    "windows": "Den här iPoden är inte formaterad för Windows"
   },
   "text": {
    "mac": "RockWheel behöver Windows-formatet (FAT32). Gå tillbaka och välj Radera och installera RockWheel … för att byta det. Ingenting ändrades.",
    "windows": "RockWheel behöver Windows-formatet (FAT32). Återställ iPoden i iTunes på den här datorn: då får den FAT32 och raderas. Ingenting ändrades.",
    "linux": "RockWheel behöver Windows-formatet (FAT32), och på Linux kan den här appen ännu inte byta format. Återställ iPoden i iTunes på en Windows-pc, eller byt format med RockWheel på en Mac. Ingenting ändrades."
   }
  },
  "erase_failed": {
   "head": "iPoden kunde inte raderas",
   "text": "Det nya formatet sparades inte: iPoden är som förut, formaterad för Mac, med din musik. Anslut den igen och försök igen."
  },
  "erase_half": {
   "head": "iPoden blev halvt raderad",
   "text": "Dess skiva har nu inget av formaten helt. Återställ den i Finder: markera iPoden och klicka på Återställ iPod, så får den Apples programvara och Mac-formatet igen. Kör sedan RockWheel igen. Om Finder inte ser iPoden sätter du den först i skivläge: håll ner Menu och Select tills den startar om, sedan Select och Play."
  },
  "format_failed": {
   "head": "iPoden kunde inte formateras",
   "text": "Den är raderad och dess nya musikvolym kunde inte skrivas. Återställ den i Finder: markera iPoden och klicka på Återställ iPod. Kör sedan RockWheel igen."
  },
  "erase_not_seen": {
   "head": "Macen har inte sett iPodens nya format",
   "text": "iPoden är raderad och formaterad för Windows, och Apples programvara startar fortfarande på den. Koppla från den, anslut den igen och kör RockWheel: installationen fortsätter därifrån. När RockWheel är installerat synkroniserar du iPoden med Finder för att få tillbaka din musik."
  },
  "convert_refused": {
   "head": "RockWheel kan inte byta format på den här iPoden",
   "text": "Dess skiva är inte indelad som RockWheel väntar sig för en iPod Video, photo eller classic, så ingenting raderades. Kopiera rapporten till ett issue."
  },
  "not_supported": {
   "head": "Den här iPoden stöds inte",
   "text": "RockWheel körs på iPod Video (5:e och 5,5:e generationen), iPod photo och iPod classic. Ingenting ändrades."
  },
  "not_supported_layout": {
   "head": "Den här iPoden stöds inte",
   "text": {
    "mac": "RockWheel körs på iPod Video (5:e och 5,5:e generationen) och iPod photo, och skivan i den här iPoden är inte ordnad som deras. Om den är en av dem återställer du den i Finder (det raderar den) och installerar sedan RockWheel. Ingenting ändrades.",
    "windows": "RockWheel körs på iPod Video (5:e och 5,5:e generationen) och iPod photo, och skivan i den här iPoden är inte ordnad som deras. Om den är en av dem återställer du den i iTunes eller Apple Devices (det raderar den) och installerar sedan RockWheel. Ingenting ändrades.",
    "linux": "RockWheel körs på iPod Video (5:e och 5,5:e generationen) och iPod photo, och den här iPodens disk är inte ordnad som deras. Om det är en av dem, återställ den i Finder på en Mac eller i iTunes på en pc (det raderar den) och installera sedan RockWheel. Ingenting ändrades."
   }
  },
  "old_firmware": {
   "head": "Den här iPoden behöver först Apples senaste programvara",
   "text": {
    "mac": "Den har Apples programvara {has}, och RockWheel behöver {needs}. Markera iPoden i Finder och klicka på Uppdatera, inte Återställ: uppdateringen behåller din musik. Kör sedan RockWheel igen. Ingenting ändrades.",
    "windows": "Den har Apples programvara {has}, och RockWheel behöver {needs}. Markera iPoden i iTunes och klicka på Uppdatera, inte Återställ: uppdateringen behåller din musik. Kör sedan RockWheel igen. Ingenting ändrades.",
    "linux": "Den har Apples programvara {has}, och RockWheel behöver {needs}. Markera iPoden i Finder på en Mac eller i iTunes på en pc och klicka på Uppdatera, inte Återställ: uppdateringen behåller din musik. Kör sedan RockWheel igen. Ingenting ändrades."
   },
   "classicWhy": "Uppdatera den innan RockWheel installeras: en senare uppdatering tar bort RockWheels startladdare."
  },
  "unreadable": {
   "head": "iPoden går inte att läsa",
   "text": "Anslut den igen och tryck på Fortsätt."
  },
  "not_allowed": {
   "head": "Lösenordet godtogs inte",
   "text": {
    "mac": "En administratörs lösenord behövs för att läsa och förbereda iPodens skiva. Ingenting ändrades.",
    "windows": "En administratörs lösenord behövs för att läsa och förbereda iPodens skiva. Ingenting ändrades.",
    "linux": "En administratörs lösenord behövs för att läsa och förbereda iPodens skiva. Ingenting ändrades. Om du inte har angett något lösenord för det här kontot ännu, som på en ny Steam Deck, öppna Konsole och skriv passwd."
   }
  },
  "no_password": {
   "head": "Systemet kunde inte fråga efter ditt lösenord",
   "text": "Att öppna iPodens disk kräver ditt lösenord. På en Steam Deck anger du först ett: öppna Konsole och skriv passwd. Försök sedan igen. Ingenting ändrades."
  },
  "no_udisks": {
   "head": "RockWheel behöver udisks2",
   "text": "Den hittar och öppnar iPoden via udisks2, som inte körs på den här datorn. Installera systemets udisks2-paket, eller installera RockWheel med skriptet i en terminal."
  },
  "no_bootloader_file": {
   "head": "De här filerna kan inte förbereda en ny iPod",
   "text": "En första installation behöver versionens startprogram för den här iPoden. Välj en versionsmapp eller installera den senaste versionen. Ingenting ändrades."
  },
  "prepare_refused": {
   "head": "iPoden kan inte förberedas",
   "text": "Dess programvara är inte ordnad som väntat. Kopiera rapporten till en felrapport. Ingenting ändrades."
  },
  "restore_ipod": {
   "head": "RockWheel kan inte installeras på den här iPodens programvara",
   "text": {
    "mac": "Dess programvarupartition är ordnad på ett sätt som installationsprogrammet inte säkert kan ändra, så ingenting ändrades. När du återställer iPoden i Finder ordnas den på nytt: markera den och klicka på Återställ iPod. Det raderar iPoden och tar bort ändringar som andra appar har gjort i Apples programvara på den; synkronisera din musik igen efteråt. Installera sedan RockWheel.",
    "windows": "Dess programvarupartition är ordnad på ett sätt som installationsprogrammet inte säkert kan ändra, så ingenting ändrades. När du återställer iPoden i iTunes eller Apple Devices ordnas den på nytt. Det raderar iPoden och tar bort ändringar som andra appar har gjort i Apples programvara på den; synkronisera din musik igen efteråt. Installera sedan RockWheel.",
    "linux": "Dess firmwarepartition är ordnad på ett sätt som installeraren inte säkert kan ändra, så ingenting ändrades. Att återställa iPoden i Finder på en Mac eller i iTunes på en pc ordnar den på nytt. Det raderar iPoden och tar bort ändringar som andra appar gjort i Apples programvara på den; lägg tillbaka din musik efteråt. Installera sedan RockWheel."
   }
  },
  "cut_short": {
   "head": "Den senaste installationen avbröts",
   "text": {
    "mac": "Den här datorns kopia av det som installationen ändrade är skadad eller saknas, så RockWheel kan varken slutföra eller ångra den. iPodens programvara kan vara halvt ändrad: återställ iPoden i Finder (markera den och klicka på Återställ iPod; det raderar den) och installera sedan RockWheel.",
    "windows": "Den här datorns kopia av det som installationen ändrade är skadad eller saknas, så RockWheel kan varken slutföra eller ångra den. iPodens programvara kan vara halvt ändrad: återställ iPoden i iTunes eller Apple Devices (det raderar den) och installera sedan RockWheel.",
    "linux": "Den här datorns kopia av det som installationen ändrade är skadad eller saknas, så RockWheel kan varken slutföra eller ångra den. iPodens firmware kan vara halvt ändrad: återställ iPoden i Finder på en Mac eller i iTunes på en pc (det raderar den) och installera sedan RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel kunde inte spara en säkerhetskopia",
   "text": "Den sparar först en kopia av det den ändrar på den här datorn, och kunde inte göra det. Ingenting ändrades."
  },
  "backup_room": {
   "head": "Det finns inte plats för säkerhetskopian på den här datorn",
   "text": "Innan RockWheel ändrar iPoden sparar den en kopia av det den ändrar på den här datorn, och det kräver {short_mb} MB ledigt utrymme. Frigör lite utrymme och tryck på Fortsätt. Ingenting ändrades."
  },
  "unmount": {
   "head": "iPoden används",
   "text": "{by, select, none {Stäng alla fönster på iPoden och tryck på Fortsätt. Ingenting ändrades.} other {{by} använder iPoden. Avsluta programmet och tryck på Fortsätt. Ingenting ändrades.}}"
  },
  "rolled_back": {
   "head": "iPoden kunde inte förberedas",
   "text": "Det som skrevs lästes inte tillbaka likadant, så RockWheel återställde iPoden som den var. Anslut den igen och tryck på Fortsätt för att försöka igen."
  },
  "restore_failed": {
   "head": "iPoden blev halvvägs förberedd",
   "text": "RockWheel har sparat det den ändrade på den här datorn. Anslut iPoden igen och tryck på Fortsätt: först slutförs eller ångras ändringen. Om iPoden inte startar under tiden fungerar dess skivläge fortfarande: håll ned mittknappen och Play medan den startar om."
  },
  "backup_copy": {
   "head": "RockWheel kunde inte spara sin säkerhetskopia",
   "text": "iPodens säkerhetskopia kunde inte kopieras till appens egen mapp, så den blev kvar där rapporten säger. Kopiera rapporten till en felrapport."
  },
  "fda_refused": {
   "head": "macOS nekar fortfarande iPodens skiva",
   "text": "Full skivåtkomst är påslagen, och ändå lät macOS inte RockWheel nå iPodens skiva. Kopiera rapporten till en felrapport. Ingenting ändrades."
  },
  "prepare_failed": {
   "head": "iPoden kunde inte förberedas",
   "text": "Ingenting har ändrats på iPoden. Information visar varför; tryck på Fortsätt för att försöka igen, och kopiera rapporten om det händer igen."
  },
  "check_unknown": {
   "head": "iPodens skiva kunde inte läsas",
   "text": "Anslut iPoden igen och tryck på Fortsätt. Ingenting ändrades."
  },
  "check_failed": {
   "head": "iPoden kunde inte kontrolleras",
   "text": "Anslut iPoden igen och tryck på Fortsätt. Ingenting ändrades."
  },
  "ipod_changed": {
   "head": "iPoden har bytts",
   "text": "Anslut bara den iPod du började med och försök sedan igen."
  },
  "write": {
   "head": "Kopieringen stoppades",
   "text": "Anslut iPoden igen och tryck på Fortsätt: uppdateringen fortsätter härifrån. Tills dess startar iPoden sin tidigare version."
  },
  "full": {
   "head": "iPoden är full",
   "text": "Frigör lite utrymme och tryck på Fortsätt. Tills dess startar iPoden sin tidigare version."
  },
  "read": {
   "head": "Kopian kunde inte läsas tillbaka",
   "text": "Anslut iPoden igen och tryck på Fortsätt för att kontrollera den igen."
  },
  "remount": {
   "head": "Kopian kunde inte kontrolleras",
   "text": "{by, select, none {Stäng alla Finder-fönster på iPoden och tryck på Fortsätt.} other {{by} använder iPoden. Avsluta programmet och tryck på Fortsätt.}}",
   "lost": "iPodens musikvolym monterades inte igen efter att RockWheel avmonterat den för kontrollen. Anslut iPoden igen och tryck på Fortsätt för att kontrollera kopian igen.",
   "otherDisk": "iPodens volym kom tillbaka på en skiva som RockWheel inte kan bekräfta är den här iPoden, så ingenting lästes från den. Anslut bara den iPod du började med och tryck på Fortsätt.",
   "busy": "iPodens volym förblev upptagen, så den kunde inte avmonteras för kontrollen, och macOS sa inte vad som använde den. Avsluta alla program som kan använda iPoden och tryck på Fortsätt."
  },
  "mismatch": {
   "head": "Kopian stämde inte, två gånger",
   "text": "En fil lästes tillbaka annorlunda efter att den skrevs igen. iPoden kan ha ett skivproblem: kopiera rapporten till en felrapport och tryck sedan på Fortsätt för att försöka en gång till."
  },
  "generic": {
   "head": "Något gick fel",
   "text": "Kopiera rapporten till en felrapport."
  },
  "afterErase": "iPoden är raderad och har nu Windows-formatet; Apples programvara startar fortfarande på den. Klicka på Fortsätt för att installera RockWheel. När det är installerat synkroniserar du iPoden med Finder för att få tillbaka din musik.",
  "erasedNote": "iPoden är redan raderad och har Windows-formatet: när RockWheel är installerat synkroniserar du den med Finder för att få tillbaka din musik.",
  "nothingChanged": "Ingenting ändrades.",
  "cancelledHead": "Lösenordsrutan avbröts",
  "classic_erase_failed": {
   "head": "iPoden kunde inte raderas",
   "text": "Det nya formatet tog inte: iPoden är som förut, med din musik. Anslut den igen och försök igen."
  },
  "classic_unfinished": {
   "head": "iPodens byte till Windows-formatet blev inte klart",
   "text": "iPoden är raderad. Anslut den igen i Apples skivläge och öppna RockWheel: det formaterar iPoden en gång till. Formatera den inte i Windows."
  },
  "classic_damaged": {
   "head": "iPodens skiva kunde inte återställas som den var",
   "text": "iPoden är raderad. Återställ den i Finder eller iTunes: det formaterar den igen, och en synkronisering tar tillbaka din musik. Kopiera rapporten till ett issue."
  },
  "classic_not_seen": {
   "head": "Datorn har inte sett iPodens nya format",
   "text": "iPoden är raderad och formaterad för Windows. Koppla från den, anslut den igen i Apples skivläge och öppna RockWheel: det installerar därifrån."
  },
  "remove_failed": {
   "head": "RockWheel kunde inte tas bort",
   "text": "Ingenting ändrades. Detaljerna säger varför."
  },
  "remove_damaged": {
   "head": "iPodens firmwarepartition kan vara skadad",
   "text": "Det skrivna lästes inte tillbaka likadant, och det gamla innehållet kunde inte läggas tillbaka. Återställ iPoden i Finder eller iTunes: det raderar den, och en synkronisering tar tillbaka din musik. Kopiera rapporten till ett issue."
  },
  "remove_nothing": {
   "head": "Det finns ingen startladdare från RockWheel på den här iPoden",
   "text": "Den startar redan Apples programvara. Ingenting ändrades."
  }
 },
 "stopped": {
  "head": "Stoppad",
  "text": "Uppdateringen är inte klar. Tills den är det startar iPoden sin tidigare version. Appen erbjuder att slutföra den nästa gång.",
  "textEarly": "Ingenting har ändrats på iPoden."
 },
 "copyReport": "Kopiera rapport",
 "copied": "Kopierad",
 "continueButton": "Fortsätt",
 "finishButton": "Slutför uppdateringen",
 "back": "Tillbaka",
 "details": "Information",
 "fda": {
  "head": "Låt RockWheel nå iPodens skiva",
  "text": "macOS lät inte RockWheel läsa eller förbereda iPodens skiva, inte ens med ditt lösenord. Den behöver full skivåtkomst en gång:",
  "steps": [
   "Öppna Systeminställningar › Integritet och säkerhet › Full skivåtkomst.",
   "Slå på RockWheel. Om den inte finns i listan lägger du till den med +: den finns i Program.",
   "Om macOS ber om att avsluta RockWheel låter du den göra det och öppnar den igen.",
   "Tryck på Försök igen."
  ],
  "open": "Öppna Integritet och säkerhet",
  "again": "Försök igen",
  "note": "RockWheel använder den bara för iPodens skiva. Du kan stänga av åtkomsten igen efteråt."
 },
 "options": {
  "head": "Alternativ",
  "games": {
   "title": "Extra spel",
   "text": "Åtta spel från Rockbox i Extra › Spel, uppdaterade med varje uppdatering.",
   "always": "{games} finns alltid med.",
   "pendingOn": "De extra spelen läggs till när du installerar eller uppdaterar.",
   "pendingOff": "De extra spelen tas bort när du installerar eller uppdaterar.",
   "pendingAdd": "{n, plural, one {{games} läggs till när du installerar eller uppdaterar.} other {{games} läggs till när du installerar eller uppdaterar.}}",
   "pendingDrop": "{n, plural, one {{games} tas bort när du installerar eller uppdaterar.} other {{games} tas bort när du installerar eller uppdaterar.}}",
   "noIpod": "Anslut iPoden för att välja.",
   "noGames": "Den senaste versionen har inga extraspel för den här iPoden.",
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
    "solitaire": "Patiens",
    "jewels": "Juveler",
    "minesweeper": "Minröjning",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Spellistmappar",
   "text": {
    "mac": "Finder synkroniserar inte spellistmappar till den här iPoden. Hämta över dem från Musik så visas de efter din nästa synkronisering.",
    "windows": "iTunes synkroniserar inte spellistmappar till den här iPoden. Hämta över dem från iTunes så visas de efter din nästa synkronisering."
   },
   "more": {
    "mac": "När du ändrar dina mappar hämtar du över dem igen. Bara mapparnas namn och vilka spellistor som finns i dem går till iPoden.",
    "windows": "När du ändrar dina mappar hämtar du över dem igen. Bara mapparnas namn och vilka spellistor som finns i dem går till iPoden."
   },
   "hint": {
    "mac": "macOS frågar en gång om RockWheel får läsa dina spellistor i Musik.",
    "windows": "Det kräver iTunes från Apples webbplats: den från Microsoft Store går inte att läsa."
   },
   "go": {
    "mac": "Hämta över från Musik",
    "windows": "Hämta över från iTunes"
   },
   "reading": {
    "mac": "Läser dina spellistor i Musik …",
    "windows": "Läser dina spellistor i iTunes …"
   },
   "done": "{folders, plural, one {# mapp med {playlists, plural, one {# spellista} other {# spellistor}} i gick till iPoden. Den visas efter din nästa synkronisering.} other {# mappar med {playlists, plural, one {# spellista} other {# spellistor}} i gick till iPoden. De visas efter din nästa synkronisering.}}",
   "none": {
    "mac": "Musik har inga spellistmappar, så ingenting skrevs: iPoden behåller de mappar den har. Om Musik just har öppnats väntar du tills ditt bibliotek har lästs in och försöker igen.",
    "windows": "iTunes har inga spellistmappar, så ingenting skrevs: iPoden behåller de mappar den har. Om iTunes just har öppnats väntar du tills ditt bibliotek har lästs in och försöker igen."
   },
   "needsRockWheel": "Installera RockWheel först, eftersom mapparna hamnar i dess egen mapp på iPoden.",
   "openAutomation": "Öppna Integritet och säkerhet",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel får inte läsa Musik. Slå på Musik under RockWheel i Systeminställningar › Integritet och säkerhet › Automatisering och försök igen. Ingenting skrevs.",
     "windows": "iTunes nekade. Ingenting skrevs."
    },
    "no_answer": {
     "mac": "Musik svarade inte. Öppna Musik, stäng alla fönster den visar och försök igen. Ingenting skrevs.",
     "windows": "iTunes svarade inte. Öppna iTunes, stäng alla fönster den visar och försök igen. Ingenting skrevs."
    },
    "no_itunes": "iTunes kunde inte nås. Installera iTunes från Apples webbplats (den från Microsoft Store går inte att läsa), öppna den en gång och försök igen. Ingenting skrevs.",
    "unreadable": {
     "mac": "Svaret från Musik gick inte att läsa. Ingenting skrevs.",
     "windows": "Svaret från iTunes gick inte att läsa. Ingenting skrevs."
    },
    "failed": {
     "mac": "Läsningen av spellistorna i Musik misslyckades. Ingenting skrevs.",
     "windows": "Läsningen av spellistorna i iTunes misslyckades. Ingenting skrevs."
    },
    "no_rockwheel": "Installera RockWheel först: mapparna hamnar i dess egen mapp på iPoden. Ingenting skrevs.",
    "no_ipod": "Anslut iPoden och försök igen. Ingenting skrevs.",
    "more_than_one": "Mer än en iPod är ansluten. Låt bara en vara ansluten och försök igen. Ingenting skrevs.",
    "mac_formatted": "Den här iPoden behöver först Windows-formatet (FAT32). Ingenting skrevs.",
    "no_volume": "iPodens musikvolym saknas. Vänta en stund och försök igen. Ingenting skrevs.",
    "ipod_changed": "iPoden byttes medan spellistorna lästes. Anslut den igen och försök igen. Ingenting skrevs.",
    "write": "Mapparna kunde inte skrivas till iPoden. Anslut den igen och hämta över dem igen.",
    "generic": "Något gick fel. Ingenting skrevs."
   }
  },
  "covers": {
   "title": "Omslag",
   "line": {
    "awaitingSync": "Omslagen har inte synkroniserats än. Synkronisera din iPod.",
    "waiting": "{n, plural, one {# omslag har inte synkroniserats än. Synkronisera igen.} other {# omslag har inte synkroniserats än. Synkronisera igen.}}",
    "cantShow": "{n, plural, one {# omslag kan inte visas på iPoden. Klicka på knappen nedan för att göra en kopia som den kan visa.} other {# omslag kan inte visas på iPoden. Klicka på knappen nedan för att göra kopior som den kan visa.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# låt saknar omslag i Musik. Lägg till det i Musik och synkronisera sedan.} other {# låtar saknar omslag i Musik. Lägg till det i Musik och synkronisera sedan.}}",
     "windows": "{n, plural, one {# låt saknar omslag i iTunes. Lägg till det i iTunes och synkronisera sedan.} other {# låtar saknar omslag i iTunes. Lägg till det i iTunes och synkronisera sedan.}}",
     "linux": "{n, plural, one {# låt saknar omslag i appen du synkroniserar med. Lägg till det där och synkronisera sedan.} other {# låtar saknar omslag i appen du synkroniserar med. Lägg till det där och synkronisera sedan.}}"
    },
    "blurry": "Vissa omslag ser suddiga ut i huvudmenyn. Välj ”Bygg om synkroniserade omslag” på iPoden och synkronisera sedan.",
    "allFine": "Alla omslag finns på iPoden."
   },
   "go": "Gör omslag för manuellt tillagda låtar",
   "goCount": "{n, plural, one {Gör omslag för # manuellt tillagd låt} other {Gör omslag för # manuellt tillagda låtar}}",
   "synced": "Synkroniserade låtar får sina omslag från din dator.",
   "allSynced": "Alla låtar på den här iPoden är synkroniserade. Deras omslag kommer från din dator."
  },
  "extcovers": {
   "hint": "Bilderna hämtas från själva låtarna, eller från cover.jpg eller folder.jpg bredvid dem.",
   "stop": "Stoppa",
   "stopping": "Stoppar …",
   "reading": "Läser låtarna på iPoden …",
   "readingCount": "Läser låtarna på iPoden … {done} av {total}",
   "making": "Gör omslag … {done} av {total}",
   "writing": "Skriver omslagen till iPoden …",
   "done": "{n, plural, one {# omslag gick till iPoden.} other {# omslag gick till iPoden.}}",
   "leftOut": "{n, plural, one {# fick inte plats. iPoden gör det själv om den kan.} other {# fick inte plats. iPoden gör själv dem den kan.}}",
   "clashing": "{n, plural, one {# bild lämnades åt iPoden: den börjar och slutar som en annan, och iPoden skulle blanda ihop dem.} other {# bilder lämnades åt iPoden: varje börjar och slutar som en annan, och iPoden skulle blanda ihop dem.}}",
   "undecodable": "{n, plural, one {# bild kunde inte läsas.} other {# bilder kunde inte läsas.}}",
   "eject": "Mata ut den, så visas de när den har uppdaterat sitt bibliotek.",
   "noPictures": "Ingen av de manuellt tillagda låtarna har en bild, varken i låten eller bredvid.",
   "allKnown": "iPoden har redan omslagen till alla manuellt tillagda låtar.",
   "knownRest": "Resten har iPoden redan.",
   "unreadable": "Bilderna i de här låtarna kunde inte läsas. Ingenting skrevs.",
   "noRoom": "Det finns inte plats på iPoden för omslagen. Frigör utrymme och försök igen. Ingenting skrevs.",
   "stopped": "Stoppat. Ingenting skrevs.",
   "needsRockWheel": "Installera RockWheel först, eftersom omslagen hamnar i dess egen mapp på iPoden.",
   "errors": {
    "older": "Uppdatera RockWheel först: versionen på den här iPoden tar inte emot omslag från datorn. Ingenting skrevs.",
    "read": "Låtarna på iPoden kunde inte läsas. Anslut den igen och försök igen. Ingenting skrevs.",
    "not_allowed": "macOS låter inte RockWheel läsa iPoden: tillåt det i Systeminställningar › Integritet och säkerhet › Filer och mappar › RockWheel › Flyttbara volymer. Ingenting skrevs.",
    "not_allowed_old": "macOS låter inte RockWheel läsa iPoden: tillåt det i Systeminställningar › Säkerhet och integritet › Integritet › Filer och mappar › RockWheel › Flyttbara volymer. Ingenting skrevs.",
    "write": "Omslagen kunde inte skrivas till iPoden. Anslut den igen och försök igen."
   }
  },
  "damaged": {
   "title": "Skadade filer",
   "none": "iPoden har inte märkt några skadade filer.",
   "songs": "{n, plural, one {# låt är skadad.} other {# låtar är skadade.}}",
   "albums": "{n, plural, one {Omslagen till # album är skadade.} other {Omslagen till # album är skadade.}}",
   "both": "{songs, plural, one {# låt} other {# låtar}} och {albums, plural, one {omslagen till # album} other {omslagen till # album}} är skadade.",
   "pictures": "{n, plural, one {iPoden kan inte läsa # bild.} other {iPoden kan inte läsa # bilder.}}",
   "review": "Granska …",
   "under": {
    "mac": "RockWheel hittar skadade filer i loggarna som iPoden skriver varje gång du ansluter den. Listan stannar på den här Macen.",
    "windows": "RockWheel hittar skadade filer i loggarna som iPoden skriver varje gång du ansluter den. Listan stannar på den här datorn.",
    "linux": "RockWheel hittar skadade filer i loggarna som iPoden skriver varje gång du ansluter den. Listan stannar på den här datorn."
   }
  },
  "language": {
   "title": "Språk",
   "automatic": "Automatiskt: {language}"
  }
 },
 "logs": {
  "head": "Skicka iPodens loggar",
  "sub": "RockWheel lägger de här filerna från iPoden i en zip i mappen Hämtade filer. Zip-filen skickar du själv, med e-post eller på GitHub.",
  "what": {
   "health": "fel, batteri, viloläge och processorhastigheter",
   "crash": "krascher och frysningar",
   "accessory": "meddelanden mellan iPoden och en bil, docka eller fjärrkontroll",
   "drive": "diskens modell och funktioner, utan serienummer",
   "older": "tidigare rader i {name}"
  },
  "tooBig": "över 1 MB, utelämnad",
  "kb": "{n} kB",
  "mb": "{n} MB",
  "about": "cirka {size}",
  "hide": "Utelämna låtnamn och sökvägar",
  "named": "{n, plural, =0 {Ingen rad har namnet på en låt, ett album eller en fil.} one {# rad har namnet på en låt, ett album eller en fil. Namnet blir <song 1>, <album 1> eller liknande.} other {# rader har namn på låtar, album eller filer. Namnen blir <song 1>, <album 1> och så vidare.}}",
  "car": "Namn i meddelandena mellan iPoden och en bil utelämnas också.",
  "githubHides": "För GitHub utelämnas låtnamn och sökvägar alltid.",
  "note": "Vad hände? (valfritt)",
  "notePublic": "På GitHub är din anteckning offentlig. Den blir ärendets rubrik och text.",
  "placeholder": "Till exempel: iPoden frös när jag öppnade Cover Flow.",
  "preview": "Visa vad som skickas",
  "legend": "Markerade ord står i stället för namn. Resten är exakt som iPoden skrev det.",
  "legendRaw": "Det här är exakt som iPoden skrev det.",
  "ways": "Ett e-postmeddelande går bara till RockWheels upphovsperson. Ett ärende på GitHub och loggarna i det kan vem som helst läsa.",
  "cancel": "Avbryt",
  "github": "Öppna ärende på GitHub",
  "email": "Skapa e-post",
  "done": "Klar",
  "reading": "Läser loggarna på iPoden …",
  "busy": "Vänta tills RockWheel är klart med iPoden och försök sedan igen.",
  "readFailed": "Loggarna kunde inte läsas från iPoden. Anslut den igen och försök sedan igen.",
  "none": "Den här iPoden har inga loggar än.",
  "saveFailed": "Zip-filen kunde inte sparas i mappen Hämtade filer.",
  "saved": "{hidden, select, yes {{zip} ligger i Hämtade filer, utan låtnamn och sökvägar.} other {{zip} ligger i Hämtade filer, med loggarna exakt som iPoden skrev dem.}}",
  "mail": {
   "head": "Ditt e-postmeddelande är klart",
   "composed": {
    "mac": "Mail har ett nytt meddelande till RockWheels upphovsperson, med zip-filen och din anteckning. Kontrollera meddelandet och klicka sedan på Skicka i Mail.",
    "windows": "Ditt e-postprogram har ett nytt meddelande till RockWheels upphovsperson, med zip-filen och din anteckning. Kontrollera meddelandet och skicka det sedan."
   },
   "composedNote": "Ditt e-postprogram har ett nytt meddelande till RockWheels upphovsperson, med din anteckning. Kontrollera meddelandet och skicka det sedan.",
   "ifMissing": "Om zip-filen inte finns i meddelandet drar du in den från mappen Hämtade filer.",
   "dragIn": "Dra in zip-filen i meddelandet från mappen Hämtade filer.",
   "anyAccount": "Du kan också skicka zip-filen från vilket e-postkonto som helst till {address}.",
   "noApp": "Inget e-postprogram öppnades. Skicka zip-filen från valfritt e-postkonto till {address}."
  },
  "issue": {
   "head": "Gör klart ärendet på GitHub",
   "opened": "Ett nytt ärende är öppet i webbläsaren. Din anteckning, iPodens modell och båda versionerna är redan ifyllda.",
   "noBrowser": "Webbläsaren öppnades inte. Skapa ett ärende på {address} och dra sedan in zip-filen i texten.",
   "steps": [
    "Logga in på GitHub om det frågar.",
    "Dra zip-filen från mappen Hämtade filer till ärendets text.",
    "Klicka på Create."
   ],
   "publicHead": "Ärendet är offentligt.",
   "public": "Vem som helst kan läsa det och loggarna, så låtnamn och sökvägar utelämnas alltid för GitHub."
  }
 },
 "report": {
  "head": "Skadade filer på iPoden",
  "sub": "{since, select, none {När du lagar en fil försvinner den från listan efter iPodens nästa uppdatering av biblioteket.} other {Hittade av iPoden sedan {since}. När du lagar en fil försvinner den från listan efter iPodens nästa uppdatering av biblioteket.}}",
  "synced": "Synkroniserad",
  "syncedSongs": "{n, plural, one {# synkroniserad låt} other {# synkroniserade låtar}}",
  "how": "{how, select, before {stannade innan något ljud hördes} after {stannade efter att den börjat spela} other {dess taggar gick inte att läsa}}",
  "now": "{now, select, gone {raderad sedan dess} other {ersatt sedan dess}}",
  "picture": "{p, select, folder {mappens bild} other {bilden i låten}}",
  "frozeFile": "En {format}-fil på {size}",
  "songs": "{n, plural, one {# låt} other {# låtar}}",
  "songsNamed": "{n, plural, one {# låt namngiven} other {# låtar namngivna}}",
  "allOf": "{n, plural, one {dess enda låt} other {alla # låtar}}",
  "ofIts": "{n} av dess {total, plural, one {# låt} other {# låtar}}",
  "more": {
   "songs": "{n, plural, one {Visa # låt till} other {Visa # låtar till}}",
   "files": "{n, plural, one {Visa # fil till} other {Visa # filer till}}",
   "albums": "{n, plural, one {Visa # album till} other {Visa # album till}}",
   "pictures": "{n, plural, one {Visa # bild till} other {Visa # bilder till}}"
  },
  "named": {
   "plays": "{n, plural, one {iPoden namnger bara några låtar åt gången, så # misslyckad uppspelning till har inget namn.} other {iPoden namnger bara några låtar åt gången, så # misslyckade uppspelningar till har inget namn.}}",
   "albums": "{total, plural, one {iPoden namngav {n} av # album. En ombyggnad lagar det.} other {iPoden namngav de första {n} av de # albumen. En ombyggnad lagar alla.}}",
   "some": "{total, plural, one {iPoden namngav {n} av #. Den namnger bara några åt gången. Laga dem och mata ut iPoden. Anslut den igen efter dess uppdatering av biblioteket för att se nästa.} other {iPoden namngav {n} av de #. Den namnger bara några åt gången. Laga dem och mata ut iPoden. Anslut den igen efter dess uppdatering av biblioteket för att se nästa.}}",
   "list": "{total, plural, one {iPodens lista namnger {n} av #. När du har lagat dem listar nästa uppdatering av biblioteket resten.} other {iPodens lista namnger {n} av de #. När du har lagat dem listar nästa uppdatering av biblioteket resten.}}"
  },
  "groups": {
   "left_out": {
    "title": "Låtar som hålls utanför biblioteket",
    "text": "{n, plural, one {iPoden kan inte läsa dess taggar och visar den därför inte i Musik. Den kopierades till iPoden utan synkronisering.} other {iPoden kan inte läsa deras taggar och visar dem därför inte i Musik. De kopierades till iPoden utan synkronisering.}}",
    "advice": "Lägg en hel kopia i dess ställe, eller radera filen. iPoden läser den igen vid nästa uppdatering av biblioteket."
   },
   "not_played": {
    "title": "Låtar som inte spelades",
    "text": "{n, plural, one {iPoden kunde inte spela den på grund av ett fel i filen.} other {iPoden kunde inte spela dem på grund av fel i filerna.}}",
    "advice": {
     "mac": "{has, select, synced {Spela låten i Musik på den här Macen. Om den inte spelas där heller är själva låten skadad, så ersätt den i Musik och synkronisera. Om den spelas skickar du iPodens loggar.} sideloaded {Lägg en hel kopia i dess ställe, eller radera filen.} other {Spela en synkroniserad låt i Musik på den här Macen. Om den inte spelas där heller är själva låten skadad, så ersätt den i Musik och synkronisera. Om den spelas skickar du iPodens loggar. Ersätt en manuellt tillagd fil med en hel kopia, eller radera den.}}",
     "windows": "{has, select, synced {Spela låten i iTunes på den här datorn. Om den inte spelas där heller är själva låten skadad, så ersätt den i iTunes och synkronisera. Om den spelas skickar du iPodens loggar.} sideloaded {Lägg en hel kopia i dess ställe, eller radera filen.} other {Spela en synkroniserad låt i iTunes på den här datorn. Om den inte spelas där heller är själva låten skadad, så ersätt den i iTunes och synkronisera. Om den spelas skickar du iPodens loggar. Ersätt en manuellt tillagd fil med en hel kopia, eller radera den.}}",
     "linux": "{has, select, synced {Spela låten i appen du synkroniserar med. Om den inte spelas där heller är själva låten skadad, så ersätt den där och synkronisera. Om den spelas skickar du iPodens loggar.} sideloaded {Lägg en hel kopia i dess ställe, eller radera filen.} other {Spela en synkroniserad låt i appen du synkroniserar med. Om den inte spelas där heller är själva låten skadad, så ersätt den där och synkronisera. Om den spelas skickar du iPodens loggar. Ersätt en manuellt tillagd fil med en hel kopia, eller radera den.}}"
    }
   },
   "froze": {
    "title": "Filer som iPoden frös på",
    "text": "{n, plural, one {iPoden frös eller startade om medan den läste filens taggar. Nu håller den filen utanför biblioteket tills filen ändras.} other {iPoden frös eller startade om medan den läste filernas taggar. Nu håller den dem utanför biblioteket tills de ändras.}}",
    "advice": "Lägg en hel kopia i dess ställe, eller radera filen."
   },
   "noise": {
    "title": "Album vars synkroniserade omslag är skadade",
    "text": "{n, plural, one {En del av omslagen som synkroniserats till iPoden för det här albumet är skadade. iPoden visar en annan hel kopia av ett omslag om den har en, och annars inget omslag.} other {En del av omslagen som synkroniserats till iPoden för de här albumen är skadade. iPoden visar en annan hel kopia av ett omslag om den har en, och annars inget omslag.}}",
    "advice": "Välj ”Bygg om synkroniserade omslag” på iPoden och synkronisera sedan. Den synkroniseringen kopierar varje omslag igen och kan ta en stund."
   },
   "cant_show": {
    "title": "Omslag som iPoden inte kan visa",
    "text": "{n, plural, one {Den här manuellt tillagda låten har sin bild som PNG eller progressiv JPEG, och sådana kan iPoden inte visa.} other {De här manuellt tillagda låtarna har sina bilder som PNG eller progressiv JPEG, och sådana kan iPoden inte visa.}}",
    "advice": "RockWheel kan göra kopior som iPoden kan visa."
   },
   "pictures": {
    "title": "Bilder som iPoden inte kan läsa",
    "text": "{n, plural, one {Den här bilden till en manuellt tillagd låt är skadad eller i ett format som iPoden inte läser.} other {De här bilderna till manuellt tillagda låtar är skadade eller i ett format som iPoden inte läser.}}",
    "advice": "Öppna bilden i ett bildredigeringsprogram och spara den igen som JPEG."
   }
  },
  "unplugged": "{n, plural, one {iPoden kopplades bort en gång utan utmatning efter att datorn skrivit till den. Mata ut den innan du kopplar bort den, eftersom en fil som fortfarande skrivs kan skadas.} other {iPoden kopplades bort # gånger utan utmatning efter att datorn skrivit till den. Mata ut den innan du kopplar bort den, eftersom en fil som fortfarande skrivs kan skadas.}}",
  "limits": "Den här listan har bara det iPoden har märkt. En MP3 spelar vidare förbi en skadad del, och andra skadade låtar hittar iPoden först när den spelar dem."
 },
 "lastfm": {
  "send": "Skicka mina uppspelningar till Last.fm",
  "text": {
   "mac": "När du ansluter en iPod med RockWheel går låtarna den har spelat till ditt Last.fm-konto. Så länge det är på visar RockWheel en symbol i menyraden.",
   "windows": "När du ansluter en iPod med RockWheel går låtarna den har spelat till ditt Last.fm-konto. Så länge det är på visar RockWheel en ikon i meddelandefältet."
  },
  "signingIn": "Tillåt RockWheel på Last.fm:s sida i webbläsaren och kom sedan tillbaka hit.",
  "openPage": "Öppna sidan igen",
  "cancel": "Avbryt",
  "signInFailed": "Inloggningen lyckades inte: {error}",
  "failed": "Skickandet lyckades inte: {error}",
  "loginFailed": "Starta vid inloggning gick inte att ändra: {error}",
  "moveFirst": "Flytta först RockWheel till mappen Program: Last.fm-hjälpen startar vid inloggning där RockWheel ligger.",
  "move": "Flytta till Program",
  "moveFailed": "RockWheel gick inte att flytta: {error}",
  "moveDenied": "macOS lät inte RockWheel ändra kopian i mappen Program. Dra dit RockWheel själv, eller tillåt det i Systeminställningar › Integritet och säkerhet › Apphantering, och försök igen.",
  "moveNotYours": "Kopian av RockWheel i mappen Program tillhör en annan användare eller macOS, så den här kan inte ersätta den. Dra dit RockWheel själv: Finder frågar efter ditt lösenord.",
  "logKept": "iPodens logg gick inte att tömma, så dess uppspelningar kontrolleras igen nästa gång; inget skickas två gånger.",
  "signedIn": "Inloggad som {name}",
  "signOut": "Logga ut från Last.fm",
  "atLogin": "Starta vid inloggning",
  "notify": "Säg till efter varje skickning",
  "notifyOff": "Notiser från RockWheel Last.fm är avstängda i Systeminställningar",
  "notifyOffOld": "Notiser från RockWheel Last.fm är avstängda i Systeminställningar",
  "notifyOpen": "Öppna notisinställningar",
  "notifyOpenOld": "Öppna notisinställningar",
  "stopped": "Skickandet är stoppat: inget skickas förrän du startar det här eller loggar in igen.",
  "start": "Starta",
  "signInAgain": "Logga in igen",
  "waitingPlays": "{n, plural, one {# uppspelning väntar på nästa skickning.} other {# uppspelningar väntar på nästa skickning.}}",
  "tooOld": "{n, plural, one {# uppspelning var äldre än två veckor, och sådana tar Last.fm inte emot.} other {# uppspelningar var äldre än två veckor, och sådana tar Last.fm inte emot.}}",
  "ahead": "{n, plural, one {# uppspelning är daterad mer än ett dygn efter den här datorns klocka: iPodens klocka gick nog fel.} other {# uppspelningar är daterade mer än ett dygn efter den här datorns klocka: iPodens klocka gick nog fel.}}",
  "review": "Granska …",
  "aheadSheet": {
   "head": "Uppspelningar daterade i framtiden",
   "text": "Den här datorns klocka visar {now} ({zone}). iPoden loggade de här uppspelningarna mer än ett dygn senare, så Last.fm skulle inte ta emot dem: de väntar i iPodens logg.",
   "logged": "Loggad",
   "song": "Låt",
   "setAside": "Lägg dem åt sidan",
   "keep": "Låt dem vänta",
   "note": "Det som läggs åt sidan skickas inte, och en kopia blir kvar på den här datorn. Ställ sedan iPodens klocka.",
   "needsIpod": "Anslut iPoden för att lägga dem åt sidan."
  },
  "agent": {
   "waiting": "Väntar på en iPod",
   "sending": "Skickar uppspelningar till Last.fm …",
   "sent": "{n, plural, one {Skickade # uppspelning, {when}} other {Skickade # uppspelningar, {when}}}",
   "nothing": "Inget nytt att skicka, {when}",
   "allSent": "Inga nya uppspelningar: allt är redan skickat (kontrollerat {when})",
   "when": "{day, select, today {i dag kl. {time}} yesterday {i går kl. {time}} other {{date} kl. {time}}}",
   "notSignedIn": "Logga in på Last.fm i RockWheel",
   "signInAgain": "Last.fm ber dig logga in igen",
   "network": "Når inte Last.fm: försöker igen senare",
   "dailyLimit": "Last.fm:s dagliga gräns är nådd: resten går i morgon",
   "noApi": "Den här versionen kan inte skicka till Last.fm",
   "failed": "Skickandet lyckades inte: se RockWheel",
   "sendNow": "Skicka nu",
   "open": "Öppna RockWheel …",
   "atLogin": "Starta vid inloggning",
   "quit": "Avsluta",
   "notifySent": "{n, plural, one {Skickade # uppspelning till Last.fm} other {Skickade # uppspelningar till Last.fm}}",
   "notifySignIn": "Last.fm ber dig logga in igen: öppna RockWheel",
   "notifyAllSent": "Inga nya uppspelningar: allt är redan skickat till Last.fm",
   "busy": "RockWheel arbetar med iPoden: försök igen om en minut",
   "noIpod": "Ingen iPod med RockWheel är ansluten",
   "unreadable": "iPodens logg gick inte att läsa: försök igen om en stund",
   "notAllowed": "macOS låter inte RockWheel Last.fm läsa iPoden: tillåt det i Systeminställningar › Integritet och säkerhet › Filer och mappar › RockWheel Last.fm › Flyttbara volymer",
   "notAllowedOld": "macOS låter inte RockWheel Last.fm läsa iPoden: tillåt det i Systeminställningar › Säkerhet och integritet › Integritet › Filer och mappar › RockWheel Last.fm › Flyttbara volymer"
  }
 },
 "listenbrainz": {
  "send": "Skicka mina uppspelningar till ListenBrainz",
  "text": {
   "mac": "När du ansluter en iPod med RockWheel går låtarna den har spelat till ditt ListenBrainz-konto. Så länge det är på visar RockWheel en symbol i menyraden.",
   "windows": "När du ansluter en iPod med RockWheel går låtarna den har spelat till ditt ListenBrainz-konto. Så länge det är på visar RockWheel en ikon i meddelandefältet.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Kontrollerar …",
  "cancel": "Avbryt",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Inloggningen lyckades inte: {error}",
  "failed": "Skickandet lyckades inte: {error}",
  "signedIn": "Inloggad som {name}",
  "signedInAt": "Inloggad som {name} ({by})",
  "signOut": "Logga ut från ListenBrainz",
  "sendNow": "Skicka nu",
  "sending": "Skickar uppspelningar till ListenBrainz …",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "RockWheel-appen {version} har kommit",
  "button": "Uppdatera",
  "downloading": "Hämtar uppdateringen … {pct} %",
  "installing": "Installerar uppdateringen …",
  "failed": "Uppdateringen installerades inte. RockWheel är som förut.",
  "busy": "Gör klart det som pågår och tryck sedan på Uppdatera.",
  "moveFirst": "Flytta först RockWheel till mappen Program: där den ligger nu kan den inte uppdatera sig själv."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Appversion {version}",
  "line": "{version} · {system}",
  "licence": "Fri programvara: du får dela och ändra den enligt GNU General Public License, version 3 eller senare. Källkoden omfattas av GPL version 2 eller senare; appen är byggd med Tauris fönsterbibliotek, som omfattas av Apache License 2.0, så appen som helhet omfattas av version 3 eller senare.",
  "network": "När den öppnas frågar den GitHub efter den senaste RockWheel-versionen och den nyaste versionen av den här appen. Den hämtar bara den versionens filer, och en ny version av appen när du väljer Uppdatera. RockWheel skickar inte själv något om dig, den här datorn eller din iPod. När du väljer ”Skicka loggar” sparar den iPodens loggar som en zip i Hämtade filer och öppnar ett e-postmeddelande eller ett ärende på GitHub med din anteckning, iPodens modell, versionerna av RockWheel på iPoden och av den här appen och den här datorns operativsystem. Du skickar det själv. Med ”Skicka mina uppspelningar till Last.fm” på går låtarna din iPod har spelat till ditt Last.fm-konto.",
  "close": "Stäng"
 },
 "system": {
  "prompt_check": "RockWheel vill läsa din iPods skiva för att se vilken programvara den startar.",
  "prompt_install": "RockWheel vill kontrollera din iPods skiva och förbereda den för att starta RockWheel.",
  "prompt_prepare": "RockWheel vill förbereda din iPods skiva för att starta RockWheel.",
  "prompt_convert": "RockWheel vill radera iPodens skiva, formatera den för Windows och förbereda den för att starta RockWheel.",
  "prompt_admin_read": "RockWheel vill läsa din iPods skiva direkt.",
  "prompt_admin_prepare": "RockWheel vill förbereda din iPods skiva för att starta RockWheel.",
  "prompt_admin_convert": "RockWheel vill radera iPodens skiva och formatera den för Windows.",
  "picker_title": "Välj en versionsmapp för RockWheel eller en byggmapp med rockbox.zip",
  "aside_title": "Byta namn på mappen .rockbox?",
  "aside_text": "Mappen .rockbox på den här iPoden hör inte till RockWheel. Den får namnet .rockbox-old- följt av dagens datum och ligger kvar på iPoden. Dess inställningar och databas följer inte med till RockWheel.",
  "aside_rename": "Byt namn och installera",
  "aside_cancel": "Avbryt",
  "plist_apple_events": "RockWheel läser dina spellistmappar från Musik för att visa dem på din iPod.",
  "plist_removable_volumes": "RockWheel läser vilken version av dess programvara som finns på din iPod.",
  "menu_about": "Om RockWheel",
  "menu_services": "Tjänster",
  "menu_hide": "Göm RockWheel",
  "menu_hide_others": "Göm övriga",
  "menu_show_all": "Visa alla",
  "menu_quit": "Avsluta RockWheel",
  "menu_file": "Arkiv",
  "menu_close_window": "Stäng fönster",
  "menu_edit": "Redigera",
  "menu_undo": "Ångra",
  "menu_redo": "Gör om",
  "menu_cut": "Klipp ut",
  "menu_copy": "Kopiera",
  "menu_paste": "Klistra in",
  "menu_select_all": "Markera allt",
  "menu_view": "Innehåll",
  "menu_fullscreen": "Använd helskärm",
  "menu_window": "Fönster",
  "menu_minimize": "Minimera",
  "menu_zoom": "Zooma",
  "menu_help": "Hjälp",
  "menu_send_logs": "Skicka iPod-loggar …",
  "prompt_remove": "RockWheel vill ta bort sin startladdare från din iPods skiva."
 },
 "eject": {
  "button": "Mata ut iPod",
  "label": "Mata ut iPoden",
  "ejecting": {
   "mac": "Matar ut…",
   "windows": "Tar bort säkert…"
  },
  "head": {
   "mac": "iPoden har matats ut",
   "windows": "iPoden har tagits bort säkert"
  },
  "text": "Du kan koppla från den nu. RockWheel uppdaterar sitt bibliotek när den startar, medan förloppsindikatorn går.",
  "textPlain": "Du kan koppla från den nu.",
  "busy": {
   "mac": "{pid, select, none {{by} använder iPoden, så den matades inte ut. Avsluta programmet, eller vänta en stund, och försök igen.} other {{by} (PID {pid}) använder iPoden, så den matades inte ut. Avsluta programmet, eller vänta en stund, och försök igen.}}",
   "windows": "{pid, select, none {{by} använder iPoden, så den togs inte bort säkert. Avsluta programmet, eller vänta en stund, och försök igen.} other {{by} (PID {pid}) använder iPoden, så den togs inte bort säkert. Avsluta programmet, eller vänta en stund, och försök igen.}}"
  },
  "busyUnknown": {
   "mac": "Något använder iPoden, så den matades inte ut. Stäng alla fönster på iPoden, vänta en stund och försök igen.",
   "windows": "Något använder iPoden, så den togs inte bort säkert. Stäng alla fönster på iPoden, vänta en stund och försök igen."
  },
  "failed": {
   "mac": "iPoden kunde inte matas ut: {error}",
   "windows": "iPoden kunde inte tas bort säkert: {error}"
  }
 },
 "digitGroup": "1 234 12 345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel behöver Windows-formatet (FAT32). Bytet raderar allt på iPoden; när RockWheel är installerat tar en synkronisering med iTunes tillbaka din musik.",
  "linux": "RockWheel behöver Windows-formatet (FAT32). Bytet raderar allt på iPoden; när RockWheel är installerat tar en synkronisering med Finder på en Mac eller iTunes på en pc tillbaka din musik."
 },
 "misplacedHead": "Den här iPodens musikvolym ligger inte där iPod classic behöver den",
 "misplacedText": "RockWheel startar bara från platsen där Apple lägger volymen. Att formatera den igen där raderar allt på iPoden.",
 "diskModeHead": "Starta först iPoden i Apples skivläge",
 "diskModeText": "Stäng av iPoden (håll ned Play). Slå på den och håll genast ned mittknappen och Play tills skärmen för skivläget visas. Anslut den sedan.",
 "unfinishedHead": "iPodens byte till Windows-formatet blev inte klart",
 "unfinishedText": "RockWheel kan göra det igen; det raderar iPoden. Formatera den inte i Windows.",
 "versionAsk": {
  "head": "RockWheel kunde inte läsa vilken Apple-programvara den här iPoden har",
  "text": "Öppna Inställningar › Om på iPoden. Raden Version måste visa {needs}.",
  "yes": "Det står {needs}"
 },
 "bootloaderReplace": "RockWheels startladdare ersätter Rockbox: den startar tyst, och Hold startar Apples programvara.",
 "bootloaderReplaceLater": "Rockbox startladdare, om iPoden har den, ligger kvar tills du väljer Installera om startladdaren… när filerna har kopierats. RockWheels startar tyst, och Hold startar Apples programvara.",
 "reinstall": {
  "button": "Installera om startladdaren…"
 },
 "remove": {
  "button": "Ta bort RockWheel…",
  "head": "Ta bort RockWheel från den här iPoden?",
  "text": {
   "mac": "iPoden startar Apples programvara igen. Din musik finns kvar. RockWheels mapp finns också kvar: radera den i Finder om du vill.",
   "windows": "iPoden startar Apples programvara igen. Din musik finns kvar. RockWheels mapp finns också kvar: radera den i Utforskaren om du vill.",
   "linux": "iPoden startar Apples programvara igen. Din musik finns kvar. RockWheels mapp finns också kvar: radera den i din filhanterare om du vill."
  },
  "go": "Ta bort",
  "done": "RockWheel är borttaget",
  "doneText": "Från och med nu startar iPoden Apples programvara. Din musik finns kvar på den."
 },
 "dfu": {
  "head": "Sätt iPoden i dess uppdateringsläge",
  "why": "RockWheels startladdare hamnar i iPodens eget minne, bredvid Apples programvara.",
  "whyRemove": "RockWheels startladdare tas ut ur iPodens eget minne, och Apples programvara startar som förut.",
  "steps": [
   "Låt iPoden vara ansluten.",
   "Slå på Hold-reglaget och sedan av igen.",
   "Håll ned Menu och mittknappen. Efter cirka 6 sekunder startar iPoden om.",
   "Fortsätt hålla i cirka 8 sekunder till, tills skärmen förblir svart. Släpp sedan."
  ],
  "waiting": "Väntar på iPoden i uppdateringsläge …",
  "release": "Släpp knapparna.",
  "sending": "Skickar RockWheels startladdare",
  "sendingRemove": "Tar bort RockWheels startladdare",
  "listen": "Du hör ett kort, högt pip, sedan två pip, lågt och högt, och iPoden startar om.",
  "restarting": "iPoden startar om",
  "done": "RockWheels startladdare är installerad",
  "linuxAsk": "Systemet ber om ditt lösenord en gång, så att RockWheel kan använda iPodens uppdateringsläge tills den här datorn startar om.",
  "refused": "iPoden tog inte emot startladdaren och startar som förut. Hörde du en låg ton eller två?",
  "oneTone": "En ton",
  "twoTones": "Två toner",
  "refusedOne": "Ingenting ändrades. Håll ned Menu och mittknappen tills iPoden startar om, och försök sedan igen.",
  "refusedTwo": "Det finns ingen plats för den i iPodens minne. Skicka loggarna; ingenting ändrades.",
  "outcomes": {
   "taken_over": {
    "mac": "Din Mac tog över iPoden först. En stund efter att en iPod går in i uppdateringsläge läser macOS in Apples återställning i den, och då kan RockWheel inte använda den. Ingenting ändrades. Håll ned Menu och mittknappen tills iPoden startar om, och försök sedan igen.",
    "windows": "Din pc tog över iPoden först. En stund efter att en iPod går in i uppdateringsläge läser Windows in Apples återställning i den, och då kan RockWheel inte använda den. Ingenting ändrades. Håll ned Menu och mittknappen tills iPoden startar om, och försök sedan igen."
   },
   "not_sent": "Startladdaren nådde inte iPoden. Ingenting ändrades. Håll ned Menu och mittknappen tills iPoden startar om, och försök sedan igen.",
   "damaged": "iPodens startminne kan vara skadat. Återställ den i Finder eller iTunes: det raderar den. Din musik kommer tillbaka med en synkronisering.",
   "no_return": "iPoden har inte kommit tillbaka. Visar skärmen RockWheel är startladdaren installerad: välj Synkronisera på den, eller ställ Inställningar › Anslutningar › USB på Synkronisera.",
   "no_device": "iPoden visade sig inte i uppdateringsläge. Försök med stegen igen.",
   "driver_missing": "Windows har ingen drivrutin för iPodens uppdateringsläge. Installera iTunes från Apples webbplats och försök sedan igen.",
   "permission": "RockWheel fick inte använda iPodens uppdateringsläge.",
   "several_devices": "Fler än en enhet är i uppdateringsläge. Låt bara den här iPoden vara ansluten och försök sedan igen.",
   "other_ipod": "En annan iPod var ansluten, så ingenting skickades. Låt bara den här iPoden vara ansluten och försök sedan igen.",
   "wrong_image": "De här filernas startladdare är inte en som det här RockWheel skickar. Ingenting ändrades."
  }
 }
});
