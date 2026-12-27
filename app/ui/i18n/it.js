// RockWheel's window in it: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("it", {
 "checkButton": "Controlla iPod",
 "checking": "Controllo in corso…",
 "fromFolder": "Installa da una cartella…",
 "footChecks": "Cerca nuove versioni all’apertura",
 "about": "Informazioni",
 "sendLogs": "Invia i registri…",
 "showIn": {
  "mac": "Mostra nel Finder",
  "windows": "Mostra in Esplora file",
  "linux": "Mostra nella cartella"
 },
 "download": "Download di {mb} MB",
 "searching": "Ricerca dell’iPod…",
 "connectHead": "Collega il tuo iPod",
 "connectText": {
  "mac": "Collegalo con il suo cavo. Con il firmware originale dovrebbe comparire nel Finder; se non compare, attiva prima il suo utilizzo come disco nel Finder.",
  "windows": "Collegalo con il suo cavo. Con il firmware originale dovrebbe comparire in Esplora file; se non compare, attiva prima «Abilita utilizzo come disco» per l’iPod in iTunes.",
  "linux": "Collegalo con il suo cavo. Con il firmware originale dovrebbe comparire nel gestore dei file; se non compare, attiva prima l’uso come disco nel Finder di un Mac o in iTunes su un PC."
 },
 "moreHead": "È collegato più di un iPod",
 "moreText": "{n, plural, one {È collegato # iPod. Lascia collegato solo quello su cui installare.} many {Sono collegati # di iPod. Lascia collegato solo quello su cui installare.} other {Sono collegati # iPod. Lascia collegato solo quello su cui installare.}}",
 "macHead": {
  "mac": "Questo iPod è formattato per Mac",
  "windows": "Questo iPod non è formattato per Windows"
 },
 "macText": {
  "mac": "RockWheel ha bisogno del formato Windows (FAT32). Il cambio cancella tutto sull’iPod; quando RockWheel sarà installato, una sincronizzazione con il Finder riporterà la tua musica.",
  "windows": "RockWheel richiede il formato Windows (FAT32). Ripristina l’iPod in iTunes su questo PC: così viene formattato in FAT32 e inizializzato. Sincronizzalo prima, poi installa RockWheel.",
  "linux": "RockWheel ha bisogno del formato Windows (FAT32), e su Linux quest’app non può ancora cambiare il formato. Ripristina l’iPod in iTunes su un PC Windows (lo formatta in FAT32 e lo inizializza), oppure cambialo con RockWheel su un Mac. Poi installa RockWheel."
 },
 "eraseHint": "Non viene cancellato nulla finché non digiti ERASE nella schermata successiva.",
 "erase": {
  "head": "Inizializzare questo iPod per RockWheel?",
  "text": "{name, select, none {Passare l’iPod al formato Windows (FAT32) cancella tutto ciò che contiene: musica, foto, podcast e tutti i file che vi conservi.} other {Passare «{name}» al formato Windows (FAT32) cancella tutto ciò che contiene: musica, foto, podcast e tutti i file che vi conservi.}}",
  "steps": {
   "mac": [
    "Prima sincronizzalo con il Finder: solo così ascolti e valutazioni dall’ultima sincronizzazione arrivano sul tuo Mac.",
    "Quando RockWheel è installato, sincronizzalo di nuovo: la tua musica torna dal Mac. Foto e file che sono solo sull’iPod no."
   ],
   "windows": [
    "Sincronizzalo prima con iTunes: riproduzioni e valutazioni dall’ultima sincronizzazione arrivano al PC solo così.",
    "Quando RockWheel è installato, sincronizzalo di nuovo: la tua musica torna dal PC. Foto e file che sono solo sull’iPod no."
   ],
   "linux": [
    "Sincronizzalo prima con il Finder o iTunes, sul computer con cui si sincronizza: riproduzioni e valutazioni dall’ultima sincronizzazione arrivano a quel computer solo così.",
    "Quando RockWheel è installato, sincronizzalo di nuovo lì: la tua musica torna. Foto e file che sono solo sull’iPod no."
   ]
  },
  "stays": "{model, select, photo {Il software di Apple resta sull’iPod photo, accanto a RockWheel.} classic {Il software di Apple resta sull’iPod classic, accanto a RockWheel.} other {Il software di Apple resta sull’iPod Video, accanto a RockWheel.}}",
  "label": "Digita ERASE per confermare",
  "note": {
   "mac": "macOS chiede la password prima che venga cancellato qualsiasi cosa. Tieni collegato l’iPod finché RockWheel non dice che ha finito.",
   "windows": "Windows chiede il permesso prima che venga cancellato qualsiasi cosa. Tieni collegato l’iPod finché RockWheel non dice che ha finito.",
   "linux": "Il sistema chiede la password prima che venga cancellato qualsiasi cosa. Tieni collegato l’iPod finché RockWheel non dice che ha finito."
  },
  "cancel": "Annulla",
  "button": "Inizializza e installa"
 },
 "noVolumeHead": "Il volume musicale dell’iPod non c’è",
 "noVolumeText": {
  "mac": "Il Mac vede l’iPod, ma non ha montato il suo volume musicale. Attendi un momento, oppure scollegalo e ricollegalo. Se ancora non compare, per esempio dopo un’inizializzazione non finita, ripristina l’iPod nel Finder: selezionalo e fai clic su Ripristina iPod.",
  "windows": "Windows vede l’iPod, ma non gli ha assegnato una lettera di unità. Forse è formattato per Mac: «Controlla iPod» te lo dirà.",
  "linux": "Linux vede l’iPod ma non ha montato il suo volume di musica. Apri l’iPod nel gestore dei file, oppure scollegalo e ricollegalo."
 },
 "cantReadText": {
  "mac": "RockWheel non ha il permesso di leggere l’iPod. Consentilo in Impostazioni di Sistema › Privacy e sicurezza › File e cartelle › Volumi rimovibili.",
  "windows": "RockWheel non è riuscito a leggere l’unità dell’iPod.",
  "linux": "RockWheel non è riuscito a leggere l’unità dell’iPod."
 },
 "classicRemountText": {
  "mac": "Il volume di musica dell’iPod è montato in modo che RockWheel non possa usarlo. RockWheel lo rimonta quando inizi.",
  "windows": "Il volume di musica dell’iPod è montato in modo che RockWheel non possa usarlo. RockWheel lo rimonta quando inizi.",
  "linux": "Il volume di musica dell’iPod è montato in modo che RockWheel non possa usarlo. RockWheel lo rimonta quando inizi; Linux potrebbe chiederti la password."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} liberi}}",
 "gb": "{n} GB",
 "noDevice": "Nessun iPod",
 "onYourIpod": "Sul tuo iPod",
 "latest": "Più recente",
 "available": "Disponibile",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Solo firmware originale",
 "kindDev": "Versione di sviluppo",
 "kindUnfinished": "Aggiornamento non completato",
 "kindOther": "Firmware per un altro lettore ({target})",
 "noRockWheel": "Nessuno",
 "versionUnknown": "Sconosciuta",
 "latestUnknown": "—",
 "latestOffline": "Impossibile controllare",
 "latestChecking": "Controllo in corso…",
 "noRelease": {
  "offline": "Questo computer è offline, quindi RockWheel non può essere scaricato. Controlla la connessione a Internet e riprova.",
  "unreachable": "Impossibile raggiungere GitHub, quindi RockWheel non può essere scaricato. Controlla la connessione a Internet e riprova.",
  "answered": "GitHub ha risposto con un errore (HTTP {status}), quindi RockWheel non può essere scaricato. Riprova più tardi."
 },
 "offers": {
  "install": "Puoi installare RockWheel {to}. La tua musica resta sull’iPod, e anche il firmware originale.",
  "rockbox": "Rockbox. Le sue impostazioni verrebbero conservate in una cartella chiamata .rockbox-old.",
  "update": "Aggiornamento {from} → {to} disponibile. Le tue impostazioni, la libreria e i conteggi di riproduzione restano come sono.",
  "up_to_date": "L’iPod ha la versione più recente, {version}.",
  "newer": "{version} è più recente dell’ultima versione pubblicata, {latest}.",
  "development_build": "Una versione di sviluppo: non le viene proposta nessuna versione da sola.",
  "unknown_version": "RockWheel, ma la sua versione non è leggibile.",
  "no_release": "",
  "not_supported": "Questo iPod non è supportato: RockWheel funziona sull’iPod Video (5ª e 5,5ª generazione) e sull’iPod photo.",
  "no_build": "La versione più recente, {version}, non ha RockWheel per questo iPod.",
  "finish": "L’aggiornamento a {to} non è stato completato. Fino ad allora l’iPod avvia la versione precedente."
 },
 "go": {
  "install": "Installa RockWheel {to}",
  "update": "Aggiorna a {to}",
  "reinstall": "Reinstalla {version}",
  "finish": "Completa l’aggiornamento a {to}",
  "erase": "Inizializza e installa RockWheel…",
  "remount": "Rimonta e continua"
 },
 "passwordNote": {
  "mac": "macOS ti chiede la password per leggere il disco dell’iPod. «Controlla iPod» non scrive nulla.",
  "windows": "Windows ti chiede il permesso per leggere il disco dell’iPod. «Controlla iPod» non scrive nulla.",
  "linux": "Il sistema chiede la tua password per aprire il disco dell’iPod. «Controlla iPod» non scrive nulla."
 },
 "goNote": {
  "mac": "macOS ti chiede la password una volta, per controllare il disco dell’iPod.",
  "windows": "Windows ti chiede il permesso una volta, per controllare il disco dell’iPod.",
  "linux": "Il sistema chiede la tua password per aprire il disco dell’iPod."
 },
 "cancelledNote": {
  "mac": "Annullato. Non è stato modificato nulla.",
  "windows": "Annullato. Non è stato modificato nulla.",
  "linux": "Annullato. Non è stato modificato nulla. Se non hai ancora impostato una password per questo account, come su uno Steam Deck nuovo, apri Konsole e digita passwd."
 },
 "resultHead": "Risultati del controllo",
 "resultRaw": "Il rapporto completo",
 "cancelled": {
  "mac": "Il controllo è stato annullato. Non è stato letto nulla.",
  "windows": "Il controllo è stato annullato. Non è stato letto nulla.",
  "linux": "Il controllo è stato annullato. Non è stato letto nulla. Se non hai ancora impostato una password per questo account, come su uno Steam Deck nuovo, apri Konsole e digita passwd."
 },
 "failed": "Il controllo non è riuscito: {error}",
 "rows": {
  "model": "Modello",
  "format": "Formato",
  "bootloader": "Bootloader",
  "partition": "Partizione del firmware",
  "sector": "Dimensione del settore",
  "osos": "Immagine principale del firmware",
  "next": "Immagine successiva",
  "gap": "Spazio dopo il bootloader",
  "maxBoot": "Bootloader più grande al suo posto",
  "method": "Letto tramite",
  "patcherError": "ipodpatcher",
  "directError": "Lettura diretta",
  "refused": "Rifiutato"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Un altro iPod (modello {number})",
 "formatWin": "Windows (FAT32), «winpod»",
 "formatMac": "Mac (HFS+), «macpod»",
 "bootloaderYes": "{name, select, none {Installato, {n, plural, one {# byte} many {# di byte} other {# byte}}} other {Installato, {n, plural, one {# byte} many {# di byte} other {# byte}} ({name})}}",
 "bootloaderNo": "Non installato",
 "bootloaderUnknown": "Sconosciuto: il disco non è leggibile",
 "bytes": "{n, plural, one {# byte} many {# di byte} other {# byte}}",
 "osos": "a {offset}, lungo {length}, bootloader a +{entry}",
 "methods": {
  "authopen": "authopen di macOS",
  "direct": "una lettura diretta",
  "helper": "l’assistente",
  "classic": "i file dell’iPod stesso"
 },
 "run": {
  "headUpdate": "Aggiornamento a {version}",
  "headFinish": "Completamento dell’aggiornamento a {version}",
  "headFolder": "Installazione da una cartella",
  "sub": "Tieni l’iPod collegato.",
  "files": {
   "now": "Download di {version}",
   "nowFolder": "Controllo dei file",
   "done": "Scaricato e controllato",
   "doneFolder": "File controllati"
  },
  "ipod": {
   "now": "Controllo dell’iPod",
   "nowNote": {
    "mac": "macOS ti chiede la password",
    "windows": "Windows ti chiede il permesso",
    "linux": "Il sistema chiede la tua password"
   },
   "done": "iPod controllato",
   "doneNote": "{model, select, photo {iPod photo, pronto per l’aggiornamento} classic {iPod classic, pronto per l’aggiornamento} other {iPod Video, pronto per l’aggiornamento}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, pronto per RockWheel} classic {iPod classic, pronto per RockWheel} other {iPod Video, pronto per RockWheel}}"
  },
  "erase": {
   "now": "Inizializzazione dell’iPod e formattazione per Windows",
   "nowNote": "Non scollegare l’iPod",
   "done": "Inizializzato e formattato per Windows",
   "checked": "{model, select, photo {iPod photo, formattato per Mac} classic {iPod classic, pronto per la formattazione} other {iPod Video, formattato per Mac}}"
  },
  "prepare": {
   "now": "Preparazione dell’iPod per avviare RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows ti chiede di nuovo il permesso"
   },
   "done": "iPod pronto ad avviare RockWheel",
   "doneNote": "Resta anche il firmware proprio dell’iPod"
  },
  "copy": "Copia di RockWheel {version}",
  "check": "Controllo della copia",
  "eject": {
   "mac": "Espulsione",
   "windows": "Rimozione sicura"
  },
  "filesOf": "{total, plural, one {{done} di # file} many {{done} di # di file} other {{done} di # file}}",
  "mbOf": "{done} di {total} MB",
  "stop": "Interrompi",
  "stopping": "Interruzione dopo questo file…"
 },
 "done": {
  "head": "RockWheel {version} è sul tuo iPod",
  "ejected": {
   "mac": "L’iPod è stato espulso.",
   "windows": "L’iPod è stato rimosso in sicurezza."
  },
  "next": "Scollega l’iPod. Si riavvierà da solo con {version}.",
  "firstSteps": {
   "mac": [
    "Scollega l’iPod. Se non si riavvia da solo, tieni premuti Menu e il tasto centrale finché non si riavvia.",
    "Ricollegalo. Compare nel Finder come iPod: sincronizza la tua musica da lì. Non scegliere Ripristina nel Finder: inizializza l’iPod e rimuove RockWheel.",
    "Scollegalo. La libreria viene caricata mentre scorre la barra di avanzamento."
   ],
   "windows": [
    "Scollega l’iPod. Se non si riavvia da solo, tieni premuti Menu e il tasto centrale finché non si riavvia.",
    "Ricollegalo. Compare in iTunes come iPod: sincronizza la tua musica da lì. Non scegliere Ripristina in iTunes: inizializza l’iPod e rimuove RockWheel.",
    "Scollegalo. La libreria viene caricata mentre scorre la barra di avanzamento."
   ],
   "linux": [
    "Scollega l’iPod. Se non si riavvia da solo, tieni premuti Menu e il tasto centrale finché non si riavvia.",
    "Ricollegalo. Sincronizza la tua musica con il Finder di un Mac o iTunes su un PC, oppure copiaci dei brani dal gestore dei file: l’iPod li aggiunge alla sua libreria. Non ripristinarlo: inizializza l’iPod e rimuove RockWheel.",
    "Scollegalo. La libreria viene caricata mentre scorre la barra di avanzamento."
   ]
  },
  "convertedStep": "Ricollegalo. Compare nel Finder come iPod: sincronizzalo lì e la tua musica torna dal Mac. Non scegliere Ripristina nel Finder: inizializza l’iPod e rimuove RockWheel.",
  "firstNote": "{model, select, photo {Per avviare invece il firmware originale, attiva l’interruttore Hold durante l’avvio.} classic {Per avviare invece il software di Apple, attiva l’interruttore Hold durante l’avvio.} other {Per avviare invece il firmware originale, ad esempio per i video, attiva l’interruttore Hold durante l’avvio.}}",
  "rewritten": "{n, plural, one {# file è stato scritto due volte: la prima copia non si rileggeva uguale.} many {# di file sono stati scritti due volte: la prima copia non si rileggeva uguale.} other {# file sono stati scritti due volte: la prima copia non si rileggeva uguale.}}",
  "gamesMissing": "Questi file non contengono i giochi extra, quindi i giochi sono rimasti come erano.",
  "button": "Fine",
  "classicNote": {
   "mac": "Non scegliere Aggiorna o Ripristina nel Finder: Aggiorna rimuove il bootloader di RockWheel, e Ripristina cancella l’iPod.",
   "windows": "Non scegliere Aggiorna o Ripristina in iTunes: Aggiorna rimuove il bootloader di RockWheel, e Ripristina cancella l’iPod.",
   "linux": "Non scegliere Aggiorna o Ripristina nel Finder o in iTunes: Aggiorna rimuove il bootloader di RockWheel, e Ripristina cancella l’iPod."
  },
  "bootloaderOffered": "Il bootloader di questo iPod potrebbe non essere ancora quello di RockWheel: Reinstalla bootloader… lo installa tramite la modalità di aggiornamento dell’iPod.",
  "bootloaderIfApple": "Scollega l’iPod. I suoi file sono aggiornati. Se poi avvia il software di Apple, Reinstalla bootloader… installa il bootloader di RockWheel.",
  "rockboxBootloaderStays": "Scollega l’iPod. I suoi file sono aggiornati, e il bootloader di Rockbox, se c’è, li avvia. Reinstalla bootloader… lo sostituisce con quello di RockWheel, che si installa anche se invece si avvia il software di Apple.",
  "descriptionUnread": {
   "mac": "Il Finder mostrerà questo iPod come un modello da 120 GB: questa volta RockWheel non è riuscito a leggere come l’iPod descrive sé stesso. Per rimediare, ricollegalo nella modalità disco di Apple e apri RockWheel.",
   "windows": "iTunes mostrerà questo iPod come un modello da 120 GB: questa volta RockWheel non è riuscito a leggere come l’iPod descrive sé stesso. Per rimediare, ricollegalo nella modalità disco di Apple, apri RockWheel e dagli il permesso quando Windows lo chiede.",
   "linux": "Il Finder e iTunes mostreranno questo iPod come un modello da 120 GB: questa volta RockWheel non è riuscito a leggere come l’iPod descrive sé stesso. Per rimediare, ricollegalo nella modalità disco di Apple, apri RockWheel e inserisci la password quando viene chiesta."
  },
  "descriptionUnsaved": {
   "mac": "Il Finder mostrerà questo iPod come un modello da 120 GB: RockWheel non è riuscito a salvare come l’iPod descrive sé stesso.",
   "windows": "iTunes mostrerà questo iPod come un modello da 120 GB: RockWheel non è riuscito a salvare come l’iPod descrive sé stesso.",
   "linux": "Il Finder e iTunes mostreranno questo iPod come un modello da 120 GB: RockWheel non è riuscito a salvare come l’iPod descrive sé stesso."
  }
 },
 "errors": {
  "no_room": {
   "head": "L’iPod ha bisogno di altri {short_mb} MB liberi",
   "text": {
    "mac": "Libera un po’ di spazio (rimuovi alcuni album nel Finder) e riprova. Non è stato modificato nulla sull’iPod.",
    "windows": "Libera un po’ di spazio (rimuovi alcuni album in iTunes) e riprova. Non è stato modificato nulla sull’iPod.",
    "linux": "Libera un po’ di spazio (togli un po’ di musica dall’iPod) e riprova. Non è stato modificato nulla sull’iPod."
   }
  },
  "download": {
   "head": "Impossibile scaricare RockWheel",
   "text": "Controlla la connessione a Internet e premi Continua."
  },
  "damaged": {
   "head": "Il download è danneggiato",
   "text": "I suoi checksum non corrispondono, quindi non è stato copiato nulla. Riprova più tardi."
  },
  "unknown_bootloader": {
   "head": "Il bootloader non è quello atteso",
   "text": "Il bootloader della versione non è uno di quelli che l’app conosce. Non è stato copiato nulla."
  },
  "missing": {
   "head": "Quella cartella non ha RockWheel per questo iPod",
   "text": "Scegli la cartella di una versione di RockWheel, o una cartella di compilazione con rockbox.zip."
  },
  "no_build": {
   "head": "Questa versione non ha RockWheel per questo iPod",
   "text": "Installa da una cartella con RockWheel per questo iPod, o aspetta una versione che lo abbia. Non è stato modificato nulla."
  },
  "archive": {
   "head": "I file non sono leggibili",
   "text": "L’archivio del firmware è danneggiato o non è RockWheel per questo iPod. Non è stato copiato nulla."
  },
  "files": {
   "head": "I file non sono leggibili",
   "text": "Copia il rapporto per segnalare il problema."
  },
  "no_ipod": {
   "head": "L’iPod non è collegato",
   "text": "Collegalo e premi Continua."
  },
  "no_volume": {
   "head": "Il volume musicale dell’iPod non c’è",
   "text": "Attendi un momento, oppure scollega l’iPod e ricollegalo, poi premi Continua."
  },
  "more_than_one": {
   "head": "È collegato più di un iPod",
   "text": "Lascia collegato solo quello su cui installare."
  },
  "mac_formatted": {
   "head": {
    "mac": "Questo iPod è formattato per Mac",
    "windows": "Questo iPod non è formattato per Windows"
   },
   "text": {
    "mac": "RockWheel ha bisogno del formato Windows (FAT32). Torna indietro e scegli Inizializza e installa RockWheel… per cambiarlo. Non è stato modificato nulla.",
    "windows": "RockWheel richiede il formato Windows (FAT32). Ripristina l’iPod in iTunes su questo PC: così viene formattato in FAT32 e inizializzato. Non è stato modificato nulla.",
    "linux": "RockWheel ha bisogno del formato Windows (FAT32), e su Linux quest’app non può ancora cambiare il formato. Ripristina l’iPod in iTunes su un PC Windows, oppure cambialo con RockWheel su un Mac. Non è stato modificato nulla."
   }
  },
  "erase_failed": {
   "head": "Impossibile inizializzare l’iPod",
   "text": "Il nuovo formato non è stato applicato: l’iPod è come prima, formattato per Mac, con la tua musica. Ricollegalo e riprova."
  },
  "erase_half": {
   "head": "L’iPod è rimasto inizializzato a metà",
   "text": "Il suo disco ora non ha nessuno dei due formati intero. Ripristinalo nel Finder: seleziona l’iPod e fai clic su Ripristina iPod, che gli ridà il software di Apple e il formato Mac. Poi riapri RockWheel. Se il Finder non vede l’iPod, mettilo prima in modalità disco: tieni premuti Menu e Select finché non si riavvia, poi Select e Play."
  },
  "format_failed": {
   "head": "Impossibile formattare l’iPod",
   "text": "È inizializzato e il suo nuovo volume per la musica non è stato scritto. Ripristinalo nel Finder: seleziona l’iPod e fai clic su Ripristina iPod. Poi riapri RockWheel."
  },
  "erase_not_seen": {
   "head": "Il Mac non ha visto il nuovo formato dell’iPod",
   "text": "L’iPod è inizializzato e formattato per Windows, e il software di Apple si avvia ancora. Scollegalo, ricollegalo e apri RockWheel: l’installazione riprende da lì. Quando RockWheel è installato, sincronizza l’iPod con il Finder per riavere la tua musica."
  },
  "convert_refused": {
   "head": "RockWheel non può cambiare il formato di questo iPod",
   "text": "Il suo disco non è organizzato come RockWheel si aspetta per un iPod Video, photo o classic, quindi non è stato cancellato nulla. Copia il resoconto per una segnalazione."
  },
  "not_supported": {
   "head": "Questo iPod non è supportato",
   "text": "RockWheel funziona sull’iPod Video (5ª e 5,5ª generazione), sull’iPod photo e sull’iPod classic. Non è stato modificato nulla."
  },
  "not_supported_layout": {
   "head": "Questo iPod non è supportato",
   "text": {
    "mac": "RockWheel funziona sull’iPod Video (5ª e 5,5ª generazione) e sull’iPod photo, e il disco di questo iPod non è organizzato come il loro. Se è uno di loro, ripristinalo nel Finder (questo lo inizializza), poi installa RockWheel. Non è stato modificato nulla.",
    "windows": "RockWheel funziona sull’iPod Video (5ª e 5,5ª generazione) e sull’iPod photo, e il disco di questo iPod non è organizzato come il loro. Se è uno di loro, ripristinalo in iTunes o in Apple Devices (questo lo inizializza), poi installa RockWheel. Non è stato modificato nulla.",
    "linux": "RockWheel funziona sull’iPod Video (5ª e 5,5ª generazione) e sull’iPod photo, e il disco di questo iPod non è organizzato come il loro. Se è uno di loro, ripristinalo nel Finder di un Mac o in iTunes su un PC (lo inizializza), poi installa RockWheel. Non è stato modificato nulla."
   }
  },
  "old_firmware": {
   "head": "Questo iPod ha prima bisogno del software Apple più recente",
   "text": {
    "mac": "Ha il software Apple {has}, e RockWheel ha bisogno del {needs}. Seleziona l’iPod nel Finder e fai clic su Aggiorna, non su Ripristina: l’aggiornamento conserva la tua musica. Poi riapri RockWheel. Non è stato modificato nulla.",
    "windows": "Ha il software Apple {has}, e RockWheel ha bisogno del {needs}. Seleziona l’iPod in iTunes e fai clic su Aggiorna, non su Ripristina: l’aggiornamento conserva la tua musica. Poi riapri RockWheel. Non è stato modificato nulla.",
    "linux": "Ha il software Apple {has}, e RockWheel ha bisogno del {needs}. Seleziona l’iPod nel Finder di un Mac o in iTunes su un PC e fai clic su Aggiorna, non su Ripristina: l’aggiornamento conserva la tua musica. Poi riapri RockWheel. Non è stato modificato nulla."
   },
   "classicWhy": "Aggiornalo prima di installare RockWheel: un aggiornamento successivo rimuove il bootloader di RockWheel."
  },
  "unreadable": {
   "head": "L’iPod non è leggibile",
   "text": "Ricollegalo e premi Continua."
  },
  "not_allowed": {
   "head": "La password non è stata accettata",
   "text": {
    "mac": "Per leggere e preparare il disco dell’iPod serve la password di un amministratore. Non è stato modificato nulla.",
    "windows": "Per leggere e preparare il disco dell’iPod serve la password di un amministratore. Non è stato modificato nulla.",
    "linux": "Per leggere e preparare il disco dell’iPod serve la password di un amministratore. Non è stato modificato nulla. Se non hai ancora impostato una password per questo account, come su uno Steam Deck nuovo, apri Konsole e digita passwd."
   }
  },
  "no_password": {
   "head": "Il sistema non è riuscito a chiedere la tua password",
   "text": "Per aprire il disco dell’iPod serve la tua password. Su uno Steam Deck impostane prima una: apri Konsole e digita passwd. Poi riprova. Non è stato modificato nulla."
  },
  "no_udisks": {
   "head": "RockWheel ha bisogno di udisks2",
   "text": "Trova e apre l’iPod tramite udisks2, che non è in esecuzione su questo computer. Installa il pacchetto udisks2 del tuo sistema, oppure installa RockWheel con lo script in un terminale."
  },
  "no_bootloader_file": {
   "head": "Questi file non possono preparare un nuovo iPod",
   "text": "Una prima installazione richiede il bootloader della versione per questo iPod. Scegli la cartella di una versione, o installa la versione più recente. Non è stato modificato nulla."
  },
  "prepare_refused": {
   "head": "Impossibile preparare l’iPod",
   "text": "Il suo firmware non è organizzato come previsto. Copia il rapporto per segnalare il problema. Non è stato modificato nulla."
  },
  "restore_ipod": {
   "head": "RockWheel non si può installare sul firmware di questo iPod",
   "text": {
    "mac": "La sua partizione del firmware è organizzata in un modo che il programma di installazione non può cambiare in sicurezza, quindi non è stato modificato nulla. Ripristinare l’iPod nel Finder la riorganizza: selezionalo e fai clic su Ripristina iPod. Questo inizializza l’iPod e rimuove le modifiche che altre app hanno fatto al software di Apple che contiene; poi sincronizza di nuovo la tua musica. Quindi installa RockWheel.",
    "windows": "La sua partizione del firmware è organizzata in un modo che il programma di installazione non può cambiare in sicurezza, quindi non è stato modificato nulla. Ripristinare l’iPod in iTunes o in Apple Devices la riorganizza. Questo inizializza l’iPod e rimuove le modifiche che altre app hanno fatto al software di Apple che contiene; poi sincronizza di nuovo la tua musica. Quindi installa RockWheel.",
    "linux": "La sua partizione del firmware è organizzata in un modo che il programma d’installazione non può cambiare in sicurezza, quindi non è stato modificato nulla. Ripristinare l’iPod nel Finder di un Mac o in iTunes su un PC la riorganizza. Questo inizializza l’iPod e rimuove le modifiche che altre app hanno fatto al software Apple; poi rimetti la tua musica. Quindi installa RockWheel."
   }
  },
  "cut_short": {
   "head": "L’ultima installazione si è interrotta",
   "text": {
    "mac": "La copia su questo computer di ciò che quell’installazione ha modificato è danneggiata o manca, quindi RockWheel non può completarla né annullarla. Il firmware dell’iPod potrebbe essere modificato a metà: ripristina l’iPod nel Finder (selezionalo e fai clic su Ripristina iPod; questo lo inizializza), poi installa RockWheel.",
    "windows": "La copia su questo computer di ciò che quell’installazione ha modificato è danneggiata o manca, quindi RockWheel non può completarla né annullarla. Il firmware dell’iPod potrebbe essere modificato a metà: ripristina l’iPod in iTunes o in Apple Devices (questo lo inizializza), poi installa RockWheel.",
    "linux": "La copia su questo computer di ciò che quell’installazione ha cambiato è danneggiata o manca, quindi RockWheel non può né completarla né annullarla. Il firmware dell’iPod potrebbe essere cambiato a metà: ripristina l’iPod nel Finder di un Mac o in iTunes su un PC (lo inizializza), poi installa RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel non è riuscito a conservare un backup",
   "text": "Prima conserva su questo computer una copia di ciò che modifica, e non ci è riuscito. Non è stato modificato nulla."
  },
  "backup_room": {
   "head": "Su questo computer non c’è spazio per il backup",
   "text": "Prima di modificare l’iPod, RockWheel conserva su questo computer una copia di ciò che modifica, e per questo servono {short_mb} MB liberi. Libera un po’ di spazio e premi Continua. Non è stato modificato nulla."
  },
  "unmount": {
   "head": "L’iPod è in uso",
   "text": "{by, select, none {Chiudi ogni finestra aperta sull’iPod e premi Continua. Non è stato modificato nulla.} other {{by} sta usando l’iPod. Chiudilo e premi Continua. Non è stato modificato nulla.}}"
  },
  "rolled_back": {
   "head": "Non è stato possibile preparare l’iPod",
   "text": "Ciò che è stato scritto non si rileggeva uguale, quindi RockWheel ha rimesso l’iPod com’era. Ricollegalo e premi Continua per riprovare."
  },
  "restore_failed": {
   "head": "L’iPod è rimasto preparato a metà",
   "text": "RockWheel ha conservato su questo computer ciò che ha modificato. Ricollega l’iPod e premi Continua: prima completa o annulla la modifica. Se nel frattempo l’iPod non si avvia, la sua modalità disco funziona ancora: tieni premuti il tasto centrale e Play mentre si riavvia."
  },
  "backup_copy": {
   "head": "RockWheel non è riuscito a conservare il suo backup",
   "text": "Il backup dell’iPod non è stato copiato nella cartella dell’app, quindi è rimasto dove indica il rapporto. Copia il rapporto per segnalare il problema."
  },
  "fda_refused": {
   "head": "macOS rifiuta ancora il disco dell’iPod",
   "text": "L’accesso completo al disco è attivo, eppure macOS non ha lasciato che RockWheel raggiungesse il disco dell’iPod. Copia il rapporto per segnalare il problema. Non è stato modificato nulla."
  },
  "prepare_failed": {
   "head": "Non è stato possibile preparare l’iPod",
   "text": "Non è stato modificato nulla sull’iPod. I dettagli spiegano il perché; premi Continua per riprovare, e copia il rapporto se succede di nuovo."
  },
  "check_unknown": {
   "head": "Il disco dell’iPod non è leggibile",
   "text": "Ricollega l’iPod e premi Continua. Non è stato modificato nulla."
  },
  "check_failed": {
   "head": "Non è stato possibile controllare l’iPod",
   "text": "Ricollega l’iPod e premi Continua. Non è stato modificato nulla."
  },
  "ipod_changed": {
   "head": "L’iPod è cambiato",
   "text": "Collega solo l’iPod con cui hai iniziato, poi riprova."
  },
  "write": {
   "head": "La copia si è interrotta",
   "text": "Ricollega l’iPod e premi Continua: l’aggiornamento riprende da qui. Fino ad allora l’iPod avvia la versione precedente."
  },
  "full": {
   "head": "L’iPod è pieno",
   "text": "Libera un po’ di spazio e premi Continua. Fino ad allora l’iPod avvia la versione precedente."
  },
  "read": {
   "head": "Non è stato possibile rileggere la copia",
   "text": "Ricollega l’iPod e premi Continua per controllarla di nuovo."
  },
  "remount": {
   "head": "Non è stato possibile controllare la copia",
   "text": "{by, select, none {Chiudi ogni finestra del Finder aperta sull’iPod e premi Continua.} other {{by} sta usando l’iPod. Chiudilo e premi Continua.}}",
   "lost": "Il volume musicale dell’iPod non è stato montato di nuovo dopo che RockWheel lo ha smontato per il controllo. Ricollega l’iPod e premi Continua per controllare di nuovo la copia.",
   "otherDisk": "Il volume dell’iPod è tornato su un disco che RockWheel non può confermare sia questo iPod, quindi non è stato letto nulla da lì. Collega solo l’iPod con cui hai iniziato, poi premi Continua.",
   "busy": "Il volume dell’iPod è rimasto in uso, quindi non è stato possibile smontarlo per il controllo, e macOS non ha detto cosa lo stesse usando. Chiudi ogni app che potrebbe usare l’iPod e premi Continua."
  },
  "mismatch": {
   "head": "La copia non corrispondeva, due volte",
   "text": "Un file si rileggeva diverso dopo essere stato riscritto. L’iPod potrebbe avere un problema al disco: copia il rapporto per segnalare il problema, poi premi Continua per riprovare un’altra volta."
  },
  "generic": {
   "head": "Si è verificato un problema",
   "text": "Copia il rapporto per segnalare il problema."
  },
  "afterErase": "L’iPod è inizializzato e ora ha il formato Windows; il software di Apple si avvia ancora. Premi Continua per installare RockWheel. Quando è installato, sincronizza l’iPod con il Finder per riavere la tua musica.",
  "erasedNote": "L’iPod è già inizializzato e ha il formato Windows: quando RockWheel è installato, sincronizzalo con il Finder per riavere la tua musica.",
  "nothingChanged": "Non è stato modificato nulla.",
  "cancelledHead": "La finestra della password è stata annullata",
  "classic_erase_failed": {
   "head": "Non è stato possibile cancellare l’iPod",
   "text": "Il suo nuovo formato non ha preso: l’iPod è com’era, con la tua musica. Ricollegalo e riprova."
  },
  "classic_unfinished": {
   "head": "Il passaggio dell’iPod al formato Windows non è finito",
   "text": "L’iPod è cancellato. Ricollegalo nella modalità disco di Apple e apri RockWheel: formatta di nuovo l’iPod. Non formattarlo in Windows."
  },
  "classic_damaged": {
   "head": "Non è stato possibile rimettere il disco dell’iPod com’era",
   "text": "L’iPod è cancellato. Ripristinalo nel Finder o in iTunes: questo lo formatta di nuovo, e una sincronizzazione riporta la tua musica. Copia il resoconto per una segnalazione."
  },
  "classic_not_seen": {
   "head": "Il computer non ha visto il nuovo formato dell’iPod",
   "text": "L’iPod è cancellato e formattato per Windows. Scollegalo, ricollegalo nella modalità disco di Apple e apri RockWheel: installa da lì."
  },
  "remove_failed": {
   "head": "Non è stato possibile rimuovere RockWheel",
   "text": "Non è stato modificato nulla. I dettagli spiegano il perché."
  },
  "remove_damaged": {
   "head": "La partizione del firmware dell’iPod potrebbe essere danneggiata",
   "text": "Quanto scritto non si è riletto uguale, e il contenuto precedente non è stato rimesso. Ripristina l’iPod nel Finder o in iTunes: questo lo cancella, e una sincronizzazione riporta la tua musica. Copia il resoconto per una segnalazione."
  },
  "remove_nothing": {
   "head": "Su questo iPod non c’è un bootloader di RockWheel",
   "text": "Avvia già il software di Apple. Non è stato modificato nulla."
  }
 },
 "stopped": {
  "head": "Interrotto",
  "text": "L’aggiornamento non è completato. Fino ad allora l’iPod avvia la versione precedente. L’app proporrà di completarlo la prossima volta.",
  "textEarly": "Non è stato modificato nulla sull’iPod."
 },
 "copyReport": "Copia rapporto",
 "copied": "Copiato",
 "continueButton": "Continua",
 "finishButton": "Completa l’aggiornamento",
 "back": "Indietro",
 "details": "Dettagli",
 "fda": {
  "head": "Consenti a RockWheel di raggiungere il disco dell’iPod",
  "text": "macOS non ha lasciato che RockWheel leggesse o preparasse il disco dell’iPod, nemmeno con la tua password. Gli serve una volta l’accesso completo al disco:",
  "steps": [
   "Apri Impostazioni di Sistema › Privacy e sicurezza › Accesso completo al disco.",
   "Attiva RockWheel. Se non è nell’elenco, aggiungilo con +: si trova in Applicazioni.",
   "Se macOS chiede di uscire da RockWheel, lascialo fare e riaprilo.",
   "Premi Riprova."
  ],
  "open": "Apri Privacy e sicurezza",
  "again": "Riprova",
  "note": "RockWheel lo usa solo per il disco dell’iPod. Dopo puoi disattivare di nuovo l’accesso."
 },
 "options": {
  "head": "Opzioni",
  "games": {
   "title": "Giochi extra",
   "text": "Otto giochi di Rockbox in Extra › Giochi, aggiornati a ogni aggiornamento.",
   "always": "{games} ci sono sempre.",
   "pendingOn": "I giochi extra vengono aggiunti quando installi o aggiorni.",
   "pendingOff": "I giochi extra vengono rimossi quando installi o aggiorni.",
   "pendingAdd": "{n, plural, one {Il gioco {games} viene aggiunto quando installi o aggiorni.} many {I giochi {games} vengono aggiunti quando installi o aggiorni.} other {I giochi {games} vengono aggiunti quando installi o aggiorni.}}",
   "pendingDrop": "{n, plural, one {Il gioco {games} viene rimosso quando installi o aggiorni.} many {I giochi {games} vengono rimossi quando installi o aggiorni.} other {I giochi {games} vengono rimossi quando installi o aggiorni.}}",
   "noIpod": "Collega l’iPod per scegliere.",
   "noGames": "La versione più recente non ha giochi extra per questo iPod.",
   "names": {
    "2048": "2048",
    "bubbles": "Bubbles",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Mattoni",
    "solitaire": "Solitario",
    "jewels": "Gioielli",
    "minesweeper": "Campo minato",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Cartelle di playlist",
   "text": {
    "mac": "Il Finder non sincronizza le cartelle di playlist su questo iPod. Portale da Musica e compariranno dopo la prossima sincronizzazione.",
    "windows": "iTunes non sincronizza le cartelle di playlist su questo iPod. Portale da iTunes e compariranno dopo la prossima sincronizzazione."
   },
   "more": {
    "mac": "Quando cambi le tue cartelle, portale di nuovo. Sull’iPod vanno solo i nomi delle cartelle e quali playlist contengono.",
    "windows": "Quando cambi le tue cartelle, portale di nuovo. Sull’iPod vanno solo i nomi delle cartelle e quali playlist contengono."
   },
   "hint": {
    "mac": "macOS chiede una volta se RockWheel può leggere le tue playlist in Musica.",
    "windows": "Serve iTunes dal sito di Apple: quello del Microsoft Store non è leggibile."
   },
   "go": {
    "mac": "Porta da Musica",
    "windows": "Porta da iTunes"
   },
   "reading": {
    "mac": "Lettura delle tue playlist in Musica…",
    "windows": "Lettura delle tue playlist in iTunes…"
   },
   "done": "{folders, plural, one {# cartella con {playlists, plural, one {# playlist} many {# di playlist} other {# playlist}} è stata portata sull’iPod. Comparirà dopo la prossima sincronizzazione.} many {# di cartelle con {playlists, plural, one {# playlist} many {# di playlist} other {# playlist}} sono state portate sull’iPod. Compariranno dopo la prossima sincronizzazione.} other {# cartelle con {playlists, plural, one {# playlist} many {# di playlist} other {# playlist}} sono state portate sull’iPod. Compariranno dopo la prossima sincronizzazione.}}",
   "none": {
    "mac": "Musica non ha cartelle di playlist, quindi non è stato scritto nulla: l’iPod tiene le cartelle che ha. Se Musica si è appena aperta, attendi che la libreria sia caricata e riprova.",
    "windows": "iTunes non ha cartelle di playlist, quindi non è stato scritto nulla: l’iPod tiene le cartelle che ha. Se iTunes si è appena aperto, attendi che la libreria sia caricata e riprova."
   },
   "needsRockWheel": "Installa prima RockWheel, perché le cartelle vanno nella sua cartella sull’iPod.",
   "openAutomation": "Apri Privacy e sicurezza",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel non ha il permesso di leggere Musica. In Impostazioni di Sistema › Privacy e sicurezza › Automazione, attiva Musica sotto RockWheel e riprova. Non è stato scritto nulla.",
     "windows": "iTunes ha rifiutato. Non è stato scritto nulla."
    },
    "no_answer": {
     "mac": "Musica non ha risposto. Apri Musica, chiudi ogni finestra che mostra e riprova. Non è stato scritto nulla.",
     "windows": "iTunes non ha risposto. Apri iTunes, chiudi ogni finestra che mostra e riprova. Non è stato scritto nulla."
    },
    "no_itunes": "Impossibile raggiungere iTunes. Installa iTunes dal sito di Apple (quello del Microsoft Store non è leggibile), aprilo una volta e riprova. Non è stato scritto nulla.",
    "unreadable": {
     "mac": "La risposta di Musica non è leggibile. Non è stato scritto nulla.",
     "windows": "La risposta di iTunes non è leggibile. Non è stato scritto nulla."
    },
    "failed": {
     "mac": "La lettura delle playlist in Musica non è riuscita. Non è stato scritto nulla.",
     "windows": "La lettura delle playlist in iTunes non è riuscita. Non è stato scritto nulla."
    },
    "no_rockwheel": "Installa prima RockWheel: le cartelle vanno nella sua cartella sull’iPod. Non è stato scritto nulla.",
    "no_ipod": "Collega l’iPod, poi riprova. Non è stato scritto nulla.",
    "more_than_one": "È collegato più di un iPod. Lasciane solo uno, poi riprova. Non è stato scritto nulla.",
    "mac_formatted": "Questo iPod ha prima bisogno del formato Windows (FAT32). Non è stato scritto nulla.",
    "no_volume": "Il volume musicale dell’iPod non c’è. Attendi un momento, poi riprova. Non è stato scritto nulla.",
    "ipod_changed": "L’iPod è cambiato mentre venivano lette le playlist. Ricollegalo, poi riprova. Non è stato scritto nulla.",
    "write": "Non è stato possibile scrivere le cartelle sull’iPod. Ricollegalo, poi portale di nuovo.",
    "generic": "Si è verificato un problema. Non è stato scritto nulla."
   }
  },
  "covers": {
   "title": "Copertine",
   "line": {
    "awaitingSync": "Le copertine non sono ancora sincronizzate. Sincronizza l’iPod.",
    "waiting": "{n, plural, one {# copertina non è ancora sincronizzata. Sincronizza di nuovo.} many {# copertine non sono ancora sincronizzate. Sincronizza di nuovo.} other {# copertine non sono ancora sincronizzate. Sincronizza di nuovo.}}",
    "cantShow": "{n, plural, one {# copertina non può essere mostrata sull’iPod. Fai clic sul pulsante qui sotto per farne una copia che può mostrare.} many {# copertine non possono essere mostrate sull’iPod. Fai clic sul pulsante qui sotto per farne copie che può mostrare.} other {# copertine non possono essere mostrate sull’iPod. Fai clic sul pulsante qui sotto per farne copie che può mostrare.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# brano non ha la copertina in Musica. Aggiungila in Musica, poi sincronizza.} many {# brani non hanno la copertina in Musica. Aggiungila in Musica, poi sincronizza.} other {# brani non hanno la copertina in Musica. Aggiungila in Musica, poi sincronizza.}}",
     "windows": "{n, plural, one {# brano non ha la copertina in iTunes. Aggiungila in iTunes, poi sincronizza.} many {# brani non hanno la copertina in iTunes. Aggiungila in iTunes, poi sincronizza.} other {# brani non hanno la copertina in iTunes. Aggiungila in iTunes, poi sincronizza.}}",
     "linux": "{n, plural, one {# brano non ha la copertina nell’app con cui sincronizzi. Aggiungila lì, poi sincronizza.} many {# brani non hanno la copertina nell’app con cui sincronizzi. Aggiungila lì, poi sincronizza.} other {# brani non hanno la copertina nell’app con cui sincronizzi. Aggiungila lì, poi sincronizza.}}"
    },
    "blurry": "Alcune copertine sembrano sfocate nel menu principale. Scegli «Ricrea copertine sincronizzate» sull’iPod, poi sincronizza.",
    "allFine": "Tutte le copertine sono sull’iPod."
   },
   "go": "Crea copertine per brani aggiunti manualmente",
   "goCount": "{n, plural, one {Crea copertine per # brano aggiunto manualmente} many {Crea copertine per # brani aggiunti manualmente} other {Crea copertine per # brani aggiunti manualmente}}",
   "synced": "I brani sincronizzati ricevono le copertine dal tuo computer.",
   "allSynced": "Tutti i brani di questo iPod sono sincronizzati. Le loro copertine arrivano dal tuo computer."
  },
  "extcovers": {
   "hint": "Le immagini vengono dai brani stessi, o da cover.jpg o folder.jpg accanto a loro.",
   "stop": "Interrompi",
   "stopping": "Interruzione…",
   "reading": "Lettura dei brani sull’iPod…",
   "readingCount": "Lettura dei brani sull’iPod… {done} di {total}",
   "making": "Creazione delle copertine… {done} di {total}",
   "writing": "Scrittura delle copertine sull’iPod…",
   "done": "{n, plural, one {# copertina è andata sull’iPod.} many {# copertine sono andate sull’iPod.} other {# copertine sono andate sull’iPod.}}",
   "leftOut": "{n, plural, one {# non ci stava. L’iPod la crea da sé, se può.} many {# non ci stavano. L’iPod crea da sé quelle che può.} other {# non ci stavano. L’iPod crea da sé quelle che può.}}",
   "clashing": "{n, plural, one {# immagine è lasciata all’iPod: inizia e finisce come un’altra, e l’iPod le confonderebbe.} many {# immagini sono lasciate all’iPod: ognuna inizia e finisce come un’altra, e l’iPod le confonderebbe.} other {# immagini sono lasciate all’iPod: ognuna inizia e finisce come un’altra, e l’iPod le confonderebbe.}}",
   "undecodable": "{n, plural, one {Non è stato possibile leggere # immagine.} many {Non è stato possibile leggere # immagini.} other {Non è stato possibile leggere # immagini.}}",
   "eject": "Espellilo e compariranno quando avrà aggiornato la libreria.",
   "noPictures": "Nessuno dei brani aggiunti manualmente ha un’immagine, né nel brano né accanto.",
   "allKnown": "L’iPod ha già le copertine di tutti i brani aggiunti manualmente.",
   "knownRest": "Le altre l’iPod le ha già.",
   "unreadable": "Non è stato possibile leggere le immagini di questi brani. Non è stato scritto nulla.",
   "noRoom": "Sull’iPod non c’è spazio per le copertine. Libera spazio, poi riprova. Non è stato scritto nulla.",
   "stopped": "Interrotto. Non è stato scritto nulla.",
   "needsRockWheel": "Installa prima RockWheel, perché le copertine vanno nella sua cartella sull’iPod.",
   "errors": {
    "older": "Aggiorna prima RockWheel: la versione su questo iPod non accetta copertine dal computer. Non è stato scritto nulla.",
    "read": "Non è stato possibile leggere i brani sull’iPod. Ricollegalo, poi riprova. Non è stato scritto nulla.",
    "not_allowed": "macOS non permette a RockWheel di leggere l’iPod: consentilo in Impostazioni di Sistema › Privacy e sicurezza › File e cartelle › RockWheel › Volumi rimovibili. Non è stato scritto nulla.",
    "not_allowed_old": "macOS non permette a RockWheel di leggere l’iPod: consentilo in Preferenze di Sistema › Sicurezza e Privacy › Privacy › File e cartelle › RockWheel › Volumi rimovibili. Non è stato scritto nulla.",
    "write": "Non è stato possibile scrivere le copertine sull’iPod. Ricollegalo, poi riprova."
   }
  },
  "damaged": {
   "title": "File danneggiati",
   "none": "L’iPod non ha notato file danneggiati.",
   "songs": "{n, plural, one {# brano è danneggiato.} many {# brani sono danneggiati.} other {# brani sono danneggiati.}}",
   "albums": "{n, plural, one {Le copertine di # album sono danneggiate.} many {Le copertine di # album sono danneggiate.} other {Le copertine di # album sono danneggiate.}}",
   "both": "{songs, plural, one {# brano} many {# brani} other {# brani}} e {albums, plural, one {le copertine di # album} many {le copertine di # album} other {le copertine di # album}} sono danneggiati.",
   "pictures": "{n, plural, one {L’iPod non riesce a leggere # immagine.} many {L’iPod non riesce a leggere # immagini.} other {L’iPod non riesce a leggere # immagini.}}",
   "review": "Vedi…",
   "under": {
    "mac": "RockWheel trova i file danneggiati nei registri che l’iPod scrive ogni volta che lo colleghi. L’elenco resta su questo Mac.",
    "windows": "RockWheel trova i file danneggiati nei registri che l’iPod scrive ogni volta che lo colleghi. L’elenco resta su questo PC.",
    "linux": "RockWheel trova i file danneggiati nei registri che l’iPod scrive ogni volta che lo colleghi. L’elenco resta su questo computer."
   }
  },
  "language": {
   "title": "Lingua",
   "automatic": "Automatica: {language}"
  }
 },
 "logs": {
  "head": "Invia i registri dell’iPod",
  "sub": "RockWheel mette questi file dell’iPod in un unico zip nella tua cartella Download. Lo zip lo invii tu, per email o su GitHub.",
  "what": {
   "health": "errori, batteria, stop e velocità del processore",
   "crash": "arresti anomali e blocchi",
   "accessory": "messaggi tra l’iPod e un’auto, un dock o un telecomando",
   "drive": "modello e funzioni del disco, senza il numero di serie",
   "older": "voci precedenti di {name}"
  },
  "tooBig": "oltre 1 MB, escluso",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "circa {size}",
  "hide": "Escludi i nomi dei brani e i percorsi",
  "named": "{n, plural, =0 {Nessuna riga contiene il nome di un brano, un album o un file.} one {# riga contiene il nome di un brano, un album o un file. Il nome diventa <song 1>, <album 1> o simili.} many {# righe contengono nomi di brani, album o file. I nomi diventano <song 1>, <album 1> e così via.} other {# righe contengono nomi di brani, album o file. I nomi diventano <song 1>, <album 1> e così via.}}",
  "car": "Anche i nomi nei messaggi tra l’iPod e un’auto vengono esclusi.",
  "githubHides": "Per GitHub i nomi dei brani e i percorsi vengono sempre esclusi.",
  "note": "Cos’è successo? (facoltativo)",
  "notePublic": "Su GitHub la tua nota è pubblica. Diventa il titolo e il testo dell’issue.",
  "placeholder": "Per esempio: l’iPod si è bloccato quando ho aperto Cover Flow.",
  "preview": "Mostra cosa viene inviato",
  "legend": "Le parole evidenziate sostituiscono dei nomi. Il resto è esattamente come l’ha scritto l’iPod.",
  "legendRaw": "È esattamente come l’ha scritto l’iPod.",
  "ways": "Un’email arriva solo all’autore di RockWheel. Un’issue su GitHub e i registri che contiene li può leggere chiunque.",
  "cancel": "Annulla",
  "github": "Apri un’issue su GitHub",
  "email": "Crea email",
  "done": "Fine",
  "reading": "Lettura dei registri sull’iPod…",
  "busy": "Aspetta che RockWheel abbia finito con l’iPod, poi riprova.",
  "readFailed": "Non è stato possibile leggere i registri dall’iPod. Ricollegalo, poi riprova.",
  "none": "Questo iPod non ha ancora registri.",
  "saveFailed": "Non è stato possibile salvare lo zip nella tua cartella Download.",
  "saved": "{hidden, select, yes {{zip} è in Download, senza nomi dei brani né percorsi.} other {{zip} è in Download, con i registri esattamente come li ha scritti l’iPod.}}",
  "mail": {
   "head": "La tua email è pronta",
   "composed": {
    "mac": "In Mail c’è un nuovo messaggio per l’autore di RockWheel, con lo zip e la tua nota. Controlla il messaggio, poi fai clic su Invia in Mail.",
    "windows": "Nel tuo programma di posta c’è un nuovo messaggio per l’autore di RockWheel, con lo zip e la tua nota. Controlla il messaggio, poi invialo."
   },
   "composedNote": "Nel tuo programma di posta c’è un nuovo messaggio per l’autore di RockWheel, con la tua nota. Controlla il messaggio, poi invialo.",
   "ifMissing": "Se lo zip non è nel messaggio, trascinalo dentro dalla cartella Download.",
   "dragIn": "Trascina lo zip nel messaggio dalla cartella Download.",
   "anyAccount": "Puoi anche inviare lo zip da qualsiasi account email a {address}.",
   "noApp": "Non si è aperto nessun programma di posta. Invia lo zip da qualsiasi account email a {address}."
  },
  "issue": {
   "head": "Completa l’issue su GitHub",
   "opened": "Nel browser è aperta una nuova issue. La tua nota, il modello dell’iPod ed entrambe le versioni sono già compilati.",
   "noBrowser": "Il browser non si è aperto. Crea un’issue su {address}, poi trascina lo zip nel suo testo.",
   "steps": [
    "Accedi a GitHub se te lo chiede.",
    "Trascina lo zip dalla cartella Download nel testo dell’issue.",
    "Fai clic su Create."
   ],
   "publicHead": "L’issue è pubblica.",
   "public": "Chiunque può leggerla, insieme ai registri, quindi per GitHub i nomi dei brani e i percorsi vengono sempre esclusi."
  }
 },
 "report": {
  "head": "File danneggiati sull’iPod",
  "sub": "{since, select, none {Quando ripari un file, esce da questo elenco dopo il prossimo aggiornamento della libreria dell’iPod.} other {Trovati dall’iPod dal {since}. Quando ripari un file, esce da questo elenco dopo il prossimo aggiornamento della libreria dell’iPod.}}",
  "synced": "Sincronizzato",
  "syncedSongs": "{n, plural, one {# brano sincronizzato} many {# brani sincronizzati} other {# brani sincronizzati}}",
  "how": "{how, select, before {si è fermato prima di qualsiasi suono} after {si è fermato dopo l’inizio della riproduzione} other {i suoi tag non si leggevano}}",
  "now": "{now, select, gone {eliminato da allora} other {sostituito da allora}}",
  "picture": "{p, select, folder {l’immagine della cartella} other {l’immagine dentro il brano}}",
  "frozeFile": "Un file {format} di {size}",
  "songs": "{n, plural, one {# brano} many {# brani} other {# brani}}",
  "songsNamed": "{n, plural, one {# brano nominato} many {# brani nominati} other {# brani nominati}}",
  "allOf": "{n, plural, one {il suo unico brano} many {tutti i suoi # brani} other {tutti i suoi # brani}}",
  "ofIts": "{n} dei suoi {total, plural, one {# brano} many {# brani} other {# brani}}",
  "more": {
   "songs": "{n, plural, one {Mostra # altro brano} many {Mostra altri # brani} other {Mostra altri # brani}}",
   "files": "{n, plural, one {Mostra # altro file} many {Mostra altri # file} other {Mostra altri # file}}",
   "albums": "{n, plural, one {Mostra # altro album} many {Mostra altri # album} other {Mostra altri # album}}",
   "pictures": "{n, plural, one {Mostra # altra immagine} many {Mostra altre # immagini} other {Mostra altre # immagini}}"
  },
  "named": {
   "plays": "{n, plural, one {L’iPod nomina solo pochi brani alla volta, quindi # altra riproduzione non riuscita non ha nome.} many {L’iPod nomina solo pochi brani alla volta, quindi altre # riproduzioni non riuscite non hanno nome.} other {L’iPod nomina solo pochi brani alla volta, quindi altre # riproduzioni non riuscite non hanno nome.}}",
   "albums": "{total, plural, one {L’iPod ha nominato {n} su # album. Una ricreazione lo ripara.} many {L’iPod ha nominato i primi {n} dei # album. Una sola ricreazione li ripara tutti.} other {L’iPod ha nominato i primi {n} dei # album. Una sola ricreazione li ripara tutti.}}",
   "some": "{total, plural, one {L’iPod ne ha nominati {n} su #. Ne nomina solo pochi alla volta. Ripara questi ed espelli l’iPod. Dopo il suo aggiornamento della libreria, ricollegalo per vedere i successivi.} many {L’iPod ne ha nominati {n} su #. Ne nomina solo pochi alla volta. Ripara questi ed espelli l’iPod. Dopo il suo aggiornamento della libreria, ricollegalo per vedere i successivi.} other {L’iPod ne ha nominati {n} su #. Ne nomina solo pochi alla volta. Ripara questi ed espelli l’iPod. Dopo il suo aggiornamento della libreria, ricollegalo per vedere i successivi.}}",
   "list": "{total, plural, one {L’elenco dell’iPod ne nomina {n} su #. Dopo che li avrai riparati, il prossimo aggiornamento della libreria elencherà il resto.} many {L’elenco dell’iPod ne nomina {n} su #. Dopo che li avrai riparati, il prossimo aggiornamento della libreria elencherà il resto.} other {L’elenco dell’iPod ne nomina {n} su #. Dopo che li avrai riparati, il prossimo aggiornamento della libreria elencherà il resto.}}"
  },
  "groups": {
   "left_out": {
    "title": "Brani esclusi dalla libreria",
    "text": "{n, plural, one {L’iPod non riesce a leggere i suoi tag, quindi non lo mostra in Musica. È stato copiato sull’iPod senza sincronizzazione.} many {L’iPod non riesce a leggere i loro tag, quindi non li mostra in Musica. Sono stati copiati sull’iPod senza sincronizzazione.} other {L’iPod non riesce a leggere i loro tag, quindi non li mostra in Musica. Sono stati copiati sull’iPod senza sincronizzazione.}}",
    "advice": "Metti al suo posto una copia integra, oppure elimina il file. L’iPod lo rilegge al prossimo aggiornamento della libreria."
   },
   "not_played": {
    "title": "Brani che non sono stati riprodotti",
    "text": "{n, plural, one {L’iPod non è riuscito a riprodurlo per un errore nel file.} many {L’iPod non è riuscito a riprodurli per errori nei file.} other {L’iPod non è riuscito a riprodurli per errori nei file.}}",
    "advice": {
     "mac": "{has, select, synced {Riproduci il brano in Musica su questo Mac. Se non suona nemmeno lì, è danneggiato il brano stesso, quindi sostituiscilo in Musica e sincronizza. Se suona, invia i registri dell’iPod.} sideloaded {Metti al suo posto una copia integra, oppure elimina il file.} other {Riproduci un brano sincronizzato in Musica su questo Mac. Se non suona nemmeno lì, è danneggiato il brano stesso, quindi sostituiscilo in Musica e sincronizza. Se suona, invia i registri dell’iPod. Sostituisci un file aggiunto manualmente con una copia integra, oppure eliminalo.}}",
     "windows": "{has, select, synced {Riproduci il brano in iTunes su questo PC. Se non suona nemmeno lì, è danneggiato il brano stesso, quindi sostituiscilo in iTunes e sincronizza. Se suona, invia i registri dell’iPod.} sideloaded {Metti al suo posto una copia integra, oppure elimina il file.} other {Riproduci un brano sincronizzato in iTunes su questo PC. Se non suona nemmeno lì, è danneggiato il brano stesso, quindi sostituiscilo in iTunes e sincronizza. Se suona, invia i registri dell’iPod. Sostituisci un file aggiunto manualmente con una copia integra, oppure eliminalo.}}",
     "linux": "{has, select, synced {Riproduci il brano nell’app con cui sincronizzi. Se non suona nemmeno lì, è danneggiato il brano stesso, quindi sostituiscilo lì e sincronizza. Se suona, invia i registri dell’iPod.} sideloaded {Metti al suo posto una copia integra, oppure elimina il file.} other {Riproduci un brano sincronizzato nell’app con cui sincronizzi. Se non suona nemmeno lì, è danneggiato il brano stesso, quindi sostituiscilo lì e sincronizza. Se suona, invia i registri dell’iPod. Sostituisci un file aggiunto manualmente con una copia integra, oppure eliminalo.}}"
    }
   },
   "froze": {
    "title": "File su cui l’iPod si è bloccato",
    "text": "{n, plural, one {L’iPod si è bloccato o riavviato mentre leggeva i tag di questo file. Ora lascia il file fuori dalla libreria finché non cambia.} many {L’iPod si è bloccato o riavviato mentre leggeva i tag di questi file. Ora li lascia fuori dalla libreria finché non cambiano.} other {L’iPod si è bloccato o riavviato mentre leggeva i tag di questi file. Ora li lascia fuori dalla libreria finché non cambiano.}}",
    "advice": "Metti al suo posto una copia integra, oppure elimina il file."
   },
   "noise": {
    "title": "Album con copertine sincronizzate danneggiate",
    "text": "{n, plural, one {Alcune delle copertine sincronizzate sull’iPod per questo album sono danneggiate. L’iPod mostra un’altra copia integra di una copertina se ce l’ha, altrimenti nessuna copertina.} many {Alcune delle copertine sincronizzate sull’iPod per questi album sono danneggiate. L’iPod mostra un’altra copia integra di una copertina se ce l’ha, altrimenti nessuna copertina.} other {Alcune delle copertine sincronizzate sull’iPod per questi album sono danneggiate. L’iPod mostra un’altra copia integra di una copertina se ce l’ha, altrimenti nessuna copertina.}}",
    "advice": "Scegli «Ricrea copertine sincronizzate» sull’iPod, poi sincronizza. Quella sincronizzazione copia di nuovo ogni copertina e può richiedere un po’ di tempo."
   },
   "cant_show": {
    "title": "Copertine che l’iPod non può mostrare",
    "text": "{n, plural, one {Questo brano aggiunto manualmente ha l’immagine in PNG o JPEG progressivo, e l’iPod non può mostrarli.} many {Questi brani aggiunti manualmente hanno le immagini in PNG o JPEG progressivo, e l’iPod non può mostrarli.} other {Questi brani aggiunti manualmente hanno le immagini in PNG o JPEG progressivo, e l’iPod non può mostrarli.}}",
    "advice": "RockWheel può farne copie che l’iPod può mostrare."
   },
   "pictures": {
    "title": "Immagini che l’iPod non riesce a leggere",
    "text": "{n, plural, one {Questa immagine di un brano aggiunto manualmente è danneggiata, o in un formato che l’iPod non legge.} many {Queste immagini di brani aggiunti manualmente sono danneggiate, o in un formato che l’iPod non legge.} other {Queste immagini di brani aggiunti manualmente sono danneggiate, o in un formato che l’iPod non legge.}}",
    "advice": "Apri l’immagine in un editor di immagini e salvala di nuovo come JPEG."
   }
  },
  "unplugged": "{n, plural, one {L’iPod è stato scollegato una volta senza espellerlo dopo che il computer ci aveva scritto. Espellilo prima di scollegarlo, perché un file ancora in scrittura può danneggiarsi.} many {L’iPod è stato scollegato # volte senza espellerlo dopo che il computer ci aveva scritto. Espellilo prima di scollegarlo, perché un file ancora in scrittura può danneggiarsi.} other {L’iPod è stato scollegato # volte senza espellerlo dopo che il computer ci aveva scritto. Espellilo prima di scollegarlo, perché un file ancora in scrittura può danneggiarsi.}}",
  "limits": "Questo elenco ha solo ciò che l’iPod ha notato. Un MP3 continua a suonare oltre una parte danneggiata, e l’iPod trova altri brani danneggiati solo quando li riproduce."
 },
 "lastfm": {
  "send": "Invia i miei ascolti a Last.fm",
  "text": {
   "mac": "Quando colleghi un iPod con RockWheel, i brani che ha riprodotto vanno sul tuo account Last.fm. Finché è attivo, RockWheel tiene un’icona nella barra dei menu.",
   "windows": "Quando colleghi un iPod con RockWheel, i brani che ha riprodotto vanno sul tuo account Last.fm. Finché è attivo, RockWheel tiene un’icona nell’area di notifica."
  },
  "signingIn": "Consenti RockWheel nella pagina di Last.fm nel browser, poi torna qui.",
  "openPage": "Riapri la pagina",
  "cancel": "Annulla",
  "signInFailed": "L’accesso non è riuscito: {error}",
  "failed": "L’invio non è riuscito: {error}",
  "loginFailed": "Non è stato possibile cambiare l’avvio al login: {error}",
  "moveFirst": "Prima sposta RockWheel nella cartella Applicazioni: l’assistente di Last.fm si avvia al login da dove si trova RockWheel.",
  "move": "Sposta in Applicazioni",
  "moveFailed": "Non è stato possibile spostare RockWheel: {error}",
  "moveDenied": "macOS non ha permesso a RockWheel di cambiare la copia nella cartella Applicazioni. Trascina tu RockWheel lì, oppure consentilo in Impostazioni di Sistema › Privacy e sicurezza › Gestione app, poi riprova.",
  "moveNotYours": "La copia di RockWheel nella cartella Applicazioni appartiene a un altro utente o a macOS, quindi questa non può sostituirla. Trascina tu RockWheel lì: il Finder chiederà la tua password.",
  "logKept": "Non è stato possibile svuotare il registro dell’iPod, quindi i suoi ascolti verranno ricontrollati la prossima volta; nessuno parte due volte.",
  "signedIn": "Accesso effettuato come {name}",
  "signOut": "Esci da Last.fm",
  "atLogin": "Avvia al login",
  "notify": "Avvisami dopo ogni invio",
  "notifyOff": "Le notifiche di RockWheel Last.fm sono disattivate in Impostazioni di Sistema",
  "notifyOffOld": "Le notifiche di RockWheel Last.fm sono disattivate in Preferenze di Sistema",
  "notifyOpen": "Apri le impostazioni delle notifiche",
  "notifyOpenOld": "Apri le preferenze delle notifiche",
  "stopped": "L’invio è fermo: non viene inviato nulla finché non lo avvii qui o non rifai il login.",
  "start": "Avvia",
  "signInAgain": "Accedi di nuovo",
  "waitingPlays": "{n, plural, one {# ascolto attende il prossimo invio.} many {# di ascolti attendono il prossimo invio.} other {# ascolti attendono il prossimo invio.}}",
  "tooOld": "{n, plural, one {# ascolto aveva più di due settimane, e Last.fm non lo accetta.} many {# di ascolti avevano più di due settimane, e Last.fm non li accetta.} other {# ascolti avevano più di due settimane, e Last.fm non li accetta.}}",
  "ahead": "{n, plural, one {# ascolto ha una data più di un giorno avanti rispetto all’orologio di questo computer: probabilmente l’orologio dell’iPod era sbagliato.} many {# di ascolti hanno una data più di un giorno avanti rispetto all’orologio di questo computer: probabilmente l’orologio dell’iPod era sbagliato.} other {# ascolti hanno una data più di un giorno avanti rispetto all’orologio di questo computer: probabilmente l’orologio dell’iPod era sbagliato.}}",
  "review": "Vedi…",
  "aheadSheet": {
   "head": "Ascolti con data nel futuro",
   "text": "L’orologio di questo computer segna {now} ({zone}). L’iPod ha registrato questi ascolti più di un giorno dopo, quindi Last.fm non li accetterebbe: aspettano nel registro dell’iPod.",
   "logged": "Registrato",
   "song": "Brano",
   "setAside": "Mettili da parte",
   "keep": "Lasciali in attesa",
   "note": "Quelli messi da parte non vengono inviati, e una copia resta su questo computer. Poi regola l’orologio dell’iPod.",
   "needsIpod": "Collega l’iPod per metterli da parte."
  },
  "agent": {
   "waiting": "In attesa di un iPod",
   "sending": "Invio degli ascolti a Last.fm…",
   "sent": "{n, plural, one {Inviato # ascolto, {when}} many {Inviati # di ascolti, {when}} other {Inviati # ascolti, {when}}}",
   "nothing": "Niente di nuovo da inviare, {when}",
   "allSent": "Nessun nuovo ascolto: è già stato inviato tutto (controllato {when})",
   "when": "{day, select, today {oggi alle {time}} yesterday {ieri alle {time}} other {il {date} alle {time}}}",
   "notSignedIn": "Accedi a Last.fm da RockWheel",
   "signInAgain": "Last.fm chiede di accedere di nuovo",
   "network": "Last.fm non raggiungibile: nuovo tentativo più tardi",
   "dailyLimit": "Raggiunto il limite giornaliero di Last.fm: il resto domani",
   "noApi": "Questa versione non può inviare a Last.fm",
   "failed": "L’invio non è riuscito: vedi RockWheel",
   "sendNow": "Invia ora",
   "open": "Apri RockWheel…",
   "atLogin": "Avvia al login",
   "quit": "Esci",
   "notifySent": "{n, plural, one {Inviato # ascolto a Last.fm} many {Inviati # di ascolti a Last.fm} other {Inviati # ascolti a Last.fm}}",
   "notifySignIn": "Last.fm chiede di accedere di nuovo: apri RockWheel",
   "notifyAllSent": "Nessun nuovo ascolto: è già stato inviato tutto a Last.fm",
   "busy": "RockWheel è occupato con l’iPod: riprova tra un minuto",
   "noIpod": "Nessun iPod con RockWheel collegato",
   "unreadable": "Non è stato possibile leggere il registro dell’iPod: riprova tra un momento",
   "notAllowed": "macOS non permette a RockWheel Last.fm di leggere l’iPod: consentilo in Impostazioni di Sistema › Privacy e sicurezza › File e cartelle › RockWheel Last.fm › Volumi rimovibili",
   "notAllowedOld": "macOS non permette a RockWheel Last.fm di leggere l’iPod: consentilo in Preferenze di Sistema › Sicurezza e Privacy › Privacy › File e cartelle › RockWheel Last.fm › Volumi rimovibili"
  }
 },
 "listenbrainz": {
  "send": "Invia i miei ascolti a ListenBrainz",
  "text": {
   "mac": "Quando colleghi un iPod con RockWheel, i brani che ha riprodotto vanno sul tuo account ListenBrainz. Finché è attivo, RockWheel tiene un’icona nella barra dei menu.",
   "windows": "Quando colleghi un iPod con RockWheel, i brani che ha riprodotto vanno sul tuo account ListenBrainz. Finché è attivo, RockWheel tiene un’icona nell’area di notifica.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Controllo in corso…",
  "cancel": "Annulla",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "L’accesso non è riuscito: {error}",
  "failed": "L’invio non è riuscito: {error}",
  "signedIn": "Accesso effettuato come {name}",
  "signedInAt": "Accesso effettuato come {name} ({by})",
  "signOut": "Esci da ListenBrainz",
  "sendNow": "Invia ora",
  "sending": "Invio degli ascolti a ListenBrainz…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "È uscita l’app RockWheel {version}",
  "button": "Aggiorna",
  "downloading": "Download dell’aggiornamento… {pct}%",
  "installing": "Installazione dell’aggiornamento…",
  "failed": "L’aggiornamento non è stato installato. RockWheel è rimasto com’era.",
  "busy": "Completa ciò che è in corso, poi premi Aggiorna.",
  "moveFirst": "Prima sposta RockWheel nella cartella Applicazioni: da dove si trova ora non può aggiornarsi da solo."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Versione dell’app {version}",
  "line": "{version} · {system}",
  "licence": "Software libero: puoi condividerlo e modificarlo secondo la GNU General Public License, versione 3 o successiva. Il suo codice sorgente è sotto la GPL versione 2 o successiva; l’app è compilata con la libreria per finestre di Tauri, sotto la Licenza Apache 2.0, quindi l’app nel suo insieme è sotto la versione 3 o successiva.",
  "network": "All’apertura chiede a GitHub qual è la versione più recente di RockWheel e la versione più nuova di questa app. Scarica solo i file di quella versione, e una nuova versione dell’app quando scegli Aggiorna. RockWheel non invia da sé nulla su di te, su questo computer o sul tuo iPod. Quando scegli «Invia i registri», salva i registri dell’iPod in uno zip in Download e apre un’email o un’issue su GitHub con la tua nota, il modello dell’iPod, le versioni di RockWheel sull’iPod e di questa app, e il sistema operativo di questo computer. L’invio lo fai tu. Con «Invia i miei ascolti a Last.fm» attivo, i brani riprodotti dal tuo iPod vanno sul tuo account Last.fm.",
  "close": "Chiudi"
 },
 "system": {
  "prompt_check": "RockWheel vuole leggere il disco del tuo iPod, per vedere quale firmware avvia.",
  "prompt_install": "RockWheel vuole controllare il disco del tuo iPod e prepararlo ad avviare RockWheel.",
  "prompt_prepare": "RockWheel vuole preparare il disco del tuo iPod ad avviare RockWheel.",
  "prompt_convert": "RockWheel vuole inizializzare il disco del tuo iPod, formattarlo per Windows e prepararlo ad avviare RockWheel.",
  "prompt_admin_read": "RockWheel vuole leggere direttamente il disco del tuo iPod.",
  "prompt_admin_prepare": "RockWheel vuole preparare il disco del tuo iPod ad avviare RockWheel.",
  "prompt_admin_convert": "RockWheel vuole inizializzare il disco del tuo iPod e formattarlo per Windows.",
  "picker_title": "Scegli la cartella di una versione di RockWheel, o una cartella di compilazione con rockbox.zip",
  "aside_title": "Rinominare la cartella .rockbox?",
  "aside_text": "La cartella .rockbox su questo iPod non è di RockWheel. Verrà rinominata .rockbox-old- seguito dalla data di oggi e resterà sull’iPod. Le sue impostazioni e il suo database non passeranno a RockWheel.",
  "aside_rename": "Rinomina e installa",
  "aside_cancel": "Annulla",
  "plist_apple_events": "RockWheel legge le tue cartelle di playlist da Musica, per mostrarle sul tuo iPod.",
  "plist_removable_volumes": "RockWheel legge quale versione del suo firmware c’è sul tuo iPod.",
  "menu_about": "Informazioni su RockWheel",
  "menu_services": "Servizi",
  "menu_hide": "Nascondi RockWheel",
  "menu_hide_others": "Nascondi altre",
  "menu_show_all": "Mostra tutte",
  "menu_quit": "Esci da RockWheel",
  "menu_file": "File",
  "menu_close_window": "Chiudi finestra",
  "menu_edit": "Composizione",
  "menu_undo": "Annulla",
  "menu_redo": "Ripristina",
  "menu_cut": "Taglia",
  "menu_copy": "Copia",
  "menu_paste": "Incolla",
  "menu_select_all": "Seleziona tutto",
  "menu_view": "Vista",
  "menu_fullscreen": "Attiva modalità a tutto schermo",
  "menu_window": "Finestra",
  "menu_minimize": "Contrai",
  "menu_zoom": "Ingrandisci",
  "menu_help": "Aiuto",
  "menu_send_logs": "Invia i registri dell’iPod…",
  "prompt_remove": "RockWheel vuole rimuovere il suo bootloader dal disco del tuo iPod."
 },
 "eject": {
  "button": "Espelli iPod",
  "label": "Espelli l’iPod",
  "ejecting": {
   "mac": "Espulsione…",
   "windows": "Rimozione sicura…"
  },
  "head": {
   "mac": "L’iPod è stato espulso",
   "windows": "L’iPod è stato rimosso in sicurezza"
  },
  "text": "Ora puoi scollegarlo. RockWheel aggiorna la sua libreria all’avvio, mentre scorre la barra di avanzamento.",
  "textPlain": "Ora puoi scollegarlo.",
  "busy": {
   "mac": "{pid, select, none {{by} sta usando l’iPod, quindi non è stato espulso. Chiudilo, o aspetta un momento, e riprova.} other {{by} (PID {pid}) sta usando l’iPod, quindi non è stato espulso. Chiudilo, o aspetta un momento, e riprova.}}",
   "windows": "{pid, select, none {{by} sta usando l’iPod, quindi non è stato rimosso in sicurezza. Chiudilo, o aspetta un momento, e riprova.} other {{by} (PID {pid}) sta usando l’iPod, quindi non è stato rimosso in sicurezza. Chiudilo, o aspetta un momento, e riprova.}}"
  },
  "busyUnknown": {
   "mac": "Qualcosa sta usando l’iPod, quindi non è stato espulso. Chiudi ogni finestra aperta sull’iPod, aspetta un momento e riprova.",
   "windows": "Qualcosa sta usando l’iPod, quindi non è stato rimosso in sicurezza. Chiudi ogni finestra aperta sull’iPod, aspetta un momento e riprova."
  },
  "failed": {
   "mac": "Impossibile espellere l’iPod: {error}",
   "windows": "Impossibile rimuovere l’iPod in sicurezza: {error}"
  }
 },
 "digitGroup": "1234 12.345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel ha bisogno del formato Windows (FAT32). Passarci cancella tutto sull’iPod; quando RockWheel è installato, una sincronizzazione con iTunes riporta la tua musica.",
  "linux": "RockWheel ha bisogno del formato Windows (FAT32). Passarci cancella tutto sull’iPod; quando RockWheel è installato, una sincronizzazione con il Finder su un Mac o con iTunes su un PC riporta la tua musica."
 },
 "misplacedHead": "Il volume della musica di questo iPod non è dove serve all’iPod classic",
 "misplacedText": "RockWheel si avvia solo dal punto in cui Apple mette il volume. Formattarlo di nuovo lì cancella tutto sull’iPod.",
 "diskModeHead": "Avvia prima l’iPod nella modalità disco di Apple",
 "diskModeText": "Spegni l’iPod (tieni premuto Play). Riaccendilo e tieni subito premuti il tasto centrale e Play finché non appare la schermata della modalità disco. Poi collegalo.",
 "unfinishedHead": "Il passaggio dell’iPod al formato Windows non è finito",
 "unfinishedText": "RockWheel può rifarlo; cancella l’iPod. Non formattarlo in Windows.",
 "versionAsk": {
  "head": "RockWheel non è riuscito a leggere quale software Apple ha questo iPod",
  "text": "Sull’iPod, apri Impostazioni › Info. La riga Versione deve indicare {needs}.",
  "yes": "Indica {needs}"
 },
 "bootloaderReplace": "Il bootloader di RockWheel sostituisce quello di Rockbox: si avvia in silenzio, e Hold avvia il software di Apple.",
 "bootloaderReplaceLater": "Il bootloader di Rockbox, se l’iPod lo ha, resta finché non scegli Reinstalla bootloader… dopo la copia dei file. Quello di RockWheel si avvia in silenzio, e Hold avvia il software di Apple.",
 "reinstall": {
  "button": "Reinstalla bootloader…"
 },
 "remove": {
  "button": "Rimuovi RockWheel…",
  "head": "Rimuovere RockWheel da questo iPod?",
  "text": {
   "mac": "L’iPod avvierà di nuovo il software di Apple. La tua musica resta. Anche la cartella di RockWheel resta: eliminala nel Finder se vuoi.",
   "windows": "L’iPod avvierà di nuovo il software di Apple. La tua musica resta. Anche la cartella di RockWheel resta: eliminala in Esplora file se vuoi.",
   "linux": "L’iPod avvierà di nuovo il software di Apple. La tua musica resta. Anche la cartella di RockWheel resta: eliminala nel tuo gestore di file se vuoi."
  },
  "go": "Rimuovi",
  "done": "RockWheel è stato rimosso",
  "doneText": "D’ora in poi l’iPod avvia il software di Apple. La tua musica è ancora lì."
 },
 "dfu": {
  "head": "Metti l’iPod nella sua modalità di aggiornamento",
  "why": "Il bootloader di RockWheel va nella memoria propria dell’iPod, accanto al software di Apple.",
  "whyRemove": "Il bootloader di RockWheel esce dalla memoria propria dell’iPod, e il software di Apple si avvia come prima.",
  "steps": [
   "Tieni collegato l’iPod.",
   "Attiva l’interruttore Hold, poi disattivalo.",
   "Tieni premuti Menu e il tasto centrale. Dopo circa 6 secondi l’iPod si riavvia.",
   "Continua a tenerli premuti per circa altri 8 secondi, finché lo schermo resta nero. Poi rilascia."
  ],
  "waiting": "In attesa dell’iPod in modalità di aggiornamento…",
  "release": "Rilascia i tasti.",
  "sending": "Invio del bootloader di RockWheel",
  "sendingRemove": "Rimozione del bootloader di RockWheel",
  "listen": "Sentirai un breve bip acuto, poi due bip, grave e acuto, e l’iPod si riavvierà.",
  "restarting": "L’iPod si sta riavviando",
  "done": "Il bootloader di RockWheel è installato",
  "linuxAsk": "Il sistema chiede la password una volta, perché RockWheel possa usare la modalità di aggiornamento dell’iPod fino al riavvio di questo computer.",
  "refused": "L’iPod non ha accettato il bootloader e si avvia come prima. Hai sentito un tono grave, o due?",
  "oneTone": "Un tono",
  "twoTones": "Due toni",
  "refusedOne": "Non è stato modificato nulla. Tieni premuti Menu e il tasto centrale finché l’iPod non si riavvia, poi riprova.",
  "refusedTwo": "Nella memoria dell’iPod non c’è spazio per lui. Invia i log; non è stato modificato nulla.",
  "outcomes": {
   "taken_over": {
    "mac": "Il tuo Mac ha preso l’iPod per primo. Un attimo dopo che un iPod entra in modalità di aggiornamento, macOS vi carica il ripristino di Apple, e RockWheel non può più usarlo. Non è stato modificato nulla. Tieni premuti Menu e il tasto centrale finché l’iPod non si riavvia, poi riprova.",
    "windows": "Il tuo PC ha preso l’iPod per primo. Un attimo dopo che un iPod entra in modalità di aggiornamento, Windows vi carica il ripristino di Apple, e RockWheel non può più usarlo. Non è stato modificato nulla. Tieni premuti Menu e il tasto centrale finché l’iPod non si riavvia, poi riprova."
   },
   "not_sent": "Il bootloader non ha raggiunto l’iPod. Non è stato modificato nulla. Tieni premuti Menu e il tasto centrale finché l’iPod non si riavvia, poi riprova.",
   "damaged": "La memoria di avvio dell’iPod potrebbe essere danneggiata. Ripristinalo nel Finder o in iTunes: questo lo cancella. La tua musica torna con una sincronizzazione.",
   "no_return": "L’iPod non è tornato. Se il suo schermo mostra RockWheel, il bootloader è installato: scegli Sincronizza sull’iPod, oppure imposta Impostazioni › Connessioni › USB su Sincronizza.",
   "no_device": "L’iPod non è comparso in modalità di aggiornamento. Ripeti i passaggi.",
   "driver_missing": "Windows non ha un driver per la modalità di aggiornamento dell’iPod. Installa iTunes dal sito di Apple, poi riprova.",
   "permission": "RockWheel non ha avuto il permesso di usare la modalità di aggiornamento dell’iPod.",
   "several_devices": "Più di un dispositivo è in modalità di aggiornamento. Lascia collegato solo questo iPod, poi riprova.",
   "other_ipod": "Era collegato un altro iPod, quindi non è stato inviato nulla. Lascia collegato solo questo iPod, poi riprova.",
   "wrong_image": "Il bootloader di questi file non è uno di quelli che questo RockWheel invia. Non è stato modificato nulla."
  }
 }
});
