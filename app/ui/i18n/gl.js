// RockWheel's window in gl: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("gl", {
 "checkButton": "Comprobar o iPod",
 "checking": "Comprobando…",
 "fromFolder": "Instalar desde un cartafol…",
 "footChecks": "Busca versións novas ao abrirse",
 "about": "Acerca de",
 "sendLogs": "Enviar rexistros…",
 "showIn": {
  "mac": "Mostrar no Finder",
  "windows": "Mostrar no Explorador de ficheiros",
  "linux": "Mostrar no cartafol"
 },
 "download": "Descarga de {mb} MB",
 "searching": "Buscando o teu iPod…",
 "connectHead": "Conecta o teu iPod",
 "connectText": {
  "mac": "Conéctao co seu cable. Co firmware orixinal debería aparecer no Finder; se non aparece, activa primeiro o seu uso como disco no Finder.",
  "windows": "Conéctao co seu cable. Co firmware orixinal debería aparecer no Explorador de ficheiros; se non aparece, activa primeiro «Activar uso como disco» para el no iTunes.",
  "linux": "Conéctao co seu cable. Co firmware orixinal debería aparecer no xestor de ficheiros; se non aparece, activa antes o seu uso como disco no Finder dun Mac ou no iTunes dun PC."
 },
 "moreHead": "Hai máis dun iPod conectado",
 "moreText": "{n, plural, one {Hai # iPod conectado. Deixa conectado só aquel no que vas instalar.} other {Hai # iPods conectados. Deixa conectado só aquel no que vas instalar.}}",
 "macHead": {
  "mac": "Este iPod ten formato para Mac",
  "windows": "Este iPod non ten formato para Windows"
 },
 "macText": {
  "mac": "RockWheel precisa o formato de Windows (FAT32). O cambio borra todo o que hai no iPod; cando RockWheel estea instalado, unha sincronización co Finder devolverache a música.",
  "windows": "RockWheel necesita o formato de Windows (FAT32). Restaura o iPod no iTunes neste PC: así queda en FAT32, pero bórrase. Sincronízao primeiro e logo instala RockWheel.",
  "linux": "RockWheel necesita o formato de Windows (FAT32), e en Linux esta aplicación aínda non pode cambiar o formato. Restaura o iPod no iTunes dun PC con Windows (iso formátao como FAT32 e bórrao), ou cámbiao con RockWheel nun Mac. Despois instala RockWheel."
 },
 "eraseHint": "Non se borra nada ata que escribas ERASE na seguinte pantalla.",
 "erase": {
  "head": "Borrar este iPod para RockWheel?",
  "text": "{name, select, none {Pasar o iPod ao formato de Windows (FAT32) borra todo o que contén: a música, as fotos, os podcasts e calquera ficheiro que gardes nel.} other {Pasar «{name}» ao formato de Windows (FAT32) borra todo o que contén: a música, as fotos, os podcasts e calquera ficheiro que gardes nel.}}",
  "steps": {
   "mac": [
    "Sincronízao primeiro co Finder: só así chegan ao teu Mac as reproducións e valoracións desde a última sincronización.",
    "Cando RockWheel estea instalado, volve sincronizalo: a túa música volve desde o Mac. As fotos e os ficheiros que só están no iPod, non."
   ],
   "windows": [
    "Sincronízao primeiro con iTunes: as reproducións e valoracións desde a última sincronización só chegan ao teu PC así.",
    "Cando RockWheel estea instalado, volve sincronizalo: a túa música volve desde o PC. As fotos e os ficheiros que só están no iPod, non."
   ],
   "linux": [
    "Sincronízao primeiro co Finder ou con iTunes, no ordenador co que se sincroniza: as reproducións e valoracións desde a última sincronización só chegan a ese ordenador así.",
    "Cando RockWheel estea instalado, volve sincronizalo alí: a túa música volve. As fotos e os ficheiros que só están no iPod, non."
   ]
  },
  "stays": "{model, select, photo {O software de Apple queda no iPod photo, xunto a RockWheel.} classic {O software de Apple queda no iPod classic, xunto a RockWheel.} other {O software de Apple queda no iPod Video, xunto a RockWheel.}}",
  "label": "Escribe ERASE para confirmar",
  "note": {
   "mac": "macOS pídeche o contrasinal antes de borrar nada. Mantén o iPod conectado ata que RockWheel diga que rematou.",
   "windows": "Windows pídeche permiso antes de borrar nada. Mantén o iPod conectado ata que RockWheel diga que rematou.",
   "linux": "O sistema pídeche o contrasinal antes de borrar nada. Mantén o iPod conectado ata que RockWheel diga que rematou."
  },
  "cancel": "Cancelar",
  "button": "Borrar e instalar"
 },
 "noVolumeHead": "Non está o volume de música do iPod",
 "noVolumeText": {
  "mac": "O Mac ve o iPod, pero non montou o seu volume de música. Agarda un momento, ou desconéctao e volve conectalo. Se segue sen aparecer, por exemplo tras un borrado que non rematou, restaura o iPod no Finder: selecciónao e fai clic en Restaurar iPod.",
  "windows": "Windows ve o iPod, pero non lle deu letra de unidade. Pode que teña formato para Mac: «Comprobar o iPod» dirao.",
  "linux": "Linux ve o iPod, pero non montou o seu volume de música. Abre o iPod no xestor de ficheiros, ou desconéctao e volve conectalo."
 },
 "cantReadText": {
  "mac": "RockWheel non ten permiso para ler o iPod. Permíteo en Axustes do Sistema › Privacidade e seguranza › Ficheiros e cartafoles › Volumes extraíbles.",
  "windows": "RockWheel non puido ler a unidade do iPod.",
  "linux": "RockWheel non puido ler a unidade do iPod."
 },
 "classicRemountText": {
  "mac": "O volume de música do iPod está montado de xeito que RockWheel non pode usalo. RockWheel vólveo montar cando comezas.",
  "windows": "O volume de música do iPod está montado de xeito que RockWheel non pode usalo. RockWheel vólveo montar cando comezas.",
  "linux": "O volume de música do iPod está montado de xeito que RockWheel non pode usalo. RockWheel vólveo montar cando comezas; Linux pode pedirche o contrasinal."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} libres}}",
 "gb": "{n} GB",
 "noDevice": "Ningún iPod",
 "onYourIpod": "No teu iPod",
 "latest": "A máis recente",
 "available": "Dispoñible",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Só o firmware orixinal",
 "kindDev": "Versión de desenvolvemento",
 "kindUnfinished": "Actualización sen rematar",
 "kindOther": "Firmware para outro reprodutor ({target})",
 "noRockWheel": "Ningún",
 "versionUnknown": "Descoñecida",
 "latestUnknown": "—",
 "latestOffline": "Non se puido comprobar",
 "latestChecking": "Comprobando…",
 "noRelease": {
  "offline": "Este ordenador non ten conexión a internet, así que non se pode descargar RockWheel. Comproba a conexión a internet e téntao de novo.",
  "unreachable": "Non se puido contactar con GitHub, así que non se pode descargar RockWheel. Comproba a conexión a internet e téntao de novo.",
  "answered": "GitHub respondeu cun erro (HTTP {status}), así que non se pode descargar RockWheel. Téntao de novo máis tarde."
 },
 "offers": {
  "install": "Pódese instalar RockWheel {to}. A túa música queda no iPod, e o firmware orixinal tamén.",
  "rockbox": "Rockbox. Os seus axustes gardaríanse nun cartafol chamado .rockbox-old.",
  "update": "Actualización {from} → {to} dispoñible. Os teus axustes, a túa biblioteca e as túas reproducións quedan como están.",
  "up_to_date": "O iPod ten a versión máis recente, {version}.",
  "newer": "{version} é máis recente que a última versión publicada, {latest}.",
  "development_build": "Unha versión de desenvolvemento: non se lle ofrece ningunha versión por si soa.",
  "unknown_version": "RockWheel, pero non se pode ler a súa versión.",
  "no_release": "",
  "not_supported": "Este iPod non é compatible: RockWheel funciona no iPod Video (5.ª e 5,5.ª xeración) e no iPod photo.",
  "no_build": "A versión máis recente, {version}, non ten RockWheel para este iPod.",
  "finish": "A actualización a {to} non rematou. Ata que remate, o iPod arrinca a súa versión anterior."
 },
 "go": {
  "install": "Instalar RockWheel {to}",
  "update": "Actualizar a {to}",
  "reinstall": "Reinstalar {version}",
  "finish": "Rematar a actualización a {to}",
  "erase": "Borrar e instalar RockWheel…",
  "remount": "Volver montar e continuar"
 },
 "passwordNote": {
  "mac": "macOS pídeche o contrasinal para ler o disco do iPod. «Comprobar o iPod» non escribe nada.",
  "windows": "Windows pídeche permiso para ler o disco do iPod. «Comprobar o iPod» non escribe nada.",
  "linux": "O sistema pídeche o contrasinal para abrir o disco do iPod. «Comprobar o iPod» non escribe nada."
 },
 "goNote": {
  "mac": "macOS pídeche o contrasinal unha vez, para comprobar o disco do iPod.",
  "windows": "Windows pídeche permiso unha vez, para comprobar o disco do iPod.",
  "linux": "O sistema pídeche o contrasinal para abrir o disco do iPod."
 },
 "cancelledNote": {
  "mac": "Cancelado. Non se cambiou nada.",
  "windows": "Cancelado. Non se cambiou nada.",
  "linux": "Cancelado. Non se cambiou nada. Se aínda non lle puxeches contrasinal a esta conta, como nunha Steam Deck nova, abre Konsole e escribe passwd."
 },
 "resultHead": "Resultados da comprobación",
 "resultRaw": "O informe completo",
 "cancelled": {
  "mac": "Cancelouse a comprobación. Non se leu nada.",
  "windows": "Cancelouse a comprobación. Non se leu nada.",
  "linux": "Cancelouse a comprobación. Non se leu nada. Se aínda non lle puxeches contrasinal a esta conta, como nunha Steam Deck nova, abre Konsole e escribe passwd."
 },
 "failed": "A comprobación fallou: {error}",
 "rows": {
  "model": "Modelo",
  "format": "Formato",
  "bootloader": "Cargador de arranque",
  "partition": "Partición do firmware",
  "sector": "Tamaño de sector",
  "osos": "Imaxe principal do firmware",
  "next": "Imaxe seguinte",
  "gap": "Espazo tras o cargador",
  "maxBoot": "Maior cargador no seu sitio",
  "method": "Lido mediante",
  "patcherError": "ipodpatcher",
  "directError": "Lectura directa",
  "refused": "Rexeitado"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Outro iPod (modelo {number})",
 "formatWin": "Windows (FAT32), «winpod»",
 "formatMac": "Mac (HFS+), «macpod»",
 "bootloaderYes": "{name, select, none {Instalado, {n, plural, one {# byte} other {# bytes}}} other {Instalado, {n, plural, one {# byte} other {# bytes}} ({name})}}",
 "bootloaderNo": "Non instalado",
 "bootloaderUnknown": "Descoñecido: non se puido ler o disco",
 "bytes": "{n, plural, one {# byte} other {# bytes}}",
 "osos": "en {offset}, de {length}, cargador en +{entry}",
 "methods": {
  "authopen": "authopen de macOS",
  "direct": "unha lectura directa",
  "helper": "o asistente",
  "classic": "os propios ficheiros do iPod"
 },
 "run": {
  "headUpdate": "Actualizando a {version}",
  "headFinish": "Rematando a actualización a {version}",
  "headFolder": "Instalando desde un cartafol",
  "sub": "Mantén o iPod conectado.",
  "files": {
   "now": "Descargando {version}",
   "nowFolder": "Comprobando os ficheiros",
   "done": "Descargado e comprobado",
   "doneFolder": "Ficheiros comprobados"
  },
  "ipod": {
   "now": "Comprobando o iPod",
   "nowNote": {
    "mac": "macOS pídeche o contrasinal",
    "windows": "Windows pídeche permiso",
    "linux": "O sistema pídeche o contrasinal"
   },
   "done": "iPod comprobado",
   "doneNote": "{model, select, photo {iPod photo, listo para a actualización} classic {iPod classic, listo para a actualización} other {iPod Video, listo para a actualización}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, listo para RockWheel} classic {iPod classic, listo para RockWheel} other {iPod Video, listo para RockWheel}}"
  },
  "erase": {
   "now": "Borrando o iPod e formatándoo para Windows",
   "nowNote": "Non desconectes o iPod",
   "done": "Borrado e formatado para Windows",
   "checked": "{model, select, photo {iPod photo, formatado para Mac} classic {iPod classic, listo para formatar} other {iPod Video, formatado para Mac}}"
  },
  "prepare": {
   "now": "Preparando o iPod para arrincar RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows volve pedirche permiso"
   },
   "done": "iPod listo para arrincar RockWheel",
   "doneNote": "O firmware propio do iPod tamén queda"
  },
  "copy": "Copiando RockWheel {version}",
  "check": "Comprobando a copia",
  "eject": {
   "mac": "Expulsando",
   "windows": "Quitando de forma segura"
  },
  "filesOf": "{total, plural, one {{done} de # ficheiro} other {{done} de # ficheiros}}",
  "mbOf": "{done} de {total} MB",
  "stop": "Deter",
  "stopping": "Detendo tras este ficheiro…"
 },
 "done": {
  "head": "RockWheel {version} está no teu iPod",
  "ejected": {
   "mac": "O iPod foi expulsado.",
   "windows": "O iPod quitouse de forma segura."
  },
  "next": "Desconecta o iPod. Reiniciarase só con {version}.",
  "firstSteps": {
   "mac": [
    "Desconecta o iPod. Se non se reinicia só, mantén premidos Menu e o botón central ata que o faga.",
    "Volve conectalo. Aparece no Finder como un iPod: sincroniza a túa música desde aí. Non escollas Restaurar no Finder: borra o iPod e quita RockWheel.",
    "Desconéctao. A biblioteca cárgase mentres avanza a barra de progreso."
   ],
   "windows": [
    "Desconecta o iPod. Se non se reinicia só, mantén premidos Menu e o botón central ata que o faga.",
    "Volve conectalo. Aparece no iTunes como un iPod: sincroniza a túa música desde aí. Non escollas Restaurar no iTunes: borra o iPod e quita RockWheel.",
    "Desconéctao. A biblioteca cárgase mentres avanza a barra de progreso."
   ],
   "linux": [
    "Desconecta o iPod. Se non se reinicia só, mantén premidos Menu e o botón central ata que o faga.",
    "Volve conectalo. Sincroniza a túa música co Finder dun Mac ou o iTunes dun PC, ou copia cancións nel desde o xestor de ficheiros: o iPod engádeas á súa biblioteca. Non o restaures: iso borra o iPod e quita RockWheel.",
    "Desconéctao. A biblioteca cárgase mentres avanza a barra de progreso."
   ]
  },
  "convertedStep": "Volve conectalo. Aparece no Finder como un iPod: sincronízao aí e a túa música volve desde o Mac. Non escollas Restaurar no Finder: borra o iPod e quita RockWheel.",
  "firstNote": "{model, select, photo {Para arrincar o firmware orixinal, activa o interruptor Hold mentres arrinca.} classic {Para arrincar o software de Apple, activa o interruptor Hold mentres arrinca.} other {Para arrincar o firmware orixinal, por exemplo para vídeo, activa o interruptor Hold mentres arrinca.}}",
  "rewritten": "{n, plural, one {Escribiuse # ficheiro dúas veces: a primeira copia non se lía igual.} other {Escribíronse # ficheiros dúas veces: a primeira copia non se lía igual.}}",
  "gamesMissing": "Estes ficheiros non traen os xogos extra, así que os xogos quedaron como estaban.",
  "button": "Feito",
  "classicNote": {
   "mac": "Non escollas Actualizar nin Restaurar no Finder: Actualizar quita o cargador de arranque de RockWheel, e Restaurar borra o iPod.",
   "windows": "Non escollas Actualizar nin Restaurar en iTunes: Actualizar quita o cargador de arranque de RockWheel, e Restaurar borra o iPod.",
   "linux": "Non escollas Actualizar nin Restaurar no Finder nin en iTunes: Actualizar quita o cargador de arranque de RockWheel, e Restaurar borra o iPod."
  },
  "bootloaderOffered": "Pode que o cargador de arranque deste iPod aínda non sexa o de RockWheel: Reinstalar o cargador de arranque… pono mediante o modo de actualización do iPod.",
  "bootloaderIfApple": "Desconecta o iPod. Os seus ficheiros están actualizados. Se despois inicia o software de Apple, Reinstalar o cargador de arranque… pon o cargador de arranque de RockWheel.",
  "rockboxBootloaderStays": "Desconecta o iPod. Os seus ficheiros están actualizados, e o cargador de arranque de Rockbox, se o ten, iníciaos. Reinstalar o cargador de arranque… substitúeo polo de RockWheel, que tamén se pon se no seu lugar inicia o software de Apple.",
  "descriptionUnread": {
   "mac": "O Finder mostrará este iPod como un modelo de 120 GB: esta vez RockWheel non puido ler como se describe o iPod. Para arranxalo, volve conectalo no modo disco de Apple e abre RockWheel.",
   "windows": "iTunes mostrará este iPod como un modelo de 120 GB: esta vez RockWheel non puido ler como se describe o iPod. Para arranxalo, volve conectalo no modo disco de Apple, abre RockWheel e dálle permiso cando Windows o pida.",
   "linux": "O Finder e iTunes mostrarán este iPod como un modelo de 120 GB: esta vez RockWheel non puido ler como se describe o iPod. Para arranxalo, volve conectalo no modo disco de Apple, abre RockWheel e escribe o teu contrasinal cando cho pida."
  },
  "descriptionUnsaved": {
   "mac": "O Finder mostrará este iPod como un modelo de 120 GB: RockWheel non puido gardar como se describe o iPod.",
   "windows": "iTunes mostrará este iPod como un modelo de 120 GB: RockWheel non puido gardar como se describe o iPod.",
   "linux": "O Finder e iTunes mostrarán este iPod como un modelo de 120 GB: RockWheel non puido gardar como se describe o iPod."
  }
 },
 "errors": {
  "no_room": {
   "head": "O iPod necesita {short_mb} MB máis de espazo libre",
   "text": {
    "mac": "Libera algo de espazo (quita uns álbums no Finder) e téntao de novo. Non se cambiou nada no iPod.",
    "windows": "Libera algo de espazo (quita uns álbums no iTunes) e téntao de novo. Non se cambiou nada no iPod.",
    "linux": "Libera algo de espazo (quita algo de música do iPod) e téntao de novo. Non se cambiou nada no iPod."
   }
  },
  "download": {
   "head": "Non se puido descargar RockWheel",
   "text": "Comproba a conexión a internet e preme Continuar."
  },
  "damaged": {
   "head": "A descarga está danada",
   "text": "As súas sumas de verificación non coinciden, así que non se copiou nada. Téntao de novo máis tarde."
  },
  "unknown_bootloader": {
   "head": "O cargador de arranque non é o esperado",
   "text": "O cargador de arranque desta versión non é un dos que coñece a app. Non se copiou nada."
  },
  "missing": {
   "head": "Ese cartafol non ten RockWheel para este iPod",
   "text": "Escolle o cartafol dunha versión de RockWheel, ou un cartafol de compilación con rockbox.zip."
  },
  "no_build": {
   "head": "Esta versión non ten RockWheel para este iPod",
   "text": "Instala desde un cartafol con RockWheel para este iPod, ou agarda por unha versión que o teña. Non se cambiou nada."
  },
  "archive": {
   "head": "Non se poden ler os ficheiros",
   "text": "O arquivo do firmware está danado ou non é RockWheel para este iPod. Non se copiou nada."
  },
  "files": {
   "head": "Non se poden ler os ficheiros",
   "text": "Copia o informe para unha incidencia."
  },
  "no_ipod": {
   "head": "O iPod non está conectado",
   "text": "Conéctao e preme Continuar."
  },
  "no_volume": {
   "head": "Non está o volume de música do iPod",
   "text": "Agarda un momento, ou desconecta o iPod e volve conectalo; logo preme Continuar."
  },
  "more_than_one": {
   "head": "Hai máis dun iPod conectado",
   "text": "Deixa conectado só aquel no que vas instalar."
  },
  "mac_formatted": {
   "head": {
    "mac": "Este iPod ten formato para Mac",
    "windows": "Este iPod non ten formato para Windows"
   },
   "text": {
    "mac": "RockWheel precisa o formato de Windows (FAT32). Volve atrás e escolle Borrar e instalar RockWheel… para cambialo. Non se cambiou nada.",
    "windows": "RockWheel necesita o formato de Windows (FAT32). Restaura o iPod no iTunes neste PC: así queda en FAT32, pero bórrase. Non se cambiou nada.",
    "linux": "RockWheel necesita o formato de Windows (FAT32), e en Linux esta aplicación aínda non pode cambiar o formato. Restaura o iPod no iTunes dun PC con Windows, ou cámbiao con RockWheel nun Mac. Non se cambiou nada."
   }
  },
  "erase_failed": {
   "head": "Non se puido borrar o iPod",
   "text": "O novo formato non se aplicou: o iPod está como estaba, formatado para Mac e coa túa música. Volve conectalo e téntao de novo."
  },
  "erase_half": {
   "head": "O iPod quedou medio borrado",
   "text": "O seu disco xa non ten ningún dos dous formatos enteiro. Restáurao no Finder: selecciona o iPod e fai clic en Restaurar iPod, que lle devolve o software de Apple e o formato de Mac. Despois volve abrir RockWheel. Se o Finder non ve o iPod, ponno antes en modo disco: mantén Menu e Select ata que se reinicie e despois Select e Play."
  },
  "format_failed": {
   "head": "Non se puido formatar o iPod",
   "text": "Está borrado e non se puido escribir o seu novo volume de música. Restáurao no Finder: selecciona o iPod e fai clic en Restaurar iPod. Despois volve abrir RockWheel."
  },
  "erase_not_seen": {
   "head": "O Mac non viu o novo formato do iPod",
   "text": "O iPod está borrado e formatado para Windows, e o software de Apple segue arrincando nel. Desconéctao, volve conectalo e abre RockWheel: a instalación continúa desde aí. Cando RockWheel estea instalado, sincroniza o iPod co Finder para recuperar a túa música."
  },
  "convert_refused": {
   "head": "RockWheel non pode cambiar o formato deste iPod",
   "text": "O seu disco non está organizado como espera RockWheel para un iPod Video, photo ou classic, así que non se borrou nada. Copia o informe para unha incidencia."
  },
  "not_supported": {
   "head": "Este iPod non é compatible",
   "text": "RockWheel funciona no iPod Video (5.ª e 5,5.ª xeración), no iPod photo e no iPod classic. Non se cambiou nada."
  },
  "not_supported_layout": {
   "head": "Este iPod non é compatible",
   "text": {
    "mac": "RockWheel funciona no iPod Video (5.ª e 5,5.ª xeración) e no iPod photo, e o disco deste iPod non está organizado coma o deles. Se é un deles, restáurao no Finder (iso bórrao) e despois instala RockWheel. Non se cambiou nada.",
    "windows": "RockWheel funciona no iPod Video (5.ª e 5,5.ª xeración) e no iPod photo, e o disco deste iPod non está organizado coma o deles. Se é un deles, restáurao no iTunes ou en Apple Devices (iso bórrao) e despois instala RockWheel. Non se cambiou nada.",
    "linux": "RockWheel funciona no iPod Video (5.ª e 5,5.ª xeración) e no iPod photo, e o disco deste iPod non está organizado coma o deles. Se é un deles, restáurao no Finder dun Mac ou no iTunes dun PC (iso bórrao) e despois instala RockWheel. Non se cambiou nada."
   }
  },
  "old_firmware": {
   "head": "Este iPod necesita primeiro o software máis recente de Apple",
   "text": {
    "mac": "Ten o software {has} de Apple, e RockWheel necesita o {needs}. Selecciona o iPod no Finder e fai clic en Actualizar, non en Restaurar: actualizar conserva a túa música. Despois volve abrir RockWheel. Non se cambiou nada.",
    "windows": "Ten o software {has} de Apple, e RockWheel necesita o {needs}. Selecciona o iPod en iTunes e fai clic en Actualizar, non en Restaurar: actualizar conserva a túa música. Despois volve abrir RockWheel. Non se cambiou nada.",
    "linux": "Ten o software {has} de Apple, e RockWheel necesita o {needs}. Selecciona o iPod no Finder dun Mac ou no iTunes dun PC e fai clic en Actualizar, non en Restaurar: actualizar conserva a túa música. Despois volve abrir RockWheel. Non se cambiou nada."
   },
   "classicWhy": "Actualízao antes de instalar RockWheel: unha actualización posterior quita o cargador de arranque de RockWheel."
  },
  "unreadable": {
   "head": "Non se pode ler o iPod",
   "text": "Volve conectalo e preme Continuar."
  },
  "not_allowed": {
   "head": "Non se aceptou o contrasinal",
   "text": {
    "mac": "Fai falta o contrasinal dun administrador para ler e preparar o disco do iPod. Non se cambiou nada.",
    "windows": "Fai falta o contrasinal dun administrador para ler e preparar o disco do iPod. Non se cambiou nada.",
    "linux": "Fai falta o contrasinal dun administrador para ler e preparar o disco do iPod. Non se cambiou nada. Se aínda non lle puxeches contrasinal a esta conta, como nunha Steam Deck nova, abre Konsole e escribe passwd."
   }
  },
  "no_password": {
   "head": "O sistema non puido pedirche o contrasinal",
   "text": "Para abrir o disco do iPod cómpre o teu contrasinal. Nunha Steam Deck, pon un primeiro: abre Konsole e escribe passwd. Despois téntao de novo. Non se cambiou nada."
  },
  "no_udisks": {
   "head": "RockWheel necesita udisks2",
   "text": "Atopa e abre o iPod a través de udisks2, que non se está a executar neste ordenador. Instala o paquete udisks2 do teu sistema, ou instala RockWheel co script nun terminal."
  },
  "no_bootloader_file": {
   "head": "Estes ficheiros non poden preparar un iPod novo",
   "text": "Unha primeira instalación necesita o bootloader da versión para este iPod. Escolle o cartafol dunha versión, ou instala a versión máis recente. Non se cambiou nada."
  },
  "prepare_refused": {
   "head": "Non se pode preparar o iPod",
   "text": "O seu firmware non está organizado como se esperaba. Copia o informe para unha incidencia. Non se cambiou nada."
  },
  "restore_ipod": {
   "head": "RockWheel non se pode instalar no firmware deste iPod",
   "text": {
    "mac": "A súa partición do firmware está organizada dun xeito que o instalador non pode cambiar con seguridade, así que non se cambiou nada. Restaurar o iPod no Finder volve organizala: selecciónao e fai clic en Restaurar iPod. Iso borra o iPod e quita os cambios que outras apps fixeron no seu software de Apple; despois volve sincronizar a túa música. Logo instala RockWheel.",
    "windows": "A súa partición do firmware está organizada dun xeito que o instalador non pode cambiar con seguridade, así que non se cambiou nada. Restaurar o iPod no iTunes ou en Apple Devices volve organizala. Iso borra o iPod e quita os cambios que outras apps fixeron no seu software de Apple; despois volve sincronizar a túa música. Logo instala RockWheel.",
    "linux": "A súa partición de firmware está organizada dun xeito que o instalador non pode cambiar con seguridade, así que non se cambiou nada. Restaurar o iPod no Finder dun Mac ou no iTunes dun PC volve organizala. Iso borra o iPod e quita os cambios que outras aplicacións fixeron no software de Apple; despois volve pór a túa música. Logo instala RockWheel."
   }
  },
  "cut_short": {
   "head": "A última instalación interrompeuse",
   "text": {
    "mac": "A copia deste ordenador do que cambiou esa instalación está danada ou falta, así que RockWheel non a pode rematar nin desfacer. O firmware do iPod pode ter quedado a medio cambiar: restaura o iPod no Finder (selecciónao e fai clic en Restaurar iPod; iso bórrao) e despois instala RockWheel.",
    "windows": "A copia deste ordenador do que cambiou esa instalación está danada ou falta, así que RockWheel non a pode rematar nin desfacer. O firmware do iPod pode ter quedado a medio cambiar: restaura o iPod no iTunes ou en Apple Devices (iso bórrao) e despois instala RockWheel.",
    "linux": "A copia neste ordenador do que cambiou esa instalación está danada ou falta, así que RockWheel non a pode rematar nin desfacer. O firmware do iPod pode ter quedado medio cambiado: restaura o iPod no Finder dun Mac ou no iTunes dun PC (iso bórrao) e despois instala RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel non puido gardar unha copia de seguranza",
   "text": "Primeiro garda neste ordenador unha copia do que cambia, e non puido facelo. Non se cambiou nada."
  },
  "backup_room": {
   "head": "Non hai espazo para a copia de seguranza neste ordenador",
   "text": "Antes de cambiar o iPod, RockWheel garda neste ordenador unha copia do que cambia, e para iso precisa {short_mb} MB libres. Libera algo de espazo e preme Continuar. Non se cambiou nada."
  },
  "unmount": {
   "head": "O iPod está en uso",
   "text": "{by, select, none {Pecha calquera xanela aberta no iPod e preme Continuar. Non se cambiou nada.} other {{by} está a usar o iPod. Péchao e preme Continuar. Non se cambiou nada.}}"
  },
  "rolled_back": {
   "head": "Non se puido preparar o iPod",
   "text": "O escrito non se lía igual, así que RockWheel deixou o iPod como estaba. Volve conectalo e preme Continuar para tentalo de novo."
  },
  "restore_failed": {
   "head": "O iPod quedou a medio preparar",
   "text": "RockWheel gardou neste ordenador o que cambiou. Volve conectar o iPod e preme Continuar: primeiro remata ou desfai o cambio. Se mentres tanto o iPod non arrinca, o seu modo disco segue funcionando: mantén premidos o botón central e Play mentres se reinicia."
  },
  "backup_copy": {
   "head": "RockWheel non puido gardar a súa copia de seguranza",
   "text": "A copia de seguranza do iPod non se puido copiar ao cartafol propio da app, así que quedou onde di o informe. Copia o informe para unha incidencia."
  },
  "fda_refused": {
   "head": "macOS segue rexeitando o disco do iPod",
   "text": "O acceso total ao disco está activado, e aínda así macOS non deixou que RockWheel chegase ao disco do iPod. Copia o informe para unha incidencia. Non se cambiou nada."
  },
  "prepare_failed": {
   "head": "Non se puido preparar o iPod",
   "text": "Non se cambiou nada no iPod. Os detalles din por que; preme Continuar para tentalo de novo, e copia o informe se volve pasar."
  },
  "check_unknown": {
   "head": "Non se puido ler o disco do iPod",
   "text": "Volve conectar o iPod e preme Continuar. Non se cambiou nada."
  },
  "check_failed": {
   "head": "Non se puido comprobar o iPod",
   "text": "Volve conectar o iPod e preme Continuar. Non se cambiou nada."
  },
  "ipod_changed": {
   "head": "O iPod cambiou",
   "text": "Conecta só o iPod co que comezaches e téntao de novo."
  },
  "write": {
   "head": "A copia detívose",
   "text": "Volve conectar o iPod e preme Continuar: a actualización segue desde aquí. Ata entón o iPod arrinca a súa versión anterior."
  },
  "full": {
   "head": "O iPod está cheo",
   "text": "Libera algo de espazo e preme Continuar. Ata entón o iPod arrinca a súa versión anterior."
  },
  "read": {
   "head": "Non se puido volver ler a copia",
   "text": "Volve conectar o iPod e preme Continuar para comprobala de novo."
  },
  "remount": {
   "head": "Non se puido comprobar a copia",
   "text": "{by, select, none {Pecha calquera xanela do Finder aberta no iPod e preme Continuar.} other {{by} está a usar o iPod. Péchao e preme Continuar.}}",
   "lost": "O volume de música do iPod non se volveu montar despois de que RockWheel o desmontase para a comprobación. Volve conectar o iPod e preme Continuar para comprobar a copia de novo.",
   "otherDisk": "O volume do iPod volveu nun disco que RockWheel non pode confirmar que sexa este iPod, así que non se leu nada del. Conecta só o iPod co que comezaches e preme Continuar.",
   "busy": "O volume do iPod seguiu en uso, así que non se puido desmontar para a comprobación, e macOS non dixo que o estaba a usar. Pecha calquera app que poida estar a usar o iPod e preme Continuar."
  },
  "mismatch": {
   "head": "A copia non coincidiu, dúas veces",
   "text": "Un ficheiro líase distinto despois de volver escribilo. Pode que o iPod teña un problema de disco: copia o informe para unha incidencia, e logo preme Continuar para tentalo unha vez máis."
  },
  "generic": {
   "head": "Algo saíu mal",
   "text": "Copia o informe para unha incidencia."
  },
  "afterErase": "O iPod está borrado e agora ten o formato de Windows; o software de Apple segue arrincando nel. Preme Continuar para instalar RockWheel. Cando estea instalado, sincroniza o iPod co Finder para recuperar a túa música.",
  "erasedNote": "O iPod xa está borrado e ten o formato de Windows: cando RockWheel estea instalado, sincronízao co Finder para recuperar a túa música.",
  "nothingChanged": "Non se cambiou nada.",
  "cancelledHead": "Cancelouse o diálogo do contrasinal",
  "classic_erase_failed": {
   "head": "Non se puido borrar o iPod",
   "text": "O seu novo formato non colleu: o iPod está como estaba, coa túa música. Volve conectalo e téntao de novo."
  },
  "classic_unfinished": {
   "head": "O cambio do iPod ao formato de Windows non rematou",
   "text": "O iPod está borrado. Volve conectalo no modo disco de Apple e abre RockWheel: formatará o iPod outra vez. Non o formates en Windows."
  },
  "classic_damaged": {
   "head": "Non se puido deixar o disco do iPod como estaba",
   "text": "O iPod está borrado. Restáurao no Finder ou en iTunes: iso vólveo formatar, e unha sincronización devólveche a música. Copia o informe para unha incidencia."
  },
  "classic_not_seen": {
   "head": "O ordenador non viu o novo formato do iPod",
   "text": "O iPod está borrado e formatado para Windows. Desconéctao, volve conectalo no modo disco de Apple e abre RockWheel: instala desde aí."
  },
  "remove_failed": {
   "head": "Non se puido eliminar RockWheel",
   "text": "Non se cambiou nada. Os detalles din por que."
  },
  "remove_damaged": {
   "head": "Pode que a partición do firmware do iPod estea danada",
   "text": "O escrito non se puido reler igual, e o contido anterior non se puido repoñer. Restaura o iPod no Finder ou en iTunes: iso bórrao, e unha sincronización devólveche a música. Copia o informe para unha incidencia."
  },
  "remove_nothing": {
   "head": "Non hai ningún cargador de arranque de RockWheel neste iPod",
   "text": "Xa arrinca o software de Apple. Non se cambiou nada."
  }
 },
 "stopped": {
  "head": "Detido",
  "text": "A actualización non rematou. Ata que remate, o iPod arrinca a súa versión anterior. A app ofrecerache rematala a próxima vez.",
  "textEarly": "Non se cambiou nada no iPod."
 },
 "copyReport": "Copiar o informe",
 "copied": "Copiado",
 "continueButton": "Continuar",
 "finishButton": "Rematar a actualización",
 "back": "Atrás",
 "details": "Detalles",
 "fda": {
  "head": "Permite que RockWheel chegue ao disco do iPod",
  "text": "macOS non deixou que RockWheel lese nin preparase o disco do iPod, nin sequera co teu contrasinal. Necesita o acceso total ao disco unha vez:",
  "steps": [
   "Abre Axustes do Sistema › Privacidade e seguranza › Acceso total ao disco.",
   "Activa RockWheel. Se non está na lista, engádeo con +: está en Aplicacións.",
   "Se macOS che pide saír de RockWheel, acepta e volve abrilo.",
   "Preme Tentar de novo."
  ],
  "open": "Abrir Privacidade e seguranza",
  "again": "Tentar de novo",
  "note": "RockWheel só o usa para o disco do iPod. Despois podes volver desactivar o acceso."
 },
 "options": {
  "head": "Opcións",
  "games": {
   "title": "Xogos extra",
   "text": "Oito xogos de Rockbox en Extras › Xogos, ao día con cada actualización.",
   "always": "{games} sempre están aí.",
   "pendingOn": "Os xogos extra engádense ao instalar ou actualizar.",
   "pendingOff": "Os xogos extra quítanse ao instalar ou actualizar.",
   "pendingAdd": "{n, plural, one {O xogo {games} engádese ao instalar ou actualizar.} other {{games} engádense ao instalar ou actualizar.}}",
   "pendingDrop": "{n, plural, one {O xogo {games} quítase ao instalar ou actualizar.} other {{games} quítanse ao instalar ou actualizar.}}",
   "noIpod": "Conecta o iPod para escoller.",
   "noGames": "A versión máis recente non ten xogos adicionais para este iPod.",
   "names": {
    "2048": "2048",
    "bubbles": "Bubbles",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Ladrillos",
    "solitaire": "Solitario",
    "jewels": "Xoias",
    "minesweeper": "Buscaminas",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Cartafoles de listas",
   "text": {
    "mac": "O Finder non sincroniza os cartafoles de listas con este iPod. Pásaos desde Música e aparecerán tras a túa próxima sincronización.",
    "windows": "O iTunes non sincroniza os cartafoles de listas con este iPod. Pásaos desde o iTunes e aparecerán tras a túa próxima sincronización."
   },
   "more": {
    "mac": "Cando cambies os teus cartafoles, volve pasalos. Ao iPod só van os nomes dos cartafoles e que listas hai neles.",
    "windows": "Cando cambies os teus cartafoles, volve pasalos. Ao iPod só van os nomes dos cartafoles e que listas hai neles."
   },
   "hint": {
    "mac": "macOS pregúntache unha vez se RockWheel pode ler as túas listas en Música.",
    "windows": "Fai falta o iTunes da web de Apple: o da Microsoft Store non se pode ler."
   },
   "go": {
    "mac": "Pasar desde Música",
    "windows": "Pasar desde o iTunes"
   },
   "reading": {
    "mac": "Lendo as túas listas en Música…",
    "windows": "Lendo as túas listas no iTunes…"
   },
   "done": "{folders, plural, one {Pasouse ao iPod # cartafol con {playlists, plural, one {# lista} other {# listas}}. Aparecerá tras a túa próxima sincronización.} other {Pasáronse ao iPod # cartafoles con {playlists, plural, one {# lista} other {# listas}}. Aparecerán tras a túa próxima sincronización.}}",
   "none": {
    "mac": "Música non ten cartafoles de listas, así que non se escribiu nada: o iPod conserva os cartafoles que ten. Se Música acaba de abrirse, agarda a que se cargue a túa biblioteca e téntao de novo.",
    "windows": "O iTunes non ten cartafoles de listas, así que non se escribiu nada: o iPod conserva os cartafoles que ten. Se o iTunes acaba de abrirse, agarda a que se cargue a túa biblioteca e téntao de novo."
   },
   "needsRockWheel": "Instala RockWheel primeiro, porque os cartafoles van ao seu propio cartafol no iPod.",
   "openAutomation": "Abrir Privacidade e seguranza",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel non ten permiso para ler Música. En Axustes do Sistema › Privacidade e seguranza › Automatización, activa Música baixo RockWheel e téntao de novo. Non se escribiu nada.",
     "windows": "O iTunes rexeitouno. Non se escribiu nada."
    },
    "no_answer": {
     "mac": "Música non respondeu. Abre Música, pecha calquera xanela que mostre e téntao de novo. Non se escribiu nada.",
     "windows": "O iTunes non respondeu. Abre o iTunes, pecha calquera xanela que mostre e téntao de novo. Non se escribiu nada."
    },
    "no_itunes": "Non se puido contactar co iTunes. Instala o iTunes desde a web de Apple (o da Microsoft Store non se pode ler), ábreo unha vez e téntao de novo. Non se escribiu nada.",
    "unreadable": {
     "mac": "Non se puido ler a resposta de Música. Non se escribiu nada.",
     "windows": "Non se puido ler a resposta do iTunes. Non se escribiu nada."
    },
    "failed": {
     "mac": "Fallou a lectura das listas en Música. Non se escribiu nada.",
     "windows": "Fallou a lectura das listas no iTunes. Non se escribiu nada."
    },
    "no_rockwheel": "Instala RockWheel primeiro: os cartafoles van ao seu propio cartafol no iPod. Non se escribiu nada.",
    "no_ipod": "Conecta o iPod e téntao de novo. Non se escribiu nada.",
    "more_than_one": "Hai máis dun iPod conectado. Deixa só un e téntao de novo. Non se escribiu nada.",
    "mac_formatted": "Este iPod necesita primeiro o formato de Windows (FAT32). Non se escribiu nada.",
    "no_volume": "Non está o volume de música do iPod. Agarda un momento e téntao de novo. Non se escribiu nada.",
    "ipod_changed": "O iPod cambiou mentres se lían as listas. Volve conectalo e téntao de novo. Non se escribiu nada.",
    "write": "Non se puideron escribir os cartafoles no iPod. Volve conectalo e volve pasalos.",
    "generic": "Algo saíu mal. Non se escribiu nada."
   }
  },
  "covers": {
   "title": "Capas",
   "line": {
    "awaitingSync": "As capas aínda non se sincronizaron. Sincroniza o teu iPod.",
    "waiting": "{n, plural, one {# capa aínda non se sincronizou. Volve sincronizar.} other {# capas aínda non se sincronizaron. Volve sincronizar.}}",
    "cantShow": "{n, plural, one {# capa non se pode mostrar no iPod. Fai clic no botón de abaixo para facer unha copia que poida mostrar.} other {# capas non se poden mostrar no iPod. Fai clic no botón de abaixo para facer copias que poida mostrar.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# canción non ten capa en Música. Engade a capa en Música e logo sincroniza.} other {# cancións non teñen capa en Música. Engade a capa en Música e logo sincroniza.}}",
     "windows": "{n, plural, one {# canción non ten capa en iTunes. Engade a capa en iTunes e logo sincroniza.} other {# cancións non teñen capa en iTunes. Engade a capa en iTunes e logo sincroniza.}}",
     "linux": "{n, plural, one {# canción non ten capa na aplicación coa que sincronizas. Engade a capa alí e logo sincroniza.} other {# cancións non teñen capa na aplicación coa que sincronizas. Engade a capa alí e logo sincroniza.}}"
    },
    "blurry": "Algunhas capas vense borrosas no menú principal. Escolle «Refacer as capas sincronizadas» no iPod e logo sincroniza.",
    "allFine": "Todas as capas están no iPod."
   },
   "go": "Facer capas para cancións engadidas manualmente",
   "goCount": "{n, plural, one {Facer capas para # canción engadida manualmente} other {Facer capas para # cancións engadidas manualmente}}",
   "synced": "As cancións sincronizadas reciben as capas do teu ordenador.",
   "allSynced": "Todas as cancións deste iPod están sincronizadas. As súas capas veñen do teu ordenador."
  },
  "extcovers": {
   "hint": "As imaxes saen das propias cancións, ou de cover.jpg ou folder.jpg ao seu carón.",
   "stop": "Deter",
   "stopping": "Detendo…",
   "reading": "Lendo as cancións do iPod…",
   "readingCount": "Lendo as cancións do iPod… {done} de {total}",
   "making": "Facendo capas… {done} de {total}",
   "writing": "Escribindo as capas no iPod…",
   "done": "{n, plural, one {# capa foi ao iPod.} other {# capas foron ao iPod.}}",
   "leftOut": "{n, plural, one {# non cabía. O iPod faina el mesmo se pode.} other {# non cabían. O iPod fai el mesmo as que pode.}}",
   "clashing": "{n, plural, one {# imaxe déixase para o iPod: comeza e remata coma outra, e o iPod confundiríaas.} other {# imaxes déixanse para o iPod: cada unha comeza e remata coma outra, e o iPod confundiríaas.}}",
   "undecodable": "{n, plural, one {Non se puido ler # imaxe.} other {Non se puideron ler # imaxes.}}",
   "eject": "Expúlsao e aparecerán cando actualice a súa biblioteca.",
   "noPictures": "Ningunha das cancións engadidas manualmente ten imaxe, nin na canción nin ao seu carón.",
   "allKnown": "O iPod xa ten as capas de todas as cancións engadidas manualmente.",
   "knownRest": "As demais xa as ten o iPod.",
   "unreadable": "Non se puideron ler as imaxes destas cancións. Non se escribiu nada.",
   "noRoom": "Non hai espazo no iPod para as capas. Libera espazo e volve tentalo. Non se escribiu nada.",
   "stopped": "Detido. Non se escribiu nada.",
   "needsRockWheel": "Instala RockWheel primeiro, porque as capas van ao seu propio cartafol no iPod.",
   "errors": {
    "older": "Actualiza RockWheel primeiro: a versión deste iPod non acepta capas do ordenador. Non se escribiu nada.",
    "read": "Non se puideron ler as cancións do iPod. Volve conectalo e volve tentalo. Non se escribiu nada.",
    "not_allowed": "O macOS non deixa que RockWheel lea o iPod: permíteo en Axustes do Sistema › Privacidade e seguranza › Ficheiros e cartafoles › RockWheel › Volumes extraíbles. Non se escribiu nada.",
    "not_allowed_old": "O macOS non deixa que RockWheel lea o iPod: permíteo en Preferencias do Sistema › Seguranza e privacidade › Privacidade › Ficheiros e cartafoles › RockWheel › Volumes extraíbles. Non se escribiu nada.",
    "write": "Non se puideron escribir as capas no iPod. Volve conectalo e volve tentalo."
   }
  },
  "damaged": {
   "title": "Ficheiros danados",
   "none": "O iPod non detectou ningún ficheiro danado.",
   "songs": "{n, plural, one {# canción está danada.} other {# cancións están danadas.}}",
   "albums": "{n, plural, one {As capas de # álbum están danadas.} other {As capas de # álbums están danadas.}}",
   "both": "{songs, plural, one {# canción} other {# cancións}} e {albums, plural, one {as capas de # álbum} other {as capas de # álbums}} están danadas.",
   "pictures": "{n, plural, one {O iPod non pode ler # imaxe.} other {O iPod non pode ler # imaxes.}}",
   "review": "Revisar…",
   "under": {
    "mac": "RockWheel atopa os ficheiros danados nos rexistros que o iPod escribe cada vez que o conectas. A lista queda neste Mac.",
    "windows": "RockWheel atopa os ficheiros danados nos rexistros que o iPod escribe cada vez que o conectas. A lista queda neste PC.",
    "linux": "RockWheel atopa os ficheiros danados nos rexistros que o iPod escribe cada vez que o conectas. A lista queda neste ordenador."
   }
  },
  "language": {
   "title": "Lingua",
   "automatic": "Automática: {language}"
  }
 },
 "logs": {
  "head": "Enviar os rexistros do iPod",
  "sub": "RockWheel pon estes ficheiros do iPod nun só zip no cartafol Descargas. O zip envíalo ti, por correo ou en GitHub.",
  "what": {
   "health": "erros, batería, repouso e velocidades do procesador",
   "crash": "fallos e bloqueos",
   "accessory": "mensaxes entre o iPod e un coche, unha base ou un mando",
   "drive": "o modelo e as funcións do disco, sen o número de serie",
   "older": "entradas anteriores de {name}"
  },
  "tooBig": "máis de 1 MB, omitido",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "uns {size}",
  "hide": "Omitir os nomes das cancións e as rutas",
  "named": "{n, plural, =0 {Ningunha liña ten o nome dunha canción, un álbum ou un ficheiro.} one {# liña ten o nome dunha canción, un álbum ou un ficheiro. O nome convértese en <song 1>, <album 1> ou similar.} other {# liñas teñen nomes de cancións, álbums ou ficheiros. Os nomes convértense en <song 1>, <album 1> e así sucesivamente.}}",
  "car": "Os nomes nas mensaxes entre o iPod e un coche tamén se omiten.",
  "githubHides": "Para GitHub, os nomes das cancións e as rutas omítense sempre.",
  "note": "Que pasou? (opcional)",
  "notePublic": "En GitHub a túa nota é pública. Convértese no título e no texto da incidencia.",
  "placeholder": "Por exemplo: o iPod bloqueouse ao abrir Cover Flow.",
  "preview": "Mostrar o que se envía",
  "legend": "As palabras realzadas substitúen nomes. O resto está exactamente como o escribiu o iPod.",
  "legendRaw": "Isto está exactamente como o escribiu o iPod.",
  "ways": "Un correo só lle chega ao autor de RockWheel. Unha incidencia en GitHub, e os rexistros que leva, pódea ler calquera.",
  "cancel": "Cancelar",
  "github": "Abrir unha incidencia en GitHub",
  "email": "Crear un correo",
  "done": "Feito",
  "reading": "Lendo os rexistros do iPod…",
  "busy": "Agarda a que RockWheel remate co iPod e téntao de novo.",
  "readFailed": "Non se puideron ler os rexistros do iPod. Volve conectalo e téntao de novo.",
  "none": "Este iPod aínda non ten rexistros.",
  "saveFailed": "Non se puido gardar o zip no cartafol Descargas.",
  "saved": "{hidden, select, yes {{zip} está en Descargas, sen nomes de cancións nin rutas.} other {{zip} está en Descargas, cos rexistros exactamente como os escribiu o iPod.}}",
  "mail": {
   "head": "O teu correo está listo",
   "composed": {
    "mac": "Mail ten unha mensaxe nova para o autor de RockWheel, co zip e a túa nota. Revisa a mensaxe e fai clic en Enviar en Mail.",
    "windows": "O teu programa de correo ten unha mensaxe nova para o autor de RockWheel, co zip e a túa nota. Revisa a mensaxe e envíaa."
   },
   "composedNote": "O teu programa de correo ten unha mensaxe nova para o autor de RockWheel, coa túa nota. Revisa a mensaxe e envíaa.",
   "ifMissing": "Se o zip non está na mensaxe, arrástrao a ela desde o cartafol Descargas.",
   "dragIn": "Arrastra o zip á mensaxe desde o cartafol Descargas.",
   "anyAccount": "Tamén podes enviar o zip desde calquera conta de correo a {address}.",
   "noApp": "Non se abriu ningún programa de correo. Envía o zip desde calquera conta de correo a {address}."
  },
  "issue": {
   "head": "Remata a incidencia en GitHub",
   "opened": "Hai unha incidencia nova aberta no navegador. A túa nota, o modelo do iPod e as dúas versións xa están cubertas.",
   "noBrowser": "O navegador non se abriu. Crea unha incidencia en {address} e arrastra o zip ao seu texto.",
   "steps": [
    "Inicia sesión en GitHub se cho pide.",
    "Arrastra o zip do cartafol Descargas ao texto da incidencia.",
    "Fai clic en Create."
   ],
   "publicHead": "A incidencia é pública.",
   "public": "Calquera pode lela, e tamén os rexistros, así que para GitHub os nomes das cancións e as rutas omítense sempre."
  }
 },
 "report": {
  "head": "Ficheiros danados no iPod",
  "sub": "{since, select, none {Cando arranxes un ficheiro, sae desta lista despois da seguinte actualización da biblioteca do iPod.} other {O iPod atopounos desde o {since}. Cando arranxes un ficheiro, sae desta lista despois da seguinte actualización da biblioteca do iPod.}}",
  "synced": "Sincronizada",
  "syncedSongs": "{n, plural, one {# canción sincronizada} other {# cancións sincronizadas}}",
  "how": "{how, select, before {detívose antes de soar} after {detívose despois de comezar a soar} other {non se puideron ler as súas etiquetas}}",
  "now": "{now, select, gone {borrada desde entón} other {substituída desde entón}}",
  "picture": "{p, select, folder {a imaxe do cartafol} other {a imaxe dentro da canción}}",
  "frozeFile": "Un ficheiro {format} de {size}",
  "songs": "{n, plural, one {# canción} other {# cancións}}",
  "songsNamed": "{n, plural, one {# canción con nome} other {# cancións con nome}}",
  "allOf": "{n, plural, one {a única canción do cartafol} other {as # cancións do cartafol}}",
  "ofIts": "{n} de {total, plural, one {# canción do cartafol} other {as # cancións do cartafol}}",
  "more": {
   "songs": "{n, plural, one {Mostrar # canción máis} other {Mostrar # cancións máis}}",
   "files": "{n, plural, one {Mostrar # ficheiro máis} other {Mostrar # ficheiros máis}}",
   "albums": "{n, plural, one {Mostrar # álbum máis} other {Mostrar # álbums máis}}",
   "pictures": "{n, plural, one {Mostrar # imaxe máis} other {Mostrar # imaxes máis}}"
  },
  "named": {
   "plays": "{n, plural, one {O iPod só nomea unhas poucas cancións cada vez, así que # reprodución fallida máis non ten nome.} other {O iPod só nomea unhas poucas cancións cada vez, así que # reproducións fallidas máis non teñen nome.}}",
   "albums": "{total, plural, one {O iPod nomeou {n} de # álbum. Unha soa refeita arránxao.} other {O iPod nomeou os primeiros {n} dos # álbums. Unha soa refeita arránxaos todos.}}",
   "some": "{total, plural, one {O iPod nomeou {n} de #. Só nomea uns poucos cada vez. Arranxa estes e expulsa o iPod. Despois da súa actualización da biblioteca, volve conectalo para ver os seguintes.} other {O iPod nomeou {n} dos #. Só nomea uns poucos cada vez. Arranxa estes e expulsa o iPod. Despois da súa actualización da biblioteca, volve conectalo para ver os seguintes.}}",
   "list": "{total, plural, one {A lista do iPod nomea {n} de #. Cando arranxes estes, a seguinte actualización da biblioteca mostrará o resto.} other {A lista do iPod nomea {n} dos #. Cando arranxes estes, a seguinte actualización da biblioteca mostrará o resto.}}"
  },
  "groups": {
   "left_out": {
    "title": "Cancións que quedaron fóra da biblioteca",
    "text": "{n, plural, one {O iPod non pode ler as súas etiquetas, así que non a mostra en Música. Copiouse ao iPod sen sincronizar.} other {O iPod non pode ler as súas etiquetas, así que non as mostra en Música. Copiáronse ao iPod sen sincronizar.}}",
    "advice": "Pon unha copia boa no seu lugar ou borra o ficheiro. O iPod volve lelo na seguinte actualización da biblioteca."
   },
   "not_played": {
    "title": "Cancións que non soaron",
    "text": "{n, plural, one {O iPod non a puido reproducir por un erro no ficheiro.} other {O iPod non as puido reproducir por erros nos ficheiros.}}",
    "advice": {
     "mac": "{has, select, synced {Reproduce a canción en Música neste Mac. Se tampouco soa alí, a propia canción está danada, así que substitúea en Música e sincroniza. Se soa, envía os rexistros do iPod.} sideloaded {Pon unha copia boa no seu lugar ou borra o ficheiro.} other {Reproduce unha canción sincronizada en Música neste Mac. Se tampouco soa alí, a propia canción está danada, así que substitúea en Música e sincroniza. Se soa, envía os rexistros do iPod. Substitúe un ficheiro engadido manualmente por unha copia boa, ou bórrao.}}",
     "windows": "{has, select, synced {Reproduce a canción en iTunes neste PC. Se tampouco soa alí, a propia canción está danada, así que substitúea en iTunes e sincroniza. Se soa, envía os rexistros do iPod.} sideloaded {Pon unha copia boa no seu lugar ou borra o ficheiro.} other {Reproduce unha canción sincronizada en iTunes neste PC. Se tampouco soa alí, a propia canción está danada, así que substitúea en iTunes e sincroniza. Se soa, envía os rexistros do iPod. Substitúe un ficheiro engadido manualmente por unha copia boa, ou bórrao.}}",
     "linux": "{has, select, synced {Reproduce a canción na aplicación coa que sincronizas. Se tampouco soa alí, a propia canción está danada, así que substitúea alí e sincroniza. Se soa, envía os rexistros do iPod.} sideloaded {Pon unha copia boa no seu lugar ou borra o ficheiro.} other {Reproduce unha canción sincronizada na aplicación coa que sincronizas. Se tampouco soa alí, a propia canción está danada, así que substitúea alí e sincroniza. Se soa, envía os rexistros do iPod. Substitúe un ficheiro engadido manualmente por unha copia boa, ou bórrao.}}"
    }
   },
   "froze": {
    "title": "Ficheiros nos que o iPod se bloqueou",
    "text": "{n, plural, one {O iPod bloqueouse ou reiniciouse mentres lía as etiquetas deste ficheiro. Agora déixao fóra da biblioteca ata que o ficheiro cambie.} other {O iPod bloqueouse ou reiniciouse mentres lía as etiquetas destes ficheiros. Agora déixaos fóra da biblioteca ata que cambien.}}",
    "advice": "Pon unha copia boa no seu lugar ou borra o ficheiro."
   },
   "noise": {
    "title": "Álbums con capas sincronizadas danadas",
    "text": "{n, plural, one {Algunhas das capas sincronizadas no iPod para este álbum están danadas. O iPod mostra outra copia boa dunha capa se a ten, e se non, ningunha capa.} other {Algunhas das capas sincronizadas no iPod para estes álbums están danadas. O iPod mostra outra copia boa dunha capa se a ten, e se non, ningunha capa.}}",
    "advice": "Escolle «Refacer as capas sincronizadas» no iPod e despois sincroniza. Esa sincronización volve copiar todas as capas e pode levar un tempo."
   },
   "cant_show": {
    "title": "Capas que o iPod non pode mostrar",
    "text": "{n, plural, one {Esta canción engadida manualmente ten a imaxe en PNG ou JPEG progresivo, e o iPod non pode mostralas.} other {Estas cancións engadidas manualmente teñen as imaxes en PNG ou JPEG progresivo, e o iPod non pode mostralas.}}",
    "advice": "RockWheel pode facer copias que o iPod pode mostrar."
   },
   "pictures": {
    "title": "Imaxes que o iPod non pode ler",
    "text": "{n, plural, one {Esta imaxe dunha canción engadida manualmente está danada ou nun formato que o iPod non le.} other {Estas imaxes de cancións engadidas manualmente están danadas ou nun formato que o iPod non le.}}",
    "advice": "Abre a imaxe nun editor de imaxes e gárdaa de novo como JPEG."
   }
  },
  "unplugged": "{n, plural, one {O iPod desconectouse unha vez sen expulsalo despois de que o ordenador escribise nel. Expúlsao antes de desconectalo, porque un ficheiro que aínda se está escribindo pode danarse.} other {O iPod desconectouse # veces sen expulsalo despois de que o ordenador escribise nel. Expúlsao antes de desconectalo, porque un ficheiro que aínda se está escribindo pode danarse.}}",
  "limits": "Esta lista só ten o que o iPod detectou. Un MP3 segue soando máis alá dunha parte danada, e o iPod só atopa outras cancións danadas cando as reproduce."
 },
 "lastfm": {
  "send": "Enviar as miñas reproducións a Last.fm",
  "text": {
   "mac": "Ao conectar un iPod con RockWheel, as cancións que reproduciu van á túa conta de Last.fm. Mentres estea activado, RockWheel mantén unha icona na barra de menús.",
   "windows": "Ao conectar un iPod con RockWheel, as cancións que reproduciu van á túa conta de Last.fm. Mentres estea activado, RockWheel mantén unha icona na área de notificación."
  },
  "signingIn": "Permite RockWheel na páxina de Last.fm no teu navegador e despois volve aquí.",
  "openPage": "Abrir de novo a páxina",
  "cancel": "Cancelar",
  "signInFailed": "Non se puido iniciar sesión: {error}",
  "failed": "Non se puido enviar: {error}",
  "loginFailed": "Non se puido cambiar o inicio ao iniciar sesión: {error}",
  "moveFirst": "Primeiro move RockWheel ao cartafol Aplicacións: o axudante de Last.fm ábrese ao iniciar sesión desde onde estea RockWheel.",
  "move": "Mover a Aplicacións",
  "moveFailed": "Non se puido mover RockWheel: {error}",
  "moveDenied": "O macOS non deixou que RockWheel cambie a copia do cartafol Aplicacións. Arrastra ti RockWheel ata alí, ou permíteo en Axustes do Sistema › Privacidade e seguranza › Xestión de apps, e volve tentalo.",
  "moveNotYours": "A copia de RockWheel do cartafol Aplicacións é doutro usuario ou do macOS, así que esta non a pode substituír. Arrastra ti RockWheel ata alí: o Finder pedirache o contrasinal.",
  "logKept": "Non se puido baleirar o rexistro do iPod, así que as súas reproducións comprobaranse de novo a próxima vez; ningunha se envía dúas veces.",
  "signedIn": "Sesión iniciada como {name}",
  "signOut": "Pechar a sesión de Last.fm",
  "atLogin": "Abrir ao iniciar sesión",
  "notify": "Avisarme despois de cada envío",
  "notifyOff": "As notificacións de RockWheel Last.fm están desactivadas na Configuración do sistema",
  "notifyOffOld": "As notificacións de RockWheel Last.fm están desactivadas nas Preferencias do sistema",
  "notifyOpen": "Abrir a configuración das notificacións",
  "notifyOpenOld": "Abrir as preferencias das notificacións",
  "stopped": "O envío está detido: non se envía nada ata que o inicies aquí ou volvas iniciar sesión.",
  "start": "Iniciar",
  "signInAgain": "Iniciar sesión de novo",
  "waitingPlays": "{n, plural, one {# reprodución agarda polo próximo envío.} other {# reproducións agardan polo próximo envío.}}",
  "tooOld": "{n, plural, one {# reprodución tiña máis de dúas semanas, e Last.fm non a acepta.} other {# reproducións tiñan máis de dúas semanas, e Last.fm non as acepta.}}",
  "ahead": "{n, plural, one {# reprodución ten data máis dun día por diante do reloxo deste ordenador: seguramente o reloxo do iPod estaba mal.} other {# reproducións teñen data máis dun día por diante do reloxo deste ordenador: seguramente o reloxo do iPod estaba mal.}}",
  "review": "Revisar…",
  "aheadSheet": {
   "head": "Reproducións con data no futuro",
   "text": "O reloxo deste ordenador marca {now} ({zone}). O iPod rexistrou estas reproducións máis dun día despois, así que Last.fm non as aceptaría: agardan no rexistro do iPod.",
   "logged": "Rexistrada",
   "song": "Canción",
   "setAside": "Apartalas",
   "keep": "Seguir agardando",
   "note": "As apartadas non se envían, e queda unha copia neste ordenador. Despois, pon en hora o reloxo do iPod.",
   "needsIpod": "Conecta o iPod para apartalas."
  },
  "agent": {
   "waiting": "Agardando un iPod",
   "sending": "Enviando reproducións a Last.fm…",
   "sent": "{n, plural, one {Enviada # reprodución, {when}} other {Enviadas # reproducións, {when}}}",
   "nothing": "Nada novo que enviar, {when}",
   "allSent": "Non hai reproducións novas: xa se enviou todo (comprobado {when})",
   "when": "{day, select, today {hoxe ás {time}} yesterday {onte ás {time}} other {o {date} ás {time}}}",
   "notSignedIn": "Inicia sesión en Last.fm desde RockWheel",
   "signInAgain": "Last.fm pide que inicies sesión de novo",
   "network": "Non se puido conectar con Last.fm: volverase intentar",
   "dailyLimit": "Alcanzouse o límite diario de Last.fm: o resto, mañá",
   "noApi": "Esta versión non pode enviar a Last.fm",
   "failed": "Non se puido enviar: consulta RockWheel",
   "sendNow": "Enviar agora",
   "open": "Abrir RockWheel…",
   "atLogin": "Abrir ao iniciar sesión",
   "quit": "Saír",
   "notifySent": "{n, plural, one {Enviouse # reprodución a Last.fm} other {Enviáronse # reproducións a Last.fm}}",
   "notifySignIn": "Last.fm pide que inicies sesión de novo: abre RockWheel",
   "notifyAllSent": "Non hai reproducións novas: xa se enviou todo a Last.fm",
   "busy": "RockWheel está ocupado co iPod: volve tentalo nun minuto",
   "noIpod": "Non hai ningún iPod con RockWheel conectado",
   "unreadable": "Non se puido ler o rexistro do iPod: volve tentalo nun momento",
   "notAllowed": "O macOS non deixa que RockWheel Last.fm lea o iPod: permíteo en Axustes do Sistema › Privacidade e seguranza › Ficheiros e cartafoles › RockWheel Last.fm › Volumes extraíbles",
   "notAllowedOld": "O macOS non deixa que RockWheel Last.fm lea o iPod: permíteo en Preferencias do Sistema › Seguranza e privacidade › Privacidade › Ficheiros e cartafoles › RockWheel Last.fm › Volumes extraíbles"
  }
 },
 "listenbrainz": {
  "send": "Enviar as miñas reproducións a ListenBrainz",
  "text": {
   "mac": "Ao conectar un iPod con RockWheel, as cancións que reproduciu van á túa conta de ListenBrainz. Mentres estea activado, RockWheel mantén unha icona na barra de menús.",
   "windows": "Ao conectar un iPod con RockWheel, as cancións que reproduciu van á túa conta de ListenBrainz. Mentres estea activado, RockWheel mantén unha icona na área de notificación.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Comprobando…",
  "cancel": "Cancelar",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Non se puido iniciar sesión: {error}",
  "failed": "Non se puido enviar: {error}",
  "signedIn": "Sesión iniciada como {name}",
  "signedInAt": "Sesión iniciada como {name} ({by})",
  "signOut": "Pechar a sesión de ListenBrainz",
  "sendNow": "Enviar agora",
  "sending": "Enviando reproducións a ListenBrainz…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "Xa está a app RockWheel {version}",
  "button": "Actualizar",
  "downloading": "Descargando a actualización… {pct} %",
  "installing": "Instalando a actualización…",
  "failed": "A actualización non se instalou. RockWheel segue como estaba.",
  "busy": "Remata o que está en marcha e despois preme Actualizar.",
  "moveFirst": "Primeiro move RockWheel ao cartafol Aplicacións: desde onde está agora non se pode actualizar."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Versión da app {version}",
  "line": "{version} · {system}",
  "licence": "Software libre: podes compartilo e modificalo baixo a Licenza Pública Xeral de GNU, versión 3 ou posterior. O seu código fonte está baixo a GPL versión 2 ou posterior; a app constrúese coa biblioteca de xanelas de Tauri, que está baixo a Licenza Apache 2.0, así que a app no seu conxunto está baixo a versión 3 ou posterior.",
  "network": "Ao abrirse, pregúntalle a GitHub cal é a versión máis recente de RockWheel e a versión máis nova desta app. Só descarga os ficheiros desa versión, e unha versión nova da app cando escolles Actualizar. RockWheel non envía por si mesmo nada sobre ti, este ordenador ou o teu iPod. Cando escolles «Enviar rexistros», garda os rexistros do iPod nun zip en Descargas e abre un correo ou unha incidencia en GitHub coa túa nota, o modelo do iPod, as versións de RockWheel do iPod e desta app, e o sistema operativo deste ordenador. Envíalo ti. Con «Enviar as miñas reproducións a Last.fm» activado, as cancións que reproduciu o teu iPod van á túa conta de Last.fm.",
  "close": "Pechar"
 },
 "system": {
  "prompt_check": "RockWheel quere ler o disco do teu iPod para ver que firmware arrinca.",
  "prompt_install": "RockWheel quere comprobar o disco do teu iPod e preparalo para arrincar RockWheel.",
  "prompt_prepare": "RockWheel quere preparar o disco do teu iPod para arrincar RockWheel.",
  "prompt_convert": "RockWheel quere borrar o disco do teu iPod, formatalo para Windows e preparalo para iniciar RockWheel.",
  "prompt_admin_read": "RockWheel quere ler directamente o disco do teu iPod.",
  "prompt_admin_prepare": "RockWheel quere preparar o disco do teu iPod para arrincar RockWheel.",
  "prompt_admin_convert": "RockWheel quere borrar o disco do teu iPod e formatalo para Windows.",
  "picker_title": "Escolle o cartafol dunha versión de RockWheel, ou un cartafol de compilación con rockbox.zip",
  "aside_title": "Cambiar o nome do cartafol .rockbox?",
  "aside_text": "O cartafol .rockbox deste iPod non é de RockWheel. Cambiaráselle o nome a .rockbox-old- seguido da data de hoxe e quedará no iPod. Os seus axustes e a súa base de datos non pasarán a RockWheel.",
  "aside_rename": "Cambiar o nome e instalar",
  "aside_cancel": "Cancelar",
  "plist_apple_events": "RockWheel le os teus cartafoles de listas en Música para mostralos no teu iPod.",
  "plist_removable_volumes": "RockWheel le que versión do seu firmware hai no teu iPod.",
  "menu_about": "Acerca de RockWheel",
  "menu_services": "Servizos",
  "menu_hide": "Ocultar RockWheel",
  "menu_hide_others": "Ocultar os outros",
  "menu_show_all": "Mostrar todo",
  "menu_quit": "Saír de RockWheel",
  "menu_file": "Ficheiro",
  "menu_close_window": "Pechar a xanela",
  "menu_edit": "Edición",
  "menu_undo": "Desfacer",
  "menu_redo": "Refacer",
  "menu_cut": "Cortar",
  "menu_copy": "Copiar",
  "menu_paste": "Pegar",
  "menu_select_all": "Seleccionar todo",
  "menu_view": "Visualización",
  "menu_fullscreen": "Entrar en pantalla completa",
  "menu_window": "Xanela",
  "menu_minimize": "Minimizar",
  "menu_zoom": "Zoom",
  "menu_help": "Axuda",
  "menu_send_logs": "Enviar os rexistros do iPod…",
  "prompt_remove": "RockWheel quere quitar o seu cargador de arranque do disco do teu iPod."
 },
 "eject": {
  "button": "Expulsar iPod",
  "label": "Expulsar o iPod",
  "ejecting": {
   "mac": "Expulsando…",
   "windows": "Quitando de forma segura…"
  },
  "head": {
   "mac": "O iPod foi expulsado",
   "windows": "O iPod quitouse de forma segura"
  },
  "text": "Xa podes desconectalo. RockWheel actualiza a súa biblioteca ao arrincar, mentres avanza a barra de progreso.",
  "textPlain": "Xa podes desconectalo.",
  "busy": {
   "mac": "{pid, select, none {{by} está a usar o iPod, así que non se expulsou. Pecha esa app, ou agarda un momento, e téntao de novo.} other {{by} (PID {pid}) está a usar o iPod, así que non se expulsou. Pecha esa app, ou agarda un momento, e téntao de novo.}}",
   "windows": "{pid, select, none {{by} está a usar o iPod, así que non se quitou de forma segura. Pecha esa app, ou agarda un momento, e téntao de novo.} other {{by} (PID {pid}) está a usar o iPod, así que non se quitou de forma segura. Pecha esa app, ou agarda un momento, e téntao de novo.}}"
  },
  "busyUnknown": {
   "mac": "Algo está a usar o iPod, así que non se expulsou. Pecha calquera xanela aberta nel, agarda un momento e téntao de novo.",
   "windows": "Algo está a usar o iPod, así que non se quitou de forma segura. Pecha calquera xanela aberta nel, agarda un momento e téntao de novo."
  },
  "failed": {
   "mac": "Non se puido expulsar o iPod: {error}",
   "windows": "Non se puido quitar o iPod de forma segura: {error}"
  }
 },
 "digitGroup": "1.234 12.345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel necesita o formato de Windows (FAT32). Cambiar a el borra todo no iPod; cando RockWheel estea instalado, unha sincronización con iTunes devólveche a música.",
  "linux": "RockWheel necesita o formato de Windows (FAT32). Cambiar a el borra todo no iPod; cando RockWheel estea instalado, unha sincronización co Finder nun Mac ou con iTunes nun PC devólveche a música."
 },
 "misplacedHead": "O volume de música deste iPod non está onde o precisa o iPod classic",
 "misplacedText": "RockWheel só arrinca desde o lugar onde Apple pon o volume. Formatalo de novo alí borra todo no iPod.",
 "diskModeHead": "Arrinca primeiro o iPod no modo disco de Apple",
 "diskModeText": "Apaga o iPod (mantén premido Play). Acéndeo e mantén premidos axiña o botón central e Play ata que apareza a pantalla do modo disco. Despois conéctao.",
 "unfinishedHead": "O cambio do iPod ao formato de Windows non rematou",
 "unfinishedText": "RockWheel pode facelo de novo; borra o iPod. Non o formates en Windows.",
 "versionAsk": {
  "head": "RockWheel non puido ler que software de Apple ten este iPod",
  "text": "No iPod, abre Axustes › Información. A liña Versión debe dicir {needs}.",
  "yes": "Di {needs}"
 },
 "bootloaderReplace": "O cargador de arranque de RockWheel substitúe o de Rockbox: arrinca en silencio, e Hold arrinca o software de Apple.",
 "bootloaderReplaceLater": "O cargador de arranque de Rockbox, se o iPod o ten, queda ata que escollas Reinstalar o cargador de arranque… despois de copiar os ficheiros. O de RockWheel arrinca en silencio, e Hold arrinca o software de Apple.",
 "reinstall": {
  "button": "Reinstalar o cargador de arranque…"
 },
 "remove": {
  "button": "Eliminar RockWheel…",
  "head": "Eliminar RockWheel deste iPod?",
  "text": {
   "mac": "O iPod volverá arrincar o software de Apple. A túa música queda. O cartafol de RockWheel tamén: bórrao no Finder se queres.",
   "windows": "O iPod volverá arrincar o software de Apple. A túa música queda. O cartafol de RockWheel tamén: bórrao no Explorador de ficheiros se queres.",
   "linux": "O iPod volverá arrincar o software de Apple. A túa música queda. O cartafol de RockWheel tamén: bórrao no teu xestor de ficheiros se queres."
  },
  "go": "Eliminar",
  "done": "RockWheel eliminouse",
  "doneText": "Desde agora o iPod arrinca o software de Apple. A túa música segue nel."
 },
 "dfu": {
  "head": "Pon o iPod no seu modo de actualización",
  "why": "O cargador de arranque de RockWheel vai á memoria propia do iPod, xunto ao software de Apple.",
  "whyRemove": "O cargador de arranque de RockWheel sae da memoria propia do iPod, e o software de Apple arrinca coma antes.",
  "steps": [
   "Mantén o iPod conectado.",
   "Activa o interruptor Hold e desactívao.",
   "Mantén premidos Menu e o botón central. Despois duns 6 segundos o iPod reiníciase.",
   "Segue premendo uns 8 segundos máis, ata que a pantalla quede negra. Despois solta."
  ],
  "waiting": "Agardando polo iPod en modo de actualización…",
  "release": "Solta os botóns.",
  "sending": "Enviando o cargador de arranque de RockWheel",
  "sendingRemove": "Quitando o cargador de arranque de RockWheel",
  "listen": "Oirás un pitido agudo e curto, logo dous pitidos, grave e agudo, e o iPod reiniciarase.",
  "restarting": "O iPod estase reiniciando",
  "done": "O cargador de arranque de RockWheel está instalado",
  "linuxAsk": "O sistema pídeche o contrasinal unha vez, para que RockWheel poida usar o modo de actualización do iPod ata que este ordenador se reinicie.",
  "refused": "O iPod non aceptou o cargador de arranque e arrinca coma antes. Oíches un ton grave, ou dous?",
  "oneTone": "Un ton",
  "twoTones": "Dous tons",
  "refusedOne": "Non se cambiou nada. Mantén premidos Menu e o botón central ata que o iPod se reinicie e téntao de novo.",
  "refusedTwo": "Non hai espazo para el na memoria do iPod. Envía os rexistros; non se cambiou nada.",
  "outcomes": {
   "taken_over": {
    "mac": "O teu Mac fíxose co iPod primeiro. Un momento despois de que un iPod entre en modo de actualización, macOS cárgalle a recuperación de Apple, e RockWheel xa non o pode usar. Non se cambiou nada. Mantén premidos Menu e o botón central ata que o iPod se reinicie e téntao de novo.",
    "windows": "O teu PC fíxose co iPod primeiro. Un momento despois de que un iPod entre en modo de actualización, Windows cárgalle a recuperación de Apple, e RockWheel xa non o pode usar. Non se cambiou nada. Mantén premidos Menu e o botón central ata que o iPod se reinicie e téntao de novo."
   },
   "not_sent": "O cargador de arranque non chegou ao iPod. Non se cambiou nada. Mantén premidos Menu e o botón central ata que o iPod se reinicie e téntao de novo.",
   "damaged": "Pode que a memoria de arranque do iPod estea danada. Restáurao no Finder ou en iTunes: iso bórrao. A túa música volve cunha sincronización.",
   "no_return": "O iPod non volveu. Se a súa pantalla mostra RockWheel, o cargador de arranque está instalado: escolle Sincronizar nel, ou pon Axustes › Conexións › USB en Sincronizar.",
   "no_device": "O iPod non apareceu en modo de actualización. Fai os pasos de novo.",
   "driver_missing": "Windows non ten controlador para o modo de actualización do iPod. Instala iTunes desde a web de Apple e téntao de novo.",
   "permission": "RockWheel non tivo permiso para usar o modo de actualización do iPod.",
   "several_devices": "Hai máis dun dispositivo en modo de actualización. Deixa conectado só este iPod e téntao de novo.",
   "other_ipod": "Había outro iPod conectado, así que non se enviou nada. Deixa conectado só este iPod e téntao de novo.",
   "wrong_image": "O cargador de arranque destes ficheiros non é un dos que envía este RockWheel. Non se cambiou nada."
  }
 }
});
