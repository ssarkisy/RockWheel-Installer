// RockWheel's window in fi: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("fi", {
 "checkButton": "Tarkista iPod",
 "checking": "Tarkistetaan…",
 "fromFolder": "Asenna kansiosta…",
 "footChecks": "Etsii uudet versiot, kun avaat sen",
 "about": "Tietoja",
 "sendLogs": "Lähetä lokit…",
 "showIn": {
  "mac": "Näytä Finderissa",
  "windows": "Näytä Resurssienhallinnassa",
  "linux": "Näytä kansiossa"
 },
 "download": "{mb} Mt:n lataus",
 "searching": "Etsitään iPodia…",
 "connectHead": "Liitä iPod",
 "connectText": {
  "mac": "Liitä se kaapelilla. Alkuperäisellä laiteohjelmistolla sen pitäisi näkyä Finderissa; jos ei näy, salli sen käyttö levynä ensin Finderissa.",
  "windows": "Liitä se kaapelilla. Alkuperäisellä laiteohjelmistolla sen pitäisi näkyä Resurssienhallinnassa; jos ei näy, laita sille ensin päälle ”Käytä levynä” iTunesissa.",
  "linux": "Liitä se kaapelillaan. Alkuperäisellä laiteohjelmistolla sen pitäisi näkyä tiedostonhallinnassa; jos ei näy, salli ensin sen käyttö levynä Macin Finderissa tai PC:n iTunesissa."
 },
 "moreHead": "Useampi kuin yksi iPod on liitettynä",
 "moreText": "{n, plural, one {# iPod on liitettynä. Jätä liitetyksi vain se, johon asennat.} other {# iPodia on liitettynä. Jätä liitetyksi vain se, johon asennat.}}",
 "macHead": {
  "mac": "Tämä iPod on alustettu Macille",
  "windows": "Tätä iPodia ei ole alustettu Windowsille"
 },
 "macText": {
  "mac": "RockWheel tarvitsee Windows-muodon (FAT32). Vaihto tyhjentää iPodin kokonaan; kun RockWheel on asennettu, synkronointi Finderin kanssa tuo musiikkisi takaisin.",
  "windows": "RockWheel tarvitsee Windows-muodon (FAT32). Palauta iPod iTunesissa tällä PC:llä: se alustaa sen FAT32-muotoon ja tyhjentää sen. Synkronoi se ensin ja asenna sitten RockWheel.",
  "linux": "RockWheel tarvitsee Windowsin muodon (FAT32), eikä tämä sovellus osaa vielä vaihtaa muotoa Linuxissa. Palauta iPod iTunesissa Windows-PC:llä (se alustaa sen FAT32-muotoon ja tyhjentää sen) tai vaihda muoto RockWheelillä Macilla. Asenna sitten RockWheel."
 },
 "eraseHint": "Mitään ei tyhjennetä, ennen kuin kirjoitat ERASE seuraavalla näytöllä.",
 "erase": {
  "head": "Tyhjennetäänkö tämä iPod RockWheeliä varten?",
  "text": "{name, select, none {iPodin vaihtaminen Windows-muotoon (FAT32) tyhjentää siitä kaiken: musiikin, kuvat, podcastit ja kaikki tiedostot, joita säilytät siinä.} other {Laitteen ”{name}” vaihtaminen Windows-muotoon (FAT32) tyhjentää siitä kaiken: musiikin, kuvat, podcastit ja kaikki tiedostot, joita säilytät siinä.}}",
  "steps": {
   "mac": [
    "Synkronoi se ensin Finderin kanssa: vain niin toistot ja arviot viime synkronoinnin jälkeen päätyvät Maciisi.",
    "Kun RockWheel on asennettu, synkronoi se uudelleen: musiikkisi palaa Macista. Kuvat ja tiedostot, jotka ovat vain iPodissa, eivät palaa."
   ],
   "windows": [
    "Synkronoi se ensin iTunesin kanssa: toistot ja arviot viime synkronoinnin jälkeen päätyvät PC:llesi vain niin.",
    "Kun RockWheel on asennettu, synkronoi se uudelleen: musiikkisi palaa PC:ltäsi. Vain iPodissa olevat kuvat ja tiedostot eivät palaa."
   ],
   "linux": [
    "Synkronoi se ensin Finderin tai iTunesin kanssa tietokoneella, jonka kanssa se synkronoidaan: toistot ja arviot viime synkronoinnin jälkeen päätyvät sille tietokoneelle vain niin.",
    "Kun RockWheel on asennettu, synkronoi se siellä uudelleen: musiikkisi palaa. Vain iPodissa olevat kuvat ja tiedostot eivät palaa."
   ]
  },
  "stays": "{model, select, photo {Applen ohjelmisto jää iPod photo:een RockWheelin rinnalle.} classic {Applen ohjelmisto jää iPod classiciin RockWheelin rinnalle.} other {Applen ohjelmisto jää iPod Video:een RockWheelin rinnalle.}}",
  "label": "Vahvista kirjoittamalla ERASE",
  "note": {
   "mac": "macOS kysyy salasanaasi ennen kuin mitään tyhjennetään. Pidä iPod liitettynä, kunnes RockWheel kertoo, että se on valmis.",
   "windows": "Windows kysyy lupaa ennen kuin mitään tyhjennetään. Pidä iPod liitettynä, kunnes RockWheel kertoo, että se on valmis.",
   "linux": "Järjestelmä kysyy salasanaasi ennen kuin mitään tyhjennetään. Pidä iPod liitettynä, kunnes RockWheel kertoo, että se on valmis."
  },
  "cancel": "Kumoa",
  "button": "Tyhjennä ja asenna"
 },
 "noVolumeHead": "iPodin musiikkitaltio puuttuu",
 "noVolumeText": {
  "mac": "Mac näkee iPodin, mutta ei ole liittänyt sen musiikkitaltiota. Odota hetki tai irrota se ja liitä uudelleen. Jos se ei vieläkään näy, esimerkiksi kesken jääneen tyhjennyksen jälkeen, palauta iPod Finderissa: valitse se ja osoita Palauta iPod.",
  "windows": "Windows näkee iPodin, mutta ei ole antanut sille asemakirjainta. Se voi olla alustettu Macille: ”Tarkista iPod” kertoo.",
  "linux": "Linux näkee iPodin, mutta ei ole liittänyt sen musiikkitaltiota. Avaa iPod tiedostonhallinnassa tai irrota se ja liitä uudelleen."
 },
 "cantReadText": {
  "mac": "RockWheel ei saanut lukea iPodia. Salli se kohdassa Järjestelmäasetukset › Tietosuoja ja suojaus › Tiedostot ja kansiot › Irrotettavat taltiot.",
  "windows": "RockWheel ei voinut lukea iPodin asemaa.",
  "linux": "RockWheel ei voinut lukea iPodin asemaa."
 },
 "classicRemountText": {
  "mac": "iPodin musiikkitaltio on liitetty niin, ettei RockWheel voi käyttää sitä. RockWheel liittää sen uudelleen, kun aloitat.",
  "windows": "iPodin musiikkitaltio on liitetty niin, ettei RockWheel voi käyttää sitä. RockWheel liittää sen uudelleen, kun aloitat.",
  "linux": "iPodin musiikkitaltio on liitetty niin, ettei RockWheel voi käyttää sitä. RockWheel liittää sen uudelleen, kun aloitat; Linux saattaa kysyä salasanaasi."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} vapaana}}",
 "gb": "{n} Gt",
 "noDevice": "Ei iPodia",
 "onYourIpod": "iPodissasi",
 "latest": "Uusin",
 "available": "Saatavilla",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Vain alkuperäinen laiteohjelmisto",
 "kindDev": "Kehitysversio",
 "kindUnfinished": "Päivitys kesken",
 "kindOther": "Toisen soittimen laiteohjelmisto ({target})",
 "noRockWheel": "Ei mitään",
 "versionUnknown": "Tuntematon",
 "latestUnknown": "—",
 "latestOffline": "Tarkistus ei onnistunut",
 "latestChecking": "Tarkistetaan…",
 "noRelease": {
  "offline": "Tämä tietokone ei ole yhteydessä internetiin, joten RockWheelia ei voi ladata. Tarkista internetyhteys ja yritä uudelleen.",
  "unreachable": "GitHubiin ei saatu yhteyttä, joten RockWheelia ei voi ladata. Tarkista internetyhteys ja yritä uudelleen.",
  "answered": "GitHub vastasi virheellä (HTTP {status}), joten RockWheelia ei voi ladata. Yritä myöhemmin uudelleen."
 },
 "offers": {
  "install": "RockWheel {to} voidaan asentaa. Musiikkisi jää iPodiin, samoin alkuperäinen laiteohjelmisto.",
  "rockbox": "Rockbox. Sen asetukset säilytettäisiin kansiossa .rockbox-old.",
  "update": "Päivitys {from} → {to} saatavilla. Asetuksesi, kirjastosi ja toistokerrat säilyvät ennallaan.",
  "up_to_date": "iPodissa on uusin versio, {version}.",
  "newer": "{version} on uudempi kuin uusin versio, {latest}.",
  "development_build": "Kehitysversio: sille ei tarjota versiota itsestään.",
  "unknown_version": "RockWheel, mutta sen versiota ei voi lukea.",
  "no_release": "",
  "not_supported": "Tätä iPodia ei tueta: RockWheel toimii iPod Videossa (5. ja 5.5. sukupolvi) ja iPod photossa.",
  "no_build": "Uusimmassa versiossa {version} ei ole RockWheeliä tälle iPodille.",
  "finish": "Päivitys versioon {to} jäi kesken. Siihen asti iPod käynnistää edellisen versionsa."
 },
 "go": {
  "install": "Asenna RockWheel {to}",
  "update": "Päivitä versioon {to}",
  "reinstall": "Asenna {version} uudelleen",
  "finish": "Viimeistele päivitys versioon {to}",
  "erase": "Tyhjennä ja asenna RockWheel…",
  "remount": "Liitä uudelleen ja jatka"
 },
 "passwordNote": {
  "mac": "macOS kysyy salasanaasi lukeakseen iPodin levyn. ”Tarkista iPod” ei kirjoita mitään.",
  "windows": "Windows kysyy lupaa lukeakseen iPodin levyn. ”Tarkista iPod” ei kirjoita mitään.",
  "linux": "Järjestelmä kysyy salasanaasi avatakseen iPodin levyn. ”Tarkista iPod” ei kirjoita mitään."
 },
 "goNote": {
  "mac": "macOS kysyy salasanaasi kerran tarkistaakseen iPodin levyn.",
  "windows": "Windows kysyy lupaa kerran tarkistaakseen iPodin levyn.",
  "linux": "Järjestelmä kysyy salasanaasi avatakseen iPodin levyn."
 },
 "cancelledNote": {
  "mac": "Peruttu. Mitään ei muutettu.",
  "windows": "Peruttu. Mitään ei muutettu.",
  "linux": "Peruttu. Mitään ei muutettu. Jos et ole vielä asettanut tälle tilille salasanaa, kuten uudessa Steam Deckissä, avaa Konsole ja kirjoita passwd."
 },
 "resultHead": "Tarkistuksen tulokset",
 "resultRaw": "Koko raportti",
 "cancelled": {
  "mac": "Tarkistus peruttiin. Mitään ei luettu.",
  "windows": "Tarkistus peruttiin. Mitään ei luettu.",
  "linux": "Tarkistus peruttiin. Mitään ei luettu. Jos et ole vielä asettanut tälle tilille salasanaa, kuten uudessa Steam Deckissä, avaa Konsole ja kirjoita passwd."
 },
 "failed": "Tarkistus epäonnistui: {error}",
 "rows": {
  "model": "Malli",
  "format": "Muoto",
  "bootloader": "Käynnistyslatain",
  "partition": "Laiteohjelmistoosio",
  "sector": "Sektorin koko",
  "osos": "Laiteohjelmiston pääkuva",
  "next": "Seuraava kuva",
  "gap": "Tilaa käynnistyslataimen jälkeen",
  "maxBoot": "Suurin paikalleen mahtuva käynnistyslatain",
  "method": "Luettu käyttäen",
  "patcherError": "ipodpatcher",
  "directError": "Suora luku",
  "refused": "Torjuttu"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Toinen iPod (malli {number})",
 "formatWin": "Windows (FAT32), ”winpod”",
 "formatMac": "Mac (HFS+), ”macpod”",
 "bootloaderYes": "{name, select, none {Asennettu, {n, plural, one {# tavu} other {# tavua}}} other {Asennettu, {n, plural, one {# tavu} other {# tavua}} ({name})}}",
 "bootloaderNo": "Ei asennettu",
 "bootloaderUnknown": "Tuntematon: levyä ei voitu lukea",
 "bytes": "{n, plural, one {# tavu} other {# tavua}}",
 "osos": "kohdassa {offset}, pituus {length}, käynnistyslatain kohdassa +{entry}",
 "methods": {
  "authopen": "macOS:n authopen",
  "direct": "suora luku",
  "helper": "apuohjelma",
  "classic": "iPodin omat tiedostot"
 },
 "run": {
  "headUpdate": "Päivitetään versioon {version}",
  "headFinish": "Viimeistellään päivitystä versioon {version}",
  "headFolder": "Asennetaan kansiosta",
  "sub": "Pidä iPod liitettynä.",
  "files": {
   "now": "Ladataan {version}",
   "nowFolder": "Tarkistetaan tiedostoja",
   "done": "Ladattu ja tarkistettu",
   "doneFolder": "Tiedostot tarkistettu"
  },
  "ipod": {
   "now": "Tarkistetaan iPodia",
   "nowNote": {
    "mac": "macOS kysyy salasanaasi",
    "windows": "Windows kysyy lupaa",
    "linux": "Järjestelmä kysyy salasanaasi"
   },
   "done": "iPod tarkistettu",
   "doneNote": "{model, select, photo {iPod photo, valmis päivitykseen} classic {iPod classic, valmis päivitykseen} other {iPod Video, valmis päivitykseen}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, valmis RockWheeliin} classic {iPod classic, valmis RockWheelille} other {iPod Video, valmis RockWheeliin}}"
  },
  "erase": {
   "now": "Tyhjennetään iPodia ja alustetaan se Windowsille",
   "nowNote": "Älä irrota iPodia",
   "done": "Tyhjennetty ja alustettu Windowsille",
   "checked": "{model, select, photo {iPod photo, alustettu Macille} classic {iPod classic, valmis alustettavaksi} other {iPod Video, alustettu Macille}}"
  },
  "prepare": {
   "now": "Valmistellaan iPodia käynnistämään RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows kysyy lupaa uudelleen"
   },
   "done": "iPod valmis käynnistämään RockWheelin",
   "doneNote": "iPodin oma laiteohjelmisto säilyy myös"
  },
  "copy": "Kopioidaan RockWheel {version}",
  "check": "Tarkistetaan kopiota",
  "eject": {
   "mac": "Poistetaan",
   "windows": "Poistetaan turvallisesti"
  },
  "filesOf": "{total, plural, one {{done}/# tiedosto} other {{done}/# tiedostoa}}",
  "mbOf": "{done}/{total} Mt",
  "stop": "Pysäytä",
  "stopping": "Pysähtyy tämän tiedoston jälkeen…"
 },
 "done": {
  "head": "RockWheel {version} on iPodissasi",
  "ejected": {
   "mac": "iPod on poistettu.",
   "windows": "iPod on poistettu turvallisesti."
  },
  "next": "Irrota iPod. Se käynnistyy itse uudelleen versioon {version}.",
  "firstSteps": {
   "mac": [
    "Irrota iPod. Jos se ei käynnisty itse uudelleen, pidä Menu- ja keskipainiketta painettuina, kunnes se käynnistyy.",
    "Liitä se uudelleen. Se näkyy Finderissa iPodina: synkronoi musiikkisi sieltä. Älä valitse Finderissa ”Palauta”: se tyhjentää iPodin ja poistaa RockWheelin.",
    "Irrota se. Kirjasto luetaan, kun edistymispalkki näkyy."
   ],
   "windows": [
    "Irrota iPod. Jos se ei käynnisty itse uudelleen, pidä Menu- ja keskipainiketta painettuina, kunnes se käynnistyy.",
    "Liitä se uudelleen. Se näkyy iTunesissa iPodina: synkronoi musiikkisi sieltä. Älä valitse iTunesissa ”Palauta”: se tyhjentää iPodin ja poistaa RockWheelin.",
    "Irrota se. Kirjasto luetaan, kun edistymispalkki näkyy."
   ],
   "linux": [
    "Irrota iPod. Jos se ei käynnisty itse uudelleen, pidä Menu- ja keskipainiketta painettuina, kunnes se käynnistyy.",
    "Liitä se uudelleen. Synkronoi musiikkisi Macin Finderilla tai PC:n iTunesilla tai kopioi kappaleita siihen tiedostonhallinnassa: iPod lisää ne kirjastoonsa. Älä palauta sitä: se tyhjentää iPodin ja poistaa RockWheelin.",
    "Irrota se. Kirjasto luetaan, kun edistymispalkki näkyy."
   ]
  },
  "convertedStep": "Liitä se uudelleen. Se näkyy Finderissa iPodina: synkronoi se siellä, niin musiikkisi palaa Macista. Älä valitse Finderissa ”Palauta”: se tyhjentää iPodin ja poistaa RockWheelin.",
  "firstNote": "{model, select, photo {Jos haluat käynnistää alkuperäisen laiteohjelmiston, laita Hold-kytkin päälle käynnistyksen aikana.} classic {Jos haluat käynnistää Applen ohjelmiston, laita Hold-kytkin päälle käynnistyksen aikana.} other {Jos haluat käynnistää alkuperäisen laiteohjelmiston, esimerkiksi videota varten, laita Hold-kytkin päälle käynnistyksen aikana.}}",
  "rewritten": "{n, plural, one {# tiedosto kirjoitettiin kahdesti: ensimmäinen kopio ei lukeutunut samana.} other {# tiedostoa kirjoitettiin kahdesti: ensimmäinen kopio ei lukeutunut samana.}}",
  "gamesMissing": "Näissä tiedostoissa ei ole lisäpelejä, joten pelit jäivät ennalleen.",
  "button": "Valmis",
  "classicNote": {
   "mac": "Älä valitse Finderissa Päivitä tai Palauta: päivitys poistaa RockWheelin käynnistyslataimen, ja palautus tyhjentää iPodin.",
   "windows": "Älä valitse iTunesissa Päivitä tai Palauta: päivitys poistaa RockWheelin käynnistyslataimen, ja palautus tyhjentää iPodin.",
   "linux": "Älä valitse Finderissa tai iTunesissa Päivitä tai Palauta: päivitys poistaa RockWheelin käynnistyslataimen, ja palautus tyhjentää iPodin."
  },
  "bootloaderOffered": "Tämän iPodin käynnistyslatain ei ehkä ole vielä RockWheelin oma: Asenna käynnistyslatain uudelleen… asentaa sen iPodin päivitystilan kautta.",
  "bootloaderIfApple": "Irrota iPod. Sen tiedostot on päivitetty. Jos se käynnistää sitten Applen ohjelmiston, Asenna käynnistyslatain uudelleen… asentaa RockWheelin käynnistyslataimen.",
  "rockboxBootloaderStays": "Irrota iPod. Sen tiedostot on päivitetty, ja Rockboxin käynnistyslatain käynnistää ne, jos se on paikalla. Asenna käynnistyslatain uudelleen… korvaa sen RockWheelin lataimella, joka asentuu myös, jos sen sijaan käynnistyy Applen ohjelmisto.",
  "descriptionUnread": {
   "mac": "Finder näyttää tämän iPodin 120 Gt:n mallina: RockWheel ei tällä kertaa saanut luettua, miten iPod kuvaa itsensä. Korjaa tämä liittämällä iPod uudelleen Applen levytilassa ja avaamalla RockWheel.",
   "windows": "iTunes näyttää tämän iPodin 120 Gt:n mallina: RockWheel ei tällä kertaa saanut luettua, miten iPod kuvaa itsensä. Korjaa tämä liittämällä iPod uudelleen Applen levytilassa, avaamalla RockWheel ja sallimalla se, kun Windows kysyy.",
   "linux": "Finder ja iTunes näyttävät tämän iPodin 120 Gt:n mallina: RockWheel ei tällä kertaa saanut luettua, miten iPod kuvaa itsensä. Korjaa tämä liittämällä iPod uudelleen Applen levytilassa, avaamalla RockWheel ja antamalla salasanasi, kun sitä kysytään."
  },
  "descriptionUnsaved": {
   "mac": "Finder näyttää tämän iPodin 120 Gt:n mallina: RockWheel ei voinut tallentaa, miten iPod kuvaa itsensä.",
   "windows": "iTunes näyttää tämän iPodin 120 Gt:n mallina: RockWheel ei voinut tallentaa, miten iPod kuvaa itsensä.",
   "linux": "Finder ja iTunes näyttävät tämän iPodin 120 Gt:n mallina: RockWheel ei voinut tallentaa, miten iPod kuvaa itsensä."
  }
 },
 "errors": {
  "no_room": {
   "head": "iPod tarvitsee {short_mb} Mt lisää vapaata tilaa",
   "text": {
    "mac": "Vapauta tilaa (poista muutama albumi Finderissa) ja yritä uudelleen. iPodissa ei muutettu mitään.",
    "windows": "Vapauta tilaa (poista muutama albumi iTunesissa) ja yritä uudelleen. iPodissa ei muutettu mitään.",
    "linux": "Vapauta tilaa (poista iPodista vähän musiikkia) ja yritä uudelleen. iPodissa ei muutettu mitään."
   }
  },
  "download": {
   "head": "RockWheelia ei voitu ladata",
   "text": "Tarkista internetyhteys ja paina Jatka."
  },
  "damaged": {
   "head": "Lataus on vioittunut",
   "text": "Sen tarkistussummat eivät täsmää, joten mitään ei kopioitu. Yritä myöhemmin uudelleen."
  },
  "unknown_bootloader": {
   "head": "Käynnistyslatain ei ole odotettu",
   "text": "Tämä sovellus ei tunne version käynnistyslatainta. Mitään ei kopioitu."
  },
  "missing": {
   "head": "Kansiossa ei ole RockWheeliä tälle iPodille",
   "text": "Valitse RockWheelin versiokansio tai käännöskansio, jossa on rockbox.zip."
  },
  "no_build": {
   "head": "Tässä versiossa ei ole RockWheeliä tälle iPodille",
   "text": "Asenna kansiosta, jossa on RockWheel tälle iPodille, tai odota versiota, jossa se on. Mitään ei muutettu."
  },
  "archive": {
   "head": "Tiedostoja ei voi lukea",
   "text": "Laiteohjelmiston arkisto on vioittunut tai ei ole RockWheel tälle iPodille. Mitään ei kopioitu."
  },
  "files": {
   "head": "Tiedostoja ei voi lukea",
   "text": "Kopioi raportti issueta varten."
  },
  "no_ipod": {
   "head": "iPodia ei ole liitetty",
   "text": "Liitä se ja paina Jatka."
  },
  "no_volume": {
   "head": "iPodin musiikkitaltio puuttuu",
   "text": "Odota hetki tai irrota iPod ja liitä se uudelleen, paina sitten Jatka."
  },
  "more_than_one": {
   "head": "Useampi kuin yksi iPod on liitettynä",
   "text": "Jätä liitetyksi vain se, johon asennat."
  },
  "mac_formatted": {
   "head": {
    "mac": "Tämä iPod on alustettu Macille",
    "windows": "Tätä iPodia ei ole alustettu Windowsille"
   },
   "text": {
    "mac": "RockWheel tarvitsee Windows-muodon (FAT32). Palaa takaisin ja valitse Tyhjennä ja asenna RockWheel… vaihtaaksesi sen. Mitään ei muutettu.",
    "windows": "RockWheel tarvitsee Windows-muodon (FAT32). Palauta iPod iTunesissa tällä PC:llä: se alustaa sen FAT32-muotoon ja tyhjentää sen. Mitään ei muutettu.",
    "linux": "RockWheel tarvitsee Windowsin muodon (FAT32), eikä tämä sovellus osaa vielä vaihtaa muotoa Linuxissa. Palauta iPod iTunesissa Windows-PC:llä tai vaihda muoto RockWheelillä Macilla. Mitään ei muutettu."
   }
  },
  "erase_failed": {
   "head": "iPodia ei voitu tyhjentää",
   "text": "Uusi muoto ei tallentunut: iPod on ennallaan, Macille alustettu, musiikkisi tallessa. Liitä se uudelleen ja yritä uudestaan."
  },
  "erase_half": {
   "head": "iPod jäi puoliksi tyhjennetyksi",
   "text": "Sen levyllä ei nyt ole kumpaakaan muotoa ehjänä. Palauta se Finderissa: valitse iPod ja osoita Palauta iPod, jolloin se saa taas Applen ohjelmiston ja Mac-muodon. Käynnistä sitten RockWheel uudelleen. Jos Finder ei näe iPodia, laita se ensin levytilaan: pidä Menu- ja Select-painikkeita, kunnes se käynnistyy uudelleen, ja sitten Select- ja Play-painikkeita."
  },
  "format_failed": {
   "head": "iPodia ei voitu alustaa",
   "text": "Se on tyhjennetty, eikä sen uutta musiikkitaltiota voitu kirjoittaa. Palauta se Finderissa: valitse iPod ja osoita Palauta iPod. Käynnistä sitten RockWheel uudelleen."
  },
  "erase_not_seen": {
   "head": "Mac ei ole nähnyt iPodin uutta muotoa",
   "text": "iPod on tyhjennetty ja alustettu Windowsille, ja Applen ohjelmisto käynnistyy siinä yhä. Irrota se, liitä se uudelleen ja käynnistä RockWheel: asennus jatkuu siitä. Kun RockWheel on asennettu, synkronoi iPod Finderin kanssa saadaksesi musiikkisi takaisin."
  },
  "convert_refused": {
   "head": "RockWheel ei voi vaihtaa tämän iPodin muotoa",
   "text": "Sen levyä ei ole jaettu niin kuin RockWheel odottaa iPod Videolta, photolta tai classicilta, joten mitään ei tyhjennetty. Kopioi raportti issueta varten."
  },
  "not_supported": {
   "head": "Tätä iPodia ei tueta",
   "text": "RockWheel toimii iPod Videossa (5. ja 5.5. sukupolvi), iPod photossa ja iPod classicissa. Mitään ei muutettu."
  },
  "not_supported_layout": {
   "head": "Tätä iPodia ei tueta",
   "text": {
    "mac": "RockWheel toimii iPod Videossa (5. ja 5.5. sukupolvi) ja iPod photossa, eikä tämän iPodin levyä ole järjestetty niiden tavoin. Jos se on jompikumpi niistä, palauta se Finderissa (se tyhjentää sen) ja asenna sitten RockWheel. Mitään ei muutettu.",
    "windows": "RockWheel toimii iPod Videossa (5. ja 5.5. sukupolvi) ja iPod photossa, eikä tämän iPodin levyä ole järjestetty niiden tavoin. Jos se on jompikumpi niistä, palauta se iTunesissa tai Apple Devicesissa (se tyhjentää sen) ja asenna sitten RockWheel. Mitään ei muutettu.",
    "linux": "RockWheel toimii iPod Videossa (5. ja 5,5. sukupolvi) ja iPod photossa, eikä tämän iPodin levyä ole järjestetty niiden tapaan. Jos se on jokin niistä, palauta se Macin Finderissa tai PC:n iTunesissa (se tyhjentää sen) ja asenna sitten RockWheel. Mitään ei muutettu."
   }
  },
  "old_firmware": {
   "head": "Tämä iPod tarvitsee ensin Applen uusimman ohjelmiston",
   "text": {
    "mac": "Siinä on Applen ohjelmisto {has}, ja RockWheel tarvitsee version {needs}. Valitse iPod Finderissa ja osoita Päivitä, ei Palauta: päivitys säilyttää musiikkisi. Käynnistä sitten RockWheel uudelleen. Mitään ei muutettu.",
    "windows": "Siinä on Applen ohjelmisto {has}, ja RockWheel tarvitsee version {needs}. Valitse iPod iTunesissa ja osoita Päivitä, ei Palauta: päivitys säilyttää musiikkisi. Käynnistä sitten RockWheel uudelleen. Mitään ei muutettu.",
    "linux": "Siinä on Applen ohjelmisto {has}, ja RockWheel tarvitsee version {needs}. Valitse iPod Macin Finderissa tai PC:n iTunesissa ja osoita Päivitä, ei Palauta: päivitys säilyttää musiikkisi. Käynnistä sitten RockWheel uudelleen. Mitään ei muutettu."
   },
   "classicWhy": "Päivitä se ennen RockWheelin asentamista: myöhempi päivitys poistaa RockWheelin käynnistyslataimen."
  },
  "unreadable": {
   "head": "iPodia ei voi lukea",
   "text": "Liitä se uudelleen ja paina Jatka."
  },
  "not_allowed": {
   "head": "Salasanaa ei hyväksytty",
   "text": {
    "mac": "iPodin levyn lukemiseen ja valmisteluun tarvitaan ylläpitäjän salasana. Mitään ei muutettu.",
    "windows": "iPodin levyn lukemiseen ja valmisteluun tarvitaan ylläpitäjän salasana. Mitään ei muutettu.",
    "linux": "iPodin levyn lukemiseen ja valmisteluun tarvitaan ylläpitäjän salasana. Mitään ei muutettu. Jos et ole vielä asettanut tälle tilille salasanaa, kuten uudessa Steam Deckissä, avaa Konsole ja kirjoita passwd."
   }
  },
  "no_password": {
   "head": "Järjestelmä ei voinut kysyä salasanaasi",
   "text": "iPodin levyn avaamiseen tarvitaan salasanasi. Aseta Steam Deckissä ensin salasana: avaa Konsole ja kirjoita passwd. Yritä sitten uudelleen. Mitään ei muutettu."
  },
  "no_udisks": {
   "head": "RockWheel tarvitsee udisks2:n",
   "text": "Se löytää ja avaa iPodin udisks2:n kautta, joka ei ole käynnissä tällä tietokoneella. Asenna järjestelmäsi udisks2-paketti tai asenna RockWheel komentosarjalla päätteessä."
  },
  "no_bootloader_file": {
   "head": "Nämä tiedostot eivät voi valmistella uutta iPodia",
   "text": "Ensiasennus tarvitsee version käynnistyslataimen tälle iPodille. Valitse versiokansio tai asenna uusin versio. Mitään ei muutettu."
  },
  "prepare_refused": {
   "head": "iPodia ei voi valmistella",
   "text": "Sen laiteohjelmistoa ei ole jaettu odotetusti. Kopioi raportti issueta varten. Mitään ei muutettu."
  },
  "restore_ipod": {
   "head": "RockWheeliä ei voi asentaa tämän iPodin laiteohjelmistoon",
   "text": {
    "mac": "Sen laiteohjelmistoosio on järjestetty tavalla, jota asennusohjelma ei voi turvallisesti muuttaa, joten mitään ei muutettu. iPodin palauttaminen Finderissa järjestää sen uudelleen: valitse se ja osoita Palauta iPod. Se tyhjentää iPodin ja poistaa muutokset, joita muut apit ovat tehneet sen Applen ohjelmistoon; synkronoi sen jälkeen musiikkisi uudelleen. Asenna sitten RockWheel.",
    "windows": "Sen laiteohjelmistoosio on järjestetty tavalla, jota asennusohjelma ei voi turvallisesti muuttaa, joten mitään ei muutettu. iPodin palauttaminen iTunesissa tai Apple Devicesissa järjestää sen uudelleen. Se tyhjentää iPodin ja poistaa muutokset, joita muut apit ovat tehneet sen Applen ohjelmistoon; synkronoi sen jälkeen musiikkisi uudelleen. Asenna sitten RockWheel.",
    "linux": "Sen laiteohjelmisto-osio on järjestetty tavalla, jota asennusohjelma ei voi turvallisesti muuttaa, joten mitään ei muutettu. iPodin palauttaminen Macin Finderissa tai PC:n iTunesissa järjestää sen uudelleen. Se tyhjentää iPodin ja poistaa muiden sovellusten Applen ohjelmistoon tekemät muutokset; laita musiikkisi takaisin sen jälkeen. Asenna sitten RockWheel."
   }
  },
  "cut_short": {
   "head": "Viimeisin asennus keskeytyi",
   "text": {
    "mac": "Tämän tietokoneen kopio siitä, mitä asennus muutti, on vioittunut tai puuttuu, joten RockWheel ei voi viedä sitä loppuun eikä perua sitä. iPodin laiteohjelmisto voi olla puoliksi muutettu: palauta iPod Finderissa (valitse se ja osoita Palauta iPod; se tyhjentää sen) ja asenna sitten RockWheel.",
    "windows": "Tämän tietokoneen kopio siitä, mitä asennus muutti, on vioittunut tai puuttuu, joten RockWheel ei voi viedä sitä loppuun eikä perua sitä. iPodin laiteohjelmisto voi olla puoliksi muutettu: palauta iPod iTunesissa tai Apple Devicesissa (se tyhjentää sen) ja asenna sitten RockWheel.",
    "linux": "Tämän tietokoneen kopio siitä, mitä asennus muutti, on vioittunut tai puuttuu, joten RockWheel ei voi viedä sitä loppuun eikä perua sitä. iPodin laiteohjelmisto voi olla puoliksi muutettu: palauta iPod Macin Finderissa tai PC:n iTunesissa (se tyhjentää sen) ja asenna sitten RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel ei voinut tehdä varmuuskopiota",
   "text": "Se tallentaa ensin tälle tietokoneelle kopion siitä, mitä muuttaa, eikä se onnistunut. Mitään ei muutettu."
  },
  "backup_room": {
   "head": "Tällä tietokoneella ei ole tilaa varmuuskopiolle",
   "text": "Ennen kuin RockWheel muuttaa iPodia, se tallentaa tälle tietokoneelle kopion siitä, mitä muuttaa, ja siihen tarvitaan {short_mb} Mt vapaata tilaa. Vapauta tilaa ja paina Jatka. Mitään ei muutettu."
  },
  "unmount": {
   "head": "iPod on käytössä",
   "text": "{by, select, none {Sulje kaikki iPodin ikkunat ja paina Jatka. Mitään ei muutettu.} other {{by} käyttää iPodia. Lopeta se ja paina Jatka. Mitään ei muutettu.}}"
  },
  "rolled_back": {
   "head": "iPodia ei voitu valmistella",
   "text": "Kirjoitettu ei lukeutunut samana, joten RockWheel palautti iPodin ennalleen. Liitä se uudelleen ja paina Jatka yrittääksesi uudelleen."
  },
  "restore_failed": {
   "head": "iPod jäi puoliksi valmistelluksi",
   "text": "RockWheel säilytti muuttamansa tällä tietokoneella. Liitä iPod uudelleen ja paina Jatka: ensin muutos viedään loppuun tai perutaan. Jos iPod ei sillä välin käynnisty, sen levytila toimii yhä: pidä keskipainiketta ja Play-painiketta painettuina sen käynnistyessä uudelleen."
  },
  "backup_copy": {
   "head": "RockWheel ei voinut säilyttää varmuuskopiotaan",
   "text": "iPodin varmuuskopiota ei voitu kopioida sovelluksen omaan kansioon, joten se jäi raportissa mainittuun paikkaan. Kopioi raportti issueta varten."
  },
  "fda_refused": {
   "head": "macOS estää yhä iPodin levyn",
   "text": "Täysi levyn käyttöoikeus on päällä, eikä macOS silti päästänyt RockWheeliä iPodin levylle. Kopioi raportti issueta varten. Mitään ei muutettu."
  },
  "prepare_failed": {
   "head": "iPodia ei voitu valmistella",
   "text": "iPodissa ei muutettu mitään. Lisätiedot kertovat syyn; paina Jatka yrittääksesi uudelleen ja kopioi raportti, jos sama toistuu."
  },
  "check_unknown": {
   "head": "iPodin levyä ei voitu lukea",
   "text": "Liitä iPod uudelleen ja paina Jatka. Mitään ei muutettu."
  },
  "check_failed": {
   "head": "iPodia ei voitu tarkistaa",
   "text": "Liitä iPod uudelleen ja paina Jatka. Mitään ei muutettu."
  },
  "ipod_changed": {
   "head": "iPod vaihtui",
   "text": "Liitä vain se iPod, jolla aloitit, ja yritä sitten uudelleen."
  },
  "write": {
   "head": "Kopiointi keskeytyi",
   "text": "Liitä iPod uudelleen ja paina Jatka: päivitys viedään loppuun tästä kohdasta. Siihen asti iPod käynnistää edellisen versionsa."
  },
  "full": {
   "head": "iPod on täynnä",
   "text": "Vapauta tilaa ja paina Jatka. Siihen asti iPod käynnistää edellisen versionsa."
  },
  "read": {
   "head": "Kopiota ei voitu lukea takaisin",
   "text": "Liitä iPod uudelleen ja paina Jatka tarkistaaksesi sen uudelleen."
  },
  "remount": {
   "head": "Kopiota ei voitu tarkistaa",
   "text": "{by, select, none {Sulje kaikki iPodin Finder-ikkunat ja paina Jatka.} other {{by} käyttää iPodia. Lopeta se ja paina Jatka.}}",
   "lost": "iPodin musiikkitaltio ei liittynyt uudelleen sen jälkeen, kun RockWheel irrotti sen tarkistusta varten. Liitä iPod uudelleen ja paina Jatka tarkistaaksesi kopion uudelleen.",
   "otherDisk": "iPodin taltio palasi levylle, jonka RockWheel ei voi vahvistaa olevan tämä iPod, joten siltä ei luettu mitään. Liitä vain se iPod, jolla aloitit, ja paina Jatka.",
   "busy": "iPodin taltio pysyi käytössä, joten sitä ei voitu irrottaa tarkistusta varten, eikä macOS kertonut, mikä sitä käytti. Lopeta kaikki apit, jotka saattavat käyttää iPodia, ja paina Jatka."
  },
  "mismatch": {
   "head": "Kopio ei täsmännyt kahdesti",
   "text": "Tiedosto lukeutui eri tavalla myös uudelleenkirjoituksen jälkeen. iPodin levyssä voi olla vika: kopioi raportti issueta varten ja paina sitten Jatka yrittääksesi vielä kerran."
  },
  "generic": {
   "head": "Jokin meni pieleen",
   "text": "Kopioi raportti issueta varten."
  },
  "afterErase": "iPod on tyhjennetty ja nyt Windows-muodossa; Applen ohjelmisto käynnistyy siinä yhä. Asenna RockWheel valitsemalla Jatka. Kun se on asennettu, synkronoi iPod Finderin kanssa saadaksesi musiikkisi takaisin.",
  "erasedNote": "iPod on jo tyhjennetty ja Windows-muodossa: kun RockWheel on asennettu, synkronoi se Finderin kanssa saadaksesi musiikkisi takaisin.",
  "nothingChanged": "Mitään ei muutettu.",
  "cancelledHead": "Salasanaikkuna kumottiin",
  "classic_erase_failed": {
   "head": "iPodia ei voitu tyhjentää",
   "text": "Sen uusi muoto ei onnistunut: iPod on ennallaan, musiikkeineen. Liitä se uudelleen ja yritä uudelleen."
  },
  "classic_unfinished": {
   "head": "iPodin muutos Windows-muotoon ei valmistunut",
   "text": "iPod on tyhjennetty. Liitä se uudelleen Applen levytilassa ja avaa RockWheel: se alustaa iPodin vielä kerran. Älä alusta sitä Windowsissa."
  },
  "classic_damaged": {
   "head": "iPodin levyä ei voitu palauttaa ennalleen",
   "text": "iPod on tyhjennetty. Palauta se Finderissa tai iTunesissa: se alustaa sen uudelleen, ja synkronointi tuo musiikkisi takaisin. Kopioi raportti issueta varten."
  },
  "classic_not_seen": {
   "head": "Tietokone ei ole nähnyt iPodin uutta muotoa",
   "text": "iPod on tyhjennetty ja alustettu Windowsille. Irrota se, liitä se uudelleen Applen levytilassa ja avaa RockWheel: se asentaa sieltä."
  },
  "remove_failed": {
   "head": "RockWheeliä ei voitu poistaa",
   "text": "Mitään ei muutettu. Tiedoissa kerrotaan miksi."
  },
  "remove_damaged": {
   "head": "iPodin laiteohjelmisto-osio voi olla vioittunut",
   "text": "Kirjoitettu ei lukeutunut takaisin samana, eikä vanhaa sisältöä voitu palauttaa. Palauta iPod Finderissa tai iTunesissa: se tyhjentää sen, ja synkronointi tuo musiikkisi takaisin. Kopioi raportti issueta varten."
  },
  "remove_nothing": {
   "head": "Tässä iPodissa ei ole RockWheelin käynnistyslatainta",
   "text": "Se käynnistää jo Applen ohjelmiston. Mitään ei muutettu."
  }
 },
 "stopped": {
  "head": "Pysäytetty",
  "text": "Päivitys on kesken. Siihen asti iPod käynnistää edellisen versionsa. Sovellus tarjoutuu viemään sen loppuun ensi kerralla.",
  "textEarly": "iPodissa ei muutettu mitään."
 },
 "copyReport": "Kopioi raportti",
 "copied": "Kopioitu",
 "continueButton": "Jatka",
 "finishButton": "Viimeistele päivitys",
 "back": "Takaisin",
 "details": "Lisätiedot",
 "fda": {
  "head": "Salli RockWheelin käyttää iPodin levyä",
  "text": "macOS ei antanut RockWheelin lukea tai valmistella iPodin levyä edes salasanallasi. Se tarvitsee kerran täyden levyn käyttöoikeuden:",
  "steps": [
   "Avaa Järjestelmäasetukset › Tietosuoja ja suojaus › Täysi levyn käyttöoikeus.",
   "Laita RockWheel päälle. Jos se ei ole luettelossa, lisää se +-painikkeella: se on Ohjelmat-kansiossa.",
   "Jos macOS pyytää lopettamaan RockWheelin, anna sen tehdä niin ja avaa se uudelleen.",
   "Paina Yritä uudelleen."
  ],
  "open": "Avaa Tietosuoja ja suojaus",
  "again": "Yritä uudelleen",
  "note": "RockWheel käyttää oikeutta vain iPodin levyyn. Voit poistaa sen jälkeenpäin."
 },
 "options": {
  "head": "Valinnat",
  "games": {
   "title": "Lisäpelit",
   "text": "Kahdeksan Rockboxin peliä kohdassa Lisätoiminnot › Pelit, ajan tasalla jokaisen päivityksen myötä.",
   "always": "{games} ovat aina mukana.",
   "pendingOn": "Lisäpelit lisätään, kun asennat tai päivität.",
   "pendingOff": "Lisäpelit poistetaan, kun asennat tai päivität.",
   "pendingAdd": "{n, plural, one {{games} lisätään, kun asennat tai päivität.} other {{games} lisätään, kun asennat tai päivität.}}",
   "pendingDrop": "{n, plural, one {{games} poistetaan, kun asennat tai päivität.} other {{games} poistetaan, kun asennat tai päivität.}}",
   "noIpod": "Liitä iPod valitaksesi.",
   "noGames": "Uusimmassa versiossa ei ole lisäpelejä tälle iPodille.",
   "names": {
    "2048": "2048",
    "bubbles": "Kuplat",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Tiili",
    "solitaire": "Pasianssi",
    "jewels": "Jalokivet",
    "minesweeper": "Miinaharava",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Soittolistakansiot",
   "text": {
    "mac": "Finder ei synkronoi soittolistakansioita tähän iPodiin. Siirrä ne Musiikista, niin ne näkyvät seuraavan synkronoinnin jälkeen.",
    "windows": "iTunes ei synkronoi soittolistakansioita tähän iPodiin. Siirrä ne iTunesista, niin ne näkyvät seuraavan synkronoinnin jälkeen."
   },
   "more": {
    "mac": "Kun muutat kansioitasi, siirrä ne uudelleen. iPodiin menevät vain kansioiden nimet ja se, mitkä soittolistat niissä ovat.",
    "windows": "Kun muutat kansioitasi, siirrä ne uudelleen. iPodiin menevät vain kansioiden nimet ja se, mitkä soittolistat niissä ovat."
   },
   "hint": {
    "mac": "macOS kysyy kerran, saako RockWheel lukea soittolistasi Musiikissa.",
    "windows": "Tähän tarvitaan iTunes Applen verkkosivustolta: Microsoft Storen versiota ei voi lukea."
   },
   "go": {
    "mac": "Siirrä Musiikista",
    "windows": "Siirrä iTunesista"
   },
   "reading": {
    "mac": "Luetaan soittolistojasi Musiikissa…",
    "windows": "Luetaan soittolistojasi iTunesissa…"
   },
   "done": "{folders, plural, one {# kansio, jossa on {playlists, plural, one {# soittolista} other {# soittolistaa}}, siirrettiin iPodiin. Se näkyy seuraavan synkronoinnin jälkeen.} other {# kansiota, joissa on {playlists, plural, one {# soittolista} other {# soittolistaa}}, siirrettiin iPodiin. Ne näkyvät seuraavan synkronoinnin jälkeen.}}",
   "none": {
    "mac": "Musiikissa ei ole soittolistakansioita, joten mitään ei kirjoitettu: iPodiin jäävät sen omat kansiot. Jos Musiikki avautui juuri, odota kirjaston latautumista ja yritä uudelleen.",
    "windows": "iTunesissa ei ole soittolistakansioita, joten mitään ei kirjoitettu: iPodiin jäävät sen omat kansiot. Jos iTunes avautui juuri, odota kirjaston latautumista ja yritä uudelleen."
   },
   "needsRockWheel": "Asenna ensin RockWheel, koska kansiot tallennetaan sen omaan kansioon iPodissa.",
   "openAutomation": "Avaa Tietosuoja ja suojaus",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel ei saa lukea Musiikkia. Laita kohdassa Järjestelmäasetukset › Tietosuoja ja suojaus › Automaatio Musiikki päälle RockWheelin alla ja yritä uudelleen. Mitään ei kirjoitettu.",
     "windows": "iTunes kieltäytyi. Mitään ei kirjoitettu."
    },
    "no_answer": {
     "mac": "Musiikki ei vastannut. Avaa Musiikki, sulje sen näyttämät ikkunat ja yritä uudelleen. Mitään ei kirjoitettu.",
     "windows": "iTunes ei vastannut. Avaa iTunes, sulje sen näyttämät ikkunat ja yritä uudelleen. Mitään ei kirjoitettu."
    },
    "no_itunes": "iTunesiin ei saatu yhteyttä. Asenna iTunes Applen verkkosivustolta (Microsoft Storen versiota ei voi lukea), avaa se kerran ja yritä uudelleen. Mitään ei kirjoitettu.",
    "unreadable": {
     "mac": "Musiikin vastausta ei voitu lukea. Mitään ei kirjoitettu.",
     "windows": "iTunesin vastausta ei voitu lukea. Mitään ei kirjoitettu."
    },
    "failed": {
     "mac": "Soittolistojen lukeminen Musiikista epäonnistui. Mitään ei kirjoitettu.",
     "windows": "Soittolistojen lukeminen iTunesista epäonnistui. Mitään ei kirjoitettu."
    },
    "no_rockwheel": "Asenna ensin RockWheel: kansiot tallennetaan sen omaan kansioon iPodissa. Mitään ei kirjoitettu.",
    "no_ipod": "Liitä iPod ja yritä uudelleen. Mitään ei kirjoitettu.",
    "more_than_one": "Useampi kuin yksi iPod on liitettynä. Jätä vain yksi ja yritä uudelleen. Mitään ei kirjoitettu.",
    "mac_formatted": "Tämä iPod tarvitsee ensin Windows-muodon (FAT32). Mitään ei kirjoitettu.",
    "no_volume": "iPodin musiikkitaltio puuttuu. Odota hetki ja yritä uudelleen. Mitään ei kirjoitettu.",
    "ipod_changed": "iPod vaihtui soittolistojen lukemisen aikana. Liitä se uudelleen ja yritä uudelleen. Mitään ei kirjoitettu.",
    "write": "Kansioita ei voitu kirjoittaa iPodiin. Liitä se uudelleen ja siirrä ne uudelleen.",
    "generic": "Jokin meni pieleen. Mitään ei kirjoitettu."
   }
  },
  "covers": {
   "title": "Kannet",
   "line": {
    "awaitingSync": "Kansia ei ole vielä synkronoitu. Synkronoi iPodisi.",
    "waiting": "{n, plural, one {# kansi ei ole vielä synkronoitu. Synkronoi uudelleen.} other {# kantta ei ole vielä synkronoitu. Synkronoi uudelleen.}}",
    "cantShow": "{n, plural, one {# kantta ei voi näyttää iPodissa. Osoita alla olevaa painiketta, niin siitä tehdään kopio, jonka iPod pystyy näyttämään.} other {# kantta ei voi näyttää iPodissa. Osoita alla olevaa painiketta, niin niistä tehdään kopiot, jotka iPod pystyy näyttämään.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# kappaleella ei ole kantta Musiikissa. Lisää se Musiikissa ja synkronoi sitten.} other {# kappaleella ei ole kantta Musiikissa. Lisää se Musiikissa ja synkronoi sitten.}}",
     "windows": "{n, plural, one {# kappaleella ei ole kantta iTunesissa. Lisää se iTunesissa ja synkronoi sitten.} other {# kappaleella ei ole kantta iTunesissa. Lisää se iTunesissa ja synkronoi sitten.}}",
     "linux": "{n, plural, one {# kappaleella ei ole kantta sovelluksessa, jolla synkronoit. Lisää se siellä ja synkronoi sitten.} other {# kappaleella ei ole kantta sovelluksessa, jolla synkronoit. Lisää se siellä ja synkronoi sitten.}}"
    },
    "blurry": "Jotkin kannet näyttävät päävalikossa sumeilta. Valitse iPodissa ”Luo synkronoidut kannet uudelleen” ja synkronoi sitten.",
    "allFine": "Kaikki kannet ovat iPodissa."
   },
   "go": "Tee kannet käsin lisätyille kappaleille",
   "goCount": "{n, plural, one {Tee kannet # käsin lisätylle kappaleelle} other {Tee kannet # käsin lisätylle kappaleelle}}",
   "synced": "Synkronoidut kappaleet saavat kantensa tietokoneeltasi.",
   "allSynced": "Kaikki tämän iPodin kappaleet on synkronoitu. Niiden kannet tulevat tietokoneeltasi."
  },
  "extcovers": {
   "hint": "Kuvat tulevat itse kappaleista tai niiden vieressä olevista tiedostoista cover.jpg ja folder.jpg.",
   "stop": "Pysäytä",
   "stopping": "Pysäytetään…",
   "reading": "Luetaan iPodin kappaleita…",
   "readingCount": "Luetaan iPodin kappaleita… {done}/{total}",
   "making": "Tehdään kansia… {done}/{total}",
   "writing": "Kirjoitetaan kansia iPodiin…",
   "done": "{n, plural, one {# kansi siirtyi iPodiin.} other {# kantta siirtyi iPodiin.}}",
   "leftOut": "{n, plural, one {# ei mahtunut. iPod tekee sen itse, jos pystyy.} other {# ei mahtunut. iPod tekee itse ne, jotka pystyy.}}",
   "clashing": "{n, plural, one {# kuva jäi iPodin tehtäväksi: se alkaa ja loppuu kuin toinen, ja iPod sekoittaisi ne.} other {# kuvaa jäi iPodin tehtäväksi: kukin alkaa ja loppuu kuin jokin toinen, ja iPod sekoittaisi ne.}}",
   "undecodable": "{n, plural, one {# kuvaa ei voitu lukea.} other {# kuvaa ei voitu lukea.}}",
   "eject": "Poista se, niin kannet näkyvät, kun iPod on päivittänyt kirjastonsa.",
   "noPictures": "Yhdessäkään käsin lisätyssä kappaleessa ei ole kuvaa, ei kappaleessa eikä sen vieressä.",
   "allKnown": "iPodissa on jo kaikkien käsin lisättyjen kappaleiden kannet.",
   "knownRest": "Muut iPodissa on jo.",
   "unreadable": "Näiden kappaleiden kuvia ei voitu lukea. Mitään ei kirjoitettu.",
   "noRoom": "iPodissa ei ole tilaa kansille. Vapauta tilaa ja yritä uudelleen. Mitään ei kirjoitettu.",
   "stopped": "Pysäytetty. Mitään ei kirjoitettu.",
   "needsRockWheel": "Asenna ensin RockWheel, koska kannet tallennetaan sen omaan kansioon iPodissa.",
   "errors": {
    "older": "Päivitä ensin RockWheel: tämän iPodin versio ei ota kansia tietokoneelta. Mitään ei kirjoitettu.",
    "read": "iPodin kappaleita ei voitu lukea. Liitä se uudelleen ja yritä uudelleen. Mitään ei kirjoitettu.",
    "not_allowed": "macOS ei anna RockWheelin lukea iPodia: salli se kohdassa Järjestelmäasetukset › Tietosuoja ja suojaus › Tiedostot ja kansiot › RockWheel › Irrotettavat taltiot. Mitään ei kirjoitettu.",
    "not_allowed_old": "macOS ei anna RockWheelin lukea iPodia: salli se kohdassa Järjestelmäasetukset › Suojaus ja yksityisyys › Yksityisyys › Tiedostot ja kansiot › RockWheel › Irrotettavat taltiot. Mitään ei kirjoitettu.",
    "write": "Kansia ei voitu kirjoittaa iPodiin. Liitä se uudelleen ja yritä uudelleen."
   }
  },
  "damaged": {
   "title": "Vioittuneet tiedostot",
   "none": "iPod ei ole huomannut vioittuneita tiedostoja.",
   "songs": "{n, plural, one {# kappale on vioittunut.} other {# kappaletta on vioittunut.}}",
   "albums": "{n, plural, one {# albumin kannet ovat vioittuneet.} other {# albumin kannet ovat vioittuneet.}}",
   "both": "{songs, plural, one {# kappale} other {# kappaletta}} ja {albums, plural, one {# albumin kannet} other {# albumin kannet}} ovat vioittuneet.",
   "pictures": "{n, plural, one {iPod ei pysty lukemaan # kuvaa.} other {iPod ei pysty lukemaan # kuvaa.}}",
   "review": "Tarkastele…",
   "under": {
    "mac": "RockWheel löytää vioittuneet tiedostot lokeista, jotka iPod kirjoittaa aina, kun liität sen. Luettelo pysyy tällä Macilla.",
    "windows": "RockWheel löytää vioittuneet tiedostot lokeista, jotka iPod kirjoittaa aina, kun liität sen. Luettelo pysyy tällä PC:llä.",
    "linux": "RockWheel löytää vioittuneet tiedostot lokeista, jotka iPod kirjoittaa aina, kun liität sen. Luettelo pysyy tällä tietokoneella."
   }
  },
  "language": {
   "title": "Kieli",
   "automatic": "Automaattinen: {language}"
  }
 },
 "logs": {
  "head": "Lähetä iPodin lokit",
  "sub": "RockWheel kokoaa nämä iPodin tiedostot yhdeksi zipiksi Lataukset-kansioon. Zipin lähetät itse, sähköpostilla tai GitHubissa.",
  "what": {
   "health": "virheet, akku, lepotila ja suorittimen nopeudet",
   "crash": "kaatumiset ja jumiutumiset",
   "accessory": "viestit iPodin ja auton, telakan tai kaukosäätimen välillä",
   "drive": "levyn malli ja ominaisuudet ilman sarjanumeroa",
   "older": "tiedoston {name} aiemmat rivit"
  },
  "tooBig": "yli 1 Mt, jätetään pois",
  "kb": "{n} kt",
  "mb": "{n} Mt",
  "about": "noin {size}",
  "hide": "Jätä pois kappaleiden nimet ja polut",
  "named": "{n, plural, =0 {Millään rivillä ei ole kappaleen, albumin tai tiedoston nimeä.} one {# rivillä on kappaleen, albumin tai tiedoston nimi. Nimen tilalle tulee <song 1>, <album 1> tai vastaava.} other {# rivillä on kappaleiden, albumien tai tiedostojen nimiä. Nimien tilalle tulee <song 1>, <album 1> ja niin edelleen.}}",
  "car": "Myös iPodin ja auton välisten viestien nimet jätetään pois.",
  "githubHides": "GitHubiin lähetettäessä kappaleiden nimet ja polut jätetään aina pois.",
  "note": "Mitä tapahtui? (valinnainen)",
  "notePublic": "GitHubissa muistiinpanosi on julkinen. Siitä tulee issuen otsikko ja teksti.",
  "placeholder": "Esimerkiksi: iPod jumiutui, kun avasin Cover Flow’n.",
  "preview": "Näytä, mitä lähetetään",
  "legend": "Korostetut sanat ovat nimien tilalla. Muu on täsmälleen niin kuin iPod sen kirjoitti.",
  "legendRaw": "Tämä on täsmälleen niin kuin iPod sen kirjoitti.",
  "ways": "Sähköposti menee vain RockWheelin tekijälle. GitHubin issuen ja sen lokit voi lukea kuka tahansa.",
  "cancel": "Kumoa",
  "github": "Avaa issue GitHubissa",
  "email": "Luo sähköposti",
  "done": "Valmis",
  "reading": "Luetaan iPodin lokeja…",
  "busy": "Odota, että RockWheel on valmis iPodin kanssa, ja yritä sitten uudelleen.",
  "readFailed": "Lokeja ei voitu lukea iPodista. Liitä se uudelleen ja yritä sitten uudelleen.",
  "none": "Tässä iPodissa ei ole vielä lokeja.",
  "saveFailed": "Zipiä ei voitu tallentaa Lataukset-kansioon.",
  "saved": "{hidden, select, yes {{zip} on Lataukset-kansiossa ilman kappaleiden nimiä ja polkuja.} other {{zip} on Lataukset-kansiossa, ja lokit ovat siinä täsmälleen niin kuin iPod ne kirjoitti.}}",
  "mail": {
   "head": "Sähköpostisi on valmis",
   "composed": {
    "mac": "Mailissa on uusi viesti RockWheelin tekijälle, ja siinä on zip ja muistiinpanosi. Tarkista viesti ja osoita sitten Mailissa Lähetä.",
    "windows": "Sähköpostiohjelmassasi on uusi viesti RockWheelin tekijälle, ja siinä on zip ja muistiinpanosi. Tarkista viesti ja lähetä se."
   },
   "composedNote": "Sähköpostiohjelmassasi on uusi viesti RockWheelin tekijälle, ja siinä on muistiinpanosi. Tarkista viesti ja lähetä se.",
   "ifMissing": "Jos zip ei ole viestissä, vedä se viestiin Lataukset-kansiosta.",
   "dragIn": "Vedä zip viestiin Lataukset-kansiosta.",
   "anyAccount": "Voit myös lähettää zipin mistä tahansa sähköpostitilistä osoitteeseen {address}.",
   "noApp": "Sähköpostiohjelma ei avautunut. Lähetä zip mistä tahansa sähköpostitilistä osoitteeseen {address}."
  },
  "issue": {
   "head": "Viimeistele issue GitHubissa",
   "opened": "Selaimessa on auki uusi issue. Muistiinpanosi, iPodin malli ja molemmat versiot on jo täytetty.",
   "noBrowser": "Selain ei avautunut. Luo issue osoitteessa {address} ja vedä zip sen tekstiin.",
   "steps": [
    "Kirjaudu GitHubiin, jos se pyytää.",
    "Vedä zip Lataukset-kansiosta issuen tekstiin.",
    "Osoita Create."
   ],
   "publicHead": "Issue on julkinen.",
   "public": "Kuka tahansa voi lukea sen ja lokit, joten GitHubiin kappaleiden nimet ja polut jätetään aina pois."
  }
 },
 "report": {
  "head": "Vioittuneet tiedostot iPodissa",
  "sub": "{since, select, none {Kun korjaat tiedoston, se poistuu luettelosta iPodin seuraavan kirjaston päivityksen jälkeen.} other {iPod on löytänyt nämä {since} alkaen. Kun korjaat tiedoston, se poistuu luettelosta iPodin seuraavan kirjaston päivityksen jälkeen.}}",
  "synced": "Synkronoitu",
  "syncedSongs": "{n, plural, one {# synkronoitu kappale} other {# synkronoitua kappaletta}}",
  "how": "{how, select, before {pysähtyi ennen ääntä} after {pysähtyi alettuaan soida} other {sen tageja ei voitu lukea}}",
  "now": "{now, select, gone {poistettu sen jälkeen} other {vaihdettu sen jälkeen}}",
  "picture": "{p, select, folder {kansion kuva} other {kappaleen sisällä oleva kuva}}",
  "frozeFile": "{format}-tiedosto, {size}",
  "songs": "{n, plural, one {# kappale} other {# kappaletta}}",
  "songsNamed": "{n, plural, one {# kappale nimetty} other {# kappaletta nimetty}}",
  "allOf": "{n, plural, one {sen ainoa kappale} other {kaikki sen # kappaletta}}",
  "ofIts": "{n}/{total, plural, one {# kappaleesta} other {# kappaleesta}}",
  "more": {
   "songs": "{n, plural, one {Näytä # kappale lisää} other {Näytä # kappaletta lisää}}",
   "files": "{n, plural, one {Näytä # tiedosto lisää} other {Näytä # tiedostoa lisää}}",
   "albums": "{n, plural, one {Näytä # albumi lisää} other {Näytä # albumia lisää}}",
   "pictures": "{n, plural, one {Näytä # kuva lisää} other {Näytä # kuvaa lisää}}"
  },
  "named": {
   "plays": "{n, plural, one {iPod nimeää vain muutaman kappaleen kerrallaan, joten # epäonnistuneella toistolla lisää ei ole nimeä.} other {iPod nimeää vain muutaman kappaleen kerrallaan, joten # epäonnistuneella toistolla lisää ei ole nimeä.}}",
   "albums": "{total, plural, one {iPod nimesi {n}/# albumista. Yksi uudelleenluonti korjaa sen.} other {iPod nimesi ensimmäiset {n} albumia #:stä. Yksi uudelleenluonti korjaa ne kaikki.}}",
   "some": "{total, plural, one {iPod nimesi {n}/#. Se nimeää vain muutaman kerrallaan. Korjaa nämä ja poista iPod. Kun se on päivittänyt kirjastonsa, liitä se uudelleen nähdäksesi seuraavat.} other {iPod nimesi {n}/#. Se nimeää vain muutaman kerrallaan. Korjaa nämä ja poista iPod. Kun se on päivittänyt kirjastonsa, liitä se uudelleen nähdäksesi seuraavat.}}",
   "list": "{total, plural, one {iPodin luettelo nimeää {n}/#. Kun olet korjannut nämä, seuraava kirjaston päivitys luettelee loput.} other {iPodin luettelo nimeää {n}/#. Kun olet korjannut nämä, seuraava kirjaston päivitys luettelee loput.}}"
  },
  "groups": {
   "left_out": {
    "title": "Kirjaston ulkopuolelle jätetyt kappaleet",
    "text": "{n, plural, one {iPod ei pysty lukemaan sen tageja, joten se ei näytä kappaletta Musiikissa. Se kopioitiin iPodiin ilman synkronointia.} other {iPod ei pysty lukemaan niiden tageja, joten se ei näytä niitä Musiikissa. Ne kopioitiin iPodiin ilman synkronointia.}}",
    "advice": "Laita tilalle ehjä kopio tai poista tiedosto. iPod lukee sen uudelleen seuraavassa kirjaston päivityksessä."
   },
   "not_played": {
    "title": "Kappaleet, jotka eivät soineet",
    "text": "{n, plural, one {iPod ei pystynyt toistamaan sitä tiedoston virheen vuoksi.} other {iPod ei pystynyt toistamaan niitä tiedostojen virheiden vuoksi.}}",
    "advice": {
     "mac": "{has, select, synced {Toista kappale Musiikissa tällä Macilla. Jos se ei soi sielläkään, itse kappale on vioittunut, joten vaihda se Musiikissa ja synkronoi. Jos se soi, lähetä iPodin lokit.} sideloaded {Laita tilalle ehjä kopio tai poista tiedosto.} other {Toista synkronoitu kappale Musiikissa tällä Macilla. Jos se ei soi sielläkään, itse kappale on vioittunut, joten vaihda se Musiikissa ja synkronoi. Jos se soi, lähetä iPodin lokit. Vaihda käsin lisätyn tiedoston tilalle ehjä kopio tai poista se.}}",
     "windows": "{has, select, synced {Toista kappale iTunesissa tällä PC:llä. Jos se ei soi sielläkään, itse kappale on vioittunut, joten vaihda se iTunesissa ja synkronoi. Jos se soi, lähetä iPodin lokit.} sideloaded {Laita tilalle ehjä kopio tai poista tiedosto.} other {Toista synkronoitu kappale iTunesissa tällä PC:llä. Jos se ei soi sielläkään, itse kappale on vioittunut, joten vaihda se iTunesissa ja synkronoi. Jos se soi, lähetä iPodin lokit. Vaihda käsin lisätyn tiedoston tilalle ehjä kopio tai poista se.}}",
     "linux": "{has, select, synced {Toista kappale sovelluksessa, jolla synkronoit. Jos se ei soi sielläkään, itse kappale on vioittunut, joten vaihda se siellä ja synkronoi. Jos se soi, lähetä iPodin lokit.} sideloaded {Laita tilalle ehjä kopio tai poista tiedosto.} other {Toista synkronoitu kappale sovelluksessa, jolla synkronoit. Jos se ei soi sielläkään, itse kappale on vioittunut, joten vaihda se siellä ja synkronoi. Jos se soi, lähetä iPodin lokit. Vaihda käsin lisätyn tiedoston tilalle ehjä kopio tai poista se.}}"
    }
   },
   "froze": {
    "title": "Tiedostot, joihin iPod jumiutui",
    "text": "{n, plural, one {iPod jumiutui tai käynnistyi uudelleen lukiessaan tämän tiedoston tageja. Nyt se jättää tiedoston kirjaston ulkopuolelle, kunnes tiedosto muuttuu.} other {iPod jumiutui tai käynnistyi uudelleen lukiessaan näiden tiedostojen tageja. Nyt se jättää ne kirjaston ulkopuolelle, kunnes ne muuttuvat.}}",
    "advice": "Laita tilalle ehjä kopio tai poista tiedosto."
   },
   "noise": {
    "title": "Albumit, joiden synkronoidut kannet ovat vioittuneet",
    "text": "{n, plural, one {Osa tälle albumille iPodiin synkronoiduista kansista on vioittunut. iPod näyttää kannesta toisen ehjän kopion, jos sillä on sellainen, ja muuten ei kantta lainkaan.} other {Osa näille albumeille iPodiin synkronoiduista kansista on vioittunut. iPod näyttää kannesta toisen ehjän kopion, jos sillä on sellainen, ja muuten ei kantta lainkaan.}}",
    "advice": "Valitse iPodissa ”Luo synkronoidut kannet uudelleen” ja synkronoi sitten. Se synkronointi kopioi jokaisen kannen uudelleen ja voi kestää hetken."
   },
   "cant_show": {
    "title": "Kannet, joita iPod ei pysty näyttämään",
    "text": "{n, plural, one {Tämän käsin lisätyn kappaleen kuva on PNG tai progressiivinen JPEG, eikä iPod pysty näyttämään niitä.} other {Näiden käsin lisättyjen kappaleiden kuvat ovat PNG- tai progressiivisia JPEG-kuvia, eikä iPod pysty näyttämään niitä.}}",
    "advice": "RockWheel voi tehdä niistä kopiot, jotka iPod pystyy näyttämään."
   },
   "pictures": {
    "title": "Kuvat, joita iPod ei pysty lukemaan",
    "text": "{n, plural, one {Tämä käsin lisätyn kappaleen kuva on vioittunut tai muodossa, jota iPod ei lue.} other {Nämä käsin lisättyjen kappaleiden kuvat ovat vioittuneita tai muodossa, jota iPod ei lue.}}",
    "advice": "Avaa kuva kuvankäsittelyohjelmassa ja tallenna se uudelleen JPEG-muodossa."
   }
  },
  "unplugged": "{n, plural, one {iPod irrotettiin kerran ilman poistamista sen jälkeen, kun tietokone oli kirjoittanut siihen. Poista se ennen kuin irrotat sen, koska vielä kirjoitettava tiedosto voi vioittua.} other {iPod irrotettiin # kertaa ilman poistamista sen jälkeen, kun tietokone oli kirjoittanut siihen. Poista se ennen kuin irrotat sen, koska vielä kirjoitettava tiedosto voi vioittua.}}",
  "limits": "Tässä luettelossa on vain se, mitä iPod on huomannut. MP3 soi vioittuneen kohdan yli, ja muut vioittuneet kappaleet iPod löytää vasta, kun se toistaa ne."
 },
 "lastfm": {
  "send": "Lähetä kuuntelemani kappaleet Last.fm:ään",
  "text": {
   "mac": "Kun liität iPodin, jossa on RockWheel, sillä soitetut kappaleet menevät Last.fm-tilillesi. Kun tämä on päällä, RockWheel pitää kuvaketta valikkorivillä.",
   "windows": "Kun liität iPodin, jossa on RockWheel, sillä soitetut kappaleet menevät Last.fm-tilillesi. Kun tämä on päällä, RockWheel pitää kuvaketta ilmaisinalueella."
  },
  "signingIn": "Salli RockWheel Last.fm:n sivulla selaimessasi ja palaa sitten tänne.",
  "openPage": "Avaa sivu uudelleen",
  "cancel": "Kumoa",
  "signInFailed": "Kirjautuminen ei onnistunut: {error}",
  "failed": "Lähettäminen ei onnistunut: {error}",
  "loginFailed": "Käynnistystä sisäänkirjautuessa ei voitu muuttaa: {error}",
  "moveFirst": "Siirrä RockWheel ensin Ohjelmat-kansioon: Last.fm-apuri käynnistyy sisäänkirjautuessa siitä, missä RockWheel on.",
  "move": "Siirrä Ohjelmat-kansioon",
  "moveFailed": "RockWheeliä ei voitu siirtää: {error}",
  "moveDenied": "macOS ei antanut RockWheelin muuttaa Ohjelmat-kansion kopiota. Vedä RockWheel sinne itse tai salli se kohdassa Järjestelmäasetukset › Tietosuoja ja suojaus › Apien hallinta ja yritä uudelleen.",
  "moveNotYours": "Ohjelmat-kansion RockWheel-kopio kuuluu toiselle käyttäjälle tai macOS:lle, joten tämä ei voi korvata sitä. Vedä RockWheel sinne itse: Finder kysyy salasanaasi.",
  "logKept": "iPodin lokia ei voitu tyhjentää, joten sen kuuntelut tarkistetaan uudelleen ensi kerralla; mitään ei lähetetä kahdesti.",
  "signedIn": "Kirjautuneena: {name}",
  "signOut": "Kirjaudu ulos Last.fm:stä",
  "atLogin": "Käynnistä sisäänkirjautuessa",
  "notify": "Ilmoita jokaisen lähetyksen jälkeen",
  "notifyOff": "RockWheel Last.fm:n ilmoitukset ovat pois päältä Järjestelmäasetuksissa",
  "notifyOffOld": "RockWheel Last.fm:n ilmoitukset ovat pois päältä Järjestelmäasetuksissa",
  "notifyOpen": "Avaa ilmoitusasetukset",
  "notifyOpenOld": "Avaa ilmoitusasetukset",
  "stopped": "Lähettäminen on pysäytetty: mitään ei lähetetä, ennen kuin käynnistät sen täältä tai kirjaudut uudelleen sisään.",
  "start": "Käynnistä",
  "signInAgain": "Kirjaudu uudelleen",
  "waitingPlays": "{n, plural, one {# kuuntelu odottaa seuraavaa lähetystä.} other {# kuuntelua odottaa seuraavaa lähetystä.}}",
  "tooOld": "{n, plural, one {# kuuntelu oli yli kaksi viikkoa vanha, eikä Last.fm ota sitä vastaan.} other {# kuuntelua oli yli kaksi viikkoa vanhoja, eikä Last.fm ota niitä vastaan.}}",
  "ahead": "{n, plural, one {# kuuntelun aika on yli vuorokauden tämän tietokoneen kellon edellä: iPodin kello oli luultavasti väärässä.} other {# kuuntelun ajat ovat yli vuorokauden tämän tietokoneen kellon edellä: iPodin kello oli luultavasti väärässä.}}",
  "review": "Tarkastele…",
  "aheadSheet": {
   "head": "Tulevaisuuteen päivätyt kuuntelut",
   "text": "Tämän tietokoneen kello näyttää {now} ({zone}). iPod kirjasi nämä kuuntelut yli vuorokautta myöhemmäksi, joten Last.fm ei ottaisi niitä vastaan: ne odottavat iPodin lokissa.",
   "logged": "Kirjattu",
   "song": "Kappale",
   "setAside": "Siirrä syrjään",
   "keep": "Odota edelleen",
   "note": "Syrjään siirrettyjä ei lähetetä, ja niistä jää kopio tälle tietokoneelle. Aseta sitten iPodin kello.",
   "needsIpod": "Liitä iPod siirtääksesi ne syrjään."
  },
  "agent": {
   "waiting": "Odotetaan iPodia",
   "sending": "Lähetetään kuunteluja Last.fm:ään…",
   "sent": "{n, plural, one {Lähetetty # kuuntelu, {when}} other {Lähetetty # kuuntelua, {when}}}",
   "nothing": "Ei mitään uutta lähetettävää, {when}",
   "allSent": "Ei uusia kuunteluja: kaikki on jo lähetetty (tarkistettu {when})",
   "when": "{day, select, today {tänään klo {time}} yesterday {eilen klo {time}} other {{date} klo {time}}}",
   "notSignedIn": "Kirjaudu Last.fm:ään RockWheelissä",
   "signInAgain": "Last.fm pyytää kirjautumaan uudelleen",
   "network": "Last.fm ei vastaa: yritetään myöhemmin uudelleen",
   "dailyLimit": "Last.fm:n päiväraja on täynnä: loput menevät huomenna",
   "noApi": "Tämä versio ei voi lähettää Last.fm:ään",
   "failed": "Lähettäminen ei onnistunut: katso RockWheel",
   "sendNow": "Lähetä nyt",
   "open": "Avaa RockWheel…",
   "atLogin": "Käynnistä sisäänkirjautuessa",
   "quit": "Lopeta",
   "notifySent": "{n, plural, one {Lähetetty # kuuntelu Last.fm:ään} other {Lähetetty # kuuntelua Last.fm:ään}}",
   "notifySignIn": "Last.fm pyytää kirjautumaan uudelleen: avaa RockWheel",
   "notifyAllSent": "Ei uusia kuunteluja: kaikki on jo lähetetty Last.fm:ään",
   "busy": "RockWheel käsittelee iPodia: yritä minuutin päästä uudelleen",
   "noIpod": "RockWheel-iPodia ei ole liitetty",
   "unreadable": "iPodin lokia ei voitu lukea: yritä hetken päästä uudelleen",
   "notAllowed": "macOS ei anna RockWheel Last.fm:n lukea iPodia: salli se kohdassa Järjestelmäasetukset › Tietosuoja ja suojaus › Tiedostot ja kansiot › RockWheel Last.fm › Irrotettavat taltiot",
   "notAllowedOld": "macOS ei anna RockWheel Last.fm:n lukea iPodia: salli se kohdassa Järjestelmäasetukset › Suojaus ja yksityisyys › Yksityisyys › Tiedostot ja kansiot › RockWheel Last.fm › Irrotettavat taltiot"
  }
 },
 "listenbrainz": {
  "send": "Lähetä kuuntelemani kappaleet ListenBrainz:ään",
  "text": {
   "mac": "Kun liität iPodin, jossa on RockWheel, sillä soitetut kappaleet menevät ListenBrainz-tilillesi. Kun tämä on päällä, RockWheel pitää kuvaketta valikkorivillä.",
   "windows": "Kun liität iPodin, jossa on RockWheel, sillä soitetut kappaleet menevät ListenBrainz-tilillesi. Kun tämä on päällä, RockWheel pitää kuvaketta ilmaisinalueella.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Tarkistetaan…",
  "cancel": "Kumoa",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Kirjautuminen ei onnistunut: {error}",
  "failed": "Lähettäminen ei onnistunut: {error}",
  "signedIn": "Kirjautuneena: {name}",
  "signedInAt": "Kirjautuneena: {name} ({by})",
  "signOut": "Kirjaudu ulos ListenBrainz:stä",
  "sendNow": "Lähetä nyt",
  "sending": "Lähetetään kuunteluja ListenBrainz:ään…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "RockWheel-apin versio {version} on julkaistu",
  "button": "Päivitä",
  "downloading": "Ladataan päivitystä… {pct} %",
  "installing": "Asennetaan päivitystä…",
  "failed": "Päivitystä ei asennettu. RockWheel on ennallaan.",
  "busy": "Vie käynnissä oleva loppuun ja paina sitten Päivitä.",
  "moveFirst": "Siirrä RockWheel ensin Ohjelmat-kansioon: siellä, missä se nyt on, se ei voi päivittää itseään."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Sovelluksen versio {version}",
  "line": "{version} · {system}",
  "licence": "Vapaa ohjelmisto: voit jakaa ja muuttaa sitä GNU General Public Licensen version 3 tai myöhemmän ehdoin. Sen lähdekoodi on GPL:n version 2 tai myöhemmän alainen; sovellus on tehty Taurin ikkunakirjastolla, joka on Apache License 2.0:n alainen, joten sovellus kokonaisuutena on version 3 tai myöhemmän alainen.",
  "network": "Avautuessaan se kysyy GitHubilta RockWheelin uusinta versiota ja tämän apin uusinta versiota. Se lataa vain sen version tiedostot ja apin uuden version, kun valitset Päivitä. RockWheel itse ei lähetä mitään sinusta, tästä tietokoneesta tai iPodistasi. Kun valitset ”Lähetä lokit”, se tallentaa iPodin lokit zipiksi Lataukset-kansioon ja avaa sähköpostin tai GitHubin issuen, jossa ovat muistiinpanosi, iPodin malli, iPodin RockWheelin ja tämän apin versiot sekä tämän tietokoneen käyttöjärjestelmä. Lähetät sen itse. Kun ”Lähetä kuuntelemani kappaleet Last.fm:ään” on päällä, iPodilla soitetut kappaleet menevät Last.fm-tilillesi.",
  "close": "Sulje"
 },
 "system": {
  "prompt_check": "RockWheel haluaa lukea iPodisi levyn nähdäkseen, minkä laiteohjelmiston se käynnistää.",
  "prompt_install": "RockWheel haluaa tarkistaa iPodisi levyn ja valmistella sen käynnistämään RockWheelin.",
  "prompt_prepare": "RockWheel haluaa valmistella iPodisi levyn käynnistämään RockWheelin.",
  "prompt_convert": "RockWheel haluaa tyhjentää iPodisi levyn, alustaa sen Windowsille ja valmistella sen käynnistämään RockWheelin.",
  "prompt_admin_read": "RockWheel haluaa lukea iPodisi levyä suoraan.",
  "prompt_admin_prepare": "RockWheel haluaa valmistella iPodisi levyn käynnistämään RockWheelin.",
  "prompt_admin_convert": "RockWheel haluaa tyhjentää iPodisi levyn ja alustaa sen Windowsille.",
  "picker_title": "Valitse RockWheelin versiokansio tai käännöskansio, jossa on rockbox.zip",
  "aside_title": "Nimetäänkö kansio .rockbox uudelleen?",
  "aside_text": "Tämän iPodin kansio .rockbox ei ole RockWheelin. Sen nimeksi tulee .rockbox-old- ja tämän päivän päivämäärä, ja se jää iPodiin. Sen asetukset ja tietokanta eivät siirry RockWheeliin.",
  "aside_rename": "Nimeä uudelleen ja asenna",
  "aside_cancel": "Kumoa",
  "plist_apple_events": "RockWheel lukee soittolistakansiosi Musiikista näyttääkseen ne iPodissasi.",
  "plist_removable_volumes": "RockWheel lukee, mikä sen laiteohjelmiston versio iPodissasi on.",
  "menu_about": "Tietoja: RockWheel",
  "menu_services": "Palvelut",
  "menu_hide": "Kätke RockWheel",
  "menu_hide_others": "Kätke muut",
  "menu_show_all": "Näytä kaikki",
  "menu_quit": "Lopeta RockWheel",
  "menu_file": "Arkisto",
  "menu_close_window": "Sulje ikkuna",
  "menu_edit": "Muokkaa",
  "menu_undo": "Kumoa",
  "menu_redo": "Tee uudelleen",
  "menu_cut": "Leikkaa",
  "menu_copy": "Kopioi",
  "menu_paste": "Sijoita",
  "menu_select_all": "Valitse kaikki",
  "menu_view": "Näytä",
  "menu_fullscreen": "Siirry koko näytön tilaan",
  "menu_window": "Ikkuna",
  "menu_minimize": "Pienennä",
  "menu_zoom": "Zoomaa",
  "menu_help": "Ohjeet",
  "menu_send_logs": "Lähetä iPodin lokit…",
  "prompt_remove": "RockWheel haluaa poistaa käynnistyslataimensa iPodisi levyltä."
 },
 "eject": {
  "button": "Poista iPod",
  "label": "Poista iPod",
  "ejecting": {
   "mac": "Poistetaan…",
   "windows": "Poistetaan turvallisesti…"
  },
  "head": {
   "mac": "iPod on poistettu",
   "windows": "iPod on poistettu turvallisesti"
  },
  "text": "Voit nyt irrottaa sen. RockWheel päivittää kirjastonsa käynnistyessään, kun edistymispalkki näkyy.",
  "textPlain": "Voit nyt irrottaa sen.",
  "busy": {
   "mac": "{pid, select, none {{by} käyttää iPodia, joten sitä ei poistettu. Lopeta se tai odota hetki ja yritä uudelleen.} other {{by} (PID {pid}) käyttää iPodia, joten sitä ei poistettu. Lopeta se tai odota hetki ja yritä uudelleen.}}",
   "windows": "{pid, select, none {{by} käyttää iPodia, joten sitä ei poistettu turvallisesti. Lopeta se tai odota hetki ja yritä uudelleen.} other {{by} (PID {pid}) käyttää iPodia, joten sitä ei poistettu turvallisesti. Lopeta se tai odota hetki ja yritä uudelleen.}}"
  },
  "busyUnknown": {
   "mac": "Jokin käyttää iPodia, joten sitä ei poistettu. Sulje kaikki iPodin ikkunat, odota hetki ja yritä uudelleen.",
   "windows": "Jokin käyttää iPodia, joten sitä ei poistettu turvallisesti. Sulje kaikki iPodin ikkunat, odota hetki ja yritä uudelleen."
  },
  "failed": {
   "mac": "iPodia ei voitu poistaa: {error}",
   "windows": "iPodia ei voitu poistaa turvallisesti: {error}"
  }
 },
 "digitGroup": "1 234 12 345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel tarvitsee Windows-muodon (FAT32). Muutos tyhjentää kaiken iPodista; kun RockWheel on asennettu, synkronointi iTunesin kanssa tuo musiikkisi takaisin.",
  "linux": "RockWheel tarvitsee Windows-muodon (FAT32). Muutos tyhjentää kaiken iPodista; kun RockWheel on asennettu, synkronointi Finderin kanssa Macilla tai iTunesin kanssa PC:llä tuo musiikkisi takaisin."
 },
 "misplacedHead": "Tämän iPodin musiikkitaltio ei ole siellä, missä iPod classic sitä tarvitsee",
 "misplacedText": "RockWheel käynnistyy vain paikasta, johon Apple taltion sijoittaa. Sen alustaminen uudelleen sinne tyhjentää kaiken iPodista.",
 "diskModeHead": "Käynnistä iPod ensin Applen levytilaan",
 "diskModeText": "Sammuta iPod (pidä Play painettuna). Käynnistä se ja pidä heti keskipainiketta ja Play-painiketta painettuina, kunnes levytilan näyttö tulee esiin. Liitä se sitten.",
 "unfinishedHead": "iPodin muutos Windows-muotoon ei valmistunut",
 "unfinishedText": "RockWheel voi tehdä sen uudelleen; se tyhjentää iPodin. Älä alusta sitä Windowsissa.",
 "versionAsk": {
  "head": "RockWheel ei pystynyt lukemaan, mikä Applen ohjelmisto tässä iPodissa on",
  "text": "Avaa iPodissa Asetukset › Tietoja. Versio-rivillä täytyy lukea {needs}.",
  "yes": "Siinä lukee {needs}"
 },
 "bootloaderReplace": "RockWheelin käynnistyslatain korvaa Rockboxin latain: se käynnistyy hiljaa, ja Hold käynnistää Applen ohjelmiston.",
 "bootloaderReplaceLater": "Rockboxin käynnistyslatain, jos iPodissa on sellainen, jää paikalleen, kunnes valitset Asenna käynnistyslatain uudelleen… tiedostojen kopioinnin jälkeen. RockWheelin latain käynnistyy hiljaa, ja Hold käynnistää Applen ohjelmiston.",
 "reinstall": {
  "button": "Asenna käynnistyslatain uudelleen…"
 },
 "remove": {
  "button": "Poista RockWheel…",
  "head": "Poistetaanko RockWheel tästä iPodista?",
  "text": {
   "mac": "iPod käynnistää taas Applen ohjelmiston. Musiikkisi jää. Myös RockWheelin kansio jää: poista se Finderissa, jos haluat.",
   "windows": "iPod käynnistää taas Applen ohjelmiston. Musiikkisi jää. Myös RockWheelin kansio jää: poista se Resurssienhallinnassa, jos haluat.",
   "linux": "iPod käynnistää taas Applen ohjelmiston. Musiikkisi jää. Myös RockWheelin kansio jää: poista se tiedostonhallinnassa, jos haluat."
  },
  "go": "Poista",
  "done": "RockWheel on poistettu",
  "doneText": "Tästä lähtien iPod käynnistää Applen ohjelmiston. Musiikkisi on yhä siinä."
 },
 "dfu": {
  "head": "Laita iPod päivitystilaan",
  "why": "RockWheelin käynnistyslatain menee iPodin omaan muistiin Applen ohjelmiston rinnalle.",
  "whyRemove": "RockWheelin käynnistyslatain poistuu iPodin omasta muistista, ja Applen ohjelmisto käynnistyy kuten ennenkin.",
  "steps": [
   "Pidä iPod liitettynä.",
   "Laita Hold-kytkin päälle ja sitten pois.",
   "Pidä Menu- ja keskipainiketta painettuina. Noin 6 sekunnin kuluttua iPod käynnistyy uudelleen.",
   "Pidä painettuna vielä noin 8 sekuntia, kunnes näyttö pysyy mustana. Päästä sitten irti."
  ],
  "waiting": "Odotetaan iPodia päivitystilassa…",
  "release": "Päästä painikkeet irti.",
  "sending": "Lähetetään RockWheelin käynnistyslatainta",
  "sendingRemove": "Poistetaan RockWheelin käynnistyslatainta",
  "listen": "Kuulet lyhyen korkean piippauksen, sitten kaksi piippausta, matalan ja korkean, ja iPod käynnistyy uudelleen.",
  "restarting": "iPod käynnistyy uudelleen",
  "done": "RockWheelin käynnistyslatain on asennettu",
  "linuxAsk": "Järjestelmä kysyy salasanaasi kerran, jotta RockWheel voi käyttää iPodin päivitystilaa, kunnes tämä tietokone käynnistetään uudelleen.",
  "refused": "iPod ei ottanut käynnistyslatainta vastaan, ja se käynnistyy kuten ennenkin. Kuulitko yhden matalan äänen vai kaksi?",
  "oneTone": "Yksi ääni",
  "twoTones": "Kaksi ääntä",
  "refusedOne": "Mitään ei muutettu. Pidä Menu- ja keskipainiketta painettuina, kunnes iPod käynnistyy uudelleen, ja yritä sitten uudelleen.",
  "refusedTwo": "iPodin muistissa ei ole sille tilaa. Lähetä lokit; mitään ei muutettu.",
  "outcomes": {
   "taken_over": {
    "mac": "Macisi otti iPodin ensin. Hetki sen jälkeen, kun iPod siirtyy päivitystilaan, macOS lataa siihen Applen palautuksen, eikä RockWheel voi silloin käyttää sitä. Mitään ei muutettu. Pidä Menu- ja keskipainiketta painettuina, kunnes iPod käynnistyy uudelleen, ja yritä sitten uudelleen.",
    "windows": "PC:si otti iPodin ensin. Hetki sen jälkeen, kun iPod siirtyy päivitystilaan, Windows lataa siihen Applen palautuksen, eikä RockWheel voi silloin käyttää sitä. Mitään ei muutettu. Pidä Menu- ja keskipainiketta painettuina, kunnes iPod käynnistyy uudelleen, ja yritä sitten uudelleen."
   },
   "not_sent": "Käynnistyslatain ei päässyt iPodiin. Mitään ei muutettu. Pidä Menu- ja keskipainiketta painettuina, kunnes iPod käynnistyy uudelleen, ja yritä sitten uudelleen.",
   "damaged": "iPodin käynnistysmuisti voi olla vioittunut. Palauta se Finderissa tai iTunesissa: se tyhjentää sen. Musiikkisi palaa synkronoinnilla.",
   "no_return": "iPod ei ole palannut. Jos sen näytössä näkyy RockWheel, käynnistyslatain on asennettu: valitse siinä Synkronoi tai aseta Asetukset › Yhteydet › USB tilaan Synkronoi.",
   "no_device": "iPod ei ilmestynyt päivitystilaan. Kokeile vaiheita uudelleen.",
   "driver_missing": "Windowsissa ei ole ohjainta iPodin päivitystilalle. Asenna iTunes Applen sivustolta ja yritä sitten uudelleen.",
   "permission": "RockWheel ei saanut käyttää iPodin päivitystilaa.",
   "several_devices": "Useampi kuin yksi laite on päivitystilassa. Jätä vain tämä iPod liitetyksi ja yritä sitten uudelleen.",
   "other_ipod": "Toinen iPod oli liitettynä, joten mitään ei lähetetty. Jätä vain tämä iPod liitetyksi ja yritä sitten uudelleen.",
   "wrong_image": "Näiden tiedostojen käynnistyslatain ei ole sellainen, jonka tämä RockWheel lähettää. Mitään ei muutettu."
  }
 }
});
