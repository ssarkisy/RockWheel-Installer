// RockWheel's window in cs: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("cs", {
 "checkButton": "Zkontrolovat iPod",
 "checking": "Kontrola…",
 "fromFolder": "Instalovat ze složky…",
 "footChecks": "Při otevření hledá nové verze",
 "about": "O aplikaci",
 "sendLogs": "Odeslat protokoly…",
 "showIn": {
  "mac": "Zobrazit ve Finderu",
  "windows": "Zobrazit v Průzkumníku souborů",
  "linux": "Zobrazit ve složce"
 },
 "download": "Stahování {mb} MB",
 "searching": "Hledání iPodu…",
 "connectHead": "Připojte iPod",
 "connectText": {
  "mac": "Připojte ho kabelem. S původním firmwarem by se měl objevit ve Finderu; pokud ne, zapněte nejdřív ve Finderu jeho použití jako disku.",
  "windows": "Připojte ho kabelem. S původním firmwarem by se měl objevit v Průzkumníku souborů; pokud ne, zapněte nejdřív v iTunes volbu „Povolit použití jako disk“.",
  "linux": "Připojte ho kabelem. S původním firmwarem by se měl objevit ve správci souborů; pokud ne, nejdřív pro něj zapněte použití jako disk ve Finderu na Macu nebo v iTunes na PC."
 },
 "moreHead": "Je připojeno více iPodů",
 "moreText": "{n, plural, one {Je připojen # iPod. Nechte připojený jen ten, na který instalujete.} few {Jsou připojeny # iPody. Nechte připojený jen ten, na který instalujete.} many {Je připojeno # iPodu. Nechte připojený jen ten, na který instalujete.} other {Je připojeno # iPodů. Nechte připojený jen ten, na který instalujete.}}",
 "macHead": {
  "mac": "Tento iPod je formátovaný pro Mac",
  "windows": "Tento iPod není formátovaný pro Windows"
 },
 "macText": {
  "mac": "RockWheel potřebuje formát Windows (FAT32). Změna smaže z iPodu všechno; až bude RockWheel nainstalovaný, synchronizace s Finderem vám hudbu vrátí.",
  "windows": "RockWheel potřebuje formát Windows (FAT32). Obnovte iPod v iTunes na tomto PC: tím dostane FAT32 a vymaže se. Nejdřív ho synchronizujte, pak nainstalujte RockWheel.",
  "linux": "RockWheel potřebuje formát Windows (FAT32) a na Linuxu tato aplikace zatím formát změnit neumí. Obnovte iPod v iTunes na PC s Windows (to ho naformátuje na FAT32 a vymaže), nebo formát změňte pomocí RockWheel na Macu. Pak nainstalujte RockWheel."
 },
 "eraseHint": "Nic se nesmaže, dokud na další obrazovce nenapíšete ERASE.",
 "erase": {
  "head": "Smazat tento iPod pro RockWheel?",
  "text": "{name, select, none {Změna formátu iPodu na Windows (FAT32) z něj smaže všechno: hudbu, fotky, podcasty a všechny soubory, které na něm máte.} other {Změna formátu „{name}“ na Windows (FAT32) z něj smaže všechno: hudbu, fotky, podcasty a všechny soubory, které na něm máte.}}",
  "steps": {
   "mac": [
    "Nejdřív ho synchronizujte s Finderem: jen tak se přehrání a hodnocení od poslední synchronizace dostanou do vašeho Macu.",
    "Až bude RockWheel nainstalovaný, synchronizujte ho znovu: hudba se vrátí z Macu. Fotky a soubory, které jsou jen na iPodu, ne."
   ],
   "windows": [
    "Nejdřív ho synchronizujte s iTunes: přehrání a hodnocení od poslední synchronizace se do vašeho PC dostanou jen takhle.",
    "Až bude RockWheel nainstalovaný, synchronizujte ho znovu: hudba se vrátí z vašeho PC. Fotky a soubory, které jsou jen na iPodu, ne."
   ],
   "linux": [
    "Nejdřív ho synchronizujte s Finderem nebo iTunes na počítači, se kterým se synchronizuje: přehrání a hodnocení od poslední synchronizace se do toho počítače dostanou jen takhle.",
    "Až bude RockWheel nainstalovaný, synchronizujte ho tam znovu: hudba se vrátí. Fotky a soubory, které jsou jen na iPodu, ne."
   ]
  },
  "stays": "{model, select, photo {Software od Applu zůstává na iPod photo vedle RockWheelu.} classic {Software od Applu zůstává na iPod classic vedle RockWheelu.} other {Software od Applu zůstává na iPod Video vedle RockWheelu.}}",
  "label": "Pro potvrzení napište ERASE",
  "note": {
   "mac": "macOS se zeptá na heslo dřív, než se cokoli smaže. Nechte iPod připojený, dokud RockWheel neřekne, že je hotovo.",
   "windows": "Windows se zeptají na povolení dřív, než se cokoli smaže. Nechte iPod připojený, dokud RockWheel neřekne, že je hotovo.",
   "linux": "Systém se zeptá na heslo dřív, než se cokoli smaže. Nechte iPod připojený, dokud RockWheel neřekne, že je hotovo."
  },
  "cancel": "Zrušit",
  "button": "Smazat a nainstalovat"
 },
 "noVolumeHead": "Hudební svazek iPodu chybí",
 "noVolumeText": {
  "mac": "Mac iPod vidí, ale jeho hudební svazek nepřipojil. Chvíli počkejte, nebo ho odpojte a znovu připojte. Pokud se ani potom neobjeví, například po smazání, které nedoběhlo, obnovte iPod ve Finderu: vyberte ho a klikněte na Obnovit iPod.",
  "windows": "Windows iPod vidí, ale nepřidělily mu písmeno jednotky. Možná je formátovaný pro Mac: „Zkontrolovat iPod“ to zjistí.",
  "linux": "Linux iPod vidí, ale nepřipojil jeho hudební svazek. Otevřete iPod ve správci souborů, nebo ho odpojte a znovu připojte."
 },
 "cantReadText": {
  "mac": "RockWheel nemá povolení číst iPod. Povolte to v Nastavení systému › Soukromí a zabezpečení › Soubory a složky › Vyměnitelné svazky.",
  "windows": "RockWheel nemohl přečíst jednotku iPodu.",
  "linux": "RockWheel nemohl přečíst jednotku iPodu."
 },
 "classicRemountText": {
  "mac": "Hudební svazek iPodu je připojený tak, že ho RockWheel nemůže použít. RockWheel ho připojí znovu, až začnete.",
  "windows": "Hudební svazek iPodu je připojený tak, že ho RockWheel nemůže použít. RockWheel ho připojí znovu, až začnete.",
  "linux": "Hudební svazek iPodu je připojený tak, že ho RockWheel nemůže použít. RockWheel ho připojí znovu, až začnete; Linux se může zeptat na heslo."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · volno {free}}}",
 "gb": "{n} GB",
 "noDevice": "Žádný iPod",
 "onYourIpod": "Na vašem iPodu",
 "latest": "Nejnovější",
 "available": "K dispozici",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Jen původní firmware",
 "kindDev": "Vývojová verze",
 "kindUnfinished": "Nedokončená aktualizace",
 "kindOther": "Firmware pro jiný přehrávač ({target})",
 "noRockWheel": "Žádný",
 "versionUnknown": "Neznámá",
 "latestUnknown": "—",
 "latestOffline": "Nepodařilo se zjistit",
 "latestChecking": "Kontrola…",
 "noRelease": {
  "offline": "Tento počítač není připojen k internetu, takže RockWheel nelze stáhnout. Zkontrolujte připojení k internetu a zkuste to znovu.",
  "unreachable": "GitHub se nepodařilo zastihnout, takže RockWheel nelze stáhnout. Zkontrolujte připojení k internetu a zkuste to znovu.",
  "answered": "GitHub odpověděl chybou (HTTP {status}), takže RockWheel nelze stáhnout. Zkuste to později."
 },
 "offers": {
  "install": "RockWheel {to} lze nainstalovat. Vaše hudba na iPodu zůstane, původní firmware také.",
  "rockbox": "Rockbox. Jeho nastavení by se uchovalo ve složce .rockbox-old.",
  "update": "Je k dispozici aktualizace {from} → {to}. Vaše nastavení, knihovna i počty přehrání zůstanou, jak jsou.",
  "up_to_date": "iPod má nejnovější verzi, {version}.",
  "newer": "{version} je novější než nejnovější vydaná verze, {latest}.",
  "development_build": "Vývojová verze: sama o sobě nedostává nabídku žádné verze.",
  "unknown_version": "RockWheel, ale jeho verzi nelze přečíst.",
  "no_release": "",
  "not_supported": "Tento iPod není podporovaný: RockWheel běží na iPodu Video (5. a 5,5. generace) a na iPodu photo.",
  "no_build": "Nejnovější verze {version} nemá RockWheel pro tento iPod.",
  "finish": "Aktualizace na {to} nebyla dokončena. Do té doby iPod spouští předchozí verzi."
 },
 "go": {
  "install": "Instalovat RockWheel {to}",
  "update": "Aktualizovat na {to}",
  "reinstall": "Přeinstalovat {version}",
  "finish": "Dokončit aktualizaci na {to}",
  "erase": "Smazat a nainstalovat RockWheel…",
  "remount": "Znovu připojit svazek a pokračovat"
 },
 "passwordNote": {
  "mac": "macOS se zeptá na vaše heslo, aby mohl číst disk iPodu. „Zkontrolovat iPod“ nic nezapisuje.",
  "windows": "Windows se zeptají na povolení, aby mohly číst disk iPodu. „Zkontrolovat iPod“ nic nezapisuje.",
  "linux": "Systém se zeptá na vaše heslo, aby otevřel disk iPodu. „Zkontrolovat iPod“ nic nezapisuje."
 },
 "goNote": {
  "mac": "macOS se jednou zeptá na vaše heslo, aby mohl zkontrolovat disk iPodu.",
  "windows": "Windows se jednou zeptají na povolení, aby mohly zkontrolovat disk iPodu.",
  "linux": "Systém se zeptá na vaše heslo, aby otevřel disk iPodu."
 },
 "cancelledNote": {
  "mac": "Zrušeno. Nic se nezměnilo.",
  "windows": "Zrušeno. Nic se nezměnilo.",
  "linux": "Zrušeno. Nic se nezměnilo. Pokud jste pro tento účet ještě nenastavili heslo, jako na novém Steam Decku, otevřete Konsole a napište passwd."
 },
 "resultHead": "Výsledky kontroly",
 "resultRaw": "Úplná zpráva",
 "cancelled": {
  "mac": "Kontrola byla zrušena. Nic se nečetlo.",
  "windows": "Kontrola byla zrušena. Nic se nečetlo.",
  "linux": "Kontrola byla zrušena. Nic se nečetlo. Pokud jste pro tento účet ještě nenastavili heslo, jako na novém Steam Decku, otevřete Konsole a napište passwd."
 },
 "failed": "Kontrola selhala: {error}",
 "rows": {
  "model": "Model",
  "format": "Formát",
  "bootloader": "Zavaděč",
  "partition": "Oddíl firmwaru",
  "sector": "Velikost sektoru",
  "osos": "Hlavní obraz firmwaru",
  "next": "Další obraz",
  "gap": "Místo za zavaděčem",
  "maxBoot": "Největší zavaděč na místě",
  "method": "Čteno přes",
  "patcherError": "ipodpatcher",
  "directError": "Přímé čtení",
  "refused": "Odmítnuto"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Jiný iPod (model {number})",
 "formatWin": "Windows (FAT32), „winpod“",
 "formatMac": "Mac (HFS+), „macpod“",
 "bootloaderYes": "{name, select, none {Nainstalován, {n, plural, one {# bajt} few {# bajty} many {# bajtu} other {# bajtů}}} other {Nainstalován, {n, plural, one {# bajt} few {# bajty} many {# bajtu} other {# bajtů}} ({name})}}",
 "bootloaderNo": "Nenainstalován",
 "bootloaderUnknown": "Neznámo: disk se nepodařilo přečíst",
 "bytes": "{n, plural, one {# bajt} few {# bajty} many {# bajtu} other {# bajtů}}",
 "osos": "na {offset}, délka {length}, zavaděč na +{entry}",
 "methods": {
  "authopen": "authopen systému macOS",
  "direct": "přímé čtení",
  "helper": "pomocný program",
  "classic": "vlastní soubory iPodu"
 },
 "run": {
  "headUpdate": "Aktualizace na {version}",
  "headFinish": "Dokončování aktualizace na {version}",
  "headFolder": "Instalace ze složky",
  "sub": "Nechte iPod připojený.",
  "files": {
   "now": "Stahování {version}",
   "nowFolder": "Kontrola souborů",
   "done": "Staženo a zkontrolováno",
   "doneFolder": "Soubory zkontrolovány"
  },
  "ipod": {
   "now": "Kontrola iPodu",
   "nowNote": {
    "mac": "macOS se ptá na vaše heslo",
    "windows": "Windows se ptají na povolení",
    "linux": "Systém se ptá na vaše heslo"
   },
   "done": "iPod zkontrolován",
   "doneNote": "{model, select, photo {iPod photo, připravený na aktualizaci} classic {iPod classic, připravený na aktualizaci} other {iPod Video, připravený na aktualizaci}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, připravený na RockWheel} classic {iPod classic, připravený na RockWheel} other {iPod Video, připravený na RockWheel}}"
  },
  "erase": {
   "now": "Mazání iPodu a formátování pro Windows",
   "nowNote": "Neodpojujte iPod",
   "done": "Smazáno a naformátováno pro Windows",
   "checked": "{model, select, photo {iPod photo, naformátovaný pro Mac} classic {iPod classic, připravený k naformátování} other {iPod Video, naformátovaný pro Mac}}"
  },
  "prepare": {
   "now": "Příprava iPodu ke spuštění RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows se znovu ptají na povolení"
   },
   "done": "iPod připraven ke spuštění RockWheel",
   "doneNote": "Vlastní firmware iPodu také zůstane"
  },
  "copy": "Kopírování RockWheel {version}",
  "check": "Kontrola kopie",
  "eject": {
   "mac": "Vysunování",
   "windows": "Bezpečné odebírání"
  },
  "filesOf": "{total, plural, one {{done} z # souboru} few {{done} z # souborů} many {{done} z # souboru} other {{done} z # souborů}}",
  "mbOf": "{done} z {total} MB",
  "stop": "Zastavit",
  "stopping": "Zastaví se po tomto souboru…"
 },
 "done": {
  "head": "RockWheel {version} je na vašem iPodu",
  "ejected": {
   "mac": "iPod je vysunutý.",
   "windows": "iPod je bezpečně odebraný."
  },
  "next": "Odpojte iPod. Sám se restartuje do verze {version}.",
  "firstSteps": {
   "mac": [
    "Odpojte iPod. Pokud se sám nerestartuje, podržte Menu a prostřední tlačítko, dokud se nerestartuje.",
    "Znovu ho připojte. Ve Finderu se objeví jako iPod: synchronizujte odtud svou hudbu. Ve Finderu nevolte Obnovit: to iPod vymaže a odstraní RockWheel.",
    "Odpojte ho. Knihovna se načte, zatímco běží ukazatel průběhu."
   ],
   "windows": [
    "Odpojte iPod. Pokud se sám nerestartuje, podržte Menu a prostřední tlačítko, dokud se nerestartuje.",
    "Znovu ho připojte. V iTunes se objeví jako iPod: synchronizujte odtud svou hudbu. V iTunes nevolte Obnovit: to iPod vymaže a odstraní RockWheel.",
    "Odpojte ho. Knihovna se načte, zatímco běží ukazatel průběhu."
   ],
   "linux": [
    "Odpojte iPod. Pokud se sám nerestartuje, podržte Menu a prostřední tlačítko, dokud se nerestartuje.",
    "Znovu ho připojte. Synchronizujte hudbu pomocí Finderu na Macu nebo iTunes na PC, nebo na něj zkopírujte skladby ve správci souborů: iPod je přidá do své knihovny. Neobnovujte ho: to iPod vymaže a odstraní RockWheel.",
    "Odpojte ho. Knihovna se načte, zatímco běží ukazatel průběhu."
   ]
  },
  "convertedStep": "Znovu ho připojte. Ve Finderu se objeví jako iPod: synchronizujte ho tam a hudba se vrátí z vašeho Macu. Ve Finderu nevolte Obnovit: to iPod vymaže a odstraní RockWheel.",
  "firstNote": "{model, select, photo {Chcete-li místo toho spustit původní firmware, zapněte při startu přepínač Hold.} classic {Chcete-li místo toho spustit software od Applu, zapněte při startu přepínač Hold.} other {Chcete-li místo toho spustit původní firmware, třeba kvůli videu, zapněte při startu přepínač Hold.}}",
  "rewritten": "{n, plural, one {# soubor byl zapsán dvakrát: první kopie se nepřečetla stejně.} few {# soubory byly zapsány dvakrát: první kopie se nepřečetla stejně.} many {# souboru bylo zapsáno dvakrát: první kopie se nepřečetla stejně.} other {# souborů bylo zapsáno dvakrát: první kopie se nepřečetla stejně.}}",
  "gamesMissing": "Tyto soubory nemají hry navíc, takže hry zůstaly, jak byly.",
  "button": "Hotovo",
  "classicNote": {
   "mac": "Ve Finderu nevolte Aktualizovat ani Obnovit: aktualizace odebere zavaděč RockWheelu a obnovení iPod smaže.",
   "windows": "V iTunes nevolte Aktualizovat ani Obnovit: aktualizace odebere zavaděč RockWheelu a obnovení iPod smaže.",
   "linux": "Ve Finderu ani v iTunes nevolte Aktualizovat ani Obnovit: aktualizace odebere zavaděč RockWheelu a obnovení iPod smaže."
  },
  "bootloaderOffered": "Zavaděč tohoto iPodu možná ještě není ten od RockWheelu: „Přeinstalovat zavaděč…“ ho nahraje přes režim aktualizace iPodu.",
  "bootloaderIfApple": "Odpojte iPod. Jeho soubory jsou aktualizované. Pokud pak spustí software od Applu, „Přeinstalovat zavaděč…“ do něj nahraje zavaděč RockWheelu.",
  "rockboxBootloaderStays": "Odpojte iPod. Jeho soubory jsou aktualizované a zavaděč Rockboxu, pokud ho iPod má, je spustí. „Přeinstalovat zavaděč…“ ho nahradí zavaděčem RockWheelu, který se nahraje i tehdy, když se místo toho spustí software od Applu.",
  "descriptionUnread": {
   "mac": "Finder bude tento iPod ukazovat jako model se 120 GB: RockWheel tentokrát nepřečetl, jak se iPod sám popisuje. Napravíte to, když iPod připojíte znovu v diskovém režimu Applu a spustíte RockWheel.",
   "windows": "iTunes bude tento iPod ukazovat jako model se 120 GB: RockWheel tentokrát nepřečetl, jak se iPod sám popisuje. Napravíte to, když iPod připojíte znovu v diskovém režimu Applu, spustíte RockWheel a povolíte mu to, až se Windows zeptají.",
   "linux": "Finder i iTunes budou tento iPod ukazovat jako model se 120 GB: RockWheel tentokrát nepřečetl, jak se iPod sám popisuje. Napravíte to, když iPod připojíte znovu v diskovém režimu Applu, spustíte RockWheel a zadáte heslo, až se systém zeptá."
  },
  "descriptionUnsaved": {
   "mac": "Finder bude tento iPod ukazovat jako model se 120 GB: RockWheel nemohl uložit, jak se iPod sám popisuje.",
   "windows": "iTunes bude tento iPod ukazovat jako model se 120 GB: RockWheel nemohl uložit, jak se iPod sám popisuje.",
   "linux": "Finder i iTunes budou tento iPod ukazovat jako model se 120 GB: RockWheel nemohl uložit, jak se iPod sám popisuje."
  }
 },
 "errors": {
  "no_room": {
   "head": "iPod potřebuje o {short_mb} MB volného místa víc",
   "text": {
    "mac": "Uvolněte trochu místa (odeberte několik alb ve Finderu) a zkuste to znovu. Na iPodu se nic nezměnilo.",
    "windows": "Uvolněte trochu místa (odeberte několik alb v iTunes) a zkuste to znovu. Na iPodu se nic nezměnilo.",
    "linux": "Uvolněte trochu místa (odstraňte z iPodu část hudby) a zkuste to znovu. Na iPodu se nic nezměnilo."
   }
  },
  "download": {
   "head": "RockWheel se nepodařilo stáhnout",
   "text": "Zkontrolujte připojení k internetu a stiskněte Pokračovat."
  },
  "damaged": {
   "head": "Stažený soubor je poškozený",
   "text": "Jeho kontrolní součty nesouhlasí, takže se nic nezkopírovalo. Zkuste to později."
  },
  "unknown_bootloader": {
   "head": "Zavaděč není ten očekávaný",
   "text": "Zavaděč této verze není žádný z těch, které aplikace zná. Nic se nezkopírovalo."
  },
  "missing": {
   "head": "Ta složka nemá RockWheel pro tento iPod",
   "text": "Vyberte složku verze RockWheel, nebo složku sestavení, ve které je rockbox.zip."
  },
  "no_build": {
   "head": "Tato verze nemá RockWheel pro tento iPod",
   "text": "Nainstalujte ze složky s RockWheel pro tento iPod, nebo počkejte na verzi, která ho má. Nic se nezměnilo."
  },
  "archive": {
   "head": "Soubory nelze přečíst",
   "text": "Archiv s firmwarem je poškozený nebo to není RockWheel pro tento iPod. Nic se nezkopírovalo."
  },
  "files": {
   "head": "Soubory nelze přečíst",
   "text": "Zkopírujte zprávu do hlášení problému."
  },
  "no_ipod": {
   "head": "iPod není připojený",
   "text": "Připojte ho a stiskněte Pokračovat."
  },
  "no_volume": {
   "head": "Hudební svazek iPodu chybí",
   "text": "Chvíli počkejte, nebo iPod odpojte a znovu připojte, a pak stiskněte Pokračovat."
  },
  "more_than_one": {
   "head": "Je připojeno více iPodů",
   "text": "Nechte připojený jen ten, na který instalujete."
  },
  "mac_formatted": {
   "head": {
    "mac": "Tento iPod je formátovaný pro Mac",
    "windows": "Tento iPod není formátovaný pro Windows"
   },
   "text": {
    "mac": "RockWheel potřebuje formát Windows (FAT32). Vraťte se a zvolte Smazat a nainstalovat RockWheel…, abyste ho změnili. Nic se nezměnilo.",
    "windows": "RockWheel potřebuje formát Windows (FAT32). Obnovte iPod v iTunes na tomto PC: tím dostane FAT32 a vymaže se. Nic se nezměnilo.",
    "linux": "RockWheel potřebuje formát Windows (FAT32) a na Linuxu tato aplikace zatím formát změnit neumí. Obnovte iPod v iTunes na PC s Windows, nebo formát změňte pomocí RockWheel na Macu. Nic se nezměnilo."
   }
  },
  "erase_failed": {
   "head": "iPod se nepodařilo smazat",
   "text": "Nový formát se nezapsal: iPod je jako předtím, naformátovaný pro Mac, s vaší hudbou. Znovu ho připojte a zkuste to znovu."
  },
  "erase_half": {
   "head": "iPod zůstal napůl smazaný",
   "text": "Na jeho disku teď není celý ani jeden formát. Obnovte ho ve Finderu: vyberte iPod a klikněte na Obnovit iPod, čímž znovu dostane software od Applu a formát Mac. Pak RockWheel spusťte znovu. Pokud Finder iPod nevidí, nejdřív ho přepněte do diskového režimu: držte Menu a Select, dokud se nerestartuje, pak Select a Play."
  },
  "format_failed": {
   "head": "iPod se nepodařilo naformátovat",
   "text": "Je smazaný a jeho nový svazek s hudbou se nepodařilo zapsat. Obnovte ho ve Finderu: vyberte iPod a klikněte na Obnovit iPod. Pak RockWheel spusťte znovu."
  },
  "erase_not_seen": {
   "head": "Mac neviděl nový formát iPodu",
   "text": "iPod je smazaný a naformátovaný pro Windows a software od Applu se na něm dál spouští. Odpojte ho, znovu připojte a spusťte RockWheel: instalace bude pokračovat odtud. Až bude RockWheel nainstalovaný, synchronizujte iPod s Finderem, abyste dostali hudbu zpět."
  },
  "convert_refused": {
   "head": "RockWheel nemůže změnit formát tohoto iPodu",
   "text": "Jeho disk není rozdělený tak, jak RockWheel u iPodu Video, photo nebo classic čeká, takže se nic nesmazalo. Zkopírujte zprávu pro issue."
  },
  "not_supported": {
   "head": "Tento iPod není podporovaný",
   "text": "RockWheel běží na iPodu Video (5. a 5,5. generace), iPodu photo a iPodu classic. Nic se nezměnilo."
  },
  "not_supported_layout": {
   "head": "Tento iPod není podporovaný",
   "text": {
    "mac": "RockWheel běží na iPodu Video (5. a 5,5. generace) a na iPodu photo a disk tohoto iPodu není uspořádaný jako jejich. Pokud je to jeden z nich, obnovte ho ve Finderu (tím se vymaže) a pak nainstalujte RockWheel. Nic se nezměnilo.",
    "windows": "RockWheel běží na iPodu Video (5. a 5,5. generace) a na iPodu photo a disk tohoto iPodu není uspořádaný jako jejich. Pokud je to jeden z nich, obnovte ho v iTunes nebo Apple Devices (tím se vymaže) a pak nainstalujte RockWheel. Nic se nezměnilo.",
    "linux": "RockWheel běží na iPodu Video (5. a 5,5. generace) a na iPodu photo a disk tohoto iPodu není uspořádán jako jejich. Pokud je to jeden z nich, obnovte ho ve Finderu na Macu nebo v iTunes na PC (to ho vymaže) a pak nainstalujte RockWheel. Nic se nezměnilo."
   }
  },
  "old_firmware": {
   "head": "Tento iPod nejdřív potřebuje nejnovější software od Applu",
   "text": {
    "mac": "Má software Apple {has} a RockWheel potřebuje {needs}. Vyberte iPod ve Finderu a klikněte na Aktualizovat, ne na Obnovit: aktualizace zachová vaši hudbu. Pak RockWheel spusťte znovu. Nic se nezměnilo.",
    "windows": "Má software Apple {has} a RockWheel potřebuje {needs}. Vyberte iPod v iTunes a klikněte na Aktualizovat, ne na Obnovit: aktualizace zachová vaši hudbu. Pak RockWheel spusťte znovu. Nic se nezměnilo.",
    "linux": "Má software Apple {has} a RockWheel potřebuje {needs}. Vyberte iPod ve Finderu na Macu nebo v iTunes na PC a klikněte na Aktualizovat, ne na Obnovit: aktualizace zachová vaši hudbu. Pak RockWheel spusťte znovu. Nic se nezměnilo."
   },
   "classicWhy": "Aktualizujte ho dřív, než nainstalujete RockWheel: pozdější aktualizace odebere zavaděč RockWheelu."
  },
  "unreadable": {
   "head": "iPod nelze přečíst",
   "text": "Znovu ho připojte a stiskněte Pokračovat."
  },
  "not_allowed": {
   "head": "Heslo nebylo přijato",
   "text": {
    "mac": "Ke čtení a přípravě disku iPodu je potřeba heslo administrátora. Nic se nezměnilo.",
    "windows": "Ke čtení a přípravě disku iPodu je potřeba heslo administrátora. Nic se nezměnilo.",
    "linux": "Ke čtení a přípravě disku iPodu je potřeba heslo administrátora. Nic se nezměnilo. Pokud jste pro tento účet ještě nenastavili heslo, jako na novém Steam Decku, otevřete Konsole a napište passwd."
   }
  },
  "no_password": {
   "head": "Systém se nemohl zeptat na vaše heslo",
   "text": "K otevření disku iPodu je potřeba vaše heslo. Na Steam Decku si ho nejdřív nastavte: otevřete Konsole a napište passwd. Pak to zkuste znovu. Nic se nezměnilo."
  },
  "no_udisks": {
   "head": "RockWheel potřebuje udisks2",
   "text": "iPod najde a otevře přes udisks2, který na tomto počítači neběží. Nainstalujte balíček udisks2 svého systému, nebo nainstalujte RockWheel skriptem v terminálu."
  },
  "no_bootloader_file": {
   "head": "Tyto soubory nemohou připravit nový iPod",
   "text": "První instalace potřebuje zavaděč z verze pro tento iPod. Vyberte složku verze, nebo nainstalujte nejnovější verzi. Nic se nezměnilo."
  },
  "prepare_refused": {
   "head": "iPod nelze připravit",
   "text": "Jeho firmware není uspořádaný podle očekávání. Zkopírujte zprávu do hlášení problému. Nic se nezměnilo."
  },
  "restore_ipod": {
   "head": "RockWheel nejde nainstalovat na firmware tohoto iPodu",
   "text": {
    "mac": "Jeho oddíl firmwaru je uspořádaný tak, že ho instalátor nedokáže bezpečně změnit, a proto se nic nezměnilo. Obnovení iPodu ve Finderu ho uspořádá znovu: vyberte ho a klikněte na Obnovit iPod. Tím se iPod vymaže a odstraní se změny, které v jeho softwaru od Applu udělaly jiné aplikace; potom hudbu znovu synchronizujte. Pak nainstalujte RockWheel.",
    "windows": "Jeho oddíl firmwaru je uspořádaný tak, že ho instalátor nedokáže bezpečně změnit, a proto se nic nezměnilo. Obnovení iPodu v iTunes nebo Apple Devices ho uspořádá znovu. Tím se iPod vymaže a odstraní se změny, které v jeho softwaru od Applu udělaly jiné aplikace; potom hudbu znovu synchronizujte. Pak nainstalujte RockWheel.",
    "linux": "Oddíl s firmwarem je uspořádán tak, že ho instalátor nemůže bezpečně změnit, a tak se nic nezměnilo. Obnovení iPodu ve Finderu na Macu nebo v iTunes na PC ho uspořádá znovu. To iPod vymaže a odstraní změny, které v softwaru Apple na něm udělaly jiné aplikace; hudbu na něj pak vraťte. Potom nainstalujte RockWheel."
   }
  },
  "cut_short": {
   "head": "Poslední instalace byla přerušena",
   "text": {
    "mac": "Kopie toho, co ta instalace změnila, je na tomto počítači poškozená nebo chybí, takže ji RockWheel nemůže dokončit ani vrátit. Firmware iPodu může být napůl změněný: obnovte iPod ve Finderu (vyberte ho a klikněte na Obnovit iPod; tím se vymaže) a pak nainstalujte RockWheel.",
    "windows": "Kopie toho, co ta instalace změnila, je na tomto počítači poškozená nebo chybí, takže ji RockWheel nemůže dokončit ani vrátit. Firmware iPodu může být napůl změněný: obnovte iPod v iTunes nebo Apple Devices (tím se vymaže) a pak nainstalujte RockWheel.",
    "linux": "Kopie toho, co ona instalace změnila, je v tomto počítači poškozená nebo chybí, a tak ji RockWheel nemůže dokončit ani vrátit. Firmware iPodu může být napůl změněný: obnovte iPod ve Finderu na Macu nebo v iTunes na PC (to ho vymaže) a pak nainstalujte RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel nemohl uložit zálohu",
   "text": "Nejdřív na tomto počítači uloží kopii toho, co mění, a to se nepodařilo. Nic se nezměnilo."
  },
  "backup_room": {
   "head": "Na tomto počítači není místo pro zálohu",
   "text": "Než RockWheel iPod změní, uloží na tomto počítači kopii toho, co mění, a k tomu potřebuje {short_mb} MB volného místa. Uvolněte trochu místa a stiskněte Pokračovat. Nic se nezměnilo."
  },
  "unmount": {
   "head": "iPod se používá",
   "text": "{by, select, none {Zavřete všechna okna na iPodu a stiskněte Pokračovat. Nic se nezměnilo.} other {iPod používá {by}. Ukončete ho a stiskněte Pokračovat. Nic se nezměnilo.}}"
  },
  "rolled_back": {
   "head": "iPod se nepodařilo připravit",
   "text": "Zapsaná data se nepřečetla stejně, takže RockWheel vrátil iPod do původního stavu. Znovu ho připojte a stiskněte Pokračovat pro další pokus."
  },
  "restore_failed": {
   "head": "iPod zůstal napůl připravený",
   "text": "RockWheel na tomto počítači uložil, co změnil. Znovu připojte iPod a stiskněte Pokračovat: nejdřív změnu dokončí nebo vrátí. Pokud iPod mezitím nenastartuje, jeho režim disku stále funguje: při restartu podržte prostřední tlačítko a Play."
  },
  "backup_copy": {
   "head": "RockWheel nemohl uložit svou zálohu",
   "text": "Zálohu iPodu se nepodařilo zkopírovat do vlastní složky aplikace, takže zůstala tam, kde uvádí zpráva. Zkopírujte zprávu do hlášení problému."
  },
  "fda_refused": {
   "head": "macOS stále odmítá disk iPodu",
   "text": "Přístup k celému disku je zapnutý, a macOS přesto RockWheel k disku iPodu nepustil. Zkopírujte zprávu do hlášení problému. Nic se nezměnilo."
  },
  "prepare_failed": {
   "head": "iPod se nepodařilo připravit",
   "text": "Na iPodu se nic nezměnilo. Podrobnosti uvádějí proč; stiskněte Pokračovat pro další pokus, a pokud se to stane znovu, zkopírujte zprávu."
  },
  "check_unknown": {
   "head": "Disk iPodu se nepodařilo přečíst",
   "text": "Znovu připojte iPod a stiskněte Pokračovat. Nic se nezměnilo."
  },
  "check_failed": {
   "head": "iPod se nepodařilo zkontrolovat",
   "text": "Znovu připojte iPod a stiskněte Pokračovat. Nic se nezměnilo."
  },
  "ipod_changed": {
   "head": "iPod se změnil",
   "text": "Připojte jen iPod, se kterým jste začali, pak to zkuste znovu."
  },
  "write": {
   "head": "Kopírování se zastavilo",
   "text": "Znovu připojte iPod a stiskněte Pokračovat: aktualizace odtud pokračuje. Do té doby iPod spouští předchozí verzi."
  },
  "full": {
   "head": "iPod je plný",
   "text": "Uvolněte trochu místa a stiskněte Pokračovat. Do té doby iPod spouští předchozí verzi."
  },
  "read": {
   "head": "Kopii se nepodařilo znovu přečíst",
   "text": "Znovu připojte iPod a stiskněte Pokračovat pro další kontrolu."
  },
  "remount": {
   "head": "Kopii se nepodařilo zkontrolovat",
   "text": "{by, select, none {Zavřete všechna okna Finderu na iPodu a stiskněte Pokračovat.} other {iPod používá {by}. Ukončete ho a stiskněte Pokračovat.}}",
   "lost": "Hudební svazek iPodu se znovu nepřipojil poté, co ho RockWheel kvůli kontrole odpojil. Znovu připojte iPod a stiskněte Pokračovat, aby se kopie zkontrolovala znovu.",
   "otherDisk": "Svazek iPodu se vrátil na disku, o kterém RockWheel nemůže potvrdit, že je to tento iPod, a tak se z něj nic nečetlo. Připojte jen iPod, se kterým jste začali, a stiskněte Pokračovat.",
   "busy": "Svazek iPodu zůstal používaný, takže ho nešlo kvůli kontrole odpojit, a macOS neuvedl, co ho používá. Ukončete každou aplikaci, která může iPod používat, a stiskněte Pokračovat."
  },
  "mismatch": {
   "head": "Kopie dvakrát nesouhlasila",
   "text": "Soubor se po novém zápisu přečetl jinak. iPod možná má problém s diskem: zkopírujte zprávu do hlášení problému a pak stiskněte Pokračovat pro ještě jeden pokus."
  },
  "generic": {
   "head": "Něco se pokazilo",
   "text": "Zkopírujte zprávu do hlášení problému."
  },
  "afterErase": "iPod je smazaný a má teď formát Windows; software od Applu se na něm dál spouští. Klikněte na Pokračovat a nainstalujte RockWheel. Až bude nainstalovaný, synchronizujte iPod s Finderem, abyste dostali hudbu zpět.",
  "erasedNote": "iPod už je smazaný a má formát Windows: až bude RockWheel nainstalovaný, synchronizujte ho s Finderem, abyste dostali hudbu zpět.",
  "nothingChanged": "Nic se nezměnilo.",
  "cancelledHead": "Okno s heslem bylo zrušeno",
  "classic_erase_failed": {
   "head": "iPod se nepodařilo smazat",
   "text": "Nový formát se neujal: iPod je jako předtím, i s vaší hudbou. Připojte ho znovu a zkuste to znovu."
  },
  "classic_unfinished": {
   "head": "Přechod iPodu na formát Windows nebyl dokončen",
   "text": "iPod je smazaný. Připojte ho znovu v diskovém režimu Applu a spusťte RockWheel: naformátuje iPod ještě jednou. Neformátujte ho ve Windows."
  },
  "classic_damaged": {
   "head": "Disk iPodu se nepodařilo vrátit do původního stavu",
   "text": "iPod je smazaný. Obnovte ho ve Finderu nebo v iTunes: to ho znovu naformátuje a synchronizace vám hudbu vrátí. Zkopírujte zprávu pro issue."
  },
  "classic_not_seen": {
   "head": "Počítač nový formát iPodu neviděl",
   "text": "iPod je smazaný a naformátovaný pro Windows. Odpojte ho, připojte znovu v diskovém režimu Applu a spusťte RockWheel: odtud ho nainstaluje."
  },
  "remove_failed": {
   "head": "RockWheel se nepodařilo odebrat",
   "text": "Nic se nezměnilo. Podrobnosti uvádějí proč."
  },
  "remove_damaged": {
   "head": "Firmwarový oddíl iPodu může být poškozený",
   "text": "Zapsaná data se nepřečetla stejně a původní obsah se nepodařilo vrátit. Obnovte iPod ve Finderu nebo v iTunes: to ho smaže a synchronizace vám hudbu vrátí. Zkopírujte zprávu pro issue."
  },
  "remove_nothing": {
   "head": "Na tomto iPodu není zavaděč RockWheelu",
   "text": "Už spouští software od Applu. Nic se nezměnilo."
  }
 },
 "stopped": {
  "head": "Zastaveno",
  "text": "Aktualizace není dokončená. Do té doby iPod spouští předchozí verzi. Aplikace ji příště nabídne dokončit.",
  "textEarly": "Na iPodu se nic nezměnilo."
 },
 "copyReport": "Kopírovat zprávu",
 "copied": "Zkopírováno",
 "continueButton": "Pokračovat",
 "finishButton": "Dokončit aktualizaci",
 "back": "Zpět",
 "details": "Podrobnosti",
 "fda": {
  "head": "Povolte RockWheel přístup k disku iPodu",
  "text": "macOS RockWheel nedovolil číst ani připravit disk iPodu, ani s vaším heslem. Jednou potřebuje přístup k celému disku:",
  "steps": [
   "Otevřete Nastavení systému › Soukromí a zabezpečení › Přístup k celému disku.",
   "Zapněte RockWheel. Pokud v seznamu není, přidejte ho tlačítkem +: je ve složce Aplikace.",
   "Pokud macOS požádá o ukončení RockWheel, povolte to a znovu ho otevřete.",
   "Stiskněte Zkusit znovu."
  ],
  "open": "Otevřít Soukromí a zabezpečení",
  "again": "Zkusit znovu",
  "note": "RockWheel ho používá jen pro disk iPodu. Přístup pak můžete zase vypnout."
 },
 "options": {
  "head": "Volby",
  "games": {
   "title": "Hry navíc",
   "text": "Osm her z Rockboxu v Doplňky › Hry, aktualizovaných s každou aktualizací.",
   "always": "{games} jsou vždy k dispozici.",
   "pendingOn": "Hry navíc se přidají při instalaci nebo aktualizaci.",
   "pendingOff": "Hry navíc se odeberou při instalaci nebo aktualizaci.",
   "pendingAdd": "{n, plural, one {Hra {games} se přidá při instalaci nebo aktualizaci.} few {{games} se přidají při instalaci nebo aktualizaci.} many {{games} se přidají při instalaci nebo aktualizaci.} other {{games} se přidají při instalaci nebo aktualizaci.}}",
   "pendingDrop": "{n, plural, one {Hra {games} se odebere při instalaci nebo aktualizaci.} few {{games} se odeberou při instalaci nebo aktualizaci.} many {{games} se odeberou při instalaci nebo aktualizaci.} other {{games} se odeberou při instalaci nebo aktualizaci.}}",
   "noIpod": "Pro volbu připojte iPod.",
   "noGames": "Nejnovější verze nemá další hry pro tento iPod.",
   "names": {
    "2048": "2048",
    "bubbles": "Bubliny",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Cihly",
    "solitaire": "Pasiáns",
    "jewels": "Drahokamy",
    "minesweeper": "Hledání min",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Složky playlistů",
   "text": {
    "mac": "Finder do tohoto iPodu nesynchronizuje složky playlistů. Přeneste je z Hudby a objeví se po příští synchronizaci.",
    "windows": "iTunes do tohoto iPodu nesynchronizuje složky playlistů. Přeneste je z iTunes a objeví se po příští synchronizaci."
   },
   "more": {
    "mac": "Když složky změníte, přeneste je znovu. Na iPod jdou jen názvy složek a to, které playlisty v nich jsou.",
    "windows": "Když složky změníte, přeneste je znovu. Na iPod jdou jen názvy složek a to, které playlisty v nich jsou."
   },
   "hint": {
    "mac": "macOS se jednou zeptá, zda smí RockWheel číst vaše playlisty v Hudbě.",
    "windows": "Je potřeba iTunes z webu Apple: verzi z Microsoft Storu nelze číst."
   },
   "go": {
    "mac": "Přenést z Hudby",
    "windows": "Přenést z iTunes"
   },
   "reading": {
    "mac": "Čtení vašich playlistů v Hudbě…",
    "windows": "Čtení vašich playlistů v iTunes…"
   },
   "done": "{folders, plural, one {Na iPod se přenesla # složka s {playlists, plural, one {# playlistem} few {# playlisty} many {# playlistu} other {# playlisty}}. Objeví se po příští synchronizaci.} few {Na iPod se přenesly # složky s {playlists, plural, one {# playlistem} few {# playlisty} many {# playlistu} other {# playlisty}}. Objeví se po příští synchronizaci.} many {Na iPod se přeneslo # složky s {playlists, plural, one {# playlistem} few {# playlisty} many {# playlistu} other {# playlisty}}. Objeví se po příští synchronizaci.} other {Na iPod se přeneslo # složek s {playlists, plural, one {# playlistem} few {# playlisty} many {# playlistu} other {# playlisty}}. Objeví se po příští synchronizaci.}}",
   "none": {
    "mac": "Hudba nemá žádné složky playlistů, takže se nic nezapsalo: iPod si nechá složky, které má. Pokud se Hudba právě otevřela, počkejte, až se načte knihovna, a zkuste to znovu.",
    "windows": "iTunes nemá žádné složky playlistů, takže se nic nezapsalo: iPod si nechá složky, které má. Pokud se iTunes právě otevřel, počkejte, až se načte knihovna, a zkuste to znovu."
   },
   "needsRockWheel": "Nejdřív nainstalujte RockWheel, protože složky jdou do jeho vlastní složky na iPodu.",
   "openAutomation": "Otevřít Soukromí a zabezpečení",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel nemá povolení číst Hudbu. V Nastavení systému › Soukromí a zabezpečení › Automatizace zapněte Hudbu pod RockWheel a zkuste to znovu. Nic se nezapsalo.",
     "windows": "iTunes odmítl. Nic se nezapsalo."
    },
    "no_answer": {
     "mac": "Hudba neodpověděla. Otevřete Hudbu, zavřete okna, která zobrazuje, a zkuste to znovu. Nic se nezapsalo.",
     "windows": "iTunes neodpověděl. Otevřete iTunes, zavřete okna, která zobrazuje, a zkuste to znovu. Nic se nezapsalo."
    },
    "no_itunes": "iTunes se nepodařilo zastihnout. Nainstalujte iTunes z webu Apple (verzi z Microsoft Storu nelze číst), jednou ho otevřete a zkuste to znovu. Nic se nezapsalo.",
    "unreadable": {
     "mac": "Odpověď Hudby nelze přečíst. Nic se nezapsalo.",
     "windows": "Odpověď iTunes nelze přečíst. Nic se nezapsalo."
    },
    "failed": {
     "mac": "Čtení playlistů v Hudbě selhalo. Nic se nezapsalo.",
     "windows": "Čtení playlistů v iTunes selhalo. Nic se nezapsalo."
    },
    "no_rockwheel": "Nejdřív nainstalujte RockWheel: složky jdou do jeho vlastní složky na iPodu. Nic se nezapsalo.",
    "no_ipod": "Připojte iPod a zkuste to znovu. Nic se nezapsalo.",
    "more_than_one": "Je připojeno více iPodů. Nechte jen jeden a zkuste to znovu. Nic se nezapsalo.",
    "mac_formatted": "Tento iPod nejdřív potřebuje formát Windows (FAT32). Nic se nezapsalo.",
    "no_volume": "Hudební svazek iPodu chybí. Chvíli počkejte a zkuste to znovu. Nic se nezapsalo.",
    "ipod_changed": "iPod se během čtení playlistů změnil. Znovu ho připojte a zkuste to znovu. Nic se nezapsalo.",
    "write": "Složky se nepodařilo zapsat na iPod. Znovu ho připojte a přeneste je znovu.",
    "generic": "Něco se pokazilo. Nic se nezapsalo."
   }
  },
  "covers": {
   "title": "Obaly",
   "line": {
    "awaitingSync": "Obaly zatím nejsou synchronizované. Synchronizujte iPod.",
    "waiting": "{n, plural, one {# obal zatím není synchronizovaný. Synchronizujte znovu.} few {# obaly zatím nejsou synchronizované. Synchronizujte znovu.} many {# obalu zatím není synchronizováno. Synchronizujte znovu.} other {# obalů zatím není synchronizováno. Synchronizujte znovu.}}",
    "cantShow": "{n, plural, one {# obal nejde na iPodu zobrazit. Klikněte na tlačítko níže a udělejte kopii, kterou zobrazí.} few {# obaly nejdou na iPodu zobrazit. Klikněte na tlačítko níže a udělejte kopie, které zobrazí.} many {# obalu nejde na iPodu zobrazit. Klikněte na tlačítko níže a udělejte kopie, které zobrazí.} other {# obalů nejde na iPodu zobrazit. Klikněte na tlačítko níže a udělejte kopie, které zobrazí.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# skladba nemá obal v Hudbě. Přidejte ho v Hudbě a synchronizujte.} few {# skladby nemají obal v Hudbě. Přidejte ho v Hudbě a synchronizujte.} many {# skladby nemá obal v Hudbě. Přidejte ho v Hudbě a synchronizujte.} other {# skladeb nemá obal v Hudbě. Přidejte ho v Hudbě a synchronizujte.}}",
     "windows": "{n, plural, one {# skladba nemá obal v iTunes. Přidejte ho v iTunes a synchronizujte.} few {# skladby nemají obal v iTunes. Přidejte ho v iTunes a synchronizujte.} many {# skladby nemá obal v iTunes. Přidejte ho v iTunes a synchronizujte.} other {# skladeb nemá obal v iTunes. Přidejte ho v iTunes a synchronizujte.}}",
     "linux": "{n, plural, one {# skladba nemá obal v aplikaci, se kterou synchronizujete. Přidejte ho tam a synchronizujte.} few {# skladby nemají obal v aplikaci, se kterou synchronizujete. Přidejte ho tam a synchronizujte.} many {# skladby nemá obal v aplikaci, se kterou synchronizujete. Přidejte ho tam a synchronizujte.} other {# skladeb nemá obal v aplikaci, se kterou synchronizujete. Přidejte ho tam a synchronizujte.}}"
    },
    "blurry": "Některé obaly vypadají v hlavním menu rozmazaně. Na iPodu vyberte „Obnovit synchronizované obaly“ a pak synchronizujte.",
    "allFine": "Všechny obaly jsou na iPodu."
   },
   "go": "Udělat obaly pro ručně přidané skladby",
   "goCount": "{n, plural, one {Udělat obaly pro # ručně přidanou skladbu} few {Udělat obaly pro # ručně přidané skladby} many {Udělat obaly pro # ručně přidané skladby} other {Udělat obaly pro # ručně přidaných skladeb}}",
   "synced": "Synchronizované skladby dostávají obaly z vašeho počítače.",
   "allSynced": "Všechny skladby na tomto iPodu jsou synchronizované. Jejich obaly přicházejí z vašeho počítače."
  },
  "extcovers": {
   "hint": "Obrázky se berou ze samotných skladeb nebo z cover.jpg či folder.jpg vedle nich.",
   "stop": "Zastavit",
   "stopping": "Zastavuje se…",
   "reading": "Čtou se skladby na iPodu…",
   "readingCount": "Čtou se skladby na iPodu… {done} z {total}",
   "making": "Dělají se obaly… {done} z {total}",
   "writing": "Obaly se zapisují na iPod…",
   "done": "{n, plural, one {# obal šel na iPod.} few {# obaly šly na iPod.} many {# obalu šlo na iPod.} other {# obalů šlo na iPod.}}",
   "leftOut": "{n, plural, one {# se nevešel. iPod ho udělá sám, pokud to dokáže.} few {# se nevešly. iPod sám udělá ty, které dokáže.} many {# se nevešlo. iPod sám udělá ty, které dokáže.} other {# se nevešlo. iPod sám udělá ty, které dokáže.}}",
   "clashing": "{n, plural, one {# obrázek zůstal na iPodu: začíná a končí jako jiný a iPod by je spletl.} few {# obrázky zůstaly na iPodu: každý začíná a končí jako jiný a iPod by je spletl.} many {# obrázku zůstalo na iPodu: každý začíná a končí jako jiný a iPod by je spletl.} other {# obrázků zůstalo na iPodu: každý začíná a končí jako jiný a iPod by je spletl.}}",
   "undecodable": "{n, plural, one {# obrázek se nepodařilo přečíst.} few {# obrázky se nepodařilo přečíst.} many {# obrázku se nepodařilo přečíst.} other {# obrázků se nepodařilo přečíst.}}",
   "eject": "Vysuňte ho a objeví se, až iPod aktualizuje knihovnu.",
   "noPictures": "Žádná z ručně přidaných skladeb nemá obrázek, ve skladbě ani vedle ní.",
   "allKnown": "iPod už má obaly všech ručně přidaných skladeb.",
   "knownRest": "Ostatní už iPod má.",
   "unreadable": "Obrázky těchto skladeb se nepodařilo přečíst. Nic se nezapsalo.",
   "noRoom": "Na iPodu není na obaly místo. Uvolněte místo a zkuste to znovu. Nic se nezapsalo.",
   "stopped": "Zastaveno. Nic se nezapsalo.",
   "needsRockWheel": "Nejdřív nainstalujte RockWheel, protože obaly jdou do jeho vlastní složky na iPodu.",
   "errors": {
    "older": "Nejdřív aktualizujte RockWheel: verze na tomto iPodu nepřijímá obaly z počítače. Nic se nezapsalo.",
    "read": "Skladby na iPodu se nepodařilo přečíst. Znovu ho připojte a zkuste to znovu. Nic se nezapsalo.",
    "not_allowed": "macOS nedovolí RockWheel číst iPod: povolte to v Nastavení systému › Soukromí a zabezpečení › Soubory a složky › RockWheel › Vyměnitelné svazky. Nic se nezapsalo.",
    "not_allowed_old": "macOS nedovolí RockWheel číst iPod: povolte to v Předvolby systému › Zabezpečení a soukromí › Soukromí › Soubory a složky › RockWheel › Vyměnitelné svazky. Nic se nezapsalo.",
    "write": "Obaly se nepodařilo zapsat na iPod. Znovu ho připojte a zkuste to znovu."
   }
  },
  "damaged": {
   "title": "Poškozené soubory",
   "none": "iPod si nevšiml žádných poškozených souborů.",
   "songs": "{n, plural, one {# skladba je poškozená.} few {# skladby jsou poškozené.} many {# skladby je poškozeno.} other {# skladeb je poškozeno.}}",
   "albums": "{n, plural, one {Obaly # alba jsou poškozené.} few {Obaly # alb jsou poškozené.} many {Obaly # alba jsou poškozené.} other {Obaly # alb jsou poškozené.}}",
   "both": "{songs, plural, one {# skladba} few {# skladby} many {# skladby} other {# skladeb}} a {albums, plural, one {obaly # alba} few {obaly # alb} many {obaly # alba} other {obaly # alb}} jsou poškozené.",
   "pictures": "{n, plural, one {iPod nedokáže přečíst # obrázek.} few {iPod nedokáže přečíst # obrázky.} many {iPod nedokáže přečíst # obrázku.} other {iPod nedokáže přečíst # obrázků.}}",
   "review": "Prohlédnout…",
   "under": {
    "mac": "RockWheel hledá poškozené soubory v protokolech, které iPod zapisuje při každém připojení. Seznam zůstává na tomto Macu.",
    "windows": "RockWheel hledá poškozené soubory v protokolech, které iPod zapisuje při každém připojení. Seznam zůstává na tomto PC.",
    "linux": "RockWheel hledá poškozené soubory v protokolech, které iPod zapisuje při každém připojení. Seznam zůstává na tomto počítači."
   }
  },
  "language": {
   "title": "Jazyk",
   "automatic": "Automaticky: {language}"
  }
 },
 "logs": {
  "head": "Odeslat protokoly iPodu",
  "sub": "RockWheel dá tyto soubory z iPodu do jednoho zipu ve složce Stažené soubory. Zip odešlete sami, e-mailem nebo přes GitHub.",
  "what": {
   "health": "chyby, baterie, spánek a rychlosti procesoru",
   "crash": "pády a zamrznutí",
   "accessory": "zprávy mezi iPodem a autem, dokem nebo dálkovým ovladačem",
   "drive": "model a funkce disku, bez sériového čísla",
   "older": "starší záznamy z {name}"
  },
  "tooBig": "přes 1 MB, vynecháno",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "asi {size}",
  "hide": "Vynechat názvy skladeb a cesty",
  "named": "{n, plural, =0 {Žádný řádek neobsahuje název skladby, alba ani souboru.} one {# řádek obsahuje název skladby, alba nebo souboru. Místo něj bude <song 1>, <album 1> nebo podobně.} few {# řádky obsahují názvy skladeb, alb nebo souborů. Místo nich budou <song 1>, <album 1> a tak dále.} many {# řádku obsahuje názvy skladeb, alb nebo souborů. Místo nich budou <song 1>, <album 1> a tak dále.} other {# řádků obsahuje názvy skladeb, alb nebo souborů. Místo nich budou <song 1>, <album 1> a tak dále.}}",
  "car": "Názvy ve zprávách mezi iPodem a autem se také vynechávají.",
  "githubHides": "Pro GitHub se názvy skladeb a cesty vždy vynechávají.",
  "note": "Co se stalo? (nepovinné)",
  "notePublic": "Na GitHubu je vaše poznámka veřejná. Stane se názvem a textem hlášení.",
  "placeholder": "Například: iPod zamrzl po otevření Cover Flow.",
  "preview": "Zobrazit, co se odešle",
  "legend": "Zvýrazněná slova nahrazují názvy. Zbytek je přesně tak, jak ho iPod zapsal.",
  "legendRaw": "Toto je přesně tak, jak to iPod zapsal.",
  "ways": "E-mail dostane jen autor RockWheel. Hlášení problému na GitHubu i protokoly v něm si může přečíst kdokoli.",
  "cancel": "Zrušit",
  "github": "Otevřít hlášení na GitHubu",
  "email": "Vytvořit e-mail",
  "done": "Hotovo",
  "reading": "Čtení protokolů na iPodu…",
  "busy": "Počkejte, až RockWheel s iPodem skončí, a zkuste to znovu.",
  "readFailed": "Protokoly z iPodu se nepodařilo přečíst. Připojte ho znovu a zkuste to ještě jednou.",
  "none": "Tento iPod zatím nemá žádné protokoly.",
  "saveFailed": "Zip se nepodařilo uložit do složky Stažené soubory.",
  "saved": "{hidden, select, yes {{zip} je ve Stažených souborech, bez názvů skladeb a cest.} other {{zip} je ve Stažených souborech, s protokoly přesně tak, jak je iPod zapsal.}}",
  "mail": {
   "head": "Váš e-mail je připravený",
   "composed": {
    "mac": "V Mailu je nová zpráva pro autora RockWheel se zipem a vaší poznámkou. Zkontrolujte zprávu a v Mailu klikněte na Odeslat.",
    "windows": "Ve vašem poštovním programu je nová zpráva pro autora RockWheel se zipem a vaší poznámkou. Zkontrolujte zprávu a odešlete ji."
   },
   "composedNote": "Ve vašem poštovním programu je nová zpráva pro autora RockWheel s vaší poznámkou. Zkontrolujte zprávu a odešlete ji.",
   "ifMissing": "Pokud zip ve zprávě není, přetáhněte ho do ní ze složky Stažené soubory.",
   "dragIn": "Přetáhněte zip do zprávy ze složky Stažené soubory.",
   "anyAccount": "Zip můžete také poslat z jakéhokoli e-mailového účtu na adresu {address}.",
   "noApp": "Neotevřel se žádný poštovní program. Pošlete zip z jakéhokoli e-mailového účtu na adresu {address}."
  },
  "issue": {
   "head": "Dokončete hlášení na GitHubu",
   "opened": "V prohlížeči je otevřené nové hlášení. Vaše poznámka, model iPodu a obě verze jsou už vyplněné.",
   "noBrowser": "Prohlížeč se neotevřel. Vytvořte hlášení na adrese {address} a pak do jeho textu přetáhněte zip.",
   "steps": [
    "Pokud o to GitHub požádá, přihlaste se.",
    "Přetáhněte zip ze složky Stažené soubory do textu hlášení.",
    "Klikněte na Create."
   ],
   "publicHead": "Hlášení je veřejné.",
   "public": "Přečíst si ho i protokoly může kdokoli, a proto se pro GitHub názvy skladeb a cesty vždy vynechávají."
  }
 },
 "report": {
  "head": "Poškozené soubory na iPodu",
  "sub": "{since, select, none {Opravený soubor z tohoto seznamu zmizí po další aktualizaci knihovny na iPodu.} other {iPod je nachází od {since}. Opravený soubor z tohoto seznamu zmizí po další aktualizaci knihovny na iPodu.}}",
  "synced": "Synchronizovaná",
  "syncedSongs": "{n, plural, one {# synchronizovaná skladba} few {# synchronizované skladby} many {# synchronizované skladby} other {# synchronizovaných skladeb}}",
  "how": "{how, select, before {zastavila se před prvním zvukem} after {zastavila se, když už hrála} other {její tagy nešlo přečíst}}",
  "now": "{now, select, gone {mezitím smazána} other {mezitím nahrazena}}",
  "picture": "{p, select, folder {obrázek složky} other {obrázek ve skladbě}}",
  "frozeFile": "Soubor {format} o velikosti {size}",
  "songs": "{n, plural, one {# skladba} few {# skladby} many {# skladby} other {# skladeb}}",
  "songsNamed": "{n, plural, one {# skladba jmenovitě} few {# skladby jmenovitě} many {# skladby jmenovitě} other {# skladeb jmenovitě}}",
  "allOf": "{n, plural, one {jediná skladba složky} few {všechny # skladby složky} many {všech # skladby složky} other {všech # skladeb složky}}",
  "ofIts": "{n} z {total, plural, one {# skladby složky} few {# skladeb složky} many {# skladby složky} other {# skladeb složky}}",
  "more": {
   "songs": "{n, plural, one {Zobrazit ještě # skladbu} few {Zobrazit ještě # skladby} many {Zobrazit ještě # skladby} other {Zobrazit ještě # skladeb}}",
   "files": "{n, plural, one {Zobrazit ještě # soubor} few {Zobrazit ještě # soubory} many {Zobrazit ještě # souboru} other {Zobrazit ještě # souborů}}",
   "albums": "{n, plural, one {Zobrazit ještě # album} few {Zobrazit ještě # alba} many {Zobrazit ještě # alba} other {Zobrazit ještě # alb}}",
   "pictures": "{n, plural, one {Zobrazit ještě # obrázek} few {Zobrazit ještě # obrázky} many {Zobrazit ještě # obrázku} other {Zobrazit ještě # obrázků}}"
  },
  "named": {
   "plays": "{n, plural, one {iPod jmenuje jen několik skladeb najednou, takže # další nepovedené přehrání nemá název.} few {iPod jmenuje jen několik skladeb najednou, takže # další nepovedená přehrání nemají název.} many {iPod jmenuje jen několik skladeb najednou, takže # dalšího nepovedeného přehrání nemá název.} other {iPod jmenuje jen několik skladeb najednou, takže # dalších nepovedených přehrání nemá název.}}",
   "albums": "{total, plural, one {iPod jmenoval {n} z # alba. Jedno obnovení obalů ho opraví.} few {iPod jmenoval prvních {n} z # alb. Jedno obnovení obalů opraví všechna.} many {iPod jmenoval prvních {n} z # alba. Jedno obnovení obalů opraví všechna.} other {iPod jmenoval prvních {n} z # alb. Jedno obnovení obalů opraví všechna.}}",
   "some": "{total, plural, one {iPod jmenoval {n} z #. Najednou jmenuje jen několik. Opravte tyto a vysuňte iPod. Po aktualizaci knihovny ho připojte znovu a uvidíte další.} few {iPod jmenoval {n} z #. Najednou jmenuje jen několik. Opravte tyto a vysuňte iPod. Po aktualizaci knihovny ho připojte znovu a uvidíte další.} many {iPod jmenoval {n} z #. Najednou jmenuje jen několik. Opravte tyto a vysuňte iPod. Po aktualizaci knihovny ho připojte znovu a uvidíte další.} other {iPod jmenoval {n} z #. Najednou jmenuje jen několik. Opravte tyto a vysuňte iPod. Po aktualizaci knihovny ho připojte znovu a uvidíte další.}}",
   "list": "{total, plural, one {Seznam iPodu jmenuje {n} z #. Až tyto opravíte, další aktualizace knihovny ukáže zbytek.} few {Seznam iPodu jmenuje {n} z #. Až tyto opravíte, další aktualizace knihovny ukáže zbytek.} many {Seznam iPodu jmenuje {n} z #. Až tyto opravíte, další aktualizace knihovny ukáže zbytek.} other {Seznam iPodu jmenuje {n} z #. Až tyto opravíte, další aktualizace knihovny ukáže zbytek.}}"
  },
  "groups": {
   "left_out": {
    "title": "Skladby vynechané z knihovny",
    "text": "{n, plural, one {iPod nedokáže přečíst její tagy, a proto ji neukazuje v Hudbě. Byla na iPod zkopírována bez synchronizace.} few {iPod nedokáže přečíst jejich tagy, a proto je neukazuje v Hudbě. Byly na iPod zkopírovány bez synchronizace.} many {iPod nedokáže přečíst jejich tagy, a proto je neukazuje v Hudbě. Byly na iPod zkopírovány bez synchronizace.} other {iPod nedokáže přečíst jejich tagy, a proto je neukazuje v Hudbě. Byly na iPod zkopírovány bez synchronizace.}}",
    "advice": "Dejte na její místo dobrou kopii, nebo soubor smažte. iPod ho znovu přečte při další aktualizaci knihovny."
   },
   "not_played": {
    "title": "Skladby, které se nepřehrály",
    "text": "{n, plural, one {iPod ji nemohl přehrát kvůli chybě v souboru.} few {iPod je nemohl přehrát kvůli chybám v souborech.} many {iPod je nemohl přehrát kvůli chybám v souborech.} other {iPod je nemohl přehrát kvůli chybám v souborech.}}",
    "advice": {
     "mac": "{has, select, synced {Přehrajte skladbu v Hudbě na tomto Macu. Pokud se nepřehraje ani tam, je poškozená samotná skladba, takže ji v Hudbě nahraďte a synchronizujte. Pokud se přehraje, pošlete protokoly iPodu.} sideloaded {Dejte na její místo dobrou kopii, nebo soubor smažte.} other {Přehrajte synchronizovanou skladbu v Hudbě na tomto Macu. Pokud se nepřehraje ani tam, je poškozená samotná skladba, takže ji v Hudbě nahraďte a synchronizujte. Pokud se přehraje, pošlete protokoly iPodu. Ručně přidaný soubor nahraďte dobrou kopií, nebo ho smažte.}}",
     "windows": "{has, select, synced {Přehrajte skladbu v iTunes na tomto PC. Pokud se nepřehraje ani tam, je poškozená samotná skladba, takže ji v iTunes nahraďte a synchronizujte. Pokud se přehraje, pošlete protokoly iPodu.} sideloaded {Dejte na její místo dobrou kopii, nebo soubor smažte.} other {Přehrajte synchronizovanou skladbu v iTunes na tomto PC. Pokud se nepřehraje ani tam, je poškozená samotná skladba, takže ji v iTunes nahraďte a synchronizujte. Pokud se přehraje, pošlete protokoly iPodu. Ručně přidaný soubor nahraďte dobrou kopií, nebo ho smažte.}}",
     "linux": "{has, select, synced {Přehrajte skladbu v aplikaci, se kterou synchronizujete. Pokud se nepřehraje ani tam, je poškozená samotná skladba, takže ji tam nahraďte a synchronizujte. Pokud se přehraje, pošlete protokoly iPodu.} sideloaded {Dejte na její místo dobrou kopii, nebo soubor smažte.} other {Přehrajte synchronizovanou skladbu v aplikaci, se kterou synchronizujete. Pokud se nepřehraje ani tam, je poškozená samotná skladba, takže ji tam nahraďte a synchronizujte. Pokud se přehraje, pošlete protokoly iPodu. Ručně přidaný soubor nahraďte dobrou kopií, nebo ho smažte.}}"
    }
   },
   "froze": {
    "title": "Soubory, na kterých iPod zamrzl",
    "text": "{n, plural, one {iPod zamrzl nebo se restartoval, když četl tagy tohoto souboru. Teď ho vynechává z knihovny, dokud se soubor nezmění.} few {iPod zamrzl nebo se restartoval, když četl tagy těchto souborů. Teď je vynechává z knihovny, dokud se nezmění.} many {iPod zamrzl nebo se restartoval, když četl tagy těchto souborů. Teď je vynechává z knihovny, dokud se nezmění.} other {iPod zamrzl nebo se restartoval, když četl tagy těchto souborů. Teď je vynechává z knihovny, dokud se nezmění.}}",
    "advice": "Dejte na jeho místo dobrou kopii, nebo soubor smažte."
   },
   "noise": {
    "title": "Alba s poškozenými synchronizovanými obaly",
    "text": "{n, plural, one {Některé obaly synchronizované na iPod pro toto album jsou poškozené. iPod ukáže jinou dobrou kopii obalu, pokud ji má, jinak žádný obal.} few {Některé obaly synchronizované na iPod pro tato alba jsou poškozené. iPod ukáže jinou dobrou kopii obalu, pokud ji má, jinak žádný obal.} many {Některé obaly synchronizované na iPod pro tato alba jsou poškozené. iPod ukáže jinou dobrou kopii obalu, pokud ji má, jinak žádný obal.} other {Některé obaly synchronizované na iPod pro tato alba jsou poškozené. iPod ukáže jinou dobrou kopii obalu, pokud ji má, jinak žádný obal.}}",
    "advice": "Na iPodu zvolte „Obnovit synchronizované obaly“ a pak synchronizujte. Tato synchronizace znovu zkopíruje každý obal a může chvíli trvat."
   },
   "cant_show": {
    "title": "Obaly, které iPod nedokáže ukázat",
    "text": "{n, plural, one {Tato ručně přidaná skladba má obrázek ve formátu PNG nebo progresivní JPEG, a ty iPod ukázat nedokáže.} few {Tyto ručně přidané skladby mají obrázky ve formátu PNG nebo progresivní JPEG, a ty iPod ukázat nedokáže.} many {Tyto ručně přidané skladby mají obrázky ve formátu PNG nebo progresivní JPEG, a ty iPod ukázat nedokáže.} other {Tyto ručně přidané skladby mají obrázky ve formátu PNG nebo progresivní JPEG, a ty iPod ukázat nedokáže.}}",
    "advice": "RockWheel umí udělat kopie, které iPod ukáže."
   },
   "pictures": {
    "title": "Obrázky, které iPod nedokáže přečíst",
    "text": "{n, plural, one {Tento obrázek ručně přidané skladby je poškozený nebo ve formátu, který iPod nečte.} few {Tyto obrázky ručně přidaných skladeb jsou poškozené nebo ve formátu, který iPod nečte.} many {Tyto obrázky ručně přidaných skladeb jsou poškozené nebo ve formátu, který iPod nečte.} other {Tyto obrázky ručně přidaných skladeb jsou poškozené nebo ve formátu, který iPod nečte.}}",
    "advice": "Otevřete obrázek v editoru obrázků a uložte ho znovu jako JPEG."
   }
  },
  "unplugged": "{n, plural, one {iPod byl jednou odpojen bez vysunutí poté, co na něj počítač zapisoval. Před odpojením ho vysuňte, protože soubor, který se ještě zapisuje, se může poškodit.} few {iPod byl #krát odpojen bez vysunutí poté, co na něj počítač zapisoval. Před odpojením ho vysuňte, protože soubor, který se ještě zapisuje, se může poškodit.} many {iPod byl #krát odpojen bez vysunutí poté, co na něj počítač zapisoval. Před odpojením ho vysuňte, protože soubor, který se ještě zapisuje, se může poškodit.} other {iPod byl #krát odpojen bez vysunutí poté, co na něj počítač zapisoval. Před odpojením ho vysuňte, protože soubor, který se ještě zapisuje, se může poškodit.}}",
  "limits": "V tomto seznamu je jen to, čeho si iPod všiml. MP3 hraje dál i přes poškozenou část a další poškozené skladby iPod najde, až když je přehraje."
 },
 "lastfm": {
  "send": "Posílat moje přehrávání na Last.fm",
  "text": {
   "mac": "Když připojíte iPod s RockWheel, skladby, které přehrál, odejdou do vašeho účtu Last.fm. Dokud je to zapnuté, má RockWheel ikonu na řádku nabídek.",
   "windows": "Když připojíte iPod s RockWheel, skladby, které přehrál, odejdou do vašeho účtu Last.fm. Dokud je to zapnuté, má RockWheel ikonu v oznamovací oblasti."
  },
  "signingIn": "Povolte RockWheel na stránce Last.fm v prohlížeči a pak se sem vraťte.",
  "openPage": "Otevřít stránku znovu",
  "cancel": "Zrušit",
  "signInFailed": "Přihlášení se nezdařilo: {error}",
  "failed": "Odeslání se nezdařilo: {error}",
  "loginFailed": "Spouštění při přihlášení se nepodařilo změnit: {error}",
  "moveFirst": "Nejdřív přesuňte RockWheel do složky Aplikace: pomocník Last.fm se při přihlášení spouští odtud, kde je RockWheel.",
  "move": "Přesunout do Aplikací",
  "moveFailed": "RockWheel se nepodařilo přesunout: {error}",
  "moveDenied": "macOS nedovolil RockWheel změnit kopii ve složce Aplikace. Přetáhněte tam RockWheel sami, nebo ho povolte v Nastavení systému › Soukromí a zabezpečení › Správa aplikací a zkuste to znovu.",
  "moveNotYours": "Kopie RockWheel ve složce Aplikace patří jinému uživateli nebo systému macOS, takže ji tato nemůže nahradit. Přetáhněte tam RockWheel sami: Finder se zeptá na heslo.",
  "logKept": "Záznam iPodu se nepodařilo vyprázdnit, proto se jeho přehrávání příště zkontrolují znovu; nic neodejde dvakrát.",
  "signedIn": "Přihlášeno jako {name}",
  "signOut": "Odhlásit se z Last.fm",
  "atLogin": "Spustit při přihlášení",
  "notify": "Dát vědět po každém odeslání",
  "notifyOff": "Oznámení aplikace RockWheel Last.fm jsou vypnutá v Nastavení systému",
  "notifyOffOld": "Oznámení aplikace RockWheel Last.fm jsou vypnutá v Předvolbách systému",
  "notifyOpen": "Otevřít nastavení oznámení",
  "notifyOpenOld": "Otevřít předvolby oznámení",
  "stopped": "Odesílání je zastavené: nic se neodešle, dokud ho tady nespustíte nebo se znovu nepřihlásíte.",
  "start": "Spustit",
  "signInAgain": "Přihlásit znovu",
  "waitingPlays": "{n, plural, one {# přehrání čeká na další odeslání.} few {# přehrání čekají na další odeslání.} many {# přehrání čeká na další odeslání.} other {# přehrání čeká na další odeslání.}}",
  "tooOld": "{n, plural, one {# přehrání bylo starší než dva týdny, a to Last.fm nepřijímá.} few {# přehrání byla starší než dva týdny, a to Last.fm nepřijímá.} many {# přehrání bylo starší než dva týdny, a to Last.fm nepřijímá.} other {# přehrání bylo starších než dva týdny, a to Last.fm nepřijímá.}}",
  "ahead": "{n, plural, one {# přehrání má datum o víc než den napřed oproti hodinám tohoto počítače: hodiny iPodu nejspíš šly špatně.} few {# přehrání mají datum o víc než den napřed oproti hodinám tohoto počítače: hodiny iPodu nejspíš šly špatně.} many {# přehrání má datum o víc než den napřed oproti hodinám tohoto počítače: hodiny iPodu nejspíš šly špatně.} other {# přehrání má datum o víc než den napřed oproti hodinám tohoto počítače: hodiny iPodu nejspíš šly špatně.}}",
  "review": "Zobrazit…",
  "aheadSheet": {
   "head": "Přehrávání s datem v budoucnosti",
   "text": "Hodiny tohoto počítače ukazují {now} ({zone}). iPod zaznamenal tato přehrávání o víc než den později, takže by je Last.fm nepřijal: čekají v záznamu iPodu.",
   "logged": "Zaznamenáno",
   "song": "Skladba",
   "setAside": "Odložit stranou",
   "keep": "Nechat čekat",
   "note": "Odložená se neodesílají a jejich kopie zůstane v tomto počítači. Potom nastavte hodiny iPodu.",
   "needsIpod": "Připojte iPod, abyste je mohli odložit."
  },
  "agent": {
   "waiting": "Čeká se na iPod",
   "sending": "Odesílá se přehrávání na Last.fm…",
   "sent": "{n, plural, one {Odesláno # přehrání, {when}} few {Odeslána # přehrání, {when}} many {Odesláno # přehrání, {when}} other {Odesláno # přehrání, {when}}}",
   "nothing": "Nic nového k odeslání, {when}",
   "allSent": "Žádná nová přehrání: vše už je odesláno (zkontrolováno {when})",
   "when": "{day, select, today {dnes v {time}} yesterday {včera v {time}} other {{date} v {time}}}",
   "notSignedIn": "Přihlaste se k Last.fm v RockWheel",
   "signInAgain": "Last.fm žádá nové přihlášení",
   "network": "Last.fm není k dosažení: zkusí se to později",
   "dailyLimit": "Denní limit Last.fm je vyčerpán: zbytek půjde zítra",
   "noApi": "Tato verze nemůže posílat na Last.fm",
   "failed": "Odeslání se nezdařilo: viz RockWheel",
   "sendNow": "Odeslat teď",
   "open": "Otevřít RockWheel…",
   "atLogin": "Spustit při přihlášení",
   "quit": "Ukončit",
   "notifySent": "{n, plural, one {Na Last.fm odesláno # přehrání} few {Na Last.fm odeslána # přehrání} many {Na Last.fm odesláno # přehrání} other {Na Last.fm odesláno # přehrání}}",
   "notifySignIn": "Last.fm žádá nové přihlášení: otevřete RockWheel",
   "notifyAllSent": "Žádná nová přehrání: vše už je na Last.fm odesláno",
   "busy": "RockWheel právě pracuje s iPodem: zkuste to za minutu znovu",
   "noIpod": "Není připojen žádný iPod s RockWheel",
   "unreadable": "Záznam iPodu se nepodařilo přečíst: zkuste to za chvíli znovu",
   "notAllowed": "macOS nedovolí RockWheel Last.fm číst iPod: povolte to v Nastavení systému › Soukromí a zabezpečení › Soubory a složky › RockWheel Last.fm › Vyměnitelné svazky",
   "notAllowedOld": "macOS nedovolí RockWheel Last.fm číst iPod: povolte to v Předvolby systému › Zabezpečení a soukromí › Soukromí › Soubory a složky › RockWheel Last.fm › Vyměnitelné svazky"
  }
 },
 "listenbrainz": {
  "send": "Posílat moje přehrávání na ListenBrainz",
  "text": {
   "mac": "Když připojíte iPod s RockWheel, skladby, které přehrál, odejdou do vašeho účtu ListenBrainz. Dokud je to zapnuté, má RockWheel ikonu na řádku nabídek.",
   "windows": "Když připojíte iPod s RockWheel, skladby, které přehrál, odejdou do vašeho účtu ListenBrainz. Dokud je to zapnuté, má RockWheel ikonu v oznamovací oblasti.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Kontrola…",
  "cancel": "Zrušit",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Přihlášení se nezdařilo: {error}",
  "failed": "Odeslání se nezdařilo: {error}",
  "signedIn": "Přihlášeno jako {name}",
  "signedInAt": "Přihlášeno jako {name} ({by})",
  "signOut": "Odhlásit se z ListenBrainz",
  "sendNow": "Odeslat teď",
  "sending": "Odesílá se přehrávání na ListenBrainz…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "Vyšla aplikace RockWheel {version}",
  "button": "Aktualizovat",
  "downloading": "Stahuje se aktualizace… {pct} %",
  "installing": "Instaluje se aktualizace…",
  "failed": "Aktualizace se nenainstalovala. RockWheel zůstal, jaký byl.",
  "busy": "Dokončete, co právě běží, a pak stiskněte Aktualizovat.",
  "moveFirst": "Nejdřív přesuňte RockWheel do složky Aplikace: tam, kde je teď, se nemůže sám aktualizovat."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Verze aplikace {version}",
  "line": "{version} · {system}",
  "licence": "Svobodný software: můžete ho šířit a měnit podle GNU General Public License, verze 3 nebo novější. Jeho zdrojový kód je pod GPL verze 2 nebo novější; aplikace je sestavena s okenní knihovnou Tauri, která je pod licencí Apache 2.0, takže aplikace jako celek je pod verzí 3 nebo novější.",
  "network": "Při otevření se zeptá GitHubu na nejnovější verzi RockWheel a na nejnovější verzi této aplikace. Stahuje jen soubory této verze a novou verzi aplikace, když zvolíte Aktualizovat. Sám RockWheel o vás, tomto počítači ani vašem iPodu nic neodesílá. Když zvolíte Odeslat protokoly, uloží protokoly iPodu jako zip do Stažených souborů a otevře e-mail nebo hlášení na GitHubu s vaší poznámkou, modelem iPodu, verzemi RockWheel v iPodu a této aplikace a operačním systémem tohoto počítače. Odešlete je sami. Se zapnutým „Posílat moje přehrávání na Last.fm“ odcházejí skladby přehrané na vašem iPodu do vašeho účtu Last.fm.",
  "close": "Zavřít"
 },
 "system": {
  "prompt_check": "RockWheel chce číst disk vašeho iPodu, aby zjistil, jaký firmware spouští.",
  "prompt_install": "RockWheel chce zkontrolovat disk vašeho iPodu a připravit ho ke spuštění RockWheel.",
  "prompt_prepare": "RockWheel chce připravit disk vašeho iPodu ke spuštění RockWheel.",
  "prompt_convert": "RockWheel chce smazat disk vašeho iPodu, naformátovat ho pro Windows a připravit ho ke spuštění RockWheelu.",
  "prompt_admin_read": "RockWheel chce přímo číst disk vašeho iPodu.",
  "prompt_admin_prepare": "RockWheel chce připravit disk vašeho iPodu ke spuštění RockWheel.",
  "prompt_admin_convert": "RockWheel chce smazat disk vašeho iPodu a naformátovat ho pro Windows.",
  "picker_title": "Vyberte složku verze RockWheel, nebo složku sestavení s rockbox.zip",
  "aside_title": "Přejmenovat složku .rockbox?",
  "aside_text": "Složka .rockbox v tomto iPodu nepochází z RockWheel. Bude přejmenována na .rockbox-old- s dnešním datem a zůstane v iPodu. Její nastavení a databáze se do RockWheel nepřenesou.",
  "aside_rename": "Přejmenovat a instalovat",
  "aside_cancel": "Zrušit",
  "plist_apple_events": "RockWheel čte vaše složky playlistů z Hudby, aby je ukázal na vašem iPodu.",
  "plist_removable_volumes": "RockWheel čte, jaká verze jeho firmwaru je na vašem iPodu.",
  "menu_about": "O aplikaci RockWheel",
  "menu_services": "Služby",
  "menu_hide": "Skrýt RockWheel",
  "menu_hide_others": "Skrýt ostatní",
  "menu_show_all": "Zobrazit vše",
  "menu_quit": "Ukončit RockWheel",
  "menu_file": "Soubor",
  "menu_close_window": "Zavřít okno",
  "menu_edit": "Úpravy",
  "menu_undo": "Odvolat",
  "menu_redo": "Opakovat",
  "menu_cut": "Vyjmout",
  "menu_copy": "Kopírovat",
  "menu_paste": "Vložit",
  "menu_select_all": "Vybrat vše",
  "menu_view": "Zobrazení",
  "menu_fullscreen": "Přejít na celou obrazovku",
  "menu_window": "Okno",
  "menu_minimize": "Minimalizovat",
  "menu_zoom": "Zvětšit/zmenšit",
  "menu_help": "Nápověda",
  "menu_send_logs": "Odeslat protokoly iPodu…",
  "prompt_remove": "RockWheel chce odebrat svůj zavaděč z disku vašeho iPodu."
 },
 "eject": {
  "button": "Vysunout iPod",
  "label": "Vysunout iPod",
  "ejecting": {
   "mac": "Vysunování…",
   "windows": "Bezpečné odebírání…"
  },
  "head": {
   "mac": "iPod je vysunutý",
   "windows": "iPod je bezpečně odebraný"
  },
  "text": "Teď ho můžete odpojit. RockWheel si při startu aktualizuje knihovnu, zatímco běží ukazatel průběhu.",
  "textPlain": "Teď ho můžete odpojit.",
  "busy": {
   "mac": "{pid, select, none {iPod používá {by}, a proto se nevysunul. Ukončete ho, nebo chvíli počkejte, a zkuste to znovu.} other {iPod používá {by} (PID {pid}), a proto se nevysunul. Ukončete ho, nebo chvíli počkejte, a zkuste to znovu.}}",
   "windows": "{pid, select, none {iPod používá {by}, a proto nebyl bezpečně odebrán. Ukončete ho, nebo chvíli počkejte, a zkuste to znovu.} other {iPod používá {by} (PID {pid}), a proto nebyl bezpečně odebrán. Ukončete ho, nebo chvíli počkejte, a zkuste to znovu.}}"
  },
  "busyUnknown": {
   "mac": "Něco iPod používá, a proto se nevysunul. Zavřete všechna okna na iPodu, chvíli počkejte a zkuste to znovu.",
   "windows": "Něco iPod používá, a proto nebyl bezpečně odebrán. Zavřete všechna okna na iPodu, chvíli počkejte a zkuste to znovu."
  },
  "failed": {
   "mac": "iPod se nepodařilo vysunout: {error}",
   "windows": "iPod se nepodařilo bezpečně odebrat: {error}"
  }
 },
 "digitGroup": "1 234 12 345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel potřebuje formát Windows (FAT32). Přechod na něj smaže z iPodu vše; až bude RockWheel nainstalovaný, synchronizace s iTunes vám hudbu vrátí.",
  "linux": "RockWheel potřebuje formát Windows (FAT32). Přechod na něj smaže z iPodu vše; až bude RockWheel nainstalovaný, synchronizace s Finderem na Macu nebo s iTunes na PC vám hudbu vrátí."
 },
 "misplacedHead": "Hudební svazek tohoto iPodu není tam, kde ho iPod classic potřebuje",
 "misplacedText": "RockWheel se spouští jen z místa, kam svazek dává Apple. Jeho nové naformátování tam smaže z iPodu vše.",
 "diskModeHead": "Nejdřív spusťte iPod v diskovém režimu Applu",
 "diskModeText": "Vypněte iPod (podržte Play). Zapněte ho a hned podržte prostřední tlačítko a Play, dokud se neobjeví obrazovka diskového režimu. Pak ho připojte.",
 "unfinishedHead": "Přechod iPodu na formát Windows nebyl dokončen",
 "unfinishedText": "RockWheel to může udělat znovu; iPod tím smaže. Neformátujte ho ve Windows.",
 "versionAsk": {
  "head": "RockWheel nedokázal přečíst, jaký software od Applu tento iPod má",
  "text": "Na iPodu otevřete Nastavení › Informace. Na řádku Verze musí být {needs}.",
  "yes": "Je tam {needs}"
 },
 "bootloaderReplace": "Zavaděč RockWheelu nahrazuje zavaděč Rockboxu: spouští se potichu a Hold spustí software od Applu.",
 "bootloaderReplaceLater": "Zavaděč Rockboxu, pokud ho iPod má, zůstane, dokud po zkopírování souborů nezvolíte „Přeinstalovat zavaděč…“. Zavaděč RockWheelu se spouští potichu a Hold spustí software od Applu.",
 "reinstall": {
  "button": "Přeinstalovat zavaděč…"
 },
 "remove": {
  "button": "Odebrat RockWheel…",
  "head": "Odebrat RockWheel z tohoto iPodu?",
  "text": {
   "mac": "iPod bude znovu spouštět software od Applu. Vaše hudba zůstane. Složka RockWheelu zůstane také: pokud chcete, smažte ji ve Finderu.",
   "windows": "iPod bude znovu spouštět software od Applu. Vaše hudba zůstane. Složka RockWheelu zůstane také: pokud chcete, smažte ji v Průzkumníku souborů.",
   "linux": "iPod bude znovu spouštět software od Applu. Vaše hudba zůstane. Složka RockWheelu zůstane také: pokud chcete, smažte ji ve správci souborů."
  },
  "go": "Odebrat",
  "done": "RockWheel je odebraný",
  "doneText": "Od teď iPod spouští software od Applu. Vaše hudba na něm stále je."
 },
 "dfu": {
  "head": "Přepněte iPod do režimu aktualizace",
  "why": "Zavaděč RockWheelu se zapíše do vlastní paměti iPodu, vedle softwaru od Applu.",
  "whyRemove": "Zavaděč RockWheelu se odebere z vlastní paměti iPodu a software od Applu se spustí jako dřív.",
  "steps": [
   "Nechte iPod připojený.",
   "Zapněte přepínač Hold a pak ho vypněte.",
   "Stiskněte a držte Menu a prostřední tlačítko. Asi po 6 sekundách se iPod restartuje.",
   "Držte ještě asi 8 sekund, dokud obrazovka nezůstane černá. Pak pusťte."
  ],
  "waiting": "Čekám na iPod v režimu aktualizace…",
  "release": "Pusťte tlačítka.",
  "sending": "Posílám zavaděč RockWheelu",
  "sendingRemove": "Odebírám zavaděč RockWheelu",
  "listen": "Uslyšíte krátké vysoké pípnutí, pak dvě pípnutí, nízké a vysoké, a iPod se restartuje.",
  "restarting": "iPod se restartuje",
  "done": "Zavaděč RockWheelu je nainstalovaný",
  "linuxAsk": "Systém se jednou zeptá na vaše heslo, aby RockWheel mohl používat režim aktualizace iPodu, dokud se tento počítač nerestartuje.",
  "refused": "iPod zavaděč nepřijal a spouští se jako dřív. Slyšeli jste jeden nízký tón, nebo dva?",
  "oneTone": "Jeden tón",
  "twoTones": "Dva tóny",
  "refusedOne": "Nic se nezměnilo. Držte Menu a prostřední tlačítko, dokud se iPod nerestartuje, pak to zkuste znovu.",
  "refusedTwo": "V paměti iPodu na něj není místo. Pošlete protokoly; nic se nezměnilo.",
  "outcomes": {
   "taken_over": {
    "mac": "Váš Mac převzal iPod jako první. Chvíli poté, co iPod přejde do režimu aktualizace, do něj macOS nahraje obnovu od Applu a RockWheel ho pak nemůže používat. Nic se nezměnilo. Držte Menu a prostřední tlačítko, dokud se iPod nerestartuje, pak to zkuste znovu.",
    "windows": "Váš PC převzal iPod jako první. Chvíli poté, co iPod přejde do režimu aktualizace, do něj Windows nahrají obnovu od Applu a RockWheel ho pak nemůže používat. Nic se nezměnilo. Držte Menu a prostřední tlačítko, dokud se iPod nerestartuje, pak to zkuste znovu."
   },
   "not_sent": "Zavaděč se do iPodu nedostal. Nic se nezměnilo. Držte Menu a prostřední tlačítko, dokud se iPod nerestartuje, pak to zkuste znovu.",
   "damaged": "Spouštěcí paměť iPodu může být poškozená. Obnovte ho ve Finderu nebo v iTunes: to ho smaže. Vaše hudba se vrátí synchronizací.",
   "no_return": "iPod se nevrátil. Pokud jeho obrazovka ukazuje RockWheel, zavaděč je nainstalovaný: zvolte na něm Synchronizovat, nebo nastavte Nastavení › Připojení › USB na Synchronizovat.",
   "no_device": "iPod se v režimu aktualizace neobjevil. Zkuste kroky znovu.",
   "driver_missing": "Windows nemají ovladač pro režim aktualizace iPodu. Nainstalujte iTunes z webu Applu, pak to zkuste znovu.",
   "permission": "RockWheel nedostal povolení používat režim aktualizace iPodu.",
   "several_devices": "V režimu aktualizace je víc než jedno zařízení. Nechte připojený jen tento iPod, pak to zkuste znovu.",
   "other_ipod": "Byl připojený jiný iPod, a tak se nic neodeslalo. Nechte připojený jen tento iPod, pak to zkuste znovu.",
   "wrong_image": "Zavaděč z těchto souborů není ten, který tento RockWheel posílá. Nic se nezměnilo."
  }
 }
});
