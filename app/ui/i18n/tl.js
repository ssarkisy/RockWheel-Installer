// RockWheel's window in tl: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("tl", {
 "checkButton": "Suriin ang iPod",
 "checking": "Sinusuri…",
 "fromFolder": "I-install mula sa Folder…",
 "footChecks": "Naghahanap ng bagong bersyon tuwing bubuksan",
 "about": "Tungkol",
 "sendLogs": "Ipadala ang Logs…",
 "showIn": {
  "mac": "Ipakita sa Finder",
  "windows": "Ipakita sa File Explorer",
  "linux": "Ipakita sa Folder"
 },
 "download": "{mb} MB na ida-download",
 "searching": "Hinahanap ang iyong iPod…",
 "connectHead": "Ikonekta ang iyong iPod",
 "connectText": {
  "mac": "Ikonekta ito gamit ang cable nito. Sa orihinal na firmware, dapat itong lumabas sa Finder; kung hindi, i-on muna ang paggamit dito bilang disk sa Finder.",
  "windows": "Ikonekta ito gamit ang cable nito. Sa orihinal na firmware, dapat itong lumabas sa File Explorer; kung hindi, i-on muna para dito ang “Enable disk use” sa iTunes.",
  "linux": "Ikonekta ito gamit ang kable nito. Sa orihinal na firmware, dapat itong lumabas sa file manager mo; kung hindi, i-on muna ang paggamit nito bilang disk sa Finder sa Mac o sa iTunes sa PC."
 },
 "moreHead": "Higit sa isang iPod ang nakakonekta",
 "moreText": "{n, plural, one {# iPod ang nakakonekta. Iwan lang ang iPod na gagamitin sa pag-install.} other {# iPod ang nakakonekta. Iwan lang ang iPod na gagamitin sa pag-install.}}",
 "macHead": {
  "mac": "Naka-format para sa Mac ang iPod na ito",
  "windows": "Hindi naka-format para sa Windows ang iPod na ito"
 },
 "macText": {
  "mac": "Kailangan ng RockWheel ang format ng Windows (FAT32). Binubura ng pagpapalit ang lahat sa iPod; kapag naka-install na ang RockWheel, ibabalik ng sync sa Finder ang musika mo.",
  "windows": "Kailangan ng RockWheel ang Windows format (FAT32). I-restore ang iPod sa iTunes sa PC na ito: magiging FAT32 ito, pero mabubura. I-sync muna ito, saka i-install ang RockWheel.",
  "linux": "Kailangan ng RockWheel ang format ng Windows (FAT32), at sa Linux hindi pa kayang palitan ng app na ito ang format. I-restore ang iPod sa iTunes sa isang Windows PC (ipo-format nito sa FAT32 at buburahin), o palitan ang format gamit ang RockWheel sa Mac. Pagkatapos, i-install ang RockWheel."
 },
 "eraseHint": "Walang mabubura hangga't hindi mo tina-type ang ERASE sa susunod na screen.",
 "erase": {
  "head": "Burahin ang iPod na ito para sa RockWheel?",
  "text": "{name, select, none {Ang paglipat ng iPod sa format ng Windows (FAT32) ay bumubura sa lahat ng nasa loob nito: musika, larawan, podcast at anumang file na itinatago mo roon.} other {Ang paglipat ng “{name}” sa format ng Windows (FAT32) ay bumubura sa lahat ng nasa loob nito: musika, larawan, podcast at anumang file na itinatago mo roon.}}",
  "steps": {
   "mac": [
    "I-sync muna ito sa Finder: sa ganitong paraan lang makakarating sa Mac mo ang mga play at rating mula sa huling sync.",
    "Kapag naka-install na ang RockWheel, i-sync itong muli: babalik ang musika mo mula sa Mac. Hindi babalik ang mga larawan at file na nasa iPod lang."
   ],
   "windows": [
    "I-sync muna ito sa iTunes: sa ganitong paraan lang makakarating sa PC mo ang mga play at rating mula sa huling sync.",
    "Kapag naka-install na ang RockWheel, i-sync itong muli: babalik ang musika mo mula sa PC mo. Hindi babalik ang mga larawan at file na nasa iPod lang."
   ],
   "linux": [
    "I-sync muna ito sa Finder o iTunes, sa computer na kasabay nitong nagsi-sync: sa ganitong paraan lang makakarating sa computer na iyon ang mga play at rating mula sa huling sync.",
    "Kapag naka-install na ang RockWheel, i-sync itong muli roon: babalik ang musika mo. Hindi babalik ang mga larawan at file na nasa iPod lang."
   ]
  },
  "stays": "{model, select, photo {Mananatili ang software ng Apple sa iPod photo, katabi ng RockWheel.} classic {Mananatili ang software ng Apple sa iPod classic, katabi ng RockWheel.} other {Mananatili ang software ng Apple sa iPod Video, katabi ng RockWheel.}}",
  "label": "I-type ang ERASE para kumpirmahin",
  "note": {
   "mac": "Hihingin ng macOS ang password mo bago may mabura. Panatilihing nakakonekta ang iPod hanggang sabihin ng RockWheel na tapos na.",
   "windows": "Hihingi ng pahintulot ang Windows bago may mabura. Panatilihing nakakonekta ang iPod hanggang sabihin ng RockWheel na tapos na.",
   "linux": "Hihingin ng system ang password mo bago may mabura. Panatilihing nakakonekta ang iPod hanggang sabihin ng RockWheel na tapos na."
  },
  "cancel": "Kanselahin",
  "button": "Burahin at I-install"
 },
 "noVolumeHead": "Wala ang music volume ng iPod",
 "noVolumeText": {
  "mac": "Nakikita ng Mac ang iPod pero hindi pa nito na-mount ang music volume. Maghintay sandali, o tanggalin ito at ikonekta ulit. Kung hindi pa rin ito lumalabas, halimbawa pagkatapos ng pagbura na hindi natapos, i-restore ang iPod sa Finder: piliin ito at i-click ang Restore iPod.",
  "windows": "Nakikita ng Windows ang iPod pero wala itong ibinigay na drive letter. Baka naka-format ito para sa Mac: sasabihin ng Suriin ang iPod.",
  "linux": "Nakikita ng Linux ang iPod pero hindi pa nito na-mount ang volume ng musika. Buksan ang iPod sa file manager mo, o tanggalin ito at ikonekta ulit."
 },
 "cantReadText": {
  "mac": "Hindi pinayagan ang RockWheel na basahin ang iPod. Payagan ito sa System Settings › Privacy & Security › Files and Folders › Removable Volumes.",
  "windows": "Hindi mabasa ng RockWheel ang drive ng iPod.",
  "linux": "Hindi mabasa ng RockWheel ang drive ng iPod."
 },
 "classicRemountText": {
  "mac": "Naka-mount ang volume ng musika ng iPod sa paraang hindi ito magamit ng RockWheel. Ima-mount ito ulit ng RockWheel kapag nagsimula ka.",
  "windows": "Naka-mount ang volume ng musika ng iPod sa paraang hindi ito magamit ng RockWheel. Ima-mount ito ulit ng RockWheel kapag nagsimula ka.",
  "linux": "Naka-mount ang volume ng musika ng iPod sa paraang hindi ito magamit ng RockWheel. Ima-mount ito ulit ng RockWheel kapag nagsimula ka; maaaring hingin ng Linux ang password mo."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} bakante}}",
 "gb": "{n} GB",
 "noDevice": "Walang iPod",
 "onYourIpod": "Sa iyong iPod",
 "latest": "Pinakabago",
 "available": "Available",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Orihinal na firmware lang",
 "kindDev": "Development build",
 "kindUnfinished": "Hindi tapos ang update",
 "kindOther": "Firmware para sa ibang player ({target})",
 "noRockWheel": "Wala",
 "versionUnknown": "Hindi alam",
 "latestUnknown": "—",
 "latestOffline": "Hindi masuri",
 "latestChecking": "Sinusuri…",
 "noRelease": {
  "offline": "Walang koneksyon sa internet ang computer na ito, kaya hindi ma-download ang RockWheel. Suriin ang koneksyon sa internet at subukan ulit.",
  "unreachable": "Hindi maabot ang GitHub, kaya hindi ma-download ang RockWheel. Suriin ang koneksyon sa internet at subukan ulit.",
  "answered": "Sumagot ang GitHub nang may error (HTTP {status}), kaya hindi ma-download ang RockWheel. Subukan ulit mamaya."
 },
 "offers": {
  "install": "Puwedeng i-install ang RockWheel {to}. Mananatili sa iPod ang iyong musika, at pati ang orihinal na firmware.",
  "rockbox": "Rockbox. Itatabi ang mga setting nito sa folder na .rockbox-old.",
  "update": "May update na {from} → {to}. Mananatili ang iyong mga setting, aklatan at bilang ng pagpapatugtog.",
  "up_to_date": "Nasa iPod na ang pinakabagong release, {version}.",
  "newer": "Mas bago ang {version} kaysa sa pinakabagong release, {latest}.",
  "development_build": "Isang development build: walang release na kusang iniaalok para dito.",
  "unknown_version": "RockWheel, pero hindi mabasa ang bersyon nito.",
  "no_release": "",
  "not_supported": "Hindi suportado ang iPod na ito: gumagana ang RockWheel sa iPod Video (ika-5 at ika-5.5 na henerasyon) at sa iPod photo.",
  "no_build": "Walang RockWheel para sa iPod na ito ang pinakabagong release, {version}.",
  "finish": "Hindi natapos ang update sa {to}. Hangga’t hindi ito natatapos, ang dating bersyon pa rin ang binubuksan ng iPod."
 },
 "go": {
  "install": "I-install ang RockWheel {to}",
  "update": "I-update sa {to}",
  "reinstall": "I-install Ulit ang {version}",
  "finish": "Tapusin ang Update sa {to}",
  "erase": "Burahin at I-install ang RockWheel…",
  "remount": "I-mount Ulit at Ituloy"
 },
 "passwordNote": {
  "mac": "Hihingin ng macOS ang iyong password para mabasa ang disk ng iPod. Walang isinusulat ang Suriin ang iPod.",
  "windows": "Hihingi ng pahintulot ang Windows para mabasa ang disk ng iPod. Walang isinusulat ang Suriin ang iPod.",
  "linux": "Hihingi ang system ng password mo para mabuksan ang disk ng iPod. Walang isinusulat ang Suriin ang iPod."
 },
 "goNote": {
  "mac": "Hihingin ng macOS ang iyong password nang isang beses, para masuri ang disk ng iPod.",
  "windows": "Hihingi ng pahintulot ang Windows nang isang beses, para masuri ang disk ng iPod.",
  "linux": "Hihingi ang system ng password mo para mabuksan ang disk ng iPod."
 },
 "cancelledNote": {
  "mac": "Kinansela. Walang binago.",
  "windows": "Kinansela. Walang binago.",
  "linux": "Kinansela. Walang binago. Kung wala ka pang naitakdang password para sa account na ito, gaya sa bagong Steam Deck, buksan ang Konsole at i-type ang passwd."
 },
 "resultHead": "Resulta ng pagsuri",
 "resultRaw": "Ang buong ulat",
 "cancelled": {
  "mac": "Kinansela ang pagsuri. Walang binasa.",
  "windows": "Kinansela ang pagsuri. Walang binasa.",
  "linux": "Kinansela ang pagsuri. Walang binasa. Kung wala ka pang naitakdang password para sa account na ito, gaya sa bagong Steam Deck, buksan ang Konsole at i-type ang passwd."
 },
 "failed": "Nabigo ang pagsuri: {error}",
 "rows": {
  "model": "Modelo",
  "format": "Format",
  "bootloader": "Bootloader",
  "partition": "Partition ng firmware",
  "sector": "Laki ng sector",
  "osos": "Pangunahing firmware image",
  "next": "Kasunod na image",
  "gap": "Puwang pagkatapos ng bootloader",
  "maxBoot": "Pinakamalaking kasyang bootloader",
  "method": "Binasa gamit ang",
  "patcherError": "ipodpatcher",
  "directError": "Direktang pagbasa",
  "refused": "Tinanggihan"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Ibang iPod (modelo {number})",
 "formatWin": "Windows (FAT32), “winpod”",
 "formatMac": "Mac (HFS+), “macpod”",
 "bootloaderYes": "{name, select, none {Naka-install, {n, plural, one {# byte} other {# byte}}} other {Naka-install, {n, plural, one {# byte} other {# byte}} ({name})}}",
 "bootloaderNo": "Hindi naka-install",
 "bootloaderUnknown": "Hindi alam: hindi mabasa ang disk",
 "bytes": "{n, plural, one {# byte} other {# byte}}",
 "osos": "nasa {offset}, {length} ang haba, bootloader sa +{entry}",
 "methods": {
  "authopen": "authopen ng macOS",
  "direct": "direktang pagbasa",
  "helper": "ang helper",
  "classic": "ang sariling mga file ng iPod"
 },
 "run": {
  "headUpdate": "Ina-update sa {version}",
  "headFinish": "Tinatapos ang update sa {version}",
  "headFolder": "Nag-iinstall mula sa folder",
  "sub": "Panatilihing nakakonekta ang iPod.",
  "files": {
   "now": "Dina-download ang {version}",
   "nowFolder": "Sinusuri ang mga file",
   "done": "Na-download at nasuri",
   "doneFolder": "Nasuri ang mga file"
  },
  "ipod": {
   "now": "Sinusuri ang iPod",
   "nowNote": {
    "mac": "Hinihingi ng macOS ang iyong password",
    "windows": "Humihingi ng pahintulot ang Windows",
    "linux": "Humihingi ang system ng password mo"
   },
   "done": "Nasuri ang iPod",
   "doneNote": "{model, select, photo {iPod photo, handa na sa update} classic {iPod classic, handa na sa update} other {iPod Video, handa na sa update}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, handa na para sa RockWheel} classic {iPod classic, handa na para sa RockWheel} other {iPod Video, handa na para sa RockWheel}}"
  },
  "erase": {
   "now": "Binubura ang iPod at ifino-format para sa Windows",
   "nowNote": "Huwag tanggalin ang iPod",
   "done": "Nabura at na-format para sa Windows",
   "checked": "{model, select, photo {iPod photo, naka-format para sa Mac} classic {iPod classic, handa nang i-format} other {iPod Video, naka-format para sa Mac}}"
  },
  "prepare": {
   "now": "Inihahanda ang iPod para buksan ang RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Humihingi ulit ng pahintulot ang Windows"
   },
   "done": "Handa na ang iPod na buksan ang RockWheel",
   "doneNote": "Mananatili rin ang sariling firmware ng iPod"
  },
  "copy": "Kinokopya ang RockWheel {version}",
  "check": "Sinusuri ang kopya",
  "eject": {
   "mac": "Ini-eject",
   "windows": "Ligtas na tinatanggal"
  },
  "filesOf": "{total, plural, one {{done} sa # file} other {{done} sa # file}}",
  "mbOf": "{done} sa {total} MB",
  "stop": "Itigil",
  "stopping": "Titigil pagkatapos ng file na ito…"
 },
 "done": {
  "head": "Nasa iyong iPod na ang RockWheel {version}",
  "ejected": {
   "mac": "Na-eject na ang iPod.",
   "windows": "Ligtas nang natanggal ang iPod."
  },
  "next": "Tanggalin ang iPod. Kusa itong magre-restart sa {version}.",
  "firstSteps": {
   "mac": [
    "Tanggalin ang iPod. Kung hindi ito kusang mag-restart, pindutin nang matagal ang Menu at ang gitnang button hanggang mag-restart.",
    "Ikonekta ito ulit. Lalabas ito sa Finder bilang iPod: doon i-sync ang iyong musika. Huwag piliin ang Restore sa Finder: binubura nito ang iPod at tinatanggal ang RockWheel.",
    "Tanggalin ito. Naglo-load ang aklatan habang tumatakbo ang progress bar."
   ],
   "windows": [
    "Tanggalin ang iPod. Kung hindi ito kusang mag-restart, pindutin nang matagal ang Menu at ang gitnang button hanggang mag-restart.",
    "Ikonekta ito ulit. Lalabas ito sa iTunes bilang iPod: doon i-sync ang iyong musika. Huwag piliin ang Restore sa iTunes: binubura nito ang iPod at tinatanggal ang RockWheel.",
    "Tanggalin ito. Naglo-load ang aklatan habang tumatakbo ang progress bar."
   ],
   "linux": [
    "Tanggalin ang iPod. Kung hindi ito kusang mag-restart, pindutin nang matagal ang Menu at ang gitnang button hanggang mag-restart.",
    "Ikonekta ito ulit. I-sync ang musika mo gamit ang Finder sa Mac o iTunes sa PC, o kopyahin ang mga kanta rito sa file manager mo: idaragdag ito ng iPod sa library nito. Huwag itong i-restore: binubura nito ang iPod at tinatanggal ang RockWheel.",
    "Tanggalin ito. Naglo-load ang aklatan habang tumatakbo ang progress bar."
   ]
  },
  "convertedStep": "Ikonekta ito ulit. Lalabas ito sa Finder bilang iPod: doon ito i-sync, at babalik ang musika mo mula sa Mac. Huwag piliin ang Restore sa Finder: binubura nito ang iPod at tinatanggal ang RockWheel.",
  "firstNote": "{model, select, photo {Para buksan ang orihinal na firmware, i-on ang Hold switch habang nagbubukas ito.} classic {Para buksan ang software ng Apple sa halip, i-on ang Hold switch habang nagbubukas ito.} other {Para buksan ang orihinal na firmware, halimbawa para sa video, i-on ang Hold switch habang nagbubukas ito.}}",
  "rewritten": "{n, plural, one {# file ang isinulat nang dalawang beses: hindi pareho ang nabasa sa unang kopya.} other {# file ang isinulat nang dalawang beses: hindi pareho ang nabasa sa unang kopya.}}",
  "gamesMissing": "Walang dagdag na laro ang mga file na ito, kaya hindi ginalaw ang mga laro.",
  "button": "Tapos",
  "classicNote": {
   "mac": "Huwag piliin ang Update o Restore sa Finder: inaalis ng Update ang bootloader ng RockWheel, at binubura ng Restore ang iPod.",
   "windows": "Huwag piliin ang Update o Restore sa iTunes: inaalis ng Update ang bootloader ng RockWheel, at binubura ng Restore ang iPod.",
   "linux": "Huwag piliin ang Update o Restore sa Finder o iTunes: inaalis ng Update ang bootloader ng RockWheel, at binubura ng Restore ang iPod."
  },
  "bootloaderOffered": "Maaaring hindi pa sariling bootloader ng RockWheel ang bootloader ng iPod na ito: inilalagay ito ng I-install Muli ang Bootloader… sa pamamagitan ng update mode ng iPod.",
  "bootloaderIfApple": "Tanggalin ang iPod. Na-update na ang mga file nito. Kung software ng Apple ang buksan nito pagkatapos, ilalagay ng I-install Muli ang Bootloader… ang bootloader ng RockWheel.",
  "rockboxBootloaderStays": "Tanggalin ang iPod. Na-update na ang mga file nito, at binubuksan ang mga ito ng bootloader ng Rockbox kung naroon ito. Papalitan ito ng I-install Muli ang Bootloader… ng sa RockWheel, na ilalagay rin kung software ng Apple ang magbukas sa halip.",
  "descriptionUnread": {
   "mac": "Ipapakita ng Finder ang iPod na ito bilang modelong 120 GB: hindi nabasa ng RockWheel ngayon kung paano inilalarawan ng iPod ang sarili nito. Para maayos ito, ikonekta itong muli sa disk mode ng Apple at patakbuhin ang RockWheel.",
   "windows": "Ipapakita ng iTunes ang iPod na ito bilang modelong 120 GB: hindi nabasa ng RockWheel ngayon kung paano inilalarawan ng iPod ang sarili nito. Para maayos ito, ikonekta itong muli sa disk mode ng Apple, patakbuhin ang RockWheel at payagan ito kapag nagtanong ang Windows.",
   "linux": "Ipapakita ng Finder at iTunes ang iPod na ito bilang modelong 120 GB: hindi nabasa ng RockWheel ngayon kung paano inilalarawan ng iPod ang sarili nito. Para maayos ito, ikonekta itong muli sa disk mode ng Apple, patakbuhin ang RockWheel at ibigay ang password mo kapag hiningi."
  },
  "descriptionUnsaved": {
   "mac": "Ipapakita ng Finder ang iPod na ito bilang modelong 120 GB: hindi na-save ng RockWheel kung paano inilalarawan ng iPod ang sarili nito.",
   "windows": "Ipapakita ng iTunes ang iPod na ito bilang modelong 120 GB: hindi na-save ng RockWheel kung paano inilalarawan ng iPod ang sarili nito.",
   "linux": "Ipapakita ng Finder at iTunes ang iPod na ito bilang modelong 120 GB: hindi na-save ng RockWheel kung paano inilalarawan ng iPod ang sarili nito."
  }
 },
 "errors": {
  "no_room": {
   "head": "Kailangan pa ng iPod ng {short_mb} MB na bakanteng espasyo",
   "text": {
    "mac": "Magbakante ng kaunti (magtanggal ng ilang album sa Finder) at subukan ulit. Walang binago sa iPod.",
    "windows": "Magbakante ng kaunti (magtanggal ng ilang album sa iTunes) at subukan ulit. Walang binago sa iPod.",
    "linux": "Magbakante ng espasyo (magtanggal ng kaunting musika sa iPod) at subukan ulit. Walang binago sa iPod."
   }
  },
  "download": {
   "head": "Hindi ma-download ang RockWheel",
   "text": "Suriin ang koneksyon sa internet at pindutin ang Magpatuloy."
  },
  "damaged": {
   "head": "Sira ang na-download",
   "text": "Hindi tugma ang mga checksum nito, kaya walang kinopya. Subukan ulit mamaya."
  },
  "unknown_bootloader": {
   "head": "Hindi ang inaasahang bootloader",
   "text": "Hindi kilala ng app na ito ang bootloader ng release. Walang kinopya."
  },
  "missing": {
   "head": "Walang RockWheel para sa iPod na ito ang folder na iyon",
   "text": "Pumili ng release folder ng RockWheel, o ng build folder na may rockbox.zip."
  },
  "no_build": {
   "head": "Walang RockWheel para sa iPod na ito ang release na ito",
   "text": "Mag-install mula sa folder na may RockWheel para sa iPod na ito, o maghintay ng release na mayroon nito. Walang binago."
  },
  "archive": {
   "head": "Hindi mabasa ang mga file",
   "text": "Sira ang archive ng firmware o hindi ito RockWheel para sa iPod na ito. Walang kinopya."
  },
  "files": {
   "head": "Hindi mabasa ang mga file",
   "text": "Kopyahin ang ulat para sa isang issue."
  },
  "no_ipod": {
   "head": "Hindi nakakonekta ang iPod",
   "text": "Ikonekta ito at pindutin ang Magpatuloy."
  },
  "no_volume": {
   "head": "Wala ang music volume ng iPod",
   "text": "Maghintay sandali, o tanggalin ang iPod at ikonekta ulit, saka pindutin ang Magpatuloy."
  },
  "more_than_one": {
   "head": "Higit sa isang iPod ang nakakonekta",
   "text": "Iwan lang ang iPod na gagamitin sa pag-install."
  },
  "mac_formatted": {
   "head": {
    "mac": "Naka-format para sa Mac ang iPod na ito",
    "windows": "Hindi naka-format para sa Windows ang iPod na ito"
   },
   "text": {
    "mac": "Kailangan ng RockWheel ang format ng Windows (FAT32). Bumalik at piliin ang Burahin at I-install ang RockWheel… para palitan ito. Walang binago.",
    "windows": "Kailangan ng RockWheel ang Windows format (FAT32). I-restore ang iPod sa iTunes sa PC na ito: magiging FAT32 ito, pero mabubura. Walang binago.",
    "linux": "Kailangan ng RockWheel ang format ng Windows (FAT32), at sa Linux hindi pa kayang palitan ng app na ito ang format. I-restore ang iPod sa iTunes sa isang Windows PC, o palitan ang format gamit ang RockWheel sa Mac. Walang binago."
   }
  },
  "erase_failed": {
   "head": "Hindi nabura ang iPod",
   "text": "Hindi na-save ang bagong format: gaya pa rin ng dati ang iPod, naka-format para sa Mac at nandoon ang musika mo. Ikonekta itong muli at subukan ulit."
  },
  "erase_half": {
   "head": "Kalahati lang ang nabura sa iPod",
   "text": "Wala nang buong format sa disk nito. I-restore ito sa Finder: piliin ang iPod at i-click ang Restore iPod, para maibalik ang software ng Apple at ang format ng Mac. Pagkatapos, patakbuhin muli ang RockWheel. Kung hindi nakikita ng Finder ang iPod, ilagay muna ito sa disk mode: pindutin nang matagal ang Menu at Select hanggang mag-restart ito, saka ang Select at Play."
  },
  "format_failed": {
   "head": "Hindi na-format ang iPod",
   "text": "Nabura na ito, at hindi naisulat ang bago nitong volume para sa musika. I-restore ito sa Finder: piliin ang iPod at i-click ang Restore iPod. Pagkatapos, patakbuhin muli ang RockWheel."
  },
  "erase_not_seen": {
   "head": "Hindi pa nakikita ng Mac ang bagong format ng iPod",
   "text": "Nabura na ang iPod at na-format para sa Windows, at tumatakbo pa rin dito ang software ng Apple. Tanggalin ito, ikonekta muli at patakbuhin ang RockWheel: doon magpapatuloy ang pag-install. Kapag naka-install na ang RockWheel, i-sync ang iPod sa Finder para maibalik ang musika mo."
  },
  "convert_refused": {
   "head": "Hindi mapalitan ng RockWheel ang format ng iPod na ito",
   "text": "Hindi nakaayos ang disk nito gaya ng inaasahan ng RockWheel para sa isang iPod Video, photo o classic, kaya walang nabura. Kopyahin ang ulat para sa isang issue."
  },
  "not_supported": {
   "head": "Hindi suportado ang iPod na ito",
   "text": "Gumagana ang RockWheel sa iPod Video (ika-5 at ika-5.5 na henerasyon), sa iPod photo at sa iPod classic. Walang binago."
  },
  "not_supported_layout": {
   "head": "Hindi suportado ang iPod na ito",
   "text": {
    "mac": "Gumagana ang RockWheel sa iPod Video (ika-5 at ika-5.5 na henerasyon) at sa iPod photo, at hindi nakaayos ang disk ng iPod na ito tulad ng sa kanila. Kung isa ito sa kanila, i-restore ito sa Finder (buburahin nito ito), saka i-install ang RockWheel. Walang binago.",
    "windows": "Gumagana ang RockWheel sa iPod Video (ika-5 at ika-5.5 na henerasyon) at sa iPod photo, at hindi nakaayos ang disk ng iPod na ito tulad ng sa kanila. Kung isa ito sa kanila, i-restore ito sa iTunes o Apple Devices (buburahin nito ito), saka i-install ang RockWheel. Walang binago.",
    "linux": "Gumagana ang RockWheel sa iPod Video (ika-5 at ika-5.5 na henerasyon) at sa iPod photo, at hindi nakaayos ang disk ng iPod na ito gaya ng sa kanila. Kung isa ito sa kanila, i-restore ito sa Finder sa Mac o sa iTunes sa PC (binubura nito ito), pagkatapos ay i-install ang RockWheel. Walang binago."
   }
  },
  "old_firmware": {
   "head": "Kailangan muna ng iPod na ito ang pinakabagong software ng Apple",
   "text": {
    "mac": "May software ito ng Apple na {has}, at kailangan ng RockWheel ang {needs}. Piliin ang iPod sa Finder at i-click ang Update, hindi Restore: pinapanatili ng Update ang musika mo. Pagkatapos, patakbuhin muli ang RockWheel. Walang binago.",
    "windows": "May software ito ng Apple na {has}, at kailangan ng RockWheel ang {needs}. Piliin ang iPod sa iTunes at i-click ang Update, hindi Restore: pinapanatili ng Update ang musika mo. Pagkatapos, patakbuhin muli ang RockWheel. Walang binago.",
    "linux": "May software ito ng Apple na {has}, at kailangan ng RockWheel ang {needs}. Piliin ang iPod sa Finder sa Mac o sa iTunes sa PC at i-click ang Update, hindi Restore: pinapanatili ng Update ang musika mo. Pagkatapos, patakbuhin muli ang RockWheel. Walang binago."
   },
   "classicWhy": "I-update ito bago ilagay ang RockWheel: inaalis ng susunod na Update ang bootloader ng RockWheel."
  },
  "unreadable": {
   "head": "Hindi mabasa ang iPod",
   "text": "Ikonekta ito ulit at pindutin ang Magpatuloy."
  },
  "not_allowed": {
   "head": "Hindi tinanggap ang password",
   "text": {
    "mac": "Kailangan ang password ng administrator para mabasa at maihanda ang disk ng iPod. Walang binago.",
    "windows": "Kailangan ang password ng administrator para mabasa at maihanda ang disk ng iPod. Walang binago.",
    "linux": "Kailangan ang password ng administrator para mabasa at maihanda ang disk ng iPod. Walang binago. Kung wala ka pang naitakdang password para sa account na ito, gaya sa bagong Steam Deck, buksan ang Konsole at i-type ang passwd."
   }
  },
  "no_password": {
   "head": "Hindi nakahingi ang system ng password mo",
   "text": "Kailangan ng password mo para mabuksan ang disk ng iPod. Sa Steam Deck, magtakda muna ng isa: buksan ang Konsole at i-type ang passwd. Pagkatapos, subukan ulit. Walang binago."
  },
  "no_udisks": {
   "head": "Kailangan ng RockWheel ang udisks2",
   "text": "Hinahanap at binubuksan nito ang iPod sa pamamagitan ng udisks2, na hindi tumatakbo sa computer na ito. I-install ang udisks2 package ng system mo, o i-install ang RockWheel gamit ang script sa terminal."
  },
  "no_bootloader_file": {
   "head": "Hindi kayang ihanda ng mga file na ito ang bagong iPod",
   "text": "Kailangan ng unang install ang bootloader ng release para sa iPod na ito. Pumili ng release folder, o i-install ang pinakabagong release. Walang binago."
  },
  "prepare_refused": {
   "head": "Hindi maihanda ang iPod",
   "text": "Hindi inaasahan ang ayos ng firmware nito. Kopyahin ang ulat para sa isang issue. Walang binago."
  },
  "restore_ipod": {
   "head": "Hindi ma-install ang RockWheel sa firmware ng iPod na ito",
   "text": {
    "mac": "Ang partition ng firmware nito ay nakaayos sa paraang hindi ligtas na mababago ng installer, kaya walang binago. Ang pag-restore ng iPod sa Finder ay muling nag-aayos nito: piliin ito at i-click ang Restore iPod. Binubura nito ang iPod at inaalis ang mga pagbabagong ginawa ng ibang app sa software ng Apple nito; pagkatapos, i-sync muli ang iyong musika. Saka i-install ang RockWheel.",
    "windows": "Ang partition ng firmware nito ay nakaayos sa paraang hindi ligtas na mababago ng installer, kaya walang binago. Ang pag-restore ng iPod sa iTunes o Apple Devices ay muling nag-aayos nito. Binubura nito ang iPod at inaalis ang mga pagbabagong ginawa ng ibang app sa software ng Apple nito; pagkatapos, i-sync muli ang iyong musika. Saka i-install ang RockWheel.",
    "linux": "Nakaayos ang firmware partition nito sa paraang hindi ligtas na mababago ng installer, kaya walang binago. Inaayos itong muli ng pag-restore ng iPod sa Finder sa Mac o sa iTunes sa PC. Binubura nito ang iPod at tinatanggal ang mga binago ng ibang app sa software ng Apple dito; ibalik ang musika mo pagkatapos. Saka i-install ang RockWheel."
   }
  },
  "cut_short": {
   "head": "Naputol ang huling pag-install",
   "text": {
    "mac": "Sira o nawawala ang kopya sa computer na ito ng binago ng pag-install na iyon, kaya hindi ito matatapos o maibabalik ng RockWheel. Maaaring kalahati lang ang nabago sa firmware ng iPod: i-restore ang iPod sa Finder (piliin ito at i-click ang Restore iPod; buburahin nito ito), saka i-install ang RockWheel.",
    "windows": "Sira o nawawala ang kopya sa computer na ito ng binago ng pag-install na iyon, kaya hindi ito matatapos o maibabalik ng RockWheel. Maaaring kalahati lang ang nabago sa firmware ng iPod: i-restore ang iPod sa iTunes o Apple Devices (buburahin nito ito), saka i-install ang RockWheel.",
    "linux": "Sira o wala ang kopya sa computer na ito ng binago ng install na iyon, kaya hindi ito matatapos o maibabalik ng RockWheel. Maaaring kalahating nabago ang firmware ng iPod: i-restore ang iPod sa Finder sa Mac o sa iTunes sa PC (binubura nito ito), pagkatapos ay i-install ang RockWheel."
   }
  },
  "backup": {
   "head": "Hindi makapagtabi ng backup ang RockWheel",
   "text": "Nagtatabi muna ito sa computer na ito ng kopya ng babaguhin nito, at hindi ito nagawa. Walang binago."
  },
  "backup_room": {
   "head": "Walang puwang para sa backup sa computer na ito",
   "text": "Bago baguhin ang iPod, nagtatabi ang RockWheel sa computer na ito ng kopya ng babaguhin nito, at kailangan nito ng {short_mb} MB na bakanteng espasyo. Magbakante ng kaunting espasyo at pindutin ang Magpatuloy. Walang binago."
  },
  "unmount": {
   "head": "Ginagamit ang iPod",
   "text": "{by, select, none {Isara ang anumang window sa iPod at pindutin ang Magpatuloy. Walang binago.} other {Ginagamit ng {by} ang iPod. Isara ito at pindutin ang Magpatuloy. Walang binago.}}"
  },
  "rolled_back": {
   "head": "Hindi maihanda ang iPod",
   "text": "Hindi pareho ang nabasa sa isinulat, kaya ibinalik ng RockWheel ang iPod sa dati. Ikonekta ito ulit at pindutin ang Magpatuloy para subukan ulit."
  },
  "restore_failed": {
   "head": "Kalahati lang ang naihanda sa iPod",
   "text": "Itinabi ng RockWheel sa computer na ito ang binago nito. Ikonekta ulit ang iPod at pindutin ang Magpatuloy: tatapusin o babawiin muna nito ang pagbabago. Kung hindi magbukas ang iPod habang hinihintay ito, gumagana pa rin ang disk mode nito: pindutin nang matagal ang gitnang button at Play habang nagre-restart ito."
  },
  "backup_copy": {
   "head": "Hindi maitabi ng RockWheel ang backup nito",
   "text": "Hindi makopya ang backup ng iPod sa sariling folder ng app, kaya naiwan ito kung saan sinasabi ng ulat. Kopyahin ang ulat para sa isang issue."
  },
  "fda_refused": {
   "head": "Tinatanggihan pa rin ng macOS ang disk ng iPod",
   "text": "Naka-on ang Full Disk Access, pero hindi pa rin pinayagan ng macOS ang RockWheel na maabot ang disk ng iPod. Kopyahin ang ulat para sa isang issue. Walang binago."
  },
  "prepare_failed": {
   "head": "Hindi maihanda ang iPod",
   "text": "Walang binago sa iPod. Sinasabi ng Mga Detalye kung bakit; pindutin ang Magpatuloy para subukan ulit, at kopyahin ang ulat kung maulit ito."
  },
  "check_unknown": {
   "head": "Hindi mabasa ang disk ng iPod",
   "text": "Ikonekta ulit ang iPod at pindutin ang Magpatuloy. Walang binago."
  },
  "check_failed": {
   "head": "Hindi masuri ang iPod",
   "text": "Ikonekta ulit ang iPod at pindutin ang Magpatuloy. Walang binago."
  },
  "ipod_changed": {
   "head": "Nagbago ang iPod",
   "text": "Ikonekta lang ang iPod na sinimulan mo, saka subukan ulit."
  },
  "write": {
   "head": "Huminto ang pagkopya",
   "text": "Ikonekta ulit ang iPod at pindutin ang Magpatuloy: dito na matatapos ang update. Hanggang doon, ang dating bersyon ang binubuksan ng iPod."
  },
  "full": {
   "head": "Puno na ang iPod",
   "text": "Magbakante ng espasyo at pindutin ang Magpatuloy. Hanggang doon, ang dating bersyon ang binubuksan ng iPod."
  },
  "read": {
   "head": "Hindi mabasa ulit ang kopya",
   "text": "Ikonekta ulit ang iPod at pindutin ang Magpatuloy para masuri ulit ito."
  },
  "remount": {
   "head": "Hindi masuri ang kopya",
   "text": "{by, select, none {Isara ang anumang Finder window sa iPod at pindutin ang Magpatuloy.} other {Ginagamit ng {by} ang iPod. Isara ito at pindutin ang Magpatuloy.}}",
   "lost": "Hindi na-mount ulit ang music volume ng iPod matapos itong i-unmount ng RockWheel para sa pagsusuri. Ikonekta ulit ang iPod at pindutin ang Magpatuloy para masuri ulit ang kopya.",
   "otherDisk": "Bumalik ang volume ng iPod sa isang disk na hindi matiyak ng RockWheel kung ito nga ang iPod, kaya walang binasa mula rito. Ikonekta lang ang iPod na sinimulan mo, saka pindutin ang Magpatuloy.",
   "busy": "Nanatiling ginagamit ang volume ng iPod, kaya hindi ito ma-unmount para sa pagsusuri, at hindi sinabi ng macOS kung ano ang gumagamit dito. Isara ang anumang app na maaaring gumagamit ng iPod at pindutin ang Magpatuloy."
  },
  "mismatch": {
   "head": "Hindi tumugma ang kopya, nang dalawang beses",
   "text": "Iba ang nabasa sa isang file matapos itong isulat ulit. Baka may problema sa disk ang iPod: kopyahin ang ulat para sa isang issue, saka pindutin ang Magpatuloy para subukan nang isa pang beses."
  },
  "generic": {
   "head": "May nangyaring mali",
   "text": "Kopyahin ang ulat para sa isang issue."
  },
  "afterErase": "Nabura na ang iPod at nasa format na ng Windows; tumatakbo pa rin dito ang software ng Apple. Pindutin ang Magpatuloy para i-install ang RockWheel. Kapag naka-install na, i-sync ang iPod sa Finder para maibalik ang musika mo.",
  "erasedNote": "Nabura na ang iPod at nasa format na ng Windows: kapag naka-install na ang RockWheel, i-sync ito sa Finder para maibalik ang musika mo.",
  "nothingChanged": "Walang binago.",
  "cancelledHead": "Kinansela ang dialog ng password",
  "classic_erase_failed": {
   "head": "Hindi mabura ang iPod",
   "text": "Hindi tumalab ang bagong format nito: gaya pa rin ng dati ang iPod, kasama ang musika mo. Ikonekta ito ulit at subukan ulit."
  },
  "classic_unfinished": {
   "head": "Hindi natapos ang paglipat ng iPod sa Windows format",
   "text": "Nabura na ang iPod. Ikonekta itong muli sa disk mode ng Apple at patakbuhin ang RockWheel: ifo-format nito ang iPod nang isa pang beses. Huwag itong i-format sa Windows."
  },
  "classic_damaged": {
   "head": "Hindi maibalik ang disk ng iPod sa dati",
   "text": "Nabura na ang iPod. I-restore ito sa Finder o iTunes: ifo-format ulit nito ang iPod, at ibabalik ng pag-sync ang musika mo. Kopyahin ang ulat para sa isang issue."
  },
  "classic_not_seen": {
   "head": "Hindi pa nakikita ng computer ang bagong format ng iPod",
   "text": "Nabura na ang iPod at naka-format para sa Windows. Tanggalin ito, ikonekta itong muli sa disk mode ng Apple at patakbuhin ang RockWheel: doon ito magpapatuloy sa pag-install."
  },
  "remove_failed": {
   "head": "Hindi maalis ang RockWheel",
   "text": "Walang binago. Sinasabi ng Mga Detalye kung bakit."
  },
  "remove_damaged": {
   "head": "Maaaring sira ang firmware partition ng iPod",
   "text": "Hindi pareho ang nabasa pabalik sa naisulat, at hindi maibalik ang lumang laman. I-restore ang iPod sa Finder o iTunes: buburahin nito ang iPod, at ibabalik ng pag-sync ang musika mo. Kopyahin ang ulat para sa isang issue."
  },
  "remove_nothing": {
   "head": "Walang bootloader ng RockWheel sa iPod na ito",
   "text": "Binubuksan na nito ang software ng Apple. Walang binago."
  }
 },
 "stopped": {
  "head": "Itinigil",
  "text": "Hindi pa tapos ang update. Hangga’t hindi ito tapos, ang dating bersyon ang binubuksan ng iPod. Iaalok ng app na tapusin ito sa susunod.",
  "textEarly": "Walang binago sa iPod."
 },
 "copyReport": "Kopyahin ang Ulat",
 "copied": "Nakopya",
 "continueButton": "Magpatuloy",
 "finishButton": "Tapusin ang Update",
 "back": "Bumalik",
 "details": "Mga Detalye",
 "fda": {
  "head": "Payagan ang RockWheel na maabot ang disk ng iPod",
  "text": "Hindi pinayagan ng macOS ang RockWheel na basahin o ihanda ang disk ng iPod, kahit may password mo. Kailangan nito ng Full Disk Access nang isang beses:",
  "steps": [
   "Buksan ang System Settings › Privacy & Security › Full Disk Access.",
   "I-on ang RockWheel. Kung wala ito sa listahan, idagdag ito gamit ang +: nasa Applications ito.",
   "Kung hilingin ng macOS na isara ang RockWheel, payagan ito, at buksan ulit.",
   "Pindutin ang Subukan Ulit."
  ],
  "open": "Buksan ang Settings",
  "again": "Subukan Ulit",
  "note": "Para lang sa disk ng iPod ito ginagamit ng RockWheel. Puwede mong i-off ulit ang access pagkatapos."
 },
 "options": {
  "head": "Mga Opsyon",
  "games": {
   "title": "Mga dagdag na laro",
   "text": "Walong laro mula sa Rockbox sa Mga Dagdag › Laro, na naa-update sa bawat update.",
   "always": "Laging nandiyan ang mga larong {games}.",
   "pendingOn": "Idaragdag ang mga dagdag na laro kapag nag-install o nag-update ka.",
   "pendingOff": "Tatanggalin ang mga dagdag na laro kapag nag-install o nag-update ka.",
   "pendingAdd": "{n, plural, one {Idaragdag ang larong {games} kapag nag-install o nag-update ka.} other {Idaragdag ang mga larong {games} kapag nag-install o nag-update ka.}}",
   "pendingDrop": "{n, plural, one {Tatanggalin ang larong {games} kapag nag-install o nag-update ka.} other {Tatanggalin ang mga larong {games} kapag nag-install o nag-update ka.}}",
   "noIpod": "Ikonekta ang iPod para pumili.",
   "noGames": "Walang dagdag na laro para sa iPod na ito ang pinakabagong release.",
   "names": {
    "2048": "2048",
    "bubbles": "Bubbles",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Ladrilyo",
    "solitaire": "Solitaryo",
    "jewels": "Mga Hiyas",
    "minesweeper": "Minesweeper",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Mga folder ng playlist",
   "text": {
    "mac": "Hindi sini-sync ng Finder ang mga folder ng playlist sa iPod na ito. Dalhin ang mga ito mula sa Music, at lalabas ang mga ito pagkatapos ng susunod mong sync.",
    "windows": "Hindi sini-sync ng iTunes ang mga folder ng playlist sa iPod na ito. Dalhin ang mga ito mula sa iTunes, at lalabas ang mga ito pagkatapos ng susunod mong sync."
   },
   "more": {
    "mac": "Kapag binago mo ang iyong mga folder, dalhin ulit ang mga ito. Ang mga pangalan lang ng folder at kung aling mga playlist ang nasa loob ang napupunta sa iPod.",
    "windows": "Kapag binago mo ang iyong mga folder, dalhin ulit ang mga ito. Ang mga pangalan lang ng folder at kung aling mga playlist ang nasa loob ang napupunta sa iPod."
   },
   "hint": {
    "mac": "Magtatanong nang isang beses ang macOS kung puwedeng basahin ng RockWheel ang iyong mga playlist sa Music.",
    "windows": "Kailangan nito ang iTunes mula sa website ng Apple: hindi mabasa ang galing sa Microsoft Store."
   },
   "go": {
    "mac": "Dalhin Mula sa Music",
    "windows": "Dalhin Mula sa iTunes"
   },
   "reading": {
    "mac": "Binabasa ang iyong mga playlist sa Music…",
    "windows": "Binabasa ang iyong mga playlist sa iTunes…"
   },
   "done": "{folders, plural, one {# folder na may {playlists, plural, one {# playlist} other {# playlist}} ang napunta sa iPod. Lalabas ito pagkatapos ng susunod mong sync.} other {# folder na may {playlists, plural, one {# playlist} other {# playlist}} ang napunta sa iPod. Lalabas ang mga ito pagkatapos ng susunod mong sync.}}",
   "none": {
    "mac": "Walang folder ng playlist sa Music, kaya walang isinulat: mananatili sa iPod ang mga folder na mayroon ito. Kung kabubukas lang ng Music, hintaying mag-load ang iyong aklatan, saka subukan ulit.",
    "windows": "Walang folder ng playlist sa iTunes, kaya walang isinulat: mananatili sa iPod ang mga folder na mayroon ito. Kung kabubukas lang ng iTunes, hintaying mag-load ang iyong aklatan, saka subukan ulit."
   },
   "needsRockWheel": "I-install muna ang RockWheel, dahil napupunta ang mga folder sa sarili nitong folder sa iPod.",
   "openAutomation": "Buksan ang Settings",
   "errors": {
    "not_allowed": {
     "mac": "Hindi pinapayagan ang RockWheel na basahin ang Music. Sa System Settings › Privacy & Security › Automation, i-on ang Music sa ilalim ng RockWheel, saka subukan ulit. Walang isinulat.",
     "windows": "Tumanggi ang iTunes. Walang isinulat."
    },
    "no_answer": {
     "mac": "Hindi sumagot ang Music. Buksan ang Music, isara ang anumang window na ipinapakita nito, saka subukan ulit. Walang isinulat.",
     "windows": "Hindi sumagot ang iTunes. Buksan ang iTunes, isara ang anumang window na ipinapakita nito, saka subukan ulit. Walang isinulat."
    },
    "no_itunes": "Hindi maabot ang iTunes. I-install ang iTunes mula sa website ng Apple (hindi mabasa ang galing sa Microsoft Store), buksan ito nang isang beses, saka subukan ulit. Walang isinulat.",
    "unreadable": {
     "mac": "Hindi mabasa ang sagot ng Music. Walang isinulat.",
     "windows": "Hindi mabasa ang sagot ng iTunes. Walang isinulat."
    },
    "failed": {
     "mac": "Nabigo ang pagbasa ng mga playlist sa Music. Walang isinulat.",
     "windows": "Nabigo ang pagbasa ng mga playlist sa iTunes. Walang isinulat."
    },
    "no_rockwheel": "I-install muna ang RockWheel: napupunta ang mga folder sa sarili nitong folder sa iPod. Walang isinulat.",
    "no_ipod": "Ikonekta ang iPod, saka subukan ulit. Walang isinulat.",
    "more_than_one": "Higit sa isang iPod ang nakakonekta. Iwan lang ang isa, saka subukan ulit. Walang isinulat.",
    "mac_formatted": "Kailangan muna ng iPod na ito ang Windows format (FAT32). Walang isinulat.",
    "no_volume": "Wala ang music volume ng iPod. Maghintay sandali, saka subukan ulit. Walang isinulat.",
    "ipod_changed": "Nagbago ang iPod habang binabasa ang mga playlist. Ikonekta ito ulit, saka subukan ulit. Walang isinulat.",
    "write": "Hindi maisulat sa iPod ang mga folder. Ikonekta ito ulit, saka dalhin ulit ang mga ito.",
    "generic": "May nangyaring mali. Walang isinulat."
   }
  },
  "covers": {
   "title": "Mga pabalat",
   "line": {
    "awaitingSync": "Hindi pa naka-sync ang mga pabalat. I-sync ang iyong iPod.",
    "waiting": "{n, plural, one {# pabalat ang hindi pa naka-sync. Mag-sync muli.} other {# pabalat ang hindi pa naka-sync. Mag-sync muli.}}",
    "cantShow": "{n, plural, =1 {1 pabalat ang hindi maipakita sa iPod. I-click ang button sa ibaba para gumawa ng kopyang maipapakita nito.} one {# pabalat ang hindi maipakita sa iPod. I-click ang button sa ibaba para gumawa ng mga kopyang maipapakita nito.} other {# pabalat ang hindi maipakita sa iPod. I-click ang button sa ibaba para gumawa ng mga kopyang maipapakita nito.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# kanta ang walang pabalat sa Music. Idagdag ito sa Music, saka mag-sync.} other {# kanta ang walang pabalat sa Music. Idagdag ito sa Music, saka mag-sync.}}",
     "windows": "{n, plural, one {# kanta ang walang pabalat sa iTunes. Idagdag ito sa iTunes, saka mag-sync.} other {# kanta ang walang pabalat sa iTunes. Idagdag ito sa iTunes, saka mag-sync.}}",
     "linux": "{n, plural, one {# kanta ang walang pabalat sa app na ginagamit mo sa pag-sync. Idagdag ito roon, saka mag-sync.} other {# kanta ang walang pabalat sa app na ginagamit mo sa pag-sync. Idagdag ito roon, saka mag-sync.}}"
    },
    "blurry": "Malabo ang ilang pabalat sa pangunahing menu. Piliin ang Gawing Muli ang Naka-sync na Pabalat sa iPod, saka mag-sync.",
    "allFine": "Nasa iPod ang lahat ng pabalat."
   },
   "go": "Gumawa ng pabalat para sa mga kantang idinagdag nang mano-mano",
   "goCount": "{n, plural, one {Gumawa ng pabalat para sa # kantang idinagdag nang mano-mano} other {Gumawa ng pabalat para sa # kantang idinagdag nang mano-mano}}",
   "synced": "Kinukuha ng mga naka-sync na kanta ang kanilang pabalat mula sa iyong computer.",
   "allSynced": "Naka-sync ang lahat ng kanta sa iPod na ito. Galing sa iyong computer ang kanilang pabalat."
  },
  "extcovers": {
   "hint": "Galing ang mga larawan sa mga kanta mismo, o sa cover.jpg o folder.jpg na katabi nila.",
   "stop": "Itigil",
   "stopping": "Itinitigil…",
   "reading": "Binabasa ang mga kanta sa iPod…",
   "readingCount": "Binabasa ang mga kanta sa iPod… {done} sa {total}",
   "making": "Ginagawa ang mga pabalat… {done} sa {total}",
   "writing": "Isinusulat ang mga pabalat sa iPod…",
   "done": "{n, plural, one {# pabalat ang napunta sa iPod.} other {# pabalat ang napunta sa iPod.}}",
   "leftOut": "{n, plural, one {# ang hindi nagkasya. Gagawin ito ng iPod nang mag-isa kung kaya nito.} other {# ang hindi nagkasya. Gagawin ng iPod nang mag-isa ang mga kaya nito.}}",
   "clashing": "{n, plural, one {# larawan ang iniwan sa iPod: nagsisimula at nagtatapos ito gaya ng iba, at mapagpapalit ng iPod ang mga ito.} other {# larawan ang iniwan sa iPod: nagsisimula at nagtatapos ang bawat isa gaya ng iba, at mapagpapalit ng iPod ang mga ito.}}",
   "undecodable": "{n, plural, one {Hindi mabasa ang # larawan.} other {Hindi mabasa ang # larawan.}}",
   "eject": "I-eject ito, at lalabas ang mga ito kapag na-update na nito ang library.",
   "noPictures": "Wala sa mga kantang idinagdag nang mano-mano ang may larawan, sa kanta man o katabi nito.",
   "allKnown": "Nasa iPod na ang mga pabalat ng lahat ng kantang idinagdag nang mano-mano.",
   "knownRest": "Nasa iPod na ang iba.",
   "unreadable": "Hindi mabasa ang mga larawan ng mga kantang ito. Walang isinulat.",
   "noRoom": "Walang espasyo sa iPod para sa mga pabalat. Magbakante ng espasyo, saka subukan ulit. Walang isinulat.",
   "stopped": "Itinigil. Walang isinulat.",
   "needsRockWheel": "I-install muna ang RockWheel, dahil napupunta ang mga pabalat sa sarili nitong folder sa iPod.",
   "errors": {
    "older": "I-update muna ang RockWheel: hindi tumatanggap ng pabalat mula sa computer ang bersyon sa iPod na ito. Walang isinulat.",
    "read": "Hindi mabasa ang mga kanta sa iPod. Ikonekta ito ulit, saka subukan ulit. Walang isinulat.",
    "not_allowed": "Hindi pinapayagan ng macOS ang RockWheel na basahin ang iPod: payagan ito sa System Settings › Privacy & Security › Files and Folders › RockWheel › Removable Volumes. Walang isinulat.",
    "not_allowed_old": "Hindi pinapayagan ng macOS ang RockWheel na basahin ang iPod: payagan ito sa System Preferences › Security & Privacy › Privacy › Files and Folders › RockWheel › Removable Volumes. Walang isinulat.",
    "write": "Hindi maisulat sa iPod ang mga pabalat. Ikonekta ito ulit, saka subukan ulit."
   }
  },
  "damaged": {
   "title": "Mga sirang file",
   "none": "Walang napansing sirang file ang iPod.",
   "songs": "{n, plural, =1 {1 kanta ang sira.} one {# kanta ang sira.} other {# kanta ang sira.}}",
   "albums": "{n, plural, =1 {Sira ang mga pabalat ng 1 album.} one {Sira ang mga pabalat ng # album.} other {Sira ang mga pabalat ng # album.}}",
   "both": "Sira ang {songs, plural, one {# kanta} other {# kanta}} at ang mga pabalat ng {albums, plural, one {# album} other {# album}}.",
   "pictures": "{n, plural, one {Hindi mabasa ng iPod ang # larawan.} other {Hindi mabasa ng iPod ang # larawan.}}",
   "review": "Suriin…",
   "under": {
    "mac": "Hinahanap ng RockWheel ang mga sirang file sa logs na isinusulat ng iPod tuwing ikinokonekta mo ito. Nananatili ang listahan sa Mac na ito.",
    "windows": "Hinahanap ng RockWheel ang mga sirang file sa logs na isinusulat ng iPod tuwing ikinokonekta mo ito. Nananatili ang listahan sa PC na ito.",
    "linux": "Hinahanap ng RockWheel ang mga sirang file sa logs na isinusulat ng iPod tuwing ikinokonekta mo ito. Nananatili ang listahan sa computer na ito."
   }
  },
  "language": {
   "title": "Wika",
   "automatic": "Awtomatiko: {language}"
  }
 },
 "logs": {
  "head": "Ipadala ang logs ng iPod",
  "sub": "Inilalagay ng RockWheel ang mga file na ito mula sa iPod sa iisang zip sa iyong Downloads folder. Ikaw mismo ang magpapadala ng zip, sa email o sa GitHub.",
  "what": {
   "health": "mga error, baterya, sleep at bilis ng processor",
   "crash": "mga crash at pag-freeze",
   "accessory": "mga mensahe sa pagitan ng iPod at ng kotse, dock o remote",
   "drive": "ang modelo at mga feature ng disk, nang walang serial number nito",
   "older": "mga naunang entry ng {name}"
  },
  "tooBig": "lampas 1 MB, hindi isinama",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "mga {size}",
  "hide": "Huwag isama ang mga pangalan ng kanta at path",
  "named": "{n, plural, =0 {Walang linyang may pangalan ng kanta, album o file.} =1 {1 linya ang may pangalan ng kanta, album o file. Papalitan ang pangalan ng <song 1>, <album 1> o katulad.} one {# linya ang may mga pangalan ng kanta, album o file. Papalitan ang mga pangalan ng <song 1>, <album 1> at iba pa.} other {# linya ang may mga pangalan ng kanta, album o file. Papalitan ang mga pangalan ng <song 1>, <album 1> at iba pa.}}",
  "car": "Hindi rin isinasama ang mga pangalan sa mga mensahe sa pagitan ng iPod at ng kotse.",
  "githubHides": "Para sa GitHub, laging hindi isinasama ang mga pangalan ng kanta at path.",
  "note": "Ano ang nangyari? (opsyonal)",
  "notePublic": "Sa GitHub, pampubliko ang iyong tala. Ito ang magiging pamagat at teksto ng issue.",
  "placeholder": "Halimbawa: nag-freeze ang iPod nang buksan ko ang Cover Flow.",
  "preview": "Ipakita ang Ipapadala",
  "legend": "Ang mga naka-highlight na salita ay pumapalit sa mga pangalan. Ang iba ay eksaktong gaya ng isinulat ng iPod.",
  "legendRaw": "Eksakto itong gaya ng isinulat ng iPod.",
  "ways": "Ang email ay napupunta lang sa gumawa ng RockWheel. Mababasa ng kahit sino ang isang GitHub issue at ang logs na nasa loob nito.",
  "cancel": "Kanselahin",
  "github": "Magbukas ng GitHub Issue",
  "email": "Gumawa ng Email",
  "done": "Tapos na",
  "reading": "Binabasa ang logs sa iPod…",
  "busy": "Hintaying matapos ang RockWheel sa iPod, saka subukan ulit.",
  "readFailed": "Hindi mabasa ang logs mula sa iPod. Ikonekta itong muli, saka subukan ulit.",
  "none": "Wala pang logs ang iPod na ito.",
  "saveFailed": "Hindi ma-save ang zip sa iyong Downloads folder.",
  "saved": "{hidden, select, yes {Nasa Downloads ang {zip}, nang walang mga pangalan ng kanta at path.} other {Nasa Downloads ang {zip}, kasama ang logs na eksaktong gaya ng isinulat ng iPod.}}",
  "mail": {
   "head": "Handa na ang iyong email",
   "composed": {
    "mac": "May bagong mensahe sa Mail para sa gumawa ng RockWheel, kasama ang zip at ang iyong tala. Suriin ang mensahe, saka i-click ang Send sa Mail.",
    "windows": "May bagong mensahe sa iyong mail program para sa gumawa ng RockWheel, kasama ang zip at ang iyong tala. Suriin ang mensahe, saka ipadala ito."
   },
   "composedNote": "May bagong mensahe sa iyong mail program para sa gumawa ng RockWheel, kasama ang iyong tala. Suriin ang mensahe, saka ipadala ito.",
   "ifMissing": "Kung wala ang zip sa mensahe, i-drag ito papasok mula sa Downloads folder.",
   "dragIn": "I-drag ang zip sa mensahe mula sa Downloads folder.",
   "anyAccount": "Puwede mo ring ipadala ang zip mula sa kahit anong email account sa {address}.",
   "noApp": "Walang nabuksang mail program. Ipadala ang zip mula sa kahit anong email account sa {address}."
  },
  "issue": {
   "head": "Tapusin ang issue sa GitHub",
   "opened": "May bagong issue na bukas sa iyong browser. Nakalagay na ang iyong tala, ang modelo ng iPod at ang dalawang bersyon.",
   "noBrowser": "Hindi nabuksan ang browser. Gumawa ng issue sa {address}, saka i-drag ang zip sa text nito.",
   "steps": [
    "Mag-sign in sa GitHub kung hihingin nito.",
    "I-drag ang zip mula sa Downloads folder papunta sa text ng issue.",
    "I-click ang Create."
   ],
   "publicHead": "Pampubliko ang issue.",
   "public": "Mababasa ito ng kahit sino, pati ang logs, kaya laging hindi isinasama ang mga pangalan ng kanta at path para sa GitHub."
  }
 },
 "report": {
  "head": "Mga sirang file sa iPod",
  "sub": "{since, select, none {Kapag inayos mo ang isang file, aalis ito sa listahang ito pagkatapos ng susunod na pag-update ng aklatan ng iPod.} other {Nakita ng iPod mula noong {since}. Kapag inayos mo ang isang file, aalis ito sa listahang ito pagkatapos ng susunod na pag-update ng aklatan ng iPod.}}",
  "synced": "Naka-sync",
  "syncedSongs": "{n, plural, one {# naka-sync na kanta} other {# naka-sync na kanta}}",
  "how": "{how, select, before {huminto bago pa may tunog} after {huminto matapos magsimulang tumugtog} other {hindi mabasa ang mga tag nito}}",
  "now": "{now, select, gone {nabura na mula noon} other {napalitan na mula noon}}",
  "picture": "{p, select, folder {ang larawan ng folder} other {ang larawan sa loob ng kanta}}",
  "frozeFile": "Isang {format} file na {size}",
  "songs": "{n, plural, one {# kanta} other {# kanta}}",
  "songsNamed": "{n, plural, one {# kantang pinangalanan} other {# kantang pinangalanan}}",
  "allOf": "{n, plural, =1 {ang nag-iisang kanta nito} one {lahat ng # kanta nito} other {lahat ng # kanta nito}}",
  "ofIts": "{n} sa {total, plural, one {# kanta nito} other {# kanta nito}}",
  "more": {
   "songs": "{n, plural, one {Ipakita ang # Pang Kanta} other {Ipakita ang # Pang Kanta}}",
   "files": "{n, plural, one {Ipakita ang # Pang File} other {Ipakita ang # Pang File}}",
   "albums": "{n, plural, one {Ipakita ang # Pang Album} other {Ipakita ang # Pang Album}}",
   "pictures": "{n, plural, one {Ipakita ang # Pang Larawan} other {Ipakita ang # Pang Larawan}}"
  },
  "named": {
   "plays": "{n, plural, one {Iilang kanta lang ang pinapangalanan ng iPod sa bawat pagkakataon, kaya walang pangalan ang # pang nabigong pagtugtog.} other {Iilang kanta lang ang pinapangalanan ng iPod sa bawat pagkakataon, kaya walang pangalan ang # pang nabigong pagtugtog.}}",
   "albums": "{total, plural, =1 {Pinangalanan ng iPod ang {n} sa # album. Isang rebuild lang ang aayos dito.} one {Pinangalanan ng iPod ang unang {n} sa # album. Isang rebuild lang ang aayos sa lahat.} other {Pinangalanan ng iPod ang unang {n} sa # album. Isang rebuild lang ang aayos sa lahat.}}",
   "some": "{total, plural, one {Pinangalanan ng iPod ang {n} sa #. Iilan lang ang pinapangalanan nito sa bawat pagkakataon. Ayusin ang mga ito at i-eject ang iPod. Pagkatapos ng pag-update nito ng aklatan, ikonekta itong muli para makita ang mga susunod.} other {Pinangalanan ng iPod ang {n} sa #. Iilan lang ang pinapangalanan nito sa bawat pagkakataon. Ayusin ang mga ito at i-eject ang iPod. Pagkatapos ng pag-update nito ng aklatan, ikonekta itong muli para makita ang mga susunod.}}",
   "list": "{total, plural, one {Pinangangalanan ng listahan ng iPod ang {n} sa #. Kapag naayos mo na ang mga ito, ililista ng susunod na pag-update ng aklatan ang iba pa.} other {Pinangangalanan ng listahan ng iPod ang {n} sa #. Kapag naayos mo na ang mga ito, ililista ng susunod na pag-update ng aklatan ang iba pa.}}"
  },
  "groups": {
   "left_out": {
    "title": "Mga kantang hindi kasama sa aklatan",
    "text": "{n, plural, =1 {Hindi mabasa ng iPod ang mga tag nito, kaya hindi ito ipinapakita sa Musika. Kinopya ito sa iPod nang walang sync.} one {Hindi mabasa ng iPod ang mga tag ng mga ito, kaya hindi ipinapakita ang mga ito sa Musika. Kinopya ang mga ito sa iPod nang walang sync.} other {Hindi mabasa ng iPod ang mga tag ng mga ito, kaya hindi ipinapakita ang mga ito sa Musika. Kinopya ang mga ito sa iPod nang walang sync.}}",
    "advice": "Maglagay ng maayos na kopya sa lugar nito, o burahin ang file. Babasahin ulit ito ng iPod sa susunod na pag-update ng aklatan."
   },
   "not_played": {
    "title": "Mga kantang hindi tumugtog",
    "text": "{n, plural, =1 {Hindi ito matugtog ng iPod dahil sa error sa file.} one {Hindi matugtog ng iPod ang mga ito dahil sa mga error sa mga file.} other {Hindi matugtog ng iPod ang mga ito dahil sa mga error sa mga file.}}",
    "advice": {
     "mac": "{has, select, synced {Patugtugin ang kanta sa Music sa Mac na ito. Kung hindi rin ito tumutugtog doon, sira mismo ang kanta, kaya palitan ito sa Music at mag-sync. Kung tumutugtog ito, ipadala ang logs ng iPod.} sideloaded {Maglagay ng maayos na kopya sa lugar nito, o burahin ang file.} other {Patugtugin ang isang naka-sync na kanta sa Music sa Mac na ito. Kung hindi rin ito tumutugtog doon, sira mismo ang kanta, kaya palitan ito sa Music at mag-sync. Kung tumutugtog ito, ipadala ang logs ng iPod. Palitan ng maayos na kopya ang file na idinagdag nang mano-mano, o burahin ito.}}",
     "windows": "{has, select, synced {Patugtugin ang kanta sa iTunes sa PC na ito. Kung hindi rin ito tumutugtog doon, sira mismo ang kanta, kaya palitan ito sa iTunes at mag-sync. Kung tumutugtog ito, ipadala ang logs ng iPod.} sideloaded {Maglagay ng maayos na kopya sa lugar nito, o burahin ang file.} other {Patugtugin ang isang naka-sync na kanta sa iTunes sa PC na ito. Kung hindi rin ito tumutugtog doon, sira mismo ang kanta, kaya palitan ito sa iTunes at mag-sync. Kung tumutugtog ito, ipadala ang logs ng iPod. Palitan ng maayos na kopya ang file na idinagdag nang mano-mano, o burahin ito.}}",
     "linux": "{has, select, synced {Patugtugin ang kanta sa app na ginagamit mo sa pag-sync. Kung hindi rin ito tumutugtog doon, sira mismo ang kanta, kaya palitan ito roon at mag-sync. Kung tumutugtog ito, ipadala ang logs ng iPod.} sideloaded {Maglagay ng maayos na kopya sa lugar nito, o burahin ang file.} other {Patugtugin ang isang naka-sync na kanta sa app na ginagamit mo sa pag-sync. Kung hindi rin ito tumutugtog doon, sira mismo ang kanta, kaya palitan ito roon at mag-sync. Kung tumutugtog ito, ipadala ang logs ng iPod. Palitan ng maayos na kopya ang file na idinagdag nang mano-mano, o burahin ito.}}"
    }
   },
   "froze": {
    "title": "Mga file na ikina-freeze ng iPod",
    "text": "{n, plural, =1 {Nag-freeze o nag-restart ang iPod habang binabasa ang mga tag ng file na ito. Hindi na nito isinasama ang file sa aklatan hangga't hindi nagbabago ang file.} one {Nag-freeze o nag-restart ang iPod habang binabasa ang mga tag ng mga file na ito. Hindi na nito isinasama ang mga ito sa aklatan hangga't hindi nagbabago ang mga ito.} other {Nag-freeze o nag-restart ang iPod habang binabasa ang mga tag ng mga file na ito. Hindi na nito isinasama ang mga ito sa aklatan hangga't hindi nagbabago ang mga ito.}}",
    "advice": "Maglagay ng maayos na kopya sa lugar nito, o burahin ang file."
   },
   "noise": {
    "title": "Mga album na may sirang naka-sync na pabalat",
    "text": "{n, plural, =1 {Sira ang ilan sa mga pabalat na na-sync sa iPod para sa album na ito. Nagpapakita ang iPod ng ibang maayos na kopya ng pabalat kung mayroon ito, at walang pabalat kung wala.} one {Sira ang ilan sa mga pabalat na na-sync sa iPod para sa mga album na ito. Nagpapakita ang iPod ng ibang maayos na kopya ng pabalat kung mayroon ito, at walang pabalat kung wala.} other {Sira ang ilan sa mga pabalat na na-sync sa iPod para sa mga album na ito. Nagpapakita ang iPod ng ibang maayos na kopya ng pabalat kung mayroon ito, at walang pabalat kung wala.}}",
    "advice": "Piliin ang “Gawing Muli ang Naka-sync na Pabalat” sa iPod, saka mag-sync. Kinokopya ulit ng sync na iyon ang bawat pabalat at maaaring matagalan."
   },
   "cant_show": {
    "title": "Mga pabalat na hindi maipakita ng iPod",
    "text": "{n, plural, =1 {PNG o progressive JPEG ang larawan ng kantang ito na idinagdag nang mano-mano, at hindi iyon maipakita ng iPod.} one {PNG o progressive JPEG ang mga larawan ng mga kantang ito na idinagdag nang mano-mano, at hindi iyon maipakita ng iPod.} other {PNG o progressive JPEG ang mga larawan ng mga kantang ito na idinagdag nang mano-mano, at hindi iyon maipakita ng iPod.}}",
    "advice": "Makagagawa ang RockWheel ng mga kopyang maipapakita ng iPod."
   },
   "pictures": {
    "title": "Mga larawang hindi mabasa ng iPod",
    "text": "{n, plural, =1 {Sira ang larawang ito ng kantang idinagdag nang mano-mano, o nasa format na hindi binabasa ng iPod.} one {Sira ang mga larawang ito ng mga kantang idinagdag nang mano-mano, o nasa format na hindi binabasa ng iPod.} other {Sira ang mga larawang ito ng mga kantang idinagdag nang mano-mano, o nasa format na hindi binabasa ng iPod.}}",
    "advice": "Buksan ang larawan sa isang image editor at i-save itong muli bilang JPEG."
   }
  },
  "unplugged": "{n, plural, =1 {Minsang na-unplug ang iPod nang hindi na-eject matapos itong sulatan ng computer. I-eject ito bago i-unplug, dahil maaaring masira ang file na isinusulat pa.} one {# beses na na-unplug ang iPod nang hindi na-eject matapos itong sulatan ng computer. I-eject ito bago i-unplug, dahil maaaring masira ang file na isinusulat pa.} other {# beses na na-unplug ang iPod nang hindi na-eject matapos itong sulatan ng computer. I-eject ito bago i-unplug, dahil maaaring masira ang file na isinusulat pa.}}",
  "limits": "Ang nasa listahang ito ay ang mga napansin lang ng iPod. Tumutuloy ang MP3 lampas sa sirang bahagi, at nakikita lang ng iPod ang ibang sirang kanta kapag pinapatugtog nito ang mga iyon."
 },
 "lastfm": {
  "send": "Ipadala sa Last.fm ang mga pinatugtog ko",
  "text": {
   "mac": "Kapag ikinonekta mo ang iPod na may RockWheel, mapupunta sa iyong Last.fm account ang mga kantang pinatugtog nito. Habang naka-on ito, may icon ang RockWheel sa menu bar.",
   "windows": "Kapag ikinonekta mo ang iPod na may RockWheel, mapupunta sa iyong Last.fm account ang mga kantang pinatugtog nito. Habang naka-on ito, may icon ang RockWheel sa notification area."
  },
  "signingIn": "Payagan ang RockWheel sa page ng Last.fm sa iyong browser, saka bumalik dito.",
  "openPage": "Buksan Ulit ang Page",
  "cancel": "Kanselahin",
  "signInFailed": "Hindi nakapag-sign in: {error}",
  "failed": "Hindi naipadala: {error}",
  "loginFailed": "Hindi mabago ang pagsisimula sa pag-log in: {error}",
  "moveFirst": "Ilipat muna ang RockWheel sa Applications folder: nagsisimula ang Last.fm helper sa pag-log in mula sa kinalalagyan ng RockWheel.",
  "move": "Ilipat sa Applications",
  "moveFailed": "Hindi mailipat ang RockWheel: {error}",
  "moveDenied": "Hindi pinayagan ng macOS ang RockWheel na baguhin ang kopya sa Applications folder. I-drag mo mismo ang RockWheel doon, o payagan ito sa System Settings › Privacy & Security › App Management, saka subukan ulit.",
  "moveNotYours": "Ang kopya ng RockWheel sa Applications folder ay pag-aari ng ibang user o ng macOS, kaya hindi ito mapapalitan ng isang ito. I-drag mo mismo ang RockWheel doon: hihingin ng Finder ang password mo.",
  "logKept": "Hindi maalis ang laman ng log ng iPod, kaya susuriin ulit ang mga pinatugtog nito sa susunod; walang maipapadala nang dalawang beses.",
  "signedIn": "Naka-sign in bilang {name}",
  "signOut": "Mag-sign Out sa Last.fm",
  "atLogin": "Simulan sa pag-log in",
  "notify": "Sabihan ako pagkatapos ng bawat pagpapadala",
  "notifyOff": "Naka-off ang mga notification ng RockWheel Last.fm sa System Settings",
  "notifyOffOld": "Naka-off ang mga notification ng RockWheel Last.fm sa System Preferences",
  "notifyOpen": "Buksan ang Notification Settings",
  "notifyOpenOld": "Buksan ang Notifications Preferences",
  "stopped": "Nakatigil ang pagpapadala: walang ipapadala hangga’t hindi mo ito sinisimulan dito o nagla-log in ulit.",
  "start": "Simulan",
  "signInAgain": "Mag-sign In Ulit",
  "waitingPlays": "{n, plural, one {# pinatugtog ang naghihintay sa susunod na pagpapadala.} other {# pinatugtog ang naghihintay sa susunod na pagpapadala.}}",
  "tooOld": "{n, plural, one {# pinatugtog ang mas luma sa dalawang linggo, na hindi tinatanggap ng Last.fm.} other {# pinatugtog ang mas luma sa dalawang linggo, na hindi tinatanggap ng Last.fm.}}",
  "ahead": "{n, plural, one {# pinatugtog ang may petsang higit sa isang araw na mas huli sa orasan ng computer na ito: baka mali ang orasan ng iPod.} other {# pinatugtog ang may petsang higit sa isang araw na mas huli sa orasan ng computer na ito: baka mali ang orasan ng iPod.}}",
  "review": "Tingnan…",
  "aheadSheet": {
   "head": "Mga pinatugtog na may petsa sa hinaharap",
   "text": "{now} ({zone}) ang sabi ng orasan ng computer na ito. Itinala ng iPod ang mga pinatugtog na ito nang higit sa isang araw na mas huli, kaya hindi ito tatanggapin ng Last.fm: naghihintay ang mga ito sa log ng iPod.",
   "logged": "Naitala noong",
   "song": "Kanta",
   "setAside": "Itabi ang mga Ito",
   "keep": "Maghintay Pa",
   "note": "Hindi ipinapadala ang mga itinabi, at may kopyang naiiwan sa computer na ito. Pagkatapos, ayusin ang orasan ng iPod.",
   "needsIpod": "Ikonekta ang iPod para maitabi ang mga ito."
  },
  "agent": {
   "waiting": "Naghihintay ng iPod",
   "sending": "Ipinapadala sa Last.fm ang mga pinatugtog…",
   "sent": "{n, plural, one {Naipadala ang # pinatugtog, {when}} other {Naipadala ang # pinatugtog, {when}}}",
   "nothing": "Walang bagong ipapadala, {when}",
   "allSent": "Walang bagong pinatugtog: naipadala na ang lahat (sinuri {when})",
   "when": "{day, select, today {ngayong {time}} yesterday {kahapon nang {time}} other {{date} nang {time}}}",
   "notSignedIn": "Mag-sign in sa Last.fm sa RockWheel",
   "signInAgain": "Pinapa-sign in ka ulit ng Last.fm",
   "network": "Hindi maabot ang Last.fm: susubukan ulit mamaya",
   "dailyLimit": "Naabot na ang araw-araw na limitasyon ng Last.fm: bukas ang iba",
   "noApi": "Hindi makakapagpadala sa Last.fm ang build na ito",
   "failed": "Hindi naipadala: tingnan ang RockWheel",
   "sendNow": "Ipadala Ngayon",
   "open": "Buksan ang RockWheel…",
   "atLogin": "Simulan sa Pag-log In",
   "quit": "Umalis",
   "notifySent": "{n, plural, one {Naipadala sa Last.fm ang # pinatugtog} other {Naipadala sa Last.fm ang # pinatugtog}}",
   "notifySignIn": "Pinapa-sign in ka ulit ng Last.fm: buksan ang RockWheel",
   "notifyAllSent": "Walang bagong pinatugtog: naipadala na sa Last.fm ang lahat",
   "busy": "Abala ang RockWheel sa iPod: subukan ulit pagkalipas ng isang minuto",
   "noIpod": "Walang nakakonektang iPod na may RockWheel",
   "unreadable": "Hindi mabasa ang log ng iPod: subukan ulit maya-maya",
   "notAllowed": "Hindi pinapayagan ng macOS ang RockWheel Last.fm na basahin ang iPod: payagan ito sa System Settings › Privacy & Security › Files and Folders › RockWheel Last.fm › Removable Volumes",
   "notAllowedOld": "Hindi pinapayagan ng macOS ang RockWheel Last.fm na basahin ang iPod: payagan ito sa System Preferences › Security & Privacy › Privacy › Files and Folders › RockWheel Last.fm › Removable Volumes"
  }
 },
 "listenbrainz": {
  "send": "Ipadala sa ListenBrainz ang mga pinatugtog ko",
  "text": {
   "mac": "Kapag ikinonekta mo ang iPod na may RockWheel, mapupunta sa iyong ListenBrainz account ang mga kantang pinatugtog nito. Habang naka-on ito, may icon ang RockWheel sa menu bar.",
   "windows": "Kapag ikinonekta mo ang iPod na may RockWheel, mapupunta sa iyong ListenBrainz account ang mga kantang pinatugtog nito. Habang naka-on ito, may icon ang RockWheel sa notification area.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Sinusuri…",
  "cancel": "Kanselahin",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Hindi nakapag-sign in: {error}",
  "failed": "Hindi naipadala: {error}",
  "signedIn": "Naka-sign in bilang {name}",
  "signedInAt": "Naka-sign in bilang {name} ({by})",
  "signOut": "Mag-sign Out sa ListenBrainz",
  "sendNow": "Ipadala Ngayon",
  "sending": "Ipinapadala sa ListenBrainz ang mga pinatugtog…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "Lumabas na ang RockWheel app {version}",
  "button": "I-update",
  "downloading": "Dina-download ang update… {pct}%",
  "installing": "Ini-install ang update…",
  "failed": "Hindi na-install ang update. Kapareho pa rin ng dati ang RockWheel.",
  "busy": "Tapusin muna ang tumatakbo, saka pindutin ang I-update.",
  "moveFirst": "Ilipat muna ang RockWheel sa Applications folder: hindi nito maa-update ang sarili mula sa kinalalagyan nito ngayon."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Bersyon ng app {version}",
  "line": "{version} · {system}",
  "licence": "Libreng software: puwede mo itong ibahagi at baguhin sa ilalim ng GNU General Public License, bersyon 3 o mas bago. Nasa ilalim ng GPL bersyon 2 o mas bago ang source code nito; ginawa ang app gamit ang window library ng Tauri, na nasa ilalim ng Apache License 2.0, kaya ang buong app ay nasa ilalim ng bersyon 3 o mas bago.",
  "network": "Kapag binuksan ito, nagtatanong ito sa GitHub ng pinakabagong release ng RockWheel at ng pinakabagong bersyon ng app na ito. Ang mga file lang ng release na iyon ang dina-download nito, at isang bagong bersyon ng app kapag pinili mo ang I-update. Walang ipinapadala ang RockWheel mismo tungkol sa iyo, sa computer na ito o sa iyong iPod. Kapag pinili mo ang Ipadala ang Logs, sine-save nito ang logs ng iPod bilang zip sa Downloads at nagbubukas ito ng email o GitHub issue na naglalaman ng iyong tala, ng modelo ng iPod, ng mga bersyon ng RockWheel sa iPod at ng app na ito, at ng operating system ng computer na ito. Ikaw mismo ang magpapadala nito. Kapag naka-on ang “Ipadala sa Last.fm ang mga pinatugtog ko,” mapupunta sa iyong Last.fm account ang mga kantang pinatugtog ng iyong iPod.",
  "close": "Isara"
 },
 "system": {
  "prompt_check": "Gustong basahin ng RockWheel ang disk ng iyong iPod, para makita kung aling firmware ang binubuksan nito.",
  "prompt_install": "Gustong suriin ng RockWheel ang disk ng iyong iPod at ihanda ito para buksan ang RockWheel.",
  "prompt_prepare": "Gustong ihanda ng RockWheel ang disk ng iyong iPod para buksan ang RockWheel.",
  "prompt_convert": "Gusto ng RockWheel na burahin ang disk ng iPod mo, i-format ito para sa Windows at ihanda ito para patakbuhin ang RockWheel.",
  "prompt_admin_read": "Gustong direktang basahin ng RockWheel ang disk ng iyong iPod.",
  "prompt_admin_prepare": "Gustong ihanda ng RockWheel ang disk ng iyong iPod para buksan ang RockWheel.",
  "prompt_admin_convert": "Gusto ng RockWheel na burahin ang disk ng iPod mo at i-format ito para sa Windows.",
  "picker_title": "Pumili ng release folder ng RockWheel, o ng build folder na may rockbox.zip",
  "aside_title": "Palitan ang pangalan ng folder na .rockbox?",
  "aside_text": "Hindi sa RockWheel ang folder na .rockbox sa iPod na ito. Papalitan ang pangalan nito ng .rockbox-old- na susundan ng petsa ngayon, at mananatili ito sa iPod. Hindi lilipat sa RockWheel ang mga setting at database nito.",
  "aside_rename": "Palitan ang pangalan at i-install",
  "aside_cancel": "Kanselahin",
  "plist_apple_events": "Binabasa ng RockWheel ang iyong mga folder ng playlist mula sa Music, para maipakita ang mga ito sa iyong iPod.",
  "plist_removable_volumes": "Binabasa ng RockWheel kung aling bersyon ng firmware nito ang nasa iyong iPod.",
  "menu_about": "Tungkol sa RockWheel",
  "menu_services": "Mga Serbisyo",
  "menu_hide": "Itago ang RockWheel",
  "menu_hide_others": "Itago ang Iba",
  "menu_show_all": "Ipakita Lahat",
  "menu_quit": "Isara ang RockWheel",
  "menu_file": "File",
  "menu_close_window": "Isara ang Window",
  "menu_edit": "Edit",
  "menu_undo": "I-undo",
  "menu_redo": "I-redo",
  "menu_cut": "I-cut",
  "menu_copy": "Kopyahin",
  "menu_paste": "I-paste",
  "menu_select_all": "Piliin Lahat",
  "menu_view": "View",
  "menu_fullscreen": "Mag-Full Screen",
  "menu_window": "Window",
  "menu_minimize": "I-minimize",
  "menu_zoom": "Zoom",
  "menu_help": "Tulong",
  "menu_send_logs": "Ipadala ang Logs ng iPod…",
  "prompt_remove": "Gustong alisin ng RockWheel ang bootloader nito sa disk ng iPod mo."
 },
 "eject": {
  "button": "I-eject ang iPod",
  "label": "I-eject ang iPod",
  "ejecting": {
   "mac": "Ini-eject…",
   "windows": "Ligtas na tinatanggal…"
  },
  "head": {
   "mac": "Na-eject na ang iPod",
   "windows": "Ligtas nang natanggal ang iPod"
  },
  "text": "Puwede mo na itong tanggalin. Ina-update ng RockWheel ang aklatan nito habang nagbubukas, habang tumatakbo ang progress bar.",
  "textPlain": "Puwede mo na itong tanggalin.",
  "busy": {
   "mac": "{pid, select, none {Ginagamit ng {by} ang iPod, kaya hindi ito na-eject. Isara ito, o maghintay sandali, at subukan muli.} other {Ginagamit ng {by} (PID {pid}) ang iPod, kaya hindi ito na-eject. Isara ito, o maghintay sandali, at subukan muli.}}",
   "windows": "{pid, select, none {Ginagamit ng {by} ang iPod, kaya hindi ito ligtas na natanggal. Isara ito, o maghintay sandali, at subukan muli.} other {Ginagamit ng {by} (PID {pid}) ang iPod, kaya hindi ito ligtas na natanggal. Isara ito, o maghintay sandali, at subukan muli.}}"
  },
  "busyUnknown": {
   "mac": "May gumagamit sa iPod, kaya hindi ito na-eject. Isara ang anumang window dito, maghintay sandali, at subukan muli.",
   "windows": "May gumagamit sa iPod, kaya hindi ito ligtas na natanggal. Isara ang anumang window dito, maghintay sandali, at subukan muli."
  },
  "failed": {
   "mac": "Hindi ma-eject ang iPod: {error}",
   "windows": "Hindi ligtas na matanggal ang iPod: {error}"
  }
 },
 "digitGroup": "1,234 12,345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "Kailangan ng RockWheel ang Windows format (FAT32). Binubura ng paglipat dito ang lahat sa iPod; kapag naka-install na ang RockWheel, ibabalik ng pag-sync sa iTunes ang musika mo.",
  "linux": "Kailangan ng RockWheel ang Windows format (FAT32). Binubura ng paglipat dito ang lahat sa iPod; kapag naka-install na ang RockWheel, ibabalik ng pag-sync sa Finder sa Mac o sa iTunes sa PC ang musika mo."
 },
 "misplacedHead": "Wala ang music volume ng iPod na ito kung saan ito kailangan ng iPod classic",
 "misplacedText": "Nagsisimula lang ang RockWheel mula sa lugar kung saan inilalagay ng Apple ang volume. Ang muling pag-format doon ay bubura sa lahat ng nasa iPod.",
 "diskModeHead": "Buksan muna ang iPod sa disk mode ng Apple",
 "diskModeText": "Patayin ang iPod (pindutin nang matagal ang Play). Buksan ito at agad pindutin nang matagal ang gitnang button at ang Play hanggang lumabas ang screen ng disk mode. Pagkatapos, ikonekta ito.",
 "unfinishedHead": "Hindi natapos ang paglipat ng iPod sa Windows format",
 "unfinishedText": "Kayang gawin ulit ito ng RockWheel; buburahin nito ang iPod. Huwag itong i-format sa Windows.",
 "versionAsk": {
  "head": "Hindi mabasa ng RockWheel kung aling software ng Apple ang nasa iPod na ito",
  "text": "Sa iPod, buksan ang Mga Setting › Tungkol. Dapat {needs} ang nasa linyang Bersyon.",
  "yes": "{needs} ang Nakalagay"
 },
 "bootloaderReplace": "Pinapalitan ng bootloader ng RockWheel ang sa Rockbox: tahimik itong nagsisimula, at binubuksan ng Hold ang software ng Apple.",
 "bootloaderReplaceLater": "Mananatili ang bootloader ng Rockbox, kung mayroon nito ang iPod, hanggang piliin mo ang I-install Muli ang Bootloader… pagkatapos makopya ang mga file. Tahimik na nagsisimula ang sa RockWheel, at binubuksan ng Hold ang software ng Apple.",
 "reinstall": {
  "button": "I-install Muli ang Bootloader…"
 },
 "remove": {
  "button": "Alisin ang RockWheel…",
  "head": "Alisin ang RockWheel sa iPod na ito?",
  "text": {
   "mac": "Bubuksan ulit ng iPod ang software ng Apple. Mananatili ang musika mo. Mananatili rin ang folder ng RockWheel: burahin ito sa Finder kung gusto mo.",
   "windows": "Bubuksan ulit ng iPod ang software ng Apple. Mananatili ang musika mo. Mananatili rin ang folder ng RockWheel: burahin ito sa File Explorer kung gusto mo.",
   "linux": "Bubuksan ulit ng iPod ang software ng Apple. Mananatili ang musika mo. Mananatili rin ang folder ng RockWheel: burahin ito sa file manager mo kung gusto mo."
  },
  "go": "Alisin",
  "done": "Naalis na ang RockWheel",
  "doneText": "Mula ngayon, binubuksan ng iPod ang software ng Apple. Nasa iPod pa rin ang musika mo."
 },
 "dfu": {
  "head": "Ilagay ang iPod sa update mode nito",
  "why": "Papasok ang bootloader ng RockWheel sa sariling memory ng iPod, katabi ng software ng Apple.",
  "whyRemove": "Aalisin ang bootloader ng RockWheel sa sariling memory ng iPod, at magsisimula ang software ng Apple gaya ng dati.",
  "steps": [
   "Panatilihing nakakonekta ang iPod.",
   "I-on ang Hold switch, saka i-off.",
   "Pindutin nang matagal ang Menu at ang gitnang button. Pagkalipas ng mga 6 na segundo, magre-restart ang iPod.",
   "Patuloy na pindutin nang mga 8 segundo pa, hanggang manatiling itim ang screen. Saka bitawan."
  ],
  "waiting": "Hinihintay ang iPod sa update mode…",
  "release": "Bitawan ang mga button.",
  "sending": "Ipinapadala ang bootloader ng RockWheel",
  "sendingRemove": "Inaalis ang bootloader ng RockWheel",
  "listen": "Makakarinig ka ng maikli at mataas na beep, saka dalawang beep, mababa at mataas, at magre-restart ang iPod.",
  "restarting": "Nagre-restart ang iPod",
  "done": "Naka-install na ang bootloader ng RockWheel",
  "linuxAsk": "Isang beses hihingin ng system ang password mo, para magamit ng RockWheel ang update mode ng iPod hanggang mag-restart ang computer na ito.",
  "refused": "Hindi tinanggap ng iPod ang bootloader, at magsisimula ito gaya ng dati. Isang mababang tono ba ang narinig mo, o dalawa?",
  "oneTone": "Isang Tono",
  "twoTones": "Dalawang Tono",
  "refusedOne": "Walang binago. Pindutin nang matagal ang Menu at ang gitnang button hanggang mag-restart ang iPod, saka subukan ulit.",
  "refusedTwo": "Walang puwang para dito sa memory ng iPod. Ipadala ang mga log; walang binago.",
  "outcomes": {
   "taken_over": {
    "mac": "Naunang kinuha ng Mac mo ang iPod. Ilang sandali pagkapasok ng iPod sa update mode, nilo-load ng macOS ang recovery ng Apple dito, at hindi na ito magamit ng RockWheel. Walang binago. Pindutin nang matagal ang Menu at ang gitnang button hanggang mag-restart ang iPod, saka subukan ulit.",
    "windows": "Naunang kinuha ng PC mo ang iPod. Ilang sandali pagkapasok ng iPod sa update mode, nilo-load ng Windows ang recovery ng Apple dito, at hindi na ito magamit ng RockWheel. Walang binago. Pindutin nang matagal ang Menu at ang gitnang button hanggang mag-restart ang iPod, saka subukan ulit."
   },
   "not_sent": "Hindi nakarating sa iPod ang bootloader. Walang binago. Pindutin nang matagal ang Menu at ang gitnang button hanggang mag-restart ang iPod, saka subukan ulit.",
   "damaged": "Maaaring sira ang start-up memory ng iPod. I-restore ito sa Finder o iTunes: buburahin nito ang iPod. Babalik ang musika mo sa pag-sync.",
   "no_return": "Hindi pa bumabalik ang iPod. Kung RockWheel ang nasa screen nito, naka-install ang bootloader: piliin ang I-sync dito, o itakda ang Mga Setting › Mga Koneksyon › USB sa I-sync.",
   "no_device": "Hindi lumabas ang iPod sa update mode. Subukan ulit ang mga hakbang.",
   "driver_missing": "Walang driver ang Windows para sa update mode ng iPod. I-install ang iTunes mula sa website ng Apple, saka subukan ulit.",
   "permission": "Hindi pinayagan ang RockWheel na gamitin ang update mode ng iPod.",
   "several_devices": "Higit sa isang device ang nasa update mode. Iwanang nakakonekta ang iPod na ito lang, saka subukan ulit.",
   "other_ipod": "May ibang iPod na nakakonekta, kaya walang naipadala. Iwanang nakakonekta ang iPod na ito lang, saka subukan ulit.",
   "wrong_image": "Ang bootloader ng mga file na ito ay hindi isa sa ipinapadala ng RockWheel na ito. Walang binago."
  }
 }
});
