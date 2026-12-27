// RockWheel's window in de: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("de", {
 "checkButton": "iPod prüfen",
 "checking": "Wird geprüft …",
 "fromFolder": "Aus Ordner installieren …",
 "footChecks": "Sucht beim Öffnen nach neuen Versionen",
 "about": "Über",
 "sendLogs": "Protokolle senden …",
 "showIn": {
  "mac": "Im Finder zeigen",
  "windows": "Im Datei-Explorer zeigen",
  "linux": "Im Ordner zeigen"
 },
 "download": "{mb} MB Download",
 "searching": "iPod wird gesucht …",
 "connectHead": "Schließen Sie Ihren iPod an",
 "connectText": {
  "mac": "Schließen Sie ihn mit seinem Kabel an. Mit der Originalfirmware sollte er im Finder erscheinen; falls nicht, aktivieren Sie im Finder zuerst die Verwendung als Festplatte.",
  "windows": "Schließen Sie ihn mit seinem Kabel an. Mit der Originalfirmware sollte er im Datei-Explorer erscheinen; falls nicht, aktivieren Sie in iTunes zuerst „Als Festplatte verwenden“.",
  "linux": "Schließen Sie ihn mit seinem Kabel an. Mit der Originalfirmware sollte er im Dateimanager erscheinen; falls nicht, aktivieren Sie zuerst die Verwendung als Festplatte im Finder auf einem Mac oder in iTunes auf einem PC."
 },
 "moreHead": "Mehr als ein iPod ist angeschlossen",
 "moreText": "{n, plural, one {# iPod ist angeschlossen. Lassen Sie nur den angeschlossen, auf den Sie installieren.} other {# iPods sind angeschlossen. Lassen Sie nur den angeschlossen, auf den Sie installieren.}}",
 "macHead": {
  "mac": "Dieser iPod ist für den Mac formatiert",
  "windows": "Dieser iPod ist nicht für Windows formatiert"
 },
 "macText": {
  "mac": "RockWheel braucht das Windows-Format (FAT32). Der Wechsel löscht alles auf dem iPod; sobald RockWheel installiert ist, bringt eine Synchronisierung mit dem Finder Ihre Musik zurück.",
  "windows": "RockWheel braucht das Windows-Format (FAT32). Stellen Sie den iPod in iTunes auf diesem PC wieder her: Das formatiert ihn mit FAT32 und löscht ihn. Synchronisieren Sie ihn zuerst und installieren Sie dann RockWheel.",
  "linux": "RockWheel braucht das Windows-Format (FAT32), und unter Linux kann diese App das Format noch nicht ändern. Stellen Sie den iPod in iTunes auf einem Windows-PC wieder her (das formatiert ihn als FAT32 und löscht ihn), oder ändern Sie das Format mit RockWheel auf einem Mac. Installieren Sie dann RockWheel."
 },
 "eraseHint": "Nichts wird gelöscht, bevor Sie auf dem nächsten Bildschirm ERASE eingeben.",
 "erase": {
  "head": "Diesen iPod für RockWheel löschen?",
  "text": "{name, select, none {Der Wechsel des iPod zum Windows-Format (FAT32) löscht alles darauf: Musik, Fotos, Podcasts und alle Dateien, die Sie darauf aufbewahren.} other {Der Wechsel von „{name}“ zum Windows-Format (FAT32) löscht alles darauf: Musik, Fotos, Podcasts und alle Dateien, die Sie darauf aufbewahren.}}",
  "steps": {
   "mac": [
    "Synchronisieren Sie ihn zuerst mit dem Finder: Nur so gelangen Wiedergaben und Bewertungen seit der letzten Synchronisierung auf Ihren Mac.",
    "Sobald RockWheel installiert ist, synchronisieren Sie ihn erneut: Ihre Musik kommt von Ihrem Mac zurück. Fotos und Dateien, die nur auf dem iPod sind, nicht."
   ],
   "windows": [
    "Synchronisieren Sie ihn zuerst mit iTunes: Wiedergaben und Bewertungen seit der letzten Synchronisierung erreichen Ihren PC nur so.",
    "Sobald RockWheel installiert ist, synchronisieren Sie ihn erneut: Ihre Musik kommt von Ihrem PC zurück. Fotos und Dateien, die nur auf dem iPod sind, nicht."
   ],
   "linux": [
    "Synchronisieren Sie ihn zuerst mit dem Finder oder iTunes auf dem Computer, mit dem er synchronisiert: Wiedergaben und Bewertungen seit der letzten Synchronisierung erreichen diesen Computer nur so.",
    "Sobald RockWheel installiert ist, synchronisieren Sie ihn dort erneut: Ihre Musik kommt zurück. Fotos und Dateien, die nur auf dem iPod sind, nicht."
   ]
  },
  "stays": "{model, select, photo {Apples Software bleibt auf dem iPod photo, neben RockWheel.} classic {Apples Software bleibt auf dem iPod classic, neben RockWheel.} other {Apples Software bleibt auf dem iPod Video, neben RockWheel.}}",
  "label": "Zum Bestätigen ERASE eingeben",
  "note": {
   "mac": "macOS fragt nach Ihrem Passwort, bevor etwas gelöscht wird. Lassen Sie den iPod verbunden, bis RockWheel meldet, dass es fertig ist.",
   "windows": "Windows fragt nach Ihrer Erlaubnis, bevor etwas gelöscht wird. Lassen Sie den iPod verbunden, bis RockWheel meldet, dass es fertig ist.",
   "linux": "Das System fragt nach Ihrem Passwort, bevor etwas gelöscht wird. Lassen Sie den iPod verbunden, bis RockWheel meldet, dass es fertig ist."
  },
  "cancel": "Abbrechen",
  "button": "Löschen und installieren"
 },
 "noVolumeHead": "Das Musikvolume des iPod fehlt",
 "noVolumeText": {
  "mac": "Der Mac sieht den iPod, hat sein Musikvolume aber nicht aktiviert. Warten Sie einen Moment oder trennen Sie ihn und schließen Sie ihn wieder an. Erscheint er dann noch immer nicht, etwa nach einem Löschen, das nicht fertig wurde, stellen Sie den iPod im Finder wieder her: Wählen Sie ihn aus und klicken Sie auf „iPod wiederherstellen“.",
  "windows": "Windows sieht den iPod, hat ihm aber keinen Laufwerksbuchstaben gegeben. Vielleicht ist er für den Mac formatiert: „iPod prüfen“ sagt es Ihnen.",
  "linux": "Linux sieht den iPod, hat sein Musikvolume aber nicht eingebunden. Öffnen Sie den iPod im Dateimanager, oder trennen Sie ihn und schließen Sie ihn wieder an."
 },
 "cantReadText": {
  "mac": "RockWheel durfte den iPod nicht lesen. Erlauben Sie es in Systemeinstellungen › Datenschutz & Sicherheit › Dateien und Ordner › Wechselmedien.",
  "windows": "RockWheel konnte das Laufwerk des iPod nicht lesen.",
  "linux": "RockWheel konnte das Laufwerk des iPod nicht lesen."
 },
 "classicRemountText": {
  "mac": "Das Musikvolume des iPod ist so eingebunden, dass RockWheel es nicht nutzen kann. RockWheel bindet es neu ein, wenn Sie beginnen.",
  "windows": "Das Musikvolume des iPod ist so eingebunden, dass RockWheel es nicht nutzen kann. RockWheel bindet es neu ein, wenn Sie beginnen.",
  "linux": "Das Musikvolume des iPod ist so eingebunden, dass RockWheel es nicht nutzen kann. RockWheel bindet es neu ein, wenn Sie beginnen; Linux fragt dabei eventuell nach Ihrem Passwort."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} frei}}",
 "gb": "{n} GB",
 "noDevice": "Kein iPod",
 "onYourIpod": "Auf Ihrem iPod",
 "latest": "Neueste",
 "available": "Verfügbar",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Nur Originalfirmware",
 "kindDev": "Entwicklungsversion",
 "kindUnfinished": "Update nicht abgeschlossen",
 "kindOther": "Firmware für einen anderen Player ({target})",
 "noRockWheel": "Keine",
 "versionUnknown": "Unbekannt",
 "latestUnknown": "—",
 "latestOffline": "Prüfung fehlgeschlagen",
 "latestChecking": "Wird geprüft …",
 "noRelease": {
  "offline": "Dieser Computer ist offline, daher kann RockWheel nicht geladen werden. Prüfen Sie die Internetverbindung und versuchen Sie es erneut.",
  "unreachable": "GitHub war nicht erreichbar, daher kann RockWheel nicht geladen werden. Prüfen Sie die Internetverbindung und versuchen Sie es erneut.",
  "answered": "GitHub hat mit einem Fehler geantwortet (HTTP {status}), daher kann RockWheel nicht geladen werden. Versuchen Sie es später erneut."
 },
 "offers": {
  "install": "RockWheel {to} kann installiert werden. Ihre Musik bleibt auf dem iPod, die Originalfirmware ebenfalls.",
  "rockbox": "Rockbox. Seine Einstellungen blieben in einem Ordner namens .rockbox-old erhalten.",
  "update": "Update {from} → {to} verfügbar. Ihre Einstellungen, Ihre Mediathek und Ihre Wiedergabezähler bleiben, wie sie sind.",
  "up_to_date": "Der iPod hat die neueste Version, {version}.",
  "newer": "{version} ist neuer als die neueste Version, {latest}.",
  "development_build": "Eine Entwicklungsversion: Dafür wird von sich aus keine Version angeboten.",
  "unknown_version": "RockWheel, aber seine Version ist nicht lesbar.",
  "no_release": "",
  "not_supported": "Dieser iPod wird nicht unterstützt: RockWheel läuft auf dem iPod Video (5. und 5.5. Generation) und dem iPod photo.",
  "no_build": "Die neueste Version, {version}, hat kein RockWheel für diesen iPod.",
  "finish": "Das Update auf {to} wurde nicht abgeschlossen. Bis dahin startet der iPod seine vorherige Version."
 },
 "go": {
  "install": "RockWheel {to} installieren",
  "update": "Auf {to} aktualisieren",
  "reinstall": "{version} neu installieren",
  "finish": "Update auf {to} abschließen",
  "erase": "Löschen und RockWheel installieren …",
  "remount": "Neu einbinden und fortfahren"
 },
 "passwordNote": {
  "mac": "macOS fragt nach Ihrem Passwort, um die Festplatte des iPod zu lesen. „iPod prüfen“ schreibt nichts.",
  "windows": "Windows fragt nach Ihrer Erlaubnis, um die Festplatte des iPod zu lesen. „iPod prüfen“ schreibt nichts.",
  "linux": "Das System fragt nach Ihrem Passwort, um die Festplatte des iPod zu öffnen. „iPod prüfen“ schreibt nichts."
 },
 "goNote": {
  "mac": "macOS fragt einmal nach Ihrem Passwort, um die Festplatte des iPod zu prüfen.",
  "windows": "Windows fragt einmal nach Ihrer Erlaubnis, um die Festplatte des iPod zu prüfen.",
  "linux": "Das System fragt nach Ihrem Passwort, um die Festplatte des iPod zu öffnen."
 },
 "cancelledNote": {
  "mac": "Abgebrochen. Nichts wurde geändert.",
  "windows": "Abgebrochen. Nichts wurde geändert.",
  "linux": "Abgebrochen. Nichts wurde geändert. Falls Sie für dieses Konto noch kein Passwort festgelegt haben, wie auf einem neuen Steam Deck, öffnen Sie Konsole und geben Sie passwd ein."
 },
 "resultHead": "Prüfergebnisse",
 "resultRaw": "Der vollständige Bericht",
 "cancelled": {
  "mac": "Die Prüfung wurde abgebrochen. Nichts wurde gelesen.",
  "windows": "Die Prüfung wurde abgebrochen. Nichts wurde gelesen.",
  "linux": "Die Prüfung wurde abgebrochen. Nichts wurde gelesen. Falls Sie für dieses Konto noch kein Passwort festgelegt haben, wie auf einem neuen Steam Deck, öffnen Sie Konsole und geben Sie passwd ein."
 },
 "failed": "Die Prüfung ist fehlgeschlagen: {error}",
 "rows": {
  "model": "Modell",
  "format": "Format",
  "bootloader": "Bootloader",
  "partition": "Firmwarepartition",
  "sector": "Sektorgröße",
  "osos": "Firmware-Hauptimage",
  "next": "Nächstes Image",
  "gap": "Platz nach dem Bootloader",
  "maxBoot": "Größter Bootloader an Ort und Stelle",
  "method": "Gelesen über",
  "patcherError": "ipodpatcher",
  "directError": "Direktes Lesen",
  "refused": "Abgelehnt"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Ein anderer iPod (Modell {number})",
 "formatWin": "Windows (FAT32), „winpod“",
 "formatMac": "Mac (HFS+), „macpod“",
 "bootloaderYes": "{name, select, none {Installiert, {n, plural, one {# Byte} other {# Byte}}} other {Installiert, {n, plural, one {# Byte} other {# Byte}} ({name})}}",
 "bootloaderNo": "Nicht installiert",
 "bootloaderUnknown": "Unbekannt: Die Festplatte war nicht lesbar",
 "bytes": "{n, plural, one {# Byte} other {# Byte}}",
 "osos": "bei {offset}, {length} lang, Bootloader bei +{entry}",
 "methods": {
  "authopen": "authopen von macOS",
  "direct": "direktes Lesen",
  "helper": "das Hilfsprogramm",
  "classic": "die Dateien des iPod selbst"
 },
 "run": {
  "headUpdate": "Aktualisierung auf {version}",
  "headFinish": "Update auf {version} wird abgeschlossen",
  "headFolder": "Installation aus einem Ordner",
  "sub": "Lassen Sie den iPod angeschlossen.",
  "files": {
   "now": "{version} wird geladen",
   "nowFolder": "Dateien werden geprüft",
   "done": "Geladen und geprüft",
   "doneFolder": "Dateien geprüft"
  },
  "ipod": {
   "now": "iPod wird geprüft",
   "nowNote": {
    "mac": "macOS fragt nach Ihrem Passwort",
    "windows": "Windows fragt nach Ihrer Erlaubnis",
    "linux": "Das System fragt nach Ihrem Passwort"
   },
   "done": "iPod geprüft",
   "doneNote": "{model, select, photo {iPod photo, bereit für das Update} classic {iPod classic, bereit für das Update} other {iPod Video, bereit für das Update}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, bereit für RockWheel} classic {iPod classic, bereit für RockWheel} other {iPod Video, bereit für RockWheel}}"
  },
  "erase": {
   "now": "Der iPod wird gelöscht und für Windows formatiert",
   "nowNote": "Trennen Sie den iPod nicht",
   "done": "Gelöscht und für Windows formatiert",
   "checked": "{model, select, photo {iPod photo, für Mac formatiert} classic {iPod classic, bereit zum Formatieren} other {iPod Video, für Mac formatiert}}"
  },
  "prepare": {
   "now": "iPod wird für den Start von RockWheel vorbereitet",
   "nowNote": {
    "mac": "",
    "windows": "Windows fragt erneut nach Ihrer Erlaubnis"
   },
   "done": "iPod bereit, RockWheel zu starten",
   "doneNote": "Die eigene Firmware des iPod bleibt ebenfalls"
  },
  "copy": "RockWheel {version} wird kopiert",
  "check": "Kopie wird geprüft",
  "eject": {
   "mac": "Wird ausgeworfen",
   "windows": "Wird sicher entfernt"
  },
  "filesOf": "{total, plural, one {{done} von # Datei} other {{done} von # Dateien}}",
  "mbOf": "{done} von {total} MB",
  "stop": "Stopp",
  "stopping": "Stoppt nach dieser Datei …"
 },
 "done": {
  "head": "RockWheel {version} ist auf Ihrem iPod",
  "ejected": {
   "mac": "Der iPod ist ausgeworfen.",
   "windows": "Der iPod ist sicher entfernt."
  },
  "next": "Trennen Sie den iPod. Er startet von selbst neu in {version}.",
  "firstSteps": {
   "mac": [
    "Trennen Sie den iPod. Startet er nicht von selbst neu, halten Sie Menu und die Mitteltaste gedrückt, bis er neu startet.",
    "Schließen Sie ihn wieder an. Er erscheint im Finder als iPod: Synchronisieren Sie Ihre Musik von dort. Wählen Sie im Finder nicht „Wiederherstellen“: Das löscht den iPod und entfernt RockWheel.",
    "Trennen Sie ihn. Die Mediathek wird eingelesen, während der Fortschrittsbalken läuft."
   ],
   "windows": [
    "Trennen Sie den iPod. Startet er nicht von selbst neu, halten Sie Menu und die Mitteltaste gedrückt, bis er neu startet.",
    "Schließen Sie ihn wieder an. Er erscheint in iTunes als iPod: Synchronisieren Sie Ihre Musik von dort. Wählen Sie in iTunes nicht „Wiederherstellen“: Das löscht den iPod und entfernt RockWheel.",
    "Trennen Sie ihn. Die Mediathek wird eingelesen, während der Fortschrittsbalken läuft."
   ],
   "linux": [
    "Trennen Sie den iPod. Startet er nicht von selbst neu, halten Sie Menu und die Mitteltaste gedrückt, bis er neu startet.",
    "Schließen Sie ihn wieder an. Synchronisieren Sie Ihre Musik mit dem Finder auf einem Mac oder iTunes auf einem PC, oder kopieren Sie Titel im Dateimanager auf ihn: Der iPod nimmt sie in seine Mediathek auf. Stellen Sie ihn nicht wieder her: Das löscht den iPod und entfernt RockWheel.",
    "Trennen Sie ihn. Die Mediathek wird eingelesen, während der Fortschrittsbalken läuft."
   ]
  },
  "convertedStep": "Schließen Sie ihn wieder an. Er erscheint im Finder als iPod: Synchronisieren Sie ihn dort, dann kommt Ihre Musik von Ihrem Mac zurück. Wählen Sie im Finder nicht „Wiederherstellen“: Das löscht den iPod und entfernt RockWheel.",
  "firstNote": "{model, select, photo {Um stattdessen die Originalfirmware zu starten, schalten Sie den Hold-Schalter beim Start ein.} classic {Um stattdessen Apples Software zu starten, schalten Sie den Hold-Schalter beim Start ein.} other {Um stattdessen die Originalfirmware zu starten, etwa für Videos, schalten Sie den Hold-Schalter beim Start ein.}}",
  "rewritten": "{n, plural, one {# Datei wurde zweimal geschrieben: Die erste Kopie las sich nicht gleich zurück.} other {# Dateien wurden zweimal geschrieben: Die erste Kopie las sich nicht gleich zurück.}}",
  "gamesMissing": "Diese Dateien enthalten keine zusätzlichen Spiele, daher blieben die Spiele, wie sie sind.",
  "button": "Fertig",
  "classicNote": {
   "mac": "Wählen Sie im Finder nicht „Aktualisieren“ oder „Wiederherstellen“: Aktualisieren entfernt RockWheels Bootloader, und Wiederherstellen löscht den iPod.",
   "windows": "Wählen Sie in iTunes nicht „Aktualisieren“ oder „Wiederherstellen“: Aktualisieren entfernt RockWheels Bootloader, und Wiederherstellen löscht den iPod.",
   "linux": "Wählen Sie im Finder oder in iTunes nicht „Aktualisieren“ oder „Wiederherstellen“: Aktualisieren entfernt RockWheels Bootloader, und Wiederherstellen löscht den iPod."
  },
  "bootloaderOffered": "Der Bootloader dieses iPod ist vielleicht noch nicht RockWheels eigener: „Bootloader neu installieren …“ bringt ihn über den Update-Modus des iPod hinein.",
  "bootloaderIfApple": "Trennen Sie den iPod. Seine Dateien sind aktualisiert. Startet er danach Apples Software, bringt „Bootloader neu installieren …“ RockWheels Bootloader hinein.",
  "rockboxBootloaderStays": "Trennen Sie den iPod. Seine Dateien sind aktualisiert, und der Bootloader von Rockbox startet sie, falls er da ist. „Bootloader neu installieren …“ ersetzt ihn durch RockWheels Bootloader, der auch hineinkommt, wenn stattdessen Apples Software startet.",
  "descriptionUnread": {
   "mac": "Der Finder zeigt diesen iPod als 120-GB-Modell: RockWheel konnte diesmal nicht lesen, wie sich der iPod selbst beschreibt. Um das zu beheben, verbinden Sie ihn erneut in Apples Festplattenmodus und starten Sie RockWheel.",
   "windows": "iTunes zeigt diesen iPod als 120-GB-Modell: RockWheel konnte diesmal nicht lesen, wie sich der iPod selbst beschreibt. Um das zu beheben, verbinden Sie ihn erneut in Apples Festplattenmodus, starten Sie RockWheel und erlauben Sie es, wenn Windows fragt.",
   "linux": "Der Finder und iTunes zeigen diesen iPod als 120-GB-Modell: RockWheel konnte diesmal nicht lesen, wie sich der iPod selbst beschreibt. Um das zu beheben, verbinden Sie ihn erneut in Apples Festplattenmodus, starten Sie RockWheel und geben Sie Ihr Passwort ein, wenn danach gefragt wird."
  },
  "descriptionUnsaved": {
   "mac": "Der Finder zeigt diesen iPod als 120-GB-Modell: RockWheel konnte nicht speichern, wie sich der iPod selbst beschreibt.",
   "windows": "iTunes zeigt diesen iPod als 120-GB-Modell: RockWheel konnte nicht speichern, wie sich der iPod selbst beschreibt.",
   "linux": "Der Finder und iTunes zeigen diesen iPod als 120-GB-Modell: RockWheel konnte nicht speichern, wie sich der iPod selbst beschreibt."
  }
 },
 "errors": {
  "no_room": {
   "head": "Der iPod braucht {short_mb} MB mehr freien Speicher",
   "text": {
    "mac": "Schaffen Sie Platz (entfernen Sie ein paar Alben im Finder) und versuchen Sie es erneut. Auf dem iPod wurde nichts geändert.",
    "windows": "Schaffen Sie Platz (entfernen Sie ein paar Alben in iTunes) und versuchen Sie es erneut. Auf dem iPod wurde nichts geändert.",
    "linux": "Schaffen Sie Platz (entfernen Sie etwas Musik vom iPod) und versuchen Sie es erneut. Auf dem iPod wurde nichts geändert."
   }
  },
  "download": {
   "head": "RockWheel konnte nicht geladen werden",
   "text": "Prüfen Sie die Internetverbindung und klicken Sie auf „Fortfahren“."
  },
  "damaged": {
   "head": "Der Download ist beschädigt",
   "text": "Die Prüfsummen stimmen nicht, daher wurde nichts kopiert. Versuchen Sie es später erneut."
  },
  "unknown_bootloader": {
   "head": "Der Bootloader ist nicht der erwartete",
   "text": "Diese App kennt den Bootloader dieser Version nicht. Nichts wurde kopiert."
  },
  "missing": {
   "head": "Dieser Ordner hat kein RockWheel für diesen iPod",
   "text": "Wählen Sie einen RockWheel-Versionsordner oder einen Build-Ordner mit rockbox.zip."
  },
  "no_build": {
   "head": "Diese Version hat kein RockWheel für diesen iPod",
   "text": "Installieren Sie aus einem Ordner mit RockWheel für diesen iPod, oder warten Sie auf eine Version, die es hat. Nichts wurde geändert."
  },
  "archive": {
   "head": "Die Dateien sind nicht lesbar",
   "text": "Das Firmware-Archiv ist beschädigt oder nicht RockWheel für diesen iPod. Nichts wurde kopiert."
  },
  "files": {
   "head": "Die Dateien sind nicht lesbar",
   "text": "Kopieren Sie den Bericht für ein Issue."
  },
  "no_ipod": {
   "head": "Der iPod ist nicht angeschlossen",
   "text": "Schließen Sie ihn an und klicken Sie auf „Fortfahren“."
  },
  "no_volume": {
   "head": "Das Musikvolume des iPod fehlt",
   "text": "Warten Sie einen Moment oder trennen Sie den iPod und schließen Sie ihn wieder an, dann klicken Sie auf „Fortfahren“."
  },
  "more_than_one": {
   "head": "Mehr als ein iPod ist angeschlossen",
   "text": "Lassen Sie nur den angeschlossen, auf den Sie installieren."
  },
  "mac_formatted": {
   "head": {
    "mac": "Dieser iPod ist für den Mac formatiert",
    "windows": "Dieser iPod ist nicht für Windows formatiert"
   },
   "text": {
    "mac": "RockWheel braucht das Windows-Format (FAT32). Gehen Sie zurück und wählen Sie „Löschen und RockWheel installieren …“, um es zu ändern. Nichts wurde geändert.",
    "windows": "RockWheel braucht das Windows-Format (FAT32). Stellen Sie den iPod in iTunes auf diesem PC wieder her: Das formatiert ihn mit FAT32 und löscht ihn. Nichts wurde geändert.",
    "linux": "RockWheel braucht das Windows-Format (FAT32), und unter Linux kann diese App das Format noch nicht ändern. Stellen Sie den iPod in iTunes auf einem Windows-PC wieder her, oder ändern Sie das Format mit RockWheel auf einem Mac. Nichts wurde geändert."
   }
  },
  "erase_failed": {
   "head": "Der iPod konnte nicht gelöscht werden",
   "text": "Das neue Format wurde nicht übernommen: Der iPod ist wie vorher, für Mac formatiert, mit Ihrer Musik. Schließen Sie ihn neu an und versuchen Sie es erneut."
  },
  "erase_half": {
   "head": "Der iPod wurde halb gelöscht",
   "text": "Auf seiner Festplatte ist jetzt keines der Formate vollständig. Stellen Sie ihn im Finder wieder her: Wählen Sie den iPod aus und klicken Sie auf „iPod wiederherstellen“; so bekommt er Apples Software und das Mac-Format zurück. Starten Sie RockWheel dann erneut. Sieht der Finder den iPod nicht, versetzen Sie ihn zuerst in den Festplattenmodus: Halten Sie Menu und Select, bis er neu startet, dann Select und Play."
  },
  "format_failed": {
   "head": "Der iPod konnte nicht formatiert werden",
   "text": "Er ist gelöscht, und sein neues Musikvolume konnte nicht geschrieben werden. Stellen Sie ihn im Finder wieder her: Wählen Sie den iPod aus und klicken Sie auf „iPod wiederherstellen“. Starten Sie RockWheel dann erneut."
  },
  "erase_not_seen": {
   "head": "Der Mac hat das neue Format des iPod nicht erkannt",
   "text": "Der iPod ist gelöscht und für Windows formatiert, und Apples Software startet weiterhin darauf. Trennen Sie ihn, schließen Sie ihn erneut an und starten Sie RockWheel: Die Installation geht dort weiter. Sobald RockWheel installiert ist, synchronisieren Sie den iPod mit dem Finder, um Ihre Musik zurückzubekommen."
  },
  "convert_refused": {
   "head": "RockWheel kann das Format dieses iPod nicht ändern",
   "text": "Seine Festplatte ist nicht so aufgeteilt, wie RockWheel es für einen iPod Video, photo oder classic erwartet, daher wurde nichts gelöscht. Kopieren Sie den Bericht für ein Issue."
  },
  "not_supported": {
   "head": "Dieser iPod wird nicht unterstützt",
   "text": "RockWheel läuft auf dem iPod Video (5. und 5.5. Generation), dem iPod photo und dem iPod classic. Nichts wurde geändert."
  },
  "not_supported_layout": {
   "head": "Dieser iPod wird nicht unterstützt",
   "text": {
    "mac": "RockWheel läuft auf dem iPod Video (5. und 5.5. Generation) und dem iPod photo, und die Festplatte dieses iPods ist nicht wie ihre angelegt. Ist er einer von ihnen, stellen Sie ihn im Finder wieder her (das löscht ihn) und installieren Sie dann RockWheel. Nichts wurde geändert.",
    "windows": "RockWheel läuft auf dem iPod Video (5. und 5.5. Generation) und dem iPod photo, und die Festplatte dieses iPods ist nicht wie ihre angelegt. Ist er einer von ihnen, stellen Sie ihn in iTunes oder Apple Devices wieder her (das löscht ihn) und installieren Sie dann RockWheel. Nichts wurde geändert.",
    "linux": "RockWheel läuft auf dem iPod Video (5. und 5.5. Generation) und dem iPod photo, und die Festplatte dieses iPod ist nicht wie ihre aufgeteilt. Falls er einer von ihnen ist, stellen Sie ihn im Finder auf einem Mac oder in iTunes auf einem PC wieder her (das löscht ihn) und installieren Sie dann RockWheel. Nichts wurde geändert."
   }
  },
  "old_firmware": {
   "head": "Dieser iPod braucht zuerst Apples neueste Software",
   "text": {
    "mac": "Er hat Apples Software {has}, RockWheel braucht {needs}. Wählen Sie den iPod im Finder aus und klicken Sie auf „Aktualisieren“, nicht auf „Wiederherstellen“: Aktualisieren behält Ihre Musik. Starten Sie RockWheel dann erneut. Nichts wurde geändert.",
    "windows": "Er hat Apples Software {has}, RockWheel braucht {needs}. Wählen Sie den iPod in iTunes aus und klicken Sie auf „Aktualisieren“, nicht auf „Wiederherstellen“: Aktualisieren behält Ihre Musik. Starten Sie RockWheel dann erneut. Nichts wurde geändert.",
    "linux": "Er hat Apples Software {has}, RockWheel braucht {needs}. Wählen Sie den iPod im Finder auf einem Mac oder in iTunes auf einem PC aus und klicken Sie auf „Aktualisieren“, nicht auf „Wiederherstellen“: Aktualisieren behält Ihre Musik. Starten Sie RockWheel dann erneut. Nichts wurde geändert."
   },
   "classicWhy": "Aktualisieren Sie sie, bevor RockWheel installiert wird: Ein späteres Update entfernt RockWheels Bootloader."
  },
  "unreadable": {
   "head": "Der iPod ist nicht lesbar",
   "text": "Schließen Sie ihn neu an und klicken Sie auf „Fortfahren“."
  },
  "not_allowed": {
   "head": "Das Passwort wurde nicht akzeptiert",
   "text": {
    "mac": "Zum Lesen und Vorbereiten der Festplatte des iPod ist ein Administratorpasswort nötig. Nichts wurde geändert.",
    "windows": "Zum Lesen und Vorbereiten der Festplatte des iPod ist ein Administratorpasswort nötig. Nichts wurde geändert.",
    "linux": "Zum Lesen und Vorbereiten der Festplatte des iPod ist ein Administratorpasswort nötig. Nichts wurde geändert. Falls Sie für dieses Konto noch kein Passwort festgelegt haben, wie auf einem neuen Steam Deck, öffnen Sie Konsole und geben Sie passwd ein."
   }
  },
  "no_password": {
   "head": "Das System konnte nicht nach Ihrem Passwort fragen",
   "text": "Zum Öffnen der Festplatte des iPod ist Ihr Passwort nötig. Auf einem Steam Deck legen Sie zuerst eines fest: Öffnen Sie Konsole und geben Sie passwd ein. Versuchen Sie es dann erneut. Nichts wurde geändert."
  },
  "no_udisks": {
   "head": "RockWheel braucht udisks2",
   "text": "Es findet und öffnet den iPod über udisks2, das auf diesem Computer nicht läuft. Installieren Sie das Paket udisks2 Ihres Systems, oder installieren Sie RockWheel mit dem Skript im Terminal."
  },
  "no_bootloader_file": {
   "head": "Diese Dateien können keinen neuen iPod vorbereiten",
   "text": "Eine Erstinstallation braucht den Bootloader der Version für diesen iPod. Wählen Sie einen Versionsordner oder installieren Sie die neueste Version. Nichts wurde geändert."
  },
  "prepare_refused": {
   "head": "Der iPod kann nicht vorbereitet werden",
   "text": "Seine Firmware ist nicht wie erwartet aufgeteilt. Kopieren Sie den Bericht für ein Issue. Nichts wurde geändert."
  },
  "restore_ipod": {
   "head": "RockWheel lässt sich auf der Firmware dieses iPods nicht installieren",
   "text": {
    "mac": "Seine Firmwarepartition ist so angelegt, dass das Installationsprogramm sie nicht sicher ändern kann, deshalb wurde nichts geändert. Wenn Sie den iPod im Finder wiederherstellen, wird sie neu angelegt: Wählen Sie ihn aus und klicken Sie auf „iPod wiederherstellen“. Das löscht den iPod und entfernt Änderungen, die andere Apps an Apples Software darauf vorgenommen haben; synchronisieren Sie Ihre Musik danach erneut. Installieren Sie dann RockWheel.",
    "windows": "Seine Firmwarepartition ist so angelegt, dass das Installationsprogramm sie nicht sicher ändern kann, deshalb wurde nichts geändert. Wenn Sie den iPod in iTunes oder Apple Devices wiederherstellen, wird sie neu angelegt. Das löscht den iPod und entfernt Änderungen, die andere Apps an Apples Software darauf vorgenommen haben; synchronisieren Sie Ihre Musik danach erneut. Installieren Sie dann RockWheel.",
    "linux": "Seine Firmware-Partition ist so aufgeteilt, dass das Installationsprogramm sie nicht sicher ändern kann, daher wurde nichts geändert. Das Wiederherstellen des iPod im Finder auf einem Mac oder in iTunes auf einem PC teilt sie neu auf. Das löscht den iPod und entfernt Änderungen anderer Apps an Apples Software darauf; spielen Sie Ihre Musik danach wieder auf. Installieren Sie dann RockWheel."
   }
  },
  "cut_short": {
   "head": "Die letzte Installation wurde unterbrochen",
   "text": {
    "mac": "Die Kopie dessen, was diese Installation geändert hat, ist auf diesem Computer beschädigt oder fehlt, deshalb kann RockWheel sie weder abschließen noch rückgängig machen. Die Firmware des iPods ist vielleicht halb geändert: Stellen Sie den iPod im Finder wieder her (auswählen und auf „iPod wiederherstellen“ klicken; das löscht ihn) und installieren Sie dann RockWheel.",
    "windows": "Die Kopie dessen, was diese Installation geändert hat, ist auf diesem Computer beschädigt oder fehlt, deshalb kann RockWheel sie weder abschließen noch rückgängig machen. Die Firmware des iPods ist vielleicht halb geändert: Stellen Sie den iPod in iTunes oder Apple Devices wieder her (das löscht ihn) und installieren Sie dann RockWheel.",
    "linux": "Die Kopie dieses Computers von dem, was diese Installation geändert hat, ist beschädigt oder fehlt, daher kann RockWheel sie weder abschließen noch rückgängig machen. Die Firmware des iPod ist vielleicht halb geändert: Stellen Sie den iPod im Finder auf einem Mac oder in iTunes auf einem PC wieder her (das löscht ihn) und installieren Sie dann RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel konnte keine Sicherung anlegen",
   "text": "Es legt zuerst auf diesem Computer eine Kopie dessen an, was es ändert, und das ging nicht. Nichts wurde geändert."
  },
  "backup_room": {
   "head": "Auf diesem Computer ist kein Platz für die Sicherung",
   "text": "Bevor RockWheel den iPod ändert, legt es auf diesem Computer eine Kopie dessen an, was es ändert, und dafür braucht es {short_mb} MB freien Speicher. Schaffen Sie etwas Platz und drücken Sie „Fortfahren“. Nichts wurde geändert."
  },
  "unmount": {
   "head": "Der iPod wird verwendet",
   "text": "{by, select, none {Schließen Sie alle Fenster mit dem iPod und klicken Sie auf „Fortfahren“. Nichts wurde geändert.} other {{by} verwendet den iPod. Beenden Sie es und klicken Sie auf „Fortfahren“. Nichts wurde geändert.}}"
  },
  "rolled_back": {
   "head": "Der iPod konnte nicht vorbereitet werden",
   "text": "Das Geschriebene las sich nicht gleich zurück, daher hat RockWheel den iPod in den alten Zustand zurückversetzt. Schließen Sie ihn neu an und klicken Sie auf „Fortfahren“, um es erneut zu versuchen."
  },
  "restore_failed": {
   "head": "Der iPod blieb halb vorbereitet",
   "text": "RockWheel hat auf diesem Computer behalten, was es geändert hat. Schließen Sie den iPod neu an und klicken Sie auf „Fortfahren“: Zuerst wird die Änderung abgeschlossen oder rückgängig gemacht. Startet der iPod bis dahin nicht, funktioniert sein Festplattenmodus weiterhin: Halten Sie beim Neustart die Mitteltaste und Play gedrückt."
  },
  "backup_copy": {
   "head": "RockWheel konnte seine Sicherung nicht behalten",
   "text": "Die Sicherung des iPod konnte nicht in den Ordner der App kopiert werden, daher blieb sie dort, wo der Bericht angibt. Kopieren Sie den Bericht für ein Issue."
  },
  "fda_refused": {
   "head": "macOS verweigert die Festplatte des iPod weiterhin",
   "text": "Der Festplattenvollzugriff ist an, und trotzdem hat macOS RockWheel nicht an die Festplatte des iPod gelassen. Kopieren Sie den Bericht für ein Issue. Nichts wurde geändert."
  },
  "prepare_failed": {
   "head": "Der iPod konnte nicht vorbereitet werden",
   "text": "Auf dem iPod wurde nichts geändert. Die Details nennen den Grund; klicken Sie auf „Fortfahren“, um es erneut zu versuchen, und kopieren Sie den Bericht, wenn es wieder passiert."
  },
  "check_unknown": {
   "head": "Die Festplatte des iPod war nicht lesbar",
   "text": "Schließen Sie den iPod neu an und klicken Sie auf „Fortfahren“. Nichts wurde geändert."
  },
  "check_failed": {
   "head": "Der iPod konnte nicht geprüft werden",
   "text": "Schließen Sie den iPod neu an und klicken Sie auf „Fortfahren“. Nichts wurde geändert."
  },
  "ipod_changed": {
   "head": "Der iPod hat gewechselt",
   "text": "Schließen Sie nur den iPod an, mit dem Sie begonnen haben, und versuchen Sie es dann erneut."
  },
  "write": {
   "head": "Das Kopieren wurde unterbrochen",
   "text": "Schließen Sie den iPod neu an und klicken Sie auf „Fortfahren“: Das Update wird von hier aus abgeschlossen. Bis dahin startet der iPod seine vorherige Version."
  },
  "full": {
   "head": "Der iPod ist voll",
   "text": "Schaffen Sie Platz und klicken Sie auf „Fortfahren“. Bis dahin startet der iPod seine vorherige Version."
  },
  "read": {
   "head": "Die Kopie konnte nicht zurückgelesen werden",
   "text": "Schließen Sie den iPod neu an und klicken Sie auf „Fortfahren“, um sie erneut zu prüfen."
  },
  "remount": {
   "head": "Die Kopie konnte nicht geprüft werden",
   "text": "{by, select, none {Schließen Sie alle Finder-Fenster mit dem iPod und klicken Sie auf „Fortfahren“.} other {{by} verwendet den iPod. Beenden Sie es und klicken Sie auf „Fortfahren“.}}",
   "lost": "Das Musikvolume des iPod wurde nicht wieder aktiviert, nachdem RockWheel es für die Prüfung deaktiviert hatte. Schließen Sie den iPod neu an und klicken Sie auf „Fortfahren“, um die Kopie erneut zu prüfen.",
   "otherDisk": "Das Volume des iPod kam auf einem Laufwerk zurück, bei dem RockWheel nicht bestätigen kann, dass es dieser iPod ist, daher wurde nichts davon gelesen. Schließen Sie nur den iPod an, mit dem Sie begonnen haben, und klicken Sie auf „Fortfahren“.",
   "busy": "Das Volume des iPod blieb in Gebrauch und konnte für die Prüfung nicht deaktiviert werden; macOS hat nicht angegeben, wodurch. Beenden Sie alle Apps, die den iPod verwenden könnten, und klicken Sie auf „Fortfahren“."
  },
  "mismatch": {
   "head": "Die Kopie stimmte zweimal nicht",
   "text": "Eine Datei las sich auch nach erneutem Schreiben anders zurück. Die Festplatte des iPod hat vielleicht ein Problem: Kopieren Sie den Bericht für ein Issue und klicken Sie dann auf „Fortfahren“, um es noch einmal zu versuchen."
  },
  "generic": {
   "head": "Etwas ist schiefgegangen",
   "text": "Kopieren Sie den Bericht für ein Issue."
  },
  "afterErase": "Der iPod ist gelöscht und hat jetzt das Windows-Format; Apples Software startet weiterhin darauf. Klicken Sie auf „Fortfahren“, um RockWheel zu installieren. Sobald es installiert ist, synchronisieren Sie den iPod mit dem Finder, um Ihre Musik zurückzubekommen.",
  "erasedNote": "Der iPod ist bereits gelöscht und hat das Windows-Format: Sobald RockWheel installiert ist, synchronisieren Sie ihn mit dem Finder, um Ihre Musik zurückzubekommen.",
  "nothingChanged": "Nichts wurde geändert.",
  "cancelledHead": "Die Passwortabfrage wurde abgebrochen",
  "classic_erase_failed": {
   "head": "Der iPod konnte nicht gelöscht werden",
   "text": "Sein neues Format hat nicht gegriffen: Der iPod ist wie vorher, mit Ihrer Musik. Verbinden Sie ihn erneut und versuchen Sie es noch einmal."
  },
  "classic_unfinished": {
   "head": "Der Wechsel des iPod zum Windows-Format wurde nicht beendet",
   "text": "Der iPod ist gelöscht. Verbinden Sie ihn erneut in Apples Festplattenmodus und starten Sie RockWheel: Es formatiert den iPod noch einmal. Formatieren Sie ihn nicht in Windows."
  },
  "classic_damaged": {
   "head": "Die Festplatte des iPod konnte nicht wiederhergestellt werden",
   "text": "Der iPod ist gelöscht. Stellen Sie ihn im Finder oder in iTunes wieder her: Das formatiert ihn neu, und eine Synchronisierung bringt Ihre Musik zurück. Kopieren Sie den Bericht für ein Issue."
  },
  "classic_not_seen": {
   "head": "Der Computer hat das neue Format des iPod nicht gesehen",
   "text": "Der iPod ist gelöscht und für Windows formatiert. Trennen Sie ihn, verbinden Sie ihn erneut in Apples Festplattenmodus und starten Sie RockWheel: Es installiert von dort aus."
  },
  "remove_failed": {
   "head": "RockWheel konnte nicht entfernt werden",
   "text": "Nichts wurde geändert. Die Details nennen den Grund."
  },
  "remove_damaged": {
   "head": "Die Firmware-Partition des iPod ist vielleicht beschädigt",
   "text": "Das Geschriebene ließ sich nicht zurücklesen, und der alte Inhalt konnte nicht zurückgelegt werden. Stellen Sie den iPod im Finder oder in iTunes wieder her: Das löscht ihn, und eine Synchronisierung bringt Ihre Musik zurück. Kopieren Sie den Bericht für ein Issue."
  },
  "remove_nothing": {
   "head": "Auf diesem iPod ist kein Bootloader von RockWheel",
   "text": "Er startet schon Apples Software. Nichts wurde geändert."
  }
 },
 "stopped": {
  "head": "Gestoppt",
  "text": "Das Update ist nicht abgeschlossen. Bis dahin startet der iPod seine vorherige Version. Die App bietet beim nächsten Mal an, es abzuschließen.",
  "textEarly": "Auf dem iPod wurde nichts geändert."
 },
 "copyReport": "Bericht kopieren",
 "copied": "Kopiert",
 "continueButton": "Fortfahren",
 "finishButton": "Update abschließen",
 "back": "Zurück",
 "details": "Details",
 "fda": {
  "head": "Erlauben Sie RockWheel den Zugriff auf die Festplatte des iPod",
  "text": "macOS hat RockWheel die Festplatte des iPod nicht lesen oder vorbereiten lassen, auch nicht mit Ihrem Passwort. Einmalig ist Festplattenvollzugriff nötig:",
  "steps": [
   "Öffnen Sie Systemeinstellungen › Datenschutz & Sicherheit › Festplattenvollzugriff.",
   "Schalten Sie RockWheel ein. Steht es nicht in der Liste, fügen Sie es mit + hinzu: Es liegt im Ordner „Programme“.",
   "Wenn macOS anbietet, RockWheel zu beenden, lassen Sie es zu und öffnen Sie es wieder.",
   "Klicken Sie auf „Erneut versuchen“."
  ],
  "open": "Datenschutz & Sicherheit öffnen",
  "again": "Erneut versuchen",
  "note": "RockWheel nutzt diesen Zugriff nur für die Festplatte des iPod. Sie können ihn danach wieder ausschalten."
 },
 "options": {
  "head": "Optionen",
  "games": {
   "title": "Zusätzliche Spiele",
   "text": "Acht Spiele von Rockbox in Extras › Spiele, mit jedem Update aktuell gehalten.",
   "always": "{games} sind immer dabei.",
   "pendingOn": "Die zusätzlichen Spiele werden beim Installieren oder Aktualisieren hinzugefügt.",
   "pendingOff": "Die zusätzlichen Spiele werden beim Installieren oder Aktualisieren entfernt.",
   "pendingAdd": "{n, plural, one {{games} wird beim Installieren oder Aktualisieren hinzugefügt.} other {{games} werden beim Installieren oder Aktualisieren hinzugefügt.}}",
   "pendingDrop": "{n, plural, one {{games} wird beim Installieren oder Aktualisieren entfernt.} other {{games} werden beim Installieren oder Aktualisieren entfernt.}}",
   "noIpod": "Schließen Sie den iPod an, um zu wählen.",
   "noGames": "Die neueste Version hat keine zusätzlichen Spiele für diesen iPod.",
   "names": {
    "2048": "2048",
    "bubbles": "Bubbles",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Brick",
    "solitaire": "Solitär",
    "jewels": "Juwelen",
    "minesweeper": "Minesweeper",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Playlist-Ordner",
   "text": {
    "mac": "Der Finder synchronisiert keine Playlist-Ordner auf diesen iPod. Übertragen Sie sie aus Musik, dann erscheinen sie nach der nächsten Synchronisierung.",
    "windows": "iTunes synchronisiert keine Playlist-Ordner auf diesen iPod. Übertragen Sie sie aus iTunes, dann erscheinen sie nach der nächsten Synchronisierung."
   },
   "more": {
    "mac": "Wenn Sie Ihre Ordner ändern, übertragen Sie sie erneut. Nur die Namen der Ordner und welche Playlists darin liegen, gehen auf den iPod.",
    "windows": "Wenn Sie Ihre Ordner ändern, übertragen Sie sie erneut. Nur die Namen der Ordner und welche Playlists darin liegen, gehen auf den iPod."
   },
   "hint": {
    "mac": "macOS fragt einmal, ob RockWheel Ihre Playlists in Musik lesen darf.",
    "windows": "Dafür braucht es iTunes von der Apple-Website: Die Version aus dem Microsoft Store ist nicht lesbar."
   },
   "go": {
    "mac": "Aus Musik übertragen",
    "windows": "Aus iTunes übertragen"
   },
   "reading": {
    "mac": "Ihre Playlists in Musik werden gelesen …",
    "windows": "Ihre Playlists in iTunes werden gelesen …"
   },
   "done": "{folders, plural, one {# Ordner mit {playlists, plural, one {# Playlist} other {# Playlists}} wurde auf den iPod übertragen. Er erscheint nach der nächsten Synchronisierung.} other {# Ordner mit {playlists, plural, one {# Playlist} other {# Playlists}} wurden auf den iPod übertragen. Sie erscheinen nach der nächsten Synchronisierung.}}",
   "none": {
    "mac": "Musik hat keine Playlist-Ordner, daher wurde nichts geschrieben: Der iPod behält seine Ordner. Wenn Musik gerade erst geöffnet wurde, warten Sie, bis Ihre Mediathek geladen ist, und versuchen Sie es dann erneut.",
    "windows": "iTunes hat keine Playlist-Ordner, daher wurde nichts geschrieben: Der iPod behält seine Ordner. Wenn iTunes gerade erst geöffnet wurde, warten Sie, bis Ihre Mediathek geladen ist, und versuchen Sie es dann erneut."
   },
   "needsRockWheel": "Installieren Sie zuerst RockWheel, denn die Ordner kommen in seinen eigenen Ordner auf dem iPod.",
   "openAutomation": "Datenschutz & Sicherheit öffnen",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel darf Musik nicht lesen. Schalten Sie in Systemeinstellungen › Datenschutz & Sicherheit › Automation unter RockWheel „Musik“ ein und versuchen Sie es erneut. Nichts wurde geschrieben.",
     "windows": "iTunes hat abgelehnt. Nichts wurde geschrieben."
    },
    "no_answer": {
     "mac": "Musik hat nicht geantwortet. Öffnen Sie Musik, schließen Sie alle Fenster, die es zeigt, und versuchen Sie es erneut. Nichts wurde geschrieben.",
     "windows": "iTunes hat nicht geantwortet. Öffnen Sie iTunes, schließen Sie alle Fenster, die es zeigt, und versuchen Sie es erneut. Nichts wurde geschrieben."
    },
    "no_itunes": "iTunes war nicht erreichbar. Installieren Sie iTunes von der Apple-Website (die Version aus dem Microsoft Store ist nicht lesbar), öffnen Sie es einmal und versuchen Sie es erneut. Nichts wurde geschrieben.",
    "unreadable": {
     "mac": "Die Antwort von Musik war nicht lesbar. Nichts wurde geschrieben.",
     "windows": "Die Antwort von iTunes war nicht lesbar. Nichts wurde geschrieben."
    },
    "failed": {
     "mac": "Die Playlists in Musik konnten nicht gelesen werden. Nichts wurde geschrieben.",
     "windows": "Die Playlists in iTunes konnten nicht gelesen werden. Nichts wurde geschrieben."
    },
    "no_rockwheel": "Installieren Sie zuerst RockWheel: Die Ordner kommen in seinen eigenen Ordner auf dem iPod. Nichts wurde geschrieben.",
    "no_ipod": "Schließen Sie den iPod an und versuchen Sie es erneut. Nichts wurde geschrieben.",
    "more_than_one": "Mehr als ein iPod ist angeschlossen. Lassen Sie nur einen angeschlossen und versuchen Sie es erneut. Nichts wurde geschrieben.",
    "mac_formatted": "Dieser iPod braucht zuerst das Windows-Format (FAT32). Nichts wurde geschrieben.",
    "no_volume": "Das Musikvolume des iPod fehlt. Warten Sie einen Moment und versuchen Sie es erneut. Nichts wurde geschrieben.",
    "ipod_changed": "Der iPod hat gewechselt, während die Playlists gelesen wurden. Schließen Sie ihn wieder an und versuchen Sie es erneut. Nichts wurde geschrieben.",
    "write": "Die Ordner konnten nicht auf den iPod geschrieben werden. Schließen Sie ihn neu an und übertragen Sie sie erneut.",
    "generic": "Etwas ist schiefgegangen. Nichts wurde geschrieben."
   }
  },
  "covers": {
   "title": "Cover",
   "line": {
    "awaitingSync": "Cover sind noch nicht synchronisiert. Synchronisieren Sie Ihren iPod.",
    "waiting": "{n, plural, one {# Cover ist noch nicht synchronisiert. Synchronisieren Sie erneut.} other {# Cover sind noch nicht synchronisiert. Synchronisieren Sie erneut.}}",
    "cantShow": "{n, plural, one {# Cover kann auf dem iPod nicht gezeigt werden. Klicken Sie auf die Taste unten, um eine Kopie zu erstellen, die er zeigen kann.} other {# Cover können auf dem iPod nicht gezeigt werden. Klicken Sie auf die Taste unten, um Kopien zu erstellen, die er zeigen kann.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# Titel hat kein Cover in Musik. Fügen Sie es in Musik hinzu und synchronisieren Sie dann.} other {# Titel haben kein Cover in Musik. Fügen Sie es in Musik hinzu und synchronisieren Sie dann.}}",
     "windows": "{n, plural, one {# Titel hat kein Cover in iTunes. Fügen Sie es in iTunes hinzu und synchronisieren Sie dann.} other {# Titel haben kein Cover in iTunes. Fügen Sie es in iTunes hinzu und synchronisieren Sie dann.}}",
     "linux": "{n, plural, one {# Titel hat kein Cover in der App, mit der Sie synchronisieren. Fügen Sie es dort hinzu und synchronisieren Sie dann.} other {# Titel haben kein Cover in der App, mit der Sie synchronisieren. Fügen Sie es dort hinzu und synchronisieren Sie dann.}}"
    },
    "blurry": "Einige Cover wirken im Hauptmenü unscharf. Wählen Sie auf dem iPod „Synchronisierte Cover neu aufbauen“ und synchronisieren Sie dann.",
    "allFine": "Alle Cover sind auf dem iPod."
   },
   "go": "Cover für manuell hinzugefügte Titel erstellen",
   "goCount": "{n, plural, one {Cover für # manuell hinzugefügten Titel erstellen} other {Cover für # manuell hinzugefügte Titel erstellen}}",
   "synced": "Synchronisierte Titel erhalten ihre Cover von Ihrem Computer.",
   "allSynced": "Alle Titel auf diesem iPod sind synchronisiert. Ihre Cover kommen von Ihrem Computer."
  },
  "extcovers": {
   "hint": "Die Bilder stammen aus den Titeln selbst oder aus cover.jpg oder folder.jpg daneben.",
   "stop": "Stopp",
   "stopping": "Wird gestoppt …",
   "reading": "Titel auf dem iPod werden gelesen …",
   "readingCount": "Titel auf dem iPod werden gelesen … {done} von {total}",
   "making": "Cover werden erstellt … {done} von {total}",
   "writing": "Cover werden auf den iPod geschrieben …",
   "done": "{n, plural, one {# Cover ist auf dem iPod.} other {# Cover sind auf dem iPod.}}",
   "leftOut": "{n, plural, one {# passte nicht mehr. Der iPod erstellt es selbst, wenn er kann.} other {# passten nicht mehr. Der iPod erstellt die, die er kann, selbst.}}",
   "clashing": "{n, plural, one {# Bild bleibt dem iPod überlassen: Es beginnt und endet wie ein anderes, und der iPod würde sie verwechseln.} other {# Bilder bleiben dem iPod überlassen: Jedes beginnt und endet wie ein anderes, und der iPod würde sie verwechseln.}}",
   "undecodable": "{n, plural, one {# Bild konnte nicht gelesen werden.} other {# Bilder konnten nicht gelesen werden.}}",
   "eject": "Werfen Sie ihn aus, dann erscheinen sie, sobald er seine Mediathek aktualisiert hat.",
   "noPictures": "Keiner der manuell hinzugefügten Titel hat ein Bild, weder im Titel noch daneben.",
   "allKnown": "Der iPod hat die Cover aller manuell hinzugefügten Titel bereits.",
   "knownRest": "Die übrigen hat der iPod bereits.",
   "unreadable": "Die Bilder dieser Titel konnten nicht gelesen werden. Nichts wurde geschrieben.",
   "noRoom": "Auf dem iPod ist kein Platz für die Cover. Schaffen Sie Platz und versuchen Sie es erneut. Nichts wurde geschrieben.",
   "stopped": "Gestoppt. Nichts wurde geschrieben.",
   "needsRockWheel": "Installieren Sie zuerst RockWheel, denn die Cover kommen in seinen eigenen Ordner auf dem iPod.",
   "errors": {
    "older": "Aktualisieren Sie zuerst RockWheel: Die Version auf diesem iPod übernimmt keine Cover vom Computer. Nichts wurde geschrieben.",
    "read": "Die Titel auf dem iPod konnten nicht gelesen werden. Schließen Sie ihn neu an und versuchen Sie es erneut. Nichts wurde geschrieben.",
    "not_allowed": "macOS lässt RockWheel den iPod nicht lesen: Erlauben Sie es in Systemeinstellungen › Datenschutz & Sicherheit › Dateien und Ordner › RockWheel › Wechselmedien. Nichts wurde geschrieben.",
    "not_allowed_old": "macOS lässt RockWheel den iPod nicht lesen: Erlauben Sie es in Systemeinstellungen › Sicherheit › Datenschutz › Dateien und Ordner › RockWheel › Wechselmedien. Nichts wurde geschrieben.",
    "write": "Die Cover konnten nicht auf den iPod geschrieben werden. Schließen Sie ihn neu an und versuchen Sie es erneut."
   }
  },
  "damaged": {
   "title": "Beschädigte Dateien",
   "none": "Der iPod hat keine beschädigten Dateien bemerkt.",
   "songs": "{n, plural, one {# Titel ist beschädigt.} other {# Titel sind beschädigt.}}",
   "albums": "{n, plural, one {Die Cover von # Album sind beschädigt.} other {Die Cover von # Alben sind beschädigt.}}",
   "both": "{songs, plural, one {# Titel} other {# Titel}} und {albums, plural, one {die Cover von # Album} other {die Cover von # Alben}} sind beschädigt.",
   "pictures": "{n, plural, one {Der iPod kann # Bild nicht lesen.} other {Der iPod kann # Bilder nicht lesen.}}",
   "review": "Ansehen …",
   "under": {
    "mac": "RockWheel findet beschädigte Dateien in den Protokollen, die der iPod bei jedem Verbinden schreibt. Die Liste bleibt auf diesem Mac.",
    "windows": "RockWheel findet beschädigte Dateien in den Protokollen, die der iPod bei jedem Verbinden schreibt. Die Liste bleibt auf diesem PC.",
    "linux": "RockWheel findet beschädigte Dateien in den Protokollen, die der iPod bei jedem Verbinden schreibt. Die Liste bleibt auf diesem Computer."
   }
  },
  "language": {
   "title": "Sprache",
   "automatic": "Automatisch: {language}"
  }
 },
 "logs": {
  "head": "Protokolle des iPod senden",
  "sub": "RockWheel legt diese Dateien vom iPod als ein ZIP in Ihren Ordner „Downloads“. Das ZIP senden Sie selbst, per E-Mail oder über GitHub.",
  "what": {
   "health": "Fehler, Batterie, Ruhezustand und Prozessortakt",
   "crash": "Abstürze und Hänger",
   "accessory": "Nachrichten zwischen dem iPod und einem Auto, Dock oder einer Fernbedienung",
   "drive": "Modell und Funktionen der Festplatte, ohne Seriennummer",
   "older": "frühere Einträge von {name}"
  },
  "tooBig": "über 1 MB, weggelassen",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "etwa {size}",
  "hide": "Titelnamen und Pfade weglassen",
  "named": "{n, plural, =0 {Keine Zeile enthält den Namen eines Titels, Albums oder einer Datei.} one {# Zeile enthält den Namen eines Titels, Albums oder einer Datei. Aus dem Namen wird <song 1>, <album 1> oder Ähnliches.} other {# Zeilen enthalten Namen von Titeln, Alben oder Dateien. Aus den Namen werden <song 1>, <album 1> und so weiter.}}",
  "car": "Namen in den Nachrichten zwischen dem iPod und einem Auto werden ebenfalls weggelassen.",
  "githubHides": "Für GitHub werden Titelnamen und Pfade immer weggelassen.",
  "note": "Was ist passiert? (optional)",
  "notePublic": "Auf GitHub ist Ihre Notiz öffentlich. Aus ihr werden Titel und Text des Issues.",
  "placeholder": "Zum Beispiel: Der iPod blieb beim Öffnen von Cover Flow hängen.",
  "preview": "Zeigen, was gesendet wird",
  "legend": "Markierte Wörter stehen für Namen. Der Rest ist genau so, wie der iPod ihn geschrieben hat.",
  "legendRaw": "Das ist genau so, wie der iPod es geschrieben hat.",
  "ways": "Eine E-Mail geht nur an den Autor von RockWheel. Ein GitHub-Issue und die Protokolle darin kann jeder lesen.",
  "cancel": "Abbrechen",
  "github": "GitHub-Issue öffnen",
  "email": "E-Mail erstellen",
  "done": "Fertig",
  "reading": "Protokolle auf dem iPod werden gelesen …",
  "busy": "Warten Sie, bis RockWheel mit dem iPod fertig ist, und versuchen Sie es dann erneut.",
  "readFailed": "Die Protokolle konnten nicht vom iPod gelesen werden. Verbinden Sie ihn neu und versuchen Sie es dann erneut.",
  "none": "Dieser iPod hat noch keine Protokolle.",
  "saveFailed": "Das ZIP konnte nicht in Ihrem Ordner „Downloads“ gesichert werden.",
  "saved": "{hidden, select, yes {{zip} liegt in „Downloads“, ohne Titelnamen und Pfade.} other {{zip} liegt in „Downloads“, mit den Protokollen genau so, wie der iPod sie geschrieben hat.}}",
  "mail": {
   "head": "Ihre E-Mail ist bereit",
   "composed": {
    "mac": "In Mail ist eine neue Nachricht an den Autor von RockWheel, mit dem ZIP und Ihrer Notiz. Prüfen Sie die Nachricht und klicken Sie dann in Mail auf „Senden“.",
    "windows": "In Ihrem Mailprogramm ist eine neue Nachricht an den Autor von RockWheel, mit dem ZIP und Ihrer Notiz. Prüfen Sie die Nachricht und senden Sie sie dann."
   },
   "composedNote": "In Ihrem Mailprogramm ist eine neue Nachricht an den Autor von RockWheel, mit Ihrer Notiz. Prüfen Sie die Nachricht und senden Sie sie dann.",
   "ifMissing": "Wenn das ZIP nicht in der Nachricht ist, ziehen Sie es aus dem Ordner „Downloads“ hinein.",
   "dragIn": "Ziehen Sie das ZIP aus dem Ordner „Downloads“ in die Nachricht.",
   "anyAccount": "Sie können das ZIP auch von jedem E-Mail-Konto an {address} senden.",
   "noApp": "Es wurde kein Mailprogramm geöffnet. Senden Sie das ZIP von einem beliebigen E-Mail-Konto an {address}."
  },
  "issue": {
   "head": "Issue auf GitHub fertigstellen",
   "opened": "In Ihrem Browser ist ein neues Issue geöffnet. Ihre Notiz, das Modell des iPod und beide Versionen sind schon eingetragen.",
   "noBrowser": "Der Browser wurde nicht geöffnet. Erstellen Sie ein Issue unter {address} und ziehen Sie dann das ZIP in seinen Text.",
   "steps": [
    "Melden Sie sich bei GitHub an, wenn es danach fragt.",
    "Ziehen Sie das ZIP aus dem Ordner „Downloads“ in den Text des Issues.",
    "Klicken Sie auf „Create“."
   ],
   "publicHead": "Das Issue ist öffentlich.",
   "public": "Jeder kann es und die Protokolle lesen, daher werden Titelnamen und Pfade für GitHub immer weggelassen."
  }
 },
 "report": {
  "head": "Beschädigte Dateien auf dem iPod",
  "sub": "{since, select, none {Wenn Sie eine Datei reparieren, verschwindet sie nach der nächsten Aktualisierung der Mediathek auf dem iPod aus dieser Liste.} other {Vom iPod gefunden seit dem {since}. Wenn Sie eine Datei reparieren, verschwindet sie nach der nächsten Aktualisierung der Mediathek auf dem iPod aus dieser Liste.}}",
  "synced": "Synchronisiert",
  "syncedSongs": "{n, plural, one {# synchronisierter Titel} other {# synchronisierte Titel}}",
  "how": "{how, select, before {stoppte vor dem ersten Ton} after {stoppte, nachdem er zu spielen begann} other {seine Tags waren nicht lesbar}}",
  "now": "{now, select, gone {seitdem gelöscht} other {seitdem ersetzt}}",
  "picture": "{p, select, folder {das Bild des Ordners} other {das Bild im Titel}}",
  "frozeFile": "Eine {format}-Datei mit {size}",
  "songs": "{n, plural, one {# Titel} other {# Titel}}",
  "songsNamed": "{n, plural, one {# Titel genannt} other {# Titel genannt}}",
  "allOf": "{n, plural, one {sein einziger Titel} other {alle # Titel}}",
  "ofIts": "{n} von {total, plural, one {# Titel} other {# Titeln}} darin",
  "more": {
   "songs": "{n, plural, one {# weiteren Titel zeigen} other {# weitere Titel zeigen}}",
   "files": "{n, plural, one {# weitere Datei zeigen} other {# weitere Dateien zeigen}}",
   "albums": "{n, plural, one {# weiteres Album zeigen} other {# weitere Alben zeigen}}",
   "pictures": "{n, plural, one {# weiteres Bild zeigen} other {# weitere Bilder zeigen}}"
  },
  "named": {
   "plays": "{n, plural, one {Der iPod nennt nur wenige Titel auf einmal, daher hat # weiterer fehlgeschlagener Versuch keinen Namen.} other {Der iPod nennt nur wenige Titel auf einmal, daher haben # weitere fehlgeschlagene Versuche keinen Namen.}}",
   "albums": "{total, plural, one {Der iPod hat {n} von # Album genannt. Ein Neuaufbau repariert es.} other {Der iPod hat die ersten {n} der # Alben genannt. Ein Neuaufbau repariert alle.}}",
   "some": "{total, plural, one {Der iPod hat {n} von # genannt. Er nennt nur wenige auf einmal. Reparieren Sie diese und werfen Sie den iPod aus. Verbinden Sie ihn nach der Aktualisierung seiner Mediathek erneut, um die nächsten zu sehen.} other {Der iPod hat {n} der # genannt. Er nennt nur wenige auf einmal. Reparieren Sie diese und werfen Sie den iPod aus. Verbinden Sie ihn nach der Aktualisierung seiner Mediathek erneut, um die nächsten zu sehen.}}",
   "list": "{total, plural, one {Die Liste des iPod nennt {n} von #. Wenn Sie diese repariert haben, listet die nächste Aktualisierung der Mediathek den Rest.} other {Die Liste des iPod nennt {n} der #. Wenn Sie diese repariert haben, listet die nächste Aktualisierung der Mediathek den Rest.}}"
  },
  "groups": {
   "left_out": {
    "title": "Titel, die nicht in der Mediathek sind",
    "text": "{n, plural, one {Der iPod kann seine Tags nicht lesen und zeigt ihn deshalb nicht in „Musik“. Er wurde ohne Synchronisierung auf den iPod kopiert.} other {Der iPod kann ihre Tags nicht lesen und zeigt sie deshalb nicht in „Musik“. Sie wurden ohne Synchronisierung auf den iPod kopiert.}}",
    "advice": "Ersetzen Sie die Datei durch eine intakte Kopie oder löschen Sie sie. Der iPod liest sie bei der nächsten Aktualisierung der Mediathek erneut."
   },
   "not_played": {
    "title": "Titel, die nicht spielten",
    "text": "{n, plural, one {Der iPod konnte ihn wegen eines Fehlers in der Datei nicht abspielen.} other {Der iPod konnte sie wegen Fehlern in den Dateien nicht abspielen.}}",
    "advice": {
     "mac": "{has, select, synced {Spielen Sie den Titel in Musik auf diesem Mac. Spielt er dort auch nicht, ist der Titel selbst beschädigt. Ersetzen Sie ihn dann in Musik und synchronisieren Sie. Spielt er, senden Sie die Protokolle des iPod.} sideloaded {Ersetzen Sie die Datei durch eine intakte Kopie oder löschen Sie sie.} other {Spielen Sie einen synchronisierten Titel in Musik auf diesem Mac. Spielt er dort auch nicht, ist der Titel selbst beschädigt. Ersetzen Sie ihn dann in Musik und synchronisieren Sie. Spielt er, senden Sie die Protokolle des iPod. Ersetzen Sie eine manuell hinzugefügte Datei durch eine intakte Kopie oder löschen Sie sie.}}",
     "windows": "{has, select, synced {Spielen Sie den Titel in iTunes auf diesem PC. Spielt er dort auch nicht, ist der Titel selbst beschädigt. Ersetzen Sie ihn dann in iTunes und synchronisieren Sie. Spielt er, senden Sie die Protokolle des iPod.} sideloaded {Ersetzen Sie die Datei durch eine intakte Kopie oder löschen Sie sie.} other {Spielen Sie einen synchronisierten Titel in iTunes auf diesem PC. Spielt er dort auch nicht, ist der Titel selbst beschädigt. Ersetzen Sie ihn dann in iTunes und synchronisieren Sie. Spielt er, senden Sie die Protokolle des iPod. Ersetzen Sie eine manuell hinzugefügte Datei durch eine intakte Kopie oder löschen Sie sie.}}",
     "linux": "{has, select, synced {Spielen Sie den Titel in der App, mit der Sie synchronisieren. Spielt er dort auch nicht, ist der Titel selbst beschädigt. Ersetzen Sie ihn dann dort und synchronisieren Sie. Spielt er, senden Sie die Protokolle des iPod.} sideloaded {Ersetzen Sie die Datei durch eine intakte Kopie oder löschen Sie sie.} other {Spielen Sie einen synchronisierten Titel in der App, mit der Sie synchronisieren. Spielt er dort auch nicht, ist der Titel selbst beschädigt. Ersetzen Sie ihn dann dort und synchronisieren Sie. Spielt er, senden Sie die Protokolle des iPod. Ersetzen Sie eine manuell hinzugefügte Datei durch eine intakte Kopie oder löschen Sie sie.}}"
    }
   },
   "froze": {
    "title": "Dateien, bei denen der iPod hängen blieb",
    "text": "{n, plural, one {Der iPod blieb hängen oder startete neu, während er die Tags dieser Datei las. Er lässt die Datei jetzt aus der Mediathek weg, bis sie sich ändert.} other {Der iPod blieb hängen oder startete neu, während er die Tags dieser Dateien las. Er lässt sie jetzt aus der Mediathek weg, bis sie sich ändern.}}",
    "advice": "Ersetzen Sie die Datei durch eine intakte Kopie oder löschen Sie sie."
   },
   "noise": {
    "title": "Alben mit beschädigten synchronisierten Covern",
    "text": "{n, plural, one {Einige der Cover, die für dieses Album auf den iPod synchronisiert wurden, sind beschädigt. Der iPod zeigt eine andere intakte Kopie eines Covers, wenn er eine hat, und sonst kein Cover.} other {Einige der Cover, die für diese Alben auf den iPod synchronisiert wurden, sind beschädigt. Der iPod zeigt eine andere intakte Kopie eines Covers, wenn er eine hat, und sonst kein Cover.}}",
    "advice": "Wählen Sie auf dem iPod „Synchronisierte Cover neu aufbauen“ und synchronisieren Sie dann. Diese Synchronisierung kopiert jedes Cover erneut und kann eine Weile dauern."
   },
   "cant_show": {
    "title": "Cover, die der iPod nicht zeigen kann",
    "text": "{n, plural, one {Bei diesem manuell hinzugefügten Titel ist das Bild ein PNG oder progressives JPEG, und solche kann der iPod nicht zeigen.} other {Bei diesen manuell hinzugefügten Titeln sind die Bilder PNG oder progressives JPEG, und solche kann der iPod nicht zeigen.}}",
    "advice": "RockWheel kann Kopien erstellen, die der iPod zeigen kann."
   },
   "pictures": {
    "title": "Bilder, die der iPod nicht lesen kann",
    "text": "{n, plural, one {Dieses Bild eines manuell hinzugefügten Titels ist beschädigt oder in einem Format, das der iPod nicht liest.} other {Diese Bilder manuell hinzugefügter Titel sind beschädigt oder in einem Format, das der iPod nicht liest.}}",
    "advice": "Öffnen Sie das Bild in einem Bildbearbeitungsprogramm und sichern Sie es erneut als JPEG."
   }
  },
  "unplugged": "{n, plural, one {Der iPod wurde einmal ohne Auswerfen getrennt, nachdem der Computer auf ihn geschrieben hatte. Werfen Sie ihn aus, bevor Sie ihn trennen, denn eine Datei, die noch geschrieben wird, kann beschädigt werden.} other {Der iPod wurde #-mal ohne Auswerfen getrennt, nachdem der Computer auf ihn geschrieben hatte. Werfen Sie ihn aus, bevor Sie ihn trennen, denn eine Datei, die noch geschrieben wird, kann beschädigt werden.}}",
  "limits": "Diese Liste enthält nur, was der iPod bemerkt hat. Ein MP3 spielt über eine beschädigte Stelle hinweg weiter, und andere beschädigte Titel findet der iPod erst, wenn er sie abspielt."
 },
 "lastfm": {
  "send": "Meine Wiedergaben an Last.fm senden",
  "text": {
   "mac": "Wenn Sie einen iPod mit RockWheel verbinden, gehen die darauf gespielten Titel an Ihr Last.fm-Konto. Solange das aktiv ist, zeigt RockWheel ein Symbol in der Menüleiste.",
   "windows": "Wenn Sie einen iPod mit RockWheel verbinden, gehen die darauf gespielten Titel an Ihr Last.fm-Konto. Solange das aktiv ist, zeigt RockWheel ein Symbol im Infobereich."
  },
  "signingIn": "Erlauben Sie RockWheel auf der Seite von Last.fm in Ihrem Browser und kommen Sie dann hierher zurück.",
  "openPage": "Seite erneut öffnen",
  "cancel": "Abbrechen",
  "signInFailed": "Die Anmeldung hat nicht geklappt: {error}",
  "failed": "Das Senden hat nicht geklappt: {error}",
  "loginFailed": "„Bei der Anmeldung starten“ ließ sich nicht ändern: {error}",
  "moveFirst": "Verschieben Sie RockWheel zuerst in den Ordner „Programme“: Der Last.fm-Helfer startet bei der Anmeldung von dort, wo RockWheel liegt.",
  "move": "In „Programme“ verschieben",
  "moveFailed": "RockWheel ließ sich nicht verschieben: {error}",
  "moveDenied": "macOS hat RockWheel nicht erlaubt, die Kopie im Ordner „Programme“ zu ändern. Ziehen Sie RockWheel selbst dorthin oder erlauben Sie es in Systemeinstellungen › Datenschutz & Sicherheit › App-Verwaltung und versuchen Sie es erneut.",
  "moveNotYours": "Die Kopie von RockWheel im Ordner „Programme“ gehört einem anderen Benutzer oder macOS, daher kann diese sie nicht ersetzen. Ziehen Sie RockWheel selbst dorthin: Der Finder fragt nach Ihrem Passwort.",
  "logKept": "Das Protokoll des iPod ließ sich nicht leeren, daher werden seine Wiedergaben beim nächsten Mal erneut geprüft; keine geht doppelt.",
  "signedIn": "Angemeldet als {name}",
  "signOut": "Von Last.fm abmelden",
  "atLogin": "Bei der Anmeldung starten",
  "notify": "Nach jedem Senden Bescheid geben",
  "notifyOff": "Mitteilungen für RockWheel Last.fm sind in den Systemeinstellungen aus",
  "notifyOffOld": "Mitteilungen für RockWheel Last.fm sind in den Systemeinstellungen aus",
  "notifyOpen": "Mitteilungseinstellungen öffnen",
  "notifyOpenOld": "Mitteilungseinstellungen öffnen",
  "stopped": "Das Senden ist gestoppt: Nichts wird gesendet, bis Sie es hier starten oder sich neu anmelden.",
  "start": "Starten",
  "signInAgain": "Erneut anmelden",
  "waitingPlays": "{n, plural, one {# Wiedergabe wartet auf das nächste Senden.} other {# Wiedergaben warten auf das nächste Senden.}}",
  "tooOld": "{n, plural, one {# Wiedergabe war älter als zwei Wochen, das nimmt Last.fm nicht an.} other {# Wiedergaben waren älter als zwei Wochen, das nimmt Last.fm nicht an.}}",
  "ahead": "{n, plural, one {# Wiedergabe ist mehr als einen Tag später datiert als die Uhr dieses Computers: Die Uhr des iPod ging wohl falsch.} other {# Wiedergaben sind mehr als einen Tag später datiert als die Uhr dieses Computers: Die Uhr des iPod ging wohl falsch.}}",
  "review": "Ansehen …",
  "aheadSheet": {
   "head": "Wiedergaben aus der Zukunft",
   "text": "Die Uhr dieses Computers zeigt {now} ({zone}). Der iPod hat diese Wiedergaben mehr als einen Tag später protokolliert, deshalb würde Last.fm sie nicht annehmen: Sie warten im Protokoll des iPod.",
   "logged": "Protokolliert am",
   "song": "Titel",
   "setAside": "Beiseitelegen",
   "keep": "Weiter warten",
   "note": "Beiseitegelegt werden sie nicht gesendet, und eine Kopie bleibt auf diesem Computer. Stellen Sie danach die Uhr des iPod.",
   "needsIpod": "Verbinden Sie den iPod, um sie beiseitezulegen."
  },
  "agent": {
   "waiting": "Warten auf einen iPod",
   "sending": "Wiedergaben werden an Last.fm gesendet …",
   "sent": "{n, plural, one {# Wiedergabe gesendet, {when}} other {# Wiedergaben gesendet, {when}}}",
   "nothing": "Nichts Neues zu senden, {when}",
   "allSent": "Keine neuen Wiedergaben: Alles ist schon gesendet (geprüft {when})",
   "when": "{day, select, today {heute um {time}} yesterday {gestern um {time}} other {am {date} um {time}}}",
   "notSignedIn": "Melden Sie sich in RockWheel bei Last.fm an",
   "signInAgain": "Last.fm bittet Sie, sich erneut anzumelden",
   "network": "Last.fm nicht erreichbar: neuer Versuch später",
   "dailyLimit": "Das Tageslimit von Last.fm ist erreicht: Der Rest folgt morgen",
   "noApi": "Dieser Build kann nicht an Last.fm senden",
   "failed": "Das Senden hat nicht geklappt: siehe RockWheel",
   "sendNow": "Jetzt senden",
   "open": "RockWheel öffnen …",
   "atLogin": "Bei der Anmeldung starten",
   "quit": "Beenden",
   "notifySent": "{n, plural, one {# Wiedergabe an Last.fm gesendet} other {# Wiedergaben an Last.fm gesendet}}",
   "notifySignIn": "Last.fm bittet Sie, sich erneut anzumelden: Öffnen Sie RockWheel",
   "notifyAllSent": "Keine neuen Wiedergaben: Alles ist schon an Last.fm gesendet",
   "busy": "RockWheel arbeitet gerade mit dem iPod: Versuchen Sie es in einer Minute noch einmal",
   "noIpod": "Kein iPod mit RockWheel verbunden",
   "unreadable": "Das Protokoll des iPod ließ sich nicht lesen: Versuchen Sie es gleich noch einmal",
   "notAllowed": "macOS lässt RockWheel Last.fm den iPod nicht lesen: Erlauben Sie es in Systemeinstellungen › Datenschutz & Sicherheit › Dateien und Ordner › RockWheel Last.fm › Wechselmedien",
   "notAllowedOld": "macOS lässt RockWheel Last.fm den iPod nicht lesen: Erlauben Sie es in Systemeinstellungen › Sicherheit › Datenschutz › Dateien und Ordner › RockWheel Last.fm › Wechselmedien"
  }
 },
 "listenbrainz": {
  "send": "Meine Wiedergaben an ListenBrainz senden",
  "text": {
   "mac": "Wenn Sie einen iPod mit RockWheel verbinden, gehen die darauf gespielten Titel an Ihr ListenBrainz-Konto. Solange das aktiv ist, zeigt RockWheel ein Symbol in der Menüleiste.",
   "windows": "Wenn Sie einen iPod mit RockWheel verbinden, gehen die darauf gespielten Titel an Ihr ListenBrainz-Konto. Solange das aktiv ist, zeigt RockWheel ein Symbol im Infobereich.",
   "linux": "Sende gehörte Titel deines RockWheel-iPods an ListenBrainz oder importiere deinen Hörverlauf."
  },
  "tokenLabel": "Benutzer-Token",
  "tokenHelp": "Kopiere dein Benutzer-Token aus den ListenBrainz-Einstellungen.",
  "openSettings": "ListenBrainz-Einstellungen öffnen",
  "showToken": "Anzeigen",
  "hideToken": "Ausblenden",
  "serverLabel": "Server-URL (optional)",
  "save": "Anmelden",
  "saving": "Wird geprüft…",
  "cancel": "Abbrechen",
  "tokenRequired": "Gib dein ListenBrainz-Benutzer-Token ein.",
  "serverInvalid": "Gib eine URL mit https:// oder http:// ein oder lasse das Feld leer.",
  "signInFailed": "Die Anmeldung hat nicht geklappt: {error}",
  "failed": "Das Senden hat nicht geklappt: {error}",
  "signedIn": "Angemeldet als {name}",
  "signedInAt": "Angemeldet als {name} ({by})",
  "signOut": "Von ListenBrainz abmelden",
  "sendNow": "Jetzt senden",
  "sending": "Wiedergaben werden an ListenBrainz gesendet …",
  "importButton": "Verlauf auf iPod importieren",
  "importing": "Wiedergaben werden importiert…",
  "importingCount": "Wiedergaben werden importiert… {n}",
  "imported": "{n} Wiedergaben ({total} Titel) auf den iPod importiert. Wirf ihn aus, um den Hörverlauf zu aktualisieren.",
  "importedEmpty": "Keine Wiedergaben ab dem Jahr 2000 in diesem Konto gefunden.",
  "importFailed": "Import fehlgeschlagen: {error}",
  "needsIpod": "Schließe einen RockWheel-iPod an, um Wiedergaben zu senden oder zu importieren."
 },
 "appUpdate": {
  "available": "Die RockWheel-App {version} ist da",
  "button": "Aktualisieren",
  "downloading": "Das Update wird geladen … {pct} %",
  "installing": "Das Update wird installiert …",
  "failed": "Das Update wurde nicht installiert. RockWheel ist, wie es war.",
  "busy": "Schließen Sie ab, was gerade läuft, und drücken Sie dann „Aktualisieren“.",
  "moveFirst": "Verschieben Sie RockWheel zuerst in den Ordner „Programme“: Wo es jetzt liegt, kann es sich nicht selbst aktualisieren."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "App-Version {version}",
  "line": "{version} · {system}",
  "licence": "Freie Software: Sie dürfen sie unter der GNU General Public License, Version 3 oder später, weitergeben und verändern. Ihr Quellcode steht unter der GPL Version 2 oder später; die App ist mit der Fensterbibliothek von Tauri gebaut, die unter der Apache License 2.0 steht, daher steht die App als Ganzes unter Version 3 oder später.",
  "network": "Beim Öffnen fragt sie GitHub nach der neuesten RockWheel-Version und nach der neuesten Version dieser App. Sie lädt nur die Dateien dieser Version und eine neue Version der App, wenn Sie „Aktualisieren“ wählen. RockWheel selbst sendet nichts über Sie, diesen Computer oder Ihren iPod. Wenn Sie „Protokolle senden“ wählen, sichert die App die Protokolle des iPod als ZIP in „Downloads“ und öffnet eine E-Mail oder ein GitHub-Issue mit Ihrer Notiz, dem Modell des iPod, den Versionen von RockWheel auf dem iPod und dieser App sowie dem Betriebssystem dieses Computers. Senden müssen Sie es selbst. Mit „Meine Wiedergaben an Last.fm senden“ gehen die auf Ihrem iPod gespielten Titel an Ihr Last.fm-Konto.",
  "close": "Schließen"
 },
 "system": {
  "prompt_check": "RockWheel möchte die Festplatte Ihres iPod lesen, um zu sehen, welche Firmware er startet.",
  "prompt_install": "RockWheel möchte die Festplatte Ihres iPod prüfen und für den Start von RockWheel vorbereiten.",
  "prompt_prepare": "RockWheel möchte die Festplatte Ihres iPod für den Start von RockWheel vorbereiten.",
  "prompt_convert": "RockWheel möchte die Festplatte Ihres iPod löschen, für Windows formatieren und für den Start von RockWheel vorbereiten.",
  "prompt_admin_read": "RockWheel möchte die Festplatte Ihres iPod direkt lesen.",
  "prompt_admin_prepare": "RockWheel möchte die Festplatte Ihres iPod für den Start von RockWheel vorbereiten.",
  "prompt_admin_convert": "RockWheel möchte die Festplatte Ihres iPod löschen und für Windows formatieren.",
  "picker_title": "Wählen Sie einen RockWheel-Versionsordner oder einen Build-Ordner mit rockbox.zip",
  "aside_title": "Ordner .rockbox umbenennen?",
  "aside_text": "Der Ordner .rockbox auf diesem iPod gehört nicht zu RockWheel. Er wird in .rockbox-old- mit dem heutigen Datum umbenannt und bleibt auf dem iPod. Seine Einstellungen und seine Datenbank werden nicht in RockWheel übernommen.",
  "aside_rename": "Umbenennen und installieren",
  "aside_cancel": "Abbrechen",
  "plist_apple_events": "RockWheel liest Ihre Playlist-Ordner aus Musik, um sie auf Ihrem iPod anzuzeigen.",
  "plist_removable_volumes": "RockWheel liest, welche Version seiner Firmware auf Ihrem iPod ist.",
  "menu_about": "Über RockWheel",
  "menu_services": "Dienste",
  "menu_hide": "RockWheel ausblenden",
  "menu_hide_others": "Andere ausblenden",
  "menu_show_all": "Alle einblenden",
  "menu_quit": "RockWheel beenden",
  "menu_file": "Ablage",
  "menu_close_window": "Fenster schließen",
  "menu_edit": "Bearbeiten",
  "menu_undo": "Widerrufen",
  "menu_redo": "Wiederholen",
  "menu_cut": "Ausschneiden",
  "menu_copy": "Kopieren",
  "menu_paste": "Einsetzen",
  "menu_select_all": "Alles auswählen",
  "menu_view": "Darstellung",
  "menu_fullscreen": "Vollbildmodus aktivieren",
  "menu_window": "Fenster",
  "menu_minimize": "Im Dock ablegen",
  "menu_zoom": "Zoomen",
  "menu_help": "Hilfe",
  "menu_send_logs": "iPod-Protokolle senden …",
  "prompt_remove": "RockWheel möchte seinen Bootloader von der Festplatte Ihres iPod entfernen."
 },
 "eject": {
  "button": "iPod auswerfen",
  "label": "iPod auswerfen",
  "ejecting": {
   "mac": "Wird ausgeworfen…",
   "windows": "Wird sicher entfernt…"
  },
  "head": {
   "mac": "Der iPod ist ausgeworfen",
   "windows": "Der iPod ist sicher entfernt"
  },
  "text": "Sie können ihn jetzt trennen. RockWheel aktualisiert seine Mediathek beim Start, während der Fortschrittsbalken läuft.",
  "textPlain": "Sie können ihn jetzt trennen.",
  "busy": {
   "mac": "{pid, select, none {{by} verwendet den iPod, daher wurde er nicht ausgeworfen. Beenden Sie es oder warten Sie kurz, und versuchen Sie es erneut.} other {{by} (PID {pid}) verwendet den iPod, daher wurde er nicht ausgeworfen. Beenden Sie es oder warten Sie kurz, und versuchen Sie es erneut.}}",
   "windows": "{pid, select, none {{by} verwendet den iPod, daher wurde er nicht sicher entfernt. Beenden Sie es oder warten Sie kurz, und versuchen Sie es erneut.} other {{by} (PID {pid}) verwendet den iPod, daher wurde er nicht sicher entfernt. Beenden Sie es oder warten Sie kurz, und versuchen Sie es erneut.}}"
  },
  "busyUnknown": {
   "mac": "Etwas verwendet den iPod, daher wurde er nicht ausgeworfen. Schließen Sie alle Fenster mit dem iPod, warten Sie kurz und versuchen Sie es erneut.",
   "windows": "Etwas verwendet den iPod, daher wurde er nicht sicher entfernt. Schließen Sie alle Fenster mit dem iPod, warten Sie kurz und versuchen Sie es erneut."
  },
  "failed": {
   "mac": "Der iPod konnte nicht ausgeworfen werden: {error}",
   "windows": "Der iPod konnte nicht sicher entfernt werden: {error}"
  }
 },
 "digitGroup": "1.234 12.345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel braucht das Windows-Format (FAT32). Der Wechsel dorthin löscht alles auf dem iPod; sobald RockWheel installiert ist, bringt eine Synchronisierung mit iTunes Ihre Musik zurück.",
  "linux": "RockWheel braucht das Windows-Format (FAT32). Der Wechsel dorthin löscht alles auf dem iPod; sobald RockWheel installiert ist, bringt eine Synchronisierung mit dem Finder auf einem Mac oder mit iTunes auf einem PC Ihre Musik zurück."
 },
 "misplacedHead": "Das Musikvolume dieses iPod liegt nicht dort, wo der iPod classic es braucht",
 "misplacedText": "RockWheel startet nur von der Stelle, an die Apple das Volume legt. Es dort neu zu formatieren, löscht alles auf dem iPod.",
 "diskModeHead": "Starten Sie den iPod zuerst in Apples Festplattenmodus",
 "diskModeText": "Schalten Sie den iPod aus (Play gedrückt halten). Schalten Sie ihn ein und halten Sie sofort die Mitteltaste und Play gedrückt, bis der Festplattenmodus erscheint. Verbinden Sie ihn dann.",
 "unfinishedHead": "Der Wechsel des iPod zum Windows-Format wurde nicht beendet",
 "unfinishedText": "RockWheel kann ihn noch einmal ausführen; das löscht den iPod. Formatieren Sie ihn nicht in Windows.",
 "versionAsk": {
  "head": "RockWheel konnte nicht lesen, welche Apple-Software dieser iPod hat",
  "text": "Öffnen Sie auf dem iPod Einstellungen › Info. Die Zeile „Version“ muss {needs} lauten.",
  "yes": "Dort steht {needs}"
 },
 "bootloaderReplace": "RockWheels Bootloader ersetzt den von Rockbox: Er startet still, und Hold startet Apples Software.",
 "bootloaderReplaceLater": "Der Bootloader von Rockbox bleibt, falls der iPod ihn hat, bis Sie nach dem Kopieren der Dateien „Bootloader neu installieren …“ wählen. Der von RockWheel startet still, und Hold startet Apples Software.",
 "reinstall": {
  "button": "Bootloader neu installieren …"
 },
 "remove": {
  "button": "RockWheel entfernen …",
  "head": "RockWheel von diesem iPod entfernen?",
  "text": {
   "mac": "Der iPod startet wieder Apples Software. Ihre Musik bleibt. Der Ordner von RockWheel bleibt auch: Löschen Sie ihn im Finder, wenn Sie möchten.",
   "windows": "Der iPod startet wieder Apples Software. Ihre Musik bleibt. Der Ordner von RockWheel bleibt auch: Löschen Sie ihn im Datei-Explorer, wenn Sie möchten.",
   "linux": "Der iPod startet wieder Apples Software. Ihre Musik bleibt. Der Ordner von RockWheel bleibt auch: Löschen Sie ihn in Ihrem Dateimanager, wenn Sie möchten."
  },
  "go": "Entfernen",
  "done": "RockWheel ist entfernt",
  "doneText": "Ab jetzt startet der iPod Apples Software. Ihre Musik ist noch darauf."
 },
 "dfu": {
  "head": "Versetzen Sie den iPod in seinen Update-Modus",
  "why": "RockWheels Bootloader kommt in den eigenen Speicher des iPod, neben Apples Software.",
  "whyRemove": "RockWheels Bootloader kommt aus dem eigenen Speicher des iPod heraus, und Apples Software startet wie vorher.",
  "steps": [
   "Lassen Sie den iPod verbunden.",
   "Schieben Sie den Hold-Schalter ein und wieder aus.",
   "Halten Sie Menu und die Mitteltaste gedrückt. Nach etwa 6 Sekunden startet der iPod neu.",
   "Halten Sie etwa 8 Sekunden weiter, bis der Bildschirm schwarz bleibt. Lassen Sie dann los."
  ],
  "waiting": "Warten auf den iPod im Update-Modus …",
  "release": "Lassen Sie die Tasten los.",
  "sending": "RockWheels Bootloader wird gesendet",
  "sendingRemove": "RockWheels Bootloader wird entfernt",
  "listen": "Sie hören einen kurzen hohen Ton, dann zwei Töne, tief und hoch, und der iPod startet neu.",
  "restarting": "Der iPod startet neu",
  "done": "RockWheels Bootloader ist installiert",
  "linuxAsk": "Das System fragt einmal nach Ihrem Passwort, damit RockWheel den Update-Modus des iPod nutzen kann, bis dieser Computer neu startet.",
  "refused": "Der iPod hat den Bootloader nicht angenommen und startet wie vorher. Haben Sie einen tiefen Ton gehört oder zwei?",
  "oneTone": "Ein Ton",
  "twoTones": "Zwei Töne",
  "refusedOne": "Nichts wurde geändert. Halten Sie Menu und die Mitteltaste gedrückt, bis der iPod neu startet, und versuchen Sie es dann erneut.",
  "refusedTwo": "Im Speicher des iPod ist kein Platz dafür. Senden Sie die Protokolle; nichts wurde geändert.",
  "outcomes": {
   "taken_over": {
    "mac": "Ihr Mac hat den iPod zuerst übernommen. Kurz nachdem ein iPod in den Update-Modus wechselt, lädt macOS Apples Wiederherstellung hinein, und RockWheel kann ihn dann nicht nutzen. Nichts wurde geändert. Halten Sie Menu und die Mitteltaste gedrückt, bis der iPod neu startet, und versuchen Sie es dann erneut.",
    "windows": "Ihr PC hat den iPod zuerst übernommen. Kurz nachdem ein iPod in den Update-Modus wechselt, lädt Windows Apples Wiederherstellung hinein, und RockWheel kann ihn dann nicht nutzen. Nichts wurde geändert. Halten Sie Menu und die Mitteltaste gedrückt, bis der iPod neu startet, und versuchen Sie es dann erneut."
   },
   "not_sent": "Der Bootloader hat den iPod nicht erreicht. Nichts wurde geändert. Halten Sie Menu und die Mitteltaste gedrückt, bis der iPod neu startet, und versuchen Sie es dann erneut.",
   "damaged": "Der Startspeicher des iPod ist vielleicht beschädigt. Stellen Sie ihn im Finder oder in iTunes wieder her: Das löscht ihn. Ihre Musik kommt mit einer Synchronisierung zurück.",
   "no_return": "Der iPod ist nicht zurückgekommen. Zeigt sein Bildschirm RockWheel, ist der Bootloader installiert: Wählen Sie darauf „Synchronisieren“ oder stellen Sie Einstellungen › Verbindungen › USB auf „Synchronisieren“.",
   "no_device": "Der iPod ist nicht im Update-Modus erschienen. Versuchen Sie die Schritte erneut.",
   "driver_missing": "Windows hat keinen Treiber für den Update-Modus des iPod. Installieren Sie iTunes von Apples Website und versuchen Sie es dann erneut.",
   "permission": "RockWheel durfte den Update-Modus des iPod nicht nutzen.",
   "several_devices": "Mehr als ein Gerät ist im Update-Modus. Lassen Sie nur diesen iPod verbunden und versuchen Sie es dann erneut.",
   "other_ipod": "Ein anderer iPod war verbunden, deshalb wurde nichts gesendet. Lassen Sie nur diesen iPod verbunden und versuchen Sie es dann erneut.",
   "wrong_image": "Der Bootloader dieser Dateien ist keiner, den dieses RockWheel sendet. Nichts wurde geändert."
  }
 }
});
