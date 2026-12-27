// RockWheel's window in hu: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("hu", {
 "checkButton": "iPod ellenőrzése",
 "checking": "Ellenőrzés…",
 "fromFolder": "Telepítés mappából…",
 "footChecks": "Megnyitáskor új verziókat keres",
 "about": "Névjegy",
 "sendLogs": "Naplók küldése…",
 "showIn": {
  "mac": "Megjelenítés a Finderben",
  "windows": "Megjelenítés a Fájlkezelőben",
  "linux": "Megjelenítés mappában"
 },
 "download": "{mb} MB letöltés",
 "searching": "Az iPod keresése…",
 "connectHead": "Csatlakoztassa az iPodot",
 "connectText": {
  "mac": "Csatlakoztassa a kábelével. Az eredeti firmware-rel meg kell jelennie a Finderben; ha nem jelenik meg, előbb engedélyezze a Finderben a lemezként való használatát.",
  "windows": "Csatlakoztassa a kábelével. Az eredeti firmware-rel meg kell jelennie a Fájlkezelőben; ha nem jelenik meg, előbb kapcsolja be hozzá az iTunesban a „Lemezhasználat engedélyezése” lehetőséget.",
  "linux": "Csatlakoztassa a kábelével. Az eredeti firmware-rel meg kell jelennie a fájlkezelőben; ha nem jelenik meg, előbb engedélyezze a lemezként való használatát egy Mac Finderében vagy egy PC iTunesában."
 },
 "moreHead": "Több iPod is csatlakoztatva van",
 "moreText": "{n, plural, one {# iPod van csatlakoztatva. Csak azt hagyja csatlakoztatva, amelyre telepít.} other {# iPod van csatlakoztatva. Csak azt hagyja csatlakoztatva, amelyre telepít.}}",
 "macHead": {
  "mac": "Ez az iPod Machez van formázva",
  "windows": "Ez az iPod nincs Windowshoz formázva"
 },
 "macText": {
  "mac": "A RockWheelnek Windows formátum (FAT32) kell. A váltás mindent töröl az iPodról; ha a RockWheel telepítve van, egy szinkronizálás a Finderrel visszahozza a zenéit.",
  "windows": "A RockWheelnek Windows-formátum (FAT32) kell. Állítsa vissza az iPodot az iTunesban ezen a számítógépen: így FAT32 lesz, és törlődik. Előbb szinkronizálja, majd telepítse a RockWheelt.",
  "linux": "A RockWheelnek a Windows formátuma (FAT32) kell, és Linuxon ez az alkalmazás még nem tudja megváltoztatni a formátumot. Állítsa vissza az iPodot egy windowsos PC iTunesában (ez FAT32-re formázza és törli), vagy változtassa meg a RockWheellel egy Macen. Ezután telepítse a RockWheelt."
 },
 "eraseHint": "Semmi sem törlődik, amíg a következő képernyőn be nem írja: ERASE.",
 "erase": {
  "head": "Törli ezt az iPodot a RockWheelhez?",
  "text": "{name, select, none {Az iPod Windows formátumra (FAT32) váltása mindent töröl róla: zenét, fotókat, podcastokat és minden fájlt, amit rajta tart.} other {A(z) „{name}” Windows formátumra (FAT32) váltása mindent töröl róla: zenét, fotókat, podcastokat és minden fájlt, amit rajta tart.}}",
  "steps": {
   "mac": [
    "Először szinkronizálja a Finderrel: csak így kerülnek a Macre a legutóbbi szinkronizálás óta lejátszások és értékelések.",
    "Ha a RockWheel telepítve van, szinkronizálja újra: a zenéje visszajön a Macről. Azok a fotók és fájlok, amelyek csak az iPodon vannak, nem."
   ],
   "windows": [
    "Először szinkronizálja az iTunesszal: a legutóbbi szinkronizálás óta történt lejátszások és értékelések csak így jutnak el a PC-jére.",
    "Ha a RockWheel telepítve van, szinkronizálja újra: a zenéje visszajön a PC-jéről. Azok a fotók és fájlok, amelyek csak az iPodon vannak, nem."
   ],
   "linux": [
    "Először szinkronizálja a Finderrel vagy az iTunesszal azon a számítógépen, amellyel szinkronizálni szokta: a legutóbbi szinkronizálás óta történt lejátszások és értékelések csak így jutnak el arra a számítógépre.",
    "Ha a RockWheel telepítve van, szinkronizálja ott újra: a zenéje visszajön. Azok a fotók és fájlok, amelyek csak az iPodon vannak, nem."
   ]
  },
  "stays": "{model, select, photo {Az Apple szoftvere a(z) iPod photo eszközön marad, a RockWheel mellett.} classic {Az Apple szoftvere az iPod classic eszközön marad, a RockWheel mellett.} other {Az Apple szoftvere a(z) iPod Video eszközön marad, a RockWheel mellett.}}",
  "label": "A megerősítéshez írja be: ERASE",
  "note": {
   "mac": "A macOS a jelszavát kéri, mielőtt bármi törlődne. Hagyja az iPodot csatlakoztatva, amíg a RockWheel nem jelzi, hogy kész.",
   "windows": "A Windows engedélyt kér, mielőtt bármi törlődne. Hagyja az iPodot csatlakoztatva, amíg a RockWheel nem jelzi, hogy kész.",
   "linux": "A rendszer a jelszavát kéri, mielőtt bármi törlődne. Hagyja az iPodot csatlakoztatva, amíg a RockWheel nem jelzi, hogy kész."
  },
  "cancel": "Mégsem",
  "button": "Törlés és telepítés"
 },
 "noVolumeHead": "Az iPod zenei kötete hiányzik",
 "noVolumeText": {
  "mac": "A Mac látja az iPodot, de nem csatolta a zenei kötetét. Várjon egy kicsit, vagy húzza ki és csatlakoztassa újra. Ha ezután sem jelenik meg, például egy félbemaradt törlés után, állítsa vissza az iPodot a Finderben: jelölje ki, és kattintson az iPod visszaállítása gombra.",
  "windows": "A Windows látja az iPodot, de nem adott neki meghajtóbetűjelet. Lehet, hogy Machez van formázva: az „iPod ellenőrzése” megmutatja.",
  "linux": "A Linux látja az iPodot, de nem csatolta a zenekötetét. Nyissa meg az iPodot a fájlkezelőben, vagy húzza ki, és csatlakoztassa újra."
 },
 "cantReadText": {
  "mac": "A RockWheel nem kapott engedélyt az iPod olvasására. Engedélyezze itt: Rendszerbeállítások › Adatvédelem és biztonság › Fájlok és mappák › Cserélhető kötetek.",
  "windows": "A RockWheel nem tudta olvasni az iPod meghajtóját.",
  "linux": "A RockWheel nem tudta olvasni az iPod meghajtóját."
 },
 "classicRemountText": {
  "mac": "Az iPod zenekötete úgy van csatolva, hogy a RockWheel nem tudja használni. A RockWheel újra csatolja, amikor elkezdi.",
  "windows": "Az iPod zenekötete úgy van csatolva, hogy a RockWheel nem tudja használni. A RockWheel újra csatolja, amikor elkezdi.",
  "linux": "Az iPod zenekötete úgy van csatolva, hogy a RockWheel nem tudja használni. A RockWheel újra csatolja, amikor elkezdi; a Linux kérheti a jelszavát."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} szabad}}",
 "gb": "{n} GB",
 "noDevice": "Nincs iPod",
 "onYourIpod": "Az iPodján",
 "latest": "Legújabb",
 "available": "Elérhető",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Csak eredeti firmware",
 "kindDev": "Fejlesztői verzió",
 "kindUnfinished": "Befejezetlen frissítés",
 "kindOther": "Más lejátszó firmware-je ({target})",
 "noRockWheel": "Nincs",
 "versionUnknown": "Ismeretlen",
 "latestUnknown": "—",
 "latestOffline": "Nem sikerült ellenőrizni",
 "latestChecking": "Ellenőrzés…",
 "noRelease": {
  "offline": "Ez a számítógép nem kapcsolódik az internethez, ezért a RockWheel nem tölthető le. Ellenőrizze az internetkapcsolatot, és próbálja újra.",
  "unreachable": "A GitHub nem érhető el, ezért a RockWheel nem tölthető le. Ellenőrizze az internetkapcsolatot, és próbálja újra.",
  "answered": "A GitHub hibával válaszolt (HTTP {status}), ezért a RockWheel nem tölthető le. Próbálja újra később."
 },
 "offers": {
  "install": "A RockWheel {to} telepíthető. A zenéje az iPodon marad, és az eredeti firmware is.",
  "rockbox": "Rockbox. A beállításai egy .rockbox-old nevű mappába kerülnének.",
  "update": "Elérhető frissítés: {from} → {to}. A beállításai, a könyvtára és a lejátszásszámai változatlanok maradnak.",
  "up_to_date": "Az iPodon a legújabb kiadás van, a {version}.",
  "newer": "A {version} újabb a legújabb kiadásnál ({latest}).",
  "development_build": "Fejlesztői verzió: magától nem kap ajánlatot egyetlen kiadásra sem.",
  "unknown_version": "RockWheel, de a verziója nem olvasható.",
  "no_release": "",
  "not_supported": "Ez az iPod nem támogatott: a RockWheel az iPod Video (5. és 5,5. generáció) és az iPod photo készüléken fut.",
  "no_build": "A legújabb kiadásban ({version}) nincs RockWheel ehhez az iPodhoz.",
  "finish": "A frissítés a(z) {to} verzióra nem fejeződött be. Addig az iPod az előző verzióját indítja."
 },
 "go": {
  "install": "RockWheel {to} telepítése",
  "update": "Frissítés erre: {to}",
  "reinstall": "{version} újratelepítése",
  "finish": "A(z) {to} frissítés befejezése",
  "erase": "Törlés és a RockWheel telepítése…",
  "remount": "Újracsatolás és folytatás"
 },
 "passwordNote": {
  "mac": "A macOS kéri a jelszavát az iPod lemezének olvasásához. Az „iPod ellenőrzése” semmit sem ír.",
  "windows": "A Windows engedélyt kér az iPod lemezének olvasásához. Az „iPod ellenőrzése” semmit sem ír.",
  "linux": "A rendszer a jelszavát kéri az iPod lemezének megnyitásához. Az „iPod ellenőrzése” semmit sem ír."
 },
 "goNote": {
  "mac": "A macOS egyszer kéri a jelszavát az iPod lemezének ellenőrzéséhez.",
  "windows": "A Windows egyszer kér engedélyt az iPod lemezének ellenőrzéséhez.",
  "linux": "A rendszer a jelszavát kéri az iPod lemezének megnyitásához."
 },
 "cancelledNote": {
  "mac": "Megszakítva. Semmi sem változott.",
  "windows": "Megszakítva. Semmi sem változott.",
  "linux": "Megszakítva. Semmi sem változott. Ha ehhez a fiókhoz még nem állított be jelszót, mint egy új Steam Decken, nyissa meg a Konsole-t, és írja be: passwd."
 },
 "resultHead": "Az ellenőrzés eredménye",
 "resultRaw": "A teljes jelentés",
 "cancelled": {
  "mac": "Az ellenőrzés megszakadt. Semmit sem olvasott.",
  "windows": "Az ellenőrzés megszakadt. Semmit sem olvasott.",
  "linux": "Az ellenőrzés megszakadt. Semmit sem olvasott. Ha ehhez a fiókhoz még nem állított be jelszót, mint egy új Steam Decken, nyissa meg a Konsole-t, és írja be: passwd."
 },
 "failed": "Az ellenőrzés sikertelen: {error}",
 "rows": {
  "model": "Modell",
  "format": "Formátum",
  "bootloader": "Rendszerbetöltő",
  "partition": "Firmware-partíció",
  "sector": "Szektorméret",
  "osos": "Fő firmware-kép",
  "next": "Következő kép",
  "gap": "Hely a rendszerbetöltő után",
  "maxBoot": "A helyén elférő legnagyobb rendszerbetöltő",
  "method": "Olvasás módja",
  "patcherError": "ipodpatcher",
  "directError": "Közvetlen olvasás",
  "refused": "Elutasítva"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Másik iPod ({number} modell)",
 "formatWin": "Windows (FAT32), „winpod”",
 "formatMac": "Mac (HFS+), „macpod”",
 "bootloaderYes": "{name, select, none {Telepítve, {n, plural, one {# bájt} other {# bájt}}} other {Telepítve, {n, plural, one {# bájt} other {# bájt}} ({name})}}",
 "bootloaderNo": "Nincs telepítve",
 "bootloaderUnknown": "Ismeretlen: a lemezt nem lehetett olvasni",
 "bytes": "{n, plural, one {# bájt} other {# bájt}}",
 "osos": "helye {offset}, hossza {length}, rendszerbetöltő: +{entry}",
 "methods": {
  "authopen": "a macOS authopen eszköze",
  "direct": "közvetlen olvasás",
  "helper": "a segédprogram",
  "classic": "az iPod saját fájljai"
 },
 "run": {
  "headUpdate": "Frissítés erre: {version}",
  "headFinish": "A(z) {version} frissítés befejezése",
  "headFolder": "Telepítés mappából",
  "sub": "Hagyja csatlakoztatva az iPodot.",
  "files": {
   "now": "{version} letöltése",
   "nowFolder": "A fájlok ellenőrzése",
   "done": "Letöltve és ellenőrizve",
   "doneFolder": "Fájlok ellenőrizve"
  },
  "ipod": {
   "now": "Az iPod ellenőrzése",
   "nowNote": {
    "mac": "A macOS kéri a jelszavát",
    "windows": "A Windows engedélyt kér",
    "linux": "A rendszer a jelszavát kéri"
   },
   "done": "iPod ellenőrizve",
   "doneNote": "{model, select, photo {iPod photo, készen áll a frissítésre} classic {iPod classic, készen áll a frissítésre} other {iPod Video, készen áll a frissítésre}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, készen áll a RockWheelre} classic {iPod classic, készen áll a RockWheelre} other {iPod Video, készen áll a RockWheelre}}"
  },
  "erase": {
   "now": "Az iPod törlése és formázása Windowshoz",
   "nowNote": "Ne válassza le az iPodot",
   "done": "Törölve és formázva Windowshoz",
   "checked": "{model, select, photo {iPod photo, Machez formázva} classic {iPod classic, készen áll a formázásra} other {iPod Video, Machez formázva}}"
  },
  "prepare": {
   "now": "Az iPod előkészítése a RockWheel indítására",
   "nowNote": {
    "mac": "",
    "windows": "A Windows ismét engedélyt kér"
   },
   "done": "Az iPod készen áll a RockWheel indítására",
   "doneNote": "Az iPod saját firmware-je is megmarad"
  },
  "copy": "RockWheel {version} másolása",
  "check": "A másolat ellenőrzése",
  "eject": {
   "mac": "Kiadás",
   "windows": "Biztonságos eltávolítás"
  },
  "filesOf": "{total, plural, one {{done} / # fájl} other {{done} / # fájl}}",
  "mbOf": "{done} / {total} MB",
  "stop": "Leállítás",
  "stopping": "Leállás e fájl után…"
 },
 "done": {
  "head": "A RockWheel {version} az iPodján van",
  "ejected": {
   "mac": "Az iPod kiadva.",
   "windows": "Az iPod biztonságosan eltávolítva."
  },
  "next": "Húzza ki az iPodot. Magától újraindul a(z) {version} verzióval.",
  "firstSteps": {
   "mac": [
    "Húzza ki az iPodot. Ha magától nem indul újra, tartsa lenyomva a Menu és a középső gombot, amíg újra nem indul.",
    "Csatlakoztassa újra. A Finderben iPodként jelenik meg: onnan szinkronizálja a zenéjét. Ne válassza a Finderben a Visszaállítás lehetőséget: az törli az iPodot, és eltávolítja a RockWheelt.",
    "Húzza ki. A könyvtár betöltődik, amíg a folyamatjelző halad."
   ],
   "windows": [
    "Húzza ki az iPodot. Ha magától nem indul újra, tartsa lenyomva a Menu és a középső gombot, amíg újra nem indul.",
    "Csatlakoztassa újra. Az iTunesban iPodként jelenik meg: onnan szinkronizálja a zenéjét. Ne válassza az iTunesban a Visszaállítás lehetőséget: az törli az iPodot, és eltávolítja a RockWheelt.",
    "Húzza ki. A könyvtár betöltődik, amíg a folyamatjelző halad."
   ],
   "linux": [
    "Húzza ki az iPodot. Ha magától nem indul újra, tartsa lenyomva a Menu és a középső gombot, amíg újra nem indul.",
    "Csatlakoztassa újra. Szinkronizálja a zenéit egy Mac Finderével vagy egy PC iTunesával, vagy másoljon rá dalokat a fájlkezelőben: az iPod felveszi őket a könyvtárába. Ne állítsa vissza: az törli az iPodot, és eltávolítja a RockWheelt.",
    "Húzza ki. A könyvtár betöltődik, amíg a folyamatjelző halad."
   ]
  },
  "convertedStep": "Csatlakoztassa újra. A Finderben iPodként jelenik meg: szinkronizálja ott, és a zenéje visszajön a Macről. Ne válassza a Finderben a Visszaállítás lehetőséget: az törli az iPodot, és eltávolítja a RockWheelt.",
  "firstNote": "{model, select, photo {Ha inkább az eredeti firmware-t szeretné indítani, kapcsolja be a Hold kapcsolót indításkor.} classic {Ha inkább az Apple szoftverét szeretné indítani, kapcsolja be a Hold kapcsolót indításkor.} other {Ha inkább az eredeti firmware-t szeretné indítani, például videóhoz, kapcsolja be a Hold kapcsolót indításkor.}}",
  "rewritten": "{n, plural, one {# fájl kétszer íródott: az első másolat nem ugyanúgy olvasódott vissza.} other {# fájl kétszer íródott: az első másolat nem ugyanúgy olvasódott vissza.}}",
  "gamesMissing": "Ezekben a fájlokban nincsenek extra játékok, ezért a játékok változatlanok maradtak.",
  "button": "Kész",
  "classicNote": {
   "mac": "Ne válassza a Finderben a Frissítés vagy a Visszaállítás lehetőséget: a frissítés eltávolítja a RockWheel rendszerbetöltőjét, a visszaállítás pedig törli az iPodot.",
   "windows": "Ne válassza az iTunesban a Frissítés vagy a Visszaállítás lehetőséget: a frissítés eltávolítja a RockWheel rendszerbetöltőjét, a visszaállítás pedig törli az iPodot.",
   "linux": "Ne válassza a Finderben vagy az iTunesban a Frissítés vagy a Visszaállítás lehetőséget: a frissítés eltávolítja a RockWheel rendszerbetöltőjét, a visszaállítás pedig törli az iPodot."
  },
  "bootloaderOffered": "Lehet, hogy ennek az iPodnak a rendszerbetöltője még nem a RockWheelé: a „Rendszerbetöltő újratelepítése…” az iPod frissítési módján keresztül teszi fel.",
  "bootloaderIfApple": "Húzza ki az iPodot. A fájljai frissítve vannak. Ha ezután az Apple szoftverét indítja, a „Rendszerbetöltő újratelepítése…” felteszi a RockWheel rendszerbetöltőjét.",
  "rockboxBootloaderStays": "Húzza ki az iPodot. A fájljai frissítve vannak, és a Rockbox rendszerbetöltője, ha ott van, elindítja őket. A „Rendszerbetöltő újratelepítése…” lecseréli a RockWheelére, amely akkor is felkerül, ha helyette az Apple szoftvere indul.",
  "descriptionUnread": {
   "mac": "A Finder 120 GB-os modellként fogja mutatni ezt az iPodot: a RockWheel ezúttal nem tudta kiolvasni, hogyan írja le magát az iPod. A javításhoz csatlakoztassa újra az Apple lemezmódjában, és indítsa el a RockWheelt.",
   "windows": "Az iTunes 120 GB-os modellként fogja mutatni ezt az iPodot: a RockWheel ezúttal nem tudta kiolvasni, hogyan írja le magát az iPod. A javításhoz csatlakoztassa újra az Apple lemezmódjában, indítsa el a RockWheelt, és engedélyezze, amikor a Windows kéri.",
   "linux": "A Finder és az iTunes 120 GB-os modellként fogja mutatni ezt az iPodot: a RockWheel ezúttal nem tudta kiolvasni, hogyan írja le magát az iPod. A javításhoz csatlakoztassa újra az Apple lemezmódjában, indítsa el a RockWheelt, és adja meg a jelszavát, amikor a rendszer kéri."
  },
  "descriptionUnsaved": {
   "mac": "A Finder 120 GB-os modellként fogja mutatni ezt az iPodot: a RockWheel nem tudta elmenteni, hogyan írja le magát az iPod.",
   "windows": "Az iTunes 120 GB-os modellként fogja mutatni ezt az iPodot: a RockWheel nem tudta elmenteni, hogyan írja le magát az iPod.",
   "linux": "A Finder és az iTunes 120 GB-os modellként fogja mutatni ezt az iPodot: a RockWheel nem tudta elmenteni, hogyan írja le magát az iPod."
  }
 },
 "errors": {
  "no_room": {
   "head": "Az iPodnak még {short_mb} MB szabad hely kell",
   "text": {
    "mac": "Szabadítson fel helyet (távolítson el néhány albumot a Finderben), és próbálja újra. Az iPodon semmi sem változott.",
    "windows": "Szabadítson fel helyet (távolítson el néhány albumot az iTunesban), és próbálja újra. Az iPodon semmi sem változott.",
    "linux": "Szabadítson fel helyet (töröljön zenét az iPodról), és próbálja újra. Az iPodon semmi sem változott."
   }
  },
  "download": {
   "head": "Nem sikerült letölteni a RockWheelt",
   "text": "Ellenőrizze az internetkapcsolatot, és nyomja meg a Folytatás gombot."
  },
  "damaged": {
   "head": "A letöltés sérült",
   "text": "Az ellenőrzőösszegek nem egyeznek, ezért semmi sem lett átmásolva. Próbálja újra később."
  },
  "unknown_bootloader": {
   "head": "A rendszerbetöltő nem a várt",
   "text": "A kiadás rendszerbetöltője nem tartozik azok közé, amelyeket az app ismer. Semmi sem lett átmásolva."
  },
  "missing": {
   "head": "Abban a mappában nincs RockWheel ehhez az iPodhoz",
   "text": "Válasszon egy RockWheel-kiadásmappát, vagy egy rockbox.zip fájlt tartalmazó buildmappát."
  },
  "no_build": {
   "head": "Ebben a kiadásban nincs RockWheel ehhez az iPodhoz",
   "text": "Telepítsen olyan mappából, amelyben van RockWheel ehhez az iPodhoz, vagy várjon egy olyan kiadásra, amelyben van. Semmi sem változott."
  },
  "archive": {
   "head": "A fájlok nem olvashatók",
   "text": "A firmware archívuma sérült, vagy nem ehhez az iPodhoz készült RockWheel. Semmi sem lett átmásolva."
  },
  "files": {
   "head": "A fájlok nem olvashatók",
   "text": "Másolja ki a jelentést a hibabejelentéshez."
  },
  "no_ipod": {
   "head": "Az iPod nincs csatlakoztatva",
   "text": "Csatlakoztassa, és nyomja meg a Folytatás gombot."
  },
  "no_volume": {
   "head": "Az iPod zenei kötete hiányzik",
   "text": "Várjon egy kicsit, vagy húzza ki az iPodot és csatlakoztassa újra, majd nyomja meg a Folytatás gombot."
  },
  "more_than_one": {
   "head": "Több iPod is csatlakoztatva van",
   "text": "Csak azt hagyja csatlakoztatva, amelyre telepít."
  },
  "mac_formatted": {
   "head": {
    "mac": "Ez az iPod Machez van formázva",
    "windows": "Ez az iPod nincs Windowshoz formázva"
   },
   "text": {
    "mac": "A RockWheelnek Windows formátum (FAT32) kell. Lépjen vissza, és válassza a Törlés és a RockWheel telepítése… lehetőséget a váltáshoz. Semmi sem változott.",
    "windows": "A RockWheelnek Windows-formátum (FAT32) kell. Állítsa vissza az iPodot az iTunesban ezen a számítógépen: így FAT32 lesz, és törlődik. Semmi sem változott.",
    "linux": "A RockWheelnek a Windows formátuma (FAT32) kell, és Linuxon ez az alkalmazás még nem tudja megváltoztatni a formátumot. Állítsa vissza az iPodot egy windowsos PC iTunesában, vagy változtassa meg a RockWheellel egy Macen. Semmi sem változott."
   }
  },
  "erase_failed": {
   "head": "Az iPodot nem sikerült törölni",
   "text": "Az új formátum nem íródott be: az iPod olyan, mint volt, Machez formázva, a zenéjével. Csatlakoztassa újra, és próbálja újra."
  },
  "erase_half": {
   "head": "Az iPod félig törölve maradt",
   "text": "A lemezén most egyik formátum sem ép. Állítsa vissza a Finderben: jelölje ki az iPodot, és kattintson az iPod visszaállítása gombra, így újra megkapja az Apple szoftverét és a Mac formátumot. Ezután indítsa el újra a RockWheelt. Ha a Finder nem látja az iPodot, előbb tegye lemez módba: tartsa nyomva a Menu és a Select gombot, amíg újraindul, majd a Select és a Play gombot."
  },
  "format_failed": {
   "head": "Az iPodot nem sikerült formázni",
   "text": "Törölve van, és az új zenei kötetét nem sikerült megírni. Állítsa vissza a Finderben: jelölje ki az iPodot, és kattintson az iPod visszaállítása gombra. Ezután indítsa el újra a RockWheelt."
  },
  "erase_not_seen": {
   "head": "A Mac nem látta az iPod új formátumát",
   "text": "Az iPod törölve van és Windowshoz formázva, az Apple szoftvere pedig továbbra is elindul rajta. Válassza le, csatlakoztassa újra, és indítsa el a RockWheelt: a telepítés onnan folytatódik. Ha a RockWheel telepítve van, szinkronizálja az iPodot a Finderrel, hogy visszakapja a zenéit."
  },
  "convert_refused": {
   "head": "A RockWheel nem tudja megváltoztatni ennek az iPodnak a formátumát",
   "text": "A lemeze nem úgy van felosztva, ahogy a RockWheel egy iPod Video, photo vagy classic esetén várja, ezért semmi sem törlődött. Másolja ki a jelentést egy issue-hoz."
  },
  "not_supported": {
   "head": "Ez az iPod nem támogatott",
   "text": "A RockWheel az iPod Video (5. és 5,5. generáció), az iPod photo és az iPod classic készüléken fut. Semmi sem változott."
  },
  "not_supported_layout": {
   "head": "Ez az iPod nem támogatott",
   "text": {
    "mac": "A RockWheel az iPod Video (5. és 5,5. generáció) és az iPod photo készüléken fut, és ennek az iPodnak a lemeze nem úgy van elrendezve, mint az övék. Ha mégis az egyikük, állítsa vissza a Finderben (ez törli), majd telepítse a RockWheelt. Semmi sem változott.",
    "windows": "A RockWheel az iPod Video (5. és 5,5. generáció) és az iPod photo készüléken fut, és ennek az iPodnak a lemeze nem úgy van elrendezve, mint az övék. Ha mégis az egyikük, állítsa vissza az iTunesban vagy az Apple Devicesban (ez törli), majd telepítse a RockWheelt. Semmi sem változott.",
    "linux": "A RockWheel az iPod Videón (5. és 5,5. generáció) és az iPod photón fut, és ennek az iPodnak a lemeze nem úgy van felosztva, mint az övék. Ha ez az egyikük, állítsa vissza egy Mac Finderében vagy egy PC iTunesában (ez törli), majd telepítse a RockWheelt. Semmi sem változott."
   }
  },
  "old_firmware": {
   "head": "Ennek az iPodnak előbb az Apple legújabb szoftverére van szüksége",
   "text": {
    "mac": "Az Apple {has} szoftvere van rajta, a RockWheelnek pedig {needs} kell. Jelölje ki az iPodot a Finderben, és kattintson a Frissítés gombra, ne a Visszaállításra: a frissítés megtartja a zenéit. Ezután indítsa újra a RockWheelt. Semmi sem változott.",
    "windows": "Az Apple {has} szoftvere van rajta, a RockWheelnek pedig {needs} kell. Jelölje ki az iPodot az iTunesban, és kattintson a Frissítés gombra, ne a Visszaállításra: a frissítés megtartja a zenéit. Ezután indítsa újra a RockWheelt. Semmi sem változott.",
    "linux": "Az Apple {has} szoftvere van rajta, a RockWheelnek pedig {needs} kell. Jelölje ki az iPodot egy Mac Finderében vagy egy PC iTunesában, és kattintson a Frissítés gombra, ne a Visszaállításra: a frissítés megtartja a zenéit. Ezután indítsa újra a RockWheelt. Semmi sem változott."
   },
   "classicWhy": "Frissítse, mielőtt a RockWheel felkerül: egy későbbi frissítés eltávolítja a RockWheel rendszerbetöltőjét."
  },
  "unreadable": {
   "head": "Az iPod nem olvasható",
   "text": "Csatlakoztassa újra, és nyomja meg a Folytatás gombot."
  },
  "not_allowed": {
   "head": "A jelszót nem fogadta el",
   "text": {
    "mac": "Az iPod lemezének olvasásához és előkészítéséhez rendszergazdai jelszó kell. Semmi sem változott.",
    "windows": "Az iPod lemezének olvasásához és előkészítéséhez rendszergazdai jelszó kell. Semmi sem változott.",
    "linux": "Az iPod lemezének olvasásához és előkészítéséhez rendszergazdai jelszó kell. Semmi sem változott. Ha ehhez a fiókhoz még nem állított be jelszót, mint egy új Steam Decken, nyissa meg a Konsole-t, és írja be: passwd."
   }
  },
  "no_password": {
   "head": "A rendszer nem tudta elkérni a jelszavát",
   "text": "Az iPod lemezének megnyitásához a jelszava kell. Steam Decken előbb állítson be egyet: nyissa meg a Konsole-t, és írja be: passwd. Ezután próbálja újra. Semmi sem változott."
  },
  "no_udisks": {
   "head": "A RockWheelnek udisks2 kell",
   "text": "Az iPodot az udisks2-n keresztül találja meg és nyitja meg, ez pedig nem fut ezen a számítógépen. Telepítse a rendszere udisks2 csomagját, vagy telepítse a RockWheelt a szkripttel egy terminálban."
  },
  "no_bootloader_file": {
   "head": "Ezekkel a fájlokkal nem lehet új iPodot előkészíteni",
   "text": "Az első telepítéshez a kiadás ehhez az iPodhoz való bootloadere kell. Válasszon kiadásmappát, vagy telepítse a legújabb kiadást. Semmi sem változott."
  },
  "prepare_refused": {
   "head": "Az iPod nem készíthető elő",
   "text": "A firmware-je nem a várt módon van felosztva. Másolja ki a jelentést a hibabejelentéshez. Semmi sem változott."
  },
  "restore_ipod": {
   "head": "A RockWheel nem telepíthető ennek az iPodnak a firmware-ére",
   "text": {
    "mac": "A firmware-partíciója úgy van elrendezve, hogy a telepítő nem tudja biztonságosan módosítani, ezért semmi sem változott. Ha visszaállítja az iPodot a Finderben, az újra elrendezi: jelölje ki, és kattintson az iPod visszaállítása gombra. Ez törli az iPodot, és eltávolítja azokat a módosításokat, amelyeket más appok végeztek rajta az Apple szoftverén; utána szinkronizálja újra a zenéit. Ezután telepítse a RockWheelt.",
    "windows": "A firmware-partíciója úgy van elrendezve, hogy a telepítő nem tudja biztonságosan módosítani, ezért semmi sem változott. Ha visszaállítja az iPodot az iTunesban vagy az Apple Devicesban, az újra elrendezi. Ez törli az iPodot, és eltávolítja azokat a módosításokat, amelyeket más appok végeztek rajta az Apple szoftverén; utána szinkronizálja újra a zenéit. Ezután telepítse a RockWheelt.",
    "linux": "A firmware-partíciója úgy van felosztva, hogy a telepítő nem tudja biztonságosan módosítani, ezért semmi sem változott. Ha visszaállítja az iPodot egy Mac Finderében vagy egy PC iTunesában, az újra felosztja. Ez törli az iPodot, és eltávolítja a más alkalmazások által az Apple szoftverén végzett módosításokat; utána tegye vissza a zenéit. Ezután telepítse a RockWheelt."
   }
  },
  "cut_short": {
   "head": "Az utolsó telepítés félbeszakadt",
   "text": {
    "mac": "Ennek a számítógépnek a másolata arról, amit az a telepítés módosított, sérült vagy hiányzik, ezért a RockWheel nem tudja sem befejezni, sem visszavonni. Lehet, hogy az iPod firmware-e félig módosult: állítsa vissza az iPodot a Finderben (jelölje ki, és kattintson az iPod visszaállítása gombra; ez törli), majd telepítse a RockWheelt.",
    "windows": "Ennek a számítógépnek a másolata arról, amit az a telepítés módosított, sérült vagy hiányzik, ezért a RockWheel nem tudja sem befejezni, sem visszavonni. Lehet, hogy az iPod firmware-e félig módosult: állítsa vissza az iPodot az iTunesban vagy az Apple Devicesban (ez törli), majd telepítse a RockWheelt.",
    "linux": "Ennek a számítógépnek a másolata arról, amit az a telepítés módosított, sérült vagy hiányzik, ezért a RockWheel nem tudja befejezni vagy visszavonni. Az iPod firmware-e félig módosulhatott: állítsa vissza az iPodot egy Mac Finderében vagy egy PC iTunesában (ez törli), majd telepítse a RockWheelt."
   }
  },
  "backup": {
   "head": "A RockWheel nem tudott biztonsági másolatot őrizni",
   "text": "Előbb ezen a számítógépen másolatot őriz arról, amit módosít, de ez nem sikerült. Semmi sem változott."
  },
  "backup_room": {
   "head": "Ezen a számítógépen nincs hely a biztonsági másolatnak",
   "text": "Mielőtt módosítaná az iPodot, a RockWheel ezen a számítógépen másolatot őriz arról, amit módosít, és ehhez {short_mb} MB szabad hely kell. Szabadítson fel egy kis helyet, és nyomja meg a Folytatás gombot. Semmi sem változott."
  },
  "unmount": {
   "head": "Az iPod használatban van",
   "text": "{by, select, none {Zárja be az iPodon megnyitott ablakokat, és nyomja meg a Folytatás gombot. Semmi sem változott.} other {A(z) {by} használja az iPodot. Lépjen ki belőle, és nyomja meg a Folytatás gombot. Semmi sem változott.}}"
  },
  "rolled_back": {
   "head": "Az iPodot nem sikerült előkészíteni",
   "text": "A beírtak nem ugyanúgy olvasódtak vissza, ezért a RockWheel visszaállította az iPod korábbi állapotát. Csatlakoztassa újra, és nyomja meg a Folytatás gombot az újrapróbáláshoz."
  },
  "restore_failed": {
   "head": "Az iPod félig előkészítve maradt",
   "text": "A RockWheel megőrizte ezen a számítógépen, amit módosított. Csatlakoztassa újra az iPodot, és nyomja meg a Folytatás gombot: előbb befejezi vagy visszavonja a módosítást. Ha közben az iPod nem indul el, a lemezmódja továbbra is működik: tartsa lenyomva a középső gombot és a Play gombot újraindítás közben."
  },
  "backup_copy": {
   "head": "A RockWheel nem tudta megőrizni a biztonsági másolatát",
   "text": "Az iPod biztonsági másolatát nem sikerült az app saját mappájába másolni, ezért ott maradt, ahol a jelentés mondja. Másolja ki a jelentést a hibabejelentéshez."
  },
  "fda_refused": {
   "head": "A macOS továbbra is elutasítja az iPod lemezét",
   "text": "A teljes lemezhozzáférés be van kapcsolva, a macOS mégsem engedte, hogy a RockWheel elérje az iPod lemezét. Másolja ki a jelentést a hibabejelentéshez. Semmi sem változott."
  },
  "prepare_failed": {
   "head": "Az iPodot nem sikerült előkészíteni",
   "text": "Az iPodon semmi sem változott. A Részletek megmondják, miért; nyomja meg a Folytatás gombot az újrapróbáláshoz, és másolja ki a jelentést, ha újra megtörténik."
  },
  "check_unknown": {
   "head": "Az iPod lemezét nem sikerült olvasni",
   "text": "Csatlakoztassa újra az iPodot, és nyomja meg a Folytatás gombot. Semmi sem változott."
  },
  "check_failed": {
   "head": "Az iPodot nem sikerült ellenőrizni",
   "text": "Csatlakoztassa újra az iPodot, és nyomja meg a Folytatás gombot. Semmi sem változott."
  },
  "ipod_changed": {
   "head": "Az iPod megváltozott",
   "text": "Csak azt az iPodot csatlakoztassa, amellyel kezdte, majd próbálja újra."
  },
  "write": {
   "head": "A másolás leállt",
   "text": "Csatlakoztassa újra az iPodot, és nyomja meg a Folytatás gombot: a frissítés innen folytatódik. Addig az iPod az előző verzióját indítja."
  },
  "full": {
   "head": "Az iPod megtelt",
   "text": "Szabadítson fel helyet, és nyomja meg a Folytatás gombot. Addig az iPod az előző verzióját indítja."
  },
  "read": {
   "head": "A másolatot nem sikerült visszaolvasni",
   "text": "Csatlakoztassa újra az iPodot, és nyomja meg a Folytatás gombot az újraellenőrzéshez."
  },
  "remount": {
   "head": "A másolatot nem sikerült ellenőrizni",
   "text": "{by, select, none {Zárja be az iPodon megnyitott Finder-ablakokat, és nyomja meg a Folytatás gombot.} other {A(z) {by} használja az iPodot. Lépjen ki belőle, és nyomja meg a Folytatás gombot.}}",
   "lost": "Az iPod zenei kötete nem csatolódott újra, miután a RockWheel leválasztotta az ellenőrzéshez. Csatlakoztassa újra az iPodot, és nyomja meg a Folytatás gombot a másolat újraellenőrzéséhez.",
   "otherDisk": "Az iPod kötete olyan lemezen jelent meg újra, amelyről a RockWheel nem tudja megerősíteni, hogy ez az iPod, ezért semmit sem olvasott róla. Csak azt az iPodot csatlakoztassa, amellyel kezdte, majd nyomja meg a Folytatás gombot.",
   "busy": "Az iPod kötete használatban maradt, ezért nem lehetett leválasztani az ellenőrzéshez, és a macOS nem árulta el, mi használja. Lépjen ki minden appból, amely használhatja az iPodot, és nyomja meg a Folytatás gombot."
  },
  "mismatch": {
   "head": "A másolat kétszer sem egyezett",
   "text": "Egy fájl újraírás után másképp olvasódott vissza. Lehet, hogy az iPod lemeze hibás: másolja ki a jelentést a hibabejelentéshez, majd nyomja meg a Folytatás gombot egy újabb próbához."
  },
  "generic": {
   "head": "Hiba történt",
   "text": "Másolja ki a jelentést a hibabejelentéshez."
  },
  "afterErase": "Az iPod törölve van, és most Windows formátumú; az Apple szoftvere továbbra is elindul rajta. Kattintson a Folytatás gombra a RockWheel telepítéséhez. Ha telepítve van, szinkronizálja az iPodot a Finderrel, hogy visszakapja a zenéit.",
  "erasedNote": "Az iPod már törölve van, és Windows formátumú: ha a RockWheel telepítve van, szinkronizálja a Finderrel, hogy visszakapja a zenéit.",
  "nothingChanged": "Semmi sem változott.",
  "cancelledHead": "A jelszókérő ablakot megszakították",
  "classic_erase_failed": {
   "head": "Az iPodot nem sikerült törölni",
   "text": "Az új formátum nem állt be: az iPod olyan, amilyen volt, a zenéjével együtt. Csatlakoztassa újra, és próbálja újra."
  },
  "classic_unfinished": {
   "head": "Az iPod átállása Windows-formátumra nem fejeződött be",
   "text": "Az iPod törölve van. Csatlakoztassa újra az Apple lemezmódjában, és indítsa el a RockWheelt: még egyszer megformázza az iPodot. Ne formázza Windowsban."
  },
  "classic_damaged": {
   "head": "Az iPod lemezét nem sikerült visszaállítani a korábbi állapotába",
   "text": "Az iPod törölve van. Állítsa vissza a Finderben vagy az iTunesban: ez újraformázza, a szinkronizálás pedig visszahozza a zenéjét. Másolja ki a jelentést egy issue-hoz."
  },
  "classic_not_seen": {
   "head": "A számítógép nem látta az iPod új formátumát",
   "text": "Az iPod törölve van és Windowsra formázva. Húzza ki, csatlakoztassa újra az Apple lemezmódjában, és indítsa el a RockWheelt: onnan telepít."
  },
  "remove_failed": {
   "head": "A RockWheelt nem sikerült eltávolítani",
   "text": "Semmi sem változott. A Részletek megmondják, miért."
  },
  "remove_damaged": {
   "head": "Az iPod firmware-partíciója sérült lehet",
   "text": "A beírt adat nem ugyanúgy olvasódott vissza, és a régi tartalmat nem sikerült visszatenni. Állítsa vissza az iPodot a Finderben vagy az iTunesban: ez törli, a szinkronizálás pedig visszahozza a zenéjét. Másolja ki a jelentést egy issue-hoz."
  },
  "remove_nothing": {
   "head": "Ezen az iPodon nincs RockWheel-rendszerbetöltő",
   "text": "Már az Apple szoftverét indítja. Semmi sem változott."
  }
 },
 "stopped": {
  "head": "Leállítva",
  "text": "A frissítés nem fejeződött be. Addig az iPod az előző verzióját indítja. Az app legközelebb felajánlja a befejezését.",
  "textEarly": "Az iPodon semmi sem változott."
 },
 "copyReport": "Jelentés másolása",
 "copied": "Kimásolva",
 "continueButton": "Folytatás",
 "finishButton": "A frissítés befejezése",
 "back": "Vissza",
 "details": "Részletek",
 "fda": {
  "head": "Engedje, hogy a RockWheel elérje az iPod lemezét",
  "text": "A macOS még a jelszavával sem engedte, hogy a RockWheel olvassa vagy előkészítse az iPod lemezét. Egyszer teljes lemezhozzáférésre van szüksége:",
  "steps": [
   "Nyissa meg: Rendszerbeállítások › Adatvédelem és biztonság › Teljes lemezhozzáférés.",
   "Kapcsolja be a RockWheelt. Ha nincs a listában, adja hozzá a + gombbal: az Alkalmazások mappában van.",
   "Ha a macOS kéri a RockWheel bezárását, engedje, majd nyissa meg újra.",
   "Nyomja meg az Újra gombot."
  ],
  "open": "Beállítások megnyitása",
  "again": "Újra",
  "note": "A RockWheel csak az iPod lemezéhez használja. Utána újra kikapcsolhatja a hozzáférést."
 },
 "options": {
  "head": "Beállítások",
  "games": {
   "title": "Extra játékok",
   "text": "Nyolc játék a Rockboxból az Extrák › Játékok menüben, minden frissítéssel naprakészen.",
   "always": "{games} mindig elérhetők.",
   "pendingOn": "Az extra játékok telepítéskor vagy frissítéskor kerülnek fel.",
   "pendingOff": "Az extra játékok telepítéskor vagy frissítéskor kerülnek le.",
   "pendingAdd": "{n, plural, one {{games} telepítéskor vagy frissítéskor kerül fel.} other {{games} telepítéskor vagy frissítéskor kerülnek fel.}}",
   "pendingDrop": "{n, plural, one {{games} telepítéskor vagy frissítéskor kerül le.} other {{games} telepítéskor vagy frissítéskor kerülnek le.}}",
   "noIpod": "A választáshoz csatlakoztassa az iPodot.",
   "noGames": "A legújabb kiadásban nincsenek extra játékok ehhez az iPodhoz.",
   "names": {
    "2048": "2048",
    "bubbles": "Buborékok",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Szúdoku",
    "brickmania": "Téglák",
    "solitaire": "Pasziánsz",
    "jewels": "Ékkövek",
    "minesweeper": "Aknakereső",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Lejátszásilista-mappák",
   "text": {
    "mac": "A Finder nem szinkronizálja a lejátszásilista-mappákat erre az iPodra. Hozza át őket a Zene alkalmazásból, és a következő szinkronizálás után megjelennek.",
    "windows": "Az iTunes nem szinkronizálja a lejátszásilista-mappákat erre az iPodra. Hozza át őket az iTunesból, és a következő szinkronizálás után megjelennek."
   },
   "more": {
    "mac": "Ha módosítja a mappáit, hozza át őket újra. Csak a mappák neve és a bennük lévő lejátszási listák kerülnek az iPodra.",
    "windows": "Ha módosítja a mappáit, hozza át őket újra. Csak a mappák neve és a bennük lévő lejátszási listák kerülnek az iPodra."
   },
   "hint": {
    "mac": "A macOS egyszer megkérdezi, olvashatja-e a RockWheel a lejátszási listáit a Zene alkalmazásban.",
    "windows": "Ehhez az Apple webhelyéről letöltött iTunes kell: a Microsoft Store-os változat nem olvasható."
   },
   "go": {
    "mac": "Áthozás a Zenéből",
    "windows": "Áthozás az iTunesból"
   },
   "reading": {
    "mac": "A lejátszási listái olvasása a Zenében…",
    "windows": "A lejátszási listái olvasása az iTunesban…"
   },
   "done": "{folders, plural, one {# mappa {playlists, plural, one {# lejátszási listával} other {# lejátszási listával}} került az iPodra. A következő szinkronizálás után megjelenik.} other {# mappa {playlists, plural, one {# lejátszási listával} other {# lejátszási listával}} került az iPodra. A következő szinkronizálás után megjelennek.}}",
   "none": {
    "mac": "A Zenében nincsenek lejátszásilista-mappák, ezért semmi sem íródott: az iPod megtartja a meglévő mappáit. Ha a Zene most nyílt meg, várja meg, amíg a könyvtár betöltődik, és próbálja újra.",
    "windows": "Az iTunesban nincsenek lejátszásilista-mappák, ezért semmi sem íródott: az iPod megtartja a meglévő mappáit. Ha az iTunes most nyílt meg, várja meg, amíg a könyvtár betöltődik, és próbálja újra."
   },
   "needsRockWheel": "Előbb telepítse a RockWheelt, mert a mappák az iPodon a saját mappájába kerülnek.",
   "openAutomation": "Beállítások megnyitása",
   "errors": {
    "not_allowed": {
     "mac": "A RockWheel nem olvashatja a Zenét. A Rendszerbeállítások › Adatvédelem és biztonság › Automatizálás alatt kapcsolja be a Zenét a RockWheel alatt, és próbálja újra. Semmi sem íródott.",
     "windows": "Az iTunes elutasította. Semmi sem íródott."
    },
    "no_answer": {
     "mac": "A Zene nem válaszolt. Nyissa meg a Zenét, zárja be a megjelenített ablakokat, és próbálja újra. Semmi sem íródott.",
     "windows": "Az iTunes nem válaszolt. Nyissa meg az iTunest, zárja be a megjelenített ablakokat, és próbálja újra. Semmi sem íródott."
    },
    "no_itunes": "Az iTunes nem érhető el. Telepítse az iTunest az Apple webhelyéről (a Microsoft Store-os változat nem olvasható), nyissa meg egyszer, és próbálja újra. Semmi sem íródott.",
    "unreadable": {
     "mac": "A Zene válasza nem olvasható. Semmi sem íródott.",
     "windows": "Az iTunes válasza nem olvasható. Semmi sem íródott."
    },
    "failed": {
     "mac": "A lejátszási listák olvasása a Zenében nem sikerült. Semmi sem íródott.",
     "windows": "A lejátszási listák olvasása az iTunesban nem sikerült. Semmi sem íródott."
    },
    "no_rockwheel": "Előbb telepítse a RockWheelt: a mappák az iPodon a saját mappájába kerülnek. Semmi sem íródott.",
    "no_ipod": "Csatlakoztassa az iPodot, és próbálja újra. Semmi sem íródott.",
    "more_than_one": "Több iPod is csatlakoztatva van. Csak egyet hagyjon, és próbálja újra. Semmi sem íródott.",
    "mac_formatted": "Ennek az iPodnak előbb Windows-formátum (FAT32) kell. Semmi sem íródott.",
    "no_volume": "Az iPod zenei kötete hiányzik. Várjon egy kicsit, és próbálja újra. Semmi sem íródott.",
    "ipod_changed": "Az iPod megváltozott a lejátszási listák olvasása közben. Csatlakoztassa újra, és próbálja újra. Semmi sem íródott.",
    "write": "A mappákat nem sikerült az iPodra írni. Csatlakoztassa újra, és hozza át őket újra.",
    "generic": "Hiba történt. Semmi sem íródott."
   }
  },
  "covers": {
   "title": "Borítók",
   "line": {
    "awaitingSync": "A borítók még nincsenek szinkronizálva. Szinkronizálja az iPodot.",
    "waiting": "{n, plural, one {# borító még nincs szinkronizálva. Szinkronizáljon újra.} other {# borító még nincs szinkronizálva. Szinkronizáljon újra.}}",
    "cantShow": "{n, plural, one {# borítót nem tud megjeleníteni az iPod. Kattintson a lenti gombra, és készítsen róla olyan másolatot, amelyet meg tud jeleníteni.} other {# borítót nem tud megjeleníteni az iPod. Kattintson a lenti gombra, és készítsen róluk olyan másolatokat, amelyeket meg tud jeleníteni.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# dalnak nincs borítója a Zenében. Adja hozzá a Zenében, majd szinkronizáljon.} other {# dalnak nincs borítója a Zenében. Adja hozzá a Zenében, majd szinkronizáljon.}}",
     "windows": "{n, plural, one {# dalnak nincs borítója az iTunesban. Adja hozzá az iTunesban, majd szinkronizáljon.} other {# dalnak nincs borítója az iTunesban. Adja hozzá az iTunesban, majd szinkronizáljon.}}",
     "linux": "{n, plural, one {# dalnak nincs borítója abban az alkalmazásban, amellyel szinkronizál. Adja hozzá ott, majd szinkronizáljon.} other {# dalnak nincs borítója abban az alkalmazásban, amellyel szinkronizál. Adja hozzá ott, majd szinkronizáljon.}}"
    },
    "blurry": "Néhány borító homályos a főmenüben. Válassza az iPodon a „Szinkronizált borítók újraépítése” lehetőséget, majd szinkronizáljon.",
    "allFine": "Minden borító az iPodon van."
   },
   "go": "Borítók készítése kézzel hozzáadott dalokhoz",
   "goCount": "{n, plural, one {Borítók készítése # kézzel hozzáadott dalhoz} other {Borítók készítése # kézzel hozzáadott dalhoz}}",
   "synced": "A szinkronizált dalok a számítógépéről kapják a borítójukat.",
   "allSynced": "Az iPodon minden dal szinkronizálva van. A borítóik a számítógépéről érkeznek."
  },
  "extcovers": {
   "hint": "A képek magukból a dalokból, illetve a mellettük lévő cover.jpg vagy folder.jpg fájlból származnak.",
   "stop": "Leállítás",
   "stopping": "Leállítás…",
   "reading": "Az iPodon lévő dalok olvasása…",
   "readingCount": "Az iPodon lévő dalok olvasása… {done}/{total}",
   "making": "Borítók készítése… {done}/{total}",
   "writing": "A borítók írása az iPodra…",
   "done": "{n, plural, one {# borító került az iPodra.} other {# borító került az iPodra.}}",
   "leftOut": "{n, plural, one {# nem fért el. Az iPod maga készíti el, ha tudja.} other {# nem fért el. Az iPod maga készíti el, amelyiket tudja.}}",
   "clashing": "{n, plural, one {# kép elkészítése az iPodra marad: úgy kezdődik és végződik, mint egy másik, és az iPod összetévesztené őket.} other {# kép elkészítése az iPodra marad: mindegyik úgy kezdődik és végződik, mint egy másik, és az iPod összetévesztené őket.}}",
   "undecodable": "{n, plural, one {# képet nem sikerült beolvasni.} other {# képet nem sikerült beolvasni.}}",
   "eject": "Vegye ki, és a borítók megjelennek, amint frissítette a könyvtárát.",
   "noPictures": "A kézzel hozzáadott dalok közül egyiknek sincs képe, sem a dalban, sem mellette.",
   "allKnown": "Az iPodon már megvannak a kézzel hozzáadott összes dal borítói.",
   "knownRest": "A többi már megvan az iPodon.",
   "unreadable": "Ezeknek a daloknak a képeit nem sikerült beolvasni. Semmi sem íródott.",
   "noRoom": "Nincs hely az iPodon a borítóknak. Szabadítson fel helyet, majd próbálja újra. Semmi sem íródott.",
   "stopped": "Leállítva. Semmi sem íródott.",
   "needsRockWheel": "Előbb telepítse a RockWheelt, mert a borítók az iPodon a saját mappájába kerülnek.",
   "errors": {
    "older": "Előbb frissítse a RockWheelt: az iPodon lévő verzió nem fogad borítókat a számítógépről. Semmi sem íródott.",
    "read": "Az iPodon lévő dalokat nem sikerült beolvasni. Csatlakoztassa újra, majd próbálja újra. Semmi sem íródott.",
    "not_allowed": "A macOS nem engedi, hogy a RockWheel olvassa az iPodot: engedélyezze itt: Rendszerbeállítások › Adatvédelem és biztonság › Fájlok és mappák › RockWheel › Cserélhető kötetek. Semmi sem íródott.",
    "not_allowed_old": "A macOS nem engedi, hogy a RockWheel olvassa az iPodot: engedélyezze itt: Rendszerbeállítások › Biztonság és adatvédelem › Adatvédelem › Fájlok és mappák › RockWheel › Cserélhető kötetek. Semmi sem íródott.",
    "write": "A borítókat nem sikerült az iPodra írni. Csatlakoztassa újra, majd próbálja újra."
   }
  },
  "damaged": {
   "title": "Sérült fájlok",
   "none": "Az iPod nem észlelt sérült fájlt.",
   "songs": "{n, plural, one {# dal sérült.} other {# dal sérült.}}",
   "albums": "{n, plural, one {# album borítói sérültek.} other {# album borítói sérültek.}}",
   "both": "{songs, plural, one {# dal} other {# dal}} és {albums, plural, one {# album borítói} other {# album borítói}} sérültek.",
   "pictures": "{n, plural, one {Az iPod # képet nem tud beolvasni.} other {Az iPod # képet nem tud beolvasni.}}",
   "review": "Áttekintés…",
   "under": {
    "mac": "A RockWheel azokban a naplókban találja meg a sérült fájlokat, amelyeket az iPod minden csatlakoztatáskor ír. A lista ezen a Macen marad.",
    "windows": "A RockWheel azokban a naplókban találja meg a sérült fájlokat, amelyeket az iPod minden csatlakoztatáskor ír. A lista ezen a számítógépen marad.",
    "linux": "A RockWheel azokban a naplókban találja meg a sérült fájlokat, amelyeket az iPod minden csatlakoztatáskor ír. A lista ezen a számítógépen marad."
   }
  },
  "language": {
   "title": "Nyelv",
   "automatic": "Automatikus: {language}"
  }
 },
 "logs": {
  "head": "Az iPod naplóinak elküldése",
  "sub": "A RockWheel ezeket a fájlokat az iPodról egyetlen zipbe teszi a Letöltések mappában. A zipet Ön küldi el, e-mailben vagy a GitHubon.",
  "what": {
   "health": "hibák, akkumulátor, alvás és processzorsebességek",
   "crash": "összeomlások és lefagyások",
   "accessory": "üzenetek az iPod és egy autó, dokkoló vagy távirányító között",
   "drive": "a lemez típusa és képességei, a sorozatszáma nélkül",
   "older": "a(z) {name} korábbi bejegyzései"
  },
  "tooBig": "1 MB fölött, kihagyva",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "kb. {size}",
  "hide": "Dalnevek és útvonalak kihagyása",
  "named": "{n, plural, =0 {Egyik sorban sincs dal-, album- vagy fájlnév.} one {# sorban van dal-, album- vagy fájlnév. A név helyére <song 1>, <album 1> vagy hasonló kerül.} other {# sorban van dal-, album- vagy fájlnév. A nevek helyére <song 1>, <album 1> és így tovább kerül.}}",
  "car": "Az iPod és az autó közötti üzenetekben lévő nevek is kimaradnak.",
  "githubHides": "A GitHubhoz a dalnevek és útvonalak mindig kimaradnak.",
  "note": "Mi történt? (nem kötelező)",
  "notePublic": "A GitHubon a megjegyzése nyilvános. Ez lesz az issue címe és szövege.",
  "placeholder": "Például: az iPod lefagyott, amikor megnyitottam a Cover Flow-t.",
  "preview": "Az elküldött tartalom megjelenítése",
  "legend": "A kiemelt szavak neveket helyettesítenek. A többi pontosan úgy szerepel, ahogy az iPod leírta.",
  "legendRaw": "Ez pontosan úgy szerepel, ahogy az iPod leírta.",
  "ways": "Az e-mail csak a RockWheel szerzőjéhez jut el. A GitHubon egy issue-t és a benne lévő naplókat bárki elolvashatja.",
  "cancel": "Mégsem",
  "github": "Issue megnyitása a GitHubon",
  "email": "E-mail létrehozása",
  "done": "Kész",
  "reading": "Az iPod naplóinak olvasása…",
  "busy": "Várjon, amíg a RockWheel végez az iPoddal, aztán próbálja újra.",
  "readFailed": "Nem sikerült beolvasni a naplókat az iPodról. Csatlakoztassa újra, aztán próbálja meg ismét.",
  "none": "Ezen az iPodon még nincsenek naplók.",
  "saveFailed": "Nem sikerült menteni a zipet a Letöltések mappába.",
  "saved": "{hidden, select, yes {A(z) {zip} a Letöltésekben van, dalnevek és útvonalak nélkül.} other {A(z) {zip} a Letöltésekben van, a naplókkal pontosan úgy, ahogy az iPod leírta őket.}}",
  "mail": {
   "head": "Az e-mail készen áll",
   "composed": {
    "mac": "A Mailben új üzenet vár a RockWheel szerzőjének, benne a zippel és a megjegyzésével. Nézze át az üzenetet, aztán kattintson a Küldés gombra a Mailben.",
    "windows": "A levelezőprogramjában új üzenet vár a RockWheel szerzőjének, benne a zippel és a megjegyzésével. Nézze át az üzenetet, aztán küldje el."
   },
   "composedNote": "A levelezőprogramjában új üzenet vár a RockWheel szerzőjének, benne a megjegyzésével. Nézze át az üzenetet, aztán küldje el.",
   "ifMissing": "Ha a zip nincs az üzenetben, húzza bele a Letöltések mappából.",
   "dragIn": "Húzza a zipet az üzenetbe a Letöltések mappából.",
   "anyAccount": "A zipet bármelyik e-mail-fiókjából elküldheti a(z) {address} címre is.",
   "noApp": "Nem nyílt meg levelezőprogram. Küldje el a zipet bármelyik e-mail-fiókjából a(z) {address} címre."
  },
  "issue": {
   "head": "Fejezze be az issue-t a GitHubon",
   "opened": "A böngészőben megnyílt egy új issue. A megjegyzése, az iPod típusa és mindkét verzió már ki van töltve.",
   "noBrowser": "A böngésző nem nyílt meg. Hozzon létre egy issue-t itt: {address}, aztán húzza a zipet a szövegébe.",
   "steps": [
    "Jelentkezzen be a GitHubra, ha kéri.",
    "Húzza a zipet a Letöltések mappából az issue szövegébe.",
    "Kattintson a Create gombra."
   ],
   "publicHead": "Az issue nyilvános.",
   "public": "Bárki elolvashatja, a naplókkal együtt, ezért a GitHubhoz a dalnevek és útvonalak mindig kimaradnak."
  }
 },
 "report": {
  "head": "Sérült fájlok az iPodon",
  "sub": "{since, select, none {Ha kijavít egy fájlt, az iPod következő könyvtárfrissítése után lekerül erről a listáról.} other {Az iPod {since} óta észlelte őket. Ha kijavít egy fájlt, az iPod következő könyvtárfrissítése után lekerül erről a listáról.}}",
  "synced": "Szinkronizált",
  "syncedSongs": "{n, plural, one {# szinkronizált dal} other {# szinkronizált dal}}",
  "how": "{how, select, before {megállt, mielőtt bármi megszólalt} after {megállt, miután elkezdett szólni} other {a címkéit nem sikerült beolvasni}}",
  "now": "{now, select, gone {azóta törölve} other {azóta lecserélve}}",
  "picture": "{p, select, folder {a mappa képe} other {a dalban lévő kép}}",
  "frozeFile": "{size} méretű {format}-fájl",
  "songs": "{n, plural, one {# dal} other {# dal}}",
  "songsNamed": "{n, plural, one {# dal név szerint} other {# dal név szerint}}",
  "allOf": "{n, plural, one {a mappa egyetlen dala} other {a mappa mind a(z) # dala}}",
  "ofIts": "a mappa {total, plural, one {# dalából} other {# dalából}} {n}",
  "more": {
   "songs": "{n, plural, one {Még # dal megjelenítése} other {Még # dal megjelenítése}}",
   "files": "{n, plural, one {Még # fájl megjelenítése} other {Még # fájl megjelenítése}}",
   "albums": "{n, plural, one {Még # album megjelenítése} other {Még # album megjelenítése}}",
   "pictures": "{n, plural, one {Még # kép megjelenítése} other {Még # kép megjelenítése}}"
  },
  "named": {
   "plays": "{n, plural, one {Az iPod egyszerre csak néhány dalt nevez meg, így még # sikertelen lejátszásnak nincs neve.} other {Az iPod egyszerre csak néhány dalt nevez meg, így még # sikertelen lejátszásnak nincs neve.}}",
   "albums": "{total, plural, one {Az iPod # album közül {n} nevét adta meg. Egy újraépítés kijavítja.} other {Az iPod # album közül az első {n} nevét adta meg. Egy újraépítés mindet kijavítja.}}",
   "some": "{total, plural, one {Az iPod # közül {n} nevét adta meg. Egyszerre csak néhányat nevez meg. Javítsa ki ezeket, és adja ki az iPodot. A könyvtárfrissítése után csatlakoztassa újra, és meglátja a következőket.} other {Az iPod # közül {n} nevét adta meg. Egyszerre csak néhányat nevez meg. Javítsa ki ezeket, és adja ki az iPodot. A könyvtárfrissítése után csatlakoztassa újra, és meglátja a következőket.}}",
   "list": "{total, plural, one {Az iPod listája # közül {n} nevét adja meg. Ha ezeket kijavította, a következő könyvtárfrissítés felsorolja a többit.} other {Az iPod listája # közül {n} nevét adja meg. Ha ezeket kijavította, a következő könyvtárfrissítés felsorolja a többit.}}"
  },
  "groups": {
   "left_out": {
    "title": "A könyvtárból kimaradt dalok",
    "text": "{n, plural, one {Az iPod nem tudja beolvasni a címkéit, ezért nem jeleníti meg a Zenében. Szinkronizálás nélkül került az iPodra.} other {Az iPod nem tudja beolvasni a címkéiket, ezért nem jeleníti meg őket a Zenében. Szinkronizálás nélkül kerültek az iPodra.}}",
    "advice": "Tegyen a helyére egy ép példányt, vagy törölje a fájlt. Az iPod a következő könyvtárfrissítéskor újra beolvassa."
   },
   "not_played": {
    "title": "Dalok, amelyek nem szóltak",
    "text": "{n, plural, one {Az iPod nem tudta lejátszani a fájlban lévő hiba miatt.} other {Az iPod nem tudta lejátszani őket a fájlokban lévő hibák miatt.}}",
    "advice": {
     "mac": "{has, select, synced {Játssza le a dalt a Zenében ezen a Macen. Ha ott sem szól, maga a dal sérült, ezért cserélje le a Zenében, és szinkronizáljon. Ha szól, küldje el az iPod naplóit.} sideloaded {Tegyen a helyére egy ép példányt, vagy törölje a fájlt.} other {Játsszon le egy szinkronizált dalt a Zenében ezen a Macen. Ha ott sem szól, maga a dal sérült, ezért cserélje le a Zenében, és szinkronizáljon. Ha szól, küldje el az iPod naplóit. A kézzel hozzáadott fájlt cserélje ép példányra, vagy törölje.}}",
     "windows": "{has, select, synced {Játssza le a dalt az iTunesban ezen a számítógépen. Ha ott sem szól, maga a dal sérült, ezért cserélje le az iTunesban, és szinkronizáljon. Ha szól, küldje el az iPod naplóit.} sideloaded {Tegyen a helyére egy ép példányt, vagy törölje a fájlt.} other {Játsszon le egy szinkronizált dalt az iTunesban ezen a számítógépen. Ha ott sem szól, maga a dal sérült, ezért cserélje le az iTunesban, és szinkronizáljon. Ha szól, küldje el az iPod naplóit. A kézzel hozzáadott fájlt cserélje ép példányra, vagy törölje.}}",
     "linux": "{has, select, synced {Játssza le a dalt abban az alkalmazásban, amellyel szinkronizál. Ha ott sem szól, maga a dal sérült, ezért cserélje le ott, és szinkronizáljon. Ha szól, küldje el az iPod naplóit.} sideloaded {Tegyen a helyére egy ép példányt, vagy törölje a fájlt.} other {Játsszon le egy szinkronizált dalt abban az alkalmazásban, amellyel szinkronizál. Ha ott sem szól, maga a dal sérült, ezért cserélje le ott, és szinkronizáljon. Ha szól, küldje el az iPod naplóit. A kézzel hozzáadott fájlt cserélje ép példányra, vagy törölje.}}"
    }
   },
   "froze": {
    "title": "Fájlok, amelyeken az iPod lefagyott",
    "text": "{n, plural, one {Az iPod lefagyott vagy újraindult, miközben ennek a fájlnak a címkéit olvasta. Most kihagyja a fájlt a könyvtárból, amíg a fájl nem változik.} other {Az iPod lefagyott vagy újraindult, miközben ezeknek a fájloknak a címkéit olvasta. Most kihagyja őket a könyvtárból, amíg nem változnak.}}",
    "advice": "Tegyen a helyére egy ép példányt, vagy törölje a fájlt."
   },
   "noise": {
    "title": "Albumok sérült szinkronizált borítókkal",
    "text": "{n, plural, one {Az ehhez az albumhoz az iPodra szinkronizált borítók közül néhány sérült. Az iPod a borító egy másik ép példányát mutatja, ha van ilyen, különben nem mutat borítót.} other {Az ezekhez az albumokhoz az iPodra szinkronizált borítók közül néhány sérült. Az iPod a borító egy másik ép példányát mutatja, ha van ilyen, különben nem mutat borítót.}}",
    "advice": "Válassza a „Szinkronizált borítók újraépítése” lehetőséget az iPodon, aztán szinkronizáljon. Ez a szinkronizálás minden borítót újra átmásol, és eltarthat egy ideig."
   },
   "cant_show": {
    "title": "Borítók, amelyeket az iPod nem tud megjeleníteni",
    "text": "{n, plural, one {Ennek a kézzel hozzáadott dalnak a képe PNG vagy progresszív JPEG, és ezeket az iPod nem tudja megjeleníteni.} other {Ezeknek a kézzel hozzáadott daloknak a képe PNG vagy progresszív JPEG, és ezeket az iPod nem tudja megjeleníteni.}}",
    "advice": "A RockWheel tud olyan másolatokat készíteni, amelyeket az iPod meg tud jeleníteni."
   },
   "pictures": {
    "title": "Képek, amelyeket az iPod nem tud beolvasni",
    "text": "{n, plural, one {Ez a kézzel hozzáadott dalhoz tartozó kép sérült, vagy olyan formátumú, amelyet az iPod nem olvas.} other {Ezek a kézzel hozzáadott dalokhoz tartozó képek sérültek, vagy olyan formátumúak, amelyet az iPod nem olvas.}}",
    "advice": "Nyissa meg a képet egy képszerkesztőben, és mentse újra JPEG formátumban."
   }
  },
  "unplugged": "{n, plural, one {Az iPodot egyszer kiadás nélkül húzták ki, miután a számítógép írt rá. Adja ki, mielőtt kihúzza, mert egy még íródó fájl megsérülhet.} other {Az iPodot # alkalommal kiadás nélkül húzták ki, miután a számítógép írt rá. Adja ki, mielőtt kihúzza, mert egy még íródó fájl megsérülhet.}}",
  "limits": "Ezen a listán csak az szerepel, amit az iPod észrevett. Egy MP3 a sérült részen túl is tovább szól, és más sérült dalokat az iPod csak akkor talál meg, amikor lejátssza őket."
 },
 "lastfm": {
  "send": "Hallgatásaim küldése a Last.fm-re",
  "text": {
   "mac": "Amikor RockWheeles iPodot csatlakoztat, a rajta lejátszott dalok a Last.fm-fiókjába kerülnek. Amíg ez be van kapcsolva, a RockWheel egy ikont tart a menüsorban.",
   "windows": "Amikor RockWheeles iPodot csatlakoztat, a rajta lejátszott dalok a Last.fm-fiókjába kerülnek. Amíg ez be van kapcsolva, a RockWheel egy ikont tart az értesítési területen."
  },
  "signingIn": "Engedélyezze a RockWheelt a Last.fm oldalán a böngészőben, majd jöjjön vissza ide.",
  "openPage": "Oldal újbóli megnyitása",
  "cancel": "Mégse",
  "signInFailed": "A bejelentkezés nem sikerült: {error}",
  "failed": "A küldés nem sikerült: {error}",
  "loginFailed": "Az indítás bejelentkezéskor nem módosítható: {error}",
  "moveFirst": "Előbb helyezze át a RockWheelt az Alkalmazások mappába: a Last.fm-segéd bejelentkezéskor onnan indul, ahol a RockWheel van.",
  "move": "Áthelyezés az Alkalmazásokba",
  "moveFailed": "A RockWheelt nem sikerült áthelyezni: {error}",
  "moveDenied": "A macOS nem engedte, hogy a RockWheel módosítsa az Alkalmazások mappában lévő példányt. Húzza oda saját maga a RockWheelt, vagy engedélyezze itt: Rendszerbeállítások › Adatvédelem és biztonság › Alkalmazáskezelés, majd próbálja újra.",
  "moveNotYours": "Az Alkalmazások mappában lévő RockWheel-példány egy másik felhasználóé vagy a macOS-é, ezért ez nem cserélheti le. Húzza oda saját maga a RockWheelt: a Finder bekéri a jelszavát.",
  "logKept": "Az iPod naplóját nem sikerült kiüríteni, ezért a hallgatásait legközelebb újra ellenőrzi; semmi sem megy el kétszer.",
  "signedIn": "Bejelentkezve: {name}",
  "signOut": "Kijelentkezés a Last.fm-ről",
  "atLogin": "Indítás bejelentkezéskor",
  "notify": "Szóljon minden küldés után",
  "notifyOff": "A RockWheel Last.fm értesítései ki vannak kapcsolva a Rendszerbeállításokban",
  "notifyOffOld": "A RockWheel Last.fm értesítései ki vannak kapcsolva a Rendszerbeállításokban",
  "notifyOpen": "Értesítési beállítások megnyitása",
  "notifyOpenOld": "Értesítési beállítások megnyitása",
  "stopped": "A küldés le van állítva: semmi sem megy el, amíg itt el nem indítja, vagy újra be nem jelentkezik.",
  "start": "Indítás",
  "signInAgain": "Újbóli bejelentkezés",
  "waitingPlays": "{n, plural, one {# hallgatás vár a következő küldésre.} other {# hallgatás vár a következő küldésre.}}",
  "tooOld": "{n, plural, one {# hallgatás két hétnél régebbi volt, ezt a Last.fm nem fogadja el.} other {# hallgatás két hétnél régebbi volt, ezeket a Last.fm nem fogadja el.}}",
  "ahead": "{n, plural, one {# hallgatás dátuma több mint egy nappal jár a számítógép órája előtt: az iPod órája valószínűleg rosszul járt.} other {# hallgatás dátuma több mint egy nappal jár a számítógép órája előtt: az iPod órája valószínűleg rosszul járt.}}",
  "review": "Megtekintés…",
  "aheadSheet": {
   "head": "Jövőbeli dátumú hallgatások",
   "text": "A számítógép órája szerint most {now} ({zone}) van. Az iPod ezeket a hallgatásokat több mint egy nappal későbbre naplózta, ezért a Last.fm nem fogadná el őket: az iPod naplójában várnak.",
   "logged": "Naplózva",
   "song": "Dal",
   "setAside": "Félretétel",
   "keep": "Várakozás tovább",
   "note": "A félretetteket nem küldi el, és egy másolat a számítógépen marad. Ezután állítsa be az iPod óráját.",
   "needsIpod": "A félretételhez csatlakoztassa az iPodot."
  },
  "agent": {
   "waiting": "iPodra vár",
   "sending": "Hallgatások küldése a Last.fm-re…",
   "sent": "{n, plural, one {# hallgatás elküldve, {when}} other {# hallgatás elküldve, {when}}}",
   "nothing": "Nincs új küldenivaló, {when}",
   "allSent": "Nincs új hallgatás: már minden el van küldve (ellenőrizve: {when})",
   "when": "{day, select, today {ma {time}-kor} yesterday {tegnap {time}-kor} other {{date} {time}-kor}}",
   "notSignedIn": "Jelentkezzen be a Last.fm-be a RockWheelben",
   "signInAgain": "A Last.fm újbóli bejelentkezést kér",
   "network": "A Last.fm nem érhető el: később újra próbálja",
   "dailyLimit": "Elérte a Last.fm napi korlátját: a többi holnap megy",
   "noApi": "Ez a kiadás nem tud küldeni a Last.fm-re",
   "failed": "A küldés nem sikerült: lásd RockWheel",
   "sendNow": "Küldés most",
   "open": "RockWheel megnyitása…",
   "atLogin": "Indítás bejelentkezéskor",
   "quit": "Kilépés",
   "notifySent": "{n, plural, one {# hallgatás elküldve a Last.fm-re} other {# hallgatás elküldve a Last.fm-re}}",
   "notifySignIn": "A Last.fm újbóli bejelentkezést kér: nyissa meg a RockWheelt",
   "notifyAllSent": "Nincs új hallgatás: már minden el van küldve a Last.fm-re",
   "busy": "A RockWheel épp az iPoddal dolgozik: próbálja újra egy perc múlva",
   "noIpod": "Nincs csatlakoztatva RockWheeles iPod",
   "unreadable": "Az iPod naplóját nem sikerült beolvasni: próbálja újra egy pillanat múlva",
   "notAllowed": "A macOS nem engedi, hogy a RockWheel Last.fm olvassa az iPodot: engedélyezze itt: Rendszerbeállítások › Adatvédelem és biztonság › Fájlok és mappák › RockWheel Last.fm › Cserélhető kötetek",
   "notAllowedOld": "A macOS nem engedi, hogy a RockWheel Last.fm olvassa az iPodot: engedélyezze itt: Rendszerbeállítások › Biztonság és adatvédelem › Adatvédelem › Fájlok és mappák › RockWheel Last.fm › Cserélhető kötetek"
  }
 },
 "listenbrainz": {
  "send": "Hallgatásaim küldése a ListenBrainz-re",
  "text": {
   "mac": "Amikor RockWheeles iPodot csatlakoztat, a rajta lejátszott dalok a ListenBrainz-fiókjába kerülnek. Amíg ez be van kapcsolva, a RockWheel egy ikont tart a menüsorban.",
   "windows": "Amikor RockWheeles iPodot csatlakoztat, a rajta lejátszott dalok a ListenBrainz-fiókjába kerülnek. Amíg ez be van kapcsolva, a RockWheel egy ikont tart az értesítési területen.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Ellenőrzés…",
  "cancel": "Mégse",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "A bejelentkezés nem sikerült: {error}",
  "failed": "A küldés nem sikerült: {error}",
  "signedIn": "Bejelentkezve: {name}",
  "signedInAt": "Bejelentkezve: {name} ({by})",
  "signOut": "Kijelentkezés a ListenBrainz-ről",
  "sendNow": "Küldés most",
  "sending": "Hallgatások küldése a ListenBrainz-re…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "Megjelent a RockWheel app {version}",
  "button": "Frissítés",
  "downloading": "A frissítés letöltése… {pct}%",
  "installing": "A frissítés telepítése…",
  "failed": "A frissítés nem települt. A RockWheel olyan maradt, amilyen volt.",
  "busy": "Fejezze be, ami éppen fut, majd nyomja meg a Frissítés gombot.",
  "moveFirst": "Előbb helyezze át a RockWheelt az Alkalmazások mappába: ott, ahol most van, nem tudja frissíteni magát."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Appverzió: {version}",
  "line": "{version} · {system}",
  "licence": "Szabad szoftver: megoszthatja és módosíthatja a GNU General Public License 3-as vagy későbbi változata szerint. A forráskódja a GPL 2-es vagy későbbi változata alá tartozik; az app a Tauri ablakkezelő könyvtárával készül, amely az Apache License 2.0 alá tartozik, így az app egésze a 3-as vagy későbbi változat alá tartozik.",
  "network": "Megnyitáskor megkérdezi a GitHubot a legújabb RockWheel-kiadásról és ennek az appnak a legújabb verziójáról. Csak annak a kiadásnak a fájljait tölti le, és az app új verzióját, amikor a Frissítés lehetőséget választja. Maga a RockWheel semmit sem küld Önről, erről a számítógépről és az iPodjáról. Ha a Naplók küldése lehetőséget választja, az iPod naplóit zipként a Letöltésekbe menti, és megnyit egy e-mailt vagy egy GitHub-issue-t, benne a megjegyzésével, az iPod típusával, az iPodon lévő RockWheel és ennek az appnak a verziójával, valamint a számítógép operációs rendszerével. Az elküldést Ön végzi el. Ha a „Hallgatásaim küldése a Last.fm-re” be van kapcsolva, az iPodján lejátszott dalok a Last.fm-fiókjába kerülnek.",
  "close": "Bezárás"
 },
 "system": {
  "prompt_check": "A RockWheel olvasni szeretné az iPodja lemezét, hogy lássa, melyik firmware-t indítja.",
  "prompt_install": "A RockWheel ellenőrizni szeretné az iPodja lemezét, és előkészíteni a RockWheel indítására.",
  "prompt_prepare": "A RockWheel elő szeretné készíteni az iPodja lemezét a RockWheel indítására.",
  "prompt_convert": "A RockWheel törölni szeretné az iPod lemezét, Windowshoz formázni, és felkészíteni a RockWheel indítására.",
  "prompt_admin_read": "A RockWheel közvetlenül olvasni szeretné az iPodja lemezét.",
  "prompt_admin_prepare": "A RockWheel elő szeretné készíteni az iPodja lemezét a RockWheel indítására.",
  "prompt_admin_convert": "A RockWheel törölni szeretné az iPod lemezét, és Windowshoz formázni.",
  "picker_title": "Válasszon RockWheel-kiadásmappát, vagy rockbox.zip fájlt tartalmazó buildmappát",
  "aside_title": "Átnevezi a .rockbox mappát?",
  "aside_text": "Ezen az iPodon a .rockbox mappa nem a RockWheelé. Az új neve .rockbox-old- és a mai dátum lesz, és az iPodon marad. A beállításai és az adatbázisa nem kerülnek át a RockWheelbe.",
  "aside_rename": "Átnevezés és telepítés",
  "aside_cancel": "Mégsem",
  "plist_apple_events": "A RockWheel a Zenéből olvassa a lejátszásilista-mappáit, hogy megjelenítse őket az iPodján.",
  "plist_removable_volumes": "A RockWheel kiolvassa, melyik firmware-verziója van az iPodján.",
  "menu_about": "A RockWheel névjegye",
  "menu_services": "Szolgáltatások",
  "menu_hide": "A RockWheel elrejtése",
  "menu_hide_others": "A többi elrejtése",
  "menu_show_all": "Az összes megjelenítése",
  "menu_quit": "Kilépés a RockWheelből",
  "menu_file": "Fájl",
  "menu_close_window": "Ablak bezárása",
  "menu_edit": "Szerkesztés",
  "menu_undo": "Visszavonás",
  "menu_redo": "Ismétlés",
  "menu_cut": "Kivágás",
  "menu_copy": "Másolás",
  "menu_paste": "Beillesztés",
  "menu_select_all": "Az összes kijelölése",
  "menu_view": "Nézet",
  "menu_fullscreen": "Teljes képernyő",
  "menu_window": "Ablak",
  "menu_minimize": "Kis méret",
  "menu_zoom": "Nagyítás",
  "menu_help": "Súgó",
  "menu_send_logs": "iPod-naplók küldése…",
  "prompt_remove": "A RockWheel el szeretné távolítani a rendszerbetöltőjét az iPod lemezéről."
 },
 "eject": {
  "button": "iPod kiadása",
  "label": "Az iPod kiadása",
  "ejecting": {
   "mac": "Kiadás…",
   "windows": "Biztonságos eltávolítás…"
  },
  "head": {
   "mac": "Az iPod kiadva",
   "windows": "Az iPod biztonságosan eltávolítva"
  },
  "text": "Most már kihúzhatja. A RockWheel induláskor frissíti a könyvtárát, amíg a folyamatjelző halad.",
  "textPlain": "Most már kihúzhatja.",
  "busy": {
   "mac": "{pid, select, none {A(z) {by} használja az iPodot, ezért nem lett kiadva. Lépjen ki belőle, vagy várjon egy kicsit, és próbálja újra.} other {A(z) {by} (PID {pid}) használja az iPodot, ezért nem lett kiadva. Lépjen ki belőle, vagy várjon egy kicsit, és próbálja újra.}}",
   "windows": "{pid, select, none {A(z) {by} használja az iPodot, ezért nem lett biztonságosan eltávolítva. Lépjen ki belőle, vagy várjon egy kicsit, és próbálja újra.} other {A(z) {by} (PID {pid}) használja az iPodot, ezért nem lett biztonságosan eltávolítva. Lépjen ki belőle, vagy várjon egy kicsit, és próbálja újra.}}"
  },
  "busyUnknown": {
   "mac": "Valami használja az iPodot, ezért nem lett kiadva. Zárja be az iPodon megnyitott ablakokat, várjon egy kicsit, és próbálja újra.",
   "windows": "Valami használja az iPodot, ezért nem lett biztonságosan eltávolítva. Zárja be az iPodon megnyitott ablakokat, várjon egy kicsit, és próbálja újra."
  },
  "failed": {
   "mac": "Az iPodot nem sikerült kiadni: {error}",
   "windows": "Az iPodot nem sikerült biztonságosan eltávolítani: {error}"
  }
 },
 "digitGroup": "1234 12 345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "A RockWheelnek Windows-formátum (FAT32) kell. Az átállás mindent töröl az iPodról; ha a RockWheel telepítve van, az iTunesszal végzett szinkronizálás visszahozza a zenéjét.",
  "linux": "A RockWheelnek Windows-formátum (FAT32) kell. Az átállás mindent töröl az iPodról; ha a RockWheel telepítve van, a Maces Finderrel vagy a PC-s iTunesszal végzett szinkronizálás visszahozza a zenéjét."
 },
 "misplacedHead": "Az iPod zenekötete nem ott van, ahol az iPod classicnak kell",
 "misplacedText": "A RockWheel csak arról a helyről indul, ahová az Apple a kötetet teszi. Ha ott újraformázza, minden törlődik az iPodról.",
 "diskModeHead": "Először indítsa az iPodot az Apple lemezmódjában",
 "diskModeText": "Kapcsolja ki az iPodot (tartsa lenyomva a Play gombot). Kapcsolja be, és azonnal tartsa lenyomva a középső gombot és a Play gombot, amíg meg nem jelenik a lemezmód képernyője. Ezután csatlakoztassa.",
 "unfinishedHead": "Az iPod átállása Windows-formátumra nem fejeződött be",
 "unfinishedText": "A RockWheel újra meg tudja csinálni; ez törli az iPodot. Ne formázza Windowsban.",
 "versionAsk": {
  "head": "A RockWheel nem tudta kiolvasni, milyen Apple-szoftver van ezen az iPodon",
  "text": "Az iPodon nyissa meg a Beállítások › Névjegy menüt. A Verzió sorban {needs} kell, hogy álljon.",
  "yes": "{needs} áll ott"
 },
 "bootloaderReplace": "A RockWheel rendszerbetöltője a Rockboxét váltja fel: csendben indul, a Hold pedig az Apple szoftverét indítja.",
 "bootloaderReplaceLater": "A Rockbox rendszerbetöltője, ha az iPodon van, a helyén marad, amíg a fájlok másolása után nem választja a „Rendszerbetöltő újratelepítése…” lehetőséget. A RockWheelé csendben indul, a Hold pedig az Apple szoftverét indítja.",
 "reinstall": {
  "button": "Rendszerbetöltő újratelepítése…"
 },
 "remove": {
  "button": "RockWheel eltávolítása…",
  "head": "Eltávolítja a RockWheelt erről az iPodról?",
  "text": {
   "mac": "Az iPod ismét az Apple szoftverét fogja indítani. A zenéje megmarad. A RockWheel mappája is megmarad: ha szeretné, törölje a Finderben.",
   "windows": "Az iPod ismét az Apple szoftverét fogja indítani. A zenéje megmarad. A RockWheel mappája is megmarad: ha szeretné, törölje a Fájlkezelőben.",
   "linux": "Az iPod ismét az Apple szoftverét fogja indítani. A zenéje megmarad. A RockWheel mappája is megmarad: ha szeretné, törölje a fájlkezelőben."
  },
  "go": "Eltávolítás",
  "done": "A RockWheel eltávolítva",
  "doneText": "Mostantól az iPod az Apple szoftverét indítja. A zenéje továbbra is rajta van."
 },
 "dfu": {
  "head": "Kapcsolja az iPodot frissítési módba",
  "why": "A RockWheel rendszerbetöltője az iPod saját memóriájába kerül, az Apple szoftvere mellé.",
  "whyRemove": "A RockWheel rendszerbetöltője kikerül az iPod saját memóriájából, és az Apple szoftvere a régi módon indul.",
  "steps": [
   "Hagyja csatlakoztatva az iPodot.",
   "Kapcsolja be a Hold kapcsolót, majd ki.",
   "Nyomja meg és tartsa lenyomva a Menu és a középső gombot. Körülbelül 6 másodperc múlva az iPod újraindul.",
   "Tartsa még körülbelül 8 másodpercig, amíg a képernyő feketén marad. Ezután engedje el."
  ],
  "waiting": "Várakozás az iPodra frissítési módban…",
  "release": "Engedje el a gombokat.",
  "sending": "A RockWheel rendszerbetöltőjének küldése",
  "sendingRemove": "A RockWheel rendszerbetöltőjének eltávolítása",
  "listen": "Egy rövid magas sípolást hall, majd két sípolást, egy mélyet és egy magasat, és az iPod újraindul.",
  "restarting": "Az iPod újraindul",
  "done": "A RockWheel rendszerbetöltője telepítve",
  "linuxAsk": "A rendszer egyszer kéri a jelszavát, hogy a RockWheel használhassa az iPod frissítési módját, amíg ez a számítógép újra nem indul.",
  "refused": "Az iPod nem fogadta el a rendszerbetöltőt, és a régi módon indul. Egy mély hangot hallott, vagy kettőt?",
  "oneTone": "Egy hang",
  "twoTones": "Két hang",
  "refusedOne": "Semmi sem változott. Tartsa lenyomva a Menu és a középső gombot, amíg az iPod újra nem indul, majd próbálja újra.",
  "refusedTwo": "Nincs neki hely az iPod memóriájában. Küldje el a naplókat; semmi sem változott.",
  "outcomes": {
   "taken_over": {
    "mac": "A Mac vette át először az iPodot. Egy pillanattal azután, hogy egy iPod frissítési módba lép, a macOS betölti rá az Apple helyreállítását, és a RockWheel akkor nem tudja használni. Semmi sem változott. Tartsa lenyomva a Menu és a középső gombot, amíg az iPod újra nem indul, majd próbálja újra.",
    "windows": "A PC vette át először az iPodot. Egy pillanattal azután, hogy egy iPod frissítési módba lép, a Windows betölti rá az Apple helyreállítását, és a RockWheel akkor nem tudja használni. Semmi sem változott. Tartsa lenyomva a Menu és a középső gombot, amíg az iPod újra nem indul, majd próbálja újra."
   },
   "not_sent": "A rendszerbetöltő nem jutott el az iPodig. Semmi sem változott. Tartsa lenyomva a Menu és a középső gombot, amíg az iPod újra nem indul, majd próbálja újra.",
   "damaged": "Az iPod indítómemóriája sérült lehet. Állítsa vissza a Finderben vagy az iTunesban: ez törli. A zenéje szinkronizálással visszajön.",
   "no_return": "Az iPod nem tért vissza. Ha a képernyőjén a RockWheel látszik, a rendszerbetöltő telepítve van: válassza rajta a Szinkronizálás lehetőséget, vagy állítsa a Beállítások › Kapcsolatok › USB értékét Szinkronizálásra.",
   "no_device": "Az iPod nem jelent meg frissítési módban. Próbálja újra a lépéseket.",
   "driver_missing": "A Windowsban nincs illesztőprogram az iPod frissítési módjához. Telepítse az iTunest az Apple webhelyéről, majd próbálja újra.",
   "permission": "A RockWheel nem kapott engedélyt az iPod frissítési módjának használatára.",
   "several_devices": "Több eszköz is frissítési módban van. Csak ezt az iPodot hagyja csatlakoztatva, majd próbálja újra.",
   "other_ipod": "Egy másik iPod volt csatlakoztatva, ezért semmi sem lett elküldve. Csak ezt az iPodot hagyja csatlakoztatva, majd próbálja újra.",
   "wrong_image": "Ezeknek a fájloknak a rendszerbetöltője nem olyan, amelyet ez a RockWheel küld. Semmi sem változott."
  }
 }
});
