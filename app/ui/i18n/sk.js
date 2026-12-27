// RockWheel's window in sk: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("sk", {
 "checkButton": "Skontrolovať iPod",
 "checking": "Kontroluje sa…",
 "fromFolder": "Inštalovať z priečinka…",
 "footChecks": "Pri otvorení hľadá nové verzie",
 "about": "O aplikácii",
 "sendLogs": "Odoslať protokoly…",
 "showIn": {
  "mac": "Zobraziť vo Finderi",
  "windows": "Zobraziť v Prieskumníkovi",
  "linux": "Zobraziť v priečinku"
 },
 "download": "Stiahnutie {mb} MB",
 "searching": "Hľadá sa váš iPod…",
 "connectHead": "Pripojte svoj iPod",
 "connectText": {
  "mac": "Pripojte ho káblom. S pôvodným firmvérom by sa mal zobraziť vo Finderi; ak sa nezobrazí, najprv vo Finderi zapnite jeho používanie ako disku.",
  "windows": "Pripojte ho káblom. S pôvodným firmvérom by sa mal zobraziť v Prieskumníkovi; ak sa nezobrazí, najprv preň v iTunes zapnite „Povoliť používanie ako disk“.",
  "linux": "Pripojte ho káblom. S pôvodným firmvérom by sa mal zobraziť v správcovi súborov; ak nie, najprv preň zapnite používanie ako disk vo Finderi na Macu alebo v iTunes na PC."
 },
 "moreHead": "Je pripojených viac iPodov",
 "moreText": "{n, plural, one {Je pripojený # iPod. Nechajte pripojený len ten, na ktorý inštalujete.} few {Sú pripojené # iPody. Nechajte pripojený len ten, na ktorý inštalujete.} many {Je pripojených # iPodu. Nechajte pripojený len ten, na ktorý inštalujete.} other {Je pripojených # iPodov. Nechajte pripojený len ten, na ktorý inštalujete.}}",
 "macHead": {
  "mac": "Tento iPod je naformátovaný pre Mac",
  "windows": "Tento iPod nie je naformátovaný pre Windows"
 },
 "macText": {
  "mac": "RockWheel potrebuje formát Windows (FAT32). Zmena vymaže z iPodu všetko; keď bude RockWheel nainštalovaný, synchronizácia s Finderom vám hudbu vráti.",
  "windows": "RockWheel potrebuje formát Windows (FAT32). Obnovte iPod v iTunes na tomto počítači: tak dostane FAT32 a vymaže sa. Najprv ho synchronizujte, potom nainštalujte RockWheel.",
  "linux": "RockWheel potrebuje formát Windows (FAT32) a na Linuxe táto aplikácia zatiaľ formát zmeniť nevie. Obnovte iPod v iTunes na PC s Windows (to ho naformátuje na FAT32 a vymaže), alebo formát zmeňte pomocou RockWheel na Macu. Potom nainštalujte RockWheel."
 },
 "eraseHint": "Nič sa nevymaže, kým na ďalšej obrazovke nenapíšete ERASE.",
 "erase": {
  "head": "Vymazať tento iPod pre RockWheel?",
  "text": "{name, select, none {Zmena formátu iPodu na Windows (FAT32) z neho vymaže všetko: hudbu, fotky, podcasty a všetky súbory, ktoré na ňom máte.} other {Zmena formátu „{name}“ na Windows (FAT32) z neho vymaže všetko: hudbu, fotky, podcasty a všetky súbory, ktoré na ňom máte.}}",
  "steps": {
   "mac": [
    "Najprv ho synchronizujte s Finderom: len tak sa prehrania a hodnotenia od poslednej synchronizácie dostanú do vášho Macu.",
    "Keď bude RockWheel nainštalovaný, synchronizujte ho znova: hudba sa vráti z Macu. Fotky a súbory, ktoré sú len na iPode, nie."
   ],
   "windows": [
    "Najprv ho synchronizujte s iTunes: prehrania a hodnotenia od poslednej synchronizácie sa do vášho PC dostanú len takto.",
    "Keď bude RockWheel nainštalovaný, synchronizujte ho znova: hudba sa vráti z vášho PC. Fotky a súbory, ktoré sú len na iPode, nie."
   ],
   "linux": [
    "Najprv ho synchronizujte s Finderom alebo iTunes na počítači, s ktorým sa synchronizuje: prehrania a hodnotenia od poslednej synchronizácie sa do toho počítača dostanú len takto.",
    "Keď bude RockWheel nainštalovaný, synchronizujte ho tam znova: hudba sa vráti. Fotky a súbory, ktoré sú len na iPode, nie."
   ]
  },
  "stays": "{model, select, photo {Softvér od Apple zostáva na iPod photo vedľa RockWheelu.} classic {Softvér od Apple zostáva na iPod classic vedľa RockWheelu.} other {Softvér od Apple zostáva na iPod Video vedľa RockWheelu.}}",
  "label": "Na potvrdenie napíšte ERASE",
  "note": {
   "mac": "macOS sa spýta na heslo skôr, ako sa čokoľvek vymaže. Nechajte iPod pripojený, kým RockWheel nepovie, že je hotovo.",
   "windows": "Windows si vypýta povolenie skôr, ako sa čokoľvek vymaže. Nechajte iPod pripojený, kým RockWheel nepovie, že je hotovo.",
   "linux": "Systém sa spýta na heslo skôr, ako sa čokoľvek vymaže. Nechajte iPod pripojený, kým RockWheel nepovie, že je hotovo."
  },
  "cancel": "Zrušiť",
  "button": "Vymazať a nainštalovať"
 },
 "noVolumeHead": "Hudobný zväzok iPodu chýba",
 "noVolumeText": {
  "mac": "Mac vidí iPod, ale nepripojil jeho hudobný zväzok. Chvíľu počkajte alebo ho odpojte a znova pripojte. Ak sa ani potom nezobrazí, napríklad po vymazaní, ktoré nedobehlo, obnovte iPod vo Finderi: vyberte ho a kliknite na Obnoviť iPod.",
  "windows": "Windows vidí iPod, ale nepriradil mu písmeno jednotky. Možno je naformátovaný pre Mac: „Skontrolovať iPod“ to ukáže.",
  "linux": "Linux iPod vidí, ale nepripojil jeho hudobný zväzok. Otvorte iPod v správcovi súborov alebo ho odpojte a znova pripojte."
 },
 "cantReadText": {
  "mac": "RockWheel nemá povolenie čítať iPod. Povoľte to v Systémových nastaveniach › Súkromie a bezpečnosť › Súbory a priečinky › Vymeniteľné zväzky.",
  "windows": "RockWheel nemohol prečítať jednotku iPodu.",
  "linux": "RockWheel nemohol prečítať jednotku iPodu."
 },
 "classicRemountText": {
  "mac": "Hudobný zväzok iPodu je pripojený tak, že ho RockWheel nemôže použiť. RockWheel ho pripojí znova, keď začnete.",
  "windows": "Hudobný zväzok iPodu je pripojený tak, že ho RockWheel nemôže použiť. RockWheel ho pripojí znova, keď začnete.",
  "linux": "Hudobný zväzok iPodu je pripojený tak, že ho RockWheel nemôže použiť. RockWheel ho pripojí znova, keď začnete; Linux sa môže spýtať na heslo."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · voľné {free}}}",
 "gb": "{n} GB",
 "noDevice": "Žiadny iPod",
 "onYourIpod": "Na vašom iPode",
 "latest": "Najnovšia",
 "available": "Dostupná",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Len pôvodný firmvér",
 "kindDev": "Vývojová verzia",
 "kindUnfinished": "Nedokončená aktualizácia",
 "kindOther": "Firmvér pre iný prehrávač ({target})",
 "noRockWheel": "Žiadny",
 "versionUnknown": "Neznáma",
 "latestUnknown": "—",
 "latestOffline": "Nepodarilo sa skontrolovať",
 "latestChecking": "Kontroluje sa…",
 "noRelease": {
  "offline": "Tento počítač nie je pripojený k internetu, takže RockWheel nemožno stiahnuť. Skontrolujte pripojenie k internetu a skúste to znova.",
  "unreachable": "GitHub sa nepodarilo zastihnúť, takže RockWheel nemožno stiahnuť. Skontrolujte pripojenie k internetu a skúste to znova.",
  "answered": "GitHub odpovedal chybou (HTTP {status}), takže RockWheel nemožno stiahnuť. Skúste to neskôr."
 },
 "offers": {
  "install": "RockWheel {to} sa dá nainštalovať. Vaša hudba zostane na iPode, pôvodný firmvér tiež.",
  "rockbox": "Rockbox. Jeho nastavenia by sa uchovali v priečinku s názvom .rockbox-old.",
  "update": "Je dostupná aktualizácia {from} → {to}. Vaše nastavenia, knižnica a počty prehratí zostanú, ako sú.",
  "up_to_date": "iPod má najnovšiu verziu, {version}.",
  "newer": "{version} je novšia ako najnovšia vydaná verzia, {latest}.",
  "development_build": "Vývojová verzia: sama osebe nedostáva ponuku žiadnej verzie.",
  "unknown_version": "RockWheel, ale jeho verziu nemožno prečítať.",
  "no_release": "",
  "not_supported": "Tento iPod nie je podporovaný: RockWheel beží na iPode Video (5. a 5,5. generácia) a na iPode photo.",
  "no_build": "Najnovšia verzia {version} nemá RockWheel pre tento iPod.",
  "finish": "Aktualizácia na {to} sa nedokončila. Dovtedy iPod spúšťa svoju predchádzajúcu verziu."
 },
 "go": {
  "install": "Inštalovať RockWheel {to}",
  "update": "Aktualizovať na {to}",
  "reinstall": "Preinštalovať {version}",
  "finish": "Dokončiť aktualizáciu na {to}",
  "erase": "Vymazať a nainštalovať RockWheel…",
  "remount": "Znova pripojiť zväzok a pokračovať"
 },
 "passwordNote": {
  "mac": "macOS si vypýta vaše heslo, aby mohol čítať disk iPodu. „Skontrolovať iPod“ nič nezapisuje.",
  "windows": "Windows si vypýta vaše povolenie, aby mohol čítať disk iPodu. „Skontrolovať iPod“ nič nezapisuje.",
  "linux": "Systém si vypýta vaše heslo, aby otvoril disk iPodu. „Skontrolovať iPod“ nič nezapisuje."
 },
 "goNote": {
  "mac": "macOS si raz vypýta vaše heslo, aby skontroloval disk iPodu.",
  "windows": "Windows si raz vypýta vaše povolenie, aby skontroloval disk iPodu.",
  "linux": "Systém si vypýta vaše heslo, aby otvoril disk iPodu."
 },
 "cancelledNote": {
  "mac": "Zrušené. Nič sa nezmenilo.",
  "windows": "Zrušené. Nič sa nezmenilo.",
  "linux": "Zrušené. Nič sa nezmenilo. Ak ste pre tento účet ešte nenastavili heslo, ako na novom Steam Decku, otvorte Konsole a napíšte passwd."
 },
 "resultHead": "Výsledky kontroly",
 "resultRaw": "Úplná správa",
 "cancelled": {
  "mac": "Kontrola sa zrušila. Nič sa neprečítalo.",
  "windows": "Kontrola sa zrušila. Nič sa neprečítalo.",
  "linux": "Kontrola sa zrušila. Nič sa neprečítalo. Ak ste pre tento účet ešte nenastavili heslo, ako na novom Steam Decku, otvorte Konsole a napíšte passwd."
 },
 "failed": "Kontrola zlyhala: {error}",
 "rows": {
  "model": "Model",
  "format": "Formát",
  "bootloader": "Zavádzač",
  "partition": "Oddiel firmvéru",
  "sector": "Veľkosť sektora",
  "osos": "Hlavný obraz firmvéru",
  "next": "Ďalší obraz",
  "gap": "Miesto za zavádzačom",
  "maxBoot": "Najväčší zavádzač na mieste",
  "method": "Čítané cez",
  "patcherError": "ipodpatcher",
  "directError": "Priame čítanie",
  "refused": "Odmietnuté"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Iný iPod (model {number})",
 "formatWin": "Windows (FAT32), „winpod“",
 "formatMac": "Mac (HFS+), „macpod“",
 "bootloaderYes": "{name, select, none {Nainštalovaný, {n, plural, one {# bajt} few {# bajty} many {# bajtu} other {# bajtov}}} other {Nainštalovaný, {n, plural, one {# bajt} few {# bajty} many {# bajtu} other {# bajtov}} ({name})}}",
 "bootloaderNo": "Nenainštalovaný",
 "bootloaderUnknown": "Neznáme: disk sa nepodarilo prečítať",
 "bytes": "{n, plural, one {# bajt} few {# bajty} many {# bajtu} other {# bajtov}}",
 "osos": "na {offset}, dĺžka {length}, zavádzač na +{entry}",
 "methods": {
  "authopen": "authopen systému macOS",
  "direct": "priame čítanie",
  "helper": "pomocný program",
  "classic": "vlastné súbory iPodu"
 },
 "run": {
  "headUpdate": "Aktualizácia na {version}",
  "headFinish": "Dokončovanie aktualizácie na {version}",
  "headFolder": "Inštalácia z priečinka",
  "sub": "Nechajte iPod pripojený.",
  "files": {
   "now": "Sťahuje sa {version}",
   "nowFolder": "Kontrolujú sa súbory",
   "done": "Stiahnuté a skontrolované",
   "doneFolder": "Súbory skontrolované"
  },
  "ipod": {
   "now": "Kontroluje sa iPod",
   "nowNote": {
    "mac": "macOS žiada vaše heslo",
    "windows": "Windows žiada povolenie",
    "linux": "Systém žiada vaše heslo"
   },
   "done": "iPod skontrolovaný",
   "doneNote": "{model, select, photo {iPod photo, pripravený na aktualizáciu} classic {iPod classic, pripravený na aktualizáciu} other {iPod Video, pripravený na aktualizáciu}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, pripravený na RockWheel} classic {iPod classic, pripravený na RockWheel} other {iPod Video, pripravený na RockWheel}}"
  },
  "erase": {
   "now": "Vymazávanie iPodu a formátovanie pre Windows",
   "nowNote": "Neodpájajte iPod",
   "done": "Vymazaný a naformátovaný pre Windows",
   "checked": "{model, select, photo {iPod photo, naformátovaný pre Mac} classic {iPod classic, pripravený na naformátovanie} other {iPod Video, naformátovaný pre Mac}}"
  },
  "prepare": {
   "now": "iPod sa pripravuje na spúšťanie RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows znova žiada povolenie"
   },
   "done": "iPod je pripravený spúšťať RockWheel",
   "doneNote": "Vlastný firmvér iPodu tiež zostane"
  },
  "copy": "Kopíruje sa RockWheel {version}",
  "check": "Kontroluje sa kópia",
  "eject": {
   "mac": "Vysúva sa",
   "windows": "Bezpečne sa odstraňuje"
  },
  "filesOf": "{total, plural, one {{done} z # súboru} few {{done} z # súborov} many {{done} z # súboru} other {{done} z # súborov}}",
  "mbOf": "{done} z {total} MB",
  "stop": "Zastaviť",
  "stopping": "Zastaví sa po tomto súbore…"
 },
 "done": {
  "head": "RockWheel {version} je na vašom iPode",
  "ejected": {
   "mac": "iPod je vysunutý.",
   "windows": "iPod je bezpečne odstránený."
  },
  "next": "Odpojte iPod. Sám sa reštartuje do verzie {version}.",
  "firstSteps": {
   "mac": [
    "Odpojte iPod. Ak sa sám nereštartuje, podržte Menu a stredné tlačidlo, kým sa nereštartuje.",
    "Znova ho pripojte. Vo Finderi sa zobrazí ako iPod: synchronizujte odtiaľ hudbu. Vo Finderi nevyberajte Obnoviť: to iPod vymaže a odstráni RockWheel.",
    "Odpojte ho. Knižnica sa načíta, kým beží ukazovateľ priebehu."
   ],
   "windows": [
    "Odpojte iPod. Ak sa sám nereštartuje, podržte Menu a stredné tlačidlo, kým sa nereštartuje.",
    "Znova ho pripojte. V iTunes sa zobrazí ako iPod: synchronizujte odtiaľ hudbu. V iTunes nevyberajte Obnoviť: to iPod vymaže a odstráni RockWheel.",
    "Odpojte ho. Knižnica sa načíta, kým beží ukazovateľ priebehu."
   ],
   "linux": [
    "Odpojte iPod. Ak sa sám nereštartuje, podržte Menu a stredné tlačidlo, kým sa nereštartuje.",
    "Znova ho pripojte. Synchronizujte hudbu cez Finder na Macu alebo iTunes na PC, alebo naň skopírujte skladby v správcovi súborov: iPod ich pridá do svojej knižnice. Neobnovujte ho: to iPod vymaže a odstráni RockWheel.",
    "Odpojte ho. Knižnica sa načíta, kým beží ukazovateľ priebehu."
   ]
  },
  "convertedStep": "Znova ho pripojte. Vo Finderi sa zobrazí ako iPod: synchronizujte ho tam a hudba sa vráti z vášho Macu. Vo Finderi nevyberajte Obnoviť: to iPod vymaže a odstráni RockWheel.",
  "firstNote": "{model, select, photo {Ak chcete namiesto toho spustiť pôvodný firmvér, pri štarte zapnite prepínač Hold.} classic {Ak chcete namiesto toho spustiť softvér od Apple, pri štarte zapnite prepínač Hold.} other {Ak chcete namiesto toho spustiť pôvodný firmvér, napríklad kvôli videu, pri štarte zapnite prepínač Hold.}}",
  "rewritten": "{n, plural, one {# súbor sa zapísal dvakrát: prvá kópia sa neprečítala rovnako.} few {# súbory sa zapísali dvakrát: prvá kópia sa neprečítala rovnako.} many {# súboru sa zapísalo dvakrát: prvá kópia sa neprečítala rovnako.} other {# súborov sa zapísalo dvakrát: prvá kópia sa neprečítala rovnako.}}",
  "gamesMissing": "Tieto súbory nemajú hry navyše, takže hry zostali, ako boli.",
  "button": "Hotovo",
  "classicNote": {
   "mac": "Vo Finderi nevoľte Aktualizovať ani Obnoviť: aktualizácia odstráni zavádzač RockWheelu a obnovenie iPod vymaže.",
   "windows": "V iTunes nevoľte Aktualizovať ani Obnoviť: aktualizácia odstráni zavádzač RockWheelu a obnovenie iPod vymaže.",
   "linux": "Vo Finderi ani v iTunes nevoľte Aktualizovať ani Obnoviť: aktualizácia odstráni zavádzač RockWheelu a obnovenie iPod vymaže."
  },
  "bootloaderOffered": "Zavádzač tohto iPodu možno ešte nie je ten od RockWheelu: „Preinštalovať zavádzač…“ ho nahrá cez režim aktualizácie iPodu.",
  "bootloaderIfApple": "Odpojte iPod. Jeho súbory sú aktualizované. Ak potom spustí softvér od Apple, „Preinštalovať zavádzač…“ doň nahrá zavádzač RockWheelu.",
  "rockboxBootloaderStays": "Odpojte iPod. Jeho súbory sú aktualizované a zavádzač Rockboxu, ak ho iPod má, ich spustí. „Preinštalovať zavádzač…“ ho nahradí zavádzačom RockWheelu, ktorý sa nahrá aj vtedy, keď sa namiesto toho spustí softvér od Apple.",
  "descriptionUnread": {
   "mac": "Finder bude tento iPod ukazovať ako model so 120 GB: RockWheel tentoraz neprečítal, ako sa iPod sám opisuje. Napravíte to, keď iPod pripojíte znova v diskovom režime Apple a spustíte RockWheel.",
   "windows": "iTunes bude tento iPod ukazovať ako model so 120 GB: RockWheel tentoraz neprečítal, ako sa iPod sám opisuje. Napravíte to, keď iPod pripojíte znova v diskovom režime Apple, spustíte RockWheel a povolíte mu to, keď sa Windows opýta.",
   "linux": "Finder aj iTunes budú tento iPod ukazovať ako model so 120 GB: RockWheel tentoraz neprečítal, ako sa iPod sám opisuje. Napravíte to, keď iPod pripojíte znova v diskovom režime Apple, spustíte RockWheel a zadáte heslo, keď sa systém opýta."
  },
  "descriptionUnsaved": {
   "mac": "Finder bude tento iPod ukazovať ako model so 120 GB: RockWheel nemohol uložiť, ako sa iPod sám opisuje.",
   "windows": "iTunes bude tento iPod ukazovať ako model so 120 GB: RockWheel nemohol uložiť, ako sa iPod sám opisuje.",
   "linux": "Finder aj iTunes budú tento iPod ukazovať ako model so 120 GB: RockWheel nemohol uložiť, ako sa iPod sám opisuje."
  }
 },
 "errors": {
  "no_room": {
   "head": "iPod potrebuje o {short_mb} MB voľného miesta viac",
   "text": {
    "mac": "Uvoľnite trochu miesta (odstráňte niekoľko albumov vo Finderi) a skúste to znova. Na iPode sa nič nezmenilo.",
    "windows": "Uvoľnite trochu miesta (odstráňte niekoľko albumov v iTunes) a skúste to znova. Na iPode sa nič nezmenilo.",
    "linux": "Uvoľnite trochu miesta (odstráňte z iPodu časť hudby) a skúste to znova. Na iPode sa nič nezmenilo."
   }
  },
  "download": {
   "head": "RockWheel sa nepodarilo stiahnuť",
   "text": "Skontrolujte pripojenie k internetu a stlačte Pokračovať."
  },
  "damaged": {
   "head": "Stiahnutý súbor je poškodený",
   "text": "Kontrolné súčty nesúhlasia, takže sa nič neskopírovalo. Skúste to neskôr."
  },
  "unknown_bootloader": {
   "head": "Zavádzač nie je ten očakávaný",
   "text": "Zavádzač tejto verzie nie je žiadny z tých, ktoré aplikácia pozná. Nič sa neskopírovalo."
  },
  "missing": {
   "head": "Ten priečinok nemá RockWheel pre tento iPod",
   "text": "Vyberte priečinok verzie RockWheel alebo priečinok zostavy, v ktorom je rockbox.zip."
  },
  "no_build": {
   "head": "Táto verzia nemá RockWheel pre tento iPod",
   "text": "Nainštalujte z priečinka s RockWheel pre tento iPod alebo počkajte na verziu, ktorá ho má. Nič sa nezmenilo."
  },
  "archive": {
   "head": "Súbory sa nedajú prečítať",
   "text": "Archív s firmvérom je poškodený alebo to nie je RockWheel pre tento iPod. Nič sa neskopírovalo."
  },
  "files": {
   "head": "Súbory sa nedajú prečítať",
   "text": "Skopírujte správu na nahlásenie problému."
  },
  "no_ipod": {
   "head": "iPod nie je pripojený",
   "text": "Pripojte ho a stlačte Pokračovať."
  },
  "no_volume": {
   "head": "Hudobný zväzok iPodu chýba",
   "text": "Chvíľu počkajte alebo iPod odpojte a znova pripojte, potom stlačte Pokračovať."
  },
  "more_than_one": {
   "head": "Je pripojených viac iPodov",
   "text": "Nechajte pripojený len ten, na ktorý inštalujete."
  },
  "mac_formatted": {
   "head": {
    "mac": "Tento iPod je naformátovaný pre Mac",
    "windows": "Tento iPod nie je naformátovaný pre Windows"
   },
   "text": {
    "mac": "RockWheel potrebuje formát Windows (FAT32). Vráťte sa a zvoľte Vymazať a nainštalovať RockWheel…, aby ste ho zmenili. Nič sa nezmenilo.",
    "windows": "RockWheel potrebuje formát Windows (FAT32). Obnovte iPod v iTunes na tomto počítači: tak dostane FAT32 a vymaže sa. Nič sa nezmenilo.",
    "linux": "RockWheel potrebuje formát Windows (FAT32) a na Linuxe táto aplikácia zatiaľ formát zmeniť nevie. Obnovte iPod v iTunes na PC s Windows, alebo formát zmeňte pomocou RockWheel na Macu. Nič sa nezmenilo."
   }
  },
  "erase_failed": {
   "head": "iPod sa nepodarilo vymazať",
   "text": "Nový formát sa nezapísal: iPod je ako predtým, naformátovaný pre Mac, s vašou hudbou. Znova ho pripojte a skúste to znova."
  },
  "erase_half": {
   "head": "iPod zostal napoly vymazaný",
   "text": "Na jeho disku teraz nie je celý ani jeden formát. Obnovte ho vo Finderi: vyberte iPod a kliknite na Obnoviť iPod, čím znova dostane softvér od Apple a formát Mac. Potom RockWheel spustite znova. Ak Finder iPod nevidí, najprv ho prepnite do diskového režimu: držte Menu a Select, kým sa nereštartuje, potom Select a Play."
  },
  "format_failed": {
   "head": "iPod sa nepodarilo naformátovať",
   "text": "Je vymazaný a jeho nový zväzok s hudbou sa nepodarilo zapísať. Obnovte ho vo Finderi: vyberte iPod a kliknite na Obnoviť iPod. Potom RockWheel spustite znova."
  },
  "erase_not_seen": {
   "head": "Mac nevidel nový formát iPodu",
   "text": "iPod je vymazaný a naformátovaný pre Windows a softvér od Apple sa na ňom ďalej spúšťa. Odpojte ho, znova pripojte a spustite RockWheel: inštalácia bude pokračovať odtiaľ. Keď bude RockWheel nainštalovaný, synchronizujte iPod s Finderom, aby ste dostali hudbu späť."
  },
  "convert_refused": {
   "head": "RockWheel nemôže zmeniť formát tohto iPodu",
   "text": "Jeho disk nie je rozdelený tak, ako RockWheel pri iPode Video, photo alebo classic čaká, takže sa nič nevymazalo. Skopírujte správu pre issue."
  },
  "not_supported": {
   "head": "Tento iPod nie je podporovaný",
   "text": "RockWheel beží na iPode Video (5. a 5,5. generácia), iPode photo a iPode classic. Nič sa nezmenilo."
  },
  "not_supported_layout": {
   "head": "Tento iPod nie je podporovaný",
   "text": {
    "mac": "RockWheel beží na iPode Video (5. a 5,5. generácia) a na iPode photo a disk tohto iPodu nie je usporiadaný ako ich. Ak je to jeden z nich, obnovte ho vo Finderi (tým sa vymaže) a potom nainštalujte RockWheel. Nič sa nezmenilo.",
    "windows": "RockWheel beží na iPode Video (5. a 5,5. generácia) a na iPode photo a disk tohto iPodu nie je usporiadaný ako ich. Ak je to jeden z nich, obnovte ho v iTunes alebo Apple Devices (tým sa vymaže) a potom nainštalujte RockWheel. Nič sa nezmenilo.",
    "linux": "RockWheel beží na iPode Video (5. a 5,5. generácia) a iPode photo a disk tohto iPodu nie je usporiadaný ako ich. Ak je to jeden z nich, obnovte ho vo Finderi na Macu alebo v iTunes na PC (to ho vymaže) a potom nainštalujte RockWheel. Nič sa nezmenilo."
   }
  },
  "old_firmware": {
   "head": "Tento iPod najprv potrebuje najnovší softvér od Apple",
   "text": {
    "mac": "Má softvér Apple {has} a RockWheel potrebuje {needs}. Vyberte iPod vo Finderi a kliknite na Aktualizovať, nie na Obnoviť: aktualizácia zachová vašu hudbu. Potom spustite RockWheel znova. Nič sa nezmenilo.",
    "windows": "Má softvér Apple {has} a RockWheel potrebuje {needs}. Vyberte iPod v iTunes a kliknite na Aktualizovať, nie na Obnoviť: aktualizácia zachová vašu hudbu. Potom spustite RockWheel znova. Nič sa nezmenilo.",
    "linux": "Má softvér Apple {has} a RockWheel potrebuje {needs}. Vyberte iPod vo Finderi na Macu alebo v iTunes na PC a kliknite na Aktualizovať, nie na Obnoviť: aktualizácia zachová vašu hudbu. Potom spustite RockWheel znova. Nič sa nezmenilo."
   },
   "classicWhy": "Aktualizujte ho skôr, ako nainštalujete RockWheel: neskoršia aktualizácia odstráni zavádzač RockWheelu."
  },
  "unreadable": {
   "head": "iPod sa nedá prečítať",
   "text": "Znova ho pripojte a stlačte Pokračovať."
  },
  "not_allowed": {
   "head": "Heslo nebolo prijaté",
   "text": {
    "mac": "Na čítanie a prípravu disku iPodu treba heslo správcu. Nič sa nezmenilo.",
    "windows": "Na čítanie a prípravu disku iPodu treba heslo správcu. Nič sa nezmenilo.",
    "linux": "Na čítanie a prípravu disku iPodu treba heslo správcu. Nič sa nezmenilo. Ak ste pre tento účet ešte nenastavili heslo, ako na novom Steam Decku, otvorte Konsole a napíšte passwd."
   }
  },
  "no_password": {
   "head": "Systém si nemohol vypýtať vaše heslo",
   "text": "Na otvorenie disku iPodu je potrebné vaše heslo. Na Steam Decku si ho najprv nastavte: otvorte Konsole a napíšte passwd. Potom to skúste znova. Nič sa nezmenilo."
  },
  "no_udisks": {
   "head": "RockWheel potrebuje udisks2",
   "text": "iPod nájde a otvorí cez udisks2, ktorý na tomto počítači nebeží. Nainštalujte balík udisks2 svojho systému alebo nainštalujte RockWheel skriptom v termináli."
  },
  "no_bootloader_file": {
   "head": "Tieto súbory nemôžu pripraviť nový iPod",
   "text": "Prvá inštalácia potrebuje zavádzač z verzie pre tento iPod. Vyberte priečinok verzie alebo nainštalujte najnovšiu verziu. Nič sa nezmenilo."
  },
  "prepare_refused": {
   "head": "iPod sa nedá pripraviť",
   "text": "Jeho firmvér nie je usporiadaný podľa očakávania. Skopírujte správu na nahlásenie problému. Nič sa nezmenilo."
  },
  "restore_ipod": {
   "head": "RockWheel sa nedá nainštalovať do firmvéru tohto iPodu",
   "text": {
    "mac": "Jeho oddiel firmvéru je usporiadaný tak, že ho inštalátor nedokáže bezpečne zmeniť, a preto sa nič nezmenilo. Obnovenie iPodu vo Finderi ho usporiada znova: vyberte ho a kliknite na Obnoviť iPod. Tým sa iPod vymaže a odstránia sa zmeny, ktoré v jeho softvéri od Apple urobili iné aplikácie; potom hudbu znova synchronizujte. Potom nainštalujte RockWheel.",
    "windows": "Jeho oddiel firmvéru je usporiadaný tak, že ho inštalátor nedokáže bezpečne zmeniť, a preto sa nič nezmenilo. Obnovenie iPodu v iTunes alebo Apple Devices ho usporiada znova. Tým sa iPod vymaže a odstránia sa zmeny, ktoré v jeho softvéri od Apple urobili iné aplikácie; potom hudbu znova synchronizujte. Potom nainštalujte RockWheel.",
    "linux": "Oddiel s firmvérom je usporiadaný tak, že ho inštalátor nemôže bezpečne zmeniť, a tak sa nič nezmenilo. Obnovenie iPodu vo Finderi na Macu alebo v iTunes na PC ho usporiada znova. To iPod vymaže a odstráni zmeny, ktoré v softvéri Apple na ňom urobili iné aplikácie; hudbu naň potom vráťte. Potom nainštalujte RockWheel."
   }
  },
  "cut_short": {
   "head": "Posledná inštalácia sa prerušila",
   "text": {
    "mac": "Kópia toho, čo tá inštalácia zmenila, je na tomto počítači poškodená alebo chýba, takže ju RockWheel nemôže dokončiť ani vrátiť. Firmvér iPodu môže byť zmenený len napoly: obnovte iPod vo Finderi (vyberte ho a kliknite na Obnoviť iPod; tým sa vymaže) a potom nainštalujte RockWheel.",
    "windows": "Kópia toho, čo tá inštalácia zmenila, je na tomto počítači poškodená alebo chýba, takže ju RockWheel nemôže dokončiť ani vrátiť. Firmvér iPodu môže byť zmenený len napoly: obnovte iPod v iTunes alebo Apple Devices (tým sa vymaže) a potom nainštalujte RockWheel.",
    "linux": "Kópia toho, čo tá inštalácia zmenila, je v tomto počítači poškodená alebo chýba, a tak ju RockWheel nemôže dokončiť ani vrátiť. Firmvér iPodu môže byť zmenený napoly: obnovte iPod vo Finderi na Macu alebo v iTunes na PC (to ho vymaže) a potom nainštalujte RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel nemohol uložiť zálohu",
   "text": "Najprv na tomto počítači uloží kópiu toho, čo mení, a to sa nepodarilo. Nič sa nezmenilo."
  },
  "backup_room": {
   "head": "Na tomto počítači nie je miesto na zálohu",
   "text": "Skôr ako RockWheel iPod zmení, uloží na tomto počítači kópiu toho, čo mení, a na to potrebuje {short_mb} MB voľného miesta. Uvoľnite trochu miesta a stlačte Pokračovať. Nič sa nezmenilo."
  },
  "unmount": {
   "head": "iPod sa používa",
   "text": "{by, select, none {Zavrite všetky okná na iPode a stlačte Pokračovať. Nič sa nezmenilo.} other {iPod používa {by}. Ukončite ho a stlačte Pokračovať. Nič sa nezmenilo.}}"
  },
  "rolled_back": {
   "head": "iPod sa nepodarilo pripraviť",
   "text": "Zapísané údaje sa neprečítali rovnako, takže RockWheel vrátil iPod do pôvodného stavu. Znova ho pripojte a stlačte Pokračovať pre ďalší pokus."
  },
  "restore_failed": {
   "head": "iPod zostal napoly pripravený",
   "text": "RockWheel na tomto počítači uložil, čo zmenil. Znova pripojte iPod a stlačte Pokračovať: najprv zmenu dokončí alebo vráti. Ak sa iPod medzitým nespustí, jeho režim disku stále funguje: pri reštarte podržte stredné tlačidlo a Play."
  },
  "backup_copy": {
   "head": "RockWheel nemohol uložiť svoju zálohu",
   "text": "Zálohu iPodu sa nepodarilo skopírovať do vlastného priečinka aplikácie, takže zostala tam, kde uvádza správa. Skopírujte správu na nahlásenie problému."
  },
  "fda_refused": {
   "head": "macOS stále odmieta disk iPodu",
   "text": "Plný prístup k disku je zapnutý, a macOS napriek tomu nepustil RockWheel k disku iPodu. Skopírujte správu na nahlásenie problému. Nič sa nezmenilo."
  },
  "prepare_failed": {
   "head": "iPod sa nepodarilo pripraviť",
   "text": "Na iPode sa nič nezmenilo. Podrobnosti uvádzajú prečo; stlačte Pokračovať pre ďalší pokus, a ak sa to zopakuje, skopírujte správu."
  },
  "check_unknown": {
   "head": "Disk iPodu sa nepodarilo prečítať",
   "text": "Znova pripojte iPod a stlačte Pokračovať. Nič sa nezmenilo."
  },
  "check_failed": {
   "head": "iPod sa nepodarilo skontrolovať",
   "text": "Znova pripojte iPod a stlačte Pokračovať. Nič sa nezmenilo."
  },
  "ipod_changed": {
   "head": "iPod sa zmenil",
   "text": "Pripojte len iPod, s ktorým ste začali, potom to skúste znova."
  },
  "write": {
   "head": "Kopírovanie sa zastavilo",
   "text": "Znova pripojte iPod a stlačte Pokračovať: aktualizácia odtiaľto pokračuje. Dovtedy iPod spúšťa svoju predchádzajúcu verziu."
  },
  "full": {
   "head": "iPod je plný",
   "text": "Uvoľnite trochu miesta a stlačte Pokračovať. Dovtedy iPod spúšťa svoju predchádzajúcu verziu."
  },
  "read": {
   "head": "Kópiu sa nepodarilo znova prečítať",
   "text": "Znova pripojte iPod a stlačte Pokračovať, aby sa skontrolovala znova."
  },
  "remount": {
   "head": "Kópiu sa nepodarilo skontrolovať",
   "text": "{by, select, none {Zavrite všetky okná Findera na iPode a stlačte Pokračovať.} other {iPod používa {by}. Ukončite ho a stlačte Pokračovať.}}",
   "lost": "Hudobný zväzok iPodu sa znova nepripojil po tom, čo ho RockWheel kvôli kontrole odpojil. Znova pripojte iPod a stlačte Pokračovať, aby sa kópia skontrolovala znova.",
   "otherDisk": "Zväzok iPodu sa vrátil na disku, o ktorom RockWheel nemôže potvrdiť, že je to tento iPod, a tak sa z neho nič nečítalo. Pripojte len iPod, s ktorým ste začali, a stlačte Pokračovať.",
   "busy": "Zväzok iPodu zostal používaný, takže ho nebolo možné kvôli kontrole odpojiť, a macOS neuviedol, čo ho používa. Ukončite každú aplikáciu, ktorá môže iPod používať, a stlačte Pokračovať."
  },
  "mismatch": {
   "head": "Kópia dvakrát nesúhlasila",
   "text": "Súbor sa po novom zápise prečítal inak. iPod môže mať problém s diskom: skopírujte správu na nahlásenie problému a potom stlačte Pokračovať pre ešte jeden pokus."
  },
  "generic": {
   "head": "Niečo sa pokazilo",
   "text": "Skopírujte správu na nahlásenie problému."
  },
  "afterErase": "iPod je vymazaný a má teraz formát Windows; softvér od Apple sa na ňom ďalej spúšťa. Kliknite na Pokračovať a nainštalujte RockWheel. Keď bude nainštalovaný, synchronizujte iPod s Finderom, aby ste dostali hudbu späť.",
  "erasedNote": "iPod je už vymazaný a má formát Windows: keď bude RockWheel nainštalovaný, synchronizujte ho s Finderom, aby ste dostali hudbu späť.",
  "nothingChanged": "Nič sa nezmenilo.",
  "cancelledHead": "Okno s heslom bolo zrušené",
  "classic_erase_failed": {
   "head": "iPod sa nepodarilo vymazať",
   "text": "Nový formát sa neujal: iPod je ako predtým, aj s vašou hudbou. Pripojte ho znova a skúste to znova."
  },
  "classic_unfinished": {
   "head": "Prechod iPodu na formát Windows sa nedokončil",
   "text": "iPod je vymazaný. Pripojte ho znova v diskovom režime Apple a spustite RockWheel: naformátuje iPod ešte raz. Neformátujte ho vo Windows."
  },
  "classic_damaged": {
   "head": "Disk iPodu sa nepodarilo vrátiť do pôvodného stavu",
   "text": "iPod je vymazaný. Obnovte ho vo Finderi alebo v iTunes: to ho znova naformátuje a synchronizácia vám hudbu vráti. Skopírujte správu pre issue."
  },
  "classic_not_seen": {
   "head": "Počítač nový formát iPodu nevidel",
   "text": "iPod je vymazaný a naformátovaný pre Windows. Odpojte ho, pripojte znova v diskovom režime Apple a spustite RockWheel: odtiaľ ho nainštaluje."
  },
  "remove_failed": {
   "head": "RockWheel sa nepodarilo odstrániť",
   "text": "Nič sa nezmenilo. Podrobnosti uvádzajú prečo."
  },
  "remove_damaged": {
   "head": "Firmvérový oddiel iPodu môže byť poškodený",
   "text": "Zapísané údaje sa neprečítali rovnako a pôvodný obsah sa nepodarilo vrátiť. Obnovte iPod vo Finderi alebo v iTunes: to ho vymaže a synchronizácia vám hudbu vráti. Skopírujte správu pre issue."
  },
  "remove_nothing": {
   "head": "Na tomto iPode nie je zavádzač RockWheelu",
   "text": "Už spúšťa softvér od Apple. Nič sa nezmenilo."
  }
 },
 "stopped": {
  "head": "Zastavené",
  "text": "Aktualizácia nie je dokončená. Dovtedy iPod spúšťa svoju predchádzajúcu verziu. Aplikácia nabudúce ponúkne jej dokončenie.",
  "textEarly": "Na iPode sa nič nezmenilo."
 },
 "copyReport": "Kopírovať správu",
 "copied": "Skopírované",
 "continueButton": "Pokračovať",
 "finishButton": "Dokončiť aktualizáciu",
 "back": "Späť",
 "details": "Podrobnosti",
 "fda": {
  "head": "Povoľte RockWheel prístup k disku iPodu",
  "text": "macOS nedovolil RockWheel čítať ani pripraviť disk iPodu, ani s vaším heslom. Raz potrebuje plný prístup k disku:",
  "steps": [
   "Otvorte Systémové nastavenia › Súkromie a bezpečnosť › Plný prístup k disku.",
   "Zapnite RockWheel. Ak nie je v zozname, pridajte ho tlačidlom +: je v priečinku Aplikácie.",
   "Ak macOS požiada o ukončenie RockWheel, povoľte to a znova ho otvorte.",
   "Stlačte Skúsiť znova."
  ],
  "open": "Otvoriť nastavenia",
  "again": "Skúsiť znova",
  "note": "RockWheel ho používa len pre disk iPodu. Prístup potom môžete znova vypnúť."
 },
 "options": {
  "head": "Možnosti",
  "games": {
   "title": "Hry navyše",
   "text": "Osem hier z Rockboxu v Doplnky › Hry, aktualizovaných s každou aktualizáciou.",
   "always": "{games} sú vždy k dispozícii.",
   "pendingOn": "Hry navyše sa pridajú pri inštalácii alebo aktualizácii.",
   "pendingOff": "Hry navyše sa odstránia pri inštalácii alebo aktualizácii.",
   "pendingAdd": "{n, plural, one {Hra {games} sa pridá pri inštalácii alebo aktualizácii.} few {{games} sa pridajú pri inštalácii alebo aktualizácii.} many {{games} sa pridajú pri inštalácii alebo aktualizácii.} other {{games} sa pridajú pri inštalácii alebo aktualizácii.}}",
   "pendingDrop": "{n, plural, one {Hra {games} sa odstráni pri inštalácii alebo aktualizácii.} few {{games} sa odstránia pri inštalácii alebo aktualizácii.} many {{games} sa odstránia pri inštalácii alebo aktualizácii.} other {{games} sa odstránia pri inštalácii alebo aktualizácii.}}",
   "noIpod": "Na výber pripojte iPod.",
   "noGames": "Najnovšia verzia nemá ďalšie hry pre tento iPod.",
   "names": {
    "2048": "2048",
    "bubbles": "Bubliny",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Tehly",
    "solitaire": "Pasiáns",
    "jewels": "Drahokamy",
    "minesweeper": "Míny",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Priečinky playlistov",
   "text": {
    "mac": "Finder nesynchronizuje priečinky playlistov do tohto iPodu. Preneste ich z Hudby a zobrazia sa po ďalšej synchronizácii.",
    "windows": "iTunes nesynchronizuje priečinky playlistov do tohto iPodu. Preneste ich z iTunes a zobrazia sa po ďalšej synchronizácii."
   },
   "more": {
    "mac": "Keď priečinky zmeníte, preneste ich znova. Na iPod idú len názvy priečinkov a to, ktoré playlisty sú v nich.",
    "windows": "Keď priečinky zmeníte, preneste ich znova. Na iPod idú len názvy priečinkov a to, ktoré playlisty sú v nich."
   },
   "hint": {
    "mac": "macOS sa raz spýta, či môže RockWheel čítať vaše playlisty v Hudbe.",
    "windows": "Treba iTunes z webu Apple: verziu z Microsoft Store nemožno čítať."
   },
   "go": {
    "mac": "Preniesť z Hudby",
    "windows": "Preniesť z iTunes"
   },
   "reading": {
    "mac": "Čítajú sa vaše playlisty v Hudbe…",
    "windows": "Čítajú sa vaše playlisty v iTunes…"
   },
   "done": "{folders, plural, one {Na iPod sa preniesol # priečinok s {playlists, plural, one {# playlistom} few {# playlistami} many {# playlistu} other {# playlistami}}. Zobrazí sa po ďalšej synchronizácii.} few {Na iPod sa preniesli # priečinky s {playlists, plural, one {# playlistom} few {# playlistami} many {# playlistu} other {# playlistami}}. Zobrazia sa po ďalšej synchronizácii.} many {Na iPod sa prenieslo # priečinka s {playlists, plural, one {# playlistom} few {# playlistami} many {# playlistu} other {# playlistami}}. Zobrazia sa po ďalšej synchronizácii.} other {Na iPod sa prenieslo # priečinkov s {playlists, plural, one {# playlistom} few {# playlistami} many {# playlistu} other {# playlistami}}. Zobrazia sa po ďalšej synchronizácii.}}",
   "none": {
    "mac": "Hudba nemá žiadne priečinky playlistov, takže sa nič nezapísalo: iPod si nechá priečinky, ktoré má. Ak sa Hudba práve otvorila, počkajte, kým sa načíta knižnica, a skúste to znova.",
    "windows": "iTunes nemá žiadne priečinky playlistov, takže sa nič nezapísalo: iPod si nechá priečinky, ktoré má. Ak sa iTunes práve otvoril, počkajte, kým sa načíta knižnica, a skúste to znova."
   },
   "needsRockWheel": "Najprv nainštalujte RockWheel, pretože priečinky idú do jeho vlastného priečinka na iPode.",
   "openAutomation": "Otvoriť nastavenia",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel nemá povolenie čítať Hudbu. V Systémových nastaveniach › Súkromie a bezpečnosť › Automatizácia zapnite Hudbu pod RockWheel a skúste to znova. Nič sa nezapísalo.",
     "windows": "iTunes odmietol. Nič sa nezapísalo."
    },
    "no_answer": {
     "mac": "Hudba neodpovedala. Otvorte Hudbu, zavrite všetky okná, ktoré zobrazuje, a skúste to znova. Nič sa nezapísalo.",
     "windows": "iTunes neodpovedal. Otvorte iTunes, zavrite všetky okná, ktoré zobrazuje, a skúste to znova. Nič sa nezapísalo."
    },
    "no_itunes": "iTunes sa nepodarilo zastihnúť. Nainštalujte iTunes z webu Apple (verziu z Microsoft Store nemožno čítať), raz ho otvorte a skúste to znova. Nič sa nezapísalo.",
    "unreadable": {
     "mac": "Odpoveď Hudby sa nedá prečítať. Nič sa nezapísalo.",
     "windows": "Odpoveď iTunes sa nedá prečítať. Nič sa nezapísalo."
    },
    "failed": {
     "mac": "Čítanie playlistov v Hudbe zlyhalo. Nič sa nezapísalo.",
     "windows": "Čítanie playlistov v iTunes zlyhalo. Nič sa nezapísalo."
    },
    "no_rockwheel": "Najprv nainštalujte RockWheel: priečinky idú do jeho vlastného priečinka na iPode. Nič sa nezapísalo.",
    "no_ipod": "Pripojte iPod a skúste to znova. Nič sa nezapísalo.",
    "more_than_one": "Je pripojených viac iPodov. Nechajte len jeden a skúste to znova. Nič sa nezapísalo.",
    "mac_formatted": "Tento iPod najprv potrebuje formát Windows (FAT32). Nič sa nezapísalo.",
    "no_volume": "Hudobný zväzok iPodu chýba. Chvíľu počkajte a skúste to znova. Nič sa nezapísalo.",
    "ipod_changed": "iPod sa počas čítania playlistov zmenil. Znova ho pripojte a skúste to znova. Nič sa nezapísalo.",
    "write": "Priečinky sa nepodarilo zapísať na iPod. Znova ho pripojte a preneste ich znova.",
    "generic": "Niečo sa pokazilo. Nič sa nezapísalo."
   }
  },
  "covers": {
   "title": "Obaly",
   "line": {
    "awaitingSync": "Obaly ešte nie sú synchronizované. Synchronizujte iPod.",
    "waiting": "{n, plural, one {# obal ešte nie je synchronizovaný. Synchronizujte znova.} few {# obaly ešte nie sú synchronizované. Synchronizujte znova.} many {Zatiaľ nesynchronizované obaly: #. Synchronizujte znova.} other {# obalov ešte nie je synchronizovaných. Synchronizujte znova.}}",
    "cantShow": "{n, plural, one {# obal sa nedá zobraziť na iPode. Kliknite na tlačidlo nižšie a urobte kópiu, ktorú zobrazí.} few {# obaly sa nedajú zobraziť na iPode. Kliknite na tlačidlo nižšie a urobte kópie, ktoré zobrazí.} many {# obalu sa nedá zobraziť na iPode. Kliknite na tlačidlo nižšie a urobte kópie, ktoré zobrazí.} other {# obalov sa nedá zobraziť na iPode. Kliknite na tlačidlo nižšie a urobte kópie, ktoré zobrazí.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# skladba nemá obal v Hudbe. Pridajte ho v Hudbe a synchronizujte.} few {# skladby nemajú obal v Hudbe. Pridajte ho v Hudbe a synchronizujte.} many {# skladby nemá obal v Hudbe. Pridajte ho v Hudbe a synchronizujte.} other {# skladieb nemá obal v Hudbe. Pridajte ho v Hudbe a synchronizujte.}}",
     "windows": "{n, plural, one {# skladba nemá obal v iTunes. Pridajte ho v iTunes a synchronizujte.} few {# skladby nemajú obal v iTunes. Pridajte ho v iTunes a synchronizujte.} many {# skladby nemá obal v iTunes. Pridajte ho v iTunes a synchronizujte.} other {# skladieb nemá obal v iTunes. Pridajte ho v iTunes a synchronizujte.}}",
     "linux": "{n, plural, one {# skladba nemá obal v aplikácii, s ktorou synchronizujete. Pridajte ho tam a synchronizujte.} few {# skladby nemajú obal v aplikácii, s ktorou synchronizujete. Pridajte ho tam a synchronizujte.} many {# skladby nemá obal v aplikácii, s ktorou synchronizujete. Pridajte ho tam a synchronizujte.} other {# skladieb nemá obal v aplikácii, s ktorou synchronizujete. Pridajte ho tam a synchronizujte.}}"
    },
    "blurry": "Niektoré obaly vyzerajú v hlavnej ponuke rozmazane. Na iPode vyberte „Obnoviť synchronizované obaly“ a potom synchronizujte.",
    "allFine": "Všetky obaly sú na iPode."
   },
   "go": "Urobiť obaly pre ručne pridané skladby",
   "goCount": "{n, plural, one {Urobiť obaly pre # ručne pridanú skladbu} few {Urobiť obaly pre # ručne pridané skladby} many {Urobiť obaly pre # ručne pridanej skladby} other {Urobiť obaly pre # ručne pridaných skladieb}}",
   "synced": "Synchronizované skladby dostávajú obaly z vášho počítača.",
   "allSynced": "Všetky skladby na tomto iPode sú synchronizované. Ich obaly prichádzajú z vášho počítača."
  },
  "extcovers": {
   "hint": "Obrázky sa berú zo samotných skladieb alebo z cover.jpg či folder.jpg vedľa nich.",
   "stop": "Zastaviť",
   "stopping": "Zastavuje sa…",
   "reading": "Čítajú sa skladby na iPode…",
   "readingCount": "Čítajú sa skladby na iPode… {done} z {total}",
   "making": "Robia sa obaly… {done} z {total}",
   "writing": "Obaly sa zapisujú na iPod…",
   "done": "{n, plural, one {# obal išiel na iPod.} few {# obaly išli na iPod.} many {# obalu išlo na iPod.} other {# obalov išlo na iPod.}}",
   "leftOut": "{n, plural, one {# sa nezmestil. iPod ho urobí sám, ak to dokáže.} few {# sa nezmestili. iPod sám urobí tie, ktoré dokáže.} many {# sa nezmestilo. iPod sám urobí tie, ktoré dokáže.} other {# sa nezmestilo. iPod sám urobí tie, ktoré dokáže.}}",
   "clashing": "{n, plural, one {# obrázok zostal na iPod: začína a končí ako iný a iPod by si ich pomýlil.} few {# obrázky zostali na iPod: každý začína a končí ako iný a iPod by si ich pomýlil.} many {# obrázka zostalo na iPod: každý začína a končí ako iný a iPod by si ich pomýlil.} other {# obrázkov zostalo na iPod: každý začína a končí ako iný a iPod by si ich pomýlil.}}",
   "undecodable": "{n, plural, one {# obrázok sa nepodarilo prečítať.} few {# obrázky sa nepodarilo prečítať.} many {# obrázka sa nepodarilo prečítať.} other {# obrázkov sa nepodarilo prečítať.}}",
   "eject": "Vysuňte ho a objavia sa, keď iPod aktualizuje knižnicu.",
   "noPictures": "Žiadna z ručne pridaných skladieb nemá obrázok, v skladbe ani vedľa nej.",
   "allKnown": "iPod už má obaly všetkých ručne pridaných skladieb.",
   "knownRest": "Ostatné už iPod má.",
   "unreadable": "Obrázky týchto skladieb sa nepodarilo prečítať. Nič sa nezapísalo.",
   "noRoom": "Na iPode nie je na obaly miesto. Uvoľnite miesto a skúste to znova. Nič sa nezapísalo.",
   "stopped": "Zastavené. Nič sa nezapísalo.",
   "needsRockWheel": "Najprv nainštalujte RockWheel, pretože obaly idú do jeho vlastného priečinka na iPode.",
   "errors": {
    "older": "Najprv aktualizujte RockWheel: verzia na tomto iPode neprijíma obaly z počítača. Nič sa nezapísalo.",
    "read": "Skladby na iPode sa nepodarilo prečítať. Znova ho pripojte a skúste to znova. Nič sa nezapísalo.",
    "not_allowed": "macOS nedovolí RockWheel čítať iPod: povoľte to v Systémové nastavenia › Súkromie a bezpečnosť › Súbory a priečinky › RockWheel › Vymeniteľné zväzky. Nič sa nezapísalo.",
    "not_allowed_old": "macOS nedovolí RockWheel čítať iPod: povoľte to v Systémové nastavenia › Bezpečnosť a súkromie › Súkromie › Súbory a priečinky › RockWheel › Vymeniteľné zväzky. Nič sa nezapísalo.",
    "write": "Obaly sa nepodarilo zapísať na iPod. Znova ho pripojte a skúste to znova."
   }
  },
  "damaged": {
   "title": "Poškodené súbory",
   "none": "iPod si nevšimol žiadne poškodené súbory.",
   "songs": "{n, plural, one {# skladba je poškodená.} few {# skladby sú poškodené.} many {# skladby je poškodených.} other {# skladieb je poškodených.}}",
   "albums": "{n, plural, one {Obaly # albumu sú poškodené.} few {Obaly # albumov sú poškodené.} many {Obaly # albumu sú poškodené.} other {Obaly # albumov sú poškodené.}}",
   "both": "{songs, plural, one {# skladba} few {# skladby} many {# skladby} other {# skladieb}} a {albums, plural, one {obaly # albumu} few {obaly # albumov} many {obaly # albumu} other {obaly # albumov}} sú poškodené.",
   "pictures": "{n, plural, one {iPod nedokáže prečítať # obrázok.} few {iPod nedokáže prečítať # obrázky.} many {iPod nedokáže prečítať # obrázka.} other {iPod nedokáže prečítať # obrázkov.}}",
   "review": "Prezrieť…",
   "under": {
    "mac": "RockWheel hľadá poškodené súbory v protokoloch, ktoré iPod zapisuje pri každom pripojení. Zoznam zostáva na tomto Macu.",
    "windows": "RockWheel hľadá poškodené súbory v protokoloch, ktoré iPod zapisuje pri každom pripojení. Zoznam zostáva na tomto počítači.",
    "linux": "RockWheel hľadá poškodené súbory v protokoloch, ktoré iPod zapisuje pri každom pripojení. Zoznam zostáva na tomto počítači."
   }
  },
  "language": {
   "title": "Jazyk",
   "automatic": "Automaticky: {language}"
  }
 },
 "logs": {
  "head": "Odoslať protokoly iPodu",
  "sub": "RockWheel dá tieto súbory z iPodu do jedného zipu v priečinku Stiahnuté súbory. Zip odošlete sami, e-mailom alebo cez GitHub.",
  "what": {
   "health": "chyby, batéria, spánok a rýchlosti procesora",
   "crash": "pády a zamrznutia",
   "accessory": "správy medzi iPodom a autom, dokom alebo diaľkovým ovládačom",
   "drive": "model a funkcie disku, bez sériového čísla",
   "older": "staršie záznamy z {name}"
  },
  "tooBig": "nad 1 MB, vynechané",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "asi {size}",
  "hide": "Vynechať názvy skladieb a cesty",
  "named": "{n, plural, =0 {Žiadny riadok neobsahuje názov skladby, albumu ani súboru.} one {# riadok obsahuje názov skladby, albumu alebo súboru. Namiesto neho bude <song 1>, <album 1> alebo podobne.} few {# riadky obsahujú názvy skladieb, albumov alebo súborov. Namiesto nich budú <song 1>, <album 1> a tak ďalej.} many {# riadka obsahuje názvy skladieb, albumov alebo súborov. Namiesto nich budú <song 1>, <album 1> a tak ďalej.} other {# riadkov obsahuje názvy skladieb, albumov alebo súborov. Namiesto nich budú <song 1>, <album 1> a tak ďalej.}}",
  "car": "Názvy v správach medzi iPodom a autom sa tiež vynechávajú.",
  "githubHides": "Pre GitHub sa názvy skladieb a cesty vždy vynechávajú.",
  "note": "Čo sa stalo? (nepovinné)",
  "notePublic": "Na GitHube je vaša poznámka verejná. Stane sa názvom a textom nahlásenia.",
  "placeholder": "Napríklad: iPod zamrzol po otvorení Cover Flow.",
  "preview": "Zobraziť, čo sa odošle",
  "legend": "Zvýraznené slová nahrádzajú názvy. Zvyšok je presne tak, ako ho iPod zapísal.",
  "legendRaw": "Toto je presne tak, ako to iPod zapísal.",
  "ways": "E-mail dostane len autor RockWheel. Nahlásenie problému na GitHube aj protokoly v ňom si môže prečítať ktokoľvek.",
  "cancel": "Zrušiť",
  "github": "Otvoriť nahlásenie na GitHube",
  "email": "Vytvoriť e-mail",
  "done": "Hotovo",
  "reading": "Čítajú sa protokoly na iPode…",
  "busy": "Počkajte, kým RockWheel s iPodom skončí, a skúste to znova.",
  "readFailed": "Protokoly z iPodu sa nepodarilo prečítať. Pripojte ho znova a skúste to ešte raz.",
  "none": "Tento iPod zatiaľ nemá žiadne protokoly.",
  "saveFailed": "Zip sa nepodarilo uložiť do priečinka Stiahnuté súbory.",
  "saved": "{hidden, select, yes {{zip} je v Stiahnutých súboroch, bez názvov skladieb a ciest.} other {{zip} je v Stiahnutých súboroch, s protokolmi presne tak, ako ich iPod zapísal.}}",
  "mail": {
   "head": "Váš e-mail je pripravený",
   "composed": {
    "mac": "V Maile je nová správa pre autora RockWheel so zipom a vašou poznámkou. Skontrolujte správu a v Maile kliknite na Odoslať.",
    "windows": "Vo vašom poštovom programe je nová správa pre autora RockWheel so zipom a vašou poznámkou. Skontrolujte správu a odošlite ju."
   },
   "composedNote": "Vo vašom poštovom programe je nová správa pre autora RockWheel s vašou poznámkou. Skontrolujte správu a odošlite ju.",
   "ifMissing": "Ak zip v správe nie je, presuňte ho do nej z priečinka Stiahnuté súbory.",
   "dragIn": "Presuňte zip do správy z priečinka Stiahnuté súbory.",
   "anyAccount": "Zip môžete poslať aj z akéhokoľvek e-mailového účtu na adresu {address}.",
   "noApp": "Neotvoril sa žiadny poštový program. Pošlite zip z akéhokoľvek e-mailového účtu na adresu {address}."
  },
  "issue": {
   "head": "Dokončite nahlásenie na GitHube",
   "opened": "V prehliadači je otvorené nové nahlásenie. Vaša poznámka, model iPodu a obe verzie sú už vyplnené.",
   "noBrowser": "Prehliadač sa neotvoril. Vytvorte nahlásenie na adrese {address} a potom do jeho textu presuňte zip.",
   "steps": [
    "Ak o to GitHub požiada, prihláste sa.",
    "Presuňte zip z priečinka Stiahnuté súbory do textu nahlásenia.",
    "Kliknite na Create."
   ],
   "publicHead": "Nahlásenie je verejné.",
   "public": "Prečítať si ho aj protokoly môže ktokoľvek, a preto sa pre GitHub názvy skladieb a cesty vždy vynechávajú."
  }
 },
 "report": {
  "head": "Poškodené súbory na iPode",
  "sub": "{since, select, none {Opravený súbor z tohto zoznamu zmizne po ďalšej aktualizácii knižnice na iPode.} other {iPod ich nachádza od {since}. Opravený súbor z tohto zoznamu zmizne po ďalšej aktualizácii knižnice na iPode.}}",
  "synced": "Synchronizovaná",
  "syncedSongs": "{n, plural, one {# synchronizovaná skladba} few {# synchronizované skladby} many {# synchronizovanej skladby} other {# synchronizovaných skladieb}}",
  "how": "{how, select, before {zastavila sa pred prvým zvukom} after {zastavila sa, keď už hrala} other {jej tagy sa nedali prečítať}}",
  "now": "{now, select, gone {medzitým zmazaná} other {medzitým nahradená}}",
  "picture": "{p, select, folder {obrázok priečinka} other {obrázok v skladbe}}",
  "frozeFile": "Súbor {format} s veľkosťou {size}",
  "songs": "{n, plural, one {# skladba} few {# skladby} many {# skladby} other {# skladieb}}",
  "songsNamed": "{n, plural, one {# skladba menovite} few {# skladby menovite} many {# skladby menovite} other {# skladieb menovite}}",
  "allOf": "{n, plural, one {jediná skladba priečinka} few {všetky # skladby priečinka} many {všetkých # skladby priečinka} other {všetkých # skladieb priečinka}}",
  "ofIts": "{n} z {total, plural, one {# skladby priečinka} few {# skladieb priečinka} many {# skladby priečinka} other {# skladieb priečinka}}",
  "more": {
   "songs": "{n, plural, one {Zobraziť ešte # skladbu} few {Zobraziť ešte # skladby} many {Zobraziť ešte # skladby} other {Zobraziť ešte # skladieb}}",
   "files": "{n, plural, one {Zobraziť ešte # súbor} few {Zobraziť ešte # súbory} many {Zobraziť ešte # súboru} other {Zobraziť ešte # súborov}}",
   "albums": "{n, plural, one {Zobraziť ešte # album} few {Zobraziť ešte # albumy} many {Zobraziť ešte # albumu} other {Zobraziť ešte # albumov}}",
   "pictures": "{n, plural, one {Zobraziť ešte # obrázok} few {Zobraziť ešte # obrázky} many {Zobraziť ešte # obrázka} other {Zobraziť ešte # obrázkov}}"
  },
  "named": {
   "plays": "{n, plural, one {iPod menuje len niekoľko skladieb naraz, takže # ďalšie neúspešné prehranie nemá názov.} few {iPod menuje len niekoľko skladieb naraz, takže # ďalšie neúspešné prehrania nemajú názov.} many {iPod menuje len niekoľko skladieb naraz, takže # ďalšieho neúspešného prehrania nemá názov.} other {iPod menuje len niekoľko skladieb naraz, takže # ďalších neúspešných prehraní nemá názov.}}",
   "albums": "{total, plural, one {iPod vymenoval {n} z # albumu. Jedno obnovenie obalov ho opraví.} few {iPod vymenoval prvých {n} z # albumov. Jedno obnovenie obalov opraví všetky.} many {iPod vymenoval prvých {n} z # albumu. Jedno obnovenie obalov opraví všetky.} other {iPod vymenoval prvých {n} z # albumov. Jedno obnovenie obalov opraví všetky.}}",
   "some": "{total, plural, one {iPod vymenoval {n} z #. Naraz menuje len niekoľko. Opravte tieto a vysuňte iPod. Po aktualizácii knižnice ho pripojte znova a uvidíte ďalšie.} few {iPod vymenoval {n} z #. Naraz menuje len niekoľko. Opravte tieto a vysuňte iPod. Po aktualizácii knižnice ho pripojte znova a uvidíte ďalšie.} many {iPod vymenoval {n} z #. Naraz menuje len niekoľko. Opravte tieto a vysuňte iPod. Po aktualizácii knižnice ho pripojte znova a uvidíte ďalšie.} other {iPod vymenoval {n} z #. Naraz menuje len niekoľko. Opravte tieto a vysuňte iPod. Po aktualizácii knižnice ho pripojte znova a uvidíte ďalšie.}}",
   "list": "{total, plural, one {Zoznam iPodu menuje {n} z #. Keď tieto opravíte, ďalšia aktualizácia knižnice ukáže zvyšok.} few {Zoznam iPodu menuje {n} z #. Keď tieto opravíte, ďalšia aktualizácia knižnice ukáže zvyšok.} many {Zoznam iPodu menuje {n} z #. Keď tieto opravíte, ďalšia aktualizácia knižnice ukáže zvyšok.} other {Zoznam iPodu menuje {n} z #. Keď tieto opravíte, ďalšia aktualizácia knižnice ukáže zvyšok.}}"
  },
  "groups": {
   "left_out": {
    "title": "Skladby vynechané z knižnice",
    "text": "{n, plural, one {iPod nedokáže prečítať jej tagy, a preto ju neukazuje v Hudbe. Bola na iPod skopírovaná bez synchronizácie.} few {iPod nedokáže prečítať ich tagy, a preto ich neukazuje v Hudbe. Boli na iPod skopírované bez synchronizácie.} many {iPod nedokáže prečítať ich tagy, a preto ich neukazuje v Hudbe. Boli na iPod skopírované bez synchronizácie.} other {iPod nedokáže prečítať ich tagy, a preto ich neukazuje v Hudbe. Boli na iPod skopírované bez synchronizácie.}}",
    "advice": "Dajte na jej miesto dobrú kópiu, alebo súbor zmažte. iPod ho znova prečíta pri ďalšej aktualizácii knižnice."
   },
   "not_played": {
    "title": "Skladby, ktoré sa neprehrali",
    "text": "{n, plural, one {iPod ju nemohol prehrať pre chybu v súbore.} few {iPod ich nemohol prehrať pre chyby v súboroch.} many {iPod ich nemohol prehrať pre chyby v súboroch.} other {iPod ich nemohol prehrať pre chyby v súboroch.}}",
    "advice": {
     "mac": "{has, select, synced {Prehrajte skladbu v Hudbe na tomto Macu. Ak sa neprehrá ani tam, je poškodená samotná skladba, takže ju v Hudbe nahraďte a synchronizujte. Ak sa prehrá, pošlite protokoly iPodu.} sideloaded {Dajte na jej miesto dobrú kópiu, alebo súbor zmažte.} other {Prehrajte synchronizovanú skladbu v Hudbe na tomto Macu. Ak sa neprehrá ani tam, je poškodená samotná skladba, takže ju v Hudbe nahraďte a synchronizujte. Ak sa prehrá, pošlite protokoly iPodu. Ručne pridaný súbor nahraďte dobrou kópiou, alebo ho zmažte.}}",
     "windows": "{has, select, synced {Prehrajte skladbu v iTunes na tomto počítači. Ak sa neprehrá ani tam, je poškodená samotná skladba, takže ju v iTunes nahraďte a synchronizujte. Ak sa prehrá, pošlite protokoly iPodu.} sideloaded {Dajte na jej miesto dobrú kópiu, alebo súbor zmažte.} other {Prehrajte synchronizovanú skladbu v iTunes na tomto počítači. Ak sa neprehrá ani tam, je poškodená samotná skladba, takže ju v iTunes nahraďte a synchronizujte. Ak sa prehrá, pošlite protokoly iPodu. Ručne pridaný súbor nahraďte dobrou kópiou, alebo ho zmažte.}}",
     "linux": "{has, select, synced {Prehrajte skladbu v aplikácii, s ktorou synchronizujete. Ak sa neprehrá ani tam, je poškodená samotná skladba, takže ju tam nahraďte a synchronizujte. Ak sa prehrá, pošlite protokoly iPodu.} sideloaded {Dajte na jej miesto dobrú kópiu, alebo súbor zmažte.} other {Prehrajte synchronizovanú skladbu v aplikácii, s ktorou synchronizujete. Ak sa neprehrá ani tam, je poškodená samotná skladba, takže ju tam nahraďte a synchronizujte. Ak sa prehrá, pošlite protokoly iPodu. Ručne pridaný súbor nahraďte dobrou kópiou, alebo ho zmažte.}}"
    }
   },
   "froze": {
    "title": "Súbory, na ktorých iPod zamrzol",
    "text": "{n, plural, one {iPod zamrzol alebo sa reštartoval, keď čítal tagy tohto súboru. Teraz ho vynecháva z knižnice, kým sa súbor nezmení.} few {iPod zamrzol alebo sa reštartoval, keď čítal tagy týchto súborov. Teraz ich vynecháva z knižnice, kým sa nezmenia.} many {iPod zamrzol alebo sa reštartoval, keď čítal tagy týchto súborov. Teraz ich vynecháva z knižnice, kým sa nezmenia.} other {iPod zamrzol alebo sa reštartoval, keď čítal tagy týchto súborov. Teraz ich vynecháva z knižnice, kým sa nezmenia.}}",
    "advice": "Dajte na jeho miesto dobrú kópiu, alebo súbor zmažte."
   },
   "noise": {
    "title": "Albumy s poškodenými synchronizovanými obalmi",
    "text": "{n, plural, one {Niektoré obaly synchronizované na iPod pre tento album sú poškodené. iPod ukáže inú dobrú kópiu obalu, ak ju má, inak žiadny obal.} few {Niektoré obaly synchronizované na iPod pre tieto albumy sú poškodené. iPod ukáže inú dobrú kópiu obalu, ak ju má, inak žiadny obal.} many {Niektoré obaly synchronizované na iPod pre tieto albumy sú poškodené. iPod ukáže inú dobrú kópiu obalu, ak ju má, inak žiadny obal.} other {Niektoré obaly synchronizované na iPod pre tieto albumy sú poškodené. iPod ukáže inú dobrú kópiu obalu, ak ju má, inak žiadny obal.}}",
    "advice": "Na iPode zvoľte „Obnoviť synchronizované obaly“ a potom synchronizujte. Táto synchronizácia znova skopíruje každý obal a môže chvíľu trvať."
   },
   "cant_show": {
    "title": "Obaly, ktoré iPod nedokáže ukázať",
    "text": "{n, plural, one {Táto ručne pridaná skladba má obrázok vo formáte PNG alebo progresívny JPEG, a tie iPod ukázať nedokáže.} few {Tieto ručne pridané skladby majú obrázky vo formáte PNG alebo progresívny JPEG, a tie iPod ukázať nedokáže.} many {Tieto ručne pridané skladby majú obrázky vo formáte PNG alebo progresívny JPEG, a tie iPod ukázať nedokáže.} other {Tieto ručne pridané skladby majú obrázky vo formáte PNG alebo progresívny JPEG, a tie iPod ukázať nedokáže.}}",
    "advice": "RockWheel vie urobiť kópie, ktoré iPod ukáže."
   },
   "pictures": {
    "title": "Obrázky, ktoré iPod nedokáže prečítať",
    "text": "{n, plural, one {Tento obrázok ručne pridanej skladby je poškodený alebo vo formáte, ktorý iPod nečíta.} few {Tieto obrázky ručne pridaných skladieb sú poškodené alebo vo formáte, ktorý iPod nečíta.} many {Tieto obrázky ručne pridaných skladieb sú poškodené alebo vo formáte, ktorý iPod nečíta.} other {Tieto obrázky ručne pridaných skladieb sú poškodené alebo vo formáte, ktorý iPod nečíta.}}",
    "advice": "Otvorte obrázok v editore obrázkov a uložte ho znova ako JPEG."
   }
  },
  "unplugged": "{n, plural, one {iPod bol raz odpojený bez vysunutia potom, čo naň počítač zapisoval. Pred odpojením ho vysuňte, pretože súbor, ktorý sa ešte zapisuje, sa môže poškodiť.} few {iPod bol #-krát odpojený bez vysunutia potom, čo naň počítač zapisoval. Pred odpojením ho vysuňte, pretože súbor, ktorý sa ešte zapisuje, sa môže poškodiť.} many {iPod bol #-krát odpojený bez vysunutia potom, čo naň počítač zapisoval. Pred odpojením ho vysuňte, pretože súbor, ktorý sa ešte zapisuje, sa môže poškodiť.} other {iPod bol #-krát odpojený bez vysunutia potom, čo naň počítač zapisoval. Pred odpojením ho vysuňte, pretože súbor, ktorý sa ešte zapisuje, sa môže poškodiť.}}",
  "limits": "V tomto zozname je len to, čo si iPod všimol. MP3 hrá ďalej aj cez poškodenú časť a ďalšie poškodené skladby iPod nájde, až keď ich prehrá."
 },
 "lastfm": {
  "send": "Posielať moje prehrávania na Last.fm",
  "text": {
   "mac": "Keď pripojíte iPod s RockWheel, skladby, ktoré prehral, idú do vášho účtu Last.fm. Kým je to zapnuté, má RockWheel ikonu na lište ponúk.",
   "windows": "Keď pripojíte iPod s RockWheel, skladby, ktoré prehral, idú do vášho účtu Last.fm. Kým je to zapnuté, má RockWheel ikonu v oblasti oznámení."
  },
  "signingIn": "Povoľte RockWheel na stránke Last.fm v prehliadači a potom sa sem vráťte.",
  "openPage": "Otvoriť stránku znova",
  "cancel": "Zrušiť",
  "signInFailed": "Prihlásenie sa nepodarilo: {error}",
  "failed": "Odoslanie sa nepodarilo: {error}",
  "loginFailed": "Spúšťanie pri prihlásení sa nepodarilo zmeniť: {error}",
  "moveFirst": "Najprv presuňte RockWheel do priečinka Aplikácie: pomocník Last.fm sa pri prihlásení spúšťa odtiaľ, kde je RockWheel.",
  "move": "Presunúť do Aplikácií",
  "moveFailed": "RockWheel sa nepodarilo presunúť: {error}",
  "moveDenied": "macOS nedovolil RockWheel zmeniť kópiu v priečinku Aplikácie. Potiahnite tam RockWheel sami alebo ho povoľte v Systémové nastavenia › Súkromie a bezpečnosť › Správa aplikácií a skúste to znova.",
  "moveNotYours": "Kópia RockWheel v priečinku Aplikácie patrí inému používateľovi alebo systému macOS, takže ju táto nemôže nahradiť. Potiahnite tam RockWheel sami: Finder sa spýta na heslo.",
  "logKept": "Záznam iPodu sa nepodarilo vyprázdniť, preto sa jeho prehrávania nabudúce skontrolujú znova; nič neodíde dvakrát.",
  "signedIn": "Prihlásené ako {name}",
  "signOut": "Odhlásiť sa z Last.fm",
  "atLogin": "Spustiť pri prihlásení",
  "notify": "Dať vedieť po každom odoslaní",
  "notifyOff": "Hlásenia aplikácie RockWheel Last.fm sú vypnuté v Systémových nastaveniach",
  "notifyOffOld": "Hlásenia aplikácie RockWheel Last.fm sú vypnuté v Systémových nastaveniach",
  "notifyOpen": "Otvoriť nastavenia hlásení",
  "notifyOpenOld": "Otvoriť nastavenia hlásení",
  "stopped": "Odosielanie je zastavené: nič sa neodošle, kým ho tu nespustíte alebo sa znova neprihlásite.",
  "start": "Spustiť",
  "signInAgain": "Prihlásiť znova",
  "waitingPlays": "{n, plural, one {# prehranie čaká na ďalšie odoslanie.} few {# prehrania čakajú na ďalšie odoslanie.} many {# prehrania čaká na ďalšie odoslanie.} other {# prehraní čaká na ďalšie odoslanie.}}",
  "tooOld": "{n, plural, one {# prehranie bolo staršie ako dva týždne, a to Last.fm neprijíma.} few {# prehrania boli staršie ako dva týždne, a to Last.fm neprijíma.} many {# prehrania bolo staršieho ako dva týždne, a to Last.fm neprijíma.} other {# prehraní bolo starších ako dva týždne, a to Last.fm neprijíma.}}",
  "ahead": "{n, plural, one {# prehranie má dátum o viac než deň vpred oproti hodinám tohto počítača: hodiny iPodu asi išli zle.} few {# prehrania majú dátum o viac než deň vpred oproti hodinám tohto počítača: hodiny iPodu asi išli zle.} many {# prehrania má dátum o viac než deň vpred oproti hodinám tohto počítača: hodiny iPodu asi išli zle.} other {# prehraní má dátum o viac než deň vpred oproti hodinám tohto počítača: hodiny iPodu asi išli zle.}}",
  "review": "Zobraziť…",
  "aheadSheet": {
   "head": "Prehrávania s dátumom v budúcnosti",
   "text": "Hodiny tohto počítača ukazujú {now} ({zone}). iPod zaznamenal tieto prehrávania o viac než deň neskôr, takže by ich Last.fm neprijal: čakajú v zázname iPodu.",
   "logged": "Zaznamenané",
   "song": "Skladba",
   "setAside": "Odložiť nabok",
   "keep": "Nechať čakať",
   "note": "Odložené sa neodosielajú a ich kópia zostane v tomto počítači. Potom nastavte hodiny iPodu.",
   "needsIpod": "Pripojte iPod, aby ste ich mohli odložiť."
  },
  "agent": {
   "waiting": "Čaká sa na iPod",
   "sending": "Odosielajú sa prehrávania na Last.fm…",
   "sent": "{n, plural, one {Odoslané # prehranie, {when}} few {Odoslané # prehrania, {when}} many {Odoslaných # prehrania, {when}} other {Odoslaných # prehraní, {when}}}",
   "nothing": "Nič nové na odoslanie, {when}",
   "allSent": "Žiadne nové prehrávania: všetko je už odoslané (skontrolované {when})",
   "when": "{day, select, today {dnes o {time}} yesterday {včera o {time}} other {{date} o {time}}}",
   "notSignedIn": "Prihláste sa na Last.fm v RockWheel",
   "signInAgain": "Last.fm žiada nové prihlásenie",
   "network": "Last.fm je nedostupný: skúsi sa to neskôr",
   "dailyLimit": "Denný limit Last.fm je vyčerpaný: zvyšok zajtra",
   "noApi": "Táto verzia nemôže posielať na Last.fm",
   "failed": "Odoslanie sa nepodarilo: pozrite RockWheel",
   "sendNow": "Odoslať teraz",
   "open": "Otvoriť RockWheel…",
   "atLogin": "Spustiť pri prihlásení",
   "quit": "Ukončiť",
   "notifySent": "{n, plural, one {Na Last.fm odoslané # prehranie} few {Na Last.fm odoslané # prehrania} many {Na Last.fm odoslaných # prehrania} other {Na Last.fm odoslaných # prehraní}}",
   "notifySignIn": "Last.fm žiada nové prihlásenie: otvorte RockWheel",
   "notifyAllSent": "Žiadne nové prehrávania: všetko je už odoslané na Last.fm",
   "busy": "RockWheel práve pracuje s iPodom: skúste to o minútu znova",
   "noIpod": "Nie je pripojený žiadny iPod s RockWheel",
   "unreadable": "Záznam iPodu sa nepodarilo prečítať: skúste to o chvíľu znova",
   "notAllowed": "macOS nedovolí RockWheel Last.fm čítať iPod: povoľte to v Systémové nastavenia › Súkromie a bezpečnosť › Súbory a priečinky › RockWheel Last.fm › Vymeniteľné zväzky",
   "notAllowedOld": "macOS nedovolí RockWheel Last.fm čítať iPod: povoľte to v Systémové nastavenia › Bezpečnosť a súkromie › Súkromie › Súbory a priečinky › RockWheel Last.fm › Vymeniteľné zväzky"
  }
 },
 "listenbrainz": {
  "send": "Posielať moje prehrávania na ListenBrainz",
  "text": {
   "mac": "Keď pripojíte iPod s RockWheel, skladby, ktoré prehral, idú do vášho účtu ListenBrainz. Kým je to zapnuté, má RockWheel ikonu na lište ponúk.",
   "windows": "Keď pripojíte iPod s RockWheel, skladby, ktoré prehral, idú do vášho účtu ListenBrainz. Kým je to zapnuté, má RockWheel ikonu v oblasti oznámení.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Kontroluje sa…",
  "cancel": "Zrušiť",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Prihlásenie sa nepodarilo: {error}",
  "failed": "Odoslanie sa nepodarilo: {error}",
  "signedIn": "Prihlásené ako {name}",
  "signedInAt": "Prihlásené ako {name} ({by})",
  "signOut": "Odhlásiť sa z ListenBrainz",
  "sendNow": "Odoslať teraz",
  "sending": "Odosielajú sa prehrávania na ListenBrainz…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "Vyšla aplikácia RockWheel {version}",
  "button": "Aktualizovať",
  "downloading": "Sťahuje sa aktualizácia… {pct} %",
  "installing": "Inštaluje sa aktualizácia…",
  "failed": "Aktualizácia sa nenainštalovala. RockWheel zostal taký, aký bol.",
  "busy": "Dokončite, čo práve beží, a potom stlačte Aktualizovať.",
  "moveFirst": "Najprv presuňte RockWheel do priečinka Aplikácie: tam, kde je teraz, sa nemôže sám aktualizovať."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Verzia aplikácie {version}",
  "line": "{version} · {system}",
  "licence": "Slobodný softvér: môžete ho šíriť a meniť podľa GNU General Public License, verzia 3 alebo novšia. Jeho zdrojový kód je pod GPL verzie 2 alebo novšej; aplikácia je zostavená s okennou knižnicou Tauri, ktorá je pod licenciou Apache 2.0, takže aplikácia ako celok je pod verziou 3 alebo novšou.",
  "network": "Pri otvorení sa spýta GitHubu na najnovšiu verziu RockWheel a na najnovšiu verziu tejto aplikácie. Stiahne len súbory tejto verzie a novú verziu aplikácie, keď zvolíte Aktualizovať. Sám RockWheel o vás, tomto počítači ani vašom iPode nič neodosiela. Keď zvolíte Odoslať protokoly, uloží protokoly iPodu ako zip do Stiahnutých súborov a otvorí e-mail alebo nahlásenie na GitHube s vašou poznámkou, modelom iPodu, verziami RockWheel v iPode a tejto aplikácie a operačným systémom tohto počítača. Odošlete ich sami. So zapnutým „Posielať moje prehrávania na Last.fm“ idú skladby prehrané na vašom iPode do vášho účtu Last.fm.",
  "close": "Zavrieť"
 },
 "system": {
  "prompt_check": "RockWheel chce čítať disk vášho iPodu, aby zistil, aký firmvér spúšťa.",
  "prompt_install": "RockWheel chce skontrolovať disk vášho iPodu a pripraviť ho na spúšťanie RockWheel.",
  "prompt_prepare": "RockWheel chce pripraviť disk vášho iPodu na spúšťanie RockWheel.",
  "prompt_convert": "RockWheel chce vymazať disk vášho iPodu, naformátovať ho pre Windows a pripraviť ho na spustenie RockWheelu.",
  "prompt_admin_read": "RockWheel chce priamo čítať disk vášho iPodu.",
  "prompt_admin_prepare": "RockWheel chce pripraviť disk vášho iPodu na spúšťanie RockWheel.",
  "prompt_admin_convert": "RockWheel chce vymazať disk vášho iPodu a naformátovať ho pre Windows.",
  "picker_title": "Vyberte priečinok verzie RockWheel alebo priečinok zostavy s rockbox.zip",
  "aside_title": "Premenovať priečinok .rockbox?",
  "aside_text": "Priečinok .rockbox v tomto iPode nepochádza z RockWheel. Premenuje sa na .rockbox-old- s dnešným dátumom a zostane v iPode. Jeho nastavenia a databáza sa do RockWheel neprenesú.",
  "aside_rename": "Premenovať a inštalovať",
  "aside_cancel": "Zrušiť",
  "plist_apple_events": "RockWheel číta vaše priečinky playlistov z Hudby, aby ich ukázal na vašom iPode.",
  "plist_removable_volumes": "RockWheel číta, aká verzia jeho firmvéru je na vašom iPode.",
  "menu_about": "O aplikácii RockWheel",
  "menu_services": "Služby",
  "menu_hide": "Skryť RockWheel",
  "menu_hide_others": "Skryť ostatné",
  "menu_show_all": "Zobraziť všetko",
  "menu_quit": "Ukončiť RockWheel",
  "menu_file": "Súbor",
  "menu_close_window": "Zavrieť okno",
  "menu_edit": "Upraviť",
  "menu_undo": "Odvolať",
  "menu_redo": "Znova",
  "menu_cut": "Vystrihnúť",
  "menu_copy": "Kopírovať",
  "menu_paste": "Vložiť",
  "menu_select_all": "Vybrať všetko",
  "menu_view": "Zobraziť",
  "menu_fullscreen": "Na celú obrazovku",
  "menu_window": "Okno",
  "menu_minimize": "Minimalizovať",
  "menu_zoom": "Zväčšiť/zmenšiť",
  "menu_help": "Pomoc",
  "menu_send_logs": "Odoslať protokoly iPodu…",
  "prompt_remove": "RockWheel chce odstrániť svoj zavádzač z disku vášho iPodu."
 },
 "eject": {
  "button": "Vysunúť iPod",
  "label": "Vysunúť iPod",
  "ejecting": {
   "mac": "Vysúva sa…",
   "windows": "Bezpečne sa odstraňuje…"
  },
  "head": {
   "mac": "iPod je vysunutý",
   "windows": "iPod je bezpečne odstránený"
  },
  "text": "Teraz ho môžete odpojiť. RockWheel si pri štarte aktualizuje knižnicu, kým beží ukazovateľ priebehu.",
  "textPlain": "Teraz ho môžete odpojiť.",
  "busy": {
   "mac": "{pid, select, none {iPod používa {by}, a preto sa nevysunul. Ukončite ho alebo chvíľu počkajte a skúste to znova.} other {iPod používa {by} (PID {pid}), a preto sa nevysunul. Ukončite ho alebo chvíľu počkajte a skúste to znova.}}",
   "windows": "{pid, select, none {iPod používa {by}, a preto nebol bezpečne odstránený. Ukončite ho alebo chvíľu počkajte a skúste to znova.} other {iPod používa {by} (PID {pid}), a preto nebol bezpečne odstránený. Ukončite ho alebo chvíľu počkajte a skúste to znova.}}"
  },
  "busyUnknown": {
   "mac": "Niečo iPod používa, a preto sa nevysunul. Zavrite všetky okná na iPode, chvíľu počkajte a skúste to znova.",
   "windows": "Niečo iPod používa, a preto nebol bezpečne odstránený. Zavrite všetky okná na iPode, chvíľu počkajte a skúste to znova."
  },
  "failed": {
   "mac": "iPod sa nepodarilo vysunúť: {error}",
   "windows": "iPod sa nepodarilo bezpečne odstrániť: {error}"
  }
 },
 "digitGroup": "1 234 12 345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel potrebuje formát Windows (FAT32). Prechod naň vymaže z iPodu všetko; keď bude RockWheel nainštalovaný, synchronizácia s iTunes vám hudbu vráti.",
  "linux": "RockWheel potrebuje formát Windows (FAT32). Prechod naň vymaže z iPodu všetko; keď bude RockWheel nainštalovaný, synchronizácia s Finderom na Macu alebo s iTunes na PC vám hudbu vráti."
 },
 "misplacedHead": "Hudobný zväzok tohto iPodu nie je tam, kde ho iPod classic potrebuje",
 "misplacedText": "RockWheel sa spúšťa len z miesta, kam zväzok dáva Apple. Jeho nové naformátovanie tam vymaže z iPodu všetko.",
 "diskModeHead": "Najprv spustite iPod v diskovom režime Apple",
 "diskModeText": "Vypnite iPod (podržte Play). Zapnite ho a hneď podržte stredné tlačidlo a Play, kým sa neobjaví obrazovka diskového režimu. Potom ho pripojte.",
 "unfinishedHead": "Prechod iPodu na formát Windows sa nedokončil",
 "unfinishedText": "RockWheel to môže urobiť znova; iPod tým vymaže. Neformátujte ho vo Windows.",
 "versionAsk": {
  "head": "RockWheel nedokázal prečítať, aký softvér od Apple tento iPod má",
  "text": "Na iPode otvorte Nastavenia › Informácie. V riadku Verzia musí byť {needs}.",
  "yes": "Je tam {needs}"
 },
 "bootloaderReplace": "Zavádzač RockWheelu nahrádza zavádzač Rockboxu: spúšťa sa potichu a Hold spustí softvér od Apple.",
 "bootloaderReplaceLater": "Zavádzač Rockboxu, ak ho iPod má, zostane, kým po skopírovaní súborov nezvolíte „Preinštalovať zavádzač…“. Zavádzač RockWheelu sa spúšťa potichu a Hold spustí softvér od Apple.",
 "reinstall": {
  "button": "Preinštalovať zavádzač…"
 },
 "remove": {
  "button": "Odstrániť RockWheel…",
  "head": "Odstrániť RockWheel z tohto iPodu?",
  "text": {
   "mac": "iPod bude znova spúšťať softvér od Apple. Vaša hudba zostane. Priečinok RockWheelu zostane tiež: ak chcete, vymažte ho vo Finderi.",
   "windows": "iPod bude znova spúšťať softvér od Apple. Vaša hudba zostane. Priečinok RockWheelu zostane tiež: ak chcete, vymažte ho v Prieskumníkovi.",
   "linux": "iPod bude znova spúšťať softvér od Apple. Vaša hudba zostane. Priečinok RockWheelu zostane tiež: ak chcete, vymažte ho v správcovi súborov."
  },
  "go": "Odstrániť",
  "done": "RockWheel je odstránený",
  "doneText": "Odteraz iPod spúšťa softvér od Apple. Vaša hudba je na ňom stále."
 },
 "dfu": {
  "head": "Prepnite iPod do režimu aktualizácie",
  "why": "Zavádzač RockWheelu sa zapíše do vlastnej pamäte iPodu, vedľa softvéru od Apple.",
  "whyRemove": "Zavádzač RockWheelu sa odstráni z vlastnej pamäte iPodu a softvér od Apple sa spustí ako predtým.",
  "steps": [
   "Nechajte iPod pripojený.",
   "Zapnite prepínač Hold a potom ho vypnite.",
   "Stlačte a držte Menu a stredné tlačidlo. Asi po 6 sekundách sa iPod reštartuje.",
   "Držte ešte asi 8 sekúnd, kým obrazovka nezostane čierna. Potom pustite."
  ],
  "waiting": "Čakám na iPod v režime aktualizácie…",
  "release": "Pustite tlačidlá.",
  "sending": "Posielam zavádzač RockWheelu",
  "sendingRemove": "Odstraňujem zavádzač RockWheelu",
  "listen": "Budete počuť krátke vysoké pípnutie, potom dve pípnutia, nízke a vysoké, a iPod sa reštartuje.",
  "restarting": "iPod sa reštartuje",
  "done": "Zavádzač RockWheelu je nainštalovaný",
  "linuxAsk": "Systém sa raz spýta na vaše heslo, aby RockWheel mohol používať režim aktualizácie iPodu, kým sa tento počítač nereštartuje.",
  "refused": "iPod zavádzač neprijal a spúšťa sa ako predtým. Počuli ste jeden nízky tón, alebo dva?",
  "oneTone": "Jeden tón",
  "twoTones": "Dva tóny",
  "refusedOne": "Nič sa nezmenilo. Držte Menu a stredné tlačidlo, kým sa iPod nereštartuje, potom to skúste znova.",
  "refusedTwo": "V pamäti iPodu preň nie je miesto. Pošlite záznamy; nič sa nezmenilo.",
  "outcomes": {
   "taken_over": {
    "mac": "Váš Mac prevzal iPod ako prvý. Chvíľu potom, ako iPod prejde do režimu aktualizácie, doň macOS nahrá obnovu od Apple a RockWheel ho potom nemôže používať. Nič sa nezmenilo. Držte Menu a stredné tlačidlo, kým sa iPod nereštartuje, potom to skúste znova.",
    "windows": "Váš PC prevzal iPod ako prvý. Chvíľu potom, ako iPod prejde do režimu aktualizácie, doň Windows nahrá obnovu od Apple a RockWheel ho potom nemôže používať. Nič sa nezmenilo. Držte Menu a stredné tlačidlo, kým sa iPod nereštartuje, potom to skúste znova."
   },
   "not_sent": "Zavádzač sa do iPodu nedostal. Nič sa nezmenilo. Držte Menu a stredné tlačidlo, kým sa iPod nereštartuje, potom to skúste znova.",
   "damaged": "Spúšťacia pamäť iPodu môže byť poškodená. Obnovte ho vo Finderi alebo v iTunes: to ho vymaže. Vaša hudba sa vráti synchronizáciou.",
   "no_return": "iPod sa nevrátil. Ak jeho obrazovka ukazuje RockWheel, zavádzač je nainštalovaný: zvoľte na ňom Synchronizovať alebo nastavte Nastavenia › Pripojenia › USB na Synchronizovať.",
   "no_device": "iPod sa v režime aktualizácie neobjavil. Skúste kroky znova.",
   "driver_missing": "Windows nemá ovládač pre režim aktualizácie iPodu. Nainštalujte iTunes z webu Apple, potom to skúste znova.",
   "permission": "RockWheel nedostal povolenie používať režim aktualizácie iPodu.",
   "several_devices": "V režime aktualizácie je viac ako jedno zariadenie. Nechajte pripojený len tento iPod, potom to skúste znova.",
   "other_ipod": "Bol pripojený iný iPod, a tak sa nič neodoslalo. Nechajte pripojený len tento iPod, potom to skúste znova.",
   "wrong_image": "Zavádzač z týchto súborov nie je ten, ktorý tento RockWheel posiela. Nič sa nezmenilo."
  }
 }
});
