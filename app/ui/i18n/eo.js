// RockWheel's window in eo: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("eo", {
 "checkButton": "Kontroli iPod-on",
 "checking": "Kontrolante…",
 "fromFolder": "Instali el dosierujo…",
 "footChecks": "Serĉas novajn versiojn, kiam ĝi malfermiĝas",
 "about": "Pri",
 "sendLogs": "Sendi protokolojn…",
 "showIn": {
  "mac": "Montri en Finder",
  "windows": "Montri en Dosieresplorilo",
  "linux": "Montri en dosierujo"
 },
 "download": "Elŝuto de {mb} MB",
 "searching": "Serĉante vian iPod-on…",
 "connectHead": "Konektu vian iPod-on",
 "connectText": {
  "mac": "Konektu ĝin per ĝia kablo. Kun la originala mikroprogramo ĝi aperu en Finder; se ne, unue ŝaltu ĝian uzon kiel disko en Finder.",
  "windows": "Konektu ĝin per ĝia kablo. Kun la originala mikroprogramo ĝi aperu en la Dosieresplorilo; se ne, unue ŝaltu por ĝi «Ebligi uzon kiel disko» en iTunes.",
  "linux": "Konektu ĝin per ĝia kablo. Kun la originala mikroprogramo ĝi devus aperi en via dosieradministrilo; se ne, unue ŝaltu ĝian uzon kiel disko en Finder ĉe Mac aŭ en iTunes ĉe komputilo."
 },
 "moreHead": "Pli ol unu iPod estas konektita",
 "moreText": "{n, plural, one {# iPod estas konektita. Lasu nur tiun, sur kiun vi instalos.} other {# iPod-oj estas konektitaj. Lasu nur tiun, sur kiun vi instalos.}}",
 "macHead": {
  "mac": "Ĉi tiu iPod estas formatita por Mac",
  "windows": "Ĉi tiu iPod ne estas formatita por Windows"
 },
 "macText": {
  "mac": "RockWheel bezonas la formaton de Windows (FAT32). La ŝanĝo forviŝas ĉion en la iPod; kiam RockWheel estos instalita, sinkronigo kun Finder redonos vian muzikon.",
  "windows": "RockWheel bezonas la formaton de Windows (FAT32). Restarigu la iPod-on en iTunes ĉe ĉi tiu komputilo: tio formatas ĝin kiel FAT32 kaj viŝas ĝin. Unue sinkronigu ĝin, poste instalu RockWheel.",
  "linux": "RockWheel bezonas la Windows-formaton (FAT32), kaj ĉe Linux ĉi tiu aplikaĵo ankoraŭ ne povas ŝanĝi la formaton. Restarigu la iPod-on en iTunes ĉe Windows-komputilo (tio formatas ĝin kiel FAT32 kaj viŝas ĝin), aŭ ŝanĝu la formaton per RockWheel ĉe Mac. Poste instalu RockWheel."
 },
 "eraseHint": "Nenio estas forviŝita, ĝis vi tajpos ERASE en la sekva ekrano.",
 "erase": {
  "head": "Ĉu forviŝi ĉi tiun iPod por RockWheel?",
  "text": "{name, select, none {Ŝanĝi la iPod al la formato de Windows (FAT32) forviŝas ĉion en ĝi: muzikon, fotojn, podkastojn kaj ĉiujn dosierojn, kiujn vi tenas en ĝi.} other {Ŝanĝi „{name}“ al la formato de Windows (FAT32) forviŝas ĉion en ĝi: muzikon, fotojn, podkastojn kaj ĉiujn dosierojn, kiujn vi tenas en ĝi.}}",
  "steps": {
   "mac": [
    "Unue sinkronigu ĝin kun Finder: nur tiel ludoj kaj taksoj ekde la lasta sinkronigo atingas vian Mac.",
    "Kiam RockWheel estos instalita, sinkronigu ĝin denove: via muziko revenas el la Mac. Fotoj kaj dosieroj, kiuj estas nur en la iPod, ne revenas."
   ],
   "windows": [
    "Unue sinkronigu ĝin kun iTunes: ludoj kaj taksoj ekde la lasta sinkronigo atingas vian komputilon nur tiel.",
    "Kiam RockWheel estos instalita, sinkronigu ĝin denove: via muziko revenas el via komputilo. Fotoj kaj dosieroj, kiuj estas nur en la iPod, ne revenas."
   ],
   "linux": [
    "Unue sinkronigu ĝin kun Finder aŭ iTunes, ĉe la komputilo, kun kiu ĝi sinkroniĝas: ludoj kaj taksoj ekde la lasta sinkronigo atingas tiun komputilon nur tiel.",
    "Kiam RockWheel estos instalita, sinkronigu ĝin tie denove: via muziko revenas. Fotoj kaj dosieroj, kiuj estas nur en la iPod, ne revenas."
   ]
  },
  "stays": "{model, select, photo {La programaro de Apple restas en la iPod photo, apud RockWheel.} classic {La programaro de Apple restas en la iPod classic, apud RockWheel.} other {La programaro de Apple restas en la iPod Video, apud RockWheel.}}",
  "label": "Tajpu ERASE por konfirmi",
  "note": {
   "mac": "macOS petas vian pasvorton antaŭ ol io ajn estas forviŝita. Tenu la iPod konektita, ĝis RockWheel diros, ke ĝi finis.",
   "windows": "Windows petas vian permeson antaŭ ol io ajn estas forviŝita. Tenu la iPod konektita, ĝis RockWheel diros, ke ĝi finis.",
   "linux": "La sistemo petas vian pasvorton antaŭ ol io ajn estas forviŝita. Tenu la iPod konektita, ĝis RockWheel diros, ke ĝi finis."
  },
  "cancel": "Nuligi",
  "button": "Forviŝi kaj instali"
 },
 "noVolumeHead": "La muzika volumo de la iPod mankas",
 "noVolumeText": {
  "mac": "La Mac vidas la iPod-on, sed ne surmetis ĝian muzikan volumon. Atendu momenton, aŭ malkonektu ĝin kaj rekonektu. Se ĝi ankoraŭ ne aperas, ekzemple post nefinita forviŝo, restarigu la iPod en Finder: elektu ĝin kaj alklaku Restarigi iPod.",
  "windows": "Windows vidas la iPod-on, sed donis al ĝi neniun diskliteron. Eble ĝi estas formatita por Mac: «Kontroli iPod-on» diros.",
  "linux": "Linux vidas la iPod-on sed ne surmetis ĝian muzikan volumon. Malfermu la iPod-on en via dosieradministrilo, aŭ malkonektu kaj rekonektu ĝin."
 },
 "cantReadText": {
  "mac": "RockWheel ne rajtis legi la iPod-on. Permesu tion en Sistemaj agordoj › Privateco kaj sekureco › Dosieroj kaj dosierujoj › Demeteblaj volumoj.",
  "windows": "RockWheel ne povis legi la diskon de la iPod.",
  "linux": "RockWheel ne povis legi la diskon de la iPod."
 },
 "classicRemountText": {
  "mac": "La muzika volumo de la iPod estas surmetita tiel, ke RockWheel ne povas uzi ĝin. RockWheel resurmetas ĝin, kiam vi komencas.",
  "windows": "La muzika volumo de la iPod estas surmetita tiel, ke RockWheel ne povas uzi ĝin. RockWheel resurmetas ĝin, kiam vi komencas.",
  "linux": "La muzika volumo de la iPod estas surmetita tiel, ke RockWheel ne povas uzi ĝin. RockWheel resurmetas ĝin, kiam vi komencas; Linux eble petos vian pasvorton."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} liberaj}}",
 "gb": "{n} GB",
 "noDevice": "Neniu iPod",
 "onYourIpod": "Sur via iPod",
 "latest": "Plej nova",
 "available": "Havebla",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Nur la originala mikroprogramo",
 "kindDev": "Programista versio",
 "kindUnfinished": "Ĝisdatigo ne finita",
 "kindOther": "Mikroprogramo por alia ludilo ({target})",
 "noRockWheel": "Neniu",
 "versionUnknown": "Nekonata",
 "latestUnknown": "—",
 "latestOffline": "Ne eblis kontroli",
 "latestChecking": "Kontrolante…",
 "noRelease": {
  "offline": "Ĉi tiu komputilo estas senkonekta, do ne eblas elŝuti RockWheel. Kontrolu la retkonekton kaj reprovu.",
  "unreachable": "Ne eblis atingi GitHub, do ne eblas elŝuti RockWheel. Kontrolu la retkonekton kaj reprovu.",
  "answered": "GitHub respondis per eraro (HTTP {status}), do ne eblas elŝuti RockWheel. Reprovu poste."
 },
 "offers": {
  "install": "RockWheel {to} instaleblas. Via muziko restas sur la iPod, kaj ankaŭ la originala mikroprogramo.",
  "rockbox": "Rockbox. Ĝiaj agordoj estus konservitaj en dosierujo nomata .rockbox-old.",
  "update": "Ĝisdatigo {from} → {to} havebla. Viaj agordoj, biblioteko kaj ludnombroj restas kiel ili estas.",
  "up_to_date": "La iPod havas la plej novan eldonon, {version}.",
  "newer": "{version} estas pli nova ol la plej nova eldono, {latest}.",
  "development_build": "Programista versio: neniu eldono estas proponata por ĝi per si mem.",
  "unknown_version": "RockWheel, sed ĝia versio ne legeblas.",
  "no_release": "",
  "not_supported": "Ĉi tiu iPod ne estas subtenata: RockWheel funkcias ĉe iPod Video (5-a kaj 5,5-a generacioj) kaj ĉe iPod photo.",
  "no_build": "La plej nova eldono, {version}, ne havas RockWheel por ĉi tiu iPod.",
  "finish": "La ĝisdatigo al {to} ne finiĝis. Ĝis ĝi finiĝos, la iPod startigas sian antaŭan version."
 },
 "go": {
  "install": "Instali RockWheel {to}",
  "update": "Ĝisdatigi al {to}",
  "reinstall": "Reinstali {version}",
  "finish": "Fini la ĝisdatigon al {to}",
  "erase": "Forviŝi kaj instali RockWheel…",
  "remount": "Resurmeti kaj daŭrigi"
 },
 "passwordNote": {
  "mac": "macOS petas vian pasvorton por legi la diskon de la iPod. «Kontroli iPod-on» skribas nenion.",
  "windows": "Windows petas vian permeson por legi la diskon de la iPod. «Kontroli iPod-on» skribas nenion.",
  "linux": "La sistemo petas vian pasvorton por malfermi la diskon de la iPod. «Kontroli iPod-on» skribas nenion."
 },
 "goNote": {
  "mac": "macOS petas vian pasvorton unu fojon, por kontroli la diskon de la iPod.",
  "windows": "Windows petas vian permeson unu fojon, por kontroli la diskon de la iPod.",
  "linux": "La sistemo petas vian pasvorton por malfermi la diskon de la iPod."
 },
 "cancelledNote": {
  "mac": "Nuligite. Nenio ŝanĝiĝis.",
  "windows": "Nuligite. Nenio ŝanĝiĝis.",
  "linux": "Nuligite. Nenio ŝanĝiĝis. Se vi ankoraŭ ne agordis pasvorton por ĉi tiu konto, kiel ĉe nova Steam Deck, malfermu Konsole kaj tajpu passwd."
 },
 "resultHead": "Rezultoj de la kontrolo",
 "resultRaw": "La plena raporto",
 "cancelled": {
  "mac": "La kontrolo estis nuligita. Nenio estis legita.",
  "windows": "La kontrolo estis nuligita. Nenio estis legita.",
  "linux": "La kontrolo estis nuligita. Nenio estis legita. Se vi ankoraŭ ne agordis pasvorton por ĉi tiu konto, kiel ĉe nova Steam Deck, malfermu Konsole kaj tajpu passwd."
 },
 "failed": "La kontrolo malsukcesis: {error}",
 "rows": {
  "model": "Modelo",
  "format": "Formato",
  "bootloader": "Startŝargilo",
  "partition": "Subdisko de la mikroprogramo",
  "sector": "Grando de sektoro",
  "osos": "Ĉefa bildo de la mikroprogramo",
  "next": "Sekva bildo",
  "gap": "Spaco post la startŝargilo",
  "maxBoot": "Plej granda startŝargilo surloke",
  "method": "Legita per",
  "patcherError": "ipodpatcher",
  "directError": "Rekta legado",
  "refused": "Rifuzita"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Alia iPod (modelo {number})",
 "formatWin": "Windows (FAT32), «winpod»",
 "formatMac": "Mac (HFS+), «macpod»",
 "bootloaderYes": "{name, select, none {Instalita, {n, plural, one {# bajto} other {# bajtoj}}} other {Instalita, {n, plural, one {# bajto} other {# bajtoj}} ({name})}}",
 "bootloaderNo": "Ne instalita",
 "bootloaderUnknown": "Nekonate: la disko ne legeblis",
 "bytes": "{n, plural, one {# bajto} other {# bajtoj}}",
 "osos": "ĉe {offset}, longo {length}, startŝargilo ĉe +{entry}",
 "methods": {
  "authopen": "authopen de macOS",
  "direct": "rekta legado",
  "helper": "la helpilo",
  "classic": "la propraj dosieroj de la iPod"
 },
 "run": {
  "headUpdate": "Ĝisdatigante al {version}",
  "headFinish": "Finante la ĝisdatigon al {version}",
  "headFolder": "Instalante el dosierujo",
  "sub": "Lasu la iPod-on konektita.",
  "files": {
   "now": "Elŝutante {version}",
   "nowFolder": "Kontrolante la dosierojn",
   "done": "Elŝutita kaj kontrolita",
   "doneFolder": "Dosieroj kontrolitaj"
  },
  "ipod": {
   "now": "Kontrolante la iPod-on",
   "nowNote": {
    "mac": "macOS petas vian pasvorton",
    "windows": "Windows petas vian permeson",
    "linux": "La sistemo petas vian pasvorton"
   },
   "done": "iPod kontrolita",
   "doneNote": "{model, select, photo {iPod photo, preta por la ĝisdatigo} classic {iPod classic, preta por la ĝisdatigo} other {iPod Video, preta por la ĝisdatigo}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, preta por RockWheel} classic {iPod classic, preta por RockWheel} other {iPod Video, preta por RockWheel}}"
  },
  "erase": {
   "now": "Forviŝado de la iPod kaj formatado por Windows",
   "nowNote": "Ne malkonektu la iPod",
   "done": "Forviŝita kaj formatita por Windows",
   "checked": "{model, select, photo {iPod photo, formatita por Mac} classic {iPod classic, preta por formatado} other {iPod Video, formatita por Mac}}"
  },
  "prepare": {
   "now": "Preparante la iPod-on por startigi RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows denove petas permeson"
   },
   "done": "iPod preta por startigi RockWheel",
   "doneNote": "Ankaŭ la propra mikroprogramo de la iPod restas"
  },
  "copy": "Kopiante RockWheel {version}",
  "check": "Kontrolante la kopion",
  "eject": {
   "mac": "Elĵetante",
   "windows": "Sekure forigante"
  },
  "filesOf": "{total, plural, one {{done} el # dosiero} other {{done} el # dosieroj}}",
  "mbOf": "{done} el {total} MB",
  "stop": "Haltigi",
  "stopping": "Haltos post ĉi tiu dosiero…"
 },
 "done": {
  "head": "RockWheel {version} estas sur via iPod",
  "ejected": {
   "mac": "La iPod estas elĵetita.",
   "windows": "La iPod estas sekure forigita."
  },
  "next": "Malkonektu la iPod-on. Ĝi mem restartos en {version}.",
  "firstSteps": {
   "mac": [
    "Malkonektu la iPod-on. Se ĝi ne restartas mem, tenu Menu kaj la mezan butonon, ĝis ĝi restartos.",
    "Rekonektu ĝin. Ĝi aperas en Finder kiel iPod: sinkronigu vian muzikon de tie. Ne elektu Restarigi en Finder: tio viŝas la iPod-on kaj forigas RockWheel.",
    "Malkonektu ĝin. La biblioteko ŝargiĝas, dum la progresbreto moviĝas."
   ],
   "windows": [
    "Malkonektu la iPod-on. Se ĝi ne restartas mem, tenu Menu kaj la mezan butonon, ĝis ĝi restartos.",
    "Rekonektu ĝin. Ĝi aperas en iTunes kiel iPod: sinkronigu vian muzikon de tie. Ne elektu Restarigi en iTunes: tio viŝas la iPod-on kaj forigas RockWheel.",
    "Malkonektu ĝin. La biblioteko ŝargiĝas, dum la progresbreto moviĝas."
   ],
   "linux": [
    "Malkonektu la iPod-on. Se ĝi ne restartas mem, tenu Menu kaj la mezan butonon, ĝis ĝi restartos.",
    "Rekonektu ĝin. Sinkronigu vian muzikon per Finder ĉe Mac aŭ iTunes ĉe komputilo, aŭ kopiu kantojn al ĝi en via dosieradministrilo: la iPod aldonas ilin al sia biblioteko. Ne restarigu ĝin: tio viŝas la iPod-on kaj forigas RockWheel.",
    "Malkonektu ĝin. La biblioteko ŝargiĝas, dum la progresbreto moviĝas."
   ]
  },
  "convertedStep": "Rekonektu ĝin. Ĝi aperas en Finder kiel iPod: sinkronigu ĝin tie, kaj via muziko revenas el via Mac. Ne elektu Restarigi en Finder: tio viŝas la iPod-on kaj forigas RockWheel.",
  "firstNote": "{model, select, photo {Por anstataŭe startigi la originalan mikroprogramon, ŝaltu la ŝaltilon Hold dum ĝi startas.} classic {Por anstataŭe startigi la programaron de Apple, ŝaltu la ŝaltilon Hold dum ĝi startas.} other {Por anstataŭe startigi la originalan mikroprogramon, ekzemple por video, ŝaltu la ŝaltilon Hold dum ĝi startas.}}",
  "rewritten": "{n, plural, one {# dosiero estis skribita dufoje: la unua kopio ne relegiĝis same.} other {# dosieroj estis skribitaj dufoje: la unua kopio ne relegiĝis same.}}",
  "gamesMissing": "Ĉi tiuj dosieroj ne havas la kromajn ludojn, do la ludoj restis kiel ili estis.",
  "button": "Farite",
  "classicNote": {
   "mac": "Ne elektu Ĝisdatigi aŭ Restarigi en Finder: ĝisdatigo forigas la ŝargilon de RockWheel, kaj restarigo forviŝas la iPod.",
   "windows": "Ne elektu Ĝisdatigi aŭ Restarigi en iTunes: ĝisdatigo forigas la ŝargilon de RockWheel, kaj restarigo forviŝas la iPod.",
   "linux": "Ne elektu Ĝisdatigi aŭ Restarigi en Finder aŭ iTunes: ĝisdatigo forigas la ŝargilon de RockWheel, kaj restarigo forviŝas la iPod."
  },
  "bootloaderOffered": "La ŝargilo de ĉi tiu iPod eble ankoraŭ ne estas tiu de RockWheel: Reinstali ŝargilon… metas ĝin per la ĝisdatiga reĝimo de la iPod.",
  "bootloaderIfApple": "Malkonektu la iPod-on. Ĝiaj dosieroj estas ĝisdatigitaj. Se ĝi poste startigas la programaron de Apple, Reinstali ŝargilon… metas la ŝargilon de RockWheel.",
  "rockboxBootloaderStays": "Malkonektu la iPod-on. Ĝiaj dosieroj estas ĝisdatigitaj, kaj la ŝargilo de Rockbox, se ĝi estas tie, startigas ilin. Reinstali ŝargilon… anstataŭigas ĝin per tiu de RockWheel, kiu ankaŭ eniras, se anstataŭe startas la programaro de Apple.",
  "descriptionUnread": {
   "mac": "Finder montros ĉi tiun iPod kiel modelon de 120 GB: ĉi-foje RockWheel ne povis legi, kiel la iPod priskribas sin. Por ripari tion, rekonektu ĝin en la diska reĝimo de Apple kaj lanĉu RockWheel.",
   "windows": "iTunes montros ĉi tiun iPod kiel modelon de 120 GB: ĉi-foje RockWheel ne povis legi, kiel la iPod priskribas sin. Por ripari tion, rekonektu ĝin en la diska reĝimo de Apple, lanĉu RockWheel kaj permesu, kiam Windows demandas.",
   "linux": "Finder kaj iTunes montros ĉi tiun iPod kiel modelon de 120 GB: ĉi-foje RockWheel ne povis legi, kiel la iPod priskribas sin. Por ripari tion, rekonektu ĝin en la diska reĝimo de Apple, lanĉu RockWheel kaj donu vian pasvorton, kiam la sistemo petas."
  },
  "descriptionUnsaved": {
   "mac": "Finder montros ĉi tiun iPod kiel modelon de 120 GB: RockWheel ne povis konservi, kiel la iPod priskribas sin.",
   "windows": "iTunes montros ĉi tiun iPod kiel modelon de 120 GB: RockWheel ne povis konservi, kiel la iPod priskribas sin.",
   "linux": "Finder kaj iTunes montros ĉi tiun iPod kiel modelon de 120 GB: RockWheel ne povis konservi, kiel la iPod priskribas sin."
  }
 },
 "errors": {
  "no_room": {
   "head": "La iPod bezonas {short_mb} MB pli da libera spaco",
   "text": {
    "mac": "Liberigu iom da spaco (forigu kelkajn albumojn en Finder) kaj reprovu. Nenio ŝanĝiĝis sur la iPod.",
    "windows": "Liberigu iom da spaco (forigu kelkajn albumojn en iTunes) kaj reprovu. Nenio ŝanĝiĝis sur la iPod.",
    "linux": "Liberigu iom (forigu iom da muziko el la iPod) kaj reprovu. Nenio ŝanĝiĝis en la iPod."
   }
  },
  "download": {
   "head": "Ne eblis elŝuti RockWheel",
   "text": "Kontrolu la retkonekton kaj premu Daŭrigi."
  },
  "damaged": {
   "head": "La elŝutaĵo estas difektita",
   "text": "Ĝiaj kontrolsumoj ne kongruas, do nenio estis kopiita. Reprovu poste."
  },
  "unknown_bootloader": {
   "head": "La startŝargilo ne estas la atendita",
   "text": "La startŝargilo de la eldono ne estas unu, kiun ĉi tiu aplikaĵo konas. Nenio estis kopiita."
  },
  "missing": {
   "head": "Tiu dosierujo ne havas RockWheel por ĉi tiu iPod",
   "text": "Elektu dosierujon de eldono de RockWheel, aŭ konstruan dosierujon kun rockbox.zip en ĝi."
  },
  "no_build": {
   "head": "Ĉi tiu eldono ne havas RockWheel por ĉi tiu iPod",
   "text": "Instalu el dosierujo kun RockWheel por ĉi tiu iPod, aŭ atendu eldonon, kiu havas ĝin. Nenio ŝanĝiĝis."
  },
  "archive": {
   "head": "La dosieroj ne legeblas",
   "text": "La arkivo de la mikroprogramo estas difektita aŭ ne estas RockWheel por ĉi tiu iPod. Nenio estis kopiita."
  },
  "files": {
   "head": "La dosieroj ne legeblas",
   "text": "Kopiu la raporton por cimraporto."
  },
  "no_ipod": {
   "head": "La iPod ne estas konektita",
   "text": "Konektu ĝin kaj premu Daŭrigi."
  },
  "no_volume": {
   "head": "La muzika volumo de la iPod mankas",
   "text": "Atendu momenton, aŭ malkonektu la iPod-on kaj rekonektu ĝin, poste premu Daŭrigi."
  },
  "more_than_one": {
   "head": "Pli ol unu iPod estas konektita",
   "text": "Lasu nur tiun, sur kiun vi instalos."
  },
  "mac_formatted": {
   "head": {
    "mac": "Ĉi tiu iPod estas formatita por Mac",
    "windows": "Ĉi tiu iPod ne estas formatita por Windows"
   },
   "text": {
    "mac": "RockWheel bezonas la formaton de Windows (FAT32). Reiru kaj elektu Forviŝi kaj instali RockWheel… por ŝanĝi ĝin. Nenio estis ŝanĝita.",
    "windows": "RockWheel bezonas la formaton de Windows (FAT32). Restarigu la iPod-on en iTunes ĉe ĉi tiu komputilo: tio formatas ĝin kiel FAT32 kaj viŝas ĝin. Nenio ŝanĝiĝis.",
    "linux": "RockWheel bezonas la Windows-formaton (FAT32), kaj ĉe Linux ĉi tiu aplikaĵo ankoraŭ ne povas ŝanĝi la formaton. Restarigu la iPod-on en iTunes ĉe Windows-komputilo, aŭ ŝanĝu la formaton per RockWheel ĉe Mac. Nenio ŝanĝiĝis."
   }
  },
  "erase_failed": {
   "head": "La iPod ne povis esti forviŝita",
   "text": "La nova formato ne estis skribita: la iPod estas kiel antaŭe, formatita por Mac, kun via muziko. Rekonektu ĝin kaj reprovu."
  },
  "erase_half": {
   "head": "La iPod restis duone forviŝita",
   "text": "Ĝia disko nun havas neniun el la formatoj tutan. Restarigu ĝin en Finder: elektu la iPod kaj alklaku Restarigi iPod, kio redonas al ĝi la programaron de Apple kaj la formaton de Mac. Poste rulu RockWheel denove. Se Finder ne vidas la iPod, unue metu ĝin en diskan reĝimon: tenu Menu kaj Select ĝis ĝi rekomenciĝos, poste Select kaj Play."
  },
  "format_failed": {
   "head": "La iPod ne povis esti formatita",
   "text": "Ĝi estas forviŝita, kaj ĝia nova muzika volumo ne povis esti skribita. Restarigu ĝin en Finder: elektu la iPod kaj alklaku Restarigi iPod. Poste rulu RockWheel denove."
  },
  "erase_not_seen": {
   "head": "La Mac ne vidis la novan formaton de la iPod",
   "text": "La iPod estas forviŝita kaj formatita por Windows, kaj la programaro de Apple ankoraŭ startas en ĝi. Malkonektu ĝin, rekonektu ĝin kaj rulu RockWheel: la instalado daŭras de tie. Kiam RockWheel estos instalita, sinkronigu la iPod kun Finder por rehavi vian muzikon."
  },
  "convert_refused": {
   "head": "RockWheel ne povas ŝanĝi la formaton de ĉi tiu iPod",
   "text": "Ĝia disko ne estas dividita kiel RockWheel atendas por iPod Video, photo aŭ classic, do nenio estis forviŝita. Kopiu la raporton por issue."
  },
  "not_supported": {
   "head": "Ĉi tiu iPod ne estas subtenata",
   "text": "RockWheel funkcias ĉe iPod Video (5-a kaj 5,5-a generacioj), ĉe iPod photo kaj ĉe iPod classic. Nenio ŝanĝiĝis."
  },
  "not_supported_layout": {
   "head": "Ĉi tiu iPod ne estas subtenata",
   "text": {
    "mac": "RockWheel funkcias ĉe iPod Video (5-a kaj 5,5-a generacioj) kaj ĉe iPod photo, kaj la disko de ĉi tiu iPod ne estas aranĝita kiel ilia. Se ĝi estas unu el ili, restarigu ĝin en Finder (tio viŝas ĝin), poste instalu RockWheel. Nenio ŝanĝiĝis.",
    "windows": "RockWheel funkcias ĉe iPod Video (5-a kaj 5,5-a generacioj) kaj ĉe iPod photo, kaj la disko de ĉi tiu iPod ne estas aranĝita kiel ilia. Se ĝi estas unu el ili, restarigu ĝin en iTunes aŭ Apple Devices (tio viŝas ĝin), poste instalu RockWheel. Nenio ŝanĝiĝis.",
    "linux": "RockWheel funkcias ĉe iPod Video (5-a kaj 5,5-a generacioj) kaj iPod photo, kaj la disko de ĉi tiu iPod ne estas aranĝita kiel la ilia. Se ĝi estas unu el ili, restarigu ĝin en Finder ĉe Mac aŭ iTunes ĉe komputilo (tio viŝas ĝin), poste instalu RockWheel. Nenio ŝanĝiĝis."
   }
  },
  "old_firmware": {
   "head": "Ĉi tiu iPod unue bezonas la plej novan programaron de Apple",
   "text": {
    "mac": "Ĝi havas la programaron {has} de Apple, kaj RockWheel bezonas {needs}. Elektu la iPod-on en Finder kaj alklaku Ĝisdatigi, ne Restarigi: ĝisdatigo konservas vian muzikon. Poste rulu RockWheel denove. Nenio ŝanĝiĝis.",
    "windows": "Ĝi havas la programaron {has} de Apple, kaj RockWheel bezonas {needs}. Elektu la iPod-on en iTunes kaj alklaku Ĝisdatigi, ne Restarigi: ĝisdatigo konservas vian muzikon. Poste rulu RockWheel denove. Nenio ŝanĝiĝis.",
    "linux": "Ĝi havas la programaron {has} de Apple, kaj RockWheel bezonas {needs}. Elektu la iPod-on en Finder ĉe Mac aŭ iTunes ĉe komputilo kaj alklaku Ĝisdatigi, ne Restarigi: ĝisdatigo konservas vian muzikon. Poste rulu RockWheel denove. Nenio ŝanĝiĝis."
   },
   "classicWhy": "Ĝisdatigu ĝin antaŭ ol RockWheel venas: posta ĝisdatigo forigas la ŝargilon de RockWheel."
  },
  "unreadable": {
   "head": "La iPod ne legeblas",
   "text": "Rekonektu ĝin kaj premu Daŭrigi."
  },
  "not_allowed": {
   "head": "La pasvorto ne estis akceptita",
   "text": {
    "mac": "La pasvorto de administranto necesas por legi kaj prepari la diskon de la iPod. Nenio ŝanĝiĝis.",
    "windows": "La pasvorto de administranto necesas por legi kaj prepari la diskon de la iPod. Nenio ŝanĝiĝis.",
    "linux": "La pasvorto de administranto necesas por legi kaj prepari la diskon de la iPod. Nenio ŝanĝiĝis. Se vi ankoraŭ ne agordis pasvorton por ĉi tiu konto, kiel ĉe nova Steam Deck, malfermu Konsole kaj tajpu passwd."
   }
  },
  "no_password": {
   "head": "La sistemo ne povis peti vian pasvorton",
   "text": "Malfermi la diskon de la iPod bezonas vian pasvorton. Ĉe Steam Deck unue agordu iun: malfermu Konsole kaj tajpu passwd. Poste reprovu. Nenio ŝanĝiĝis."
  },
  "no_udisks": {
   "head": "RockWheel bezonas udisks2",
   "text": "Ĝi trovas kaj malfermas la iPod-on per udisks2, kiu ne funkcias en ĉi tiu komputilo. Instalu la pakon udisks2 de via sistemo, aŭ instalu RockWheel per la skripto en terminalo."
  },
  "no_bootloader_file": {
   "head": "Ĉi tiuj dosieroj ne povas prepari novan iPod-on",
   "text": "Unua instalo bezonas la startigilon de la eldono por ĉi tiu iPod. Elektu dosierujon de eldono, aŭ instalu la plej novan eldonon. Nenio ŝanĝiĝis."
  },
  "prepare_refused": {
   "head": "La iPod ne prepareblas",
   "text": "Ĝia mikroprogramo ne estas aranĝita kiel atendite. Kopiu la raporton por cimraporto. Nenio ŝanĝiĝis."
  },
  "restore_ipod": {
   "head": "RockWheel ne povas instaliĝi sur la mikroprogramo de ĉi tiu iPod",
   "text": {
    "mac": "Ĝia subdisko de la mikroprogramo estas aranĝita tiel, ke la instalilo ne povas sekure ŝanĝi ĝin, do nenio ŝanĝiĝis. Restarigo de la iPod en Finder aranĝas ĝin denove: elektu ĝin kaj alklaku Restarigi iPod. Tio viŝas la iPod kaj forigas ŝanĝojn, kiujn aliaj aplikaĵoj faris al la programaro de Apple en ĝi; poste denove sinkronigu vian muzikon. Tiam instalu RockWheel.",
    "windows": "Ĝia subdisko de la mikroprogramo estas aranĝita tiel, ke la instalilo ne povas sekure ŝanĝi ĝin, do nenio ŝanĝiĝis. Restarigo de la iPod en iTunes aŭ Apple Devices aranĝas ĝin denove. Tio viŝas la iPod kaj forigas ŝanĝojn, kiujn aliaj aplikaĵoj faris al la programaro de Apple en ĝi; poste denove sinkronigu vian muzikon. Tiam instalu RockWheel.",
    "linux": "Ĝia mikroprograma subdisko estas aranĝita tiel, ke la instalilo ne povas sekure ŝanĝi ĝin, do nenio ŝanĝiĝis. Restarigo de la iPod en Finder ĉe Mac aŭ iTunes ĉe komputilo aranĝas ĝin denove. Tio viŝas la iPod-on kaj forigas ŝanĝojn, kiujn aliaj aplikaĵoj faris al la programaro de Apple en ĝi; poste remetu vian muzikon. Poste instalu RockWheel."
   }
  },
  "cut_short": {
   "head": "La lasta instalado estis interrompita",
   "text": {
    "mac": "La kopio en ĉi tiu komputilo de tio, kion tiu instalado ŝanĝis, estas difektita aŭ mankas, do RockWheel ne povas fini aŭ malfari ĝin. La mikroprogramo de la iPod eble estas duone ŝanĝita: restarigu la iPod en Finder (elektu ĝin kaj alklaku Restarigi iPod; tio viŝas ĝin), poste instalu RockWheel.",
    "windows": "La kopio en ĉi tiu komputilo de tio, kion tiu instalado ŝanĝis, estas difektita aŭ mankas, do RockWheel ne povas fini aŭ malfari ĝin. La mikroprogramo de la iPod eble estas duone ŝanĝita: restarigu la iPod en iTunes aŭ Apple Devices (tio viŝas ĝin), poste instalu RockWheel.",
    "linux": "La kopio en ĉi tiu komputilo de tio, kion tiu instalado ŝanĝis, estas difektita aŭ mankas, do RockWheel povas nek fini nek malfari ĝin. La mikroprogramo de la iPod eble estas duone ŝanĝita: restarigu la iPod-on en Finder ĉe Mac aŭ iTunes ĉe komputilo (tio viŝas ĝin), poste instalu RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel ne povis konservi sekurkopion",
   "text": "Ĝi unue konservas en ĉi tiu komputilo kopion de tio, kion ĝi ŝanĝas, kaj ne povis. Nenio ŝanĝiĝis."
  },
  "backup_room": {
   "head": "Mankas loko por la sekurkopio en ĉi tiu komputilo",
   "text": "Antaŭ ol ŝanĝi la iPod, RockWheel konservas en ĉi tiu komputilo kopion de tio, kion ĝi ŝanĝas, kaj por tio necesas {short_mb} MB da libera spaco. Liberigu iom da spaco kaj premu Daŭrigi. Nenio ŝanĝiĝis."
  },
  "unmount": {
   "head": "La iPod estas uzata",
   "text": "{by, select, none {Fermu ĉiun fenestron sur la iPod kaj premu Daŭrigi. Nenio ŝanĝiĝis.} other {{by} uzas la iPod-on. Ĉesigu ĝin kaj premu Daŭrigi. Nenio ŝanĝiĝis.}}"
  },
  "rolled_back": {
   "head": "Ne eblis prepari la iPod-on",
   "text": "Tio, kio estis skribita, ne relegiĝis same, do RockWheel remetis la iPod-on kiel ĝi estis. Rekonektu ĝin kaj premu Daŭrigi por reprovi."
  },
  "restore_failed": {
   "head": "La iPod restis duone preparita",
   "text": "RockWheel konservis en ĉi tiu komputilo tion, kion ĝi ŝanĝis. Rekonektu la iPod-on kaj premu Daŭrigi: ĝi unue finas aŭ malfaras la ŝanĝon. Se la iPod intertempe ne startas, ĝia diska reĝimo ankoraŭ funkcias: tenu la mezan butonon kaj Play, dum ĝi restartas."
  },
  "backup_copy": {
   "head": "RockWheel ne povis konservi sian sekurkopion",
   "text": "La sekurkopio de la iPod ne povis esti kopiita en la propran dosierujon de la aplikaĵo, do ĝi restis tie, kie la raporto diras. Kopiu la raporton por cimraporto."
  },
  "fda_refused": {
   "head": "macOS ankoraŭ rifuzas la diskon de la iPod",
   "text": "Plena diskaliro estas ŝaltita, kaj macOS ankoraŭ ne lasis RockWheel atingi la diskon de la iPod. Kopiu la raporton por cimraporto. Nenio ŝanĝiĝis."
  },
  "prepare_failed": {
   "head": "Ne eblis prepari la iPod-on",
   "text": "Nenio ŝanĝiĝis sur la iPod. La detaloj diras kial; premu Daŭrigi por reprovi, kaj kopiu la raporton, se tio denove okazos."
  },
  "check_unknown": {
   "head": "La disko de la iPod ne legeblis",
   "text": "Rekonektu la iPod-on kaj premu Daŭrigi. Nenio ŝanĝiĝis."
  },
  "check_failed": {
   "head": "Ne eblis kontroli la iPod-on",
   "text": "Rekonektu la iPod-on kaj premu Daŭrigi. Nenio ŝanĝiĝis."
  },
  "ipod_changed": {
   "head": "La iPod ŝanĝiĝis",
   "text": "Konektu nur la iPod-on, per kiu vi komencis, poste reprovu."
  },
  "write": {
   "head": "La kopiado haltis",
   "text": "Rekonektu la iPod-on kaj premu Daŭrigi: la ĝisdatigo daŭras de ĉi tie. Ĝis tiam la iPod startigas sian antaŭan version."
  },
  "full": {
   "head": "La iPod estas plena",
   "text": "Liberigu iom da spaco kaj premu Daŭrigi. Ĝis tiam la iPod startigas sian antaŭan version."
  },
  "read": {
   "head": "La kopio ne relegeblis",
   "text": "Rekonektu la iPod-on kaj premu Daŭrigi por denove kontroli ĝin."
  },
  "remount": {
   "head": "Ne eblis kontroli la kopion",
   "text": "{by, select, none {Fermu ĉiun fenestron de Finder sur la iPod kaj premu Daŭrigi.} other {{by} uzas la iPod-on. Ĉesigu ĝin kaj premu Daŭrigi.}}",
   "lost": "La muzika volumo de la iPod ne resurmetiĝis post kiam RockWheel demetis ĝin por la kontrolo. Rekonektu la iPod-on kaj premu Daŭrigi por denove kontroli la kopion.",
   "otherDisk": "La volumo de la iPod revenis sur disko, pri kiu RockWheel ne povas konfirmi, ke ĝi estas ĉi tiu iPod, do nenio estis legita el ĝi. Konektu nur la iPod-on, per kiu vi komencis, kaj premu Daŭrigi.",
   "busy": "La volumo de la iPod restis uzata, do ĝi ne povis esti demetita por la kontrolo, kaj macOS ne diris, kio uzis ĝin. Ĉesigu ĉiun aplikaĵon, kiu eble uzas la iPod-on, kaj premu Daŭrigi."
  },
  "mismatch": {
   "head": "La kopio ne kongruis, dufoje",
   "text": "Dosiero relegiĝis alie, post kiam ĝi estis denove skribita. Eble la iPod havas diskan problemon: kopiu la raporton por cimraporto, poste premu Daŭrigi por provi ankoraŭ unu fojon."
  },
  "generic": {
   "head": "Io misfunkciis",
   "text": "Kopiu la raporton por cimraporto."
  },
  "afterErase": "La iPod estas forviŝita kaj nun havas la formaton de Windows; la programaro de Apple ankoraŭ startas en ĝi. Premu Daŭrigi por instali RockWheel. Kiam ĝi estos instalita, sinkronigu la iPod kun Finder por rehavi vian muzikon.",
  "erasedNote": "La iPod jam estas forviŝita kaj havas la formaton de Windows: kiam RockWheel estos instalita, sinkronigu ĝin kun Finder por rehavi vian muzikon.",
  "nothingChanged": "Nenio ŝanĝiĝis.",
  "cancelledHead": "La pasvorta dialogo estis nuligita",
  "classic_erase_failed": {
   "head": "La iPod ne povis esti forviŝita",
   "text": "Ĝia nova formato ne sukcesis: la iPod estas kiel antaŭe, kun via muziko. Rekonektu ĝin kaj reprovu."
  },
  "classic_unfinished": {
   "head": "La ŝanĝo de la iPod al la formato de Windows ne finiĝis",
   "text": "La iPod estas forviŝita. Rekonektu ĝin en la diska reĝimo de Apple kaj lanĉu RockWheel: ĝi formatos la iPod ankoraŭ unufoje. Ne formatu ĝin en Windows."
  },
  "classic_damaged": {
   "head": "La disko de la iPod ne povis esti remetita kiel antaŭe",
   "text": "La iPod estas forviŝita. Restarigu ĝin en Finder aŭ iTunes: tio reformatas ĝin, kaj sinkronigo redonas vian muzikon. Kopiu la raporton por issue."
  },
  "classic_not_seen": {
   "head": "La komputilo ne vidis la novan formaton de la iPod",
   "text": "La iPod estas forviŝita kaj formatita por Windows. Malkonektu ĝin, rekonektu ĝin en la diska reĝimo de Apple kaj lanĉu RockWheel: ĝi instalas de tie."
  },
  "remove_failed": {
   "head": "RockWheel ne povis esti forigita",
   "text": "Nenio ŝanĝiĝis. La detaloj diras kial."
  },
  "remove_damaged": {
   "head": "La mikroprograma subdisko de la iPod eble estas difektita",
   "text": "La skribitaĵo ne relegiĝis same, kaj la malnova enhavo ne povis esti remetita. Restarigu la iPod en Finder aŭ iTunes: tio forviŝas ĝin, kaj sinkronigo redonas vian muzikon. Kopiu la raporton por issue."
  },
  "remove_nothing": {
   "head": "Ne estas ŝargilo de RockWheel en ĉi tiu iPod",
   "text": "Ĝi jam startigas la programaron de Apple. Nenio ŝanĝiĝis."
  }
 },
 "stopped": {
  "head": "Haltigita",
  "text": "La ĝisdatigo ne finiĝis. Ĝis ĝi finiĝos, la iPod startigas sian antaŭan version. La aplikaĵo proponos fini ĝin venontfoje.",
  "textEarly": "Nenio ŝanĝiĝis sur la iPod."
 },
 "copyReport": "Kopii raporton",
 "copied": "Kopiite",
 "continueButton": "Daŭrigi",
 "finishButton": "Fini la ĝisdatigon",
 "back": "Reen",
 "details": "Detaloj",
 "fda": {
  "head": "Lasu RockWheel atingi la diskon de la iPod",
  "text": "macOS ne lasis RockWheel legi aŭ prepari la diskon de la iPod, eĉ kun via pasvorto. Ĝi bezonas plenan diskaliron unu fojon:",
  "steps": [
   "Malfermu Sistemaj agordoj › Privateco kaj sekureco › Plena diskaliro.",
   "Ŝaltu RockWheel. Se ĝi ne estas en la listo, aldonu ĝin per +: ĝi estas en Aplikaĵoj.",
   "Se macOS petas ĉesigi RockWheel, permesu tion, kaj malfermu ĝin denove.",
   "Premu Reprovi."
  ],
  "open": "Malfermi agordojn",
  "again": "Reprovi",
  "note": "RockWheel uzas ĝin nur por la disko de la iPod. Poste vi povas denove malŝalti la aliron."
 },
 "options": {
  "head": "Agordoj",
  "games": {
   "title": "Kromaj ludoj",
   "text": "Ok ludoj de Rockbox en Aldonaĵoj › Ludoj, ĝisdatigataj kun ĉiu ĝisdatigo.",
   "always": "{games} ĉiam estas tie.",
   "pendingOn": "La kromaj ludoj aldoniĝas, kiam vi instalas aŭ ĝisdatigas.",
   "pendingOff": "La kromaj ludoj foriĝas, kiam vi instalas aŭ ĝisdatigas.",
   "pendingAdd": "{n, plural, one {{games} aldoniĝas, kiam vi instalas aŭ ĝisdatigas.} other {{games} aldoniĝas, kiam vi instalas aŭ ĝisdatigas.}}",
   "pendingDrop": "{n, plural, one {{games} foriĝas, kiam vi instalas aŭ ĝisdatigas.} other {{games} foriĝas, kiam vi instalas aŭ ĝisdatigas.}}",
   "noIpod": "Konektu la iPod-on por elekti.",
   "noGames": "La plej nova eldono ne havas kromajn ludojn por ĉi tiu iPod.",
   "names": {
    "2048": "2048",
    "bubbles": "Bubbles",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoko",
    "brickmania": "Brikoj",
    "solitaire": "Pacienco",
    "jewels": "Juveloj",
    "minesweeper": "Minserĉilo",
    "blackjack": "Dudek unu"
   }
  },
  "folders": {
   "title": "Dosierujoj de ludlistoj",
   "text": {
    "mac": "Finder ne sinkronigas dosierujojn de ludlistoj al ĉi tiu iPod. Transportu ilin el Music, kaj ili aperos post via venonta sinkronigo.",
    "windows": "iTunes ne sinkronigas dosierujojn de ludlistoj al ĉi tiu iPod. Transportu ilin el iTunes, kaj ili aperos post via venonta sinkronigo."
   },
   "more": {
    "mac": "Kiam vi ŝanĝas viajn dosierujojn, transportu ilin denove. Nur la nomoj de la dosierujoj kaj kiuj ludlistoj estas en ili iras al la iPod.",
    "windows": "Kiam vi ŝanĝas viajn dosierujojn, transportu ilin denove. Nur la nomoj de la dosierujoj kaj kiuj ludlistoj estas en ili iras al la iPod."
   },
   "hint": {
    "mac": "macOS demandas unu fojon, ĉu RockWheel rajtas legi viajn ludlistojn en Music.",
    "windows": "Necesas iTunes el la retejo de Apple: tiu el Microsoft Store ne legeblas."
   },
   "go": {
    "mac": "Transporti el Music",
    "windows": "Transporti el iTunes"
   },
   "reading": {
    "mac": "Legante viajn ludlistojn en Music…",
    "windows": "Legante viajn ludlistojn en iTunes…"
   },
   "done": "{folders, plural, one {# dosierujo kun {playlists, plural, one {# ludlisto} other {# ludlistoj}} en ĝi iris al la iPod. Ĝi aperos post via venonta sinkronigo.} other {# dosierujoj kun {playlists, plural, one {# ludlisto} other {# ludlistoj}} en ili iris al la iPod. Ili aperos post via venonta sinkronigo.}}",
   "none": {
    "mac": "Music havas neniujn dosierujojn de ludlistoj, do nenio estis skribita: la iPod konservas siajn dosierujojn. Se Music ĵus malfermiĝis, atendu, ĝis via biblioteko ŝargiĝos, kaj reprovu.",
    "windows": "iTunes havas neniujn dosierujojn de ludlistoj, do nenio estis skribita: la iPod konservas siajn dosierujojn. Se iTunes ĵus malfermiĝis, atendu, ĝis via biblioteko ŝargiĝos, kaj reprovu."
   },
   "needsRockWheel": "Unue instalu RockWheel, ĉar la dosierujoj iras en ĝian propran dosierujon sur la iPod.",
   "openAutomation": "Malfermi agordojn",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel ne rajtas legi Music. En Sistemaj agordoj › Privateco kaj sekureco › Aŭtomatigo, ŝaltu Music sub RockWheel, kaj reprovu. Nenio estis skribita.",
     "windows": "iTunes rifuzis. Nenio estis skribita."
    },
    "no_answer": {
     "mac": "Music ne respondis. Malfermu Music, fermu ĉiun fenestron, kiun ĝi montras, kaj reprovu. Nenio estis skribita.",
     "windows": "iTunes ne respondis. Malfermu iTunes, fermu ĉiun fenestron, kiun ĝi montras, kaj reprovu. Nenio estis skribita."
    },
    "no_itunes": "Ne eblis atingi iTunes. Instalu iTunes el la retejo de Apple (tiu el Microsoft Store ne legeblas), malfermu ĝin unu fojon, kaj reprovu. Nenio estis skribita.",
    "unreadable": {
     "mac": "La respondo de Music ne legeblis. Nenio estis skribita.",
     "windows": "La respondo de iTunes ne legeblis. Nenio estis skribita."
    },
    "failed": {
     "mac": "Legi la ludlistojn en Music malsukcesis. Nenio estis skribita.",
     "windows": "Legi la ludlistojn en iTunes malsukcesis. Nenio estis skribita."
    },
    "no_rockwheel": "Unue instalu RockWheel: la dosierujoj iras en ĝian propran dosierujon sur la iPod. Nenio estis skribita.",
    "no_ipod": "Konektu la iPod-on, kaj reprovu. Nenio estis skribita.",
    "more_than_one": "Pli ol unu iPod estas konektita. Lasu nur unu, kaj reprovu. Nenio estis skribita.",
    "mac_formatted": "Ĉi tiu iPod unue bezonas la formaton de Windows (FAT32). Nenio estis skribita.",
    "no_volume": "La muzika volumo de la iPod mankas. Atendu momenton, kaj reprovu. Nenio estis skribita.",
    "ipod_changed": "La iPod ŝanĝiĝis, dum la ludlistoj estis legataj. Rekonektu ĝin, kaj reprovu. Nenio estis skribita.",
    "write": "Ne eblis skribi la dosierujojn al la iPod. Rekonektu ĝin, kaj transportu ilin denove.",
    "generic": "Io misfunkciis. Nenio estis skribita."
   }
  },
  "covers": {
   "title": "Kovriloj",
   "line": {
    "awaitingSync": "Kovriloj ankoraŭ ne estas sinkronigitaj. Sinkronigu vian iPod-on.",
    "waiting": "{n, plural, one {# kovrilo ankoraŭ ne estas sinkronigita. Sinkronigu denove.} other {# kovriloj ankoraŭ ne estas sinkronigitaj. Sinkronigu denove.}}",
    "cantShow": "{n, plural, one {# kovrilo ne montreblas sur la iPod. Alklaku la butonon sube por fari kopion, kiun ĝi povas montri.} other {# kovriloj ne montreblas sur la iPod. Alklaku la butonon sube por fari kopiojn, kiujn ĝi povas montri.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# kanto ne havas kovrilon en Music. Aldonu ĝin en Music, poste sinkronigu.} other {# kantoj ne havas kovrilon en Music. Aldonu ĝin en Music, poste sinkronigu.}}",
     "windows": "{n, plural, one {# kanto ne havas kovrilon en iTunes. Aldonu ĝin en iTunes, poste sinkronigu.} other {# kantoj ne havas kovrilon en iTunes. Aldonu ĝin en iTunes, poste sinkronigu.}}",
     "linux": "{n, plural, one {# kanto ne havas kovrilon en la aplikaĵo, per kiu vi sinkronigas. Aldonu ĝin tie, poste sinkronigu.} other {# kantoj ne havas kovrilon en la aplikaĵo, per kiu vi sinkronigas. Aldonu ĝin tie, poste sinkronigu.}}"
    },
    "blurry": "Kelkaj kovriloj aspektas malklaraj en la ĉefmenuo. Elektu «Refari sinkronigitajn kovrilojn» sur la iPod, poste sinkronigu.",
    "allFine": "Ĉiuj kovriloj estas sur la iPod."
   },
   "go": "Fari kovrilojn por mane aldonitaj kantoj",
   "goCount": "{n, plural, one {Fari kovrilojn por # mane aldonita kanto} other {Fari kovrilojn por # mane aldonitaj kantoj}}",
   "synced": "Sinkronigitaj kantoj ricevas siajn kovrilojn de via komputilo.",
   "allSynced": "Ĉiuj kantoj en ĉi tiu iPod estas sinkronigitaj. Iliaj kovriloj venas de via komputilo."
  },
  "extcovers": {
   "hint": "La bildoj venas el la kantoj mem, aŭ el cover.jpg aŭ folder.jpg apud ili.",
   "stop": "Haltigi",
   "stopping": "Haltigante…",
   "reading": "Legante la kantojn sur la iPod…",
   "readingCount": "Legante la kantojn sur la iPod… {done} el {total}",
   "making": "Farante kovrilojn… {done} el {total}",
   "writing": "Skribante la kovrilojn al la iPod…",
   "done": "{n, plural, one {# kovrilo iris al la iPod.} other {# kovriloj iris al la iPod.}}",
   "leftOut": "{n, plural, one {# ne havis lokon. La iPod mem faras ĝin, se ĝi povas.} other {# ne havis lokon. La iPod mem faras tiujn, kiujn ĝi povas.}}",
   "clashing": "{n, plural, one {# bildo restas por la iPod: ĝi komenciĝas kaj finiĝas kiel alia, kaj la iPod konfuzus ilin.} other {# bildoj restas por la iPod: ĉiu komenciĝas kaj finiĝas kiel alia, kaj la iPod konfuzus ilin.}}",
   "undecodable": "{n, plural, one {# bildo ne legeblis.} other {# bildoj ne legeblis.}}",
   "eject": "Elĵetu ĝin, kaj ili aperos, kiam ĝi ĝisdatigis sian bibliotekon.",
   "noPictures": "Neniu el la mane aldonitaj kantoj havas bildon, nek en si nek apude.",
   "allKnown": "La iPod jam havas la kovrilojn de ĉiuj mane aldonitaj kantoj.",
   "knownRest": "La aliajn la iPod jam havas.",
   "unreadable": "Ne eblis legi la bildojn de ĉi tiuj kantoj. Nenio estis skribita.",
   "noRoom": "Mankas loko sur la iPod por la kovriloj. Liberigu iom da loko, kaj reprovu. Nenio estis skribita.",
   "stopped": "Haltigite. Nenio estis skribita.",
   "needsRockWheel": "Unue instalu RockWheel, ĉar la kovriloj iras en ĝian propran dosierujon sur la iPod.",
   "errors": {
    "older": "Unue ĝisdatigu RockWheel: la versio sur ĉi tiu iPod ne akceptas kovrilojn de la komputilo. Nenio estis skribita.",
    "read": "Ne eblis legi la kantojn sur la iPod. Rekonektu ĝin, kaj reprovu. Nenio estis skribita.",
    "not_allowed": "macOS ne lasas RockWheel legi la iPod: permesu ĝin en Sistemaj agordoj › Privateco kaj sekureco › Dosieroj kaj dosierujoj › RockWheel › Demeteblaj volumoj. Nenio estis skribita.",
    "not_allowed_old": "macOS ne lasas RockWheel legi la iPod: permesu ĝin en Sistemaj preferoj › Sekureco kaj privateco › Privateco › Dosieroj kaj dosierujoj › RockWheel › Demeteblaj volumoj. Nenio estis skribita.",
    "write": "Ne eblis skribi la kovrilojn al la iPod. Rekonektu ĝin, kaj reprovu."
   }
  },
  "damaged": {
   "title": "Difektitaj dosieroj",
   "none": "La iPod rimarkis neniujn difektitajn dosierojn.",
   "songs": "{n, plural, one {# kanto estas difektita.} other {# kantoj estas difektitaj.}}",
   "albums": "{n, plural, one {La kovriloj de # albumo estas difektitaj.} other {La kovriloj de # albumoj estas difektitaj.}}",
   "both": "{songs, plural, one {# kanto} other {# kantoj}} kaj {albums, plural, one {la kovriloj de # albumo} other {la kovriloj de # albumoj}} estas difektitaj.",
   "pictures": "{n, plural, one {La iPod ne povas legi # bildon.} other {La iPod ne povas legi # bildojn.}}",
   "review": "Revizii…",
   "under": {
    "mac": "RockWheel trovas difektitajn dosierojn en la protokoloj, kiujn la iPod skribas ĉiufoje, kiam vi konektas ĝin. La listo restas en ĉi tiu Mac.",
    "windows": "RockWheel trovas difektitajn dosierojn en la protokoloj, kiujn la iPod skribas ĉiufoje, kiam vi konektas ĝin. La listo restas en ĉi tiu komputilo.",
    "linux": "RockWheel trovas difektitajn dosierojn en la protokoloj, kiujn la iPod skribas ĉiufoje, kiam vi konektas ĝin. La listo restas en ĉi tiu komputilo."
   }
  },
  "language": {
   "title": "Lingvo",
   "automatic": "Aŭtomate: {language}"
  }
 },
 "logs": {
  "head": "Sendi la protokolojn de la iPod",
  "sub": "RockWheel metas ĉi tiujn dosierojn de la iPod en unu zip-dosieron en via dosierujo Elŝutoj. Vi mem sendas la zip-dosieron, retpoŝte aŭ ĉe GitHub.",
  "what": {
   "health": "eraroj, baterio, dormo kaj rapidoj de la procesoro",
   "crash": "kraŝoj kaj frostiĝoj",
   "accessory": "mesaĝoj inter la iPod kaj aŭto, doko aŭ teleregilo",
   "drive": "la modelo kaj funkcioj de la disko, sen ĝia seria numero",
   "older": "pli fruaj eroj de {name}"
  },
  "tooBig": "pli ol 1 MB, preterlasita",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "ĉirkaŭ {size}",
  "hide": "Preterlasi nomojn de kantoj kaj vojojn",
  "named": "{n, plural, =0 {Neniu linio havas nomon de kanto, albumo aŭ dosiero.} one {# linio havas nomon de kanto, albumo aŭ dosiero. La nomo fariĝas <song 1>, <album 1> aŭ simile.} other {# linioj havas nomojn de kantoj, albumoj aŭ dosieroj. La nomoj fariĝas <song 1>, <album 1> kaj tiel plu.}}",
  "car": "Ankaŭ nomoj en la mesaĝoj inter la iPod kaj aŭto estas preterlasitaj.",
  "githubHides": "Por GitHub nomoj de kantoj kaj vojoj estas ĉiam preterlasitaj.",
  "note": "Kio okazis? (nedeviga)",
  "notePublic": "Ĉe GitHub via noto estas publika. Ĝi fariĝas la titolo kaj teksto de la cimraporto.",
  "placeholder": "Ekzemple: la iPod frostiĝis, kiam mi malfermis Cover Flow.",
  "preview": "Montri, kio estas sendata",
  "legend": "Emfazitaj vortoj anstataŭas nomojn. La resto estas ĝuste kiel la iPod skribis ĝin.",
  "legendRaw": "Ĉi tio estas ĝuste kiel la iPod skribis ĝin.",
  "ways": "Retmesaĝo iras nur al la aŭtoro de RockWheel. Cimraporton ĉe GitHub kaj la protokolojn en ĝi ĉiu povas legi.",
  "cancel": "Nuligi",
  "github": "Malfermi cimraporton ĉe GitHub",
  "email": "Krei retmesaĝon",
  "done": "Farite",
  "reading": "Legante la protokolojn en la iPod…",
  "busy": "Atendu, ĝis RockWheel finos kun la iPod, poste reprovu.",
  "readFailed": "La protokoloj ne legeblis de la iPod. Rekonektu ĝin, poste reprovu.",
  "none": "Ĉi tiu iPod ankoraŭ ne havas protokolojn.",
  "saveFailed": "La zip-dosiero ne konserveblis en via dosierujo Elŝutoj.",
  "saved": "{hidden, select, yes {{zip} estas en Elŝutoj, sen nomoj de kantoj kaj vojoj.} other {{zip} estas en Elŝutoj, kun la protokoloj ĝuste kiel la iPod skribis ilin.}}",
  "mail": {
   "head": "Via retmesaĝo estas preta",
   "composed": {
    "mac": "Mail havas novan mesaĝon al la aŭtoro de RockWheel, kun la zip-dosiero kaj via noto. Kontrolu la mesaĝon, poste alklaku Sendi en Mail.",
    "windows": "Via retpoŝta programo havas novan mesaĝon al la aŭtoro de RockWheel, kun la zip-dosiero kaj via noto. Kontrolu la mesaĝon, poste sendu ĝin."
   },
   "composedNote": "Via retpoŝta programo havas novan mesaĝon al la aŭtoro de RockWheel, kun via noto. Kontrolu la mesaĝon, poste sendu ĝin.",
   "ifMissing": "Se la zip-dosiero ne estas en la mesaĝo, trenu ĝin en ĝin el la dosierujo Elŝutoj.",
   "dragIn": "Trenu la zip-dosieron en la mesaĝon el la dosierujo Elŝutoj.",
   "anyAccount": "Vi ankaŭ povas sendi la zip-dosieron de iu ajn retpoŝta konto al {address}.",
   "noApp": "Neniu retpoŝta programo malfermiĝis. Sendu la zip-dosieron de iu ajn retpoŝta konto al {address}."
  },
  "issue": {
   "head": "Finu la cimraporton ĉe GitHub",
   "opened": "Nova cimraporto estas malfermita en via retumilo. Via noto, la modelo de la iPod kaj ambaŭ versioj jam estas plenigitaj.",
   "noBrowser": "La retumilo ne malfermiĝis. Kreu cimraporton ĉe {address}, poste trenu la zip-dosieron en ĝian tekston.",
   "steps": [
    "Ensalutu en GitHub, se ĝi petas.",
    "Trenu la zip-dosieron el la dosierujo Elŝutoj en la tekston de la cimraporto.",
    "Alklaku Create."
   ],
   "publicHead": "La cimraporto estas publika.",
   "public": "Ĉiu povas legi ĝin kaj la protokolojn, do por GitHub nomoj de kantoj kaj vojoj estas ĉiam preterlasitaj."
  }
 },
 "report": {
  "head": "Difektitaj dosieroj en la iPod",
  "sub": "{since, select, none {Kiam vi riparas dosieron, ĝi forlasas ĉi tiun liston post la sekva ĝisdatigo de biblioteko en la iPod.} other {Trovitaj de la iPod ekde {since}. Kiam vi riparas dosieron, ĝi forlasas ĉi tiun liston post la sekva ĝisdatigo de biblioteko en la iPod.}}",
  "synced": "Sinkronigita",
  "syncedSongs": "{n, plural, one {# sinkronigita kanto} other {# sinkronigitaj kantoj}}",
  "how": "{how, select, before {haltis antaŭ ia ajn sono} after {haltis post kiam ĝi komencis ludi} other {ĝiaj etikedoj ne legeblis}}",
  "now": "{now, select, gone {poste forigita} other {poste anstataŭigita}}",
  "picture": "{p, select, folder {la bildo de la dosierujo} other {la bildo en la kanto}}",
  "frozeFile": "{format}-dosiero de {size}",
  "songs": "{n, plural, one {# kanto} other {# kantoj}}",
  "songsNamed": "{n, plural, one {# kanto nomita} other {# kantoj nomitaj}}",
  "allOf": "{n, plural, one {ĝia sola kanto} other {ĉiuj # kantoj}}",
  "ofIts": "{n} el ĝiaj {total, plural, one {# kanto} other {# kantoj}}",
  "more": {
   "songs": "{n, plural, one {Montri # pluan kanton} other {Montri # pluajn kantojn}}",
   "files": "{n, plural, one {Montri # pluan dosieron} other {Montri # pluajn dosierojn}}",
   "albums": "{n, plural, one {Montri # pluan albumon} other {Montri # pluajn albumojn}}",
   "pictures": "{n, plural, one {Montri # pluan bildon} other {Montri # pluajn bildojn}}"
  },
  "named": {
   "plays": "{n, plural, one {La iPod nomas nur kelkajn kantojn samtempe, do # plia malsukcesa ludo ne havas nomon.} other {La iPod nomas nur kelkajn kantojn samtempe, do # pliaj malsukcesaj ludoj ne havas nomon.}}",
   "albums": "{total, plural, one {La iPod nomis {n} el # albumo. Unu refaro riparas ĝin.} other {La iPod nomis la unuajn {n} el la # albumoj. Unu refaro riparas ĉiujn.}}",
   "some": "{total, plural, one {La iPod nomis {n} el #. Ĝi nomas nur kelkajn samtempe. Riparu ĉi tiujn kaj elĵetu la iPod-on. Post ĝia ĝisdatigo de biblioteko, rekonektu ĝin por vidi la sekvajn.} other {La iPod nomis {n} el la #. Ĝi nomas nur kelkajn samtempe. Riparu ĉi tiujn kaj elĵetu la iPod-on. Post ĝia ĝisdatigo de biblioteko, rekonektu ĝin por vidi la sekvajn.}}",
   "list": "{total, plural, one {La listo de la iPod nomas {n} el #. Post kiam vi riparos ĉi tiujn, la sekva ĝisdatigo de biblioteko listigos la ceterajn.} other {La listo de la iPod nomas {n} el la #. Post kiam vi riparos ĉi tiujn, la sekva ĝisdatigo de biblioteko listigos la ceterajn.}}"
  },
  "groups": {
   "left_out": {
    "title": "Kantoj ekster la biblioteko",
    "text": "{n, plural, one {La iPod ne povas legi ĝiajn etikedojn, do ĝi ne montras ĝin en Muziko. Ĝi estis kopiita al la iPod sen sinkronigo.} other {La iPod ne povas legi iliajn etikedojn, do ĝi ne montras ilin en Muziko. Ili estis kopiitaj al la iPod sen sinkronigo.}}",
    "advice": "Metu bonan kopion anstataŭe, aŭ forigu la dosieron. La iPod relegas ĝin ĉe la sekva ĝisdatigo de biblioteko."
   },
   "not_played": {
    "title": "Kantoj, kiuj ne ludiĝis",
    "text": "{n, plural, one {La iPod ne povis ludi ĝin pro eraro en la dosiero.} other {La iPod ne povis ludi ilin pro eraroj en la dosieroj.}}",
    "advice": {
     "mac": "{has, select, synced {Ludu la kanton en Music en ĉi tiu Mac. Se ĝi ankaŭ tie ne ludiĝas, la kanto mem estas difektita, do anstataŭigu ĝin en Music kaj sinkronigu. Se ĝi ludiĝas, sendu la protokolojn de la iPod.} sideloaded {Metu bonan kopion anstataŭe, aŭ forigu la dosieron.} other {Ludu sinkronigitan kanton en Music en ĉi tiu Mac. Se ĝi ankaŭ tie ne ludiĝas, la kanto mem estas difektita, do anstataŭigu ĝin en Music kaj sinkronigu. Se ĝi ludiĝas, sendu la protokolojn de la iPod. Anstataŭigu mane aldonitan dosieron per bona kopio, aŭ forigu ĝin.}}",
     "windows": "{has, select, synced {Ludu la kanton en iTunes en ĉi tiu komputilo. Se ĝi ankaŭ tie ne ludiĝas, la kanto mem estas difektita, do anstataŭigu ĝin en iTunes kaj sinkronigu. Se ĝi ludiĝas, sendu la protokolojn de la iPod.} sideloaded {Metu bonan kopion anstataŭe, aŭ forigu la dosieron.} other {Ludu sinkronigitan kanton en iTunes en ĉi tiu komputilo. Se ĝi ankaŭ tie ne ludiĝas, la kanto mem estas difektita, do anstataŭigu ĝin en iTunes kaj sinkronigu. Se ĝi ludiĝas, sendu la protokolojn de la iPod. Anstataŭigu mane aldonitan dosieron per bona kopio, aŭ forigu ĝin.}}",
     "linux": "{has, select, synced {Ludu la kanton en la aplikaĵo, per kiu vi sinkronigas. Se ĝi ankaŭ tie ne ludiĝas, la kanto mem estas difektita, do anstataŭigu ĝin tie kaj sinkronigu. Se ĝi ludiĝas, sendu la protokolojn de la iPod.} sideloaded {Metu bonan kopion anstataŭe, aŭ forigu la dosieron.} other {Ludu sinkronigitan kanton en la aplikaĵo, per kiu vi sinkronigas. Se ĝi ankaŭ tie ne ludiĝas, la kanto mem estas difektita, do anstataŭigu ĝin tie kaj sinkronigu. Se ĝi ludiĝas, sendu la protokolojn de la iPod. Anstataŭigu mane aldonitan dosieron per bona kopio, aŭ forigu ĝin.}}"
    }
   },
   "froze": {
    "title": "Dosieroj, ĉe kiuj la iPod frostiĝis",
    "text": "{n, plural, one {La iPod frostiĝis aŭ restartis, dum ĝi legis la etikedojn de ĉi tiu dosiero. Nun ĝi lasas la dosieron ekster la biblioteko, ĝis la dosiero ŝanĝiĝos.} other {La iPod frostiĝis aŭ restartis, dum ĝi legis la etikedojn de ĉi tiuj dosieroj. Nun ĝi lasas ilin ekster la biblioteko, ĝis ili ŝanĝiĝos.}}",
    "advice": "Metu bonan kopion anstataŭe, aŭ forigu la dosieron."
   },
   "noise": {
    "title": "Albumoj kun difektitaj sinkronigitaj kovriloj",
    "text": "{n, plural, one {Kelkaj el la kovriloj sinkronigitaj al la iPod por ĉi tiu albumo estas difektitaj. La iPod montras alian bonan kopion de kovrilo, se ĝi havas tian, kaj alie neniun kovrilon.} other {Kelkaj el la kovriloj sinkronigitaj al la iPod por ĉi tiuj albumoj estas difektitaj. La iPod montras alian bonan kopion de kovrilo, se ĝi havas tian, kaj alie neniun kovrilon.}}",
    "advice": "Elektu «Refari sinkronigitajn kovrilojn» en la iPod, poste sinkronigu. Tiu sinkronigo kopias ĉiun kovrilon denove kaj povas daŭri iom."
   },
   "cant_show": {
    "title": "Kovriloj, kiujn la iPod ne povas montri",
    "text": "{n, plural, one {Ĉi tiu mane aldonita kanto havas sian bildon kiel PNG aŭ progresivan JPEG, kaj tiajn la iPod ne povas montri.} other {Ĉi tiuj mane aldonitaj kantoj havas siajn bildojn kiel PNG aŭ progresivan JPEG, kaj tiajn la iPod ne povas montri.}}",
    "advice": "RockWheel povas fari kopiojn, kiujn la iPod povas montri."
   },
   "pictures": {
    "title": "Bildoj, kiujn la iPod ne povas legi",
    "text": "{n, plural, one {Ĉi tiu bildo de mane aldonita kanto estas difektita aŭ en formato, kiun la iPod ne legas.} other {Ĉi tiuj bildoj de mane aldonitaj kantoj estas difektitaj aŭ en formato, kiun la iPod ne legas.}}",
    "advice": "Malfermu la bildon en bildredaktilo kaj konservu ĝin denove kiel JPEG."
   }
  },
  "unplugged": "{n, plural, one {La iPod estis malkonektita unufoje sen elĵeto, post kiam la komputilo skribis al ĝi. Elĵetu ĝin antaŭ ol malkonekti ĝin, ĉar dosiero ankoraŭ skribata povas difektiĝi.} other {La iPod estis malkonektita # fojojn sen elĵeto, post kiam la komputilo skribis al ĝi. Elĵetu ĝin antaŭ ol malkonekti ĝin, ĉar dosiero ankoraŭ skribata povas difektiĝi.}}",
  "limits": "Ĉi tiu listo havas nur tion, kion la iPod rimarkis. MP3 plu ludas preter difektita parto, kaj aliajn difektitajn kantojn la iPod trovas nur kiam ĝi ludas ilin."
 },
 "lastfm": {
  "send": "Sendi miajn aŭskultojn al Last.fm",
  "text": {
   "mac": "Kiam vi konektas iPod-on kun RockWheel, la kantoj, kiujn ĝi ludis, iras al via konto ĉe Last.fm. Dum tio estas ŝaltita, RockWheel tenas piktogramon en la menubreto.",
   "windows": "Kiam vi konektas iPod-on kun RockWheel, la kantoj, kiujn ĝi ludis, iras al via konto ĉe Last.fm. Dum tio estas ŝaltita, RockWheel tenas piktogramon en la sciiga areo."
  },
  "signingIn": "Permesu RockWheel ĉe la paĝo de Last.fm en via retumilo, poste revenu ĉi tien.",
  "openPage": "Remalfermi la paĝon",
  "cancel": "Nuligi",
  "signInFailed": "Ensaluti ne sukcesis: {error}",
  "failed": "Sendi ne sukcesis: {error}",
  "loginFailed": "Ne eblis ŝanĝi la lanĉon ĉe ensaluto: {error}",
  "moveFirst": "Unue movu RockWheel al la dosierujo Aplikaĵoj: la helpilo de Last.fm lanĉiĝas ĉe ensaluto de tie, kie RockWheel estas.",
  "move": "Movi al Aplikaĵoj",
  "moveFailed": "Ne eblis movi RockWheel: {error}",
  "moveDenied": "macOS ne permesis al RockWheel ŝanĝi la kopion en la dosierujo Aplikaĵoj. Trenu RockWheel tien mem, aŭ permesu ĝin en Sistemaj agordoj › Privateco kaj sekureco › Administrado de aplikaĵoj, poste reprovu.",
  "moveNotYours": "La kopio de RockWheel en la dosierujo Aplikaĵoj apartenas al alia uzanto aŭ al macOS, do ĉi tiu ne povas anstataŭi ĝin. Trenu RockWheel tien mem: Finder petos vian pasvorton.",
  "logKept": "Ne eblis malplenigi la protokolon de la iPod, do ĝiaj aŭskultoj estos rekontrolataj venontfoje; nenio iras dufoje.",
  "signedIn": "Ensalutinta kiel {name}",
  "signOut": "Elsaluti el Last.fm",
  "atLogin": "Lanĉi ĉe ensaluto",
  "notify": "Sciigi min post ĉiu sendo",
  "notifyOff": "Sciigoj de RockWheel Last.fm estas malŝaltitaj en la Sistemaj Agordoj",
  "notifyOffOld": "Sciigoj de RockWheel Last.fm estas malŝaltitaj en la Sistemaj Preferoj",
  "notifyOpen": "Malfermi la agordojn de sciigoj",
  "notifyOpenOld": "Malfermi la preferojn de sciigoj",
  "stopped": "La sendado estas haltigita: nenio estas sendata, ĝis vi lanĉos ĝin ĉi tie aŭ denove ensalutos.",
  "start": "Lanĉi",
  "signInAgain": "Reensaluti",
  "waitingPlays": "{n, plural, one {# aŭskulto atendas la sekvan sendon.} other {# aŭskultoj atendas la sekvan sendon.}}",
  "tooOld": "{n, plural, one {# aŭskulto estis pli malnova ol du semajnoj, kion Last.fm ne akceptas.} other {# aŭskultoj estis pli malnovaj ol du semajnoj, kion Last.fm ne akceptas.}}",
  "ahead": "{n, plural, one {# aŭskulto havas daton pli ol tagon post la horloĝo de ĉi tiu komputilo: la horloĝo de la iPod verŝajne eraris.} other {# aŭskultoj havas daton pli ol tagon post la horloĝo de ĉi tiu komputilo: la horloĝo de la iPod verŝajne eraris.}}",
  "review": "Rigardi…",
  "aheadSheet": {
   "head": "Aŭskultoj datitaj en la estonteco",
   "text": "La horloĝo de ĉi tiu komputilo montras {now} ({zone}). La iPod registris ĉi tiujn aŭskultojn pli ol tagon poste, do Last.fm ne akceptus ilin: ili atendas en la protokolo de la iPod.",
   "logged": "Registrita",
   "song": "Kanto",
   "setAside": "Flankenmeti ilin",
   "keep": "Plu atendi",
   "note": "Flankenmetitaj ne estas sendataj, kaj kopio restas en ĉi tiu komputilo. Poste agordu la horloĝon de la iPod.",
   "needsIpod": "Konektu la iPod-on por flankenmeti ilin."
  },
  "agent": {
   "waiting": "Atendante iPod-on",
   "sending": "Sendante aŭskultojn al Last.fm…",
   "sent": "{n, plural, one {Sendis # aŭskulton, {when}} other {Sendis # aŭskultojn, {when}}}",
   "nothing": "Nenio nova por sendi, {when}",
   "allSent": "Neniuj novaj aŭskultoj: ĉio jam estas sendita (kontrolite {when})",
   "when": "{day, select, today {hodiaŭ je {time}} yesterday {hieraŭ je {time}} other {{date} je {time}}}",
   "notSignedIn": "Ensalutu al Last.fm en RockWheel",
   "signInAgain": "Last.fm petas vin reensaluti",
   "network": "Ne eblis atingi Last.fm: reprovo poste",
   "dailyLimit": "La taga limo de Last.fm estas atingita: la resto morgaŭ",
   "noApi": "Ĉi tiu versio ne povas sendi al Last.fm",
   "failed": "Sendi ne sukcesis: vidu RockWheel",
   "sendNow": "Sendi nun",
   "open": "Malfermi RockWheel…",
   "atLogin": "Lanĉi ĉe ensaluto",
   "quit": "Ĉesi",
   "notifySent": "{n, plural, one {Sendis # aŭskulton al Last.fm} other {Sendis # aŭskultojn al Last.fm}}",
   "notifySignIn": "Last.fm petas vin reensaluti: malfermu RockWheel",
   "notifyAllSent": "Neniuj novaj aŭskultoj: ĉio jam estas sendita al Last.fm",
   "busy": "RockWheel okupiĝas pri la iPod: reprovu post minuto",
   "noIpod": "Neniu iPod kun RockWheel estas konektita",
   "unreadable": "Ne eblis legi la protokolon de la iPod: reprovu post momento",
   "notAllowed": "macOS ne lasas RockWheel Last.fm legi la iPod: permesu ĝin en Sistemaj agordoj › Privateco kaj sekureco › Dosieroj kaj dosierujoj › RockWheel Last.fm › Demeteblaj volumoj",
   "notAllowedOld": "macOS ne lasas RockWheel Last.fm legi la iPod: permesu ĝin en Sistemaj preferoj › Sekureco kaj privateco › Privateco › Dosieroj kaj dosierujoj › RockWheel Last.fm › Demeteblaj volumoj"
  }
 },
 "listenbrainz": {
  "send": "Sendi miajn aŭskultojn al ListenBrainz",
  "text": {
   "mac": "Kiam vi konektas iPod-on kun RockWheel, la kantoj, kiujn ĝi ludis, iras al via konto ĉe ListenBrainz. Dum tio estas ŝaltita, RockWheel tenas piktogramon en la menubreto.",
   "windows": "Kiam vi konektas iPod-on kun RockWheel, la kantoj, kiujn ĝi ludis, iras al via konto ĉe ListenBrainz. Dum tio estas ŝaltita, RockWheel tenas piktogramon en la sciiga areo.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Kontrolante…",
  "cancel": "Nuligi",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Ensaluti ne sukcesis: {error}",
  "failed": "Sendi ne sukcesis: {error}",
  "signedIn": "Ensalutinta kiel {name}",
  "signedInAt": "Ensalutinta kiel {name} ({by})",
  "signOut": "Elsaluti el ListenBrainz",
  "sendNow": "Sendi nun",
  "sending": "Sendante aŭskultojn al ListenBrainz…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "Aperis la aplikaĵo RockWheel {version}",
  "button": "Ĝisdatigi",
  "downloading": "Elŝutante la ĝisdatigon… {pct}%",
  "installing": "Instalante la ĝisdatigon…",
  "failed": "La ĝisdatigo ne instaliĝis. RockWheel restas, kia ĝi estis.",
  "busy": "Finu tion, kio funkcias, poste premu Ĝisdatigi.",
  "moveFirst": "Unue movu RockWheel al la dosierujo Aplikaĵoj: de tie, kie ĝi nun estas, ĝi ne povas ĝisdatigi sin mem."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Versio de la aplikaĵo {version}",
  "line": "{version} · {system}",
  "licence": "Libera programaro: vi rajtas disdoni kaj ŝanĝi ĝin laŭ la Ĝenerala Publika Permesilo de GNU, versio 3 aŭ posta. Ĝia fontkodo estas sub GPL versio 2 aŭ posta; la aplikaĵo estas konstruita per la fenestra biblioteko de Tauri, kiu estas sub la Permesilo Apache 2.0, do la aplikaĵo entute estas sub versio 3 aŭ posta.",
  "network": "Kiam ĝi malfermiĝas, ĝi demandas GitHub pri la plej nova eldono de RockWheel kaj pri la plej nova versio de ĉi tiu aplikaĵo. Ĝi elŝutas nur la dosierojn de tiu eldono, kaj novan version de la aplikaĵo, kiam vi elektas Ĝisdatigi. RockWheel mem sendas nenion pri vi, ĉi tiu komputilo aŭ via iPod. Kiam vi elektas «Sendi protokolojn», ĝi konservas la protokolojn de la iPod kiel zip-dosieron en Elŝutoj kaj malfermas retmesaĝon aŭ cimraporton ĉe GitHub kun via noto, la modelo de la iPod, la versioj de RockWheel en la iPod kaj de ĉi tiu aplikaĵo, kaj la operaciumo de ĉi tiu komputilo. Vi mem sendas ĝin. Kun «Sendi miajn aŭskultojn al Last.fm» ŝaltita, la kantoj, kiujn via iPod ludis, iras al via konto ĉe Last.fm.",
  "close": "Fermi"
 },
 "system": {
  "prompt_check": "RockWheel volas legi la diskon de via iPod, por vidi, kiun mikroprogramon ĝi startigas.",
  "prompt_install": "RockWheel volas kontroli la diskon de via iPod kaj prepari ĝin por startigi RockWheel.",
  "prompt_prepare": "RockWheel volas prepari la diskon de via iPod por startigi RockWheel.",
  "prompt_convert": "RockWheel volas forviŝi la diskon de via iPod, formati ĝin por Windows kaj pretigi ĝin por starti RockWheel.",
  "prompt_admin_read": "RockWheel volas rekte legi la diskon de via iPod.",
  "prompt_admin_prepare": "RockWheel volas prepari la diskon de via iPod por startigi RockWheel.",
  "prompt_admin_convert": "RockWheel volas forviŝi la diskon de via iPod kaj formati ĝin por Windows.",
  "picker_title": "Elektu dosierujon de eldono de RockWheel, aŭ konstruan dosierujon kun rockbox.zip",
  "aside_title": "Ĉu renomi la dosierujon .rockbox?",
  "aside_text": "La dosierujo .rockbox en ĉi tiu iPod ne estas de RockWheel. Ĝi estos renomita al .rockbox-old- kun la hodiaŭa dato kaj restos en la iPod. Ĝiaj agordoj kaj datumbazo ne transiros al RockWheel.",
  "aside_rename": "Renomi kaj instali",
  "aside_cancel": "Nuligi",
  "plist_apple_events": "RockWheel legas viajn dosierujojn de ludlistoj el Music, por montri ilin sur via iPod.",
  "plist_removable_volumes": "RockWheel legas, kiu versio de ĝia mikroprogramo estas sur via iPod.",
  "menu_about": "Pri RockWheel",
  "menu_services": "Servoj",
  "menu_hide": "Kaŝi RockWheel",
  "menu_hide_others": "Kaŝi la aliajn",
  "menu_show_all": "Montri ĉiujn",
  "menu_quit": "Ĉesigi RockWheel",
  "menu_file": "Dosiero",
  "menu_close_window": "Fermi fenestron",
  "menu_edit": "Redakti",
  "menu_undo": "Malfari",
  "menu_redo": "Refari",
  "menu_cut": "Eltondi",
  "menu_copy": "Kopii",
  "menu_paste": "Alglui",
  "menu_select_all": "Elekti ĉion",
  "menu_view": "Vido",
  "menu_fullscreen": "Plenekrana reĝimo",
  "menu_window": "Fenestro",
  "menu_minimize": "Minimumigi",
  "menu_zoom": "Zomi",
  "menu_help": "Helpo",
  "menu_send_logs": "Sendi protokolojn de iPod…",
  "prompt_remove": "RockWheel volas forigi sian ŝargilon el la disko de via iPod."
 },
 "eject": {
  "button": "Elĵeti iPod",
  "label": "Elĵeti la iPod-on",
  "ejecting": {
   "mac": "Elĵetante…",
   "windows": "Sekure forigante…"
  },
  "head": {
   "mac": "La iPod estas elĵetita",
   "windows": "La iPod estas sekure forigita"
  },
  "text": "Vi povas malkonekti ĝin nun. RockWheel ĝisdatigas sian bibliotekon, kiam ĝi startas, dum la progresbreto moviĝas.",
  "textPlain": "Vi povas malkonekti ĝin nun.",
  "busy": {
   "mac": "{pid, select, none {{by} uzas la iPod-on, do ĝi ne estis elĵetita. Ĉesigu ĝin, aŭ atendu momenton, kaj reprovu.} other {{by} (PID {pid}) uzas la iPod-on, do ĝi ne estis elĵetita. Ĉesigu ĝin, aŭ atendu momenton, kaj reprovu.}}",
   "windows": "{pid, select, none {{by} uzas la iPod-on, do ĝi ne estis sekure forigita. Ĉesigu ĝin, aŭ atendu momenton, kaj reprovu.} other {{by} (PID {pid}) uzas la iPod-on, do ĝi ne estis sekure forigita. Ĉesigu ĝin, aŭ atendu momenton, kaj reprovu.}}"
  },
  "busyUnknown": {
   "mac": "Io uzas la iPod-on, do ĝi ne estis elĵetita. Fermu ĉiun fenestron sur ĝi, atendu momenton kaj reprovu.",
   "windows": "Io uzas la iPod-on, do ĝi ne estis sekure forigita. Fermu ĉiun fenestron sur ĝi, atendu momenton kaj reprovu."
  },
  "failed": {
   "mac": "La iPod ne povis esti elĵetita: {error}",
   "windows": "La iPod ne povis esti sekure forigita: {error}"
  }
 },
 "digitGroup": "1 234 12 345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel bezonas la formaton de Windows (FAT32). La ŝanĝo forviŝas ĉion en la iPod; kiam RockWheel estos instalita, sinkronigo kun iTunes redonos vian muzikon.",
  "linux": "RockWheel bezonas la formaton de Windows (FAT32). La ŝanĝo forviŝas ĉion en la iPod; kiam RockWheel estos instalita, sinkronigo kun Finder ĉe Mac aŭ kun iTunes ĉe komputilo kun Windows redonos vian muzikon."
 },
 "misplacedHead": "La muzika volumo de ĉi tiu iPod ne estas tie, kie la iPod classic bezonas ĝin",
 "misplacedText": "RockWheel startas nur de la loko, kien Apple metas la volumon. Reformati ĝin tie forviŝas ĉion en la iPod.",
 "diskModeHead": "Unue startigu la iPod en la diska reĝimo de Apple",
 "diskModeText": "Malŝaltu la iPod (tenu Play). Ŝaltu ĝin kaj tuj tenu la mezan butonon kaj Play, ĝis aperos la ekrano de la diska reĝimo. Poste konektu ĝin.",
 "unfinishedHead": "La ŝanĝo de la iPod al la formato de Windows ne finiĝis",
 "unfinishedText": "RockWheel povas fari ĝin denove; tio forviŝas la iPod. Ne formatu ĝin en Windows.",
 "versionAsk": {
  "head": "RockWheel ne povis legi, kiun programaron de Apple havas ĉi tiu iPod",
  "text": "En la iPod, malfermu Agordoj › Pri iPod. La linio Versio devas diri {needs}.",
  "yes": "Ĝi diras {needs}"
 },
 "bootloaderReplace": "La ŝargilo de RockWheel anstataŭas tiun de Rockbox: ĝi startas silente, kaj Hold startigas la programaron de Apple.",
 "bootloaderReplaceLater": "La ŝargilo de Rockbox, se la iPod havas ĝin, restas ĝis vi elektas Reinstali ŝargilon… post la kopiado de la dosieroj. Tiu de RockWheel startas silente, kaj Hold startigas la programaron de Apple.",
 "reinstall": {
  "button": "Reinstali ŝargilon…"
 },
 "remove": {
  "button": "Forigi RockWheel…",
  "head": "Ĉu forigi RockWheel el ĉi tiu iPod?",
  "text": {
   "mac": "La iPod denove startigos la programaron de Apple. Via muziko restas. La dosierujo de RockWheel ankaŭ restas: forigu ĝin en Finder, se vi volas.",
   "windows": "La iPod denove startigos la programaron de Apple. Via muziko restas. La dosierujo de RockWheel ankaŭ restas: forigu ĝin en Dosieresplorilo, se vi volas.",
   "linux": "La iPod denove startigos la programaron de Apple. Via muziko restas. La dosierujo de RockWheel ankaŭ restas: forigu ĝin en via dosieradministrilo, se vi volas."
  },
  "go": "Forigi",
  "done": "RockWheel estas forigita",
  "doneText": "De nun la iPod startigas la programaron de Apple. Via muziko ankoraŭ estas en ĝi."
 },
 "dfu": {
  "head": "Metu la iPod en ĝian ĝisdatigan reĝimon",
  "why": "La ŝargilo de RockWheel iras en la propran memoron de la iPod, apud la programaro de Apple.",
  "whyRemove": "La ŝargilo de RockWheel eliras el la propra memoro de la iPod, kaj la programaro de Apple startas kiel antaŭe.",
  "steps": [
   "Tenu la iPod konektita.",
   "Ŝaltu la ŝaltilon Hold, poste malŝaltu ĝin.",
   "Premu kaj tenu Menu kaj la mezan butonon. Post ĉirkaŭ 6 sekundoj la iPod restartas.",
   "Daŭre tenu ĉirkaŭ 8 sekundojn plu, ĝis la ekrano restas nigra. Poste ellasu."
  ],
  "waiting": "Atendante la iPod en ĝisdatiga reĝimo…",
  "release": "Ellasu la butonojn.",
  "sending": "Sendante la ŝargilon de RockWheel",
  "sendingRemove": "Elprenante la ŝargilon de RockWheel",
  "listen": "Vi aŭdos mallongan altan bipon, poste du bipojn, malaltan kaj altan, kaj la iPod restartos.",
  "restarting": "La iPod restartas",
  "done": "La ŝargilo de RockWheel estas instalita",
  "linuxAsk": "La sistemo petas vian pasvorton unufoje, por ke RockWheel povu uzi la ĝisdatigan reĝimon de la iPod, ĝis ĉi tiu komputilo restartos.",
  "refused": "La iPod ne akceptis la ŝargilon, kaj ĝi startas kiel antaŭe. Ĉu vi aŭdis unu malaltan tonon, aŭ du?",
  "oneTone": "Unu tono",
  "twoTones": "Du tonoj",
  "refusedOne": "Nenio ŝanĝiĝis. Tenu Menu kaj la mezan butonon, ĝis la iPod restartos, poste reprovu.",
  "refusedTwo": "Ne estas loko por ĝi en la memoro de la iPod. Sendu la protokolojn; nenio ŝanĝiĝis.",
  "outcomes": {
   "taken_over": {
    "mac": "Via Mac unua transprenis la iPod. Momenton post kiam iPod eniras la ĝisdatigan reĝimon, macOS ŝargas en ĝin la restarigon de Apple, kaj tiam RockWheel ne povas uzi ĝin. Nenio ŝanĝiĝis. Tenu Menu kaj la mezan butonon, ĝis la iPod restartos, poste reprovu.",
    "windows": "Via komputilo unua transprenis la iPod. Momenton post kiam iPod eniras la ĝisdatigan reĝimon, Windows ŝargas en ĝin la restarigon de Apple, kaj tiam RockWheel ne povas uzi ĝin. Nenio ŝanĝiĝis. Tenu Menu kaj la mezan butonon, ĝis la iPod restartos, poste reprovu."
   },
   "not_sent": "La ŝargilo ne atingis la iPod. Nenio ŝanĝiĝis. Tenu Menu kaj la mezan butonon, ĝis la iPod restartos, poste reprovu.",
   "damaged": "La starta memoro de la iPod eble estas difektita. Restarigu ĝin en Finder aŭ iTunes: tio forviŝas ĝin. Via muziko revenas per sinkronigo.",
   "no_return": "La iPod ne revenis. Se ĝia ekrano montras RockWheel, la ŝargilo estas instalita: elektu Sinkronigi en ĝi, aŭ agordu Agordoj › Konektoj › USB al Sinkronigi.",
   "no_device": "La iPod ne aperis en ĝisdatiga reĝimo. Reprovu la paŝojn.",
   "driver_missing": "Windows ne havas pelilon por la ĝisdatiga reĝimo de la iPod. Instalu iTunes el la retejo de Apple, poste reprovu.",
   "permission": "RockWheel ne rajtis uzi la ĝisdatigan reĝimon de la iPod.",
   "several_devices": "Pli ol unu aparato estas en ĝisdatiga reĝimo. Lasu konektita nur ĉi tiun iPod, poste reprovu.",
   "other_ipod": "Alia iPod estis konektita, do nenio estis sendita. Lasu konektita nur ĉi tiun iPod, poste reprovu.",
   "wrong_image": "La ŝargilo de ĉi tiuj dosieroj ne estas unu, kiun ĉi tiu RockWheel sendas. Nenio ŝanĝiĝis."
  }
 }
});
