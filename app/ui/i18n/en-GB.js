// RockWheel's window in en-GB: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("en-GB", {
 "checkButton": "Check iPod",
 "checking": "Checking…",
 "fromFolder": "Install from a Folder…",
 "footChecks": "Checks for new versions when you open it",
 "about": "About",
 "sendLogs": "Send Logs…",
 "showIn": {
  "mac": "Show in Finder",
  "windows": "Show in File Explorer",
  "linux": "Show in Folder"
 },
 "download": "{mb} MB download",
 "searching": "Looking for your iPod…",
 "connectHead": "Connect your iPod",
 "connectText": {
  "mac": "Connect it with its cable. On the stock firmware it should show up in Finder; if it doesn’t, enable disk use for it in Finder first.",
  "windows": "Connect it with its cable. On the stock firmware it should show up in File Explorer; if it doesn’t, turn on “Enable disk use” for it in iTunes first.",
  "linux": "Connect it with its cable. On the stock firmware it should show up in your file manager; if it doesn’t, enable disk use for it in Finder on a Mac or iTunes on a PC first."
 },
 "moreHead": "More than one iPod is connected",
 "moreText": "{n, plural, one {# iPod is connected. Leave only the one to install on.} other {# iPods are connected. Leave only the one to install on.}}",
 "macHead": {
  "mac": "This iPod is formatted for Mac",
  "windows": "This iPod isn’t formatted for Windows"
 },
 "macText": {
  "mac": "RockWheel needs the Windows format (FAT32). Changing to it erases everything on the iPod; when RockWheel is installed, a sync with Finder brings your music back.",
  "windows": "RockWheel needs the Windows format (FAT32). Restore the iPod in iTunes on this PC: that formats it as FAT32, and erases it. Sync it first, then install RockWheel.",
  "linux": "RockWheel needs the Windows format (FAT32), and on Linux this app can’t change the format yet. Restore the iPod in iTunes on a Windows PC (that formats it as FAT32 and erases it), or change it with RockWheel on a Mac. Then install RockWheel."
 },
 "eraseHint": "Nothing is erased until you type ERASE on the next screen.",
 "erase": {
  "head": "Erase this iPod for RockWheel?",
  "text": "{name, select, none {Changing the iPod to the Windows format (FAT32) erases everything on it: its music, photos, podcasts and any files you keep on it.} other {Changing “{name}” to the Windows format (FAT32) erases everything on it: its music, photos, podcasts and any files you keep on it.}}",
  "steps": {
   "mac": [
    "Sync it with Finder first: plays and ratings since the last sync reach your Mac only that way.",
    "When RockWheel is installed, sync it again: your music comes back from your Mac. Photos and files kept only on the iPod don’t."
   ],
   "windows": [
    "Sync it with iTunes first: plays and ratings since the last sync reach your PC only that way.",
    "When RockWheel is installed, sync it again: your music comes back from your PC. Photos and files kept only on the iPod don’t."
   ],
   "linux": [
    "Sync it first with Finder or iTunes, on the computer it syncs with: plays and ratings since the last sync reach that computer only that way.",
    "When RockWheel is installed, sync it there again: your music comes back. Photos and files kept only on the iPod don’t."
   ]
  },
  "stays": "{model, select, photo {Apple’s software stays on the iPod photo, beside RockWheel.} classic {Apple’s software stays on the iPod classic, beside RockWheel.} other {Apple’s software stays on the iPod Video, beside RockWheel.}}",
  "label": "Type ERASE to confirm",
  "note": {
   "mac": "macOS asks for your password before anything is erased. Keep the iPod connected until RockWheel says it’s done.",
   "windows": "Windows asks for permission before anything is erased. Keep the iPod connected until RockWheel says it’s done.",
   "linux": "The system asks for your password before anything is erased. Keep the iPod connected until RockWheel says it’s done."
  },
  "cancel": "Cancel",
  "button": "Erase and Install"
 },
 "noVolumeHead": "The iPod’s music volume isn’t there",
 "noVolumeText": {
  "mac": "The Mac sees the iPod but hasn’t mounted its music volume. Wait a moment, or unplug it and connect it again. If it still doesn’t appear, for example after an erase that didn’t finish, restore the iPod in Finder: select it and click Restore iPod.",
  "windows": "Windows sees the iPod but has given it no drive letter. It may be formatted for Mac: Check iPod tells.",
  "linux": "Linux sees the iPod but hasn’t mounted its music volume. Open the iPod in your file manager, or unplug it and connect it again."
 },
 "cantReadText": {
  "mac": "RockWheel wasn’t allowed to read the iPod. Allow it in System Settings › Privacy & Security › Files and Folders › Removable Volumes.",
  "windows": "RockWheel couldn’t read the iPod’s drive.",
  "linux": "RockWheel couldn’t read the iPod’s drive."
 },
 "classicRemountText": {
  "mac": "The iPod’s music volume is mounted so that RockWheel can’t use it. RockWheel mounts it again when you start.",
  "windows": "The iPod’s music volume is mounted so that RockWheel can’t use it. RockWheel mounts it again when you start.",
  "linux": "The iPod’s music volume is mounted so that RockWheel can’t use it. RockWheel mounts it again when you start; Linux may ask for your password."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} free}}",
 "gb": "{n} GB",
 "noDevice": "No iPod",
 "onYourIpod": "On your iPod",
 "latest": "Latest",
 "available": "Available",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Stock firmware only",
 "kindDev": "Development build",
 "kindUnfinished": "Update not finished",
 "kindOther": "Firmware for another player ({target})",
 "noRockWheel": "None",
 "versionUnknown": "Unknown",
 "latestUnknown": "—",
 "latestOffline": "Couldn’t check",
 "latestChecking": "Checking…",
 "noRelease": {
  "offline": "This computer is offline, so RockWheel can’t be downloaded. Check the internet connection and try again.",
  "unreachable": "GitHub couldn’t be reached, so RockWheel can’t be downloaded. Check the internet connection and try again.",
  "answered": "GitHub answered with an error (HTTP {status}), so RockWheel can’t be downloaded. Try again later."
 },
 "offers": {
  "install": "RockWheel {to} can be installed. Your music stays on the iPod. The stock firmware stays too.",
  "rockbox": "Rockbox. Its settings would be kept in a folder named .rockbox-old.",
  "update": "Update {from} → {to} available. Your settings, library and play counts stay as they are.",
  "up_to_date": "The iPod has the latest release, {version}.",
  "newer": "{version} is newer than the latest release, {latest}.",
  "development_build": "A development build: no release is offered for it by itself.",
  "unknown_version": "RockWheel, but its version can’t be read.",
  "no_release": "",
  "not_supported": "This iPod isn’t supported: RockWheel runs on the iPod Video (5th and 5.5th generation) and the iPod photo.",
  "no_build": "The latest release, {version}, has no RockWheel for this iPod.",
  "finish": "The update to {to} didn’t finish. The iPod still starts its previous version until it does."
 },
 "go": {
  "install": "Install RockWheel {to}",
  "update": "Update to {to}",
  "reinstall": "Reinstall {version}",
  "finish": "Finish the Update to {to}",
  "erase": "Erase and Install RockWheel…",
  "remount": "Mount Again and Continue"
 },
 "passwordNote": {
  "mac": "macOS asks for your password to read the iPod’s disk. Nothing is written by Check iPod.",
  "windows": "Windows asks for permission to read the iPod’s disk. Nothing is written by Check iPod.",
  "linux": "The system asks for your password to open the iPod’s disk. Nothing is written by Check iPod."
 },
 "goNote": {
  "mac": "macOS asks for your password once, to check the iPod’s disk.",
  "windows": "Windows asks for permission once, to check the iPod’s disk.",
  "linux": "The system asks for your password to open the iPod’s disk."
 },
 "cancelledNote": {
  "mac": "Cancelled. Nothing was changed.",
  "windows": "Cancelled. Nothing was changed.",
  "linux": "Cancelled. Nothing was changed. If you haven’t set a password for this account yet, as on a new Steam Deck, open Konsole and type passwd."
 },
 "resultHead": "Check results",
 "resultRaw": "The full report",
 "cancelled": {
  "mac": "Checking was cancelled. Nothing was read.",
  "windows": "Checking was cancelled. Nothing was read.",
  "linux": "Checking was cancelled. Nothing was read. If you haven’t set a password for this account yet, as on a new Steam Deck, open Konsole and type passwd."
 },
 "failed": "Checking failed: {error}",
 "rows": {
  "model": "Model",
  "format": "Format",
  "bootloader": "Bootloader",
  "partition": "Firmware partition",
  "sector": "Sector size",
  "osos": "Main firmware image",
  "next": "Next image",
  "gap": "Room after the bootloader",
  "maxBoot": "Largest bootloader in place",
  "method": "Read through",
  "patcherError": "ipodpatcher",
  "directError": "Direct read",
  "refused": "Refused"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Another iPod (model {number})",
 "formatWin": "Windows (FAT32), “winpod”",
 "formatMac": "Mac (HFS+), “macpod”",
 "bootloaderYes": "{name, select, none {Installed, {n, plural, one {# byte} other {# bytes}}} other {Installed, {n, plural, one {# byte} other {# bytes}} ({name})}}",
 "bootloaderNo": "Not installed",
 "bootloaderUnknown": "Unknown: the disk couldn’t be read",
 "bytes": "{n, plural, one {# byte} other {# bytes}}",
 "osos": "at {offset}, {length} long, bootloader at +{entry}",
 "methods": {
  "authopen": "macOS’s authopen",
  "direct": "a direct read",
  "helper": "the helper",
  "classic": "the iPod’s own files"
 },
 "run": {
  "headUpdate": "Updating to {version}",
  "headFinish": "Finishing the update to {version}",
  "headFolder": "Installing from a folder",
  "sub": "Keep the iPod connected.",
  "files": {
   "now": "Downloading {version}",
   "nowFolder": "Checking the files",
   "done": "Downloaded and checked",
   "doneFolder": "Files checked"
  },
  "ipod": {
   "now": "Checking the iPod",
   "nowNote": {
    "mac": "macOS asks for your password",
    "windows": "Windows asks for permission",
    "linux": "The system asks for your password"
   },
   "done": "iPod checked",
   "doneNote": "{model, select, photo {iPod photo, ready for the update} classic {iPod classic, ready for the update} other {iPod Video, ready for the update}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, ready for RockWheel} classic {iPod classic, ready for RockWheel} other {iPod Video, ready for RockWheel}}"
  },
  "erase": {
   "now": "Erasing the iPod and formatting it for Windows",
   "nowNote": "Don’t unplug the iPod",
   "done": "Erased and formatted for Windows",
   "checked": "{model, select, photo {iPod photo, formatted for Mac} classic {iPod classic, ready to be formatted} other {iPod Video, formatted for Mac}}"
  },
  "prepare": {
   "now": "Preparing the iPod to start RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows asks for permission again"
   },
   "done": "iPod ready to start RockWheel",
   "doneNote": "The iPod’s own firmware stays too"
  },
  "copy": "Copying RockWheel {version}",
  "check": "Checking the copy",
  "eject": {
   "mac": "Ejecting",
   "windows": "Safely removing"
  },
  "filesOf": "{total, plural, one {{done} of # file} other {{done} of # files}}",
  "mbOf": "{done} of {total} MB",
  "stop": "Stop",
  "stopping": "Stopping after this file…"
 },
 "done": {
  "head": "RockWheel {version} is on your iPod",
  "ejected": {
   "mac": "The iPod is ejected.",
   "windows": "The iPod is safely removed."
  },
  "next": "Unplug the iPod. It restarts into {version} by itself.",
  "firstSteps": {
   "mac": [
    "Unplug the iPod. If it doesn’t restart by itself, hold Menu and Select until it does.",
    "Connect it again. It appears in Finder as an iPod: sync your music from there. Don’t choose Restore in Finder: that erases the iPod and removes RockWheel.",
    "Unplug it. The library comes in while the progress bar runs."
   ],
   "windows": [
    "Unplug the iPod. If it doesn’t restart by itself, hold Menu and Select until it does.",
    "Connect it again. It appears in iTunes as an iPod: sync your music from there. Don’t choose Restore in iTunes: that erases the iPod and removes RockWheel.",
    "Unplug it. The library comes in while the progress bar runs."
   ],
   "linux": [
    "Unplug the iPod. If it doesn’t restart by itself, hold Menu and Select until it does.",
    "Connect it again. Sync your music with Finder on a Mac or iTunes on a PC, or copy songs onto it in your file manager: the iPod adds them to its library. Don’t restore it: that erases the iPod and removes RockWheel.",
    "Unplug it. The library comes in while the progress bar runs."
   ]
  },
  "convertedStep": "Connect it again. It appears in Finder as an iPod: sync it there, and your music comes back from your Mac. Don’t choose Restore in Finder: that erases the iPod and removes RockWheel.",
  "firstNote": "{model, select, photo {To start the stock firmware instead, turn the Hold switch on while it starts.} classic {To start Apple’s software instead, turn the Hold switch on while it starts.} other {To start the stock firmware instead, for video, turn the Hold switch on while it starts.}}",
  "rewritten": "{n, plural, one {# file was written twice: the first copy didn’t read back the same.} other {# files were written twice: the first copy didn’t read back the same.}}",
  "gamesMissing": "These files have no extra games, so the games were left as they are.",
  "button": "Done",
  "classicNote": {
   "mac": "Don’t choose Update or Restore in Finder: Update removes RockWheel’s bootloader, and Restore erases the iPod.",
   "windows": "Don’t choose Update or Restore in iTunes: Update removes RockWheel’s bootloader, and Restore erases the iPod.",
   "linux": "Don’t choose Update or Restore in Finder or iTunes: Update removes RockWheel’s bootloader, and Restore erases the iPod."
  },
  "bootloaderOffered": "This iPod’s bootloader may not be RockWheel’s own yet: Reinstall Bootloader… puts it in through the iPod’s update mode.",
  "bootloaderIfApple": "Unplug the iPod. Its files are updated. If it then starts Apple’s software, Reinstall Bootloader… puts RockWheel’s bootloader in.",
  "rockboxBootloaderStays": "Unplug the iPod. Its files are updated, and Rockbox’s bootloader, if the iPod has it, starts them. Reinstall Bootloader… replaces it with RockWheel’s, which also goes in if Apple’s software starts instead.",
  "descriptionUnread": {
   "mac": "Finder will show this iPod as a 120 GB model: RockWheel couldn’t read how the iPod describes itself this time. To fix this, connect it again in Apple’s disk mode and run RockWheel.",
   "windows": "iTunes will show this iPod as a 120 GB model: RockWheel couldn’t read how the iPod describes itself this time. To fix this, connect it again in Apple’s disk mode, run RockWheel and allow it when Windows asks.",
   "linux": "Finder and iTunes will show this iPod as a 120 GB model: RockWheel couldn’t read how the iPod describes itself this time. To fix this, connect it again in Apple’s disk mode, run RockWheel and give your password when asked."
  },
  "descriptionUnsaved": {
   "mac": "Finder will show this iPod as a 120 GB model: RockWheel couldn’t save how the iPod describes itself.",
   "windows": "iTunes will show this iPod as a 120 GB model: RockWheel couldn’t save how the iPod describes itself.",
   "linux": "Finder and iTunes will show this iPod as a 120 GB model: RockWheel couldn’t save how the iPod describes itself."
  }
 },
 "errors": {
  "no_room": {
   "head": "The iPod needs {short_mb} MB more free space",
   "text": {
    "mac": "Free some up (remove a few albums in Finder) and try again. Nothing has been changed on the iPod.",
    "windows": "Free some up (remove a few albums in iTunes) and try again. Nothing has been changed on the iPod.",
    "linux": "Free some up (remove some music from the iPod) and try again. Nothing has been changed on the iPod."
   }
  },
  "download": {
   "head": "Couldn’t download RockWheel",
   "text": "Check the internet connection and press Continue."
  },
  "damaged": {
   "head": "The download is damaged",
   "text": "Its checksums don’t match, so nothing was copied. Try again later."
  },
  "unknown_bootloader": {
   "head": "The bootloader isn’t the expected one",
   "text": "The release’s bootloader isn’t one this app knows. Nothing was copied."
  },
  "missing": {
   "head": "That folder has no RockWheel for this iPod",
   "text": "Choose a RockWheel release folder, or a build folder with rockbox.zip in it."
  },
  "no_build": {
   "head": "This release has no RockWheel for this iPod",
   "text": "Install from a folder with RockWheel for this iPod, or wait for a release that has it. Nothing was changed."
  },
  "archive": {
   "head": "The files can’t be read",
   "text": "The firmware archive is damaged or isn’t RockWheel for this iPod. Nothing was copied."
  },
  "files": {
   "head": "The files can’t be read",
   "text": "Copy the report for an issue."
  },
  "no_ipod": {
   "head": "The iPod isn’t connected",
   "text": "Connect it and press Continue."
  },
  "no_volume": {
   "head": "The iPod’s music volume isn’t there",
   "text": "Wait a moment, or unplug the iPod and connect it again, then press Continue."
  },
  "more_than_one": {
   "head": "More than one iPod is connected",
   "text": "Leave only the one to install on."
  },
  "mac_formatted": {
   "head": {
    "mac": "This iPod is formatted for Mac",
    "windows": "This iPod isn’t formatted for Windows"
   },
   "text": {
    "mac": "RockWheel needs the Windows format (FAT32). Go back and choose Erase and Install RockWheel… to change it. Nothing was changed.",
    "windows": "RockWheel needs the Windows format (FAT32). Restore the iPod in iTunes on this PC: that formats it as FAT32, and erases it. Nothing was changed.",
    "linux": "RockWheel needs the Windows format (FAT32), and on Linux this app can’t change the format yet. Restore the iPod in iTunes on a Windows PC, or change it with RockWheel on a Mac. Nothing was changed."
   }
  },
  "erase_failed": {
   "head": "The iPod couldn’t be erased",
   "text": "Its new format didn’t take: the iPod is as it was, formatted for Mac, with your music. Reconnect it and try again."
  },
  "erase_half": {
   "head": "The iPod was left half erased",
   "text": "Its disk now has neither format whole. Restore it in Finder: select the iPod and click Restore iPod, which gives it Apple’s software and the Mac format again. Then run RockWheel again. If Finder doesn’t see the iPod, put it in disk mode first: hold Menu and Select until it restarts, then Select and Play."
  },
  "format_failed": {
   "head": "The iPod couldn’t be formatted",
   "text": "It is erased, and its new music volume couldn’t be written. Restore it in Finder: select the iPod and click Restore iPod. Then run RockWheel again."
  },
  "erase_not_seen": {
   "head": "The Mac hasn’t seen the iPod’s new format",
   "text": "The iPod is erased and formatted for Windows, and Apple’s software still starts on it. Unplug it, connect it again and run RockWheel: it installs from there. When RockWheel is installed, sync the iPod with Finder to bring your music back."
  },
  "convert_refused": {
   "head": "RockWheel can’t change this iPod’s format",
   "text": "Its disk isn’t laid out as RockWheel expects for an iPod Video, photo or classic, so nothing was erased. Copy the report for an issue."
  },
  "not_supported": {
   "head": "This iPod isn’t supported",
   "text": "RockWheel runs on the iPod Video (5th and 5.5th generation), the iPod photo and the iPod classic. Nothing was changed."
  },
  "not_supported_layout": {
   "head": "This iPod isn’t supported",
   "text": {
    "mac": "RockWheel runs on the iPod Video (5th and 5.5th generation) and the iPod photo, and this iPod’s disk isn’t laid out as theirs. If it is one of them, restore it in Finder (that erases it), then install RockWheel. Nothing was changed.",
    "windows": "RockWheel runs on the iPod Video (5th and 5.5th generation) and the iPod photo, and this iPod’s disk isn’t laid out as theirs. If it is one of them, restore it in iTunes or Apple Devices (that erases it), then install RockWheel. Nothing was changed.",
    "linux": "RockWheel runs on the iPod Video (5th and 5.5th generation) and the iPod photo, and this iPod’s disk isn’t laid out as theirs. If it is one of them, restore it in Finder on a Mac or iTunes on a PC (that erases it), then install RockWheel. Nothing was changed."
   }
  },
  "old_firmware": {
   "head": "This iPod needs Apple’s latest software first",
   "text": {
    "mac": "It has Apple’s software {has}, and RockWheel needs {needs}. Select the iPod in Finder and click Update, not Restore: Update keeps your music. Then run RockWheel again. Nothing was changed.",
    "windows": "It has Apple’s software {has}, and RockWheel needs {needs}. Select the iPod in iTunes and click Update, not Restore: Update keeps your music. Then run RockWheel again. Nothing was changed.",
    "linux": "It has Apple’s software {has}, and RockWheel needs {needs}. Select the iPod in Finder on a Mac or iTunes on a PC and click Update, not Restore: Update keeps your music. Then run RockWheel again. Nothing was changed."
   },
   "classicWhy": "Update it before RockWheel goes on: an Update afterwards removes RockWheel’s bootloader."
  },
  "unreadable": {
   "head": "The iPod can’t be read",
   "text": "Reconnect it and press Continue."
  },
  "not_allowed": {
   "head": "The password wasn’t accepted",
   "text": {
    "mac": "An administrator’s password is needed to read and prepare the iPod’s disk. Nothing was changed.",
    "windows": "An administrator’s password is needed to read and prepare the iPod’s disk. Nothing was changed.",
    "linux": "An administrator’s password is needed to read and prepare the iPod’s disk. Nothing was changed. If you haven’t set a password for this account yet, as on a new Steam Deck, open Konsole and type passwd."
   }
  },
  "no_password": {
   "head": "The system couldn’t ask for your password",
   "text": "Opening the iPod’s disk needs your password. On a Steam Deck, set one first: open Konsole and type passwd. Then try again. Nothing was changed."
  },
  "no_udisks": {
   "head": "RockWheel needs udisks2",
   "text": "It finds and opens the iPod through udisks2, which isn’t running on this computer. Install your system’s udisks2 package, or install RockWheel with the script in a terminal."
  },
  "no_bootloader_file": {
   "head": "These files can’t prepare a new iPod",
   "text": "A first install needs the release’s bootloader for this iPod. Choose a release folder, or install the latest release. Nothing was changed."
  },
  "prepare_refused": {
   "head": "The iPod can’t be prepared",
   "text": "Its firmware isn’t laid out as expected. Copy the report for an issue. Nothing was changed."
  },
  "restore_ipod": {
   "head": "RockWheel can’t install on this iPod’s firmware",
   "text": {
    "mac": "Its firmware partition is laid out in a way the installer can’t safely change, so nothing was changed. Restoring the iPod in Finder lays it out again: select it and click Restore iPod. That erases the iPod and removes changes other apps made to Apple’s software on it; sync your music again afterwards. Then install RockWheel.",
    "windows": "Its firmware partition is laid out in a way the installer can’t safely change, so nothing was changed. Restoring the iPod in iTunes or Apple Devices lays it out again. That erases the iPod and removes changes other apps made to Apple’s software on it; sync your music again afterwards. Then install RockWheel.",
    "linux": "Its firmware partition is laid out in a way the installer can’t safely change, so nothing was changed. Restoring the iPod in Finder on a Mac or iTunes on a PC lays it out again. That erases the iPod and removes changes other apps made to Apple’s software on it; put your music back afterwards. Then install RockWheel."
   }
  },
  "cut_short": {
   "head": "The last install was cut short",
   "text": {
    "mac": "This computer’s copy of what that install changed is damaged or missing, so RockWheel can’t finish or undo it. The iPod’s firmware may be half changed: restore the iPod in Finder (select it and click Restore iPod; that erases it), then install RockWheel.",
    "windows": "This computer’s copy of what that install changed is damaged or missing, so RockWheel can’t finish or undo it. The iPod’s firmware may be half changed: restore the iPod in iTunes or Apple Devices (that erases it), then install RockWheel.",
    "linux": "This computer’s copy of what that install changed is damaged or missing, so RockWheel can’t finish or undo it. The iPod’s firmware may be half changed: restore the iPod in Finder on a Mac or iTunes on a PC (that erases it), then install RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel couldn’t keep a backup",
   "text": "It keeps a copy of what it changes on this computer first, and couldn’t. Nothing was changed."
  },
  "backup_room": {
   "head": "There isn’t room for the backup on this computer",
   "text": "Before it changes the iPod, RockWheel keeps a copy of what it changes on this computer, and that needs {short_mb} MB free. Free up some space and press Continue. Nothing was changed."
  },
  "unmount": {
   "head": "The iPod is in use",
   "text": "{by, select, none {Close any window on the iPod and press Continue. Nothing was changed.} other {{by} is using the iPod. Quit it and press Continue. Nothing was changed.}}"
  },
  "rolled_back": {
   "head": "The iPod couldn’t be prepared",
   "text": "What was written didn’t read back the same, so RockWheel put the iPod back as it was. Reconnect it and press Continue to try again."
  },
  "restore_failed": {
   "head": "The iPod was left half prepared",
   "text": "RockWheel kept what it changed on this computer. Reconnect the iPod and press Continue: it finishes or undoes the change first. If the iPod doesn’t start meanwhile, its disk mode still works: hold Select and Play while it restarts."
  },
  "backup_copy": {
   "head": "RockWheel couldn’t keep its backup",
   "text": "The iPod’s backup couldn’t be copied into the app’s own folder, so it was left where the report says. Copy the report for an issue."
  },
  "fda_refused": {
   "head": "macOS still refuses the iPod’s disk",
   "text": "Full Disk Access is on, and macOS still didn’t let RockWheel reach the iPod’s disk. Copy the report for an issue. Nothing was changed."
  },
  "prepare_failed": {
   "head": "The iPod couldn’t be prepared",
   "text": "Nothing was changed on the iPod. Details say why; press Continue to try again, and copy the report if it happens again."
  },
  "check_unknown": {
   "head": "The iPod’s disk couldn’t be read",
   "text": "Reconnect the iPod and press Continue. Nothing was changed."
  },
  "check_failed": {
   "head": "The iPod couldn’t be checked",
   "text": "Reconnect the iPod and press Continue. Nothing was changed."
  },
  "ipod_changed": {
   "head": "The iPod changed",
   "text": "Connect only the iPod you started with, then try again."
  },
  "write": {
   "head": "Copying stopped",
   "text": "Reconnect the iPod and press Continue: the update finishes from here. Until then the iPod starts its previous version."
  },
  "full": {
   "head": "The iPod is full",
   "text": "Free some space and press Continue. Until then the iPod starts its previous version."
  },
  "read": {
   "head": "The copy couldn’t be read back",
   "text": "Reconnect the iPod and press Continue to check it again."
  },
  "remount": {
   "head": "The copy couldn’t be checked",
   "text": "{by, select, none {Close any Finder window on the iPod and press Continue.} other {{by} is using the iPod. Quit it and press Continue.}}",
   "lost": "The iPod’s music volume didn’t mount again after RockWheel unmounted it for the check. Reconnect the iPod and press Continue to check the copy again.",
   "otherDisk": "The iPod’s volume came back on a disk that RockWheel can’t confirm is this iPod, so nothing was read from it. Connect only the iPod you started with and press Continue.",
   "busy": "The iPod’s volume stayed in use, so it couldn’t be unmounted for the check, and macOS didn’t say what was using it. Quit any app that might be using the iPod and press Continue."
  },
  "mismatch": {
   "head": "The copy didn’t match, twice",
   "text": "A file read back differently after it was written again. The iPod may have a disk problem: copy the report for an issue, then press Continue to try once more."
  },
  "generic": {
   "head": "Something went wrong",
   "text": "Copy the report for an issue."
  },
  "afterErase": "The iPod is erased and has the Windows format now; Apple’s software still starts on it. Press Continue to install RockWheel. When it is installed, sync the iPod with Finder to bring your music back.",
  "erasedNote": "The iPod is already erased and has the Windows format: when RockWheel is installed, sync it with Finder to bring your music back.",
  "nothingChanged": "Nothing was changed.",
  "cancelledHead": "The password dialog was cancelled",
  "classic_erase_failed": {
   "head": "The iPod couldn’t be erased",
   "text": "Its new format didn’t take: the iPod is as it was, with your music. Reconnect it and try again."
  },
  "classic_unfinished": {
   "head": "The iPod’s change to the Windows format didn’t finish",
   "text": "The iPod is erased. Connect it again in Apple’s disk mode and run RockWheel: it formats the iPod once more. Don’t format it in Windows."
  },
  "classic_damaged": {
   "head": "The iPod’s disk couldn’t be put back as it was",
   "text": "The iPod is erased. Restore it in Finder or iTunes: that formats it again, and a sync brings your music back. Copy the report for an issue."
  },
  "classic_not_seen": {
   "head": "The computer hasn’t seen the iPod’s new format",
   "text": "The iPod is erased and formatted for Windows. Unplug it, connect it again in Apple’s disk mode and run RockWheel: it installs from there."
  },
  "remove_failed": {
   "head": "RockWheel couldn’t be removed",
   "text": "Nothing was changed. Details say why."
  },
  "remove_damaged": {
   "head": "The iPod’s firmware partition may be damaged",
   "text": "The write didn’t read back, and the old contents couldn’t be put back. Restore the iPod in Finder or iTunes: that erases it, and a sync brings your music back. Copy the report for an issue."
  },
  "remove_nothing": {
   "head": "There’s no RockWheel bootloader on this iPod",
   "text": "It starts Apple’s software already. Nothing was changed."
  }
 },
 "stopped": {
  "head": "Stopped",
  "text": "The update isn’t finished. Until it is, the iPod starts its previous version. The app offers to finish it next time.",
  "textEarly": "Nothing was changed on the iPod."
 },
 "copyReport": "Copy Report",
 "copied": "Copied",
 "continueButton": "Continue",
 "finishButton": "Finish the Update",
 "back": "Back",
 "details": "Details",
 "fda": {
  "head": "Allow RockWheel to reach the iPod’s disk",
  "text": "macOS didn’t let RockWheel read or prepare the iPod’s disk, even with your password. It needs Full Disk Access once:",
  "steps": [
   "Open System Settings › Privacy & Security › Full Disk Access.",
   "Turn on RockWheel. If it isn’t in the list, add it with +: it’s in Applications.",
   "If macOS asks to quit RockWheel, let it, and open it again.",
   "Press Try Again."
  ],
  "open": "Open Privacy & Security",
  "again": "Try Again",
  "note": "RockWheel uses it only for the iPod’s disk. You can turn the access off again afterwards."
 },
 "options": {
  "head": "Options",
  "games": {
   "title": "Extra games",
   "text": "Eight games from Rockbox in Extras › Games, kept up to date with each update.",
   "always": "{games} are always there.",
   "pendingOn": "The extra games are added when you install or update.",
   "pendingOff": "The extra games are taken off when you install or update.",
   "pendingAdd": "{n, plural, one {{games} is added when you install or update.} other {{games} are added when you install or update.}}",
   "pendingDrop": "{n, plural, one {{games} is taken off when you install or update.} other {{games} are taken off when you install or update.}}",
   "noIpod": "Connect the iPod to choose.",
   "noGames": "The latest release has no extra games for this iPod.",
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
    "solitaire": "Solitaire",
    "jewels": "Jewels",
    "minesweeper": "Minesweeper",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Playlist folders",
   "text": {
    "mac": "Finder doesn’t sync playlist folders to this iPod. Bring them over from Music, and they appear after your next sync.",
    "windows": "iTunes doesn’t sync playlist folders to this iPod. Bring them over from iTunes, and they appear after your next sync."
   },
   "more": {
    "mac": "When you change your folders, bring them over again. Only the folders’ names and which playlists are in them go to the iPod.",
    "windows": "When you change your folders, bring them over again. Only the folders’ names and which playlists are in them go to the iPod."
   },
   "hint": {
    "mac": "macOS asks once to let RockWheel read your playlists in Music.",
    "windows": "This needs iTunes from Apple’s website: the one from the Microsoft Store can’t be read."
   },
   "go": {
    "mac": "Bring Over from Music",
    "windows": "Bring Over from iTunes"
   },
   "reading": {
    "mac": "Reading your playlists in Music…",
    "windows": "Reading your playlists in iTunes…"
   },
   "done": "{folders, plural, one {# folder with {playlists, plural, one {# playlist} other {# playlists}} in it went to the iPod. It appears after your next sync.} other {# folders with {playlists, plural, one {# playlist} other {# playlists}} in them went to the iPod. They appear after your next sync.}}",
   "none": {
    "mac": "Music has no playlist folders, so nothing was written: the iPod keeps the folders it has. If Music has just opened, wait for your library to load, then try again.",
    "windows": "iTunes has no playlist folders, so nothing was written: the iPod keeps the folders it has. If iTunes has just opened, wait for your library to load, then try again."
   },
   "needsRockWheel": "Install RockWheel first, because the folders go into its own folder on the iPod.",
   "openAutomation": "Open Privacy & Security",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel isn’t allowed to read Music. In System Settings › Privacy & Security › Automation, turn on Music under RockWheel, then try again. Nothing was written.",
     "windows": "iTunes refused. Nothing was written."
    },
    "no_answer": {
     "mac": "Music didn’t answer. Open Music, close any window it shows, then try again. Nothing was written.",
     "windows": "iTunes didn’t answer. Open iTunes, close any window it shows, then try again. Nothing was written."
    },
    "no_itunes": "iTunes couldn’t be reached. Install iTunes from Apple’s website (the one from the Microsoft Store can’t be read), open it once, then try again. Nothing was written.",
    "unreadable": {
     "mac": "Music’s answer couldn’t be read. Nothing was written.",
     "windows": "iTunes’ answer couldn’t be read. Nothing was written."
    },
    "failed": {
     "mac": "Reading the playlists in Music failed. Nothing was written.",
     "windows": "Reading the playlists in iTunes failed. Nothing was written."
    },
    "no_rockwheel": "Install RockWheel first: the folders go into its own folder on the iPod. Nothing was written.",
    "no_ipod": "Connect the iPod, then try again. Nothing was written.",
    "more_than_one": "More than one iPod is connected. Leave only one, then try again. Nothing was written.",
    "mac_formatted": "This iPod needs the Windows format (FAT32) first. Nothing was written.",
    "no_volume": "The iPod’s music volume isn’t there. Wait a moment, then try again. Nothing was written.",
    "ipod_changed": "The iPod changed while the playlists were read. Connect it again, then try again. Nothing was written.",
    "write": "The folders couldn’t be written to the iPod. Reconnect it, then bring them over again.",
    "generic": "Something went wrong. Nothing was written."
   }
  },
  "covers": {
   "title": "Covers",
   "line": {
    "awaitingSync": "Covers haven’t synced yet. Sync your iPod.",
    "waiting": "{n, plural, one {# cover hasn’t synced yet. Sync again.} other {# covers haven’t synced yet. Sync again.}}",
    "cantShow": "{n, plural, one {# cover can’t be shown on the iPod. Click the button below to make a copy it can show.} other {# covers can’t be shown on the iPod. Click the button below to make copies it can show.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# song has no artwork in Music. Add it in Music, then sync.} other {# songs have no artwork in Music. Add it in Music, then sync.}}",
     "windows": "{n, plural, one {# song has no artwork in iTunes. Add it in iTunes, then sync.} other {# songs have no artwork in iTunes. Add it in iTunes, then sync.}}",
     "linux": "{n, plural, one {# song has no artwork in the app you sync with. Add it there, then sync.} other {# songs have no artwork in the app you sync with. Add it there, then sync.}}"
    },
    "blurry": "Some covers look blurry in the main menu. Choose Rebuild Synced Covers on the iPod, then sync.",
    "allFine": "All covers are on the iPod."
   },
   "go": "Make Covers for Sideloaded Songs",
   "goCount": "{n, plural, one {Make Covers for # Sideloaded Song} other {Make Covers for # Sideloaded Songs}}",
   "synced": "Synced songs get their covers from your computer.",
   "allSynced": "All songs on this iPod are synced. Their covers come from your computer."
  },
  "extcovers": {
   "hint": "Pictures come from the songs themselves, or from cover.jpg or folder.jpg beside them.",
   "stop": "Stop",
   "stopping": "Stopping…",
   "reading": "Reading the songs on the iPod…",
   "readingCount": "Reading the songs on the iPod… {done} of {total}",
   "making": "Making covers… {done} of {total}",
   "writing": "Writing the covers to the iPod…",
   "done": "{n, plural, one {# cover went to the iPod.} other {# covers went to the iPod.}}",
   "leftOut": "{n, plural, one {# didn’t fit. The iPod makes it itself if it can.} other {# didn’t fit. The iPod makes those it can itself.}}",
   "clashing": "{n, plural, one {# picture was left for the iPod to make: it begins and ends like another, and the iPod would mix them up.} other {# pictures were left for the iPod to make: each begins and ends like another, and the iPod would mix them up.}}",
   "undecodable": "{n, plural, one {# picture couldn’t be read.} other {# pictures couldn’t be read.}}",
   "eject": "Eject it, and they appear once it has updated its library.",
   "noPictures": "None of the sideloaded songs has a picture, in the song or beside it.",
   "allKnown": "The iPod already has the covers of every sideloaded song.",
   "knownRest": "The iPod already has the others.",
   "unreadable": "The pictures of these songs couldn’t be read. Nothing was written.",
   "noRoom": "There isn’t room on the iPod for the covers. Free up some space, then try again. Nothing was written.",
   "stopped": "Stopped. Nothing was written.",
   "needsRockWheel": "Install RockWheel first, because the covers go into its own folder on the iPod.",
   "errors": {
    "older": "Update RockWheel first: the version on this iPod doesn’t take covers from the computer. Nothing was written.",
    "read": "The songs on the iPod couldn’t be read. Reconnect it, then try again. Nothing was written.",
    "not_allowed": "macOS doesn’t let RockWheel read the iPod: allow it in System Settings › Privacy & Security › Files and Folders › RockWheel › Removable Volumes. Nothing was written.",
    "not_allowed_old": "macOS doesn’t let RockWheel read the iPod: allow it in System Preferences › Security & Privacy › Privacy › Files and Folders › RockWheel › Removable Volumes. Nothing was written.",
    "write": "The covers couldn’t be written to the iPod. Reconnect it, then try again."
   }
  },
  "damaged": {
   "title": "Damaged files",
   "none": "The iPod hasn’t noticed any damaged files.",
   "songs": "{n, plural, one {# song is damaged.} other {# songs are damaged.}}",
   "albums": "{n, plural, one {The covers of # album are damaged.} other {The covers of # albums are damaged.}}",
   "both": "{songs, plural, one {# song} other {# songs}} and {albums, plural, one {the covers of # album} other {the covers of # albums}} are damaged.",
   "pictures": "{n, plural, one {The iPod can’t read # picture.} other {The iPod can’t read # pictures.}}",
   "review": "Review…",
   "under": {
    "mac": "RockWheel finds damaged files in the logs the iPod writes each time you connect it. The list stays on this Mac.",
    "windows": "RockWheel finds damaged files in the logs the iPod writes each time you connect it. The list stays on this PC.",
    "linux": "RockWheel finds damaged files in the logs the iPod writes each time you connect it. The list stays on this computer."
   }
  },
  "language": {
   "title": "Language",
   "automatic": "Automatic: {language}"
  }
 },
 "logs": {
  "head": "Send the iPod’s logs",
  "sub": "RockWheel puts these files from the iPod into one zip in your Downloads folder. You send the zip yourself, by email or on GitHub.",
  "what": {
   "health": "errors, battery, sleep and processor speeds",
   "crash": "crashes and freezes",
   "accessory": "messages between the iPod and a car, dock or remote",
   "drive": "the disk’s model and features, without its serial number",
   "older": "earlier entries of {name}"
  },
  "tooBig": "over 1 MB, left out",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "about {size}",
  "hide": "Leave out song names and paths",
  "named": "{n, plural, =0 {No line has a song, album or file name.} one {# line has a song, album or file name. The name becomes <song 1>, <album 1> or the like.} other {# lines have a song, album or file name. The names become <song 1>, <album 1> and so on.}}",
  "car": "Names in the messages between the iPod and a car are left out too.",
  "githubHides": "For GitHub, song names and paths are always left out.",
  "note": "What happened? (optional)",
  "notePublic": "On GitHub, your note is public. It becomes the issue’s title and text.",
  "placeholder": "For example: the iPod froze when I opened Cover Flow.",
  "preview": "Show What’s Sent",
  "legend": "Highlighted words stand in for names. The rest is exactly as the iPod wrote it.",
  "legendRaw": "This is exactly as the iPod wrote it.",
  "ways": "An email goes only to RockWheel’s author. Anyone can read a GitHub issue and the logs in it.",
  "cancel": "Cancel",
  "github": "Open GitHub Issue",
  "email": "Create Email",
  "done": "Done",
  "reading": "Reading the logs on the iPod…",
  "busy": "Wait until RockWheel has finished with the iPod, then try again.",
  "readFailed": "The logs couldn’t be read from the iPod. Reconnect it, then try again.",
  "none": "This iPod has no logs yet.",
  "saveFailed": "The zip couldn’t be saved in your Downloads folder.",
  "saved": "{hidden, select, yes {{zip} is in Downloads, with song names and paths left out.} other {{zip} is in Downloads, with the logs exactly as the iPod wrote them.}}",
  "mail": {
   "head": "Your email is ready",
   "composed": {
    "mac": "Mail has a new message to RockWheel’s author, with the zip and your note in it. Check the message, then click Send in Mail.",
    "windows": "Your mail program has a new message to RockWheel’s author, with the zip and your note in it. Check the message, then send it."
   },
   "composedNote": "Your mail program has a new message to RockWheel’s author, with your note in it. Check the message, then send it.",
   "ifMissing": "If the zip isn’t in the message, drag it in from the Downloads folder.",
   "dragIn": "Drag the zip into the message from the Downloads folder.",
   "anyAccount": "You can also send the zip from any email account to {address}.",
   "noApp": "No mail program opened. Send the zip from any email account to {address}."
  },
  "issue": {
   "head": "Finish the issue on GitHub",
   "opened": "A new issue is open in your browser. Your note, the iPod’s model and both versions are already filled in.",
   "noBrowser": "The browser didn’t open. Create an issue at {address}, then drag the zip into its text.",
   "steps": [
    "Sign in to GitHub if it asks.",
    "Drag the zip from the Downloads folder into the issue’s text.",
    "Click Create."
   ],
   "publicHead": "The issue is public.",
   "public": "Anyone can read it and the logs, so song names and paths are always left out for GitHub."
  }
 },
 "report": {
  "head": "Damaged files on the iPod",
  "sub": "{since, select, none {When you fix a file, it leaves this list after the iPod’s next Updating Library.} other {Found by the iPod since {since}. When you fix a file, it leaves this list after the iPod’s next Updating Library.}}",
  "synced": "Synced",
  "syncedSongs": "{n, plural, one {# synced song} other {# synced songs}}",
  "how": "{how, select, before {stopped before any sound} after {stopped after it began to play} other {its tags couldn’t be read}}",
  "now": "{now, select, gone {deleted since} other {replaced since}}",
  "picture": "{p, select, folder {the folder’s picture} other {the picture inside the song}}",
  "frozeFile": "{format} file of {size}",
  "songs": "{n, plural, one {# song} other {# songs}}",
  "songsNamed": "{n, plural, one {# song named} other {# songs named}}",
  "allOf": "{n, plural, one {its only song} other {all # songs}}",
  "ofIts": "{n} of its {total, plural, one {# song} other {# songs}}",
  "more": {
   "songs": "{n, plural, one {Show # More Song} other {Show # More Songs}}",
   "files": "{n, plural, one {Show # More File} other {Show # More Files}}",
   "albums": "{n, plural, one {Show # More Album} other {Show # More Albums}}",
   "pictures": "{n, plural, one {Show # More Picture} other {Show # More Pictures}}"
  },
  "named": {
   "plays": "{n, plural, one {The iPod names only a few songs at a time, so # more failed play has no name.} other {The iPod names only a few songs at a time, so # more failed plays have no name.}}",
   "albums": "{total, plural, one {The iPod named {n} of # album. One rebuild repairs it.} other {The iPod named the first {n} of the # albums. One rebuild repairs all of them.}}",
   "some": "{total, plural, one {The iPod named {n} of #. It names only a few at a time. Fix these and eject the iPod. After its Updating Library, connect it again to see the next ones.} other {The iPod named {n} of the #. It names only a few at a time. Fix these and eject the iPod. After its Updating Library, connect it again to see the next ones.}}",
   "list": "{total, plural, one {The iPod’s list names {n} of #. After you fix these, the next Updating Library lists the rest.} other {The iPod’s list names {n} of the #. After you fix these, the next Updating Library lists the rest.}}"
  },
  "groups": {
   "left_out": {
    "title": "Songs left out of the library",
    "text": "{n, plural, one {The iPod can’t read its tags, so it doesn’t show it in Music. It was copied to the iPod without a sync.} other {The iPod can’t read their tags, so it doesn’t show them in Music. They were copied to the iPod without a sync.}}",
    "advice": "Put a good copy in its place, or delete the file. The iPod reads it again at the next Updating Library."
   },
   "not_played": {
    "title": "Songs that didn’t play",
    "text": "{n, plural, one {The iPod couldn’t play it because of an error in the file.} other {The iPod couldn’t play them because of errors in the files.}}",
    "advice": {
     "mac": "{has, select, synced {Play the song in Music on this Mac. If it doesn’t play there either, the song itself is damaged, so replace it in Music and sync. If it plays, send the iPod’s logs.} sideloaded {Put a good copy in its place, or delete the file.} other {Play a synced song in Music on this Mac. If it doesn’t play there either, the song itself is damaged, so replace it in Music and sync. If it plays, send the iPod’s logs. Replace a sideloaded file with a good copy, or delete it.}}",
     "windows": "{has, select, synced {Play the song in iTunes on this PC. If it doesn’t play there either, the song itself is damaged, so replace it in iTunes and sync. If it plays, send the iPod’s logs.} sideloaded {Put a good copy in its place, or delete the file.} other {Play a synced song in iTunes on this PC. If it doesn’t play there either, the song itself is damaged, so replace it in iTunes and sync. If it plays, send the iPod’s logs. Replace a sideloaded file with a good copy, or delete it.}}",
     "linux": "{has, select, synced {Play the song in the app you sync with. If it doesn’t play there either, the song itself is damaged, so replace it there and sync. If it plays, send the iPod’s logs.} sideloaded {Put a good copy in its place, or delete the file.} other {Play a synced song in the app you sync with. If it doesn’t play there either, the song itself is damaged, so replace it there and sync. If it plays, send the iPod’s logs. Replace a sideloaded file with a good copy, or delete it.}}"
    }
   },
   "froze": {
    "title": "Files the iPod froze on",
    "text": "{n, plural, one {The iPod froze or restarted while it read this file’s tags. It now leaves the file out of the library until the file changes.} other {The iPod froze or restarted while it read these files’ tags. It now leaves them out of the library until they change.}}",
    "advice": "Put a good copy in its place, or delete the file."
   },
   "noise": {
    "title": "Albums whose synced covers are damaged",
    "text": "{n, plural, one {Some of the covers synced to the iPod for this album are damaged. The iPod shows another good copy of a cover if it has one, and no cover otherwise.} other {Some of the covers synced to the iPod for these albums are damaged. The iPod shows another good copy of a cover if it has one, and no cover otherwise.}}",
    "advice": "Choose Rebuild Synced Covers on the iPod, then sync. That sync copies every cover again and can take a while."
   },
   "cant_show": {
    "title": "Covers the iPod can’t show",
    "text": "{n, plural, one {This sideloaded song has its picture as PNG or progressive JPEG, and the iPod can’t show those.} other {These sideloaded songs have their pictures as PNG or progressive JPEG, and the iPod can’t show those.}}",
    "advice": "RockWheel can make copies the iPod can show."
   },
   "pictures": {
    "title": "Pictures the iPod can’t read",
    "text": "{n, plural, one {This picture of a sideloaded song is damaged, or in a format the iPod doesn’t read.} other {These pictures of sideloaded songs are damaged, or in a format the iPod doesn’t read.}}",
    "advice": "Open the picture in an image editor and save it again as JPEG."
   }
  },
  "unplugged": "{n, plural, one {The iPod was unplugged once without Eject after the computer wrote to it. Eject it before you unplug it, because a file still being written can be damaged.} other {The iPod was unplugged # times without Eject after the computer wrote to it. Eject it before you unplug it, because a file still being written can be damaged.}}",
  "limits": "This list has only what the iPod noticed. An MP3 plays on past a damaged part, and the iPod finds other damaged songs only when it plays them."
 },
 "lastfm": {
  "send": "Send my plays to Last.fm",
  "text": {
   "mac": "When you connect a RockWheel iPod, the songs it played go to your Last.fm account. While this is on, RockWheel keeps an icon in the menu bar.",
   "windows": "When you connect a RockWheel iPod, the songs it played go to your Last.fm account. While this is on, RockWheel keeps an icon in the notification area."
  },
  "signingIn": "Allow RockWheel on Last.fm’s page in your browser, then come back here.",
  "openPage": "Open the Page Again",
  "cancel": "Cancel",
  "signInFailed": "Signing in didn’t work: {error}",
  "failed": "Sending didn’t work: {error}",
  "loginFailed": "Start at login couldn’t be changed: {error}",
  "moveFirst": "Move RockWheel to the Applications folder first: the Last.fm helper starts at login from where RockWheel is.",
  "move": "Move to Applications",
  "moveFailed": "RockWheel couldn’t be moved: {error}",
  "moveDenied": "macOS didn’t let RockWheel change the copy in the Applications folder. Drag RockWheel there yourself, or allow it in System Settings › Privacy & Security › App Management, then try again.",
  "moveNotYours": "The copy of RockWheel in the Applications folder belongs to another user or to macOS, so this one can’t replace it. Drag RockWheel there yourself: Finder asks for your password.",
  "logKept": "The iPod’s log couldn’t be emptied, so its plays are checked again next time; none goes twice.",
  "signedIn": "Signed in as {name}",
  "signOut": "Sign Out of Last.fm",
  "atLogin": "Start at login",
  "notify": "Tell me after each send",
  "notifyOff": "Notifications for RockWheel Last.fm are off in System Settings",
  "notifyOffOld": "Notifications for RockWheel Last.fm are off in System Preferences",
  "notifyOpen": "Open Notification Settings",
  "notifyOpenOld": "Open Notifications Preferences",
  "stopped": "Sending is stopped: nothing is sent until you start it here or log in again.",
  "start": "Start",
  "signInAgain": "Sign In Again",
  "waitingPlays": "{n, plural, one {# play waits for the next send.} other {# plays wait for the next send.}}",
  "tooOld": "{n, plural, one {# play was older than two weeks, which Last.fm doesn’t take.} other {# plays were older than two weeks, which Last.fm doesn’t take.}}",
  "ahead": "{n, plural, one {# play is dated more than a day ahead of this computer’s clock: the iPod’s clock was probably wrong.} other {# plays are dated more than a day ahead of this computer’s clock: the iPod’s clock was probably wrong.}}",
  "review": "Review…",
  "aheadSheet": {
   "head": "Plays dated in the future",
   "text": "This computer’s clock says {now} ({zone}). The iPod logged these plays more than a day later, so Last.fm wouldn’t take them: they wait in the iPod’s log.",
   "logged": "Logged at",
   "song": "Song",
   "setAside": "Set Them Aside",
   "keep": "Keep Waiting",
   "note": "Set aside, they aren’t sent, and a copy stays on this computer. Then set the iPod’s clock.",
   "needsIpod": "Connect the iPod to set them aside."
  },
  "agent": {
   "waiting": "Waiting for an iPod",
   "sending": "Sending plays to Last.fm…",
   "sent": "{n, plural, one {Sent # play, {when}} other {Sent # plays, {when}}}",
   "nothing": "Nothing new to send, {when}",
   "allSent": "No new plays: everything is already sent (checked {when})",
   "when": "{day, select, today {today at {time}} yesterday {yesterday at {time}} other {{date} at {time}}}",
   "notSignedIn": "Sign in to Last.fm in RockWheel",
   "signInAgain": "Last.fm asks you to sign in again",
   "network": "Couldn’t reach Last.fm: trying again later",
   "dailyLimit": "Last.fm’s daily limit is reached: the rest goes tomorrow",
   "noApi": "This build can’t send to Last.fm",
   "failed": "Sending didn’t work: see RockWheel",
   "sendNow": "Send Now",
   "open": "Open RockWheel…",
   "atLogin": "Start at Login",
   "quit": "Quit",
   "notifySent": "{n, plural, one {Sent # play to Last.fm} other {Sent # plays to Last.fm}}",
   "notifySignIn": "Last.fm asks you to sign in again: open RockWheel",
   "notifyAllSent": "No new plays: everything is already sent to Last.fm",
   "busy": "RockWheel is busy with the iPod: try again in a minute",
   "noIpod": "No RockWheel iPod is connected",
   "unreadable": "The iPod’s log couldn’t be read: try again in a moment",
   "notAllowed": "macOS doesn’t let RockWheel Last.fm read the iPod: allow it in System Settings › Privacy & Security › Files and Folders › RockWheel Last.fm › Removable Volumes",
   "notAllowedOld": "macOS doesn’t let RockWheel Last.fm read the iPod: allow it in System Preferences › Security & Privacy › Privacy › Files and Folders › RockWheel Last.fm › Removable Volumes"
  }
 },
 "listenbrainz": {
  "send": "Send my plays to ListenBrainz",
  "text": {
   "mac": "When you connect a RockWheel iPod, the songs it played go to your ListenBrainz account. While this is on, RockWheel keeps an icon in the menu bar.",
   "windows": "When you connect a RockWheel iPod, the songs it played go to your ListenBrainz account. While this is on, RockWheel keeps an icon in the notification area.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Checking…",
  "cancel": "Cancel",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Signing in didn’t work: {error}",
  "failed": "Sending didn’t work: {error}",
  "signedIn": "Signed in as {name}",
  "signedInAt": "Signed in as {name} ({by})",
  "signOut": "Sign Out of ListenBrainz",
  "sendNow": "Send Now",
  "sending": "Sending plays to ListenBrainz…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "RockWheel app {version} is out",
  "button": "Update",
  "downloading": "Downloading the update… {pct}%",
  "installing": "Installing the update…",
  "failed": "The update didn’t install. RockWheel is as it was.",
  "busy": "Finish what’s running, then press Update.",
  "moveFirst": "Move RockWheel to the Applications folder first: it can’t update itself where it is."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "App version {version}",
  "line": "{version} · {system}",
  "licence": "Free software: you may share and change it under the GNU General Public License, version 3 or later. Its source code is under the GPL version 2 or later; the app is built with Tauri’s window library, which is under the Apache License 2.0, so the app as a whole is under version 3 or later.",
  "network": "When it opens, it asks GitHub for the latest RockWheel release and for the newest version of this app. It downloads only that release’s files, and a new version of the app when you choose Update. RockWheel itself sends nothing about you, this computer or your iPod. When you choose Send Logs, it saves the iPod’s logs as a zip in Downloads and opens an email or a GitHub issue with your note, the iPod’s model, the versions of RockWheel on the iPod and of this app, and this computer’s operating system. You send it yourself. With “Send my plays to Last.fm” on, the songs your iPod played go to your Last.fm account.",
  "close": "Close"
 },
 "system": {
  "prompt_check": "RockWheel wants to read your iPod’s disk, to see which firmware it starts.",
  "prompt_install": "RockWheel wants to check your iPod’s disk and prepare it to start RockWheel.",
  "prompt_prepare": "RockWheel wants to prepare your iPod’s disk to start RockWheel.",
  "prompt_convert": "RockWheel wants to erase your iPod’s disk, format it for Windows and prepare it to start RockWheel.",
  "prompt_admin_read": "RockWheel wants to read your iPod’s disk directly.",
  "prompt_admin_prepare": "RockWheel wants to prepare your iPod’s disk to start RockWheel.",
  "prompt_admin_convert": "RockWheel wants to erase your iPod’s disk and format it for Windows.",
  "picker_title": "Choose a RockWheel release folder, or a build folder with rockbox.zip",
  "aside_title": "Rename the .rockbox folder?",
  "aside_text": "The .rockbox folder on this iPod isn’t RockWheel’s. It will be renamed .rockbox-old- followed by today’s date and stay on the iPod. Its settings and database won’t carry over to RockWheel.",
  "aside_rename": "Rename and Install",
  "aside_cancel": "Cancel",
  "plist_apple_events": "RockWheel reads your playlist folders from Music, to show them on your iPod.",
  "plist_removable_volumes": "RockWheel reads which version of its firmware is on your iPod.",
  "menu_about": "About RockWheel",
  "menu_services": "Services",
  "menu_hide": "Hide RockWheel",
  "menu_hide_others": "Hide Others",
  "menu_show_all": "Show All",
  "menu_quit": "Quit RockWheel",
  "menu_file": "File",
  "menu_close_window": "Close Window",
  "menu_edit": "Edit",
  "menu_undo": "Undo",
  "menu_redo": "Redo",
  "menu_cut": "Cut",
  "menu_copy": "Copy",
  "menu_paste": "Paste",
  "menu_select_all": "Select All",
  "menu_view": "View",
  "menu_fullscreen": "Enter Full Screen",
  "menu_window": "Window",
  "menu_minimize": "Minimise",
  "menu_zoom": "Zoom",
  "menu_help": "Help",
  "menu_send_logs": "Send iPod Logs…",
  "prompt_remove": "RockWheel wants to remove its bootloader from your iPod’s disk."
 },
 "eject": {
  "button": "Eject iPod",
  "label": "Eject the iPod",
  "ejecting": {
   "mac": "Ejecting…",
   "windows": "Safely removing…"
  },
  "head": {
   "mac": "The iPod is ejected",
   "windows": "The iPod is safely removed"
  },
  "text": "You can unplug it now. RockWheel updates its library as it starts, while the progress bar runs.",
  "textPlain": "You can unplug it now.",
  "busy": {
   "mac": "{pid, select, none {{by} is using the iPod, so it wasn’t ejected. Quit it, or wait a moment, and try again.} other {{by} (PID {pid}) is using the iPod, so it wasn’t ejected. Quit it, or wait a moment, and try again.}}",
   "windows": "{pid, select, none {{by} is using the iPod, so it wasn’t safely removed. Quit it, or wait a moment, and try again.} other {{by} (PID {pid}) is using the iPod, so it wasn’t safely removed. Quit it, or wait a moment, and try again.}}"
  },
  "busyUnknown": {
   "mac": "Something is using the iPod, so it wasn’t ejected. Close any window on it, wait a moment, and try again.",
   "windows": "Something is using the iPod, so it wasn’t safely removed. Close any window on it, wait a moment, and try again."
  },
  "failed": {
   "mac": "The iPod couldn’t be ejected: {error}",
   "windows": "The iPod couldn’t be safely removed: {error}"
  }
 },
 "digitGroup": "1,234 12,345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel needs the Windows format (FAT32). Changing to it erases everything on the iPod; when RockWheel is installed, a sync with iTunes brings your music back.",
  "linux": "RockWheel needs the Windows format (FAT32). Changing to it erases everything on the iPod; when RockWheel is installed, a sync with Finder on a Mac or iTunes on a PC brings your music back."
 },
 "misplacedHead": "This iPod’s music volume isn’t where the iPod classic needs it",
 "misplacedText": "RockWheel starts only from the place Apple puts the volume. Formatting it again there erases everything on the iPod.",
 "diskModeHead": "Start the iPod in Apple’s disk mode first",
 "diskModeText": "Turn the iPod off (hold Play). Turn it on and at once hold Select and Play until the disk mode screen appears. Then connect it.",
 "unfinishedHead": "The iPod’s change to the Windows format didn’t finish",
 "unfinishedText": "RockWheel can do it again; it erases the iPod. Don’t format it in Windows.",
 "versionAsk": {
  "head": "RockWheel couldn’t read which Apple software this iPod has",
  "text": "On the iPod, open Settings › About. The Version line must say {needs}.",
  "yes": "It Says {needs}"
 },
 "bootloaderReplace": "RockWheel’s bootloader replaces Rockbox’s: it starts quietly, and Hold starts Apple’s software.",
 "bootloaderReplaceLater": "Rockbox’s bootloader, if the iPod has it, stays until you choose Reinstall Bootloader… after the files are copied. RockWheel’s starts quietly, and Hold starts Apple’s software.",
 "reinstall": {
  "button": "Reinstall Bootloader…"
 },
 "remove": {
  "button": "Remove RockWheel…",
  "head": "Remove RockWheel from this iPod?",
  "text": {
   "mac": "The iPod will start Apple’s software again. Your music stays. RockWheel’s folder stays too: delete it in Finder if you like.",
   "windows": "The iPod will start Apple’s software again. Your music stays. RockWheel’s folder stays too: delete it in File Explorer if you like.",
   "linux": "The iPod will start Apple’s software again. Your music stays. RockWheel’s folder stays too: delete it in your file manager if you like."
  },
  "go": "Remove",
  "done": "RockWheel is removed",
  "doneText": "From now on the iPod starts Apple’s software. Your music is still on it."
 },
 "dfu": {
  "head": "Put the iPod into its update mode",
  "why": "RockWheel’s bootloader goes into the iPod’s own memory, beside Apple’s software.",
  "whyRemove": "RockWheel’s bootloader comes out of the iPod’s own memory, and Apple’s software starts as before.",
  "steps": [
   "Keep the iPod connected.",
   "Slide the Hold switch on, then off.",
   "Press and hold Menu and the centre button. After about 6 seconds the iPod restarts.",
   "Keep holding for about 8 seconds more, until the screen stays black. Then let go."
  ],
  "waiting": "Waiting for the iPod in update mode…",
  "release": "Let go of the buttons.",
  "sending": "Sending RockWheel’s bootloader",
  "sendingRemove": "Taking RockWheel’s bootloader out",
  "listen": "You’ll hear a short high beep, then two beeps, low and high, and the iPod restarts.",
  "restarting": "The iPod is restarting",
  "done": "RockWheel’s bootloader is installed",
  "linuxAsk": "The system asks for your password once, so that RockWheel can use the iPod’s update mode until this computer restarts.",
  "refused": "The iPod didn’t take the bootloader, and it starts as before. Did you hear one low tone, or two?",
  "oneTone": "One Tone",
  "twoTones": "Two Tones",
  "refusedOne": "Nothing was changed. Hold Menu and the centre button until the iPod restarts, then try again.",
  "refusedTwo": "There’s no room for it in the iPod’s memory. Send the logs; nothing was changed.",
  "outcomes": {
   "taken_over": {
    "mac": "Your Mac took over the iPod first. A moment after an iPod enters update mode, macOS loads Apple’s recovery into it, and RockWheel can’t use it then. Nothing was changed. Hold Menu and the centre button until the iPod restarts, then try again.",
    "windows": "Your PC took over the iPod first. A moment after an iPod enters update mode, Windows loads Apple’s recovery into it, and RockWheel can’t use it then. Nothing was changed. Hold Menu and the centre button until the iPod restarts, then try again."
   },
   "not_sent": "The bootloader didn’t reach the iPod. Nothing was changed. Hold Menu and the centre button until the iPod restarts, then try again.",
   "damaged": "The iPod’s start-up memory may be damaged. Restore it in Finder or iTunes: that erases it. Your music comes back with a sync.",
   "no_return": "The iPod hasn’t come back. If its screen shows RockWheel, the bootloader is installed: choose Sync on it, or set Settings › Connections › USB to Sync.",
   "no_device": "The iPod didn’t appear in update mode. Try the steps again.",
   "driver_missing": "Windows has no driver for the iPod’s update mode. Install iTunes from Apple’s website, then try again.",
   "permission": "RockWheel wasn’t allowed to use the iPod’s update mode.",
   "several_devices": "More than one device is in update mode. Leave only this iPod connected, then try again.",
   "other_ipod": "Another iPod was connected, so nothing was sent. Leave only this iPod connected, then try again.",
   "wrong_image": "These files’ bootloader isn’t one this RockWheel sends. Nothing was changed."
  }
 }
});
