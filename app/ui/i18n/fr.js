// RockWheel's window in fr: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("fr", {
 "checkButton": "Vérifier l’iPod",
 "checking": "Vérification…",
 "fromFolder": "Installer depuis un dossier…",
 "footChecks": "Recherche les nouvelles versions à l’ouverture",
 "about": "À propos",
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
  "steps": [
   "Synchronisez-le d’abord avec le Finder : c’est le seul moyen pour que les lectures et les notes depuis la dernière synchronisation arrivent sur votre Mac.",
   "Une fois RockWheel installé, synchronisez-le à nouveau : votre musique revient depuis votre Mac. Les photos et les fichiers présents uniquement sur l’iPod, non."
  ],
  "stays": "{model, select, photo {Le logiciel d’Apple reste sur l’iPod photo, à côté de RockWheel.} other {Le logiciel d’Apple reste sur l’iPod Video, à côté de RockWheel.}}",
  "label": "Tapez ERASE pour confirmer",
  "note": "macOS demande votre mot de passe avant que quoi que ce soit ne soit effacé. Laissez l’iPod connecté jusqu’à ce que RockWheel indique que c’est terminé.",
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
 "offers": {
  "install": "RockWheel {to} peut être installé. Votre musique reste sur l’iPod, le logiciel d’origine aussi.",
  "rockbox": "Rockbox. Ses réglages seraient conservés dans un dossier nommé .rockbox-old.",
  "update": "Mise à jour {from} → {to} disponible. Vos réglages, votre bibliothèque et vos nombres de lectures restent tels quels.",
  "up_to_date": "À jour : {version} est la dernière version.",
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
  "erase": "Effacer et installer RockWheel…"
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
  "helper": "l’assistant"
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
   "doneNote": "{model, select, photo {iPod photo, prêt pour la mise à jour} other {iPod Video, prêt pour la mise à jour}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, prêt pour RockWheel} other {iPod Video, prêt pour RockWheel}}"
  },
  "erase": {
   "now": "Effacement de l’iPod et formatage pour Windows",
   "nowNote": "Ne débranchez pas l’iPod",
   "done": "Effacé et formaté pour Windows",
   "checked": "{model, select, photo {iPod photo, formaté pour Mac} other {iPod Video, formaté pour Mac}}"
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
  "firstNote": "{model, select, photo {Pour démarrer plutôt le logiciel d’origine, activez le bouton Hold pendant le démarrage.} other {Pour démarrer plutôt le logiciel d’origine, pour la vidéo par exemple, activez le bouton Hold pendant le démarrage.}}",
  "rewritten": "{n, plural, one {# fichier a été écrit deux fois : la première copie ne se relisait pas à l’identique.} many {# de fichiers ont été écrits deux fois : la première copie ne se relisait pas à l’identique.} other {# fichiers ont été écrits deux fois : la première copie ne se relisait pas à l’identique.}}",
  "gamesMissing": "Ces fichiers n’ont pas les jeux supplémentaires, les jeux ont donc été laissés tels quels.",
  "button": "Terminé"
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
   "text": "Son nouveau format n’a pas pris, RockWheel a donc remis l’ancien : l’iPod est comme avant, formaté pour Mac, avec votre musique. Reconnectez-le et réessayez."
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
   "text": "Son disque n’est pas organisé comme RockWheel s’y attend, rien n’a donc été effacé. Copiez le rapport pour un ticket."
  },
  "not_supported": {
   "head": "Cet iPod n’est pas pris en charge",
   "text": "RockWheel fonctionne sur l’iPod Video (5ᵉ et 5,5ᵉ génération) et sur l’iPod photo. Rien n’a été modifié."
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
   }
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
   "text": "Ne connectez que l’iPod avec lequel vous avez commencé, et appuyez sur Continuer."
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
   "text": "{by, select, none {Fermez toute fenêtre du Finder ouverte sur l’iPod et appuyez sur Continuer.} other {{by} utilise l’iPod. Quittez cette app et appuyez sur Continuer.}}"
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
  "cancelledHead": "La fenêtre du mot de passe a été annulée"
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
   "pendingOn": "Les jeux supplémentaires sont ajoutés lors de l’installation ou de la mise à jour.",
   "pendingOff": "Les jeux supplémentaires sont retirés lors de l’installation ou de la mise à jour.",
   "noIpod": "Connectez l’iPod pour choisir.",
   "noGames": "La dernière version n’a pas de jeux supplémentaires pour cet iPod."
  },
  "folders": {
   "title": "Dossiers de listes de lecture",
   "text": {
    "mac": "Le Finder ne synchronise pas les dossiers de listes de lecture avec cet iPod. Transférez-les depuis Musique : ils apparaîtront après votre prochaine synchronisation.",
    "windows": "iTunes ne synchronise pas les dossiers de listes de lecture avec cet iPod. Transférez-les depuis iTunes : ils apparaîtront après votre prochaine synchronisation."
   },
   "more": {
    "mac": "Vous avez modifié vos dossiers ? Transférez-les à nouveau. Seuls les noms des dossiers et les listes qu’ils contiennent vont sur l’iPod, et rien ne quitte ce Mac.",
    "windows": "Vous avez modifié vos dossiers ? Transférez-les à nouveau. Seuls les noms des dossiers et les listes qu’ils contiennent vont sur l’iPod, et rien ne quitte ce PC."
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
   "needsRockWheel": "Installez d’abord RockWheel : les dossiers vont dans son propre dossier sur l’iPod.",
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
    "cantShow": "{n, plural, one {# pochette ne peut pas s’afficher sur l’iPod. « Faire les pochettes » la répare.} many {# pochettes ne peuvent pas s’afficher sur l’iPod. « Faire les pochettes » les répare.} other {# pochettes ne peuvent pas s’afficher sur l’iPod. « Faire les pochettes » les répare.}}",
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
   "leftOut": "{n, plural, one {# n’avait pas la place : l’iPod la fait lui-même s’il le peut.} many {# n’avaient pas la place : l’iPod fait lui-même celles qu’il peut.} other {# n’avaient pas la place : l’iPod fait lui-même celles qu’il peut.}}",
   "clashing": "{n, plural, one {# image est laissée à l’iPod : elle commence et finit comme une autre, et l’iPod les confondrait.} many {# images sont laissées à l’iPod : chacune commence et finit comme une autre, et l’iPod les confondrait.} other {# images sont laissées à l’iPod : chacune commence et finit comme une autre, et l’iPod les confondrait.}}",
   "undecodable": "{n, plural, one {# image n’a pas pu être lue.} many {# images n’ont pas pu être lues.} other {# images n’ont pas pu être lues.}}",
   "eject": "Éjectez-le : elles apparaîtront une fois sa bibliothèque mise à jour.",
   "noPictures": "Aucun des morceaux ajoutés manuellement n’a d’image, ni dans le morceau ni à côté.",
   "allKnown": "L’iPod a déjà les pochettes de tous les morceaux ajoutés manuellement.",
   "knownRest": "L’iPod a déjà les autres.",
   "unreadable": "Les images de ces morceaux n’ont pas pu être lues. Rien n’a été écrit.",
   "noRoom": "Il n’y a pas de place sur l’iPod pour les pochettes. Libérez de l’espace, puis réessayez. Rien n’a été écrit.",
   "stopped": "Arrêté. Rien n’a été écrit.",
   "needsRockWheel": "Installez d’abord RockWheel : les pochettes vont dans son propre dossier sur l’iPod.",
   "errors": {
    "older": "Mettez d’abord RockWheel à jour : la version de cet iPod n’accepte pas les pochettes de l’ordinateur. Rien n’a été écrit.",
    "read": "Les morceaux de l’iPod n’ont pas pu être lus. Reconnectez-le, puis réessayez. Rien n’a été écrit.",
    "not_allowed": "macOS ne laisse pas RockWheel lire l’iPod : autorisez-le dans Réglages Système › Confidentialité et sécurité › Fichiers et dossiers › RockWheel › Volumes amovibles. Rien n’a été écrit.",
    "not_allowed_old": "macOS ne laisse pas RockWheel lire l’iPod : autorisez-le dans Préférences Système › Sécurité et confidentialité › Confidentialité › Fichiers et dossiers › RockWheel › Volumes amovibles. Rien n’a été écrit.",
    "write": "Les pochettes n’ont pas pu être écrites sur l’iPod. Reconnectez-le, puis réessayez."
   }
  },
  "language": {
   "title": "Langue",
   "automatic": "Automatique : {language}"
  }
 },
 "lastfm": {
  "send": "Envoyer mes écoutes à Last.fm",
  "text": {
   "mac": "Quand vous connectez un iPod avec RockWheel, les morceaux qu’il a lus vont sur votre compte Last.fm. Tant que c’est activé, une icône dans la barre des menus l’indique.",
   "windows": "Quand vous connectez un iPod avec RockWheel, les morceaux qu’il a lus vont sur votre compte Last.fm. Tant que c’est activé, une icône dans la zone de notification l’indique."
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
  "network": "À l’ouverture, il demande à GitHub la dernière version de RockWheel et la version la plus récente de cette app. Il ne télécharge que les fichiers de cette version, et une nouvelle version de l’app quand vous choisissez Mettre à jour. Rien sur vous, cet ordinateur ou votre iPod n’est envoyé. Avec « Envoyer mes écoutes à Last.fm » activé, les morceaux lus par votre iPod vont sur votre compte Last.fm.",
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
  "menu_help": "Aide"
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
 "digitGroup": "1234 12 345"
});
