// RockWheel's window in eu: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("eu", {
 "checkButton": "Egiaztatu iPoda",
 "checking": "Egiaztatzen…",
 "fromFolder": "Instalatu karpeta batetik…",
 "footChecks": "Bertsio berriak bilatzen ditu irekitzean",
 "about": "Honi buruz",
 "sendLogs": "Bidali erregistroak…",
 "showIn": {
  "mac": "Erakutsi Finder-en",
  "windows": "Erakutsi Fitxategi-arakatzailean",
  "linux": "Erakutsi karpetan"
 },
 "download": "{mb} MB deskargatzeko",
 "searching": "iPoda bilatzen…",
 "connectHead": "Konektatu iPoda",
 "connectText": {
  "mac": "Konektatu bere kablearekin. Jatorrizko firmwarearekin Finder-en agertu beharko luke; agertzen ez bada, gaitu lehenik disko gisa erabiltzea Finder-en.",
  "windows": "Konektatu bere kablearekin. Jatorrizko firmwarearekin Fitxategi-arakatzailean agertu beharko luke; agertzen ez bada, gaitu lehenik «Gaitu diskoa erabiltzea» iTunes-en.",
  "linux": "Konektatu bere kablearekin. Jatorrizko firmwarearekin fitxategi-kudeatzailean agertu beharko litzateke; agertzen ez bada, gaitu lehenik disko gisa erabiltzea Mac bateko Finder-en edo PC bateko iTunes-en."
 },
 "moreHead": "iPod bat baino gehiago dago konektatuta",
 "moreText": "{n, plural, one {iPod # dago konektatuta. Utzi konektatuta instalatu nahi duzuna bakarrik.} other {# iPod daude konektatuta. Utzi konektatuta instalatu nahi duzuna bakarrik.}}",
 "macHead": {
  "mac": "iPod hau Mac-erako formateatuta dago",
  "windows": "iPod hau ez dago Windows-erako formateatuta"
 },
 "macText": {
  "mac": "RockWheel-ek Windows formatua (FAT32) behar du. Aldaketak iPod-eko guztia ezabatzen du; RockWheel instalatuta dagoenean, Finder-ekin sinkronizatzeak musika itzuliko dizu.",
  "windows": "RockWheel-ek Windows formatua (FAT32) behar du. Leheneratu iPoda iTunes-en PC honetan: horrela FAT32 izango du, baina ezabatu egingo da. Sinkronizatu lehenik, eta gero instalatu RockWheel.",
  "linux": "RockWheel-ek Windows-en formatua (FAT32) behar du, eta Linux-en aplikazio honek oraindik ezin du formatua aldatu. Leheneratu iPoda Windows duen PC bateko iTunes-en (horrek FAT32 gisa formateatzen du eta ezabatu egiten du), edo aldatu formatua RockWheel-ekin Mac batean. Gero instalatu RockWheel."
 },
 "eraseHint": "Ez da ezer ezabatzen hurrengo pantailan ERASE idatzi arte.",
 "erase": {
  "head": "iPod hau ezabatu nahi duzu RockWheel-entzat?",
  "text": "{name, select, none {iPod-a Windows formatura (FAT32) aldatzeak bertan dagoen guztia ezabatzen du: musika, argazkiak, podcastak eta bertan gordetzen duzun edozein fitxategi.} other {«{name}» Windows formatura (FAT32) aldatzeak bertan dagoen guztia ezabatzen du: musika, argazkiak, podcastak eta bertan gordetzen duzun edozein fitxategi.}}",
  "steps": {
   "mac": [
    "Sinkronizatu lehenik Finder-ekin: horrela bakarrik iristen dira azken sinkronizaziotik izandako erreprodukzioak eta balorazioak zure Mac-era.",
    "RockWheel instalatuta dagoenean, sinkronizatu berriro: musika Mac-etik itzuliko da. iPod-ean bakarrik dauden argazkiak eta fitxategiak ez."
   ],
   "windows": [
    "Sinkronizatu lehenik iTunes-ekin: azken sinkronizaziotik izandako erreprodukzioak eta balorazioak horrela bakarrik iristen dira zure PC-ra.",
    "RockWheel instalatuta dagoenean, sinkronizatu berriro: musika PC-tik itzuliko da. iPod-ean bakarrik dauden argazkiak eta fitxategiak ez."
   ],
   "linux": [
    "Sinkronizatu lehenik Finder-ekin edo iTunes-ekin, sinkronizatzen den ordenagailuan: azken sinkronizaziotik izandako erreprodukzioak eta balorazioak horrela bakarrik iristen dira ordenagailu horretara.",
    "RockWheel instalatuta dagoenean, sinkronizatu berriro han: musika itzuliko da. iPod-ean bakarrik dauden argazkiak eta fitxategiak ez."
   ]
  },
  "stays": "{model, select, photo {Apple-ren softwarea iPod photo-ean geratzen da, RockWheel-en ondoan.} classic {Apple-ren softwarea iPod classic-ean geratzen da, RockWheel-en ondoan.} other {Apple-ren softwarea iPod Video-ean geratzen da, RockWheel-en ondoan.}}",
  "label": "Idatzi ERASE berresteko",
  "note": {
   "mac": "macOS-ek pasahitza eskatzen dizu ezer ezabatu aurretik. Utzi iPod-a konektatuta RockWheel-ek amaitu duela esan arte.",
   "windows": "Windows-ek baimena eskatzen dizu ezer ezabatu aurretik. Utzi iPod-a konektatuta RockWheel-ek amaitu duela esan arte.",
   "linux": "Sistemak pasahitza eskatzen dizu ezer ezabatu aurretik. Utzi iPod-a konektatuta RockWheel-ek amaitu duela esan arte."
  },
  "cancel": "Utzi",
  "button": "Ezabatu eta instalatu"
 },
 "noVolumeHead": "iPodaren musika-bolumena ez dago",
 "noVolumeText": {
  "mac": "Mac-ak iPoda ikusten du, baina ez du haren musika-bolumena muntatu. Itxaron une bat, edo deskonektatu eta konektatu berriro. Oraindik agertzen ez bada, adibidez amaitu ez den ezabatze baten ondoren, leheneratu iPod-a Finder-en: hautatu eta egin klik Leheneratu iPod-a aukeran.",
  "windows": "Windows-ek iPoda ikusten du, baina ez dio unitate-letrarik eman. Agian Mac-erako formateatuta dago: «Egiaztatu iPoda» aukerak esango dizu.",
  "linux": "Linux-ek iPoda ikusten du, baina ez du haren musika-bolumena muntatu. Ireki iPoda fitxategi-kudeatzailean, edo deskonektatu eta konektatu berriro."
 },
 "cantReadText": {
  "mac": "RockWheel-ek ez du iPoda irakurtzeko baimenik. Baimendu hemen: Sistemaren ezarpenak › Pribatutasuna eta segurtasuna › Fitxategiak eta karpetak › Bolumen aldagarriak.",
  "windows": "RockWheel-ek ezin izan du iPodaren unitatea irakurri.",
  "linux": "RockWheel-ek ezin izan du iPodaren unitatea irakurri."
 },
 "classicRemountText": {
  "mac": "iPodaren musika-bolumena RockWheel-ek erabili ezin duen moduan dago muntatuta. RockWheel-ek berriro muntatzen du hasten zarenean.",
  "windows": "iPodaren musika-bolumena RockWheel-ek erabili ezin duen moduan dago muntatuta. RockWheel-ek berriro muntatzen du hasten zarenean.",
  "linux": "iPodaren musika-bolumena RockWheel-ek erabili ezin duen moduan dago muntatuta. RockWheel-ek berriro muntatzen du hasten zarenean; baliteke Linux-ek pasahitza eskatzea."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} libre}}",
 "gb": "{n} GB",
 "noDevice": "iPodik ez",
 "onYourIpod": "Zure iPodean",
 "latest": "Azkena",
 "available": "Eskuragarri",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Jatorrizko firmwarea soilik",
 "kindDev": "Garapen-bertsioa",
 "kindUnfinished": "Eguneratzea amaitu gabe",
 "kindOther": "Beste erreproduzitzaile baterako firmwarea ({target})",
 "noRockWheel": "Bat ere ez",
 "versionUnknown": "Ezezaguna",
 "latestUnknown": "—",
 "latestOffline": "Ezin izan da egiaztatu",
 "latestChecking": "Egiaztatzen…",
 "noRelease": {
  "offline": "Ordenagailu hau ez dago internetera konektatuta; beraz, ezin da RockWheel deskargatu. Egiaztatu interneterako konexioa eta saiatu berriro.",
  "unreachable": "Ezin izan da GitHub-ekin konektatu; beraz, ezin da RockWheel deskargatu. Egiaztatu interneterako konexioa eta saiatu berriro.",
  "answered": "GitHub-ek errore batekin erantzun du (HTTP {status}); beraz, ezin da RockWheel deskargatu. Saiatu berriro geroago."
 },
 "offers": {
  "install": "RockWheel {to} instala daiteke. Zure musika iPodean geratzen da, eta jatorrizko firmwarea ere bai.",
  "rockbox": "Rockbox. Haren ezarpenak .rockbox-old izeneko karpeta batean gordeko lirateke.",
  "update": "{from} → {to} eguneratzea eskuragarri. Zure ezarpenak, liburutegia eta erreprodukzio-kontuak dauden bezala geratzen dira.",
  "up_to_date": "iPodak azken bertsioa du, {version}.",
  "newer": "{version} azken bertsio argitaratua ({latest}) baino berriagoa da.",
  "development_build": "Garapen-bertsio bat: ez zaio bertsiorik eskaintzen berez.",
  "unknown_version": "RockWheel, baina ezin da haren bertsioa irakurri.",
  "no_release": "",
  "not_supported": "iPod hau ez da bateragarria: RockWheel iPod Video-n (5. eta 5,5. belaunaldiak) eta iPod photo-n dabil.",
  "no_build": "Azken bertsioak, {version}, ez du RockWheel-ik iPod honetarako.",
  "finish": "{to} bertsiorako eguneratzea ez da amaitu. Amaitu arte, iPodak aurreko bertsioa abiarazten du."
 },
 "go": {
  "install": "Instalatu RockWheel {to}",
  "update": "Eguneratu {to} bertsiora",
  "reinstall": "Berriro instalatu {version}",
  "finish": "Amaitu {to} bertsiorako eguneratzea",
  "erase": "Ezabatu eta instalatu RockWheel…",
  "remount": "Muntatu berriro eta jarraitu"
 },
 "passwordNote": {
  "mac": "macOS-ek pasahitza eskatzen dizu iPodaren diskoa irakurtzeko. «Egiaztatu iPoda» aukerak ez du ezer idazten.",
  "windows": "Windows-ek baimena eskatzen dizu iPodaren diskoa irakurtzeko. «Egiaztatu iPoda» aukerak ez du ezer idazten.",
  "linux": "Sistemak pasahitza eskatzen dizu iPodaren diskoa irekitzeko. «Egiaztatu iPoda» aukerak ez du ezer idazten."
 },
 "goNote": {
  "mac": "macOS-ek behin eskatzen dizu pasahitza, iPodaren diskoa egiaztatzeko.",
  "windows": "Windows-ek behin eskatzen dizu baimena, iPodaren diskoa egiaztatzeko.",
  "linux": "Sistemak pasahitza eskatzen dizu iPodaren diskoa irekitzeko."
 },
 "cancelledNote": {
  "mac": "Bertan behera utzi da. Ez da ezer aldatu.",
  "windows": "Bertan behera utzi da. Ez da ezer aldatu.",
  "linux": "Bertan behera utzi da. Ez da ezer aldatu. Kontu honi oraindik pasahitzik jarri ez badiozu, Steam Deck berri batean bezala, ireki Konsole eta idatzi passwd."
 },
 "resultHead": "Egiaztapenaren emaitzak",
 "resultRaw": "Txosten osoa",
 "cancelled": {
  "mac": "Egiaztapena bertan behera utzi da. Ez da ezer irakurri.",
  "windows": "Egiaztapena bertan behera utzi da. Ez da ezer irakurri.",
  "linux": "Egiaztapena bertan behera utzi da. Ez da ezer irakurri. Kontu honi oraindik pasahitzik jarri ez badiozu, Steam Deck berri batean bezala, ireki Konsole eta idatzi passwd."
 },
 "failed": "Egiaztapenak huts egin du: {error}",
 "rows": {
  "model": "Modeloa",
  "format": "Formatua",
  "bootloader": "Abio-kargatzailea",
  "partition": "Firmwarearen partizioa",
  "sector": "Sektorearen tamaina",
  "osos": "Firmwarearen irudi nagusia",
  "next": "Hurrengo irudia",
  "gap": "Tartea kargatzailearen ondoren",
  "maxBoot": "Bere lekuan sartzen den kargatzaile handiena",
  "method": "Irakurtzeko bidea",
  "patcherError": "ipodpatcher",
  "directError": "Irakurketa zuzena",
  "refused": "Ukatua"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Beste iPod bat ({number} modeloa)",
 "formatWin": "Windows (FAT32), «winpod»",
 "formatMac": "Mac (HFS+), «macpod»",
 "bootloaderYes": "{name, select, none {Instalatuta, {n, plural, one {# byte} other {# byte}}} other {Instalatuta, {n, plural, one {# byte} other {# byte}} ({name})}}",
 "bootloaderNo": "Instalatu gabe",
 "bootloaderUnknown": "Ezezaguna: ezin izan da diskoa irakurri",
 "bytes": "{n, plural, one {# byte} other {# byte}}",
 "osos": "{offset} helbidean, {length} luze, kargatzailea +{entry} helbidean",
 "methods": {
  "authopen": "macOS-en authopen",
  "direct": "irakurketa zuzena",
  "helper": "laguntzailea",
  "classic": "iPodaren beraren fitxategiak"
 },
 "run": {
  "headUpdate": "{version} bertsiora eguneratzen",
  "headFinish": "{version} bertsiorako eguneratzea amaitzen",
  "headFolder": "Karpeta batetik instalatzen",
  "sub": "Utzi iPoda konektatuta.",
  "files": {
   "now": "{version} deskargatzen",
   "nowFolder": "Fitxategiak egiaztatzen",
   "done": "Deskargatuta eta egiaztatuta",
   "doneFolder": "Fitxategiak egiaztatuta"
  },
  "ipod": {
   "now": "iPoda egiaztatzen",
   "nowNote": {
    "mac": "macOS-ek pasahitza eskatzen du",
    "windows": "Windows-ek baimena eskatzen du",
    "linux": "Sistemak pasahitza eskatzen dizu"
   },
   "done": "iPoda egiaztatuta",
   "doneNote": "{model, select, photo {iPod photo, eguneratzeko prest} classic {iPod classic, eguneratzeko prest} other {iPod Video, eguneratzeko prest}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, RockWheel-erako prest} classic {iPod classic, RockWheel-erako prest} other {iPod Video, RockWheel-erako prest}}"
  },
  "erase": {
   "now": "iPod-a ezabatzen eta Windows-erako formateatzen",
   "nowNote": "Ez deskonektatu iPod-a",
   "done": "Ezabatuta eta Windows-erako formateatuta",
   "checked": "{model, select, photo {iPod photo, Mac-erako formateatuta} classic {iPod classic, formateatzeko prest} other {iPod Video, Mac-erako formateatuta}}"
  },
  "prepare": {
   "now": "iPoda prestatzen RockWheel abiarazteko",
   "nowNote": {
    "mac": "",
    "windows": "Windows-ek berriro eskatzen du baimena"
   },
   "done": "iPoda prest RockWheel abiarazteko",
   "doneNote": "iPodaren firmwarea ere geratzen da"
  },
  "copy": "RockWheel {version} kopiatzen",
  "check": "Kopia egiaztatzen",
  "eject": {
   "mac": "Egozten",
   "windows": "Segurtasunez kentzen"
  },
  "filesOf": "{total, plural, one {{done}/# fitxategi} other {{done}/# fitxategi}}",
  "mbOf": "{done}/{total} MB",
  "stop": "Gelditu",
  "stopping": "Fitxategi honen ondoren geldituko da…"
 },
 "done": {
  "head": "RockWheel {version} zure iPodean dago",
  "ejected": {
   "mac": "iPoda egotzi da.",
   "windows": "iPoda segurtasunez kendu da."
  },
  "next": "Deskonektatu iPoda. Berez berrabiaraziko da {version} bertsioarekin.",
  "firstSteps": {
   "mac": [
    "Deskonektatu iPoda. Berez berrabiarazten ez bada, eutsi Menu eta erdiko botoiari sakatuta berrabiarazi arte.",
    "Konektatu berriro. Finder-en iPod gisa agertzen da: sinkronizatu zure musika handik. Ez aukeratu Leheneratu Finder-en: iPoda ezabatzen du eta RockWheel kentzen du.",
    "Deskonektatu. Liburutegia aurrerapen-barrak dirauen bitartean kargatzen da."
   ],
   "windows": [
    "Deskonektatu iPoda. Berez berrabiarazten ez bada, eutsi Menu eta erdiko botoiari sakatuta berrabiarazi arte.",
    "Konektatu berriro. iTunes-en iPod gisa agertzen da: sinkronizatu zure musika handik. Ez aukeratu Leheneratu iTunes-en: iPoda ezabatzen du eta RockWheel kentzen du.",
    "Deskonektatu. Liburutegia aurrerapen-barrak dirauen bitartean kargatzen da."
   ],
   "linux": [
    "Deskonektatu iPoda. Berez berrabiarazten ez bada, eutsi Menu eta erdiko botoiari sakatuta berrabiarazi arte.",
    "Konektatu berriro. Sinkronizatu zure musika Mac bateko Finder-ekin edo PC bateko iTunes-ekin, edo kopiatu abestiak bertara fitxategi-kudeatzailean: iPodak bere liburutegira gehitzen ditu. Ez leheneratu: iPoda ezabatzen du eta RockWheel kentzen du.",
    "Deskonektatu. Liburutegia aurrerapen-barrak dirauen bitartean kargatzen da."
   ]
  },
  "convertedStep": "Konektatu berriro. Finder-en iPod gisa agertzen da: sinkronizatu han, eta zure musika Mac-etik itzuliko da. Ez aukeratu Leheneratu Finder-en: iPoda ezabatzen du eta RockWheel kentzen du.",
  "firstNote": "{model, select, photo {Jatorrizko firmwarea abiarazteko, aktibatu Hold etengailua abiarazten ari den bitartean.} classic {Horren ordez Apple-ren softwarea abiarazteko, aktibatu Hold etengailua abiarazten ari den bitartean.} other {Jatorrizko firmwarea abiarazteko, adibidez bideorako, aktibatu Hold etengailua abiarazten ari den bitartean.}}",
  "rewritten": "{n, plural, one {Fitxategi # bi aldiz idatzi da: lehen kopia ez zen berdin irakurtzen.} other {# fitxategi bi aldiz idatzi dira: lehen kopia ez zen berdin irakurtzen.}}",
  "gamesMissing": "Fitxategi hauek ez dakarte joko gehigarririk; beraz, jokoak zeuden bezala utzi dira.",
  "button": "Eginda",
  "classicNote": {
   "mac": "Ez aukeratu Eguneratu edo Leheneratu Finder-en: eguneratzeak RockWheel-en abio-kargatzailea kentzen du, eta leheneratzeak iPoda ezabatzen du.",
   "windows": "Ez aukeratu Eguneratu edo Leheneratu iTunes-en: eguneratzeak RockWheel-en abio-kargatzailea kentzen du, eta leheneratzeak iPoda ezabatzen du.",
   "linux": "Ez aukeratu Eguneratu edo Leheneratu Finder-en edo iTunes-en: eguneratzeak RockWheel-en abio-kargatzailea kentzen du, eta leheneratzeak iPoda ezabatzen du."
  },
  "bootloaderOffered": "Baliteke iPod honen abio-kargatzailea oraindik RockWheel-ena ez izatea: Berrinstalatu abio-kargatzailea… aukerak iPodaren eguneratze moduaren bidez jartzen du.",
  "bootloaderIfApple": "Deskonektatu iPoda. Bere fitxategiak eguneratuta daude. Gero Apple-ren softwarea abiarazten badu, Berrinstalatu abio-kargatzailea… aukerak RockWheel-en abio-kargatzailea jartzen du.",
  "rockboxBootloaderStays": "Deskonektatu iPoda. Bere fitxategiak eguneratuta daude, eta Rockbox-en abio-kargatzaileak, badago, abiarazten ditu. Berrinstalatu abio-kargatzailea… aukerak RockWheel-enarekin ordezten du, eta hura jartzen du baita horren ordez Apple-ren softwarea abiarazten bada ere.",
  "descriptionUnread": {
   "mac": "Finder-ek 120 GB-ko modelo gisa erakutsiko du iPod hau: oraingoan RockWheel-ek ezin izan du irakurri iPodak bere burua nola deskribatzen duen. Konpontzeko, konektatu berriro Apple-ren disko moduan eta ireki RockWheel.",
   "windows": "iTunes-ek 120 GB-ko modelo gisa erakutsiko du iPod hau: oraingoan RockWheel-ek ezin izan du irakurri iPodak bere burua nola deskribatzen duen. Konpontzeko, konektatu berriro Apple-ren disko moduan, ireki RockWheel eta eman baimena Windows-ek eskatzen duenean.",
   "linux": "Finder-ek eta iTunes-ek 120 GB-ko modelo gisa erakutsiko dute iPod hau: oraingoan RockWheel-ek ezin izan du irakurri iPodak bere burua nola deskribatzen duen. Konpontzeko, konektatu berriro Apple-ren disko moduan, ireki RockWheel eta idatzi pasahitza eskatzen dizunean."
  },
  "descriptionUnsaved": {
   "mac": "Finder-ek 120 GB-ko modelo gisa erakutsiko du iPod hau: RockWheel-ek ezin izan du gorde iPodak bere burua nola deskribatzen duen.",
   "windows": "iTunes-ek 120 GB-ko modelo gisa erakutsiko du iPod hau: RockWheel-ek ezin izan du gorde iPodak bere burua nola deskribatzen duen.",
   "linux": "Finder-ek eta iTunes-ek 120 GB-ko modelo gisa erakutsiko dute iPod hau: RockWheel-ek ezin izan du gorde iPodak bere burua nola deskribatzen duen."
  }
 },
 "errors": {
  "no_room": {
   "head": "iPodak {short_mb} MB libre gehiago behar ditu",
   "text": {
    "mac": "Askatu toki pixka bat (kendu album batzuk Finder-en) eta saiatu berriro. Ez da ezer aldatu iPodean.",
    "windows": "Askatu toki pixka bat (kendu album batzuk iTunes-en) eta saiatu berriro. Ez da ezer aldatu iPodean.",
    "linux": "Egin lekua (kendu musika pixka bat iPodetik) eta saiatu berriro. Ez da ezer aldatu iPodean."
   }
  },
  "download": {
   "head": "Ezin izan da RockWheel deskargatu",
   "text": "Egiaztatu interneterako konexioa eta sakatu Jarraitu."
  },
  "damaged": {
   "head": "Deskarga hondatuta dago",
   "text": "Egiaztapen-baturak ez datoz bat; beraz, ez da ezer kopiatu. Saiatu berriro geroago."
  },
  "unknown_bootloader": {
   "head": "Abio-kargatzailea ez da espero zena",
   "text": "Bertsio honen abio-kargatzailea ez da aplikazioak ezagutzen duen bat. Ez da ezer kopiatu."
  },
  "missing": {
   "head": "Karpeta horrek ez du RockWheel-ik iPod honetarako",
   "text": "Aukeratu RockWheel bertsio baten karpeta, edo rockbox.zip duen konpilazio-karpeta bat."
  },
  "no_build": {
   "head": "Bertsio honek ez du RockWheel-ik iPod honetarako",
   "text": "Instalatu iPod honetarako RockWheel duen karpeta batetik, edo itxaron hura duen bertsio bati. Ez da ezer aldatu."
  },
  "archive": {
   "head": "Ezin dira fitxategiak irakurri",
   "text": "Firmwarearen artxiboa hondatuta dago edo ez da iPod honetarako RockWheel. Ez da ezer kopiatu."
  },
  "files": {
   "head": "Ezin dira fitxategiak irakurri",
   "text": "Kopiatu txostena arazo bat jakinarazteko."
  },
  "no_ipod": {
   "head": "iPoda ez dago konektatuta",
   "text": "Konektatu eta sakatu Jarraitu."
  },
  "no_volume": {
   "head": "iPodaren musika-bolumena ez dago",
   "text": "Itxaron une bat, edo deskonektatu iPoda eta konektatu berriro; gero sakatu Jarraitu."
  },
  "more_than_one": {
   "head": "iPod bat baino gehiago dago konektatuta",
   "text": "Utzi konektatuta instalatu nahi duzuna bakarrik."
  },
  "mac_formatted": {
   "head": {
    "mac": "iPod hau Mac-erako formateatuta dago",
    "windows": "iPod hau ez dago Windows-erako formateatuta"
   },
   "text": {
    "mac": "RockWheel-ek Windows formatua (FAT32) behar du. Itzuli atzera eta aukeratu Ezabatu eta instalatu RockWheel… aldatzeko. Ez da ezer aldatu.",
    "windows": "RockWheel-ek Windows formatua (FAT32) behar du. Leheneratu iPoda iTunes-en PC honetan: horrela FAT32 izango du, baina ezabatu egingo da. Ez da ezer aldatu.",
    "linux": "RockWheel-ek Windows-en formatua (FAT32) behar du, eta Linux-en aplikazio honek oraindik ezin du formatua aldatu. Leheneratu iPoda Windows duen PC bateko iTunes-en, edo aldatu formatua RockWheel-ekin Mac batean. Ez da ezer aldatu."
   }
  },
  "erase_failed": {
   "head": "Ezin izan da iPod-a ezabatu",
   "text": "Formatu berria ez da idatzi: iPod-a lehen bezala dago, Mac-erako formateatuta eta zure musikarekin. Konektatu berriro eta saiatu berriro."
  },
  "erase_half": {
   "head": "iPod-a erdi ezabatuta geratu da",
   "text": "Bere diskoak ez du orain formatu bat ere oso. Leheneratu Finder-en: hautatu iPod-a eta egin klik Leheneratu iPod-a aukeran; horrela Apple-ren softwarea eta Mac formatua berreskuratuko ditu. Gero exekutatu berriro RockWheel. Finder-ek iPod-a ikusten ez badu, jarri lehenik disko moduan: eutsi Menu eta Select berrabiarazi arte, gero Select eta Play."
  },
  "format_failed": {
   "head": "Ezin izan da iPod-a formateatu",
   "text": "Ezabatuta dago, eta musikaren bolumen berria ezin izan da idatzi. Leheneratu Finder-en: hautatu iPod-a eta egin klik Leheneratu iPod-a aukeran. Gero exekutatu berriro RockWheel."
  },
  "erase_not_seen": {
   "head": "Mac-ak ez du iPod-aren formatu berria ikusi",
   "text": "iPod-a ezabatuta eta Windows-erako formateatuta dago, eta Apple-ren softwarea oraindik abiarazten da bertan. Deskonektatu, konektatu berriro eta exekutatu RockWheel: instalazioak hortik jarraituko du. RockWheel instalatuta dagoenean, sinkronizatu iPod-a Finder-ekin musika berreskuratzeko."
  },
  "convert_refused": {
   "head": "RockWheel-ek ezin du iPod honen formatua aldatu",
   "text": "Bere diskoa ez dago RockWheel-ek iPod Video, photo edo classic batentzat espero bezala banatuta, beraz ez da ezer ezabatu. Kopiatu txostena issue baterako."
  },
  "not_supported": {
   "head": "iPod hau ez da bateragarria",
   "text": "RockWheel iPod Video-n (5. eta 5,5. belaunaldiak), iPod photo-n eta iPod classic-en dabil. Ez da ezer aldatu."
  },
  "not_supported_layout": {
   "head": "iPod hau ez da bateragarria",
   "text": {
    "mac": "RockWheel iPod Video-n (5. eta 5,5. belaunaldiak) eta iPod photo-n dabil, eta iPod honen diskoa ez dago haiena bezala antolatuta. Haietako bat bada, leheneratu Finder-en (horrek ezabatu egiten du), eta gero instalatu RockWheel. Ez da ezer aldatu.",
    "windows": "RockWheel iPod Video-n (5. eta 5,5. belaunaldiak) eta iPod photo-n dabil, eta iPod honen diskoa ez dago haiena bezala antolatuta. Haietako bat bada, leheneratu iTunes-en edo Apple Devices-en (horrek ezabatu egiten du), eta gero instalatu RockWheel. Ez da ezer aldatu.",
    "linux": "RockWheel iPod Video-n (5. eta 5,5. belaunaldiak) eta iPod photo-n dabil, eta iPod honen diskoa ez dago haiena bezala antolatuta. Horietako bat bada, leheneratu Mac bateko Finder-en edo PC bateko iTunes-en (horrek ezabatu egiten du), eta gero instalatu RockWheel. Ez da ezer aldatu."
   }
  },
  "old_firmware": {
   "head": "iPod honek Apple-ren software berriena behar du lehenik",
   "text": {
    "mac": "Apple-ren {has} softwarea du, eta RockWheel-ek {needs} behar du. Hautatu iPoda Finder-en eta egin klik Eguneratu aukeran, ez Leheneratu aukeran: eguneratzeak musika gordetzen du. Gero ireki berriro RockWheel. Ez da ezer aldatu.",
    "windows": "Apple-ren {has} softwarea du, eta RockWheel-ek {needs} behar du. Hautatu iPoda iTunes-en eta egin klik Eguneratu aukeran, ez Leheneratu aukeran: eguneratzeak musika gordetzen du. Gero ireki berriro RockWheel. Ez da ezer aldatu.",
    "linux": "Apple-ren {has} softwarea du, eta RockWheel-ek {needs} behar du. Hautatu iPoda Mac bateko Finder-en edo PC bateko iTunes-en eta egin klik Eguneratu aukeran, ez Leheneratu aukeran: eguneratzeak musika gordetzen du. Gero ireki berriro RockWheel. Ez da ezer aldatu."
   },
   "classicWhy": "Eguneratu RockWheel instalatu aurretik: geroko eguneratze batek RockWheel-en abio-kargatzailea kentzen du."
  },
  "unreadable": {
   "head": "Ezin da iPoda irakurri",
   "text": "Konektatu berriro eta sakatu Jarraitu."
  },
  "not_allowed": {
   "head": "Pasahitza ez da onartu",
   "text": {
    "mac": "Administratzaile baten pasahitza behar da iPodaren diskoa irakurri eta prestatzeko. Ez da ezer aldatu.",
    "windows": "Administratzaile baten pasahitza behar da iPodaren diskoa irakurri eta prestatzeko. Ez da ezer aldatu.",
    "linux": "Administratzaile baten pasahitza behar da iPodaren diskoa irakurri eta prestatzeko. Ez da ezer aldatu. Kontu honi oraindik pasahitzik jarri ez badiozu, Steam Deck berri batean bezala, ireki Konsole eta idatzi passwd."
   }
  },
  "no_password": {
   "head": "Sistemak ezin izan dizu pasahitza eskatu",
   "text": "iPodaren diskoa irekitzeko zure pasahitza behar da. Steam Deck batean, ezarri bat lehenik: ireki Konsole eta idatzi passwd. Gero saiatu berriro. Ez da ezer aldatu."
  },
  "no_udisks": {
   "head": "RockWheel-ek udisks2 behar du",
   "text": "iPoda udisks2 bidez aurkitzen eta irekitzen du, eta hori ez dabil ordenagailu honetan. Instalatu zure sistemaren udisks2 paketea, edo instalatu RockWheel scriptarekin terminal batean."
  },
  "no_bootloader_file": {
   "head": "Fitxategi hauek ezin dute iPod berri bat prestatu",
   "text": "Lehen instalazio batek bertsioaren abio-kargatzailea behar du iPod honetarako. Aukeratu bertsio baten karpeta, edo instalatu azken bertsioa. Ez da ezer aldatu."
  },
  "prepare_refused": {
   "head": "Ezin da iPoda prestatu",
   "text": "Haren firmwarea ez dago espero bezala antolatuta. Kopiatu txostena arazo bat jakinarazteko. Ez da ezer aldatu."
  },
  "restore_ipod": {
   "head": "RockWheel ezin da instalatu iPod honen firmwarean",
   "text": {
    "mac": "Bere firmwarearen partizioa instalatzaileak segurtasunez aldatu ezin duen moduan antolatuta dago; beraz, ez da ezer aldatu. iPod-a Finder-en leheneratzeak berriro antolatzen du: hautatu eta egin klik Leheneratu iPod-a aukeran. Horrek iPod-a ezabatzen du eta beste aplikazio batzuek bertako Apple-ren softwarean egindako aldaketak kentzen ditu; gero sinkronizatu berriro zure musika. Ondoren instalatu RockWheel.",
    "windows": "Bere firmwarearen partizioa instalatzaileak segurtasunez aldatu ezin duen moduan antolatuta dago; beraz, ez da ezer aldatu. iPod-a iTunes-en edo Apple Devices-en leheneratzeak berriro antolatzen du. Horrek iPod-a ezabatzen du eta beste aplikazio batzuek bertako Apple-ren softwarean egindako aldaketak kentzen ditu; gero sinkronizatu berriro zure musika. Ondoren instalatu RockWheel.",
    "linux": "Haren firmware-partizioa instalatzaileak segurtasunez aldatu ezin duen moduan dago antolatuta, beraz ez da ezer aldatu. iPoda Mac bateko Finder-en edo PC bateko iTunes-en leheneratzeak berriro antolatzen du. Horrek iPoda ezabatzen du eta beste aplikazio batzuek Apple-ren softwarean egindako aldaketak kentzen ditu; jarri musika berriro gero. Ondoren instalatu RockWheel."
   }
  },
  "cut_short": {
   "head": "Azken instalazioa eten egin zen",
   "text": {
    "mac": "Instalazio horrek aldatu zuenaren kopia hondatuta dago edo falta da ordenagailu honetan; beraz, RockWheel-ek ezin du amaitu edo desegin. iPod-aren firmwarea erdi aldatuta egon daiteke: leheneratu iPod-a Finder-en (hautatu eta egin klik Leheneratu iPod-a aukeran; horrek ezabatu egiten du), eta gero instalatu RockWheel.",
    "windows": "Instalazio horrek aldatu zuenaren kopia hondatuta dago edo falta da ordenagailu honetan; beraz, RockWheel-ek ezin du amaitu edo desegin. iPod-aren firmwarea erdi aldatuta egon daiteke: leheneratu iPod-a iTunes-en edo Apple Devices-en (horrek ezabatu egiten du), eta gero instalatu RockWheel.",
    "linux": "Instalazio horrek aldatutakoaren ordenagailu honetako kopia hondatuta dago edo falta da, beraz RockWheel-ek ezin du amaitu edo desegin. iPodaren firmwarea erdizka aldatuta egon daiteke: leheneratu iPoda Mac bateko Finder-en edo PC bateko iTunes-en (horrek ezabatu egiten du), eta gero instalatu RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel-ek ezin izan du babeskopiarik gorde",
   "text": "Aldatzen duenaren kopia bat gordetzen du lehenik ordenagailu honetan, eta ezin izan du. Ez da ezer aldatu."
  },
  "backup_room": {
   "head": "Ez dago babeskopiarako lekurik ordenagailu honetan",
   "text": "iPod-a aldatu aurretik, RockWheel-ek aldatzen duenaren kopia bat gordetzen du ordenagailu honetan, eta horretarako {short_mb} MB libre behar ditu. Askatu leku pixka bat eta sakatu Jarraitu. Ez da ezer aldatu."
  },
  "unmount": {
   "head": "iPoda erabiltzen ari dira",
   "text": "{by, select, none {Itxi iPodean irekita dagoen edozein leiho eta sakatu Jarraitu. Ez da ezer aldatu.} other {{by} iPoda erabiltzen ari da. Itxi eta sakatu Jarraitu. Ez da ezer aldatu.}}"
  },
  "rolled_back": {
   "head": "Ezin izan da iPoda prestatu",
   "text": "Idatzitakoa ez zen berdin irakurtzen; beraz, RockWheel-ek iPoda lehen zegoen bezala utzi du. Konektatu berriro eta sakatu Jarraitu berriro saiatzeko."
  },
  "restore_failed": {
   "head": "iPoda erdi prestatuta geratu da",
   "text": "RockWheel-ek aldatutakoa gorde du ordenagailu honetan. Konektatu berriro iPoda eta sakatu Jarraitu: lehenik aldaketa amaitu edo desegingo du. Bitartean iPodak abiarazten ez badu, disko modua dabil oraindik: eutsi erdiko botoiari eta Play-ri sakatuta berrabiarazten ari den bitartean."
  },
  "backup_copy": {
   "head": "RockWheel-ek ezin izan du bere babeskopia gorde",
   "text": "iPodaren babeskopia ezin izan da aplikazioaren karpetara kopiatu; beraz, txostenak dioen tokian geratu da. Kopiatu txostena arazo bat jakinarazteko."
  },
  "fda_refused": {
   "head": "macOS-ek iPodaren diskoa ukatzen jarraitzen du",
   "text": "Diskorako sarbide osoa aktibatuta dago, eta hala ere macOS-ek ez dio utzi RockWheel-i iPodaren diskora iristen. Kopiatu txostena arazo bat jakinarazteko. Ez da ezer aldatu."
  },
  "prepare_failed": {
   "head": "Ezin izan da iPoda prestatu",
   "text": "Ez da ezer aldatu iPodean. Xehetasunek esaten dute zergatik; sakatu Jarraitu berriro saiatzeko, eta kopiatu txostena berriro gertatzen bada."
  },
  "check_unknown": {
   "head": "Ezin izan da iPodaren diskoa irakurri",
   "text": "Konektatu berriro iPoda eta sakatu Jarraitu. Ez da ezer aldatu."
  },
  "check_failed": {
   "head": "Ezin izan da iPoda egiaztatu",
   "text": "Konektatu berriro iPoda eta sakatu Jarraitu. Ez da ezer aldatu."
  },
  "ipod_changed": {
   "head": "iPoda aldatu da",
   "text": "Konektatu hasieran zenuen iPoda bakarrik, eta saiatu berriro."
  },
  "write": {
   "head": "Kopia gelditu da",
   "text": "Konektatu berriro iPoda eta sakatu Jarraitu: eguneratzeak hemendik jarraituko du. Ordura arte iPodak aurreko bertsioa abiarazten du."
  },
  "full": {
   "head": "iPoda beteta dago",
   "text": "Askatu toki pixka bat eta sakatu Jarraitu. Ordura arte iPodak aurreko bertsioa abiarazten du."
  },
  "read": {
   "head": "Ezin izan da kopia berriro irakurri",
   "text": "Konektatu berriro iPoda eta sakatu Jarraitu berriro egiaztatzeko."
  },
  "remount": {
   "head": "Ezin izan da kopia egiaztatu",
   "text": "{by, select, none {Itxi iPodean irekita dagoen Finder-en edozein leiho eta sakatu Jarraitu.} other {{by} iPoda erabiltzen ari da. Itxi eta sakatu Jarraitu.}}",
   "lost": "iPodaren musika-bolumena ez da berriro muntatu RockWheel-ek egiaztapenerako desmuntatu ondoren. Konektatu berriro iPoda eta sakatu Jarraitu kopia berriro egiaztatzeko.",
   "otherDisk": "iPodaren bolumena RockWheel-ek iPod hau dela berretsi ezin duen disko batean itzuli da, beraz ez da ezer irakurri bertatik. Konektatu hasieran zenuen iPoda bakarrik, eta sakatu Jarraitu.",
   "busy": "iPodaren bolumenak erabiltzen jarraitu du, eta ezin izan da desmuntatu egiaztapenerako; macOS-ek ez du esan zerk erabiltzen zuen. Itxi iPoda erabil dezakeen edozein aplikazio eta sakatu Jarraitu."
  },
  "mismatch": {
   "head": "Kopia ez dator bat, bi aldiz",
   "text": "Fitxategi bat desberdin irakurri da berriro idatzi ondoren. Baliteke iPodak disko-arazo bat izatea: kopiatu txostena arazo bat jakinarazteko, eta gero sakatu Jarraitu beste behin saiatzeko."
  },
  "generic": {
   "head": "Zerbait gaizki joan da",
   "text": "Kopiatu txostena arazo bat jakinarazteko."
  },
  "afterErase": "iPod-a ezabatuta dago eta orain Windows formatua du; Apple-ren softwarea oraindik abiarazten da bertan. Sakatu Jarraitu RockWheel instalatzeko. Instalatuta dagoenean, sinkronizatu iPod-a Finder-ekin musika berreskuratzeko.",
  "erasedNote": "iPod-a ezabatuta dago jada eta Windows formatua du: RockWheel instalatuta dagoenean, sinkronizatu Finder-ekin musika berreskuratzeko.",
  "nothingChanged": "Ez da ezer aldatu.",
  "cancelledHead": "Pasahitzaren leihoa bertan behera utzi da",
  "classic_erase_failed": {
   "head": "Ezin izan da iPoda ezabatu",
   "text": "Formatu berriak ez du funtzionatu: iPoda lehen bezala dago, zure musikarekin. Konektatu berriro eta saiatu berriz."
  },
  "classic_unfinished": {
   "head": "iPodaren Windows formaturako aldaketa ez zen amaitu",
   "text": "iPoda ezabatuta dago. Konektatu berriro Apple-ren disko moduan eta ireki RockWheel: iPoda beste behin formateatuko du. Ez formateatu Windows-en."
  },
  "classic_damaged": {
   "head": "Ezin izan da iPodaren diskoa lehen bezala utzi",
   "text": "iPoda ezabatuta dago. Leheneratu Finder-en edo iTunes-en: horrek berriro formateatzen du, eta sinkronizazio batek musika itzuliko dizu. Kopiatu txostena issue baterako."
  },
  "classic_not_seen": {
   "head": "Ordenagailuak ez du ikusi iPodaren formatu berria",
   "text": "iPoda ezabatuta eta Windows-erako formateatuta dago. Deskonektatu, konektatu berriro Apple-ren disko moduan eta ireki RockWheel: hortik instalatuko du."
  },
  "remove_failed": {
   "head": "Ezin izan da RockWheel kendu",
   "text": "Ez da ezer aldatu. Xehetasunek esaten dute zergatik."
  },
  "remove_damaged": {
   "head": "Baliteke iPodaren firmware-partizioa hondatuta egotea",
   "text": "Idatzitakoa ez da berdin irakurri, eta aurreko edukia ezin izan da berriro jarri. Leheneratu iPoda Finder-en edo iTunes-en: horrek ezabatu egiten du, eta sinkronizazio batek musika itzuliko dizu. Kopiatu txostena issue baterako."
  },
  "remove_nothing": {
   "head": "Ez dago RockWheel-en abio-kargatzailerik iPod honetan",
   "text": "Apple-ren softwarea abiarazten du jada. Ez da ezer aldatu."
  }
 },
 "stopped": {
  "head": "Geldituta",
  "text": "Eguneratzea ez da amaitu. Amaitu arte, iPodak aurreko bertsioa abiarazten du. Aplikazioak hurrengoan amaitzea eskainiko dizu.",
  "textEarly": "Ez da ezer aldatu iPodean."
 },
 "copyReport": "Kopiatu txostena",
 "copied": "Kopiatuta",
 "continueButton": "Jarraitu",
 "finishButton": "Amaitu eguneratzea",
 "back": "Atzera",
 "details": "Xehetasunak",
 "fda": {
  "head": "Utzi RockWheel-i iPodaren diskora iristen",
  "text": "macOS-ek ez dio utzi RockWheel-i iPodaren diskoa irakurtzen edo prestatzen, ezta zure pasahitzarekin ere. Diskorako sarbide osoa behar du behin:",
  "steps": [
   "Ireki Sistemaren ezarpenak › Pribatutasuna eta segurtasuna › Diskorako sarbide osoa.",
   "Aktibatu RockWheel. Zerrendan ez badago, gehitu + botoiarekin: Aplikazioak karpetan dago.",
   "macOS-ek RockWheel-etik irteteko eskatzen badu, onartu, eta ireki berriro.",
   "Sakatu Saiatu berriro."
  ],
  "open": "Ireki ezarpenak",
  "again": "Saiatu berriro",
  "note": "RockWheel-ek iPodaren diskorako bakarrik erabiltzen du. Gero sarbidea desaktiba dezakezu berriro."
 },
 "options": {
  "head": "Aukerak",
  "games": {
   "title": "Joko gehigarriak",
   "text": "Rockbox-en zortzi joko Gehigarriak › Jokuak atalean, eguneratze bakoitzarekin eguneratuta.",
   "always": "{games} beti daude.",
   "pendingOn": "Joko gehigarriak instalatzean edo eguneratzean gehitzen dira.",
   "pendingOff": "Joko gehigarriak instalatzean edo eguneratzean kentzen dira.",
   "pendingAdd": "{n, plural, one {{games} jokoa instalatzean edo eguneratzean gehitzen da.} other {{games} instalatzean edo eguneratzean gehitzen dira.}}",
   "pendingDrop": "{n, plural, one {{games} jokoa instalatzean edo eguneratzean kentzen da.} other {{games} instalatzean edo eguneratzean kentzen dira.}}",
   "noIpod": "Konektatu iPoda aukeratzeko.",
   "noGames": "Azken bertsioak ez du joko gehigarririk iPod honetarako.",
   "names": {
    "2048": "2048",
    "bubbles": "Bubbles",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Adreiluak",
    "solitaire": "Solitarioa",
    "jewels": "Bitxiak",
    "minesweeper": "Mina-bilatzailea",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Zerrenden karpetak",
   "text": {
    "mac": "Finder-ek ez ditu zerrenden karpetak sinkronizatzen iPod honekin. Ekarri itzazu Music aplikaziotik, eta hurrengo sinkronizazioaren ondoren agertuko dira.",
    "windows": "iTunes-ek ez ditu zerrenden karpetak sinkronizatzen iPod honekin. Ekarri itzazu iTunes-etik, eta hurrengo sinkronizazioaren ondoren agertuko dira."
   },
   "more": {
    "mac": "Karpetak aldatzen dituzunean, ekarri berriro. Karpeten izenak eta haietan dauden zerrendak bakarrik doaz iPodera.",
    "windows": "Karpetak aldatzen dituzunean, ekarri berriro. Karpeten izenak eta haietan dauden zerrendak bakarrik doaz iPodera."
   },
   "hint": {
    "mac": "macOS-ek behin galdetzen du RockWheel-ek zure zerrendak Music aplikazioan irakur ditzakeen.",
    "windows": "Apple-ren webguneko iTunes behar da: Microsoft Store-koa ezin da irakurri."
   },
   "go": {
    "mac": "Ekarri Music aplikaziotik",
    "windows": "Ekarri iTunes-etik"
   },
   "reading": {
    "mac": "Zure zerrendak irakurtzen Music aplikazioan…",
    "windows": "Zure zerrendak irakurtzen iTunes-en…"
   },
   "done": "{folders, plural, one {Karpeta # iPodera eraman da, {playlists, plural, one {zerrenda #} other {# zerrenda}} barnean dituela. Hurrengo sinkronizazioaren ondoren agertuko da.} other {# karpeta iPodera eraman dira, {playlists, plural, one {zerrenda #} other {# zerrenda}} barnean dituztela. Hurrengo sinkronizazioaren ondoren agertuko dira.}}",
   "none": {
    "mac": "Music aplikazioak ez du zerrenden karpetarik; beraz, ez da ezer idatzi: iPodak dituen karpetak gordetzen ditu. Music ireki berria bada, itxaron liburutegia kargatu arte, eta saiatu berriro.",
    "windows": "iTunes-ek ez du zerrenden karpetarik; beraz, ez da ezer idatzi: iPodak dituen karpetak gordetzen ditu. iTunes ireki berria bada, itxaron liburutegia kargatu arte, eta saiatu berriro."
   },
   "needsRockWheel": "Instalatu RockWheel lehenik, karpetak iPodeko bere karpetara doazelako.",
   "openAutomation": "Ireki ezarpenak",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel-ek ez du Music irakurtzeko baimenik. Sistemaren ezarpenak › Pribatutasuna eta segurtasuna › Automatizazioa atalean, aktibatu Music RockWheel-en azpian, eta saiatu berriro. Ez da ezer idatzi.",
     "windows": "iTunes-ek ukatu egin du. Ez da ezer idatzi."
    },
    "no_answer": {
     "mac": "Music aplikazioak ez du erantzun. Ireki Music, itxi erakusten duen edozein leiho, eta saiatu berriro. Ez da ezer idatzi.",
     "windows": "iTunes-ek ez du erantzun. Ireki iTunes, itxi erakusten duen edozein leiho, eta saiatu berriro. Ez da ezer idatzi."
    },
    "no_itunes": "Ezin izan da iTunes-ekin konektatu. Instalatu iTunes Apple-ren webgunetik (Microsoft Store-koa ezin da irakurri), ireki behin, eta saiatu berriro. Ez da ezer idatzi.",
    "unreadable": {
     "mac": "Ezin izan da Music aplikazioaren erantzuna irakurri. Ez da ezer idatzi.",
     "windows": "Ezin izan da iTunes-en erantzuna irakurri. Ez da ezer idatzi."
    },
    "failed": {
     "mac": "Music aplikazioko zerrendak irakurtzeak huts egin du. Ez da ezer idatzi.",
     "windows": "iTunes-eko zerrendak irakurtzeak huts egin du. Ez da ezer idatzi."
    },
    "no_rockwheel": "Instalatu RockWheel lehenik: karpetak iPodeko bere karpetara doaz. Ez da ezer idatzi.",
    "no_ipod": "Konektatu iPoda, eta saiatu berriro. Ez da ezer idatzi.",
    "more_than_one": "iPod bat baino gehiago dago konektatuta. Utzi bat bakarrik, eta saiatu berriro. Ez da ezer idatzi.",
    "mac_formatted": "iPod honek Windows formatua (FAT32) behar du lehenik. Ez da ezer idatzi.",
    "no_volume": "iPodaren musika-bolumena ez dago. Itxaron une bat, eta saiatu berriro. Ez da ezer idatzi.",
    "ipod_changed": "iPoda aldatu da zerrendak irakurtzen ziren bitartean. Konektatu berriro, eta saiatu berriro. Ez da ezer idatzi.",
    "write": "Ezin izan dira karpetak iPodean idatzi. Konektatu berriro, eta ekarri berriro.",
    "generic": "Zerbait gaizki joan da. Ez da ezer idatzi."
   }
  },
  "covers": {
   "title": "Azalak",
   "line": {
    "awaitingSync": "Azalak ez dira oraindik sinkronizatu. Sinkronizatu iPoda.",
    "waiting": "{n, plural, one {# azal ez da oraindik sinkronizatu. Sinkronizatu berriro.} other {# azal ez dira oraindik sinkronizatu. Sinkronizatu berriro.}}",
    "cantShow": "{n, plural, one {# azal ezin da iPodean erakutsi. Egin klik beheko botoian iPodak erakuts dezakeen kopia bat egiteko.} other {# azal ezin dira iPodean erakutsi. Egin klik beheko botoian iPodak erakuts ditzakeen kopiak egiteko.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# abestik ez du azalik Music aplikazioan. Gehitu azala Music aplikazioan eta sinkronizatu.} other {# abestik ez dute azalik Music aplikazioan. Gehitu azala Music aplikazioan eta sinkronizatu.}}",
     "windows": "{n, plural, one {# abestik ez du azalik iTunes-en. Gehitu azala iTunes-en eta sinkronizatu.} other {# abestik ez dute azalik iTunes-en. Gehitu azala iTunes-en eta sinkronizatu.}}",
     "linux": "{n, plural, one {# abestik ez du azalik sinkronizatzeko erabiltzen duzun aplikazioan. Gehitu azala bertan eta sinkronizatu.} other {# abestik ez dute azalik sinkronizatzeko erabiltzen duzun aplikazioan. Gehitu azala bertan eta sinkronizatu.}}"
    },
    "blurry": "Azal batzuk lausoak dira menu nagusian. Aukeratu «Berregin sinkronizatutako azalak» iPodean, eta gero sinkronizatu.",
    "allFine": "Azal guztiak iPodean daude."
   },
   "go": "Egin eskuz gehitutako abestien azalak",
   "goCount": "{n, plural, one {Egin eskuz gehitutako # abestiren azalak} other {Egin eskuz gehitutako # abestiren azalak}}",
   "synced": "Sinkronizatutako abestiek ordenagailutik jasotzen dituzte azalak.",
   "allSynced": "iPod honetako abesti guztiak sinkronizatuta daude. Haien azalak ordenagailutik datoz."
  },
  "extcovers": {
   "hint": "Irudiak abestietatik bertatik ateratzen dira, edo ondoko cover.jpg edo folder.jpg fitxategietatik.",
   "stop": "Gelditu",
   "stopping": "Gelditzen…",
   "reading": "iPodeko abestiak irakurtzen…",
   "readingCount": "iPodeko abestiak irakurtzen… {done}/{total}",
   "making": "Azalak egiten… {done}/{total}",
   "writing": "Azalak iPodean idazten…",
   "done": "{n, plural, one {# azal joan da iPodera.} other {# azal joan dira iPodera.}}",
   "leftOut": "{n, plural, one {# ez da sartu. iPodak berak egingo du, ahal badu.} other {# ez dira sartu. iPodak berak egingo ditu ahal dituenak.}}",
   "clashing": "{n, plural, one {# irudi iPodak egiteko utzi da: beste baten antzera hasi eta amaitzen da, eta iPodak nahastu egingo lituzke.} other {# irudi iPodak egiteko utzi dira: bakoitza beste baten antzera hasi eta amaitzen da, eta iPodak nahastu egingo lituzke.}}",
   "undecodable": "{n, plural, one {Ezin izan da # irudi irakurri.} other {Ezin izan dira # irudi irakurri.}}",
   "eject": "Egotzi, eta azalak agertuko dira bere liburutegia eguneratu ondoren.",
   "noPictures": "Eskuz gehitutako abestietako batek ere ez du irudirik, ez barruan ez ondoan.",
   "allKnown": "iPodak badauzka jada eskuz gehitutako abesti guztien azalak.",
   "knownRest": "Gainerakoak iPodak badauzka jada.",
   "unreadable": "Ezin izan dira abesti hauen irudiak irakurri. Ez da ezer idatzi.",
   "noRoom": "Ez dago lekurik iPodean azalentzat. Egin lekua, eta saiatu berriro. Ez da ezer idatzi.",
   "stopped": "Gelditu da. Ez da ezer idatzi.",
   "needsRockWheel": "Instalatu RockWheel lehenik, azalak iPodeko bere karpetara doazelako.",
   "errors": {
    "older": "Eguneratu RockWheel lehenik: iPod honetako bertsioak ez ditu ordenagailuko azalak hartzen. Ez da ezer idatzi.",
    "read": "Ezin izan dira iPodeko abestiak irakurri. Konektatu berriro, eta saiatu berriro. Ez da ezer idatzi.",
    "not_allowed": "macOS-k ez dio RockWheel-i iPoda irakurtzen uzten: baimendu Sistemaren ezarpenak › Pribatutasuna eta segurtasuna › Fitxategiak eta karpetak › RockWheel › Bolumen aldagarriak atalean. Ez da ezer idatzi.",
    "not_allowed_old": "macOS-k ez dio RockWheel-i iPoda irakurtzen uzten: baimendu Sistemaren hobespenak › Segurtasuna eta pribatutasuna › Pribatutasuna › Fitxategiak eta karpetak › RockWheel › Bolumen aldagarriak atalean. Ez da ezer idatzi.",
    "write": "Ezin izan dira azalak iPodean idatzi. Konektatu berriro, eta saiatu berriro."
   }
  },
  "damaged": {
   "title": "Fitxategi kaltetuak",
   "none": "iPodak ez du kaltetutako fitxategirik antzeman.",
   "songs": "{n, plural, one {# abesti kaltetuta dago.} other {# abesti kaltetuta daude.}}",
   "albums": "{n, plural, one {# albumen azalak kaltetuta daude.} other {# albumen azalak kaltetuta daude.}}",
   "both": "{songs, plural, one {# abesti} other {# abesti}} eta {albums, plural, one {# albumen azalak} other {# albumen azalak}} kaltetuta daude.",
   "pictures": "{n, plural, one {iPodak ezin du # irudi irakurri.} other {iPodak ezin ditu # irudi irakurri.}}",
   "review": "Berrikusi…",
   "under": {
    "mac": "RockWheel-ek iPodak konektatzen duzun bakoitzean idazten dituen erregistroetan aurkitzen ditu fitxategi kaltetuak. Zerrenda Mac honetan geratzen da.",
    "windows": "RockWheel-ek iPodak konektatzen duzun bakoitzean idazten dituen erregistroetan aurkitzen ditu fitxategi kaltetuak. Zerrenda PC honetan geratzen da.",
    "linux": "RockWheel-ek iPodak konektatzen duzun bakoitzean idazten dituen erregistroetan aurkitzen ditu fitxategi kaltetuak. Zerrenda ordenagailu honetan geratzen da."
   }
  },
  "language": {
   "title": "Hizkuntza",
   "automatic": "Automatikoa: {language}"
  }
 },
 "logs": {
  "head": "Bidali iPodaren erregistroak",
  "sub": "RockWheel-ek iPodeko fitxategi hauek zip bakar batean jartzen ditu Deskargak karpetan. Zip-a zuk zeuk bidaltzen duzu, posta elektronikoz edo GitHub-en.",
  "what": {
   "health": "erroreak, bateria, loa eta prozesadorearen abiadurak",
   "crash": "hutsegiteak eta blokeoak",
   "accessory": "iPodaren eta auto, oinarri edo urruneko kontrol baten arteko mezuak",
   "drive": "diskoaren modeloa eta ezaugarriak, serie-zenbakirik gabe",
   "older": "{name} fitxategiko sarrera zaharragoak"
  },
  "tooBig": "1 MB baino gehiago, kanpoan utzita",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "{size} inguru",
  "hide": "Utzi kanpoan abestien izenak eta bideak",
  "named": "{n, plural, =0 {Ez dago abesti, album edo fitxategi baten izena duen lerrorik.} one {# lerrok abesti, album edo fitxategi baten izena du. Izenaren ordez <song 1>, <album 1> edo antzekoa egongo da.} other {# lerrok abesti, album edo fitxategien izenak dituzte. Izenen ordez <song 1>, <album 1> eta abar egongo dira.}}",
  "car": "iPodaren eta autoaren arteko mezuetako izenak ere kanpoan uzten dira.",
  "githubHides": "GitHub-erako abestien izenak eta bideak beti uzten dira kanpoan.",
  "note": "Zer gertatu da? (aukerakoa)",
  "notePublic": "GitHub-en zure oharra publikoa da. Issue-aren izenburu eta testu bihurtzen da.",
  "placeholder": "Adibidez: iPoda blokeatu egin zen Cover Flow ireki nuenean.",
  "preview": "Erakutsi zer bidaltzen den",
  "legend": "Nabarmendutako hitzak izenen ordez daude. Gainerakoa iPodak idatzi zuen bezala dago.",
  "legendRaw": "Hau iPodak idatzi zuen bezala dago.",
  "ways": "Mezu elektronikoa RockWheel-en egileari bakarrik iristen zaio. GitHub-eko issue bat eta bertako erregistroak edonork irakur ditzake.",
  "cancel": "Utzi",
  "github": "Ireki issue bat GitHub-en",
  "email": "Sortu mezu elektronikoa",
  "done": "Eginda",
  "reading": "iPodeko erregistroak irakurtzen…",
  "busy": "Itxaron RockWheel-ek iPodarekin amaitu arte, eta saiatu berriro.",
  "readFailed": "Ezin izan dira iPodeko erregistroak irakurri. Konektatu berriro, eta saiatu berriro.",
  "none": "iPod honek ez du erregistrorik oraindik.",
  "saveFailed": "Ezin izan da zip-a Deskargak karpetan gorde.",
  "saved": "{hidden, select, yes {{zip} Deskargak karpetan dago, abestien izenik eta biderik gabe.} other {{zip} Deskargak karpetan dago, erregistroak iPodak idatzi zituen bezala.}}",
  "mail": {
   "head": "Zure mezu elektronikoa prest dago",
   "composed": {
    "mac": "Mail-ek mezu berri bat du RockWheel-en egilearentzat, zip-arekin eta zure oharrarekin. Begiratu mezua, eta egin klik Bidali botoian Mail-en.",
    "windows": "Zure posta-programak mezu berri bat du RockWheel-en egilearentzat, zip-arekin eta zure oharrarekin. Begiratu mezua, eta bidali."
   },
   "composedNote": "Zure posta-programak mezu berri bat du RockWheel-en egilearentzat, zure oharrarekin. Begiratu mezua, eta bidali.",
   "ifMissing": "Zip-a mezuan ez badago, arrastatu Deskargak karpetatik mezura.",
   "dragIn": "Arrastatu zip-a mezura Deskargak karpetatik.",
   "anyAccount": "Zip-a edozein posta-kontutatik ere bidal dezakezu {address} helbidera.",
   "noApp": "Ez da posta-programarik ireki. Bidali zip-a edozein posta-kontutatik {address} helbidera."
  },
  "issue": {
   "head": "Amaitu issue-a GitHub-en",
   "opened": "Issue berri bat irekita dago arakatzailean. Zure oharra, iPodaren modeloa eta bi bertsioak beteta daude jada.",
   "noBrowser": "Arakatzailea ez da ireki. Sortu issue bat {address} helbidean, eta arrastatu zip-a haren testura.",
   "steps": [
    "Hasi saioa GitHub-en eskatzen badu.",
    "Arrastatu zip-a Deskargak karpetatik issue-aren testura.",
    "Egin klik Create botoian."
   ],
   "publicHead": "Issue-a publikoa da.",
   "public": "Edonork irakur ditzake hura eta erregistroak, eta horregatik GitHub-erako abestien izenak eta bideak beti uzten dira kanpoan."
  }
 },
 "report": {
  "head": "iPodeko fitxategi kaltetuak",
  "sub": "{since, select, none {Fitxategi bat konpontzen duzunean, zerrenda honetatik aterako da iPodak liburutegia hurrengoz eguneratu ondoren.} other {iPodak {since} geroztik aurkitu ditu. Fitxategi bat konpontzen duzunean, zerrenda honetatik aterako da iPodak liburutegia hurrengoz eguneratu ondoren.}}",
  "synced": "Sinkronizatua",
  "syncedSongs": "{n, plural, one {# abesti sinkronizatu} other {# abesti sinkronizatu}}",
  "how": "{how, select, before {gelditu egin zen soinurik egin aurretik} after {gelditu egin zen jotzen hasi ondoren} other {ezin izan ziren haren etiketak irakurri}}",
  "now": "{now, select, gone {geroztik ezabatua} other {geroztik ordeztua}}",
  "picture": "{p, select, folder {karpetaren irudia} other {abestiaren barruko irudia}}",
  "frozeFile": "{size} {format} fitxategi bat",
  "songs": "{n, plural, one {# abesti} other {# abesti}}",
  "songsNamed": "{n, plural, one {# abesti izenez} other {# abesti izenez}}",
  "allOf": "{n, plural, one {karpetako abesti bakarra} other {karpetako # abesti guztiak}}",
  "ofIts": "{n}, karpetako {total, plural, one {# abestitik} other {# abestietatik}}",
  "more": {
   "songs": "{n, plural, one {Erakutsi beste # abesti} other {Erakutsi beste # abesti}}",
   "files": "{n, plural, one {Erakutsi beste # fitxategi} other {Erakutsi beste # fitxategi}}",
   "albums": "{n, plural, one {Erakutsi beste # album} other {Erakutsi beste # album}}",
   "pictures": "{n, plural, one {Erakutsi beste # irudi} other {Erakutsi beste # irudi}}"
  },
  "named": {
   "plays": "{n, plural, one {iPodak abesti gutxi batzuk bakarrik izendatzen ditu aldi bakoitzean, eta beraz huts egindako beste # erreprodukzio batek ez du izenik.} other {iPodak abesti gutxi batzuk bakarrik izendatzen ditu aldi bakoitzean, eta beraz huts egindako beste # erreprodukziok ez dute izenik.}}",
   "albums": "{total, plural, one {iPodak # albumetik {n} izendatu ditu. Berregite batek konpontzen du.} other {iPodak # albumetatik lehenengo {n} izendatu ditu. Berregite batek guztiak konpontzen ditu.}}",
   "some": "{total, plural, one {iPodak # guztietatik {n} izendatu ditu. Aldi bakoitzean gutxi batzuk bakarrik izendatzen ditu. Konpondu hauek eta egotzi iPoda. Liburutegia eguneratu ondoren, konektatu berriro hurrengoak ikusteko.} other {iPodak # guztietatik {n} izendatu ditu. Aldi bakoitzean gutxi batzuk bakarrik izendatzen ditu. Konpondu hauek eta egotzi iPoda. Liburutegia eguneratu ondoren, konektatu berriro hurrengoak ikusteko.}}",
   "list": "{total, plural, one {iPodaren zerrendak # guztietatik {n} izendatzen ditu. Hauek konpontzen dituzunean, liburutegiaren hurrengo eguneratzeak gainerakoak erakutsiko ditu.} other {iPodaren zerrendak # guztietatik {n} izendatzen ditu. Hauek konpontzen dituzunean, liburutegiaren hurrengo eguneratzeak gainerakoak erakutsiko ditu.}}"
  },
  "groups": {
   "left_out": {
    "title": "Liburutegitik kanpo geratu diren abestiak",
    "text": "{n, plural, one {iPodak ezin ditu haren etiketak irakurri, eta beraz ez du Musika atalean erakusten. iPodera sinkronizatu gabe kopiatu zen.} other {iPodak ezin ditu haien etiketak irakurri, eta beraz ez ditu Musika atalean erakusten. iPodera sinkronizatu gabe kopiatu ziren.}}",
    "advice": "Jarri kopia on bat haren lekuan, edo ezabatu fitxategia. iPodak berriro irakurriko du liburutegiaren hurrengo eguneratzean."
   },
   "not_played": {
    "title": "Jo ez diren abestiak",
    "text": "{n, plural, one {iPodak ezin izan zuen jo, fitxategiko errore bat zela eta.} other {iPodak ezin izan zituen jo, fitxategietako erroreak zirela eta.}}",
    "advice": {
     "mac": "{has, select, synced {Jo abestia Music aplikazioan Mac honetan. Han ere jotzen ez bada, abestia bera dago kaltetuta, eta beraz ordeztu Music aplikazioan eta sinkronizatu. Jotzen bada, bidali iPodaren erregistroak.} sideloaded {Jarri kopia on bat haren lekuan, edo ezabatu fitxategia.} other {Jo abesti sinkronizatu bat Music aplikazioan Mac honetan. Han ere jotzen ez bada, abestia bera dago kaltetuta, eta beraz ordeztu Music aplikazioan eta sinkronizatu. Jotzen bada, bidali iPodaren erregistroak. Eskuz gehitutako fitxategi bat ordeztu kopia on batekin, edo ezabatu.}}",
     "windows": "{has, select, synced {Jo abestia iTunes-en PC honetan. Han ere jotzen ez bada, abestia bera dago kaltetuta, eta beraz ordeztu iTunes-en eta sinkronizatu. Jotzen bada, bidali iPodaren erregistroak.} sideloaded {Jarri kopia on bat haren lekuan, edo ezabatu fitxategia.} other {Jo abesti sinkronizatu bat iTunes-en PC honetan. Han ere jotzen ez bada, abestia bera dago kaltetuta, eta beraz ordeztu iTunes-en eta sinkronizatu. Jotzen bada, bidali iPodaren erregistroak. Eskuz gehitutako fitxategi bat ordeztu kopia on batekin, edo ezabatu.}}",
     "linux": "{has, select, synced {Jo abestia sinkronizatzeko erabiltzen duzun aplikazioan. Han ere jotzen ez bada, abestia bera dago kaltetuta, eta beraz ordeztu han eta sinkronizatu. Jotzen bada, bidali iPodaren erregistroak.} sideloaded {Jarri kopia on bat haren lekuan, edo ezabatu fitxategia.} other {Jo abesti sinkronizatu bat sinkronizatzeko erabiltzen duzun aplikazioan. Han ere jotzen ez bada, abestia bera dago kaltetuta, eta beraz ordeztu han eta sinkronizatu. Jotzen bada, bidali iPodaren erregistroak. Eskuz gehitutako fitxategi bat ordeztu kopia on batekin, edo ezabatu.}}"
    }
   },
   "froze": {
    "title": "iPoda blokeatu zuten fitxategiak",
    "text": "{n, plural, one {iPoda blokeatu edo berrabiarazi egin zen fitxategi honen etiketak irakurtzen ari zela. Orain liburutegitik kanpo uzten du, fitxategia aldatu arte.} other {iPoda blokeatu edo berrabiarazi egin zen fitxategi hauen etiketak irakurtzen ari zela. Orain liburutegitik kanpo uzten ditu, aldatu arte.}}",
    "advice": "Jarri kopia on bat haren lekuan, edo ezabatu fitxategia."
   },
   "noise": {
    "title": "Azal sinkronizatu kaltetuak dituzten albumak",
    "text": "{n, plural, one {Album honetarako iPodera sinkronizatutako azal batzuk kaltetuta daude. iPodak azal baten beste kopia on bat erakusten du baldin badu, eta bestela ez du azalik erakusten.} other {Album hauetarako iPodera sinkronizatutako azal batzuk kaltetuta daude. iPodak azal baten beste kopia on bat erakusten du baldin badu, eta bestela ez du azalik erakusten.}}",
    "advice": "Aukeratu «Berregin sinkronizatutako azalak» iPodean, eta gero sinkronizatu. Sinkronizazio horrek azal guztiak berriro kopiatzen ditu, eta denbora pixka bat behar dezake."
   },
   "cant_show": {
    "title": "iPodak erakutsi ezin dituen azalak",
    "text": "{n, plural, one {Eskuz gehitutako abesti honen irudia PNG edo JPEG progresiboa da, eta iPodak ezin ditu horiek erakutsi.} other {Eskuz gehitutako abesti hauen irudiak PNG edo JPEG progresiboak dira, eta iPodak ezin ditu horiek erakutsi.}}",
    "advice": "RockWheel-ek iPodak erakuts ditzakeen kopiak egin ditzake."
   },
   "pictures": {
    "title": "iPodak irakurri ezin dituen irudiak",
    "text": "{n, plural, one {Eskuz gehitutako abesti baten irudi hau kaltetuta dago, edo iPodak irakurtzen ez duen formatu batean dago.} other {Eskuz gehitutako abestien irudi hauek kaltetuta daude, edo iPodak irakurtzen ez duen formatu batean daude.}}",
    "advice": "Ireki irudia irudi-editore batean, eta gorde berriro JPEG gisa."
   }
  },
  "unplugged": "{n, plural, one {iPoda behin deskonektatu zen egotzi gabe, ordenagailuak bertan idatzi ondoren. Egotzi deskonektatu aurretik, oraindik idazten ari den fitxategi bat kaltetu daitekeelako.} other {iPoda # aldiz deskonektatu zen egotzi gabe, ordenagailuak bertan idatzi ondoren. Egotzi deskonektatu aurretik, oraindik idazten ari den fitxategi bat kaltetu daitekeelako.}}",
  "limits": "Zerrenda honetan iPodak antzemandakoa bakarrik dago. MP3 batek jotzen jarraitzen du zati kaltetu baten ondoren, eta iPodak beste abesti kaltetuak jotzen dituenean bakarrik aurkitzen ditu."
 },
 "lastfm": {
  "send": "Bidali nire erreprodukzioak Last.fm-ra",
  "text": {
   "mac": "RockWheel duen iPod bat konektatzean, hark erreproduzitutako abestiak zure Last.fm kontura doaz. Hau aktibatuta dagoen bitartean, RockWheel-ek ikono bat izaten du menu-barran.",
   "windows": "RockWheel duen iPod bat konektatzean, hark erreproduzitutako abestiak zure Last.fm kontura doaz. Hau aktibatuta dagoen bitartean, RockWheel-ek ikono bat izaten du jakinarazpen-eremuan."
  },
  "signingIn": "Baimendu RockWheel Last.fm-ren orrian, nabigatzailean, eta itzuli hona.",
  "openPage": "Ireki orria berriro",
  "cancel": "Utzi",
  "signInFailed": "Ezin izan da saioa hasi: {error}",
  "failed": "Ezin izan da bidali: {error}",
  "loginFailed": "Ezin izan da aldatu saioa hastean abiaraztea: {error}",
  "moveFirst": "Eraman RockWheel Aplikazioak karpetara lehenik: Last.fm laguntzailea saioa hastean RockWheel dagoen tokitik abiarazten da.",
  "move": "Eraman Aplikazioak karpetara",
  "moveFailed": "Ezin izan da RockWheel eraman: {error}",
  "moveDenied": "macOS-k ez dio RockWheel-i utzi Aplikazioak karpetako kopia aldatzen. Arrastatu zuk zeuk RockWheel hara, edo baimendu Sistemaren ezarpenak › Pribatutasuna eta segurtasuna › Aplikazioen kudeaketa atalean, eta saiatu berriro.",
  "moveNotYours": "Aplikazioak karpetako RockWheel-en kopia beste erabiltzaile batena edo macOS-ena da, eta honek ezin du ordeztu. Arrastatu zuk zeuk RockWheel hara: Finder-ek pasahitza eskatuko dizu.",
  "logKept": "Ezin izan da iPod-aren erregistroa hustu, beraz bere erreprodukzioak berriro egiaztatuko dira hurrengoan; ez da ezer bitan bidaliko.",
  "signedIn": "Saioa hasita: {name}",
  "signOut": "Amaitu Last.fm-ko saioa",
  "atLogin": "Abiarazi saioa hastean",
  "notify": "Jakinarazi bidalketa bakoitzaren ondoren",
  "notifyOff": "RockWheel Last.fm-en jakinarazpenak desaktibatuta daude Sistemaren ezarpenetan",
  "notifyOffOld": "RockWheel Last.fm-en jakinarazpenak desaktibatuta daude Sistemaren hobespenetan",
  "notifyOpen": "Ireki jakinarazpenen ezarpenak",
  "notifyOpenOld": "Ireki jakinarazpenen hobespenak",
  "stopped": "Bidalketa geldituta dago: ez da ezer bidaltzen hemen abiarazi arte edo saioa berriro hasi arte.",
  "start": "Abiarazi",
  "signInAgain": "Hasi saioa berriro",
  "waitingPlays": "{n, plural, one {Erreprodukzio # hurrengo bidalketaren zain dago.} other {# erreprodukzio hurrengo bidalketaren zain daude.}}",
  "tooOld": "{n, plural, one {Erreprodukzio # bi aste baino zaharragoa zen, eta Last.fm-k ez du onartzen.} other {# erreprodukzio bi aste baino zaharragoak ziren, eta Last.fm-k ez ditu onartzen.}}",
  "ahead": "{n, plural, one {Erreprodukzio baten data ordenagailu honen erlojua baino egun bat baino gehiago aurrerago dago: iPod-aren erlojua okerra zen seguruenik.} other {# erreprodukzioren data ordenagailu honen erlojua baino egun bat baino gehiago aurrerago dago: iPod-aren erlojua okerra zen seguruenik.}}",
  "review": "Berrikusi…",
  "aheadSheet": {
   "head": "Etorkizuneko datadun erreprodukzioak",
   "text": "Ordenagailu honen erlojuak {now} ({zone}) dio. iPod-ak erreprodukzio hauek egun bat baino gehiago geroago erregistratu zituen, beraz Last.fm-k ez lituzke onartuko: iPod-aren erregistroan zain daude.",
   "logged": "Erregistratua",
   "song": "Abestia",
   "setAside": "Utzi alde batera",
   "keep": "Itxaron",
   "note": "Alde batera utzitakoak ez dira bidaltzen, eta kopia bat geratzen da ordenagailu honetan. Ondoren, doitu iPod-aren erlojua.",
   "needsIpod": "Konektatu iPod-a alde batera uzteko."
  },
  "agent": {
   "waiting": "iPod baten zain",
   "sending": "Erreprodukzioak Last.fm-ra bidaltzen…",
   "sent": "{n, plural, one {Erreprodukzio # bidalia, {when}} other {# erreprodukzio bidaliak, {when}}}",
   "nothing": "Ez dago ezer berririk bidaltzeko, {when}",
   "allSent": "Ez dago erreprodukzio berririk: dena bidalita dago (egiaztatua: {when})",
   "when": "{day, select, today {gaur, {time}} yesterday {atzo, {time}} other {{date}, {time}}}",
   "notSignedIn": "Hasi saioa Last.fm-n RockWheel-en",
   "signInAgain": "Last.fm-k saioa berriro hasteko eskatzen du",
   "network": "Ezin izan da Last.fm-ra iritsi: geroago saiatuko da",
   "dailyLimit": "Last.fm-ren eguneko muga gainditu da: gainerakoa bihar",
   "noApi": "Bertsio honek ezin du Last.fm-ra bidali",
   "failed": "Ezin izan da bidali: ikusi RockWheel",
   "sendNow": "Bidali orain",
   "open": "Ireki RockWheel…",
   "atLogin": "Abiarazi saioa hastean",
   "quit": "Irten",
   "notifySent": "{n, plural, one {Erreprodukzio # bidali da Last.fm-ra} other {# erreprodukzio bidali dira Last.fm-ra}}",
   "notifySignIn": "Last.fm-k saioa berriro hasteko eskatzen du: ireki RockWheel",
   "notifyAllSent": "Ez dago erreprodukzio berririk: dena bidalita dago Last.fm-ra",
   "busy": "RockWheel iPod-arekin lanean ari da: saiatu berriro minutu batean",
   "noIpod": "Ez dago RockWheel duen iPod-ik konektatuta",
   "unreadable": "Ezin izan da iPod-aren erregistroa irakurri: saiatu berriro une batean",
   "notAllowed": "macOS-k ez dio RockWheel Last.fm-i iPoda irakurtzen uzten: baimendu Sistemaren ezarpenak › Pribatutasuna eta segurtasuna › Fitxategiak eta karpetak › RockWheel Last.fm › Bolumen aldagarriak atalean",
   "notAllowedOld": "macOS-k ez dio RockWheel Last.fm-i iPoda irakurtzen uzten: baimendu Sistemaren hobespenak › Segurtasuna eta pribatutasuna › Pribatutasuna › Fitxategiak eta karpetak › RockWheel Last.fm › Bolumen aldagarriak atalean"
  }
 },
 "listenbrainz": {
  "send": "Bidali nire erreprodukzioak ListenBrainz-ra",
  "text": {
   "mac": "RockWheel duen iPod bat konektatzean, hark erreproduzitutako abestiak zure ListenBrainz kontura doaz. Hau aktibatuta dagoen bitartean, RockWheel-ek ikono bat izaten du menu-barran.",
   "windows": "RockWheel duen iPod bat konektatzean, hark erreproduzitutako abestiak zure ListenBrainz kontura doaz. Hau aktibatuta dagoen bitartean, RockWheel-ek ikono bat izaten du jakinarazpen-eremuan.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Egiaztatzen…",
  "cancel": "Utzi",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Ezin izan da saioa hasi: {error}",
  "failed": "Ezin izan da bidali: {error}",
  "signedIn": "Saioa hasita: {name}",
  "signedInAt": "Saioa hasita: {name} ({by})",
  "signOut": "Amaitu ListenBrainz-ko saioa",
  "sendNow": "Bidali orain",
  "sending": "Erreprodukzioak ListenBrainz-ra bidaltzen…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "RockWheel aplikazioaren {version} bertsioa atera da",
  "button": "Eguneratu",
  "downloading": "Eguneratzea deskargatzen… % {pct}",
  "installing": "Eguneratzea instalatzen…",
  "failed": "Eguneratzea ez da instalatu. RockWheel lehen bezala dago.",
  "busy": "Amaitu abian dagoena, eta gero sakatu Eguneratu.",
  "moveFirst": "Eraman RockWheel Aplikazioak karpetara lehenik: orain dagoen tokitik ezin du bere burua eguneratu."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Aplikazioaren bertsioa: {version}",
  "line": "{version} · {system}",
  "licence": "Software librea: partekatu eta alda dezakezu GNU Lizentzia Publiko Orokorraren 3. bertsioaren edo ondorengo baten arabera. Haren iturburu-kodea GPLren 2. bertsioaren edo ondorengo baten pean dago; aplikazioa Tauri-ren leiho-liburutegiarekin eraikitzen da, Apache 2.0 Lizentziaren pean dagoena; beraz, aplikazioa osotasunean 3. bertsioaren edo ondorengo baten pean dago.",
  "network": "Irekitzean, GitHub-i galdetzen dio zein den RockWheel-en azken bertsioa eta aplikazio honen bertsio berriena. Bertsio horren fitxategiak bakarrik deskargatzen ditu, eta aplikazioaren bertsio berri bat Eguneratu aukeratzen duzunean. RockWheel-ek berak ez du ezer bidaltzen zuri, ordenagailu honi edo zure iPodari buruz. «Bidali erregistroak» aukeratzen duzunean, iPodaren erregistroak zip gisa gordetzen ditu Deskargak karpetan, eta mezu elektroniko bat edo GitHub-eko issue bat irekitzen du zure oharrarekin, iPodaren modeloarekin, iPodeko RockWheel-en eta aplikazio honen bertsioekin eta ordenagailu honen sistema eragilearekin. Zuk zeuk bidaltzen duzu. «Bidali nire erreprodukzioak Last.fm-ra» aktibatuta dagoenean, zure iPod-ak erreproduzitutako abestiak zure Last.fm kontura doaz.",
  "close": "Itxi"
 },
 "system": {
  "prompt_check": "RockWheel-ek zure iPodaren diskoa irakurri nahi du, zein firmware abiarazten duen ikusteko.",
  "prompt_install": "RockWheel-ek zure iPodaren diskoa egiaztatu eta RockWheel abiarazteko prestatu nahi du.",
  "prompt_prepare": "RockWheel-ek zure iPodaren diskoa RockWheel abiarazteko prestatu nahi du.",
  "prompt_convert": "RockWheel-ek zure iPod-aren diskoa ezabatu, Windows-erako formateatu eta RockWheel abiarazteko prestatu nahi du.",
  "prompt_admin_read": "RockWheel-ek zure iPodaren diskoa zuzenean irakurri nahi du.",
  "prompt_admin_prepare": "RockWheel-ek zure iPodaren diskoa RockWheel abiarazteko prestatu nahi du.",
  "prompt_admin_convert": "RockWheel-ek zure iPod-aren diskoa ezabatu eta Windows-erako formateatu nahi du.",
  "picker_title": "Aukeratu RockWheel bertsio baten karpeta, edo rockbox.zip duen konpilazio-karpeta bat",
  "aside_title": ".rockbox karpetaren izena aldatu?",
  "aside_text": "iPod honetako .rockbox karpeta ez da RockWheelena. .rockbox-old- eta gaurko data izango ditu izentzat, eta iPodean geratuko da. Haren ezarpenak eta datu-basea ez dira RockWheelera pasatuko.",
  "aside_rename": "Aldatu izena eta instalatu",
  "aside_cancel": "Utzi",
  "plist_apple_events": "RockWheel-ek zure zerrenden karpetak Music aplikaziotik irakurtzen ditu, zure iPodean erakusteko.",
  "plist_removable_volumes": "RockWheel-ek irakurtzen du bere firmwarearen zein bertsio dagoen zure iPodean.",
  "menu_about": "RockWheel-i buruz",
  "menu_services": "Zerbitzuak",
  "menu_hide": "Ezkutatu RockWheel",
  "menu_hide_others": "Ezkutatu besteak",
  "menu_show_all": "Erakutsi guztiak",
  "menu_quit": "Irten RockWheel-etik",
  "menu_file": "Fitxategia",
  "menu_close_window": "Itxi leihoa",
  "menu_edit": "Editatu",
  "menu_undo": "Desegin",
  "menu_redo": "Berregin",
  "menu_cut": "Ebaki",
  "menu_copy": "Kopiatu",
  "menu_paste": "Itsatsi",
  "menu_select_all": "Hautatu dena",
  "menu_view": "Ikusi",
  "menu_fullscreen": "Sartu pantaila osoan",
  "menu_window": "Leihoa",
  "menu_minimize": "Minimizatu",
  "menu_zoom": "Zooma",
  "menu_help": "Laguntza",
  "menu_send_logs": "Bidali iPodaren erregistroak…",
  "prompt_remove": "RockWheel-ek bere abio-kargatzailea zure iPodaren diskotik kendu nahi du."
 },
 "eject": {
  "button": "Egotzi iPoda",
  "label": "Egotzi iPoda",
  "ejecting": {
   "mac": "Egozten…",
   "windows": "Segurtasunez kentzen…"
  },
  "head": {
   "mac": "iPoda egotzi da",
   "windows": "iPoda segurtasunez kendu da"
  },
  "text": "Orain deskonekta dezakezu. RockWheel-ek bere liburutegia eguneratzen du abiaraztean, aurrerapen-barrak dirauen bitartean.",
  "textPlain": "Orain deskonekta dezakezu.",
  "busy": {
   "mac": "{pid, select, none {{by} iPoda erabiltzen ari da; beraz, ez da egotzi. Itxi, edo itxaron une bat, eta saiatu berriro.} other {{by} (PID {pid}) iPoda erabiltzen ari da; beraz, ez da egotzi. Itxi, edo itxaron une bat, eta saiatu berriro.}}",
   "windows": "{pid, select, none {{by} iPoda erabiltzen ari da; beraz, ez da segurtasunez kendu. Itxi, edo itxaron une bat, eta saiatu berriro.} other {{by} (PID {pid}) iPoda erabiltzen ari da; beraz, ez da segurtasunez kendu. Itxi, edo itxaron une bat, eta saiatu berriro.}}"
  },
  "busyUnknown": {
   "mac": "Zerbait iPoda erabiltzen ari da; beraz, ez da egotzi. Itxi bertan irekita dagoen edozein leiho, itxaron une bat eta saiatu berriro.",
   "windows": "Zerbait iPoda erabiltzen ari da; beraz, ez da segurtasunez kendu. Itxi bertan irekita dagoen edozein leiho, itxaron une bat eta saiatu berriro."
  },
  "failed": {
   "mac": "Ezin izan da iPoda egotzi: {error}",
   "windows": "Ezin izan da iPoda segurtasunez kendu: {error}"
  }
 },
 "digitGroup": "1.234 12.345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel-ek Windows formatua (FAT32) behar du. Aldaketak iPod-eko guztia ezabatzen du; RockWheel instalatuta dagoenean, iTunes-ekin sinkronizatzeak musika itzuliko dizu.",
  "linux": "RockWheel-ek Windows formatua (FAT32) behar du. Aldaketak iPod-eko guztia ezabatzen du; RockWheel instalatuta dagoenean, Mac batean Finder-ekin edo PC batean iTunes-ekin sinkronizatzeak musika itzuliko dizu."
 },
 "misplacedHead": "iPod honen musika-bolumena ez dago iPod classic-ek behar duen lekuan",
 "misplacedText": "RockWheel Apple-k bolumena jartzen duen lekutik bakarrik abiarazten da. Hor berriro formateatzeak iPod-eko guztia ezabatzen du.",
 "diskModeHead": "Abiarazi lehenik iPoda Apple-ren disko moduan",
 "diskModeText": "Itzali iPoda (eutsi Play sakatuta). Piztu eta eutsi berehala erdiko botoia eta Play sakatuta disko moduaren pantaila agertu arte. Gero konektatu.",
 "unfinishedHead": "iPodaren Windows formaturako aldaketa ez zen amaitu",
 "unfinishedText": "RockWheel-ek berriro egin dezake; iPoda ezabatzen du. Ez formateatu Windows-en.",
 "versionAsk": {
  "head": "RockWheel-ek ezin izan du irakurri iPod honek Apple-ren zer software duen",
  "text": "iPodean, ireki Aukerak › Honi buruz. Bertsioa lerroak {needs} esan behar du.",
  "yes": "{needs} dio"
 },
 "bootloaderReplace": "RockWheel-en abio-kargatzaileak Rockbox-ena ordezten du: isilik abiarazten da, eta Hold-ek Apple-ren softwarea abiarazten du.",
 "bootloaderReplaceLater": "Rockbox-en abio-kargatzailea, iPodak badu, bertan geratzen da fitxategiak kopiatu ondoren Berrinstalatu abio-kargatzailea… aukeratu arte. RockWheel-ena isilik abiarazten da, eta Hold-ek Apple-ren softwarea abiarazten du.",
 "reinstall": {
  "button": "Berrinstalatu abio-kargatzailea…"
 },
 "remove": {
  "button": "Kendu RockWheel…",
  "head": "RockWheel iPod honetatik kendu?",
  "text": {
   "mac": "iPodak Apple-ren softwarea abiaraziko du berriro. Musika geratzen da. RockWheel-en karpeta ere bai: ezabatu Finder-en nahi baduzu.",
   "windows": "iPodak Apple-ren softwarea abiaraziko du berriro. Musika geratzen da. RockWheel-en karpeta ere bai: ezabatu Fitxategi-arakatzailean nahi baduzu.",
   "linux": "iPodak Apple-ren softwarea abiaraziko du berriro. Musika geratzen da. RockWheel-en karpeta ere bai: ezabatu zure fitxategi-kudeatzailean nahi baduzu."
  },
  "go": "Kendu",
  "done": "RockWheel kendu da",
  "doneText": "Hemendik aurrera iPodak Apple-ren softwarea abiarazten du. Musika bertan dago oraindik."
 },
 "dfu": {
  "head": "Jarri iPoda bere eguneratze moduan",
  "why": "RockWheel-en abio-kargatzailea iPodaren memoria propiora doa, Apple-ren softwarearen ondoan.",
  "whyRemove": "RockWheel-en abio-kargatzailea iPodaren memoria propiotik ateratzen da, eta Apple-ren softwarea lehen bezala abiarazten da.",
  "steps": [
   "Utzi iPoda konektatuta.",
   "Aktibatu Hold etengailua, eta desaktibatu.",
   "Eutsi Menu eta erdiko botoiari sakatuta. 6 segundo inguru igarotakoan iPoda berrabiarazten da.",
   "Jarraitu sakatzen beste 8 segundo inguru, pantaila beltz geratu arte. Gero askatu."
  ],
  "waiting": "iPodaren zain eguneratze moduan…",
  "release": "Askatu botoiak.",
  "sending": "RockWheel-en abio-kargatzailea bidaltzen",
  "sendingRemove": "RockWheel-en abio-kargatzailea kentzen",
  "listen": "Bip labur eta zorrotz bat entzungo duzu, gero bi bip, baxua eta zorrotza, eta iPoda berrabiaraziko da.",
  "restarting": "iPoda berrabiarazten ari da",
  "done": "RockWheel-en abio-kargatzailea instalatuta dago",
  "linuxAsk": "Sistemak pasahitza eskatuko dizu behin, RockWheel-ek iPodaren eguneratze modua erabil dezan ordenagailu hau berrabiarazi arte.",
  "refused": "iPodak ez du abio-kargatzailea onartu, eta lehen bezala abiarazten da. Tonu baxu bat entzun duzu, ala bi?",
  "oneTone": "Tonu bat",
  "twoTones": "Bi tonu",
  "refusedOne": "Ez da ezer aldatu. Eutsi Menu eta erdiko botoiari sakatuta iPoda berrabiarazi arte, eta saiatu berriro.",
  "refusedTwo": "Ez dago lekurik iPodaren memorian. Bidali erregistroak; ez da ezer aldatu.",
  "outcomes": {
   "taken_over": {
    "mac": "Zure Mac-ek hartu du iPoda lehenik. iPod bat eguneratze moduan sartu eta une batera, macOS-ek Apple-ren leheneratzea kargatzen dio, eta orduan RockWheel-ek ezin du erabili. Ez da ezer aldatu. Eutsi Menu eta erdiko botoiari sakatuta iPoda berrabiarazi arte, eta saiatu berriro.",
    "windows": "Zure PC-k hartu du iPoda lehenik. iPod bat eguneratze moduan sartu eta une batera, Windows-ek Apple-ren leheneratzea kargatzen dio, eta orduan RockWheel-ek ezin du erabili. Ez da ezer aldatu. Eutsi Menu eta erdiko botoiari sakatuta iPoda berrabiarazi arte, eta saiatu berriro."
   },
   "not_sent": "Abio-kargatzailea ez da iPodera iritsi. Ez da ezer aldatu. Eutsi Menu eta erdiko botoiari sakatuta iPoda berrabiarazi arte, eta saiatu berriro.",
   "damaged": "Baliteke iPodaren abio-memoria hondatuta egotea. Leheneratu Finder-en edo iTunes-en: horrek ezabatu egiten du. Musika sinkronizazio batekin itzuliko da.",
   "no_return": "iPoda ez da itzuli. Pantailak RockWheel erakusten badu, abio-kargatzailea instalatuta dago: aukeratu Sinkronizatu bertan, edo jarri Aukerak › Konexioak › USB Sinkronizatu aukeran.",
   "no_device": "iPoda ez da agertu eguneratze moduan. Egin urratsak berriro.",
   "driver_missing": "Windows-ek ez du iPodaren eguneratze moduko kontrolatzailerik. Instalatu iTunes Apple-ren webgunetik, eta saiatu berriro.",
   "permission": "RockWheel-i ez zaio utzi iPodaren eguneratze modua erabiltzen.",
   "several_devices": "Gailu bat baino gehiago dago eguneratze moduan. Utzi iPod hau bakarrik konektatuta, eta saiatu berriro.",
   "other_ipod": "Beste iPod bat zegoen konektatuta, eta ez da ezer bidali. Utzi iPod hau bakarrik konektatuta, eta saiatu berriro.",
   "wrong_image": "Fitxategi hauen abio-kargatzailea ez da RockWheel honek bidaltzen duenetako bat. Ez da ezer aldatu."
  }
 }
});
