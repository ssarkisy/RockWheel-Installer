// RockWheel's window in fr: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("fr", {
 "checkButton": "Vérifier l’iPod",
 "checking": "Vérification…",
 "fromFolder": "Installer depuis un dossier…",
 "footChecks": "Recherche les nouvelles versions à l’ouverture",
 "about": "À propos",
 "sendLogs": "Envoyer les journaux…",
 "showIn": {
  "mac": "Afficher dans le Finder",
  "windows": "Afficher dans l’Explorateur de fichiers",
  "linux": "Afficher dans le dossier"
 },
 "download": "Téléchargement de {mb} Mo",
 "searching": "Recherche de votre iPod…",
 "connectHead": "Connectez votre iPod",
 "connectText": {
  "mac": "Connectez-le avec son câble. Avec le logiciel d’origine, il devrait apparaître dans le Finder ; sinon, activez d’abord son utilisation comme disque dans le Finder.",
  "windows": "Connectez-le avec son câble. Avec le logiciel d’origine, il devrait apparaître dans l’Explorateur de fichiers ; sinon, activez d’abord « Activer l’utilisation comme disque » pour lui dans iTunes.",
  "linux": "Connectez-le avec son câble. Avec le logiciel d’origine, il devrait apparaître dans le gestionnaire de fichiers ; sinon, activez d’abord son utilisation comme disque dans le Finder d’un Mac ou dans iTunes sur un PC."
 },
 "moreHead": "Plusieurs iPod sont connectés",
 "moreText": "{n, plural, one {# iPod est connecté. Ne laissez que celui sur lequel installer.} many {# de iPod sont connectés. Ne laissez que celui sur lequel installer.} other {# iPod sont connectés. Ne laissez que celui sur lequel installer.}}",
 "macHead": {
  "mac": "Cet iPod est formaté pour Mac",
  "windows": "Cet iPod n’est pas formaté pour Windows"
 },
 "macText": {
  "mac": "RockWheel a besoin du format Windows (FAT32). Ce changement efface tout sur l’iPod ; une fois RockWheel installé, une synchronisation avec le Finder ramène votre musique.",
  "windows": "RockWheel a besoin du format Windows (FAT32). Restaurez l’iPod dans iTunes sur ce PC : il sera formaté en FAT32, et effacé. Synchronisez-le d’abord, puis installez RockWheel.",
  "linux": "RockWheel a besoin du format Windows (FAT32), et sous Linux cette app ne peut pas encore changer le format. Restaurez l’iPod dans iTunes sur un PC Windows (cela le formate en FAT32 et l’efface), ou changez-le avec RockWheel sur un Mac. Puis installez RockWheel."
 },
 "eraseHint": "Rien n’est effacé tant que vous n’avez pas tapé ERASE sur l’écran suivant.",
 "erase": {
  "head": "Effacer cet iPod pour RockWheel ?",
  "text": "{name, select, none {Passer l’iPod au format Windows (FAT32) efface tout ce qu’il contient : sa musique, ses photos, ses podcasts et tous les fichiers que vous y gardez.} other {Passer « {name} » au format Windows (FAT32) efface tout ce qu’il contient : sa musique, ses photos, ses podcasts et tous les fichiers que vous y gardez.}}",
  "steps": {
   "mac": [
    "Synchronisez-le d’abord avec le Finder : c’est le seul moyen pour que les lectures et les notes depuis la dernière synchronisation arrivent sur votre Mac.",
    "Une fois RockWheel installé, synchronisez-le à nouveau : votre musique revient depuis votre Mac. Les photos et les fichiers présents uniquement sur l’iPod, non."
   ],
   "windows": [
    "Synchronisez-le d’abord avec iTunes : les lectures et les notes depuis la dernière synchronisation n’arrivent sur votre PC que de cette façon.",
    "Une fois RockWheel installé, synchronisez-le à nouveau : votre musique revient depuis votre PC. Les photos et les fichiers présents uniquement sur l’iPod, non."
   ],
   "linux": [
    "Synchronisez-le d’abord avec le Finder ou iTunes, sur l’ordinateur avec lequel il se synchronise : les lectures et les notes depuis la dernière synchronisation n’arrivent sur cet ordinateur que de cette façon.",
    "Une fois RockWheel installé, synchronisez-le à nouveau là-bas : votre musique revient. Les photos et les fichiers présents uniquement sur l’iPod, non."
   ]
  },
  "stays": "{model, select, photo {Le logiciel d’Apple reste sur l’iPod photo, à côté de RockWheel.} classic {Le logiciel d’Apple reste sur l’iPod classic, à côté de RockWheel.} other {Le logiciel d’Apple reste sur l’iPod Video, à côté de RockWheel.}}",
  "label": "Tapez ERASE pour confirmer",
  "note": {
   "mac": "macOS demande votre mot de passe avant que quoi que ce soit ne soit effacé. Laissez l’iPod connecté jusqu’à ce que RockWheel indique que c’est terminé.",
   "windows": "Windows demande votre autorisation avant que quoi que ce soit ne soit effacé. Laissez l’iPod connecté jusqu’à ce que RockWheel indique que c’est terminé.",
   "linux": "Le système demande votre mot de passe avant que quoi que ce soit ne soit effacé. Laissez l’iPod connecté jusqu’à ce que RockWheel indique que c’est terminé."
  },
  "cancel": "Annuler",
  "button": "Effacer et installer"
 },
 "noVolumeHead": "Le volume de musique de l’iPod est absent",
 "noVolumeText": {
  "mac": "Le Mac voit l’iPod, mais n’a pas monté son volume de musique. Patientez un instant, ou débranchez-le et reconnectez-le. S’il n’apparaît toujours pas, par exemple après un effacement inachevé, restaurez l’iPod dans le Finder : sélectionnez-le et cliquez sur Restaurer l’iPod.",
  "windows": "Windows voit l’iPod, mais ne lui a donné aucune lettre de lecteur. Il est peut-être formaté pour Mac : « Vérifier l’iPod » vous le dira.",
  "linux": "Linux voit l’iPod mais n’a pas monté son volume de musique. Ouvrez l’iPod dans le gestionnaire de fichiers, ou débranchez-le puis rebranchez-le."
 },
 "cantReadText": {
  "mac": "RockWheel n’a pas été autorisé à lire l’iPod. Autorisez-le dans Réglages Système › Confidentialité et sécurité › Fichiers et dossiers › Volumes amovibles.",
  "windows": "RockWheel n’a pas pu lire le lecteur de l’iPod.",
  "linux": "RockWheel n’a pas pu lire le lecteur de l’iPod."
 },
 "classicRemountText": {
  "mac": "Le volume de musique de l’iPod est monté de sorte que RockWheel ne peut pas l’utiliser. RockWheel le remonte quand vous commencez.",
  "windows": "Le volume de musique de l’iPod est monté de sorte que RockWheel ne peut pas l’utiliser. RockWheel le remonte quand vous commencez.",
  "linux": "Le volume de musique de l’iPod est monté de sorte que RockWheel ne peut pas l’utiliser. RockWheel le remonte quand vous commencez ; Linux peut vous demander votre mot de passe."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} disponibles}}",
 "gb": "{n} Go",
 "noDevice": "Aucun iPod",
 "onYourIpod": "Sur votre iPod",
 "latest": "La plus récente",
 "available": "Disponible",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Logiciel d’origine seul",
 "kindDev": "Version de développement",
 "kindUnfinished": "Mise à jour inachevée",
 "kindOther": "Logiciel pour un autre baladeur ({target})",
 "noRockWheel": "Aucun",
 "versionUnknown": "Inconnue",
 "latestUnknown": "—",
 "latestOffline": "Vérification impossible",
 "latestChecking": "Vérification…",
 "noRelease": {
  "offline": "Cet ordinateur est hors ligne, RockWheel ne peut donc pas être téléchargé. Vérifiez la connexion à Internet, puis réessayez.",
  "unreachable": "Impossible de joindre GitHub, RockWheel ne peut donc pas être téléchargé. Vérifiez la connexion à Internet, puis réessayez.",
  "answered": "GitHub a répondu par une erreur (HTTP {status}), RockWheel ne peut donc pas être téléchargé. Réessayez plus tard."
 },
 "offers": {
  "install": "RockWheel {to} peut être installé. Votre musique reste sur l’iPod, le logiciel d’origine aussi.",
  "rockbox": "Rockbox. Ses réglages seraient conservés dans un dossier nommé .rockbox-old.",
  "update": "Mise à jour {from} → {to} disponible. Vos réglages, votre bibliothèque et vos nombres de lectures restent tels quels.",
  "up_to_date": "L’iPod a la dernière version, {version}.",
  "newer": "{version} est plus récente que la dernière version publiée, {latest}.",
  "development_build": "Une version de développement : aucune version ne lui est proposée d’elle-même.",
  "unknown_version": "RockWheel, mais sa version est illisible.",
  "no_release": "",
  "not_supported": "Cet iPod n’est pas pris en charge : RockWheel fonctionne sur l’iPod Video (5ᵉ et 5,5ᵉ génération) et sur l’iPod photo.",
  "no_build": "La dernière version, {version}, n’a pas de RockWheel pour cet iPod.",
  "finish": "La mise à jour vers {to} n’est pas terminée. D’ici là, l’iPod démarre sa version précédente."
 },
 "go": {
  "install": "Installer RockWheel {to}",
  "update": "Mettre à jour vers {to}",
  "reinstall": "Réinstaller {version}",
  "finish": "Terminer la mise à jour vers {to}",
  "erase": "Effacer et installer RockWheel…",
  "remount": "Remonter et continuer"
 },
 "passwordNote": {
  "mac": "macOS demande votre mot de passe pour lire le disque de l’iPod. « Vérifier l’iPod » n’écrit rien.",
  "windows": "Windows demande votre autorisation pour lire le disque de l’iPod. « Vérifier l’iPod » n’écrit rien.",
  "linux": "Le système demande votre mot de passe pour ouvrir le disque de l’iPod. « Vérifier l’iPod » n’écrit rien."
 },
 "goNote": {
  "mac": "macOS demande votre mot de passe une fois, pour vérifier le disque de l’iPod.",
  "windows": "Windows demande votre autorisation une fois, pour vérifier le disque de l’iPod.",
  "linux": "Le système demande votre mot de passe pour ouvrir le disque de l’iPod."
 },
 "cancelledNote": {
  "mac": "Annulé. Rien n’a été modifié.",
  "windows": "Annulé. Rien n’a été modifié.",
  "linux": "Annulé. Rien n’a été modifié. Si vous n’avez pas encore défini de mot de passe pour ce compte, comme sur un Steam Deck neuf, ouvrez Konsole et tapez passwd."
 },
 "resultHead": "Résultats de la vérification",
 "resultRaw": "Le rapport complet",
 "cancelled": {
  "mac": "La vérification a été annulée. Rien n’a été lu.",
  "windows": "La vérification a été annulée. Rien n’a été lu.",
  "linux": "La vérification a été annulée. Rien n’a été lu. Si vous n’avez pas encore défini de mot de passe pour ce compte, comme sur un Steam Deck neuf, ouvrez Konsole et tapez passwd."
 },
 "failed": "La vérification a échoué : {error}",
 "rows": {
  "model": "Modèle",
  "format": "Format",
  "bootloader": "Chargeur d’amorçage",
  "partition": "Partition du logiciel",
  "sector": "Taille de secteur",
  "osos": "Image principale du logiciel",
  "next": "Image suivante",
  "gap": "Place après le chargeur",
  "maxBoot": "Plus grand chargeur sur place",
  "method": "Lu par",
  "patcherError": "ipodpatcher",
  "directError": "Lecture directe",
  "refused": "Refusé"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Un autre iPod (modèle {number})",
 "formatWin": "Windows (FAT32), « winpod »",
 "formatMac": "Mac (HFS+), « macpod »",
 "bootloaderYes": "{name, select, none {Installé, {n, plural, one {# octet} many {# d’octets} other {# octets}}} other {Installé, {n, plural, one {# octet} many {# d’octets} other {# octets}} ({name})}}",
 "bootloaderNo": "Non installé",
 "bootloaderUnknown": "Inconnu : le disque n’a pas pu être lu",
 "bytes": "{n, plural, one {# octet} many {# d’octets} other {# octets}}",
 "osos": "à {offset}, longueur {length}, chargeur à +{entry}",
 "methods": {
  "authopen": "authopen de macOS",
  "direct": "une lecture directe",
  "helper": "l’assistant",
  "classic": "les fichiers de l’iPod lui-même"
 },
 "run": {
  "headUpdate": "Mise à jour vers {version}",
  "headFinish": "Fin de la mise à jour vers {version}",
  "headFolder": "Installation depuis un dossier",
  "sub": "Laissez l’iPod connecté.",
  "files": {
   "now": "Téléchargement de {version}",
   "nowFolder": "Vérification des fichiers",
   "done": "Téléchargé et vérifié",
   "doneFolder": "Fichiers vérifiés"
  },
  "ipod": {
   "now": "Vérification de l’iPod",
   "nowNote": {
    "mac": "macOS demande votre mot de passe",
    "windows": "Windows demande votre autorisation",
    "linux": "Le système demande votre mot de passe"
   },
   "done": "iPod vérifié",
   "doneNote": "{model, select, photo {iPod photo, prêt pour la mise à jour} classic {iPod classic, prêt pour la mise à jour} other {iPod Video, prêt pour la mise à jour}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, prêt pour RockWheel} classic {iPod classic, prêt pour RockWheel} other {iPod Video, prêt pour RockWheel}}"
  },
  "erase": {
   "now": "Effacement de l’iPod et formatage pour Windows",
   "nowNote": "Ne débranchez pas l’iPod",
   "done": "Effacé et formaté pour Windows",
   "checked": "{model, select, photo {iPod photo, formaté pour Mac} classic {iPod classic, prêt à être formaté} other {iPod Video, formaté pour Mac}}"
  },
  "prepare": {
   "now": "Préparation de l’iPod pour démarrer RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows demande à nouveau votre autorisation"
   },
   "done": "iPod prêt à démarrer RockWheel",
   "doneNote": "Le logiciel propre à l’iPod reste aussi"
  },
  "copy": "Copie de RockWheel {version}",
  "check": "Vérification de la copie",
  "eject": {
   "mac": "Éjection",
   "windows": "Retrait en toute sécurité"
  },
  "filesOf": "{total, plural, one {{done} sur # fichier} many {{done} sur # de fichiers} other {{done} sur # fichiers}}",
  "mbOf": "{done} sur {total} Mo",
  "stop": "Arrêter",
  "stopping": "Arrêt après ce fichier…"
 },
 "done": {
  "head": "RockWheel {version} est sur votre iPod",
  "ejected": {
   "mac": "L’iPod est éjecté.",
   "windows": "L’iPod peut être retiré en toute sécurité."
  },
  "next": "Débranchez l’iPod. Il redémarre de lui-même sur {version}.",
  "firstSteps": {
   "mac": [
    "Débranchez l’iPod. S’il ne redémarre pas de lui-même, maintenez Menu et le bouton central jusqu’à ce qu’il le fasse.",
    "Reconnectez-le. Il apparaît dans le Finder comme un iPod : synchronisez votre musique depuis là. Ne choisissez pas Restaurer dans le Finder : cela efface l’iPod et retire RockWheel.",
    "Débranchez-le. La bibliothèque se charge pendant la barre de progression."
   ],
   "windows": [
    "Débranchez l’iPod. S’il ne redémarre pas de lui-même, maintenez Menu et le bouton central jusqu’à ce qu’il le fasse.",
    "Reconnectez-le. Il apparaît dans iTunes comme un iPod : synchronisez votre musique depuis là. Ne choisissez pas Restaurer dans iTunes : cela efface l’iPod et retire RockWheel.",
    "Débranchez-le. La bibliothèque se charge pendant la barre de progression."
   ],
   "linux": [
    "Débranchez l’iPod. S’il ne redémarre pas de lui-même, maintenez Menu et le bouton central jusqu’à ce qu’il le fasse.",
    "Reconnectez-le. Synchronisez votre musique avec le Finder d’un Mac ou iTunes sur un PC, ou copiez des morceaux dessus dans le gestionnaire de fichiers : l’iPod les ajoute à sa bibliothèque. Ne le restaurez pas : cela efface l’iPod et retire RockWheel.",
    "Débranchez-le. La bibliothèque se charge pendant la barre de progression."
   ]
  },
  "convertedStep": "Reconnectez-le. Il apparaît dans le Finder comme un iPod : synchronisez-le là, et votre musique revient depuis votre Mac. Ne choisissez pas Restaurer dans le Finder : cela efface l’iPod et retire RockWheel.",
  "firstNote": "{model, select, photo {Pour démarrer plutôt le logiciel d’origine, activez le bouton Hold pendant le démarrage.} classic {Pour démarrer plutôt le logiciel d’Apple, activez le bouton Hold pendant le démarrage.} other {Pour démarrer plutôt le logiciel d’origine, pour la vidéo par exemple, activez le bouton Hold pendant le démarrage.}}",
  "rewritten": "{n, plural, one {# fichier a été écrit deux fois : la première copie ne se relisait pas à l’identique.} many {# de fichiers ont été écrits deux fois : la première copie ne se relisait pas à l’identique.} other {# fichiers ont été écrits deux fois : la première copie ne se relisait pas à l’identique.}}",
  "gamesMissing": "Ces fichiers n’ont pas les jeux supplémentaires, les jeux ont donc été laissés tels quels.",
  "button": "Terminé",
  "classicNote": {
   "mac": "Ne choisissez pas Mettre à jour ni Restaurer dans le Finder : la mise à jour supprime le chargeur d’amorçage de RockWheel, et la restauration efface l’iPod.",
   "windows": "Ne choisissez pas Mettre à jour ni Restaurer dans iTunes : la mise à jour supprime le chargeur d’amorçage de RockWheel, et la restauration efface l’iPod.",
   "linux": "Ne choisissez pas Mettre à jour ni Restaurer dans le Finder ou iTunes : la mise à jour supprime le chargeur d’amorçage de RockWheel, et la restauration efface l’iPod."
  },
  "bootloaderOffered": "Le chargeur d’amorçage de cet iPod n’est peut-être pas encore celui de RockWheel : Réinstaller le chargeur d’amorçage… l’installe par le mode de mise à jour de l’iPod.",
  "bootloaderIfApple": "Débranchez l’iPod. Ses fichiers sont mis à jour. S’il démarre ensuite le logiciel d’Apple, Réinstaller le chargeur d’amorçage… installe le chargeur d’amorçage de RockWheel.",
  "rockboxBootloaderStays": "Débranchez l’iPod. Ses fichiers sont mis à jour, et le chargeur d’amorçage de Rockbox, s’il est là, les démarre. Réinstaller le chargeur d’amorçage… le remplace par celui de RockWheel, qui s’installe aussi si le logiciel d’Apple démarre à la place.",
  "descriptionUnread": {
   "mac": "Le Finder affichera cet iPod comme un modèle de 120 Go : cette fois, RockWheel n’a pas pu lire la description que l’iPod donne de lui-même. Pour y remédier, reconnectez-le en mode disque d’Apple et lancez RockWheel.",
   "windows": "iTunes affichera cet iPod comme un modèle de 120 Go : cette fois, RockWheel n’a pas pu lire la description que l’iPod donne de lui-même. Pour y remédier, reconnectez-le en mode disque d’Apple, lancez RockWheel et autorisez-le quand Windows le demande.",
   "linux": "Le Finder et iTunes afficheront cet iPod comme un modèle de 120 Go : cette fois, RockWheel n’a pas pu lire la description que l’iPod donne de lui-même. Pour y remédier, reconnectez-le en mode disque d’Apple, lancez RockWheel et saisissez votre mot de passe quand il est demandé."
  },
  "descriptionUnsaved": {
   "mac": "Le Finder affichera cet iPod comme un modèle de 120 Go : RockWheel n’a pas pu enregistrer la description que l’iPod donne de lui-même.",
   "windows": "iTunes affichera cet iPod comme un modèle de 120 Go : RockWheel n’a pas pu enregistrer la description que l’iPod donne de lui-même.",
   "linux": "Le Finder et iTunes afficheront cet iPod comme un modèle de 120 Go : RockWheel n’a pas pu enregistrer la description que l’iPod donne de lui-même."
  }
 },
 "errors": {
  "no_room": {
   "head": "L’iPod a besoin de {short_mb} Mo d’espace libre en plus",
   "text": {
    "mac": "Libérez de la place (retirez quelques albums dans le Finder) et réessayez. Rien n’a été modifié sur l’iPod.",
    "windows": "Libérez de la place (retirez quelques albums dans iTunes) et réessayez. Rien n’a été modifié sur l’iPod.",
    "linux": "Libérez de l’espace (retirez de la musique de l’iPod) et réessayez. Rien n’a été modifié sur l’iPod."
   }
  },
  "download": {
   "head": "Impossible de télécharger RockWheel",
   "text": "Vérifiez la connexion à Internet et appuyez sur Continuer."
  },
  "damaged": {
   "head": "Le téléchargement est endommagé",
   "text": "Ses sommes de contrôle ne correspondent pas, rien n’a donc été copié. Réessayez plus tard."
  },
  "unknown_bootloader": {
   "head": "Le chargeur d’amorçage n’est pas celui attendu",
   "text": "Le chargeur d’amorçage de cette version n’est pas l’un de ceux que l’app connaît. Rien n’a été copié."
  },
  "missing": {
   "head": "Ce dossier n’a pas de RockWheel pour cet iPod",
   "text": "Choisissez le dossier d’une version de RockWheel, ou un dossier de compilation contenant rockbox.zip."
  },
  "no_build": {
   "head": "Cette version n’a pas de RockWheel pour cet iPod",
   "text": "Installez depuis un dossier contenant RockWheel pour cet iPod, ou attendez une version qui l’a. Rien n’a été modifié."
  },
  "archive": {
   "head": "Les fichiers sont illisibles",
   "text": "L’archive du logiciel est endommagée ou n’est pas RockWheel pour cet iPod. Rien n’a été copié."
  },
  "files": {
   "head": "Les fichiers sont illisibles",
   "text": "Copiez le rapport pour signaler le problème."
  },
  "no_ipod": {
   "head": "L’iPod n’est pas connecté",
   "text": "Connectez-le et appuyez sur Continuer."
  },
  "no_volume": {
   "head": "Le volume de musique de l’iPod est absent",
   "text": "Patientez un instant, ou débranchez l’iPod et reconnectez-le, puis appuyez sur Continuer."
  },
  "more_than_one": {
   "head": "Plusieurs iPod sont connectés",
   "text": "Ne laissez que celui sur lequel installer."
  },
  "mac_formatted": {
   "head": {
    "mac": "Cet iPod est formaté pour Mac",
    "windows": "Cet iPod n’est pas formaté pour Windows"
   },
   "text": {
    "mac": "RockWheel a besoin du format Windows (FAT32). Revenez en arrière et choisissez Effacer et installer RockWheel… pour le changer. Rien n’a été modifié.",
    "windows": "RockWheel a besoin du format Windows (FAT32). Restaurez l’iPod dans iTunes sur ce PC : il sera formaté en FAT32, et effacé. Rien n’a été modifié.",
    "linux": "RockWheel a besoin du format Windows (FAT32), et sous Linux cette app ne peut pas encore changer le format. Restaurez l’iPod dans iTunes sur un PC Windows, ou changez-le avec RockWheel sur un Mac. Rien n’a été modifié."
   }
  },
  "erase_failed": {
   "head": "L’iPod n’a pas pu être effacé",
   "text": "Son nouveau format n’a pas pris : l’iPod est comme avant, formaté pour Mac, avec votre musique. Reconnectez-le et réessayez."
  },
  "erase_half": {
   "head": "L’iPod est à moitié effacé",
   "text": "Son disque n’a plus aucun des deux formats en entier. Restaurez-le dans le Finder : sélectionnez l’iPod et cliquez sur Restaurer l’iPod, ce qui lui redonne le logiciel d’Apple et le format Mac. Puis relancez RockWheel. Si le Finder ne voit pas l’iPod, mettez-le d’abord en mode disque : maintenez Menu et Select jusqu’au redémarrage, puis Select et Play."
  },
  "format_failed": {
   "head": "L’iPod n’a pas pu être formaté",
   "text": "Il est effacé, et son nouveau volume de musique n’a pas pu être écrit. Restaurez-le dans le Finder : sélectionnez l’iPod et cliquez sur Restaurer l’iPod. Puis relancez RockWheel."
  },
  "erase_not_seen": {
   "head": "Le Mac n’a pas vu le nouveau format de l’iPod",
   "text": "L’iPod est effacé et formaté pour Windows, et le logiciel d’Apple démarre toujours dessus. Débranchez-le, rebranchez-le et lancez RockWheel : l’installation reprend de là. Une fois RockWheel installé, synchronisez l’iPod avec le Finder pour récupérer votre musique."
  },
  "convert_refused": {
   "head": "RockWheel ne peut pas changer le format de cet iPod",
   "text": "Son disque n’est pas organisé comme RockWheel s’y attend pour un iPod Video, photo ou classic, rien n’a donc été effacé. Copiez le rapport pour un ticket."
  },
  "not_supported": {
   "head": "Cet iPod n’est pas pris en charge",
   "text": "RockWheel fonctionne sur l’iPod Video (5ᵉ et 5,5ᵉ génération), sur l’iPod photo et sur l’iPod classic. Rien n’a été modifié."
  },
  "not_supported_layout": {
   "head": "Cet iPod n’est pas pris en charge",
   "text": {
    "mac": "RockWheel fonctionne sur l’iPod Video (5ᵉ et 5,5ᵉ génération) et sur l’iPod photo, et le disque de cet iPod n’est pas organisé comme le leur. Si c’est l’un d’eux, restaurez-le dans le Finder (cela l’efface), puis installez RockWheel. Rien n’a été modifié.",
    "windows": "RockWheel fonctionne sur l’iPod Video (5ᵉ et 5,5ᵉ génération) et sur l’iPod photo, et le disque de cet iPod n’est pas organisé comme le leur. Si c’est l’un d’eux, restaurez-le dans iTunes ou Apple Devices (cela l’efface), puis installez RockWheel. Rien n’a été modifié.",
    "linux": "RockWheel fonctionne sur l’iPod Video (5ᵉ et 5,5ᵉ génération) et l’iPod photo, et le disque de cet iPod n’est pas organisé comme le leur. Si c’est l’un d’eux, restaurez-le dans le Finder d’un Mac ou dans iTunes sur un PC (cela l’efface), puis installez RockWheel. Rien n’a été modifié."
   }
  },
  "old_firmware": {
   "head": "Cet iPod a d’abord besoin du logiciel le plus récent d’Apple",
   "text": {
    "mac": "Il a le logiciel {has} d’Apple, et RockWheel a besoin du {needs}. Sélectionnez l’iPod dans le Finder et cliquez sur Mettre à jour, pas sur Restaurer : la mise à jour garde votre musique. Puis relancez RockWheel. Rien n’a été modifié.",
    "windows": "Il a le logiciel {has} d’Apple, et RockWheel a besoin du {needs}. Sélectionnez l’iPod dans iTunes et cliquez sur Mettre à jour, pas sur Restaurer : la mise à jour garde votre musique. Puis relancez RockWheel. Rien n’a été modifié.",
    "linux": "Il a le logiciel {has} d’Apple, et RockWheel a besoin du {needs}. Sélectionnez l’iPod dans le Finder d’un Mac ou dans iTunes sur un PC et cliquez sur Mettre à jour, pas sur Restaurer : la mise à jour garde votre musique. Puis relancez RockWheel. Rien n’a été modifié."
   },
   "classicWhy": "Mettez-le à jour avant que RockWheel ne s’installe : une mise à jour ultérieure supprime le chargeur d’amorçage de RockWheel."
  },
  "unreadable": {
   "head": "L’iPod est illisible",
   "text": "Reconnectez-le et appuyez sur Continuer."
  },
  "not_allowed": {
   "head": "Le mot de passe n’a pas été accepté",
   "text": {
    "mac": "Le mot de passe d’un administrateur est nécessaire pour lire et préparer le disque de l’iPod. Rien n’a été modifié.",
    "windows": "Le mot de passe d’un administrateur est nécessaire pour lire et préparer le disque de l’iPod. Rien n’a été modifié.",
    "linux": "Le mot de passe d’un administrateur est nécessaire pour lire et préparer le disque de l’iPod. Rien n’a été modifié. Si vous n’avez pas encore défini de mot de passe pour ce compte, comme sur un Steam Deck neuf, ouvrez Konsole et tapez passwd."
   }
  },
  "no_password": {
   "head": "Le système n’a pas pu demander votre mot de passe",
   "text": "Ouvrir le disque de l’iPod demande votre mot de passe. Sur un Steam Deck, définissez-en un d’abord : ouvrez Konsole et tapez passwd. Puis réessayez. Rien n’a été modifié."
  },
  "no_udisks": {
   "head": "RockWheel a besoin d’udisks2",
   "text": "Il trouve et ouvre l’iPod par udisks2, qui ne tourne pas sur cet ordinateur. Installez le paquet udisks2 de votre système, ou installez RockWheel avec le script dans un terminal."
  },
  "no_bootloader_file": {
   "head": "Ces fichiers ne peuvent pas préparer un nouvel iPod",
   "text": "Une première installation a besoin du bootloader de la version pour cet iPod. Choisissez le dossier d’une version, ou installez la dernière version. Rien n’a été modifié."
  },
  "prepare_refused": {
   "head": "L’iPod ne peut pas être préparé",
   "text": "Son logiciel n’est pas organisé comme prévu. Copiez le rapport pour signaler le problème. Rien n’a été modifié."
  },
  "restore_ipod": {
   "head": "RockWheel ne peut pas s’installer sur le logiciel de cet iPod",
   "text": {
    "mac": "Sa partition du logiciel est organisée d’une façon que l’installateur ne peut pas modifier sans risque, donc rien n’a été modifié. Restaurer l’iPod dans le Finder la réorganise : sélectionnez-le et cliquez sur Restaurer l’iPod. Cela efface l’iPod et supprime les modifications que d’autres apps ont apportées au logiciel d’Apple qui s’y trouve ; resynchronisez ensuite votre musique. Puis installez RockWheel.",
    "windows": "Sa partition du logiciel est organisée d’une façon que l’installateur ne peut pas modifier sans risque, donc rien n’a été modifié. Restaurer l’iPod dans iTunes ou Apple Devices la réorganise. Cela efface l’iPod et supprime les modifications que d’autres apps ont apportées au logiciel d’Apple qui s’y trouve ; resynchronisez ensuite votre musique. Puis installez RockWheel.",
    "linux": "Sa partition de logiciel interne est organisée d’une façon que l’installateur ne peut pas changer sans risque, donc rien n’a été modifié. Restaurer l’iPod dans le Finder d’un Mac ou dans iTunes sur un PC la réorganise. Cela efface l’iPod et retire les modifications que d’autres apps ont faites au logiciel d’Apple ; remettez ensuite votre musique. Puis installez RockWheel."
   }
  },
  "cut_short": {
   "head": "La dernière installation a été interrompue",
   "text": {
    "mac": "La copie, sur cet ordinateur, de ce que cette installation a modifié est abîmée ou manquante : RockWheel ne peut ni la terminer ni l’annuler. Le logiciel de l’iPod est peut-être à moitié modifié : restaurez l’iPod dans le Finder (sélectionnez-le et cliquez sur Restaurer l’iPod ; cela l’efface), puis installez RockWheel.",
    "windows": "La copie, sur cet ordinateur, de ce que cette installation a modifié est abîmée ou manquante : RockWheel ne peut ni la terminer ni l’annuler. Le logiciel de l’iPod est peut-être à moitié modifié : restaurez l’iPod dans iTunes ou Apple Devices (cela l’efface), puis installez RockWheel.",
    "linux": "La copie sur cet ordinateur de ce que cette installation a modifié est endommagée ou manquante, donc RockWheel ne peut ni la terminer ni l’annuler. Le logiciel interne de l’iPod est peut-être à moitié modifié : restaurez l’iPod dans le Finder d’un Mac ou dans iTunes sur un PC (cela l’efface), puis installez RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel n’a pas pu garder de sauvegarde",
   "text": "Il garde d’abord sur cet ordinateur une copie de ce qu’il modifie, et n’a pas pu le faire. Rien n’a été modifié."
  },
  "backup_room": {
   "head": "Il n’y a pas de place pour la sauvegarde sur cet ordinateur",
   "text": "Avant de modifier l’iPod, RockWheel garde sur cet ordinateur une copie de ce qu’il modifie, et il lui faut pour cela {short_mb} Mo libres. Libérez de la place et appuyez sur Continuer. Rien n’a été modifié."
  },
  "unmount": {
   "head": "L’iPod est utilisé",
   "text": "{by, select, none {Fermez toute fenêtre ouverte sur l’iPod et appuyez sur Continuer. Rien n’a été modifié.} other {{by} utilise l’iPod. Quittez cette app et appuyez sur Continuer. Rien n’a été modifié.}}"
  },
  "rolled_back": {
   "head": "L’iPod n’a pas pu être préparé",
   "text": "Ce qui a été écrit ne se relisait pas à l’identique, RockWheel a donc remis l’iPod comme il était. Reconnectez-le et appuyez sur Continuer pour réessayer."
  },
  "restore_failed": {
   "head": "L’iPod est resté à moitié préparé",
   "text": "RockWheel a gardé sur cet ordinateur ce qu’il a modifié. Reconnectez l’iPod et appuyez sur Continuer : il termine ou annule d’abord la modification. Si l’iPod ne démarre pas d’ici là, son mode disque fonctionne toujours : maintenez le bouton central et Play pendant qu’il redémarre."
  },
  "backup_copy": {
   "head": "RockWheel n’a pas pu garder sa sauvegarde",
   "text": "La sauvegarde de l’iPod n’a pas pu être copiée dans le dossier propre à l’app, elle est donc restée là où l’indique le rapport. Copiez le rapport pour signaler le problème."
  },
  "fda_refused": {
   "head": "macOS refuse toujours le disque de l’iPod",
   "text": "L’accès complet au disque est activé, et macOS n’a toujours pas laissé RockWheel accéder au disque de l’iPod. Copiez le rapport pour signaler le problème. Rien n’a été modifié."
  },
  "prepare_failed": {
   "head": "L’iPod n’a pas pu être préparé",
   "text": "Rien n’a été modifié sur l’iPod. Les détails disent pourquoi ; appuyez sur Continuer pour réessayer, et copiez le rapport si cela se reproduit."
  },
  "check_unknown": {
   "head": "Le disque de l’iPod n’a pas pu être lu",
   "text": "Reconnectez l’iPod et appuyez sur Continuer. Rien n’a été modifié."
  },
  "check_failed": {
   "head": "L’iPod n’a pas pu être vérifié",
   "text": "Reconnectez l’iPod et appuyez sur Continuer. Rien n’a été modifié."
  },
  "ipod_changed": {
   "head": "L’iPod a changé",
   "text": "Ne connectez que l’iPod avec lequel vous avez commencé, puis réessayez."
  },
  "write": {
   "head": "La copie s’est arrêtée",
   "text": "Reconnectez l’iPod et appuyez sur Continuer : la mise à jour reprend d’ici. D’ici là, l’iPod démarre sa version précédente."
  },
  "full": {
   "head": "L’iPod est plein",
   "text": "Libérez de la place et appuyez sur Continuer. D’ici là, l’iPod démarre sa version précédente."
  },
  "read": {
   "head": "La copie n’a pas pu être relue",
   "text": "Reconnectez l’iPod et appuyez sur Continuer pour la vérifier à nouveau."
  },
  "remount": {
   "head": "La copie n’a pas pu être vérifiée",
   "text": "{by, select, none {Fermez toute fenêtre du Finder ouverte sur l’iPod et appuyez sur Continuer.} other {{by} utilise l’iPod. Quittez cette app et appuyez sur Continuer.}}",
   "lost": "Le volume de musique de l’iPod n’a pas pu être remonté après que RockWheel l’a démonté pour la vérification. Reconnectez l’iPod et appuyez sur Continuer pour vérifier à nouveau la copie.",
   "otherDisk": "Le volume de l’iPod est revenu sur un disque dont RockWheel ne peut pas confirmer qu’il s’agit de cet iPod, donc rien n’y a été lu. Ne connectez que l’iPod avec lequel vous avez commencé, puis appuyez sur Continuer.",
   "busy": "Le volume de l’iPod est resté utilisé, il n’a donc pas pu être démonté pour la vérification, et macOS n’a pas indiqué ce qui l’utilisait. Quittez toute app qui pourrait utiliser l’iPod et appuyez sur Continuer."
  },
  "mismatch": {
   "head": "La copie ne correspondait pas, deux fois",
   "text": "Un fichier se relisait différemment après avoir été réécrit. L’iPod a peut-être un problème de disque : copiez le rapport pour signaler le problème, puis appuyez sur Continuer pour réessayer une fois."
  },
  "generic": {
   "head": "Un problème est survenu",
   "text": "Copiez le rapport pour signaler le problème."
  },
  "afterErase": "L’iPod est effacé et au format Windows désormais ; le logiciel d’Apple démarre toujours dessus. Appuyez sur Continuer pour installer RockWheel. Une fois installé, synchronisez l’iPod avec le Finder pour récupérer votre musique.",
  "erasedNote": "L’iPod est déjà effacé et au format Windows : une fois RockWheel installé, synchronisez-le avec le Finder pour récupérer votre musique.",
  "nothingChanged": "Rien n’a été modifié.",
  "cancelledHead": "La fenêtre du mot de passe a été annulée",
  "classic_erase_failed": {
   "head": "L’iPod n’a pas pu être effacé",
   "text": "Son nouveau format n’a pas pris : l’iPod est comme avant, avec votre musique. Reconnectez-le et réessayez."
  },
  "classic_unfinished": {
   "head": "Le passage de l’iPod au format Windows n’a pas abouti",
   "text": "L’iPod est effacé. Reconnectez-le en mode disque d’Apple et lancez RockWheel : il formate l’iPod une nouvelle fois. Ne le formatez pas dans Windows."
  },
  "classic_damaged": {
   "head": "Le disque de l’iPod n’a pas pu être remis comme avant",
   "text": "L’iPod est effacé. Restaurez-le dans le Finder ou iTunes : cela le reformate, et une synchronisation ramène votre musique. Copiez le rapport pour un ticket."
  },
  "classic_not_seen": {
   "head": "L’ordinateur n’a pas vu le nouveau format de l’iPod",
   "text": "L’iPod est effacé et formaté pour Windows. Débranchez-le, reconnectez-le en mode disque d’Apple et lancez RockWheel : il installe à partir de là."
  },
  "remove_failed": {
   "head": "RockWheel n’a pas pu être supprimé",
   "text": "Rien n’a été modifié. Les détails disent pourquoi."
  },
  "remove_damaged": {
   "head": "La partition du firmware de l’iPod est peut-être endommagée",
   "text": "L’écriture ne s’est pas relue correctement, et l’ancien contenu n’a pas pu être remis. Restaurez l’iPod dans le Finder ou iTunes : cela l’efface, et une synchronisation ramène votre musique. Copiez le rapport pour un ticket."
  },
  "remove_nothing": {
   "head": "Il n’y a pas de chargeur d’amorçage de RockWheel sur cet iPod",
   "text": "Il démarre déjà le logiciel d’Apple. Rien n’a été modifié."
  }
 },
 "stopped": {
  "head": "Arrêté",
  "text": "La mise à jour n’est pas terminée. D’ici là, l’iPod démarre sa version précédente. L’app proposera de la terminer la prochaine fois.",
  "textEarly": "Rien n’a été modifié sur l’iPod."
 },
 "copyReport": "Copier le rapport",
 "copied": "Copié",
 "continueButton": "Continuer",
 "finishButton": "Terminer la mise à jour",
 "back": "Retour",
 "details": "Détails",
 "fda": {
  "head": "Autorisez RockWheel à accéder au disque de l’iPod",
  "text": "macOS n’a pas laissé RockWheel lire ni préparer le disque de l’iPod, même avec votre mot de passe. Il lui faut une fois l’accès complet au disque :",
  "steps": [
   "Ouvrez Réglages Système › Confidentialité et sécurité › Accès complet au disque.",
   "Activez RockWheel. S’il n’est pas dans la liste, ajoutez-le avec + : il est dans Applications.",
   "Si macOS propose de quitter RockWheel, acceptez, puis rouvrez-le.",
   "Appuyez sur Réessayer."
  ],
  "open": "Ouvrir les Réglages",
  "again": "Réessayer",
  "note": "RockWheel ne s’en sert que pour le disque de l’iPod. Vous pourrez désactiver cet accès ensuite."
 },
 "options": {
  "head": "Options",
  "games": {
   "title": "Jeux supplémentaires",
   "text": "Huit jeux de Rockbox dans Extras › Jeux, à jour à chaque mise à jour.",
   "always": "{games} sont toujours là.",
   "pendingOn": "Les jeux supplémentaires sont ajoutés lors de l’installation ou de la mise à jour.",
   "pendingOff": "Les jeux supplémentaires sont retirés lors de l’installation ou de la mise à jour.",
   "pendingAdd": "{n, plural, one {Le jeu {games} est ajouté lors de l’installation ou de la mise à jour.} many {Les jeux {games} sont ajoutés lors de l’installation ou de la mise à jour.} other {Les jeux {games} sont ajoutés lors de l’installation ou de la mise à jour.}}",
   "pendingDrop": "{n, plural, one {Le jeu {games} est retiré lors de l’installation ou de la mise à jour.} many {Les jeux {games} sont retirés lors de l’installation ou de la mise à jour.} other {Les jeux {games} sont retirés lors de l’installation ou de la mise à jour.}}",
   "noIpod": "Connectez l’iPod pour choisir.",
   "noGames": "La dernière version n’a pas de jeux supplémentaires pour cet iPod.",
   "names": {
    "2048": "2048",
    "bubbles": "Bubbles",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Casse-briques",
    "solitaire": "Solitaire",
    "jewels": "Joyaux",
    "minesweeper": "Démineur",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Dossiers de listes de lecture",
   "text": {
    "mac": "Le Finder ne synchronise pas les dossiers de listes de lecture avec cet iPod. Transférez-les depuis Musique : ils apparaîtront après votre prochaine synchronisation.",
    "windows": "iTunes ne synchronise pas les dossiers de listes de lecture avec cet iPod. Transférez-les depuis iTunes : ils apparaîtront après votre prochaine synchronisation."
   },
   "more": {
    "mac": "Quand vous modifiez vos dossiers, transférez-les à nouveau. Seuls les noms des dossiers et les listes qu’ils contiennent vont sur l’iPod.",
    "windows": "Quand vous modifiez vos dossiers, transférez-les à nouveau. Seuls les noms des dossiers et les listes qu’ils contiennent vont sur l’iPod."
   },
   "hint": {
    "mac": "macOS demande une fois si RockWheel peut lire vos listes de lecture dans Musique.",
    "windows": "Il faut iTunes du site d’Apple : celui du Microsoft Store ne peut pas être lu."
   },
   "go": {
    "mac": "Transférer depuis Musique",
    "windows": "Transférer depuis iTunes"
   },
   "reading": {
    "mac": "Lecture de vos listes de lecture dans Musique…",
    "windows": "Lecture de vos listes de lecture dans iTunes…"
   },
   "done": "{folders, plural, one {# dossier avec {playlists, plural, one {# liste} many {# de listes} other {# listes}} a été transféré sur l’iPod. Il apparaîtra après votre prochaine synchronisation.} many {# de dossiers avec {playlists, plural, one {# liste} many {# de listes} other {# listes}} ont été transférés sur l’iPod. Ils apparaîtront après votre prochaine synchronisation.} other {# dossiers avec {playlists, plural, one {# liste} many {# de listes} other {# listes}} ont été transférés sur l’iPod. Ils apparaîtront après votre prochaine synchronisation.}}",
   "none": {
    "mac": "Musique n’a aucun dossier de listes de lecture, rien n’a donc été écrit : l’iPod garde les dossiers qu’il a. Si Musique vient de s’ouvrir, attendez que votre bibliothèque soit chargée, puis réessayez.",
    "windows": "iTunes n’a aucun dossier de listes de lecture, rien n’a donc été écrit : l’iPod garde les dossiers qu’il a. Si iTunes vient de s’ouvrir, attendez que votre bibliothèque soit chargée, puis réessayez."
   },
   "needsRockWheel": "Installez d’abord RockWheel, car les dossiers vont dans son propre dossier sur l’iPod.",
   "openAutomation": "Ouvrir les Réglages",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel n’est pas autorisé à lire Musique. Dans Réglages Système › Confidentialité et sécurité › Automatisation, activez Musique sous RockWheel, puis réessayez. Rien n’a été écrit.",
     "windows": "iTunes a refusé. Rien n’a été écrit."
    },
    "no_answer": {
     "mac": "Musique n’a pas répondu. Ouvrez Musique, fermez toute fenêtre qu’il affiche, puis réessayez. Rien n’a été écrit.",
     "windows": "iTunes n’a pas répondu. Ouvrez iTunes, fermez toute fenêtre qu’il affiche, puis réessayez. Rien n’a été écrit."
    },
    "no_itunes": "Impossible de joindre iTunes. Installez iTunes depuis le site d’Apple (celui du Microsoft Store ne peut pas être lu), ouvrez-le une fois, puis réessayez. Rien n’a été écrit.",
    "unreadable": {
     "mac": "La réponse de Musique est illisible. Rien n’a été écrit.",
     "windows": "La réponse d’iTunes est illisible. Rien n’a été écrit."
    },
    "failed": {
     "mac": "La lecture des listes de lecture dans Musique a échoué. Rien n’a été écrit.",
     "windows": "La lecture des listes de lecture dans iTunes a échoué. Rien n’a été écrit."
    },
    "no_rockwheel": "Installez d’abord RockWheel : les dossiers vont dans son propre dossier sur l’iPod. Rien n’a été écrit.",
    "no_ipod": "Connectez l’iPod, puis réessayez. Rien n’a été écrit.",
    "more_than_one": "Plusieurs iPod sont connectés. N’en laissez qu’un, puis réessayez. Rien n’a été écrit.",
    "mac_formatted": "Cet iPod a d’abord besoin du format Windows (FAT32). Rien n’a été écrit.",
    "no_volume": "Le volume de musique de l’iPod est absent. Patientez un instant, puis réessayez. Rien n’a été écrit.",
    "ipod_changed": "L’iPod a changé pendant la lecture des listes. Reconnectez-le, puis réessayez. Rien n’a été écrit.",
    "write": "Les dossiers n’ont pas pu être écrits sur l’iPod. Reconnectez-le, puis transférez-les à nouveau.",
    "generic": "Un problème est survenu. Rien n’a été écrit."
   }
  },
  "covers": {
   "title": "Pochettes",
   "line": {
    "awaitingSync": "Les pochettes ne sont pas encore synchronisées. Synchronisez votre iPod.",
    "waiting": "{n, plural, one {# pochette n’est pas encore synchronisée. Synchronisez à nouveau.} many {# pochettes ne sont pas encore synchronisées. Synchronisez à nouveau.} other {# pochettes ne sont pas encore synchronisées. Synchronisez à nouveau.}}",
    "cantShow": "{n, plural, one {# pochette ne peut pas être affichée sur l’iPod. Cliquez sur le bouton ci-dessous pour en faire une copie qu’il peut afficher.} many {# pochettes ne peuvent pas être affichées sur l’iPod. Cliquez sur le bouton ci-dessous pour en faire des copies qu’il peut afficher.} other {# pochettes ne peuvent pas être affichées sur l’iPod. Cliquez sur le bouton ci-dessous pour en faire des copies qu’il peut afficher.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# morceau n’a pas de pochette dans Musique. Ajoutez-la dans Musique, puis synchronisez.} many {# morceaux n’ont pas de pochette dans Musique. Ajoutez-la dans Musique, puis synchronisez.} other {# morceaux n’ont pas de pochette dans Musique. Ajoutez-la dans Musique, puis synchronisez.}}",
     "windows": "{n, plural, one {# morceau n’a pas de pochette dans iTunes. Ajoutez-la dans iTunes, puis synchronisez.} many {# morceaux n’ont pas de pochette dans iTunes. Ajoutez-la dans iTunes, puis synchronisez.} other {# morceaux n’ont pas de pochette dans iTunes. Ajoutez-la dans iTunes, puis synchronisez.}}",
     "linux": "{n, plural, one {# morceau n’a pas de pochette dans l’app avec laquelle vous synchronisez. Ajoutez-la dans cette app, puis synchronisez.} many {# morceaux n’ont pas de pochette dans l’app avec laquelle vous synchronisez. Ajoutez-la dans cette app, puis synchronisez.} other {# morceaux n’ont pas de pochette dans l’app avec laquelle vous synchronisez. Ajoutez-la dans cette app, puis synchronisez.}}"
    },
    "blurry": "Certaines pochettes semblent floues dans le menu principal. Choisissez « Refaire les pochettes synchronisées » sur l’iPod, puis synchronisez.",
    "allFine": "Toutes les pochettes sont sur l’iPod."
   },
   "go": "Faire les pochettes des morceaux ajoutés manuellement",
   "goCount": "{n, plural, one {Faire les pochettes pour # morceau ajouté manuellement} many {Faire les pochettes pour # morceaux ajoutés manuellement} other {Faire les pochettes pour # morceaux ajoutés manuellement}}",
   "synced": "Les morceaux synchronisés reçoivent leurs pochettes de votre ordinateur.",
   "allSynced": "Tous les morceaux de cet iPod sont synchronisés. Leurs pochettes viennent de votre ordinateur."
  },
  "extcovers": {
   "hint": "Les images viennent des morceaux eux-mêmes, ou de cover.jpg ou folder.jpg à côté d’eux.",
   "stop": "Arrêter",
   "stopping": "Arrêt…",
   "reading": "Lecture des morceaux de l’iPod…",
   "readingCount": "Lecture des morceaux de l’iPod… {done} sur {total}",
   "making": "Création des pochettes… {done} sur {total}",
   "writing": "Écriture des pochettes sur l’iPod…",
   "done": "{n, plural, one {# pochette est partie sur l’iPod.} many {# pochettes sont parties sur l’iPod.} other {# pochettes sont parties sur l’iPod.}}",
   "leftOut": "{n, plural, one {# n’avait pas la place. L’iPod la fait lui-même s’il le peut.} many {# n’avaient pas la place. L’iPod fait lui-même celles qu’il peut.} other {# n’avaient pas la place. L’iPod fait lui-même celles qu’il peut.}}",
   "clashing": "{n, plural, one {# image est laissée à l’iPod : elle commence et finit comme une autre, et l’iPod les confondrait.} many {# images sont laissées à l’iPod : chacune commence et finit comme une autre, et l’iPod les confondrait.} other {# images sont laissées à l’iPod : chacune commence et finit comme une autre, et l’iPod les confondrait.}}",
   "undecodable": "{n, plural, one {# image n’a pas pu être lue.} many {# images n’ont pas pu être lues.} other {# images n’ont pas pu être lues.}}",
   "eject": "Éjectez-le : elles apparaîtront une fois sa bibliothèque mise à jour.",
   "noPictures": "Aucun des morceaux ajoutés manuellement n’a d’image, ni dans le morceau ni à côté.",
   "allKnown": "L’iPod a déjà les pochettes de tous les morceaux ajoutés manuellement.",
   "knownRest": "L’iPod a déjà les autres.",
   "unreadable": "Les images de ces morceaux n’ont pas pu être lues. Rien n’a été écrit.",
   "noRoom": "Il n’y a pas de place sur l’iPod pour les pochettes. Libérez de l’espace, puis réessayez. Rien n’a été écrit.",
   "stopped": "Arrêté. Rien n’a été écrit.",
   "needsRockWheel": "Installez d’abord RockWheel, car les pochettes vont dans son propre dossier sur l’iPod.",
   "errors": {
    "older": "Mettez d’abord RockWheel à jour : la version de cet iPod n’accepte pas les pochettes de l’ordinateur. Rien n’a été écrit.",
    "read": "Les morceaux de l’iPod n’ont pas pu être lus. Reconnectez-le, puis réessayez. Rien n’a été écrit.",
    "not_allowed": "macOS ne laisse pas RockWheel lire l’iPod : autorisez-le dans Réglages Système › Confidentialité et sécurité › Fichiers et dossiers › RockWheel › Volumes amovibles. Rien n’a été écrit.",
    "not_allowed_old": "macOS ne laisse pas RockWheel lire l’iPod : autorisez-le dans Préférences Système › Sécurité et confidentialité › Confidentialité › Fichiers et dossiers › RockWheel › Volumes amovibles. Rien n’a été écrit.",
    "write": "Les pochettes n’ont pas pu être écrites sur l’iPod. Reconnectez-le, puis réessayez."
   }
  },
  "damaged": {
   "title": "Fichiers endommagés",
   "none": "L’iPod n’a remarqué aucun fichier endommagé.",
   "songs": "{n, plural, one {# morceau est endommagé.} many {# morceaux sont endommagés.} other {# morceaux sont endommagés.}}",
   "albums": "{n, plural, one {Les pochettes de # album sont endommagées.} many {Les pochettes de # albums sont endommagées.} other {Les pochettes de # albums sont endommagées.}}",
   "both": "{songs, plural, one {# morceau} many {# morceaux} other {# morceaux}} et {albums, plural, one {les pochettes de # album} many {les pochettes de # albums} other {les pochettes de # albums}} sont endommagés.",
   "pictures": "{n, plural, one {L’iPod ne peut pas lire # image.} many {L’iPod ne peut pas lire # images.} other {L’iPod ne peut pas lire # images.}}",
   "review": "Voir…",
   "under": {
    "mac": "RockWheel trouve les fichiers endommagés dans les journaux que l’iPod écrit chaque fois que vous le connectez. La liste reste sur ce Mac.",
    "windows": "RockWheel trouve les fichiers endommagés dans les journaux que l’iPod écrit chaque fois que vous le connectez. La liste reste sur ce PC.",
    "linux": "RockWheel trouve les fichiers endommagés dans les journaux que l’iPod écrit chaque fois que vous le connectez. La liste reste sur cet ordinateur."
   }
  },
  "language": {
   "title": "Langue",
   "automatic": "Automatique : {language}"
  }
 },
 "logs": {
  "head": "Envoyer les journaux de l’iPod",
  "sub": "RockWheel met ces fichiers de l’iPod dans un seul zip, dans votre dossier Téléchargements. Vous envoyez ce zip vous-même, par e-mail ou sur GitHub.",
  "what": {
   "health": "erreurs, batterie, veille et vitesses du processeur",
   "crash": "plantages et blocages",
   "accessory": "messages entre l’iPod et une voiture, une station d’accueil ou une télécommande",
   "drive": "modèle et fonctions du disque, sans son numéro de série",
   "older": "entrées plus anciennes de {name}"
  },
  "tooBig": "plus de 1 Mo, laissé de côté",
  "kb": "{n} Ko",
  "mb": "{n} Mo",
  "about": "environ {size}",
  "hide": "Retirer les noms des morceaux et les chemins",
  "named": "{n, plural, =0 {Aucune ligne ne contient de nom de morceau, d’album ou de fichier.} one {# ligne contient un nom de morceau, d’album ou de fichier. Le nom devient <song 1>, <album 1> ou similaire.} many {# lignes contiennent des noms de morceaux, d’albums ou de fichiers. Les noms deviennent <song 1>, <album 1>, etc.} other {# lignes contiennent des noms de morceaux, d’albums ou de fichiers. Les noms deviennent <song 1>, <album 1>, etc.}}",
  "car": "Les noms dans les messages entre l’iPod et une voiture sont retirés aussi.",
  "githubHides": "Pour GitHub, les noms des morceaux et les chemins sont toujours retirés.",
  "note": "Que s’est-il passé ? (facultatif)",
  "notePublic": "Sur GitHub, votre note est publique. Elle devient le titre et le texte de l’issue.",
  "placeholder": "Par exemple : l’iPod s’est bloqué quand j’ai ouvert Cover Flow.",
  "preview": "Afficher ce qui est envoyé",
  "legend": "Les mots surlignés remplacent des noms. Le reste est exactement tel que l’iPod l’a écrit.",
  "legendRaw": "C’est exactement tel que l’iPod l’a écrit.",
  "ways": "Un e-mail ne va qu’à l’auteur de RockWheel. Tout le monde peut lire une issue GitHub et les journaux qu’elle contient.",
  "cancel": "Annuler",
  "github": "Ouvrir une issue GitHub",
  "email": "Créer un e-mail",
  "done": "Terminé",
  "reading": "Lecture des journaux sur l’iPod…",
  "busy": "Attendez que RockWheel ait fini avec l’iPod, puis réessayez.",
  "readFailed": "Les journaux n’ont pas pu être lus sur l’iPod. Reconnectez-le, puis réessayez.",
  "none": "Cet iPod n’a encore aucun journal.",
  "saveFailed": "Le zip n’a pas pu être enregistré dans votre dossier Téléchargements.",
  "saved": "{hidden, select, yes {{zip} est dans Téléchargements, sans noms de morceaux ni chemins.} other {{zip} est dans Téléchargements, avec les journaux exactement tels que l’iPod les a écrits.}}",
  "mail": {
   "head": "Votre e-mail est prêt",
   "composed": {
    "mac": "Mail a un nouveau message pour l’auteur de RockWheel, avec le zip et votre note. Vérifiez le message, puis cliquez sur Envoyer dans Mail.",
    "windows": "Votre logiciel de messagerie a un nouveau message pour l’auteur de RockWheel, avec le zip et votre note. Vérifiez le message, puis envoyez-le."
   },
   "composedNote": "Votre logiciel de messagerie a un nouveau message pour l’auteur de RockWheel, avec votre note. Vérifiez le message, puis envoyez-le.",
   "ifMissing": "Si le zip n’est pas dans le message, faites-le glisser depuis le dossier Téléchargements.",
   "dragIn": "Faites glisser le zip dans le message depuis le dossier Téléchargements.",
   "anyAccount": "Vous pouvez aussi envoyer le zip depuis n’importe quel compte e-mail à {address}.",
   "noApp": "Aucun logiciel de messagerie ne s’est ouvert. Envoyez le zip depuis n’importe quel compte e-mail à {address}."
  },
  "issue": {
   "head": "Terminez l’issue sur GitHub",
   "opened": "Une nouvelle issue est ouverte dans votre navigateur. Votre note, le modèle de l’iPod et les deux versions sont déjà remplis.",
   "noBrowser": "Le navigateur ne s’est pas ouvert. Créez une issue sur {address}, puis faites glisser le zip dans son texte.",
   "steps": [
    "Connectez-vous à GitHub s’il le demande.",
    "Faites glisser le zip du dossier Téléchargements dans le texte de l’issue.",
    "Cliquez sur Create."
   ],
   "publicHead": "L’issue est publique.",
   "public": "Tout le monde peut la lire, ainsi que les journaux, donc les noms des morceaux et les chemins sont toujours retirés pour GitHub."
  }
 },
 "report": {
  "head": "Fichiers endommagés sur l’iPod",
  "sub": "{since, select, none {Quand vous réparez un fichier, il quitte cette liste après la prochaine mise à jour de la bibliothèque de l’iPod.} other {Trouvés par l’iPod depuis le {since}. Quand vous réparez un fichier, il quitte cette liste après la prochaine mise à jour de la bibliothèque de l’iPod.}}",
  "synced": "Synchronisé",
  "syncedSongs": "{n, plural, one {# morceau synchronisé} many {# morceaux synchronisés} other {# morceaux synchronisés}}",
  "how": "{how, select, before {arrêté avant tout son} after {arrêté après le début de la lecture} other {ses tags n’ont pas pu être lus}}",
  "now": "{now, select, gone {supprimé depuis} other {remplacé depuis}}",
  "picture": "{p, select, folder {l’image du dossier} other {l’image dans le morceau}}",
  "frozeFile": "Un fichier {format} de {size}",
  "songs": "{n, plural, one {# morceau} many {# morceaux} other {# morceaux}}",
  "songsNamed": "{n, plural, one {# morceau nommé} many {# morceaux nommés} other {# morceaux nommés}}",
  "allOf": "{n, plural, =1 {son seul morceau} one {tous ses # morceaux} many {tous ses # morceaux} other {tous ses # morceaux}}",
  "ofIts": "{n} de ses {total, plural, one {# morceau} many {# morceaux} other {# morceaux}}",
  "more": {
   "songs": "{n, plural, one {Afficher # autre morceau} many {Afficher # autres morceaux} other {Afficher # autres morceaux}}",
   "files": "{n, plural, one {Afficher # autre fichier} many {Afficher # autres fichiers} other {Afficher # autres fichiers}}",
   "albums": "{n, plural, one {Afficher # autre album} many {Afficher # autres albums} other {Afficher # autres albums}}",
   "pictures": "{n, plural, one {Afficher # autre image} many {Afficher # autres images} other {Afficher # autres images}}"
  },
  "named": {
   "plays": "{n, plural, one {L’iPod ne nomme que quelques morceaux à la fois, donc # autre lecture échouée n’a pas de nom.} many {L’iPod ne nomme que quelques morceaux à la fois, donc # autres lectures échouées n’ont pas de nom.} other {L’iPod ne nomme que quelques morceaux à la fois, donc # autres lectures échouées n’ont pas de nom.}}",
   "albums": "{total, plural, one {L’iPod a nommé {n} sur # album. Une reconstruction le répare.} many {L’iPod a nommé les {n} premiers des # albums. Une reconstruction les répare tous.} other {L’iPod a nommé les {n} premiers des # albums. Une reconstruction les répare tous.}}",
   "some": "{total, plural, one {L’iPod en a nommé {n} sur #. Il n’en nomme que quelques-uns à la fois. Réparez ceux-ci et éjectez l’iPod. Après sa mise à jour de la bibliothèque, connectez-le à nouveau pour voir les suivants.} many {L’iPod en a nommé {n} sur #. Il n’en nomme que quelques-uns à la fois. Réparez ceux-ci et éjectez l’iPod. Après sa mise à jour de la bibliothèque, connectez-le à nouveau pour voir les suivants.} other {L’iPod en a nommé {n} sur #. Il n’en nomme que quelques-uns à la fois. Réparez ceux-ci et éjectez l’iPod. Après sa mise à jour de la bibliothèque, connectez-le à nouveau pour voir les suivants.}}",
   "list": "{total, plural, one {La liste de l’iPod en nomme {n} sur #. Une fois ceux-ci réparés, la prochaine mise à jour de la bibliothèque liste les autres.} many {La liste de l’iPod en nomme {n} sur #. Une fois ceux-ci réparés, la prochaine mise à jour de la bibliothèque liste les autres.} other {La liste de l’iPod en nomme {n} sur #. Une fois ceux-ci réparés, la prochaine mise à jour de la bibliothèque liste les autres.}}"
  },
  "groups": {
   "left_out": {
    "title": "Morceaux laissés hors de la bibliothèque",
    "text": "{n, plural, one {L’iPod ne peut pas lire ses tags, donc il ne l’affiche pas dans Musique. Il a été copié sur l’iPod sans synchronisation.} many {L’iPod ne peut pas lire leurs tags, donc il ne les affiche pas dans Musique. Ils ont été copiés sur l’iPod sans synchronisation.} other {L’iPod ne peut pas lire leurs tags, donc il ne les affiche pas dans Musique. Ils ont été copiés sur l’iPod sans synchronisation.}}",
    "advice": "Mettez une copie intacte à sa place, ou supprimez le fichier. L’iPod le relit à la prochaine mise à jour de la bibliothèque."
   },
   "not_played": {
    "title": "Morceaux qui n’ont pas été lus",
    "text": "{n, plural, one {L’iPod n’a pas pu le lire à cause d’une erreur dans le fichier.} many {L’iPod n’a pas pu les lire à cause d’erreurs dans les fichiers.} other {L’iPod n’a pas pu les lire à cause d’erreurs dans les fichiers.}}",
    "advice": {
     "mac": "{has, select, synced {Lisez le morceau dans Musique sur ce Mac. S’il ne se lit pas là non plus, le morceau lui-même est endommagé, donc remplacez-le dans Musique et synchronisez. S’il se lit, envoyez les journaux de l’iPod.} sideloaded {Mettez une copie intacte à sa place, ou supprimez le fichier.} other {Lisez un morceau synchronisé dans Musique sur ce Mac. S’il ne se lit pas là non plus, le morceau lui-même est endommagé, donc remplacez-le dans Musique et synchronisez. S’il se lit, envoyez les journaux de l’iPod. Remplacez un fichier ajouté manuellement par une copie intacte, ou supprimez-le.}}",
     "windows": "{has, select, synced {Lisez le morceau dans iTunes sur ce PC. S’il ne se lit pas là non plus, le morceau lui-même est endommagé, donc remplacez-le dans iTunes et synchronisez. S’il se lit, envoyez les journaux de l’iPod.} sideloaded {Mettez une copie intacte à sa place, ou supprimez le fichier.} other {Lisez un morceau synchronisé dans iTunes sur ce PC. S’il ne se lit pas là non plus, le morceau lui-même est endommagé, donc remplacez-le dans iTunes et synchronisez. S’il se lit, envoyez les journaux de l’iPod. Remplacez un fichier ajouté manuellement par une copie intacte, ou supprimez-le.}}",
     "linux": "{has, select, synced {Lisez le morceau dans l’app avec laquelle vous synchronisez. S’il ne se lit pas là non plus, le morceau lui-même est endommagé, donc remplacez-le dans cette app et synchronisez. S’il se lit, envoyez les journaux de l’iPod.} sideloaded {Mettez une copie intacte à sa place, ou supprimez le fichier.} other {Lisez un morceau synchronisé dans l’app avec laquelle vous synchronisez. S’il ne se lit pas là non plus, le morceau lui-même est endommagé, donc remplacez-le dans cette app et synchronisez. S’il se lit, envoyez les journaux de l’iPod. Remplacez un fichier ajouté manuellement par une copie intacte, ou supprimez-le.}}"
    }
   },
   "froze": {
    "title": "Fichiers sur lesquels l’iPod s’est bloqué",
    "text": "{n, plural, one {L’iPod s’est bloqué ou a redémarré pendant qu’il lisait les tags de ce fichier. Il laisse maintenant le fichier hors de la bibliothèque jusqu’à ce qu’il change.} many {L’iPod s’est bloqué ou a redémarré pendant qu’il lisait les tags de ces fichiers. Il les laisse maintenant hors de la bibliothèque jusqu’à ce qu’ils changent.} other {L’iPod s’est bloqué ou a redémarré pendant qu’il lisait les tags de ces fichiers. Il les laisse maintenant hors de la bibliothèque jusqu’à ce qu’ils changent.}}",
    "advice": "Mettez une copie intacte à sa place, ou supprimez le fichier."
   },
   "noise": {
    "title": "Albums dont les pochettes synchronisées sont endommagées",
    "text": "{n, plural, one {Certaines des pochettes synchronisées sur l’iPod pour cet album sont endommagées. L’iPod affiche une autre copie intacte d’une pochette s’il en a une, sinon aucune pochette.} many {Certaines des pochettes synchronisées sur l’iPod pour ces albums sont endommagées. L’iPod affiche une autre copie intacte d’une pochette s’il en a une, sinon aucune pochette.} other {Certaines des pochettes synchronisées sur l’iPod pour ces albums sont endommagées. L’iPod affiche une autre copie intacte d’une pochette s’il en a une, sinon aucune pochette.}}",
    "advice": "Choisissez « Refaire les pochettes synchronisées » sur l’iPod, puis synchronisez. Cette synchronisation copie à nouveau chaque pochette et peut prendre un moment."
   },
   "cant_show": {
    "title": "Pochettes que l’iPod ne peut pas afficher",
    "text": "{n, plural, one {Ce morceau ajouté manuellement a son image en PNG ou en JPEG progressif, et l’iPod ne peut pas afficher ces formats.} many {Ces morceaux ajoutés manuellement ont leurs images en PNG ou en JPEG progressif, et l’iPod ne peut pas afficher ces formats.} other {Ces morceaux ajoutés manuellement ont leurs images en PNG ou en JPEG progressif, et l’iPod ne peut pas afficher ces formats.}}",
    "advice": "RockWheel peut en faire des copies que l’iPod peut afficher."
   },
   "pictures": {
    "title": "Images que l’iPod ne peut pas lire",
    "text": "{n, plural, one {Cette image d’un morceau ajouté manuellement est endommagée, ou dans un format que l’iPod ne lit pas.} many {Ces images de morceaux ajoutés manuellement sont endommagées, ou dans un format que l’iPod ne lit pas.} other {Ces images de morceaux ajoutés manuellement sont endommagées, ou dans un format que l’iPod ne lit pas.}}",
    "advice": "Ouvrez l’image dans un éditeur d’images et enregistrez-la à nouveau en JPEG."
   }
  },
  "unplugged": "{n, plural, one {L’iPod a été débranché une fois sans éjection après que l’ordinateur y a écrit. Éjectez-le avant de le débrancher, car un fichier encore en cours d’écriture peut être endommagé.} many {L’iPod a été débranché # fois sans éjection après que l’ordinateur y a écrit. Éjectez-le avant de le débrancher, car un fichier encore en cours d’écriture peut être endommagé.} other {L’iPod a été débranché # fois sans éjection après que l’ordinateur y a écrit. Éjectez-le avant de le débrancher, car un fichier encore en cours d’écriture peut être endommagé.}}",
  "limits": "Cette liste ne contient que ce que l’iPod a remarqué. Un MP3 continue de jouer au-delà d’une partie endommagée, et l’iPod ne trouve les autres morceaux endommagés que lorsqu’il les lit."
 },
 "lastfm": {
  "send": "Envoyer mes écoutes à Last.fm",
  "text": {
   "mac": "Quand vous connectez un iPod avec RockWheel, les morceaux qu’il a lus vont sur votre compte Last.fm. Tant que c’est activé, RockWheel garde une icône dans la barre des menus.",
   "windows": "Quand vous connectez un iPod avec RockWheel, les morceaux qu’il a lus vont sur votre compte Last.fm. Tant que c’est activé, RockWheel garde une icône dans la zone de notification."
  },
  "signingIn": "Autorisez RockWheel sur la page de Last.fm dans votre navigateur, puis revenez ici.",
  "openPage": "Rouvrir la page",
  "cancel": "Annuler",
  "signInFailed": "La connexion n’a pas abouti : {error}",
  "failed": "L’envoi n’a pas abouti : {error}",
  "loginFailed": "Le lancement à l’ouverture de session n’a pas pu être modifié : {error}",
  "moveFirst": "Placez d’abord RockWheel dans le dossier Applications : l’assistant Last.fm se lance à l’ouverture de session depuis l’endroit où se trouve RockWheel.",
  "move": "Placer dans Applications",
  "moveFailed": "RockWheel n’a pas pu être déplacé : {error}",
  "moveDenied": "macOS n’a pas laissé RockWheel modifier la copie du dossier Applications. Faites glisser RockWheel dedans vous-même, ou autorisez-le dans Réglages Système › Confidentialité et sécurité › Gestion des apps, puis réessayez.",
  "moveNotYours": "La copie de RockWheel du dossier Applications appartient à un autre utilisateur ou à macOS : celle-ci ne peut pas la remplacer. Faites glisser RockWheel dedans vous-même : le Finder demandera votre mot de passe.",
  "logKept": "Le journal de l’iPod n’a pas pu être vidé : ses écoutes seront donc vérifiées à nouveau la prochaine fois ; aucune n’est envoyée deux fois.",
  "signedIn": "Connecté en tant que {name}",
  "signOut": "Se déconnecter de Last.fm",
  "atLogin": "Lancer à l’ouverture de session",
  "notify": "Me prévenir après chaque envoi",
  "notifyOff": "Les notifications de RockWheel Last.fm sont désactivées dans les Réglages Système",
  "notifyOffOld": "Les notifications de RockWheel Last.fm sont désactivées dans les Préférences Système",
  "notifyOpen": "Ouvrir les réglages des notifications",
  "notifyOpenOld": "Ouvrir les préférences des notifications",
  "stopped": "L’envoi est arrêté : rien n’est envoyé tant que vous ne le relancez pas ici ou ne rouvrez pas votre session.",
  "start": "Lancer",
  "signInAgain": "Se reconnecter",
  "waitingPlays": "{n, plural, one {# écoute attend le prochain envoi.} many {# d’écoutes attendent le prochain envoi.} other {# écoutes attendent le prochain envoi.}}",
  "tooOld": "{n, plural, one {# écoute datait de plus de deux semaines, ce que Last.fm n’accepte pas.} many {# d’écoutes dataient de plus de deux semaines, ce que Last.fm n’accepte pas.} other {# écoutes dataient de plus de deux semaines, ce que Last.fm n’accepte pas.}}",
  "ahead": "{n, plural, one {# écoute est datée de plus d’un jour après l’horloge de cet ordinateur : l’horloge de l’iPod était sans doute fausse.} many {# d’écoutes sont datées de plus d’un jour après l’horloge de cet ordinateur : l’horloge de l’iPod était sans doute fausse.} other {# écoutes sont datées de plus d’un jour après l’horloge de cet ordinateur : l’horloge de l’iPod était sans doute fausse.}}",
  "review": "Voir…",
  "aheadSheet": {
   "head": "Écoutes datées dans le futur",
   "text": "L’horloge de cet ordinateur indique {now} ({zone}). L’iPod a enregistré ces écoutes plus d’un jour plus tard, donc Last.fm ne les accepterait pas : elles attendent dans le journal de l’iPod.",
   "logged": "Enregistrée le",
   "song": "Morceau",
   "setAside": "Les mettre de côté",
   "keep": "Les laisser attendre",
   "note": "Mises de côté, elles ne sont pas envoyées, et une copie reste sur cet ordinateur. Réglez ensuite l’horloge de l’iPod.",
   "needsIpod": "Connectez l’iPod pour les mettre de côté."
  },
  "agent": {
   "waiting": "En attente d’un iPod",
   "sending": "Envoi des écoutes à Last.fm…",
   "sent": "{n, plural, one {# écoute envoyée, {when}} many {# d’écoutes envoyées, {when}} other {# écoutes envoyées, {when}}}",
   "nothing": "Rien de nouveau à envoyer, {when}",
   "allSent": "Aucune nouvelle écoute : tout est déjà envoyé (vérifié {when})",
   "when": "{day, select, today {aujourd’hui à {time}} yesterday {hier à {time}} other {le {date} à {time}}}",
   "notSignedIn": "Connectez-vous à Last.fm dans RockWheel",
   "signInAgain": "Last.fm demande de vous reconnecter",
   "network": "Last.fm injoignable : nouvel essai plus tard",
   "dailyLimit": "La limite quotidienne de Last.fm est atteinte : le reste partira demain",
   "noApi": "Cette version ne peut pas envoyer à Last.fm",
   "failed": "L’envoi n’a pas abouti : voir RockWheel",
   "sendNow": "Envoyer maintenant",
   "open": "Ouvrir RockWheel…",
   "atLogin": "Lancer à l’ouverture de session",
   "quit": "Quitter",
   "notifySent": "{n, plural, one {# écoute envoyée à Last.fm} many {# d’écoutes envoyées à Last.fm} other {# écoutes envoyées à Last.fm}}",
   "notifySignIn": "Last.fm demande de vous reconnecter : ouvrez RockWheel",
   "notifyAllSent": "Aucune nouvelle écoute : tout est déjà envoyé à Last.fm",
   "busy": "RockWheel est occupé avec l’iPod : réessayez dans une minute",
   "noIpod": "Aucun iPod avec RockWheel n’est connecté",
   "unreadable": "Le journal de l’iPod n’a pas pu être lu : réessayez dans un instant",
   "notAllowed": "macOS ne laisse pas RockWheel Last.fm lire l’iPod : autorisez-le dans Réglages Système › Confidentialité et sécurité › Fichiers et dossiers › RockWheel Last.fm › Volumes amovibles",
   "notAllowedOld": "macOS ne laisse pas RockWheel Last.fm lire l’iPod : autorisez-le dans Préférences Système › Sécurité et confidentialité › Confidentialité › Fichiers et dossiers › RockWheel Last.fm › Volumes amovibles"
  }
 },
 "listenbrainz": {
  "send": "Envoyer mes écoutes à ListenBrainz",
  "text": {
   "mac": "Quand vous connectez un iPod avec RockWheel, les morceaux qu’il a lus vont sur votre compte ListenBrainz. Tant que c’est activé, RockWheel garde une icône dans la barre des menus.",
   "windows": "Quand vous connectez un iPod avec RockWheel, les morceaux qu’il a lus vont sur votre compte ListenBrainz. Tant que c’est activé, RockWheel garde une icône dans la zone de notification.",
   "linux": "Envoyez les morceaux écoutés sur votre iPod RockWheel vers ListenBrainz ou importez votre historique d’écoute."
  },
  "tokenLabel": "Jeton utilisateur",
  "tokenHelp": "Copiez votre jeton utilisateur depuis les paramètres de ListenBrainz.",
  "openSettings": "Ouvrir les paramètres ListenBrainz",
  "showToken": "Afficher",
  "hideToken": "Masquer",
  "serverLabel": "URL du serveur (facultatif)",
  "save": "Se connecter",
  "saving": "Vérification…",
  "cancel": "Annuler",
  "tokenRequired": "Saisissez votre jeton utilisateur ListenBrainz.",
  "serverInvalid": "Saisissez une URL commençant par https:// ou http://, ou laissez vide.",
  "signInFailed": "La connexion n’a pas abouti : {error}",
  "failed": "L’envoi n’a pas abouti : {error}",
  "signedIn": "Connecté en tant que {name}",
  "signedInAt": "Connecté en tant que {name} ({by})",
  "signOut": "Se déconnecter de ListenBrainz",
  "sendNow": "Envoyer maintenant",
  "sending": "Envoi des écoutes à ListenBrainz…",
  "importButton": "Importer l’historique sur l’iPod",
  "importing": "Importation des écoutes…",
  "importingCount": "Importation des écoutes… {n}",
  "imported": "{n} écoutes ({total} titres) importées sur l’iPod. Éjectez-le pour mettre à jour l’historique.",
  "importedEmpty": "Aucune écoute depuis 2000 trouvée sur ce compte.",
  "importFailed": "L’importation a échoué : {error}",
  "needsIpod": "Connectez un iPod RockWheel pour envoyer ou importer des écoutes."
 },
 "appUpdate": {
  "available": "L’app RockWheel {version} est disponible",
  "button": "Mettre à jour",
  "downloading": "Téléchargement de la mise à jour… {pct} %",
  "installing": "Installation de la mise à jour…",
  "failed": "La mise à jour ne s’est pas installée. RockWheel est resté tel quel.",
  "busy": "Terminez ce qui est en cours, puis appuyez sur Mettre à jour.",
  "moveFirst": "Placez d’abord RockWheel dans le dossier Applications : là où il est, il ne peut pas se mettre à jour."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Version de l’app {version}",
  "line": "{version} · {system}",
  "licence": "Logiciel libre : vous pouvez le partager et le modifier selon la licence publique générale GNU, version 3 ou ultérieure. Son code source est sous GPL version 2 ou ultérieure ; l’app est construite avec la bibliothèque de fenêtres de Tauri, sous licence Apache 2.0, l’app dans son ensemble est donc sous la version 3 ou ultérieure.",
  "network": "À l’ouverture, il demande à GitHub la dernière version de RockWheel et la version la plus récente de cette app. Il ne télécharge que les fichiers de cette version, et une nouvelle version de l’app quand vous choisissez Mettre à jour. RockWheel n’envoie lui-même rien sur vous, cet ordinateur ou votre iPod. Quand vous choisissez « Envoyer les journaux », il enregistre les journaux de l’iPod dans un zip dans Téléchargements et ouvre un e-mail ou une issue GitHub avec votre note, le modèle de l’iPod, les versions de RockWheel sur l’iPod et de cette app, et le système d’exploitation de cet ordinateur. C’est vous qui l’envoyez. Avec « Envoyer mes écoutes à Last.fm » activé, les morceaux lus par votre iPod vont sur votre compte Last.fm.",
  "close": "Fermer"
 },
 "system": {
  "prompt_check": "RockWheel veut lire le disque de votre iPod, pour voir quel logiciel il démarre.",
  "prompt_install": "RockWheel veut vérifier le disque de votre iPod et le préparer à démarrer RockWheel.",
  "prompt_prepare": "RockWheel veut préparer le disque de votre iPod à démarrer RockWheel.",
  "prompt_convert": "RockWheel veut effacer le disque de votre iPod, le formater pour Windows et le préparer à démarrer RockWheel.",
  "prompt_admin_read": "RockWheel veut lire directement le disque de votre iPod.",
  "prompt_admin_prepare": "RockWheel veut préparer le disque de votre iPod à démarrer RockWheel.",
  "prompt_admin_convert": "RockWheel veut effacer le disque de votre iPod et le formater pour Windows.",
  "picker_title": "Choisissez le dossier d’une version de RockWheel, ou un dossier de compilation avec rockbox.zip",
  "aside_title": "Renommer le dossier .rockbox ?",
  "aside_text": "Le dossier .rockbox de cet iPod n’est pas celui de RockWheel. Il sera renommé .rockbox-old- suivi de la date du jour et restera sur l’iPod. Ses réglages et sa base de données ne seront pas repris par RockWheel.",
  "aside_rename": "Renommer et installer",
  "aside_cancel": "Annuler",
  "plist_apple_events": "RockWheel lit vos dossiers de listes de lecture dans Musique, pour les afficher sur votre iPod.",
  "plist_removable_volumes": "RockWheel lit quelle version de son logiciel se trouve sur votre iPod.",
  "menu_about": "À propos de RockWheel",
  "menu_services": "Services",
  "menu_hide": "Masquer RockWheel",
  "menu_hide_others": "Masquer les autres",
  "menu_show_all": "Tout afficher",
  "menu_quit": "Quitter RockWheel",
  "menu_file": "Fichier",
  "menu_close_window": "Fermer la fenêtre",
  "menu_edit": "Édition",
  "menu_undo": "Annuler",
  "menu_redo": "Rétablir",
  "menu_cut": "Couper",
  "menu_copy": "Copier",
  "menu_paste": "Coller",
  "menu_select_all": "Tout sélectionner",
  "menu_view": "Présentation",
  "menu_fullscreen": "Passer en mode plein écran",
  "menu_window": "Fenêtre",
  "menu_minimize": "Placer dans le Dock",
  "menu_zoom": "Réduire/agrandir",
  "menu_help": "Aide",
  "menu_send_logs": "Envoyer les journaux de l’iPod…",
  "prompt_remove": "RockWheel veut supprimer son chargeur d’amorçage du disque de votre iPod."
 },
 "eject": {
  "button": "Éjecter l’iPod",
  "label": "Éjecter l’iPod",
  "ejecting": {
   "mac": "Éjection…",
   "windows": "Retrait en toute sécurité…"
  },
  "head": {
   "mac": "L’iPod est éjecté",
   "windows": "L’iPod peut être retiré en toute sécurité"
  },
  "text": "Vous pouvez le débrancher. RockWheel met à jour sa bibliothèque au démarrage, pendant la barre de progression.",
  "textPlain": "Vous pouvez le débrancher.",
  "busy": {
   "mac": "{pid, select, none {{by} utilise l’iPod, il n’a donc pas été éjecté. Quittez cette app, ou patientez un instant, puis réessayez.} other {{by} (PID {pid}) utilise l’iPod, il n’a donc pas été éjecté. Quittez cette app, ou patientez un instant, puis réessayez.}}",
   "windows": "{pid, select, none {{by} utilise l’iPod, il n’a donc pas pu être retiré en toute sécurité. Quittez cette app, ou patientez un instant, puis réessayez.} other {{by} (PID {pid}) utilise l’iPod, il n’a donc pas pu être retiré en toute sécurité. Quittez cette app, ou patientez un instant, puis réessayez.}}"
  },
  "busyUnknown": {
   "mac": "Quelque chose utilise l’iPod, il n’a donc pas été éjecté. Fermez toute fenêtre ouverte sur l’iPod, patientez un instant, puis réessayez.",
   "windows": "Quelque chose utilise l’iPod, il n’a donc pas pu être retiré en toute sécurité. Fermez toute fenêtre ouverte sur l’iPod, patientez un instant, puis réessayez."
  },
  "failed": {
   "mac": "L’iPod n’a pas pu être éjecté : {error}",
   "windows": "L’iPod n’a pas pu être retiré en toute sécurité : {error}"
  }
 },
 "digitGroup": "1234 12 345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel a besoin du format Windows (FAT32). Y passer efface tout sur l’iPod ; une fois RockWheel installé, une synchronisation avec iTunes ramène votre musique.",
  "linux": "RockWheel a besoin du format Windows (FAT32). Y passer efface tout sur l’iPod ; une fois RockWheel installé, une synchronisation avec le Finder sur un Mac ou iTunes sur un PC ramène votre musique."
 },
 "misplacedHead": "Le volume de musique de cet iPod n’est pas là où l’iPod classic en a besoin",
 "misplacedText": "RockWheel ne démarre que depuis l’emplacement où Apple place le volume. Le reformater à cet endroit efface tout sur l’iPod.",
 "diskModeHead": "Démarrez d’abord l’iPod en mode disque d’Apple",
 "diskModeText": "Éteignez l’iPod (maintenez Lecture). Rallumez-le et maintenez aussitôt le bouton central et Lecture jusqu’à ce que l’écran du mode disque apparaisse. Puis connectez-le.",
 "unfinishedHead": "Le passage de l’iPod au format Windows n’a pas abouti",
 "unfinishedText": "RockWheel peut le refaire ; cela efface l’iPod. Ne le formatez pas dans Windows.",
 "versionAsk": {
  "head": "RockWheel n’a pas pu lire quel logiciel d’Apple a cet iPod",
  "text": "Sur l’iPod, ouvrez Réglages › Informations. La ligne Version doit indiquer {needs}.",
  "yes": "Il indique {needs}"
 },
 "bootloaderReplace": "Le chargeur d’amorçage de RockWheel remplace celui de Rockbox : il démarre en silence, et Hold démarre le logiciel d’Apple.",
 "bootloaderReplaceLater": "Le chargeur d’amorçage de Rockbox, si l’iPod l’a, reste jusqu’à ce que vous choisissiez Réinstaller le chargeur d’amorçage… une fois les fichiers copiés. Celui de RockWheel démarre en silence, et Hold démarre le logiciel d’Apple.",
 "reinstall": {
  "button": "Réinstaller le chargeur d’amorçage…"
 },
 "remove": {
  "button": "Supprimer RockWheel…",
  "head": "Supprimer RockWheel de cet iPod ?",
  "text": {
   "mac": "L’iPod redémarrera le logiciel d’Apple. Votre musique reste. Le dossier de RockWheel reste aussi : supprimez-le dans le Finder si vous le souhaitez.",
   "windows": "L’iPod redémarrera le logiciel d’Apple. Votre musique reste. Le dossier de RockWheel reste aussi : supprimez-le dans l’Explorateur de fichiers si vous le souhaitez.",
   "linux": "L’iPod redémarrera le logiciel d’Apple. Votre musique reste. Le dossier de RockWheel reste aussi : supprimez-le dans votre gestionnaire de fichiers si vous le souhaitez."
  },
  "go": "Supprimer",
  "done": "RockWheel est supprimé",
  "doneText": "Désormais, l’iPod démarre le logiciel d’Apple. Votre musique y est toujours."
 },
 "dfu": {
  "head": "Mettez l’iPod dans son mode de mise à jour",
  "why": "Le chargeur d’amorçage de RockWheel va dans la mémoire propre de l’iPod, à côté du logiciel d’Apple.",
  "whyRemove": "Le chargeur d’amorçage de RockWheel sort de la mémoire propre de l’iPod, et le logiciel d’Apple démarre comme avant.",
  "steps": [
   "Laissez l’iPod connecté.",
   "Activez le bouton Hold, puis désactivez-le.",
   "Maintenez Menu et le bouton central. Au bout d’environ 6 secondes, l’iPod redémarre.",
   "Continuez environ 8 secondes de plus, jusqu’à ce que l’écran reste noir. Puis relâchez."
  ],
  "waiting": "En attente de l’iPod en mode de mise à jour…",
  "release": "Relâchez les boutons.",
  "sending": "Envoi du chargeur d’amorçage de RockWheel",
  "sendingRemove": "Retrait du chargeur d’amorçage de RockWheel",
  "listen": "Vous entendrez un bip aigu bref, puis deux bips, grave et aigu, et l’iPod redémarrera.",
  "restarting": "L’iPod redémarre",
  "done": "Le chargeur d’amorçage de RockWheel est installé",
  "linuxAsk": "Le système demande votre mot de passe une fois, pour que RockWheel puisse utiliser le mode de mise à jour de l’iPod jusqu’au redémarrage de cet ordinateur.",
  "refused": "L’iPod n’a pas accepté le chargeur d’amorçage, et il démarre comme avant. Avez-vous entendu un son grave, ou deux ?",
  "oneTone": "Un son",
  "twoTones": "Deux sons",
  "refusedOne": "Rien n’a été modifié. Maintenez Menu et le bouton central jusqu’à ce que l’iPod redémarre, puis réessayez.",
  "refusedTwo": "Il n’y a pas de place pour lui dans la mémoire de l’iPod. Envoyez les journaux ; rien n’a été modifié.",
  "outcomes": {
   "taken_over": {
    "mac": "Votre Mac a pris la main sur l’iPod en premier. Un instant après qu’un iPod passe en mode de mise à jour, macOS y charge la restauration d’Apple, et RockWheel ne peut plus l’utiliser. Rien n’a été modifié. Maintenez Menu et le bouton central jusqu’à ce que l’iPod redémarre, puis réessayez.",
    "windows": "Votre PC a pris la main sur l’iPod en premier. Un instant après qu’un iPod passe en mode de mise à jour, Windows y charge la restauration d’Apple, et RockWheel ne peut plus l’utiliser. Rien n’a été modifié. Maintenez Menu et le bouton central jusqu’à ce que l’iPod redémarre, puis réessayez."
   },
   "not_sent": "Le chargeur d’amorçage n’a pas atteint l’iPod. Rien n’a été modifié. Maintenez Menu et le bouton central jusqu’à ce que l’iPod redémarre, puis réessayez.",
   "damaged": "La mémoire de démarrage de l’iPod est peut-être endommagée. Restaurez-le dans le Finder ou iTunes : cela l’efface. Votre musique revient avec une synchronisation.",
   "no_return": "L’iPod n’est pas revenu. Si son écran affiche RockWheel, le chargeur d’amorçage est installé : choisissez Synchroniser dessus, ou réglez Réglages › Connexions › USB sur Synchroniser.",
   "no_device": "L’iPod n’est pas apparu en mode de mise à jour. Refaites les étapes.",
   "driver_missing": "Windows n’a pas de pilote pour le mode de mise à jour de l’iPod. Installez iTunes depuis le site d’Apple, puis réessayez.",
   "permission": "RockWheel n’a pas été autorisé à utiliser le mode de mise à jour de l’iPod.",
   "several_devices": "Plus d’un appareil est en mode de mise à jour. Ne laissez connecté que cet iPod, puis réessayez.",
   "other_ipod": "Un autre iPod était connecté, donc rien n’a été envoyé. Ne laissez connecté que cet iPod, puis réessayez.",
   "wrong_image": "Le chargeur d’amorçage de ces fichiers n’est pas un de ceux qu’envoie ce RockWheel. Rien n’a été modifié."
  }
 }
});
