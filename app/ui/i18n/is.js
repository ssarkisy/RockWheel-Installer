// RockWheel's window in is: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("is", {
 "checkButton": "Athuga iPod",
 "checking": "Athuga…",
 "fromFolder": "Setja upp úr möppu…",
 "footChecks": "Leitar að nýjum útgáfum þegar það er opnað",
 "about": "Um",
 "sendLogs": "Senda atvikaskrár…",
 "showIn": {
  "mac": "Sýna í Finder",
  "windows": "Sýna í Skráarkönnuði",
  "linux": "Sýna í möppu"
 },
 "download": "{mb} MB niðurhal",
 "searching": "Leita að iPodnum…",
 "connectHead": "Tengdu iPodinn",
 "connectText": {
  "mac": "Tengdu hann með snúrunni. Með upprunalega fastbúnaðinum ætti hann að birtast í Finder; ef ekki, kveiktu þá fyrst á notkun hans sem disks í Finder.",
  "windows": "Tengdu hann með snúrunni. Með upprunalega fastbúnaðinum ætti hann að birtast í Skráarkönnuði; ef ekki, kveiktu þá fyrst á „Leyfa notkun sem disk“ fyrir hann í iTunes.",
  "linux": "Tengdu hann með snúrunni. Með upprunalega fastbúnaðinum ætti hann að birtast í skráastjóranum; ef ekki, kveiktu þá fyrst á notkun hans sem disks í Finder á Mac eða iTunes á PC."
 },
 "moreHead": "Fleiri en einn iPod er tengdur",
 "moreText": "{n, plural, one {# iPod er tengdur. Hafðu aðeins þann tengdan sem þú setur upp á.} other {# iPod eru tengdir. Hafðu aðeins þann tengdan sem þú setur upp á.}}",
 "macHead": {
  "mac": "Þessi iPod er sniðinn fyrir Mac",
  "windows": "Þessi iPod er ekki sniðinn fyrir Windows"
 },
 "macText": {
  "mac": "RockWheel þarf Windows-snið (FAT32). Skiptin eyða öllu á iPodinum; þegar RockWheel er uppsett færir samstilling við Finder þér tónlistina aftur.",
  "windows": "RockWheel þarf Windows-snið (FAT32). Endurheimtu iPodinn í iTunes á þessari tölvu: þá fær hann FAT32 og öllu er eytt af honum. Samstilltu hann fyrst og settu svo upp RockWheel.",
  "linux": "RockWheel þarf Windows-sniðið (FAT32) og á Linux getur þetta forrit ekki enn breytt sniðinu. Endurheimtu iPodinn í iTunes á Windows-tölvu (það forsníður hann sem FAT32 og eyðir honum), eða breyttu sniðinu með RockWheel á Mac. Settu síðan upp RockWheel."
 },
 "eraseHint": "Engu er eytt fyrr en þú skrifar ERASE á næsta skjá.",
 "erase": {
  "head": "Eyða þessum iPod fyrir RockWheel?",
  "text": "{name, select, none {Að skipta iPodinum yfir í Windows-snið (FAT32) eyðir öllu á honum: tónlist, myndum, hlaðvörpum og öllum skrám sem þú geymir á honum.} other {Að skipta „{name}“ yfir í Windows-snið (FAT32) eyðir öllu á honum: tónlist, myndum, hlaðvörpum og öllum skrám sem þú geymir á honum.}}",
  "steps": {
   "mac": [
    "Samstilltu hann fyrst við Finder: aðeins þannig komast spilanir og einkunnir frá síðustu samstillingu á Mac-tölvuna.",
    "Þegar RockWheel er uppsett skaltu samstilla hann aftur: tónlistin kemur aftur af Mac-tölvunni. Myndir og skrár sem eru bara á iPodinum koma ekki aftur."
   ],
   "windows": [
    "Samstilltu hann fyrst við iTunes: spilanir og einkunnir frá síðustu samstillingu berast PC-tölvunni aðeins þannig.",
    "Þegar RockWheel er uppsett skaltu samstilla hann aftur: tónlistin þín kemur til baka frá PC-tölvunni. Myndir og skrár sem eru aðeins á iPodinum koma ekki."
   ],
   "linux": [
    "Samstilltu hann fyrst við Finder eða iTunes, á tölvunni sem hann samstillist við: spilanir og einkunnir frá síðustu samstillingu berast þeirri tölvu aðeins þannig.",
    "Þegar RockWheel er uppsett skaltu samstilla hann þar aftur: tónlistin þín kemur til baka. Myndir og skrár sem eru aðeins á iPodinum koma ekki."
   ]
  },
  "stays": "{model, select, photo {Hugbúnaður Apple verður áfram á iPod photo, við hlið RockWheel.} classic {Hugbúnaður Apple verður áfram á iPod classic, við hlið RockWheel.} other {Hugbúnaður Apple verður áfram á iPod Video, við hlið RockWheel.}}",
  "label": "Skrifaðu ERASE til að staðfesta",
  "note": {
   "mac": "macOS biður um lykilorðið þitt áður en nokkru er eytt. Hafðu iPodinn tengdan þar til RockWheel segir að það sé búið.",
   "windows": "Windows biður um leyfi áður en nokkru er eytt. Hafðu iPodinn tengdan þar til RockWheel segir að það sé búið.",
   "linux": "Kerfið biður um lykilorðið þitt áður en nokkru er eytt. Hafðu iPodinn tengdan þar til RockWheel segir að það sé búið."
  },
  "cancel": "Hætta við",
  "button": "Eyða og setja upp"
 },
 "noVolumeHead": "Tónlistardrif iPodsins vantar",
 "noVolumeText": {
  "mac": "Mac-tölvan sér iPodinn en hefur ekki tengt tónlistardrifið hans. Bíddu aðeins, eða aftengdu hann og tengdu aftur. Ef hann birtist samt ekki, til dæmis eftir eyðingu sem kláraðist ekki, skaltu endurheimta iPodinn í Finder: veldu hann og smelltu á Endurheimta iPod.",
  "windows": "Windows sér iPodinn en hefur ekki gefið honum drifbókstaf. Kannski er hann sniðinn fyrir Mac: „Athuga iPod“ segir til um það.",
  "linux": "Linux sér iPodinn en hefur ekki tengt tónlistardrif hans. Opnaðu iPodinn í skráastjóranum, eða aftengdu hann og tengdu aftur."
 },
 "cantReadText": {
  "mac": "RockWheel fékk ekki leyfi til að lesa iPodinn. Leyfðu það í Kerfisstillingar › Persónuvernd og öryggi › Skrár og möppur › Útskiptanleg drif.",
  "windows": "RockWheel gat ekki lesið drif iPodsins.",
  "linux": "RockWheel gat ekki lesið drif iPodsins."
 },
 "classicRemountText": {
  "mac": "Tónlistardrif iPodsins er tengt þannig að RockWheel getur ekki notað það. RockWheel tengir það aftur þegar þú byrjar.",
  "windows": "Tónlistardrif iPodsins er tengt þannig að RockWheel getur ekki notað það. RockWheel tengir það aftur þegar þú byrjar.",
  "linux": "Tónlistardrif iPodsins er tengt þannig að RockWheel getur ekki notað það. RockWheel tengir það aftur þegar þú byrjar; Linux gæti beðið um lykilorðið þitt."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} laus}}",
 "gb": "{n} GB",
 "noDevice": "Enginn iPod",
 "onYourIpod": "Á iPodnum",
 "latest": "Nýjust",
 "available": "Í boði",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Aðeins upprunalegur fastbúnaður",
 "kindDev": "Þróunarútgáfa",
 "kindUnfinished": "Uppfærslu ekki lokið",
 "kindOther": "Fastbúnaður fyrir annan spilara ({target})",
 "noRockWheel": "Ekkert",
 "versionUnknown": "Óþekkt",
 "latestUnknown": "—",
 "latestOffline": "Tókst ekki að athuga",
 "latestChecking": "Athuga…",
 "noRelease": {
  "offline": "Þessi tölva er ekki tengd við netið, svo ekki er hægt að sækja RockWheel. Athugaðu nettenginguna og reyndu aftur.",
  "unreachable": "Ekki náðist í GitHub, svo ekki er hægt að sækja RockWheel. Athugaðu nettenginguna og reyndu aftur.",
  "answered": "GitHub svaraði með villu (HTTP {status}), svo ekki er hægt að sækja RockWheel. Reyndu aftur síðar."
 },
 "offers": {
  "install": "Hægt er að setja upp RockWheel {to}. Tónlistin þín verður áfram á iPodnum, og upprunalegi fastbúnaðurinn líka.",
  "rockbox": "Rockbox. Stillingar þess yrðu geymdar í möppu sem heitir .rockbox-old.",
  "update": "Uppfærsla {from} → {to} í boði. Stillingar, safn og spilunartölur þínar haldast óbreyttar.",
  "up_to_date": "iPodinn er með nýjustu útgáfuna, {version}.",
  "newer": "{version} er nýrri en nýjasta útgáfan, {latest}.",
  "development_build": "Þróunarútgáfa: henni er ekki boðin nein útgáfa af sjálfu sér.",
  "unknown_version": "RockWheel, en ekki er hægt að lesa útgáfuna.",
  "no_release": "",
  "not_supported": "Þessi iPod er ekki studdur: RockWheel keyrir á iPod Video (5. og 5,5. kynslóð) og iPod photo.",
  "no_build": "Nýjasta útgáfan, {version}, er ekki með RockWheel fyrir þennan iPod.",
  "finish": "Uppfærslunni í {to} lauk ekki. Þangað til ræsir iPodinn fyrri útgáfu sína."
 },
 "go": {
  "install": "Setja upp RockWheel {to}",
  "update": "Uppfæra í {to}",
  "reinstall": "Setja {version} upp aftur",
  "finish": "Ljúka uppfærslu í {to}",
  "erase": "Eyða og setja upp RockWheel…",
  "remount": "Tengja aftur og halda áfram"
 },
 "passwordNote": {
  "mac": "macOS biður um aðgangsorðið þitt til að lesa disk iPodsins. „Athuga iPod“ skrifar ekkert.",
  "windows": "Windows biður um leyfi til að lesa disk iPodsins. „Athuga iPod“ skrifar ekkert.",
  "linux": "Kerfið biður um lykilorðið þitt til að opna disk iPodsins. „Athuga iPod“ skrifar ekkert."
 },
 "goNote": {
  "mac": "macOS biður einu sinni um aðgangsorðið þitt, til að athuga disk iPodsins.",
  "windows": "Windows biður einu sinni um leyfi, til að athuga disk iPodsins.",
  "linux": "Kerfið biður um lykilorðið þitt til að opna disk iPodsins."
 },
 "cancelledNote": {
  "mac": "Hætt við. Engu var breytt.",
  "windows": "Hætt við. Engu var breytt.",
  "linux": "Hætt við. Engu var breytt. Ef þú hefur ekki enn sett lykilorð fyrir þennan aðgang, eins og á nýjum Steam Deck, opnaðu Konsole og sláðu inn passwd."
 },
 "resultHead": "Niðurstöður athugunar",
 "resultRaw": "Öll skýrslan",
 "cancelled": {
  "mac": "Hætt var við athugunina. Ekkert var lesið.",
  "windows": "Hætt var við athugunina. Ekkert var lesið.",
  "linux": "Hætt var við athugunina. Ekkert var lesið. Ef þú hefur ekki enn sett lykilorð fyrir þennan aðgang, eins og á nýjum Steam Deck, opnaðu Konsole og sláðu inn passwd."
 },
 "failed": "Athugun mistókst: {error}",
 "rows": {
  "model": "Gerð",
  "format": "Snið",
  "bootloader": "Ræsiforrit",
  "partition": "Disksneið fastbúnaðar",
  "sector": "Stærð geira",
  "osos": "Aðalmynd fastbúnaðar",
  "next": "Næsta mynd",
  "gap": "Pláss á eftir ræsiforriti",
  "maxBoot": "Stærsta ræsiforrit sem passar",
  "method": "Lesið með",
  "patcherError": "ipodpatcher",
  "directError": "Bein lesning",
  "refused": "Hafnað"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Annar iPod (gerð {number})",
 "formatWin": "Windows (FAT32), „winpod“",
 "formatMac": "Mac (HFS+), „macpod“",
 "bootloaderYes": "{name, select, none {Uppsett, {n, plural, one {# bæti} other {# bæti}}} other {Uppsett, {n, plural, one {# bæti} other {# bæti}} ({name})}}",
 "bootloaderNo": "Ekki uppsett",
 "bootloaderUnknown": "Óþekkt: ekki tókst að lesa diskinn",
 "bytes": "{n, plural, one {# bæti} other {# bæti}}",
 "osos": "við {offset}, lengd {length}, ræsiforrit við +{entry}",
 "methods": {
  "authopen": "authopen í macOS",
  "direct": "bein lesning",
  "helper": "hjálparforritið",
  "classic": "eigin skrár iPodsins"
 },
 "run": {
  "headUpdate": "Uppfæri í {version}",
  "headFinish": "Lýk uppfærslu í {version}",
  "headFolder": "Set upp úr möppu",
  "sub": "Hafðu iPodinn tengdan.",
  "files": {
   "now": "Sæki {version}",
   "nowFolder": "Athuga skrárnar",
   "done": "Sótt og athugað",
   "doneFolder": "Skrár athugaðar"
  },
  "ipod": {
   "now": "Athuga iPodinn",
   "nowNote": {
    "mac": "macOS biður um aðgangsorðið þitt",
    "windows": "Windows biður um leyfi",
    "linux": "Kerfið biður um lykilorðið þitt"
   },
   "done": "iPod athugaður",
   "doneNote": "{model, select, photo {iPod photo, tilbúinn fyrir uppfærsluna} classic {iPod classic, tilbúinn fyrir uppfærsluna} other {iPod Video, tilbúinn fyrir uppfærsluna}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, tilbúinn fyrir RockWheel} classic {iPod classic, tilbúinn fyrir RockWheel} other {iPod Video, tilbúinn fyrir RockWheel}}"
  },
  "erase": {
   "now": "Verið er að eyða iPodinum og forsníða hann fyrir Windows",
   "nowNote": "Ekki aftengja iPodinn",
   "done": "Eytt og forsniðið fyrir Windows",
   "checked": "{model, select, photo {iPod photo, forsniðinn fyrir Mac} classic {iPod classic, tilbúinn til forsníðingar} other {iPod Video, forsniðinn fyrir Mac}}"
  },
  "prepare": {
   "now": "Undirbý iPodinn til að ræsa RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows biður aftur um leyfi"
   },
   "done": "iPodinn er tilbúinn til að ræsa RockWheel",
   "doneNote": "Eigin fastbúnaður iPodsins verður líka áfram"
  },
  "copy": "Afrita RockWheel {version}",
  "check": "Athuga afritið",
  "eject": {
   "mac": "Aftengi",
   "windows": "Fjarlægi á öruggan hátt"
  },
  "filesOf": "{total, plural, one {{done} af # skrá} other {{done} af # skrám}}",
  "mbOf": "{done} af {total} MB",
  "stop": "Stöðva",
  "stopping": "Stöðvast eftir þessa skrá…"
 },
 "done": {
  "head": "RockWheel {version} er á iPodnum",
  "ejected": {
   "mac": "iPodinn hefur verið aftengdur.",
   "windows": "iPodinn hefur verið fjarlægður á öruggan hátt."
  },
  "next": "Taktu iPodinn úr sambandi. Hann endurræsir sig sjálfur í {version}.",
  "firstSteps": {
   "mac": [
    "Taktu iPodinn úr sambandi. Ef hann endurræsir sig ekki sjálfur skaltu halda Menu og miðjuhnappnum inni þar til hann gerir það.",
    "Tengdu hann aftur. Hann birtist í Finder sem iPod: samstilltu tónlistina þína þaðan. Ekki velja Endurheimta í Finder: það eyðir öllu af iPodnum og fjarlægir RockWheel.",
    "Taktu hann úr sambandi. Safnið hleðst inn á meðan framvindustikan gengur."
   ],
   "windows": [
    "Taktu iPodinn úr sambandi. Ef hann endurræsir sig ekki sjálfur skaltu halda Menu og miðjuhnappnum inni þar til hann gerir það.",
    "Tengdu hann aftur. Hann birtist í iTunes sem iPod: samstilltu tónlistina þína þaðan. Ekki velja Endurheimta í iTunes: það eyðir öllu af iPodnum og fjarlægir RockWheel.",
    "Taktu hann úr sambandi. Safnið hleðst inn á meðan framvindustikan gengur."
   ],
   "linux": [
    "Taktu iPodinn úr sambandi. Ef hann endurræsir sig ekki sjálfur skaltu halda Menu og miðjuhnappnum inni þar til hann gerir það.",
    "Tengdu hann aftur. Samstilltu tónlistina með Finder á Mac eða iTunes á PC, eða afritaðu lög á hann í skráastjóranum: iPodinn bætir þeim í safnið sitt. Ekki endurheimta hann: það eyðir öllu af iPodnum og fjarlægir RockWheel.",
    "Taktu hann úr sambandi. Safnið hleðst inn á meðan framvindustikan gengur."
   ]
  },
  "convertedStep": "Tengdu hann aftur. Hann birtist í Finder sem iPod: samstilltu hann þar og tónlistin kemur aftur af Mac-tölvunni. Ekki velja Endurheimta í Finder: það eyðir öllu af iPodnum og fjarlægir RockWheel.",
  "firstNote": "{model, select, photo {Til að ræsa upprunalega fastbúnaðinn í staðinn, kveiktu á Hold-rofanum á meðan hann ræsist.} classic {Til að ræsa hugbúnað Apple í staðinn, kveiktu á Hold-rofanum á meðan hann ræsist.} other {Til að ræsa upprunalega fastbúnaðinn í staðinn, til dæmis fyrir myndskeið, kveiktu á Hold-rofanum á meðan hann ræsist.}}",
  "rewritten": "{n, plural, one {# skrá var skrifuð tvisvar: fyrsta afritið las ekki eins til baka.} other {# skrár voru skrifaðar tvisvar: fyrsta afritið las ekki eins til baka.}}",
  "gamesMissing": "Þessar skrár eru ekki með aukaleikjunum, svo leikjunum var haldið eins og þeir voru.",
  "button": "Lokið",
  "classicNote": {
   "mac": "Ekki velja Uppfæra eða Endurheimta í Finder: uppfærsla fjarlægir ræsiforrit RockWheel, og endurheimt eyðir iPodinum.",
   "windows": "Ekki velja Uppfæra eða Endurheimta í iTunes: uppfærsla fjarlægir ræsiforrit RockWheel, og endurheimt eyðir iPodinum.",
   "linux": "Ekki velja Uppfæra eða Endurheimta í Finder eða iTunes: uppfærsla fjarlægir ræsiforrit RockWheel, og endurheimt eyðir iPodinum."
  },
  "bootloaderOffered": "Ræsiforrit þessa iPods er kannski ekki enn ræsiforrit RockWheel: „Setja ræsiforrit upp aftur…“ setur það inn í gegnum uppfærsluham iPodsins.",
  "bootloaderIfApple": "Taktu iPodinn úr sambandi. Skrár hans eru uppfærðar. Ef hann ræsir síðan hugbúnað Apple setur „Setja ræsiforrit upp aftur…“ ræsiforrit RockWheel inn.",
  "rockboxBootloaderStays": "Taktu iPodinn úr sambandi. Skrár hans eru uppfærðar, og ræsiforrit Rockbox ræsir þær ef það er þar. „Setja ræsiforrit upp aftur…“ setur ræsiforrit RockWheel í stað þess, og það fer líka inn ef hugbúnaður Apple ræsist í staðinn.",
  "descriptionUnread": {
   "mac": "Finder mun sýna þennan iPod sem 120 GB gerð: RockWheel gat ekki lesið í þetta sinn hvernig iPodinn lýsir sér. Til að laga það skaltu tengja hann aftur í diskham Apple og opna RockWheel.",
   "windows": "iTunes mun sýna þennan iPod sem 120 GB gerð: RockWheel gat ekki lesið í þetta sinn hvernig iPodinn lýsir sér. Til að laga það skaltu tengja hann aftur í diskham Apple, opna RockWheel og leyfa það þegar Windows spyr.",
   "linux": "Finder og iTunes munu sýna þennan iPod sem 120 GB gerð: RockWheel gat ekki lesið í þetta sinn hvernig iPodinn lýsir sér. Til að laga það skaltu tengja hann aftur í diskham Apple, opna RockWheel og slá inn lykilorðið þitt þegar beðið er um það."
  },
  "descriptionUnsaved": {
   "mac": "Finder mun sýna þennan iPod sem 120 GB gerð: RockWheel gat ekki vistað hvernig iPodinn lýsir sér.",
   "windows": "iTunes mun sýna þennan iPod sem 120 GB gerð: RockWheel gat ekki vistað hvernig iPodinn lýsir sér.",
   "linux": "Finder og iTunes munu sýna þennan iPod sem 120 GB gerð: RockWheel gat ekki vistað hvernig iPodinn lýsir sér."
  }
 },
 "errors": {
  "no_room": {
   "head": "iPodinn þarf {short_mb} MB meira laust pláss",
   "text": {
    "mac": "Losaðu um pláss (fjarlægðu nokkur albúm í Finder) og reyndu aftur. Engu var breytt á iPodnum.",
    "windows": "Losaðu um pláss (fjarlægðu nokkur albúm í iTunes) og reyndu aftur. Engu var breytt á iPodnum.",
    "linux": "Losaðu um pláss (fjarlægðu einhverja tónlist af iPodnum) og reyndu aftur. Engu var breytt á iPodnum."
   }
  },
  "download": {
   "head": "Ekki tókst að sækja RockWheel",
   "text": "Athugaðu nettenginguna og ýttu á Halda áfram."
  },
  "damaged": {
   "head": "Niðurhalið er skemmt",
   "text": "Gátsummurnar passa ekki, svo ekkert var afritað. Reyndu aftur síðar."
  },
  "unknown_bootloader": {
   "head": "Ræsiforritið er ekki það sem búist var við",
   "text": "Ræsiforrit útgáfunnar er ekki eitt af þeim sem þetta forrit þekkir. Ekkert var afritað."
  },
  "missing": {
   "head": "Þessi mappa er ekki með RockWheel fyrir þennan iPod",
   "text": "Veldu útgáfumöppu RockWheel, eða smíðamöppu með rockbox.zip."
  },
  "no_build": {
   "head": "Þessi útgáfa er ekki með RockWheel fyrir þennan iPod",
   "text": "Settu upp úr möppu með RockWheel fyrir þennan iPod, eða bíddu eftir útgáfu sem er með það. Engu var breytt."
  },
  "archive": {
   "head": "Ekki er hægt að lesa skrárnar",
   "text": "Safnskrá fastbúnaðarins er skemmd eða er ekki RockWheel fyrir þennan iPod. Ekkert var afritað."
  },
  "files": {
   "head": "Ekki er hægt að lesa skrárnar",
   "text": "Afritaðu skýrsluna til að tilkynna vandann."
  },
  "no_ipod": {
   "head": "iPodinn er ekki tengdur",
   "text": "Tengdu hann og ýttu á Halda áfram."
  },
  "no_volume": {
   "head": "Tónlistardrif iPodsins vantar",
   "text": "Bíddu aðeins, eða aftengdu iPodinn og tengdu hann aftur, og ýttu svo á Halda áfram."
  },
  "more_than_one": {
   "head": "Fleiri en einn iPod er tengdur",
   "text": "Hafðu aðeins þann tengdan sem þú setur upp á."
  },
  "mac_formatted": {
   "head": {
    "mac": "Þessi iPod er sniðinn fyrir Mac",
    "windows": "Þessi iPod er ekki sniðinn fyrir Windows"
   },
   "text": {
    "mac": "RockWheel þarf Windows-snið (FAT32). Farðu til baka og veldu Eyða og setja upp RockWheel… til að breyta því. Engu var breytt.",
    "windows": "RockWheel þarf Windows-snið (FAT32). Endurheimtu iPodinn í iTunes á þessari tölvu: þá fær hann FAT32 og öllu er eytt af honum. Engu var breytt.",
    "linux": "RockWheel þarf Windows-sniðið (FAT32) og á Linux getur þetta forrit ekki enn breytt sniðinu. Endurheimtu iPodinn í iTunes á Windows-tölvu, eða breyttu sniðinu með RockWheel á Mac. Engu var breytt."
   }
  },
  "erase_failed": {
   "head": "Ekki tókst að eyða iPodinum",
   "text": "Nýja sniðið festist ekki: iPodinn er eins og hann var, forsniðinn fyrir Mac, með tónlistinni þinni. Tengdu hann aftur og reyndu aftur."
  },
  "erase_half": {
   "head": "iPodinum var eytt til hálfs",
   "text": "Diskurinn hans er nú með hvorugt sniðið heilt. Endurheimtu hann í Finder: veldu iPodinn og smelltu á Endurheimta iPod, þá fær hann hugbúnað Apple og Mac-snið aftur. Keyrðu svo RockWheel aftur. Ef Finder sér ekki iPodinn skaltu fyrst setja hann í diskham: haltu Menu og Select inni þar til hann endurræsist, svo Select og Play."
  },
  "format_failed": {
   "head": "Ekki tókst að forsníða iPodinn",
   "text": "Honum hefur verið eytt og ekki tókst að skrifa nýja tónlistarsvæðið hans. Endurheimtu hann í Finder: veldu iPodinn og smelltu á Endurheimta iPod. Keyrðu svo RockWheel aftur."
  },
  "erase_not_seen": {
   "head": "Mac-tölvan hefur ekki séð nýja snið iPodsins",
   "text": "iPodinum hefur verið eytt og hann forsniðinn fyrir Windows, og hugbúnaður Apple ræsist enn á honum. Aftengdu hann, tengdu hann aftur og keyrðu RockWheel: uppsetningin heldur áfram þaðan. Þegar RockWheel er uppsett skaltu samstilla iPodinn við Finder til að fá tónlistina aftur."
  },
  "convert_refused": {
   "head": "RockWheel getur ekki breytt sniði þessa iPods",
   "text": "Diskurinn hans er ekki skipulagður eins og RockWheel býst við fyrir iPod Video, photo eða classic, svo engu var eytt. Afritaðu skýrsluna fyrir issue."
  },
  "not_supported": {
   "head": "Þessi iPod er ekki studdur",
   "text": "RockWheel keyrir á iPod Video (5. og 5,5. kynslóð), iPod photo og iPod classic. Engu var breytt."
  },
  "not_supported_layout": {
   "head": "Þessi iPod er ekki studdur",
   "text": {
    "mac": "RockWheel keyrir á iPod Video (5. og 5,5. kynslóð) og iPod photo, og diskur þessa iPods er ekki skipulagður eins og þeirra. Ef hann er annar þeirra skaltu endurheimta hann í Finder (það eyðir öllu af honum) og setja svo upp RockWheel. Engu var breytt.",
    "windows": "RockWheel keyrir á iPod Video (5. og 5,5. kynslóð) og iPod photo, og diskur þessa iPods er ekki skipulagður eins og þeirra. Ef hann er annar þeirra skaltu endurheimta hann í iTunes eða Apple Devices (það eyðir öllu af honum) og setja svo upp RockWheel. Engu var breytt.",
    "linux": "RockWheel keyrir á iPod Video (5. og 5,5. kynslóð) og iPod photo, og diskur þessa iPods er ekki skipulagður eins og þeirra. Ef þetta er annar þeirra, endurheimtu hann í Finder á Mac eða iTunes á PC (það eyðir honum) og settu síðan upp RockWheel. Engu var breytt."
   }
  },
  "old_firmware": {
   "head": "Þessi iPod þarf fyrst nýjasta hugbúnað Apple",
   "text": {
    "mac": "Hann er með hugbúnað Apple {has}, og RockWheel þarf {needs}. Veldu iPodinn í Finder og smelltu á Uppfæra, ekki Endurheimta: uppfærsla heldur tónlistinni. Keyrðu síðan RockWheel aftur. Engu var breytt.",
    "windows": "Hann er með hugbúnað Apple {has}, og RockWheel þarf {needs}. Veldu iPodinn í iTunes og smelltu á Uppfæra, ekki Endurheimta: uppfærsla heldur tónlistinni. Keyrðu síðan RockWheel aftur. Engu var breytt.",
    "linux": "Hann er með hugbúnað Apple {has}, og RockWheel þarf {needs}. Veldu iPodinn í Finder á Mac eða iTunes á PC og smelltu á Uppfæra, ekki Endurheimta: uppfærsla heldur tónlistinni. Keyrðu síðan RockWheel aftur. Engu var breytt."
   },
   "classicWhy": "Uppfærðu hann áður en RockWheel fer á: seinni uppfærsla fjarlægir ræsiforrit RockWheel."
  },
  "unreadable": {
   "head": "Ekki er hægt að lesa iPodinn",
   "text": "Tengdu hann aftur og ýttu á Halda áfram."
  },
  "not_allowed": {
   "head": "Aðgangsorðið var ekki samþykkt",
   "text": {
    "mac": "Aðgangsorð kerfisstjóra þarf til að lesa og undirbúa disk iPodsins. Engu var breytt.",
    "windows": "Aðgangsorð kerfisstjóra þarf til að lesa og undirbúa disk iPodsins. Engu var breytt.",
    "linux": "Aðgangsorð kerfisstjóra þarf til að lesa og undirbúa disk iPodsins. Engu var breytt. Ef þú hefur ekki enn sett lykilorð fyrir þennan aðgang, eins og á nýjum Steam Deck, opnaðu Konsole og sláðu inn passwd."
   }
  },
  "no_password": {
   "head": "Kerfið gat ekki beðið um lykilorðið þitt",
   "text": "Til að opna disk iPodsins þarf lykilorðið þitt. Á Steam Deck skaltu fyrst setja eitt: opnaðu Konsole og sláðu inn passwd. Reyndu síðan aftur. Engu var breytt."
  },
  "no_udisks": {
   "head": "RockWheel þarf udisks2",
   "text": "Það finnur og opnar iPodinn í gegnum udisks2, sem keyrir ekki á þessari tölvu. Settu upp udisks2-pakka kerfisins, eða settu RockWheel upp með skriftunni í skipanalínu."
  },
  "no_bootloader_file": {
   "head": "Þessar skrár geta ekki undirbúið nýjan iPod",
   "text": "Fyrsta uppsetning þarf ræsiforrit útgáfunnar fyrir þennan iPod. Veldu útgáfumöppu, eða settu upp nýjustu útgáfuna. Engu var breytt."
  },
  "prepare_refused": {
   "head": "Ekki er hægt að undirbúa iPodinn",
   "text": "Fastbúnaður hans er ekki skipulagður eins og búist var við. Afritaðu skýrsluna til að tilkynna vandann. Engu var breytt."
  },
  "restore_ipod": {
   "head": "Ekki er hægt að setja RockWheel upp á fastbúnaði þessa iPods",
   "text": {
    "mac": "Disksneið fastbúnaðarins er skipulögð þannig að uppsetningarforritið getur ekki breytt henni örugglega, svo engu var breytt. Endurheimt iPodsins í Finder skipuleggur hana aftur: veldu hann og smelltu á Endurheimta iPod. Það eyðir öllu af iPodinum og fjarlægir breytingar sem önnur forrit gerðu á hugbúnaði Apple á honum; samstilltu svo tónlistina þína aftur. Settu síðan upp RockWheel.",
    "windows": "Disksneið fastbúnaðarins er skipulögð þannig að uppsetningarforritið getur ekki breytt henni örugglega, svo engu var breytt. Endurheimt iPodsins í iTunes eða Apple Devices skipuleggur hana aftur. Það eyðir öllu af iPodinum og fjarlægir breytingar sem önnur forrit gerðu á hugbúnaði Apple á honum; samstilltu svo tónlistina þína aftur. Settu síðan upp RockWheel.",
    "linux": "Fastbúnaðarsneið hans er skipulögð á þann hátt að uppsetningarforritið getur ekki breytt henni örugglega, svo engu var breytt. Ef iPodinn er endurheimtur í Finder á Mac eða iTunes á PC er hún skipulögð upp á nýtt. Það eyðir öllu af iPodnum og fjarlægir breytingar sem önnur forrit gerðu á hugbúnaði Apple á honum; settu tónlistina aftur á eftir. Settu síðan upp RockWheel."
   }
  },
  "cut_short": {
   "head": "Síðasta uppsetning var rofin",
   "text": {
    "mac": "Afrit þessarar tölvu af því sem sú uppsetning breytti er skemmt eða vantar, svo RockWheel getur hvorki lokið henni né afturkallað hana. Fastbúnaður iPodsins gæti verið hálfbreyttur: endurheimtu iPodinn í Finder (veldu hann og smelltu á Endurheimta iPod; það eyðir öllu af honum) og settu svo upp RockWheel.",
    "windows": "Afrit þessarar tölvu af því sem sú uppsetning breytti er skemmt eða vantar, svo RockWheel getur hvorki lokið henni né afturkallað hana. Fastbúnaður iPodsins gæti verið hálfbreyttur: endurheimtu iPodinn í iTunes eða Apple Devices (það eyðir öllu af honum) og settu svo upp RockWheel.",
    "linux": "Afrit þessarar tölvu af því sem sú uppsetning breytti er skemmt eða vantar, svo RockWheel getur hvorki lokið henni né afturkallað hana. Fastbúnaður iPodsins gæti verið hálfbreyttur: endurheimtu iPodinn í Finder á Mac eða iTunes á PC (það eyðir honum) og settu síðan upp RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel gat ekki geymt öryggisafrit",
   "text": "Það geymir fyrst á þessari tölvu afrit af því sem það breytir, og gat það ekki. Engu var breytt."
  },
  "backup_room": {
   "head": "Það er ekki pláss fyrir öryggisafritið á þessari tölvu",
   "text": "Áður en RockWheel breytir iPodinum geymir það á þessari tölvu afrit af því sem það breytir, og til þess þarf {short_mb} MB laust pláss. Losaðu um pláss og ýttu á Halda áfram. Engu var breytt."
  },
  "unmount": {
   "head": "iPodinn er í notkun",
   "text": "{by, select, none {Lokaðu öllum gluggum á iPodnum og ýttu á Halda áfram. Engu var breytt.} other {{by} er að nota iPodinn. Hættu í því og ýttu á Halda áfram. Engu var breytt.}}"
  },
  "rolled_back": {
   "head": "Ekki tókst að undirbúa iPodinn",
   "text": "Það sem var skrifað las ekki eins til baka, svo RockWheel setti iPodinn aftur eins og hann var. Tengdu hann aftur og ýttu á Halda áfram til að reyna aftur."
  },
  "restore_failed": {
   "head": "iPodinn varð eftir hálfundirbúinn",
   "text": "RockWheel geymdi á þessari tölvu það sem það breytti. Tengdu iPodinn aftur og ýttu á Halda áfram: það lýkur fyrst við breytinguna eða afturkallar hana. Ef iPodinn ræsist ekki á meðan virkar diskhamur hans enn: haltu miðjuhnappnum og Play inni á meðan hann endurræsist."
  },
  "backup_copy": {
   "head": "RockWheel gat ekki geymt öryggisafritið sitt",
   "text": "Ekki tókst að afrita öryggisafrit iPodsins í eigin möppu forritsins, svo það varð eftir þar sem skýrslan segir. Afritaðu skýrsluna til að tilkynna vandann."
  },
  "fda_refused": {
   "head": "macOS hafnar enn diski iPodsins",
   "text": "Kveikt er á fullum aðgangi að diski, og samt leyfði macOS RockWheel ekki að komast að diski iPodsins. Afritaðu skýrsluna til að tilkynna vandann. Engu var breytt."
  },
  "prepare_failed": {
   "head": "Ekki tókst að undirbúa iPodinn",
   "text": "Engu var breytt á iPodnum. Upplýsingar segja hvers vegna; ýttu á Halda áfram til að reyna aftur, og afritaðu skýrsluna ef þetta gerist aftur."
  },
  "check_unknown": {
   "head": "Ekki tókst að lesa disk iPodsins",
   "text": "Tengdu iPodinn aftur og ýttu á Halda áfram. Engu var breytt."
  },
  "check_failed": {
   "head": "Ekki tókst að athuga iPodinn",
   "text": "Tengdu iPodinn aftur og ýttu á Halda áfram. Engu var breytt."
  },
  "ipod_changed": {
   "head": "iPodinn breyttist",
   "text": "Tengdu aðeins iPodinn sem þú byrjaðir með og reyndu svo aftur."
  },
  "write": {
   "head": "Afritun stöðvaðist",
   "text": "Tengdu iPodinn aftur og ýttu á Halda áfram: uppfærslan heldur áfram héðan. Þangað til ræsir iPodinn fyrri útgáfu sína."
  },
  "full": {
   "head": "iPodinn er fullur",
   "text": "Losaðu um pláss og ýttu á Halda áfram. Þangað til ræsir iPodinn fyrri útgáfu sína."
  },
  "read": {
   "head": "Ekki tókst að lesa afritið til baka",
   "text": "Tengdu iPodinn aftur og ýttu á Halda áfram til að athuga það aftur."
  },
  "remount": {
   "head": "Ekki tókst að athuga afritið",
   "text": "{by, select, none {Lokaðu öllum Finder-gluggum á iPodnum og ýttu á Halda áfram.} other {{by} er að nota iPodinn. Hættu í því og ýttu á Halda áfram.}}",
   "lost": "Tónlistardrif iPodsins tengdist ekki aftur eftir að RockWheel aftengdi það fyrir athugunina. Tengdu iPodinn aftur og ýttu á Halda áfram til að athuga afritið aftur.",
   "otherDisk": "Drif iPodsins kom aftur fram á diski sem RockWheel getur ekki staðfest að sé þessi iPod, svo ekkert var lesið af honum. Tengdu aðeins iPodinn sem þú byrjaðir með og ýttu á Halda áfram.",
   "busy": "Drif iPodsins var áfram í notkun, svo ekki var hægt að aftengja það fyrir athugunina, og macOS sagði ekki hvað notaði það. Hættu í öllum forritum sem gætu verið að nota iPodinn og ýttu á Halda áfram."
  },
  "mismatch": {
   "head": "Afritið passaði ekki, tvisvar",
   "text": "Skrá las öðruvísi til baka eftir að hún var skrifuð aftur. iPodinn gæti verið með diskvanda: afritaðu skýrsluna til að tilkynna vandann og ýttu svo á Halda áfram til að reyna einu sinni enn."
  },
  "generic": {
   "head": "Eitthvað fór úrskeiðis",
   "text": "Afritaðu skýrsluna til að tilkynna vandann."
  },
  "afterErase": "iPodinum hefur verið eytt og hann er nú með Windows-snið; hugbúnaður Apple ræsist enn á honum. Smelltu á Halda áfram til að setja upp RockWheel. Þegar það er uppsett skaltu samstilla iPodinn við Finder til að fá tónlistina aftur.",
  "erasedNote": "Það er þegar búið að eyða iPodinum og hann er með Windows-snið: þegar RockWheel er uppsett skaltu samstilla hann við Finder til að fá tónlistina aftur.",
  "nothingChanged": "Engu var breytt.",
  "cancelledHead": "Hætt var við lykilorðsgluggann",
  "classic_erase_failed": {
   "head": "Ekki tókst að eyða iPodinum",
   "text": "Nýja sniðið tók ekki: iPodinn er eins og hann var, með tónlistinni þinni. Tengdu hann aftur og reyndu aftur."
  },
  "classic_unfinished": {
   "head": "Skipti iPodsins yfir í Windows-sniðið kláruðust ekki",
   "text": "iPodinum hefur verið eytt. Tengdu hann aftur í diskham Apple og opnaðu RockWheel: það forsníður iPodinn einu sinni enn. Ekki forsníða hann í Windows."
  },
  "classic_damaged": {
   "head": "Ekki tókst að setja disk iPodsins aftur eins og hann var",
   "text": "iPodinum hefur verið eytt. Endurheimtu hann í Finder eða iTunes: það forsníður hann aftur, og samstilling færir tónlistina þína til baka. Afritaðu skýrsluna fyrir issue."
  },
  "classic_not_seen": {
   "head": "Tölvan hefur ekki séð nýja snið iPodsins",
   "text": "iPodinum hefur verið eytt og hann forsniðinn fyrir Windows. Taktu hann úr sambandi, tengdu hann aftur í diskham Apple og opnaðu RockWheel: það setur upp þaðan."
  },
  "remove_failed": {
   "head": "Ekki tókst að fjarlægja RockWheel",
   "text": "Engu var breytt. Nánar segir hvers vegna."
  },
  "remove_damaged": {
   "head": "Fastbúnaðarsneið iPodsins gæti verið skemmd",
   "text": "Það sem var skrifað las ekki eins til baka, og ekki tókst að setja gamla innihaldið aftur. Endurheimtu iPodinn í Finder eða iTunes: það eyðir honum, og samstilling færir tónlistina þína til baka. Afritaðu skýrsluna fyrir issue."
  },
  "remove_nothing": {
   "head": "Það er ekkert ræsiforrit frá RockWheel á þessum iPod",
   "text": "Hann ræsir þegar hugbúnað Apple. Engu var breytt."
  }
 },
 "stopped": {
  "head": "Stöðvað",
  "text": "Uppfærslunni er ekki lokið. Þangað til ræsir iPodinn fyrri útgáfu sína. Forritið býðst til að ljúka henni næst.",
  "textEarly": "Engu var breytt á iPodnum."
 },
 "copyReport": "Afrita skýrslu",
 "copied": "Afritað",
 "continueButton": "Halda áfram",
 "finishButton": "Ljúka uppfærslu",
 "back": "Til baka",
 "details": "Upplýsingar",
 "fda": {
  "head": "Leyfðu RockWheel að komast að diski iPodsins",
  "text": "macOS leyfði RockWheel ekki að lesa eða undirbúa disk iPodsins, ekki einu sinni með aðgangsorðinu þínu. Það þarf fullan aðgang að diski einu sinni:",
  "steps": [
   "Opnaðu Kerfisstillingar › Persónuvernd og öryggi › Fullur aðgangur að diski.",
   "Kveiktu á RockWheel. Ef það er ekki á listanum skaltu bæta því við með +: það er í Forritum.",
   "Ef macOS biður um að hætta í RockWheel, leyfðu það og opnaðu það svo aftur.",
   "Ýttu á Reyna aftur."
  ],
  "open": "Opna stillingar",
  "again": "Reyna aftur",
  "note": "RockWheel notar hann aðeins fyrir disk iPodsins. Þú getur slökkt á aðganginum aftur á eftir."
 },
 "options": {
  "head": "Valkostir",
  "games": {
   "title": "Aukaleikir",
   "text": "Átta leikir frá Rockbox í Aukaefni › Leikir, uppfærðir með hverri uppfærslu.",
   "always": "Leikirnir {games} eru alltaf til staðar.",
   "pendingOn": "Aukaleikjunum er bætt við þegar þú setur upp eða uppfærir.",
   "pendingOff": "Aukaleikirnir eru fjarlægðir þegar þú setur upp eða uppfærir.",
   "pendingAdd": "{n, plural, one {Leiknum {games} er bætt við þegar þú setur upp eða uppfærir.} other {Leikjunum {games} er bætt við þegar þú setur upp eða uppfærir.}}",
   "pendingDrop": "{n, plural, one {Leikurinn {games} er fjarlægður þegar þú setur upp eða uppfærir.} other {Leikirnir {games} eru fjarlægðir þegar þú setur upp eða uppfærir.}}",
   "noIpod": "Tengdu iPodinn til að velja.",
   "noGames": "Nýjasta útgáfan er ekki með aukaleiki fyrir þennan iPod.",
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
    "solitaire": "Kapall",
    "jewels": "Gimsteinar",
    "minesweeper": "Jarðsprengjuleit",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Spilunarlistamöppur",
   "text": {
    "mac": "Finder samstillir ekki spilunarlistamöppur við þennan iPod. Sæktu þær úr Music og þær birtast eftir næstu samstillingu.",
    "windows": "iTunes samstillir ekki spilunarlistamöppur við þennan iPod. Sæktu þær úr iTunes og þær birtast eftir næstu samstillingu."
   },
   "more": {
    "mac": "Þegar þú breytir möppunum skaltu sækja þær aftur. Aðeins nöfn möppanna og hvaða spilunarlistar eru í þeim fara á iPodinn.",
    "windows": "Þegar þú breytir möppunum skaltu sækja þær aftur. Aðeins nöfn möppanna og hvaða spilunarlistar eru í þeim fara á iPodinn."
   },
   "hint": {
    "mac": "macOS spyr einu sinni hvort RockWheel megi lesa spilunarlistana þína í Music.",
    "windows": "Til þess þarf iTunes af vef Apple: útgáfan úr Microsoft Store er ekki læsileg."
   },
   "go": {
    "mac": "Sækja úr Music",
    "windows": "Sækja úr iTunes"
   },
   "reading": {
    "mac": "Les spilunarlistana þína í Music…",
    "windows": "Les spilunarlistana þína í iTunes…"
   },
   "done": "{folders, plural, one {# mappa með {playlists, plural, one {# spilunarlista} other {# spilunarlistum}} fór á iPodinn. Hún birtist eftir næstu samstillingu.} other {# möppur með {playlists, plural, one {# spilunarlista} other {# spilunarlistum}} fóru á iPodinn. Þær birtast eftir næstu samstillingu.}}",
   "none": {
    "mac": "Music er ekki með neinar spilunarlistamöppur, svo ekkert var skrifað: iPodinn heldur möppunum sem hann er með. Ef Music var að opnast skaltu bíða þar til safnið hefur hlaðist og reyna aftur.",
    "windows": "iTunes er ekki með neinar spilunarlistamöppur, svo ekkert var skrifað: iPodinn heldur möppunum sem hann er með. Ef iTunes var að opnast skaltu bíða þar til safnið hefur hlaðist og reyna aftur."
   },
   "needsRockWheel": "Settu fyrst upp RockWheel, því möppurnar fara í eigin möppu þess á iPodnum.",
   "openAutomation": "Opna stillingar",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel hefur ekki leyfi til að lesa Music. Kveiktu á Music undir RockWheel í Kerfisstillingar › Persónuvernd og öryggi › Sjálfvirkni og reyndu aftur. Ekkert var skrifað.",
     "windows": "iTunes hafnaði. Ekkert var skrifað."
    },
    "no_answer": {
     "mac": "Music svaraði ekki. Opnaðu Music, lokaðu öllum gluggum sem það sýnir og reyndu aftur. Ekkert var skrifað.",
     "windows": "iTunes svaraði ekki. Opnaðu iTunes, lokaðu öllum gluggum sem það sýnir og reyndu aftur. Ekkert var skrifað."
    },
    "no_itunes": "Ekki náðist í iTunes. Settu upp iTunes af vef Apple (útgáfan úr Microsoft Store er ekki læsileg), opnaðu það einu sinni og reyndu aftur. Ekkert var skrifað.",
    "unreadable": {
     "mac": "Ekki tókst að lesa svar Music. Ekkert var skrifað.",
     "windows": "Ekki tókst að lesa svar iTunes. Ekkert var skrifað."
    },
    "failed": {
     "mac": "Lestur spilunarlistanna í Music mistókst. Ekkert var skrifað.",
     "windows": "Lestur spilunarlistanna í iTunes mistókst. Ekkert var skrifað."
    },
    "no_rockwheel": "Settu fyrst upp RockWheel: möppurnar fara í eigin möppu þess á iPodnum. Ekkert var skrifað.",
    "no_ipod": "Tengdu iPodinn og reyndu aftur. Ekkert var skrifað.",
    "more_than_one": "Fleiri en einn iPod er tengdur. Hafðu aðeins einn tengdan og reyndu aftur. Ekkert var skrifað.",
    "mac_formatted": "Þessi iPod þarf fyrst Windows-snið (FAT32). Ekkert var skrifað.",
    "no_volume": "Tónlistardrif iPodsins vantar. Bíddu aðeins og reyndu aftur. Ekkert var skrifað.",
    "ipod_changed": "iPodinn breyttist á meðan spilunarlistarnir voru lesnir. Tengdu hann aftur og reyndu aftur. Ekkert var skrifað.",
    "write": "Ekki tókst að skrifa möppurnar á iPodinn. Tengdu hann aftur og sæktu þær aftur.",
    "generic": "Eitthvað fór úrskeiðis. Ekkert var skrifað."
   }
  },
  "covers": {
   "title": "Umslög",
   "line": {
    "awaitingSync": "Umslögin eru ekki enn samstillt. Samstilltu iPodinn.",
    "waiting": "{n, plural, one {# umslag er ekki enn samstillt. Samstilltu aftur.} other {# umslög eru ekki enn samstillt. Samstilltu aftur.}}",
    "cantShow": "{n, plural, one {Ekki er hægt að sýna # umslag á iPodnum. Smelltu á hnappinn hér fyrir neðan til að búa til afrit sem hann getur sýnt.} other {Ekki er hægt að sýna # umslög á iPodnum. Smelltu á hnappinn hér fyrir neðan til að búa til afrit sem hann getur sýnt.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# lag er ekki með umslag í Music. Bættu því við í Music og samstilltu svo.} other {# lög eru ekki með umslag í Music. Bættu því við í Music og samstilltu svo.}}",
     "windows": "{n, plural, one {# lag er ekki með umslag í iTunes. Bættu því við í iTunes og samstilltu svo.} other {# lög eru ekki með umslag í iTunes. Bættu því við í iTunes og samstilltu svo.}}",
     "linux": "{n, plural, one {# lag er ekki með umslag í forritinu sem þú samstillir með. Bættu því við þar og samstilltu svo.} other {# lög eru ekki með umslag í forritinu sem þú samstillir með. Bættu því við þar og samstilltu svo.}}"
    },
    "blurry": "Sum umslög virðast óskýr í aðalvalmyndinni. Veldu „Endurgera samstillt umslög“ á iPodnum og samstilltu svo.",
    "allFine": "Öll umslög eru á iPodnum."
   },
   "go": "Gera umslög fyrir lög sem bætt var við handvirkt",
   "goCount": "{n, plural, one {Gera umslög fyrir # lag sem bætt var við handvirkt} other {Gera umslög fyrir # lög sem bætt var við handvirkt}}",
   "synced": "Samstillt lög fá umslögin sín úr tölvunni þinni.",
   "allSynced": "Öll lög á þessum iPod eru samstillt. Umslögin þeirra koma úr tölvunni þinni."
  },
  "extcovers": {
   "hint": "Myndirnar koma úr lögunum sjálfum, eða úr cover.jpg eða folder.jpg við hliðina á þeim.",
   "stop": "Stöðva",
   "stopping": "Stöðvar…",
   "reading": "Les lögin á iPodnum…",
   "readingCount": "Les lögin á iPodnum… {done} af {total}",
   "making": "Gerir umslög… {done} af {total}",
   "writing": "Skrifar umslögin á iPodinn…",
   "done": "{n, plural, one {# umslag fór á iPodinn.} other {# umslög fóru á iPodinn.}}",
   "leftOut": "{n, plural, one {# komst ekki fyrir. iPodinn gerir það sjálfur ef hann getur.} other {# komust ekki fyrir. iPodinn gerir sjálfur þau sem hann getur.}}",
   "clashing": "{n, plural, one {# mynd var látin iPodnum eftir: hún byrjar og endar eins og önnur og iPodinn myndi rugla þeim saman.} other {# myndir voru látnar iPodnum eftir: hver byrjar og endar eins og önnur og iPodinn myndi rugla þeim saman.}}",
   "undecodable": "{n, plural, one {Ekki tókst að lesa # mynd.} other {Ekki tókst að lesa # myndir.}}",
   "eject": "Taktu hann út og umslögin birtast þegar hann hefur uppfært safnið sitt.",
   "noPictures": "Ekkert laganna sem bætt var við handvirkt er með mynd, hvorki í laginu né við hliðina.",
   "allKnown": "iPodinn er þegar með umslög allra laga sem bætt var við handvirkt.",
   "knownRest": "Hin er iPodinn þegar með.",
   "unreadable": "Ekki tókst að lesa myndir þessara laga. Ekkert var skrifað.",
   "noRoom": "Það er ekki pláss á iPodnum fyrir umslögin. Losaðu pláss og reyndu aftur. Ekkert var skrifað.",
   "stopped": "Stöðvað. Ekkert var skrifað.",
   "needsRockWheel": "Settu fyrst upp RockWheel, því umslögin fara í eigin möppu þess á iPodnum.",
   "errors": {
    "older": "Uppfærðu fyrst RockWheel: útgáfan á þessum iPod tekur ekki við umslögum úr tölvunni. Ekkert var skrifað.",
    "read": "Ekki tókst að lesa lögin á iPodnum. Tengdu hann aftur og reyndu aftur. Ekkert var skrifað.",
    "not_allowed": "macOS leyfir RockWheel ekki að lesa iPodinn: leyfðu það í Kerfisstillingar › Persónuvernd og öryggi › Skrár og möppur › RockWheel › Útskiptanleg drif. Ekkert var skrifað.",
    "not_allowed_old": "macOS leyfir RockWheel ekki að lesa iPodinn: leyfðu það í Kerfisstillingar › Öryggi og persónuvernd › Persónuvernd › Skrár og möppur › RockWheel › Útskiptanleg drif. Ekkert var skrifað.",
    "write": "Ekki tókst að skrifa umslögin á iPodinn. Tengdu hann aftur og reyndu aftur."
   }
  },
  "damaged": {
   "title": "Skemmdar skrár",
   "none": "iPodinn hefur ekki tekið eftir neinum skemmdum skrám.",
   "songs": "{n, plural, one {# lag er skemmt.} other {# lög eru skemmd.}}",
   "albums": "{n, plural, one {Umslög # plötu eru skemmd.} other {Umslög # platna eru skemmd.}}",
   "both": "{songs, plural, one {# lag} other {# lög}} og {albums, plural, one {umslög # plötu} other {umslög # platna}} eru skemmd.",
   "pictures": "{n, plural, one {iPodinn getur ekki lesið # mynd.} other {iPodinn getur ekki lesið # myndir.}}",
   "review": "Skoða…",
   "under": {
    "mac": "RockWheel finnur skemmdar skrár í atvikaskránum sem iPodinn skrifar í hvert sinn sem þú tengir hann. Listinn helst á þessum Mac.",
    "windows": "RockWheel finnur skemmdar skrár í atvikaskránum sem iPodinn skrifar í hvert sinn sem þú tengir hann. Listinn helst á þessari tölvu.",
    "linux": "RockWheel finnur skemmdar skrár í atvikaskránum sem iPodinn skrifar í hvert sinn sem þú tengir hann. Listinn helst á þessari tölvu."
   }
  },
  "language": {
   "title": "Tungumál",
   "automatic": "Sjálfvirkt: {language}"
  }
 },
 "logs": {
  "head": "Senda atvikaskrár iPodsins",
  "sub": "RockWheel setur þessar skrár af iPodnum í eina zip-skrá í möppunni Niðurhal. Zip-skrána sendir þú sjálf(ur), með tölvupósti eða á GitHub.",
  "what": {
   "health": "villur, rafhlaða, svefn og hraði örgjörva",
   "crash": "hrun og frost",
   "accessory": "skilaboð milli iPodsins og bíls, vöggu eða fjarstýringar",
   "drive": "gerð og eiginleikar disksins, án raðnúmers",
   "older": "eldri færslur í {name}"
  },
  "tooBig": "yfir 1 MB, sleppt",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "um {size}",
  "hide": "Sleppa nöfnum laga og slóðum",
  "named": "{n, plural, =0 {Engin lína er með nafn lags, plötu eða skráar.} one {# lína er með nafn lags, plötu eða skráar. Í stað nafnanna kemur <song 1>, <album 1> og svo framvegis.} other {# línur eru með nöfn laga, platna eða skráa. Í stað nafnanna kemur <song 1>, <album 1> og svo framvegis.}}",
  "car": "Nöfnum í skilaboðum milli iPodsins og bíls er líka sleppt.",
  "githubHides": "Fyrir GitHub er nöfnum laga og slóðum alltaf sleppt.",
  "note": "Hvað gerðist? (valfrjálst)",
  "notePublic": "Á GitHub er athugasemdin þín opinber. Hún verður titill og texti málsins.",
  "placeholder": "Til dæmis: iPodinn fraus þegar ég opnaði Cover Flow.",
  "preview": "Sýna það sem er sent",
  "legend": "Auðkennd orð koma í stað nafna. Hitt er nákvæmlega eins og iPodinn skrifaði það.",
  "legendRaw": "Þetta er nákvæmlega eins og iPodinn skrifaði það.",
  "ways": "Tölvupóstur fer aðeins til höfundar RockWheel. Allir geta lesið mál á GitHub og atvikaskrárnar í því.",
  "cancel": "Hætta við",
  "github": "Opna mál á GitHub",
  "email": "Búa til tölvupóst",
  "done": "Lokið",
  "reading": "Les atvikaskrárnar á iPodnum…",
  "busy": "Bíddu þar til RockWheel er búið með iPodinn og reyndu svo aftur.",
  "readFailed": "Ekki tókst að lesa atvikaskrárnar af iPodnum. Tengdu hann aftur og reyndu svo aftur.",
  "none": "Þessi iPod er ekki með neinar atvikaskrár enn.",
  "saveFailed": "Ekki tókst að vista zip-skrána í möppunni Niðurhal.",
  "saved": "{hidden, select, yes {{zip} er í Niðurhal, án nafna laga og slóða.} other {{zip} er í Niðurhal, með atvikaskránum nákvæmlega eins og iPodinn skrifaði þær.}}",
  "mail": {
   "head": "Tölvupósturinn þinn er tilbúinn",
   "composed": {
    "mac": "Mail er með ný skilaboð til höfundar RockWheel, með zip-skránni og athugasemdinni þinni. Skoðaðu skilaboðin og smelltu svo á Senda í Mail.",
    "windows": "Póstforritið þitt er með ný skilaboð til höfundar RockWheel, með zip-skránni og athugasemdinni þinni. Skoðaðu skilaboðin og sendu þau svo."
   },
   "composedNote": "Póstforritið þitt er með ný skilaboð til höfundar RockWheel, með athugasemdinni þinni. Skoðaðu skilaboðin og sendu þau svo.",
   "ifMissing": "Ef zip-skráin er ekki í skilaboðunum skaltu draga hana inn úr möppunni Niðurhal.",
   "dragIn": "Dragðu zip-skrána inn í skilaboðin úr möppunni Niðurhal.",
   "anyAccount": "Þú getur líka sent zip-skrána af hvaða netfangi sem er á {address}.",
   "noApp": "Ekkert póstforrit opnaðist. Sendu zip-skrána af hvaða netfangi sem er á {address}."
  },
  "issue": {
   "head": "Kláraðu málið á GitHub",
   "opened": "Nýtt mál er opið í vafranum. Athugasemdin þín, gerð iPodsins og báðar útgáfurnar eru þegar fylltar inn.",
   "noBrowser": "Vafrinn opnaðist ekki. Stofnaðu mál á {address} og dragðu svo zip-skrána inn í texta þess.",
   "steps": [
    "Skráðu þig inn á GitHub ef beðið er um það.",
    "Dragðu zip-skrána úr möppunni Niðurhal inn í texta málsins.",
    "Smelltu á Create."
   ],
   "publicHead": "Málið er opinbert.",
   "public": "Allir geta lesið það og atvikaskrárnar, svo nöfnum laga og slóðum er alltaf sleppt fyrir GitHub."
  }
 },
 "report": {
  "head": "Skemmdar skrár á iPodnum",
  "sub": "{since, select, none {Þegar þú lagar skrá hverfur hún af listanum eftir næstu uppfærslu safnsins á iPodnum.} other {iPodinn hefur fundið þær síðan {since}. Þegar þú lagar skrá hverfur hún af listanum eftir næstu uppfærslu safnsins á iPodnum.}}",
  "synced": "Samstillt",
  "syncedSongs": "{n, plural, one {# samstillt lag} other {# samstillt lög}}",
  "how": "{how, select, before {stöðvaðist áður en hljóð kom} after {stöðvaðist eftir að það byrjaði að spilast} other {ekki tókst að lesa merki þess}}",
  "now": "{now, select, gone {eytt síðan} other {skipt út síðan}}",
  "picture": "{p, select, folder {mynd möppunnar} other {myndin í laginu}}",
  "frozeFile": "{format}-skrá, {size}",
  "songs": "{n, plural, one {# lag} other {# lög}}",
  "songsNamed": "{n, plural, one {# lag nefnt} other {# lög nefnd}}",
  "allOf": "{n, plural, =1 {eina lagið í möppunni} one {öll # lögin í möppunni} other {öll # lögin í möppunni}}",
  "ofIts": "{n} af {total, plural, one {# lagi} other {# lögum}} í möppunni",
  "more": {
   "songs": "{n, plural, one {Sýna # lag í viðbót} other {Sýna # lög í viðbót}}",
   "files": "{n, plural, one {Sýna # skrá í viðbót} other {Sýna # skrár í viðbót}}",
   "albums": "{n, plural, one {Sýna # plötu í viðbót} other {Sýna # plötur í viðbót}}",
   "pictures": "{n, plural, one {Sýna # mynd í viðbót} other {Sýna # myndir í viðbót}}"
  },
  "named": {
   "plays": "{n, plural, one {iPodinn nefnir aðeins fá lög í einu, svo # misheppnuð spilun í viðbót er án nafns.} other {iPodinn nefnir aðeins fá lög í einu, svo # misheppnaðar spilanir í viðbót eru án nafns.}}",
   "albums": "{total, plural, one {iPodinn nefndi {n} af # plötu. Ein endurgerð lagar allt.} other {iPodinn nefndi fyrstu {n} af # plötum. Ein endurgerð lagar þær allar.}}",
   "some": "{total, plural, one {iPodinn nefndi {n} af #. Hann nefnir aðeins fá í einu. Lagaðu þessi og aftengdu iPodinn. Tengdu hann aftur eftir að hann hefur uppfært safnið til að sjá þau næstu.} other {iPodinn nefndi {n} af #. Hann nefnir aðeins fá í einu. Lagaðu þessi og aftengdu iPodinn. Tengdu hann aftur eftir að hann hefur uppfært safnið til að sjá þau næstu.}}",
   "list": "{total, plural, one {Listi iPodsins nefnir {n} af #. Þegar þú hefur lagað þessi sýnir næsta uppfærsla safnsins restina.} other {Listi iPodsins nefnir {n} af #. Þegar þú hefur lagað þessi sýnir næsta uppfærsla safnsins restina.}}"
  },
  "groups": {
   "left_out": {
    "title": "Lög sem eru utan safnsins",
    "text": "{n, plural, =1 {iPodinn getur ekki lesið merki lagsins og sýnir það því ekki í Tónlist. Það var afritað á iPodinn án samstillingar.} one {iPodinn getur ekki lesið merki þeirra og sýnir þau því ekki í Tónlist. Þau voru afrituð á iPodinn án samstillingar.} other {iPodinn getur ekki lesið merki þeirra og sýnir þau því ekki í Tónlist. Þau voru afrituð á iPodinn án samstillingar.}}",
    "advice": "Settu heilt afrit í staðinn eða eyddu skránni. iPodinn les hana aftur við næstu uppfærslu safnsins."
   },
   "not_played": {
    "title": "Lög sem spiluðust ekki",
    "text": "{n, plural, =1 {iPodinn gat ekki spilað það vegna villu í skránni.} one {iPodinn gat ekki spilað þau vegna villna í skránum.} other {iPodinn gat ekki spilað þau vegna villna í skránum.}}",
    "advice": {
     "mac": "{has, select, synced {Spilaðu lagið í Music á þessum Mac. Ef það spilast ekki heldur þar er lagið sjálft skemmt, svo skiptu því út í Music og samstilltu. Ef það spilast skaltu senda atvikaskrár iPodsins.} sideloaded {Settu heilt afrit í staðinn eða eyddu skránni.} other {Spilaðu samstillt lag í Music á þessum Mac. Ef það spilast ekki heldur þar er lagið sjálft skemmt, svo skiptu því út í Music og samstilltu. Ef það spilast skaltu senda atvikaskrár iPodsins. Skiptu skrá sem bætt var við handvirkt út fyrir heilt afrit eða eyddu henni.}}",
     "windows": "{has, select, synced {Spilaðu lagið í iTunes á þessari tölvu. Ef það spilast ekki heldur þar er lagið sjálft skemmt, svo skiptu því út í iTunes og samstilltu. Ef það spilast skaltu senda atvikaskrár iPodsins.} sideloaded {Settu heilt afrit í staðinn eða eyddu skránni.} other {Spilaðu samstillt lag í iTunes á þessari tölvu. Ef það spilast ekki heldur þar er lagið sjálft skemmt, svo skiptu því út í iTunes og samstilltu. Ef það spilast skaltu senda atvikaskrár iPodsins. Skiptu skrá sem bætt var við handvirkt út fyrir heilt afrit eða eyddu henni.}}",
     "linux": "{has, select, synced {Spilaðu lagið í forritinu sem þú samstillir með. Ef það spilast ekki heldur þar er lagið sjálft skemmt, svo skiptu því út þar og samstilltu. Ef það spilast skaltu senda atvikaskrár iPodsins.} sideloaded {Settu heilt afrit í staðinn eða eyddu skránni.} other {Spilaðu samstillt lag í forritinu sem þú samstillir með. Ef það spilast ekki heldur þar er lagið sjálft skemmt, svo skiptu því út þar og samstilltu. Ef það spilast skaltu senda atvikaskrár iPodsins. Skiptu skrá sem bætt var við handvirkt út fyrir heilt afrit eða eyddu henni.}}"
    }
   },
   "froze": {
    "title": "Skrár sem iPodinn fraus á",
    "text": "{n, plural, =1 {iPodinn fraus eða endurræsti sig meðan hann las merki þessarar skráar. Nú heldur hann skránni utan safnsins þar til hún breytist.} one {iPodinn fraus eða endurræsti sig meðan hann las merki þessara skráa. Nú heldur hann þeim utan safnsins þar til þær breytast.} other {iPodinn fraus eða endurræsti sig meðan hann las merki þessara skráa. Nú heldur hann þeim utan safnsins þar til þær breytast.}}",
    "advice": "Settu heilt afrit í staðinn eða eyddu skránni."
   },
   "noise": {
    "title": "Plötur með skemmdum samstilltum umslögum",
    "text": "{n, plural, =1 {Sum umslaganna sem voru samstillt á iPodinn fyrir þessa plötu eru skemmd. iPodinn sýnir annað heilt afrit af umslagi ef hann á það, annars ekkert umslag.} one {Sum umslaganna sem voru samstillt á iPodinn fyrir þessar plötur eru skemmd. iPodinn sýnir annað heilt afrit af umslagi ef hann á það, annars ekkert umslag.} other {Sum umslaganna sem voru samstillt á iPodinn fyrir þessar plötur eru skemmd. iPodinn sýnir annað heilt afrit af umslagi ef hann á það, annars ekkert umslag.}}",
    "advice": "Veldu „Endurgera samstillt umslög“ á iPodnum og samstilltu svo. Sú samstilling afritar hvert umslag aftur og getur tekið nokkra stund."
   },
   "cant_show": {
    "title": "Umslög sem iPodinn getur ekki sýnt",
    "text": "{n, plural, =1 {Mynd þessa lags, sem bætt var við handvirkt, er PNG eða stigvaxandi JPEG og iPodinn getur ekki sýnt slíkar.} one {Myndir þessara laga, sem bætt var við handvirkt, eru PNG eða stigvaxandi JPEG og iPodinn getur ekki sýnt slíkar.} other {Myndir þessara laga, sem bætt var við handvirkt, eru PNG eða stigvaxandi JPEG og iPodinn getur ekki sýnt slíkar.}}",
    "advice": "RockWheel getur búið til afrit sem iPodinn getur sýnt."
   },
   "pictures": {
    "title": "Myndir sem iPodinn getur ekki lesið",
    "text": "{n, plural, =1 {Þessi mynd lags sem bætt var við handvirkt er skemmd eða á sniði sem iPodinn les ekki.} one {Þessar myndir laga sem bætt var við handvirkt eru skemmdar eða á sniði sem iPodinn les ekki.} other {Þessar myndir laga sem bætt var við handvirkt eru skemmdar eða á sniði sem iPodinn les ekki.}}",
    "advice": "Opnaðu myndina í myndvinnsluforriti og vistaðu hana aftur sem JPEG."
   }
  },
  "unplugged": "{n, plural, =1 {iPodinn var tekinn úr sambandi einu sinni án þess að vera aftengdur eftir að tölvan skrifaði á hann. Aftengdu hann áður en þú tekur hann úr sambandi, því skrá sem enn er verið að skrifa getur skemmst.} one {iPodinn var tekinn úr sambandi # sinni án þess að vera aftengdur eftir að tölvan skrifaði á hann. Aftengdu hann áður en þú tekur hann úr sambandi, því skrá sem enn er verið að skrifa getur skemmst.} other {iPodinn var tekinn úr sambandi # sinnum án þess að vera aftengdur eftir að tölvan skrifaði á hann. Aftengdu hann áður en þú tekur hann úr sambandi, því skrá sem enn er verið að skrifa getur skemmst.}}",
  "limits": "Á þessum lista er aðeins það sem iPodinn tók eftir. MP3 spilast áfram fram hjá skemmdum hluta og iPodinn finnur önnur skemmd lög aðeins þegar hann spilar þau."
 },
 "lastfm": {
  "send": "Senda hlustunina mína á Last.fm",
  "text": {
   "mac": "Þegar þú tengir iPod með RockWheel fara lögin sem hann spilaði á Last.fm-reikninginn þinn. Meðan kveikt er á þessu sýnir RockWheel tákn í valmyndastikunni.",
   "windows": "Þegar þú tengir iPod með RockWheel fara lögin sem hann spilaði á Last.fm-reikninginn þinn. Meðan kveikt er á þessu sýnir RockWheel tákn á tilkynningasvæðinu."
  },
  "signingIn": "Leyfðu RockWheel á síðu Last.fm í vafranum og komdu svo aftur hingað.",
  "openPage": "Opna síðuna aftur",
  "cancel": "Hætta við",
  "signInFailed": "Innskráning tókst ekki: {error}",
  "failed": "Sending tókst ekki: {error}",
  "loginFailed": "Ekki tókst að breyta ræsingu við innskráningu: {error}",
  "moveFirst": "Færðu RockWheel fyrst í Forrit-möppuna: Last.fm-hjálparinn ræsist við innskráningu þaðan sem RockWheel er.",
  "move": "Færa í Forrit",
  "moveFailed": "Ekki tókst að færa RockWheel: {error}",
  "moveDenied": "macOS leyfði RockWheel ekki að breyta afritinu í Forrit-möppunni. Dragðu RockWheel þangað sjálf(ur) eða leyfðu það í Kerfisstillingar › Persónuvernd og öryggi › Forritastjórnun og reyndu aftur.",
  "moveNotYours": "Afrit RockWheel í Forrit-möppunni tilheyrir öðrum notanda eða macOS, svo þetta getur ekki komið í stað þess. Dragðu RockWheel þangað sjálf(ur): Finder biður um lykilorðið þitt.",
  "logKept": "Ekki tókst að tæma annál iPod-sins, svo hlustanir hans verða athugaðar aftur næst; ekkert fer tvisvar.",
  "signedIn": "Innskráð(ur) sem {name}",
  "signOut": "Skrá út af Last.fm",
  "atLogin": "Ræsa við innskráningu",
  "notify": "Láta mig vita eftir hverja sendingu",
  "notifyOff": "Slökkt er á tilkynningum frá RockWheel Last.fm í kerfisstillingum",
  "notifyOffOld": "Slökkt er á tilkynningum frá RockWheel Last.fm í kerfisstillingum",
  "notifyOpen": "Opna tilkynningastillingar",
  "notifyOpenOld": "Opna tilkynningastillingar",
  "stopped": "Sending er stöðvuð: ekkert er sent fyrr en þú ræsir hana hér eða skráir þig inn aftur.",
  "start": "Ræsa",
  "signInAgain": "Skrá inn aftur",
  "waitingPlays": "{n, plural, one {# hlustun bíður næstu sendingar.} other {# hlustanir bíða næstu sendingar.}}",
  "tooOld": "{n, plural, one {# hlustun var eldri en tveggja vikna, sem Last.fm tekur ekki við.} other {# hlustanir voru eldri en tveggja vikna, sem Last.fm tekur ekki við.}}",
  "ahead": "{n, plural, one {# hlustun er dagsett meira en sólarhring á undan klukku þessarar tölvu: klukka iPod-sins var líklega röng.} other {# hlustanir eru dagsettar meira en sólarhring á undan klukku þessarar tölvu: klukka iPod-sins var líklega röng.}}",
  "review": "Skoða…",
  "aheadSheet": {
   "head": "Hlustanir dagsettar í framtíðinni",
   "text": "Klukka þessarar tölvu segir {now} ({zone}). iPod-inn skráði þessar hlustanir meira en sólarhring síðar, svo Last.fm tæki ekki við þeim: þær bíða í annál iPod-sins.",
   "logged": "Skráð",
   "song": "Lag",
   "setAside": "Leggja til hliðar",
   "keep": "Láta bíða",
   "note": "Það sem er lagt til hliðar er ekki sent, og afrit verður eftir á þessari tölvu. Stilltu svo klukku iPod-sins.",
   "needsIpod": "Tengdu iPod-inn til að leggja þær til hliðar."
  },
  "agent": {
   "waiting": "Bíður eftir iPod",
   "sending": "Sendir hlustanir á Last.fm…",
   "sent": "{n, plural, one {Sendi # hlustun, {when}} other {Sendi # hlustanir, {when}}}",
   "nothing": "Ekkert nýtt að senda, {when}",
   "allSent": "Engar nýjar hlustanir: allt er þegar sent (athugað {when})",
   "when": "{day, select, today {í dag kl. {time}} yesterday {í gær kl. {time}} other {{date} kl. {time}}}",
   "notSignedIn": "Skráðu þig inn á Last.fm í RockWheel",
   "signInAgain": "Last.fm biður þig að skrá þig inn aftur",
   "network": "Náði ekki í Last.fm: reynir aftur síðar",
   "dailyLimit": "Dagleg mörk Last.fm náð: afgangurinn fer á morgun",
   "noApi": "Þessi útgáfa getur ekki sent á Last.fm",
   "failed": "Sending tókst ekki: sjá RockWheel",
   "sendNow": "Senda núna",
   "open": "Opna RockWheel…",
   "atLogin": "Ræsa við innskráningu",
   "quit": "Hætta",
   "notifySent": "{n, plural, one {Sendi # hlustun á Last.fm} other {Sendi # hlustanir á Last.fm}}",
   "notifySignIn": "Last.fm biður þig að skrá þig inn aftur: opnaðu RockWheel",
   "notifyAllSent": "Engar nýjar hlustanir: allt er þegar sent á Last.fm",
   "busy": "RockWheel er að vinna með iPod-inn: reyndu aftur eftir mínútu",
   "noIpod": "Enginn iPod með RockWheel er tengdur",
   "unreadable": "Ekki tókst að lesa annál iPod-sins: reyndu aftur eftir smástund",
   "notAllowed": "macOS leyfir RockWheel Last.fm ekki að lesa iPodinn: leyfðu það í Kerfisstillingar › Persónuvernd og öryggi › Skrár og möppur › RockWheel Last.fm › Útskiptanleg drif",
   "notAllowedOld": "macOS leyfir RockWheel Last.fm ekki að lesa iPodinn: leyfðu það í Kerfisstillingar › Öryggi og persónuvernd › Persónuvernd › Skrár og möppur › RockWheel Last.fm › Útskiptanleg drif"
  }
 },
 "listenbrainz": {
  "send": "Senda hlustunina mína á ListenBrainz",
  "text": {
   "mac": "Þegar þú tengir iPod með RockWheel fara lögin sem hann spilaði á ListenBrainz-reikninginn þinn. Meðan kveikt er á þessu sýnir RockWheel tákn í valmyndastikunni.",
   "windows": "Þegar þú tengir iPod með RockWheel fara lögin sem hann spilaði á ListenBrainz-reikninginn þinn. Meðan kveikt er á þessu sýnir RockWheel tákn á tilkynningasvæðinu.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Athuga…",
  "cancel": "Hætta við",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Innskráning tókst ekki: {error}",
  "failed": "Sending tókst ekki: {error}",
  "signedIn": "Innskráð(ur) sem {name}",
  "signedInAt": "Innskráð(ur) sem {name} ({by})",
  "signOut": "Skrá út af ListenBrainz",
  "sendNow": "Senda núna",
  "sending": "Sendir hlustanir á ListenBrainz…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "RockWheel-forritið {version} er komið út",
  "button": "Uppfæra",
  "downloading": "Sækir uppfærsluna… {pct}%",
  "installing": "Setur upp uppfærsluna…",
  "failed": "Uppfærslan var ekki sett upp. RockWheel er eins og það var.",
  "busy": "Ljúktu því sem er í gangi og ýttu svo á Uppfæra.",
  "moveFirst": "Færðu RockWheel fyrst í Forrit-möppuna: þar sem það er núna getur það ekki uppfært sig sjálft."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Útgáfa forrits {version}",
  "line": "{version} · {system}",
  "licence": "Frjáls hugbúnaður: þú mátt deila honum og breyta samkvæmt GNU General Public License, útgáfu 3 eða nýrri. Frumkóði hans er undir GPL útgáfu 2 eða nýrri; forritið er smíðað með gluggasafni Tauri, sem er undir Apache License 2.0, svo forritið í heild er undir útgáfu 3 eða nýrri.",
  "network": "Þegar það er opnað spyr það GitHub um nýjustu útgáfu RockWheel og nýjustu útgáfu þessa forrits. Það sækir aðeins skrár þeirrar útgáfu, og nýja útgáfu forritsins þegar þú velur Uppfæra. RockWheel sjálft sendir ekkert um þig, þessa tölvu eða iPodinn þinn. Þegar þú velur „Senda atvikaskrár“ vistar það atvikaskrár iPodsins sem zip-skrá í Niðurhal og opnar tölvupóst eða mál á GitHub með athugasemdinni þinni, gerð iPodsins, útgáfum RockWheel á iPodinum og þessa forrits og stýrikerfi þessarar tölvu. Þú sendir það sjálf(ur). Þegar kveikt er á „Senda hlustanir mínar á Last.fm“ fara lögin sem iPod-inn þinn spilaði á Last.fm-reikninginn þinn.",
  "close": "Loka"
 },
 "system": {
  "prompt_check": "RockWheel vill lesa disk iPodsins þíns til að sjá hvaða fastbúnað hann ræsir.",
  "prompt_install": "RockWheel vill athuga disk iPodsins þíns og undirbúa hann til að ræsa RockWheel.",
  "prompt_prepare": "RockWheel vill undirbúa disk iPodsins þíns til að ræsa RockWheel.",
  "prompt_convert": "RockWheel vill eyða diski iPodsins, forsníða hann fyrir Windows og undirbúa hann til að ræsa RockWheel.",
  "prompt_admin_read": "RockWheel vill lesa disk iPodsins þíns beint.",
  "prompt_admin_prepare": "RockWheel vill undirbúa disk iPodsins þíns til að ræsa RockWheel.",
  "prompt_admin_convert": "RockWheel vill eyða diski iPodsins og forsníða hann fyrir Windows.",
  "picker_title": "Veldu útgáfumöppu RockWheel, eða smíðamöppu með rockbox.zip",
  "aside_title": "Endurnefna möppuna .rockbox?",
  "aside_text": "Mappan .rockbox á þessum iPod er ekki frá RockWheel. Hún fær nafnið .rockbox-old- ásamt dagsetningu dagsins og verður áfram á iPodinum. Stillingar hennar og gagnagrunnur færast ekki yfir í RockWheel.",
  "aside_rename": "Endurnefna og setja upp",
  "aside_cancel": "Hætta við",
  "plist_apple_events": "RockWheel les spilunarlistamöppurnar þínar úr Music til að sýna þær á iPodnum þínum.",
  "plist_removable_volumes": "RockWheel les hvaða útgáfa fastbúnaðar þess er á iPodnum þínum.",
  "menu_about": "Um RockWheel",
  "menu_services": "Þjónustur",
  "menu_hide": "Fela RockWheel",
  "menu_hide_others": "Fela aðra",
  "menu_show_all": "Sýna allt",
  "menu_quit": "Hætta í RockWheel",
  "menu_file": "Skrá",
  "menu_close_window": "Loka glugga",
  "menu_edit": "Breyta",
  "menu_undo": "Afturkalla",
  "menu_redo": "Endurgera",
  "menu_cut": "Klippa",
  "menu_copy": "Afrita",
  "menu_paste": "Líma",
  "menu_select_all": "Velja allt",
  "menu_view": "Skoða",
  "menu_fullscreen": "Fullur skjár",
  "menu_window": "Gluggi",
  "menu_minimize": "Lágmarka",
  "menu_zoom": "Aðdráttur",
  "menu_help": "Hjálp",
  "menu_send_logs": "Senda atvikaskrár iPods…",
  "prompt_remove": "RockWheel vill fjarlægja ræsiforrit sitt af diski iPodsins þíns."
 },
 "eject": {
  "button": "Aftengja iPod",
  "label": "Aftengja iPodinn",
  "ejecting": {
   "mac": "Aftengi…",
   "windows": "Fjarlægi á öruggan hátt…"
  },
  "head": {
   "mac": "iPodinn hefur verið aftengdur",
   "windows": "iPodinn hefur verið fjarlægður á öruggan hátt"
  },
  "text": "Þú getur tekið hann úr sambandi núna. RockWheel uppfærir safnið sitt þegar hann ræsist, á meðan framvindustikan gengur.",
  "textPlain": "Þú getur tekið hann úr sambandi núna.",
  "busy": {
   "mac": "{pid, select, none {{by} er að nota iPodinn, svo hann var ekki aftengdur. Hættu í því, eða bíddu aðeins, og reyndu aftur.} other {{by} (PID {pid}) er að nota iPodinn, svo hann var ekki aftengdur. Hættu í því, eða bíddu aðeins, og reyndu aftur.}}",
   "windows": "{pid, select, none {{by} er að nota iPodinn, svo hann var ekki fjarlægður á öruggan hátt. Hættu í því, eða bíddu aðeins, og reyndu aftur.} other {{by} (PID {pid}) er að nota iPodinn, svo hann var ekki fjarlægður á öruggan hátt. Hættu í því, eða bíddu aðeins, og reyndu aftur.}}"
  },
  "busyUnknown": {
   "mac": "Eitthvað er að nota iPodinn, svo hann var ekki aftengdur. Lokaðu öllum gluggum á honum, bíddu aðeins og reyndu aftur.",
   "windows": "Eitthvað er að nota iPodinn, svo hann var ekki fjarlægður á öruggan hátt. Lokaðu öllum gluggum á honum, bíddu aðeins og reyndu aftur."
  },
  "failed": {
   "mac": "Ekki tókst að aftengja iPodinn: {error}",
   "windows": "Ekki tókst að fjarlægja iPodinn á öruggan hátt: {error}"
  }
 },
 "digitGroup": "1.234 12.345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel þarf Windows-sniðið (FAT32). Skiptin eyða öllu á iPodinum; þegar RockWheel er uppsett færir samstilling við iTunes tónlistina þína til baka.",
  "linux": "RockWheel þarf Windows-sniðið (FAT32). Skiptin eyða öllu á iPodinum; þegar RockWheel er uppsett færir samstilling við Finder á Mac eða iTunes á PC tónlistina þína til baka."
 },
 "misplacedHead": "Tónlistarsvæði þessa iPods er ekki þar sem iPod classic þarf það",
 "misplacedText": "RockWheel ræsist aðeins frá staðnum þar sem Apple setur svæðið. Að forsníða það aftur þar eyðir öllu á iPodinum.",
 "diskModeHead": "Ræstu iPodinn fyrst í diskham Apple",
 "diskModeText": "Slökktu á iPodinum (haltu Play inni). Kveiktu á honum og haltu strax miðjuhnappnum og Play inni þar til skjár diskhamsins birtist. Tengdu hann svo.",
 "unfinishedHead": "Skipti iPodsins yfir í Windows-sniðið kláruðust ekki",
 "unfinishedText": "RockWheel getur gert það aftur; það eyðir iPodinum. Ekki forsníða hann í Windows.",
 "versionAsk": {
  "head": "RockWheel gat ekki lesið hvaða hugbúnað frá Apple þessi iPod er með",
  "text": "Opnaðu Stillingar › Um á iPodinum. Línan Útgáfa verður að sýna {needs}.",
  "yes": "Þar stendur {needs}"
 },
 "bootloaderReplace": "Ræsiforrit RockWheel kemur í stað ræsiforrits Rockbox: það ræsist hljóðlaust, og Hold ræsir hugbúnað Apple.",
 "bootloaderReplaceLater": "Ræsiforrit Rockbox, ef það er á iPodinum, verður áfram þar til þú velur „Setja ræsiforrit upp aftur…“ eftir að skrárnar eru afritaðar. Ræsiforrit RockWheel ræsist hljóðlaust, og Hold ræsir hugbúnað Apple.",
 "reinstall": {
  "button": "Setja ræsiforrit upp aftur…"
 },
 "remove": {
  "button": "Fjarlægja RockWheel…",
  "head": "Fjarlægja RockWheel af þessum iPod?",
  "text": {
   "mac": "iPodinn ræsir aftur hugbúnað Apple. Tónlistin þín verður áfram. Mappa RockWheel verður líka áfram: eyddu henni í Finder ef þú vilt.",
   "windows": "iPodinn ræsir aftur hugbúnað Apple. Tónlistin þín verður áfram. Mappa RockWheel verður líka áfram: eyddu henni í Skráarkönnuði ef þú vilt.",
   "linux": "iPodinn ræsir aftur hugbúnað Apple. Tónlistin þín verður áfram. Mappa RockWheel verður líka áfram: eyddu henni í skráastjóranum ef þú vilt."
  },
  "go": "Fjarlægja",
  "done": "RockWheel hefur verið fjarlægt",
  "doneText": "Héðan í frá ræsir iPodinn hugbúnað Apple. Tónlistin þín er enn á honum."
 },
 "dfu": {
  "head": "Settu iPodinn í uppfærsluham",
  "why": "Ræsiforrit RockWheel fer í eigið minni iPodsins, við hlið hugbúnaðar Apple.",
  "whyRemove": "Ræsiforrit RockWheel fer úr eigin minni iPodsins, og hugbúnaður Apple ræsist eins og áður.",
  "steps": [
   "Hafðu iPodinn tengdan.",
   "Kveiktu á Hold-rofanum og slökktu svo á honum.",
   "Haltu Menu og miðjuhnappnum inni. Eftir um 6 sekúndur endurræsist iPodinn.",
   "Haltu áfram í um 8 sekúndur í viðbót, þar til skjárinn helst svartur. Slepptu svo."
  ],
  "waiting": "Bíð eftir iPodinum í uppfærsluham…",
  "release": "Slepptu hnöppunum.",
  "sending": "Sendi ræsiforrit RockWheel",
  "sendingRemove": "Fjarlægi ræsiforrit RockWheel",
  "listen": "Þú heyrir stutt, hátt píp, svo tvö píp, lágt og hátt, og iPodinn endurræsist.",
  "restarting": "iPodinn er að endurræsa sig",
  "done": "Ræsiforrit RockWheel er uppsett",
  "linuxAsk": "Kerfið biður einu sinni um lykilorðið þitt, svo RockWheel geti notað uppfærsluham iPodsins þar til þessi tölva endurræsist.",
  "refused": "iPodinn tók ekki við ræsiforritinu og ræsist eins og áður. Heyrðir þú einn lágan tón, eða tvo?",
  "oneTone": "Einn tónn",
  "twoTones": "Tveir tónar",
  "refusedOne": "Engu var breytt. Haltu Menu og miðjuhnappnum inni þar til iPodinn endurræsist, og reyndu svo aftur.",
  "refusedTwo": "Það er ekki pláss fyrir það í minni iPodsins. Sendu atvikaskrárnar; engu var breytt.",
  "outcomes": {
   "taken_over": {
    "mac": "Macinn þinn tók iPodinn fyrst yfir. Augnabliki eftir að iPod fer í uppfærsluham hleður macOS endurheimt Apple inn í hann, og þá getur RockWheel ekki notað hann. Engu var breytt. Haltu Menu og miðjuhnappnum inni þar til iPodinn endurræsist, og reyndu svo aftur.",
    "windows": "PC-tölvan þín tók iPodinn fyrst yfir. Augnabliki eftir að iPod fer í uppfærsluham hleður Windows endurheimt Apple inn í hann, og þá getur RockWheel ekki notað hann. Engu var breytt. Haltu Menu og miðjuhnappnum inni þar til iPodinn endurræsist, og reyndu svo aftur."
   },
   "not_sent": "Ræsiforritið náði ekki til iPodsins. Engu var breytt. Haltu Menu og miðjuhnappnum inni þar til iPodinn endurræsist, og reyndu svo aftur.",
   "damaged": "Ræsiminni iPodsins gæti verið skemmt. Endurheimtu hann í Finder eða iTunes: það eyðir honum. Tónlistin þín kemur aftur með samstillingu.",
   "no_return": "iPodinn hefur ekki komið aftur. Ef skjárinn sýnir RockWheel er ræsiforritið uppsett: veldu Samstilla á honum, eða stilltu Stillingar › Tengingar › USB á Samstilla.",
   "no_device": "iPodinn birtist ekki í uppfærsluham. Reyndu skrefin aftur.",
   "driver_missing": "Windows er ekki með rekil fyrir uppfærsluham iPodsins. Settu upp iTunes af vef Apple og reyndu svo aftur.",
   "permission": "RockWheel fékk ekki að nota uppfærsluham iPodsins.",
   "several_devices": "Fleiri en eitt tæki eru í uppfærsluham. Hafðu aðeins þennan iPod tengdan og reyndu svo aftur.",
   "other_ipod": "Annar iPod var tengdur, svo ekkert var sent. Hafðu aðeins þennan iPod tengdan og reyndu svo aftur.",
   "wrong_image": "Ræsiforrit þessara skráa er ekki eitt af þeim sem þetta RockWheel sendir. Engu var breytt."
  }
 }
});
