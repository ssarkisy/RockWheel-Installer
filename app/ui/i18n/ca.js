// RockWheel's window in ca: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("ca", {
 "checkButton": "Comprova l’iPod",
 "checking": "S’està comprovant…",
 "fromFolder": "Instal·la des d’una carpeta…",
 "footChecks": "Busca versions noves en obrir-se",
 "about": "Quant a",
 "sendLogs": "Envia els registres…",
 "showIn": {
  "mac": "Mostra al Finder",
  "windows": "Mostra a l’Explorador de fitxers",
  "linux": "Mostra a la carpeta"
 },
 "download": "Baixada de {mb} MB",
 "searching": "S’està buscant l’iPod…",
 "connectHead": "Connecteu l’iPod",
 "connectText": {
  "mac": "Connecteu-lo amb el cable. Amb el microprogramari original hauria d’aparèixer al Finder; si no hi és, activeu primer l’ús com a disc al Finder.",
  "windows": "Connecteu-lo amb el cable. Amb el microprogramari original hauria d’aparèixer a l’Explorador de fitxers; si no hi és, activeu primer «Activa l’ús com a disc» a l’iTunes.",
  "linux": "Connecteu-lo amb el cable. Amb el microprogramari original hauria d’aparèixer al gestor de fitxers; si no hi apareix, activeu-ne primer l’ús com a disc al Finder d’un Mac o a l’iTunes d’un PC."
 },
 "moreHead": "Hi ha més d’un iPod connectat",
 "moreText": "{n, plural, one {Hi ha # iPod connectat. Deixeu connectat només aquell on voleu instal·lar.} many {Hi ha # d’iPods connectats. Deixeu connectat només aquell on voleu instal·lar.} other {Hi ha # iPods connectats. Deixeu connectat només aquell on voleu instal·lar.}}",
 "macHead": {
  "mac": "Aquest iPod té format per a Mac",
  "windows": "Aquest iPod no té format per a Windows"
 },
 "macText": {
  "mac": "El RockWheel necessita el format de Windows (FAT32). El canvi esborra tot el que hi ha a l’iPod; quan el RockWheel estigui instal·lat, una sincronització amb el Finder us retornarà la música.",
  "windows": "RockWheel necessita el format de Windows (FAT32). Restaureu l’iPod a l’iTunes en aquest PC: així queda en FAT32, però s’esborra. Sincronitzeu-lo primer i després instal·leu RockWheel.",
  "linux": "RockWheel necessita el format del Windows (FAT32), i en Linux aquesta aplicació encara no pot canviar el format. Restaureu l’iPod a l’iTunes d’un PC amb Windows (això el formata com a FAT32 i l’esborra), o canvieu-lo amb RockWheel en un Mac. Després instal·leu RockWheel."
 },
 "eraseHint": "No s’esborra res fins que no escriviu ERASE a la pantalla següent.",
 "erase": {
  "head": "Voleu esborrar aquest iPod per al RockWheel?",
  "text": "{name, select, none {Passar l’iPod al format de Windows (FAT32) n’esborra tot el contingut: la música, les fotos, els pòdcasts i qualsevol fitxer que hi guardeu.} other {Passar «{name}» al format de Windows (FAT32) n’esborra tot el contingut: la música, les fotos, els pòdcasts i qualsevol fitxer que hi guardeu.}}",
  "steps": {
   "mac": [
    "Primer sincronitzeu-lo amb el Finder: només així arriben al Mac les reproduccions i valoracions des de l’última sincronització.",
    "Quan el RockWheel estigui instal·lat, torneu-lo a sincronitzar: la música torna des del Mac. Les fotos i els fitxers que només són a l’iPod, no."
   ],
   "windows": [
    "Sincronitzeu-lo primer amb l’iTunes: les reproduccions i valoracions des de l’última sincronització només arriben al PC així.",
    "Quan el RockWheel estigui instal·lat, torneu-lo a sincronitzar: la música torna des del PC. Les fotos i els fitxers que només són a l’iPod, no."
   ],
   "linux": [
    "Sincronitzeu-lo primer amb el Finder o l’iTunes, a l’ordinador amb què se sincronitza: les reproduccions i valoracions des de l’última sincronització només arriben a aquell ordinador així.",
    "Quan el RockWheel estigui instal·lat, torneu-lo a sincronitzar allà: la música torna. Les fotos i els fitxers que només són a l’iPod, no."
   ]
  },
  "stays": "{model, select, photo {El programari d’Apple es queda a l’iPod photo, al costat del RockWheel.} classic {El programari d’Apple es queda a l’iPod classic, al costat del RockWheel.} other {El programari d’Apple es queda a l’iPod Video, al costat del RockWheel.}}",
  "label": "Escriviu ERASE per confirmar",
  "note": {
   "mac": "El macOS us demana la contrasenya abans d’esborrar res. Manteniu l’iPod connectat fins que el RockWheel digui que ha acabat.",
   "windows": "El Windows us demana permís abans d’esborrar res. Manteniu l’iPod connectat fins que el RockWheel digui que ha acabat.",
   "linux": "El sistema us demana la contrasenya abans d’esborrar res. Manteniu l’iPod connectat fins que el RockWheel digui que ha acabat."
  },
  "cancel": "Cancel·la",
  "button": "Esborra i instal·la"
 },
 "noVolumeHead": "No hi ha el volum de música de l’iPod",
 "noVolumeText": {
  "mac": "El Mac veu l’iPod, però no n’ha muntat el volum de música. Espereu un moment, o desconnecteu-lo i torneu-lo a connectar. Si encara no apareix, per exemple després d’un esborrat que no ha acabat, restaureu l’iPod al Finder: seleccioneu-lo i feu clic a Restaura l’iPod.",
  "windows": "El Windows veu l’iPod, però no li ha donat cap lletra d’unitat. Potser té format per a Mac: «Comprova l’iPod» ho dirà.",
  "linux": "El Linux veu l’iPod però no n’ha muntat el volum de música. Obriu l’iPod al gestor de fitxers, o desconnecteu-lo i torneu-lo a connectar."
 },
 "cantReadText": {
  "mac": "RockWheel no té permís per llegir l’iPod. Permeteu-ho a Configuració del Sistema › Privadesa i seguretat › Fitxers i carpetes › Volums extraïbles.",
  "windows": "RockWheel no ha pogut llegir la unitat de l’iPod.",
  "linux": "RockWheel no ha pogut llegir la unitat de l’iPod."
 },
 "classicRemountText": {
  "mac": "El volum de música de l’iPod està muntat de manera que el RockWheel no el pot fer servir. El RockWheel el torna a muntar quan comenceu.",
  "windows": "El volum de música de l’iPod està muntat de manera que el RockWheel no el pot fer servir. El RockWheel el torna a muntar quan comenceu.",
  "linux": "El volum de música de l’iPod està muntat de manera que el RockWheel no el pot fer servir. El RockWheel el torna a muntar quan comenceu; el Linux us pot demanar la contrasenya."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} lliures}}",
 "gb": "{n} GB",
 "noDevice": "Cap iPod",
 "onYourIpod": "A l’iPod",
 "latest": "La més recent",
 "available": "Disponible",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Només el microprogramari original",
 "kindDev": "Versió de desenvolupament",
 "kindUnfinished": "Actualització sense acabar",
 "kindOther": "Microprogramari per a un altre reproductor ({target})",
 "noRockWheel": "Cap",
 "versionUnknown": "Desconeguda",
 "latestUnknown": "—",
 "latestOffline": "No s’ha pogut comprovar",
 "latestChecking": "S’està comprovant…",
 "noRelease": {
  "offline": "Aquest ordinador no té connexió a internet, així que no es pot baixar RockWheel. Comproveu la connexió a internet i torneu-ho a provar.",
  "unreachable": "No s’ha pogut contactar amb GitHub, així que no es pot baixar RockWheel. Comproveu la connexió a internet i torneu-ho a provar.",
  "answered": "GitHub ha respost amb un error (HTTP {status}), així que no es pot baixar RockWheel. Torneu-ho a provar més tard."
 },
 "offers": {
  "install": "Es pot instal·lar RockWheel {to}. La música es queda a l’iPod, i el microprogramari original també.",
  "rockbox": "Rockbox. La seva configuració es guardaria en una carpeta anomenada .rockbox-old.",
  "update": "Actualització {from} → {to} disponible. La configuració, la biblioteca i els recomptes de reproduccions es queden tal com estan.",
  "up_to_date": "L’iPod té la versió més recent, {version}.",
  "newer": "{version} és més recent que la darrera versió publicada, {latest}.",
  "development_build": "Una versió de desenvolupament: no se li ofereix cap versió per si sola.",
  "unknown_version": "RockWheel, però no se’n pot llegir la versió.",
  "no_release": "",
  "not_supported": "Aquest iPod no és compatible: RockWheel funciona a l’iPod Video (5a i 5,5a generació) i a l’iPod photo.",
  "no_build": "La darrera versió, {version}, no té RockWheel per a aquest iPod.",
  "finish": "L’actualització a {to} no s’ha acabat. Fins que s’acabi, l’iPod arrenca la versió anterior."
 },
 "go": {
  "install": "Instal·la RockWheel {to}",
  "update": "Actualitza a {to}",
  "reinstall": "Reinstal·la {version}",
  "finish": "Acaba l’actualització a {to}",
  "erase": "Esborra i instal·la el RockWheel…",
  "remount": "Torna a muntar i continua"
 },
 "passwordNote": {
  "mac": "El macOS demana la contrasenya per llegir el disc de l’iPod. «Comprova l’iPod» no hi escriu res.",
  "windows": "El Windows demana permís per llegir el disc de l’iPod. «Comprova l’iPod» no hi escriu res.",
  "linux": "El sistema demana la contrasenya per obrir el disc de l’iPod. «Comprova l’iPod» no hi escriu res."
 },
 "goNote": {
  "mac": "El macOS demana la contrasenya una vegada, per comprovar el disc de l’iPod.",
  "windows": "El Windows demana permís una vegada, per comprovar el disc de l’iPod.",
  "linux": "El sistema demana la contrasenya per obrir el disc de l’iPod."
 },
 "cancelledNote": {
  "mac": "Cancel·lat. No s’ha canviat res.",
  "windows": "Cancel·lat. No s’ha canviat res.",
  "linux": "Cancel·lat. No s’ha canviat res. Si encara no heu posat cap contrasenya a aquest compte, com en una Steam Deck nova, obriu Konsole i escriviu passwd."
 },
 "resultHead": "Resultats de la comprovació",
 "resultRaw": "L’informe complet",
 "cancelled": {
  "mac": "S’ha cancel·lat la comprovació. No s’ha llegit res.",
  "windows": "S’ha cancel·lat la comprovació. No s’ha llegit res.",
  "linux": "S’ha cancel·lat la comprovació. No s’ha llegit res. Si encara no heu posat cap contrasenya a aquest compte, com en una Steam Deck nova, obriu Konsole i escriviu passwd."
 },
 "failed": "La comprovació ha fallat: {error}",
 "rows": {
  "model": "Model",
  "format": "Format",
  "bootloader": "Carregador d’arrencada",
  "partition": "Partició del microprogramari",
  "sector": "Mida del sector",
  "osos": "Imatge principal del microprogramari",
  "next": "Imatge següent",
  "gap": "Espai després del carregador",
  "maxBoot": "Carregador més gran al seu lloc",
  "method": "Llegit amb",
  "patcherError": "ipodpatcher",
  "directError": "Lectura directa",
  "refused": "Rebutjat"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Un altre iPod (model {number})",
 "formatWin": "Windows (FAT32), «winpod»",
 "formatMac": "Mac (HFS+), «macpod»",
 "bootloaderYes": "{name, select, none {Instal·lat, {n, plural, one {# byte} many {# de bytes} other {# bytes}}} other {Instal·lat, {n, plural, one {# byte} many {# de bytes} other {# bytes}} ({name})}}",
 "bootloaderNo": "No instal·lat",
 "bootloaderUnknown": "Desconegut: no s’ha pogut llegir el disc",
 "bytes": "{n, plural, one {# byte} many {# de bytes} other {# bytes}}",
 "osos": "a {offset}, de {length}, carregador a +{entry}",
 "methods": {
  "authopen": "l’authopen del macOS",
  "direct": "una lectura directa",
  "helper": "l’assistent",
  "classic": "els fitxers del mateix iPod"
 },
 "run": {
  "headUpdate": "S’està actualitzant a {version}",
  "headFinish": "S’està acabant l’actualització a {version}",
  "headFolder": "S’està instal·lant des d’una carpeta",
  "sub": "Mantingueu l’iPod connectat.",
  "files": {
   "now": "S’està baixant {version}",
   "nowFolder": "S’estan comprovant els fitxers",
   "done": "Baixat i comprovat",
   "doneFolder": "Fitxers comprovats"
  },
  "ipod": {
   "now": "S’està comprovant l’iPod",
   "nowNote": {
    "mac": "El macOS demana la contrasenya",
    "windows": "El Windows demana permís",
    "linux": "El sistema demana la contrasenya"
   },
   "done": "iPod comprovat",
   "doneNote": "{model, select, photo {iPod photo, a punt per a l’actualització} classic {iPod classic, a punt per a l’actualització} other {iPod Video, a punt per a l’actualització}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, a punt per a RockWheel} classic {iPod classic, a punt per al RockWheel} other {iPod Video, a punt per a RockWheel}}"
  },
  "erase": {
   "now": "S’està esborrant l’iPod i formatant-lo per a Windows",
   "nowNote": "No desconnecteu l’iPod",
   "done": "Esborrat i formatat per a Windows",
   "checked": "{model, select, photo {iPod photo, formatat per a Mac} classic {iPod classic, a punt per formatar} other {iPod Video, formatat per a Mac}}"
  },
  "prepare": {
   "now": "S’està preparant l’iPod per arrencar RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "El Windows torna a demanar permís"
   },
   "done": "iPod a punt per arrencar RockWheel",
   "doneNote": "El microprogramari propi de l’iPod també es queda"
  },
  "copy": "S’està copiant RockWheel {version}",
  "check": "S’està comprovant la còpia",
  "eject": {
   "mac": "S’està expulsant",
   "windows": "S’està traient amb seguretat"
  },
  "filesOf": "{total, plural, one {{done} de # fitxer} many {{done} de # de fitxers} other {{done} de # fitxers}}",
  "mbOf": "{done} de {total} MB",
  "stop": "Atura",
  "stopping": "S’aturarà després d’aquest fitxer…"
 },
 "done": {
  "head": "RockWheel {version} és a l’iPod",
  "ejected": {
   "mac": "L’iPod s’ha expulsat.",
   "windows": "L’iPod s’ha tret amb seguretat."
  },
  "next": "Desconnecteu l’iPod. Es reiniciarà sol amb {version}.",
  "firstSteps": {
   "mac": [
    "Desconnecteu l’iPod. Si no es reinicia sol, mantingueu premuts Menu i el botó central fins que ho faci.",
    "Torneu-lo a connectar. Apareix al Finder com un iPod: sincronitzeu-hi la música des d’allà. No trieu Restaura al Finder: esborra l’iPod i treu RockWheel.",
    "Desconnecteu-lo. La biblioteca es carrega mentre avança la barra de progrés."
   ],
   "windows": [
    "Desconnecteu l’iPod. Si no es reinicia sol, mantingueu premuts Menu i el botó central fins que ho faci.",
    "Torneu-lo a connectar. Apareix a l’iTunes com un iPod: sincronitzeu-hi la música des d’allà. No trieu Restaura a l’iTunes: esborra l’iPod i treu RockWheel.",
    "Desconnecteu-lo. La biblioteca es carrega mentre avança la barra de progrés."
   ],
   "linux": [
    "Desconnecteu l’iPod. Si no es reinicia sol, mantingueu premuts Menu i el botó central fins que ho faci.",
    "Torneu-lo a connectar. Sincronitzeu-hi la música amb el Finder d’un Mac o l’iTunes d’un PC, o copieu-hi cançons des del gestor de fitxers: l’iPod les afegeix a la biblioteca. No el restaureu: esborra l’iPod i treu RockWheel.",
    "Desconnecteu-lo. La biblioteca es carrega mentre avança la barra de progrés."
   ]
  },
  "convertedStep": "Torneu-lo a connectar. Apareix al Finder com un iPod: sincronitzeu-lo allà i la música torna des del Mac. No trieu Restaura al Finder: esborra l’iPod i treu RockWheel.",
  "firstNote": "{model, select, photo {Per arrencar el microprogramari original, activeu l’interruptor Hold mentre arrenca.} classic {Per arrencar el programari d’Apple, activeu l’interruptor Hold mentre arrenca.} other {Per arrencar el microprogramari original, per exemple per al vídeo, activeu l’interruptor Hold mentre arrenca.}}",
  "rewritten": "{n, plural, one {S’ha escrit # fitxer dues vegades: la primera còpia no es llegia igual.} many {S’han escrit # de fitxers dues vegades: la primera còpia no es llegia igual.} other {S’han escrit # fitxers dues vegades: la primera còpia no es llegia igual.}}",
  "gamesMissing": "Aquests fitxers no porten els jocs addicionals, així que els jocs s’han deixat com estaven.",
  "button": "Fet",
  "classicNote": {
   "mac": "No trieu Actualitza ni Restaura al Finder: actualitzar treu el carregador d’arrencada del RockWheel, i restaurar esborra l’iPod.",
   "windows": "No trieu Actualitza ni Restaura a l’iTunes: actualitzar treu el carregador d’arrencada del RockWheel, i restaurar esborra l’iPod.",
   "linux": "No trieu Actualitza ni Restaura al Finder ni a l’iTunes: actualitzar treu el carregador d’arrencada del RockWheel, i restaurar esborra l’iPod."
  },
  "bootloaderOffered": "Pot ser que el carregador d’arrencada d’aquest iPod encara no sigui el del RockWheel: Reinstal·la el carregador d’arrencada… l’hi posa pel mode d’actualització de l’iPod.",
  "bootloaderIfApple": "Desconnecteu l’iPod. Els seus fitxers estan actualitzats. Si després inicia el programari d’Apple, Reinstal·la el carregador d’arrencada… hi posa el carregador d’arrencada del RockWheel.",
  "rockboxBootloaderStays": "Desconnecteu l’iPod. Els seus fitxers estan actualitzats, i el carregador d’arrencada del Rockbox, si en té, els inicia. Reinstal·la el carregador d’arrencada… el substitueix pel del RockWheel, que també s’hi posa si en lloc d’això s’inicia el programari d’Apple.",
  "descriptionUnread": {
   "mac": "El Finder mostrarà aquest iPod com un model de 120 GB: aquesta vegada el RockWheel no ha pogut llegir com es descriu l’iPod. Per arreglar-ho, torneu-lo a connectar en el mode de disc d’Apple i obriu el RockWheel.",
   "windows": "L’iTunes mostrarà aquest iPod com un model de 120 GB: aquesta vegada el RockWheel no ha pogut llegir com es descriu l’iPod. Per arreglar-ho, torneu-lo a connectar en el mode de disc d’Apple, obriu el RockWheel i doneu-li permís quan el Windows us ho demani.",
   "linux": "El Finder i l’iTunes mostraran aquest iPod com un model de 120 GB: aquesta vegada el RockWheel no ha pogut llegir com es descriu l’iPod. Per arreglar-ho, torneu-lo a connectar en el mode de disc d’Apple, obriu el RockWheel i escriviu la contrasenya quan us la demani."
  },
  "descriptionUnsaved": {
   "mac": "El Finder mostrarà aquest iPod com un model de 120 GB: el RockWheel no ha pogut desar com es descriu l’iPod.",
   "windows": "L’iTunes mostrarà aquest iPod com un model de 120 GB: el RockWheel no ha pogut desar com es descriu l’iPod.",
   "linux": "El Finder i l’iTunes mostraran aquest iPod com un model de 120 GB: el RockWheel no ha pogut desar com es descriu l’iPod."
  }
 },
 "errors": {
  "no_room": {
   "head": "L’iPod necessita {short_mb} MB més d’espai lliure",
   "text": {
    "mac": "Allibereu una mica d’espai (traieu uns quants àlbums al Finder) i torneu-ho a provar. No s’ha canviat res a l’iPod.",
    "windows": "Allibereu una mica d’espai (traieu uns quants àlbums a l’iTunes) i torneu-ho a provar. No s’ha canviat res a l’iPod.",
    "linux": "Allibereu-ne una mica (traieu música de l’iPod) i torneu-ho a provar. No s’ha canviat res a l’iPod."
   }
  },
  "download": {
   "head": "No s’ha pogut baixar RockWheel",
   "text": "Comproveu la connexió a internet i premeu Continua."
  },
  "damaged": {
   "head": "La baixada està malmesa",
   "text": "Les sumes de verificació no coincideixen, així que no s’ha copiat res. Torneu-ho a provar més tard."
  },
  "unknown_bootloader": {
   "head": "El carregador d’arrencada no és l’esperat",
   "text": "El carregador d’arrencada d’aquesta versió no és cap dels que coneix l’app. No s’ha copiat res."
  },
  "missing": {
   "head": "Aquesta carpeta no té RockWheel per a aquest iPod",
   "text": "Trieu la carpeta d’una versió de RockWheel, o una carpeta de compilació amb rockbox.zip."
  },
  "no_build": {
   "head": "Aquesta versió no té RockWheel per a aquest iPod",
   "text": "Instal·leu des d’una carpeta amb RockWheel per a aquest iPod, o espereu una versió que en tingui. No s’ha canviat res."
  },
  "archive": {
   "head": "No es poden llegir els fitxers",
   "text": "L’arxiu del microprogramari està malmès o no és RockWheel per a aquest iPod. No s’ha copiat res."
  },
  "files": {
   "head": "No es poden llegir els fitxers",
   "text": "Copieu l’informe per obrir una incidència."
  },
  "no_ipod": {
   "head": "L’iPod no està connectat",
   "text": "Connecteu-lo i premeu Continua."
  },
  "no_volume": {
   "head": "No hi ha el volum de música de l’iPod",
   "text": "Espereu un moment, o desconnecteu l’iPod i torneu-lo a connectar; després premeu Continua."
  },
  "more_than_one": {
   "head": "Hi ha més d’un iPod connectat",
   "text": "Deixeu connectat només aquell on voleu instal·lar."
  },
  "mac_formatted": {
   "head": {
    "mac": "Aquest iPod té format per a Mac",
    "windows": "Aquest iPod no té format per a Windows"
   },
   "text": {
    "mac": "El RockWheel necessita el format de Windows (FAT32). Torneu enrere i trieu Esborra i instal·la el RockWheel… per canviar-lo. No s’ha canviat res.",
    "windows": "RockWheel necessita el format de Windows (FAT32). Restaureu l’iPod a l’iTunes en aquest PC: així queda en FAT32, però s’esborra. No s’ha canviat res.",
    "linux": "RockWheel necessita el format del Windows (FAT32), i en Linux aquesta aplicació encara no pot canviar el format. Restaureu l’iPod a l’iTunes d’un PC amb Windows, o canvieu-lo amb RockWheel en un Mac. No s’ha canviat res."
   }
  },
  "erase_failed": {
   "head": "No s’ha pogut esborrar l’iPod",
   "text": "El nou format no s’ha aplicat: l’iPod és com era, formatat per a Mac i amb la vostra música. Torneu-lo a connectar i torneu-ho a provar."
  },
  "erase_half": {
   "head": "L’iPod ha quedat mig esborrat",
   "text": "El disc ja no té cap dels dos formats sencer. Restaureu-lo al Finder: seleccioneu l’iPod i feu clic a Restaura l’iPod, que li torna el programari d’Apple i el format de Mac. Després torneu a obrir el RockWheel. Si el Finder no veu l’iPod, poseu-lo abans en mode disc: manteniu Menu i Select fins que es reiniciï i després Select i Play."
  },
  "format_failed": {
   "head": "No s’ha pogut formatar l’iPod",
   "text": "Està esborrat i no s’ha pogut escriure el nou volum de música. Restaureu-lo al Finder: seleccioneu l’iPod i feu clic a Restaura l’iPod. Després torneu a obrir el RockWheel."
  },
  "erase_not_seen": {
   "head": "El Mac no ha vist el nou format de l’iPod",
   "text": "L’iPod està esborrat i formatat per a Windows, i el programari d’Apple encara hi arrenca. Desconnecteu-lo, torneu-lo a connectar i obriu el RockWheel: la instal·lació continua des d’aquí. Quan el RockWheel estigui instal·lat, sincronitzeu l’iPod amb el Finder per recuperar la música."
  },
  "convert_refused": {
   "head": "El RockWheel no pot canviar el format d’aquest iPod",
   "text": "El disc no està organitzat com espera el RockWheel per a un iPod Video, photo o classic, així que no s’ha esborrat res. Copieu l’informe per a una incidència."
  },
  "not_supported": {
   "head": "Aquest iPod no és compatible",
   "text": "El RockWheel funciona a l’iPod Video (5a i 5,5a generació), a l’iPod photo i a l’iPod classic. No s’ha canviat res."
  },
  "not_supported_layout": {
   "head": "Aquest iPod no és compatible",
   "text": {
    "mac": "RockWheel funciona a l’iPod Video (5a i 5,5a generació) i a l’iPod photo, i el disc d’aquest iPod no està organitzat com el seu. Si és un d’ells, restaureu-lo al Finder (això l’esborra) i després instal·leu el RockWheel. No s’ha canviat res.",
    "windows": "RockWheel funciona a l’iPod Video (5a i 5,5a generació) i a l’iPod photo, i el disc d’aquest iPod no està organitzat com el seu. Si és un d’ells, restaureu-lo a l’iTunes o a Apple Devices (això l’esborra) i després instal·leu el RockWheel. No s’ha canviat res.",
    "linux": "RockWheel funciona a l’iPod Video (5a i 5,5a generació) i a l’iPod photo, i el disc d’aquest iPod no està organitzat com el seu. Si és un d’ells, restaureu-lo al Finder d’un Mac o a l’iTunes d’un PC (l’esborra) i després instal·leu RockWheel. No s’ha canviat res."
   }
  },
  "old_firmware": {
   "head": "Primer aquest iPod necessita el programari més recent d’Apple",
   "text": {
    "mac": "Té el programari d’Apple {has}, i RockWheel necessita el {needs}. Seleccioneu l’iPod al Finder i feu clic a Actualitza, no a Restaura: actualitzar conserva la música. Després torneu a obrir RockWheel. No s’ha canviat res.",
    "windows": "Té el programari d’Apple {has}, i RockWheel necessita el {needs}. Seleccioneu l’iPod a l’iTunes i feu clic a Actualitza, no a Restaura: actualitzar conserva la música. Després torneu a obrir RockWheel. No s’ha canviat res.",
    "linux": "Té el programari d’Apple {has}, i RockWheel necessita el {needs}. Seleccioneu l’iPod al Finder d’un Mac o a l’iTunes d’un PC i feu clic a Actualitza, no a Restaura: actualitzar conserva la música. Després torneu a obrir RockWheel. No s’ha canviat res."
   },
   "classicWhy": "Actualitzeu-lo abans d’instal·lar el RockWheel: una actualització posterior treu el carregador d’arrencada del RockWheel."
  },
  "unreadable": {
   "head": "No es pot llegir l’iPod",
   "text": "Torneu-lo a connectar i premeu Continua."
  },
  "not_allowed": {
   "head": "No s’ha acceptat la contrasenya",
   "text": {
    "mac": "Cal la contrasenya d’un administrador per llegir i preparar el disc de l’iPod. No s’ha canviat res.",
    "windows": "Cal la contrasenya d’un administrador per llegir i preparar el disc de l’iPod. No s’ha canviat res.",
    "linux": "Cal la contrasenya d’un administrador per llegir i preparar el disc de l’iPod. No s’ha canviat res. Si encara no heu posat cap contrasenya a aquest compte, com en una Steam Deck nova, obriu Konsole i escriviu passwd."
   }
  },
  "no_password": {
   "head": "El sistema no ha pogut demanar la contrasenya",
   "text": "Per obrir el disc de l’iPod cal la vostra contrasenya. En una Steam Deck, primer poseu-ne una: obriu Konsole i escriviu passwd. Després torneu-ho a provar. No s’ha canviat res."
  },
  "no_udisks": {
   "head": "RockWheel necessita udisks2",
   "text": "Troba i obre l’iPod mitjançant udisks2, que no s’està executant en aquest ordinador. Instal·leu el paquet udisks2 del vostre sistema, o instal·leu RockWheel amb l’script en un terminal."
  },
  "no_bootloader_file": {
   "head": "Aquests fitxers no poden preparar un iPod nou",
   "text": "Una primera instal·lació necessita el bootloader de la versió per a aquest iPod. Trieu la carpeta d’una versió, o instal·leu la versió més recent. No s’ha canviat res."
  },
  "prepare_refused": {
   "head": "No es pot preparar l’iPod",
   "text": "El microprogramari no està organitzat com s’esperava. Copieu l’informe per obrir una incidència. No s’ha canviat res."
  },
  "restore_ipod": {
   "head": "El RockWheel no es pot instal·lar al microprogramari d’aquest iPod",
   "text": {
    "mac": "La partició del microprogramari està organitzada de manera que l’instal·lador no la pot canviar amb seguretat, i per això no s’ha canviat res. Restaurar l’iPod al Finder la torna a organitzar: seleccioneu-lo i feu clic a Restaura l’iPod. Això esborra l’iPod i elimina els canvis que altres aplicacions han fet al programari d’Apple que té; després torneu a sincronitzar la música. Llavors instal·leu el RockWheel.",
    "windows": "La partició del microprogramari està organitzada de manera que l’instal·lador no la pot canviar amb seguretat, i per això no s’ha canviat res. Restaurar l’iPod a l’iTunes o a Apple Devices la torna a organitzar. Això esborra l’iPod i elimina els canvis que altres aplicacions han fet al programari d’Apple que té; després torneu a sincronitzar la música. Llavors instal·leu el RockWheel.",
    "linux": "La partició del microprogramari està organitzada d’una manera que l’instal·lador no pot canviar amb seguretat, així que no s’ha canviat res. Restaurar l’iPod al Finder d’un Mac o a l’iTunes d’un PC el torna a organitzar. Això esborra l’iPod i treu els canvis que altres aplicacions hagin fet al programari d’Apple; després hi heu de tornar a posar la música. Llavors instal·leu RockWheel."
   }
  },
  "cut_short": {
   "head": "La darrera instal·lació es va interrompre",
   "text": {
    "mac": "La còpia d’aquest ordinador del que va canviar aquella instal·lació està malmesa o falta, i el RockWheel no la pot acabar ni desfer. El microprogramari de l’iPod pot haver quedat mig canviat: restaureu l’iPod al Finder (seleccioneu-lo i feu clic a Restaura l’iPod; això l’esborra) i després instal·leu el RockWheel.",
    "windows": "La còpia d’aquest ordinador del que va canviar aquella instal·lació està malmesa o falta, i el RockWheel no la pot acabar ni desfer. El microprogramari de l’iPod pot haver quedat mig canviat: restaureu l’iPod a l’iTunes o a Apple Devices (això l’esborra) i després instal·leu el RockWheel.",
    "linux": "La còpia d’aquest ordinador del que va canviar aquella instal·lació està malmesa o falta, així que RockWheel no la pot acabar ni desfer. El microprogramari de l’iPod pot haver quedat mig canviat: restaureu l’iPod al Finder d’un Mac o a l’iTunes d’un PC (l’esborra) i després instal·leu RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel no ha pogut guardar una còpia de seguretat",
   "text": "Primer guarda en aquest ordinador una còpia del que canvia, i no ho ha pogut fer. No s’ha canviat res."
  },
  "backup_room": {
   "head": "No hi ha espai per a la còpia de seguretat en aquest ordinador",
   "text": "Abans de canviar l’iPod, el RockWheel guarda en aquest ordinador una còpia del que canvia, i per a això calen {short_mb} MB lliures. Allibereu espai i premeu Continua. No s’ha canviat res."
  },
  "unmount": {
   "head": "L’iPod s’està fent servir",
   "text": "{by, select, none {Tanqueu qualsevol finestra oberta a l’iPod i premeu Continua. No s’ha canviat res.} other {{by} està fent servir l’iPod. Tanqueu-lo i premeu Continua. No s’ha canviat res.}}"
  },
  "rolled_back": {
   "head": "No s’ha pogut preparar l’iPod",
   "text": "El que s’ha escrit no es llegia igual, així que RockWheel ha deixat l’iPod com estava. Torneu-lo a connectar i premeu Continua per tornar-ho a provar."
  },
  "restore_failed": {
   "head": "L’iPod ha quedat mig preparat",
   "text": "RockWheel ha guardat en aquest ordinador el que ha canviat. Torneu a connectar l’iPod i premeu Continua: primer acaba o desfà el canvi. Si mentrestant l’iPod no arrenca, el mode disc encara funciona: mantingueu premuts el botó central i Play mentre es reinicia."
  },
  "backup_copy": {
   "head": "RockWheel no ha pogut guardar la còpia de seguretat",
   "text": "La còpia de seguretat de l’iPod no s’ha pogut copiar a la carpeta pròpia de l’app, així que s’ha quedat on diu l’informe. Copieu l’informe per obrir una incidència."
  },
  "fda_refused": {
   "head": "El macOS continua rebutjant el disc de l’iPod",
   "text": "L’accés total al disc està activat, i tot i així el macOS no ha deixat que RockWheel arribi al disc de l’iPod. Copieu l’informe per obrir una incidència. No s’ha canviat res."
  },
  "prepare_failed": {
   "head": "No s’ha pogut preparar l’iPod",
   "text": "No s’ha canviat res a l’iPod. Els detalls diuen per què; premeu Continua per tornar-ho a provar, i copieu l’informe si torna a passar."
  },
  "check_unknown": {
   "head": "No s’ha pogut llegir el disc de l’iPod",
   "text": "Torneu a connectar l’iPod i premeu Continua. No s’ha canviat res."
  },
  "check_failed": {
   "head": "No s’ha pogut comprovar l’iPod",
   "text": "Torneu a connectar l’iPod i premeu Continua. No s’ha canviat res."
  },
  "ipod_changed": {
   "head": "L’iPod ha canviat",
   "text": "Connecteu només l’iPod amb què heu començat i torneu-ho a provar."
  },
  "write": {
   "head": "La còpia s’ha aturat",
   "text": "Torneu a connectar l’iPod i premeu Continua: l’actualització continua des d’aquí. Fins aleshores l’iPod arrenca la versió anterior."
  },
  "full": {
   "head": "L’iPod és ple",
   "text": "Allibereu una mica d’espai i premeu Continua. Fins aleshores l’iPod arrenca la versió anterior."
  },
  "read": {
   "head": "No s’ha pogut tornar a llegir la còpia",
   "text": "Torneu a connectar l’iPod i premeu Continua per tornar-la a comprovar."
  },
  "remount": {
   "head": "No s’ha pogut comprovar la còpia",
   "text": "{by, select, none {Tanqueu qualsevol finestra del Finder oberta a l’iPod i premeu Continua.} other {{by} està fent servir l’iPod. Tanqueu-lo i premeu Continua.}}",
   "lost": "El volum de música de l’iPod no s’ha tornat a muntar després que el RockWheel el desmuntés per a la comprovació. Torneu a connectar l’iPod i premeu Continua per tornar a comprovar la còpia.",
   "otherDisk": "El volum de l’iPod ha tornat en un disc que el RockWheel no pot confirmar que sigui aquest iPod, així que no s’hi ha llegit res. Connecteu només l’iPod amb què heu començat i premeu Continua.",
   "busy": "El volum de l’iPod ha continuat en ús, així que no s’ha pogut desmuntar per a la comprovació, i el macOS no ha dit què l’estava fent servir. Tanqueu qualsevol app que pugui estar fent servir l’iPod i premeu Continua."
  },
  "mismatch": {
   "head": "La còpia no ha coincidit, dues vegades",
   "text": "Un fitxer es llegia diferent després de tornar-lo a escriure. Potser l’iPod té un problema de disc: copieu l’informe per obrir una incidència, i després premeu Continua per provar-ho un cop més."
  },
  "generic": {
   "head": "Alguna cosa ha anat malament",
   "text": "Copieu l’informe per obrir una incidència."
  },
  "afterErase": "L’iPod està esborrat i ara té el format de Windows; el programari d’Apple encara hi arrenca. Premeu Continua per instal·lar el RockWheel. Quan estigui instal·lat, sincronitzeu l’iPod amb el Finder per recuperar la música.",
  "erasedNote": "L’iPod ja està esborrat i té el format de Windows: quan el RockWheel estigui instal·lat, sincronitzeu-lo amb el Finder per recuperar la música.",
  "nothingChanged": "No s’ha canviat res.",
  "cancelledHead": "S’ha cancel·lat el diàleg de la contrasenya",
  "classic_erase_failed": {
   "head": "No s’ha pogut esborrar l’iPod",
   "text": "El format nou no ha agafat: l’iPod és com era, amb la vostra música. Torneu-lo a connectar i torneu-ho a provar."
  },
  "classic_unfinished": {
   "head": "El canvi de l’iPod al format del Windows no va acabar",
   "text": "L’iPod està esborrat. Torneu-lo a connectar en el mode de disc d’Apple i obriu el RockWheel: formata l’iPod un cop més. No el formateu al Windows."
  },
  "classic_damaged": {
   "head": "No s’ha pogut deixar el disc de l’iPod com era",
   "text": "L’iPod està esborrat. Restaureu-lo al Finder o a l’iTunes: això el torna a formatar, i una sincronització us retorna la música. Copieu l’informe per a una incidència."
  },
  "classic_not_seen": {
   "head": "L’ordinador no ha vist el format nou de l’iPod",
   "text": "L’iPod està esborrat i formatat per al Windows. Desconnecteu-lo, torneu-lo a connectar en el mode de disc d’Apple i obriu el RockWheel: instal·la des d’allà."
  },
  "remove_failed": {
   "head": "No s’ha pogut eliminar el RockWheel",
   "text": "No s’ha canviat res. Els detalls diuen per què."
  },
  "remove_damaged": {
   "head": "Pot ser que la partició del microprogramari de l’iPod estigui malmesa",
   "text": "El que s’ha escrit no s’ha rellegit igual, i el contingut anterior no s’ha pogut tornar a posar. Restaureu l’iPod al Finder o a l’iTunes: això l’esborra, i una sincronització us retorna la música. Copieu l’informe per a una incidència."
  },
  "remove_nothing": {
   "head": "No hi ha cap carregador d’arrencada del RockWheel en aquest iPod",
   "text": "Ja arrenca el programari d’Apple. No s’ha canviat res."
  }
 },
 "stopped": {
  "head": "Aturat",
  "text": "L’actualització no s’ha acabat. Fins que s’acabi, l’iPod arrenca la versió anterior. L’app us oferirà acabar-la la propera vegada.",
  "textEarly": "No s’ha canviat res a l’iPod."
 },
 "copyReport": "Copia l’informe",
 "copied": "Copiat",
 "continueButton": "Continua",
 "finishButton": "Acaba l’actualització",
 "back": "Enrere",
 "details": "Detalls",
 "fda": {
  "head": "Permeteu que RockWheel arribi al disc de l’iPod",
  "text": "El macOS no ha deixat que RockWheel llegeixi ni prepari el disc de l’iPod, ni tan sols amb la contrasenya. Necessita l’accés total al disc una vegada:",
  "steps": [
   "Obriu Configuració del Sistema › Privadesa i seguretat › Accés total al disc.",
   "Activeu RockWheel. Si no és a la llista, afegiu-lo amb +: és a Aplicacions.",
   "Si el macOS us demana sortir de RockWheel, accepteu i torneu-lo a obrir.",
   "Premeu Torna-ho a provar."
  ],
  "open": "Obre Privadesa i seguretat",
  "again": "Torna-ho a provar",
  "note": "RockWheel només el fa servir per al disc de l’iPod. Després podeu tornar a desactivar l’accés."
 },
 "options": {
  "head": "Opcions",
  "games": {
   "title": "Jocs addicionals",
   "text": "Vuit jocs de Rockbox a Extres › Jocs, al dia amb cada actualització.",
   "always": "{games} sempre hi són.",
   "pendingOn": "Els jocs addicionals s’afegeixen en instal·lar o actualitzar.",
   "pendingOff": "Els jocs addicionals es treuen en instal·lar o actualitzar.",
   "pendingAdd": "{n, plural, one {El joc {games} s’afegeix en instal·lar o actualitzar.} many {{games} s’afegeixen en instal·lar o actualitzar.} other {{games} s’afegeixen en instal·lar o actualitzar.}}",
   "pendingDrop": "{n, plural, one {El joc {games} es treu en instal·lar o actualitzar.} many {{games} es treuen en instal·lar o actualitzar.} other {{games} es treuen en instal·lar o actualitzar.}}",
   "noIpod": "Connecteu l’iPod per triar.",
   "noGames": "La darrera versió no té jocs addicionals per a aquest iPod.",
   "names": {
    "2048": "2048",
    "bubbles": "Bubbles",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Maons",
    "solitaire": "Solitari",
    "jewels": "Joies",
    "minesweeper": "Pescamines",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Carpetes de llistes",
   "text": {
    "mac": "El Finder no sincronitza les carpetes de llistes amb aquest iPod. Porteu-les des de Música i apareixeran després de la propera sincronització.",
    "windows": "L’iTunes no sincronitza les carpetes de llistes amb aquest iPod. Porteu-les des de l’iTunes i apareixeran després de la propera sincronització."
   },
   "more": {
    "mac": "Quan canvieu les carpetes, torneu-les a portar. A l’iPod només hi van els noms de les carpetes i quines llistes contenen.",
    "windows": "Quan canvieu les carpetes, torneu-les a portar. A l’iPod només hi van els noms de les carpetes i quines llistes contenen."
   },
   "hint": {
    "mac": "El macOS pregunta una vegada si RockWheel pot llegir les llistes de Música.",
    "windows": "Cal l’iTunes del web d’Apple: el de Microsoft Store no es pot llegir."
   },
   "go": {
    "mac": "Porta-les des de Música",
    "windows": "Porta-les des de l’iTunes"
   },
   "reading": {
    "mac": "S’estan llegint les llistes de Música…",
    "windows": "S’estan llegint les llistes de l’iTunes…"
   },
   "done": "{folders, plural, one {S’ha portat a l’iPod # carpeta amb {playlists, plural, one {# llista} many {# de llistes} other {# llistes}}. Apareixerà després de la propera sincronització.} many {S’han portat a l’iPod # de carpetes amb {playlists, plural, one {# llista} many {# de llistes} other {# llistes}}. Apareixeran després de la propera sincronització.} other {S’han portat a l’iPod # carpetes amb {playlists, plural, one {# llista} many {# de llistes} other {# llistes}}. Apareixeran després de la propera sincronització.}}",
   "none": {
    "mac": "Música no té carpetes de llistes, així que no s’ha escrit res: l’iPod conserva les carpetes que té. Si Música s’acaba d’obrir, espereu que es carregui la biblioteca i torneu-ho a provar.",
    "windows": "L’iTunes no té carpetes de llistes, així que no s’ha escrit res: l’iPod conserva les carpetes que té. Si l’iTunes s’acaba d’obrir, espereu que es carregui la biblioteca i torneu-ho a provar."
   },
   "needsRockWheel": "Instal·leu RockWheel primer, perquè les carpetes van a la seva pròpia carpeta de l’iPod.",
   "openAutomation": "Obre Privadesa i seguretat",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel no té permís per llegir Música. A Configuració del Sistema › Privadesa i seguretat › Automatització, activeu Música sota RockWheel i torneu-ho a provar. No s’ha escrit res.",
     "windows": "L’iTunes ho ha rebutjat. No s’ha escrit res."
    },
    "no_answer": {
     "mac": "Música no ha respost. Obriu Música, tanqueu qualsevol finestra que mostri i torneu-ho a provar. No s’ha escrit res.",
     "windows": "L’iTunes no ha respost. Obriu l’iTunes, tanqueu qualsevol finestra que mostri i torneu-ho a provar. No s’ha escrit res."
    },
    "no_itunes": "No s’ha pogut contactar amb l’iTunes. Instal·leu l’iTunes del web d’Apple (el de Microsoft Store no es pot llegir), obriu-lo una vegada i torneu-ho a provar. No s’ha escrit res.",
    "unreadable": {
     "mac": "No s’ha pogut llegir la resposta de Música. No s’ha escrit res.",
     "windows": "No s’ha pogut llegir la resposta de l’iTunes. No s’ha escrit res."
    },
    "failed": {
     "mac": "Ha fallat la lectura de les llistes de Música. No s’ha escrit res.",
     "windows": "Ha fallat la lectura de les llistes de l’iTunes. No s’ha escrit res."
    },
    "no_rockwheel": "Instal·leu RockWheel primer: les carpetes van a la seva pròpia carpeta de l’iPod. No s’ha escrit res.",
    "no_ipod": "Connecteu l’iPod i torneu-ho a provar. No s’ha escrit res.",
    "more_than_one": "Hi ha més d’un iPod connectat. Deixeu-ne només un i torneu-ho a provar. No s’ha escrit res.",
    "mac_formatted": "Aquest iPod necessita primer el format de Windows (FAT32). No s’ha escrit res.",
    "no_volume": "No hi ha el volum de música de l’iPod. Espereu un moment i torneu-ho a provar. No s’ha escrit res.",
    "ipod_changed": "L’iPod ha canviat mentre es llegien les llistes. Torneu-lo a connectar i torneu-ho a provar. No s’ha escrit res.",
    "write": "No s’han pogut escriure les carpetes a l’iPod. Torneu-lo a connectar i torneu-les a portar.",
    "generic": "Alguna cosa ha anat malament. No s’ha escrit res."
   }
  },
  "covers": {
   "title": "Caràtules",
   "line": {
    "awaitingSync": "Les caràtules encara no s’han sincronitzat. Sincronitzeu l’iPod.",
    "waiting": "{n, plural, one {# caràtula encara no s’ha sincronitzat. Torneu a sincronitzar.} many {# caràtules encara no s’han sincronitzat. Torneu a sincronitzar.} other {# caràtules encara no s’han sincronitzat. Torneu a sincronitzar.}}",
    "cantShow": "{n, plural, one {# caràtula no es pot mostrar a l’iPod. Feu clic al botó de sota per fer-ne una còpia que pugui mostrar.} many {# caràtules no es poden mostrar a l’iPod. Feu clic al botó de sota per fer-ne còpies que pugui mostrar.} other {# caràtules no es poden mostrar a l’iPod. Feu clic al botó de sota per fer-ne còpies que pugui mostrar.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# cançó no té caràtula a Música. Afegiu-la a Música i després sincronitzeu.} many {# cançons no tenen caràtula a Música. Afegiu-la a Música i després sincronitzeu.} other {# cançons no tenen caràtula a Música. Afegiu-la a Música i després sincronitzeu.}}",
     "windows": "{n, plural, one {# cançó no té caràtula a l’iTunes. Afegiu-la a l’iTunes i després sincronitzeu.} many {# cançons no tenen caràtula a l’iTunes. Afegiu-la a l’iTunes i després sincronitzeu.} other {# cançons no tenen caràtula a l’iTunes. Afegiu-la a l’iTunes i després sincronitzeu.}}",
     "linux": "{n, plural, one {# cançó no té caràtula a l’aplicació amb què sincronitzeu. Afegiu-la allà i després sincronitzeu.} many {# cançons no tenen caràtula a l’aplicació amb què sincronitzeu. Afegiu-la allà i després sincronitzeu.} other {# cançons no tenen caràtula a l’aplicació amb què sincronitzeu. Afegiu-la allà i després sincronitzeu.}}"
    },
    "blurry": "Algunes caràtules es veuen borroses al menú principal. Trieu «Refés les caràtules sincronitzades» a l’iPod i després sincronitzeu.",
    "allFine": "Totes les caràtules són a l’iPod."
   },
   "go": "Fes les caràtules de les cançons afegides manualment",
   "goCount": "{n, plural, one {Fes les caràtules de # cançó afegida manualment} many {Fes les caràtules de # cançons afegides manualment} other {Fes les caràtules de # cançons afegides manualment}}",
   "synced": "Les cançons sincronitzades reben les caràtules de l’ordinador.",
   "allSynced": "Totes les cançons d’aquest iPod estan sincronitzades. Les seves caràtules vénen de l’ordinador."
  },
  "extcovers": {
   "hint": "Les imatges surten de les mateixes cançons, o de cover.jpg o folder.jpg al seu costat.",
   "stop": "Atura",
   "stopping": "S’està aturant…",
   "reading": "S’estan llegint les cançons de l’iPod…",
   "readingCount": "S’estan llegint les cançons de l’iPod… {done} de {total}",
   "making": "S’estan fent les caràtules… {done} de {total}",
   "writing": "S’estan escrivint les caràtules a l’iPod…",
   "done": "{n, plural, one {# caràtula ha anat a l’iPod.} many {# caràtules han anat a l’iPod.} other {# caràtules han anat a l’iPod.}}",
   "leftOut": "{n, plural, one {# no hi cabia. L’iPod la fa ell mateix si pot.} many {# no hi cabien. L’iPod fa ell mateix les que pot.} other {# no hi cabien. L’iPod fa ell mateix les que pot.}}",
   "clashing": "{n, plural, one {# imatge s’ha deixat perquè la faci l’iPod: comença i acaba com una altra, i l’iPod les confondria.} many {# imatges s’han deixat perquè les faci l’iPod: cadascuna comença i acaba com una altra, i l’iPod les confondria.} other {# imatges s’han deixat perquè les faci l’iPod: cadascuna comença i acaba com una altra, i l’iPod les confondria.}}",
   "undecodable": "{n, plural, one {No s’ha pogut llegir # imatge.} many {No s’han pogut llegir # imatges.} other {No s’han pogut llegir # imatges.}}",
   "eject": "Expulseu-lo i apareixeran quan hagi actualitzat la biblioteca.",
   "noPictures": "Cap de les cançons afegides manualment no té imatge, ni dins la cançó ni al costat.",
   "allKnown": "L’iPod ja té les caràtules de totes les cançons afegides manualment.",
   "knownRest": "La resta, l’iPod ja les té.",
   "unreadable": "No s’han pogut llegir les imatges d’aquestes cançons. No s’ha escrit res.",
   "noRoom": "No hi ha espai a l’iPod per a les caràtules. Allibereu espai i torneu-ho a provar. No s’ha escrit res.",
   "stopped": "S’ha aturat. No s’ha escrit res.",
   "needsRockWheel": "Instal·leu RockWheel primer, perquè les caràtules van a la seva pròpia carpeta de l’iPod.",
   "errors": {
    "older": "Actualitzeu RockWheel primer: la versió d’aquest iPod no accepta caràtules de l’ordinador. No s’ha escrit res.",
    "read": "No s’han pogut llegir les cançons de l’iPod. Torneu-lo a connectar i torneu-ho a provar. No s’ha escrit res.",
    "not_allowed": "El macOS no deixa que RockWheel llegeixi l’iPod: permeteu-ho a Configuració del Sistema › Privadesa i seguretat › Fitxers i carpetes › RockWheel › Volums extraïbles. No s’ha escrit res.",
    "not_allowed_old": "El macOS no deixa que RockWheel llegeixi l’iPod: permeteu-ho a Preferències del Sistema › Seguretat i privacitat › Privacitat › Fitxers i carpetes › RockWheel › Volums extraïbles. No s’ha escrit res.",
    "write": "No s’han pogut escriure les caràtules a l’iPod. Torneu-lo a connectar i torneu-ho a provar."
   }
  },
  "damaged": {
   "title": "Fitxers malmesos",
   "none": "L’iPod no ha detectat cap fitxer malmès.",
   "songs": "{n, plural, one {# cançó està malmesa.} many {# cançons estan malmeses.} other {# cançons estan malmeses.}}",
   "albums": "{n, plural, one {Les caràtules d’# àlbum estan malmeses.} many {Les caràtules de # àlbums estan malmeses.} other {Les caràtules de # àlbums estan malmeses.}}",
   "both": "{songs, plural, one {# cançó} many {# cançons} other {# cançons}} i {albums, plural, one {les caràtules d’# àlbum} many {les caràtules de # àlbums} other {les caràtules de # àlbums}} estan malmeses.",
   "pictures": "{n, plural, one {L’iPod no pot llegir # imatge.} many {L’iPod no pot llegir # imatges.} other {L’iPod no pot llegir # imatges.}}",
   "review": "Revisa…",
   "under": {
    "mac": "El RockWheel troba els fitxers malmesos als registres que l’iPod escriu cada cop que el connecteu. La llista es queda en aquest Mac.",
    "windows": "El RockWheel troba els fitxers malmesos als registres que l’iPod escriu cada cop que el connecteu. La llista es queda en aquest PC.",
    "linux": "El RockWheel troba els fitxers malmesos als registres que l’iPod escriu cada cop que el connecteu. La llista es queda en aquest ordinador."
   }
  },
  "language": {
   "title": "Idioma",
   "automatic": "Automàtic: {language}"
  }
 },
 "logs": {
  "head": "Envia els registres de l’iPod",
  "sub": "El RockWheel posa aquests fitxers de l’iPod en un sol zip a la carpeta Baixades. El zip l’envieu vosaltres, per correu electrònic o a GitHub.",
  "what": {
   "health": "errors, bateria, repòs i velocitats del processador",
   "crash": "fallades i bloquejos",
   "accessory": "missatges entre l’iPod i un cotxe, una base o un comandament",
   "drive": "el model i les funcions del disc, sense el número de sèrie",
   "older": "entrades anteriors de {name}"
  },
  "tooBig": "més d’1 MB, s’omet",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "uns {size}",
  "hide": "Omet els noms de les cançons i els camins",
  "named": "{n, plural, =0 {Cap línia té el nom d’una cançó, un àlbum o un fitxer.} one {# línia té el nom d’una cançó, un àlbum o un fitxer. El nom es converteix en <song 1>, <album 1> o similar.} many {# línies tenen noms de cançons, àlbums o fitxers. Els noms es converteixen en <song 1>, <album 1> i així successivament.} other {# línies tenen noms de cançons, àlbums o fitxers. Els noms es converteixen en <song 1>, <album 1> i així successivament.}}",
  "car": "Els noms dels missatges entre l’iPod i un cotxe també s’ometen.",
  "githubHides": "Per a GitHub, els noms de les cançons i els camins sempre s’ometen.",
  "note": "Què ha passat? (opcional)",
  "notePublic": "A GitHub, la vostra nota és pública. Es converteix en el títol i el text de la incidència.",
  "placeholder": "Per exemple: l’iPod s’ha bloquejat en obrir Cover Flow.",
  "preview": "Mostra què s’envia",
  "legend": "Les paraules ressaltades substitueixen noms. La resta és exactament com l’ha escrit l’iPod.",
  "legendRaw": "Això és exactament com ho ha escrit l’iPod.",
  "ways": "Un correu només arriba a l’autor del RockWheel. Una incidència a GitHub, i els registres que conté, la pot llegir qualsevol.",
  "cancel": "Cancel·la",
  "github": "Obre una incidència a GitHub",
  "email": "Crea un correu",
  "done": "Fet",
  "reading": "S’estan llegint els registres de l’iPod…",
  "busy": "Espereu que el RockWheel acabi amb l’iPod i torneu-ho a provar.",
  "readFailed": "No s’han pogut llegir els registres de l’iPod. Torneu-lo a connectar i proveu-ho de nou.",
  "none": "Aquest iPod encara no té registres.",
  "saveFailed": "No s’ha pogut desar el zip a la carpeta Baixades.",
  "saved": "{hidden, select, yes {{zip} és a Baixades, sense noms de cançons ni camins.} other {{zip} és a Baixades, amb els registres exactament com els ha escrit l’iPod.}}",
  "mail": {
   "head": "El vostre correu està a punt",
   "composed": {
    "mac": "El Mail té un missatge nou per a l’autor del RockWheel, amb el zip i la vostra nota. Reviseu el missatge i feu clic a Envia al Mail.",
    "windows": "El vostre programa de correu té un missatge nou per a l’autor del RockWheel, amb el zip i la vostra nota. Reviseu el missatge i envieu-lo."
   },
   "composedNote": "El vostre programa de correu té un missatge nou per a l’autor del RockWheel, amb la vostra nota. Reviseu el missatge i envieu-lo.",
   "ifMissing": "Si el zip no és al missatge, arrossegueu-l’hi des de la carpeta Baixades.",
   "dragIn": "Arrossegueu el zip al missatge des de la carpeta Baixades.",
   "anyAccount": "També podeu enviar el zip des de qualsevol compte de correu a {address}.",
   "noApp": "No s’ha obert cap programa de correu. Envieu el zip des de qualsevol compte de correu a {address}."
  },
  "issue": {
   "head": "Acabeu la incidència a GitHub",
   "opened": "Hi ha una incidència nova oberta al navegador. La vostra nota, el model de l’iPod i les dues versions ja hi són.",
   "noBrowser": "El navegador no s’ha obert. Creeu una incidència a {address} i arrossegueu el zip al seu text.",
   "steps": [
    "Inicieu la sessió a GitHub si us ho demana.",
    "Arrossegueu el zip de la carpeta Baixades al text de la incidència.",
    "Feu clic a Create."
   ],
   "publicHead": "La incidència és pública.",
   "public": "Qualsevol la pot llegir, i també els registres, així que per a GitHub els noms de les cançons i els camins sempre s’ometen."
  }
 },
 "report": {
  "head": "Fitxers malmesos a l’iPod",
  "sub": "{since, select, none {Quan arregleu un fitxer, surt d’aquesta llista després de la següent actualització de la biblioteca de l’iPod.} other {L’iPod els ha trobat des del {since}. Quan arregleu un fitxer, surt d’aquesta llista després de la següent actualització de la biblioteca de l’iPod.}}",
  "synced": "Sincronitzada",
  "syncedSongs": "{n, plural, one {# cançó sincronitzada} many {# cançons sincronitzades} other {# cançons sincronitzades}}",
  "how": "{how, select, before {s’ha aturat abans de sonar} after {s’ha aturat després de començar a sonar} other {no se n’han pogut llegir les etiquetes}}",
  "now": "{now, select, gone {esborrada des de llavors} other {substituïda des de llavors}}",
  "picture": "{p, select, folder {la imatge de la carpeta} other {la imatge dins la cançó}}",
  "frozeFile": "Un fitxer {format} de {size}",
  "songs": "{n, plural, one {# cançó} many {# cançons} other {# cançons}}",
  "songsNamed": "{n, plural, one {# cançó amb nom} many {# cançons amb nom} other {# cançons amb nom}}",
  "allOf": "{n, plural, one {l’única cançó de la carpeta} many {totes les # cançons de la carpeta} other {totes les # cançons de la carpeta}}",
  "ofIts": "{n} de {total, plural, one {# cançó de la carpeta} many {les # cançons de la carpeta} other {les # cançons de la carpeta}}",
  "more": {
   "songs": "{n, plural, one {Mostra # cançó més} many {Mostra # cançons més} other {Mostra # cançons més}}",
   "files": "{n, plural, one {Mostra # fitxer més} many {Mostra # fitxers més} other {Mostra # fitxers més}}",
   "albums": "{n, plural, one {Mostra # àlbum més} many {Mostra # àlbums més} other {Mostra # àlbums més}}",
   "pictures": "{n, plural, one {Mostra # imatge més} many {Mostra # imatges més} other {Mostra # imatges més}}"
  },
  "named": {
   "plays": "{n, plural, one {L’iPod només anomena unes quantes cançons cada vegada, així que # reproducció fallida més no té nom.} many {L’iPod només anomena unes quantes cançons cada vegada, així que # reproduccions fallides més no tenen nom.} other {L’iPod només anomena unes quantes cançons cada vegada, així que # reproduccions fallides més no tenen nom.}}",
   "albums": "{total, plural, one {L’iPod n’ha anomenat {n} d’# àlbum. Una sola refeta ho arregla.} many {L’iPod ha anomenat els primers {n} dels # àlbums. Una sola refeta els arregla tots.} other {L’iPod ha anomenat els primers {n} dels # àlbums. Una sola refeta els arregla tots.}}",
   "some": "{total, plural, one {L’iPod n’ha anomenat {n} d’#. N’anomena només uns quants cada vegada. Arregleu aquests i expulseu l’iPod. Després de la seva actualització de la biblioteca, torneu-lo a connectar per veure els següents.} many {L’iPod n’ha anomenat {n} dels #. N’anomena només uns quants cada vegada. Arregleu aquests i expulseu l’iPod. Després de la seva actualització de la biblioteca, torneu-lo a connectar per veure els següents.} other {L’iPod n’ha anomenat {n} dels #. N’anomena només uns quants cada vegada. Arregleu aquests i expulseu l’iPod. Després de la seva actualització de la biblioteca, torneu-lo a connectar per veure els següents.}}",
   "list": "{total, plural, one {La llista de l’iPod n’anomena {n} d’#. Quan hàgiu arreglat aquests, la següent actualització de la biblioteca mostrarà la resta.} many {La llista de l’iPod n’anomena {n} dels #. Quan hàgiu arreglat aquests, la següent actualització de la biblioteca mostrarà la resta.} other {La llista de l’iPod n’anomena {n} dels #. Quan hàgiu arreglat aquests, la següent actualització de la biblioteca mostrarà la resta.}}"
  },
  "groups": {
   "left_out": {
    "title": "Cançons que han quedat fora de la biblioteca",
    "text": "{n, plural, one {L’iPod no en pot llegir les etiquetes, així que no la mostra a Música. Es va copiar a l’iPod sense sincronitzar.} many {L’iPod no en pot llegir les etiquetes, així que no les mostra a Música. Es van copiar a l’iPod sense sincronitzar.} other {L’iPod no en pot llegir les etiquetes, així que no les mostra a Música. Es van copiar a l’iPod sense sincronitzar.}}",
    "advice": "Poseu-hi una còpia bona al seu lloc o esborreu el fitxer. L’iPod el torna a llegir a la següent actualització de la biblioteca."
   },
   "not_played": {
    "title": "Cançons que no s’han reproduït",
    "text": "{n, plural, one {L’iPod no l’ha pogut reproduir per un error al fitxer.} many {L’iPod no les ha pogut reproduir per errors als fitxers.} other {L’iPod no les ha pogut reproduir per errors als fitxers.}}",
    "advice": {
     "mac": "{has, select, synced {Reproduïu la cançó a Música en aquest Mac. Si tampoc no sona allà, la cançó mateixa està malmesa, així que substituïu-la a Música i sincronitzeu. Si sona, envieu els registres de l’iPod.} sideloaded {Poseu-hi una còpia bona al seu lloc o esborreu el fitxer.} other {Reproduïu una cançó sincronitzada a Música en aquest Mac. Si tampoc no sona allà, la cançó mateixa està malmesa, així que substituïu-la a Música i sincronitzeu. Si sona, envieu els registres de l’iPod. Substituïu un fitxer afegit manualment per una còpia bona, o esborreu-lo.}}",
     "windows": "{has, select, synced {Reproduïu la cançó a l’iTunes en aquest PC. Si tampoc no sona allà, la cançó mateixa està malmesa, així que substituïu-la a l’iTunes i sincronitzeu. Si sona, envieu els registres de l’iPod.} sideloaded {Poseu-hi una còpia bona al seu lloc o esborreu el fitxer.} other {Reproduïu una cançó sincronitzada a l’iTunes en aquest PC. Si tampoc no sona allà, la cançó mateixa està malmesa, així que substituïu-la a l’iTunes i sincronitzeu. Si sona, envieu els registres de l’iPod. Substituïu un fitxer afegit manualment per una còpia bona, o esborreu-lo.}}",
     "linux": "{has, select, synced {Reproduïu la cançó a l’aplicació amb què sincronitzeu. Si tampoc no sona allà, la cançó mateixa està malmesa, així que substituïu-la allà i sincronitzeu. Si sona, envieu els registres de l’iPod.} sideloaded {Poseu-hi una còpia bona al seu lloc o esborreu el fitxer.} other {Reproduïu una cançó sincronitzada a l’aplicació amb què sincronitzeu. Si tampoc no sona allà, la cançó mateixa està malmesa, així que substituïu-la allà i sincronitzeu. Si sona, envieu els registres de l’iPod. Substituïu un fitxer afegit manualment per una còpia bona, o esborreu-lo.}}"
    }
   },
   "froze": {
    "title": "Fitxers en què l’iPod s’ha bloquejat",
    "text": "{n, plural, one {L’iPod s’ha bloquejat o reiniciat mentre llegia les etiquetes d’aquest fitxer. Ara el deixa fora de la biblioteca fins que el fitxer canviï.} many {L’iPod s’ha bloquejat o reiniciat mentre llegia les etiquetes d’aquests fitxers. Ara els deixa fora de la biblioteca fins que canviïn.} other {L’iPod s’ha bloquejat o reiniciat mentre llegia les etiquetes d’aquests fitxers. Ara els deixa fora de la biblioteca fins que canviïn.}}",
    "advice": "Poseu-hi una còpia bona al seu lloc o esborreu el fitxer."
   },
   "noise": {
    "title": "Àlbums amb caràtules sincronitzades malmeses",
    "text": "{n, plural, one {Algunes de les caràtules sincronitzades a l’iPod per a aquest àlbum estan malmeses. L’iPod mostra una altra còpia bona d’una caràtula si en té, i si no, cap caràtula.} many {Algunes de les caràtules sincronitzades a l’iPod per a aquests àlbums estan malmeses. L’iPod mostra una altra còpia bona d’una caràtula si en té, i si no, cap caràtula.} other {Algunes de les caràtules sincronitzades a l’iPod per a aquests àlbums estan malmeses. L’iPod mostra una altra còpia bona d’una caràtula si en té, i si no, cap caràtula.}}",
    "advice": "Trieu «Refés les caràtules sincronitzades» a l’iPod i després sincronitzeu. Aquesta sincronització torna a copiar totes les caràtules i pot trigar una estona."
   },
   "cant_show": {
    "title": "Caràtules que l’iPod no pot mostrar",
    "text": "{n, plural, one {Aquesta cançó afegida manualment té la imatge en PNG o JPEG progressiu, i l’iPod no les pot mostrar.} many {Aquestes cançons afegides manualment tenen les imatges en PNG o JPEG progressiu, i l’iPod no les pot mostrar.} other {Aquestes cançons afegides manualment tenen les imatges en PNG o JPEG progressiu, i l’iPod no les pot mostrar.}}",
    "advice": "El RockWheel pot fer còpies que l’iPod pot mostrar."
   },
   "pictures": {
    "title": "Imatges que l’iPod no pot llegir",
    "text": "{n, plural, one {Aquesta imatge d’una cançó afegida manualment està malmesa o en un format que l’iPod no llegeix.} many {Aquestes imatges de cançons afegides manualment estan malmeses o en un format que l’iPod no llegeix.} other {Aquestes imatges de cançons afegides manualment estan malmeses o en un format que l’iPod no llegeix.}}",
    "advice": "Obriu la imatge en un editor d’imatges i torneu-la a desar com a JPEG."
   }
  },
  "unplugged": "{n, plural, one {L’iPod s’ha desconnectat una vegada sense expulsar-lo després que l’ordinador hi escrivís. Expulseu-lo abans de desconnectar-lo, perquè un fitxer que encara s’està escrivint es pot malmetre.} many {L’iPod s’ha desconnectat # vegades sense expulsar-lo després que l’ordinador hi escrivís. Expulseu-lo abans de desconnectar-lo, perquè un fitxer que encara s’està escrivint es pot malmetre.} other {L’iPod s’ha desconnectat # vegades sense expulsar-lo després que l’ordinador hi escrivís. Expulseu-lo abans de desconnectar-lo, perquè un fitxer que encara s’està escrivint es pot malmetre.}}",
  "limits": "Aquesta llista només té el que l’iPod ha detectat. Un MP3 continua sonant més enllà d’una part malmesa, i l’iPod només troba altres cançons malmeses quan les reprodueix."
 },
 "lastfm": {
  "send": "Envia les meves reproduccions a Last.fm",
  "text": {
   "mac": "Quan connecteu un iPod amb RockWheel, les cançons que ha reproduït van al vostre compte de Last.fm. Mentre estigui activat, el RockWheel té una icona a la barra de menús.",
   "windows": "Quan connecteu un iPod amb RockWheel, les cançons que ha reproduït van al vostre compte de Last.fm. Mentre estigui activat, el RockWheel té una icona a l’àrea de notificació."
  },
  "signingIn": "Permeteu RockWheel a la pàgina de Last.fm al navegador i després torneu aquí.",
  "openPage": "Torna a obrir la pàgina",
  "cancel": "Cancel·la",
  "signInFailed": "No s’ha pogut iniciar la sessió: {error}",
  "failed": "No s’ha pogut enviar: {error}",
  "loginFailed": "No s’ha pogut canviar l’inici en iniciar la sessió: {error}",
  "moveFirst": "Moveu primer RockWheel a la carpeta Aplicacions: l’ajudant de Last.fm s’inicia en iniciar la sessió des d’on és RockWheel.",
  "move": "Mou a Aplicacions",
  "moveFailed": "No s’ha pogut moure RockWheel: {error}",
  "moveDenied": "El macOS no ha deixat que RockWheel canviï la còpia de la carpeta Aplicacions. Arrossegueu-hi RockWheel vosaltres mateixos, o permeteu-lo a Configuració del Sistema › Privadesa i seguretat › Gestió d’apps, i torneu-ho a provar.",
  "moveNotYours": "La còpia de RockWheel de la carpeta Aplicacions és d’un altre usuari o del macOS, i aquesta no la pot substituir. Arrossegueu-hi RockWheel vosaltres mateixos: el Finder us demanarà la contrasenya.",
  "logKept": "No s’ha pogut buidar el registre de l’iPod, i per això les seves reproduccions es tornaran a comprovar la pròxima vegada; cap no s’envia dues vegades.",
  "signedIn": "Sessió iniciada com a {name}",
  "signOut": "Tanca la sessió de Last.fm",
  "atLogin": "Inicia en iniciar la sessió",
  "notify": "Avisa’m després de cada enviament",
  "notifyOff": "Les notificacions del RockWheel Last.fm estan desactivades a la configuració del sistema",
  "notifyOffOld": "Les notificacions del RockWheel Last.fm estan desactivades a les preferències del sistema",
  "notifyOpen": "Obre la configuració de notificacions",
  "notifyOpenOld": "Obre les preferències de notificacions",
  "stopped": "L’enviament està aturat: no s’envia res fins que l’engegueu aquí o torneu a iniciar la sessió.",
  "start": "Inicia",
  "signInAgain": "Torna a iniciar la sessió",
  "waitingPlays": "{n, plural, one {# reproducció espera el pròxim enviament.} many {# de reproduccions esperen el pròxim enviament.} other {# reproduccions esperen el pròxim enviament.}}",
  "tooOld": "{n, plural, one {# reproducció tenia més de dues setmanes, i Last.fm no l’accepta.} many {# de reproduccions tenien més de dues setmanes, i Last.fm no les accepta.} other {# reproduccions tenien més de dues setmanes, i Last.fm no les accepta.}}",
  "ahead": "{n, plural, one {# reproducció té una data més d’un dia per davant del rellotge d’aquest ordinador: segurament el rellotge de l’iPod anava malament.} many {# de reproduccions tenen una data més d’un dia per davant del rellotge d’aquest ordinador: segurament el rellotge de l’iPod anava malament.} other {# reproduccions tenen una data més d’un dia per davant del rellotge d’aquest ordinador: segurament el rellotge de l’iPod anava malament.}}",
  "review": "Revisa…",
  "aheadSheet": {
   "head": "Reproduccions amb data futura",
   "text": "El rellotge d’aquest ordinador diu {now} ({zone}). L’iPod va registrar aquestes reproduccions més d’un dia després, i per això Last.fm no les acceptaria: esperen al registre de l’iPod.",
   "logged": "Registrada",
   "song": "Cançó",
   "setAside": "Deixa-les de banda",
   "keep": "Continua esperant",
   "note": "Les que deixeu de banda no s’envien, i se’n queda una còpia en aquest ordinador. Després, poseu en hora el rellotge de l’iPod.",
   "needsIpod": "Connecteu l’iPod per deixar-les de banda."
  },
  "agent": {
   "waiting": "S’està esperant un iPod",
   "sending": "S’estan enviant reproduccions a Last.fm…",
   "sent": "{n, plural, one {S’ha enviat # reproducció, {when}} many {S’han enviat # de reproduccions, {when}} other {S’han enviat # reproduccions, {when}}}",
   "nothing": "Res de nou per enviar, {when}",
   "allSent": "No hi ha reproduccions noves: ja s’ha enviat tot (comprovat {when})",
   "when": "{day, select, today {avui a les {time}} yesterday {ahir a les {time}} other {{date} a les {time}}}",
   "notSignedIn": "Inicieu la sessió a Last.fm des de RockWheel",
   "signInAgain": "Last.fm demana que torneu a iniciar la sessió",
   "network": "No s’ha pogut connectar amb Last.fm: es tornarà a provar més tard",
   "dailyLimit": "S’ha arribat al límit diari de Last.fm: la resta, demà",
   "noApi": "Aquesta versió no pot enviar a Last.fm",
   "failed": "No s’ha pogut enviar: consulteu RockWheel",
   "sendNow": "Envia ara",
   "open": "Obre RockWheel…",
   "atLogin": "Inicia en iniciar la sessió",
   "quit": "Surt",
   "notifySent": "{n, plural, one {S’ha enviat # reproducció a Last.fm} many {S’han enviat # de reproduccions a Last.fm} other {S’han enviat # reproduccions a Last.fm}}",
   "notifySignIn": "Last.fm demana que torneu a iniciar la sessió: obriu RockWheel",
   "notifyAllSent": "No hi ha reproduccions noves: ja s’ha enviat tot a Last.fm",
   "busy": "RockWheel està ocupat amb l’iPod: torneu-ho a provar d’aquí a un minut",
   "noIpod": "No hi ha cap iPod amb RockWheel connectat",
   "unreadable": "No s’ha pogut llegir el registre de l’iPod: torneu-ho a provar d’aquí a un moment",
   "notAllowed": "El macOS no deixa que RockWheel Last.fm llegeixi l’iPod: permeteu-ho a Configuració del Sistema › Privadesa i seguretat › Fitxers i carpetes › RockWheel Last.fm › Volums extraïbles",
   "notAllowedOld": "El macOS no deixa que RockWheel Last.fm llegeixi l’iPod: permeteu-ho a Preferències del Sistema › Seguretat i privacitat › Privacitat › Fitxers i carpetes › RockWheel Last.fm › Volums extraïbles"
  }
 },
 "listenbrainz": {
  "send": "Envia les meves reproduccions a ListenBrainz",
  "text": {
   "mac": "Quan connecteu un iPod amb RockWheel, les cançons que ha reproduït van al vostre compte de ListenBrainz. Mentre estigui activat, el RockWheel té una icona a la barra de menús.",
   "windows": "Quan connecteu un iPod amb RockWheel, les cançons que ha reproduït van al vostre compte de ListenBrainz. Mentre estigui activat, el RockWheel té una icona a l’àrea de notificació.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "S’està comprovant…",
  "cancel": "Cancel·la",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "No s’ha pogut iniciar la sessió: {error}",
  "failed": "No s’ha pogut enviar: {error}",
  "signedIn": "Sessió iniciada com a {name}",
  "signedInAt": "Sessió iniciada com a {name} ({by})",
  "signOut": "Tanca la sessió de ListenBrainz",
  "sendNow": "Envia ara",
  "sending": "S’estan enviant reproduccions a ListenBrainz…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "Ha sortit l’aplicació RockWheel {version}",
  "button": "Actualitza",
  "downloading": "S’està baixant l’actualització… {pct}%",
  "installing": "S’està instal·lant l’actualització…",
  "failed": "L’actualització no s’ha instal·lat. El RockWheel ha quedat com estava.",
  "busy": "Acabeu el que s’està fent i després premeu Actualitza.",
  "moveFirst": "Moveu primer el RockWheel a la carpeta Aplicacions: des d’on és ara no es pot actualitzar."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Versió de l’app {version}",
  "line": "{version} · {system}",
  "licence": "Programari lliure: podeu compartir-lo i modificar-lo sota la Llicència Pública General de GNU, versió 3 o posterior. El seu codi font està sota la GPL versió 2 o posterior; l’app es compila amb la biblioteca de finestres de Tauri, que està sota la Llicència Apache 2.0, així que l’app en conjunt està sota la versió 3 o posterior.",
  "network": "En obrir-se, pregunta a GitHub quina és la versió més recent de RockWheel i la versió més nova d’aquesta aplicació. Només baixa els fitxers d’aquesta versió, i una versió nova de l’aplicació quan trieu Actualitza. El RockWheel no envia res per si mateix sobre vós, aquest ordinador o l’iPod. Quan trieu «Envia els registres», desa els registres de l’iPod en un zip a Baixades i obre un correu o una incidència a GitHub amb la vostra nota, el model de l’iPod, les versions del RockWheel de l’iPod i d’aquesta aplicació, i el sistema operatiu d’aquest ordinador. L’envieu vosaltres. Amb «Envia les meves reproduccions a Last.fm» activat, les cançons que ha reproduït el vostre iPod van al vostre compte de Last.fm.",
  "close": "Tanca"
 },
 "system": {
  "prompt_check": "RockWheel vol llegir el disc de l’iPod per veure quin microprogramari arrenca.",
  "prompt_install": "RockWheel vol comprovar el disc de l’iPod i preparar-lo per arrencar RockWheel.",
  "prompt_prepare": "RockWheel vol preparar el disc de l’iPod per arrencar RockWheel.",
  "prompt_convert": "El RockWheel vol esborrar el disc de l’iPod, formatar-lo per a Windows i preparar-lo per iniciar el RockWheel.",
  "prompt_admin_read": "RockWheel vol llegir directament el disc de l’iPod.",
  "prompt_admin_prepare": "RockWheel vol preparar el disc de l’iPod per arrencar RockWheel.",
  "prompt_admin_convert": "El RockWheel vol esborrar el disc de l’iPod i formatar-lo per a Windows.",
  "picker_title": "Trieu la carpeta d’una versió de RockWheel, o una carpeta de compilació amb rockbox.zip",
  "aside_title": "Vols canviar el nom de la carpeta .rockbox?",
  "aside_text": "La carpeta .rockbox d’aquest iPod no és de RockWheel. Se’n canviarà el nom per .rockbox-old- seguit de la data d’avui i es quedarà a l’iPod. La seva configuració i la seva base de dades no passaran a RockWheel.",
  "aside_rename": "Canvia el nom i instal·la",
  "aside_cancel": "Cancel·la",
  "plist_apple_events": "RockWheel llegeix les carpetes de llistes de Música per mostrar-les a l’iPod.",
  "plist_removable_volumes": "RockWheel llegeix quina versió del seu microprogramari hi ha a l’iPod.",
  "menu_about": "Quant a RockWheel",
  "menu_services": "Serveis",
  "menu_hide": "Amaga RockWheel",
  "menu_hide_others": "Amaga els altres",
  "menu_show_all": "Mostra-ho tot",
  "menu_quit": "Surt de RockWheel",
  "menu_file": "Arxiu",
  "menu_close_window": "Tanca la finestra",
  "menu_edit": "Edició",
  "menu_undo": "Desfés",
  "menu_redo": "Refés",
  "menu_cut": "Retalla",
  "menu_copy": "Copia",
  "menu_paste": "Enganxa",
  "menu_select_all": "Selecciona-ho tot",
  "menu_view": "Visualització",
  "menu_fullscreen": "Activa la pantalla completa",
  "menu_window": "Finestra",
  "menu_minimize": "Minimitza",
  "menu_zoom": "Zoom",
  "menu_help": "Ajuda",
  "menu_send_logs": "Envia els registres de l’iPod…",
  "prompt_remove": "El RockWheel vol treure el seu carregador d’arrencada del disc de l’iPod."
 },
 "eject": {
  "button": "Expulsa l’iPod",
  "label": "Expulsa l’iPod",
  "ejecting": {
   "mac": "S’està expulsant…",
   "windows": "S’està traient amb seguretat…"
  },
  "head": {
   "mac": "L’iPod s’ha expulsat",
   "windows": "L’iPod s’ha tret amb seguretat"
  },
  "text": "Ja el podeu desconnectar. RockWheel actualitza la biblioteca quan arrenca, mentre avança la barra de progrés.",
  "textPlain": "Ja el podeu desconnectar.",
  "busy": {
   "mac": "{pid, select, none {{by} està fent servir l’iPod, així que no s’ha expulsat. Tanqueu-lo, o espereu un moment, i torneu-ho a provar.} other {{by} (PID {pid}) està fent servir l’iPod, així que no s’ha expulsat. Tanqueu-lo, o espereu un moment, i torneu-ho a provar.}}",
   "windows": "{pid, select, none {{by} està fent servir l’iPod, així que no s’ha tret amb seguretat. Tanqueu-lo, o espereu un moment, i torneu-ho a provar.} other {{by} (PID {pid}) està fent servir l’iPod, així que no s’ha tret amb seguretat. Tanqueu-lo, o espereu un moment, i torneu-ho a provar.}}"
  },
  "busyUnknown": {
   "mac": "Alguna cosa està fent servir l’iPod, així que no s’ha expulsat. Tanqueu qualsevol finestra oberta a l’iPod, espereu un moment i torneu-ho a provar.",
   "windows": "Alguna cosa està fent servir l’iPod, així que no s’ha tret amb seguretat. Tanqueu qualsevol finestra oberta a l’iPod, espereu un moment i torneu-ho a provar."
  },
  "failed": {
   "mac": "No s’ha pogut expulsar l’iPod: {error}",
   "windows": "No s’ha pogut treure l’iPod amb seguretat: {error}"
  }
 },
 "digitGroup": "1.234 12.345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "El RockWheel necessita el format del Windows (FAT32). Canviar-hi esborra tot l’iPod; quan el RockWheel estigui instal·lat, una sincronització amb l’iTunes us retorna la música.",
  "linux": "El RockWheel necessita el format del Windows (FAT32). Canviar-hi esborra tot l’iPod; quan el RockWheel estigui instal·lat, una sincronització amb el Finder en un Mac o amb l’iTunes en un PC us retorna la música."
 },
 "misplacedHead": "El volum de música d’aquest iPod no és on el necessita l’iPod classic",
 "misplacedText": "El RockWheel només arrenca des del lloc on Apple posa el volum. Tornar-lo a formatar allà esborra tot l’iPod.",
 "diskModeHead": "Primer arrenqueu l’iPod en el mode de disc d’Apple",
 "diskModeText": "Apagueu l’iPod (mantingueu premut Play). Engegueu-lo i mantingueu premuts de seguida el botó central i Play fins que aparegui la pantalla del mode de disc. Després connecteu-lo.",
 "unfinishedHead": "El canvi de l’iPod al format del Windows no va acabar",
 "unfinishedText": "El RockWheel ho pot tornar a fer; esborra l’iPod. No el formateu al Windows.",
 "versionAsk": {
  "head": "El RockWheel no ha pogut llegir quin programari d’Apple té aquest iPod",
  "text": "A l’iPod, obriu Configuració › Informació. La línia Versió ha de dir {needs}.",
  "yes": "Diu {needs}"
 },
 "bootloaderReplace": "El carregador d’arrencada del RockWheel substitueix el del Rockbox: arrenca en silenci, i Hold arrenca el programari d’Apple.",
 "bootloaderReplaceLater": "El carregador d’arrencada del Rockbox, si l’iPod en té, es queda fins que trieu Reinstal·la el carregador d’arrencada… un cop copiats els fitxers. El del RockWheel arrenca en silenci, i Hold arrenca el programari d’Apple.",
 "reinstall": {
  "button": "Reinstal·la el carregador d’arrencada…"
 },
 "remove": {
  "button": "Elimina el RockWheel…",
  "head": "Voleu eliminar el RockWheel d’aquest iPod?",
  "text": {
   "mac": "L’iPod tornarà a arrencar el programari d’Apple. La música es queda. La carpeta del RockWheel també: esborreu-la al Finder si voleu.",
   "windows": "L’iPod tornarà a arrencar el programari d’Apple. La música es queda. La carpeta del RockWheel també: esborreu-la a l’Explorador de fitxers si voleu.",
   "linux": "L’iPod tornarà a arrencar el programari d’Apple. La música es queda. La carpeta del RockWheel també: esborreu-la al gestor de fitxers si voleu."
  },
  "go": "Elimina",
  "done": "S’ha eliminat el RockWheel",
  "doneText": "A partir d’ara l’iPod arrenca el programari d’Apple. La música encara hi és."
 },
 "dfu": {
  "head": "Poseu l’iPod en el seu mode d’actualització",
  "why": "El carregador d’arrencada del RockWheel va a la memòria pròpia de l’iPod, al costat del programari d’Apple.",
  "whyRemove": "El carregador d’arrencada del RockWheel surt de la memòria pròpia de l’iPod, i el programari d’Apple arrenca com abans.",
  "steps": [
   "Manteniu l’iPod connectat.",
   "Activeu l’interruptor Hold i desactiveu-lo.",
   "Mantingueu premuts Menu i el botó central. Al cap d’uns 6 segons l’iPod es reinicia.",
   "Continueu prement uns 8 segons més, fins que la pantalla quedi negra. Després deixeu anar."
  ],
  "waiting": "S’espera l’iPod en mode d’actualització…",
  "release": "Deixeu anar els botons.",
  "sending": "S’envia el carregador d’arrencada del RockWheel",
  "sendingRemove": "Es treu el carregador d’arrencada del RockWheel",
  "listen": "Sentireu un xiulet agut i curt, després dos xiulets, greu i agut, i l’iPod es reiniciarà.",
  "restarting": "L’iPod s’està reiniciant",
  "done": "El carregador d’arrencada del RockWheel està instal·lat",
  "linuxAsk": "El sistema us demana la contrasenya un cop, perquè el RockWheel pugui fer servir el mode d’actualització de l’iPod fins que aquest ordinador es reiniciï.",
  "refused": "L’iPod no ha acceptat el carregador d’arrencada i arrenca com abans. Heu sentit un to greu, o dos?",
  "oneTone": "Un to",
  "twoTones": "Dos tons",
  "refusedOne": "No s’ha canviat res. Mantingueu premuts Menu i el botó central fins que l’iPod es reiniciï i torneu-ho a provar.",
  "refusedTwo": "No hi ha espai per a ell a la memòria de l’iPod. Envieu els registres; no s’ha canviat res.",
  "outcomes": {
   "taken_over": {
    "mac": "El Mac s’ha apoderat primer de l’iPod. Un moment després que un iPod entri en mode d’actualització, el macOS hi carrega la recuperació d’Apple, i el RockWheel ja no el pot fer servir. No s’ha canviat res. Mantingueu premuts Menu i el botó central fins que l’iPod es reiniciï i torneu-ho a provar.",
    "windows": "El PC s’ha apoderat primer de l’iPod. Un moment després que un iPod entri en mode d’actualització, el Windows hi carrega la recuperació d’Apple, i el RockWheel ja no el pot fer servir. No s’ha canviat res. Mantingueu premuts Menu i el botó central fins que l’iPod es reiniciï i torneu-ho a provar."
   },
   "not_sent": "El carregador d’arrencada no ha arribat a l’iPod. No s’ha canviat res. Mantingueu premuts Menu i el botó central fins que l’iPod es reiniciï i torneu-ho a provar.",
   "damaged": "Pot ser que la memòria d’arrencada de l’iPod estigui malmesa. Restaureu-lo al Finder o a l’iTunes: això l’esborra. La música torna amb una sincronització.",
   "no_return": "L’iPod no ha tornat. Si la pantalla mostra el RockWheel, el carregador d’arrencada està instal·lat: trieu Sincronitza a l’iPod, o poseu Configuració › Connexions › USB a Sincronitza.",
   "no_device": "L’iPod no ha aparegut en mode d’actualització. Torneu a fer els passos.",
   "driver_missing": "El Windows no té controlador per al mode d’actualització de l’iPod. Instal·leu l’iTunes des del web d’Apple i torneu-ho a provar.",
   "permission": "El RockWheel no ha tingut permís per fer servir el mode d’actualització de l’iPod.",
   "several_devices": "Hi ha més d’un dispositiu en mode d’actualització. Deixeu connectat només aquest iPod i torneu-ho a provar.",
   "other_ipod": "Hi havia un altre iPod connectat, així que no s’ha enviat res. Deixeu connectat només aquest iPod i torneu-ho a provar.",
   "wrong_image": "El carregador d’arrencada d’aquests fitxers no és cap dels que envia aquest RockWheel. No s’ha canviat res."
  }
 }
});
