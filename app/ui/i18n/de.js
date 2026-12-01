// RockWheel's window in de: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("de", {
 "checkButton": "iPod prüfen",
 "checking": "Wird geprüft …",
 "fromFolder": "Aus Ordner installieren …",
 "footChecks": "Sucht beim Öffnen nach neuen Versionen",
 "about": "Über",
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
  "steps": [
   "Synchronisieren Sie ihn zuerst mit dem Finder: Nur so gelangen Wiedergaben und Bewertungen seit der letzten Synchronisierung auf Ihren Mac.",
   "Sobald RockWheel installiert ist, synchronisieren Sie ihn erneut: Ihre Musik kommt von Ihrem Mac zurück. Fotos und Dateien, die nur auf dem iPod sind, nicht."
  ],
  "stays": "{model, select, photo {Apples Software bleibt auf dem iPod photo, neben RockWheel.} other {Apples Software bleibt auf dem iPod Video, neben RockWheel.}}",
  "label": "Zum Bestätigen ERASE eingeben",
  "note": "macOS fragt nach Ihrem Passwort, bevor etwas gelöscht wird. Lassen Sie den iPod verbunden, bis RockWheel meldet, dass es fertig ist.",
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
 "offers": {
  "install": "RockWheel {to} kann installiert werden. Ihre Musik bleibt auf dem iPod, die Originalfirmware ebenfalls.",
  "rockbox": "Rockbox. Seine Einstellungen blieben in einem Ordner namens .rockbox-old erhalten.",
  "update": "Update {from} → {to} verfügbar. Ihre Einstellungen, Ihre Mediathek und Ihre Wiedergabezähler bleiben, wie sie sind.",
  "up_to_date": "Aktuell: {version} ist die neueste Version.",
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
  "erase": "Löschen und RockWheel installieren …"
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
  "helper": "das Hilfsprogramm"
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
   "doneNote": "{model, select, photo {iPod photo, bereit für das Update} other {iPod Video, bereit für das Update}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, bereit für RockWheel} other {iPod Video, bereit für RockWheel}}"
  },
  "erase": {
   "now": "Der iPod wird gelöscht und für Windows formatiert",
   "nowNote": "Trennen Sie den iPod nicht",
   "done": "Gelöscht und für Windows formatiert",
   "checked": "{model, select, photo {iPod photo, für Mac formatiert} other {iPod Video, für Mac formatiert}}"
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
  "firstNote": "{model, select, photo {Um stattdessen die Originalfirmware zu starten, schalten Sie den Hold-Schalter beim Start ein.} other {Um stattdessen die Originalfirmware zu starten, etwa für Videos, schalten Sie den Hold-Schalter beim Start ein.}}",
  "rewritten": "{n, plural, one {# Datei wurde zweimal geschrieben: Die erste Kopie las sich nicht gleich zurück.} other {# Dateien wurden zweimal geschrieben: Die erste Kopie las sich nicht gleich zurück.}}",
  "gamesMissing": "Diese Dateien enthalten keine zusätzlichen Spiele, daher blieben die Spiele, wie sie sind.",
  "button": "Fertig"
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
   "text": "Das neue Format wurde nicht übernommen, also hat RockWheel das alte zurückgeschrieben: Der iPod ist wie vorher, für Mac formatiert, mit Ihrer Musik. Schließen Sie ihn neu an und versuchen Sie es erneut."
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
   "text": "Seine Festplatte ist nicht so aufgeteilt, wie RockWheel es erwartet, daher wurde nichts gelöscht. Kopieren Sie den Bericht für ein Issue."
  },
  "not_supported": {
   "head": "Dieser iPod wird nicht unterstützt",
   "text": "RockWheel läuft auf dem iPod Video (5. und 5.5. Generation) und dem iPod photo. Nichts wurde geändert."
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
   }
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
   "text": "Schließen Sie nur den iPod an, mit dem Sie begonnen haben, und klicken Sie auf „Fortfahren“."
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
   "text": "{by, select, none {Schließen Sie alle Finder-Fenster mit dem iPod und klicken Sie auf „Fortfahren“.} other {{by} verwendet den iPod. Beenden Sie es und klicken Sie auf „Fortfahren“.}}"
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
  "cancelledHead": "Die Passwortabfrage wurde abgebrochen"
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
   "pendingOn": "Die zusätzlichen Spiele werden beim Installieren oder Aktualisieren hinzugefügt.",
   "pendingOff": "Die zusätzlichen Spiele werden beim Installieren oder Aktualisieren entfernt.",
   "noIpod": "Schließen Sie den iPod an, um zu wählen.",
   "noGames": "Die neueste Version hat keine zusätzlichen Spiele für diesen iPod."
  },
  "folders": {
   "title": "Playlist-Ordner",
   "text": {
    "mac": "Der Finder synchronisiert keine Playlist-Ordner auf diesen iPod. Übertragen Sie sie aus Musik, dann erscheinen sie nach der nächsten Synchronisierung.",
    "windows": "iTunes synchronisiert keine Playlist-Ordner auf diesen iPod. Übertragen Sie sie aus iTunes, dann erscheinen sie nach der nächsten Synchronisierung."
   },
   "more": {
    "mac": "Ordner geändert? Übertragen Sie sie erneut. Nur die Namen der Ordner und welche Playlists darin liegen gehen auf den iPod, und nichts verlässt diesen Mac.",
    "windows": "Ordner geändert? Übertragen Sie sie erneut. Nur die Namen der Ordner und welche Playlists darin liegen gehen auf den iPod, und nichts verlässt diesen PC."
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
   "needsRockWheel": "Installieren Sie zuerst RockWheel: Die Ordner kommen in seinen eigenen Ordner auf dem iPod.",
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
    "cantShow": "{n, plural, one {# Cover kann auf dem iPod nicht angezeigt werden. Die Schaltfläche unten behebt das.} other {# Cover können auf dem iPod nicht angezeigt werden. Die Schaltfläche unten behebt das.}}",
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
   "leftOut": "{n, plural, one {# passte nicht mehr: Der iPod erstellt es selbst, wenn er kann.} other {# passten nicht mehr: Der iPod erstellt die, die er kann, selbst.}}",
   "clashing": "{n, plural, one {# Bild bleibt dem iPod überlassen: Es beginnt und endet wie ein anderes, und der iPod würde sie verwechseln.} other {# Bilder bleiben dem iPod überlassen: Jedes beginnt und endet wie ein anderes, und der iPod würde sie verwechseln.}}",
   "undecodable": "{n, plural, one {# Bild konnte nicht gelesen werden.} other {# Bilder konnten nicht gelesen werden.}}",
   "eject": "Werfen Sie ihn aus, dann erscheinen sie, sobald er seine Mediathek aktualisiert hat.",
   "noPictures": "Keiner der manuell hinzugefügten Titel hat ein Bild, weder im Titel noch daneben.",
   "allKnown": "Der iPod hat die Cover aller manuell hinzugefügten Titel bereits.",
   "knownRest": "Die übrigen hat der iPod bereits.",
   "unreadable": "Die Bilder dieser Titel konnten nicht gelesen werden. Nichts wurde geschrieben.",
   "noRoom": "Auf dem iPod ist kein Platz für die Cover. Schaffen Sie Platz und versuchen Sie es erneut. Nichts wurde geschrieben.",
   "stopped": "Gestoppt. Nichts wurde geschrieben.",
   "needsRockWheel": "Installieren Sie zuerst RockWheel: Die Cover kommen in seinen eigenen Ordner auf dem iPod.",
   "errors": {
    "older": "Aktualisieren Sie zuerst RockWheel: Die Version auf diesem iPod übernimmt keine Cover vom Computer. Nichts wurde geschrieben.",
    "read": "Die Titel auf dem iPod konnten nicht gelesen werden. Schließen Sie ihn neu an und versuchen Sie es erneut. Nichts wurde geschrieben.",
    "not_allowed": "macOS lässt RockWheel den iPod nicht lesen: Erlauben Sie es in Systemeinstellungen › Datenschutz & Sicherheit › Dateien und Ordner › RockWheel › Wechselmedien. Nichts wurde geschrieben.",
    "not_allowed_old": "macOS lässt RockWheel den iPod nicht lesen: Erlauben Sie es in Systemeinstellungen › Sicherheit › Datenschutz › Dateien und Ordner › RockWheel › Wechselmedien. Nichts wurde geschrieben.",
    "write": "Die Cover konnten nicht auf den iPod geschrieben werden. Schließen Sie ihn neu an und versuchen Sie es erneut."
   }
  },
  "language": {
   "title": "Sprache",
   "automatic": "Automatisch: {language}"
  }
 },
 "lastfm": {
  "send": "Meine Wiedergaben an Last.fm senden",
  "text": {
   "mac": "Wenn Sie einen iPod mit RockWheel verbinden, gehen die darauf gespielten Titel an Ihr Last.fm-Konto. Solange das aktiv ist, zeigt es ein Symbol in der Menüleiste.",
   "windows": "Wenn Sie einen iPod mit RockWheel verbinden, gehen die darauf gespielten Titel an Ihr Last.fm-Konto. Solange das aktiv ist, zeigt es ein Symbol im Infobereich."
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
  "network": "Beim Öffnen fragt sie GitHub nach der neuesten RockWheel-Version und nach der neuesten Version dieser App. Sie lädt nur die Dateien dieser Version und eine neue Version der App, wenn Sie „Aktualisieren“ wählen. Nichts über Sie, diesen Computer oder Ihren iPod wird gesendet. Mit „Meine Wiedergaben an Last.fm senden“ gehen die auf Ihrem iPod gespielten Titel an Ihr Last.fm-Konto.",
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
  "menu_help": "Hilfe"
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
 "digitGroup": "1.234 12.345"
});
