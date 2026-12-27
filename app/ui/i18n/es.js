// RockWheel's window in es: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("es", {
 "checkButton": "Comprobar iPod",
 "checking": "Comprobando…",
 "fromFolder": "Instalar desde una carpeta…",
 "footChecks": "Busca nuevas versiones al abrirse",
 "about": "Acerca de",
 "sendLogs": "Enviar registros…",
 "showIn": {
  "mac": "Mostrar en el Finder",
  "windows": "Mostrar en el Explorador de archivos",
  "linux": "Mostrar en la carpeta"
 },
 "download": "Descarga de {mb} MB",
 "searching": "Buscando tu iPod…",
 "connectHead": "Conecta tu iPod",
 "connectText": {
  "mac": "Conéctalo con su cable. Con el firmware original debería aparecer en el Finder; si no aparece, activa primero su uso como disco en el Finder.",
  "windows": "Conéctalo con su cable. Con el firmware original debería aparecer en el Explorador de archivos; si no aparece, activa primero «Activar uso como disco» para él en iTunes.",
  "linux": "Conéctalo con su cable. Con el firmware original debería aparecer en el gestor de archivos; si no aparece, activa antes su uso como disco en el Finder de un Mac o en iTunes de un PC."
 },
 "moreHead": "Hay más de un iPod conectado",
 "moreText": "{n, plural, one {Hay # iPod conectado. Deja conectado solo aquel en el que vas a instalar.} many {Hay # de iPods conectados. Deja conectado solo aquel en el que vas a instalar.} other {Hay # iPods conectados. Deja conectado solo aquel en el que vas a instalar.}}",
 "macHead": {
  "mac": "Este iPod está formateado para Mac",
  "windows": "Este iPod no está formateado para Windows"
 },
 "macText": {
  "mac": "RockWheel necesita el formato de Windows (FAT32). El cambio borra todo lo que hay en el iPod; cuando RockWheel esté instalado, una sincronización con el Finder te devolverá la música.",
  "windows": "RockWheel necesita el formato de Windows (FAT32). Restaura el iPod en iTunes en este PC: así queda en FAT32, pero se borra. Sincronízalo primero y luego instala RockWheel.",
  "linux": "RockWheel necesita el formato de Windows (FAT32), y en Linux esta app aún no puede cambiar el formato. Restaura el iPod en iTunes en un PC con Windows (eso lo formatea como FAT32 y lo borra), o cámbialo con RockWheel en un Mac. Después instala RockWheel."
 },
 "eraseHint": "No se borra nada hasta que escribas ERASE en la siguiente pantalla.",
 "erase": {
  "head": "¿Borrar este iPod para RockWheel?",
  "text": "{name, select, none {Pasar el iPod al formato de Windows (FAT32) borra todo lo que contiene: su música, fotos, podcasts y cualquier archivo que guardes en él.} other {Pasar «{name}» al formato de Windows (FAT32) borra todo lo que contiene: su música, fotos, podcasts y cualquier archivo que guardes en él.}}",
  "steps": {
   "mac": [
    "Sincronízalo primero con el Finder: solo así llegan a tu Mac las reproducciones y valoraciones desde la última sincronización.",
    "Cuando RockWheel esté instalado, vuelve a sincronizarlo: tu música vuelve desde tu Mac. Las fotos y los archivos que solo están en el iPod, no."
   ],
   "windows": [
    "Sincronízalo primero con iTunes: las reproducciones y valoraciones desde la última sincronización solo llegan a tu PC así.",
    "Cuando RockWheel esté instalado, vuelve a sincronizarlo: tu música vuelve desde tu PC. Las fotos y los archivos que solo están en el iPod, no."
   ],
   "linux": [
    "Sincronízalo primero con el Finder o iTunes, en el ordenador con el que se sincroniza: las reproducciones y valoraciones desde la última sincronización solo llegan a ese ordenador así.",
    "Cuando RockWheel esté instalado, vuelve a sincronizarlo allí: tu música vuelve. Las fotos y los archivos que solo están en el iPod, no."
   ]
  },
  "stays": "{model, select, photo {El software de Apple se queda en el iPod photo, junto a RockWheel.} classic {El software de Apple se queda en el iPod classic, junto a RockWheel.} other {El software de Apple se queda en el iPod Video, junto a RockWheel.}}",
  "label": "Escribe ERASE para confirmar",
  "note": {
   "mac": "macOS te pide la contraseña antes de borrar nada. Mantén el iPod conectado hasta que RockWheel diga que ha terminado.",
   "windows": "Windows te pide permiso antes de borrar nada. Mantén el iPod conectado hasta que RockWheel diga que ha terminado.",
   "linux": "El sistema te pide la contraseña antes de borrar nada. Mantén el iPod conectado hasta que RockWheel diga que ha terminado."
  },
  "cancel": "Cancelar",
  "button": "Borrar e instalar"
 },
 "noVolumeHead": "No está el volumen de música del iPod",
 "noVolumeText": {
  "mac": "El Mac ve el iPod, pero no ha montado su volumen de música. Espera un momento, o desconéctalo y vuelve a conectarlo. Si sigue sin aparecer, por ejemplo tras un borrado que no terminó, restaura el iPod en el Finder: selecciónalo y haz clic en Restaurar iPod.",
  "windows": "Windows ve el iPod, pero no le ha dado letra de unidad. Puede que esté formateado para Mac: «Comprobar iPod» lo dirá.",
  "linux": "Linux ve el iPod, pero no ha montado su volumen de música. Abre el iPod en el gestor de archivos, o desconéctalo y vuelve a conectarlo."
 },
 "cantReadText": {
  "mac": "RockWheel no tiene permiso para leer el iPod. Permítelo en Ajustes del Sistema › Privacidad y seguridad › Archivos y carpetas › Volúmenes extraíbles.",
  "windows": "RockWheel no ha podido leer la unidad del iPod.",
  "linux": "RockWheel no ha podido leer la unidad del iPod."
 },
 "classicRemountText": {
  "mac": "El volumen de música del iPod está montado de forma que RockWheel no puede usarlo. RockWheel lo vuelve a montar cuando empiezas.",
  "windows": "El volumen de música del iPod está montado de forma que RockWheel no puede usarlo. RockWheel lo vuelve a montar cuando empiezas.",
  "linux": "El volumen de música del iPod está montado de forma que RockWheel no puede usarlo. RockWheel lo vuelve a montar cuando empiezas; Linux puede pedirte la contraseña."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} libres}}",
 "gb": "{n} GB",
 "noDevice": "Ningún iPod",
 "onYourIpod": "En tu iPod",
 "latest": "La más reciente",
 "available": "Disponible",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Solo el firmware original",
 "kindDev": "Versión de desarrollo",
 "kindUnfinished": "Actualización sin terminar",
 "kindOther": "Firmware para otro reproductor ({target})",
 "noRockWheel": "Ninguno",
 "versionUnknown": "Desconocida",
 "latestUnknown": "—",
 "latestOffline": "No se pudo comprobar",
 "latestChecking": "Comprobando…",
 "noRelease": {
  "offline": "Este ordenador no tiene conexión a internet, así que no se puede descargar RockWheel. Comprueba la conexión a internet y vuelve a intentarlo.",
  "unreachable": "No se pudo contactar con GitHub, así que no se puede descargar RockWheel. Comprueba la conexión a internet y vuelve a intentarlo.",
  "answered": "GitHub ha respondido con un error (HTTP {status}), así que no se puede descargar RockWheel. Vuelve a intentarlo más tarde."
 },
 "offers": {
  "install": "Se puede instalar RockWheel {to}. Tu música se queda en el iPod, y el firmware original también.",
  "rockbox": "Rockbox. Sus ajustes se guardarían en una carpeta llamada .rockbox-old.",
  "update": "Actualización {from} → {to} disponible. Tus ajustes, tu biblioteca y tus reproducciones se quedan como están.",
  "up_to_date": "El iPod tiene la versión más reciente, {version}.",
  "newer": "{version} es más reciente que la última versión publicada, {latest}.",
  "development_build": "Una versión de desarrollo: no se le ofrece ninguna versión por sí sola.",
  "unknown_version": "RockWheel, pero no se puede leer su versión.",
  "no_release": "",
  "not_supported": "Este iPod no es compatible: RockWheel funciona en el iPod Video (5.ª y 5.5.ª generación) y en el iPod photo.",
  "no_build": "La versión más reciente, {version}, no tiene RockWheel para este iPod.",
  "finish": "La actualización a {to} no terminó. Hasta que termine, el iPod arranca su versión anterior."
 },
 "go": {
  "install": "Instalar RockWheel {to}",
  "update": "Actualizar a {to}",
  "reinstall": "Reinstalar {version}",
  "finish": "Terminar la actualización a {to}",
  "erase": "Borrar e instalar RockWheel…",
  "remount": "Volver a montar y continuar"
 },
 "passwordNote": {
  "mac": "macOS te pide la contraseña para leer el disco del iPod. «Comprobar iPod» no escribe nada.",
  "windows": "Windows te pide permiso para leer el disco del iPod. «Comprobar iPod» no escribe nada.",
  "linux": "El sistema te pide la contraseña para abrir el disco del iPod. «Comprobar iPod» no escribe nada."
 },
 "goNote": {
  "mac": "macOS te pide la contraseña una vez, para comprobar el disco del iPod.",
  "windows": "Windows te pide permiso una vez, para comprobar el disco del iPod.",
  "linux": "El sistema te pide la contraseña para abrir el disco del iPod."
 },
 "cancelledNote": {
  "mac": "Cancelado. No se ha cambiado nada.",
  "windows": "Cancelado. No se ha cambiado nada.",
  "linux": "Cancelado. No se ha cambiado nada. Si aún no has puesto contraseña a esta cuenta, como en una Steam Deck nueva, abre Konsole y escribe passwd."
 },
 "resultHead": "Resultados de la comprobación",
 "resultRaw": "El informe completo",
 "cancelled": {
  "mac": "Se canceló la comprobación. No se ha leído nada.",
  "windows": "Se canceló la comprobación. No se ha leído nada.",
  "linux": "Se canceló la comprobación. No se ha leído nada. Si aún no has puesto contraseña a esta cuenta, como en una Steam Deck nueva, abre Konsole y escribe passwd."
 },
 "failed": "La comprobación ha fallado: {error}",
 "rows": {
  "model": "Modelo",
  "format": "Formato",
  "bootloader": "Cargador de arranque",
  "partition": "Partición del firmware",
  "sector": "Tamaño de sector",
  "osos": "Imagen principal del firmware",
  "next": "Imagen siguiente",
  "gap": "Espacio tras el cargador de arranque",
  "maxBoot": "Mayor cargador de arranque en su sitio",
  "method": "Leído mediante",
  "patcherError": "ipodpatcher",
  "directError": "Lectura directa",
  "refused": "Rechazado"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Otro iPod (modelo {number})",
 "formatWin": "Windows (FAT32), «winpod»",
 "formatMac": "Mac (HFS+), «macpod»",
 "bootloaderYes": "{name, select, none {Instalado, {n, plural, one {# byte} many {# de bytes} other {# bytes}}} other {Instalado, {n, plural, one {# byte} many {# de bytes} other {# bytes}} ({name})}}",
 "bootloaderNo": "No instalado",
 "bootloaderUnknown": "Desconocido: no se pudo leer el disco",
 "bytes": "{n, plural, one {# byte} many {# de bytes} other {# bytes}}",
 "osos": "en {offset}, de {length}, cargador en +{entry}",
 "methods": {
  "authopen": "authopen de macOS",
  "direct": "una lectura directa",
  "helper": "el asistente",
  "classic": "los archivos del propio iPod"
 },
 "run": {
  "headUpdate": "Actualizando a {version}",
  "headFinish": "Terminando la actualización a {version}",
  "headFolder": "Instalando desde una carpeta",
  "sub": "Mantén el iPod conectado.",
  "files": {
   "now": "Descargando {version}",
   "nowFolder": "Comprobando los archivos",
   "done": "Descargado y comprobado",
   "doneFolder": "Archivos comprobados"
  },
  "ipod": {
   "now": "Comprobando el iPod",
   "nowNote": {
    "mac": "macOS te pide la contraseña",
    "windows": "Windows te pide permiso",
    "linux": "El sistema te pide la contraseña"
   },
   "done": "iPod comprobado",
   "doneNote": "{model, select, photo {iPod photo, listo para la actualización} classic {iPod classic, listo para la actualización} other {iPod Video, listo para la actualización}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, listo para RockWheel} classic {iPod classic, listo para RockWheel} other {iPod Video, listo para RockWheel}}"
  },
  "erase": {
   "now": "Borrando el iPod y formateándolo para Windows",
   "nowNote": "No desconectes el iPod",
   "done": "Borrado y formateado para Windows",
   "checked": "{model, select, photo {iPod photo, formateado para Mac} classic {iPod classic, listo para formatear} other {iPod Video, formateado para Mac}}"
  },
  "prepare": {
   "now": "Preparando el iPod para arrancar RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows vuelve a pedirte permiso"
   },
   "done": "iPod listo para arrancar RockWheel",
   "doneNote": "El firmware propio del iPod también se queda"
  },
  "copy": "Copiando RockWheel {version}",
  "check": "Comprobando la copia",
  "eject": {
   "mac": "Expulsando",
   "windows": "Quitando de forma segura"
  },
  "filesOf": "{total, plural, one {{done} de # archivo} many {{done} de # de archivos} other {{done} de # archivos}}",
  "mbOf": "{done} de {total} MB",
  "stop": "Detener",
  "stopping": "Deteniéndose tras este archivo…"
 },
 "done": {
  "head": "RockWheel {version} está en tu iPod",
  "ejected": {
   "mac": "El iPod se ha expulsado.",
   "windows": "El iPod se ha quitado de forma segura."
  },
  "next": "Desconecta el iPod. Se reiniciará solo con {version}.",
  "firstSteps": {
   "mac": [
    "Desconecta el iPod. Si no se reinicia solo, mantén pulsados Menu y el botón central hasta que lo haga.",
    "Vuelve a conectarlo. Aparece en el Finder como un iPod: sincroniza tu música desde ahí. No elijas Restaurar en el Finder: borra el iPod y quita RockWheel.",
    "Desconéctalo. La biblioteca se carga mientras avanza la barra de progreso."
   ],
   "windows": [
    "Desconecta el iPod. Si no se reinicia solo, mantén pulsados Menu y el botón central hasta que lo haga.",
    "Vuelve a conectarlo. Aparece en iTunes como un iPod: sincroniza tu música desde ahí. No elijas Restaurar en iTunes: borra el iPod y quita RockWheel.",
    "Desconéctalo. La biblioteca se carga mientras avanza la barra de progreso."
   ],
   "linux": [
    "Desconecta el iPod. Si no se reinicia solo, mantén pulsados Menu y el botón central hasta que lo haga.",
    "Vuelve a conectarlo. Sincroniza tu música con el Finder de un Mac o iTunes de un PC, o copia canciones en él desde el gestor de archivos: el iPod las añade a su biblioteca. No lo restaures: eso borra el iPod y quita RockWheel.",
    "Desconéctalo. La biblioteca se carga mientras avanza la barra de progreso."
   ]
  },
  "convertedStep": "Vuelve a conectarlo. Aparece en el Finder como un iPod: sincronízalo ahí y tu música vuelve desde tu Mac. No elijas Restaurar en el Finder: borra el iPod y quita RockWheel.",
  "firstNote": "{model, select, photo {Para arrancar el firmware original, activa el interruptor Hold mientras arranca.} classic {Para arrancar el software de Apple, activa el interruptor Hold mientras arranca.} other {Para arrancar el firmware original, por ejemplo para vídeo, activa el interruptor Hold mientras arranca.}}",
  "rewritten": "{n, plural, one {Se escribió # archivo dos veces: la primera copia no se leyó igual.} many {Se escribieron # de archivos dos veces: la primera copia no se leyó igual.} other {Se escribieron # archivos dos veces: la primera copia no se leyó igual.}}",
  "gamesMissing": "Estos archivos no traen los juegos extra, así que los juegos se han dejado como estaban.",
  "button": "Hecho",
  "classicNote": {
   "mac": "No elijas Actualizar ni Restaurar en el Finder: Actualizar quita el cargador de arranque de RockWheel, y Restaurar borra el iPod.",
   "windows": "No elijas Actualizar ni Restaurar en iTunes: Actualizar quita el cargador de arranque de RockWheel, y Restaurar borra el iPod.",
   "linux": "No elijas Actualizar ni Restaurar en el Finder ni en iTunes: Actualizar quita el cargador de arranque de RockWheel, y Restaurar borra el iPod."
  },
  "bootloaderOffered": "Puede que el cargador de arranque de este iPod aún no sea el de RockWheel: Reinstalar el cargador de arranque… lo pone mediante el modo de actualización del iPod.",
  "bootloaderIfApple": "Desconecta el iPod. Sus archivos están actualizados. Si después inicia el software de Apple, Reinstalar el cargador de arranque… instala el cargador de arranque de RockWheel.",
  "rockboxBootloaderStays": "Desconecta el iPod. Sus archivos están actualizados, y el cargador de arranque de Rockbox, si lo tiene, los inicia. Reinstalar el cargador de arranque… lo sustituye por el de RockWheel, que también se instala si en su lugar arranca el software de Apple.",
  "descriptionUnread": {
   "mac": "El Finder mostrará este iPod como un modelo de 120 GB: esta vez RockWheel no ha podido leer cómo se describe el iPod. Para arreglarlo, vuelve a conectarlo en el modo disco de Apple y abre RockWheel.",
   "windows": "iTunes mostrará este iPod como un modelo de 120 GB: esta vez RockWheel no ha podido leer cómo se describe el iPod. Para arreglarlo, vuelve a conectarlo en el modo disco de Apple, abre RockWheel y dale permiso cuando Windows lo pida.",
   "linux": "El Finder e iTunes mostrarán este iPod como un modelo de 120 GB: esta vez RockWheel no ha podido leer cómo se describe el iPod. Para arreglarlo, vuelve a conectarlo en el modo disco de Apple, abre RockWheel y escribe tu contraseña cuando te la pida."
  },
  "descriptionUnsaved": {
   "mac": "El Finder mostrará este iPod como un modelo de 120 GB: RockWheel no ha podido guardar cómo se describe el iPod.",
   "windows": "iTunes mostrará este iPod como un modelo de 120 GB: RockWheel no ha podido guardar cómo se describe el iPod.",
   "linux": "El Finder e iTunes mostrarán este iPod como un modelo de 120 GB: RockWheel no ha podido guardar cómo se describe el iPod."
  }
 },
 "errors": {
  "no_room": {
   "head": "El iPod necesita {short_mb} MB más de espacio libre",
   "text": {
    "mac": "Libera algo de espacio (quita unos álbumes en el Finder) y vuelve a intentarlo. No se ha cambiado nada en el iPod.",
    "windows": "Libera algo de espacio (quita unos álbumes en iTunes) y vuelve a intentarlo. No se ha cambiado nada en el iPod.",
    "linux": "Libera algo de espacio (quita algo de música del iPod) e inténtalo de nuevo. No se ha cambiado nada en el iPod."
   }
  },
  "download": {
   "head": "No se pudo descargar RockWheel",
   "text": "Comprueba la conexión a internet y pulsa Continuar."
  },
  "damaged": {
   "head": "La descarga está dañada",
   "text": "Sus sumas de verificación no coinciden, así que no se ha copiado nada. Vuelve a intentarlo más tarde."
  },
  "unknown_bootloader": {
   "head": "El cargador de arranque no es el esperado",
   "text": "El cargador de arranque de esta versión no es uno que esta app conozca. No se ha copiado nada."
  },
  "missing": {
   "head": "Esa carpeta no tiene RockWheel para este iPod",
   "text": "Elige una carpeta de una versión de RockWheel, o una carpeta de compilación con rockbox.zip."
  },
  "no_build": {
   "head": "Esta versión no tiene RockWheel para este iPod",
   "text": "Instala desde una carpeta con RockWheel para este iPod, o espera una versión que lo tenga. No se ha cambiado nada."
  },
  "archive": {
   "head": "No se pueden leer los archivos",
   "text": "El archivo del firmware está dañado o no es RockWheel para este iPod. No se ha copiado nada."
  },
  "files": {
   "head": "No se pueden leer los archivos",
   "text": "Copia el informe para una incidencia."
  },
  "no_ipod": {
   "head": "El iPod no está conectado",
   "text": "Conéctalo y pulsa Continuar."
  },
  "no_volume": {
   "head": "No está el volumen de música del iPod",
   "text": "Espera un momento, o desconecta el iPod y vuelve a conectarlo; luego pulsa Continuar."
  },
  "more_than_one": {
   "head": "Hay más de un iPod conectado",
   "text": "Deja conectado solo aquel en el que vas a instalar."
  },
  "mac_formatted": {
   "head": {
    "mac": "Este iPod está formateado para Mac",
    "windows": "Este iPod no está formateado para Windows"
   },
   "text": {
    "mac": "RockWheel necesita el formato de Windows (FAT32). Vuelve atrás y elige Borrar e instalar RockWheel… para cambiarlo. No se ha cambiado nada.",
    "windows": "RockWheel necesita el formato de Windows (FAT32). Restaura el iPod en iTunes en este PC: así queda en FAT32, pero se borra. No se ha cambiado nada.",
    "linux": "RockWheel necesita el formato de Windows (FAT32), y en Linux esta app aún no puede cambiar el formato. Restaura el iPod en iTunes en un PC con Windows, o cámbialo con RockWheel en un Mac. No se ha cambiado nada."
   }
  },
  "erase_failed": {
   "head": "No se ha podido borrar el iPod",
   "text": "Su nuevo formato no se ha aplicado: el iPod está como estaba, formateado para Mac y con tu música. Vuelve a conectarlo e inténtalo de nuevo."
  },
  "erase_half": {
   "head": "El iPod ha quedado medio borrado",
   "text": "Su disco ya no tiene ninguno de los dos formatos completo. Restáuralo en el Finder: selecciona el iPod y haz clic en Restaurar iPod, que le devuelve el software de Apple y el formato de Mac. Después vuelve a abrir RockWheel. Si el Finder no ve el iPod, ponlo antes en modo disco: mantén pulsados Menu y Select hasta que se reinicie y luego Select y Play."
  },
  "format_failed": {
   "head": "No se ha podido formatear el iPod",
   "text": "Está borrado y no se ha podido escribir su nuevo volumen de música. Restáuralo en el Finder: selecciona el iPod y haz clic en Restaurar iPod. Después vuelve a abrir RockWheel."
  },
  "erase_not_seen": {
   "head": "El Mac no ha visto el nuevo formato del iPod",
   "text": "El iPod está borrado y formateado para Windows, y el software de Apple sigue arrancando en él. Desconéctalo, vuelve a conectarlo y abre RockWheel: la instalación sigue desde ahí. Cuando RockWheel esté instalado, sincroniza el iPod con el Finder para recuperar tu música."
  },
  "convert_refused": {
   "head": "RockWheel no puede cambiar el formato de este iPod",
   "text": "Su disco no está organizado como espera RockWheel para un iPod Video, photo o classic, así que no se ha borrado nada. Copia el informe para una incidencia."
  },
  "not_supported": {
   "head": "Este iPod no es compatible",
   "text": "RockWheel funciona en el iPod Video (5.ª y 5.5.ª generación), en el iPod photo y en el iPod classic. No se ha cambiado nada."
  },
  "not_supported_layout": {
   "head": "Este iPod no es compatible",
   "text": {
    "mac": "RockWheel funciona en el iPod Video (5.ª y 5.5.ª generación) y en el iPod photo, y el disco de este iPod no está organizado como el suyo. Si es uno de ellos, restáuralo en el Finder (eso lo borra) y después instala RockWheel. No se ha cambiado nada.",
    "windows": "RockWheel funciona en el iPod Video (5.ª y 5.5.ª generación) y en el iPod photo, y el disco de este iPod no está organizado como el suyo. Si es uno de ellos, restáuralo en iTunes o en Apple Devices (eso lo borra) y después instala RockWheel. No se ha cambiado nada.",
    "linux": "RockWheel funciona en el iPod Video (5.ª y 5.5.ª generación) y el iPod photo, y el disco de este iPod no está organizado como el suyo. Si es uno de ellos, restáuralo en el Finder de un Mac o en iTunes de un PC (eso lo borra) y después instala RockWheel. No se ha cambiado nada."
   }
  },
  "old_firmware": {
   "head": "Este iPod necesita primero el software más reciente de Apple",
   "text": {
    "mac": "Tiene el software {has} de Apple, y RockWheel necesita el {needs}. Selecciona el iPod en el Finder y haz clic en Actualizar, no en Restaurar: actualizar conserva tu música. Después vuelve a abrir RockWheel. No se ha cambiado nada.",
    "windows": "Tiene el software {has} de Apple, y RockWheel necesita el {needs}. Selecciona el iPod en iTunes y haz clic en Actualizar, no en Restaurar: actualizar conserva tu música. Después vuelve a abrir RockWheel. No se ha cambiado nada.",
    "linux": "Tiene el software {has} de Apple, y RockWheel necesita el {needs}. Selecciona el iPod en el Finder de un Mac o en iTunes de un PC y haz clic en Actualizar, no en Restaurar: actualizar conserva tu música. Después vuelve a abrir RockWheel. No se ha cambiado nada."
   },
   "classicWhy": "Actualízalo antes de instalar RockWheel: una actualización posterior quita el cargador de arranque de RockWheel."
  },
  "unreadable": {
   "head": "No se puede leer el iPod",
   "text": "Vuelve a conectarlo y pulsa Continuar."
  },
  "not_allowed": {
   "head": "No se aceptó la contraseña",
   "text": {
    "mac": "Hace falta la contraseña de un administrador para leer y preparar el disco del iPod. No se ha cambiado nada.",
    "windows": "Hace falta la contraseña de un administrador para leer y preparar el disco del iPod. No se ha cambiado nada.",
    "linux": "Hace falta la contraseña de un administrador para leer y preparar el disco del iPod. No se ha cambiado nada. Si aún no has puesto contraseña a esta cuenta, como en una Steam Deck nueva, abre Konsole y escribe passwd."
   }
  },
  "no_password": {
   "head": "El sistema no ha podido pedirte la contraseña",
   "text": "Para abrir el disco del iPod hace falta tu contraseña. En una Steam Deck, pon una primero: abre Konsole y escribe passwd. Después inténtalo de nuevo. No se ha cambiado nada."
  },
  "no_udisks": {
   "head": "RockWheel necesita udisks2",
   "text": "Encuentra y abre el iPod a través de udisks2, que no se está ejecutando en este ordenador. Instala el paquete udisks2 de tu sistema, o instala RockWheel con el script en un terminal."
  },
  "no_bootloader_file": {
   "head": "Estos archivos no pueden preparar un iPod nuevo",
   "text": "Una primera instalación necesita el bootloader de la versión para este iPod. Elige una carpeta de una versión, o instala la versión más reciente. No se ha cambiado nada."
  },
  "prepare_refused": {
   "head": "No se puede preparar el iPod",
   "text": "Su firmware no está organizado como se esperaba. Copia el informe para una incidencia. No se ha cambiado nada."
  },
  "restore_ipod": {
   "head": "RockWheel no se puede instalar en el firmware de este iPod",
   "text": {
    "mac": "Su partición del firmware está organizada de un modo que el instalador no puede cambiar con seguridad, así que no se ha cambiado nada. Restaurar el iPod en el Finder la vuelve a organizar: selecciónalo y haz clic en Restaurar iPod. Eso borra el iPod y quita los cambios que otras apps hicieron en su software de Apple; después vuelve a sincronizar tu música. Luego instala RockWheel.",
    "windows": "Su partición del firmware está organizada de un modo que el instalador no puede cambiar con seguridad, así que no se ha cambiado nada. Restaurar el iPod en iTunes o en Apple Devices la vuelve a organizar. Eso borra el iPod y quita los cambios que otras apps hicieron en su software de Apple; después vuelve a sincronizar tu música. Luego instala RockWheel.",
    "linux": "Su partición de firmware está organizada de una forma que el instalador no puede cambiar con seguridad, así que no se ha cambiado nada. Restaurar el iPod en el Finder de un Mac o en iTunes de un PC la vuelve a organizar. Eso borra el iPod y quita los cambios que otras apps hicieron en el software de Apple; después vuelve a poner tu música. Luego instala RockWheel."
   }
  },
  "cut_short": {
   "head": "La última instalación se interrumpió",
   "text": {
    "mac": "La copia de este ordenador de lo que cambió esa instalación está dañada o falta, así que RockWheel no puede terminarla ni deshacerla. El firmware del iPod puede haber quedado a medio cambiar: restaura el iPod en el Finder (selecciónalo y haz clic en Restaurar iPod; eso lo borra) y después instala RockWheel.",
    "windows": "La copia de este ordenador de lo que cambió esa instalación está dañada o falta, así que RockWheel no puede terminarla ni deshacerla. El firmware del iPod puede haber quedado a medio cambiar: restaura el iPod en iTunes o en Apple Devices (eso lo borra) y después instala RockWheel.",
    "linux": "La copia de este ordenador de lo que cambió esa instalación está dañada o falta, así que RockWheel no puede terminarla ni deshacerla. El firmware del iPod puede haber quedado a medio cambiar: restaura el iPod en el Finder de un Mac o en iTunes de un PC (eso lo borra) y después instala RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel no pudo guardar una copia de seguridad",
   "text": "Primero guarda en este ordenador una copia de lo que cambia, y no pudo hacerlo. No se ha cambiado nada."
  },
  "backup_room": {
   "head": "No hay espacio para la copia de seguridad en este ordenador",
   "text": "Antes de cambiar el iPod, RockWheel guarda en este ordenador una copia de lo que cambia, y para eso necesita {short_mb} MB libres. Libera algo de espacio y pulsa Continuar. No se ha cambiado nada."
  },
  "unmount": {
   "head": "El iPod está en uso",
   "text": "{by, select, none {Cierra cualquier ventana abierta en el iPod y pulsa Continuar. No se ha cambiado nada.} other {{by} está usando el iPod. Ciérralo y pulsa Continuar. No se ha cambiado nada.}}"
  },
  "rolled_back": {
   "head": "No se pudo preparar el iPod",
   "text": "Lo escrito no se leyó igual, así que RockWheel dejó el iPod como estaba. Vuelve a conectarlo y pulsa Continuar para intentarlo de nuevo."
  },
  "restore_failed": {
   "head": "El iPod quedó a medio preparar",
   "text": "RockWheel guardó en este ordenador lo que cambió. Vuelve a conectar el iPod y pulsa Continuar: primero termina o deshace el cambio. Si mientras tanto el iPod no arranca, su modo disco sigue funcionando: mantén pulsados el botón central y Play mientras se reinicia."
  },
  "backup_copy": {
   "head": "RockWheel no pudo guardar su copia de seguridad",
   "text": "La copia de seguridad del iPod no se pudo copiar a la carpeta propia de la app, así que se quedó donde dice el informe. Copia el informe para una incidencia."
  },
  "fda_refused": {
   "head": "macOS sigue rechazando el disco del iPod",
   "text": "El acceso total al disco está activado, y aun así macOS no dejó que RockWheel llegara al disco del iPod. Copia el informe para una incidencia. No se ha cambiado nada."
  },
  "prepare_failed": {
   "head": "No se pudo preparar el iPod",
   "text": "No se ha cambiado nada en el iPod. Los detalles dicen por qué; pulsa Continuar para intentarlo de nuevo y copia el informe si vuelve a pasar."
  },
  "check_unknown": {
   "head": "No se pudo leer el disco del iPod",
   "text": "Vuelve a conectar el iPod y pulsa Continuar. No se ha cambiado nada."
  },
  "check_failed": {
   "head": "No se pudo comprobar el iPod",
   "text": "Vuelve a conectar el iPod y pulsa Continuar. No se ha cambiado nada."
  },
  "ipod_changed": {
   "head": "El iPod ha cambiado",
   "text": "Conecta solo el iPod con el que empezaste y vuelve a intentarlo."
  },
  "write": {
   "head": "La copia se ha detenido",
   "text": "Vuelve a conectar el iPod y pulsa Continuar: la actualización sigue desde aquí. Hasta entonces el iPod arranca su versión anterior."
  },
  "full": {
   "head": "El iPod está lleno",
   "text": "Libera algo de espacio y pulsa Continuar. Hasta entonces el iPod arranca su versión anterior."
  },
  "read": {
   "head": "No se pudo volver a leer la copia",
   "text": "Vuelve a conectar el iPod y pulsa Continuar para comprobarla de nuevo."
  },
  "remount": {
   "head": "No se pudo comprobar la copia",
   "text": "{by, select, none {Cierra cualquier ventana del Finder abierta en el iPod y pulsa Continuar.} other {{by} está usando el iPod. Ciérralo y pulsa Continuar.}}",
   "lost": "El volumen de música del iPod no se volvió a montar después de que RockWheel lo desmontara para la comprobación. Vuelve a conectar el iPod y pulsa Continuar para comprobar la copia de nuevo.",
   "otherDisk": "El volumen del iPod volvió en un disco que RockWheel no puede confirmar que sea este iPod, así que no se leyó nada de él. Conecta solo el iPod con el que empezaste y pulsa Continuar.",
   "busy": "El volumen del iPod siguió en uso, así que no se pudo desmontar para la comprobación, y macOS no dijo qué lo estaba usando. Cierra cualquier app que pueda estar usando el iPod y pulsa Continuar."
  },
  "mismatch": {
   "head": "La copia no coincidió, dos veces",
   "text": "Un archivo se leyó distinto después de volver a escribirlo. Puede que el iPod tenga un problema de disco: copia el informe para una incidencia y luego pulsa Continuar para intentarlo una vez más."
  },
  "generic": {
   "head": "Algo ha salido mal",
   "text": "Copia el informe para una incidencia."
  },
  "afterErase": "El iPod está borrado y ahora tiene el formato de Windows; el software de Apple sigue arrancando en él. Pulsa Continuar para instalar RockWheel. Cuando esté instalado, sincroniza el iPod con el Finder para recuperar tu música.",
  "erasedNote": "El iPod ya está borrado y tiene el formato de Windows: cuando RockWheel esté instalado, sincronízalo con el Finder para recuperar tu música.",
  "nothingChanged": "No se ha cambiado nada.",
  "cancelledHead": "Se ha cancelado el cuadro de la contraseña",
  "classic_erase_failed": {
   "head": "No se ha podido borrar el iPod",
   "text": "Su nuevo formato no se aplicó: el iPod está como estaba, con tu música. Vuelve a conectarlo e inténtalo de nuevo."
  },
  "classic_unfinished": {
   "head": "El cambio del iPod al formato de Windows no terminó",
   "text": "El iPod está borrado. Vuelve a conectarlo en el modo disco de Apple y abre RockWheel: formateará el iPod otra vez. No lo formatees en Windows."
  },
  "classic_damaged": {
   "head": "No se ha podido dejar el disco del iPod como estaba",
   "text": "El iPod está borrado. Restáuralo en el Finder o en iTunes: eso lo vuelve a formatear, y una sincronización te devuelve la música. Copia el informe para una incidencia."
  },
  "classic_not_seen": {
   "head": "El ordenador no ha visto el nuevo formato del iPod",
   "text": "El iPod está borrado y formateado para Windows. Desconéctalo, vuelve a conectarlo en el modo disco de Apple y abre RockWheel: instala desde ahí."
  },
  "remove_failed": {
   "head": "No se ha podido eliminar RockWheel",
   "text": "No se ha cambiado nada. Los detalles dicen por qué."
  },
  "remove_damaged": {
   "head": "Puede que la partición del firmware del iPod esté dañada",
   "text": "Lo escrito no se ha podido releer igual, y el contenido anterior no se ha podido restituir. Restaura el iPod en el Finder o en iTunes: eso lo borra, y una sincronización te devuelve la música. Copia el informe para una incidencia."
  },
  "remove_nothing": {
   "head": "No hay ningún cargador de arranque de RockWheel en este iPod",
   "text": "Ya arranca el software de Apple. No se ha cambiado nada."
  }
 },
 "stopped": {
  "head": "Detenido",
  "text": "La actualización no ha terminado. Hasta que termine, el iPod arranca su versión anterior. La app te ofrecerá terminarla la próxima vez.",
  "textEarly": "No se ha cambiado nada en el iPod."
 },
 "copyReport": "Copiar informe",
 "copied": "Copiado",
 "continueButton": "Continuar",
 "finishButton": "Terminar la actualización",
 "back": "Atrás",
 "details": "Detalles",
 "fda": {
  "head": "Permite que RockWheel llegue al disco del iPod",
  "text": "macOS no dejó que RockWheel leyera ni preparara el disco del iPod, ni siquiera con tu contraseña. Necesita el acceso total al disco una vez:",
  "steps": [
   "Abre Ajustes del Sistema › Privacidad y seguridad › Acceso total al disco.",
   "Activa RockWheel. Si no está en la lista, añádelo con +: está en Aplicaciones.",
   "Si macOS te pide salir de RockWheel, acepta y vuelve a abrirlo.",
   "Pulsa Reintentar."
  ],
  "open": "Abrir Privacidad y seguridad",
  "again": "Reintentar",
  "note": "RockWheel solo lo usa para el disco del iPod. Después puedes volver a desactivar el acceso."
 },
 "options": {
  "head": "Opciones",
  "games": {
   "title": "Juegos extra",
   "text": "Ocho juegos de Rockbox en Extras › Juegos, al día con cada actualización.",
   "always": "{games} siempre están ahí.",
   "pendingOn": "Los juegos extra se añaden al instalar o actualizar.",
   "pendingOff": "Los juegos extra se quitan al instalar o actualizar.",
   "pendingAdd": "{n, plural, one {El juego {games} se añade al instalar o actualizar.} many {{games} se añaden al instalar o actualizar.} other {{games} se añaden al instalar o actualizar.}}",
   "pendingDrop": "{n, plural, one {El juego {games} se quita al instalar o actualizar.} many {{games} se quitan al instalar o actualizar.} other {{games} se quitan al instalar o actualizar.}}",
   "noIpod": "Conecta el iPod para elegir.",
   "noGames": "La versión más reciente no tiene juegos adicionales para este iPod.",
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
    "jewels": "Joyas",
    "minesweeper": "Buscaminas",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Carpetas de listas",
   "text": {
    "mac": "El Finder no sincroniza las carpetas de listas con este iPod. Pásalas desde Música y aparecerán tras tu próxima sincronización.",
    "windows": "iTunes no sincroniza las carpetas de listas con este iPod. Pásalas desde iTunes y aparecerán tras tu próxima sincronización."
   },
   "more": {
    "mac": "Cuando cambies tus carpetas, vuelve a pasarlas. Al iPod solo van los nombres de las carpetas y qué listas hay en ellas.",
    "windows": "Cuando cambies tus carpetas, vuelve a pasarlas. Al iPod solo van los nombres de las carpetas y qué listas hay en ellas."
   },
   "hint": {
    "mac": "macOS te pregunta una vez si RockWheel puede leer tus listas en Música.",
    "windows": "Hace falta el iTunes de la web de Apple: el de Microsoft Store no se puede leer."
   },
   "go": {
    "mac": "Pasar desde Música",
    "windows": "Pasar desde iTunes"
   },
   "reading": {
    "mac": "Leyendo tus listas en Música…",
    "windows": "Leyendo tus listas en iTunes…"
   },
   "done": "{folders, plural, one {Se pasó al iPod # carpeta con {playlists, plural, one {# lista} many {# de listas} other {# listas}}. Aparecerá tras tu próxima sincronización.} many {Se pasaron al iPod # de carpetas con {playlists, plural, one {# lista} many {# de listas} other {# listas}}. Aparecerán tras tu próxima sincronización.} other {Se pasaron al iPod # carpetas con {playlists, plural, one {# lista} many {# de listas} other {# listas}}. Aparecerán tras tu próxima sincronización.}}",
   "none": {
    "mac": "Música no tiene carpetas de listas, así que no se ha escrito nada: el iPod conserva las carpetas que tiene. Si Música se acaba de abrir, espera a que se cargue tu biblioteca y vuelve a intentarlo.",
    "windows": "iTunes no tiene carpetas de listas, así que no se ha escrito nada: el iPod conserva las carpetas que tiene. Si iTunes se acaba de abrir, espera a que se cargue tu biblioteca y vuelve a intentarlo."
   },
   "needsRockWheel": "Instala RockWheel primero, porque las carpetas van a su propia carpeta en el iPod.",
   "openAutomation": "Abrir Privacidad y seguridad",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel no tiene permiso para leer Música. En Ajustes del Sistema › Privacidad y seguridad › Automatización, activa Música bajo RockWheel y vuelve a intentarlo. No se ha escrito nada.",
     "windows": "iTunes lo ha rechazado. No se ha escrito nada."
    },
    "no_answer": {
     "mac": "Música no ha respondido. Abre Música, cierra cualquier ventana que muestre y vuelve a intentarlo. No se ha escrito nada.",
     "windows": "iTunes no ha respondido. Abre iTunes, cierra cualquier ventana que muestre y vuelve a intentarlo. No se ha escrito nada."
    },
    "no_itunes": "No se pudo contactar con iTunes. Instala iTunes desde la web de Apple (el de Microsoft Store no se puede leer), ábrelo una vez y vuelve a intentarlo. No se ha escrito nada.",
    "unreadable": {
     "mac": "No se pudo leer la respuesta de Música. No se ha escrito nada.",
     "windows": "No se pudo leer la respuesta de iTunes. No se ha escrito nada."
    },
    "failed": {
     "mac": "Falló la lectura de las listas en Música. No se ha escrito nada.",
     "windows": "Falló la lectura de las listas en iTunes. No se ha escrito nada."
    },
    "no_rockwheel": "Instala RockWheel primero: las carpetas van a su propia carpeta en el iPod. No se ha escrito nada.",
    "no_ipod": "Conecta el iPod y vuelve a intentarlo. No se ha escrito nada.",
    "more_than_one": "Hay más de un iPod conectado. Deja solo uno y vuelve a intentarlo. No se ha escrito nada.",
    "mac_formatted": "Este iPod necesita primero el formato de Windows (FAT32). No se ha escrito nada.",
    "no_volume": "No está el volumen de música del iPod. Espera un momento y vuelve a intentarlo. No se ha escrito nada.",
    "ipod_changed": "El iPod cambió mientras se leían las listas. Vuelve a conectarlo y vuelve a intentarlo. No se ha escrito nada.",
    "write": "No se pudieron escribir las carpetas en el iPod. Vuelve a conectarlo y vuelve a pasarlas.",
    "generic": "Algo ha salido mal. No se ha escrito nada."
   }
  },
  "covers": {
   "title": "Portadas",
   "line": {
    "awaitingSync": "Las portadas aún no se han sincronizado. Sincroniza tu iPod.",
    "waiting": "{n, plural, one {# portada aún no se ha sincronizado. Vuelve a sincronizar.} many {# portadas aún no se han sincronizado. Vuelve a sincronizar.} other {# portadas aún no se han sincronizado. Vuelve a sincronizar.}}",
    "cantShow": "{n, plural, one {# portada no se puede mostrar en el iPod. Haz clic en el botón de abajo para hacer una copia que pueda mostrar.} many {# portadas no se pueden mostrar en el iPod. Haz clic en el botón de abajo para hacer copias que pueda mostrar.} other {# portadas no se pueden mostrar en el iPod. Haz clic en el botón de abajo para hacer copias que pueda mostrar.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# canción no tiene portada en Música. Añade la portada en Música y luego sincroniza.} many {# canciones no tienen portada en Música. Añade la portada en Música y luego sincroniza.} other {# canciones no tienen portada en Música. Añade la portada en Música y luego sincroniza.}}",
     "windows": "{n, plural, one {# canción no tiene portada en iTunes. Añade la portada en iTunes y luego sincroniza.} many {# canciones no tienen portada en iTunes. Añade la portada en iTunes y luego sincroniza.} other {# canciones no tienen portada en iTunes. Añade la portada en iTunes y luego sincroniza.}}",
     "linux": "{n, plural, one {# canción no tiene portada en la app con la que sincronizas. Añade la portada allí y luego sincroniza.} many {# canciones no tienen portada en la app con la que sincronizas. Añade la portada allí y luego sincroniza.} other {# canciones no tienen portada en la app con la que sincronizas. Añade la portada allí y luego sincroniza.}}"
    },
    "blurry": "Algunas portadas se ven borrosas en el menú principal. Elige «Rehacer portadas sincronizadas» en el iPod y luego sincroniza.",
    "allFine": "Todas las portadas están en el iPod."
   },
   "go": "Hacer portadas para canciones añadidas manualmente",
   "goCount": "{n, plural, one {Hacer portadas para # canción añadida manualmente} many {Hacer portadas para # canciones añadidas manualmente} other {Hacer portadas para # canciones añadidas manualmente}}",
   "synced": "Las canciones sincronizadas reciben sus portadas de tu ordenador.",
   "allSynced": "Todas las canciones de este iPod están sincronizadas. Sus portadas vienen de tu ordenador."
  },
  "extcovers": {
   "hint": "Las imágenes salen de las propias canciones, o de cover.jpg o folder.jpg junto a ellas.",
   "stop": "Detener",
   "stopping": "Deteniendo…",
   "reading": "Leyendo las canciones del iPod…",
   "readingCount": "Leyendo las canciones del iPod… {done} de {total}",
   "making": "Haciendo portadas… {done} de {total}",
   "writing": "Escribiendo las portadas en el iPod…",
   "done": "{n, plural, one {# portada ha ido al iPod.} many {# portadas han ido al iPod.} other {# portadas han ido al iPod.}}",
   "leftOut": "{n, plural, one {# no cabía. El iPod la hace él mismo si puede.} many {# no cabían. El iPod hace él mismo las que puede.} other {# no cabían. El iPod hace él mismo las que puede.}}",
   "clashing": "{n, plural, one {# imagen se ha dejado para el iPod: empieza y acaba como otra, y el iPod las confundiría.} many {# imágenes se han dejado para el iPod: cada una empieza y acaba como otra, y el iPod las confundiría.} other {# imágenes se han dejado para el iPod: cada una empieza y acaba como otra, y el iPod las confundiría.}}",
   "undecodable": "{n, plural, one {No se pudo leer # imagen.} many {No se pudieron leer # imágenes.} other {No se pudieron leer # imágenes.}}",
   "eject": "Expúlsalo y aparecerán cuando haya actualizado su biblioteca.",
   "noPictures": "Ninguna de las canciones añadidas manualmente tiene imagen, ni en la canción ni a su lado.",
   "allKnown": "El iPod ya tiene las portadas de todas las canciones añadidas manualmente.",
   "knownRest": "Las demás ya las tiene el iPod.",
   "unreadable": "No se pudieron leer las imágenes de estas canciones. No se ha escrito nada.",
   "noRoom": "No hay espacio en el iPod para las portadas. Libera espacio y vuelve a intentarlo. No se ha escrito nada.",
   "stopped": "Detenido. No se ha escrito nada.",
   "needsRockWheel": "Instala RockWheel primero, porque las portadas van a su propia carpeta en el iPod.",
   "errors": {
    "older": "Actualiza RockWheel primero: la versión de este iPod no acepta portadas del ordenador. No se ha escrito nada.",
    "read": "No se pudieron leer las canciones del iPod. Vuelve a conectarlo y vuelve a intentarlo. No se ha escrito nada.",
    "not_allowed": "macOS no deja que RockWheel lea el iPod: permítelo en Ajustes del Sistema › Privacidad y seguridad › Archivos y carpetas › RockWheel › Volúmenes extraíbles. No se ha escrito nada.",
    "not_allowed_old": "macOS no deja que RockWheel lea el iPod: permítelo en Preferencias del Sistema › Seguridad y privacidad › Privacidad › Archivos y carpetas › RockWheel › Volúmenes extraíbles. No se ha escrito nada.",
    "write": "No se pudieron escribir las portadas en el iPod. Vuelve a conectarlo y vuelve a intentarlo."
   }
  },
  "damaged": {
   "title": "Archivos dañados",
   "none": "El iPod no ha notado ningún archivo dañado.",
   "songs": "{n, plural, one {# canción está dañada.} many {# canciones están dañadas.} other {# canciones están dañadas.}}",
   "albums": "{n, plural, one {Las portadas de # álbum están dañadas.} many {Las portadas de # álbumes están dañadas.} other {Las portadas de # álbumes están dañadas.}}",
   "both": "{songs, plural, one {# canción} many {# canciones} other {# canciones}} y {albums, plural, one {las portadas de # álbum} many {las portadas de # álbumes} other {las portadas de # álbumes}} están dañadas.",
   "pictures": "{n, plural, one {El iPod no puede leer # imagen.} many {El iPod no puede leer # imágenes.} other {El iPod no puede leer # imágenes.}}",
   "review": "Revisar…",
   "under": {
    "mac": "RockWheel encuentra los archivos dañados en los registros que el iPod escribe cada vez que lo conectas. La lista se queda en este Mac.",
    "windows": "RockWheel encuentra los archivos dañados en los registros que el iPod escribe cada vez que lo conectas. La lista se queda en este PC.",
    "linux": "RockWheel encuentra los archivos dañados en los registros que el iPod escribe cada vez que lo conectas. La lista se queda en este ordenador."
   }
  },
  "language": {
   "title": "Idioma",
   "automatic": "Automático: {language}"
  }
 },
 "logs": {
  "head": "Enviar los registros del iPod",
  "sub": "RockWheel pone estos archivos del iPod en un solo zip en tu carpeta Descargas. El zip lo envías tú, por correo o en GitHub.",
  "what": {
   "health": "errores, batería, reposo y velocidades del procesador",
   "crash": "fallos y bloqueos",
   "accessory": "mensajes entre el iPod y un coche, una base o un mando",
   "drive": "modelo y funciones del disco, sin su número de serie",
   "older": "entradas anteriores de {name}"
  },
  "tooBig": "más de 1 MB, se deja fuera",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "unos {size}",
  "hide": "Quitar nombres de canciones y rutas",
  "named": "{n, plural, =0 {Ninguna línea tiene el nombre de una canción, un álbum o un archivo.} one {# línea tiene el nombre de una canción, un álbum o un archivo. El nombre pasa a ser <song 1>, <album 1> o similar.} many {# líneas tienen nombres de canciones, álbumes o archivos. Los nombres pasan a ser <song 1>, <album 1>, etc.} other {# líneas tienen nombres de canciones, álbumes o archivos. Los nombres pasan a ser <song 1>, <album 1>, etc.}}",
  "car": "Los nombres en los mensajes entre el iPod y un coche también se quitan.",
  "githubHides": "Para GitHub siempre se quitan los nombres de canciones y las rutas.",
  "note": "¿Qué pasó? (opcional)",
  "notePublic": "En GitHub tu nota es pública. Pasa a ser el título y el texto de la issue.",
  "placeholder": "Por ejemplo: el iPod se bloqueó al abrir Cover Flow.",
  "preview": "Mostrar lo que se envía",
  "legend": "Las palabras resaltadas sustituyen a nombres. El resto está tal como lo escribió el iPod.",
  "legendRaw": "Esto está tal como lo escribió el iPod.",
  "ways": "Un correo solo le llega al autor de RockWheel. Una issue de GitHub y los registros que contiene los puede leer cualquiera.",
  "cancel": "Cancelar",
  "github": "Abrir issue en GitHub",
  "email": "Crear correo",
  "done": "Hecho",
  "reading": "Leyendo los registros del iPod…",
  "busy": "Espera a que RockWheel termine con el iPod y vuelve a intentarlo.",
  "readFailed": "No se pudieron leer los registros del iPod. Vuelve a conectarlo e inténtalo de nuevo.",
  "none": "Este iPod aún no tiene registros.",
  "saveFailed": "No se pudo guardar el zip en tu carpeta Descargas.",
  "saved": "{hidden, select, yes {{zip} está en Descargas, sin nombres de canciones ni rutas.} other {{zip} está en Descargas, con los registros tal como los escribió el iPod.}}",
  "mail": {
   "head": "Tu correo está listo",
   "composed": {
    "mac": "Mail tiene un mensaje nuevo para el autor de RockWheel, con el zip y tu nota. Revisa el mensaje y haz clic en Enviar en Mail.",
    "windows": "Tu programa de correo tiene un mensaje nuevo para el autor de RockWheel, con el zip y tu nota. Revisa el mensaje y envíalo."
   },
   "composedNote": "Tu programa de correo tiene un mensaje nuevo para el autor de RockWheel, con tu nota. Revisa el mensaje y envíalo.",
   "ifMissing": "Si el zip no está en el mensaje, arrástralo desde la carpeta Descargas.",
   "dragIn": "Arrastra el zip al mensaje desde la carpeta Descargas.",
   "anyAccount": "También puedes enviar el zip desde cualquier cuenta de correo a {address}.",
   "noApp": "No se abrió ningún programa de correo. Envía el zip desde cualquier cuenta de correo a {address}."
  },
  "issue": {
   "head": "Termina la issue en GitHub",
   "opened": "Hay una issue nueva abierta en tu navegador. Tu nota, el modelo del iPod y las dos versiones ya están escritos.",
   "noBrowser": "El navegador no se abrió. Crea una issue en {address} y arrastra el zip a su texto.",
   "steps": [
    "Inicia sesión en GitHub si te lo pide.",
    "Arrastra el zip desde la carpeta Descargas al texto de la issue.",
    "Haz clic en Create."
   ],
   "publicHead": "La issue es pública.",
   "public": "Cualquiera puede leerla, y también los registros, así que para GitHub siempre se quitan los nombres de canciones y las rutas."
  }
 },
 "report": {
  "head": "Archivos dañados en el iPod",
  "sub": "{since, select, none {Cuando arreglas un archivo, sale de esta lista tras la siguiente actualización de la biblioteca del iPod.} other {Encontrados por el iPod desde el {since}. Cuando arreglas un archivo, sale de esta lista tras la siguiente actualización de la biblioteca del iPod.}}",
  "synced": "Sincronizada",
  "syncedSongs": "{n, plural, one {# canción sincronizada} many {# canciones sincronizadas} other {# canciones sincronizadas}}",
  "how": "{how, select, before {se paró antes de sonar} after {se paró después de empezar a sonar} other {sus etiquetas no se pudieron leer}}",
  "now": "{now, select, gone {eliminado desde entonces} other {sustituido desde entonces}}",
  "picture": "{p, select, folder {la imagen de la carpeta} other {la imagen dentro de la canción}}",
  "frozeFile": "Un archivo {format} de {size}",
  "songs": "{n, plural, one {# canción} many {# canciones} other {# canciones}}",
  "songsNamed": "{n, plural, one {# canción nombrada} many {# canciones nombradas} other {# canciones nombradas}}",
  "allOf": "{n, plural, one {su única canción} many {todas sus # canciones} other {todas sus # canciones}}",
  "ofIts": "{n} de sus {total, plural, one {# canción} many {# canciones} other {# canciones}}",
  "more": {
   "songs": "{n, plural, one {Mostrar # canción más} many {Mostrar # canciones más} other {Mostrar # canciones más}}",
   "files": "{n, plural, one {Mostrar # archivo más} many {Mostrar # archivos más} other {Mostrar # archivos más}}",
   "albums": "{n, plural, one {Mostrar # álbum más} many {Mostrar # álbumes más} other {Mostrar # álbumes más}}",
   "pictures": "{n, plural, one {Mostrar # imagen más} many {Mostrar # imágenes más} other {Mostrar # imágenes más}}"
  },
  "named": {
   "plays": "{n, plural, one {El iPod nombra solo unas pocas canciones a la vez, así que # reproducción fallida más no tiene nombre.} many {El iPod nombra solo unas pocas canciones a la vez, así que # reproducciones fallidas más no tienen nombre.} other {El iPod nombra solo unas pocas canciones a la vez, así que # reproducciones fallidas más no tienen nombre.}}",
   "albums": "{total, plural, one {El iPod nombró {n} de # álbum. Una reconstrucción lo repara.} many {El iPod nombró los {n} primeros de los # álbumes. Una reconstrucción los repara todos.} other {El iPod nombró los {n} primeros de los # álbumes. Una reconstrucción los repara todos.}}",
   "some": "{total, plural, one {El iPod nombró {n} de #. Solo nombra unos pocos a la vez. Arregla estos y expulsa el iPod. Tras su actualización de la biblioteca, vuelve a conectarlo para ver los siguientes.} many {El iPod nombró {n} de los #. Solo nombra unos pocos a la vez. Arregla estos y expulsa el iPod. Tras su actualización de la biblioteca, vuelve a conectarlo para ver los siguientes.} other {El iPod nombró {n} de los #. Solo nombra unos pocos a la vez. Arregla estos y expulsa el iPod. Tras su actualización de la biblioteca, vuelve a conectarlo para ver los siguientes.}}",
   "list": "{total, plural, one {La lista del iPod nombra {n} de #. Cuando arregles estos, la siguiente actualización de la biblioteca mostrará el resto.} many {La lista del iPod nombra {n} de los #. Cuando arregles estos, la siguiente actualización de la biblioteca mostrará el resto.} other {La lista del iPod nombra {n} de los #. Cuando arregles estos, la siguiente actualización de la biblioteca mostrará el resto.}}"
  },
  "groups": {
   "left_out": {
    "title": "Canciones fuera de la biblioteca",
    "text": "{n, plural, one {El iPod no puede leer sus etiquetas, así que no la muestra en Música. Se copió al iPod sin sincronizar.} many {El iPod no puede leer sus etiquetas, así que no las muestra en Música. Se copiaron al iPod sin sincronizar.} other {El iPod no puede leer sus etiquetas, así que no las muestra en Música. Se copiaron al iPod sin sincronizar.}}",
    "advice": "Pon una copia en buen estado en su lugar o borra el archivo. El iPod lo vuelve a leer en la siguiente actualización de la biblioteca."
   },
   "not_played": {
    "title": "Canciones que no sonaron",
    "text": "{n, plural, one {El iPod no pudo reproducirla por un error en el archivo.} many {El iPod no pudo reproducirlas por errores en los archivos.} other {El iPod no pudo reproducirlas por errores en los archivos.}}",
    "advice": {
     "mac": "{has, select, synced {Reproduce la canción en Música en este Mac. Si tampoco suena ahí, la canción en sí está dañada, así que sustitúyela en Música y sincroniza. Si suena, envía los registros del iPod.} sideloaded {Pon una copia en buen estado en su lugar o borra el archivo.} other {Reproduce una canción sincronizada en Música en este Mac. Si tampoco suena ahí, la canción en sí está dañada, así que sustitúyela en Música y sincroniza. Si suena, envía los registros del iPod. Sustituye un archivo añadido manualmente por una copia en buen estado o bórralo.}}",
     "windows": "{has, select, synced {Reproduce la canción en iTunes en este PC. Si tampoco suena ahí, la canción en sí está dañada, así que sustitúyela en iTunes y sincroniza. Si suena, envía los registros del iPod.} sideloaded {Pon una copia en buen estado en su lugar o borra el archivo.} other {Reproduce una canción sincronizada en iTunes en este PC. Si tampoco suena ahí, la canción en sí está dañada, así que sustitúyela en iTunes y sincroniza. Si suena, envía los registros del iPod. Sustituye un archivo añadido manualmente por una copia en buen estado o bórralo.}}",
     "linux": "{has, select, synced {Reproduce la canción en la app con la que sincronizas. Si tampoco suena ahí, la canción en sí está dañada, así que sustitúyela allí y sincroniza. Si suena, envía los registros del iPod.} sideloaded {Pon una copia en buen estado en su lugar o borra el archivo.} other {Reproduce una canción sincronizada en la app con la que sincronizas. Si tampoco suena ahí, la canción en sí está dañada, así que sustitúyela allí y sincroniza. Si suena, envía los registros del iPod. Sustituye un archivo añadido manualmente por una copia en buen estado o bórralo.}}"
    }
   },
   "froze": {
    "title": "Archivos en los que se bloqueó el iPod",
    "text": "{n, plural, one {El iPod se bloqueó o se reinició mientras leía las etiquetas de este archivo. Ahora deja el archivo fuera de la biblioteca hasta que cambie.} many {El iPod se bloqueó o se reinició mientras leía las etiquetas de estos archivos. Ahora los deja fuera de la biblioteca hasta que cambien.} other {El iPod se bloqueó o se reinició mientras leía las etiquetas de estos archivos. Ahora los deja fuera de la biblioteca hasta que cambien.}}",
    "advice": "Pon una copia en buen estado en su lugar o borra el archivo."
   },
   "noise": {
    "title": "Álbumes con portadas sincronizadas dañadas",
    "text": "{n, plural, one {Algunas de las portadas sincronizadas en el iPod para este álbum están dañadas. El iPod muestra otra copia en buen estado de una portada si la tiene y, si no, ninguna portada.} many {Algunas de las portadas sincronizadas en el iPod para estos álbumes están dañadas. El iPod muestra otra copia en buen estado de una portada si la tiene y, si no, ninguna portada.} other {Algunas de las portadas sincronizadas en el iPod para estos álbumes están dañadas. El iPod muestra otra copia en buen estado de una portada si la tiene y, si no, ninguna portada.}}",
    "advice": "Elige «Rehacer portadas sincronizadas» en el iPod y luego sincroniza. Esa sincronización vuelve a copiar todas las portadas y puede tardar un rato."
   },
   "cant_show": {
    "title": "Portadas que el iPod no puede mostrar",
    "text": "{n, plural, one {Esta canción añadida manualmente tiene su imagen en PNG o JPEG progresivo, y el iPod no puede mostrarlos.} many {Estas canciones añadidas manualmente tienen sus imágenes en PNG o JPEG progresivo, y el iPod no puede mostrarlos.} other {Estas canciones añadidas manualmente tienen sus imágenes en PNG o JPEG progresivo, y el iPod no puede mostrarlos.}}",
    "advice": "RockWheel puede hacer copias que el iPod sí muestra."
   },
   "pictures": {
    "title": "Imágenes que el iPod no puede leer",
    "text": "{n, plural, one {Esta imagen de una canción añadida manualmente está dañada o en un formato que el iPod no lee.} many {Estas imágenes de canciones añadidas manualmente están dañadas o en un formato que el iPod no lee.} other {Estas imágenes de canciones añadidas manualmente están dañadas o en un formato que el iPod no lee.}}",
    "advice": "Abre la imagen en un editor de imágenes y vuelve a guardarla como JPEG."
   }
  },
  "unplugged": "{n, plural, one {El iPod se desconectó una vez sin expulsarlo después de que el ordenador escribiera en él. Expúlsalo antes de desconectarlo, porque un archivo que aún se está escribiendo puede dañarse.} many {El iPod se desconectó # veces sin expulsarlo después de que el ordenador escribiera en él. Expúlsalo antes de desconectarlo, porque un archivo que aún se está escribiendo puede dañarse.} other {El iPod se desconectó # veces sin expulsarlo después de que el ordenador escribiera en él. Expúlsalo antes de desconectarlo, porque un archivo que aún se está escribiendo puede dañarse.}}",
  "limits": "Esta lista solo tiene lo que el iPod notó. Un MP3 sigue sonando más allá de una parte dañada, y el iPod encuentra otras canciones dañadas solo cuando las reproduce."
 },
 "lastfm": {
  "send": "Enviar mis reproducciones a Last.fm",
  "text": {
   "mac": "Al conectar un iPod con RockWheel, las canciones que ha reproducido van a tu cuenta de Last.fm. Mientras esté activado, RockWheel muestra un icono en la barra de menús.",
   "windows": "Al conectar un iPod con RockWheel, las canciones que ha reproducido van a tu cuenta de Last.fm. Mientras esté activado, RockWheel muestra un icono en el área de notificación."
  },
  "signingIn": "Permite RockWheel en la página de Last.fm en tu navegador y luego vuelve aquí.",
  "openPage": "Volver a abrir la página",
  "cancel": "Cancelar",
  "signInFailed": "No se pudo iniciar sesión: {error}",
  "failed": "No se pudo enviar: {error}",
  "loginFailed": "No se pudo cambiar el inicio al iniciar sesión: {error}",
  "moveFirst": "Primero mueve RockWheel a la carpeta Aplicaciones: el ayudante de Last.fm se abre al iniciar sesión desde donde esté RockWheel.",
  "move": "Mover a Aplicaciones",
  "moveFailed": "No se pudo mover RockWheel: {error}",
  "moveDenied": "macOS no ha dejado que RockWheel cambie la copia de la carpeta Aplicaciones. Arrastra RockWheel allí tú mismo, o permítelo en Ajustes del Sistema › Privacidad y seguridad › Gestión de apps, y vuelve a intentarlo.",
  "moveNotYours": "La copia de RockWheel de la carpeta Aplicaciones es de otro usuario o de macOS, así que esta no puede sustituirla. Arrastra RockWheel allí tú mismo: el Finder te pedirá la contraseña.",
  "logKept": "No se pudo vaciar el registro del iPod, así que sus reproducciones se comprobarán de nuevo la próxima vez; ninguna se envía dos veces.",
  "signedIn": "Sesión iniciada como {name}",
  "signOut": "Cerrar sesión en Last.fm",
  "atLogin": "Abrir al iniciar sesión",
  "notify": "Avisarme después de cada envío",
  "notifyOff": "Las notificaciones de RockWheel Last.fm están desactivadas en Ajustes del Sistema",
  "notifyOffOld": "Las notificaciones de RockWheel Last.fm están desactivadas en Preferencias del Sistema",
  "notifyOpen": "Abrir ajustes de notificaciones",
  "notifyOpenOld": "Abrir preferencias de notificaciones",
  "stopped": "El envío está detenido: no se envía nada hasta que lo inicies aquí o vuelvas a iniciar sesión.",
  "start": "Iniciar",
  "signInAgain": "Volver a iniciar sesión",
  "waitingPlays": "{n, plural, one {# reproducción espera al próximo envío.} many {# de reproducciones esperan al próximo envío.} other {# reproducciones esperan al próximo envío.}}",
  "tooOld": "{n, plural, one {# reproducción tenía más de dos semanas, y Last.fm no la acepta.} many {# de reproducciones tenían más de dos semanas, y Last.fm no las acepta.} other {# reproducciones tenían más de dos semanas, y Last.fm no las acepta.}}",
  "ahead": "{n, plural, one {# reproducción tiene fecha más de un día por delante del reloj de este ordenador: seguramente el reloj del iPod estaba mal.} many {# de reproducciones tienen fecha más de un día por delante del reloj de este ordenador: seguramente el reloj del iPod estaba mal.} other {# reproducciones tienen fecha más de un día por delante del reloj de este ordenador: seguramente el reloj del iPod estaba mal.}}",
  "review": "Revisar…",
  "aheadSheet": {
   "head": "Reproducciones con fecha futura",
   "text": "El reloj de este ordenador marca {now} ({zone}). El iPod registró estas reproducciones más de un día después, así que Last.fm no las aceptaría: esperan en el registro del iPod.",
   "logged": "Registrada",
   "song": "Canción",
   "setAside": "Apartarlas",
   "keep": "Seguir esperando",
   "note": "Las apartadas no se envían, y queda una copia en este ordenador. Después, pon en hora el reloj del iPod.",
   "needsIpod": "Conecta el iPod para apartarlas."
  },
  "agent": {
   "waiting": "Esperando un iPod",
   "sending": "Enviando reproducciones a Last.fm…",
   "sent": "{n, plural, one {Enviada # reproducción, {when}} many {Enviadas # de reproducciones, {when}} other {Enviadas # reproducciones, {when}}}",
   "nothing": "Nada nuevo que enviar, {when}",
   "allSent": "No hay reproducciones nuevas: ya se envió todo (comprobado {when})",
   "when": "{day, select, today {hoy a las {time}} yesterday {ayer a las {time}} other {el {date} a las {time}}}",
   "notSignedIn": "Inicia sesión en Last.fm desde RockWheel",
   "signInAgain": "Last.fm pide que vuelvas a iniciar sesión",
   "network": "No se pudo conectar con Last.fm: se volverá a intentar",
   "dailyLimit": "Se alcanzó el límite diario de Last.fm: el resto, mañana",
   "noApi": "Esta versión no puede enviar a Last.fm",
   "failed": "No se pudo enviar: consulta RockWheel",
   "sendNow": "Enviar ahora",
   "open": "Abrir RockWheel…",
   "atLogin": "Abrir al iniciar sesión",
   "quit": "Salir",
   "notifySent": "{n, plural, one {Se envió # reproducción a Last.fm} many {Se enviaron # de reproducciones a Last.fm} other {Se enviaron # reproducciones a Last.fm}}",
   "notifySignIn": "Last.fm pide que vuelvas a iniciar sesión: abre RockWheel",
   "notifyAllSent": "No hay reproducciones nuevas: ya se envió todo a Last.fm",
   "busy": "RockWheel está ocupado con el iPod: vuelve a intentarlo en un minuto",
   "noIpod": "No hay ningún iPod con RockWheel conectado",
   "unreadable": "No se pudo leer el registro del iPod: vuelve a intentarlo en un momento",
   "notAllowed": "macOS no deja que RockWheel Last.fm lea el iPod: permítelo en Ajustes del Sistema › Privacidad y seguridad › Archivos y carpetas › RockWheel Last.fm › Volúmenes extraíbles",
   "notAllowedOld": "macOS no deja que RockWheel Last.fm lea el iPod: permítelo en Preferencias del Sistema › Seguridad y privacidad › Privacidad › Archivos y carpetas › RockWheel Last.fm › Volúmenes extraíbles"
  }
 },
 "listenbrainz": {
  "send": "Enviar mis reproducciones a ListenBrainz",
  "text": {
   "mac": "Al conectar un iPod con RockWheel, las canciones que ha reproducido van a tu cuenta de ListenBrainz. Mientras esté activado, RockWheel muestra un icono en la barra de menús.",
   "windows": "Al conectar un iPod con RockWheel, las canciones que ha reproducido van a tu cuenta de ListenBrainz. Mientras esté activado, RockWheel muestra un icono en el área de notificación.",
   "linux": "Envía las canciones que reprodujo tu iPod con RockWheel a ListenBrainz o importa tu historial."
  },
  "tokenLabel": "Token de usuario",
  "tokenHelp": "Copia tu token de usuario desde los ajustes de ListenBrainz.",
  "openSettings": "Abrir ajustes de ListenBrainz",
  "showToken": "Mostrar",
  "hideToken": "Ocultar",
  "serverLabel": "URL del servidor (opcional)",
  "save": "Iniciar sesión",
  "saving": "Comprobando…",
  "cancel": "Cancelar",
  "tokenRequired": "Introduce tu token de usuario de ListenBrainz.",
  "serverInvalid": "Introduce una URL que empiece por https:// o http://, o déjala en blanco.",
  "signInFailed": "No se pudo iniciar sesión: {error}",
  "failed": "No se pudo enviar: {error}",
  "signedIn": "Sesión iniciada como {name}",
  "signedInAt": "Sesión iniciada como {name} ({by})",
  "signOut": "Cerrar sesión en ListenBrainz",
  "sendNow": "Enviar ahora",
  "sending": "Enviando reproducciones a ListenBrainz…",
  "importButton": "Importar historial al iPod",
  "importing": "Importando escuchas…",
  "importingCount": "Importando escuchas… {n}",
  "imported": "Se importaron {n} escuchas ({total} pistas) al iPod. Expúlsalo para actualizar el historial.",
  "importedEmpty": "No se encontraron escuchas desde el año 2000 en esta cuenta.",
  "importFailed": "No se pudo importar el historial: {error}",
  "needsIpod": "Conecta un iPod con RockWheel para enviar o importar escuchas."
 },
 "appUpdate": {
  "available": "Ya está la app RockWheel {version}",
  "button": "Actualizar",
  "downloading": "Descargando la actualización… {pct} %",
  "installing": "Instalando la actualización…",
  "failed": "La actualización no se ha instalado. RockWheel sigue como estaba.",
  "busy": "Termina lo que está en marcha y luego pulsa Actualizar.",
  "moveFirst": "Primero mueve RockWheel a la carpeta Aplicaciones: desde donde está ahora no puede actualizarse."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Versión de la app {version}",
  "line": "{version} · {system}",
  "licence": "Software libre: puedes compartirlo y modificarlo bajo la Licencia Pública General de GNU, versión 3 o posterior. Su código fuente está bajo la GPL versión 2 o posterior; la app se compila con la biblioteca de ventanas de Tauri, que está bajo la Licencia Apache 2.0, así que la app en su conjunto está bajo la versión 3 o posterior.",
  "network": "Al abrirse, pregunta a GitHub cuál es la versión más reciente de RockWheel y la versión más nueva de esta app. Solo descarga los archivos de esa versión, y una versión nueva de la app cuando eliges Actualizar. RockWheel no envía por sí mismo nada sobre ti, este ordenador o tu iPod. Cuando eliges «Enviar registros», guarda los registros del iPod en un zip en Descargas y abre un correo o una issue de GitHub con tu nota, el modelo del iPod, las versiones de RockWheel del iPod y de esta app, y el sistema operativo de este ordenador. El envío lo haces tú. Con «Enviar mis reproducciones a Last.fm» activado, las canciones que ha reproducido tu iPod van a tu cuenta de Last.fm.",
  "close": "Cerrar"
 },
 "system": {
  "prompt_check": "RockWheel quiere leer el disco de tu iPod para ver qué firmware arranca.",
  "prompt_install": "RockWheel quiere comprobar el disco de tu iPod y prepararlo para arrancar RockWheel.",
  "prompt_prepare": "RockWheel quiere preparar el disco de tu iPod para arrancar RockWheel.",
  "prompt_convert": "RockWheel quiere borrar el disco de tu iPod, formatearlo para Windows y prepararlo para arrancar RockWheel.",
  "prompt_admin_read": "RockWheel quiere leer directamente el disco de tu iPod.",
  "prompt_admin_prepare": "RockWheel quiere preparar el disco de tu iPod para arrancar RockWheel.",
  "prompt_admin_convert": "RockWheel quiere borrar el disco de tu iPod y formatearlo para Windows.",
  "picker_title": "Elige una carpeta de una versión de RockWheel, o una carpeta de compilación con rockbox.zip",
  "aside_title": "¿Cambiar el nombre de la carpeta .rockbox?",
  "aside_text": "La carpeta .rockbox de este iPod no es de RockWheel. Se le cambiará el nombre a .rockbox-old- seguido de la fecha de hoy y se quedará en el iPod. Sus ajustes y su base de datos no pasarán a RockWheel.",
  "aside_rename": "Cambiar nombre e instalar",
  "aside_cancel": "Cancelar",
  "plist_apple_events": "RockWheel lee tus carpetas de listas en Música para mostrarlas en tu iPod.",
  "plist_removable_volumes": "RockWheel lee qué versión de su firmware hay en tu iPod.",
  "menu_about": "Acerca de RockWheel",
  "menu_services": "Servicios",
  "menu_hide": "Ocultar RockWheel",
  "menu_hide_others": "Ocultar otros",
  "menu_show_all": "Mostrar todo",
  "menu_quit": "Salir de RockWheel",
  "menu_file": "Archivo",
  "menu_close_window": "Cerrar ventana",
  "menu_edit": "Edición",
  "menu_undo": "Deshacer",
  "menu_redo": "Rehacer",
  "menu_cut": "Cortar",
  "menu_copy": "Copiar",
  "menu_paste": "Pegar",
  "menu_select_all": "Seleccionar todo",
  "menu_view": "Visualización",
  "menu_fullscreen": "Entrar en pantalla completa",
  "menu_window": "Ventana",
  "menu_minimize": "Minimizar",
  "menu_zoom": "Zoom",
  "menu_help": "Ayuda",
  "menu_send_logs": "Enviar registros del iPod…",
  "prompt_remove": "RockWheel quiere quitar su cargador de arranque del disco de tu iPod."
 },
 "eject": {
  "button": "Expulsar iPod",
  "label": "Expulsar el iPod",
  "ejecting": {
   "mac": "Expulsando…",
   "windows": "Quitando de forma segura…"
  },
  "head": {
   "mac": "El iPod se ha expulsado",
   "windows": "El iPod se ha quitado de forma segura"
  },
  "text": "Ya puedes desconectarlo. RockWheel actualiza su biblioteca al arrancar, mientras avanza la barra de progreso.",
  "textPlain": "Ya puedes desconectarlo.",
  "busy": {
   "mac": "{pid, select, none {{by} está usando el iPod, así que no se ha expulsado. Ciérralo, o espera un momento, y vuelve a intentarlo.} other {{by} (PID {pid}) está usando el iPod, así que no se ha expulsado. Ciérralo, o espera un momento, y vuelve a intentarlo.}}",
   "windows": "{pid, select, none {{by} está usando el iPod, así que no se ha quitado de forma segura. Ciérralo, o espera un momento, y vuelve a intentarlo.} other {{by} (PID {pid}) está usando el iPod, así que no se ha quitado de forma segura. Ciérralo, o espera un momento, y vuelve a intentarlo.}}"
  },
  "busyUnknown": {
   "mac": "Algo está usando el iPod, así que no se ha expulsado. Cierra cualquier ventana abierta en él, espera un momento y vuelve a intentarlo.",
   "windows": "Algo está usando el iPod, así que no se ha quitado de forma segura. Cierra cualquier ventana abierta en él, espera un momento y vuelve a intentarlo."
  },
  "failed": {
   "mac": "No se ha podido expulsar el iPod: {error}",
   "windows": "No se ha podido quitar el iPod de forma segura: {error}"
  }
 },
 "digitGroup": "1234 12.345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel necesita el formato de Windows (FAT32). Cambiar a él borra todo el iPod; cuando RockWheel esté instalado, una sincronización con iTunes te devuelve la música.",
  "linux": "RockWheel necesita el formato de Windows (FAT32). Cambiar a él borra todo el iPod; cuando RockWheel esté instalado, una sincronización con el Finder en un Mac o con iTunes en un PC te devuelve la música."
 },
 "misplacedHead": "El volumen de música de este iPod no está donde lo necesita el iPod classic",
 "misplacedText": "RockWheel solo arranca desde el lugar donde Apple pone el volumen. Formatearlo de nuevo ahí borra todo el iPod.",
 "diskModeHead": "Arranca primero el iPod en el modo disco de Apple",
 "diskModeText": "Apaga el iPod (mantén pulsado Play). Enciéndelo y mantén pulsados enseguida el botón central y Play hasta que aparezca la pantalla del modo disco. Después conéctalo.",
 "unfinishedHead": "El cambio del iPod al formato de Windows no terminó",
 "unfinishedText": "RockWheel puede hacerlo de nuevo; borra el iPod. No lo formatees en Windows.",
 "versionAsk": {
  "head": "RockWheel no ha podido leer qué software de Apple tiene este iPod",
  "text": "En el iPod, abre Ajustes › Información. La línea Versión debe decir {needs}.",
  "yes": "Dice {needs}"
 },
 "bootloaderReplace": "El cargador de arranque de RockWheel sustituye al de Rockbox: arranca en silencio, y Hold arranca el software de Apple.",
 "bootloaderReplaceLater": "El cargador de arranque de Rockbox, si el iPod lo tiene, se queda hasta que elijas Reinstalar el cargador de arranque… una vez copiados los archivos. El de RockWheel arranca en silencio, y Hold arranca el software de Apple.",
 "reinstall": {
  "button": "Reinstalar el cargador de arranque…"
 },
 "remove": {
  "button": "Eliminar RockWheel…",
  "head": "¿Eliminar RockWheel de este iPod?",
  "text": {
   "mac": "El iPod volverá a arrancar el software de Apple. Tu música se queda. La carpeta de RockWheel también: bórrala en el Finder si quieres.",
   "windows": "El iPod volverá a arrancar el software de Apple. Tu música se queda. La carpeta de RockWheel también: bórrala en el Explorador de archivos si quieres.",
   "linux": "El iPod volverá a arrancar el software de Apple. Tu música se queda. La carpeta de RockWheel también: bórrala en tu gestor de archivos si quieres."
  },
  "go": "Eliminar",
  "done": "RockWheel se ha eliminado",
  "doneText": "A partir de ahora el iPod arranca el software de Apple. Tu música sigue en él."
 },
 "dfu": {
  "head": "Pon el iPod en su modo de actualización",
  "why": "El cargador de arranque de RockWheel va a la memoria propia del iPod, junto al software de Apple.",
  "whyRemove": "El cargador de arranque de RockWheel sale de la memoria propia del iPod, y el software de Apple arranca como antes.",
  "steps": [
   "Mantén el iPod conectado.",
   "Activa el interruptor Hold y desactívalo.",
   "Mantén pulsados Menu y el botón central. Tras unos 6 segundos el iPod se reinicia.",
   "Sigue pulsando unos 8 segundos más, hasta que la pantalla se quede negra. Después suelta."
  ],
  "waiting": "Esperando al iPod en modo de actualización…",
  "release": "Suelta los botones.",
  "sending": "Enviando el cargador de arranque de RockWheel",
  "sendingRemove": "Quitando el cargador de arranque de RockWheel",
  "listen": "Oirás un pitido agudo y corto, luego dos pitidos, grave y agudo, y el iPod se reiniciará.",
  "restarting": "El iPod se está reiniciando",
  "done": "El cargador de arranque de RockWheel está instalado",
  "linuxAsk": "El sistema te pide la contraseña una vez, para que RockWheel pueda usar el modo de actualización del iPod hasta que este ordenador se reinicie.",
  "refused": "El iPod no ha aceptado el cargador de arranque y arranca como antes. ¿Has oído un tono grave, o dos?",
  "oneTone": "Un tono",
  "twoTones": "Dos tonos",
  "refusedOne": "No se ha cambiado nada. Mantén pulsados Menu y el botón central hasta que el iPod se reinicie y vuelve a intentarlo.",
  "refusedTwo": "No hay espacio para él en la memoria del iPod. Envía los registros; no se ha cambiado nada.",
  "outcomes": {
   "taken_over": {
    "mac": "Tu Mac se ha hecho con el iPod primero. Un momento después de que un iPod entre en modo de actualización, macOS le carga la recuperación de Apple, y RockWheel ya no puede usarlo. No se ha cambiado nada. Mantén pulsados Menu y el botón central hasta que el iPod se reinicie y vuelve a intentarlo.",
    "windows": "Tu PC se ha hecho con el iPod primero. Un momento después de que un iPod entre en modo de actualización, Windows le carga la recuperación de Apple, y RockWheel ya no puede usarlo. No se ha cambiado nada. Mantén pulsados Menu y el botón central hasta que el iPod se reinicie y vuelve a intentarlo."
   },
   "not_sent": "El cargador de arranque no ha llegado al iPod. No se ha cambiado nada. Mantén pulsados Menu y el botón central hasta que el iPod se reinicie y vuelve a intentarlo.",
   "damaged": "Puede que la memoria de arranque del iPod esté dañada. Restáuralo en el Finder o en iTunes: eso lo borra. Tu música vuelve con una sincronización.",
   "no_return": "El iPod no ha vuelto. Si su pantalla muestra RockWheel, el cargador de arranque está instalado: elige Sincronizar en él, o pon Ajustes › Conexiones › USB en Sincronizar.",
   "no_device": "El iPod no ha aparecido en modo de actualización. Vuelve a hacer los pasos.",
   "driver_missing": "Windows no tiene controlador para el modo de actualización del iPod. Instala iTunes desde la web de Apple y vuelve a intentarlo.",
   "permission": "RockWheel no ha tenido permiso para usar el modo de actualización del iPod.",
   "several_devices": "Hay más de un dispositivo en modo de actualización. Deja conectado solo este iPod y vuelve a intentarlo.",
   "other_ipod": "Había otro iPod conectado, así que no se ha enviado nada. Deja conectado solo este iPod y vuelve a intentarlo.",
   "wrong_image": "El cargador de arranque de estos archivos no es uno de los que envía este RockWheel. No se ha cambiado nada."
  }
 }
});
