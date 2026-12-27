// RockWheel's window in tr: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("tr", {
 "checkButton": "iPod'u Denetle",
 "checking": "Denetleniyor…",
 "fromFolder": "Klasörden Yükle…",
 "footChecks": "Açılırken yeni sürümleri denetler",
 "about": "Hakkında",
 "sendLogs": "Günlükleri Gönder…",
 "showIn": {
  "mac": "Finder'da Göster",
  "windows": "Dosya Gezgini'nde Göster",
  "linux": "Klasörde Göster"
 },
 "download": "{mb} MB indirme",
 "searching": "iPod'unuz aranıyor…",
 "connectHead": "iPod'unuzu bağlayın",
 "connectText": {
  "mac": "Kablosuyla bağlayın. Orijinal yazılımla Finder'da görünmesi gerekir; görünmüyorsa önce Finder'da disk olarak kullanımını açın.",
  "windows": "Kablosuyla bağlayın. Orijinal yazılımla Dosya Gezgini'nde görünmesi gerekir; görünmüyorsa önce iTunes'ta onun için “Disk kullanımını etkinleştir” seçeneğini açın.",
  "linux": "Kablosuyla bağlayın. Orijinal yazılımla dosya yöneticinizde görünmesi gerekir; görünmüyorsa önce bir Mac'te Finder'da veya bir PC'de iTunes'da disk olarak kullanımını açın."
 },
 "moreHead": "Birden fazla iPod bağlı",
 "moreText": "{n, plural, one {# iPod bağlı. Yalnızca yükleme yapacağınız iPod'u bağlı bırakın.} other {# iPod bağlı. Yalnızca yükleme yapacağınız iPod'u bağlı bırakın.}}",
 "macHead": {
  "mac": "Bu iPod Mac için biçimlendirilmiş",
  "windows": "Bu iPod Windows için biçimlendirilmemiş"
 },
 "macText": {
  "mac": "RockWheel'in Windows biçimine (FAT32) ihtiyacı var. Bu değişiklik iPod'daki her şeyi siler; RockWheel yüklendiğinde Finder ile bir eşzamanlama müziğinizi geri getirir.",
  "windows": "RockWheel Windows biçimine (FAT32) gereksinim duyar. iPod'u bu bilgisayardaki iTunes'ta geri yükleyin: böylece FAT32 olur ve silinir. Önce eşzamanlayın, sonra RockWheel'i yükleyin.",
  "linux": "RockWheel, Windows biçimine (FAT32) ihtiyaç duyar ve Linux'ta bu uygulama henüz biçimi değiştiremez. iPod'u bir Windows PC'de iTunes'da geri yükleyin (bu onu FAT32 olarak biçimlendirir ve siler) ya da bir Mac'te RockWheel ile biçimini değiştirin. Ardından RockWheel'i yükleyin."
 },
 "eraseHint": "Sonraki ekranda ERASE yazana kadar hiçbir şey silinmez.",
 "erase": {
  "head": "Bu iPod RockWheel için silinsin mi?",
  "text": "{name, select, none {iPod'u Windows biçimine (FAT32) geçirmek üzerindeki her şeyi siler: müzik, fotoğraflar, podcast'ler ve üzerinde tuttuğunuz tüm dosyalar.} other {“{name}” aygıtını Windows biçimine (FAT32) geçirmek üzerindeki her şeyi siler: müzik, fotoğraflar, podcast'ler ve üzerinde tuttuğunuz tüm dosyalar.}}",
  "steps": {
   "mac": [
    "Önce Finder ile eşzamanlayın: son eşzamanlamadan beri çalınanlar ve puanlar ancak böyle Mac'inize ulaşır.",
    "RockWheel yüklendiğinde yeniden eşzamanlayın: müziğiniz Mac'inizden geri gelir. Yalnızca iPod'da olan fotoğraflar ve dosyalar gelmez."
   ],
   "windows": [
    "Önce iTunes ile eşzamanlayın: son eşzamanlamadan bu yana çalmalar ve puanlar PC'nize yalnızca bu yolla ulaşır.",
    "RockWheel yüklendiğinde yeniden eşzamanlayın: müziğiniz PC'nizden geri gelir. Yalnızca iPod'da olan fotoğraflar ve dosyalar gelmez."
   ],
   "linux": [
    "Önce eşzamanlandığı bilgisayarda Finder veya iTunes ile eşzamanlayın: son eşzamanlamadan bu yana çalmalar ve puanlar o bilgisayara yalnızca bu yolla ulaşır.",
    "RockWheel yüklendiğinde orada yeniden eşzamanlayın: müziğiniz geri gelir. Yalnızca iPod'da olan fotoğraflar ve dosyalar gelmez."
   ]
  },
  "stays": "{model, select, photo {Apple'ın yazılımı iPod photo üzerinde, RockWheel'in yanında kalır.} classic {Apple'ın yazılımı iPod classic üzerinde, RockWheel'in yanında kalır.} other {Apple'ın yazılımı iPod Video üzerinde, RockWheel'in yanında kalır.}}",
  "label": "Onaylamak için ERASE yazın",
  "note": {
   "mac": "macOS, herhangi bir şey silinmeden önce parolanızı sorar. RockWheel bittiğini söyleyene kadar iPod'u bağlı tutun.",
   "windows": "Windows, herhangi bir şey silinmeden önce izin ister. RockWheel bittiğini söyleyene kadar iPod'u bağlı tutun.",
   "linux": "Sistem, herhangi bir şey silinmeden önce parolanızı sorar. RockWheel bittiğini söyleyene kadar iPod'u bağlı tutun."
  },
  "cancel": "Vazgeç",
  "button": "Sil ve Yükle"
 },
 "noVolumeHead": "iPod'un müzik birimi yok",
 "noVolumeText": {
  "mac": "Mac iPod'u görüyor ama müzik birimini bağlamadı. Biraz bekleyin ya da çıkarıp yeniden bağlayın. Yine de görünmezse, örneğin yarım kalan bir silmeden sonra, iPod'u Finder'da geri yükleyin: seçip iPod'u Geri Yükle'yi tıklayın.",
  "windows": "Windows iPod'u görüyor ama ona sürücü harfi vermedi. Mac için biçimlendirilmiş olabilir: “iPod'u Denetle” gösterir.",
  "linux": "Linux iPod'u görüyor ama müzik birimini bağlamadı. iPod'u dosya yöneticinizde açın ya da çıkarıp yeniden bağlayın."
 },
 "cantReadText": {
  "mac": "RockWheel'in iPod'u okumasına izin verilmedi. Sistem Ayarları › Gizlilik ve Güvenlik › Dosyalar ve Klasörler › Çıkarılabilir Birimler'de izin verin.",
  "windows": "RockWheel iPod'un sürücüsünü okuyamadı.",
  "linux": "RockWheel iPod'un sürücüsünü okuyamadı."
 },
 "classicRemountText": {
  "mac": "iPod'un müzik birimi, RockWheel'in kullanamayacağı şekilde bağlanmış. Başladığınızda RockWheel onu yeniden bağlar.",
  "windows": "iPod'un müzik birimi, RockWheel'in kullanamayacağı şekilde bağlanmış. Başladığınızda RockWheel onu yeniden bağlar.",
  "linux": "iPod'un müzik birimi, RockWheel'in kullanamayacağı şekilde bağlanmış. Başladığınızda RockWheel onu yeniden bağlar; Linux parolanızı isteyebilir."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} boş}}",
 "gb": "{n} GB",
 "noDevice": "iPod yok",
 "onYourIpod": "iPod'unuzda",
 "latest": "En yeni",
 "available": "Kullanılabilir",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Yalnızca orijinal yazılım",
 "kindDev": "Geliştirme sürümü",
 "kindUnfinished": "Güncelleme tamamlanmadı",
 "kindOther": "Başka bir çalar için yazılım ({target})",
 "noRockWheel": "Yok",
 "versionUnknown": "Bilinmiyor",
 "latestUnknown": "—",
 "latestOffline": "Denetlenemedi",
 "latestChecking": "Denetleniyor…",
 "noRelease": {
  "offline": "Bu bilgisayar çevrimdışı, bu yüzden RockWheel indirilemiyor. İnternet bağlantısını denetleyin ve yeniden deneyin.",
  "unreachable": "GitHub'a ulaşılamadı, bu yüzden RockWheel indirilemiyor. İnternet bağlantısını denetleyin ve yeniden deneyin.",
  "answered": "GitHub bir hatayla yanıt verdi (HTTP {status}), bu yüzden RockWheel indirilemiyor. Daha sonra yeniden deneyin."
 },
 "offers": {
  "install": "RockWheel {to} yüklenebilir. Müzikleriniz iPod'da kalır, orijinal yazılım da kalır.",
  "rockbox": "Rockbox. Ayarları .rockbox-old adlı bir klasörde saklanır.",
  "update": "{from} → {to} güncellemesi var. Ayarlarınız, arşiviniz ve çalma sayılarınız olduğu gibi kalır.",
  "up_to_date": "iPod'da en yeni sürüm olan {version} var.",
  "newer": "{version}, en yeni sürüm olan {latest} sürümünden daha yeni.",
  "development_build": "Bir geliştirme sürümü: kendiliğinden ona hiçbir sürüm önerilmez.",
  "unknown_version": "RockWheel, ancak sürümü okunamıyor.",
  "no_release": "",
  "not_supported": "Bu iPod desteklenmiyor: RockWheel, iPod Video'da (5. ve 5,5. nesil) ve iPod photo'da çalışır.",
  "no_build": "En yeni sürümde ({version}) bu iPod için RockWheel yok.",
  "finish": "{to} güncellemesi tamamlanmadı. Tamamlanana kadar iPod önceki sürümünü başlatır."
 },
 "go": {
  "install": "RockWheel {to} Yükle",
  "update": "{to} Sürümüne Güncelle",
  "reinstall": "{version} Sürümünü Yeniden Yükle",
  "finish": "{to} Güncellemesini Bitir",
  "erase": "Sil ve RockWheel'i Yükle…",
  "remount": "Yeniden Bağla ve Devam Et"
 },
 "passwordNote": {
  "mac": "macOS, iPod'un diskini okumak için parolanızı ister. “iPod'u Denetle” hiçbir şey yazmaz.",
  "windows": "Windows, iPod'un diskini okumak için izninizi ister. “iPod'u Denetle” hiçbir şey yazmaz.",
  "linux": "Sistem, iPod'un diskini açmak için parolanızı ister. “iPod'u Denetle” hiçbir şey yazmaz."
 },
 "goNote": {
  "mac": "macOS, iPod'un diskini denetlemek için parolanızı bir kez ister.",
  "windows": "Windows, iPod'un diskini denetlemek için izninizi bir kez ister.",
  "linux": "Sistem, iPod'un diskini açmak için parolanızı ister."
 },
 "cancelledNote": {
  "mac": "İptal edildi. Hiçbir şey değişmedi.",
  "windows": "İptal edildi. Hiçbir şey değişmedi.",
  "linux": "İptal edildi. Hiçbir şey değişmedi. Bu hesaba henüz parola belirlemediyseniz (yeni bir Steam Deck'te olduğu gibi), Konsole'u açıp passwd yazın."
 },
 "resultHead": "Denetim sonuçları",
 "resultRaw": "Tam rapor",
 "cancelled": {
  "mac": "Denetim iptal edildi. Hiçbir şey okunmadı.",
  "windows": "Denetim iptal edildi. Hiçbir şey okunmadı.",
  "linux": "Denetim iptal edildi. Hiçbir şey okunmadı. Bu hesaba henüz parola belirlemediyseniz (yeni bir Steam Deck'te olduğu gibi), Konsole'u açıp passwd yazın."
 },
 "failed": "Denetim başarısız oldu: {error}",
 "rows": {
  "model": "Model",
  "format": "Biçim",
  "bootloader": "Önyükleyici",
  "partition": "Yazılım bölümü",
  "sector": "Kesim boyutu",
  "osos": "Ana yazılım görüntüsü",
  "next": "Sonraki görüntü",
  "gap": "Önyükleyiciden sonraki alan",
  "maxBoot": "Yerine sığan en büyük önyükleyici",
  "method": "Okuma yolu",
  "patcherError": "ipodpatcher",
  "directError": "Doğrudan okuma",
  "refused": "Reddedildi"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Başka bir iPod (model {number})",
 "formatWin": "Windows (FAT32), “winpod”",
 "formatMac": "Mac (HFS+), “macpod”",
 "bootloaderYes": "{name, select, none {Yüklü, {n, plural, one {# bayt} other {# bayt}}} other {Yüklü, {n, plural, one {# bayt} other {# bayt}} ({name})}}",
 "bootloaderNo": "Yüklü değil",
 "bootloaderUnknown": "Bilinmiyor: disk okunamadı",
 "bytes": "{n, plural, one {# bayt} other {# bayt}}",
 "osos": "{offset} konumunda, {length} uzunluğunda, önyükleyici +{entry} konumunda",
 "methods": {
  "authopen": "macOS'un authopen aracı",
  "direct": "doğrudan okuma",
  "helper": "yardımcı",
  "classic": "iPod'un kendi dosyaları"
 },
 "run": {
  "headUpdate": "{version} sürümüne güncelleniyor",
  "headFinish": "{version} güncellemesi bitiriliyor",
  "headFolder": "Klasörden yükleniyor",
  "sub": "iPod'u bağlı tutun.",
  "files": {
   "now": "{version} indiriliyor",
   "nowFolder": "Dosyalar denetleniyor",
   "done": "İndirildi ve denetlendi",
   "doneFolder": "Dosyalar denetlendi"
  },
  "ipod": {
   "now": "iPod denetleniyor",
   "nowNote": {
    "mac": "macOS parolanızı istiyor",
    "windows": "Windows izin istiyor",
    "linux": "Sistem parolanızı istiyor"
   },
   "done": "iPod denetlendi",
   "doneNote": "{model, select, photo {iPod photo, güncellemeye hazır} classic {iPod classic, güncellemeye hazır} other {iPod Video, güncellemeye hazır}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, RockWheel'e hazır} classic {iPod classic, RockWheel'e hazır} other {iPod Video, RockWheel'e hazır}}"
  },
  "erase": {
   "now": "iPod siliniyor ve Windows için biçimlendiriliyor",
   "nowNote": "iPod'u çıkarmayın",
   "done": "Silindi ve Windows için biçimlendirildi",
   "checked": "{model, select, photo {iPod photo, Mac için biçimlendirilmiş} classic {iPod classic, biçimlendirmeye hazır} other {iPod Video, Mac için biçimlendirilmiş}}"
  },
  "prepare": {
   "now": "iPod RockWheel'i başlatmaya hazırlanıyor",
   "nowNote": {
    "mac": "",
    "windows": "Windows yeniden izin istiyor"
   },
   "done": "iPod RockWheel'i başlatmaya hazır",
   "doneNote": "iPod'un kendi yazılımı da kalır"
  },
  "copy": "RockWheel {version} kopyalanıyor",
  "check": "Kopya denetleniyor",
  "eject": {
   "mac": "Çıkarılıyor",
   "windows": "Güvenli şekilde kaldırılıyor"
  },
  "filesOf": "{total, plural, one {# dosyadan {done} tanesi} other {# dosyadan {done} tanesi}}",
  "mbOf": "{total} MB'ın {done} MB'ı",
  "stop": "Durdur",
  "stopping": "Bu dosyadan sonra duracak…"
 },
 "done": {
  "head": "RockWheel {version} iPod'unuzda",
  "ejected": {
   "mac": "iPod çıkarıldı.",
   "windows": "iPod güvenli şekilde kaldırıldı."
  },
  "next": "iPod'un kablosunu çıkarın. Kendiliğinden {version} ile yeniden başlar.",
  "firstSteps": {
   "mac": [
    "iPod'un kablosunu çıkarın. Kendiliğinden yeniden başlamazsa, yeniden başlayana kadar Menu ve orta düğmeyi basılı tutun.",
    "Yeniden bağlayın. Finder'da iPod olarak görünür: müziklerinizi oradan eşzamanlayın. Finder'da Geri Yükle'yi seçmeyin: iPod'u siler ve RockWheel'i kaldırır.",
    "Kablosunu çıkarın. İlerleme çubuğu ilerlerken arşiv yüklenir."
   ],
   "windows": [
    "iPod'un kablosunu çıkarın. Kendiliğinden yeniden başlamazsa, yeniden başlayana kadar Menu ve orta düğmeyi basılı tutun.",
    "Yeniden bağlayın. iTunes'ta iPod olarak görünür: müziklerinizi oradan eşzamanlayın. iTunes'ta Geri Yükle'yi seçmeyin: iPod'u siler ve RockWheel'i kaldırır.",
    "Kablosunu çıkarın. İlerleme çubuğu ilerlerken arşiv yüklenir."
   ],
   "linux": [
    "iPod'un kablosunu çıkarın. Kendiliğinden yeniden başlamazsa, yeniden başlayana kadar Menu ve orta düğmeyi basılı tutun.",
    "Yeniden bağlayın. Müziğinizi bir Mac'te Finder ya da bir PC'de iTunes ile eşzamanlayın veya dosya yöneticinizde şarkıları üzerine kopyalayın: iPod onları arşivine ekler. Geri yüklemeyin: bu iPod'u siler ve RockWheel'i kaldırır.",
    "Kablosunu çıkarın. İlerleme çubuğu ilerlerken arşiv yüklenir."
   ]
  },
  "convertedStep": "Yeniden bağlayın. Finder'da iPod olarak görünür: orada eşzamanlayın, müziğiniz Mac'inizden geri gelir. Finder'da Geri Yükle'yi seçmeyin: iPod'u siler ve RockWheel'i kaldırır.",
  "firstNote": "{model, select, photo {Bunun yerine orijinal yazılımı başlatmak için açılırken Hold anahtarını açın.} classic {Bunun yerine Apple'ın yazılımını başlatmak için açılırken Hold anahtarını açın.} other {Bunun yerine orijinal yazılımı başlatmak için, örneğin video için, açılırken Hold anahtarını açın.}}",
  "rewritten": "{n, plural, one {# dosya iki kez yazıldı: ilk kopya geri okunduğunda aynı değildi.} other {# dosya iki kez yazıldı: ilk kopya geri okunduğunda aynı değildi.}}",
  "gamesMissing": "Bu dosyalarda ek oyunlar yok, bu yüzden oyunlar olduğu gibi bırakıldı.",
  "button": "Bitti",
  "classicNote": {
   "mac": "Finder'da Güncelle'yi veya Geri Yükle'yi seçmeyin: güncelleme RockWheel'in önyükleyicisini kaldırır, geri yükleme iPod'u siler.",
   "windows": "iTunes'da Güncelle'yi veya Geri Yükle'yi seçmeyin: güncelleme RockWheel'in önyükleyicisini kaldırır, geri yükleme iPod'u siler.",
   "linux": "Finder'da veya iTunes'da Güncelle'yi veya Geri Yükle'yi seçmeyin: güncelleme RockWheel'in önyükleyicisini kaldırır, geri yükleme iPod'u siler."
  },
  "bootloaderOffered": "Bu iPod'un önyükleyicisi henüz RockWheel'in kendi önyükleyicisi olmayabilir: “Önyükleyiciyi Yeniden Yükle…” onu iPod'un güncelleme modu üzerinden yükler.",
  "bootloaderIfApple": "iPod'un kablosunu çıkarın. Dosyaları güncellendi. Ardından Apple'ın yazılımını başlatırsa, “Önyükleyiciyi Yeniden Yükle…” RockWheel'in önyükleyicisini yükler.",
  "rockboxBootloaderStays": "iPod'un kablosunu çıkarın. Dosyaları güncellendi ve Rockbox'ın önyükleyicisi, oradaysa, onları başlatır. “Önyükleyiciyi Yeniden Yükle…” onu RockWheel'inkiyle değiştirir; bunun yerine Apple'ın yazılımı başlarsa da onu yükler.",
  "descriptionUnread": {
   "mac": "Finder bu iPod'u 120 GB'lık bir model olarak gösterecek: RockWheel bu kez iPod'un kendini nasıl tanıttığını okuyamadı. Bunu düzeltmek için iPod'u Apple'ın disk modunda yeniden bağlayın ve RockWheel'i çalıştırın.",
   "windows": "iTunes bu iPod'u 120 GB'lık bir model olarak gösterecek: RockWheel bu kez iPod'un kendini nasıl tanıttığını okuyamadı. Bunu düzeltmek için iPod'u Apple'ın disk modunda yeniden bağlayın, RockWheel'i çalıştırın ve Windows sorduğunda izin verin.",
   "linux": "Finder ve iTunes bu iPod'u 120 GB'lık bir model olarak gösterecek: RockWheel bu kez iPod'un kendini nasıl tanıttığını okuyamadı. Bunu düzeltmek için iPod'u Apple'ın disk modunda yeniden bağlayın, RockWheel'i çalıştırın ve sorulduğunda parolanızı girin."
  },
  "descriptionUnsaved": {
   "mac": "Finder bu iPod'u 120 GB'lık bir model olarak gösterecek: RockWheel iPod'un kendini nasıl tanıttığını kaydedemedi.",
   "windows": "iTunes bu iPod'u 120 GB'lık bir model olarak gösterecek: RockWheel iPod'un kendini nasıl tanıttığını kaydedemedi.",
   "linux": "Finder ve iTunes bu iPod'u 120 GB'lık bir model olarak gösterecek: RockWheel iPod'un kendini nasıl tanıttığını kaydedemedi."
  }
 },
 "errors": {
  "no_room": {
   "head": "iPod'un {short_mb} MB daha boş alana ihtiyacı var",
   "text": {
    "mac": "Biraz yer açın (Finder'da birkaç albümü kaldırın) ve yeniden deneyin. iPod'da hiçbir şey değişmedi.",
    "windows": "Biraz yer açın (iTunes'ta birkaç albümü kaldırın) ve yeniden deneyin. iPod'da hiçbir şey değişmedi.",
    "linux": "Biraz yer açın (iPod'dan biraz müzik silin) ve yeniden deneyin. iPod'da hiçbir şey değişmedi."
   }
  },
  "download": {
   "head": "RockWheel indirilemedi",
   "text": "İnternet bağlantısını denetleyin ve Devam'a basın."
  },
  "damaged": {
   "head": "İndirilen dosya bozuk",
   "text": "Sağlama toplamları uyuşmuyor, bu yüzden hiçbir şey kopyalanmadı. Daha sonra yeniden deneyin."
  },
  "unknown_bootloader": {
   "head": "Önyükleyici beklenen değil",
   "text": "Sürümün önyükleyicisi bu uygulamanın tanıdığı biri değil. Hiçbir şey kopyalanmadı."
  },
  "missing": {
   "head": "O klasörde bu iPod için RockWheel yok",
   "text": "Bir RockWheel sürüm klasörü ya da içinde rockbox.zip olan bir derleme klasörü seçin."
  },
  "no_build": {
   "head": "Bu sürümde bu iPod için RockWheel yok",
   "text": "Bu iPod için RockWheel içeren bir klasörden yükleyin ya da onu içeren bir sürümü bekleyin. Hiçbir şey değişmedi."
  },
  "archive": {
   "head": "Dosyalar okunamıyor",
   "text": "Yazılım arşivi bozuk ya da bu iPod için RockWheel değil. Hiçbir şey kopyalanmadı."
  },
  "files": {
   "head": "Dosyalar okunamıyor",
   "text": "Sorunu bildirmek için raporu kopyalayın."
  },
  "no_ipod": {
   "head": "iPod bağlı değil",
   "text": "Bağlayın ve Devam'a basın."
  },
  "no_volume": {
   "head": "iPod'un müzik birimi yok",
   "text": "Biraz bekleyin ya da iPod'u çıkarıp yeniden bağlayın, sonra Devam'a basın."
  },
  "more_than_one": {
   "head": "Birden fazla iPod bağlı",
   "text": "Yalnızca yükleme yapacağınız iPod'u bağlı bırakın."
  },
  "mac_formatted": {
   "head": {
    "mac": "Bu iPod Mac için biçimlendirilmiş",
    "windows": "Bu iPod Windows için biçimlendirilmemiş"
   },
   "text": {
    "mac": "RockWheel'in Windows biçimine (FAT32) ihtiyacı var. Geri dönüp değiştirmek için Sil ve RockWheel'i Yükle…'yi seçin. Hiçbir şey değişmedi.",
    "windows": "RockWheel Windows biçimine (FAT32) gereksinim duyar. iPod'u bu bilgisayardaki iTunes'ta geri yükleyin: böylece FAT32 olur ve silinir. Hiçbir şey değişmedi.",
    "linux": "RockWheel, Windows biçimine (FAT32) ihtiyaç duyar ve Linux'ta bu uygulama henüz biçimi değiştiremez. iPod'u bir Windows PC'de iTunes'da geri yükleyin ya da bir Mac'te RockWheel ile biçimini değiştirin. Hiçbir şey değişmedi."
   }
  },
  "erase_failed": {
   "head": "iPod silinemedi",
   "text": "Yeni biçim yazılamadı: iPod eskisi gibi, Mac için biçimlendirilmiş ve müziğiniz üzerinde. Yeniden bağlayıp tekrar deneyin."
  },
  "erase_half": {
   "head": "iPod yarım silindi",
   "text": "Diskinde artık iki biçimden hiçbiri tam değil. Finder'da geri yükleyin: iPod'u seçip iPod'u Geri Yükle'yi tıklayın; böylece Apple'ın yazılımını ve Mac biçimini yeniden alır. Sonra RockWheel'i yeniden çalıştırın. Finder iPod'u görmüyorsa önce disk kipine alın: yeniden başlayana kadar Menu ve Select'e, sonra Select ve Play'e basılı tutun."
  },
  "format_failed": {
   "head": "iPod biçimlendirilemedi",
   "text": "Silindi ve yeni müzik birimi yazılamadı. Finder'da geri yükleyin: iPod'u seçip iPod'u Geri Yükle'yi tıklayın. Sonra RockWheel'i yeniden çalıştırın."
  },
  "erase_not_seen": {
   "head": "Mac, iPod'un yeni biçimini görmedi",
   "text": "iPod silindi ve Windows için biçimlendirildi; Apple'ın yazılımı üzerinde hâlâ başlıyor. Çıkarıp yeniden bağlayın ve RockWheel'i çalıştırın: yükleme oradan sürer. RockWheel yüklendiğinde müziğinizi geri almak için iPod'u Finder ile eşzamanlayın."
  },
  "convert_refused": {
   "head": "RockWheel bu iPod'un biçimini değiştiremiyor",
   "text": "Diski, RockWheel'in bir iPod Video, photo veya classic için beklediği gibi bölümlenmemiş, bu yüzden hiçbir şey silinmedi. Bir issue için raporu kopyalayın."
  },
  "not_supported": {
   "head": "Bu iPod desteklenmiyor",
   "text": "RockWheel, iPod Video'da (5. ve 5,5. nesil), iPod photo'da ve iPod classic'te çalışır. Hiçbir şey değişmedi."
  },
  "not_supported_layout": {
   "head": "Bu iPod desteklenmiyor",
   "text": {
    "mac": "RockWheel, iPod Video'da (5. ve 5,5. nesil) ve iPod photo'da çalışır; bu iPod'un diski ise onlarınki gibi düzenlenmemiş. Onlardan biriyse Finder'da geri yükleyin (bu onu siler), sonra RockWheel'i yükleyin. Hiçbir şey değişmedi.",
    "windows": "RockWheel, iPod Video'da (5. ve 5,5. nesil) ve iPod photo'da çalışır; bu iPod'un diski ise onlarınki gibi düzenlenmemiş. Onlardan biriyse iTunes'ta ya da Apple Devices'ta geri yükleyin (bu onu siler), sonra RockWheel'i yükleyin. Hiçbir şey değişmedi.",
    "linux": "RockWheel, iPod Video (5. ve 5,5. nesil) ve iPod photo üzerinde çalışır; bu iPod'un diski onlarınki gibi düzenlenmemiş. Bunlardan biriyse bir Mac'te Finder'da veya bir PC'de iTunes'da geri yükleyin (bu onu siler), sonra RockWheel'i yükleyin. Hiçbir şey değişmedi."
   }
  },
  "old_firmware": {
   "head": "Bu iPod'a önce Apple'ın en yeni yazılımı gerekiyor",
   "text": {
    "mac": "Üzerinde Apple'ın {has} yazılımı var, RockWheel ise {needs} istiyor. iPod'u Finder'da seçip Geri Yükle'ye değil Güncelle'ye tıklayın: güncelleme müziğinizi korur. Sonra RockWheel'i yeniden çalıştırın. Hiçbir şey değişmedi.",
    "windows": "Üzerinde Apple'ın {has} yazılımı var, RockWheel ise {needs} istiyor. iPod'u iTunes'da seçip Geri Yükle'ye değil Güncelle'ye tıklayın: güncelleme müziğinizi korur. Sonra RockWheel'i yeniden çalıştırın. Hiçbir şey değişmedi.",
    "linux": "Üzerinde Apple'ın {has} yazılımı var, RockWheel ise {needs} istiyor. iPod'u bir Mac'te Finder'da veya bir PC'de iTunes'da seçip Geri Yükle'ye değil Güncelle'ye tıklayın: güncelleme müziğinizi korur. Sonra RockWheel'i yeniden çalıştırın. Hiçbir şey değişmedi."
   },
   "classicWhy": "RockWheel'i yüklemeden önce güncelleyin: sonradan yapılan bir güncelleme RockWheel'in önyükleyicisini kaldırır."
  },
  "unreadable": {
   "head": "iPod okunamıyor",
   "text": "Yeniden bağlayın ve Devam'a basın."
  },
  "not_allowed": {
   "head": "Parola kabul edilmedi",
   "text": {
    "mac": "iPod'un diskini okumak ve hazırlamak için bir yöneticinin parolası gerekir. Hiçbir şey değişmedi.",
    "windows": "iPod'un diskini okumak ve hazırlamak için bir yöneticinin parolası gerekir. Hiçbir şey değişmedi.",
    "linux": "iPod'un diskini okumak ve hazırlamak için bir yöneticinin parolası gerekir. Hiçbir şey değişmedi. Bu hesaba henüz parola belirlemediyseniz (yeni bir Steam Deck'te olduğu gibi), Konsole'u açıp passwd yazın."
   }
  },
  "no_password": {
   "head": "Sistem parolanızı isteyemedi",
   "text": "iPod'un diskini açmak parolanızı gerektirir. Steam Deck'te önce bir parola belirleyin: Konsole'u açıp passwd yazın. Sonra yeniden deneyin. Hiçbir şey değişmedi."
  },
  "no_udisks": {
   "head": "RockWheel'in udisks2'ye ihtiyacı var",
   "text": "iPod'u udisks2 üzerinden bulup açar; udisks2 bu bilgisayarda çalışmıyor. Sisteminizin udisks2 paketini yükleyin ya da RockWheel'i bir uçbirimde betikle yükleyin."
  },
  "no_bootloader_file": {
   "head": "Bu dosyalar yeni bir iPod'u hazırlayamaz",
   "text": "İlk yükleme için sürümün bu iPod'a ait önyükleyicisi gerekir. Bir sürüm klasörü seçin ya da en yeni sürümü yükleyin. Hiçbir şey değişmedi."
  },
  "prepare_refused": {
   "head": "iPod hazırlanamıyor",
   "text": "Yazılımı beklendiği gibi düzenlenmemiş. Sorunu bildirmek için raporu kopyalayın. Hiçbir şey değişmedi."
  },
  "restore_ipod": {
   "head": "RockWheel bu iPod'un yazılımına yüklenemiyor",
   "text": {
    "mac": "Yazılım bölümü, yükleyicinin güvenle değiştiremeyeceği biçimde düzenlenmiş; bu yüzden hiçbir şey değişmedi. iPod'u Finder'da geri yüklemek onu yeniden düzenler: iPod'u seçip iPod'u Geri Yükle'yi tıklayın. Bu, iPod'u siler ve başka uygulamaların üzerindeki Apple yazılımında yaptığı değişiklikleri kaldırır; ardından müziğinizi yeniden eşzamanlayın. Sonra RockWheel'i yükleyin.",
    "windows": "Yazılım bölümü, yükleyicinin güvenle değiştiremeyeceği biçimde düzenlenmiş; bu yüzden hiçbir şey değişmedi. iPod'u iTunes'ta ya da Apple Devices'ta geri yüklemek onu yeniden düzenler. Bu, iPod'u siler ve başka uygulamaların üzerindeki Apple yazılımında yaptığı değişiklikleri kaldırır; ardından müziğinizi yeniden eşzamanlayın. Sonra RockWheel'i yükleyin.",
    "linux": "Aygıt yazılımı bölümü, yükleyicinin güvenle değiştiremeyeceği biçimde düzenlenmiş; bu yüzden hiçbir şey değişmedi. iPod'u bir Mac'te Finder'da veya bir PC'de iTunes'da geri yüklemek onu yeniden düzenler. Bu iPod'u siler ve başka uygulamaların üzerindeki Apple yazılımında yaptığı değişiklikleri kaldırır; müziğinizi sonra geri koyun. Ardından RockWheel'i yükleyin."
   }
  },
  "cut_short": {
   "head": "Son yükleme yarıda kesildi",
   "text": {
    "mac": "O yüklemenin değiştirdiklerinin bu bilgisayardaki kopyası bozuk ya da yok; bu yüzden RockWheel onu ne bitirebilir ne geri alabilir. iPod'un yazılımı yarı yarıya değişmiş olabilir: iPod'u Finder'da geri yükleyin (iPod'u seçip iPod'u Geri Yükle'yi tıklayın; bu onu siler), sonra RockWheel'i yükleyin.",
    "windows": "O yüklemenin değiştirdiklerinin bu bilgisayardaki kopyası bozuk ya da yok; bu yüzden RockWheel onu ne bitirebilir ne geri alabilir. iPod'un yazılımı yarı yarıya değişmiş olabilir: iPod'u iTunes'ta ya da Apple Devices'ta geri yükleyin (bu onu siler), sonra RockWheel'i yükleyin.",
    "linux": "Bu bilgisayardaki, o yüklemenin değiştirdiklerinin kopyası bozuk ya da yok; bu yüzden RockWheel onu ne tamamlayabilir ne geri alabilir. iPod'un aygıt yazılımı yarı değişmiş olabilir: iPod'u bir Mac'te Finder'da veya bir PC'de iTunes'da geri yükleyin (bu onu siler), sonra RockWheel'i yükleyin."
   }
  },
  "backup": {
   "head": "RockWheel yedek tutamadı",
   "text": "Değiştirdiği şeyin bir kopyasını önce bu bilgisayarda tutar ve bunu yapamadı. Hiçbir şey değişmedi."
  },
  "backup_room": {
   "head": "Bu bilgisayarda yedek için yer yok",
   "text": "RockWheel iPod'u değiştirmeden önce değiştirdiği şeyin bir kopyasını bu bilgisayarda tutar ve bunun için {short_mb} MB boş alan gerekir. Biraz yer açıp Devam'a basın. Hiçbir şey değişmedi."
  },
  "unmount": {
   "head": "iPod kullanımda",
   "text": "{by, select, none {iPod'da açık olan pencereleri kapatın ve Devam'a basın. Hiçbir şey değişmedi.} other {{by} iPod'u kullanıyor. Ondan çıkın ve Devam'a basın. Hiçbir şey değişmedi.}}"
  },
  "rolled_back": {
   "head": "iPod hazırlanamadı",
   "text": "Yazılanlar geri okunduğunda aynı değildi, bu yüzden RockWheel iPod'u eski hâline getirdi. Yeniden bağlayın ve yeniden denemek için Devam'a basın."
  },
  "restore_failed": {
   "head": "iPod yarı hazırlanmış kaldı",
   "text": "RockWheel değiştirdiklerini bu bilgisayarda tuttu. iPod'u yeniden bağlayın ve Devam'a basın: önce değişikliği bitirir ya da geri alır. Bu sırada iPod başlamazsa disk kipi yine çalışır: yeniden başlarken orta düğmeyi ve Play'i basılı tutun."
  },
  "backup_copy": {
   "head": "RockWheel yedeğini tutamadı",
   "text": "iPod'un yedeği uygulamanın kendi klasörüne kopyalanamadı, bu yüzden raporun söylediği yerde kaldı. Sorunu bildirmek için raporu kopyalayın."
  },
  "fda_refused": {
   "head": "macOS iPod'un diskini hâlâ reddediyor",
   "text": "Tam Disk Erişimi açık, yine de macOS RockWheel'in iPod'un diskine ulaşmasına izin vermedi. Sorunu bildirmek için raporu kopyalayın. Hiçbir şey değişmedi."
  },
  "prepare_failed": {
   "head": "iPod hazırlanamadı",
   "text": "iPod'da hiçbir şey değişmedi. Ayrıntılar nedenini söyler; yeniden denemek için Devam'a basın ve yine olursa raporu kopyalayın."
  },
  "check_unknown": {
   "head": "iPod'un diski okunamadı",
   "text": "iPod'u yeniden bağlayın ve Devam'a basın. Hiçbir şey değişmedi."
  },
  "check_failed": {
   "head": "iPod denetlenemedi",
   "text": "iPod'u yeniden bağlayın ve Devam'a basın. Hiçbir şey değişmedi."
  },
  "ipod_changed": {
   "head": "iPod değişti",
   "text": "Yalnızca başladığınız iPod'u bağlayın, sonra yeniden deneyin."
  },
  "write": {
   "head": "Kopyalama durdu",
   "text": "iPod'u yeniden bağlayın ve Devam'a basın: güncelleme buradan devam eder. O zamana kadar iPod önceki sürümünü başlatır."
  },
  "full": {
   "head": "iPod dolu",
   "text": "Biraz yer açın ve Devam'a basın. O zamana kadar iPod önceki sürümünü başlatır."
  },
  "read": {
   "head": "Kopya geri okunamadı",
   "text": "iPod'u yeniden bağlayın ve yeniden denetlemek için Devam'a basın."
  },
  "remount": {
   "head": "Kopya denetlenemedi",
   "text": "{by, select, none {iPod'da açık olan Finder pencerelerini kapatın ve Devam'a basın.} other {{by} iPod'u kullanıyor. Ondan çıkın ve Devam'a basın.}}",
   "lost": "RockWheel denetim için ayırdıktan sonra iPod'un müzik birimi yeniden bağlanmadı. iPod'u yeniden bağlayın ve kopyayı yeniden denetlemek için Devam'a basın.",
   "otherDisk": "iPod'un birimi, RockWheel'in bu iPod olduğunu doğrulayamadığı bir diskte yeniden göründü, bu yüzden ondan hiçbir şey okunmadı. Yalnızca başladığınız iPod'u bağlayın, sonra Devam'a basın.",
   "busy": "iPod'un birimi kullanımda kaldı, bu yüzden denetim için ayrılamadı ve macOS onu neyin kullandığını söylemedi. iPod'u kullanıyor olabilecek uygulamalardan çıkın ve Devam'a basın."
  },
  "mismatch": {
   "head": "Kopya iki kez de uyuşmadı",
   "text": "Bir dosya yeniden yazıldıktan sonra farklı okundu. iPod'un diskinde sorun olabilir: sorunu bildirmek için raporu kopyalayın, sonra bir kez daha denemek için Devam'a basın."
  },
  "generic": {
   "head": "Bir şeyler ters gitti",
   "text": "Sorunu bildirmek için raporu kopyalayın."
  },
  "afterErase": "iPod silindi ve artık Windows biçiminde; Apple'ın yazılımı üzerinde hâlâ başlıyor. RockWheel'i yüklemek için Devam'ı tıklayın. Yüklendiğinde müziğinizi geri almak için iPod'u Finder ile eşzamanlayın.",
  "erasedNote": "iPod zaten silindi ve Windows biçiminde: RockWheel yüklendiğinde müziğinizi geri almak için Finder ile eşzamanlayın.",
  "nothingChanged": "Hiçbir şey değişmedi.",
  "cancelledHead": "Parola penceresi iptal edildi",
  "classic_erase_failed": {
   "head": "iPod silinemedi",
   "text": "Yeni biçimi tutmadı: iPod müziğinizle birlikte eskisi gibi. Yeniden bağlayıp yeniden deneyin."
  },
  "classic_unfinished": {
   "head": "iPod'un Windows biçimine geçişi tamamlanmadı",
   "text": "iPod silindi. Apple'ın disk modunda yeniden bağlayın ve RockWheel'i çalıştırın: iPod'u bir kez daha biçimlendirir. Windows'ta biçimlendirmeyin."
  },
  "classic_damaged": {
   "head": "iPod'un diski eski hâline getirilemedi",
   "text": "iPod silindi. Finder'da veya iTunes'da geri yükleyin: bu onu yeniden biçimlendirir ve eşzamanlama müziğinizi geri getirir. Bir issue için raporu kopyalayın."
  },
  "classic_not_seen": {
   "head": "Bilgisayar iPod'un yeni biçimini görmedi",
   "text": "iPod silindi ve Windows için biçimlendirildi. Çıkarın, Apple'ın disk modunda yeniden bağlayın ve RockWheel'i çalıştırın: oradan yükler."
  },
  "remove_failed": {
   "head": "RockWheel kaldırılamadı",
   "text": "Hiçbir şey değişmedi. Ayrıntılar nedenini söyler."
  },
  "remove_damaged": {
   "head": "iPod'un yazılım bölümü hasarlı olabilir",
   "text": "Yazılan aynı okunmadı ve eski içerik geri konamadı. iPod'u Finder'da veya iTunes'da geri yükleyin: bu onu siler ve eşzamanlama müziğinizi geri getirir. Bir issue için raporu kopyalayın."
  },
  "remove_nothing": {
   "head": "Bu iPod'da RockWheel önyükleyicisi yok",
   "text": "Zaten Apple'ın yazılımını başlatıyor. Hiçbir şey değişmedi."
  }
 },
 "stopped": {
  "head": "Durduruldu",
  "text": "Güncelleme bitmedi. Bitene kadar iPod önceki sürümünü başlatır. Uygulama bir dahaki sefere bitirmeyi önerecek.",
  "textEarly": "iPod'da hiçbir şey değişmedi."
 },
 "copyReport": "Raporu Kopyala",
 "copied": "Kopyalandı",
 "continueButton": "Devam",
 "finishButton": "Güncellemeyi Bitir",
 "back": "Geri",
 "details": "Ayrıntılar",
 "fda": {
  "head": "RockWheel'in iPod'un diskine ulaşmasına izin verin",
  "text": "macOS, parolanızla bile RockWheel'in iPod'un diskini okumasına ya da hazırlamasına izin vermedi. Bir kez Tam Disk Erişimi'ne ihtiyacı var:",
  "steps": [
   "Sistem Ayarları › Gizlilik ve Güvenlik › Tam Disk Erişimi'ni açın.",
   "RockWheel'i açın. Listede yoksa + ile ekleyin: Uygulamalar klasöründedir.",
   "macOS RockWheel'den çıkmayı isterse buna izin verin ve yeniden açın.",
   "Yeniden Dene'ye basın."
  ],
  "open": "Ayarları Aç",
  "again": "Yeniden Dene",
  "note": "RockWheel bunu yalnızca iPod'un diski için kullanır. Sonrasında erişimi yeniden kapatabilirsiniz."
 },
 "options": {
  "head": "Seçenekler",
  "games": {
   "title": "Ek oyunlar",
   "text": "Rockbox'tan sekiz oyun Ekstralar › Oyunlar'da, her güncellemeyle güncel tutulur.",
   "always": "{games} her zaman vardır.",
   "pendingOn": "Ek oyunlar yükleme ya da güncelleme sırasında eklenir.",
   "pendingOff": "Ek oyunlar yükleme ya da güncelleme sırasında kaldırılır.",
   "pendingAdd": "{n, plural, one {{games} yükleme ya da güncelleme sırasında eklenir.} other {{games} yükleme ya da güncelleme sırasında eklenir.}}",
   "pendingDrop": "{n, plural, one {{games} yükleme ya da güncelleme sırasında kaldırılır.} other {{games} yükleme ya da güncelleme sırasında kaldırılır.}}",
   "noIpod": "Seçmek için iPod'u bağlayın.",
   "noGames": "En yeni sürümde bu iPod için ek oyun yok.",
   "names": {
    "2048": "2048",
    "bubbles": "Baloncuklar",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Tuğla",
    "solitaire": "Solitaire",
    "jewels": "Mücevherler",
    "minesweeper": "Mayın Tarlası",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Çalma listesi klasörleri",
   "text": {
    "mac": "Finder çalma listesi klasörlerini bu iPod'a eşzamanlamaz. Onları Müzik'ten aktarın; bir sonraki eşzamanlamanızdan sonra görünürler.",
    "windows": "iTunes çalma listesi klasörlerini bu iPod'a eşzamanlamaz. Onları iTunes'tan aktarın; bir sonraki eşzamanlamanızdan sonra görünürler."
   },
   "more": {
    "mac": "Klasörlerinizi değiştirdiğinizde onları yeniden aktarın. iPod'a yalnızca klasörlerin adları ve içlerinde hangi çalma listelerinin olduğu gider.",
    "windows": "Klasörlerinizi değiştirdiğinizde onları yeniden aktarın. iPod'a yalnızca klasörlerin adları ve içlerinde hangi çalma listelerinin olduğu gider."
   },
   "hint": {
    "mac": "macOS, RockWheel'in Müzik'teki çalma listelerinizi okumasına izin verip vermediğinizi bir kez sorar.",
    "windows": "Bunun için Apple'ın sitesindeki iTunes gerekir: Microsoft Store'daki okunamaz."
   },
   "go": {
    "mac": "Müzik'ten Aktar",
    "windows": "iTunes'tan Aktar"
   },
   "reading": {
    "mac": "Müzik'teki çalma listeleriniz okunuyor…",
    "windows": "iTunes'taki çalma listeleriniz okunuyor…"
   },
   "done": "{folders, plural, one {{playlists, plural, one {# çalma listesi} other {# çalma listesi}} içeren # klasör iPod'a aktarıldı. Bir sonraki eşzamanlamanızdan sonra görünür.} other {{playlists, plural, one {# çalma listesi} other {# çalma listesi}} içeren # klasör iPod'a aktarıldı. Bir sonraki eşzamanlamanızdan sonra görünürler.}}",
   "none": {
    "mac": "Müzik'te çalma listesi klasörü yok, bu yüzden hiçbir şey yazılmadı: iPod mevcut klasörlerini korur. Müzik yeni açıldıysa arşivinizin yüklenmesini bekleyin ve yeniden deneyin.",
    "windows": "iTunes'ta çalma listesi klasörü yok, bu yüzden hiçbir şey yazılmadı: iPod mevcut klasörlerini korur. iTunes yeni açıldıysa arşivinizin yüklenmesini bekleyin ve yeniden deneyin."
   },
   "needsRockWheel": "Önce RockWheel'i yükleyin, çünkü klasörler iPod'da onun kendi klasörüne gider.",
   "openAutomation": "Ayarları Aç",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel'in Müzik'i okumasına izin verilmiyor. Sistem Ayarları › Gizlilik ve Güvenlik › Otomasyon'da RockWheel altında Müzik'i açın ve yeniden deneyin. Hiçbir şey yazılmadı.",
     "windows": "iTunes reddetti. Hiçbir şey yazılmadı."
    },
    "no_answer": {
     "mac": "Müzik yanıt vermedi. Müzik'i açın, gösterdiği pencereleri kapatın ve yeniden deneyin. Hiçbir şey yazılmadı.",
     "windows": "iTunes yanıt vermedi. iTunes'u açın, gösterdiği pencereleri kapatın ve yeniden deneyin. Hiçbir şey yazılmadı."
    },
    "no_itunes": "iTunes'a ulaşılamadı. iTunes'u Apple'ın sitesinden yükleyin (Microsoft Store'daki okunamaz), bir kez açın ve yeniden deneyin. Hiçbir şey yazılmadı.",
    "unreadable": {
     "mac": "Müzik'in yanıtı okunamadı. Hiçbir şey yazılmadı.",
     "windows": "iTunes'un yanıtı okunamadı. Hiçbir şey yazılmadı."
    },
    "failed": {
     "mac": "Müzik'teki çalma listeleri okunamadı. Hiçbir şey yazılmadı.",
     "windows": "iTunes'taki çalma listeleri okunamadı. Hiçbir şey yazılmadı."
    },
    "no_rockwheel": "Önce RockWheel'i yükleyin: klasörler iPod'da onun kendi klasörüne gider. Hiçbir şey yazılmadı.",
    "no_ipod": "iPod'u bağlayın ve yeniden deneyin. Hiçbir şey yazılmadı.",
    "more_than_one": "Birden fazla iPod bağlı. Yalnızca birini bırakın ve yeniden deneyin. Hiçbir şey yazılmadı.",
    "mac_formatted": "Bu iPod'un önce Windows biçimine (FAT32) ihtiyacı var. Hiçbir şey yazılmadı.",
    "no_volume": "iPod'un müzik birimi yok. Biraz bekleyin ve yeniden deneyin. Hiçbir şey yazılmadı.",
    "ipod_changed": "Çalma listeleri okunurken iPod değişti. Yeniden bağlayın ve yeniden deneyin. Hiçbir şey yazılmadı.",
    "write": "Klasörler iPod'a yazılamadı. Yeniden bağlayın ve onları yeniden aktarın.",
    "generic": "Bir şeyler ters gitti. Hiçbir şey yazılmadı."
   }
  },
  "covers": {
   "title": "Kapaklar",
   "line": {
    "awaitingSync": "Kapaklar henüz eşzamanlanmadı. iPod'unuzu eşzamanlayın.",
    "waiting": "{n, plural, one {# kapak henüz eşzamanlanmadı. Yeniden eşzamanlayın.} other {# kapak henüz eşzamanlanmadı. Yeniden eşzamanlayın.}}",
    "cantShow": "{n, plural, one {# kapak iPod'da gösterilemiyor. iPod'un gösterebileceği bir kopya yapmak için aşağıdaki düğmeyi tıklayın.} other {# kapak iPod'da gösterilemiyor. iPod'un gösterebileceği kopyalar yapmak için aşağıdaki düğmeyi tıklayın.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# şarkının Müzik'te kapağı yok. Kapağı Müzik'te ekleyin, sonra eşzamanlayın.} other {# şarkının Müzik'te kapağı yok. Kapağı Müzik'te ekleyin, sonra eşzamanlayın.}}",
     "windows": "{n, plural, one {# şarkının iTunes'ta kapağı yok. Kapağı iTunes'ta ekleyin, sonra eşzamanlayın.} other {# şarkının iTunes'ta kapağı yok. Kapağı iTunes'ta ekleyin, sonra eşzamanlayın.}}",
     "linux": "{n, plural, one {# şarkının eşzamanlamada kullandığınız uygulamada kapağı yok. Kapağı orada ekleyin, sonra eşzamanlayın.} other {# şarkının eşzamanlamada kullandığınız uygulamada kapağı yok. Kapağı orada ekleyin, sonra eşzamanlayın.}}"
    },
    "blurry": "Bazı kapaklar ana menüde bulanık görünüyor. iPod'da “Eşzamanlı Kapakları Yenile” öğesini seçin, sonra eşzamanlayın.",
    "allFine": "Tüm kapaklar iPod'da."
   },
   "go": "Elle Eklenen Şarkıların Kapaklarını Yap",
   "goCount": "{n, plural, one {Elle Eklenen # Şarkının Kapaklarını Yap} other {Elle Eklenen # Şarkının Kapaklarını Yap}}",
   "synced": "Eşzamanlanan şarkılar kapaklarını bilgisayarınızdan alır.",
   "allSynced": "Bu iPod'daki tüm şarkılar eşzamanlanmış. Kapakları bilgisayarınızdan gelir."
  },
  "extcovers": {
   "hint": "Görüntüler şarkıların kendisinden ya da yanlarındaki cover.jpg veya folder.jpg dosyasından alınır.",
   "stop": "Durdur",
   "stopping": "Durduruluyor…",
   "reading": "iPod'daki şarkılar okunuyor…",
   "readingCount": "iPod'daki şarkılar okunuyor… {done}/{total}",
   "making": "Kapaklar yapılıyor… {done}/{total}",
   "writing": "Kapaklar iPod'a yazılıyor…",
   "done": "{n, plural, one {# kapak iPod'a gitti.} other {# kapak iPod'a gitti.}}",
   "leftOut": "{n, plural, one {# tanesi sığmadı. iPod yapabilirse kendisi yapar.} other {# tanesi sığmadı. iPod yapabildiklerini kendisi yapar.}}",
   "clashing": "{n, plural, one {# görüntü iPod'a bırakıldı: başı ve sonu bir başkasıyla aynı ve iPod onları karıştırırdı.} other {# görüntü iPod'a bırakıldı: her birinin başı ve sonu bir başkasıyla aynı ve iPod onları karıştırırdı.}}",
   "undecodable": "{n, plural, one {# görüntü okunamadı.} other {# görüntü okunamadı.}}",
   "eject": "Çıkarın; iPod arşivini güncelleyince kapaklar görünür.",
   "noPictures": "Elle eklenen şarkıların hiçbirinde, ne içinde ne yanında, görüntü yok.",
   "allKnown": "iPod'da elle eklenen tüm şarkıların kapakları zaten var.",
   "knownRest": "Diğerleri iPod'da zaten var.",
   "unreadable": "Bu şarkıların görüntüleri okunamadı. Hiçbir şey yazılmadı.",
   "noRoom": "iPod'da kapaklar için yer yok. Biraz yer açın, sonra yeniden deneyin. Hiçbir şey yazılmadı.",
   "stopped": "Durduruldu. Hiçbir şey yazılmadı.",
   "needsRockWheel": "Önce RockWheel'i yükleyin, çünkü kapaklar iPod'da onun kendi klasörüne gider.",
   "errors": {
    "older": "Önce RockWheel'i güncelleyin: bu iPod'daki sürüm bilgisayardan kapak almıyor. Hiçbir şey yazılmadı.",
    "read": "iPod'daki şarkılar okunamadı. Yeniden bağlayın ve yeniden deneyin. Hiçbir şey yazılmadı.",
    "not_allowed": "macOS, RockWheel’in iPod’u okumasına izin vermiyor: Sistem Ayarları › Gizlilik ve Güvenlik › Dosyalar ve Klasörler › RockWheel › Çıkarılabilir Birimler’de izin verin. Hiçbir şey yazılmadı.",
    "not_allowed_old": "macOS, RockWheel’in iPod’u okumasına izin vermiyor: Sistem Tercihleri › Güvenlik ve Gizlilik › Gizlilik › Dosyalar ve Klasörler › RockWheel › Çıkarılabilir Birimler’de izin verin. Hiçbir şey yazılmadı.",
    "write": "Kapaklar iPod'a yazılamadı. Yeniden bağlayın ve yeniden deneyin."
   }
  },
  "damaged": {
   "title": "Hasarlı dosyalar",
   "none": "iPod hasarlı bir dosya fark etmedi.",
   "songs": "{n, plural, one {# şarkı hasarlı.} other {# şarkı hasarlı.}}",
   "albums": "{n, plural, one {# albümün kapakları hasarlı.} other {# albümün kapakları hasarlı.}}",
   "both": "{songs, plural, one {# şarkı} other {# şarkı}} ve {albums, plural, one {# albümün kapakları} other {# albümün kapakları}} hasarlı.",
   "pictures": "{n, plural, one {iPod # görüntüyü okuyamıyor.} other {iPod # görüntüyü okuyamıyor.}}",
   "review": "Gözden Geçir…",
   "under": {
    "mac": "RockWheel hasarlı dosyaları, iPod'un her bağlayışınızda yazdığı günlüklerde bulur. Liste bu Mac'te kalır.",
    "windows": "RockWheel hasarlı dosyaları, iPod'un her bağlayışınızda yazdığı günlüklerde bulur. Liste bu bilgisayarda kalır.",
    "linux": "RockWheel hasarlı dosyaları, iPod'un her bağlayışınızda yazdığı günlüklerde bulur. Liste bu bilgisayarda kalır."
   }
  },
  "language": {
   "title": "Dil",
   "automatic": "Otomatik: {language}"
  }
 },
 "logs": {
  "head": "iPod'un günlüklerini gönderin",
  "sub": "RockWheel bu dosyaları iPod'dan alıp İndirilenler klasöründe tek bir zip dosyasına koyar. Zip dosyasını e-postayla ya da GitHub'da kendiniz gönderirsiniz.",
  "what": {
   "health": "hatalar, pil, uyku ve işlemci hızları",
   "crash": "çökmeler ve donmalar",
   "accessory": "iPod ile bir araba, dock ya da uzaktan kumanda arasındaki mesajlar",
   "drive": "diskin modeli ve özellikleri, seri numarası olmadan",
   "older": "{name} dosyasının eski kayıtları"
  },
  "tooBig": "1 MB'tan büyük, dışarıda bırakıldı",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "yaklaşık {size}",
  "hide": "Şarkı adlarını ve yolları dışarıda bırak",
  "named": "{n, plural, =0 {Hiçbir satırda şarkı, albüm ya da dosya adı yok.} one {# satırda şarkı, albüm ya da dosya adı var. Adın yerine <song 1>, <album 1> ya da benzeri gelir.} other {# satırda şarkı, albüm ya da dosya adları var. Adların yerine <song 1>, <album 1> ve benzerleri gelir.}}",
  "car": "iPod ile araba arasındaki mesajlardaki adlar da dışarıda bırakılır.",
  "githubHides": "GitHub için şarkı adları ve yollar her zaman dışarıda bırakılır.",
  "note": "Ne oldu? (isteğe bağlı)",
  "notePublic": "GitHub'da notunuz herkese açıktır. Issue'nun başlığı ve metni olur.",
  "placeholder": "Örneğin: Cover Flow'u açtığımda iPod dondu.",
  "preview": "Gönderileni Göster",
  "legend": "Vurgulanan sözcükler adların yerini tutar. Gerisi tam olarak iPod'un yazdığı gibidir.",
  "legendRaw": "Bu, tam olarak iPod'un yazdığı gibidir.",
  "ways": "E-posta yalnızca RockWheel'in yazarına gider. GitHub'daki bir issue'yu ve içindeki günlükleri herkes okuyabilir.",
  "cancel": "Vazgeç",
  "github": "GitHub'da Issue Aç",
  "email": "E-posta Oluştur",
  "done": "Bitti",
  "reading": "iPod'daki günlükler okunuyor…",
  "busy": "RockWheel iPod'la işini bitirene kadar bekleyin, sonra yeniden deneyin.",
  "readFailed": "Günlükler iPod'dan okunamadı. Yeniden bağlayın, sonra tekrar deneyin.",
  "none": "Bu iPod'da henüz günlük yok.",
  "saveFailed": "Zip dosyası İndirilenler klasörüne kaydedilemedi.",
  "saved": "{hidden, select, yes {{zip} İndirilenler'de, şarkı adları ve yollar dışarıda bırakılmış olarak.} other {{zip} İndirilenler'de, günlükler tam olarak iPod'un yazdığı gibi.}}",
  "mail": {
   "head": "E-postanız hazır",
   "composed": {
    "mac": "Mail'de RockWheel'in yazarına giden, zip dosyasını ve notunuzu içeren yeni bir ileti var. İletiyi kontrol edin, sonra Mail'de Gönder'i tıklayın.",
    "windows": "E-posta programınızda RockWheel'in yazarına giden, zip dosyasını ve notunuzu içeren yeni bir ileti var. İletiyi kontrol edin, sonra gönderin."
   },
   "composedNote": "E-posta programınızda RockWheel'in yazarına giden, notunuzu içeren yeni bir ileti var. İletiyi kontrol edin, sonra gönderin.",
   "ifMissing": "Zip dosyası iletide yoksa, İndirilenler klasöründen iletinin içine sürükleyin.",
   "dragIn": "Zip dosyasını İndirilenler klasöründen iletiye sürükleyin.",
   "anyAccount": "Zip dosyasını herhangi bir e-posta hesabından {address} adresine de gönderebilirsiniz.",
   "noApp": "Hiçbir e-posta programı açılmadı. Zip dosyasını herhangi bir e-posta hesabından {address} adresine gönderin."
  },
  "issue": {
   "head": "Issue'yu GitHub'da tamamlayın",
   "opened": "Tarayıcınızda yeni bir issue açık. Notunuz, iPod'un modeli ve iki sürüm zaten doldurulmuş durumda.",
   "noBrowser": "Tarayıcı açılmadı. {address} adresinde bir issue oluşturun, sonra zip dosyasını metnine sürükleyin.",
   "steps": [
    "GitHub isterse oturum açın.",
    "Zip dosyasını İndirilenler klasöründen issue'nun metnine sürükleyin.",
    "Create'i tıklayın."
   ],
   "publicHead": "Issue herkese açıktır.",
   "public": "Onu ve günlükleri herkes okuyabilir, bu yüzden GitHub için şarkı adları ve yollar her zaman dışarıda bırakılır."
  }
 },
 "report": {
  "head": "iPod'daki hasarlı dosyalar",
  "sub": "{since, select, none {Bir dosyayı düzelttiğinizde, iPod'un bir sonraki arşiv güncellemesinden sonra bu listeden çıkar.} other {iPod bunları {since} tarihinden beri buluyor. Bir dosyayı düzelttiğinizde, iPod'un bir sonraki arşiv güncellemesinden sonra bu listeden çıkar.}}",
  "synced": "Eşzamanlı",
  "syncedSongs": "{n, plural, one {# eşzamanlı şarkı} other {# eşzamanlı şarkı}}",
  "how": "{how, select, before {hiç ses çıkmadan durdu} after {çalmaya başladıktan sonra durdu} other {etiketleri okunamadı}}",
  "now": "{now, select, gone {o zamandan beri silinmiş} other {o zamandan beri değiştirilmiş}}",
  "picture": "{p, select, folder {klasörün görüntüsü} other {şarkının içindeki görüntü}}",
  "frozeFile": "{size} boyutunda bir {format} dosyası",
  "songs": "{n, plural, one {# şarkı} other {# şarkı}}",
  "songsNamed": "{n, plural, one {adı verilen # şarkı} other {adı verilen # şarkı}}",
  "allOf": "{n, plural, one {klasörün tek şarkısı} other {klasörün # şarkısının tümü}}",
  "ofIts": "klasörün {total, plural, one {# şarkısından} other {# şarkısından}} {n} tanesi",
  "more": {
   "songs": "{n, plural, one {# Şarkı Daha Göster} other {# Şarkı Daha Göster}}",
   "files": "{n, plural, one {# Dosya Daha Göster} other {# Dosya Daha Göster}}",
   "albums": "{n, plural, one {# Albüm Daha Göster} other {# Albüm Daha Göster}}",
   "pictures": "{n, plural, one {# Görüntü Daha Göster} other {# Görüntü Daha Göster}}"
  },
  "named": {
   "plays": "{n, plural, one {iPod bir seferde yalnızca birkaç şarkının adını verir, bu yüzden # başarısız çalmanın daha adı yok.} other {iPod bir seferde yalnızca birkaç şarkının adını verir, bu yüzden # başarısız çalmanın daha adı yok.}}",
   "albums": "{total, plural, one {iPod # albümden {n} tanesinin adını verdi. Tek bir yenileme bunu düzeltir.} other {iPod # albümden ilk {n} tanesinin adını verdi. Tek bir yenileme hepsini düzeltir.}}",
   "some": "{total, plural, one {iPod toplam # tanenin {n} tanesinin adını verdi. Bir seferde yalnızca birkaçının adını verir. Bunları düzeltin ve iPod'u çıkarın. Arşivini güncelledikten sonra, sonrakileri görmek için yeniden bağlayın.} other {iPod toplam # tanenin {n} tanesinin adını verdi. Bir seferde yalnızca birkaçının adını verir. Bunları düzeltin ve iPod'u çıkarın. Arşivini güncelledikten sonra, sonrakileri görmek için yeniden bağlayın.}}",
   "list": "{total, plural, one {iPod'un listesi toplam # tanenin {n} tanesinin adını veriyor. Bunları düzelttikten sonra bir sonraki arşiv güncellemesi gerisini listeler.} other {iPod'un listesi toplam # tanenin {n} tanesinin adını veriyor. Bunları düzelttikten sonra bir sonraki arşiv güncellemesi gerisini listeler.}}"
  },
  "groups": {
   "left_out": {
    "title": "Arşivin dışında kalan şarkılar",
    "text": "{n, plural, one {iPod etiketlerini okuyamadığı için onu Müzik'te göstermiyor. iPod'a eşzamanlama olmadan kopyalanmış.} other {iPod etiketlerini okuyamadığı için onları Müzik'te göstermiyor. iPod'a eşzamanlama olmadan kopyalanmışlar.}}",
    "advice": "Yerine sağlam bir kopya koyun ya da dosyayı silin. iPod onu bir sonraki arşiv güncellemesinde yeniden okur."
   },
   "not_played": {
    "title": "Çalmayan şarkılar",
    "text": "{n, plural, one {iPod dosyadaki bir hata yüzünden onu çalamadı.} other {iPod dosyalardaki hatalar yüzünden onları çalamadı.}}",
    "advice": {
     "mac": "{has, select, synced {Şarkıyı bu Mac'teki Müzik'te çalın. Orada da çalmıyorsa şarkının kendisi hasarlıdır, bu yüzden onu Müzik'te değiştirip eşzamanlayın. Çalıyorsa iPod'un günlüklerini gönderin.} sideloaded {Yerine sağlam bir kopya koyun ya da dosyayı silin.} other {Eşzamanlı bir şarkıyı bu Mac'teki Müzik'te çalın. Orada da çalmıyorsa şarkının kendisi hasarlıdır, bu yüzden onu Müzik'te değiştirip eşzamanlayın. Çalıyorsa iPod'un günlüklerini gönderin. Elle eklenen bir dosyayı sağlam bir kopyayla değiştirin ya da silin.}}",
     "windows": "{has, select, synced {Şarkıyı bu bilgisayardaki iTunes'ta çalın. Orada da çalmıyorsa şarkının kendisi hasarlıdır, bu yüzden onu iTunes'ta değiştirip eşzamanlayın. Çalıyorsa iPod'un günlüklerini gönderin.} sideloaded {Yerine sağlam bir kopya koyun ya da dosyayı silin.} other {Eşzamanlı bir şarkıyı bu bilgisayardaki iTunes'ta çalın. Orada da çalmıyorsa şarkının kendisi hasarlıdır, bu yüzden onu iTunes'ta değiştirip eşzamanlayın. Çalıyorsa iPod'un günlüklerini gönderin. Elle eklenen bir dosyayı sağlam bir kopyayla değiştirin ya da silin.}}",
     "linux": "{has, select, synced {Şarkıyı eşzamanlama yaptığınız uygulamada çalın. Orada da çalmıyorsa şarkının kendisi hasarlıdır, bu yüzden onu orada değiştirip eşzamanlayın. Çalıyorsa iPod'un günlüklerini gönderin.} sideloaded {Yerine sağlam bir kopya koyun ya da dosyayı silin.} other {Eşzamanlı bir şarkıyı eşzamanlama yaptığınız uygulamada çalın. Orada da çalmıyorsa şarkının kendisi hasarlıdır, bu yüzden onu orada değiştirip eşzamanlayın. Çalıyorsa iPod'un günlüklerini gönderin. Elle eklenen bir dosyayı sağlam bir kopyayla değiştirin ya da silin.}}"
    }
   },
   "froze": {
    "title": "iPod'un donduğu dosyalar",
    "text": "{n, plural, one {iPod bu dosyanın etiketlerini okurken dondu ya da yeniden başladı. Artık dosya değişene kadar onu arşivin dışında tutuyor.} other {iPod bu dosyaların etiketlerini okurken dondu ya da yeniden başladı. Artık onlar değişene kadar onları arşivin dışında tutuyor.}}",
    "advice": "Yerine sağlam bir kopya koyun ya da dosyayı silin."
   },
   "noise": {
    "title": "Eşzamanlı kapakları hasarlı albümler",
    "text": "{n, plural, one {Bu albüm için iPod'a eşzamanlanan kapakların bazıları hasarlı. iPod varsa bir kapağın başka bir sağlam kopyasını gösterir, yoksa hiç kapak göstermez.} other {Bu albümler için iPod'a eşzamanlanan kapakların bazıları hasarlı. iPod varsa bir kapağın başka bir sağlam kopyasını gösterir, yoksa hiç kapak göstermez.}}",
    "advice": "iPod'da “Eşzamanlı Kapakları Yenile”yi seçin, sonra eşzamanlayın. Bu eşzamanlama her kapağı yeniden kopyalar ve biraz sürebilir."
   },
   "cant_show": {
    "title": "iPod'un gösteremediği kapaklar",
    "text": "{n, plural, one {Elle eklenen bu şarkının görüntüsü PNG ya da aşamalı JPEG ve iPod bunları gösteremez.} other {Elle eklenen bu şarkıların görüntüleri PNG ya da aşamalı JPEG ve iPod bunları gösteremez.}}",
    "advice": "RockWheel, iPod'un gösterebileceği kopyalar yapabilir."
   },
   "pictures": {
    "title": "iPod'un okuyamadığı görüntüler",
    "text": "{n, plural, one {Elle eklenen bir şarkının bu görüntüsü hasarlı ya da iPod'un okumadığı bir biçimde.} other {Elle eklenen şarkıların bu görüntüleri hasarlı ya da iPod'un okumadığı bir biçimde.}}",
    "advice": "Görüntüyü bir görüntü düzenleyicide açın ve JPEG olarak yeniden kaydedin."
   }
  },
  "unplugged": "{n, plural, one {Bilgisayar iPod'a yazdıktan sonra iPod bir kez çıkarılmadan çekildi. Çekmeden önce çıkarın, çünkü hâlâ yazılan bir dosya hasar görebilir.} other {Bilgisayar iPod'a yazdıktan sonra iPod # kez çıkarılmadan çekildi. Çekmeden önce çıkarın, çünkü hâlâ yazılan bir dosya hasar görebilir.}}",
  "limits": "Bu listede yalnızca iPod'un fark ettikleri var. Bir MP3 hasarlı bir bölümü geçip çalmaya devam eder ve iPod diğer hasarlı şarkıları yalnızca onları çaldığında bulur."
 },
 "lastfm": {
  "send": "Dinlediklerimi Last.fm’e gönder",
  "text": {
   "mac": "RockWheel’li bir iPod bağladığınızda, onda çalınan şarkılar Last.fm hesabınıza gider. Bu açık olduğu sürece RockWheel menü çubuğunda bir simge tutar.",
   "windows": "RockWheel’li bir iPod bağladığınızda, onda çalınan şarkılar Last.fm hesabınıza gider. Bu açık olduğu sürece RockWheel bildirim alanında bir simge tutar."
  },
  "signingIn": "Tarayıcınızdaki Last.fm sayfasında RockWheel’e izin verin, sonra buraya dönün.",
  "openPage": "Sayfayı Yeniden Aç",
  "cancel": "Vazgeç",
  "signInFailed": "Giriş yapılamadı: {error}",
  "failed": "Gönderilemedi: {error}",
  "loginFailed": "Oturum açılınca başlatma değiştirilemedi: {error}",
  "moveFirst": "Önce RockWheel’i Uygulamalar klasörüne taşıyın: Last.fm yardımcısı oturum açılınca RockWheel nerede ise oradan başlar.",
  "move": "Uygulamalar’a Taşı",
  "moveFailed": "RockWheel taşınamadı: {error}",
  "moveDenied": "macOS, RockWheel’in Uygulamalar klasöründeki kopyayı değiştirmesine izin vermedi. RockWheel’i oraya kendiniz sürükleyin ya da Sistem Ayarları › Gizlilik ve Güvenlik › Uygulama Yönetimi’nde izin verin, sonra yeniden deneyin.",
  "moveNotYours": "Uygulamalar klasöründeki RockWheel kopyası başka bir kullanıcıya ya da macOS’e ait, bu yüzden bu kopya onun yerini alamaz. RockWheel’i oraya kendiniz sürükleyin: Finder parolanızı sorar.",
  "logKept": "iPod’un kaydı boşaltılamadı; bu yüzden dinlemeleri bir dahaki sefere yeniden denetlenecek, hiçbiri iki kez gönderilmez.",
  "signedIn": "{name} olarak giriş yapıldı",
  "signOut": "Last.fm’den Çıkış Yap",
  "atLogin": "Oturum açılınca başlat",
  "notify": "Her gönderimden sonra haber ver",
  "notifyOff": "RockWheel Last.fm bildirimleri Sistem Ayarları'nda kapalı",
  "notifyOffOld": "RockWheel Last.fm bildirimleri Sistem Tercihleri'nde kapalı",
  "notifyOpen": "Bildirim Ayarlarını Aç",
  "notifyOpenOld": "Bildirim Tercihlerini Aç",
  "stopped": "Gönderim durdu: burada başlatana ya da yeniden oturum açana kadar hiçbir şey gönderilmez.",
  "start": "Başlat",
  "signInAgain": "Yeniden Giriş Yap",
  "waitingPlays": "{n, plural, one {# dinleme bir sonraki gönderimi bekliyor.} other {# dinleme bir sonraki gönderimi bekliyor.}}",
  "tooOld": "{n, plural, one {# dinleme iki haftadan eskiydi; Last.fm bunu kabul etmiyor.} other {# dinleme iki haftadan eskiydi; Last.fm bunları kabul etmiyor.}}",
  "ahead": "{n, plural, one {# dinlemenin tarihi bu bilgisayarın saatinden bir günden fazla ileride: iPod’un saati büyük olasılıkla yanlıştı.} other {# dinlemenin tarihi bu bilgisayarın saatinden bir günden fazla ileride: iPod’un saati büyük olasılıkla yanlıştı.}}",
  "review": "İncele…",
  "aheadSheet": {
   "head": "Geleceğe tarihli dinlemeler",
   "text": "Bu bilgisayarın saati {now} ({zone}) gösteriyor. iPod bu dinlemeleri bir günden fazla sonraya kaydetti, bu yüzden Last.fm bunları kabul etmez: iPod’un kaydında bekliyorlar.",
   "logged": "Kayıt zamanı",
   "song": "Şarkı",
   "setAside": "Kenara Ayır",
   "keep": "Beklemeye Devam Et",
   "note": "Kenara ayrılanlar gönderilmez ve bir kopyası bu bilgisayarda kalır. Ardından iPod’un saatini ayarlayın.",
   "needsIpod": "Kenara ayırmak için iPod’u bağlayın."
  },
  "agent": {
   "waiting": "iPod bekleniyor",
   "sending": "Dinlemeler Last.fm’e gönderiliyor…",
   "sent": "{n, plural, one {# dinleme gönderildi, {when}} other {# dinleme gönderildi, {when}}}",
   "nothing": "Gönderilecek yeni bir şey yok, {when}",
   "allSent": "Yeni dinleme yok: hepsi zaten gönderildi ({when} denetlendi)",
   "when": "{day, select, today {bugün {time}} yesterday {dün {time}} other {{date} {time}}}",
   "notSignedIn": "RockWheel’de Last.fm’e giriş yapın",
   "signInAgain": "Last.fm yeniden giriş yapmanızı istiyor",
   "network": "Last.fm’e ulaşılamadı: daha sonra yeniden denenecek",
   "dailyLimit": "Last.fm’in günlük sınırına ulaşıldı: kalanı yarın",
   "noApi": "Bu sürüm Last.fm’e gönderemez",
   "failed": "Gönderilemedi: RockWheel’e bakın",
   "sendNow": "Şimdi Gönder",
   "open": "RockWheel’i Aç…",
   "atLogin": "Oturum Açılınca Başlat",
   "quit": "Çık",
   "notifySent": "{n, plural, one {Last.fm’e # dinleme gönderildi} other {Last.fm’e # dinleme gönderildi}}",
   "notifySignIn": "Last.fm yeniden giriş yapmanızı istiyor: RockWheel’i açın",
   "notifyAllSent": "Yeni dinleme yok: hepsi zaten Last.fm’e gönderildi",
   "busy": "RockWheel iPod ile çalışıyor: bir dakika sonra yeniden deneyin",
   "noIpod": "RockWheel’li bir iPod bağlı değil",
   "unreadable": "iPod’un kaydı okunamadı: birazdan yeniden deneyin",
   "notAllowed": "macOS, RockWheel Last.fm’in iPod’u okumasına izin vermiyor: Sistem Ayarları › Gizlilik ve Güvenlik › Dosyalar ve Klasörler › RockWheel Last.fm › Çıkarılabilir Birimler’de izin verin",
   "notAllowedOld": "macOS, RockWheel Last.fm’in iPod’u okumasına izin vermiyor: Sistem Tercihleri › Güvenlik ve Gizlilik › Gizlilik › Dosyalar ve Klasörler › RockWheel Last.fm › Çıkarılabilir Birimler’de izin verin"
  }
 },
 "listenbrainz": {
  "send": "Dinlediklerimi ListenBrainz’e gönder",
  "text": {
   "mac": "RockWheel’li bir iPod bağladığınızda, onda çalınan şarkılar ListenBrainz hesabınıza gider. Bu açık olduğu sürece RockWheel menü çubuğunda bir simge tutar.",
   "windows": "RockWheel’li bir iPod bağladığınızda, onda çalınan şarkılar ListenBrainz hesabınıza gider. Bu açık olduğu sürece RockWheel bildirim alanında bir simge tutar.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Denetleniyor…",
  "cancel": "Vazgeç",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Giriş yapılamadı: {error}",
  "failed": "Gönderilemedi: {error}",
  "signedIn": "{name} olarak giriş yapıldı",
  "signedInAt": "{name} olarak giriş yapıldı ({by})",
  "signOut": "ListenBrainz’den Çıkış Yap",
  "sendNow": "Şimdi Gönder",
  "sending": "Dinlemeler ListenBrainz’e gönderiliyor…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "RockWheel uygulamasının {version} sürümü çıktı",
  "button": "Güncelle",
  "downloading": "Güncelleme indiriliyor… %{pct}",
  "installing": "Güncelleme yükleniyor…",
  "failed": "Güncelleme yüklenmedi. RockWheel olduğu gibi kaldı.",
  "busy": "Süren işlemi bitirin, sonra Güncelle'ye basın.",
  "moveFirst": "Önce RockWheel’i Uygulamalar klasörüne taşıyın: şu anki yerinden kendini güncelleyemez."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Uygulama sürümü {version}",
  "line": "{version} · {system}",
  "licence": "Özgür yazılım: GNU Genel Kamu Lisansı'nın 3. sürümü ya da sonrası koşullarında paylaşabilir ve değiştirebilirsiniz. Kaynak kodu GPL'nin 2. sürümü ya da sonrası altındadır; uygulama, Apache Lisansı 2.0 altındaki Tauri pencere kitaplığıyla derlenir, bu yüzden uygulamanın tamamı 3. sürüm ya da sonrası altındadır.",
  "network": "Açılırken GitHub'a en yeni RockWheel sürümünü ve bu uygulamanın en yeni sürümünü sorar. Yalnızca o sürümün dosyalarını, Güncelle'yi seçtiğinizde de uygulamanın yeni sürümünü indirir. RockWheel kendiliğinden sizin, bu bilgisayarın ya da iPod'unuzun hakkında hiçbir şey göndermez. Günlükleri Gönder'i seçtiğinizde iPod'un günlüklerini İndirilenler'e bir zip olarak kaydeder ve notunuzu, iPod'un modelini, iPod'daki RockWheel ile bu uygulamanın sürümlerini ve bu bilgisayarın işletim sistemini içeren bir e-posta ya da GitHub'da bir issue açar. Göndermeyi siz yaparsınız. “Dinlediklerimi Last.fm’e gönder” açıkken iPod’unuzda çalınan şarkılar Last.fm hesabınıza gider.",
  "close": "Kapat"
 },
 "system": {
  "prompt_check": "RockWheel, hangi yazılımı başlattığını görmek için iPod'unuzun diskini okumak istiyor.",
  "prompt_install": "RockWheel, iPod'unuzun diskini denetlemek ve RockWheel'i başlatmaya hazırlamak istiyor.",
  "prompt_prepare": "RockWheel, iPod'unuzun diskini RockWheel'i başlatmaya hazırlamak istiyor.",
  "prompt_convert": "RockWheel, iPod'unuzun diskini silmek, Windows için biçimlendirmek ve RockWheel'i başlatmaya hazırlamak istiyor.",
  "prompt_admin_read": "RockWheel, iPod'unuzun diskini doğrudan okumak istiyor.",
  "prompt_admin_prepare": "RockWheel, iPod'unuzun diskini RockWheel'i başlatmaya hazırlamak istiyor.",
  "prompt_admin_convert": "RockWheel, iPod'unuzun diskini silmek ve Windows için biçimlendirmek istiyor.",
  "picker_title": "Bir RockWheel sürüm klasörü ya da rockbox.zip içeren bir derleme klasörü seçin",
  "aside_title": ".rockbox klasörü yeniden adlandırılsın mı?",
  "aside_text": "Bu iPod'daki .rockbox klasörü RockWheel'in değil. Adı .rockbox-old- ve bugünün tarihi olarak değiştirilecek ve iPod'da kalacak. Ayarları ve veritabanı RockWheel'e aktarılmayacak.",
  "aside_rename": "Yeniden Adlandır ve Yükle",
  "aside_cancel": "Vazgeç",
  "plist_apple_events": "RockWheel, iPod'unuzda göstermek için çalma listesi klasörlerinizi Müzik'ten okur.",
  "plist_removable_volumes": "RockWheel, iPod'unuzda yazılımının hangi sürümünün olduğunu okur.",
  "menu_about": "RockWheel Hakkında",
  "menu_services": "Servisler",
  "menu_hide": "RockWheel'i Gizle",
  "menu_hide_others": "Diğerlerini Gizle",
  "menu_show_all": "Tümünü Göster",
  "menu_quit": "RockWheel'den Çık",
  "menu_file": "Dosya",
  "menu_close_window": "Pencereyi Kapat",
  "menu_edit": "Düzen",
  "menu_undo": "Geri Al",
  "menu_redo": "Yinele",
  "menu_cut": "Kes",
  "menu_copy": "Kopyala",
  "menu_paste": "Yapıştır",
  "menu_select_all": "Tümünü Seç",
  "menu_view": "Görüntü",
  "menu_fullscreen": "Tam Ekrana Gir",
  "menu_window": "Pencere",
  "menu_minimize": "Küçült",
  "menu_zoom": "Büyüt/Küçült",
  "menu_help": "Yardım",
  "menu_send_logs": "iPod Günlüklerini Gönder…",
  "prompt_remove": "RockWheel, önyükleyicisini iPod'unuzun diskinden kaldırmak istiyor."
 },
 "eject": {
  "button": "iPod'u çıkar",
  "label": "iPod'u çıkar",
  "ejecting": {
   "mac": "Çıkarılıyor…",
   "windows": "Güvenli şekilde kaldırılıyor…"
  },
  "head": {
   "mac": "iPod çıkarıldı",
   "windows": "iPod güvenli şekilde kaldırıldı"
  },
  "text": "Artık kablosunu çıkarabilirsiniz. RockWheel açılırken, ilerleme çubuğu ilerlerken arşivini günceller.",
  "textPlain": "Artık kablosunu çıkarabilirsiniz.",
  "busy": {
   "mac": "{pid, select, none {{by} iPod'u kullanıyor, bu yüzden çıkarılmadı. Ondan çıkın ya da biraz bekleyin ve yeniden deneyin.} other {{by} (PID {pid}) iPod'u kullanıyor, bu yüzden çıkarılmadı. Ondan çıkın ya da biraz bekleyin ve yeniden deneyin.}}",
   "windows": "{pid, select, none {{by} iPod'u kullanıyor, bu yüzden güvenli şekilde kaldırılmadı. Ondan çıkın ya da biraz bekleyin ve yeniden deneyin.} other {{by} (PID {pid}) iPod'u kullanıyor, bu yüzden güvenli şekilde kaldırılmadı. Ondan çıkın ya da biraz bekleyin ve yeniden deneyin.}}"
  },
  "busyUnknown": {
   "mac": "iPod'u bir şey kullanıyor, bu yüzden çıkarılmadı. iPod'da açık pencereleri kapatın, biraz bekleyin ve yeniden deneyin.",
   "windows": "iPod'u bir şey kullanıyor, bu yüzden güvenli şekilde kaldırılmadı. iPod'da açık pencereleri kapatın, biraz bekleyin ve yeniden deneyin."
  },
  "failed": {
   "mac": "iPod çıkarılamadı: {error}",
   "windows": "iPod güvenli şekilde kaldırılamadı: {error}"
  }
 },
 "digitGroup": "1.234 12.345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel, Windows biçimine (FAT32) ihtiyaç duyar. Bu biçime geçmek iPod'daki her şeyi siler; RockWheel yüklendiğinde iTunes ile eşzamanlama müziğinizi geri getirir.",
  "linux": "RockWheel, Windows biçimine (FAT32) ihtiyaç duyar. Bu biçime geçmek iPod'daki her şeyi siler; RockWheel yüklendiğinde Mac'te Finder ile veya PC'de iTunes ile eşzamanlama müziğinizi geri getirir."
 },
 "misplacedHead": "Bu iPod'un müzik birimi, iPod classic'in ihtiyaç duyduğu yerde değil",
 "misplacedText": "RockWheel yalnızca Apple'ın birimi koyduğu yerden başlar. Orada yeniden biçimlendirmek iPod'daki her şeyi siler.",
 "diskModeHead": "Önce iPod'u Apple'ın disk modunda başlatın",
 "diskModeText": "iPod'u kapatın (Play'i basılı tutun). Açın ve hemen disk modu ekranı görünene kadar orta düğmeyi ve Play'i basılı tutun. Sonra bağlayın.",
 "unfinishedHead": "iPod'un Windows biçimine geçişi tamamlanmadı",
 "unfinishedText": "RockWheel bunu yeniden yapabilir; bu iPod'u siler. Windows'ta biçimlendirmeyin.",
 "versionAsk": {
  "head": "RockWheel bu iPod'da hangi Apple yazılımı olduğunu okuyamadı",
  "text": "iPod'da Ayarlar › Hakkında'yı açın. Sürüm satırında {needs} yazmalı.",
  "yes": "{needs} Yazıyor"
 },
 "bootloaderReplace": "RockWheel'in önyükleyicisi Rockbox'ınkinin yerini alır: sessizce başlar ve Hold, Apple'ın yazılımını başlatır.",
 "bootloaderReplaceLater": "Rockbox'ın önyükleyicisi, iPod'da varsa, dosyalar kopyalandıktan sonra “Önyükleyiciyi Yeniden Yükle…” seçeneğini seçene dek yerinde kalır. RockWheel'inki sessizce başlar ve Hold, Apple'ın yazılımını başlatır.",
 "reinstall": {
  "button": "Önyükleyiciyi Yeniden Yükle…"
 },
 "remove": {
  "button": "RockWheel'i Kaldır…",
  "head": "RockWheel bu iPod'dan kaldırılsın mı?",
  "text": {
   "mac": "iPod yeniden Apple'ın yazılımını başlatacak. Müziğiniz kalır. RockWheel'in klasörü de kalır: isterseniz Finder'da silin.",
   "windows": "iPod yeniden Apple'ın yazılımını başlatacak. Müziğiniz kalır. RockWheel'in klasörü de kalır: isterseniz Dosya Gezgini'nde silin.",
   "linux": "iPod yeniden Apple'ın yazılımını başlatacak. Müziğiniz kalır. RockWheel'in klasörü de kalır: isterseniz dosya yöneticinizde silin."
  },
  "go": "Kaldır",
  "done": "RockWheel kaldırıldı",
  "doneText": "Artık iPod Apple'ın yazılımını başlatır. Müziğiniz hâlâ üzerinde."
 },
 "dfu": {
  "head": "iPod'u güncelleme moduna alın",
  "why": "RockWheel'in önyükleyicisi, Apple'ın yazılımının yanına, iPod'un kendi belleğine gider.",
  "whyRemove": "RockWheel'in önyükleyicisi iPod'un kendi belleğinden çıkar ve Apple'ın yazılımı eskisi gibi başlar.",
  "steps": [
   "iPod'u bağlı tutun.",
   "Hold anahtarını açın, sonra kapatın.",
   "Menu ve orta düğmeyi basılı tutun. Yaklaşık 6 saniye sonra iPod yeniden başlar.",
   "Ekran siyah kalana kadar yaklaşık 8 saniye daha basılı tutun. Sonra bırakın."
  ],
  "waiting": "Güncelleme modundaki iPod bekleniyor…",
  "release": "Düğmeleri bırakın.",
  "sending": "RockWheel'in önyükleyicisi gönderiliyor",
  "sendingRemove": "RockWheel'in önyükleyicisi kaldırılıyor",
  "listen": "Kısa, tiz bir bip, ardından biri pes biri tiz iki bip duyacaksınız ve iPod yeniden başlayacak.",
  "restarting": "iPod yeniden başlıyor",
  "done": "RockWheel'in önyükleyicisi yüklendi",
  "linuxAsk": "Sistem parolanızı bir kez sorar; böylece RockWheel bu bilgisayar yeniden başlayana kadar iPod'un güncelleme modunu kullanabilir.",
  "refused": "iPod önyükleyiciyi kabul etmedi ve eskisi gibi başlıyor. Bir pes ton mu duydunuz, yoksa iki mi?",
  "oneTone": "Bir Ton",
  "twoTones": "İki Ton",
  "refusedOne": "Hiçbir şey değişmedi. iPod yeniden başlayana kadar Menu ve orta düğmeyi basılı tutun, sonra yeniden deneyin.",
  "refusedTwo": "iPod'un belleğinde ona yer yok. Günlükleri gönderin; hiçbir şey değişmedi.",
  "outcomes": {
   "taken_over": {
    "mac": "iPod'u önce Mac'iniz devraldı. Bir iPod güncelleme moduna girdikten kısa süre sonra macOS ona Apple'ın kurtarma yazılımını yükler ve RockWheel o zaman onu kullanamaz. Hiçbir şey değişmedi. iPod yeniden başlayana kadar Menu ve orta düğmeyi basılı tutun, sonra yeniden deneyin.",
    "windows": "iPod'u önce PC'niz devraldı. Bir iPod güncelleme moduna girdikten kısa süre sonra Windows ona Apple'ın kurtarma yazılımını yükler ve RockWheel o zaman onu kullanamaz. Hiçbir şey değişmedi. iPod yeniden başlayana kadar Menu ve orta düğmeyi basılı tutun, sonra yeniden deneyin."
   },
   "not_sent": "Önyükleyici iPod'a ulaşmadı. Hiçbir şey değişmedi. iPod yeniden başlayana kadar Menu ve orta düğmeyi basılı tutun, sonra yeniden deneyin.",
   "damaged": "iPod'un başlatma belleği hasarlı olabilir. Finder'da veya iTunes'da geri yükleyin: bu onu siler. Müziğiniz eşzamanlamayla geri gelir.",
   "no_return": "iPod geri gelmedi. Ekranında RockWheel görünüyorsa önyükleyici yüklenmiştir: üzerinde Eşzamanla'yı seçin veya Ayarlar › Bağlantılar › USB'yi Eşzamanla'ya ayarlayın.",
   "no_device": "iPod güncelleme modunda görünmedi. Adımları yeniden deneyin.",
   "driver_missing": "Windows'ta iPod'un güncelleme modu için sürücü yok. Apple'ın web sitesinden iTunes'u yükleyin, sonra yeniden deneyin.",
   "permission": "RockWheel'in iPod'un güncelleme modunu kullanmasına izin verilmedi.",
   "several_devices": "Güncelleme modunda birden fazla aygıt var. Yalnızca bu iPod'u bağlı bırakın, sonra yeniden deneyin.",
   "other_ipod": "Başka bir iPod bağlıydı, bu yüzden hiçbir şey gönderilmedi. Yalnızca bu iPod'u bağlı bırakın, sonra yeniden deneyin.",
   "wrong_image": "Bu dosyaların önyükleyicisi, bu RockWheel'in gönderdiklerinden biri değil. Hiçbir şey değişmedi."
  }
 }
});
